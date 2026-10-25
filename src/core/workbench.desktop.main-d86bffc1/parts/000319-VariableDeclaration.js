var Nbl,
  Obl,
  Fbl,
  Bbl,
  jbs,
  Ubl,
  $bl,
  Vbs,
  rAi,
  Hbl,
  Wbl,
  qbs,
  gof,
  zbs,
  Kbs,
  Ybs,
  f_t,
  Gbl,
  fof,
  jbl,
  D0e = W({
    "index.js"() {
      I(), Jxi(), D_(), Gsf(), Cbl(), Nbl = (...e) => t => {
        e.forEach(n => {
          typeof n == "function" ? n(t) : n && (n.current = t);
        });
      }, Obl = ({
        contentComponent: e
      }) => {
        const t = h_t.useSyncExternalStore(e.subscribe, e.getSnapshot, e.getServerSnapshot);
        return g_t(Mbl, {
          children: Object.values(t)
        });
      }, Fbl = class extends m_t.Component {
        constructor(e) {
          var t;
          super(e), this.editorContentRef = m_t.createRef(), this.initialized = !1, this.state = {
            hasContentComponentInitialized: !!((t = e.editor) != null && t.contentComponent)
          };
        }
        componentDidMount() {
          this.init();
        }
        componentDidUpdate() {
          this.init();
        }
        init() {
          var e;
          const t = this.props.editor;
          if (t && !t.isDestroyed && (e = t.view.dom) != null && e.parentNode) {
            if (t.contentComponent) return;
            const n = this.editorContentRef.current;
            n.append(...t.view.dom.parentNode.childNodes), t.setOptions({
              element: n
            }), t.contentComponent = dof(), this.state.hasContentComponentInitialized || (this.unsubscribeToContentComponent = t.contentComponent.subscribe(() => {
              this.setState(i => i.hasContentComponentInitialized ? i : {
                hasContentComponentInitialized: !0
              }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent();
            })), t.createNodeViews(), this.initialized = !0;
          }
        }
        componentWillUnmount() {
          var e;
          const t = this.props.editor;
          if (t) {
            this.initialized = !1, t.isDestroyed || t.view.setProps({
              nodeViews: {}
            }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent(), t.contentComponent = null;
            try {
              if (!((e = t.view.dom) != null && e.parentNode)) return;
              const n = document.createElement("div");
              n.append(...t.view.dom.parentNode.childNodes), t.setOptions({
                element: n
              });
            } catch {}
          }
        }
        render() {
          const {
            editor: e,
            innerRef: t,
            ...n
          } = this.props;
          return uof(Mbl, {
            children: [g_t("div", {
              ref: Nbl(t, this.editorContentRef),
              ...n
            }), e?.contentComponent && g_t(Obl, {
              contentComponent: e.contentComponent
            })]
          });
        }
      }, Bbl = nof((e, t) => {
        const n = m_t.useMemo(() => Math.floor(Math.random() * 4294967295).toString(), [e.editor]);
        return m_t.createElement(Fbl, {
          key: n,
          innerRef: t,
          ...e
        });
      }), jbs = m_t.memo(Bbl), Ubl = typeof window < "u" ? iof : Tbl, $bl = class {
        constructor(e) {
          this.transactionNumber = 0, this.lastTransactionNumber = 0, this.subscribers = new Set(), this.editor = e, this.lastSnapshot = {
            editor: e,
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
        subscribe(e) {
          return this.subscribers.add(e), () => {
            this.subscribers.delete(e);
          };
        }
        watch(e) {
          if (this.editor = e, this.editor) {
            const t = () => {
                this.transactionNumber += 1, this.subscribers.forEach(i => i());
              },
              n = this.editor;
            return n.on("transaction", t), () => {
              n.off("transaction", t);
            };
          }
        }
      }, Vbs = process.env.NODE_ENV !== "production", rAi = typeof window > "u", Hbl = rAi || !!(typeof window < "u" && window.next), Wbl = class dXm {
        constructor(t) {
          this.editor = null, this.subscriptions = new Set(), this.isComponentMounted = !1, this.previousDeps = null, this.instanceId = "", this.options = t, this.subscriptions = new Set(), this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
        }
        setEditor(t) {
          this.editor = t, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach(n => n());
        }
        getInitialEditor() {
          if (this.options.current.immediatelyRender === void 0) {
            if (rAi || Hbl) {
              if (Vbs) throw new Error("Tiptap Error: SSR has been detected, please set `immediatelyRender` explicitly to `false` to avoid hydration mismatches.");
              return null;
            }
            return this.createEditor();
          }
          if (this.options.current.immediatelyRender && rAi && Vbs) throw new Error("Tiptap Error: SSR has been detected, and `immediatelyRender` has been set to `true` this is an unsupported configuration that may result in errors, explicitly set `immediatelyRender` to `false` to avoid hydration mismatches.");
          return this.options.current.immediatelyRender ? this.createEditor() : null;
        }
        createEditor() {
          const t = {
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
          return new $_l(t);
        }
        getEditor() {
          return this.editor;
        }
        getServerSnapshot() {
          return null;
        }
        subscribe(t) {
          return this.subscriptions.add(t), () => {
            this.subscriptions.delete(t);
          };
        }
        static compareOptions(t, n) {
          return Object.keys(t).every(i => ["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(i) ? !0 : i === "extensions" && t.extensions && n.extensions ? t.extensions.length !== n.extensions.length ? !1 : t.extensions.every((r, s) => {
            var o;
            return r === ((o = n.extensions) == null ? void 0 : o[s]);
          }) : t[i] === n[i]);
        }
        onRender(t) {
          return () => (this.isComponentMounted = !0, clearTimeout(this.scheduledDestructionTimeout), this.editor && !this.editor.isDestroyed && t.length === 0 ? dXm.compareOptions(this.options.current, this.editor.options) || this.editor.setOptions({
            ...this.options.current,
            editable: this.editor.isEditable
          }) : this.refreshEditorInstance(t), () => {
            this.isComponentMounted = !1, this.scheduleDestroy();
          });
        }
        refreshEditorInstance(t) {
          if (this.editor && !this.editor.isDestroyed) {
            if (this.previousDeps === null) {
              this.previousDeps = t;
              return;
            }
            if (this.previousDeps.length === t.length && this.previousDeps.every((i, r) => i === t[r])) return;
          }
          this.editor && !this.editor.isDestroyed && this.editor.destroy(), this.setEditor(this.createEditor()), this.previousDeps = t;
        }
        scheduleDestroy() {
          const t = this.instanceId,
            n = this.editor;
          this.scheduledDestructionTimeout = setTimeout(() => {
            if (this.isComponentMounted && this.instanceId === t) {
              n && n.setOptions(this.options.current);
              return;
            }
            n && !n.isDestroyed && (n.destroy(), this.instanceId === t && this.setEditor(null));
          }, 1);
        }
      }, qbs = xbl({
        editor: null
      }), gof = qbs.Consumer, zbs = () => Abl(qbs), Kbs = xbl({
        onDragStart: () => {},
        nodeViewContentChildren: void 0,
        nodeViewContentRef: () => {}
      }), Ybs = () => Abl(Kbs), f_t = m_t.forwardRef((e, t) => {
        const {
            onDragStart: n
          } = Ybs(),
          i = e.as || "div";
        return g_t(i, {
          ...e,
          ref: t,
          "data-node-view-wrapper": "",
          onDragStart: n,
          style: {
            whiteSpace: "normal",
            ...e.style
          }
        });
      }), Gbl = class {
        constructor(e, {
          editor: t,
          props: n = {},
          as: i = "div",
          className: r = ""
        }) {
          this.ref = null, this.id = Math.floor(Math.random() * 4294967295).toString(), this.component = e, this.editor = t, this.props = n, this.element = document.createElement(i), this.element.classList.add("react-renderer"), r && this.element.classList.add(...r.split(" ")), this.editor.isInitialized ? lof(() => {
            this.render();
          }) : queueMicrotask(() => {
            this.render();
          });
        }
        render() {
          var e;
          const t = this.component,
            n = this.props,
            i = this.editor,
            r = mof(),
            s = pof(t),
            o = {
              ...n
            };
          o.ref && !(r || s) && delete o.ref, !o.ref && (r || s) && (o.ref = a => {
            this.ref = a;
          }), this.reactElement = g_t(t, {
            ...o
          }), (e = i?.contentComponent) == null || e.setRenderer(this.id, this);
        }
        updateProps(e = {}) {
          this.props = {
            ...this.props,
            ...e
          }, this.render();
        }
        destroy() {
          var e;
          const t = this.editor;
          (e = t?.contentComponent) == null || e.removeRenderer(this.id);
          try {
            this.element && this.element.parentNode && this.element.parentNode.removeChild(this.element);
          } catch {}
        }
        updateAttributes(e) {
          Object.keys(e).forEach(t => {
            this.element.setAttribute(t, e[t]);
          });
        }
      }, fof = m_t.createContext({
        markViewContentRef: () => {}
      }), jbl = class extends j_l {
        constructor(e, t, n) {
          if (super(e, t, n), this.selectionRafId = null, !this.node.isLeaf) {
            this.options.contentDOMElementTag ? this.contentDOMElement = document.createElement(this.options.contentDOMElementTag) : this.contentDOMElement = document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement.dataset.nodeViewContentReact = "", this.contentDOMElement.dataset.nodeViewWrapper = "", this.contentDOMElement.style.whiteSpace = "inherit";
            const i = this.dom.querySelector("[data-node-view-content]");
            if (!i) return;
            i.appendChild(this.contentDOMElement);
          }
        }
        mount() {
          const e = {
            editor: this.editor,
            node: this.node,
            decorations: this.decorations,
            innerDecorations: this.innerDecorations,
            view: this.view,
            selected: !1,
            extension: this.extension,
            HTMLAttributes: this.HTMLAttributes,
            getPos: () => this.getPos(),
            updateAttributes: (c = {}) => this.updateAttributes(c),
            deleteNode: () => this.deleteNode(),
            ref: oof()
          };
          if (!this.component.displayName) {
            const c = l => l.charAt(0).toUpperCase() + l.substring(1);
            this.component.displayName = c(this.extension.name);
          }
          const i = {
              onDragStart: this.onDragStart.bind(this),
              nodeViewContentRef: c => {
                c && this.contentDOMElement && c.firstChild !== this.contentDOMElement && (c.hasAttribute("data-node-view-wrapper") && c.removeAttribute("data-node-view-wrapper"), c.appendChild(this.contentDOMElement));
              }
            },
            r = this.component,
            s = aof(c => g_t(Kbs.Provider, {
              value: i,
              children: sof(r, c)
            }));
          s.displayName = "ReactNodeView";
          let o = this.node.isInline ? "span" : "div";
          this.options.as && (o = this.options.as);
          const {
            className: a = ""
          } = this.options;
          this.handleSelectionUpdate = this.handleSelectionUpdate.bind(this), this.renderer = new Gbl(s, {
            editor: this.editor,
            props: e,
            as: o,
            className: `node-${this.node.type.name} ${a}`.trim()
          }), this.editor.on("selectionUpdate", this.handleSelectionUpdate), this.updateElementAttributes();
        }
        get dom() {
          var e;
          if (this.renderer.element.firstElementChild && !((e = this.renderer.element.firstElementChild) != null && e.hasAttribute("data-node-view-wrapper"))) throw Error("Please use the NodeViewWrapper component for your node view.");
          return this.renderer.element;
        }
        get contentDOM() {
          return this.node.isLeaf ? null : this.contentDOMElement;
        }
        handleSelectionUpdate() {
          this.selectionRafId && (cancelAnimationFrame(this.selectionRafId), this.selectionRafId = null), this.selectionRafId = requestAnimationFrame(() => {
            this.selectionRafId = null;
            const {
                from: e,
                to: t
              } = this.editor.state.selection,
              n = this.getPos();
            if (typeof n == "number") if (e <= n && t >= n + this.node.nodeSize) {
              if (this.renderer.props.selected) return;
              this.selectNode();
            } else {
              if (!this.renderer.props.selected) return;
              this.deselectNode();
            }
          });
        }
        update(e, t, n) {
          const i = r => {
            this.renderer.updateProps(r), typeof this.options.attrs == "function" && this.updateElementAttributes();
          };
          if (e.type !== this.node.type) return !1;
          if (typeof this.options.update == "function") {
            const r = this.node,
              s = this.decorations,
              o = this.innerDecorations;
            return this.node = e, this.decorations = t, this.innerDecorations = n, this.options.update({
              oldNode: r,
              oldDecorations: s,
              newNode: e,
              newDecorations: t,
              oldInnerDecorations: o,
              innerDecorations: n,
              updateProps: () => i({
                node: e,
                decorations: t,
                innerDecorations: n
              })
            });
          }
          return e === this.node && this.decorations === t && this.innerDecorations === n || (this.node = e, this.decorations = t, this.innerDecorations = n, i({
            node: e,
            decorations: t,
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
            let e = {};
            if (typeof this.options.attrs == "function") {
              const t = this.editor.extensionManager.attributes,
                n = a0n(this.node, t);
              e = this.options.attrs({
                node: this.node,
                HTMLAttributes: n
              });
            } else e = this.options.attrs;
            this.renderer.updateAttributes(e);
          }
        }
      };
    }
  });
import { c as vof } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as _of } from "./react-runtime/react/esm-index-production.js";
function v_t(e) {
  return `${e.boardId}
${e.cardId}`;
}
function Xbs() {
  for (const e of oAi) e();
}
function m0n(e) {
  vDe = e, f0n = new Set(e.map(v_t)), Xbs();
}
function g0n(e) {
  return e !== null && "closest" in e ? e : null;
}
function Vbl(e) {
  if (e.button !== 0) return;
  const t = g0n(e.target);
  t === null || t.closest("[data-project-card-id], a[href], button, input, select, textarea, [role='button'], [role='link']") || t.closest("[data-project-surface]") && __t();
}
function qbl(e) {
  e.key === "Escape" && __t();
}
function zbl() {
  __t();
}
function Kbl(e) {
  const t = g0n(e.target);
  t === null || t.querySelector(`[${Zbs}="true"]`) === null || __t();
}
function sAi(e) {
  const t = vDe.length === 0 ? void 0 : e;
  t !== Jve && (Jve !== void 0 && (Jve.removeEventListener("pointerdown", Vbl), Jve.removeEventListener("keydown", qbl), Jve.removeEventListener("scroll", Kbl, !0), Jve.defaultView?.removeEventListener("pagehide", zbl)), Jve = t, Jve !== void 0 && (Jve.addEventListener("pointerdown", Vbl), Jve.addEventListener("keydown", qbl), Jve.addEventListener("scroll", Kbl, {
    capture: !0,
    passive: !0
  }), Jve.defaultView?.addEventListener("pagehide", zbl)));
}
function bof(e, t) {
  const n = v_t(e),
    i = f0n.has(n);
  t.additive ? m0n(i ? vDe.filter(r => v_t(r) !== n) : [...vDe, e]) : m0n(vDe.length === 1 && i ? [] : [e]), sAi(t.document);
}
function yof(e, t) {
  e.length === vDe.length && e.every((i, r) => v_t(i) === v_t(vDe[r])) || m0n(e), sAi(e.length === 0 ? void 0 : t.document);
}
function Sof(e, t) {
  f0n.has(v_t(e)) || (m0n([...vDe, e]), sAi(t.document));
}
function __t() {
  vDe.length !== 0 && (m0n([]), sAi(void 0));
}
function kof(e) {
  e ? (aAi = !0, v0n = !0, _0n = !1) : aAi = !1, Xbs();
}
function wof() {
  v0n && (_0n = !0);
}
function Cof() {
  !aAi && v0n && _0n && (v0n = !1, _0n = !1, Xbs());
}
function Tof(e) {
  return oAi.add(e), () => {
    oAi.delete(e);
  };
}
function Eof(e) {
  const t = vof(2);
  let n;
  return t[0] !== e ? (n = () => f0n.has(v_t(e)), t[0] = e, t[1] = n) : n = t[1], _of(Tof, n);
}
var Zbs,
  Ybl,
  Xbl,
  Zbl,
  vDe,
  f0n,
  oAi,
  Jve,
  aAi,
  v0n,
  _0n,
  Qbs = W({
    "projectCardSelection.js"() {
      "use strict";

      I(), Zbs = "data-project-card-selected", Ybl = "data-project-card-title", Xbl = "data-project-board-id", Zbl = "data-project-card-selection-value", vDe = [], f0n = new Set(), oAi = new Set(), aAi = !1, v0n = !1, _0n = !1;
    }
  });
import { jsx as Qbl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Iof } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as xof, useRef as Aof, useState as Rof, useCallback as Jbs, useEffect as Mof, useMemo as Dof } from "./react-runtime/react/esm-index-production.js";
import { createPortal as Pof } from "./react-runtime/react-dom/esm-index-production.js";
function Lof(e, t) {
  return {
    left: Math.min(e.x, t.x),
    top: Math.min(e.y, t.y),
    width: Math.abs(e.x - t.x),
    height: Math.abs(e.y - t.y)
  };
}
function Nof(e, t) {
  return e.filter(({
    rect: n
  }) => n.left < t.left + t.width && n.left + n.width > t.left && n.top < t.top + t.height && n.top + n.height > t.top).map(({
    id: n
  }) => n);
}
function Oof() {
  return {
    rect: null,
    portalTarget: null,
    listeners: new Set()
  };
}
function Jbl(e, t) {
  e.rect = t;
  for (const n of e.listeners) n();
}
function Fof(e) {
  const t = Iof(11),
    {
      store: n
    } = e;
  let i;
  t[0] !== n.listeners ? (i = l => (n.listeners.add(l), () => {
    n.listeners.delete(l);
  }), t[0] = n.listeners, t[1] = i) : i = t[1];
  let r;
  t[2] !== n.rect ? (r = () => n.rect, t[2] = n.rect, t[3] = r) : r = t[3];
  const s = xof(i, r);
  if (s === null || n.portalTarget === null) return null;
  let o;
  t[4] !== s ? (o = Pn(eys.overlay, eys.overlayRect(s)), t[4] = s, t[5] = o) : o = t[5];
  let a;
  t[6] !== o ? (a = Qbl("div", {
    "data-project-card-marquee": !0,
    ...o
  }), t[6] = o, t[7] = a) : a = t[7];
  let c;
  return t[8] !== n.portalTarget || t[9] !== a ? (c = Pof(a, n.portalTarget), t[8] = n.portalTarget, t[9] = a, t[10] = c) : c = t[10], c;
}
function Bof(e) {
  const t = Aof(null),
    [n] = Rof(Oof),
    i = Jbs(() => {
      const a = t.current;
      a !== null && (t.current = null, a.dispose(), a.dragging && (a.doc.body.style.userSelect = a.previousBodyUserSelect), Jbl(n, null));
    }, [n]);
  Mof(() => i, [i]);
  const r = Jbs(a => {
      const c = t.current;
      if (c === null) return;
      if (a.buttons === 0) {
        i();
        return;
      }
      if (!c.dragging) {
        if (Math.max(Math.abs(a.clientX - c.startX), Math.abs(a.clientY - c.startY)) < eyl) return;
        c.dragging = !0, c.cardRects = [...c.container.querySelectorAll("[data-project-card-id]")].map(h => ({
          id: h.getAttribute("data-project-card-id") ?? "",
          rect: h.getBoundingClientRect()
        })), c.previousBodyUserSelect = c.doc.body.style.userSelect, c.doc.body.style.userSelect = "none", c.doc.defaultView?.getSelection()?.removeAllRanges();
      }
      const l = Lof({
        x: c.startX,
        y: c.startY
      }, {
        x: a.clientX,
        y: a.clientY
      });
      Jbl(n, l), yof(Nof(c.cardRects, l).map(u => ({
        boardId: c.boardId,
        cardId: u
      })), {
        document: c.doc
      });
    }, [i, n]),
    s = Jbs(a => {
      if (a.button !== 0 || t.current !== null) return;
      const c = g0n(a.target);
      if (c === null || c.closest("[data-project-card-id], a, button, input, textarea, [role='button'], [role='menu'], [data-radix-popper-content-wrapper], [data-project-list-overflow-toggle]") || c.isContentEditable === !0) return;
      __t();
      const l = a.currentTarget,
        u = l.ownerDocument,
        h = u.defaultView;
      n.portalTarget = u.body;
      const p = () => {
        u.removeEventListener("pointermove", r), u.removeEventListener("pointerup", i), u.removeEventListener("pointercancel", i), h?.removeEventListener("blur", i);
      };
      t.current = {
        boardId: e,
        container: l,
        doc: u,
        startX: a.clientX,
        startY: a.clientY,
        dragging: !1,
        cardRects: [],
        previousBodyUserSelect: "",
        dispose: p
      }, u.addEventListener("pointermove", r), u.addEventListener("pointerup", i), u.addEventListener("pointercancel", i), h?.addEventListener("blur", i);
    }, [e, i, r, n]),
    o = Dof(() => Qbl(Fof, {
      store: n
    }), [n]);
  return {
    handleMarqueePointerDown: s,
    marqueeOverlay: o
  };
}
var eyl,
  eys,
  Uof = W({
    "useProjectCardMarquee.js"() {
      "use strict";

      I(), Ac(), Qbs(), eyl = 4, eys = {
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
        overlayRect: e => [{
          kbCHJM: e.left != null ? "ui-gq9j65" : e.left,
          k87sOh: e.top != null ? "ui-jbys53" : e.top,
          kzqmXN: e.width != null ? "ui-5lhr3w" : e.width,
          kZKoxP: e.height != null ? "ui-16ye13r" : e.height,
          $$css: !0
        }, {
          "--x-left": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e.left),
          "--x-top": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e.top),
          "--x-width": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e.width),
          "--x-height": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e.height)
        }]
      };
    }
  });
