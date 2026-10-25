function T7g(e, ...t) {
  let n, i;
  Array.isArray(t[0]) ? (n = {}, i = t[0]) : (n = t[0] || {}, i = t[1]);
  const r = krs.exec(e);
  if (!r || !r.groups) throw new Error("Bad use of h");
  const s = r.groups.tag || "div",
    o = document.createElementNS("http://www.w3.org/2000/svg", s);
  r.groups.id && (o.id = r.groups.id);
  const a = [];
  if (r.groups.class) for (const l of r.groups.class.split(".")) l !== "" && a.push(l);
  if (n.className !== void 0) for (const l of n.className.split(".")) l !== "" && a.push(l);
  a.length > 0 && (o.className = a.join(" "));
  const c = {};
  if (r.groups.name && (c[r.groups.name] = o), i) for (const l of i) cu(l) ? o.appendChild(l) : typeof l == "string" ? o.append(l) : "root" in l && (Object.assign(c, l), o.appendChild(l.root));
  for (const [l, u] of Object.entries(n)) if (l !== "className") if (l === "style") for (const [h, p] of Object.entries(u)) o.style.setProperty($Si(h), typeof p == "number" ? p + "px" : "" + p);else l === "tabIndex" ? o.tabIndex = u : o.setAttribute($Si(l), u.toString());
  return c.root = o, c;
}
function $Si(e) {
  return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function frs(e, t, n) {
  for (const {
    name: i,
    value: r
  } of e.attributes) (!n || n.includes(i)) && t.setAttribute(i, r);
}
function E7g(e, t, n) {
  const i = e.getAttribute(n);
  i ? t.setAttribute(n, i) : t.removeAttribute(n);
}
function vrs(e, t, n) {
  frs(e, t, n);
  const i = new We();
  return i.add(EU.observe(e, i, {
    attributes: !0,
    attributeFilter: n
  })(r => {
    for (const s of r) s.type === "attributes" && s.attributeName && E7g(e, t, s.attributeName);
  })), i;
}
function C5(e) {
  return e.tagName.toLowerCase() === "input" || e.tagName.toLowerCase() === "textarea" || cu(e) && !!e.editContext;
}
function I7g(e) {
  const {
    element: t,
    includeContentEditable: n
  } = e;
  return C5(t) ? !0 : n ? cu(t) && t.isContentEditable && t.getAttribute("contenteditable") !== "false" : !1;
}
var d$c,
  Ii,
  HSi,
  TV,
  Y_n,
  CU,
  dee,
  Ngt,
  TU,
  h$c,
  WSi,
  p$c,
  Xp,
  S9e,
  _rs,
  k9e,
  w9e,
  E_,
  S3t,
  brs,
  EV,
  GSi,
  Pc,
  yrs,
  EU,
  On,
  Xc,
  m$c,
  g$c,
  f$c,
  Srs,
  v$c,
  UCe,
  BW,
  krs,
  wrs,
  Jt = W({
    "dom.js"() {
      "use strict";

      I(), e_(), sMe(), jg(), ow(), gn(), ii(), Ct(), t3t(), we(), hi(), qn(), Qt(), t_(), ro(), mA(), xo(), o7g(), a7g(), {
        registerWindow: d$c,
        getWindow: Ii,
        getDocument: HSi,
        getWindows: TV,
        getWindowsCount: Y_n,
        getWindowId: CU,
        getWindowById: dee,
        hasWindow: Ngt,
        onDidRegisterWindow: TU,
        onWillUnregisterWindow: h$c,
        onDidUnregisterWindow: WSi
      } = (function () {
        const e = new Map();
        Y9c(rn, 1);
        const t = {
          window: rn,
          disposables: new We()
        };
        e.set(rn.vscodeWindowId, t);
        const n = new be(),
          i = new be(),
          r = new be();
        function s(o, a) {
          return (typeof o == "number" ? e.get(o) : void 0) ?? (a ? t : void 0);
        }
        return {
          onDidRegisterWindow: n.event,
          onWillUnregisterWindow: r.event,
          onDidUnregisterWindow: i.event,
          registerWindow(o) {
            if (e.has(o.vscodeWindowId)) return Ee.None;
            const a = new We(),
              c = {
                window: o,
                disposables: a.add(new We())
              };
            return e.set(o.vscodeWindowId, c), a.add(en(() => {
              e.delete(o.vscodeWindowId), i.fire(o);
            })), a.add(Yt(o, On.BEFORE_UNLOAD, () => {
              r.fire(o);
            })), n.fire(c), a;
          },
          getWindows() {
            return e.values();
          },
          getWindowsCount() {
            return e.size;
          },
          getWindowId(o) {
            return o.vscodeWindowId;
          },
          hasWindow(o) {
            return e.has(o);
          },
          getWindowById: s,
          getWindow(o) {
            const a = o;
            if (a?.ownerDocument?.defaultView) return a.ownerDocument.defaultView.window;
            const c = o;
            return c?.view ? c.view.window : rn;
          },
          getDocument(o) {
            return Ii(o).document;
          }
        };
      })(), p$c = class {
        constructor(e, t, n, i) {
          this._node = e, this._type = t, this._handler = n, this._options = i || !1, this._node.addEventListener(this._type, this._handler, this._options);
        }
        dispose() {
          this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
        }
      }, Xp = function (t, n, i, r) {
        let s = i;
        return n === "click" || n === "mousedown" || n === "contextmenu" ? s = drs(Ii(t), i) : (n === "keydown" || n === "keypress" || n === "keyup") && (s = c7g(i)), Yt(t, n, s, r);
      }, S9e = function (t, n, i) {
        const r = drs(Ii(t), n);
        return G_n(t, r, i);
      }, _rs = function (t, n, i) {
        const r = drs(Ii(t), n);
        return j_n(t, r, i);
      }, k9e = class extends hns {
        constructor(e, t) {
          super(e, t);
        }
      }, S3t = class extends CI {
        constructor(e) {
          super(), this.defaultTarget = e && Ii(e);
        }
        cancelAndSet(e, t, n) {
          return super.cancelAndSet(e, t, n ?? this.defaultTarget);
        }
      }, brs = class {
        constructor(e, t = 0) {
          this._runner = e, this.priority = t, this._canceled = !1;
        }
        dispose() {
          this._canceled = !0;
        }
        execute() {
          if (!this._canceled) try {
            this._runner();
          } catch (e) {
            Vr(e);
          }
        }
        static sort(e, t) {
          return t.priority - e.priority;
        }
      }, (function () {
        const e = new Map(),
          t = new Map(),
          n = i => {
            t.set(i, !1);
            const r = e.get(i) ?? [];
            e.set(i, []), r.sort(brs.sort);
            for (const s of r) s.execute();
          };
        E_ = (i, r, s = 0) => {
          const o = CU(i),
            a = new brs(r, s);
          let c = e.get(o);
          return c || (c = [], e.set(o, c)), c.push(a), t.get(o) || (t.set(o, !0), i.requestAnimationFrame(() => n(o))), a;
        }, w9e = E_;
      })(), EV = class Rce {
        static convertToPixels(t, n) {
          return parseFloat(n) || 0;
        }
        static getDimension(t, n) {
          const i = Mgt(t),
            r = i ? i.getPropertyValue(n) : "0";
          return Rce.convertToPixels(t, r);
        }
        static getBorderLeftWidth(t) {
          return Rce.getDimension(t, "border-left-width");
        }
        static getBorderRightWidth(t) {
          return Rce.getDimension(t, "border-right-width");
        }
        static getBorderTopWidth(t) {
          return Rce.getDimension(t, "border-top-width");
        }
        static getBorderBottomWidth(t) {
          return Rce.getDimension(t, "border-bottom-width");
        }
        static getPaddingLeft(t) {
          return Rce.getDimension(t, "padding-left");
        }
        static getPaddingRight(t) {
          return Rce.getDimension(t, "padding-right");
        }
        static getPaddingTop(t) {
          return Rce.getDimension(t, "padding-top");
        }
        static getPaddingBottom(t) {
          return Rce.getDimension(t, "padding-bottom");
        }
        static getMarginLeft(t) {
          return Rce.getDimension(t, "margin-left");
        }
        static getMarginTop(t) {
          return Rce.getDimension(t, "margin-top");
        }
        static getMarginRight(t) {
          return Rce.getDimension(t, "margin-right");
        }
        static getMarginBottom(t) {
          return Rce.getDimension(t, "margin-bottom");
        }
      }, GSi = class YDr {
        constructor(t, n) {
          this.width = t, this.height = n;
        }
        with(t = this.width, n = this.height) {
          return t !== this.width || n !== this.height ? new YDr(t, n) : this;
        }
        static is(t) {
          return typeof t == "object" && typeof t.height == "number" && typeof t.width == "number";
        }
        static lift(t) {
          return t instanceof YDr ? t : new YDr(t.width, t.height);
        }
        static equals(t, n) {
          return t === n ? !0 : !t || !n ? !1 : t.width === n.width && t.height === n.height;
        }
      }, GSi.None = new GSi(0, 0), Pc = GSi, yrs = "parentFlowToElementId", EU = new class {
        constructor() {
          this.mutationObservers = new Map();
        }
        observe(e, t, n) {
          let i = this.mutationObservers.get(e);
          i || (i = new Map(), this.mutationObservers.set(e, i));
          const r = vC(n);
          let s = i.get(r);
          if (s) s.users += 1;else {
            const o = new be(),
              a = new MutationObserver(l => o.fire(l));
            a.observe(e, n);
            const c = s = {
              users: 1,
              observer: a,
              onDidMutate: o.event
            };
            t.add(en(() => {
              c.users -= 1, c.users === 0 && (o.dispose(), a.disconnect(), i?.delete(r), i?.size === 0 && this.mutationObservers.delete(e));
            })), i.set(r, s);
          }
          return s.onDidMutate;
        }
      }(), On = {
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
        ANIMATION_START: nYe ? "webkitAnimationStart" : "animationstart",
        ANIMATION_END: nYe ? "webkitAnimationEnd" : "animationend",
        ANIMATION_ITERATION: nYe ? "webkitAnimationIteration" : "animationiteration"
      }, Xc = {
        stop: (e, t) => (e.preventDefault(), t && e.stopPropagation(), e)
      }, m$c = class R4a extends Ee {
        constructor(t) {
          super(), this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event;
          let n = R4a.hasFocusWithin(t),
            i = !1;
          const r = () => {
              i = !1, n || (n = !0, this._onDidFocus.fire());
            },
            s = () => {
              n && (i = !0, (cu(t) ? Ii(t) : t).setTimeout(() => {
                i && (i = !1, n = !1, this._onDidBlur.fire());
              }, 0));
            };
          this._refreshStateHandler = () => {
            R4a.hasFocusWithin(t) !== n && (n ? s() : r());
          }, this._register(Yt(t, On.FOCUS, r, !0)), this._register(Yt(t, On.BLUR, s, !0)), cu(t) && (this._register(Yt(t, On.FOCUS_IN, () => this._refreshStateHandler())), this._register(Yt(t, On.FOCUS_OUT, () => this._refreshStateHandler())));
        }
        static hasFocusWithin(t) {
          if (cu(t)) {
            const n = lYe(t),
              i = n ? n.activeElement : t.ownerDocument.activeElement;
            return lw(i, t);
          } else {
            const n = t;
            return lw(n.document.activeElement, n.document);
          }
        }
        refreshState() {
          this._refreshStateHandler();
        }
      }, g$c = /([\w\-]+)?(#([\w\-]+))?((\.([\w\-]+))*)/, ze.SVG = function (e, t, ...n) {
        return c$c("http://www.w3.org/2000/svg", e, t, ...n);
      }, NCe.setPreferredWebSchema(/^https:/.test(rn.location.href) ? "https" : "http"), f$c = [ft.http, ft.https, ft.command], Srs = Object.freeze(["a", "abbr", "b", "bdo", "blockquote", "br", "caption", "cite", "code", "col", "colgroup", "dd", "del", "details", "dfn", "div", "dl", "dt", "em", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "input", "ins", "kbd", "label", "li", "mark", "ol", "p", "pre", "q", "rp", "rt", "ruby", "samp", "small", "small", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "time", "tr", "tt", "u", "ul", "var", "video", "wbr"]), v$c = Object.freeze({
        ALLOWED_TAGS: ["a", "button", "blockquote", "code", "div", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "input", "label", "li", "p", "pre", "select", "small", "span", "strong", "textarea", "ul", "ol"],
        ALLOWED_ATTR: ["href", "data-href", "data-command", "target", "title", "name", "src", "alt", "class", "id", "role", "tabindex", "style", "data-code", "width", "height", "align", "x-dispatch", "required", "checked", "placeholder", "type", "start"],
        RETURN_DOM: !1,
        RETURN_DOM_FRAGMENT: !1,
        RETURN_TRUSTED_TYPE: !0
      }), UCe = class Olt extends be {
        constructor() {
          super(), this._subscriptions = new We(), $O(this._subscriptions), this._keyStatus = {
            altKey: !1,
            shiftKey: !1,
            ctrlKey: !1,
            metaKey: !1
          }, this._subscriptions.add(It.runAndSubscribe(TU, ({
            window: t,
            disposables: n
          }) => this.registerListeners(t, n), {
            window: rn,
            disposables: this._subscriptions
          }));
        }
        registerListeners(t, n) {
          n.add(Yt(t, "keydown", i => {
            if (i.defaultPrevented) return;
            const r = new Cu(i);
            if (!(r.keyCode === 6 && i.repeat)) {
              if (i.altKey && !this._keyStatus.altKey) this._keyStatus.lastKeyPressed = "alt";else if (i.ctrlKey && !this._keyStatus.ctrlKey) this._keyStatus.lastKeyPressed = "ctrl";else if (i.metaKey && !this._keyStatus.metaKey) this._keyStatus.lastKeyPressed = "meta";else if (i.shiftKey && !this._keyStatus.shiftKey) this._keyStatus.lastKeyPressed = "shift";else if (r.keyCode !== 6) this._keyStatus.lastKeyPressed = void 0;else return;
              this._keyStatus.altKey = i.altKey, this._keyStatus.ctrlKey = i.ctrlKey, this._keyStatus.metaKey = i.metaKey, this._keyStatus.shiftKey = i.shiftKey, this._keyStatus.lastKeyPressed && (this._keyStatus.event = i, this.fire(this._keyStatus));
            }
          }, !0)), n.add(Yt(t, "keyup", i => {
            i.defaultPrevented || (!i.altKey && this._keyStatus.altKey ? this._keyStatus.lastKeyReleased = "alt" : !i.ctrlKey && this._keyStatus.ctrlKey ? this._keyStatus.lastKeyReleased = "ctrl" : !i.metaKey && this._keyStatus.metaKey ? this._keyStatus.lastKeyReleased = "meta" : !i.shiftKey && this._keyStatus.shiftKey ? this._keyStatus.lastKeyReleased = "shift" : this._keyStatus.lastKeyReleased = void 0, this._keyStatus.lastKeyPressed !== this._keyStatus.lastKeyReleased && (this._keyStatus.lastKeyPressed = void 0), this._keyStatus.altKey = i.altKey, this._keyStatus.ctrlKey = i.ctrlKey, this._keyStatus.metaKey = i.metaKey, this._keyStatus.shiftKey = i.shiftKey, this._keyStatus.lastKeyReleased && (this._keyStatus.event = i, this.fire(this._keyStatus)));
          }, !0)), n.add(Yt(t.document.body, "mousedown", () => {
            this._keyStatus.lastKeyPressed = void 0;
          }, !0)), n.add(Yt(t.document.body, "mouseup", () => {
            this._keyStatus.lastKeyPressed = void 0;
          }, !0)), n.add(Yt(t.document.body, "mousemove", i => {
            i.buttons && (this._keyStatus.lastKeyPressed = void 0);
          }, !0)), n.add(Yt(t, "blur", () => {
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
          return Olt.instance || (Olt.instance = new Olt()), Olt.instance;
        }
        static disposeInstance() {
          Olt.instance && (Olt.instance.dispose(), Olt.instance = void 0);
        }
        dispose() {
          super.dispose(), this._subscriptions.dispose();
        }
      }, BW = class extends Ee {
        constructor(e, t) {
          super(), this.element = e, this.callbacks = t, this.counter = 0, this.dragStartTime = 0, this.registerListeners();
        }
        registerListeners() {
          this.callbacks.onDragStart && this._register(Yt(this.element, On.DRAG_START, e => {
            this.callbacks.onDragStart?.(e);
          })), this.callbacks.onDrag && this._register(Yt(this.element, On.DRAG, e => {
            this.callbacks.onDrag?.(e);
          })), this._register(Yt(this.element, On.DRAG_ENTER, e => {
            this.counter++, this.dragStartTime = e.timeStamp, this.callbacks.onDragEnter?.(e);
          })), this._register(Yt(this.element, On.DRAG_OVER, e => {
            e.preventDefault(), this.callbacks.onDragOver?.(e, e.timeStamp - this.dragStartTime);
          })), this._register(Yt(this.element, On.DRAG_LEAVE, e => {
            this.counter--, this.counter === 0 && (this.dragStartTime = 0, this.callbacks.onDragLeave?.(e));
          })), this._register(Yt(this.element, On.DRAG_END, e => {
            this.counter = 0, this.dragStartTime = 0, this.callbacks.onDragEnd?.(e);
          })), this._register(Yt(this.element, On.DROP, e => {
            this.counter = 0, this.dragStartTime = 0, this.callbacks.onDrop?.(e);
          }));
        }
      }, krs = /(?<tag>[\w\-]+)?(?:#(?<id>[\w\-]+))?(?<class>(?:\.(?:[\w\-]+))*)(?:@(?<name>(?:[\w\_])+))?/, wrs = class {
        constructor(e, t, n) {
          this.originX = e, this.originY = t, this.points = new Int16Array(8);
          const {
              top: i,
              left: r,
              right: s,
              bottom: o
            } = n.getBoundingClientRect(),
            a = this.points;
          let c = 0;
          a[c++] = r, a[c++] = i, a[c++] = s, a[c++] = i, a[c++] = r, a[c++] = o, a[c++] = s, a[c++] = o;
        }
        contains(e, t) {
          const {
            points: n,
            originX: i,
            originY: r
          } = this;
          for (let s = 0; s < 4; s++) {
            const o = 2 * s,
              a = 2 * ((s + 1) % 4);
            if (m8g(e, t, i, r, n[o], n[o + 1], n[a], n[a + 1])) return !0;
          }
          return !1;
        }
      };
    }
  }),
  x7g = W({
    "aria.css"() {}
  });
function A7g(e) {
  Ogt = document.createElement("div"), Ogt.className = "monaco-aria-container";
  const t = () => {
    const i = document.createElement("div");
    return i.className = "monaco-alert", i.setAttribute("role", "alert"), i.setAttribute("aria-atomic", "true"), Ogt.appendChild(i), i;
  };
  qSi = t(), Crs = t();
  const n = () => {
    const i = document.createElement("div");
    return i.className = "monaco-status", i.setAttribute("aria-live", "polite"), i.setAttribute("aria-atomic", "true"), Ogt.appendChild(i), i;
  };
  zSi = n(), Trs = n(), e.appendChild(Ogt);
}
function Gy(e) {
  Ogt && (qSi.textContent !== e ? (Hd(Crs), jSi(qSi, e)) : (Hd(qSi), jSi(Crs, e)));
}
function _x(e) {
  Ogt && (zSi.textContent !== e ? (Hd(Trs), jSi(zSi, e)) : (Hd(zSi), jSi(Trs, e)));
}
function jSi(e, t) {
  Hd(e), t.length > VSi && (t = t.substr(0, VSi)), e.textContent = t, e.style.visibility = "hidden", e.style.visibility = "visible";
}
var VSi,
  Ogt,
  qSi,
  Crs,
  zSi,
  Trs,
  gS = W({
    "aria.js"() {
      "use strict";

      I(), Jt(), x7g(), VSi = 2e4;
    }
  });
function R7g(e, t, n) {
  t[Zfe.DI_TARGET] === t ? t[Zfe.DI_DEPENDENCIES].push({
    id: e,
    index: n
  }) : (t[Zfe.DI_DEPENDENCIES] = [{
    id: e,
    index: n
  }], t[Zfe.DI_TARGET] = t);
}
function vn(e) {
  if (Zfe.serviceIds.has(e)) return Zfe.serviceIds.get(e);
  const t = function (n, i, r) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    R7g(t, n, r);
  };
  return t.toString = () => e, Zfe.serviceIds.set(e, t), t;
}
function Zu(e) {
  return vn(e);
}
function b8w(e) {
  return e;
}
function y8w(e) {
  return e;
}
var Zfe,
  wt,
  nt = W({
    "instantiation.js"() {
      "use strict";

      I(), (e => {
        e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
        function t(n) {
          return n[e.DI_DEPENDENCIES] || [];
        }
        e.getServiceDependencies = t;
      })(Zfe || (Zfe = {})), wt = vn("instantiationService");
    }
  }),
  ic,
  kd = W({
    "codeEditorService.js"() {
      "use strict";

      I(), nt(), ic = vn("codeEditorService");
    }
  }),
  Yn,
  ya = W({
    "position.js"() {
      "use strict";

      I(), Yn = class GDt {
        constructor(t, n) {
          this.lineNumber = t, this.column = n;
        }
        with(t = this.lineNumber, n = this.column) {
          return t === this.lineNumber && n === this.column ? this : new GDt(t, n);
        }
        delta(t = 0, n = 0) {
          return this.with(Math.max(1, this.lineNumber + t), Math.max(1, this.column + n));
        }
        equals(t) {
          return GDt.equals(this, t);
        }
        static equals(t, n) {
          return !t && !n ? !0 : !!t && !!n && t.lineNumber === n.lineNumber && t.column === n.column;
        }
        isBefore(t) {
          return GDt.isBefore(this, t);
        }
        static isBefore(t, n) {
          return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column < n.column;
        }
        isBeforeOrEqual(t) {
          return GDt.isBeforeOrEqual(this, t);
        }
        static isBeforeOrEqual(t, n) {
          return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column <= n.column;
        }
        static compare(t, n) {
          const i = t.lineNumber | 0,
            r = n.lineNumber | 0;
          if (i === r) {
            const s = t.column | 0,
              o = n.column | 0;
            return s - o;
          }
          return i - r;
        }
        clone() {
          return new GDt(this.lineNumber, this.column);
        }
        toString() {
          return "(" + this.lineNumber + "," + this.column + ")";
        }
        static lift(t) {
          return new GDt(t.lineNumber, t.column);
        }
        static isIPosition(t) {
          return t && typeof t.lineNumber == "number" && typeof t.column == "number";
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
  yc,
  Gl = W({
    "model.js"() {
      "use strict";

      I(), nt(), yc = vn("modelService");
    }
  });
function M7g(e) {
  return !!e.textEditorModel;
}
var wc,
  jl = W({
    "resolverService.js"() {
      "use strict";

      I(), nt(), wc = vn("textModelService");
    }
  });
function uh(e) {
  return {
    id: e.id,
    label: e.label,
    tooltip: e.tooltip ?? e.label,
    class: e.class,
    enabled: e.enabled ?? !0,
    checked: e.checked,
    run: async (...t) => e.run(...t)
  };
}
var dr,
  fA,
  Ers,
  Jc,
  oN,
  Irs,
  _$c,
  zo = W({
    "actions.js"() {
      "use strict";

      I(), Ct(), we(), ut(), dr = class extends Ee {
        constructor(e, t = "", n = "", i = !0, r) {
          super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._enabled = !0, this._id = e, this._label = t, this._cssClass = n, this._enabled = i, this._actionCallback = r;
        }
        get id() {
          return this._id;
        }
        get label() {
          return this._label;
        }
        set label(e) {
          this._setLabel(e);
        }
        _setLabel(e) {
          this._label !== e && (this._label = e, this._onDidChange.fire({
            label: e
          }));
        }
        get tooltip() {
          return this._tooltip || "";
        }
        set tooltip(e) {
          this._setTooltip(e);
        }
        _setTooltip(e) {
          this._tooltip !== e && (this._tooltip = e, this._onDidChange.fire({
            tooltip: e
          }));
        }
        get class() {
          return this._cssClass;
        }
        set class(e) {
          this._setClass(e);
        }
        _setClass(e) {
          this._cssClass !== e && (this._cssClass = e, this._onDidChange.fire({
            class: e
          }));
        }
        get enabled() {
          return this._enabled;
        }
        set enabled(e) {
          this._setEnabled(e);
        }
        _setEnabled(e) {
          this._enabled !== e && (this._enabled = e, this._onDidChange.fire({
            enabled: e
          }));
        }
        get checked() {
          return this._checked;
        }
        set checked(e) {
          this._setChecked(e);
        }
        _setChecked(e) {
          this._checked !== e && (this._checked = e, this._onDidChange.fire({
            checked: e
          }));
        }
        async run(e, t) {
          this._actionCallback && (await this._actionCallback(e));
        }
      }, fA = class extends Ee {
        constructor() {
          super(...arguments), this._onWillRun = this._register(new be()), this.onWillRun = this._onWillRun.event, this._onDidRun = this._register(new be()), this.onDidRun = this._onDidRun.event;
        }
        async run(e, t) {
          if (!e.enabled) return;
          this._onWillRun.fire({
            action: e
          });
          let n;
          try {
            await this.runAction(e, t);
          } catch (i) {
            n = i;
          }
          this._onDidRun.fire({
            action: e,
            error: n
          });
        }
        async runAction(e, t) {
          await e.run(t);
        }
      }, Ers = class M4a {
        constructor() {
          this.id = M4a.ID, this.label = "", this.tooltip = "", this.class = "separator", this.enabled = !1, this.checked = !1;
        }
        static join(...t) {
          let n = [];
          for (const i of t) i.length && (n.length ? n = [...n, new M4a(), ...i] : n = i);
          return n;
        }
        async run() {}
      }, Ers.ID = "vs.actions.separator", Jc = Ers, oN = class {
        constructor(e, t, n, i) {
          this.tooltip = "", this.enabled = !0, this.checked = void 0, this.id = e, this.label = t, this.class = i, this._actions = n;
        }
        get actions() {
          return this._actions;
        }
        async run() {}
      }, Irs = class dKm extends dr {
        constructor() {
          super(dKm.ID, k(44, null), void 0, !1);
        }
      }, Irs.ID = "vs.actions.empty", _$c = Irs;
    }
  });
function xt(e, t) {
  if (ns(t)) {
    const n = KSi[t];
    if (n === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
    t = n;
  }
  return KSi[e] = t, {
    id: e
  };
}
function b$c() {
  return KSi;
}