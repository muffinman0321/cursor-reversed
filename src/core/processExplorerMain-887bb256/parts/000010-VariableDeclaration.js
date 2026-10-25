var U0 = class Ou {
  constructor(t, i, s, n, r, o, a) {
    this._deriveds = [], this._element = n ? document.createElementNS(n, t) : document.createElement(t), i && i(this._element), s && this._deriveds.push(b0((h, d) => {
      s(this), d.add({
        dispose: () => {
          s(null);
        }
      });
    })), r && (xh(r) ? this._deriveds.push(zn(this, h => {
      kh(this._element, Ah(r, h));
    })) : kh(this._element, Ah(r, void 0)));
    for (const [h, d] of Object.entries(o)) if (h === "style") for (const [u, f] of Object.entries(d)) {
      const p = Lo(u);
      fi(f) ? this._deriveds.push(Io({
        owner: this,
        debugName: () => `set.style.${p}`
      }, m => {
        this._element.style.setProperty(p, Nh(f.read(m)));
      })) : this._element.style.setProperty(p, Nh(f));
    } else h === "tabIndex" ? fi(d) ? this._deriveds.push(zn(this, u => {
      this._element.tabIndex = d.read(u);
    })) : this._element.tabIndex = d : h.startsWith("on") ? this._element[h] = d : fi(d) ? this._deriveds.push(Io({
      owner: this,
      debugName: () => `set.${h}`
    }, u => {
      Lh(this._element, h, d.read(u));
    })) : Lh(this._element, h, d);
    if (a) {
      let h = function (u, f) {
        return fi(f) ? h(u, f.read(u)) : Array.isArray(f) ? f.flatMap(p => h(u, p)) : f instanceof Ou ? (u && f.readEffect(u), [f._element]) : f ? [f] : [];
      };
      var c = h;
      const d = zn(this, u => {
        this._element.replaceChildren(...h(u, a));
      });
      this._deriveds.push(d), Ih(a) || d.get();
    }
  }
  readEffect(t) {
    for (const i of this._deriveds) i.read(t);
  }
  keepUpdated(t) {
    return zn(i => {
      this.readEffect(i);
    }).recomputeInitiallyAndOnChange(t), this;
  }
  toDisposableLiveElement() {
    const t = new q();
    return this.keepUpdated(t), new $0(this._element, t);
  }
};
function kh(e, t) {
  $h(e) ? e.setAttribute("class", t) : e.className = t;
}
function Th(e, t, i) {
  if (fi(e)) {
    i(e.read(t));
    return;
  }
  if (Array.isArray(e)) {
    for (const s of e) Th(s, t, i);
    return;
  }
  i(e);
}
function Ah(e, t) {
  let i = "";
  return Th(e, t, s => {
    s && (i.length === 0 ? i = s : i += " " + s);
  }), i;
}
function xh(e) {
  return fi(e) ? !0 : Array.isArray(e) ? e.some(t => xh(t)) : !1;
}
function Nh(e) {
  return typeof e == "number" ? e + "px" : e;
}
function Ih(e) {
  return fi(e) ? !0 : Array.isArray(e) ? e.some(t => Ih(t)) : !1;
}
var $0 = class {
    constructor(e, t) {
      this.element = e, this._disposable = t;
    }
    dispose() {
      this._disposable.dispose();
    }
  },
  z0 = class extends U0 {
    constructor() {
      super(...arguments), this._isHovered = void 0, this._didMouseMoveDuringHover = void 0;
    }
    get element() {
      return this._element;
    }
    get isHovered() {
      if (!this._isHovered) {
        const e = fh("hovered", !1);
        this._element.addEventListener("mouseenter", t => e.set(!0, void 0)), this._element.addEventListener("mouseleave", t => e.set(!1, void 0)), this._isHovered = e;
      }
      return this._isHovered;
    }
    get didMouseMoveDuringHover() {
      if (!this._didMouseMoveDuringHover) {
        let e = !1;
        const t = fh("didMouseMoveDuringHover", !1);
        this._element.addEventListener("mouseenter", i => {
          e = !0;
        }), this._element.addEventListener("mousemove", i => {
          e && t.set(!0, void 0);
        }), this._element.addEventListener("mouseleave", i => {
          e = !1, t.set(!1, void 0);
        }), this._didMouseMoveDuringHover = t;
      }
      return this._didMouseMoveDuringHover;
    }
  };
