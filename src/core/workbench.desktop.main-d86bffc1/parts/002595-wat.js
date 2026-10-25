function wat(e) {
  if (Kz(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || utn(e) && e.host || XWe(e);
  return utn(t) ? t.host : t;
}
function jsm(e) {
  const t = wat(e);
  return kat(t) ? (e.ownerDocument || e).body : QF(t) && YVn(t) ? t : jsm(t);
}
function XVn(e, t, n) {
  var i;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = jsm(e),
    s = r === ((i = e.ownerDocument) == null ? void 0 : i.body),
    o = V4(r);
  if (s) {
    const a = vla(o);
    return t.concat(o, o.visualViewport || [], YVn(r) ? r : [], a && n ? XVn(a) : []);
  } else return t.concat(r, XVn(r, [], n));
}
function vla(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
I();
function ZWe(e) {
  let t = e.activeElement;
  for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
  return t;
}
function tC(e, t) {
  if (!e || !t) return !1;
  const n = t.getRootNode?.();
  if (e.contains(t)) return !0;
  if (n && utn(n)) {
    let i = t;
    for (; i;) {
      if (e === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function JIe(e) {
  return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
I();
var _la = "data-base-ui-focusable",
  Vsm = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
I(), I(), I(), I();
var qsm = "data-starting-style",
  suS = "data-ending-style",
  ouS = {
    [qsm]: ""
  },
  auS = {
    [suS]: ""
  },
  cuS = {
    transitionStatus(e) {
      return e === "starting" ? ouS : e === "ending" ? auS : null;
    }
  };
I();
var luS = "data-open",
  uuS = "data-closed",
  duS = "data-anchor-hidden",
  zsm = {};
rc(zsm, {
  popupOpen: () => bla,
  pressed: () => Ksm
}), I();
var bla = "data-popup-open",
  Ksm = "data-pressed",
  huS = {
    [bla]: ""
  },
  puS = {
    [bla]: "",
    [Ksm]: ""
  },
  muS = {
    [luS]: ""
  },
  guS = {
    [uuS]: ""
  },
  fuS = {
    [duS]: ""
  },
  vuS = {
    open(e) {
      return e ? huS : null;
    }
  },
  _uS = {
    open(e) {
      return e ? puS : null;
    }
  },
  yla = {
    open(e) {
      return e ? muS : guS;
    },
    anchorHidden(e) {
      return e ? fuS : null;
    }
  },
  Ysm = {
    ...yla,
    ...cuS
  },
  c1C = zsm.popupOpen,
  Xsm = "data-trigger-disabled";
function Zsm(e, t) {
  if (!jA(e)) return !1;
  const n = e;
  if (t.hasElement(n)) return !n.hasAttribute(Xsm);
  for (const [, i] of t.entries()) if (tC(i, n)) return !i.hasAttribute(Xsm);
  return !1;
}
function Sla(e, t) {
  if (t == null) return !1;
  if ("composedPath" in e) return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function buS(e) {
  return e.matches("html,body");
}
function kla(e) {
  return QF(e) && e.matches(Vsm);
}
function yuS(e) {
  return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Vsm}`) != null;
}
function Qsm(e) {
  return e ? e.getAttribute("role") === "combobox" && kla(e) : !1;
}
function Jsm(e) {
  return e ? e.hasAttribute(_la) ? e : e.querySelector(`[${_la}]`) || e : null;
}
function SuS(e, t) {
  return t != null && !ltn(t) ? 0 : typeof e == "function" ? e() : e;
}
function wla(e, t, n) {
  const i = SuS(e, n);
  return typeof i == "number" ? i : i?.[t];
}
function eom(e) {
  return typeof e == "function" ? e() : e;
}
function tom(e, t) {
  return t || e === "click" || e === "mousedown";
}
function kuS(e) {
  return e?.includes("mouse") && e !== "mousedown";
}
I(), I();
var gE = {};
rc(gE, {
  cancelOpen: () => XuS,
  chipRemovePress: () => DuS,
  clearPress: () => MuS,
  closePress: () => AuS,
  closeWatcher: () => GuS,
  decrementPress: () => NuS,
  disabled: () => QuS,
  drag: () => zuS,
  escapeKey: () => WuS,
  focusOut: () => HuS,
  imperativeAction: () => tdS,
  incrementPress: () => LuS,
  initial: () => edS,
  inputBlur: () => BuS,
  inputChange: () => OuS,
  inputClear: () => FuS,
  inputPaste: () => UuS,
  inputPress: () => $uS,
  itemPress: () => xuS,
  keyboard: () => VuS,
  linkPress: () => RuS,
  listNavigation: () => juS,
  missing: () => JuS,
  none: () => wuS,
  outsidePress: () => IuS,
  pointer: () => quS,
  scrub: () => YuS,
  siblingOpen: () => ZuS,
  swipe: () => ndS,
  trackPress: () => PuS,
  triggerFocus: () => EuS,
  triggerHover: () => TuS,
  triggerPress: () => CuS,
  wheel: () => KuS,
  windowResize: () => idS
}), I();
var wuS = "none",
  CuS = "trigger-press",
  TuS = "trigger-hover",
  EuS = "trigger-focus",
  IuS = "outside-press",
  xuS = "item-press",
  AuS = "close-press",
  RuS = "link-press",
  MuS = "clear-press",
  DuS = "chip-remove-press",
  PuS = "track-press",
  LuS = "increment-press",
  NuS = "decrement-press",
  OuS = "input-change",
  FuS = "input-clear",
  BuS = "input-blur",
  UuS = "input-paste",
  $uS = "input-press",
  HuS = "focus-out",
  WuS = "escape-key",
  GuS = "close-watcher",
  juS = "list-navigation",
  VuS = "keyboard",
  quS = "pointer",
  zuS = "drag",
  KuS = "wheel",
  YuS = "scrub",
  XuS = "cancel-open",
  ZuS = "sibling-open",
  QuS = "disabled",
  JuS = "missing",
  edS = "initial",
  tdS = "imperative-action",
  ndS = "swipe",
  idS = "window-resize";
function q4(e, t, n, i) {
  let r = !1,
    s = !1;
  const o = i ?? IQ;
  return {
    reason: e,
    event: t ?? new Event("base-ui"),
    cancel() {
      r = !0;
    },
    allowPropagation() {
      s = !0;
    },
    get isCanceled() {
      return r;
    },
    get isPropagationAllowed() {
      return s;
    },
    trigger: n,
    ...o
  };
}
I();
import * as gme from "./react-runtime/react/esm-index-production.js";
I();
function fE(e, t, n, i) {
  return e.addEventListener(t, n, i), () => {
    e.removeEventListener(t, n, i);
  };
}
I();
function QWe(...e) {
  return () => {
    for (let t = 0; t < e.length; t += 1) {
      const n = e[t];
      n && n();
    }
  };
}
I();
function Mwr(e, t, n, i) {
  const r = BOe(nom).current;
  return sdS(r, e, t, n, i) && iom(r, [e, t, n, i]), r.callback;
}
function rdS(e) {
  const t = BOe(nom).current;
  return odS(t, e) && iom(t, e), t.callback;
}
function nom() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function sdS(e, t, n, i, r) {
  return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== i || e.refs[3] !== r;
}
function odS(e, t) {
  return e.refs.length !== t.length || e.refs.some((n, i) => n !== t[i]);
}
function iom(e, t) {
  if (e.refs = t, t.every(n => n == null)) {
    e.callback = null;
    return;
  }
  e.callback = n => {
    if (e.cleanup && (e.cleanup(), e.cleanup = null), n != null) {
      const i = Array(t.length).fill(null);
      for (let r = 0; r < t.length; r += 1) {
        const s = t[r];
        if (s != null) switch (typeof s) {
          case "function":
            {
              const o = s(n);
              typeof o == "function" && (i[r] = o);
              break;
            }
          case "object":
            {
              s.current = n;
              break;
            }
          default:
        }
      }
      e.cleanup = () => {
        for (let r = 0; r < t.length; r += 1) {
          const s = t[r];
          if (s != null) switch (typeof s) {
            case "function":
              {
                const o = i[r];
                typeof o == "function" ? o() : s(null);
                break;
              }
            case "object":
              {
                s.current = null;
                break;
              }
            default:
          }
        }
      };
    }
  };
}
I();
function oce(e) {
  const t = BOe(adS, e).current;
  return t.next = e, nk(t.effect), t;
}
function adS(e) {
  const t = {
    current: e,
    next: e,
    effect: () => {
      t.current = t.next;
    }
  };
  return t;
}
I(), I();
import * as cdS from "./react-runtime/react/esm-index-production.js";
var ZVn = {
    ...cdS
  },
  Cla = ZVn.useInsertionEffect,
  ldS = Cla && Cla !== ZVn.useLayoutEffect ? Cla : e => e();
function j0(e) {
  const t = BOe(udS).current;
  return t.next = e, ldS(t.effect), t.trampoline;
}
function udS() {
  const e = {
    next: void 0,
    callback: ddS,
    trampoline: (...t) => e.callback?.(...t),
    effect: () => {
      e.callback = e.next;
    }
  };
  return e;
}
function ddS() {
  if (process.env.NODE_ENV !== "production") throw new Error("Base UI: Cannot call an event handler while rendering.");
}
I();
var Dwr = null,
  rom = globalThis.requestAnimationFrame,
  hdS = class {
    callbacks = [];
    callbacksCount = 0;
    nextId = 1;
    startId = 1;
    isScheduled = !1;
    tick = e => {
      this.isScheduled = !1;
      const t = this.callbacks,
        n = this.callbacksCount;
      if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let i = 0; i < t.length; i += 1) t[i]?.(e);
    };
    request(e) {
      const t = this.nextId;
      this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1;
      const n = process.env.NODE_ENV !== "production" && rom !== requestAnimationFrame && (rom = requestAnimationFrame, !0);
      return (!this.isScheduled || n) && (requestAnimationFrame(this.tick), this.isScheduled = !0), t;
    }
    cancel(e) {
      const t = e - this.startId;
      t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, this.callbacksCount -= 1);
    }
  },
  Pwr = new hdS(),
  JWe = class feg {
    static create() {
      return new feg();
    }
    static request(t) {
      return Pwr.request(t);
    }
    static cancel(t) {
      return Pwr.cancel(t);
    }
    currentId = Dwr;
    request(t) {
      this.cancel(), this.currentId = Pwr.request(() => {
        this.currentId = Dwr, t();
      });
    }
    cancel = () => {
      this.currentId !== Dwr && (Pwr.cancel(this.currentId), this.currentId = Dwr);
    };
    disposeEffect = () => this.cancel;
  };
function QVn() {
  const e = BOe(JWe.create).current;
  return ula(e.disposeEffect), e;
}
I();
function xL(e) {
  return e?.ownerDocument || document;
}
I();
import * as som from "./react-runtime/react/esm-index-production.js";
I();
var oom = {
    clipPath: "inset(50%)",
    overflow: "hidden",
    whiteSpace: "nowrap",
    border: 0,
    padding: 0,
    width: 1,
    height: 1,
    margin: -1
  },
  pdS = {
    ...oom,
    position: "fixed",
    top: 0,
    left: 0
  },
  l1C = {
    ...oom,
    position: "absolute"
  };
import { jsx as mdS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var UAt = som.forwardRef(function (t, n) {
  const [i, r] = som.useState();
  return nk(() => {
    PSe.screenReader.voiceOver && PSe.engine.webkit && r("button");
  }, []), mdS("span", {
    ...t,
    ref: n,
    style: pdS,
    "aria-hidden": i ? void 0 : !0,
    ...{
      tabIndex: 0,
      role: i
    },
    "data-base-ui-focus-guard": ""
  });
});
process.env.NODE_ENV !== "production" && (UAt.displayName = "FocusGuard"), I(), I(), I();
var dtn = Math.min,
  eGe = Math.max,
  htn = Math.round,
  Lwr = Math.floor,
  tGe = e => ({
    x: e,
    y: e
  }),
  gdS = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
  };
function aom(e, t, n) {
  return eGe(e, dtn(t, n));
}
function Cat(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function fme(e) {
  return e.split("-")[0];
}
function nGe(e) {
  return e.split("-")[1];
}
function Tla(e) {
  return e === "x" ? "y" : "x";
}
function Ela(e) {
  return e === "y" ? "height" : "width";
}
function LSe(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Ila(e) {
  return Tla(LSe(e));
}
function fdS(e, t, n) {
  n === void 0 && (n = !1);
  const i = nGe(e),
    r = Ila(e),
    s = Ela(r);
  let o = r === "x" ? i === (n ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (o = Nwr(o)), [o, Nwr(o)];
}
function vdS(e) {
  const t = Nwr(e);
  return [xla(e), t, xla(t)];
}
function xla(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var com = ["left", "right"],
  lom = ["right", "left"],
  _dS = ["top", "bottom"],
  bdS = ["bottom", "top"];
function ydS(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? lom : com : t ? com : lom;
    case "left":
    case "right":
      return t ? _dS : bdS;
    default:
      return [];
  }
}
function SdS(e, t, n, i) {
  const r = nGe(e);
  let s = ydS(fme(e), n === "start", i);
  return r && (s = s.map(o => o + "-" + r), t && (s = s.concat(s.map(xla)))), s;
}
function Nwr(e) {
  const t = fme(e);
  return gdS[t] + e.slice(t.length);
}
function kdS(e) {
  var t, n, i, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function uom(e) {
  return typeof e != "number" ? kdS(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Owr(e) {
  const {
    x: t,
    y: n,
    width: i,
    height: r
  } = e;
  return {
    width: i,
    height: r,
    top: n,
    left: t,
    right: t + i,
    bottom: n + r,
    x: t,
    y: n
  };
}
function wdS(e) {
  return e.visibility === "hidden" || e.visibility === "collapse";
}
function dom(e, t = e ? sce(e) : null) {
  return !e || !e.isConnected || !t || wdS(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
var CdS = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
function TdS(e) {
  const t = e.assignedSlot;
  if (t) return t;
  if (e.parentElement) return e.parentElement;
  const n = e.getRootNode();
  return utn(n) ? n.host : null;
}
function Ala(e) {
  for (const t of Array.from(e.children)) if (Kz(t) === "summary") return t;
  return null;
}
function EdS(e, t) {
  const n = Ala(t);
  return !!n && (e === n || tC(n, e));
}
function hom(e) {
  const t = e ? Kz(e) : "";
  return e != null && e.matches(CdS) && (t !== "summary" || e.parentElement != null && Kz(e.parentElement) === "details" && Ala(e.parentElement) === e) && (t !== "details" || Ala(e) == null) && (t !== "input" || e.type !== "hidden");
}
function pom(e) {
  if (!hom(e) || !e.isConnected || e.matches(":disabled")) return !1;
  for (let t = e; t; t = TdS(t)) {
    const n = t !== e,
      i = Kz(t) === "slot";
    if (t.hasAttribute("inert") || n && Kz(t) === "details" && !t.open && !EdS(e, t) || t.hasAttribute("hidden") || !i && !IdS(t, n)) return !1;
  }
  return !0;
}
function IdS(e, t) {
  const n = sce(e);
  return t ? n.display !== "none" : dom(e, n);
}
function mom(e) {
  const t = e.tabIndex;
  if (t < 0) {
    const n = Kz(e);
    if (n === "details" || n === "audio" || n === "video" || QF(e) && e.isContentEditable) return 0;
  }
  return t;
}
function Rla(e) {
  if (Kz(e) !== "input") return null;
  const t = e;
  return t.type === "radio" && t.name !== "" ? t : null;
}
function xdS(e, t) {
  const n = Rla(e);
  if (!n) return !0;
  const i = t.find(r => {
    const s = Rla(r);
    return s?.name === n.name && s.form === n.form && s.checked;
  });
  return i ? i === n : t.find(r => {
    const s = Rla(r);
    return s?.name === n.name && s.form === n.form;
  }) === n;
}
function gom(e) {
  if (QF(e) && Kz(e) === "slot") {
    const t = e.assignedElements({
      flatten: !0
    });
    if (t.length > 0) return t;
  }
  return QF(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function fom(e, t) {
  gom(e).forEach(n => {
    hom(n) && t.push(n), fom(n, t);
  });
}
function vom(e, t, n) {
  gom(e).forEach(i => {
    QF(i) && i.matches(t) && n.push(i), vom(i, t, n);
  });
}
function Mla(e) {
  return pom(e) && mom(e) >= 0;
}
function _om(e) {
  const t = [];
  return fom(e, t), t.filter(pom);
}
function JVn(e) {
  const t = _om(e);
  return t.filter(n => mom(n) >= 0 && xdS(n, t));
}
function bom(e, t) {
  const n = JVn(e),
    i = n.length;
  if (i === 0) return;
  const r = ZWe(xL(e)),
    s = n.indexOf(r),
    o = s === -1 ? t === 1 ? 0 : i - 1 : s + t;
  return n[o];
}
function Dla(e) {
  return bom(xL(e).body, 1) || e;
}
function yom(e) {
  return bom(xL(e).body, -1) || e;
}
function Som(e, t) {
  if (!e) return null;
  const n = JVn(xL(e).body),
    i = n.length;
  if (i === 0) return null;
  const r = n.indexOf(e);
  if (r === -1) return null;
  const s = (r + t + i) % i;
  return n[s];
}
function AdS(e) {
  return Som(e, 1);
}
function RdS(e) {
  return Som(e, -1);
}
function ptn(e, t) {
  const n = t || e.currentTarget,
    i = e.relatedTarget;
  return !i || !tC(n, i);
}
function MdS(e) {
  JVn(e).forEach(n => {
    n.dataset.tabindex = n.getAttribute("tabindex") || "", n.setAttribute("tabindex", "-1");
  });
}
function kom(e) {
  const t = [];
  vom(e, "[data-tabindex]", t), t.forEach(n => {
    const i = n.dataset.tabindex;
    delete n.dataset.tabindex, i ? n.setAttribute("tabindex", i) : n.removeAttribute("tabindex");
  });
}
I();
function Tat(e, t, n = !0) {
  return e.filter(r => r.parentId === t).flatMap(r => [...(!n || r.context?.open ? [r] : []), ...Tat(e, r.id, n)]);
}
function wom(e, t) {
  let n = [],
    i = e.find(r => r.id === t)?.parentId;
  for (; i;) {
    const r = e.find(s => s.id === i);
    i = r?.parentId, r && (n = n.concat(r));
  }
  return n;
}
I();
function Fwr(e) {
  return `data-base-ui-${e}`;
}
I();
var Bwr = 0;
function Pla(e, t = {}) {
  const {
    preventScroll: n = !1,
    sync: i = !1,
    shouldFocus: r
  } = t;
  cancelAnimationFrame(Bwr);
  function s() {
    r && !r() || e?.focus({
      preventScroll: n
    });
  }
  if (i) return s(), KWe;
  const o = requestAnimationFrame(s);
  return Bwr = o, () => {
    Bwr === o && (cancelAnimationFrame(o), Bwr = 0);
  };
}
I();
var Lla = {
    inert: new WeakMap(),
    "aria-hidden": new WeakMap()
  },
  Com = "data-base-ui-inert",
  Nla = {
    inert: new WeakSet(),
    "aria-hidden": new WeakSet()
  },
  eqn = new WeakMap(),
  Ola = 0;
function DdS(e) {
  return Nla[e];
}
function Tom(e) {
  return e ? utn(e) ? e.host : Tom(e.parentNode) : null;
}
var Eom = (e, t) => t.map(n => {
    if (e.contains(n)) return n;
    const i = Tom(n);
    return e.contains(i) ? i : null;
  }).filter(n => n != null),
  Iom = e => {
    const t = new Set();
    return e.forEach(n => {
      let i = n;
      for (; i && !t.has(i);) t.add(i), i = i.parentNode;
    }), t;
  },
  xom = (e, t, n) => {
    const i = [],
      r = s => {
        !s || n.has(s) || Array.from(s.children).forEach(o => {
          Kz(o) !== "script" && (t.has(o) ? r(o) : i.push(o));
        });
      };
    return r(e), i;
  };
function PdS(e, t, n, i, {
  mark: r = !0
}) {
  let s = null;
  i ? s = "inert" : n && (s = "aria-hidden");
  let o = null,
    a = null;
  const c = Eom(t, e),
    l = r ? xom(t, Iom(c), new Set(c)) : [],
    u = [],
    h = [];
  if (s) {
    const p = Lla[s],
      g = DdS(s);
    a = g, o = p;
    const f = Eom(t, Array.from(t.querySelectorAll("[aria-live]"))),
      v = c.concat(f);
    xom(t, Iom(v), new Set(v)).forEach(y => {
      const w = y.getAttribute(s),
        E = w !== null && w !== "false",
        x = (p.get(y) || 0) + 1;
      p.set(y, x), u.push(y), x === 1 && E && g.add(y), E || y.setAttribute(s, s === "inert" ? "" : "true");
    });
  }
  return r && l.forEach(p => {
    const g = (eqn.get(p) || 0) + 1;
    eqn.set(p, g), h.push(p), g === 1 && p.setAttribute(Com, "");
  }), Ola += 1, () => {
    o && u.forEach(p => {
      const f = (o.get(p) || 0) - 1;
      o.set(p, f), f || (!a?.has(p) && s && p.removeAttribute(s), a?.delete(p));
    }), r && h.forEach(p => {
      const g = (eqn.get(p) || 0) - 1;
      eqn.set(p, g), g || p.removeAttribute(Com);
    }), Ola -= 1, Ola || (Lla.inert = new WeakMap(), Lla["aria-hidden"] = new WeakMap(), Nla.inert = new WeakSet(), Nla["aria-hidden"] = new WeakSet(), eqn = new WeakMap());
  };
}
function Aom(e, t = {}) {
  const {
      ariaHidden: n = !1,
      inert: i = !1,
      mark: r = !0
    } = t,
    s = xL(e[0]).body;
  return PdS(e, s, n, i, {
    mark: r
  });
}
I();
import * as xQ from "./react-runtime/react/esm-index-production.js";
import * as Rom from "./react-runtime/react-dom/esm-index-production.js";
I();
import * as Mom from "./react-runtime/react/esm-index-production.js";
var Dom = 0;
function LdS(e, t = "mui") {
  const [n, i] = Mom.useState(e),
    r = e || n;
  return Mom.useEffect(() => {
    n == null && (Dom += 1, i(`${t}-${Dom}`));
  }, [n, t]), r;
}
var Pom = ZVn.useId;
function Uwr(e, t) {
  if (Pom !== void 0) {
    const n = Pom();
    return e ?? (t ? `${t}-${n}` : n);
  }
  return LdS(e, t);
}
I(), I();
function NdS(e, t) {
  return function (i, ...r) {
    const s = new URL(e);
    return s.searchParams.set("code", i.toString()), r.forEach(o => s.searchParams.append("args[]", o)), `${t} error #${i}; visit ${s} for the full message.`;
  };
}
var OdS = NdS("https://base-ui.com/production-error", "Base UI"),
  Eat = OdS;
import * as tqn from "./react-runtime/react/esm-index-production.js";
I();
import * as FdS from "./react-runtime/react/esm-index-production.js";
I();
import * as BdS from "./react-runtime/react/esm-index-production.js";
var UdS = parseInt(BdS.version, 10);
function Fla(e) {
  return UdS >= e;
}
function Lom(e) {
  if (!FdS.isValidElement(e)) return null;
  const t = e,
    n = t.props;
  return (Fla(19) ? n?.ref : t.ref) ?? null;
}
I();
function Bla(e, t) {
  if (e && !t) return e;
  if (!e && t) return t;
  if (e || t) return {
    ...e,
    ...t
  };
}
I(), I();
var Ula;
process.env.NODE_ENV !== "production" && (Ula = new Set());
function Nom(e, t) {
  return function (...i) {
    if (process.env.NODE_ENV !== "production") {
      const r = i.join(" "),
        s = t ? `${t}: ${r}` : r,
        o = `${e}:${s}`;
      Ula.has(o) || (Ula.add(o), e === "warn" ? console.warn(s) : console.error(s));
    }
  };
}
var $dS = Nom("warn", "Base UI");
I();
function HdS(e, t) {
  const n = {};
  for (const i in e) {
    const r = e[i];
    if (t?.hasOwnProperty(i)) {
      const s = t[i](r);
      s != null && Object.assign(n, s);
      continue;
    }
    r === !0 ? n[`data-${i.toLowerCase()}`] = "" : r && (n[`data-${i.toLowerCase()}`] = r.toString());
  }
  return n;
}
I();
function WdS(e, t) {
  return typeof e == "function" ? e(t) : e;
}
I();
function GdS(e, t) {
  return typeof e == "function" ? e(t) : e;
}
I();
var $la = {};
function Hla(e, t, n, i, r) {
  if (!n && !i && !r && !e) return $wr(t);
  let s = $wr(e);
  return t && (s = nqn(s, t)), n && (s = nqn(s, n)), i && (s = nqn(s, i)), r && (s = nqn(s, r)), s;
}
function jdS(e) {
  if (e.length === 0) return $la;
  if (e.length === 1) return $wr(e[0]);
  let t = $wr(e[0]);
  for (let n = 1; n < e.length; n += 1) t = nqn(t, e[n]);
  return t;
}
function $wr(e) {
  return Wla(e) ? {
    ...Fom(e, $la)
  } : VdS(e);
}
function nqn(e, t) {
  return Wla(t) ? Fom(t, e) : qdS(e, t);
}
function VdS(e) {
  const t = {
    ...e
  };
  for (const n in t) {
    const i = t[n];
    Oom(n, i) && (t[n] = Bom(i));
  }
  return t;
}
function qdS(e, t) {
  if (!t) return e;
  for (const n in t) {
    const i = t[n];
    switch (n) {
      case "style":
        {
          e[n] = Bla(e.style, i);
          break;
        }
      case "className":
        {
          e[n] = Uom(e.className, i);
          break;
        }
      default:
        Oom(n, i) ? e[n] = zdS(e[n], i) : e[n] = i;
    }
  }
  return e;
}
function Oom(e, t) {
  const n = e.charCodeAt(0),
    i = e.charCodeAt(1),
    r = e.charCodeAt(2);
  return n === 111 && i === 110 && r >= 65 && r <= 90 && (typeof t == "function" || typeof t > "u");
}
function Wla(e) {
  return typeof e == "function";
}
function Fom(e, t) {
  return Wla(e) ? e(t) : e ?? $la;
}
function zdS(e, t) {
  return t ? e ? (...n) => {
    const i = n[0];
    if ($om(i)) {
      const s = i;
      Hwr(s);
      const o = t(...n);
      return s.baseUIHandlerPrevented || e?.(...n), o;
    }
    const r = t(...n);
    return e?.(...n), r;
  } : Bom(t) : e;
}
function Bom(e) {
  return e && ((...t) => {
    const n = t[0];
    return $om(n) && Hwr(n), e(...t);
  });
}
function Hwr(e) {
  return e.preventBaseUIHandler = () => {
    e.baseUIHandlerPrevented = !0;
  }, e;
}
function Uom(e, t) {
  return t ? e ? t + " " + e : t : e;
}
function $om(e) {
  return e != null && typeof e == "object" && "nativeEvent" in e;
}
import { createElement as Hom } from "./react-runtime/react/esm-index-production.js";
function UOe(e, t, n = {}) {
  let i = t.render;
  n.enabled !== !1 && (i = JdS(i));
  const r = KdS(t, n, i);
  if (n.enabled === !1) return null;
  const s = n.state ?? IQ;
  return ehS(e, i, r, s);
}
function KdS(e, t, n) {
  const {
      className: i,
      style: r
    } = e,
    {
      state: s = IQ,
      ref: o,
      props: a,
      stateAttributesMapping: c,
      enabled: l = !0
    } = t,
    u = l ? WdS(i, s) : void 0,
    h = l ? GdS(r, s) : void 0,
    p = l ? HdS(s, c) : IQ,
    g = l && a ? YdS(a) : void 0,
    f = l ? Bla(p, g) ?? {} : IQ;
  return typeof document < "u" && (l ? Array.isArray(o) ? f.ref = rdS([f.ref, Lom(n), ...o]) : f.ref = Mwr(f.ref, Lom(n), o) : Mwr(null, null)), l ? (u !== void 0 && (f.className = Uom(f.className, u)), h !== void 0 && (f.style = Bla(f.style, h)), f) : IQ;
}
function YdS(e) {
  return Array.isArray(e) ? jdS(e) : Hla(void 0, e);
}
var XdS = Symbol.for("react.lazy"),
  ZdS = /^[A-Z][A-Za-z0-9$]*$/,
  QdS = /[a-z]/;
function JdS(e) {
  if (e?.$$typeof !== XdS) return e;
  const t = tqn.Children.toArray(e)[0];
  return tqn.isValidElement(t) ? t : e;
}
function ehS(e, t, n, i) {
  if (t) {
    if (typeof t == "function") return process.env.NODE_ENV !== "production" && thS(t), t(n, i);
    const r = Hla(n, t.props);
    if (r.ref = n.ref, process.env.NODE_ENV !== "production" && !tqn.isValidElement(t)) throw new Error(["Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.", "A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.", "https://base-ui.com/r/invalid-render-prop"].join(`
`));
    return tqn.cloneElement(t, r);
  }
  if (e && typeof e == "string") return nhS(e, n);
  throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: Render element or function are not defined." : Eat(8));
}
function thS(e) {
  const t = e.name;
  t.length !== 0 && ZdS.test(t) && QdS.test(t) && $dS(`The \`render\` prop received a function named \`${t}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function nhS(e, t) {
  return e === "button" ? Hom("button", {
    type: "button",
    ...t,
    key: t.key
  }) : e === "img" ? Hom("img", {
    alt: "",
    ...t,
    key: t.key
  }) : tqn.createElement(e, t);
}
I();
var ihS = 500,
  rhS = {
    style: {
      transition: "none"
    }
  },
  Wom = "data-base-ui-click-trigger",
  shS = "data-base-ui-swipe-ignore",
  ohS = "data-swipe-ignore",
  h1C = `[${shS}]`,
  p1C = `[${ohS}]`,
  ahS = {
    fallbackAxisSide: "end"
  },
  chS = {
    clipPath: "inset(50%)",
    position: "fixed",
    top: 0,
    left: 0
  };
import { jsx as Gla, jsxs as Gom } from "./react-runtime/react/esm-jsx-runtime-production.js";
var jla = xQ.createContext(null);
process.env.NODE_ENV !== "production" && (jla.displayName = "PortalContext");
var jom = () => xQ.useContext(jla),
  lhS = Fwr("portal");
function uhS(e = {}) {
  const {
      ref: t,
      container: n,
      componentProps: i = IQ,
      elementProps: r
    } = e,
    s = Uwr(),
    a = jom()?.portalNode,
    [c, l] = xQ.useState(null),
    [u, h] = xQ.useState(null),
    p = j0(b => {
      b !== null && h(b);
    }),
    g = xQ.useRef(null);
  nk(() => {
    if (n === null) {
      g.current && (g.current = null, h(null), l(null));
      return;
    }
    const b = (n && (pla(n) ? n : n.current)) ?? a ?? document.body;
    if (b == null) {
      g.current && (g.current = null, h(null), l(null));
      return;
    }
    g.current !== b && (g.current = b, h(null), l(b));
  }, [n, a]);
  const f = UOe("div", i, {
      ref: [t, p],
      props: [{
        id: s,
        [lhS]: ""
      }, r]
    }),
    v = c && f ? Rom.createPortal(f, c) : null;
  return {
    node: u,
    nodeId: xQ.isValidElement(f) ? f.props.id : void 0,
    subtree: v
  };
}
var Vom = xQ.forwardRef(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      children: o,
      container: a,
      portalOwnerRole: c,
      ...l
    } = t,
    {
      node: u,
      nodeId: h,
      subtree: p
    } = uhS({
      container: a,
      ref: n,
      componentProps: t,
      elementProps: l
    }),
    g = xQ.useRef(null),
    f = xQ.useRef(null),
    v = xQ.useRef(null),
    b = xQ.useRef(null),
    [y, w] = xQ.useState(null),
    E = xQ.useRef(!1),
    x = y?.modal,
    A = y?.open,
    M = !!y && !y.modal && y.open && !!u;
  xQ.useEffect(() => {
    if (!u || x) return;
    function L(O) {
      u && O.relatedTarget && ptn(O) && (O.type === "focusin" ? E.current && (kom(u), E.current = !1) : (MdS(u), E.current = !0));
    }
    return QWe(fE(u, "focusin", L, !0), fE(u, "focusout", L, !0));
  }, [u, x]), nk(() => {
    !u || A !== !0 || !E.current || (kom(u), E.current = !1);
  }, [A, u]);
  const D = xQ.useMemo(() => ({
    beforeOutsideRef: g,
    afterOutsideRef: f,
    beforeInsideRef: v,
    afterInsideRef: b,
    portalNode: u,
    setFocusManagerState: w
  }), [u]);
  return Gom(xQ.Fragment, {
    children: [p, Gom(jla.Provider, {
      value: D,
      children: [M && u && Gla(UAt, {
        "data-type": "outside",
        ref: g,
        onFocus: L => {
          if (ptn(L, u)) v.current?.focus();else {
            const O = y ? y.domReference : null;
            yom(O)?.focus();
          }
        }
      }), M && u && Gla("span", {
        role: c,
        "aria-owns": h,
        style: chS
      }), u && Rom.createPortal(o, u), M && u && Gla(UAt, {
        "data-type": "outside",
        ref: f,
        onFocus: L => {
          if (ptn(L, u)) b.current?.focus();else {
            const O = y ? y.domReference : null;
            Dla(O)?.focus(), y?.closeOnFocusOut && y?.onOpenChange(!1, q4(gE.focusOut, L.nativeEvent));
          }
        }
      })]
    })]
  });
});
process.env.NODE_ENV !== "production" && (Vom.displayName = "FloatingPortal"), I();
import * as iqn from "./react-runtime/react/esm-index-production.js";
I(), I();
function qom() {
  const e = new Map();
  return {
    emit(t, n) {
      e.get(t)?.forEach(i => i(n));
    },
    on(t, n) {
      e.has(t) || e.set(t, new Set()), e.get(t).add(n);
    },
    off(t, n) {
      e.get(t)?.delete(n);
    }
  };
}
var dhS = class {
  nodesRef = {
    current: []
  };
  events = qom();
  addNode(e) {
    this.nodesRef.current.push(e);
  }
  removeNode(e) {
    const t = this.nodesRef.current.findIndex(n => n === e);
    t !== -1 && this.nodesRef.current.splice(t, 1);
  }
};
import { jsx as zom } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Vla = iqn.createContext(null);
process.env.NODE_ENV !== "production" && (Vla.displayName = "FloatingNodeContext");
var qla = iqn.createContext(null);
process.env.NODE_ENV !== "production" && (qla.displayName = "FloatingTreeContext");
var Wwr = () => iqn.useContext(Vla)?.id || null,
  mtn = e => {
    const t = iqn.useContext(qla);
    return e ?? t;
  };
function hhS(e) {
  const t = Uwr(),
    n = mtn(e),
    i = Wwr();
  return nk(() => {
    if (!t) return;
    const r = {
      id: t,
      parentId: i
    };
    return n?.addNode(r), () => {
      n?.removeNode(r);
    };
  }, [n, t, i]), t;
}
function phS(e) {
  const {
      children: t,
      id: n
    } = e,
    i = Wwr();
  return zom(Vla.Provider, {
    value: iqn.useMemo(() => ({
      id: n,
      parentId: i
    }), [n, i]),
    children: t
  });
}
function mhS(e) {
  const {
      children: t,
      externalTree: n
    } = e,
    i = BOe(() => n ?? new dhS()).current;
  return zom(qla.Provider, {
    value: i,
    children: t
  });
}
I();
function iGe(e) {
  return e == null ? e : "current" in e ? e.current : e;
}
import { jsx as Kom, jsxs as ghS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fhS(e, t) {
  const n = V4(JIe(e));
  return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var Yom = 20,
  Iat = [];
function zla() {
  Iat = Iat.filter(e => e.deref()?.isConnected);
}
function Xom(e) {
  zla(), e && Kz(e) !== "body" && (Iat.push(new WeakRef(e)), Iat.length > Yom && (Iat = Iat.slice(-Yom)));
}
function Zom() {
  return zla(), Iat[Iat.length - 1]?.deref();
}
function vhS(e) {
  return e ? Mla(e) ? e : JVn(e)[0] || e : null;
}
function Qom(e) {
  if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
  const n = _om(e).filter(r => {
      const s = r.getAttribute("data-tabindex") || "";
      return Mla(r) || r.hasAttribute("data-tabindex") && !s.startsWith("-");
    }),
    i = e.getAttribute("tabindex");
  n.length === 0 ? i !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (i !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}