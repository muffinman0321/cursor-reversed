var p0h,
  m0h,
  f0h,
  g0h,
  Joa,
  v0h,
  _0h,
  eaa,
  $3r,
  b0h,
  y0h,
  taa,
  tC1,
  naa,
  iaa,
  raa,
  Tit,
  S0h,
  nC1,
  k0h,
  U0e = L({
    "index.js"() {
      E(), O3r(), Dy(), Aw1(), n0h(), p0h = (...t) => e => {
        t.forEach(n => {
          typeof n == "function" ? n(e) : n && (n.current = e);
        });
      }, m0h = ({
        contentComponent: t
      }) => {
        const e = RUt.useSyncExternalStore(t.subscribe, t.getSnapshot, t.getServerSnapshot);
        return DUt(c0h, {
          children: Object.values(e)
        });
      }, f0h = class extends MUt.Component {
        constructor(t) {
          var e;
          super(t), this.editorContentRef = MUt.createRef(), this.initialized = !1, this.state = {
            hasContentComponentInitialized: !!((e = t.editor) != null && e.contentComponent)
          };
        }
        componentDidMount() {
          this.init();
        }
        componentDidUpdate() {
          this.init();
        }
        init() {
          var t;
          const e = this.props.editor;
          if (e && !e.isDestroyed && (t = e.view.dom) != null && t.parentNode) {
            if (e.contentComponent) return;
            const n = this.editorContentRef.current;
            n.append(...e.view.dom.parentNode.childNodes), e.setOptions({
              element: n
            }), e.contentComponent = Qw1(), this.state.hasContentComponentInitialized || (this.unsubscribeToContentComponent = e.contentComponent.subscribe(() => {
              this.setState(i => i.hasContentComponentInitialized ? i : {
                hasContentComponentInitialized: !0
              }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent();
            })), e.createNodeViews(), this.initialized = !0;
          }
        }
        componentWillUnmount() {
          var t;
          const e = this.props.editor;
          if (e) {
            this.initialized = !1, e.isDestroyed || e.view.setProps({
              nodeViews: {}
            }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent(), e.contentComponent = null;
            try {
              if (!((t = e.view.dom) != null && t.parentNode)) return;
              const n = document.createElement("div");
              n.append(...e.view.dom.parentNode.childNodes), e.setOptions({
                element: n
              });
            } catch {}
          }
        }
        render() {
          const {
            editor: t,
            innerRef: e,
            ...n
          } = this.props;
          return Xw1(c0h, {
            children: [DUt("div", {
              ref: p0h(e, this.editorContentRef),
              ...n
            }), t?.contentComponent && DUt(m0h, {
              contentComponent: t.contentComponent
            })]
          });
        }
      }, g0h = Hw1((t, e) => {
        const n = MUt.useMemo(() => Math.floor(Math.random() * 4294967295).toString(), [t.editor]);
        return MUt.createElement(f0h, {
          key: n,
          innerRef: e,
          ...t
        });
      }), Joa = MUt.memo(g0h), v0h = typeof window < "u" ? Ww1 : i0h, _0h = class {
        constructor(t) {
          this.transactionNumber = 0, this.lastTransactionNumber = 0, this.subscribers = new Set(), this.editor = t, this.lastSnapshot = {
            editor: t,
            transactionNumber: 0
          }, this.getSnapshot = this.getSnapshot.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.watch = this.watch.bind(this), this.subscribe = this.subscribe.bind(this);
        }
        getSnapshot() {
          return this.transactionNumber === this.lastTransactionNumber ? this.lastSnapshot : (this.lastTransactionNumber = this.transactionNumber, this.lastSnapshot = {
            editor: this.editor,
            transactionNumber: this.transactionNumber
          }, this.lastSnapshot);
        }
        getServerSnapshot() {
          return {
            editor: null,
            transactionNumber: 0
          };
        }
        subscribe(t) {
          return this.subscribers.add(t), () => {
            this.subscribers.delete(t);
          };
        }
        watch(t) {
          if (this.editor = t, this.editor) {
            const e = () => {
                this.transactionNumber += 1, this.subscribers.forEach(i => i());
              },
              n = this.editor;
            return n.on("transaction", e), () => {
              n.off("transaction", e);
            };
          }
        }
      }, eaa = process.env.NODE_ENV !== "production", $3r = typeof window > "u", b0h = $3r || !!(typeof window < "u" && window.next), y0h = class Ouy {
        constructor(e) {
          this.editor = null, this.subscriptions = new Set(), this.isComponentMounted = !1, this.previousDeps = null, this.instanceId = "", this.options = e, this.subscriptions = new Set(), this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
        }
        setEditor(e) {
          this.editor = e, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach(n => n());
        }
        getInitialEditor() {
          if (this.options.current.immediatelyRender === void 0) {
            if ($3r || b0h) {
              if (eaa) throw new Error("Tiptap Error: SSR has been detected, please set `immediatelyRender` explicitly to `false` to avoid hydration mismatches.");
              return null;
            }
            return this.createEditor();
          }
          if (this.options.current.immediatelyRender && $3r && eaa) throw new Error("Tiptap Error: SSR has been detected, and `immediatelyRender` has been set to `true` this is an unsupported configuration that may result in errors, explicitly set `immediatelyRender` to `false` to avoid hydration mismatches.");
          return this.options.current.immediatelyRender ? this.createEditor() : null;
        }
        createEditor() {
          const e = {
            ...this.options.current,
            onBeforeCreate: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onBeforeCreate) == null ? void 0 : s.call(r, ...i);
            },
            onBlur: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onBlur) == null ? void 0 : s.call(r, ...i);
            },
            onCreate: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onCreate) == null ? void 0 : s.call(r, ...i);
            },
            onDestroy: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onDestroy) == null ? void 0 : s.call(r, ...i);
            },
            onFocus: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onFocus) == null ? void 0 : s.call(r, ...i);
            },
            onSelectionUpdate: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onSelectionUpdate) == null ? void 0 : s.call(r, ...i);
            },
            onTransaction: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onTransaction) == null ? void 0 : s.call(r, ...i);
            },
            onUpdate: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onUpdate) == null ? void 0 : s.call(r, ...i);
            },
            onContentError: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onContentError) == null ? void 0 : s.call(r, ...i);
            },
            onDrop: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onDrop) == null ? void 0 : s.call(r, ...i);
            },
            onPaste: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onPaste) == null ? void 0 : s.call(r, ...i);
            },
            onDelete: (...i) => {
              var r, s;
              return (s = (r = this.options.current).onDelete) == null ? void 0 : s.call(r, ...i);
            }
          };
          return new _kh(e);
        }
        getEditor() {
          return this.editor;
        }
        getServerSnapshot() {
          return null;
        }
        subscribe(e) {
          return this.subscriptions.add(e), () => {
            this.subscriptions.delete(e);
          };
        }
        static compareOptions(e, n) {
          return Object.keys(e).every(i => ["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(i) ? !0 : i === "extensions" && e.extensions && n.extensions ? e.extensions.length !== n.extensions.length ? !1 : e.extensions.every((r, s) => {
            var o;
            return r === ((o = n.extensions) == null ? void 0 : o[s]);
          }) : e[i] === n[i]);
        }
        onRender(e) {
          return () => (this.isComponentMounted = !0, clearTimeout(this.scheduledDestructionTimeout), this.editor && !this.editor.isDestroyed && e.length === 0 ? Ouy.compareOptions(this.options.current, this.editor.options) || this.editor.setOptions({
            ...this.options.current,
            editable: this.editor.isEditable
          }) : this.refreshEditorInstance(e), () => {
            this.isComponentMounted = !1, this.scheduleDestroy();
          });
        }
        refreshEditorInstance(e) {
          if (this.editor && !this.editor.isDestroyed) {
            if (this.previousDeps === null) {
              this.previousDeps = e;
              return;
            }
            if (this.previousDeps.length === e.length && this.previousDeps.every((i, r) => i === e[r])) return;
          }
          this.editor && !this.editor.isDestroyed && this.editor.destroy(), this.setEditor(this.createEditor()), this.previousDeps = e;
        }
        scheduleDestroy() {
          const e = this.instanceId,
            n = this.editor;
          this.scheduledDestructionTimeout = setTimeout(() => {
            if (this.isComponentMounted && this.instanceId === e) {
              n && n.setOptions(this.options.current);
              return;
            }
            n && !n.isDestroyed && (n.destroy(), this.instanceId === e && this.setEditor(null));
          }, 1);
        }
      }, taa = o0h({
        editor: null
      }), tC1 = taa.Consumer, naa = () => a0h(taa), iaa = o0h({
        onDragStart: () => {},
        nodeViewContentChildren: void 0,
        nodeViewContentRef: () => {}
      }), raa = () => a0h(iaa), Tit = MUt.forwardRef((t, e) => {
        const {
            onDragStart: n
          } = raa(),
          i = t.as || "div";
        return DUt(i, {
          ...t,
          ref: e,
          "data-node-view-wrapper": "",
          onDragStart: n,
          style: {
            whiteSpace: "normal",
            ...t.style
          }
        });
      }), S0h = class {
        constructor(t, {
          editor: e,
          props: n = {},
          as: i = "div",
          className: r = ""
        }) {
          this.ref = null, this.id = Math.floor(Math.random() * 4294967295).toString(), this.component = t, this.editor = e, this.props = n, this.element = document.createElement(i), this.element.classList.add("react-renderer"), r && this.element.classList.add(...r.split(" ")), this.editor.isInitialized ? Yw1(() => {
            this.render();
          }) : queueMicrotask(() => {
            this.render();
          });
        }
        render() {
          var t;
          const e = this.component,
            n = this.props,
            i = this.editor,
            r = eC1(),
            s = Jw1(e),
            o = {
              ...n
            };
          o.ref && !(r || s) && delete o.ref, !o.ref && (r || s) && (o.ref = a => {
            this.ref = a;
          }), this.reactElement = DUt(e, {
            ...o
          }), (t = i?.contentComponent) == null || t.setRenderer(this.id, this);
        }
        updateProps(t = {}) {
          this.props = {
            ...this.props,
            ...t
          }, this.render();
        }
        destroy() {
          var t;
          const e = this.editor;
          (t = e?.contentComponent) == null || t.removeRenderer(this.id);
          try {
            this.element && this.element.parentNode && this.element.parentNode.removeChild(this.element);
          } catch {}
        }
        updateAttributes(t) {
          Object.keys(t).forEach(e => {
            this.element.setAttribute(e, t[e]);
          });
        }
      }, nC1 = MUt.createContext({
        markViewContentRef: () => {}
      }), k0h = class extends kkh {
        constructor(t, e, n) {
          if (super(t, e, n), this.selectionRafId = null, !this.node.isLeaf) {
            this.options.contentDOMElementTag ? this.contentDOMElement = document.createElement(this.options.contentDOMElementTag) : this.contentDOMElement = document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement.dataset.nodeViewContentReact = "", this.contentDOMElement.dataset.nodeViewWrapper = "", this.contentDOMElement.style.whiteSpace = "inherit";
            const i = this.dom.querySelector("[data-node-view-content]");
            if (!i) return;
            i.appendChild(this.contentDOMElement);
          }
        }
        mount() {
          const t = {
            editor: this.editor,
            node: this.node,
            decorations: this.decorations,
            innerDecorations: this.innerDecorations,
            view: this.view,
            selected: !1,
            extension: this.extension,
            HTMLAttributes: this.HTMLAttributes,
            getPos: () => this.getPos(),
            updateAttributes: (l = {}) => this.updateAttributes(l),
            deleteNode: () => this.deleteNode(),
            ref: zw1()
          };
          if (!this.component.displayName) {
            const l = c => c.charAt(0).toUpperCase() + c.substring(1);
            this.component.displayName = l(this.extension.name);
          }
          const i = {
              onDragStart: this.onDragStart.bind(this),
              nodeViewContentRef: l => {
                l && this.contentDOMElement && l.firstChild !== this.contentDOMElement && (l.hasAttribute("data-node-view-wrapper") && l.removeAttribute("data-node-view-wrapper"), l.appendChild(this.contentDOMElement));
              }
            },
            r = this.component,
            s = Vw1(l => DUt(iaa.Provider, {
              value: i,
              children: qw1(r, l)
            }));
          s.displayName = "ReactNodeView";
          let o = this.node.isInline ? "span" : "div";
          this.options.as && (o = this.options.as);
          const {
            className: a = ""
          } = this.options;
          this.handleSelectionUpdate = this.handleSelectionUpdate.bind(this), this.renderer = new S0h(s, {
            editor: this.editor,
            props: t,
            as: o,
            className: `node-${this.node.type.name} ${a}`.trim()
          }), this.editor.on("selectionUpdate", this.handleSelectionUpdate), this.updateElementAttributes();
        }
        get dom() {
          var t;
          if (this.renderer.element.firstElementChild && !((t = this.renderer.element.firstElementChild) != null && t.hasAttribute("data-node-view-wrapper"))) throw Error("Please use the NodeViewWrapper component for your node view.");
          return this.renderer.element;
        }
        get contentDOM() {
          return this.node.isLeaf ? null : this.contentDOMElement;
        }
        handleSelectionUpdate() {
          this.selectionRafId && (cancelAnimationFrame(this.selectionRafId), this.selectionRafId = null), this.selectionRafId = requestAnimationFrame(() => {
            this.selectionRafId = null;
            const {
                from: t,
                to: e
              } = this.editor.state.selection,
              n = this.getPos();
            if (typeof n == "number") if (t <= n && e >= n + this.node.nodeSize) {
              if (this.renderer.props.selected) return;
              this.selectNode();
            } else {
              if (!this.renderer.props.selected) return;
              this.deselectNode();
            }
          });
        }
        update(t, e, n) {
          const i = r => {
            this.renderer.updateProps(r), typeof this.options.attrs == "function" && this.updateElementAttributes();
          };
          if (t.type !== this.node.type) return !1;
          if (typeof this.options.update == "function") {
            const r = this.node,
              s = this.decorations,
              o = this.innerDecorations;
            return this.node = t, this.decorations = e, this.innerDecorations = n, this.options.update({
              oldNode: r,
              oldDecorations: s,
              newNode: t,
              newDecorations: e,
              oldInnerDecorations: o,
              innerDecorations: n,
              updateProps: () => i({
                node: t,
                decorations: e,
                innerDecorations: n
              })
            });
          }
          return t === this.node && this.decorations === e && this.innerDecorations === n || (this.node = t, this.decorations = e, this.innerDecorations = n, i({
            node: t,
            decorations: e,
            innerDecorations: n
          })), !0;
        }
        selectNode() {
          this.renderer.updateProps({
            selected: !0
          }), this.renderer.element.classList.add("ProseMirror-selectednode");
        }
        deselectNode() {
          this.renderer.updateProps({
            selected: !1
          }), this.renderer.element.classList.remove("ProseMirror-selectednode");
        }
        destroy() {
          this.renderer.destroy(), this.editor.off("selectionUpdate", this.handleSelectionUpdate), this.contentDOMElement = null, this.selectionRafId && (cancelAnimationFrame(this.selectionRafId), this.selectionRafId = null);
        }
        updateElementAttributes() {
          if (this.options.attrs) {
            let t = {};
            if (typeof this.options.attrs == "function") {
              const e = this.editor.extensionManager.attributes,
                n = Ldi(this.node, e);
              t = this.options.attrs({
                node: this.node,
                HTMLAttributes: n
              });
            } else t = this.options.attrs;
            this.renderer.updateAttributes(t);
          }
        }
      };
    }
  });