function Lh(e, t, i) {
  i == null ? e.removeAttribute(Lo(t)) : e.setAttribute(Lo(t), String(i));
}
function Lo(e) {
  return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function fi(e) {
  return e && typeof e == "object" && e.read !== void 0 && e.reportChanges !== void 0;
}
var {
  registerWindow: $v,
  getWindow: oe,
  getDocument: W0,
  getWindows: Ro,
  getWindowsCount: V0,
  getWindowId: G0,
  getWindowById: zv,
  hasWindow: Wv,
  onDidRegisterWindow: q0,
  onWillUnregisterWindow: Vv,
  onDidUnregisterWindow: Gv
} = (function () {
  const e = new Map();
  e1(A, 1);
  const t = {
    window: A,
    disposables: new q()
  };
  e.set(A.vscodeWindowId, t);
  const i = new L(),
    s = new L(),
    n = new L();
  function r(o, a) {
    return (typeof o == "number" ? e.get(o) : void 0) ?? (a ? t : void 0);
  }
  return {
    onDidRegisterWindow: i.event,
    onWillUnregisterWindow: n.event,
    onDidUnregisterWindow: s.event,
    registerWindow(o) {
      if (e.has(o.vscodeWindowId)) return ee.None;
      const a = new q(),
        c = {
          window: o,
          disposables: a.add(new q())
        };
      return e.set(o.vscodeWindowId, c), a.add(re(() => {
        e.delete(o.vscodeWindowId), s.fire(o);
      })), a.add(O(o, Y.BEFORE_UNLOAD, () => {
        n.fire(o);
      })), i.fire(c), a;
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
    getWindowById: r,
    getWindow(o) {
      const a = o;
      if (a?.ownerDocument?.defaultView) return a.ownerDocument.defaultView.window;
      const c = o;
      return c?.view ? c.view.window : A;
    },
    getDocument(o) {
      return oe(o).document;
    }
  };
})();
function pi(e) {
  e.replaceChildren();
}
var K0 = class {
  constructor(e, t, i, s) {
    this._node = e, this._type = t, this._handler = i, this._options = s || !1, this._node.addEventListener(this._type, this._handler, this._options);
  }
  dispose() {
    this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
  }
};
function O(e, t, i, s) {
  return new K0(e, t, i, s);
}
function Y0(e, t) {
  return function (i) {
    return t(new ri(e, i));
  };
}
function j0(e) {
  return function (t) {
    return e(new Oe(t));
  };
}
var Vn = function (t, i, s, n) {
    let r = s;
    return i === "click" || i === "mousedown" || i === "contextmenu" ? r = Y0(oe(t), s) : (i === "keydown" || i === "keypress" || i === "keyup") && (r = j0(s)), O(t, i, r, n);
  },
  X0,
  Vt,
  Z0 = class extends Ep {
    constructor(e) {
      super(), this.defaultTarget = e && oe(e);
    }
    cancelAndSet(e, t, i) {
      return super.cancelAndSet(e, t, i ?? this.defaultTarget);
    }
  },
  Rh = class {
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
        vt(e);
      }
    }
    static sort(e, t) {
      return t.priority - e.priority;
    }
  };
(function () {
  const e = new Map(),
    t = new Map(),
    i = s => {
      t.set(s, !1);
      const n = e.get(s) ?? [];
      e.set(s, []), n.sort(Rh.sort);
      for (const r of n) r.execute();
    };
  Vt = (s, n, r = 0) => {
    const o = G0(s),
      a = new Rh(n, r);
    let c = e.get(o);
    return c || (c = [], e.set(o, c)), c.push(a), t.get(o) || (t.set(o, !0), s.requestAnimationFrame(() => i(o))), a;
  }, X0 = Vt;
})();
function Mh(e) {
  return oe(e).getComputedStyle(e, null);
}
var Xe = class Qe {
    static convertToPixels(t, i) {
      return parseFloat(i) || 0;
    }
    static getDimension(t, i) {
      const s = Mh(t),
        n = s ? s.getPropertyValue(i) : "0";
      return Qe.convertToPixels(t, n);
    }
    static getBorderLeftWidth(t) {
      return Qe.getDimension(t, "border-left-width");
    }
    static getBorderRightWidth(t) {
      return Qe.getDimension(t, "border-right-width");
    }
    static getBorderTopWidth(t) {
      return Qe.getDimension(t, "border-top-width");
    }
    static getBorderBottomWidth(t) {
      return Qe.getDimension(t, "border-bottom-width");
    }
    static getPaddingLeft(t) {
      return Qe.getDimension(t, "padding-left");
    }
    static getPaddingRight(t) {
      return Qe.getDimension(t, "padding-right");
    }
    static getPaddingTop(t) {
      return Qe.getDimension(t, "padding-top");
    }
    static getPaddingBottom(t) {
      return Qe.getDimension(t, "padding-bottom");
    }
    static getMarginLeft(t) {
      return Qe.getDimension(t, "margin-left");
    }
    static getMarginTop(t) {
      return Qe.getDimension(t, "margin-top");
    }
    static getMarginRight(t) {
      return Qe.getDimension(t, "margin-right");
    }
    static getMarginBottom(t) {
      return Qe.getDimension(t, "margin-bottom");
    }
  },
  Ph = class yr {
    constructor(t, i) {
      this.width = t, this.height = i;
    }
    with(t = this.width, i = this.height) {
      return t !== this.width || i !== this.height ? new yr(t, i) : this;
    }
    static is(t) {
      return typeof t == "object" && typeof t.height == "number" && typeof t.width == "number";
    }
    static lift(t) {
      return t instanceof yr ? t : new yr(t.width, t.height);
    }
    static equals(t, i) {
      return t === i ? !0 : !t || !i ? !1 : t.width === i.width && t.height === i.height;
    }
  };
