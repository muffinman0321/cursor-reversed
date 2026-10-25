var W0 = class {
    constructor(e, t) {
      this.element = e, this._disposable = t;
    }
    dispose() {
      this._disposable.dispose();
    }
  },
  H0 = class extends $0 {
    constructor() {
      super(...arguments), this._isHovered = void 0, this._didMouseMoveDuringHover = void 0;
    }
    get element() {
      return this._element;
    }
    get isHovered() {
      if (!this._isHovered) {
        const e = In("hovered", !1);
        this._element.addEventListener("mouseenter", t => e.set(!0, void 0)), this._element.addEventListener("mouseleave", t => e.set(!1, void 0)), this._isHovered = e;
      }
      return this._isHovered;
    }
    get didMouseMoveDuringHover() {
      if (!this._didMouseMoveDuringHover) {
        let e = !1;
        const t = In("didMouseMoveDuringHover", !1);
        this._element.addEventListener("mouseenter", r => {
          e = !0;
        }), this._element.addEventListener("mousemove", r => {
          e && t.set(!0, void 0);
        }), this._element.addEventListener("mouseleave", r => {
          e = !1, t.set(!1, void 0);
        }), this._didMouseMoveDuringHover = t;
      }
      return this._didMouseMoveDuringHover;
    }
  };
function zn(e, t, r) {
  r == null ? e.removeAttribute(g1(t)) : e.setAttribute(g1(t), String(r));
}
function g1(e) {
  return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function tt(e) {
  return e && typeof e == "object" && e.read !== void 0 && e.reportChanges !== void 0;
}
var {
    registerWindow: F2,
    getWindow: Gn,
    getDocument: V2,
    getWindows: v1,
    getWindowsCount: z0,
    getWindowId: G0,
    getWindowById: B2,
    hasWindow: K2,
    onDidRegisterWindow: $2,
    onWillUnregisterWindow: W2,
    onDidUnregisterWindow: H2
  } = (function () {
    const e = new Map();
    Js(D, 1);
    const t = {
      window: D,
      disposables: new ce()
    };
    e.set(D.vscodeWindowId, t);
    const r = new j(),
      n = new j(),
      s = new j();
    function o(a, l) {
      return (typeof a == "number" ? e.get(a) : void 0) ?? (l ? t : void 0);
    }
    return {
      onDidRegisterWindow: r.event,
      onWillUnregisterWindow: s.event,
      onDidUnregisterWindow: n.event,
      registerWindow(a) {
        if (e.has(a.vscodeWindowId)) return Le.None;
        const l = new ce(),
          c = {
            window: a,
            disposables: l.add(new ce())
          };
        return e.set(a.vscodeWindowId, c), l.add(pe(() => {
          e.delete(a.vscodeWindowId), n.fire(a);
        })), l.add(j0(a, J0.BEFORE_UNLOAD, () => {
          s.fire(a);
        })), r.fire(c), l;
      },
      getWindows() {
        return e.values();
      },
      getWindowsCount() {
        return e.size;
      },
      getWindowId(a) {
        return a.vscodeWindowId;
      },
      hasWindow(a) {
        return e.has(a);
      },
      getWindowById: o,
      getWindow(a) {
        const l = a;
        if (l?.ownerDocument?.defaultView) return l.ownerDocument.defaultView.window;
        const c = a;
        return c?.view ? c.view.window : D;
      },
      getDocument(a) {
        return Gn(a).document;
      }
    };
  })(),
  q0 = class {
    constructor(e, t, r, n) {
      this._node = e, this._type = t, this._handler = r, this._options = n || !1, this._node.addEventListener(this._type, this._handler, this._options);
    }
    dispose() {
      this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
    }
  };
function j0(e, t, r, n) {
  return new q0(e, t, r, n);
}
var Y0,
  qn,
  jn = class {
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
        Re(e);
      }
    }
    static sort(e, t) {
      return t.priority - e.priority;
    }
  };
