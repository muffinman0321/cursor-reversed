function wyo(e) {
  return e === !0 ? "enabled" : "disabled";
}
var A1,
  HXi,
  qE = W({
    "privateInferenceEnablementService.js"() {
      "use strict";

      I(), ti(), we(), hm(), Mn(), nt(), Na(), Yy(), sd(), Vn(), Nd(), A1 = Zu("privateInferenceEnablementService"), HXi = class extends Ee {
        constructor(e, t, n) {
          super(), this.reactiveStorageService = e, this.storageService = n, this.restartRequired = this._register(new vv(!1)), this.restartPending = this._register(new vv(!1)), this.modeSwitchAllowed = this._register(new vv(!1)), this.enablement = wyo(this.readStored()), this.storedEnablement = $t(this.enablement), this.sessionUseCursorModels = this.readUseCursorModels() ?? this.enablement === "disabled", this._register(this.storageService.onDidChangeValue(-1, cNn("privateInferenceEnabled"), this._store)(() => this.reconcile())), this._register(t.onBeforeShutdown(() => {
            this.restartRequired.value && this.setRestartPending(!0);
          }));
          const i = () => this.setRestartPending(!1);
          this._register(t.onShutdownVeto(i)), this._register(t.onBeforeShutdownError(i));
        }
        reactiveStoredEnablement() {
          return this.storedEnablement[0]();
        }
        applyTeamEnrollment(e) {
          this.teamEnrollment = e;
          const t = e.modeSwitchAllowed && !Dc.localMode;
          this.modeSwitchAllowed.value !== t && this.modeSwitchAllowed.change(t), t && this.readUseCursorModels() === null && Lv(this.storageService, "privateInferenceUseCursorModels", this.sessionUseCursorModels), this.storeEffectiveEnablement();
        }
        setUseCursorModels(e) {
          return this.storeModeChoice(e), wyo(this.readStored()) !== this.enablement;
        }
        isRestartForModeSwitch() {
          return (this.readUseCursorModels() ?? this.sessionUseCursorModels) !== this.sessionUseCursorModels;
        }
        cancelModeSwitch() {
          this.storeModeChoice(this.sessionUseCursorModels);
        }
        beginRestart() {
          this.setRestartPending(!0);
        }
        restartFailed() {
          this.setRestartPending(!1);
        }
        readStored() {
          return ph(this.storageService, "privateInferenceEnabled") ?? this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.privateInferenceEnabled;
        }
        readUseCursorModels() {
          return ph(this.storageService, "privateInferenceUseCursorModels");
        }
        storeModeChoice(e) {
          Lv(this.storageService, "privateInferenceUseCursorModels", e), this.storeEffectiveEnablement();
        }
        storeEffectiveEnablement() {
          const e = this.teamEnrollment;
          if (e === void 0) return;
          let t = e.enabled;
          if (this.modeSwitchAllowed.value) {
            const n = this.readUseCursorModels();
            t = n === null ? this.enablement === "enabled" : e.enabled && !n;
          }
          this.readStored() !== t && Lv(this.storageService, "privateInferenceEnabled", t);
        }
        reconcile() {
          const e = wyo(this.readStored());
          this.storedEnablement[1](e);
          const t = e !== this.enablement;
          this.restartRequired.value !== t && this.restartRequired.change(t), t || this.setRestartPending(!1);
        }
        setRestartPending(e) {
          this.restartPending.value !== e && this.restartPending.change(e);
        }
      }, HXi = re([C(0, Co), C(1, Ed), C(2, _n)], HXi), un(A1, HXi, 0, 1);
    }
  });
function XD(e, t) {
  return !(e.enablement === "enabled" && GQg(t));
}
var odh,
  $he,
  t9 = W({
    "privateInferenceFeatures.js"() {
      "use strict";

      I(), Sc(), odh = "PrivateInferenceFeatureOffError", $he = class extends Error {
        constructor(e) {
          super(xvt), this.feature = e, this.name = odh;
        }
      };
    }
  });
