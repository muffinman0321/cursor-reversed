var so = class {
    constructor(e, t, r = _i()) {
      this._errorHandler = e, this.threshold = t, this.name = r, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const r = this.threshold;
      if (r <= 0 || t < r) return;
      this._stacks || (this._stacks = new Map());
      const n = e.value,
        s = this._stacks.get(n) || 0;
      if (this._stacks.set(n, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = r * .5;
        const [o, a] = this.getMostFrequentStack(),
          l = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${a}):`;
        console.warn(l), console.warn(o);
        const c = a / t > .3 ? "dominated" : "popular",
          d = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          f = new bi(c, l, o, t, d);
        this._errorHandler(f), ut(f, "emitter_listener_leak");
      }
      return () => {
        const o = this._stacks.get(n) || 0;
        o <= 1 ? this._stacks.delete(n) : this._stacks.set(n, o - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [r, n] of this._stacks) (!e || t < n) && (e = [r, n], t = n);
      return e;
    }
  },
  Pr = class fs {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new fs(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  bi = class extends Error {
    constructor(e, t, r, n, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = n, this.details = t, this.stack = r;
    }
  },
  oo = class extends bi {
    constructor(e, t, r, n, s) {
      super(e, t, r, n, s), this.name = "ListenerRefusalError";
    }
  },
  er = class {
    constructor(e) {
      this.value = e;
    }
  },
  ao = 2,
  wi = (e, t) => {
    if (e instanceof er) t(e);else for (let r = 0; r < e.length; r++) {
      const n = e[r];
      n && t(n);
    }
  },
  j = class {
    constructor(e) {
      this._size = 0, this._options = e, (yi > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? yi, this._leakWarningName = this._options?.leakWarningName ?? _i(), this._leakWarningErrorHandler = this._options?.onListenerError ?? Re), this._perfMon = this._options?._profName ? new io(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new so(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (vi) {
            const e = this._listeners;
            queueMicrotask(() => {
              wi(e, t => t.stack?.print());
            });
          }
          wi(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, r) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const l = this._getLeakageMonitor();
          if (l) {
            const c = `[${l.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${l.threshold})`;
            console.warn(c);
            const d = l.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              f = d[1] / this._size > .3 ? "dominated" : "popular",
              h = new oo(f, `${c}. HINT: Stack shows most frequent listener (${d[1]}-times)`, d[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || Re)(h), ut(h, "emitter_listener_refusal"), Le.None;
          }
        }
        if (this._disposed) {
          const l = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return ut(l, "emitter_use_after_dispose"), Le.None;
        }
        t && (e = e.bind(t));
        const n = new er(e);
        let s, o;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const l = this._getLeakageMonitor();
          l && (n.stack = Pr.create(), s = l.check(n.stack, this._size + 1));
        }
        vi && (n.stack = o ?? Pr.create()), this._listeners ? this._listeners instanceof er ? (this._deliveryQueue ??= new lo(), this._listeners = [this._listeners, n]) : this._listeners.push(n) : (this._options?.onWillAddFirstListener?.(this), this._listeners = n, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const a = pe(() => {
          s?.(), this._removeListener(n);
        });
        return r instanceof ce ? r.add(a) : Array.isArray(r) && r.push(a), a;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        r = t.indexOf(e);
      if (r === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[r] = void 0;
      const n = this._deliveryQueue.current === this;
      if (this._size * ao <= t.length) {
        let s = 0;
        for (let o = 0; o < t.length; o++) t[o] ? t[s++] = t[o] : n && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = s;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const r = this._options?.onListenerError || Re;
      if (!r) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (n) {
        r(n);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof er) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  lo = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, t, r) {
      this.i = 0, this.end = r, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  Ur = class {
    constructor() {
      this.mapWindowIdToZoomLevel = new Map(), this._onDidChangeZoomLevel = new j(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event, this.mapWindowIdToZoomFactor = new Map(), this._onDidChangeFullscreen = new j(), this.onDidChangeFullscreen = this._onDidChangeFullscreen.event, this.mapWindowIdToFullScreen = new Map();
    }
    getZoomLevel(t) {
      return this.mapWindowIdToZoomLevel.get(this.getWindowId(t)) ?? 0;
    }
    setZoomLevel(t, r) {
      if (this.getZoomLevel(r) === t) return;
      const n = this.getWindowId(r);
      this.mapWindowIdToZoomLevel.set(n, t), this._onDidChangeZoomLevel.fire(n);
    }
    getZoomFactor(t) {
      return this.mapWindowIdToZoomFactor.get(this.getWindowId(t)) ?? 1;
    }
    setZoomFactor(t, r) {
      this.mapWindowIdToZoomFactor.set(this.getWindowId(r), t);
    }
    setFullscreen(t, r) {
      if (this.isFullscreen(r) === t) return;
      const n = this.getWindowId(r);
      this.mapWindowIdToFullScreen.set(n, t), this._onDidChangeFullscreen.fire(n);
    }
    isFullscreen(t) {
      return !!this.mapWindowIdToFullScreen.get(this.getWindowId(t));
    }
    getWindowId(t) {
      return t.vscodeWindowId;
    }
  };
Ur.INSTANCE = new Ur();
var Nt = Ur;
function co(e, t, r) {
  typeof t == "string" && (t = e.matchMedia(t)), t.addEventListener("change", r);
}
function uo(e, t) {
  Nt.INSTANCE.setZoomLevel(e, t);
}
function Ci(e) {
  return Nt.INSTANCE.getZoomLevel(e);
}
var Ul = Nt.INSTANCE.onDidChangeZoomLevel;
function ho(e, t) {
  Nt.INSTANCE.setZoomFactor(e, t);
}
var Fl = Nt.INSTANCE.onDidChangeFullscreen,
  ft = navigator.userAgent,
  Vl = ft.indexOf("Firefox") >= 0,
  Fr = ft.indexOf("AppleWebKit") >= 0,
  fo = ft.indexOf("Chrome") >= 0,
  po = !fo && ft.indexOf("Safari") >= 0,
  Bl = ft.indexOf("Electron/") >= 0,
  Kl = ft.indexOf("Android") >= 0,
  tr = !1;
if (typeof D.matchMedia == "function") {
  const e = D.matchMedia("(display-mode: standalone) or (display-mode: window-controls-overlay)"),
    t = D.matchMedia("(display-mode: fullscreen)");
  tr = e.matches, co(D, e, ({
    matches: r
  }) => {
    tr && t.matches || (tr = r);
  });
}
function mo() {
  return tr;
}
function go() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function Ai() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var vo = Ai() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function Ei(e, t) {
  let r;
  return t.length === 0 ? r = e : r = e.replace(/\{(\d+)\}/g, (n, s) => {
    const o = parseInt(s, 10),
      a = t[o];
    let l = n;
    return typeof a == "string" ? l = a : (typeof a == "number" || typeof a == "boolean" || a === void 0 || a === null) && (l = String(a)), l;
  }), vo && (r = "\uFF3B" + r.replace(/[aouei]/g, "$&$&") + "\uFF3D"), r;
}
function pt(e, t, ...r) {
  return Ei(typeof e == "number" ? yo(e, t) : t, r);
}
function yo(e, t) {
  const r = go()?.[e];
  if (typeof r != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return r;
}
var mt = "en",
  rr = !1,
  ir = !1,
  xt = !1,
  _o = !1,
  Si = !1,
  Vr = !1,
  bo = !1,
  wo = !1,
  Co = !1,
  Ao = !1,
  nr = void 0,
  sr = mt,
  Ti = mt,
  Eo = void 0,
  Ne = void 0,
  xe = globalThis,
  ee = void 0;
typeof xe.vscode < "u" && typeof xe.vscode.process < "u" ? ee = xe.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (ee = process);
var Oi = typeof ee?.versions?.electron == "string",
  So = Oi && ee?.type === "renderer";
if (typeof ee == "object") {
  rr = ee.platform === "win32", ir = ee.platform === "darwin", xt = ee.platform === "linux", _o = xt && !!ee.env.SNAP && !!ee.env.SNAP_REVISION, bo = Oi, Co = !!ee.env.CI || !!ee.env.BUILD_ARTIFACTSTAGINGDIRECTORY, nr = mt, sr = mt;
  const e = ee.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    nr = t.userLocale, Ti = t.osLocale, sr = t.resolvedLanguage || mt, Eo = t.languagePack?.translationsConfigFile;
  } catch {}
  Si = !0;
} else typeof navigator == "object" && !So ? (Ne = navigator.userAgent, rr = Ne.indexOf("Windows") >= 0, ir = Ne.indexOf("Macintosh") >= 0, wo = (Ne.indexOf("Macintosh") >= 0 || Ne.indexOf("iPad") >= 0 || Ne.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, xt = Ne.indexOf("Linux") >= 0, Ao = Ne?.indexOf("Mobi") >= 0, Vr = !0, sr = Ai() || mt, nr = navigator.language.toLowerCase(), Ti = nr) : console.error("Unable to resolve platform.");
var Br = 0;
ir ? Br = 1 : rr ? Br = 3 : xt && (Br = 2);
var gt = rr,
  To = ir,
  Oo = xt,
  or = Si,
  ko = Vr,
  Io = Vr && typeof xe.importScripts == "function",
  Do = Io ? xe.origin : void 0,
  Te = Ne,
  Ke = sr,
  ki;
(e => {
  function t() {
    return Ke;
  }
  e.value = t;
  function r() {
    return Ke.length === 2 ? Ke === "en" : Ke.length >= 3 ? Ke[0] === "e" && Ke[1] === "n" && Ke[2] === "-" : !1;
  }
  e.isDefaultVariant = r;
  function n() {
    return Ke === "en";
  }
  e.isDefault = n;
})(ki || (ki = {}));
var Ro = typeof xe.postMessage == "function" && !xe.importScripts,
  Lo = (() => {
    if (Ro) {
      const e = [];
      xe.addEventListener("message", r => {
        if (r.data && r.data.vscodeScheduleAsyncWork) for (let n = 0, s = e.length; n < s; n++) {
          const o = e[n];
          if (o.id === r.data.vscodeScheduleAsyncWork) {
            e.splice(n, 1), o.callback();
            return;
          }
        }
      });
      let t = 0;
      return r => {
        const n = ++t;
        e.push({
          id: n,
          callback: r
        }), xe.postMessage({
          vscodeScheduleAsyncWork: n
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  No = !!(Te && Te.indexOf("Chrome") >= 0),
  $l = !!(Te && Te.indexOf("Firefox") >= 0),
  Wl = !!(!No && Te && Te.indexOf("Safari") >= 0),
  Hl = !!(Te && Te.indexOf("Edg/") >= 0),
  zl = !!(Te && Te.indexOf("Android") >= 0),
  Gl = ee?.arch,
  ql = ee?.platform,
  jl = ee?.versions?.node,
  Yl = {
    clipboard: {
      writeText: or || document.queryCommandSupported && document.queryCommandSupported("copy") || !!(navigator && navigator.clipboard && navigator.clipboard.writeText),
      readText: or || !!(navigator && navigator.clipboard && navigator.clipboard.readText)
    },
    keyboard: or || mo() ? 0 : navigator.keyboard || po ? 1 : 2,
    touch: "ontouchstart" in D || navigator.maxTouchPoints > 0,
    pointerEvents: D.PointerEvent && ("ontouchstart" in D || navigator.maxTouchPoints > 0)
  },
  Kr = class {
    constructor() {
      this._keyCodeToStr = [], this._strToKeyCode = Object.create(null);
    }
    define(e, t) {
      this._keyCodeToStr[e] = t, this._strToKeyCode[t.toLowerCase()] = e;
    }
    keyCodeToStr(e) {
      return this._keyCodeToStr[e];
    }
    strToKeyCode(e) {
      return this._strToKeyCode[e.toLowerCase()] || 0;
    }
  },
  ar = new Kr(),
  $r = new Kr(),
  Wr = new Kr(),
  xo = new Array(230),
  Mo = {},
  Po = [],
  Uo = Object.create(null),
  Fo = Object.create(null),
  Ii = [],
  Hr = [];
for (let e = 0; e <= 193; e++) Ii[e] = -1;
for (let e = 0; e <= 132; e++) Hr[e] = -1;
(function () {
  const t = [[1, 0, "None", 0, "unknown", 0, "VK_UNKNOWN", "", ""], [1, 1, "Hyper", 0, "", 0, "", "", ""], [1, 2, "Super", 0, "", 0, "", "", ""], [1, 3, "Fn", 0, "", 0, "", "", ""], [1, 4, "FnLock", 0, "", 0, "", "", ""], [1, 5, "Suspend", 0, "", 0, "", "", ""], [1, 6, "Resume", 0, "", 0, "", "", ""], [1, 7, "Turbo", 0, "", 0, "", "", ""], [1, 8, "Sleep", 0, "", 0, "VK_SLEEP", "", ""], [1, 9, "WakeUp", 0, "", 0, "", "", ""], [0, 10, "KeyA", 31, "A", 65, "VK_A", "", ""], [0, 11, "KeyB", 32, "B", 66, "VK_B", "", ""], [0, 12, "KeyC", 33, "C", 67, "VK_C", "", ""], [0, 13, "KeyD", 34, "D", 68, "VK_D", "", ""], [0, 14, "KeyE", 35, "E", 69, "VK_E", "", ""], [0, 15, "KeyF", 36, "F", 70, "VK_F", "", ""], [0, 16, "KeyG", 37, "G", 71, "VK_G", "", ""], [0, 17, "KeyH", 38, "H", 72, "VK_H", "", ""], [0, 18, "KeyI", 39, "I", 73, "VK_I", "", ""], [0, 19, "KeyJ", 40, "J", 74, "VK_J", "", ""], [0, 20, "KeyK", 41, "K", 75, "VK_K", "", ""], [0, 21, "KeyL", 42, "L", 76, "VK_L", "", ""], [0, 22, "KeyM", 43, "M", 77, "VK_M", "", ""], [0, 23, "KeyN", 44, "N", 78, "VK_N", "", ""], [0, 24, "KeyO", 45, "O", 79, "VK_O", "", ""], [0, 25, "KeyP", 46, "P", 80, "VK_P", "", ""], [0, 26, "KeyQ", 47, "Q", 81, "VK_Q", "", ""], [0, 27, "KeyR", 48, "R", 82, "VK_R", "", ""], [0, 28, "KeyS", 49, "S", 83, "VK_S", "", ""], [0, 29, "KeyT", 50, "T", 84, "VK_T", "", ""], [0, 30, "KeyU", 51, "U", 85, "VK_U", "", ""], [0, 31, "KeyV", 52, "V", 86, "VK_V", "", ""], [0, 32, "KeyW", 53, "W", 87, "VK_W", "", ""], [0, 33, "KeyX", 54, "X", 88, "VK_X", "", ""], [0, 34, "KeyY", 55, "Y", 89, "VK_Y", "", ""], [0, 35, "KeyZ", 56, "Z", 90, "VK_Z", "", ""], [0, 36, "Digit1", 22, "1", 49, "VK_1", "", ""], [0, 37, "Digit2", 23, "2", 50, "VK_2", "", ""], [0, 38, "Digit3", 24, "3", 51, "VK_3", "", ""], [0, 39, "Digit4", 25, "4", 52, "VK_4", "", ""], [0, 40, "Digit5", 26, "5", 53, "VK_5", "", ""], [0, 41, "Digit6", 27, "6", 54, "VK_6", "", ""], [0, 42, "Digit7", 28, "7", 55, "VK_7", "", ""], [0, 43, "Digit8", 29, "8", 56, "VK_8", "", ""], [0, 44, "Digit9", 30, "9", 57, "VK_9", "", ""], [0, 45, "Digit0", 21, "0", 48, "VK_0", "", ""], [1, 46, "Enter", 3, "Enter", 13, "VK_RETURN", "", ""], [1, 47, "Escape", 9, "Escape", 27, "VK_ESCAPE", "", ""], [1, 48, "Backspace", 1, "Backspace", 8, "VK_BACK", "", ""], [1, 49, "Tab", 2, "Tab", 9, "VK_TAB", "", ""], [1, 50, "Space", 10, "Space", 32, "VK_SPACE", "", ""], [0, 51, "Minus", 88, "-", 189, "VK_OEM_MINUS", "-", "OEM_MINUS"], [0, 52, "Equal", 86, "=", 187, "VK_OEM_PLUS", "=", "OEM_PLUS"], [0, 53, "BracketLeft", 92, "[", 219, "VK_OEM_4", "[", "OEM_4"], [0, 54, "BracketRight", 94, "]", 221, "VK_OEM_6", "]", "OEM_6"], [0, 55, "Backslash", 93, "\\", 220, "VK_OEM_5", "\\", "OEM_5"], [0, 56, "IntlHash", 0, "", 0, "", "", ""], [0, 57, "Semicolon", 85, ";", 186, "VK_OEM_1", ";", "OEM_1"], [0, 58, "Quote", 95, "'", 222, "VK_OEM_7", "'", "OEM_7"], [0, 59, "Backquote", 91, "`", 192, "VK_OEM_3", "`", "OEM_3"], [0, 60, "Comma", 87, ",", 188, "VK_OEM_COMMA", ",", "OEM_COMMA"], [0, 61, "Period", 89, ".", 190, "VK_OEM_PERIOD", ".", "OEM_PERIOD"], [0, 62, "Slash", 90, "/", 191, "VK_OEM_2", "/", "OEM_2"], [1, 63, "CapsLock", 8, "CapsLock", 20, "VK_CAPITAL", "", ""], [1, 64, "F1", 59, "F1", 112, "VK_F1", "", ""], [1, 65, "F2", 60, "F2", 113, "VK_F2", "", ""], [1, 66, "F3", 61, "F3", 114, "VK_F3", "", ""], [1, 67, "F4", 62, "F4", 115, "VK_F4", "", ""], [1, 68, "F5", 63, "F5", 116, "VK_F5", "", ""], [1, 69, "F6", 64, "F6", 117, "VK_F6", "", ""], [1, 70, "F7", 65, "F7", 118, "VK_F7", "", ""], [1, 71, "F8", 66, "F8", 119, "VK_F8", "", ""], [1, 72, "F9", 67, "F9", 120, "VK_F9", "", ""], [1, 73, "F10", 68, "F10", 121, "VK_F10", "", ""], [1, 74, "F11", 69, "F11", 122, "VK_F11", "", ""], [1, 75, "F12", 70, "F12", 123, "VK_F12", "", ""], [1, 76, "PrintScreen", 0, "", 0, "", "", ""], [1, 77, "ScrollLock", 84, "ScrollLock", 145, "VK_SCROLL", "", ""], [1, 78, "Pause", 7, "PauseBreak", 19, "VK_PAUSE", "", ""], [1, 79, "Insert", 19, "Insert", 45, "VK_INSERT", "", ""], [1, 80, "Home", 14, "Home", 36, "VK_HOME", "", ""], [1, 81, "PageUp", 11, "PageUp", 33, "VK_PRIOR", "", ""], [1, 82, "Delete", 20, "Delete", 46, "VK_DELETE", "", ""], [1, 83, "End", 13, "End", 35, "VK_END", "", ""], [1, 84, "PageDown", 12, "PageDown", 34, "VK_NEXT", "", ""], [1, 85, "ArrowRight", 17, "RightArrow", 39, "VK_RIGHT", "Right", ""], [1, 86, "ArrowLeft", 15, "LeftArrow", 37, "VK_LEFT", "Left", ""], [1, 87, "ArrowDown", 18, "DownArrow", 40, "VK_DOWN", "Down", ""], [1, 88, "ArrowUp", 16, "UpArrow", 38, "VK_UP", "Up", ""], [1, 89, "NumLock", 83, "NumLock", 144, "VK_NUMLOCK", "", ""], [1, 90, "NumpadDivide", 113, "NumPad_Divide", 111, "VK_DIVIDE", "", ""], [1, 91, "NumpadMultiply", 108, "NumPad_Multiply", 106, "VK_MULTIPLY", "", ""], [1, 92, "NumpadSubtract", 111, "NumPad_Subtract", 109, "VK_SUBTRACT", "", ""], [1, 93, "NumpadAdd", 109, "NumPad_Add", 107, "VK_ADD", "", ""], [1, 94, "NumpadEnter", 3, "", 0, "", "", ""], [1, 95, "Numpad1", 99, "NumPad1", 97, "VK_NUMPAD1", "", ""], [1, 96, "Numpad2", 100, "NumPad2", 98, "VK_NUMPAD2", "", ""], [1, 97, "Numpad3", 101, "NumPad3", 99, "VK_NUMPAD3", "", ""], [1, 98, "Numpad4", 102, "NumPad4", 100, "VK_NUMPAD4", "", ""], [1, 99, "Numpad5", 103, "NumPad5", 101, "VK_NUMPAD5", "", ""], [1, 100, "Numpad6", 104, "NumPad6", 102, "VK_NUMPAD6", "", ""], [1, 101, "Numpad7", 105, "NumPad7", 103, "VK_NUMPAD7", "", ""], [1, 102, "Numpad8", 106, "NumPad8", 104, "VK_NUMPAD8", "", ""], [1, 103, "Numpad9", 107, "NumPad9", 105, "VK_NUMPAD9", "", ""], [1, 104, "Numpad0", 98, "NumPad0", 96, "VK_NUMPAD0", "", ""], [1, 105, "NumpadDecimal", 112, "NumPad_Decimal", 110, "VK_DECIMAL", "", ""], [0, 106, "IntlBackslash", 97, "OEM_102", 226, "VK_OEM_102", "", ""], [1, 107, "ContextMenu", 58, "ContextMenu", 93, "", "", ""], [1, 108, "Power", 0, "", 0, "", "", ""], [1, 109, "NumpadEqual", 0, "", 0, "", "", ""], [1, 110, "F13", 71, "F13", 124, "VK_F13", "", ""], [1, 111, "F14", 72, "F14", 125, "VK_F14", "", ""], [1, 112, "F15", 73, "F15", 126, "VK_F15", "", ""], [1, 113, "F16", 74, "F16", 127, "VK_F16", "", ""], [1, 114, "F17", 75, "F17", 128, "VK_F17", "", ""], [1, 115, "F18", 76, "F18", 129, "VK_F18", "", ""], [1, 116, "F19", 77, "F19", 130, "VK_F19", "", ""], [1, 117, "F20", 78, "F20", 131, "VK_F20", "", ""], [1, 118, "F21", 79, "F21", 132, "VK_F21", "", ""], [1, 119, "F22", 80, "F22", 133, "VK_F22", "", ""], [1, 120, "F23", 81, "F23", 134, "VK_F23", "", ""], [1, 121, "F24", 82, "F24", 135, "VK_F24", "", ""], [1, 122, "Open", 0, "", 0, "", "", ""], [1, 123, "Help", 0, "", 0, "", "", ""], [1, 124, "Select", 0, "", 0, "", "", ""], [1, 125, "Again", 0, "", 0, "", "", ""], [1, 126, "Undo", 0, "", 0, "", "", ""], [1, 127, "Cut", 0, "", 0, "", "", ""], [1, 128, "Copy", 0, "", 0, "", "", ""], [1, 129, "Paste", 0, "", 0, "", "", ""], [1, 130, "Find", 0, "", 0, "", "", ""], [1, 131, "AudioVolumeMute", 117, "AudioVolumeMute", 173, "VK_VOLUME_MUTE", "", ""], [1, 132, "AudioVolumeUp", 118, "AudioVolumeUp", 175, "VK_VOLUME_UP", "", ""], [1, 133, "AudioVolumeDown", 119, "AudioVolumeDown", 174, "VK_VOLUME_DOWN", "", ""], [1, 134, "NumpadComma", 110, "NumPad_Separator", 108, "VK_SEPARATOR", "", ""], [0, 135, "IntlRo", 115, "ABNT_C1", 193, "VK_ABNT_C1", "", ""], [1, 136, "KanaMode", 0, "", 0, "", "", ""], [0, 137, "IntlYen", 0, "", 0, "", "", ""], [1, 138, "Convert", 0, "", 0, "", "", ""], [1, 139, "NonConvert", 0, "", 0, "", "", ""], [1, 140, "Lang1", 0, "", 0, "", "", ""], [1, 141, "Lang2", 0, "", 0, "", "", ""], [1, 142, "Lang3", 0, "", 0, "", "", ""], [1, 143, "Lang4", 0, "", 0, "", "", ""], [1, 144, "Lang5", 0, "", 0, "", "", ""], [1, 145, "Abort", 0, "", 0, "", "", ""], [1, 146, "Props", 0, "", 0, "", "", ""], [1, 147, "NumpadParenLeft", 0, "", 0, "", "", ""], [1, 148, "NumpadParenRight", 0, "", 0, "", "", ""], [1, 149, "NumpadBackspace", 0, "", 0, "", "", ""], [1, 150, "NumpadMemoryStore", 0, "", 0, "", "", ""], [1, 151, "NumpadMemoryRecall", 0, "", 0, "", "", ""], [1, 152, "NumpadMemoryClear", 0, "", 0, "", "", ""], [1, 153, "NumpadMemoryAdd", 0, "", 0, "", "", ""], [1, 154, "NumpadMemorySubtract", 0, "", 0, "", "", ""], [1, 155, "NumpadClear", 131, "Clear", 12, "VK_CLEAR", "", ""], [1, 156, "NumpadClearEntry", 0, "", 0, "", "", ""], [1, 0, "", 5, "Ctrl", 17, "VK_CONTROL", "", ""], [1, 0, "", 4, "Shift", 16, "VK_SHIFT", "", ""], [1, 0, "", 6, "Alt", 18, "VK_MENU", "", ""], [1, 0, "", 57, "Meta", 91, "VK_COMMAND", "", ""], [1, 157, "ControlLeft", 5, "", 0, "VK_LCONTROL", "", ""], [1, 158, "ShiftLeft", 4, "", 0, "VK_LSHIFT", "", ""], [1, 159, "AltLeft", 6, "", 0, "VK_LMENU", "", ""], [1, 160, "MetaLeft", 57, "", 0, "VK_LWIN", "", ""], [1, 161, "ControlRight", 5, "", 0, "VK_RCONTROL", "", ""], [1, 162, "ShiftRight", 4, "", 0, "VK_RSHIFT", "", ""], [1, 163, "AltRight", 6, "", 0, "VK_RMENU", "", ""], [1, 164, "MetaRight", 57, "", 0, "VK_RWIN", "", ""], [1, 165, "BrightnessUp", 0, "", 0, "", "", ""], [1, 166, "BrightnessDown", 0, "", 0, "", "", ""], [1, 167, "MediaPlay", 0, "", 0, "", "", ""], [1, 168, "MediaRecord", 0, "", 0, "", "", ""], [1, 169, "MediaFastForward", 0, "", 0, "", "", ""], [1, 170, "MediaRewind", 0, "", 0, "", "", ""], [1, 171, "MediaTrackNext", 124, "MediaTrackNext", 176, "VK_MEDIA_NEXT_TRACK", "", ""], [1, 172, "MediaTrackPrevious", 125, "MediaTrackPrevious", 177, "VK_MEDIA_PREV_TRACK", "", ""], [1, 173, "MediaStop", 126, "MediaStop", 178, "VK_MEDIA_STOP", "", ""], [1, 174, "Eject", 0, "", 0, "", "", ""], [1, 175, "MediaPlayPause", 127, "MediaPlayPause", 179, "VK_MEDIA_PLAY_PAUSE", "", ""], [1, 176, "MediaSelect", 128, "LaunchMediaPlayer", 181, "VK_MEDIA_LAUNCH_MEDIA_SELECT", "", ""], [1, 177, "LaunchMail", 129, "LaunchMail", 180, "VK_MEDIA_LAUNCH_MAIL", "", ""], [1, 178, "LaunchApp2", 130, "LaunchApp2", 183, "VK_MEDIA_LAUNCH_APP2", "", ""], [1, 179, "LaunchApp1", 0, "", 0, "VK_MEDIA_LAUNCH_APP1", "", ""], [1, 180, "SelectTask", 0, "", 0, "", "", ""], [1, 181, "LaunchScreenSaver", 0, "", 0, "", "", ""], [1, 182, "BrowserSearch", 120, "BrowserSearch", 170, "VK_BROWSER_SEARCH", "", ""], [1, 183, "BrowserHome", 121, "BrowserHome", 172, "VK_BROWSER_HOME", "", ""], [1, 184, "BrowserBack", 122, "BrowserBack", 166, "VK_BROWSER_BACK", "", ""], [1, 185, "BrowserForward", 123, "BrowserForward", 167, "VK_BROWSER_FORWARD", "", ""], [1, 186, "BrowserStop", 0, "", 0, "VK_BROWSER_STOP", "", ""], [1, 187, "BrowserRefresh", 0, "", 0, "VK_BROWSER_REFRESH", "", ""], [1, 188, "BrowserFavorites", 0, "", 0, "VK_BROWSER_FAVORITES", "", ""], [1, 189, "ZoomToggle", 0, "", 0, "", "", ""], [1, 190, "MailReply", 0, "", 0, "", "", ""], [1, 191, "MailForward", 0, "", 0, "", "", ""], [1, 192, "MailSend", 0, "", 0, "", "", ""], [1, 0, "", 114, "KeyInComposition", 229, "", "", ""], [1, 0, "", 116, "ABNT_C2", 194, "VK_ABNT_C2", "", ""], [1, 0, "", 96, "OEM_8", 223, "VK_OEM_8", "", ""], [1, 0, "", 0, "", 0, "VK_KANA", "", ""], [1, 0, "", 0, "", 0, "VK_HANGUL", "", ""], [1, 0, "", 0, "", 0, "VK_JUNJA", "", ""], [1, 0, "", 0, "", 0, "VK_FINAL", "", ""], [1, 0, "", 0, "", 0, "VK_HANJA", "", ""], [1, 0, "", 0, "", 0, "VK_KANJI", "", ""], [1, 0, "", 0, "", 0, "VK_CONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_NONCONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_ACCEPT", "", ""], [1, 0, "", 0, "", 0, "VK_MODECHANGE", "", ""], [1, 0, "", 0, "", 0, "VK_SELECT", "", ""], [1, 0, "", 0, "", 0, "VK_PRINT", "", ""], [1, 0, "", 0, "", 0, "VK_EXECUTE", "", ""], [1, 0, "", 0, "", 0, "VK_SNAPSHOT", "", ""], [1, 0, "", 0, "", 0, "VK_HELP", "", ""], [1, 0, "", 0, "", 0, "VK_APPS", "", ""], [1, 0, "", 0, "", 0, "VK_PROCESSKEY", "", ""], [1, 0, "", 0, "", 0, "VK_PACKET", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_SBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_DBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_ATTN", "", ""], [1, 0, "", 0, "", 0, "VK_CRSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EXSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EREOF", "", ""], [1, 0, "", 0, "", 0, "VK_PLAY", "", ""], [1, 0, "", 0, "", 0, "VK_ZOOM", "", ""], [1, 0, "", 0, "", 0, "VK_NONAME", "", ""], [1, 0, "", 0, "", 0, "VK_PA1", "", ""], [1, 0, "", 0, "", 0, "VK_OEM_CLEAR", "", ""]],
    r = [],
    n = [];
  for (const s of t) {
    const [o, a, l, c, d, f, h, p, y] = s;
    if (n[a] || (n[a] = !0, Po[a] = l, Uo[l] = a, Fo[l.toLowerCase()] = a, o && (Ii[a] = c, c !== 0 && c !== 3 && c !== 5 && c !== 4 && c !== 6 && c !== 57 && (Hr[c] = a))), !r[c]) {
      if (r[c] = !0, !d) throw new Error(`String representation missing for key code ${c} around scan code ${l}`);
      ar.define(c, d), $r.define(c, p || d), Wr.define(c, y || p || d);
    }
    f && (xo[f] = c), h && (Mo[h] = c);
  }
  Hr[3] = 46;
})();
var Di;
(e => {
  function t(l) {
    return ar.keyCodeToStr(l);
  }
  e.toString = t;
  function r(l) {
    return ar.strToKeyCode(l);
  }
  e.fromString = r;
  function n(l) {
    return $r.keyCodeToStr(l);
  }
  e.toUserSettingsUS = n;
  function s(l) {
    return Wr.keyCodeToStr(l);
  }
  e.toUserSettingsGeneral = s;
  function o(l) {
    return $r.strToKeyCode(l) || Wr.strToKeyCode(l);
  }
  e.fromUserSettings = o;
  function a(l) {
    if (l >= 98 && l <= 113) return null;
    switch (l) {
      case 16:
        return "Up";
      case 18:
        return "Down";
      case 15:
        return "Left";
      case 17:
        return "Right";
    }
    return ar.keyCodeToStr(l);
  }
  e.toElectronAccelerator = a;
})(Di || (Di = {}));
var Zl = 2091,
  Xl = 2096,
  Ri = Object.freeze(function (e, t) {
    const r = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(r);
      }
    };
  }),
  Li;
(e => {
  function t(r) {
    return r === e.None || r === e.Cancelled || r instanceof Vo ? !0 : !r || typeof r != "object" ? !1 : typeof r.isCancellationRequested == "boolean" && typeof r.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Jt.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: Ri
  });
})(Li || (Li = {}));
var Vo = class {
    constructor() {
      this._isCancelled = !1, this._emitter = null;
    }
    cancel() {
      this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      return this._isCancelled ? Ri : (this._emitter || (this._emitter = new j()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  Ze,
  zr = globalThis.vscode;
if (typeof zr < "u" && typeof zr.process < "u") {
  const e = zr.process;
  Ze = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Ze = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : Ze = {
  get platform() {
    return gt ? "win32" : To ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var lr = Ze.cwd,
  Gr = Ze.env,
  Bo = Ze.platform,
  Ql = Ze.arch,
  Ko = 65,
  $o = 97,
  Wo = 90,
  Ho = 122,
  Xe = 46,
  X = 47,
  ae = 92,
  Me = 58,
  zo = 63,
  Ni = class extends Error {
    constructor(e, t, r) {
      let n;
      typeof t == "string" && t.indexOf("not ") === 0 ? (n = "must not be", t = t.replace(/^not /, "")) : n = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let o = `The "${e}" ${s} ${n} of type ${t}`;
      o += `. Received type ${typeof r}`, super(o), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function Go(e, t) {
  if (e === null || typeof e != "object") throw new Ni(t, "Object", e);
}
function $(e, t) {
  if (typeof e != "string") throw new Ni(t, "string", e);
}
var le = Bo === "win32";
function I(e) {
  return e === X || e === ae;
}
function qr(e) {
  return e === X;
}
function Pe(e) {
  return e >= Ko && e <= Wo || e >= $o && e <= Ho;
}
function cr(e, t, r, n) {
  let s = "",
    o = 0,
    a = -1,
    l = 0,
    c = 0;
  for (let d = 0; d <= e.length; ++d) {
    if (d < e.length) c = e.charCodeAt(d);else {
      if (n(c)) break;
      c = X;
    }
    if (n(c)) {
      if (!(a === d - 1 || l === 1)) if (l === 2) {
        if (s.length < 2 || o !== 2 || s.charCodeAt(s.length - 1) !== Xe || s.charCodeAt(s.length - 2) !== Xe) {
          if (s.length > 2) {
            const f = s.lastIndexOf(r);
            f === -1 ? (s = "", o = 0) : (s = s.slice(0, f), o = s.length - 1 - s.lastIndexOf(r)), a = d, l = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", o = 0, a = d, l = 0;
            continue;
          }
        }
        t && (s += s.length > 0 ? `${r}..` : "..", o = 2);
      } else s.length > 0 ? s += `${r}${e.slice(a + 1, d)}` : s = e.slice(a + 1, d), o = d - a - 1;
      a = d, l = 0;
    } else c === Xe && l !== -1 ? ++l : l = -1;
  }
  return s;
}
function qo(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function xi(e, t) {
  Go(t, "pathObject");
  const r = t.dir || t.root,
    n = t.base || `${t.name || ""}${qo(t.ext)}`;
  return r ? r === t.root ? `${r}${n}` : `${r}${e}${n}` : n;
}