import { c as iC1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as rC1 } from "./react-runtime/react/esm-index-production.js";
function NUt(t) {
  return `${t.boardId}
${t.cardId}`;
}
function saa() {
  for (const t of G3r) t();
}
function Wdi(t) {
  X6e = t, zdi = new Set(t.map(NUt)), saa();
}
function s1n(t) {
  return t !== null && "closest" in t ? t : null;
}
function w0h(t) {
  if (t.button !== 0) return;
  const e = s1n(t.target);
  e === null || e.closest("[data-project-card-id], a[href], button, input, select, textarea, [role='button'], [role='link']") || e.closest("[data-project-surface]") && Y6e();
}
function C0h(t) {
  t.key === "Escape" && Y6e();
}
function T0h() {
  Y6e();
}
function E0h(t) {
  const e = s1n(t.target);
  e === null || e.querySelector(`[${LUt}="true"]`) === null || Y6e();
}
function H3r(t) {
  const e = X6e.length === 0 ? void 0 : t;
  e !== $Re && ($Re !== void 0 && ($Re.removeEventListener("pointerdown", w0h), $Re.removeEventListener("keydown", C0h), $Re.removeEventListener("scroll", E0h, !0), $Re.defaultView?.removeEventListener("pagehide", T0h)), $Re = e, $Re !== void 0 && ($Re.addEventListener("pointerdown", w0h), $Re.addEventListener("keydown", C0h), $Re.addEventListener("scroll", E0h, {
    capture: !0,
    passive: !0
  }), $Re.defaultView?.addEventListener("pagehide", T0h)));
}
function I0h(t, e) {
  const n = NUt(t),
    i = zdi.has(n);
  e.additive ? Wdi(i ? X6e.filter(r => NUt(r) !== n) : [...X6e, t]) : Wdi(X6e.length === 1 && i ? [] : [t]), H3r(e.document);
}
function x0h(t, e) {
  t.length === X6e.length && t.every((i, r) => NUt(i) === NUt(X6e[r])) || Wdi(t), H3r(t.length === 0 ? void 0 : e.document);
}
function A0h(t, e) {
  zdi.has(NUt(t)) || (Wdi([...X6e, t]), H3r(e.document));
}
function Y6e() {
  X6e.length !== 0 && (Wdi([]), H3r(void 0));
}
function Gdi() {
  return X6e;
}
function R0h(t) {
  t ? (q3r = !0, a1n = !0, Vdi = !1) : q3r = !1, saa();
}
function P0h() {
  a1n && (Vdi = !0);
}
function M0h() {
  !q3r && a1n && Vdi && (a1n = !1, Vdi = !1, saa());
}
function D0h() {
  return a1n;
}
function W3r(t) {
  return G3r.add(t), () => {
    G3r.delete(t);
  };
}
function N0h(t) {
  const e = iC1(2);
  let n;
  return e[0] !== t ? (n = () => zdi.has(NUt(t)), e[0] = t, e[1] = n) : n = e[1], rC1(W3r, n);
}
var LUt,
  o1n,
  Eit,
  qdi,
  X6e,
  zdi,
  G3r,
  $Re,
  q3r,
  a1n,
  Vdi,
  oaa = L({
    "projectCardSelection.js"() {
      "use strict";

      E(), LUt = "data-project-card-selected", o1n = "data-project-card-title", Eit = "data-project-board-id", qdi = "data-project-card-selection-value", X6e = [], zdi = new Set(), G3r = new Set(), q3r = !1, a1n = !1, Vdi = !1;
    }
  });
