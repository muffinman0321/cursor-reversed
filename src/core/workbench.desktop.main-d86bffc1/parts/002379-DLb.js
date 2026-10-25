function DLb(e) {
  const [t, n] = $t(null),
    [i, r] = $t(0);
  sn(xv(() => e.resolution.match && e.resolution.match.matchingString, () => {
    n(0);
  }));
  const s = (u, h) => {
      e.editor.update(() => {
        const p = e.resolution.match != null && e.shouldSplitNodeWithQuery ? Lfr(e.resolution.match) : null;
        e.onSelectOption(u, p, e.close, e.resolution.match ? e.resolution.match.matchingString : "", h);
      });
    },
    o = u => {
      n(u), r(i() + 1);
      const h = e.editor.getRootElement();
      h !== null && (h.setAttribute("aria-activedescendant", "typeahead-item-" + u), n(u));
    };
  sn(() => {
    Rn(() => {
      const u = e.editor.getRootElement();
      u !== null && u.removeAttribute("aria-activedescendant");
    });
  });
  const a = He(() => e.options.filter(u => "type" in u && u.type !== "staticheading" && u.type !== "divider"));
  sn(() => {
    a() === null ? n(null) : t() === null && o(0);
  }), sn(() => {
    a().length <= (t() ?? 0) && t() !== 0 && o(0);
  }), sn(() => {
    Rn(() => tSe(e.editor.registerCommand(zNp, ({
      option: u
    }) => u.ref && u.ref.current != null ? (jNp(u.ref.current), !0) : !1, nE)));
  });
  const c = u => {
      if (a() !== null && a().length && t() !== null) {
        const h = t() !== a().length - 1 ? t() + 1 : 0;
        n(h);
        const p = a()[h];
        return p.ref != null && p.ref.current && e.editor.dispatchCommand(zNp, {
          index: h,
          option: p
        }), u.preventDefault(), u.stopImmediatePropagation(), !0;
      }
      return !1;
    },
    l = u => {
      if (a() !== null && a().length && t() !== null) {
        const h = t() !== 0 ? t() - 1 : a().length - 1;
        o(h);
        const p = a()[h];
        return p.ref != null && p.ref.current && jNp(p.ref.current), u.preventDefault(), u.stopImmediatePropagation(), !0;
      }
      return !1;
    };
  return sn(() => {
    const u = p => {
        p.ctrlKey && (p.key === "n" ? (p.preventDefault(), c(p)) : p.key === "p" && (p.preventDefault(), l(p)));
      },
      h = e.editor.getRootElement();
    h && (h.addEventListener("keydown", u, !0), Rn(() => {
      h.removeEventListener("keydown", u, !0);
    }));
  }), sn(() => {
    Rn(tSe(e.editor.registerCommand(v8e, c, phe), e.editor.registerCommand(f8e, l, phe), e.editor.registerCommand(Q1e, u => {
      const h = u;
      return h.preventDefault(), h.stopImmediatePropagation(), e.close(), !0;
    }, nE), e.editor.registerCommand(b8e, u => {
      const h = u;
      return a() === null || t === null || a()[t()] == null ? !1 : (h.preventDefault(), h.stopImmediatePropagation(), s(a()[t()], h), !0);
    }, nE), e.editor.registerCommand(pLe, u => a() === null || t === null || a()[t()] == null ? !1 : (u !== null && (u.preventDefault(), u.stopImmediatePropagation()), s(a()[t()], u), !0), phe)));
  }), _e(e.menuRenderFn, {
    get options() {
      return e.options;
    },
    get selectedIndex() {
      return t();
    },
    selectOptionAndCleanUp: s,
    setHighlightedIndex: o,
    get anchorElementRef() {
      return e.anchorElementRef;
    },
    get matchingString() {
      return e.resolution.match ? e.resolution.match.matchingString : null;
    },
    get match() {
      return e.resolution.match;
    }
  });
}
function PLb(e, t, n, i) {
  const [r] = Fb();
  let s = rn.document.createElement("div");
  const o = () => {
    const c = r.getRootElement(),
      l = s,
      u = l.firstChild;
    if (c !== null && e() !== null) {
      const {
          left: h,
          top: p,
          width: g,
          height: f
        } = e().getRect(),
        v = _C().querySelector(".monaco-workbench");
      let b = p + window.pageYOffset,
        y = h + window.pageXOffset;
      if (v) {
        const w = v.getBoundingClientRect();
        b = p - w.top, y = h - w.left;
      }
      if (l.style.top = `${b}px`, l.style.left = `${y}px`, l.style.height = `${f}px`, l.style.width = `${g}px`, u !== null) {
        const w = u.getBoundingClientRect(),
          E = w.height,
          x = w.width,
          A = c.getBoundingClientRect();
        if (h + x > A.right) {
          if (v) {
            const D = v.getBoundingClientRect();
            y = h - x - D.left;
          } else y = h - x + window.pageXOffset;
          l.style.left = `${y}px`;
        }
        const M = 10;
        if ((p + E > window.innerHeight || p + E > A.bottom) && p - A.top > E) {
          if (v) {
            const D = v.getBoundingClientRect();
            b = p - E - (f + M) - D.top;
          } else b = p - E + window.pageYOffset - (f + M);
          l.style.top = `${b}px`;
        }
      }
      l.isConnected || (n != null && (l.className = n), l.setAttribute("aria-label", "Typeahead menu"), l.setAttribute("id", "typeahead-menu"), l.setAttribute("role", "listbox"), l.style.display = "block", l.style.position = "absolute", (i ?? _C().querySelector(".monaco-workbench") ?? ua().document.body).append(l)), s = l, c.setAttribute("aria-controls", "typeahead-menu");
    }
  };
  return sn(() => {
    const c = r.getRootElement();
    e() !== null && (o(), Rn(() => {
      c !== null && c.removeAttribute("aria-controls");
      const l = s;
      l !== null && l.isConnected && l.remove();
    }));
  }), MLb(e, s, o, c => {
    e() !== null && (c || t(null));
  }), {
    get current() {
      return s;
    }
  };
}
I(), Ve(), Ve(), ti();
var LLb = Et("<div>An error was thrown.");
function jKo(e) {
  const t = () => (() => {
    var n = LLb();
    return n.style.setProperty("border", "1px solid #f00"), n.style.setProperty("color", "#f00"), n.style.setProperty("padding", "8px"), n;
  })();
  return _e(vGg, {
    get fallback() {
      return e.onError || t;
    },
    get children() {
      return e.children;
    }
  });
}
I(), ti();
function NLb(e) {
  e = Fk({
    ignoreSelectionChange: !1,
    ignoreHistoryMergeTagChange: !0
  }, e);
  const [t] = Fb();
  return sn(() => {
    e.onChange && Rn(t.registerUpdateListener(({
      editorState: n,
      dirtyElements: i,
      dirtyLeaves: r,
      prevEditorState: s,
      tags: o
    }) => {
      e.ignoreSelectionChange && i.size === 0 && r.size === 0 || e.ignoreHistoryMergeTagChange && o.has("history-merge") || s.isEmpty() || e.onChange(n, o, t);
    }));
  }), null;
}
I(), Ve(), Ve(), I(), I(), ti();
function OLb(e) {
  const [t] = Fb(),
    n = He(() => e(t));
  let i = n().initialValueFn();
  const [r, s] = $t(i);
  return sn(() => {
    const {
        initialValueFn: o,
        subscribe: a
      } = n(),
      c = o();
    i !== c && (i = c, s(() => c)), Rn(a(l => {
      i = l, s(() => l);
    }));
  }), r;
}
function FLb(e) {
  return {
    initialValueFn: () => e.isEditable(),
    subscribe: t => e.registerEditableListener(t)
  };
}
function KNp() {
  return OLb(FLb);
}
I(), I(), yT();
function BLb(e, t = !0) {
  if (e) return !1;
  let n = ULb();
  return t && (n = n.trim()), n === "";
}
function ULb() {
  return Qp().getTextContent();
}
function $Lb(e) {
  if (!BLb(e, !1)) return !1;
  const n = Qp().getChildren(),
    i = n.length;
  if (i > 1) return !1;
  for (let r = 0; r < i; r++) {
    const s = n[r];
    if (Px(s)) return !1;
    if (Yc(s)) {
      if (!Wet(s) || s.__indent !== 0) return !1;
      const o = s.getChildren(),
        a = o.length;
      for (let c = 0; c < a; c++) {
        const l = o[r];
        if (!_l(l)) return !1;
      }
    }
  }
  return !0;
}
function HLb(e) {
  return () => $Lb(e);
}
ti();
function YNp(e) {
  return e.getEditorState().read(HLb(e.isComposing()));
}
function XNp(e) {
  const [t, n] = $t(YNp(e));
  return il(() => {
    function i() {
      const r = YNp(e);
      n(r);
    }
    i(), Rn(tSe(e.registerUpdateListener(() => {
      i();
    }), e.registerEditableListener(() => {
      i();
    })));
  }), t;
}
I(), Ve(), ti(), Ve();
function ZNp(e, t) {
  const [n, i] = $t(e.getDecorators());
  return Rn(e.registerDecoratorListener(r => {
    i(r);
  })), il(() => {
    i(e.getDecorators());
  }), He(() => {
    const r = [],
      s = Object.keys(n());
    for (let o = 0; o < s.length; o++) {
      const a = s[o],
        c = _e(t, {
          onError: (u, h) => e._onError(u),
          get children() {
            return _e(_Gg, {
              fallback: null,
              get children() {
                return n()[a];
              }
            });
          }
        }),
        l = e.getElementByKey(a);
      l !== null && r.push(_e(y0t, {
        mount: l,
        children: c
      }));
    }
    return r;
  });
}
I(), ti(), I(), I(), I(), I(), yT();
function WLb(e, t) {
  const n = t.body ? t.body.childNodes : [];
  let i = [];
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    if (!JNp.has(s.nodeName)) {
      const o = e2p(s, e);
      o !== null && (i = i.concat(o));
    }
  }
  return i;
}
function GLb(e, t) {
  if (typeof document > "u" || typeof window > "u") throw new Error("To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom before calling this function.");
  const n = document.createElement("div"),
    r = Qp().getChildren(),
    s = t != null ? bfr(t) : void 0;
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    QNp(e, a, n, t, s);
  }
  return n.innerHTML;
}
function QNp(e, t, n, i = null, r) {
  const s = i == null ? null : r ?? bfr(i);
  let o = s != null ? s(t) : !0;
  const a = Yc(t) && t.excludeFromCopy("html");
  let c = t;
  if (i !== null) {
    let g = hNp(t);
    g = _l(g) && i != null ? pNp(i, g, o) : g, c = g;
  }
  const l = Yc(c) ? c.getChildren() : [],
    {
      element: u,
      after: h
    } = c.exportDOM(e);
  if (!u) return !1;
  const p = document.createDocumentFragment();
  for (let g = 0; g < l.length; g++) {
    const f = l[g],
      v = QNp(e, f, p, i, s ?? void 0);
    !o && Yc(t) && v && t.extractWithChild(f, i, "html") && (o = !0);
  }
  if (o && !a) {
    if (u.append(p), n.append(u), h) {
      const g = h.call(c, u);
      g && u.replaceWith(g);
    }
  } else n.append(p);
  return o;
}
function jLb(e, t) {
  const {
      nodeName: n
    } = e,
    i = t._htmlConversions.get(n.toLowerCase());
  let r = null;
  if (i !== void 0) for (const s of i) {
    const o = s(e);
    o !== null && (r === null || r.priority < o.priority) && (r = o);
  }
  return r !== null ? r.conversion : null;
}
var JNp = new Set(["STYLE", "SCRIPT"]);
function e2p(e, t, n = new Map(), i) {
  let r = [];
  if (JNp.has(e.nodeName)) return r;
  let s = null;
  const o = jLb(e, t),
    a = o ? o(e) : null;
  let c = null;
  if (a !== null) {
    c = a.after;
    const h = a.node;
    if (s = Array.isArray(h) ? h[h.length - 1] : h, s !== null) {
      for (const [, p] of n) if (s = p(s, i), !s) break;
      s && r.push(...(Array.isArray(h) ? h : [s]));
    }
    a.forChild != null && n.set(e.nodeName, a.forChild);
  }
  const l = e.childNodes;
  let u = [];
  for (let h = 0; h < l.length; h++) u.push(...e2p(l[h], t, new Map(n), s));
  return c != null && (u = c(u)), s == null ? r = r.concat(u) : Yc(s) && s.append(...u), r;
}
yT(), L9u(), t3t();
function VKo(e) {
  const t = dl();
  return t == null && Sp(!1, "Expected valid LexicalSelection"), kc(t) && t.isCollapsed() || t.getNodes().length === 0 ? "" : GLb(e, t);
}
function t2p(e) {
  const t = dl();
  return t == null && Sp(!1, "Expected valid LexicalSelection"), kc(t) && t.isCollapsed() || t.getNodes().length === 0 ? null : JSON.stringify(KLb(e, t));
}
function n2p(e, t) {
  const n = e.getData("text/plain") || e.getData("text/uri-list");
  n != null && t.insertRawText(n);
}
function i2p(e, t, n) {
  const i = e.getData("application/x-lexical-editor");
  if (i) try {
    const o = JSON.parse(i);
    if (o.namespace === n._config.namespace && Array.isArray(o.nodes)) {
      const a = s2p(o.nodes);
      return qKo(n, a, t);
    }
  } catch {}
  const r = e.getData("text/html");
  if (r) try {
    const o = aue.sanitize(r, {
        RETURN_DOM: !0
      }),
      a = document.implementation.createHTMLDocument(""),
      c = Array.from(o.childNodes).map(g => a.importNode(g, !0));
    a.body.replaceChildren(...c);
    const l = WLb(n, a),
      u = a.body?.textContent ?? "",
      p = (a.body?.innerHTML ?? "").match(/(\s+)$/);
    if (p && !u.endsWith(p[1])) {
      const g = q_(p[1]);
      l.push(g);
    }
    return qKo(n, l, t);
  } catch (o) {
    console.error(o);
  }
  const s = e.getData("text/plain") || e.getData("text/uri-list");
  if (s != null) if (kc(t)) {
    const o = s.split(/(\r?\n|\t)/),
      a = o.length;
    for (let c = 0; c < a; c++) {
      const l = o[c];
      l === `
` || l === `\r
` ? t.insertParagraph() : l === "	" ? t.insertNodes([vte()]) : t.insertText(l);
    }
  } else t.insertRawText(s);
}
function qKo(e, t, n) {
  const i = kc(n);
  if ((awt(n) || i && JHe(n.anchor.getNode(), s => lbe(s)) !== null && JHe(n.focus.getNode(), s => lbe(s)) !== null) && t.length === 1 && GLn(t[0])) {
    qLb(t, n, !1, e);
    return;
  }
  VLb(t, n);
}
function VLb(e, t) {
  const n = [];
  let i = null;
  for (let r = 0; r < e.length; r++) {
    const s = e[r],
      o = oB(s);
    if (o || Px(s) && s.isInline() || Yc(s) && s.isInline() || _l(s) || s.isParentRequired()) {
      if (i === null && (i = s.createParentElementNode(), n.push(i), o)) continue;
      i !== null && i.append(s);
    } else n.push(s), i = null;
  }
  if (kc(t)) t.insertNodes(n);else if (awt(t)) {
    const r = t.anchor.getNode();
    lbe(r) || Sp(!1, "Expected Grid Cell in Grid Selection"), r.append(...n);
  }
}
function qLb(e, t, n, i) {
  (e.length !== 1 || !GLn(e[0])) && Sp(!1, "$mergeGridNodesStrategy: Expected Grid insertion.");
  const r = e[0],
    s = r.getChildren(),
    o = r.getFirstChildOrThrow().getChildrenSize(),
    a = r.getChildrenSize(),
    c = JHe(t.anchor.getNode(), D => lbe(D)),
    l = c && JHe(c, D => uwt(D)),
    u = l && JHe(l, D => GLn(D));
  (!lbe(c) || !uwt(l) || !GLn(u)) && Sp(!1, "$mergeGridNodesStrategy: Expected selection to be inside of a Grid.");
  const h = l.getIndexWithinParent(),
    p = Math.min(u.getChildrenSize() - 1, h + a - 1),
    g = c.getIndexWithinParent(),
    f = Math.min(l.getChildrenSize() - 1, g + o - 1),
    v = Math.min(g, f),
    b = Math.min(h, p),
    y = Math.max(g, f),
    w = Math.max(h, p),
    E = u.getChildren();
  let x = 0,
    A,
    M;
  for (let D = b; D <= w; D++) {
    const L = E[D];
    uwt(L) || Sp(!1, "getNodes: expected to find GridRowNode");
    const O = s[x];
    uwt(O) || Sp(!1, "getNodes: expected to find GridRowNode");
    const F = L.getChildren(),
      H = O.getChildren();
    let B = 0;
    for (let G = v; G <= y; G++) {
      const j = F[G];
      lbe(j) || Sp(!1, "getNodes: expected to find GridCellNode");
      const q = H[B];
      lbe(q) || Sp(!1, "getNodes: expected to find GridCellNode"), D === b && G === v ? A = j.getKey() : D === w && G === y && (M = j.getKey());
      const z = j.getChildren();
      q.getChildren().forEach(Y => {
        _l(Y) && Lx().append(Y), j.append(Y);
      }), z.forEach(Y => Y.remove()), B++;
    }
    x++;
  }
  if (A && M) {
    const D = y$v();
    D.set(u.getKey(), A, M), yoe(D), i.dispatchCommand(YLn, void 0);
  }
}
function zLb(e) {
  const t = e.exportJSON(),
    n = e.constructor;
  t.type !== n.getType() && Sp(!1, "LexicalNode: Node %s does not implement .exportJSON().", n.name);
  const i = t.children;
  return Yc(e) && (Array.isArray(i) || Sp(!1, "LexicalNode: Node %s is an element but .exportJSON() does not have a children array.", n.name)), t;
}
function r2p(e, t, n, i = [], r) {
  const s = t == null ? null : r ?? bfr(t);
  let o = s != null ? s(n) : !0;
  const a = Yc(n) && n.excludeFromCopy("html");
  let c = n;
  if (t !== null) {
    let h = hNp(n);
    h = _l(h) && t != null ? pNp(t, h, o) : h, c = h;
  }
  const l = Yc(c) ? c.getChildren() : [],
    u = zLb(c);
  if (_l(c)) {
    const h = c.__text;
    h.length > 0 ? u.text = h : o = !1;
  }
  for (let h = 0; h < l.length; h++) {
    const p = l[h],
      g = r2p(e, t, p, u.children, s ?? void 0);
    !o && Yc(n) && g && n.extractWithChild(p, t, "clone") && (o = !0);
  }
  if (o && !a) i.push(u);else if (Array.isArray(u.children)) for (let h = 0; h < u.children.length; h++) {
    const p = u.children[h];
    i.push(p);
  }
  return o;
}
function KLb(e, t) {
  const n = [],
    r = Qp().getChildren(),
    s = t != null ? bfr(t) : void 0;
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    r2p(e, t, a, n, s);
  }
  return {
    namespace: e._config.namespace,
    nodes: n
  };
}
function s2p(e) {
  const t = [];
  for (let n = 0; n < e.length; n++) {
    const i = e[n],
      r = I$v(i);
    _l(r) && GDb(r), t.push(r);
  }
  return t;
}
var YLb = 50,
  $Qt = null;