Ph.None = new Ph(0, 0);
function Q0(e) {
  let t = e.offsetParent,
    i = e.offsetTop,
    s = e.offsetLeft;
  for (; (e = e.parentNode) !== null && e !== e.ownerDocument.body && e !== e.ownerDocument.documentElement;) {
    i -= e.scrollTop;
    const n = Bh(e) ? null : Mh(e);
    n && (s -= n.direction !== "rtl" ? e.scrollLeft : -e.scrollLeft), e === t && (s += Xe.getBorderLeftWidth(e), i += Xe.getBorderTopWidth(e), i += e.offsetTop, s += e.offsetLeft, t = e.offsetParent);
  }
  return {
    left: s,
    top: i
  };
}
function Oh(e) {
  const t = e.getBoundingClientRect(),
    i = oe(e);
  return {
    left: t.left + i.scrollX,
    top: t.top + i.scrollY,
    width: t.width,
    height: t.height
  };
}
function Mo(e) {
  const t = Xe.getMarginLeft(e) + Xe.getMarginRight(e);
  return e.offsetWidth + t;
}
function Po(e) {
  const t = Xe.getBorderLeftWidth(e) + Xe.getBorderRightWidth(e),
    i = Xe.getPaddingLeft(e) + Xe.getPaddingRight(e);
  return e.offsetWidth - t - i;
}
function J0(e) {
  const t = Xe.getBorderTopWidth(e) + Xe.getBorderBottomWidth(e),
    i = Xe.getPaddingTop(e) + Xe.getPaddingBottom(e);
  return e.offsetHeight - t - i;
}
function Fh(e) {
  const t = Xe.getMarginTop(e) + Xe.getMarginBottom(e);
  return e.offsetHeight + t;
}
function Zi(e, t) {
  return !!t?.contains(e);
}
function eg(e, t, i) {
  for (; e && e.nodeType === e.ELEMENT_NODE;) {
    if (e.classList.contains(t)) return e;
    if (i) {
      if (typeof i == "string") {
        if (e.classList.contains(i)) return null;
      } else if (e === i) return null;
    }
    e = e.parentNode;
  }
  return null;
}
function Oo(e, t, i) {
  return !!eg(e, t, i);
}
function Bh(e) {
  return e && !!e.host && !!e.mode;
}
function tg(e) {
  for (; e.parentNode;) {
    if (e === e.ownerDocument?.body) return null;
    e = e.parentNode;
  }
  return Bh(e) ? e : null;
}
function Qi() {
  let e = Hh().activeElement;
  for (; e?.shadowRoot;) e = e.shadowRoot.activeElement;
  return e;
}
function Is(e) {
  return Qi() === e;
}
function Hh() {
  return V0() <= 1 ? A.document : Array.from(Ro()).map(({
    window: t
  }) => t.document).find(t => t.hasFocus()) ?? A.document;
}
function Fo() {
  return Hh().defaultView?.window ?? A;
}
var Uh = new class {
  constructor() {
    this.mutationObservers = new Map();
  }
  observe(e, t, i) {
    let s = this.mutationObservers.get(e);
    s || (s = new Map(), this.mutationObservers.set(e, s));
    const n = qp(i);
    let r = s.get(n);
    if (r) r.users += 1;else {
      const o = new L(),
        a = new MutationObserver(h => o.fire(h));
      a.observe(e, i);
      const c = r = {
        users: 1,
        observer: a,
        onDidMutate: o.event
      };
      t.add(re(() => {
        c.users -= 1, c.users === 0 && (o.dispose(), a.disconnect(), s?.delete(n), s?.size === 0 && this.mutationObservers.delete(e));
      })), s.set(n, r);
    }
    return r.onDidMutate;
  }
}();
function Mt(e) {
  return e instanceof HTMLElement || e instanceof oe(e).HTMLElement;
}
function $h(e) {
  return e instanceof SVGElement || e instanceof oe(e).SVGElement;
}
function ig(e) {
  return e instanceof MouseEvent || e instanceof oe(e).MouseEvent;
}
function gi(e) {
  return e instanceof KeyboardEvent || e instanceof oe(e).KeyboardEvent;
}
var Y = {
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
    ANIMATION_START: wn ? "webkitAnimationStart" : "animationstart",
    ANIMATION_END: wn ? "webkitAnimationEnd" : "animationend",
    ANIMATION_ITERATION: wn ? "webkitAnimationIteration" : "animationiteration"
  },
  fe = {
    stop: (e, t) => (e.preventDefault(), t && e.stopPropagation(), e)
  },
  sg = class Ka extends ee {
    constructor(t) {
      super(), this._onDidFocus = this._register(new L()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new L()), this.onDidBlur = this._onDidBlur.event;
      let i = Ka.hasFocusWithin(t),
        s = !1;
      const n = () => {
          s = !1, i || (i = !0, this._onDidFocus.fire());
        },
        r = () => {
          i && (s = !0, (Mt(t) ? oe(t) : t).setTimeout(() => {
            s && (s = !1, i = !1, this._onDidBlur.fire());
          }, 0));
        };
      this._refreshStateHandler = () => {
        Ka.hasFocusWithin(t) !== i && (i ? r() : n());
      }, this._register(O(t, Y.FOCUS, n, !0)), this._register(O(t, Y.BLUR, r, !0)), Mt(t) && (this._register(O(t, Y.FOCUS_IN, () => this._refreshStateHandler())), this._register(O(t, Y.FOCUS_OUT, () => this._refreshStateHandler())));
    }
    static hasFocusWithin(t) {
      if (Mt(t)) {
        const i = tg(t),
          s = i ? i.activeElement : t.ownerDocument.activeElement;
        return Zi(s, t);
      } else {
        const i = t;
        return Zi(i.document.activeElement, i.document);
      }
    }
    refreshState() {
      this._refreshStateHandler();
    }
  };