import * as tyl from "./react-runtime/react/esm-index-production.js";
function $of(e, t = "mui") {
  const [n, i] = tyl.useState(e),
    r = e || n;
  return tyl.useEffect(() => {
    n == null && (tys += 1, i(`${t}-${tys}`));
  }, [n, t]), r;
}
function vZe(e, t) {
  if (nys !== void 0) {
    const n = nys();
    return e ?? (t ? `${t}-${n}` : n);
  }
  return $of(e, t);
}
var tys,
  nys,
  b_t = W({
    "useId.js"() {
      I(), c6t(), tys = 0, nys = hDe.useId;
    }
  });
function CR(e) {
  return vZe(e, "base-ui");
}
var TR = W({
  "useBaseUiId.js"() {
    I(), b_t();
  }
});
import * as nyl from "./react-runtime/react/esm-index-production.js";
function ZY() {
  return nyl.useContext(cAi);
}
var cAi,
  QY = W({
    "LabelableContext.js"() {
      I(), e0(), cAi = nyl.createContext({
        controlId: void 0,
        registerControlId: Bw,
        resetControlId: Bw,
        labelId: void 0,
        setLabelId: Bw,
        messageIds: [],
        setMessageIds: Bw,
        getDescriptionProps: e => e
      }), process.env.NODE_ENV !== "production" && (cAi.displayName = "LabelableContext");
    }
  });