import { jsx as L0h } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sC1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as oC1, useRef as aC1, useState as lC1, useCallback as aaa, useEffect as cC1, useMemo as uC1 } from "./react-runtime/react/esm-index-production.js";
import { createPortal as dC1 } from "./react-runtime/react-dom/esm-index-production.js";
function O0h(t, e) {
  return {
    left: Math.min(t.x, e.x),
    top: Math.min(t.y, e.y),
    width: Math.abs(t.x - e.x),
    height: Math.abs(t.y - e.y)
  };
}
function F0h(t, e) {
  return t.filter(({
    rect: n
  }) => n.left < e.left + e.width && n.left + n.width > e.left && n.top < e.top + e.height && n.top + n.height > e.top).map(({
    id: n
  }) => n);
}
function hC1() {
  return {
    rect: null,
    portalTarget: null,
    listeners: new Set()
  };
}
function B0h(t, e) {
  t.rect = e;
  for (const n of t.listeners) n();
}
function pC1(t) {
  const e = sC1(11),
    {
      store: n
    } = t;
  let i;
  e[0] !== n.listeners ? (i = c => (n.listeners.add(c), () => {
    n.listeners.delete(c);
  }), e[0] = n.listeners, e[1] = i) : i = e[1];
  let r;
  e[2] !== n.rect ? (r = () => n.rect, e[2] = n.rect, e[3] = r) : r = e[3];
  const s = oC1(i, r);
  if (s === null || n.portalTarget === null) return null;
  let o;
  e[4] !== s ? (o = yn(laa.overlay, laa.overlayRect(s)), e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] !== o ? (a = L0h("div", {
    "data-project-card-marquee": !0,
    ...o
  }), e[6] = o, e[7] = a) : a = e[7];
  let l;
  return e[8] !== n.portalTarget || e[9] !== a ? (l = dC1(a, n.portalTarget), e[8] = n.portalTarget, e[9] = a, e[10] = l) : l = e[10], l;
}
function U0h(t) {
  const e = aC1(null),
    [n] = lC1(hC1),
    i = aaa(() => {
      const a = e.current;
      a !== null && (e.current = null, a.dispose(), a.dragging && (a.doc.body.style.userSelect = a.previousBodyUserSelect), B0h(n, null));
    }, [n]);
  cC1(() => i, [i]);
  const r = aaa(a => {
      const l = e.current;
      if (l === null) return;
      if (a.buttons === 0) {
        i();
        return;
      }
      if (!l.dragging) {
        if (Math.max(Math.abs(a.clientX - l.startX), Math.abs(a.clientY - l.startY)) < j0h) return;
        l.dragging = !0, l.cardRects = [...l.container.querySelectorAll("[data-project-card-id]")].map(d => ({
          id: d.getAttribute("data-project-card-id") ?? "",
          rect: d.getBoundingClientRect()
        })), l.previousBodyUserSelect = l.doc.body.style.userSelect, l.doc.body.style.userSelect = "none", l.doc.defaultView?.getSelection()?.removeAllRanges();
      }
      const c = O0h({
        x: l.startX,
        y: l.startY
      }, {
        x: a.clientX,
        y: a.clientY
      });
      B0h(n, c), x0h(F0h(l.cardRects, c).map(u => ({
        boardId: l.boardId,
        cardId: u
      })), {
        document: l.doc
      });
    }, [i, n]),
    s = aaa(a => {
      if (a.button !== 0 || e.current !== null) return;
      const l = s1n(a.target);
      if (l === null || l.closest("[data-project-card-id], a, button, input, textarea, [role='button'], [role='menu'], [data-radix-popper-content-wrapper], [data-project-list-overflow-toggle]") || l.isContentEditable === !0) return;
      Y6e();
      const c = a.currentTarget,
        u = c.ownerDocument,
        d = u.defaultView;
      n.portalTarget = u.body;
      const h = () => {
        u.removeEventListener("pointermove", r), u.removeEventListener("pointerup", i), u.removeEventListener("pointercancel", i), d?.removeEventListener("blur", i);
      };
      e.current = {
        boardId: t,
        container: c,
        doc: u,
        startX: a.clientX,
        startY: a.clientY,
        dragging: !1,
        cardRects: [],
        previousBodyUserSelect: "",
        dispose: h
      }, u.addEventListener("pointermove", r), u.addEventListener("pointerup", i), u.addEventListener("pointercancel", i), d?.addEventListener("blur", i);
    }, [t, i, r, n]),
    o = uC1(() => L0h(pC1, {
      store: n
    }), [n]);
  return {
    handleMarqueePointerDown: s,
    marqueeOverlay: o
  };
}
var j0h,
  laa,
  $0h = L({
    "useProjectCardMarquee.js"() {
      "use strict";

      E(), Za(), oaa(), j0h = 4, laa = {
        overlay: {
          kVAEAm: "ui-ixxii4",
          kY2c9j: "ui-11uqc5h",
          kfzvcC: "ui-47corl",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-c7gpuc",
          k26BEO: "ui-lca7l4",
          kL6WhQ: "ui-vgqpvx",
          kaZRDh: "ui-12iwwwz",
          kWkggS: "ui-gsjhps",
          $$css: !0
        },
        overlayRect: t => [{
          kbCHJM: t.left != null ? "ui-gq9j65" : t.left,
          k87sOh: t.top != null ? "ui-jbys53" : t.top,
          kzqmXN: t.width != null ? "ui-5lhr3w" : t.width,
          kZKoxP: t.height != null ? "ui-16ye13r" : t.height,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.left),
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.top),
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.width),
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.height)
        }]
      };
    }
  });