function ng(e) {
  return new sg(e);
}
function Z(e, ...t) {
  if (e.append(...t), t.length === 1 && typeof t[0] != "string") return t[0];
}
function zh(e, ...t) {
  e.replaceChildren(...t);
}
var rg = /([\w\-]+)?(#([\w\-]+))?((\.([\w\-]+))*)/;
function Wh(e, t, i, ...s) {
  const n = rg.exec(t);
  if (!n) throw new Error("Bad use of emmet");
  const r = n[1] || "div";
  let o;
  return e !== "http://www.w3.org/1999/xhtml" ? o = document.createElementNS(e, r) : o = document.createElement(r), n[3] && (o.id = n[3]), n[4] && (o.className = n[4].replace(/\./g, " ").trim()), i && Object.entries(i).forEach(([a, c]) => {
    typeof c > "u" || (/^on\w+$/.test(a) ? o[a] = c : a === "selected" ? c && o.setAttribute(a, "true") : o.setAttribute(a, c));
  }), o.append(...s), o;
}
function ie(e, t, ...i) {
  return Wh("http://www.w3.org/1999/xhtml", e, t, ...i);
}
ie.SVG = function (e, t, ...i) {
  return Wh("http://www.w3.org/2000/svg", e, t, ...i);
};
function og(e, t) {
  const i = () => {
    t(), s = Vt(e, i);
  };
  let s = Vt(e, i);
  return re(() => s.dispose());
}
Ac.setPreferredWebSchema(/^https:/.test(A.location.href) ? "https" : "http");
function ag(e, t = !1) {
  const i = document.createElement("a");
  return hi.addHook("afterSanitizeAttributes", s => {
    for (const n of ["href", "src"]) if (s.hasAttribute(n)) {
      const r = s.getAttribute(n);
      if (n === "href" && r.startsWith("#")) continue;
      if (i.href = r, !e.includes(i.protocol.replace(/:$/, ""))) {
        if (t && n === "src" && i.href.startsWith("data:")) continue;
        s.removeAttribute(n);
      }
    }
  }), re(() => {
    hi.removeHook("afterSanitizeAttributes");
  });
}
var qv = [J.http, J.https, J.command],
  lg = Object.freeze(["a", "abbr", "b", "bdo", "blockquote", "br", "caption", "cite", "code", "col", "colgroup", "dd", "del", "details", "dfn", "div", "dl", "dt", "em", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "input", "ins", "kbd", "label", "li", "mark", "ol", "p", "pre", "q", "rp", "rt", "ruby", "samp", "small", "small", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "time", "tr", "tt", "u", "ul", "var", "video", "wbr"]),
  Kv = Object.freeze({
    ALLOWED_TAGS: ["a", "button", "blockquote", "code", "div", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "input", "label", "li", "p", "pre", "select", "small", "span", "strong", "textarea", "ul", "ol"],
    ALLOWED_ATTR: ["href", "data-href", "data-command", "target", "title", "name", "src", "alt", "class", "id", "role", "tabindex", "style", "data-code", "width", "height", "align", "x-dispatch", "required", "checked", "placeholder", "type", "start"],
    RETURN_DOM: !1,
    RETURN_DOM_FRAGMENT: !1,
    RETURN_TRUSTED_TYPE: !0
  }),
  cg = /(?<tag>[\w\-]+)?(?:#(?<id>[\w\-]+))?(?<class>(?:\.(?:[\w\-]+))*)(?:@(?<name>(?:[\w\_])+))?/;
function Bo(e, ...t) {
  let i, s;
  Array.isArray(t[0]) ? (i = {}, s = t[0]) : (i = t[0] || {}, s = t[1]);
  const n = cg.exec(e);
  if (!n || !n.groups) throw new Error("Bad use of h");
  const r = n.groups.tag || "div",
    o = document.createElement(r);
  n.groups.id && (o.id = n.groups.id);
  const a = [];
  if (n.groups.class) for (const h of n.groups.class.split(".")) h !== "" && a.push(h);
  if (i.className !== void 0) for (const h of i.className.split(".")) h !== "" && a.push(h);
  a.length > 0 && (o.className = a.join(" "));
  const c = {};
  if (n.groups.name && (c[n.groups.name] = o), s) for (const h of s) Mt(h) ? o.appendChild(h) : typeof h == "string" ? o.append(h) : "root" in h && (Object.assign(c, h), o.appendChild(h.root));
  for (const [h, d] of Object.entries(i)) if (h !== "className") if (h === "style") for (const [u, f] of Object.entries(d)) o.style.setProperty(Vh(u), typeof f == "number" ? f + "px" : "" + f);else h === "tabIndex" ? o.tabIndex = d : o.setAttribute(Vh(h), d.toString());
  return c.root = o, c;
}
function Vh(e) {
  return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function Gt(e) {
  return e.tagName.toLowerCase() === "input" || e.tagName.toLowerCase() === "textarea" || Mt(e) && !!e.editContext;
}
function Yv(e) {
  return e;
}
function Pt(e, t) {
  if (e !== void 0) {
    const i = e.match(/^\s*var\((.+)\)$/);
    if (i) {
      const s = i[1].split(",", 2);
      return s.length === 2 && (t = Pt(s[1].trim(), t)), `var(${s[0]}, ${t})`;
    }
    return e;
  }
  return t;
}
function Gh(e) {
  const t = e.replaceAll(/[^_\-a-z0-9]/gi, "");
  return t !== e && console.warn(`CSS ident value ${e} modified to ${t} to be safe for CSS`), t;
}
function qt(e) {
  return `'${e.replaceAll(/'/g, "\\000027")}'`;
}
function hg(e) {
  return e ? We`url('${CSS.escape(oo.uriToBrowserUri(e).toString(!0))}')` : "url('')";
}
function Gn(e, t = !1) {
  const i = CSS.escape(e);
  return !t && i !== e && console.warn(`CSS class name ${e} modified to ${i} to be safe for CSS`), i;
}
function We(e, ...t) {
  return e.reduce((i, s, n) => {
    const r = t[n] || "";
    return i + s + r;
  }, "");
}
var Ho = class {
    constructor() {
      this._parts = [];
    }
    push(...e) {
      this._parts.push(...e);
    }
    join(e = `
`) {
      return this._parts.join(e);
    }
  },
  ce = class {
    get event() {
      return this.emitter.event;
    }
    constructor(e, t, i) {
      const s = n => this.emitter.fire(n);
      this.emitter = new L({
        onWillAddFirstListener: () => e.addEventListener(t, s, i),
        onDidRemoveLastListener: () => e.removeEventListener(t, s, i)
      });
    }
    dispose() {
      this.emitter.dispose();
    }
  },
  dg = Object.freeze({
    text: "text/plain",
    binary: "application/octet-stream",
    unknown: "application/unknown",
    markdown: "text/markdown",
    latex: "text/latex",
    uriList: "text/uri-list",
    html: "text/html"
  }),
  qh = {
    RESOURCES: "ResourceURLs",
    DOWNLOAD_URL: "DownloadURL",
    FILES: "Files",
    TEXT: dg.text,
    INTERNAL_URI_LIST: "application/vnd.code.uri-list"
  };
function ve(e, t, i) {
  let s = null,
    n = null;
  if (typeof i.value == "function" ? (s = "value", n = i.value, n.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof i.get == "function" && (s = "get", n = i.get), !n) throw new Error("not supported");
  const r = `$memoize$${t}`;
  i[s] = function (...o) {
    return this.hasOwnProperty(r) || Object.defineProperty(this, r, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: n.apply(this, o)
    }), this[r];
  };
}
var Ve;
(e => {
  e.Tap = "-monaco-gesturetap", e.Change = "-monaco-gesturechange", e.Start = "-monaco-gesturestart", e.End = "-monaco-gesturesend", e.Contextmenu = "-monaco-gesturecontextmenu";
})(Ve || (Ve = {}));
var Ls = class Be extends ee {
  constructor() {
    super(), this.dispatched = !1, this.targets = new Gl(), this.ignoreTargets = new Gl(), this.handle = this._register(new De()), this.activeTouches = {}, this._lastSetTapCountTime = 0, this._register(x.runAndSubscribe(q0, ({
      window: t,
      disposables: i
    }) => {
      i.add(O(t.document, "touchstart", s => this.onTouchStart(s), {
        passive: !1
      })), i.add(O(t.document, "touchend", s => this.onTouchEnd(t, s))), i.add(O(t.document, "touchmove", s => this.onTouchMove(s), {
        passive: !1
      }));
    }, {
      window: A,
      disposables: this._store
    }));
  }
  static addTarget(t) {
    if (!Be.isTouchDevice()) return ee.None;
    Be.INSTANCE || (Be.INSTANCE = vn(new Be()));
    const i = Be.INSTANCE.targets.push(t);
    return re(i);
  }
  static ignoreTarget(t) {
    if (!Be.isTouchDevice()) return ee.None;
    Be.INSTANCE || (Be.INSTANCE = vn(new Be()));
    const i = Be.INSTANCE.ignoreTargets.push(t);
    return re(i);
  }
  static isTouchDevice() {
    return "ontouchstart" in A || navigator.maxTouchPoints > 0;
  }
  dispose() {
    this.handle.clear(), super.dispose();
  }
  onTouchStart(t) {
    const i = Date.now();
    this.handle.clear();
    for (let s = 0, n = t.targetTouches.length; s < n; s++) {
      const r = t.targetTouches.item(s);
      this.activeTouches[r.identifier] = {
        id: r.identifier,
        initialTarget: r.target,
        initialTimeStamp: i,
        initialPageX: r.pageX,
        initialPageY: r.pageY,
        rollingTimestamps: [i],
        rollingPageX: [r.pageX],
        rollingPageY: [r.pageY]
      };
      const o = this.newGestureEvent(Ve.Start, r.target);
      o.pageX = r.pageX, o.pageY = r.pageY, this.dispatchEvent(o);
    }
    this.dispatched && (t.preventDefault(), t.stopPropagation(), this.dispatched = !1);
  }
  onTouchEnd(t, i) {
    const s = Date.now(),
      n = Object.keys(this.activeTouches).length;
    for (let r = 0, o = i.changedTouches.length; r < o; r++) {
      const a = i.changedTouches.item(r);
      if (!this.activeTouches.hasOwnProperty(String(a.identifier))) {
        console.warn("move of an UNKNOWN touch", a);
        continue;
      }
      const c = this.activeTouches[a.identifier],
        h = Date.now() - c.initialTimeStamp;
      if (h < Be.HOLD_DELAY && Math.abs(c.initialPageX - c.rollingPageX.at(-1)) < 30 && Math.abs(c.initialPageY - c.rollingPageY.at(-1)) < 30) {
        const d = this.newGestureEvent(Ve.Tap, c.initialTarget);
        d.pageX = c.rollingPageX.at(-1), d.pageY = c.rollingPageY.at(-1), this.dispatchEvent(d);
      } else if (h >= Be.HOLD_DELAY && Math.abs(c.initialPageX - c.rollingPageX.at(-1)) < 30 && Math.abs(c.initialPageY - c.rollingPageY.at(-1)) < 30) {
        const d = this.newGestureEvent(Ve.Contextmenu, c.initialTarget);
        d.pageX = c.rollingPageX.at(-1), d.pageY = c.rollingPageY.at(-1), this.dispatchEvent(d);
      } else if (n === 1) {
        const d = c.rollingPageX.at(-1),
          u = c.rollingPageY.at(-1),
          f = c.rollingTimestamps.at(-1) - c.rollingTimestamps[0],
          p = d - c.rollingPageX[0],
          m = u - c.rollingPageY[0],
          _ = [...this.targets].filter(v => c.initialTarget instanceof Node && v.contains(c.initialTarget));
        this.inertia(t, _, s, Math.abs(p) / f, p > 0 ? 1 : -1, d, Math.abs(m) / f, m > 0 ? 1 : -1, u);
      }
      this.dispatchEvent(this.newGestureEvent(Ve.End, c.initialTarget)), delete this.activeTouches[a.identifier];
    }
    this.dispatched && (i.preventDefault(), i.stopPropagation(), this.dispatched = !1);
  }
  newGestureEvent(t, i) {
    const s = document.createEvent("CustomEvent");
    return s.initEvent(t, !1, !0), s.initialTarget = i, s.tapCount = 0, s;
  }
  dispatchEvent(t) {
    if (t.type === Ve.Tap) {
      const i = new Date().getTime();
      let s = 0;
      i - this._lastSetTapCountTime > Be.CLEAR_TAP_COUNT_TIME ? s = 1 : s = 2, this._lastSetTapCountTime = i, t.tapCount = s;
    } else (t.type === Ve.Change || t.type === Ve.Contextmenu) && (this._lastSetTapCountTime = 0);
    if (t.initialTarget instanceof Node) {
      for (const s of this.ignoreTargets) if (s.contains(t.initialTarget)) return;
      const i = [];
      for (const s of this.targets) if (s.contains(t.initialTarget)) {
        let n = 0,
          r = t.initialTarget;
        for (; r && r !== s;) n++, r = r.parentElement;
        i.push([n, s]);
      }
      i.sort((s, n) => s[0] - n[0]);
      for (const [s, n] of i) n.dispatchEvent(t), this.dispatched = !0;
    }
  }
  inertia(t, i, s, n, r, o, a, c, h) {
    this.handle.value = Vt(t, () => {
      const d = Date.now(),
        u = d - s;
      let f = 0,
        p = 0,
        m = !0;
      n += Be.SCROLL_FRICTION * u, a += Be.SCROLL_FRICTION * u, n > 0 && (m = !1, f = r * n * u), a > 0 && (m = !1, p = c * a * u);
      const _ = this.newGestureEvent(Ve.Change);
      _.translationX = f, _.translationY = p, i.forEach(v => v.dispatchEvent(_)), m || this.inertia(t, i, d, n, r, o + f, a, c, h + p);
    });
  }
  onTouchMove(t) {
    const i = Date.now();
    for (let s = 0, n = t.changedTouches.length; s < n; s++) {
      const r = t.changedTouches.item(s);
      if (!this.activeTouches.hasOwnProperty(String(r.identifier))) {
        console.warn("end of an UNKNOWN touch", r);
        continue;
      }
      const o = this.activeTouches[r.identifier],
        a = this.newGestureEvent(Ve.Change, o.initialTarget);
      a.translationX = r.pageX - o.rollingPageX.at(-1), a.translationY = r.pageY - o.rollingPageY.at(-1), a.pageX = r.pageX, a.pageY = r.pageY, this.dispatchEvent(a), o.rollingPageX.length > 3 && (o.rollingPageX.shift(), o.rollingPageY.shift(), o.rollingTimestamps.shift()), o.rollingPageX.push(r.pageX), o.rollingPageY.push(r.pageY), o.rollingTimestamps.push(i);
    }
    this.dispatched && (t.preventDefault(), t.stopPropagation(), this.dispatched = !1);
  }
};
Ls.SCROLL_FRICTION = -.005, Ls.HOLD_DELAY = 700, Ls.CLEAR_TAP_COUNT_TIME = 400, pe([ve], Ls, "isTouchDevice", null);
var qn = Ls,
  ug = () => ({
    get delay() {
      return -1;
    },
    dispose: () => {},
    showHover: () => {}
  }),
  Uo = ug,
  fg = new rt(() => Uo("mouse", !1)),
  pg = new rt(() => Uo("element", !1));
function Ji(e) {
  return e === "element" ? pg.value : fg.value;
}
function $o() {
  return Uo("element", !0);
}
var jv = new Uint32Array(10),
  Xv = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]),
  Zv = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]),
  Qv = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]),
  Jv = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