(function () {
  const e = new Map(),
    t = new Map(),
    r = n => {
      t.set(n, !1);
      const s = e.get(n) ?? [];
      e.set(n, []), s.sort(jn.sort);
      for (const o of s) o.execute();
    };
  qn = (n, s, o = 0) => {
    const a = G0(n),
      l = new jn(s, o);
    let c = e.get(a);
    return c || (c = [], e.set(a, c)), c.push(l), t.get(a) || (t.set(a, !0), n.requestAnimationFrame(() => r(a))), l;
  }, Y0 = qn;
})();
var Yn = class wr {
  constructor(t, r) {
    this.width = t, this.height = r;
  }
  with(t = this.width, r = this.height) {
    return t !== this.width || r !== this.height ? new wr(t, r) : this;
  }
  static is(t) {
    return typeof t == "object" && typeof t.height == "number" && typeof t.width == "number";
  }
  static lift(t) {
    return t instanceof wr ? t : new wr(t.width, t.height);
  }
  static equals(t, r) {
    return t === r ? !0 : !t || !r ? !1 : t.width === r.width && t.height === r.height;
  }
};
Yn.None = new Yn(0, 0);
function Z0() {
  return z0() <= 1 ? D.document : Array.from(v1()).map(({
    window: t
  }) => t.document).find(t => t.hasFocus()) ?? D.document;
}
function y1() {
  return Z0().defaultView?.window ?? D;
}
var X0 = new class {
  constructor() {
    this.mutationObservers = new Map();
  }
  observe(e, t, r) {
    let n = this.mutationObservers.get(e);
    n || (n = new Map(), this.mutationObservers.set(e, n));
    const s = Qa(r);
    let o = n.get(s);
    if (o) o.users += 1;else {
      const a = new j(),
        l = new MutationObserver(d => a.fire(d));
      l.observe(e, r);
      const c = o = {
        users: 1,
        observer: l,
        onDidMutate: a.event
      };
      t.add(pe(() => {
        c.users -= 1, c.users === 0 && (a.dispose(), l.disconnect(), n?.delete(s), n?.size === 0 && this.mutationObservers.delete(e));
      })), n.set(s, o);
    }
    return o.onDidMutate;
  }
}();
function Q0(e) {
  return e instanceof SVGElement || e instanceof Gn(e).SVGElement;
}
var J0 = {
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
    ANIMATION_START: Fr ? "webkitAnimationStart" : "animationstart",
    ANIMATION_END: Fr ? "webkitAnimationEnd" : "animationend",
    ANIMATION_ITERATION: Fr ? "webkitAnimationIteration" : "animationiteration"
  },
  el = /([\w\-]+)?(#([\w\-]+))?((\.([\w\-]+))*)/;
function Zn(e, t, r, ...n) {
  const s = el.exec(t);
  if (!s) throw new Error("Bad use of emmet");
  const o = s[1] || "div";
  let a;
  return e !== "http://www.w3.org/1999/xhtml" ? a = document.createElementNS(e, o) : a = document.createElement(o), s[3] && (a.id = s[3]), s[4] && (a.className = s[4].replace(/\./g, " ").trim()), r && Object.entries(r).forEach(([l, c]) => {
    typeof c > "u" || (/^on\w+$/.test(l) ? a[l] = c : l === "selected" ? c && a.setAttribute(l, "true") : a.setAttribute(l, c));
  }), a.append(...n), a;
}
function tl(e, t, ...r) {
  return Zn("http://www.w3.org/1999/xhtml", e, t, ...r);
}
tl.SVG = function (e, t, ...r) {
  return Zn("http://www.w3.org/2000/svg", e, t, ...r);
}, Gi.setPreferredWebSchema(/^https:/.test(D.location.href) ? "https" : "http");
var z2 = [G.http, G.https, G.command],
  G2 = Object.freeze(["a", "abbr", "b", "bdo", "blockquote", "br", "caption", "cite", "code", "col", "colgroup", "dd", "del", "details", "dfn", "div", "dl", "dt", "em", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "input", "ins", "kbd", "label", "li", "mark", "ol", "p", "pre", "q", "rp", "rt", "ruby", "samp", "small", "small", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "time", "tr", "tt", "u", "ul", "var", "video", "wbr"]),
  q2 = Object.freeze({
    ALLOWED_TAGS: ["a", "button", "blockquote", "code", "div", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "input", "label", "li", "p", "pre", "select", "small", "span", "strong", "textarea", "ul", "ol"],
    ALLOWED_ATTR: ["href", "data-href", "data-command", "target", "title", "name", "src", "alt", "class", "id", "role", "tabindex", "style", "data-code", "width", "height", "align", "x-dispatch", "required", "checked", "placeholder", "type", "start"],
    RETURN_DOM: !1,
    RETURN_DOM_FRAGMENT: !1,
    RETURN_TRUSTED_TYPE: !0
  }),
  Xn = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Qn = e => {
    throw TypeError(e);
  },
  rl = (e, t, r) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Qn("Object expected");
      var n, s;
      r && (n = t[Xn("asyncDispose")]), n === void 0 && (n = t[Xn("dispose")], r && (s = n)), typeof n != "function" && Qn("Object not disposable"), s && (n = function () {
        try {
          s.call(this);
        } catch (o) {
          return Promise.reject(o);
        }
      }), e.push([r, n, t]);
    } else r && e.push([r]);
    return t;
  },
  il = (e, t, r) => {
    var n = typeof SuppressedError == "function" ? SuppressedError : function (a, l, c, d) {
        return d = Error(c), d.name = "SuppressedError", d.error = a, d.suppressed = l, d;
      },
      s = a => t = r ? new n(a, t, "An error was suppressed during disposal") : (r = !0, a),
      o = a => {
        for (; a = e.pop();) try {
          var l = a[1] && a[1].call(a[2]);
          if (a[0]) return Promise.resolve(l).then(o, c => (s(c), o()));
        } catch (c) {
          s(c);
        }
        if (r) throw t;
      };
    return o();
  },
  Jn = new Map();