import * as b0n from "./react-runtime/react/esm-index-production.js";
import { jsx as Hof } from "./react-runtime/react/esm-jsx-runtime-production.js";
var lAi,
  iyl = W({
    "LabelableProvider.js"() {
      I(), ay(), R$(), TR(), QY(), lAi = function (t) {
        const n = CR(),
          [i, r] = b0n.useState(n),
          [s, o] = b0n.useState(),
          [a, c] = b0n.useState([]),
          l = i === void 0 ? n : i,
          u = oF(() => new Map()),
          {
            messageIds: h
          } = ZY(),
          p = Dl((b, y) => {
            const w = u.current;
            y === void 0 ? w.delete(b) : w.set(b, y), r(E => {
              if (w.size === 0) return E;
              let x;
              for (const A of w.values()) {
                if (A === E) return E;
                x === void 0 && (x = A);
              }
              return x;
            });
          }),
          g = Dl(() => {
            u.current.size === 0 && r(n);
          }),
          f = b0n.useCallback(b => {
            const y = b["aria-describedby"] ? b["aria-describedby"].split(" ") : [];
            return y.push(...h, ...a), {
              ...b,
              "aria-describedby": Array.from(new Set(y)).join(" ") || void 0
            };
          }, [h, a]),
          v = b0n.useMemo(() => ({
            controlId: l,
            registerControlId: p,
            resetControlId: g,
            labelId: s,
            setLabelId: o,
            messageIds: a,
            setMessageIds: c,
            getDescriptionProps: f
          }), [l, p, g, s, o, a, c, f]);
        return Hof(cAi.Provider, {
          value: v,
          children: t.children
        });
      }, process.env.NODE_ENV !== "production" && (lAi.displayName = "LabelableProvider");
    }
  });