function Kh(...e) {
  return function (t, i) {
    for (let s = 0, n = e.length; s < n; s++) {
      const r = e[s](t, i);
      if (r) return r;
    }
    return null;
  };
}
var eb = Yh.bind(void 0, !1),
  Kn = Yh.bind(void 0, !0);
function Yh(e, t, i) {
  if (!i || i.length < t.length) return null;
  let s;
  return e ? s = Ff(i, t) : s = i.indexOf(t) === 0, s ? t.length > 0 ? [{
    start: 0,
    end: t.length
  }] : [] : null;
}
function gg(e, t) {
  const i = t.toLowerCase().indexOf(e.toLowerCase());
  return i === -1 ? null : [{
    start: i,
    end: i + e.length
  }];
}
function mg(e, t) {
  return zo(e.toLowerCase(), t.toLowerCase(), 0, 0);
}
function zo(e, t, i, s) {
  if (i === e.length) return [];
  if (s === t.length) return null;
  if (e[i] === t[s]) {
    let n = null;
    return (n = zo(e, t, i + 1, s + 1)) ? Xh({
      start: s,
      end: s + 1
    }, n) : null;
  }
  return zo(e, t, i, s + 1);
}
function Wo(e) {
  return 97 <= e && e <= 122;
}
function Yn(e) {
  return 65 <= e && e <= 90;
}
function Vo(e) {
  return 48 <= e && e <= 57;
}
function vg(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
var bg = new Set();
"()[]{}<>`'\"-/;:,.?!".split("").forEach(e => bg.add(e.charCodeAt(0)));
function jh(e) {
  return Wo(e) || Yn(e) || Vo(e);
}
function Xh(e, t) {
  return t.length === 0 ? t = [e] : e.end === t[0].start ? t[0].start = e.start : t.unshift(e), t;
}
function Zh(e, t) {
  for (let i = t; i < e.length; i++) {
    const s = e.charCodeAt(i);
    if (Yn(s) || Vo(s) || i > 0 && !jh(e.charCodeAt(i - 1))) return i;
  }
  return e.length;
}
function Go(e, t, i, s) {
  if (i === e.length) return [];
  if (s === t.length) return null;
  if (e[i] !== t[s].toLowerCase()) return null;
  {
    let n = null,
      r = s + 1;
    for (n = Go(e, t, i + 1, s + 1); !n && (r = Zh(t, r)) < t.length;) n = Go(e, t, i + 1, r), r++;
    return n === null ? null : Xh({
      start: s,
      end: s + 1
    }, n);
  }
}
function yg(e) {
  let t = 0,
    i = 0,
    s = 0,
    n = 0,
    r = 0;
  for (let d = 0; d < e.length; d++) r = e.charCodeAt(d), Yn(r) && t++, Wo(r) && i++, jh(r) && s++, Vo(r) && n++;
  const o = t / e.length,
    a = i / e.length,
    c = s / e.length,
    h = n / e.length;
  return {
    upperPercent: o,
    lowerPercent: a,
    alphaPercent: c,
    numericPercent: h
  };
}
function wg(e) {
  const {
    upperPercent: t,
    lowerPercent: i
  } = e;
  return i === 0 && t > .6;
}
function _g(e) {
  const {
    upperPercent: t,
    lowerPercent: i,
    alphaPercent: s,
    numericPercent: n
  } = e;
  return i > .2 && t < .8 && s > .6 && n < .2;
}
function Sg(e) {
  let t = 0,
    i = 0,
    s = 0,
    n = 0;
  for (let r = 0; r < e.length; r++) s = e.charCodeAt(r), Yn(s) && t++, Wo(s) && i++, vg(s) && n++;
  return (t === 0 || i === 0) && n === 0 ? e.length <= 30 : t <= 5;
}
function Qh(e, t) {
  if (!t || (t = t.trim(), t.length === 0) || !Sg(e)) return null;
  t.length > 60 && (t = t.substring(0, 60));
  const i = yg(t);
  if (!_g(i)) {
    if (!wg(i)) return null;
    t = t.toLowerCase();
  }
  let s = null,
    n = 0;
  for (e = e.toLowerCase(); n < t.length && (s = Go(e, t, 0, n)) === null;) n = Zh(t, n + 1);
  return s;
}
var tb = Kh(Kn, Qh, gg),
  ib = Kh(Kn, Qh, mg),
  sb = new w1(1e4);
function Cg(e, t) {
  const i = sd(e, e.toLowerCase(), 0, t, t.toLowerCase(), 0, {
    firstMatchCanBeWeak: !0,
    boostFullMatch: !0
  });
  return i ? Dg(i) : null;
}
function Dg(e) {
  if (typeof e > "u") return [];
  const t = [],
    i = e[1];
  for (let s = e.length - 1; s > 1; s--) {
    const n = e[s] + i,
      r = t[t.length - 1];
    r && r.end === n ? r.end = n + 1 : t.push({
      start: n,
      end: n + 1
    });
  }
  return t;
}
var Kt = 128;
function qo() {
  const e = [],
    t = [];
  for (let i = 0; i <= Kt; i++) t[i] = 0;
  for (let i = 0; i <= Kt; i++) e.push(t.slice(0));
  return e;
}
function Jh(e) {
  const t = [];
  for (let i = 0; i <= e; i++) t[i] = 0;
  return t;
}
var ed = Jh(2 * Kt),
  Ko = Jh(2 * Kt),
  yt = qo(),
  Yt = qo(),
  Rs = qo(),
  Eg = !1;
function Yo(e, t, i, s, n) {
  function r(a, c, h = " ") {
    for (; a.length < c;) a = h + a;
    return a;
  }
  let o = ` |   |${s.split("").map(a => r(a, 3)).join("|")}
`;
  for (let a = 0; a <= i; a++) a === 0 ? o += " |" : o += `${t[a - 1]}|`, o += e[a].slice(0, n + 1).map(c => r(c.toString(), 3)).join("|") + `
`;
  return o;
}
function kg(e, t, i, s) {
  e = e.substr(t), i = i.substr(s), console.log(Yo(Yt, e, e.length, i, i.length)), console.log(Yo(Rs, e, e.length, i, i.length)), console.log(Yo(yt, e, e.length, i, i.length));
}
function jn(e, t) {
  if (t < 0 || t >= e.length) return !1;
  const i = e.codePointAt(t);
  switch (i) {
    case 95:
    case 45:
    case 46:
    case 32:
    case 47:
    case 92:
    case 39:
    case 34:
    case 58:
    case 36:
    case 60:
    case 62:
    case 40:
    case 41:
    case 91:
    case 93:
    case 123:
    case 125:
      return !0;
    case void 0:
      return !1;
    default:
      return !!Uf(i);
  }
}
function td(e, t) {
  if (t < 0 || t >= e.length) return !1;
  switch (e.charCodeAt(t)) {
    case 32:
    case 9:
      return !0;
    default:
      return !1;
  }
}
function Xn(e, t, i) {
  return t[e] !== i[e];
}
function Tg(e, t, i, s, n, r, o = !1) {
  for (; t < i && n < r;) e[t] === s[n] && (o && (ed[t] = n), t += 1), n += 1;
  return t === i;
}
var mi;
(e => {
  e.Default = [-100, 0];
  function t(i) {
    return !i || i.length === 2 && i[0] === -100 && i[1] === 0;
  }
  e.isDefault = t;
})(mi || (mi = {}));
var id = class {
  constructor(e, t) {
    this.firstMatchCanBeWeak = e, this.boostFullMatch = t;
  }
};
id.default = {
  boostFullMatch: !0,
  firstMatchCanBeWeak: !1
};
function sd(e, t, i, s, n, r, o = id.default) {
  const a = e.length > Kt ? Kt : e.length,
    c = s.length > Kt ? Kt : s.length;
  if (i >= a || r >= c || a - i > c - r || !Tg(t, i, a, n, r, c, !0)) return;
  Ag(a, c, i, r, t, n);
  let h = 1,
    d = 1,
    u = i,
    f = r;
  const p = [!1];
  for (h = 1, u = i; u < a; h++, u++) {
    const C = ed[u],
      D = Ko[u],
      E = u + 1 < a ? Ko[u + 1] : c;
    for (d = C - r + 1, f = C; f < E; d++, f++) {
      let w = Number.MIN_SAFE_INTEGER,
        S = !1;
      f <= D && (w = xg(e, t, u, i, s, n, f, c, r, yt[h - 1][d - 1] === 0, p));
      let I = 0;
      w !== Number.MIN_SAFE_INTEGER && (S = !0, I = w + Yt[h - 1][d - 1]);
      const P = f > C,
        j = P ? Yt[h][d - 1] + (yt[h][d - 1] > 0 ? -5 : 0) : 0,
        ue = f > C + 1 && yt[h][d - 1] > 0,
        G = ue ? Yt[h][d - 2] + (yt[h][d - 2] > 0 ? -5 : 0) : 0;
      if (ue && (!P || G >= j) && (!S || G >= I)) Yt[h][d] = G, Rs[h][d] = 3, yt[h][d] = 0;else if (P && (!S || j >= I)) Yt[h][d] = j, Rs[h][d] = 2, yt[h][d] = 0;else if (S) Yt[h][d] = I, Rs[h][d] = 1, yt[h][d] = yt[h - 1][d - 1] + 1;else throw new Error("not possible");
    }
  }
  if (Eg && kg(e, i, s, r), !p[0] && !o.firstMatchCanBeWeak) return;
  h--, d--;
  const m = [Yt[h][d], r];
  let _ = 0,
    v = 0;
  for (; h >= 1;) {
    let C = d;
    do {
      const D = Rs[h][C];
      if (D === 3) C = C - 2;else if (D === 2) C = C - 1;else break;
    } while (C >= 1);
    _ > 1 && t[i + h - 1] === n[r + d - 1] && !Xn(C + r - 1, s, n) && _ + 1 > yt[h][C] && (C = d), C === d ? _++ : _ = 1, v || (v = C), h--, d = C - 1, m.push(d);
  }
  c - r === a && o.boostFullMatch && (m[0] += 2);
  const y = v - a;
  return m[0] -= y, m;
}