function nl(e = D.document.head, t, r) {
  const n = document.createElement("style");
  if (n.type = "text/css", n.media = "screen", t?.(n), e.appendChild(n), r && r.add(pe(() => n.remove())), e === D.document.head) {
    const s = new Set();
    Jn.set(n, s), r && r.add(pe(() => Jn.delete(n)));
    for (const {
      window: o,
      disposables: a
    } of v1()) {
      if (o === D) continue;
      const l = a.add(sl(n, s, o));
      r?.add(l);
    }
  }
  return n;
}
function sl(e, t, r) {
  var n = [];
  try {
    const a = rl(n, new Xs(new ce())),
      l = e.cloneNode(!0);
    r.document.head.appendChild(l), a.value.add(pe(() => l.remove()));
    for (const c of ol(e)) l.sheet?.insertRule(c.cssText, l.sheet?.cssRules.length);
    return a.value.add(X0.observe(e, a.value, {
      childList: !0
    })(() => {
      l.textContent = e.textContent;
    })), t.add(l), a.value.add(pe(() => t.delete(l))), a.transferOut();
  } catch (a) {
    var s = a,
      o = !0;
  } finally {
    il(n, s, o);
  }
}
function ol(e) {
  return e?.sheet?.rules ? e.sheet.rules : e?.sheet?.cssRules ? e.sheet.cssRules : [];
}
var Ct = globalThis.vscode,
  Kt = Ct.ipcRenderer,
  j2 = Ct.ipcMessagePort,
  al = Ct.webFrame,
  Y2 = Ct.process,
  Z2 = Ct.context,
  X2 = Ct.webUtils;
function Q2(e) {
  return e;
}
function es(e) {
  const t = e.replaceAll(/[^_\-a-z0-9]/gi, "");
  return t !== e && console.warn(`CSS ident value ${e} modified to ${t} to be safe for CSS`), t;
}
function He(e) {
  return `'${e.replaceAll(/'/g, "\\000027")}'`;
}
function ll(e) {
  return e ? ne`url('${CSS.escape(Da.uriToBrowserUri(e).toString(!0))}')` : "url('')";
}
function yr(e, t = !1) {
  const r = CSS.escape(e);
  return !t && r !== e && console.warn(`CSS class name ${e} modified to ${r} to be safe for CSS`), r;
}
function ne(e, ...t) {
  return e.reduce((r, n, s) => {
    const o = t[s] || "";
    return r + n + o;
  }, "");
}
var _1 = class {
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
  b1 = Object.create(null);
function i(e, t) {
  if (Rt(t)) {
    const r = b1[t];
    if (r === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
    t = r;
  }
  return b1[e] = t, {
    id: e
  };
}
function cl() {
  return b1;
}