import * as H0h from "./react-runtime/react/esm-index-production.js";
function mC1(t, e = "mui") {
  const [n, i] = H0h.useState(t),
    r = t || n;
  return H0h.useEffect(() => {
    n == null && (caa += 1, i(`${e}-${caa}`));
  }, [n, e]), r;
}
function OSt(t, e) {
  if (uaa !== void 0) {
    const n = uaa();
    return t ?? (e ? `${e}-${n}` : n);
  }
  return mC1(t, e);
}
var caa,
  uaa,
  OUt = L({
    "useId.js"() {
      E(), fyn(), caa = 0, uaa = HHe.useId;
    }
  });
function pR(t) {
  return OSt(t, "base-ui");
}
var b2 = L({
  "useBaseUiId.js"() {
    E(), OUt();
  }
});
import * as W0h from "./react-runtime/react/esm-index-production.js";
function Fz() {
  return W0h.useContext(z3r);
}
var z3r,
  Bz = L({
    "LabelableContext.js"() {
      E(), kE(), z3r = W0h.createContext({
        controlId: void 0,
        registerControlId: eC,
        resetControlId: eC,
        labelId: void 0,
        setLabelId: eC,
        messageIds: [],
        setMessageIds: eC,
        getDescriptionProps: t => t
      }), process.env.NODE_ENV !== "production" && (z3r.displayName = "LabelableContext");
    }
  });