function bs_() {
  return ys_;
}
var adh,
  Cyo,
  b0t,
  cdh,
  ldh,
  WXi,
  ys_,
  udh,
  GXi,
  jXi,
  ddh,
  VXi,
  hdh,
  knt,
  Ss_,
  ks_,
  Tyo,
  pdh,
  mdh,
  T8 = W({
    "composerContextKeys.js"() {
      "use strict";

      I(), dn(), adh = new Mt("composerBarIsVisible", !1), Cyo = new Mt("currentComposerIsEmpty", !0), b0t = new Mt("composerFocused", !1), cdh = new Mt("canvasInlinePreviewActivePath", ""), ldh = new Mt("chatModeMenuFocused", !1), WXi = new Mt("composerSubmitOnCmdEnterEnabled", !1), udh = new Mt("composerIsBackgroundMode", !1), GXi = new Mt("composerEditorTabIsCloudAgent", !1), jXi = new Mt("composerEditorTabCanRename", !1), ddh = new Mt("voiceInputRecording", !1), VXi = new Mt("browserViewFocused", !1), hdh = new Mt("browserEditorActive", !1), knt = new Mt("composerFindWidgetFocused", !1), Ss_ = new Mt("browserFindWidgetVisible", !1), ks_ = new Mt("browserFindWidgetFocused", !1), Tyo = new Mt("simulateSlowProviderEnabled", !1), pdh = new Mt("composerShellToolPendingKeybindingsActive", !1), mdh = new Mt("composerShellToolAllowlistShortcutActive", !1);
    }
  }),
  H3n = {};
rc(H3n, {
  IComposerDataService: () => Qs
});
var Qs,
  rl = W({
    "composerDataServiceTypes.js"() {
      "use strict";

      I(), nt(), Qs = Zu("composerDataService");
    }
  });
