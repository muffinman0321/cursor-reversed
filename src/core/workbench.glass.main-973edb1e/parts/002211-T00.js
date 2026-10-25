function T00(t) {
  if (TVe(t)) return;
  const e = t.getParent(),
    n = e ? e.getParent() : void 0,
    i = n ? n.getParent() : void 0;
  if (ZS(i) && jA(n) && ZS(e)) {
    const r = e ? e.getFirstChild() : void 0,
      s = e ? e.getLastChild() : void 0;
    if (t.is(r)) n.insertBefore(t), e.isEmpty() && n.remove();else if (t.is(s)) n.insertAfter(t), e.isEmpty() && n.remove();else {
      const o = e.getListType(),
        a = MMe(),
        l = dme(o);
      a.append(l), t.getPreviousSiblings().forEach(d => l.append(d));
      const c = MMe(),
        u = dme(o);
      c.append(u), _Xt(u, t.getNextSiblings()), n.insertBefore(a), n.insertAfter(c), n.replace(t);
    }
    hme(e), hme(i);
  }
}
function E00() {
  const t = ku();
  if (!Pc(t) || !t.isCollapsed()) return !1;
  const e = t.anchor.getNode();
  if (!jA(e) || e.getTextContent() !== "") return !1;
  const n = uIl(e),
    i = e.getParent();
  NMn(ZS(i), "A ListItemNode must have a ListNode for a parent.");
  const r = i.getParent();
  let s;
  if (hpe(r)) s = TM(), n.insertAfter(s);else if (jA(r)) s = MMe(), r.insertAfter(s);else return !1;
  s.select();
  const o = e.getNextSiblings();
  if (o.length > 0) {
    const a = dme(i.getListType());
    if (SCt(s)) s.insertAfter(a);else {
      const l = MMe();
      l.append(a), s.insertAfter(l);
    }
    o.forEach(l => {
      l.remove(), a.append(l);
    });
  }
  return S00(e), !0;
}
var act,
  ixt,
  hIl,
  O_s = L({
    "list.js"() {
      "use strict";

      E(), UA(), AX(), UA(), act = class xvu extends sPe {
        static getType() {
          return "listitem";
        }
        static clone(e) {
          return new xvu(e.__value, e.__checked, e.__key);
        }
        constructor(e, n, i) {
          super(i), this.__value = e === void 0 ? 1 : e, this.__checked = n;
        }
        createDOM(e) {
          const n = document.createElement("li"),
            i = this.getParent();
          return ZS(i) && i.getListType() === "check" && RZf(n, this, null, i), n.value = this.__value, AZf(n, e.theme, this), n;
        }
        updateDOM(e, n, i) {
          const r = this.getParent();
          return ZS(r) && r.getListType() === "check" && RZf(n, this, e, r), n.value = this.__value, AZf(n, i.theme, this), !1;
        }
        static transform() {
          return e => {
            const n = e.getParent();
            ZS(n) && (hme(n), n.getListType() !== "check" && e.getChecked() != null && e.setChecked(void 0));
          };
        }
        static importDOM() {
          return {
            li: e => ({
              conversion: _00,
              priority: 0
            })
          };
        }
        static importJSON(e) {
          const n = new xvu(e.value, e.checked);
          return n.setFormat(e.format), n.setDirection(e.direction), n;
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
        append(...e) {
          for (let n = 0; n < e.length; n++) {
            const i = e[n];
            if (Kc(i) && this.canMergeWith(i)) {
              const r = i.getChildren();
              this.append(...r), i.remove();
            } else super.append(i);
          }
          return this;
        }
        replace(e, n) {
          if (jA(e)) return super.replace(e);
          this.setIndent(0);
          const i = this.getParentOrThrow();
          if (!ZS(i)) return e;
          if (i.__first === this.getKey()) i.insertBefore(e);else if (i.__last === this.getKey()) i.insertAfter(e);else {
            const r = dme(i.getListType());
            let s = this.getNextSibling();
            for (; s;) {
              const o = s;
              s = s.getNextSibling(), r.append(o);
            }
            i.insertAfter(e), e.insertAfter(r);
          }
          return n && this.getChildren().forEach(r => {
            e.append(r);
          }), this.remove(), i.getChildrenSize() === 0 && i.remove(), e;
        }
        insertAfter(e, n = !0) {
          const i = this.getParentOrThrow();
          ZS(i) || NMn(!1, "insertAfter: list node is not parent of list item node");
          const r = this.getNextSiblings();
          if (jA(e)) {
            const s = super.insertAfter(e, n),
              o = e.getParentOrThrow();
            return ZS(o) && hme(o), s;
          }
          if (ZS(e)) {
            let s = e;
            const o = e.getChildren();
            for (let a = o.length - 1; a >= 0; a--) s = o[a], this.insertAfter(s, n);
            return s;
          }
          if (i.insertAfter(e, n), r.length !== 0) {
            const s = dme(i.getListType());
            r.forEach(o => s.append(o)), e.insertAfter(s, n);
          }
          return e;
        }
        remove(e) {
          const n = this.getPreviousSibling(),
            i = this.getNextSibling();
          if (super.remove(e), n && i && TVe(n) && TVe(i)) FZf(n.getFirstChild(), i.getFirstChild()), i.remove();else if (i) {
            const r = i.getParent();
            ZS(r) && hme(r);
          }
        }
        insertNewAfter(e, n = !0) {
          const i = MMe(this.__checked == null ? void 0 : !1);
          return this.insertAfter(i, n), i;
        }
        collapseAtStart(e) {
          const n = TM();
          this.getChildren().forEach(a => n.append(a));
          const r = this.getParentOrThrow(),
            s = r.getParentOrThrow(),
            o = jA(s);
          if (r.getChildrenSize() === 1) {
            if (o) r.remove(), s.select();else {
              r.insertBefore(n), r.remove();
              const a = e.anchor,
                l = e.focus,
                c = n.getKey();
              a.type === "element" && a.getNode().is(this) && a.set(c, a.offset, "element"), l.type === "element" && l.getNode().is(this) && l.set(c, l.offset, "element");
            }
          } else r.insertBefore(n), this.remove();
          return !0;
        }
        getValue() {
          return this.getLatest().__value;
        }
        setValue(e) {
          const n = this.getWritable();
          n.__value = e;
        }
        getChecked() {
          return this.getLatest().__checked;
        }
        setChecked(e) {
          const n = this.getWritable();
          n.__checked = e;
        }
        toggleChecked() {
          this.setChecked(!this.__checked);
        }
        getIndent() {
          const e = this.getParent();
          if (e === null) return this.getLatest().__indent;
          let n = e.getParentOrThrow(),
            i = 0;
          for (; jA(n);) n = n.getParentOrThrow().getParentOrThrow(), i++;
          return i;
        }
        setIndent(e) {
          NMn(typeof e == "number" && e > -1, "Invalid indent value.");
          let n = this.getIndent();
          for (; n !== e;) n < e ? (C00(this), n++) : (T00(this), n--);
          return this;
        }
        insertBefore(e) {
          if (jA(e)) {
            const n = this.getParentOrThrow();
            if (ZS(n)) {
              const i = this.getNextSiblings();
              hme(n, i);
            }
          }
          return super.insertBefore(e);
        }
        canInsertAfter(e) {
          return jA(e);
        }
        canReplaceWith(e) {
          return jA(e);
        }
        canMergeWith(e) {
          return SCt(e) || jA(e);
        }
        extractWithChild(e, n) {
          if (!Pc(n)) return !1;
          const i = n.anchor.getNode(),
            r = n.focus.getNode();
          return this.isParentOf(i) && this.isParentOf(r) && this.getTextContent().length === n.getTextContent().length;
        }
        isParentRequired() {
          return !0;
        }
        createParentElementNode() {
          return dme("bullet");
        }
      }, ixt = class Wdy extends sPe {
        static getType() {
          return "list";
        }
        static clone(e) {
          const n = e.__listType || hIl[e.__tag];
          return new Wdy(n, e.__start, e.__key);
        }
        constructor(e, n, i) {
          super(i);
          const r = hIl[e] || e;
          this.__listType = r, this.__tag = r === "number" ? "ol" : "ul", this.__start = n;
        }
        getTag() {
          return this.__tag;
        }
        setListType(e) {
          const n = this.getWritable();
          n.__listType = e, n.__tag = e === "number" ? "ol" : "ul";
        }
        getListType() {
          return this.__listType;
        }
        getStart() {
          return this.__start;
        }
        createDOM(e, n) {
          const i = this.__tag,
            r = document.createElement(i);
          return this.__start !== 1 && r.setAttribute("start", String(this.__start)), r.__lexicalListType = this.__listType, PZf(r, e.theme, this), r;
        }
        updateDOM(e, n, i) {
          return e.__tag !== this.__tag ? !0 : (PZf(n, i.theme, this), !1);
        }
        static importDOM() {
          return {
            ol: e => ({
              conversion: MZf,
              priority: 0
            }),
            ul: e => ({
              conversion: MZf,
              priority: 0
            })
          };
        }
        static importJSON(e) {
          const n = dme(e.listType, e.start);
          return n.setFormat(e.format), n.setIndent(e.indent), n.setDirection(e.direction), n;
        }
        exportDOM(e) {
          const {
            element: n
          } = super.exportDOM(e);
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
        append(...e) {
          for (let n = 0; n < e.length; n++) {
            const i = e[n];
            if (jA(i)) super.append(i);else {
              const r = MMe();
              if (ZS(i)) r.append(i);else if (Kc(i)) {
                const s = tS(i.getTextContent());
                r.append(s);
              } else r.append(i);
              super.append(r);
            }
          }
          return hme(this), this;
        }
        extractWithChild(e) {
          return jA(e);
        }
      }, hIl = {
        ol: "number",
        ul: "bullet"
      };
    }
  }),
  BZf,
  UZf,
  jZf,
  $Zf,
  rxt = L({
    "api.js"() {
      "use strict";

      E(), UA(), O_s(), O_s(), O_s(), O_s(), BZf = Ud("INSERT_UNORDERED_LIST_COMMAND"), UZf = Ud("INSERT_ORDERED_LIST_COMMAND"), jZf = Ud("INSERT_CHECK_LIST_COMMAND"), $Zf = Ud("REMOVE_LIST_COMMAND");
    }
  });
function I00() {
  const [t] = RS();
  return jn(() => {
    Zn(IMe(t.registerCommand(jZf, () => (dIl(t, "check"), !0), vR), t.registerCommand(xot, e => qZf(e, t, !1), vR), t.registerCommand(Iot, e => qZf(e, t, !0), vR), t.registerCommand(fqe, e => {
      if (pIl() != null) {
        const i = t.getRootElement();
        return i?.focus(), !0;
      }
      return !1;
    }, vR), t.registerCommand(Gja, e => {
      const n = pIl();
      return n != null && t.isEditable() ? (t.update(() => {
        const i = uqe(n);
        jA(i) && (e.preventDefault(), i.toggleChecked());
      }), !0) : !1;
    }, vR), t.registerCommand(K0i, e => t.getEditorState().read(() => {
      const n = ku();
      if (Pc(n) && n.isCollapsed()) {
        const {
            anchor: i
          } = n,
          r = i.type === "element";
        if (r || i.offset === 0) {
          const s = i.getNode(),
            o = rct(s, a => Kc(a) && !a.isInline());
          if (jA(o)) {
            const a = o.getParent();
            if (ZS(a) && a.getListType() === "check" && (r || o.getFirstDescendant() === s)) {
              const l = t.getElementByKey(o.__key);
              if (l != null && document.activeElement !== l) return l.focus(), e.preventDefault(), !0;
            }
          }
        }
      }
      return !1;
    }), vR), x00()));
  }), null;
}
function x00() {
  return mIl++ === 0 && (document.addEventListener("click", WZf), document.addEventListener("pointerdown", GZf)), () => {
    --mIl === 0 && (document.removeEventListener("click", WZf), document.removeEventListener("pointerdown", GZf));
  };
}
function HZf(t, e) {
  const n = t.target;
  if (n === null || !gXt(n)) return;
  const i = n.firstChild;
  if (i != null && gXt(i) && (i.tagName === "UL" || i.tagName === "OL")) return;
  const r = n.parentNode;
  if (!r || r.__lexicalListType !== "check") return;
  const s = t.pageX,
    o = n.getBoundingClientRect();
  (n.dir === "rtl" ? s < o.right && s > o.right - 20 : s > o.left && s < o.left + 20) && e();
}
function WZf(t) {
  HZf(t, () => {
    const e = t.target,
      n = A00(e);
    n != null && n.isEditable() && n.update(() => {
      if (t.target) {
        const i = uqe(e);
        jA(i) && (e.focus(), i.toggleChecked());
      }
    });
  });
}
function GZf(t) {
  HZf(t, () => {
    t.preventDefault();
  });
}
function A00(t) {
  let e = t;
  for (; e;) {
    if (e.__lexicalEditor) return e.__lexicalEditor;
    e = e.parentNode;
  }
  return null;
}
function pIl() {
  const t = document.activeElement;
  return t != null && t.tagName === "LI" && t.parentNode != null && t.parentNode.__lexicalListType === "check" ? t : null;
}
function R00(t, e) {
  let n = e ? t.getPreviousSibling() : t.getNextSibling(),
    i = t;
  for (; n == null && jA(i);) i = i.getParentOrThrow().getParent(), i != null && (n = e ? i.getPreviousSibling() : i.getNextSibling());
  for (; jA(n);) {
    const r = e ? n.getLastChild() : n.getFirstChild();
    if (!ZS(r)) return n;
    n = e ? r.getLastChild() : r.getFirstChild();
  }
  return null;
}
function qZf(t, e, n) {
  const i = pIl();
  return i != null && e.update(() => {
    const r = uqe(i);
    if (!jA(r)) return;
    const s = R00(r, n);
    if (s != null) {
      s.selectStart();
      const o = e.getElementByKey(s.__key);
      o != null && (t.preventDefault(), setTimeout(() => {
        o.focus();
      }, 0));
    }
  }), !1;
}
var mIl,
  zZf = L({
    "LexicalCheckListPlugin.js"() {
      "use strict";

      E(), rxt(), UA(), ix(), AX(), _i(), mIl = 0;
    }
  }),
  P00 = L({
    "LexicalClearEditorPlugin.js"() {
      "use strict";

      E(), ix(), UA(), _i();
    }
  });
function M00(t) {
  const [e] = RS(),
    [n, i, r] = p00(t.nodeKey),
    s = o => {
      if (n() && upe(ku())) {
        o.preventDefault();
        const l = wP(t.nodeKey);
        VZf(l) && l.remove(), i(!1);
      }
      return !1;
    };
  return jn(() => {
    Zn(IMe(e.registerCommand(TQr, o => {
      const a = e.getElementByKey(t.nodeKey);
      return o.target === a ? (o.shiftKey || r(), i(!n), !0) : !1;
    }, vR), e.registerCommand(Y0i, s, vR), e.registerCommand(YEn, s, vR)));
  }), jn(() => {
    const o = e.getElementByKey(t.nodeKey);
    o !== null && (o.className = n() ? "selected" : "");
  }), null;
}
function D00() {
  return {
    node: F_s()
  };
}
function F_s() {
  return nPe(new GMi());
}
function VZf(t) {
  return t instanceof GMi;
}
var KZf,
  GMi,
  B_s = L({
    "LexicalHorizontalRuleNode.js"() {
      "use strict";

      E(), ut(), UA(), _i(), UA(), ix(), cIl(), AX(), KZf = Ud("INSERT_HORIZONTAL_RULE_COMMAND"), GMi = class Gdy extends qQr {
        static getType() {
          return "horizontalrule";
        }
        static clone(e) {
          return new Gdy(e.__key);
        }
        static importJSON(e) {
          return F_s();
        }
        static importDOM() {
          return {
            hr: () => ({
              conversion: D00,
              priority: 0
            })
          };
        }
        exportJSON() {
          return {
            type: "horizontalrule",
            version: 1
          };
        }
        exportDOM() {
          return {
            element: document.createElement("hr")
          };
        }
        createDOM() {
          return document.createElement("hr");
        }
        getTextContent() {
          return `
`;
        }
        isInline() {
          return !1;
        }
        updateDOM() {
          return !1;
        }
        decorate() {
          const e = this;
          return Ie(M00, {
            get nodeKey() {
              return e.__key;
            }
          });
        }
      };
    }
  });
function N00() {
  const [t] = RS();
  return Zn(t.registerCommand(KZf, e => {
    const n = ku();
    if (!Pc(n)) return !1;
    if (n.focus.getNode() !== null) {
      const r = F_s();
      fk0(r);
    }
    return !0;
  }, mb)), null;
}
var YZf = L({
  "LexicalHorizontalRulePlugin.js"() {
    "use strict";

    E(), ix(), B_s(), AX(), UA(), _i();
  }
});
function L00(t) {
  Zn(IMe(t.registerCommand(UZf, () => (dIl(t, "number"), !0), vR), t.registerCommand(BZf, () => (dIl(t, "bullet"), !0), vR), t.registerCommand($Zf, () => (w00(t), !0), vR), t.registerCommand(bqt, () => !!E00(), vR)));
}
var O00 = L({
  "useList.js"() {
    "use strict";

    E(), rxt(), AX(), UA(), _i();
  }
});
function F00() {
  const [t] = RS();
  return jn(() => {
    if (!t.hasNodes([ixt, act])) throw new Error("ListPlugin: ListNode and/or ListItemNode not registered on editor");
  }), L00(t), null;
}
var XZf = L({
    "LexicalListPlugin.js"() {
      "use strict";

      E(), rxt(), rxt(), _i(), ix(), O00();
    }
  }),
  B00 = L({
    "LexicalNodeEventPlugin.js"() {
      "use strict";

      E(), ix(), AX(), UA(), _i();
    }
  }),
  U00 = L({
    "LexicalNodeMenuPlugin.js"() {
      "use strict";

      E(), L_s();
    }
  }),
  j00 = L({
    "useLexicalIsContentEmpty.js"() {
      "use strict";

      E(), sIl(), _i(), xZf();
    }
  }),
  $00 = L({
    "LexicalNestedComposer.js"() {
      "use strict";

      E(), ut(), ix(), _i();
    }
  });
function H00(t, e) {
  const n = [];
  for (let i = 0; i < t.length; i++) {
    const r = e(t[i]);
    r !== null && n.push(r);
  }
  return n;
}
function W00(t) {
  const e = t.getNodes();
  if (H00(e, l => lja(l) && l.canIndent() ? l : null).length > 0) return !0;
  const i = t.anchor,
    r = t.focus,
    s = r.isBefore(i) ? r : i,
    o = s.getNode(),
    a = WEl(o);
  if (a.canIndent()) {
    const l = a.getKey();
    let c = cja();
    if (c.anchor.set(l, 0, "element"), c.focus.set(l, 0, "element"), c = nja(c), c.anchor.is(s)) return !0;
  }
  return !1;
}
function G00(t) {
  return t.registerCommand(Aot, e => {
    const n = ku();
    if (!Pc(n)) return !1;
    e.preventDefault();
    const i = W00(n) ? e.shiftKey ? PCt : Rot : X0i;
    return t.dispatchCommand(i, void 0);
  }, mb);
}
function q00() {
  const [t] = RS();
  return jn(() => {
    Zn(G00(t));
  }), null;
}
var QZf = L({
  "LexicalTabIndentationPlugin.js"() {
    "use strict";

    E(), ix(), UA(), _i(), AX();
  }
});
function z00(t) {
  const e = t.anchor;
  if (e.type !== "text") return null;
  const n = e.getNode();
  if (!n.isSimpleText()) return null;
  let i = e.offset;
  const r = n.getTextContent(),
    o = r.slice(i).search(/\s/);
  return o !== -1 ? i = i + o : i = r.length, n.getTextContent().slice(0, i);
}
function V00(t, e) {
  const n = al().getSelection();
  if (n === null || !n.isCollapsed) return !1;
  const i = n.anchorNode,
    r = t,
    s = n.anchorOffset;
  if (i == null || s == null) return !1;
  try {
    e.setStart(i, r), e.setEnd(i, s);
  } catch {
    return !1;
  }
  return !0;
}
function fIl(t) {
  let e = null;
  return t.getEditorState().read(() => {
    const n = ku();
    Pc(n) && (e = z00(n));
  }), e;
}
function K00(t, e) {
  return e !== 0 ? !1 : t.getEditorState().read(() => {
    const n = ku();
    if (Pc(n)) {
      const s = n.anchor.getNode().getPreviousSibling();
      return Au(s) && s.isTextEntity();
    }
    return !1;
  });
}
function Y00(t) {
  const [e] = RS(),
    [n, i] = Yt(null),
    r = $k0(n, i, t.anchorClassName, t.attachToElement),
    s = () => {
      t.onClose && t.onClose(), i(null);
    },
    o = a => {
      t.onOpen != null && n() === null && t.onOpen(a), i(a);
    };
  return jn(() => {
    const a = l => {
      l.target instanceof HTMLElement && !l.target.closest("." + (t.anchorClassName ?? ".typeahead-popover")) && s();
    };
    al().document.addEventListener("mousedown", a), Zn(() => {
      al().document.removeEventListener("mousedown", a);
    });
  }), jn(q_(n, () => {
    const a = () => {
        e.getEditorState().read(() => {
          const c = Ut.document.createRange(),
            u = ku(),
            d = fIl(e);
          if (!Pc(u) || !u.isCollapsed() || d === null || c === null) {
            t.onQueryChange(null), s();
            return;
          }
          const h = t.triggerFn(d, e);
          if (t.onQueryChange(h ? h.matchingString : null), h !== null && !K00(e, h.leadOffset) && V00(h.leadOffset, c) !== null) {
            nTd(() => o({
              getRect: () => c.getBoundingClientRect(),
              match: h
            }));
            return;
          }
          s();
        });
      },
      l = e.registerUpdateListener(a);
    Zn(() => {
      l();
    });
  })), Ie(Bt, {
    get when() {
      return n() !== null && e !== null;
    },
    get children() {
      return Ie(jk0, {
        close: s,
        get resolution() {
          return n();
        },
        editor: e,
        anchorElementRef: r,
        get options() {
          return t.options;
        },
        get menuRenderFn() {
          return t.menuRenderFn;
        },
        get onSelectOption() {
          return t.onSelectOption;
        },
        shouldSplitNodeWithQuery: !0
      });
    }
  });
}
var X00,
  ZZf = L({
    "LexicalTypeaheadMenuPlugin.js"() {
      "use strict";

      E(), ut(), _i(), qn(), Ns(), UA(), ix(), L_s(), X00 = Ud("SCROLL_TYPEAHEAD_OPTION_INTO_VIEW_COMMAND");
    }
  });
function Q00(t, e, n = 1e3) {
  const i = () => e() || vQf();
  jn(() => {
    Zn(bk0(t, i(), n));
  });
}
function Z00(t, e, n = 1e3, i, r, s) {
  const o = () => e() || vQf();
  jn(() => {
    Zn(yk0(t, o(), n, i, r, s));
  });
}
var JZf = L({
  "useHistory.js"() {
    "use strict";

    E(), x_s(), _i();
  }
});
function eJf(t) {
  const [e] = RS();
  return Q00(e, () => t.externalHistoryState), null;
}
var tJf = L({
    "LexicalHistoryPlugin.js"() {
      "use strict";

      E(), ix(), JZf(), x_s();
    }
  }),
  J00 = L({
    "api.js"() {
      "use strict";

      E(), D_s(), ix(), ix(), eIl(), Hk0(), rIl(), iZf(), TZf(), h00(), m00(), EZf(), cIl(), v00(), zZf(), P00(), B_s(), YZf(), XZf(), B00(), U00(), j00(), $00(), QZf(), ZZf(), rZf(), tJf();
    }
  });
function nJf(t) {
  return Au(t) && !HIt(t) && t.getTextContent() === "" && (t.isSegmented() || t.isToken());
}
function iJf(t) {
  return Au(t) && !HIt(t) && !t.isToken() && !t.isSegmented();
}
function ew0(t) {
  let e = t;
  for (; nJf(e);) e = e.getNextSibling();
  return iJf(e) ? e : null;
}
function rJf(t) {
  return nJf(t) && (HIt(t.getPreviousSibling()) || HIt(t.getNextSibling()));
}
function tw0(t) {
  if (!rJf(t)) return;
  const e = t.getPreviousSibling(),
    n = t.getNextSibling(),
    i = ku();
  if (Pc(i) && i.isCollapsed() && i.anchor.type === "text" && i.anchor.key === t.getKey()) {
    const r = ew0(n);
    r ? r.select(0, 0) : iJf(e) && e.select();
  }
  t.remove();
}
function nw0() {
  for (const t of fg().getAllTextNodes()) tw0(t);
}
function iw0(t) {
  return t.registerMutationListener(_qe, e => {
    if (t.isComposing()) return;
    let n = !1;
    t.getEditorState().read(() => {
      for (const [i, r] of e) {
        if (r === "destroyed") continue;
        const s = wP(i);
        if (s && rJf(s)) {
          n = !0;
          break;
        }
      }
    }), n && t.update(() => {
      nw0();
    });
  });
}
var rw0 = L({
    "mentionBoundaryCaret.js"() {
      "use strict";

      E(), D0(), GIt();
    }
  }),
  gIl,
  sJf = L({
    "broadcast.js"() {
      "use strict";

      E(), Ns(), bi(), qt(), Ve(), gIl = class extends at {
        constructor(t) {
          if (super(), this.channelName = t, this._onDidReceiveData = this._register(new Ze()), this.onDidReceiveData = this._onDidReceiveData.event, "BroadcastChannel" in Ut) try {
            this.broadcastChannel = new BroadcastChannel(t);
            const e = n => {
              this._onDidReceiveData.fire(n.data);
            };
            this.broadcastChannel.addEventListener("message", e), this._register(On(() => {
              this.broadcastChannel && (this.broadcastChannel.removeEventListener("message", e), this.broadcastChannel.close());
            }));
          } catch (e) {
            console.warn("Error while creating broadcast channel. Falling back to localStorage.", sg(e));
          }
          this.broadcastChannel || (this.channelName = `BroadcastDataChannel.${t}`, this.createBroadcastChannel());
        }
        createBroadcastChannel() {
          const t = e => {
            e.key === this.channelName && e.newValue && this._onDidReceiveData.fire(JSON.parse(e.newValue));
          };
          Ut.addEventListener("storage", t), this._register(On(() => Ut.removeEventListener("storage", t)));
        }
        postData(t) {
          this.broadcastChannel ? this.broadcastChannel.postMessage(t) : (localStorage.removeItem(this.channelName), localStorage.setItem(this.channelName, JSON.stringify(t)));
        }
      };
    }
  });
async function oJf(t) {
  const e = [],
    n = Zk.uriList.toLowerCase();
  if (t.has(n)) try {
    const i = await t.get(n)?.asString(),
      r = JSON.stringify(IHe.parse(i ?? ""));
    e.push(...Ddh(r));
  } catch {}
  return e;
}
function LMn(t, e, n, i) {
  if (e.length === 0 || !n.dataTransfer) return;
  const r = t.get(lv),
    s = t.get(mr),
    o = t.get(Vr),
    a = t.get(Kp),
    l = xm(e.map(p => st.isUri(p) ? {
      resource: p
    } : Vna(p) ? st.isUri(p.editor.resource) ? {
      resource: p.editor.resource
    } : void 0 : {
      ...p,
      resource: p.selection ? PZ(p.resource, p.selection) : p.resource
    })),
    c = l.filter(({
      resource: p
    }) => o.hasProvider(p));
  if (!i?.disableStandardTransfer) {
    const p = La ? `\r
` : `
`;
    n.dataTransfer.setData(dF.TEXT, c.map(({
      resource: g
    }) => a.getUriLabel(g, {
      noPrefix: !0
    })).join(p));
    const f = c.find(({
      isDirectory: g
    }) => !g);
    if (f) {
      const g = Gp.uriToFileUri(f.resource);
      g.scheme === Mt.file && n.dataTransfer.setData(dF.DOWNLOAD_URL, [Zk.binary, Ta(f.resource), g.toString()].join(":"));
    }
  }
  const u = c.filter(({
    isDirectory: p
  }) => !p);
  u.length && n.dataTransfer.setData(dF.RESOURCES, JSON.stringify(u.map(({
    resource: p
  }) => p.toString())));
  const d = Ui.as(Lbn.DragAndDropContribution).getAll();
  for (const p of d) p.setData(l, n);
  const h = [];
  for (const p of e) {
    let f;
    if (Vna(p)) {
      const g = p.editor.toUntyped({
        preserveViewState: p.groupId
      });
      g && (f = {
        ...g,
        resource: $m.getCanonicalUri(g)
      });
    } else if (st.isUri(p)) {
      const {
        selection: g,
        uri: _
      } = A8t(p);
      f = {
        resource: _,
        options: g ? {
          selection: g
        } : void 0
      };
    } else p.isDirectory || (f = {
      resource: p.resource,
      options: {
        selection: p.selection
      }
    });
    if (f) {
      {
        const g = f.resource;
        if (g) {
          const _ = r.files.get(g);
          _ && (typeof f.languageId != "string" && (f.languageId = _.getLanguageId()), typeof f.encoding != "string" && (f.encoding = _.getEncoding()), typeof f.contents != "string" && _.isDirty() && !_.textEditorModel.isTooLargeForHeapOperation() && (f.contents = _.textEditorModel.getValue())), f.options?.viewState || (f.options = {
            ...f.options,
            viewState: (() => {
              for (const b of s.visibleEditorPanes) if (Xc(b.input.resource, g)) {
                const y = b.getViewState();
                if (y) return y;
              }
            })()
          });
        }
      }
      h.push(f);
    }
  }
  if (h.length) {
    n.dataTransfer.setData(woe.EDITORS, Kvd(h));
    const p = [];
    for (const f of h) f.resource ? p.push(f.options?.selection ? PZ(f.resource, f.options.selection) : f.resource) : sne(f) ? f.modified.resource && p.push(f.modified.resource) : U6e(f) ? f.primary.resource && p.push(f.primary.resource) : RRe(f) && p.push(f.result.resource);
    i?.disableStandardTransfer || n.dataTransfer.setData(Zk.uriList, IHe.create(p.slice(0, 1))), n.dataTransfer.setData(dF.INTERNAL_URI_LIST, IHe.create(p));
  }
}
function bXt(t, e, n) {
  t && (t.dropEffect = n ? e : "none");
}
function aJf() {
  return uJf.isDraggedOver;
}