import * as Wof from "./react-runtime/react/esm-index-production.js";
function ryl(e, t, n, i = !0, r) {
  const [s, o] = Wof.useState(),
    a = CR(r ? `${r}-label` : void 0),
    c = e ?? t ?? s;
  return Bl(() => {
    const l = e || t || !i ? void 0 : Gof(n.current, a);
    s !== l && o(l);
  }), c;
}
function Gof(e, t) {
  const n = jof(e);
  if (n) return !n.id && t && (n.id = t), n.id || void 0;
}
function jof(e) {
  if (!e) return;
  const t = e.parentElement;
  if (t && t.tagName === "LABEL") return t;
  const n = e.id;
  if (n) {
    const r = e.nextElementSibling;
    if (r && r.htmlFor === n) return r;
  }
  const i = e.labels;
  return i && i[0];
}
var syl = W({
  "useAriaLabelledBy.js"() {
    I(), of(), TR();
  }
});
import * as oyl from "./react-runtime/react/esm-index-production.js";
function K6e(e = {}) {
  const {
      id: t,
      enabled: n = !0
    } = e,
    {
      controlId: i,
      registerControlId: r,
      resetControlId: s
    } = ZY(),
    o = CR(),
    a = oF(() => Symbol()),
    c = oyl.useRef(!1),
    l = oyl.useRef(!1),
    u = Dl(() => {
      !c.current || r === Bw || (c.current = !1, r(a.current, void 0));
    });
  return Bl(() => {
    if (!n || r === Bw) {
      u();
      return;
    }
    let h;
    if (t !== void 0) l.current = !0, h = t;else if (l.current) h = o;else {
      s();
      return;
    }
    if (h === void 0) {
      u();
      return;
    }
    c.current = !0, r(a.current, h);
  }, [t, n, r, s, o, a, u]), Bl(() => u, [u]), (n ? i : void 0) ?? t ?? o;
}
var Y6e = W({
  "useLabelableId.js"() {
    I(), of(), ay(), R$(), TR(), QY(), e0();
  }
});
function Vof() {
  if (typeof navigator > "u") return {
    userAgent: "",
    platform: "",
    maxTouchPoints: 0
  };
  if (process.env.NODE_ENV !== "production") {
    const e = navigator.userAgentData;
    if (e && Array.isArray(e.brands)) return {
      userAgent: e.brands.map(({
        brand: t,
        version: n
      }) => `${t}/${n}`).join(" "),
      platform: e.platform ?? navigator.platform ?? "",
      maxTouchPoints: navigator.maxTouchPoints ?? 0
    };
  }
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform ?? "",
    maxTouchPoints: navigator.maxTouchPoints ?? 0
  };
}
var ayl,
  cyl,
  lyl,
  y0n,
  y_t,
  iys = W({
    "shared.js"() {
      I(), {
        userAgent: ayl,
        platform: cyl,
        maxTouchPoints: lyl
      } = Vof(), y0n = ayl.toLowerCase(), y_t = cyl.toLowerCase();
    }
  }),
  S_t,
  rys,
  X6t,
  uAi,
  qof,
  zof,
  uyl,
  X6e = W({
    "os.js"() {
      I(), iys(), S_t = /^i(os$|p)/.test(y_t) || y_t === "macintel" && lyl > 1, rys = "android", X6t = y_t === rys || y0n.includes(rys), uAi = !S_t && y_t.startsWith("mac"), qof = y_t.startsWith("win"), zof = !X6t && /^(linux|chrome os)/.test(y_t), uyl = uAi || S_t;
    }
  }),
  _De,
  sys,
  Kof,
  _Ze = W({
    "engine.js"() {
      I(), iys(), _De = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), sys = !_De && y0n.includes("firefox"), Kof = !_De && y0n.includes("chrom");
    }
  }),
  oys,
  dyl = W({
    "screen-reader.js"() {
      I(), X6e(), oys = uyl;
    }
  }),
  dAi,
  ays = W({
    "env.js"() {
      I(), iys(), dAi = /jsdom|happydom/.test(y0n);
    }
  });