function W3n(e, t = {}) {
  let n = eMe(e);
  return t.trimTrailingSlashes && (n = jre(n, "/")), n = n.replace(/^\/([A-Za-z]:)(?=\/|$)/, "$1"), t.lowercaseOnWindows && Ho ? n = n.toLowerCase() : t.lowercaseDriveLetter && /^[A-Z]:/.test(n) && (n = n[0].toLowerCase() + n.slice(1)), n.length > 0 ? n : t.emptyPathFallback ?? n;
}
function LVt(e, t) {
  if (typeof t == "string") return Rbe(e, t);
  if (t) return wnt(e, t);
}
function wnt(e, t) {
  let n = t;
  if (t.scheme === "git" && t.query) try {
    const s = JSON.parse(t.query);
    typeof s.path == "string" && (n = Ae.file(s.path));
  } catch {}
  n.scheme.startsWith(xSi) && (n = n.with({
    scheme: "file"
  }));
  const i = e.asRelativePath(n, !1);
  if (typeof i == "string" && i.length > 0) return i.replace(/\\/g, "/").replace(/^\//, "");
  const r = n.path || "";
  return r ? r.replace(/\\/g, "/").replace(/^\//, "") : void 0;
}
function Rbe(e, t) {
  if (!t) return;
  const n = e.resolveRelativePath(t);
  return ((n ? e.asRelativePath(n, !1) : void 0) ?? n?.path ?? t).replace(/\\/g, "/").replace(/^\//, "");
}
function QLe(e) {
  if (!e) return !1;
  const n = (e.path || e.fsPath).replace(/\\/g, "/");
  return /\/\.cursor\/worktrees(?:\/|$)/.test(n);
}
var ws_,
  dB = W({
    "pathUtils.js"() {
      "use strict";

      I(), Sc(), xo(), wI(), qn(), Ls(), Qt(), ws_ = Ags.split("/");
    }
  }),
  sH,
  Mbe = W({
    "diffChangeSource.js"() {
      "use strict";

      I(), nt(), sH = vn("diffChangeSourceRegistry");
    }
  });
function Cs_(e, t) {
  const n = wdh[e];
  return typeof n == "object" ? n[t] ? n.$ : void 0 : n;
}
function Ts_(e, t, n) {
  let i = n.length,
    r = t.length,
    s = i,
    o = 0,
    a = 0,
    c = t[r - 1].nextSibling,
    l = null;
  for (; o < r || a < s;) {
    if (t[o] === n[a]) {
      o++, a++;
      continue;
    }
    for (; t[r - 1] === n[s - 1];) r--, s--;
    if (r === o) {
      const u = s < i ? a ? n[a - 1].nextSibling : n[s - a] : c;
      for (; a < s;) e.insertBefore(n[a++], u);
    } else if (s === a) for (; o < r;) (!l || !l.has(t[o])) && t[o].remove(), o++;else if (t[o] === n[s - 1] && n[a] === t[r - 1]) {
      const u = t[--r].nextSibling;
      e.insertBefore(n[a++], t[o++].nextSibling), e.insertBefore(n[--s], u), t[r] = n[s];
    } else {
      if (!l) {
        l = new Map();
        let h = a;
        for (; h < s;) l.set(n[h], h++);
      }
      const u = l.get(t[o]);
      if (u != null) {
        if (a < u && u < s) {
          let h = o,
            p = 1,
            g;
          for (; ++h < r && h < s && !((g = l.get(t[h])) == null || g !== u + p);) p++;
          if (p > u - a) {
            const f = t[o];
            for (; a < u;) e.insertBefore(n[a++], f);
          } else e.replaceChild(n[a++], t[o++]);
        } else o++;
      } else t[o++].remove();
    }
  }
}
function qXi(e, t, n, i = {}) {
  let r;
  return kD(s => {
    r = s, t === document ? e() : Fe(t, e(), t.firstChild ? null : void 0, n);
  }, i.owner), () => {
    r(), t.textContent = "";
  };
}
function Et(e, t, n, i) {
  let r;
  const s = () => {
      const a = i ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template") : document.createElement("template");
      return a.innerHTML = Ayo ? Ayo.createHTML(e) : e, n ? a.content.firstChild.firstChild : i ? a.firstChild : a.content.firstChild;
    },
    o = t ? () => yr(() => document.importNode(r || (r = s()), !0)) : () => (r || (r = s())).cloneNode(!0);
  return o.cloneNode = o, o;
}
function Es_(e, t = window.document) {
  const n = t[xyo] || (t[xyo] = new Set());
  for (let i = 0, r = e.length; i < r; i++) {
    const s = e[i];
    n.has(s) || (n.add(s), t.addEventListener(s, Ms_));
  }
}
function Bs(e, t, n) {
  NVt(e) || (n == null ? e.removeAttribute(t) : e.setAttribute(t, n));
}
function Is_(e, t, n, i) {
  NVt(e) || (i == null ? e.removeAttributeNS(t, n) : e.setAttributeNS(t, n, i));
}
function xs_(e, t, n) {
  NVt(e) || (n ? e.setAttribute(t, "") : e.removeAttribute(t));
}
function Ki(e, t) {
  NVt(e) || (t == null ? e.removeAttribute("class") : e.className = t);
}
function MA(e, t, n, i) {
  if (i) Array.isArray(n) ? (e[`$$${t}`] = n[0], e[`$$${t}Data`] = n[1]) : e[`$$${t}`] = n;else if (Array.isArray(n)) {
    const r = n[0];
    e.addEventListener(t, n[0] = s => r.call(e, n[1], s));
  } else e.addEventListener(t, n, typeof n != "function" && n);
}
function gdh(e, t, n = {}) {
  const i = Object.keys(t || {}),
    r = Object.keys(n);
  let s, o;
  for (s = 0, o = r.length; s < o; s++) {
    const a = r[s];
    !a || a === "undefined" || t[a] || (fdh(e, a, !1), delete n[a]);
  }
  for (s = 0, o = i.length; s < o; s++) {
    const a = i[s],
      c = !!t[a];
    !a || a === "undefined" || n[a] === c || !c || (fdh(e, a, !0), n[a] = c);
  }
  return n;
}
function Oa(e, t, n) {
  if (!t) return n ? Bs(e, "style") : t;
  const i = e.style;
  if (typeof t == "string") return i.cssText = t;
  typeof n == "string" && (i.cssText = n = void 0), n || (n = {}), t || (t = {});
  let r, s;
  for (s in n) t[s] == null && i.removeProperty(s), delete n[s];
  for (s in t) r = t[s], r !== n[s] && (i.setProperty(s, r), n[s] = r);
  return n;
}
function Boe(e, t = {}, n, i) {
  const r = {};
  return i || Dn(() => r.children = OVt(e, t.children, r.children)), Dn(() => typeof t.ref == "function" && ou(t.ref, e)), Dn(() => As_(e, t, n, !0, r, !0)), r;
}
function ou(e, t, n) {
  return yr(() => e(t, n));
}
function Fe(e, t, n, i) {
  if (n !== void 0 && !i && (i = []), typeof t != "function") return OVt(e, t, i, n);
  Dn(r => OVt(e, t(), r, n), i);
}
function As_(e, t, n, i, r = {}, s = !1) {
  t || (t = {});
  for (const o in r) if (!(o in t)) {
    if (o === "children") continue;
    r[o] = vdh(e, o, null, r[o], n, s, t);
  }
  for (const o in t) {
    if (o === "children") {
      i || OVt(e, t.children);
      continue;
    }
    const a = t[o];
    r[o] = vdh(e, o, a, r[o], n, s, t);
  }
}
function NVt(e) {
  return !!vS.context && !vS.done && (!e || e.isConnected);
}
function Rs_(e) {
  return e.toLowerCase().replace(/-([a-z])/g, (t, n) => n.toUpperCase());
}
function fdh(e, t, n) {
  const i = t.trim().split(/\s+/);
  for (let r = 0, s = i.length; r < s; r++) e.classList.toggle(i[r], n);
}
function vdh(e, t, n, i, r, s, o) {
  let a, c, l, u, h;
  if (t === "style") return Oa(e, n, i);
  if (t === "classList") return gdh(e, n, i);
  if (n === i) return i;
  if (t === "ref") s || n(e);else if (t.slice(0, 3) === "on:") {
    const p = t.slice(3);
    i && e.removeEventListener(p, i, typeof i != "function" && i), n && e.addEventListener(p, n, typeof n != "function" && n);
  } else if (t.slice(0, 10) === "oncapture:") {
    const p = t.slice(10);
    i && e.removeEventListener(p, i, !0), n && e.addEventListener(p, n, !0);
  } else if (t.slice(0, 2) === "on") {
    const p = t.slice(2).toLowerCase(),
      g = Iyo.has(p);
    if (!g && i) {
      const f = Array.isArray(i) ? i[0] : i;
      e.removeEventListener(p, f);
    }
    (g || n) && (MA(e, p, n, g), g && Es_([p]));
  } else if (t.slice(0, 5) === "attr:") Bs(e, t.slice(5), n);else if (t.slice(0, 5) === "bool:") xs_(e, t.slice(5), n);else if ((h = t.slice(0, 5) === "prop:") || (l = Sdh.has(t)) || !r && ((u = Cs_(t, e.tagName)) || (c = ydh.has(t))) || (a = e.nodeName.includes("-") || "is" in o)) {
    if (h) t = t.slice(5), c = !0;else if (NVt(e)) return n;
    t === "class" || t === "className" ? Ki(e, n) : a && !c && !l ? e[Rs_(t)] = n : e[u || t] = n;
  } else {
    const p = r && t.indexOf(":") > -1 && Cdh[t.split(":")[0]];
    p ? Is_(e, p, t, n) : Bs(e, kdh[t] || t, n);
  }
  return n;
}
function Ms_(e) {
  if (vS.registry && vS.events && vS.events.find(([c, l]) => l === e)) return;
  let t = e.target;
  const n = `$$${e.type}`,
    i = e.target,
    r = e.currentTarget,
    s = c => Object.defineProperty(e, "target", {
      configurable: !0,
      value: c
    }),
    o = () => {
      const c = t[n];
      if (c && !t.disabled) {
        const l = t[`${n}Data`];
        if (l !== void 0 ? c.call(t, l, e) : c.call(t, e), e.cancelBubble) return;
      }
      return t.host && typeof t.host != "string" && !t.host._$host && t.contains(e.target) && s(t.host), !0;
    },
    a = () => {
      for (; o() && (t = t._$host || t.parentNode || t.host););
    };
  if (Object.defineProperty(e, "currentTarget", {
    configurable: !0,
    get() {
      return t || document;
    }
  }), vS.registry && !vS.done && (vS.done = _$HY.done = !0), e.composedPath) {
    const c = e.composedPath();
    s(c[0]);
    for (let l = 0; l < c.length - 2 && (t = c[l], !!o()); l++) {
      if (t._$host) {
        t = t._$host, a();
        break;
      }
      if (t.parentNode === r) break;
    }
  } else a();
  s(i);
}
function OVt(e, t, n, i, r) {
  const s = NVt(e);
  if (s) {
    !n && (n = [...e.childNodes]);
    let c = [];
    for (let l = 0; l < n.length; l++) {
      const u = n[l];
      u.nodeType === 8 && u.data.slice(0, 2) === "!$" ? u.remove() : c.push(u);
    }
    n = c;
  }
  for (; typeof n == "function";) n = n();
  if (t === n) return n;
  const o = typeof t,
    a = i !== void 0;
  if (e = a && n[0] && n[0].parentNode || e, o === "string" || o === "number") {
    if (s || o === "number" && (t = t.toString(), t === n)) return n;
    if (a) {
      let c = n[0];
      c && c.nodeType === 3 ? c.data !== t && (c.data = t) : c = document.createTextNode(t), n = FVt(e, n, i, c);
    } else n !== "" && typeof n == "string" ? n = e.firstChild.data = t : n = e.textContent = t;
  } else if (t == null || o === "boolean") {
    if (s) return n;
    n = FVt(e, n, i);
  } else {
    if (o === "function") return Dn(() => {
      let c = t();
      for (; typeof c == "function";) c = c();
      n = OVt(e, c, n, i);
    }), () => n;
    if (Array.isArray(t)) {
      const c = [],
        l = n && Array.isArray(n);
      if (Eyo(c, t, n, r)) return Dn(() => n = OVt(e, c, n, i, !0)), () => n;
      if (s) {
        if (!c.length) return n;
        if (i === void 0) return n = [...e.childNodes];
        let u = c[0];
        if (u.parentNode !== e) return n;
        const h = [u];
        for (; (u = u.nextSibling) !== i;) h.push(u);
        return n = h;
      }
      if (c.length === 0) {
        if (n = FVt(e, n, i), a) return n;
      } else l ? n.length === 0 ? _dh(e, c, i) : Ts_(e, n, c) : (n && FVt(e), _dh(e, c));
      n = c;
    } else if (t.nodeType) {
      if (s && t.parentNode) return n = a ? [t] : t;
      if (Array.isArray(n)) {
        if (a) return n = FVt(e, n, i, t);
        FVt(e, n, null, t);
      } else n == null || n === "" || !e.firstChild ? e.appendChild(t) : e.replaceChild(t, e.firstChild);
      n = t;
    }
  }
  return n;
}
function Eyo(e, t, n, i) {
  let r = !1;
  for (let s = 0, o = t.length; s < o; s++) {
    let a = t[s],
      c = n && n[e.length],
      l;
    if (!(a == null || a === !0 || a === !1)) if ((l = typeof a) == "object" && a.nodeType) e.push(a);else if (Array.isArray(a)) r = Eyo(e, a, c) || r;else if (l === "function") {
      if (i) {
        for (; typeof a == "function";) a = a();
        r = Eyo(e, Array.isArray(a) ? a : [a], Array.isArray(c) ? c : [c]) || r;
      } else e.push(a), r = !0;
    } else {
      const u = String(a);
      c && c.nodeType === 3 && c.data === u ? e.push(c) : e.push(document.createTextNode(u));
    }
  }
  return r;
}
function _dh(e, t, n = null) {
  for (let i = 0, r = t.length; i < r; i++) e.insertBefore(t[i], n);
}
function FVt(e, t, n, i) {
  if (n === void 0) return e.textContent = "";
  const r = i || document.createTextNode("");
  if (t.length) {
    let s = !1;
    for (let o = t.length - 1; o >= 0; o--) {
      const a = t[o];
      if (r !== a) {
        const c = a.parentNode === e;
        !s && !o ? c ? e.replaceChild(r, a) : e.insertBefore(r, n) : c && a.remove();
      } else s = !0;
    }
  } else e.insertBefore(r, n);
  return [r];
}
function Ds_(e, t = !1) {
  return t ? document.createElementNS(Tdh, e) : document.createElement(e);
}
function y0t(e) {
  const {
      useShadow: t
    } = e,
    n = document.createTextNode(""),
    i = () => e.mount || document.body,
    r = DMe();
  let s,
    o = !!vS.context;
  return sn(() => {
    o && (DMe().user = o = !1), s || (s = PMe(r, () => He(() => e.children)));
    const a = i();
    if (a instanceof HTMLHeadElement) {
      const [c, l] = $t(!1),
        u = () => l(!0);
      kD(h => Fe(a, () => c() ? h() : s(), null)), Rn(u);
    } else {
      const c = Ds_(e.isSVG ? "g" : "div", e.isSVG),
        l = t && c.attachShadow ? c.attachShadow({
          mode: "open"
        }) : c;
      Object.defineProperty(c, "_$host", {
        get() {
          return n.parentNode;
        },
        configurable: !0
      }), Fe(l, s), a.appendChild(c), e.ref && e.ref(c), Rn(() => a.removeChild(c));
    }
  }, void 0, {
    render: !o
  }), n;
}
var bdh,
  ydh,
  Sdh,
  kdh,
  wdh,
  Iyo,
  Cdh,
  Wr,
  xyo,
  Ayo,
  Ps_,
  zXi,
  Tdh,
  Ve = W({
    "web.js"() {
      I(), ti(), ti(), bdh = ["allowfullscreen", "async", "autofocus", "autoplay", "checked", "controls", "default", "disabled", "formnovalidate", "hidden", "indeterminate", "inert", "ismap", "loop", "multiple", "muted", "nomodule", "novalidate", "open", "playsinline", "readonly", "required", "reversed", "seamless", "selected"], ydh = new Set(["className", "value", "readOnly", "noValidate", "formNoValidate", "isMap", "noModule", "playsInline", ...bdh]), Sdh = new Set(["innerHTML", "textContent", "innerText", "children"]), kdh = Object.assign(Object.create(null), {
        className: "class",
        htmlFor: "for"
      }), wdh = Object.assign(Object.create(null), {
        class: "className",
        novalidate: {
          $: "noValidate",
          FORM: 1
        },
        formnovalidate: {
          $: "formNoValidate",
          BUTTON: 1,
          INPUT: 1
        },
        ismap: {
          $: "isMap",
          IMG: 1
        },
        nomodule: {
          $: "noModule",
          SCRIPT: 1
        },
        playsinline: {
          $: "playsInline",
          VIDEO: 1
        },
        readonly: {
          $: "readOnly",
          INPUT: 1,
          TEXTAREA: 1
        }
      }), Iyo = new Set(["beforeinput", "click", "dblclick", "contextmenu", "focusin", "focusout", "input", "keydown", "keyup", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "pointerdown", "pointermove", "pointerout", "pointerover", "pointerup", "touchend", "touchmove", "touchstart"]), Cdh = {
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace"
      }, Wr = e => He(() => e()), xyo = "_$DX_DELEGATE", Ayo = window.trustedTypes?.createPolicy("solidjs", {
        createHTML: e => e
      }), Ps_ = Symbol(), zXi = !1, Tdh = "http://www.w3.org/2000/svg";
    }
  });
function KXi({
  origObject: e,
  pathToKey: t,
  keyToKeep: n
}) {
  if (!(typeof e != "object" || e === null)) if (t.length === 0) for (const i in e) i !== n && delete e[i];else {
    const [i, ...r] = t;
    typeof i == "string" ? i in e && KXi({
      origObject: e[i],
      pathToKey: r,
      keyToKeep: n
    }) : i === 0 && Array.isArray(e) && e.forEach(s => {
      KXi({
        origObject: s,
        pathToKey: r,
        keyToKeep: n
      });
    });
  }
}
function BVt({
  origObject: e,
  pathToKey: t,
  keyToRemove: n
}) {
  if (!(typeof e != "object" || e === null)) if (t.length === 0) n in e && delete e[n];else {
    const [i, ...r] = t;
    typeof i == "string" ? i in e && BVt({
      origObject: e[i],
      pathToKey: r,
      keyToRemove: n
    }) : i === 0 && Array.isArray(e) && e.forEach(s => {
      BVt({
        origObject: s,
        pathToKey: r,
        keyToRemove: n
      });
    });
  }
}
var Dbe,
  Ls_ = W({
    "stateMigrations.js"() {
      "use strict";

      I(), Dbe = (e => (e[e.array = 0] = "array", e))(Dbe || {});
    }
  });
function Dte(e) {
  return {
    ...e,
    changes: structuredClone(e.changes),
    onAccept: void 0,
    onReject: void 0
  };
}
function Ns_(e) {
  const {
    originalTextLines: t,
    newTextLines: n,
    changes: i,
    originalLineTokens: r,
    onAccept: s,
    onReject: o,
    ...a
  } = e;
  return a;
}
function Ryo(e) {
  if (!e) return;
  const t = JSON.parse(JSON.stringify(e));
  t.uri = e.uri;
  const n = [...e.data.selections];
  return t.data = {
    ...e.data,
    selections: n
  }, t.abortController = e.abortController, t;
}