import * as Kdi from "./react-runtime/react/esm-index-production.js";
import { jsx as fC1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var V3r,
  G0h = L({
    "LabelableProvider.js"() {
      E(), L1(), $Y(), b2(), Bz(), V3r = function (e) {
        const n = pR(),
          [i, r] = Kdi.useState(n),
          [s, o] = Kdi.useState(),
          [a, l] = Kdi.useState([]),
          c = i === void 0 ? n : i,
          u = pB(() => new Map()),
          {
            messageIds: d
          } = Fz(),
          h = Uc((_, b) => {
            const y = u.current;
            b === void 0 ? y.delete(_) : y.set(_, b), r(S => {
              if (y.size === 0) return S;
              let k;
              for (const w of y.values()) {
                if (w === S) return S;
                k === void 0 && (k = w);
              }
              return k;
            });
          }),
          p = Uc(() => {
            u.current.size === 0 && r(n);
          }),
          f = Kdi.useCallback(_ => {
            const b = _["aria-describedby"] ? _["aria-describedby"].split(" ") : [];
            return b.push(...d, ...a), {
              ..._,
              "aria-describedby": Array.from(new Set(b)).join(" ") || void 0
            };
          }, [d, a]),
          g = Kdi.useMemo(() => ({
            controlId: c,
            registerControlId: h,
            resetControlId: p,
            labelId: s,
            setLabelId: o,
            messageIds: a,
            setMessageIds: l,
            getDescriptionProps: f
          }), [c, h, p, s, o, a, l, f]);
        return fC1(z3r.Provider, {
          value: g,
          children: e.children
        });
      }, process.env.NODE_ENV !== "production" && (V3r.displayName = "LabelableProvider");
    }
  });
import * as gC1 from "./react-runtime/react/esm-index-production.js";
function daa(t, e, n, i = !0, r) {
  const [s, o] = gC1.useState(),
    a = pR(r ? `${r}-label` : void 0),
    l = t ?? e ?? s;
  return Ru(() => {
    const c = t || e || !i ? void 0 : vC1(n.current, a);
    s !== c && o(c);
  }), l;
}
function vC1(t, e) {
  const n = _C1(t);
  if (n) return !n.id && e && (n.id = e), n.id || void 0;
}
function _C1(t) {
  if (!t) return;
  const e = t.parentElement;
  if (e && e.tagName === "LABEL") return e;
  const n = t.id;
  if (n) {
    const r = t.nextElementSibling;
    if (r && r.htmlFor === n) return r;
  }
  const i = t.labels;
  return i && i[0];
}
var haa = L({
  "useAriaLabelledBy.js"() {
    E(), Kv(), b2();
  }
});
import * as q0h from "./react-runtime/react/esm-index-production.js";
function Q6e(t = {}) {
  const {
      id: e,
      enabled: n = !0
    } = t,
    {
      controlId: i,
      registerControlId: r,
      resetControlId: s
    } = Fz(),
    o = pR(),
    a = pB(() => Symbol()),
    l = q0h.useRef(!1),
    c = q0h.useRef(!1),
    u = Uc(() => {
      !l.current || r === eC || (l.current = !1, r(a.current, void 0));
    });
  return Ru(() => {
    if (!n || r === eC) {
      u();
      return;
    }
    let d;
    if (e !== void 0) c.current = !0, d = e;else if (c.current) d = o;else {
      s();
      return;
    }
    if (d === void 0) {
      u();
      return;
    }
    l.current = !0, r(a.current, d);
  }, [e, n, r, s, o, a, u]), Ru(() => u, [u]), (n ? i : void 0) ?? e ?? o;
}
var Z6e = L({
  "useLabelableId.js"() {
    E(), Kv(), L1(), $Y(), b2(), Bz(), kE();
  }
});
function bC1() {
  if (typeof navigator > "u") return {
    userAgent: "",
    platform: "",
    maxTouchPoints: 0
  };
  if (process.env.NODE_ENV !== "production") {
    const t = navigator.userAgentData;
    if (t && Array.isArray(t.brands)) return {
      userAgent: t.brands.map(({
        brand: e,
        version: n
      }) => `${e}/${n}`).join(" "),
      platform: t.platform ?? navigator.platform ?? "",
      maxTouchPoints: navigator.maxTouchPoints ?? 0
    };
  }
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform ?? "",
    maxTouchPoints: navigator.maxTouchPoints ?? 0
  };
}
var z0h,
  V0h,
  K0h,
  Ydi,
  FUt,
  paa = L({
    "shared.js"() {
      E(), {
        userAgent: z0h,
        platform: V0h,
        maxTouchPoints: K0h
      } = bC1(), Ydi = z0h.toLowerCase(), FUt = V0h.toLowerCase();
    }
  }),
  BUt,
  maa,
  l1n,
  K3r,
  yC1,
  SC1,
  Y0h,
  Iit = L({
    "os.js"() {
      E(), paa(), BUt = /^i(os$|p)/.test(FUt) || FUt === "macintel" && K0h > 1, maa = "android", l1n = FUt === maa || Ydi.includes(maa), K3r = !BUt && FUt.startsWith("mac"), yC1 = FUt.startsWith("win"), SC1 = !l1n && /^(linux|chrome os)/.test(FUt), Y0h = K3r || BUt;
    }
  }),
  VHe,
  faa,
  kC1,
  FSt = L({
    "engine.js"() {
      E(), paa(), VHe = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), faa = !VHe && Ydi.includes("firefox"), kC1 = !VHe && Ydi.includes("chrom");
    }
  }),
  gaa,
  X0h = L({
    "screen-reader.js"() {
      E(), Iit(), gaa = Y0h;
    }
  }),
  Y3r,
  vaa = L({
    "env.js"() {
      E(), paa(), Y3r = /jsdom|happydom/.test(Ydi);
    }
  });