function eq(e) {
  let t = e.activeElement;
  for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
  return t;
}
function Gm(e, t) {
  if (!e || !t) return !1;
  const n = t.getRootNode?.();
  if (e.contains(t)) return !0;
  if (n && JXe(n)) {
    let i = t;
    for (; i;) {
      if (e === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function cF(e) {
  return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
var fN = W({
    "shadowDom.js"() {
      I(), Uw();
    }
  }),
  hAi,
  cys,
  bZe,
  yZe,
  pAi,
  S0n,
  mAi = W({
    "constants.js"() {
      I(), hAi = "data-base-ui-focusable", cys = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", bZe = "ArrowLeft", yZe = "ArrowRight", pAi = "ArrowUp", S0n = "ArrowDown";
    }
  }),
  gAi,
  hyl,
  lys = W({
    "TransitionStatusDataAttributes.js"() {
      I(), gAi = "data-starting-style", hyl = "data-ending-style";
    }
  }),
  pyl,
  myl,
  tq,
  JY = W({
    "stateAttributesMapping.js"() {
      I(), lys(), pyl = {
        [gAi]: ""
      }, myl = {
        [hyl]: ""
      }, tq = {
        transitionStatus(e) {
          return e === "starting" ? pyl : e === "ending" ? myl : null;
        }
      };
    }
  }),
  gyl,
  fyl,
  vyl,
  Yof = W({
    "CommonPopupDataAttributes.js"() {
      I(), gyl = "data-open", fyl = "data-closed", vyl = "data-anchor-hidden";
    }
  }),
  uys,
  _yl,
  Xof = W({
    "CommonTriggerDataAttributes.js"() {
      I(), uys = "data-popup-open", _yl = "data-pressed";
    }
  }),
  byl,
  yyl,
  Syl,
  kyl,
  wyl,
  Z6t,
  k_t,
  SZe,
  w_t,
  F6 = W({
    "popupStateMapping.js"() {
      I(), JY(), Yof(), Xof(), byl = {
        [uys]: ""
      }, yyl = {
        [uys]: "",
        [_yl]: ""
      }, Syl = {
        [gyl]: ""
      }, kyl = {
        [fyl]: ""
      }, wyl = {
        [vyl]: ""
      }, Z6t = {
        open(e) {
          return e ? byl : null;
        }
      }, k_t = {
        open(e) {
          return e ? yyl : null;
        }
      }, SZe = {
        open(e) {
          return e ? Syl : kyl;
        },
        anchorHidden(e) {
          return e ? wyl : null;
        }
      }, w_t = {
        ...SZe,
        ...tq
      };
    }
  }),
  fAi,
  Cyl = W({
    "TooltipTriggerDataAttributes.js"() {
      I(), fAi = "data-trigger-disabled";
    }
  });
function vAi(e, t) {
  if (!R_(e)) return !1;
  const n = e;
  if (t.hasElement(n)) return !n.hasAttribute(fAi);
  for (const [, i] of t.entries()) if (Gm(i, n)) return !i.hasAttribute(fAi);
  return !1;
}
function dys(e, t) {
  if (t == null) return !1;
  if ("composedPath" in e) return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function Zof(e) {
  return e.matches("html,body");
}
function _Ai(e) {
  return Uk(e) && e.matches(cys);
}
function Qof(e) {
  return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${cys}`) != null;
}
function hys(e) {
  return e ? e.getAttribute("role") === "combobox" && _Ai(e) : !1;
}
function Jof(e) {
  if (!e || dAi) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function bAi(e) {
  return e ? e.hasAttribute(hAi) ? e : e.querySelector(`[${hAi}]`) || e : null;
}
var kZe = W({
  "element.js"() {
    I(), Uw(), fN(), mAi(), Cyl(), ays();
  }
});