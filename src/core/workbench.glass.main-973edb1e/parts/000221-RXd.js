function RXd(t, e, n, i, r, s = "absolute") {
  typeof e == "number" && (t.style.top = `${e}px`), typeof n == "number" && (t.style.right = `${n}px`), typeof i == "number" && (t.style.bottom = `${i}px`), typeof r == "number" && (t.style.left = `${r}px`), t.style.position = s;
}
function Ox(t) {
  const e = t.getBoundingClientRect(),
    n = Qr(t);
  return {
    left: e.left + n.scrollX,
    top: e.top + n.scrollY,
    width: e.width,
    height: e.height
  };
}
function RIr(t) {
  let e = t,
    n = 1;
  do {
    const i = Dyt(e).zoom;
    i != null && i !== "1" && (n *= i), e = e.parentElement;
  } while (e !== null && e !== e.ownerDocument.documentElement);
  return n;
}
function Bj(t) {
  const e = zte.getMarginLeft(t) + zte.getMarginRight(t);
  return t.offsetWidth + e;
}
function Nyt(t) {
  const e = zte.getBorderLeftWidth(t) + zte.getBorderRightWidth(t),
    n = zte.getPaddingLeft(t) + zte.getPaddingRight(t);
  return t.offsetWidth - e - n;
}
function Bl1(t) {
  const e = zte.getMarginLeft(t) + zte.getMarginRight(t);
  return t.scrollWidth + e;
}
function Fvn(t) {
  const e = zte.getBorderTopWidth(t) + zte.getBorderBottomWidth(t),
    n = zte.getPaddingTop(t) + zte.getPaddingBottom(t);
  return t.offsetHeight - e - n;
}
function YAe(t) {
  const e = zte.getMarginTop(t) + zte.getMarginBottom(t);
  return t.offsetHeight + e;
}
function Ul1(t, e) {
  if (t === null) return 0;
  const n = f7t(t),
    i = f7t(e);
  return n.left - i.left;
}
function jl1(t, e) {
  const n = e.map(r => Math.max(Bl1(r), Bj(r)) + Ul1(r, t) || 0);
  return Math.max(...n);
}
function iI(t, e) {
  return !!e?.contains(t);
}
function PXd(t, e) {
  t.dataset[YVo] = e.id;
}
function $l1(t) {
  const e = t.dataset[YVo];
  return typeof e == "string" ? t.ownerDocument.getElementById(e) : null;
}
function Hl1(t, e) {
  let n = t;
  for (; n;) {
    if (n === e) return !0;
    if (Vc(n)) {
      const i = $l1(n);
      if (i) {
        n = i;
        continue;
      }
    }
    n = n.parentNode;
  }
  return !1;
}
function Bvn(t, e, n) {
  for (; t && t.nodeType === t.ELEMENT_NODE;) {
    if (t.classList.contains(e)) return t;
    if (n) {
      if (typeof n == "string") {
        if (t.classList.contains(n)) return null;
      } else if (t === n) return null;
    }
    t = t.parentNode;
  }
  return null;
}
function GVo(t, e, n) {
  return !!Bvn(t, e, n);
}
function qVo(t) {
  return t && !!t.host && !!t.mode;
}
function Zoi(t) {
  return !!Lyt(t);
}
function Lyt(t) {
  for (; t.parentNode;) {
    if (t === t.ownerDocument?.body) return null;
    t = t.parentNode;
  }
  return qVo(t) ? t : null;
}
function Wl1(t, e) {
  const n = t.target;
  if (e.contains(n)) return !0;
  const i = t.composedPath();
  return i.length > 0 && i.includes(e);
}
function Y0() {
  let t = bE().activeElement;
  for (; t?.shadowRoot;) t = t.shadowRoot.activeElement;
  return t;
}
function Hte(t) {
  return Y0() === t;
}
function ooe(t) {
  return iI(Y0(), t);
}
function MXd(t) {
  return t.ownerDocument === bE();
}
function bE() {
  return eai() <= 1 ? Ut.document : Array.from(qte()).map(({
    window: e
  }) => e.document).find(e => e.hasFocus()) ?? Ut.document;
}
function al() {
  return bE().defaultView?.window ?? Ut;
}
function DXd(t = Ut.document.head) {
  return NXd("meta", t);
}
function Gl1(t = Ut.document.head) {
  return NXd("link", t);
}
function NXd(t, e = Ut.document.head) {
  const n = document.createElement(t);
  return e.appendChild(n), n;
}
function Vc(t) {
  return t instanceof HTMLElement || t instanceof Qr(t).HTMLElement;
}
function LXd(t) {
  return t instanceof HTMLAnchorElement || t instanceof Qr(t).HTMLAnchorElement;
}
function ant(t) {
  return t instanceof HTMLTextAreaElement || t instanceof Qr(t).HTMLTextAreaElement;
}
function g7t(t) {
  return t instanceof HTMLInputElement || t instanceof Qr(t).HTMLInputElement;
}
function OXd(t) {
  return t instanceof HTMLSelectElement || t instanceof Qr(t).HTMLSelectElement;
}
function FXd(t) {
  return t instanceof HTMLDivElement || t instanceof Qr(t).HTMLDivElement;
}
function Oyt(t) {
  return t instanceof SVGElement || t instanceof Qr(t).SVGElement;
}
function Wte(t) {
  return t instanceof MouseEvent || t instanceof Qr(t).MouseEvent;
}
function r0e(t) {
  return t instanceof KeyboardEvent || t instanceof Qr(t).KeyboardEvent;
}
function BXd(t) {
  return t instanceof PointerEvent || t instanceof Qr(t).PointerEvent;
}
function ql1(t) {
  return t instanceof DragEvent || t instanceof Qr(t).DragEvent;
}
function UXd(t) {
  const e = t;
  return !!(e && typeof e.preventDefault == "function" && typeof e.stopPropagation == "function");
}
function zl1(t) {
  const e = [];
  for (let n = 0; t && t.nodeType === t.ELEMENT_NODE; n++) e[n] = t.scrollTop, t = t.parentNode;
  return e;
}
function Vl1(t, e) {
  for (let n = 0; t && t.nodeType === t.ELEMENT_NODE; n++) t.scrollTop !== e[n] && (t.scrollTop = e[n]), t = t.parentNode;
}
function U3(t) {
  return new KXd(t);
}
function jXd(t, e) {
  return t.after(e), e;
}
function gr(t, ...e) {
  if (t.append(...e), e.length === 1 && typeof e[0] != "string") return e[0];
}
function eHe(t, e) {
  return t.insertBefore(e, t.firstChild), e;
}
function yE(t, ...e) {
  t.replaceChildren(...e);
}
function $Xd(t, e, n, ...i) {
  const r = YXd.exec(e);
  if (!r) throw new Error("Bad use of emmet");
  const s = r[1] || "div";
  let o;
  return t !== "http://www.w3.org/1999/xhtml" ? o = document.createElementNS(t, s) : o = document.createElement(s), r[3] && (o.id = r[3]), r[4] && (o.className = r[4].replace(/\./g, " ").trim()), n && Object.entries(n).forEach(([a, l]) => {
    typeof l > "u" || (/^on\w+$/.test(a) ? o[a] = l : a === "selected" ? l && o.setAttribute(a, "true") : o.setAttribute(a, l));
  }), o.append(...i), o;
}
function wi(t, e, ...n) {
  return $Xd("http://www.w3.org/1999/xhtml", t, e, ...n);
}
function HXd(t, ...e) {
  t ? bw(...e) : P1(...e);
}
function bw(...t) {
  for (const e of t) e.style.display = "", e.removeAttribute("aria-hidden");
}
function P1(...t) {
  for (const e of t) e.style.display = "none", e.setAttribute("aria-hidden", "true");
}
function Kl1(t) {
  return new Promise(e => {
    if (t.document.readyState === "complete" || t.document && t.document.body !== null) e(void 0);else {
      const i = () => {
        t.window.removeEventListener("DOMContentLoaded", i, !1), e();
      };
      t.window.addEventListener("DOMContentLoaded", i, !1);
    }
  });
}
function PIr(t, e) {
  const n = t.devicePixelRatio * e;
  return Math.max(1, Math.floor(n)) / t.devicePixelRatio;
}
function Yl1(t) {
  Ut.open(t, "_blank", "noopener");
}
function WXd(t, e) {
  const n = () => {
    e(), i = sT(t, n);
  };
  let i = sT(t, n);
  return On(() => i.dispose());
}
function Xl1(t, e) {
  let n;
  if (st.isUri(t)) n = t.toString(!0);else {
    const s = new Blob([t]);
    n = URL.createObjectURL(s), setTimeout(() => URL.revokeObjectURL(n));
  }
  const i = al(),
    r = document.createElement("a");
  i.document.body.appendChild(r), r.download = e, r.href = n, r.click(), setTimeout(() => r.remove());
}
function Ql1() {
  return new Promise(t => {
    const e = al(),
      n = document.createElement("input");
    e.document.body.appendChild(n), n.type = "file", n.multiple = !0, sn.once(sn.fromDOMEventEmitter(n, "input"))(() => {
      t(n.files ?? void 0);
    }), n.click(), setTimeout(() => n.remove());
  });
}
function Zl1(t, e = !1) {
  const n = document.createElement("a");
  return ioe.addHook("afterSanitizeAttributes", i => {
    for (const r of ["href", "src"]) if (i.hasAttribute(r)) {
      const s = i.getAttribute(r);
      if (r === "href" && s.startsWith("#")) continue;
      if (n.href = s, !t.includes(n.protocol.replace(/:$/, ""))) {
        if (e && r === "src" && n.href.startsWith("data:")) continue;
        i.removeAttribute(r);
      }
    }
  }), On(() => {
    ioe.removeHook("afterSanitizeAttributes");
  });
}
function Jl1(t) {
  const e = new Uint16Array(t.length);
  for (let r = 0; r < e.length; r++) e[r] = t.charCodeAt(r);
  let n = "";
  const i = new Uint8Array(e.buffer);
  for (let r = 0; r < i.length; r++) n += String.fromCharCode(i[r]);
  return n;
}
function Joi(t) {
  return btoa(Jl1(t));
}
function wv(t, ...e) {
  let n, i;
  Array.isArray(e[0]) ? (n = {}, i = e[0]) : (n = e[0] || {}, i = e[1]);
  const r = QXd.exec(t);
  if (!r || !r.groups) throw new Error("Bad use of h");
  const s = r.groups.tag || "div",
    o = document.createElement(s);
  r.groups.id && (o.id = r.groups.id);
  const a = [];
  if (r.groups.class) for (const c of r.groups.class.split(".")) c !== "" && a.push(c);
  if (n.className !== void 0) for (const c of n.className.split(".")) c !== "" && a.push(c);
  a.length > 0 && (o.className = a.join(" "));
  const l = {};
  if (r.groups.name && (l[r.groups.name] = o), i) for (const c of i) Vc(c) ? o.appendChild(c) : typeof c == "string" ? o.append(c) : "root" in c && (Object.assign(l, c), o.appendChild(c.root));
  for (const [c, u] of Object.entries(n)) if (c !== "className") if (c === "style") for (const [d, h] of Object.entries(u)) o.style.setProperty(GXd(d), typeof h == "number" ? h + "px" : "" + h);else c === "tabIndex" ? o.tabIndex = u : o.setAttribute(GXd(c), u.toString());
  return l.root = o, l;
}
function GXd(t) {
  return t.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function zVo(t, e, n) {
  for (const {
    name: i,
    value: r
  } of t.attributes) (!n || n.includes(i)) && e.setAttribute(i, r);
}
function ec1(t, e, n) {
  const i = t.getAttribute(n);
  i ? e.setAttribute(n, i) : e.removeAttribute(n);
}
function VVo(t, e, n) {
  zVo(t, e, n);
  const i = new Pt();
  return i.add(aoe.observe(t, i, {
    attributes: !0,
    attributeFilter: n
  })(r => {
    for (const s of r) s.type === "attributes" && s.attributeName && ec1(t, e, s.attributeName);
  })), i;
}
function Gte(t) {
  return t.tagName.toLowerCase() === "input" || t.tagName.toLowerCase() === "textarea" || Vc(t) && !!t.editContext;
}
function MIr(t) {
  const {
    element: e,
    includeContentEditable: n
  } = t;
  return Gte(e) ? !0 : n ? Vc(e) && e.isContentEditable && e.getAttribute("contenteditable") !== "false" : !1;
}
var qXd,
  Qr,
  DIr,
  qte,
  eai,
  fD,
  the,
  v7t,
  kW,
  zXd,
  NIr,
  VXd,
  X0,
  Uvn,
  Fyt,
  _7t,
  sT,
  jvn,
  KVo,
  zte,
  LIr,
  ed,
  YVo,
  aoe,
  Mr,
  Md,
  KXd,
  YXd,
  tc1,
  XXd,
  nc1,
  Pve,
  loe,
  QXd,
  qn = L({
    "dom.js"() {
      "use strict";

      E(), R_(), Eyt(), iT(), l2(), Xn(), bi(), qt(), Iyt(), Ve(), Yi(), Ri(), Sn(), yy(), Ns(), aF(), ba(), Dl1(), Nl1(), {
        registerWindow: qXd,
        getWindow: Qr,
        getDocument: DIr,
        getWindows: qte,
        getWindowsCount: eai,
        getWindowId: fD,
        getWindowById: the,
        hasWindow: v7t,
        onDidRegisterWindow: kW,
        onWillUnregisterWindow: zXd,
        onDidUnregisterWindow: NIr
      } = (function () {
        const t = new Map();
        $hd(Ut, 1);
        const e = {
          window: Ut,
          disposables: new Pt()
        };
        t.set(Ut.vscodeWindowId, e);
        const n = new Ze(),
          i = new Ze(),
          r = new Ze();
        function s(o, a) {
          return (typeof o == "number" ? t.get(o) : void 0) ?? (a ? e : void 0);
        }
        return {
          onDidRegisterWindow: n.event,
          onWillUnregisterWindow: r.event,
          onDidUnregisterWindow: i.event,
          registerWindow(o) {
            if (t.has(o.vscodeWindowId)) return at.None;
            const a = new Pt(),
              l = {
                window: o,
                disposables: a.add(new Pt())
              };
            return t.set(o.vscodeWindowId, l), a.add(On(() => {
              t.delete(o.vscodeWindowId), i.fire(o);
            })), a.add(si(o, Mr.BEFORE_UNLOAD, () => {
              r.fire(o);
            })), n.fire(l), a;
          },
          getWindows() {
            return t.values();
          },
          getWindowsCount() {
            return t.size;
          },
          getWindowId(o) {
            return o.vscodeWindowId;
          },
          hasWindow(o) {
            return t.has(o);
          },
          getWindowById: s,
          getWindow(o) {
            const a = o;
            if (a?.ownerDocument?.defaultView) return a.ownerDocument.defaultView.window;
            const l = o;
            return l?.view ? l.view.window : Ut;
          },
          getDocument(o) {
            return Qr(o).document;
          }
        };
      })(), VXd = class {
        constructor(t, e, n, i) {
          this._node = t, this._type = e, this._handler = n, this._options = i || !1, this._node.addEventListener(this._type, this._handler, this._options);
        }
        dispose() {
          this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
        }
      }, X0 = function (e, n, i, r) {
        let s = i;
        return n === "click" || n === "mousedown" || n === "contextmenu" ? s = TXd(Qr(e), i) : (n === "keydown" || n === "keypress" || n === "keyup") && (s = Ll1(i)), si(e, n, s, r);
      }, Uvn = function (e, n, i) {
        const r = TXd(Qr(e), n);
        return AIr(e, r, i);
      }, Fyt = class extends rDo {
        constructor(t, e) {
          super(t, e);
        }
      }, jvn = class extends JE {
        constructor(t) {
          super(), this.defaultTarget = t && Qr(t);
        }
        cancelAndSet(t, e, n) {
          return super.cancelAndSet(t, e, n ?? this.defaultTarget);
        }
      }, KVo = class {
        constructor(t, e = 0) {
          this._runner = t, this.priority = e, this._canceled = !1;
        }
        dispose() {
          this._canceled = !0;
        }
        execute() {
          if (!this._canceled) try {
            this._runner();
          } catch (t) {
            Sr(t);
          }
        }
        static sort(t, e) {
          return e.priority - t.priority;
        }
      }, (function () {
        const t = new Map(),
          e = new Map(),
          n = i => {
            e.set(i, !1);
            const r = t.get(i) ?? [];
            t.set(i, []), r.sort(KVo.sort);
            for (const s of r) s.execute();
          };
        sT = (i, r, s = 0) => {
          const o = fD(i),
            a = new KVo(r, s);
          let l = t.get(o);
          return l || (l = [], t.set(o, l)), l.push(a), e.get(o) || (e.set(o, !0), i.requestAnimationFrame(() => n(o))), a;
        }, _7t = sT;
      })(), zte = class tSe {
        static convertToPixels(e, n) {
          return parseFloat(n) || 0;
        }
        static getDimension(e, n) {
          const i = Dyt(e),
            r = i ? i.getPropertyValue(n) : "0";
          return tSe.convertToPixels(e, r);
        }
        static getBorderLeftWidth(e) {
          return tSe.getDimension(e, "border-left-width");
        }
        static getBorderRightWidth(e) {
          return tSe.getDimension(e, "border-right-width");
        }
        static getBorderTopWidth(e) {
          return tSe.getDimension(e, "border-top-width");
        }
        static getBorderBottomWidth(e) {
          return tSe.getDimension(e, "border-bottom-width");
        }
        static getPaddingLeft(e) {
          return tSe.getDimension(e, "padding-left");
        }
        static getPaddingRight(e) {
          return tSe.getDimension(e, "padding-right");
        }
        static getPaddingTop(e) {
          return tSe.getDimension(e, "padding-top");
        }
        static getPaddingBottom(e) {
          return tSe.getDimension(e, "padding-bottom");
        }
        static getMarginLeft(e) {
          return tSe.getDimension(e, "margin-left");
        }
        static getMarginTop(e) {
          return tSe.getDimension(e, "margin-top");
        }
        static getMarginRight(e) {
          return tSe.getDimension(e, "margin-right");
        }
        static getMarginBottom(e) {
          return tSe.getDimension(e, "margin-bottom");
        }
      }, LIr = class Wro {
        constructor(e, n) {
          this.width = e, this.height = n;
        }
        with(e = this.width, n = this.height) {
          return e !== this.width || n !== this.height ? new Wro(e, n) : this;
        }
        static is(e) {
          return typeof e == "object" && typeof e.height == "number" && typeof e.width == "number";
        }
        static lift(e) {
          return e instanceof Wro ? e : new Wro(e.width, e.height);
        }
        static equals(e, n) {
          return e === n ? !0 : !e || !n ? !1 : e.width === n.width && e.height === n.height;
        }
      }, LIr.None = new LIr(0, 0), ed = LIr, YVo = "parentFlowToElementId", aoe = new class {
        constructor() {
          this.mutationObservers = new Map();
        }
        observe(t, e, n) {
          let i = this.mutationObservers.get(t);
          i || (i = new Map(), this.mutationObservers.set(t, i));
          const r = sR(n);
          let s = i.get(r);
          if (s) s.users += 1;else {
            const o = new Ze(),
              a = new MutationObserver(c => o.fire(c));
            a.observe(t, n);
            const l = s = {
              users: 1,
              observer: a,
              onDidMutate: o.event
            };
            e.add(On(() => {
              l.users -= 1, l.users === 0 && (o.dispose(), a.disconnect(), i?.delete(r), i?.size === 0 && this.mutationObservers.delete(t));
            })), i.set(r, s);
          }
          return s.onDidMutate;
        }
      }(), Mr = {
        CLICK: "click",
        AUXCLICK: "auxclick",
        DBLCLICK: "dblclick",
        MOUSE_UP: "mouseup",
        MOUSE_DOWN: "mousedown",
        MOUSE_OVER: "mouseover",
        MOUSE_MOVE: "mousemove",
        MOUSE_OUT: "mouseout",
        MOUSE_ENTER: "mouseenter",
        MOUSE_LEAVE: "mouseleave",
        MOUSE_WHEEL: "wheel",
        POINTER_UP: "pointerup",
        POINTER_DOWN: "pointerdown",
        POINTER_MOVE: "pointermove",
        POINTER_LEAVE: "pointerleave",
        CONTEXT_MENU: "contextmenu",
        WHEEL: "wheel",
        KEY_DOWN: "keydown",
        KEY_PRESS: "keypress",
        KEY_UP: "keyup",
        LOAD: "load",
        BEFORE_UNLOAD: "beforeunload",
        UNLOAD: "unload",
        PAGE_SHOW: "pageshow",
        PAGE_HIDE: "pagehide",
        PASTE: "paste",
        ABORT: "abort",
        ERROR: "error",
        RESIZE: "resize",
        SCROLL: "scroll",
        FULLSCREEN_CHANGE: "fullscreenchange",
        WK_FULLSCREEN_CHANGE: "webkitfullscreenchange",
        SELECT: "select",
        CHANGE: "change",
        SUBMIT: "submit",
        RESET: "reset",
        FOCUS: "focus",
        FOCUS_IN: "focusin",
        FOCUS_OUT: "focusout",
        BLUR: "blur",
        INPUT: "input",
        STORAGE: "storage",
        DRAG_START: "dragstart",
        DRAG: "drag",
        DRAG_ENTER: "dragenter",
        DRAG_LEAVE: "dragleave",
        DRAG_OVER: "dragover",
        DROP: "drop",
        DRAG_END: "dragend",
        ANIMATION_START: Cyt ? "webkitAnimationStart" : "animationstart",
        ANIMATION_END: Cyt ? "webkitAnimationEnd" : "animationend",
        ANIMATION_ITERATION: Cyt ? "webkitAnimationIteration" : "animationiteration"
      }, Md = {
        stop: (t, e) => (t.preventDefault(), e && t.stopPropagation(), t)
      }, KXd = class Sgu extends at {
        constructor(e) {
          super(), this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event;
          let n = Sgu.hasFocusWithin(e),
            i = !1;
          const r = () => {
              i = !1, n || (n = !0, this._onDidFocus.fire());
            },
            s = () => {
              n && (i = !0, (Vc(e) ? Qr(e) : e).setTimeout(() => {
                i && (i = !1, n = !1, this._onDidBlur.fire());
              }, 0));
            };
          this._refreshStateHandler = () => {
            Sgu.hasFocusWithin(e) !== n && (n ? s() : r());
          }, this._register(si(e, Mr.FOCUS, r, !0)), this._register(si(e, Mr.BLUR, s, !0)), Vc(e) && (this._register(si(e, Mr.FOCUS_IN, () => this._refreshStateHandler())), this._register(si(e, Mr.FOCUS_OUT, () => this._refreshStateHandler())));
        }
        static hasFocusWithin(e) {
          if (Vc(e)) {
            const n = Lyt(e),
              i = n ? n.activeElement : e.ownerDocument.activeElement;
            return iI(i, e);
          } else {
            const n = e;
            return iI(n.document.activeElement, n.document);
          }
        }
        refreshState() {
          this._refreshStateHandler();
        }
      }, YXd = /([\w\-]+)?(#([\w\-]+))?((\.([\w\-]+))*)/, wi.SVG = function (t, e, ...n) {
        return $Xd("http://www.w3.org/2000/svg", t, e, ...n);
      }, BOe.setPreferredWebSchema(/^https:/.test(Ut.location.href) ? "https" : "http"), tc1 = [Mt.http, Mt.https, Mt.command], XXd = Object.freeze(["a", "abbr", "b", "bdo", "blockquote", "br", "caption", "cite", "code", "col", "colgroup", "dd", "del", "details", "dfn", "div", "dl", "dt", "em", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "input", "ins", "kbd", "label", "li", "mark", "ol", "p", "pre", "q", "rp", "rt", "ruby", "samp", "small", "small", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "time", "tr", "tt", "u", "ul", "var", "video", "wbr"]), nc1 = Object.freeze({
        ALLOWED_TAGS: ["a", "button", "blockquote", "code", "div", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "input", "label", "li", "p", "pre", "select", "small", "span", "strong", "textarea", "ul", "ol"],
        ALLOWED_ATTR: ["href", "data-href", "data-command", "target", "title", "name", "src", "alt", "class", "id", "role", "tabindex", "style", "data-code", "width", "height", "align", "x-dispatch", "required", "checked", "placeholder", "type", "start"],
        RETURN_DOM: !1,
        RETURN_DOM_FRAGMENT: !1,
        RETURN_TRUSTED_TYPE: !0
      }), Pve = class ALt extends Ze {
        constructor() {
          super(), this._subscriptions = new Pt(), nF(this._subscriptions), this._keyStatus = {
            altKey: !1,
            shiftKey: !1,
            ctrlKey: !1,
            metaKey: !1
          }, this._subscriptions.add(sn.runAndSubscribe(kW, ({
            window: e,
            disposables: n
          }) => this.registerListeners(e, n), {
            window: Ut,
            disposables: this._subscriptions
          }));
        }
        registerListeners(e, n) {
          n.add(si(e, "keydown", i => {
            if (i.defaultPrevented) return;
            const r = new tv(i);
            if (!(r.keyCode === 6 && i.repeat)) {
              if (i.altKey && !this._keyStatus.altKey) this._keyStatus.lastKeyPressed = "alt";else if (i.ctrlKey && !this._keyStatus.ctrlKey) this._keyStatus.lastKeyPressed = "ctrl";else if (i.metaKey && !this._keyStatus.metaKey) this._keyStatus.lastKeyPressed = "meta";else if (i.shiftKey && !this._keyStatus.shiftKey) this._keyStatus.lastKeyPressed = "shift";else if (r.keyCode !== 6) this._keyStatus.lastKeyPressed = void 0;else return;
              this._keyStatus.altKey = i.altKey, this._keyStatus.ctrlKey = i.ctrlKey, this._keyStatus.metaKey = i.metaKey, this._keyStatus.shiftKey = i.shiftKey, this._keyStatus.lastKeyPressed && (this._keyStatus.event = i, this.fire(this._keyStatus));
            }
          }, !0)), n.add(si(e, "keyup", i => {
            i.defaultPrevented || (!i.altKey && this._keyStatus.altKey ? this._keyStatus.lastKeyReleased = "alt" : !i.ctrlKey && this._keyStatus.ctrlKey ? this._keyStatus.lastKeyReleased = "ctrl" : !i.metaKey && this._keyStatus.metaKey ? this._keyStatus.lastKeyReleased = "meta" : !i.shiftKey && this._keyStatus.shiftKey ? this._keyStatus.lastKeyReleased = "shift" : this._keyStatus.lastKeyReleased = void 0, this._keyStatus.lastKeyPressed !== this._keyStatus.lastKeyReleased && (this._keyStatus.lastKeyPressed = void 0), this._keyStatus.altKey = i.altKey, this._keyStatus.ctrlKey = i.ctrlKey, this._keyStatus.metaKey = i.metaKey, this._keyStatus.shiftKey = i.shiftKey, this._keyStatus.lastKeyReleased && (this._keyStatus.event = i, this.fire(this._keyStatus)));
          }, !0)), n.add(si(e.document.body, "mousedown", () => {
            this._keyStatus.lastKeyPressed = void 0;
          }, !0)), n.add(si(e.document.body, "mouseup", () => {
            this._keyStatus.lastKeyPressed = void 0;
          }, !0)), n.add(si(e.document.body, "mousemove", i => {
            i.buttons && (this._keyStatus.lastKeyPressed = void 0);
          }, !0)), n.add(si(e, "blur", () => {
            this.resetKeyStatus();
          }));
        }
        get keyStatus() {
          return this._keyStatus;
        }
        get isModifierPressed() {
          return this._keyStatus.altKey || this._keyStatus.ctrlKey || this._keyStatus.metaKey || this._keyStatus.shiftKey;
        }
        resetKeyStatus() {
          this.doResetKeyStatus(), this.fire(this._keyStatus);
        }
        doResetKeyStatus() {
          this._keyStatus = {
            altKey: !1,
            shiftKey: !1,
            ctrlKey: !1,
            metaKey: !1
          };
        }
        static getInstance() {
          return ALt.instance || (ALt.instance = new ALt()), ALt.instance;
        }
        static disposeInstance() {
          ALt.instance && (ALt.instance.dispose(), ALt.instance = void 0);
        }
        dispose() {
          super.dispose(), this._subscriptions.dispose();
        }
      }, loe = class extends at {
        constructor(t, e) {
          super(), this.element = t, this.callbacks = e, this.counter = 0, this.dragStartTime = 0, this.registerListeners();
        }
        registerListeners() {
          this.callbacks.onDragStart && this._register(si(this.element, Mr.DRAG_START, t => {
            this.callbacks.onDragStart?.(t);
          })), this.callbacks.onDrag && this._register(si(this.element, Mr.DRAG, t => {
            this.callbacks.onDrag?.(t);
          })), this._register(si(this.element, Mr.DRAG_ENTER, t => {
            this.counter++, this.dragStartTime = t.timeStamp, this.callbacks.onDragEnter?.(t);
          })), this._register(si(this.element, Mr.DRAG_OVER, t => {
            t.preventDefault(), this.callbacks.onDragOver?.(t, t.timeStamp - this.dragStartTime);
          })), this._register(si(this.element, Mr.DRAG_LEAVE, t => {
            this.counter--, this.counter === 0 && (this.dragStartTime = 0, this.callbacks.onDragLeave?.(t));
          })), this._register(si(this.element, Mr.DRAG_END, t => {
            this.counter = 0, this.dragStartTime = 0, this.callbacks.onDragEnd?.(t);
          })), this._register(si(this.element, Mr.DROP, t => {
            this.counter = 0, this.dragStartTime = 0, this.callbacks.onDrop?.(t);
          }));
        }
      }, QXd = /(?<tag>[\w\-]+)?(?:#(?<id>[\w\-]+))?(?<class>(?:\.(?:[\w\-]+))*)(?:@(?<name>(?:[\w\_])+))?/;
    }
  }),
  ic1 = L({
    "aria.css"() {}
  });
function ZXd(t) {
  b7t = document.createElement("div"), b7t.className = "monaco-aria-container";
  const e = () => {
    const i = document.createElement("div");
    return i.className = "monaco-alert", i.setAttribute("role", "alert"), i.setAttribute("aria-atomic", "true"), b7t.appendChild(i), i;
  };
  BIr = e(), XVo = e();
  const n = () => {
    const i = document.createElement("div");
    return i.className = "monaco-status", i.setAttribute("aria-live", "polite"), i.setAttribute("aria-atomic", "true"), b7t.appendChild(i), i;
  };
  UIr = n(), QVo = n(), t.appendChild(b7t);
}
function R8(t) {
  b7t && (BIr.textContent !== t ? (ay(XVo), OIr(BIr, t)) : (ay(BIr), OIr(XVo, t)));
}
function nhe(t) {
  b7t && (UIr.textContent !== t ? (ay(QVo), OIr(UIr, t)) : (ay(UIr), OIr(QVo, t)));
}
function OIr(t, e) {
  ay(t), e.length > FIr && (e = e.substr(0, FIr)), t.textContent = e, t.style.visibility = "hidden", t.style.visibility = "visible";
}
var FIr,
  b7t,
  BIr,
  XVo,
  UIr,
  QVo,
  gD = L({
    "aria.js"() {
      "use strict";

      E(), qn(), ic1(), FIr = 2e4;
    }
  }),
  Xu,
  lf = L({
    "codeEditorService.js"() {
      "use strict";

      E(), kt(), Xu = Qn("codeEditorService");
    }
  }),
  rr,
  qc = L({
    "position.js"() {
      "use strict";

      E(), rr = class Qan {
        constructor(e, n) {
          this.lineNumber = e, this.column = n;
        }
        with(e = this.lineNumber, n = this.column) {
          return e === this.lineNumber && n === this.column ? this : new Qan(e, n);
        }
        delta(e = 0, n = 0) {
          return this.with(Math.max(1, this.lineNumber + e), Math.max(1, this.column + n));
        }
        equals(e) {
          return Qan.equals(this, e);
        }
        static equals(e, n) {
          return !e && !n ? !0 : !!e && !!n && e.lineNumber === n.lineNumber && e.column === n.column;
        }
        isBefore(e) {
          return Qan.isBefore(this, e);
        }
        static isBefore(e, n) {
          return e.lineNumber < n.lineNumber ? !0 : n.lineNumber < e.lineNumber ? !1 : e.column < n.column;
        }
        isBeforeOrEqual(e) {
          return Qan.isBeforeOrEqual(this, e);
        }
        static isBeforeOrEqual(e, n) {
          return e.lineNumber < n.lineNumber ? !0 : n.lineNumber < e.lineNumber ? !1 : e.column <= n.column;
        }
        static compare(e, n) {
          const i = e.lineNumber | 0,
            r = n.lineNumber | 0;
          if (i === r) {
            const s = e.column | 0,
              o = n.column | 0;
            return s - o;
          }
          return i - r;
        }
        clone() {
          return new Qan(this.lineNumber, this.column);
        }
        toString() {
          return "(" + this.lineNumber + "," + this.column + ")";
        }
        static lift(e) {
          return new Qan(e.lineNumber, e.column);
        }
        static isIPosition(e) {
          return e && typeof e.lineNumber == "number" && typeof e.column == "number";
        }
        toJSON() {
          return {
            lineNumber: this.lineNumber,
            column: this.column
          };
        }
      };
    }
  }),
  ld,
  Ep = L({
    "model.js"() {
      "use strict";

      E(), kt(), ld = Qn("modelService");
    }
  });
function rc1(t) {
  return !!t.textEditorModel;
}
var zh,
  Pm = L({
    "resolverService.js"() {
      "use strict";

      E(), kt(), zh = Qn("textModelService");
    }
  });
function Cf(t) {
  return {
    id: t.id,
    label: t.label,
    tooltip: t.tooltip ?? t.label,
    class: t.class,
    enabled: t.enabled ?? !0,
    checked: t.checked,
    run: async (...e) => t.run(...e)
  };
}
var rl,
  EY,
  ZVo,
  Qh,
  yz,
  JVo,
  JXd,
  gu = L({
    "actions.js"() {
      "use strict";

      E(), qt(), Ve(), Lt(), rl = class extends at {
        constructor(t, e = "", n = "", i = !0, r) {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._enabled = !0, this._id = t, this._label = e, this._cssClass = n, this._enabled = i, this._actionCallback = r;
        }
        get id() {
          return this._id;
        }
        get label() {
          return this._label;
        }
        set label(t) {
          this._setLabel(t);
        }
        _setLabel(t) {
          this._label !== t && (this._label = t, this._onDidChange.fire({
            label: t
          }));
        }
        get tooltip() {
          return this._tooltip || "";
        }
        set tooltip(t) {
          this._setTooltip(t);
        }
        _setTooltip(t) {
          this._tooltip !== t && (this._tooltip = t, this._onDidChange.fire({
            tooltip: t
          }));
        }
        get class() {
          return this._cssClass;
        }
        set class(t) {
          this._setClass(t);
        }
        _setClass(t) {
          this._cssClass !== t && (this._cssClass = t, this._onDidChange.fire({
            class: t
          }));
        }
        get enabled() {
          return this._enabled;
        }
        set enabled(t) {
          this._setEnabled(t);
        }
        _setEnabled(t) {
          this._enabled !== t && (this._enabled = t, this._onDidChange.fire({
            enabled: t
          }));
        }
        get checked() {
          return this._checked;
        }
        set checked(t) {
          this._setChecked(t);
        }
        _setChecked(t) {
          this._checked !== t && (this._checked = t, this._onDidChange.fire({
            checked: t
          }));
        }
        async run(t, e) {
          this._actionCallback && (await this._actionCallback(t));
        }
      }, EY = class extends at {
        constructor() {
          super(...arguments), this._onWillRun = this._register(new Ze()), this.onWillRun = this._onWillRun.event, this._onDidRun = this._register(new Ze()), this.onDidRun = this._onDidRun.event;
        }
        async run(t, e) {
          if (!t.enabled) return;
          this._onWillRun.fire({
            action: t
          });
          let n;
          try {
            await this.runAction(t, e);
          } catch (i) {
            n = i;
          }
          this._onDidRun.fire({
            action: t,
            error: n
          });
        }
        async runAction(t, e) {
          await t.run(e);
        }
      }, ZVo = class kgu {
        constructor() {
          this.id = kgu.ID, this.label = "", this.tooltip = "", this.class = "separator", this.enabled = !1, this.checked = !1;
        }
        static join(...e) {
          let n = [];
          for (const i of e) i.length && (n.length ? n = [...n, new kgu(), ...i] : n = i);
          return n;
        }
        async run() {}
      }, ZVo.ID = "vs.actions.separator", Qh = ZVo, yz = class {
        constructor(t, e, n, i) {
          this.tooltip = "", this.enabled = !0, this.checked = void 0, this.id = t, this.label = e, this.class = i, this._actions = n;
        }
        get actions() {
          return this._actions;
        }
        async run() {}
      }, JVo = class jly extends rl {
        constructor() {
          super(jly.ID, D(44, null), void 0, !1);
        }
      }, JVo.ID = "vs.actions.empty", JXd = JVo;
    }
  });
function Vt(t, e) {
  if (Zo(e)) {
    const n = jIr[e];
    if (n === void 0) throw new Error(`${t} references an unknown codicon: ${e}`);
    e = n;
  }
  return jIr[t] = e, {
    id: t
  };
}
function eQd() {
  return jIr;
}