function qY(t) {
  let e = t.activeElement;
  for (; e?.shadowRoot?.activeElement != null;) e = e.shadowRoot.activeElement;
  return e;
}
function lg(t, e) {
  if (!t || !e) return !1;
  const n = e.getRootNode?.();
  if (t.contains(e)) return !0;
  if (n && mSt(n)) {
    let i = e;
    for (; i;) {
      if (t === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function U6(t) {
  return "composedPath" in t ? t.composedPath()[0] ?? t.target : t.target;
}
var fM = L({
    "shadowDom.js"() {
      E(), tC();
    }
  }),
  X3r,
  _aa,
  BSt,
  USt,
  Q3r,
  Xdi,
  Z3r = L({
    "constants.js"() {
      E(), X3r = "data-base-ui-focusable", _aa = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", BSt = "ArrowLeft", USt = "ArrowRight", Q3r = "ArrowUp", Xdi = "ArrowDown";
    }
  }),
  J3r,
  Q0h,
  baa = L({
    "TransitionStatusDataAttributes.js"() {
      E(), J3r = "data-starting-style", Q0h = "data-ending-style";
    }
  }),
  Z0h,
  J0h,
  mne,
  Noe = L({
    "stateAttributesMapping.js"() {
      E(), baa(), Z0h = {
        [J3r]: ""
      }, J0h = {
        [Q0h]: ""
      }, mne = {
        transitionStatus(t) {
          return t === "starting" ? Z0h : t === "ending" ? J0h : null;
        }
      };
    }
  }),
  ewh,
  twh,
  nwh,
  wC1 = L({
    "CommonPopupDataAttributes.js"() {
      E(), ewh = "data-open", twh = "data-closed", nwh = "data-anchor-hidden";
    }
  }),
  yaa,
  iwh,
  CC1 = L({
    "CommonTriggerDataAttributes.js"() {
      E(), yaa = "data-popup-open", iwh = "data-pressed";
    }
  }),
  rwh,
  swh,
  owh,
  awh,
  lwh,
  c1n,
  UUt,
  jSt,
  jUt,
  OW = L({
    "popupStateMapping.js"() {
      E(), Noe(), wC1(), CC1(), rwh = {
        [yaa]: ""
      }, swh = {
        [yaa]: "",
        [iwh]: ""
      }, owh = {
        [ewh]: ""
      }, awh = {
        [twh]: ""
      }, lwh = {
        [nwh]: ""
      }, c1n = {
        open(t) {
          return t ? rwh : null;
        }
      }, UUt = {
        open(t) {
          return t ? swh : null;
        }
      }, jSt = {
        open(t) {
          return t ? owh : awh;
        },
        anchorHidden(t) {
          return t ? lwh : null;
        }
      }, jUt = {
        ...jSt,
        ...mne
      };
    }
  }),
  eNr,
  cwh = L({
    "TooltipTriggerDataAttributes.js"() {
      E(), eNr = "data-trigger-disabled";
    }
  });
function tNr(t, e) {
  if (!Vb(t)) return !1;
  const n = t;
  if (e.hasElement(n)) return !n.hasAttribute(eNr);
  for (const [, i] of e.entries()) if (lg(i, n)) return !i.hasAttribute(eNr);
  return !1;
}
function Saa(t, e) {
  if (e == null) return !1;
  if ("composedPath" in t) return t.composedPath().includes(e);
  const n = t;
  return n.target != null && e.contains(n.target);
}
function TC1(t) {
  return t.matches("html,body");
}
function nNr(t) {
  return MC(t) && t.matches(_aa);
}
function uwh(t) {
  return t?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${_aa}`) != null;
}
function kaa(t) {
  return t ? t.getAttribute("role") === "combobox" && nNr(t) : !1;
}
function dwh(t) {
  if (!t || Y3r) return !0;
  try {
    return t.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function iNr(t) {
  return t ? t.hasAttribute(X3r) ? t : t.querySelector(`[${X3r}]`) || t : null;
}