async function XLb(e, t) {
  if ($Qt !== null) return !1;
  if (t !== null) return new Promise((o, a) => {
    e.update(() => {
      o(o2p(e, t));
    });
  });
  const n = e.getRootElement(),
    i = document.getSelection();
  if (n === null || i === null) return !1;
  const r = document.createElement("span");
  r.style.cssText = "position: fixed; top: -1000px;", r.append(document.createTextNode("#")), n.append(r);
  const s = new Range();
  return s.setStart(r, 0), s.setEnd(r, 1), i.removeAllRanges(), i.addRange(s), new Promise((o, a) => {
    const c = e.registerCommand(gwt, l => (l instanceof ClipboardEvent && (c(), $Qt !== null && (window.clearTimeout($Qt), $Qt = null), o(o2p(e, l))), !0), phe);
    $Qt = window.setTimeout(() => {
      c(), $Qt = null, o(!1);
    }, YLb), document.execCommand("copy"), r.remove();
  });
}
function o2p(e, t) {
  const n = window.getSelection();
  if (!n) return !1;
  const i = n.anchorNode,
    r = n.focusNode;
  if (i !== null && r !== null && !OLn(e, i, r)) return !1;
  t.preventDefault();
  const s = t.clipboardData,
    o = dl();
  if (s === null || o === null) return !1;
  const a = VKo(e),
    c = t2p(e);
  let l = "";
  return o !== null && (l = o.getTextContent()), a !== null && s.setData("text/html", a), c !== null && s.setData("application/x-lexical-editor", c), s.setData("text/plain", l), !0;
}
yT(), YXs();
function a2p(e, t) {
  t.update(() => {
    const n = e instanceof KeyboardEvent ? null : e.clipboardData,
      i = dl();
    if (i !== null && n != null) {
      e.preventDefault();
      const r = VKo(t);
      r !== null && n.setData("text/html", r), n.setData("text/plain", i.getTextContent());
    }
  });
}
function ZLb(e, t) {
  e.preventDefault(), t.update(() => {
    const n = dl(),
      i = e instanceof InputEvent || e instanceof KeyboardEvent ? null : e.clipboardData;
    i != null && kc(n) && n2p(i, n);
  }, {
    tag: "paste"
  });
}
function QLb(e, t) {
  a2p(e, t), t.update(() => {
    const n = dl();
    kc(n) && n.removeText();
  });
}
function JLb(e) {
  return tSe(e.registerCommand(ube, n => {
    const i = dl();
    return kc(i) ? (i.deleteCharacter(n), !0) : !1;
  }, Bf), e.registerCommand(p8e, n => {
    const i = dl();
    return kc(i) ? (i.deleteWord(n), !0) : !1;
  }, Bf), e.registerCommand(zet, n => {
    const i = dl();
    return kc(i) ? (i.deleteLine(n), !0) : !1;
  }, Bf), e.registerCommand(Vet, n => {
    const i = dl();
    if (!kc(i)) return !1;
    if (typeof n == "string") i.insertText(n);else {
      const r = n.dataTransfer;
      if (r != null) n2p(r, i);else {
        const s = n.data;
        s && i.insertText(s);
      }
    }
    return !0;
  }, Bf), e.registerCommand(XLn, () => {
    const n = dl();
    return kc(n) ? (n.removeText(), !0) : !1;
  }, Bf), e.registerCommand(h8e, n => {
    const i = dl();
    return kc(i) ? (i.insertLineBreak(n), !0) : !1;
  }, Bf), e.registerCommand(mwt, () => {
    const n = dl();
    return kc(n) ? (n.insertLineBreak(), !0) : !1;
  }, Bf), e.registerCommand(QLn, n => {
    const i = dl();
    if (!kc(i)) return !1;
    const r = n,
      s = r.shiftKey;
    return yfr(i, !0) ? (r.preventDefault(), Sfr(i, s, !0), !0) : (dNp(Qp(), i) && i.getNodes().at(0)?.selectPrevious(), !1);
  }, Bf), e.registerCommand(ZLn, n => {
    const i = dl();
    if (!kc(i)) return !1;
    const r = n,
      s = r.shiftKey;
    return yfr(i, !1) ? (r.preventDefault(), Sfr(i, s, !1), !0) : (dNp(Qp(), i) && i.getNodes().at(i.getNodes().length - 1)?.selectNext(), !1);
  }, Bf), e.registerCommand(HZs, n => {
    if (!boe) return !1;
    const i = dl();
    if (!kc(i)) return !1;
    const s = Qp().getFirstDescendant();
    return s !== null && _l(s) && s.isToken() ? (n.preventDefault(), s.selectPrevious(0, 0), !0) : !1;
  }, Bf), e.registerCommand($Zs, n => {
    if (!boe) return !1;
    const i = dl();
    if (!kc(i)) return !1;
    const s = Qp().getLastDescendant();
    return s !== null && _l(s) && s.isToken() ? (n.preventDefault(), s.selectNext(), !0) : !1;
  }, Bf), e.registerCommand(sGt, n => {
    const i = dl();
    return kc(i) ? (n.preventDefault(), e.dispatchCommand(ube, !0)) : !1;
  }, Bf), e.registerCommand(JLn, n => {
    const i = dl();
    return kc(i) ? (n.preventDefault(), e.dispatchCommand(ube, !1)) : !1;
  }, Bf), e.registerCommand(pLe, n => {
    const i = dl();
    if (!kc(i)) return !1;
    if (n !== null) {
      if ((YWt || KWt || XWt) && swt) return !1;
      n.preventDefault();
    }
    return e.dispatchCommand(h8e, !1);
  }, Bf), e.registerCommand(gwt, n => {
    const i = dl();
    return kc(i) ? (a2p(n, e), !0) : !1;
  }, Bf), e.registerCommand(fwt, n => {
    const i = dl();
    return kc(i) ? (QLb(n, e), !0) : !1;
  }, Bf), e.registerCommand(qet, n => {
    const i = dl();
    return kc(i) ? (ZLb(n, e), !0) : !1;
  }, Bf), e.registerCommand(oGt, n => {
    const i = dl();
    return kc(i) ? (n.preventDefault(), !0) : !1;
  }, Bf), e.registerCommand(vWi, n => {
    const i = dl();
    return kc(i) ? (n.preventDefault(), !0) : !1;
  }, Bf));
}
Ve();
function eNb(e) {
  zXi || Rn(tSe(JLb(e)));
}
ti();
function c2p(e) {
  const [t] = Fb(),
    n = ZNp(t, e.errorBoundary);
  return eNb(t), [Wr(() => e.contentEditable), _e(tNb, {
    get content() {
      return e.placeholder;
    }
  }), n];
}
function tNb(e) {
  const [t] = Fb(),
    n = XNp(t),
    i = KNp(),
    r = He(() => e.content);
  return _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      return _e(Dt, {
        get when() {
          return typeof r() == "function";
        },
        get fallback() {
          return r();
        },
        get children() {
          return yr(() => r()(i()));
        }
      });
    }
  });
}
I(), ti(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), yT(), I(), yT(), I(), yT(), ti();
function l2p(e, t) {
  return e.getEditorState().read(() => {
    const n = BI(t);
    return n === null ? !1 : n.isSelected();
  });
}
function nNb(e) {
  const [t] = Fb(),
    [n, i] = $t(l2p(t, e));
  return il(() => {
    let o = !0;
    const a = t.registerUpdateListener(() => {
      o && i(l2p(t, e));
    });
    Rn(() => {
      o = !1, a();
    });
  }), [n, o => {
    t.update(() => {
      let a = dl();
      mte(a) || (a = cZs(), yoe(a)), o ? a.add(e) : a.delete(e);
    });
  }, () => {
    t.update(() => {
      const o = dl();
      mte(o) && o.clear();
    });
  }];
}
ti(), I(), Ve(), Ve(), Ve(), Ve(), I(), yT(), I(), yT(), I(), ti(), ti(), I(), I(), yT(), I(), yT(), yT();
function HQt(e, t, ...n) {
  if (!e) throw new Error(t);
}
var oot = class JUa extends dbe {
  static getType() {
    return "listitem";
  }
  static clone(t) {
    return new JUa(t.__value, t.__checked, t.__key);
  }
  constructor(t, n, i) {
    super(i), this.__value = t === void 0 ? 1 : t, this.__checked = n;
  }
  createDOM(t) {
    const n = document.createElement("li"),
      i = this.getParent();
    return Bb(i) && i.getListType() === "check" && d2p(n, this, null, i), n.value = this.__value, u2p(n, t.theme, this), n;
  }
  updateDOM(t, n, i) {
    const r = this.getParent();
    return Bb(r) && r.getListType() === "check" && d2p(n, this, t, r), n.value = this.__value, u2p(n, i.theme, this), !1;
  }
  static transform() {
    return t => {
      const n = t.getParent();
      Bb(n) && (Ene(n), n.getListType() !== "check" && t.getChecked() != null && t.setChecked(void 0));
    };
  }
  static importDOM() {
    return {
      li: t => ({
        conversion: iNb,
        priority: 0
      })
    };
  }
  static importJSON(t) {
    const n = new JUa(t.value, t.checked);
    return n.setFormat(t.format), n.setDirection(t.direction), n;
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      checked: this.getChecked(),
      type: "listitem",
      value: this.getValue(),
      version: 1
    };
  }
  append(...t) {
    for (let n = 0; n < t.length; n++) {
      const i = t[n];
      if (Yc(i) && this.canMergeWith(i)) {
        const r = i.getChildren();
        this.append(...r), i.remove();
      } else super.append(i);
    }
    return this;
  }
  replace(t, n) {
    if (kT(t)) return super.replace(t);
    this.setIndent(0);
    const i = this.getParentOrThrow();
    if (!Bb(i)) return t;
    if (i.__first === this.getKey()) i.insertBefore(t);else if (i.__last === this.getKey()) i.insertAfter(t);else {
      const r = Tne(i.getListType());
      let s = this.getNextSibling();
      for (; s;) {
        const o = s;
        s = s.getNextSibling(), r.append(o);
      }
      i.insertAfter(t), t.insertAfter(r);
    }
    return n && this.getChildren().forEach(r => {
      t.append(r);
    }), this.remove(), i.getChildrenSize() === 0 && i.remove(), t;
  }
  insertAfter(t, n = !0) {
    const i = this.getParentOrThrow();
    Bb(i) || HQt(!1, "insertAfter: list node is not parent of list item node");
    const r = this.getNextSiblings();
    if (kT(t)) {
      const s = super.insertAfter(t, n),
        o = t.getParentOrThrow();
      return Bb(o) && Ene(o), s;
    }
    if (Bb(t)) {
      let s = t;
      const o = t.getChildren();
      for (let a = o.length - 1; a >= 0; a--) s = o[a], this.insertAfter(s, n);
      return s;
    }
    if (i.insertAfter(t, n), r.length !== 0) {
      const s = Tne(i.getListType());
      r.forEach(o => s.append(o)), t.insertAfter(s, n);
    }
    return t;
  }
  remove(t) {
    const n = this.getPreviousSibling(),
      i = this.getNextSibling();
    if (super.remove(t), n && i && J2e(n) && J2e(i)) b2p(n.getFirstChild(), i.getFirstChild()), i.remove();else if (i) {
      const r = i.getParent();
      Bb(r) && Ene(r);
    }
  }
  insertNewAfter(t, n = !0) {
    const i = rSe(this.__checked == null ? void 0 : !1);
    return this.insertAfter(i, n), i;
  }
  collapseAtStart(t) {
    const n = Lx();
    this.getChildren().forEach(a => n.append(a));
    const r = this.getParentOrThrow(),
      s = r.getParentOrThrow(),
      o = kT(s);
    if (r.getChildrenSize() === 1) {
      if (o) r.remove(), s.select();else {
        r.insertBefore(n), r.remove();
        const a = t.anchor,
          c = t.focus,
          l = n.getKey();
        a.type === "element" && a.getNode().is(this) && a.set(l, a.offset, "element"), c.type === "element" && c.getNode().is(this) && c.set(l, c.offset, "element");
      }
    } else r.insertBefore(n), this.remove();
    return !0;
  }
  getValue() {
    return this.getLatest().__value;
  }
  setValue(t) {
    const n = this.getWritable();
    n.__value = t;
  }
  getChecked() {
    return this.getLatest().__checked;
  }
  setChecked(t) {
    const n = this.getWritable();
    n.__checked = t;
  }
  toggleChecked() {
    this.setChecked(!this.__checked);
  }
  getIndent() {
    const t = this.getParent();
    if (t === null) return this.getLatest().__indent;
    let n = t.getParentOrThrow(),
      i = 0;
    for (; kT(n);) n = n.getParentOrThrow().getParentOrThrow(), i++;
    return i;
  }
  setIndent(t) {
    HQt(typeof t == "number" && t > -1, "Invalid indent value.");
    let n = this.getIndent();
    for (; n !== t;) n < t ? (lNb(this), n++) : (uNb(this), n--);
    return this;
  }
  insertBefore(t) {
    if (kT(t)) {
      const n = this.getParentOrThrow();
      if (Bb(n)) {
        const i = this.getNextSiblings();
        Ene(n, i);
      }
    }
    return super.insertBefore(t);
  }
  canInsertAfter(t) {
    return kT(t);
  }
  canReplaceWith(t) {
    return kT(t);
  }
  canMergeWith(t) {
    return Wet(t) || kT(t);
  }
  extractWithChild(t, n) {
    if (!kc(n)) return !1;
    const i = n.anchor.getNode(),
      r = n.focus.getNode();
    return this.isParentOf(i) && this.isParentOf(r) && this.getTextContent().length === n.getTextContent().length;
  }
  isParentRequired() {
    return !0;
  }
  createParentElementNode() {
    return Tne("bullet");
  }
};
function u2p(e, t, n) {
  const i = [],
    r = [],
    s = t.list,
    o = s ? s.listitem : void 0;
  let a;
  if (s && s.nested && (a = s.nested.listitem), o !== void 0) {
    const c = o.split(" ");
    i.push(...c);
  }
  if (s) {
    const c = n.getParent(),
      l = Bb(c) && c.getListType() === "check",
      u = n.getChecked();
    (!l || u) && r.push(s.listitemUnchecked), (!l || !u) && r.push(s.listitemChecked), l && i.push(u ? s.listitemChecked : s.listitemUnchecked);
  }
  if (a !== void 0) {
    const c = a.split(" ");
    n.getChildren().some(l => Bb(l)) ? i.push(...c) : r.push(...c);
  }
  r.length > 0 && gNp(e, ...r), i.length > 0 && MKo(e, ...i);
}
function d2p(e, t, n, i) {
  Bb(t.getFirstChild()) ? (e.removeAttribute("role"), e.removeAttribute("tabIndex"), e.removeAttribute("aria-checked")) : (e.setAttribute("role", "checkbox"), e.setAttribute("tabIndex", "-1"), (!n || t.__checked !== n.__checked) && e.setAttribute("aria-checked", t.getChecked() ? "true" : "false"));
}
function iNb(e) {
  const t = HIt(e) && e.getAttribute("aria-checked") === "true";
  return {
    node: rSe(t)
  };
}
function rSe(e) {
  return cbe(new oot(void 0, e));
}
function kT(e) {
  return e instanceof oot;
}
var jIt = class IQm extends dbe {
  static getType() {
    return "list";
  }
  static clone(t) {
    const n = t.__listType || m2p[t.__tag];
    return new IQm(n, t.__start, t.__key);
  }
  constructor(t, n, i) {
    super(i);
    const r = m2p[t] || t;
    this.__listType = r, this.__tag = r === "number" ? "ol" : "ul", this.__start = n;
  }
  getTag() {
    return this.__tag;
  }
  setListType(t) {
    const n = this.getWritable();
    n.__listType = t, n.__tag = t === "number" ? "ol" : "ul";
  }
  getListType() {
    return this.__listType;
  }
  getStart() {
    return this.__start;
  }
  createDOM(t, n) {
    const i = this.__tag,
      r = document.createElement(i);
    return this.__start !== 1 && r.setAttribute("start", String(this.__start)), r.__lexicalListType = this.__listType, h2p(r, t.theme, this), r;
  }
  updateDOM(t, n, i) {
    return t.__tag !== this.__tag ? !0 : (h2p(n, i.theme, this), !1);
  }
  static importDOM() {
    return {
      ol: t => ({
        conversion: p2p,
        priority: 0
      }),
      ul: t => ({
        conversion: p2p,
        priority: 0
      })
    };
  }
  static importJSON(t) {
    const n = Tne(t.listType, t.start);
    return n.setFormat(t.format), n.setIndent(t.indent), n.setDirection(t.direction), n;
  }
  exportDOM(t) {
    const {
      element: n
    } = super.exportDOM(t);
    return n && (this.__start !== 1 && n.setAttribute("start", String(this.__start)), this.__listType === "check" && n.setAttribute("__lexicalListType", "check")), {
      element: n
    };
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      listType: this.getListType(),
      start: this.getStart(),
      tag: this.getTag(),
      type: "list",
      version: 1
    };
  }
  canBeEmpty() {
    return !1;
  }
  canIndent() {
    return !1;
  }
  append(...t) {
    for (let n = 0; n < t.length; n++) {
      const i = t[n];
      if (kT(i)) super.append(i);else {
        const r = rSe();
        if (Bb(i)) r.append(i);else if (Yc(i)) {
          const s = q_(i.getTextContent());
          r.append(s);
        } else r.append(i);
        super.append(r);
      }
    }
    return Ene(this), this;
  }
  extractWithChild(t) {
    return kT(t);
  }
};
function h2p(e, t, n) {
  const i = [],
    r = [],
    s = t.list;
  if (s !== void 0) {
    const o = s[`${n.__tag}Depth`] || [],
      a = sNb(n) - 1,
      c = a % o.length,
      l = o[c],
      u = s[n.__tag];
    let h;
    const p = s.nested;
    if (p !== void 0 && p.list && (h = p.list), u !== void 0 && i.push(u), l !== void 0) {
      const g = l.split(" ");
      i.push(...g);
      for (let f = 0; f < o.length; f++) f !== c && r.push(n.__tag + f);
    }
    if (h !== void 0) {
      const g = h.split(" ");
      a > 1 ? i.push(...g) : r.push(...g);
    }
  }
  r.length > 0 && gNp(e, ...r), i.length > 0 && MKo(e, ...i);
}
function rNb(e) {
  const t = [];
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (kT(i)) {
      t.push(i);
      const r = i.getChildren();
      r.length > 1 && r.forEach(s => {
        Bb(s) && t.push(f2p(s));
      });
    } else t.push(f2p(i));
  }
  return t;
}
function p2p(e) {
  const t = e.nodeName.toLowerCase();
  let n = null;
  if (t === "ol") {
    const i = e.start;
    n = Tne("number", i);
  } else t === "ul" && (HIt(e) && e.getAttribute("__lexicallisttype") === "check" ? n = Tne("check") : n = Tne("bullet"));
  return {
    after: rNb,
    node: n
  };
}
var m2p = {
  ol: "number",
  ul: "bullet"
};
function Tne(e, t = 1) {
  return cbe(new jIt(e, t));
}
function Bb(e) {
  return e instanceof jIt;
}
function sNb(e) {
  let t = 1,
    n = e.getParent();
  for (; n != null;) {
    if (kT(n)) {
      const i = n.getParent();
      if (Bb(i)) {
        t++, n = i.getParent();
        continue;
      }
      HQt(!1, "A ListItemNode must have a ListNode for a parent.");
    }
    return t;
  }
  return t;
}
function zKo(e) {
  let t = e.getParent();
  Bb(t) || HQt(!1, "A ListItemNode must have a ListNode for a parent.");
  let n = t;
  for (; n !== null;) n = n.getParent(), Bb(n) && (t = n);
  return t;
}
function g2p(e) {
  let t = [];
  const n = e.getChildren().filter(kT);
  for (let i = 0; i < n.length; i++) {
    const r = n[i],
      s = r.getFirstChild();
    Bb(s) ? t = t.concat(g2p(s)) : t.push(r);
  }
  return t;
}
function J2e(e) {
  return kT(e) && Bb(e.getFirstChild());
}
function oNb(e) {
  let t = e;
  for (; t.getNextSibling() == null && t.getPreviousSibling() == null;) {
    const n = t.getParent();
    if (n == null || !(kT(t) || Bb(t))) break;
    t = n;
  }
  t.remove();
}
function f2p(e) {
  return rSe().append(e);
}
function v2p(e, t) {
  return kT(e) && (t.length === 0 || t.length === 1 && e.is(t[0]) && e.getChildrenSize() === 0);
}
function aNb(e) {
  const t = e.getParent();
  let n = 1;
  t != null && (Bb(t) ? n = t.getStart() : HQt(!1, "$getListItemValue: list node is not parent of list item node"));
  const i = e.getPreviousSiblings();
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    kT(s) && !Bb(s.getFirstChild()) && n++;
  }
  return n;
}
function KKo(e, t) {
  e.update(() => {
    const n = dl();
    if (kc(n) || awt(n)) {
      const i = n.getNodes(),
        s = n.anchor.getNode(),
        o = s.getParent();
      if (v2p(s, i)) {
        const a = Tne(t);
        if (fte(o)) {
          s.replace(a);
          const c = rSe();
          Yc(s) && (c.setFormat(s.getFormatType()), c.setIndent(s.getIndent())), a.append(c);
        } else if (kT(s)) {
          const c = s.getParentOrThrow();
          VIt(a, c.getChildren()), c.replace(a);
        }
        return;
      } else {
        const a = new Set();
        for (let c = 0; c < i.length; c++) {
          const l = i[c];
          if (Yc(l) && l.isEmpty() && !a.has(l.getKey())) {
            _2p(l, t);
            continue;
          }
          if (pZs(l)) {
            let u = l.getParent();
            for (; u != null;) {
              const h = u.getKey();
              if (Bb(u)) {
                if (!a.has(h)) {
                  const p = Tne(t);
                  VIt(p, u.getChildren()), u.replace(p), Ene(p), a.add(h);
                }
                break;
              } else {
                const p = u.getParent();
                if (fte(p) && !a.has(h)) {
                  a.add(h), _2p(u, t);
                  break;
                }
                u = p;
              }
            }
          }
        }
      }
    }
  });
}
function VIt(e, t) {
  e.splice(e.getChildrenSize(), 0, t);
}