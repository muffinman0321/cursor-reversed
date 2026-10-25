function lnl(t) {
  return t === !0 ? "enabled" : "disabled";
}
var zT,
  Qis,
  uI = L({
    "privateInferenceEnablementService.js"() {
      "use strict";

      E(), _i(), Ve(), ym(), Un(), kt(), Ja(), Xk(), wu(), er(), jp(), zT = gl("privateInferenceEnablementService"), Qis = class extends at {
        constructor(t, e, n) {
          super(), this.reactiveStorageService = t, this.storageService = n, this.restartRequired = this._register(new Pb(!1)), this.restartPending = this._register(new Pb(!1)), this.modeSwitchAllowed = this._register(new Pb(!1)), this.enablement = lnl(this.readStored()), this.storedEnablement = Yt(this.enablement), this.sessionUseCursorModels = this.readUseCursorModels() ?? this.enablement === "disabled", this._register(this.storageService.onDidChangeValue(-1, rwi("privateInferenceEnabled"), this._store)(() => this.reconcile())), this._register(e.onBeforeShutdown(() => {
            this.restartRequired.value && this.setRestartPending(!0);
          }));
          const i = () => this.setRestartPending(!1);
          this._register(e.onShutdownVeto(i)), this._register(e.onBeforeShutdownError(i));
        }
        reactiveStoredEnablement() {
          return this.storedEnablement[0]();
        }
        applyTeamEnrollment(t) {
          this.teamEnrollment = t;
          const e = t.modeSwitchAllowed && !Rl.localMode;
          this.modeSwitchAllowed.value !== e && this.modeSwitchAllowed.change(e), e && this.readUseCursorModels() === null && gg(this.storageService, "privateInferenceUseCursorModels", this.sessionUseCursorModels), this.storeEffectiveEnablement();
        }
        setUseCursorModels(t) {
          return this.storeModeChoice(t), lnl(this.readStored()) !== this.enablement;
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
          return Lh(this.storageService, "privateInferenceEnabled") ?? this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.privateInferenceEnabled;
        }
        readUseCursorModels() {
          return Lh(this.storageService, "privateInferenceUseCursorModels");
        }
        storeModeChoice(t) {
          gg(this.storageService, "privateInferenceUseCursorModels", t), this.storeEffectiveEnablement();
        }
        storeEffectiveEnablement() {
          const t = this.teamEnrollment;
          if (t === void 0) return;
          let e = t.enabled;
          if (this.modeSwitchAllowed.value) {
            const n = this.readUseCursorModels();
            e = n === null ? this.enablement === "enabled" : t.enabled && !n;
          }
          this.readStored() !== e && gg(this.storageService, "privateInferenceEnabled", e);
        }
        reconcile() {
          const t = lnl(this.readStored());
          this.storedEnablement[1](t);
          const e = t !== this.enablement;
          this.restartRequired.value !== e && this.restartRequired.change(e), e || this.setRestartPending(!1);
        }
        setRestartPending(t) {
          this.restartPending.value !== t && this.restartPending.change(t);
        }
      }, Qis = Ae([F(0, ia), F(1, Cp), F(2, yi)], Qis), Cn(zT, Qis, 0, 1);
    }
  });
function dL(t, e) {
  return !(t.enablement === "enabled" && Jt1(e));
}
var Zif,
  ECe,
  sU = L({
    "privateInferenceFeatures.js"() {
      "use strict";

      E(), _a(), Zif = "PrivateInferenceFeatureOffError", ECe = class extends Error {
        constructor(t) {
          super(Nmn), this.feature = t, this.name = Zif;
        }
      };
    }
  });
function o3k() {
  return a3k;
}
var Jif,
  cnl,
  RTt,
  erf,
  trf,
  Zis,
  a3k,
  unl,
  Jis,
  ers,
  nrf,
  cEi,
  irf,
  PTt,
  dnl,
  trs,
  hnl,
  rrf,
  srf,
  F4 = L({
    "composerContextKeys.js"() {
      "use strict";

      E(), Vi(), Jif = new pn("composerBarIsVisible", !1), cnl = new pn("currentComposerIsEmpty", !0), RTt = new pn("composerFocused", !1), erf = new pn("canvasInlinePreviewActivePath", ""), trf = new pn("chatModeMenuFocused", !1), Zis = new pn("composerSubmitOnCmdEnterEnabled", !1), unl = new pn("composerIsBackgroundMode", !1), Jis = new pn("composerEditorTabIsCloudAgent", !1), ers = new pn("composerEditorTabCanRename", !1), nrf = new pn("voiceInputRecording", !1), cEi = new pn("browserViewFocused", !1), irf = new pn("browserEditorActive", !1), PTt = new pn("composerFindWidgetFocused", !1), dnl = new pn("browserFindWidgetVisible", !1), trs = new pn("browserFindWidgetFocused", !1), hnl = new pn("simulateSlowProviderEnabled", !1), rrf = new pn("composerShellToolPendingKeybindingsActive", !1), srf = new pn("composerShellToolAllowlistShortcutActive", !1);
    }
  });
function QFe() {
  return !Rl.localMode;
}
var pnl = L({
    "shareConversationSharingAvailability.js"() {
      "use strict";

      E(), ym();
    }
  }),
  nrs,
  gJ,
  orf,
  Vzt,
  Txn,
  arf,
  irs,
  MTt = L({
    "aiReactiveContextKeys.contribution.js"() {
      "use strict";

      E(), Ja(), er(), wu(), Ve(), qt(), lf(), Vi(), Ss(), Un(), ba(), ur(), jB(), Lk(), Rs(), ao(), bs(), uI(), sU(), ym(), F4(), pnl(), nrs = new pn("cppSuggestion", !1), gJ = new pn("backgroundComposerEnabled", !1), orf = new pn("showBackgroundAgentHistoryAction", !1), Vzt = new pn("isSharedChatsEnabled", !1), Txn = new pn("isSharedCanvasesEnabled", !1), arf = new pn("hasEnvironmentJsonOnDisk", !1), irs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this._reactiveStorageService = t, this._storageService = e, this.contextKeyService = n, this._configurationService = i, this._backgroundComposerDataService = r, this._aiServerConfigService = s, this._cursorAuthenticationService = o, this._privateInferenceEnablementService = a, this._cppService = l, this._codeEditorService = c, this._environmentService = u, this._experimentService = d, this._cppSuggestionListener = this._register(new ei()), this._sharedChatsGatesListener = this._register(new ei()), this._sharedCanvasesGatesListener = this._register(new ei()), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
        }
        bindInitialKeys() {
          this._bindCppSuggestionKey(), this._bindBackgroundComposerEnabledKey(), this._bindShowBackgroundAgentHistoryActionKey(), this._bindIsSharedChatsEnabledKey(), this._bindIsSharedCanvasesEnabledKey(), this._bindComposerSubmitOnCmdEnterKey(), this._bindHasEnvironmentJsonOnDiskKey();
        }
        _bindCppSuggestionKey() {
          const t = nrs.bindTo(this.contextKeyService),
            e = () => {
              this._cppSuggestionListener.value = this._cppService.suggestion.event(() => {
                const n = this._configurationService.getValue(Rni) === !0;
                t.set(this._cppService.suggestion.value !== void 0 && n);
              });
            };
          this._codeEditorService.listCodeEditors().length > 0 ? e() : this._cppSuggestionListener.value = sn.once(this._codeEditorService.onCodeEditorAdd)(e);
        }
        _bindBackgroundComposerEnabledKey() {
          const t = gJ.bindTo(this.contextKeyService);
          this.reactiveStorageRoot.onChangeEffect({
            deps: [() => this._cursorAuthenticationService.reactivePrivacyMode(), () => this._cursorAuthenticationService.isBackgroundComposerEnabled()],
            onChange: () => {
              t.set(this._cursorAuthenticationService.isBackgroundComposerEnabled());
            },
            runNowToo: !0
          });
        }
        _bindShowBackgroundAgentHistoryActionKey() {
          const t = orf.bindTo(this.contextKeyService);
          t.set(!1), this.reactiveStorageRoot.onChangeEffect({
            deps: [() => this._aiServerConfigService.cachedServerConfig.backgroundComposerConfig?.showBackgroundAgentHistoryAction],
            onChange: () => {
              const e = this._aiServerConfigService.cachedServerConfig.backgroundComposerConfig?.showBackgroundAgentHistoryAction ?? !1;
              t.set(e);
            },
            runNowToo: !0
          });
        }
        _bindIsSharedChatsEnabledKey() {
          const t = Vzt.bindTo(this.contextKeyService),
            e = () => {
              const n = QFe() && dL(this._privateInferenceEnablementService, "share-conversation") && this._experimentService.checkFeatureGate("shared_chats", {
                disableExposureLog: !1
              });
              t.set(n);
            };
          e(), this._sharedChatsGatesListener.value = this._experimentService.onDidChangeGates(n => {
            (n.changedGates === void 0 || n.changedGates.has("shared_chats")) && e();
          });
        }
        _bindIsSharedCanvasesEnabledKey() {
          const t = Txn.bindTo(this.contextKeyService),
            e = () => {
              const n = !Rl.localMode && this._experimentService.checkFeatureGate("shared_canvases", {
                disableExposureLog: !1
              });
              t.set(n);
            };
          e(), this._sharedCanvasesGatesListener.value = this._experimentService.onDidChangeGates(n => {
            (n.changedGates === void 0 || n.changedGates.has("shared_canvases")) && e();
          });
        }
        _bindComposerSubmitOnCmdEnterKey() {
          const t = Zis.bindTo(this.contextKeyService),
            e = this._register(tp(this._storageService, "chatSubmitOnCmdEnter")),
            n = () => {
              t.set(e.get() === !0);
            };
          this.reactiveStorageRoot.onChangeEffect({
            deps: [() => e.get()],
            onChange: n,
            runNowToo: !0
          });
        }
        _bindHasEnvironmentJsonOnDiskKey() {
          if (this._environmentService.isGlass) return;
          const t = arf.bindTo(this.contextKeyService);
          this.reactiveStorageRoot.onChangeEffect({
            deps: [() => this._backgroundComposerDataService.data.hasEnvironmentJsonOnDisk],
            onChange: () => {
              t.set(this._backgroundComposerDataService.data.hasEnvironmentJsonOnDisk ?? !1);
            },
            runNowToo: !0
          });
        }
      }, irs = Ae([F(0, ia), F(1, yi), F(2, Dr), F(3, fi), F(4, RA), F(5, Fy), F(6, ts), F(7, zT), F(8, p$), F(9, Xu), F(10, cs), F(11, Pr)], irs), Cn(KQr, irs, 1);
    }
  }),
  uEi = {};
fa(uEi, {
  IComposerDataService: () => no
});
var no,
  Hl = L({
    "composerDataServiceTypes.js"() {
      "use strict";

      E(), kt(), no = gl("composerDataService");
    }
  });
function DTt(t, e = {}) {
  let n = ebt(t);
  return e.trimTrailingSlashes && (n = Ike(n, "/")), n = n.replace(/^\/([A-Za-z]:)(?=\/|$)/, "$1"), e.lowercaseOnWindows && La ? n = n.toLowerCase() : e.lowercaseDriveLetter && /^[A-Z]:/.test(n) && (n = n[0].toLowerCase() + n.slice(1)), n.length > 0 ? n : e.emptyPathFallback ?? n;
}
function Exn(t, e) {
  if (typeof e == "string") return ZFe(t, e);
  if (e) return NTt(t, e);
}
function NTt(t, e) {
  let n = e;
  if (e.scheme === "git" && e.query) try {
    const s = JSON.parse(e.query);
    typeof s.path == "string" && (n = st.file(s.path));
  } catch {}
  n.scheme.startsWith(H0r) && (n = n.with({
    scheme: "file"
  }));
  const i = t.asRelativePath(n, !1);
  if (typeof i == "string" && i.length > 0) return i.replace(/\\/g, "/").replace(/^\//, "");
  const r = n.path || "";
  return r ? r.replace(/\\/g, "/").replace(/^\//, "") : void 0;
}
function ZFe(t, e) {
  if (!e) return;
  const n = t.resolveRelativePath(e);
  return ((n ? t.asRelativePath(n, !1) : void 0) ?? n?.path ?? e).replace(/\\/g, "/").replace(/^\//, "");
}
function bPe(t) {
  if (!t) return !1;
  const n = (t.path || t.fsPath).replace(/\\/g, "/");
  return /\/\.cursor\/worktrees(?:\/|$)/.test(n);
}
function l3k(t) {
  if (!t) return;
  const n = (t.path || t.fsPath).replace(/\\/g, "/").split("/").filter(s => s !== ""),
    i = n[n.length - 2],
    r = n[n.length - 1];
  if (!(n[n.length - 4] !== mnl[0] || n[n.length - 3] !== mnl[1] || i === void 0 || r === void 0)) return {
    repoName: i,
    checkoutId: r
  };
}
var mnl,
  $B = L({
    "pathUtils.js"() {
      "use strict";

      E(), _a(), ba(), JR(), Ri(), Da(), Sn(), mnl = mLo.split("/");
    }
  }),
  gX,
  yPe = L({
    "diffChangeSource.js"() {
      "use strict";

      E(), kt(), gX = Qn("diffChangeSourceRegistry");
    }
  });
function c3k(t, e) {
  const n = grf[t];
  return typeof n == "object" ? n[e] ? n.$ : void 0 : n;
}
function u3k(t, e, n) {
  let i = n.length,
    r = e.length,
    s = i,
    o = 0,
    a = 0,
    l = e[r - 1].nextSibling,
    c = null;
  for (; o < r || a < s;) {
    if (e[o] === n[a]) {
      o++, a++;
      continue;
    }
    for (; e[r - 1] === n[s - 1];) r--, s--;
    if (r === o) {
      const u = s < i ? a ? n[a - 1].nextSibling : n[s - a] : l;
      for (; a < s;) t.insertBefore(n[a++], u);
    } else if (s === a) for (; o < r;) (!c || !c.has(e[o])) && e[o].remove(), o++;else if (e[o] === n[s - 1] && n[a] === e[r - 1]) {
      const u = e[--r].nextSibling;
      t.insertBefore(n[a++], e[o++].nextSibling), t.insertBefore(n[--s], u), e[r] = n[s];
    } else {
      if (!c) {
        c = new Map();
        let d = a;
        for (; d < s;) c.set(n[d], d++);
      }
      const u = c.get(e[o]);
      if (u != null) {
        if (a < u && u < s) {
          let d = o,
            h = 1,
            p;
          for (; ++d < r && d < s && !((p = c.get(e[d])) == null || p !== u + h);) h++;
          if (h > u - a) {
            const f = e[o];
            for (; a < u;) t.insertBefore(n[a++], f);
          } else t.replaceChild(n[a++], e[o++]);
        } else o++;
      } else e[o++].remove();
    }
  }
}
function rrs(t, e, n, i = {}) {
  let r;
  return Mx(s => {
    r = s, e === document ? t() : je(e, t(), e.firstChild ? null : void 0, n);
  }, i.owner), () => {
    r(), e.textContent = "";
  };
}
function Ct(t, e, n, i) {
  let r;
  const s = () => {
      const a = i ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template") : document.createElement("template");
      return a.innerHTML = _nl ? _nl.createHTML(t) : t, n ? a.content.firstChild.firstChild : i ? a.firstChild : a.content.firstChild;
    },
    o = e ? () => ws(() => document.importNode(r || (r = s()), !0)) : () => (r || (r = s())).cloneNode(!0);
  return o.cloneNode = o, o;
}
function d3k(t, e = window.document) {
  const n = e[vnl] || (e[vnl] = new Set());
  for (let i = 0, r = t.length; i < r; i++) {
    const s = t[i];
    n.has(s) || (n.add(s), e.addEventListener(s, g3k));
  }
}
function So(t, e, n) {
  Ixn(t) || (n == null ? t.removeAttribute(e) : t.setAttribute(e, n));
}
function h3k(t, e, n, i) {
  Ixn(t) || (i == null ? t.removeAttributeNS(e, n) : t.setAttributeNS(e, n, i));
}
function p3k(t, e, n) {
  Ixn(t) || (n ? t.setAttribute(e, "") : t.removeAttribute(e));
}
function Lr(t, e) {
  Ixn(t) || (e == null ? t.removeAttribute("class") : t.className = e);
}
function xM(t, e, n, i) {
  if (i) Array.isArray(n) ? (t[`$$${e}`] = n[0], t[`$$${e}Data`] = n[1]) : t[`$$${e}`] = n;else if (Array.isArray(n)) {
    const r = n[0];
    t.addEventListener(e, n[0] = s => r.call(t, n[1], s));
  } else t.addEventListener(e, n, typeof n != "function" && n);
}
function lrf(t, e, n = {}) {
  const i = Object.keys(e || {}),
    r = Object.keys(n);
  let s, o;
  for (s = 0, o = r.length; s < o; s++) {
    const a = r[s];
    !a || a === "undefined" || e[a] || (crf(t, a, !1), delete n[a]);
  }
  for (s = 0, o = i.length; s < o; s++) {
    const a = i[s],
      l = !!e[a];
    !a || a === "undefined" || n[a] === l || !l || (crf(t, a, !0), n[a] = l);
  }
  return n;
}
function Ka(t, e, n) {
  if (!e) return n ? So(t, "style") : e;
  const i = t.style;
  if (typeof e == "string") return i.cssText = e;
  typeof n == "string" && (i.cssText = n = void 0), n || (n = {}), e || (e = {});
  let r, s;
  for (s in n) e[s] == null && i.removeProperty(s), delete n[s];
  for (s in e) r = e[s], r !== n[s] && (i.setProperty(s, r), n[s] = r);
  return n;
}
function Sbe(t, e = {}, n, i) {
  const r = {};
  return i || Wn(() => r.children = xxn(t, e.children, r.children)), Wn(() => typeof e.ref == "function" && td(e.ref, t)), Wn(() => m3k(t, e, n, !0, r, !0)), r;
}
function td(t, e, n) {
  return ws(() => t(e, n));
}
function je(t, e, n, i) {
  if (n !== void 0 && !i && (i = []), typeof e != "function") return xxn(t, e, i, n);
  Wn(r => xxn(t, e(), r, n), i);
}
function m3k(t, e, n, i, r = {}, s = !1) {
  e || (e = {});
  for (const o in r) if (!(o in e)) {
    if (o === "children") continue;
    r[o] = urf(t, o, null, r[o], n, s, e);
  }
  for (const o in e) {
    if (o === "children") {
      i || xxn(t, e.children);
      continue;
    }
    const a = e[o];
    r[o] = urf(t, o, a, r[o], n, s, e);
  }
}
function Ixn(t) {
  return !!V0.context && !V0.done && (!t || t.isConnected);
}
function f3k(t) {
  return t.toLowerCase().replace(/-([a-z])/g, (e, n) => n.toUpperCase());
}
function crf(t, e, n) {
  const i = e.trim().split(/\s+/);
  for (let r = 0, s = i.length; r < s; r++) t.classList.toggle(i[r], n);
}
function urf(t, e, n, i, r, s, o) {
  let a, l, c, u, d;
  if (e === "style") return Ka(t, n, i);
  if (e === "classList") return lrf(t, n, i);
  if (n === i) return i;
  if (e === "ref") s || n(t);else if (e.slice(0, 3) === "on:") {
    const h = e.slice(3);
    i && t.removeEventListener(h, i, typeof i != "function" && i), n && t.addEventListener(h, n, typeof n != "function" && n);
  } else if (e.slice(0, 10) === "oncapture:") {
    const h = e.slice(10);
    i && t.removeEventListener(h, i, !0), n && t.addEventListener(h, n, !0);
  } else if (e.slice(0, 2) === "on") {
    const h = e.slice(2).toLowerCase(),
      p = gnl.has(h);
    if (!p && i) {
      const f = Array.isArray(i) ? i[0] : i;
      t.removeEventListener(h, f);
    }
    (p || n) && (xM(t, h, n, p), p && d3k([h]));
  } else if (e.slice(0, 5) === "attr:") So(t, e.slice(5), n);else if (e.slice(0, 5) === "bool:") p3k(t, e.slice(5), n);else if ((d = e.slice(0, 5) === "prop:") || (c = mrf.has(e)) || !r && ((u = c3k(e, t.tagName)) || (l = prf.has(e))) || (a = t.nodeName.includes("-") || "is" in o)) {
    if (d) e = e.slice(5), l = !0;else if (Ixn(t)) return n;
    e === "class" || e === "className" ? Lr(t, n) : a && !l && !c ? t[f3k(e)] = n : t[u || e] = n;
  } else {
    const h = r && e.indexOf(":") > -1 && vrf[e.split(":")[0]];
    h ? h3k(t, h, e, n) : So(t, frf[e] || e, n);
  }
  return n;
}
function g3k(t) {
  if (V0.registry && V0.events && V0.events.find(([l, c]) => c === t)) return;
  let e = t.target;
  const n = `$$${t.type}`,
    i = t.target,
    r = t.currentTarget,
    s = l => Object.defineProperty(t, "target", {
      configurable: !0,
      value: l
    }),
    o = () => {
      const l = e[n];
      if (l && !e.disabled) {
        const c = e[`${n}Data`];
        if (c !== void 0 ? l.call(e, c, t) : l.call(e, t), t.cancelBubble) return;
      }
      return e.host && typeof e.host != "string" && !e.host._$host && e.contains(t.target) && s(e.host), !0;
    },
    a = () => {
      for (; o() && (e = e._$host || e.parentNode || e.host););
    };
  if (Object.defineProperty(t, "currentTarget", {
    configurable: !0,
    get() {
      return e || document;
    }
  }), V0.registry && !V0.done && (V0.done = _$HY.done = !0), t.composedPath) {
    const l = t.composedPath();
    s(l[0]);
    for (let c = 0; c < l.length - 2 && (e = l[c], !!o()); c++) {
      if (e._$host) {
        e = e._$host, a();
        break;
      }
      if (e.parentNode === r) break;
    }
  } else a();
  s(i);
}
function xxn(t, e, n, i, r) {
  const s = Ixn(t);
  if (s) {
    !n && (n = [...t.childNodes]);
    let l = [];
    for (let c = 0; c < n.length; c++) {
      const u = n[c];
      u.nodeType === 8 && u.data.slice(0, 2) === "!$" ? u.remove() : l.push(u);
    }
    n = l;
  }
  for (; typeof n == "function";) n = n();
  if (e === n) return n;
  const o = typeof e,
    a = i !== void 0;
  if (t = a && n[0] && n[0].parentNode || t, o === "string" || o === "number") {
    if (s || o === "number" && (e = e.toString(), e === n)) return n;
    if (a) {
      let l = n[0];
      l && l.nodeType === 3 ? l.data !== e && (l.data = e) : l = document.createTextNode(e), n = Axn(t, n, i, l);
    } else n !== "" && typeof n == "string" ? n = t.firstChild.data = e : n = t.textContent = e;
  } else if (e == null || o === "boolean") {
    if (s) return n;
    n = Axn(t, n, i);
  } else {
    if (o === "function") return Wn(() => {
      let l = e();
      for (; typeof l == "function";) l = l();
      n = xxn(t, l, n, i);
    }), () => n;
    if (Array.isArray(e)) {
      const l = [],
        c = n && Array.isArray(n);
      if (fnl(l, e, n, r)) return Wn(() => n = xxn(t, l, n, i, !0)), () => n;
      if (s) {
        if (!l.length) return n;
        if (i === void 0) return n = [...t.childNodes];
        let u = l[0];
        if (u.parentNode !== t) return n;
        const d = [u];
        for (; (u = u.nextSibling) !== i;) d.push(u);
        return n = d;
      }
      if (l.length === 0) {
        if (n = Axn(t, n, i), a) return n;
      } else c ? n.length === 0 ? drf(t, l, i) : u3k(t, n, l) : (n && Axn(t), drf(t, l));
      n = l;
    } else if (e.nodeType) {
      if (s && e.parentNode) return n = a ? [e] : e;
      if (Array.isArray(n)) {
        if (a) return n = Axn(t, n, i, e);
        Axn(t, n, null, e);
      } else n == null || n === "" || !t.firstChild ? t.appendChild(e) : t.replaceChild(e, t.firstChild);
      n = e;
    }
  }
  return n;
}
function fnl(t, e, n, i) {
  let r = !1;
  for (let s = 0, o = e.length; s < o; s++) {
    let a = e[s],
      l = n && n[t.length],
      c;
    if (!(a == null || a === !0 || a === !1)) if ((c = typeof a) == "object" && a.nodeType) t.push(a);else if (Array.isArray(a)) r = fnl(t, a, l) || r;else if (c === "function") {
      if (i) {
        for (; typeof a == "function";) a = a();
        r = fnl(t, Array.isArray(a) ? a : [a], Array.isArray(l) ? l : [l]) || r;
      } else t.push(a), r = !0;
    } else {
      const u = String(a);
      l && l.nodeType === 3 && l.data === u ? t.push(l) : t.push(document.createTextNode(u));
    }
  }
  return r;
}
function drf(t, e, n = null) {
  for (let i = 0, r = e.length; i < r; i++) t.insertBefore(e[i], n);
}
function Axn(t, e, n, i) {
  if (n === void 0) return t.textContent = "";
  const r = i || document.createTextNode("");
  if (e.length) {
    let s = !1;
    for (let o = e.length - 1; o >= 0; o--) {
      const a = e[o];
      if (r !== a) {
        const l = a.parentNode === t;
        !s && !o ? l ? t.replaceChild(r, a) : t.insertBefore(r, n) : l && a.remove();
      } else s = !0;
    }
  } else t.insertBefore(r, n);
  return [r];
}
function v3k(t, e = !1) {
  return e ? document.createElementNS(_rf, t) : document.createElement(t);
}
function Rxn(t) {
  const {
      useShadow: e
    } = t,
    n = document.createTextNode(""),
    i = () => t.mount || document.body,
    r = y$e();
  let s,
    o = !!V0.context;
  return jn(() => {
    o && (y$e().user = o = !1), s || (s = S$e(r, () => vt(() => t.children)));
    const a = i();
    if (a instanceof HTMLHeadElement) {
      const [l, c] = Yt(!1),
        u = () => c(!0);
      Mx(d => je(a, () => l() ? d() : s(), null)), Zn(u);
    } else {
      const l = v3k(t.isSVG ? "g" : "div", t.isSVG),
        c = e && l.attachShadow ? l.attachShadow({
          mode: "open"
        }) : l;
      Object.defineProperty(l, "_$host", {
        get() {
          return n.parentNode;
        },
        configurable: !0
      }), je(c, s), a.appendChild(l), t.ref && t.ref(l), Zn(() => a.removeChild(l));
    }
  }, void 0, {
    render: !o
  }), n;
}
var hrf,
  prf,
  mrf,
  frf,
  grf,
  gnl,
  vrf,
  Kr,
  vnl,
  _nl,
  _3k,
  srs,
  _rf,
  ut = L({
    "web.js"() {
      E(), _i(), _i(), hrf = ["allowfullscreen", "async", "autofocus", "autoplay", "checked", "controls", "default", "disabled", "formnovalidate", "hidden", "indeterminate", "inert", "ismap", "loop", "multiple", "muted", "nomodule", "novalidate", "open", "playsinline", "readonly", "required", "reversed", "seamless", "selected"], prf = new Set(["className", "value", "readOnly", "noValidate", "formNoValidate", "isMap", "noModule", "playsInline", ...hrf]), mrf = new Set(["innerHTML", "textContent", "innerText", "children"]), frf = Object.assign(Object.create(null), {
        className: "class",
        htmlFor: "for"
      }), grf = Object.assign(Object.create(null), {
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
      }), gnl = new Set(["beforeinput", "click", "dblclick", "contextmenu", "focusin", "focusout", "input", "keydown", "keyup", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "pointerdown", "pointermove", "pointerout", "pointerover", "pointerup", "touchend", "touchmove", "touchstart"]), vrf = {
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace"
      }, Kr = t => vt(() => t()), vnl = "_$DX_DELEGATE", _nl = window.trustedTypes?.createPolicy("solidjs", {
        createHTML: t => t
      }), _3k = Symbol(), srs = !1, _rf = "http://www.w3.org/2000/svg";
    }
  });
function ors({
  origObject: t,
  pathToKey: e,
  keyToKeep: n
}) {
  if (!(typeof t != "object" || t === null)) if (e.length === 0) for (const i in t) i !== n && delete t[i];else {
    const [i, ...r] = e;
    typeof i == "string" ? i in t && ors({
      origObject: t[i],
      pathToKey: r,
      keyToKeep: n
    }) : i === 0 && Array.isArray(t) && t.forEach(s => {
      ors({
        origObject: s,
        pathToKey: r,
        keyToKeep: n
      });
    });
  }
}
function Pxn({
  origObject: t,
  pathToKey: e,
  keyToRemove: n
}) {
  if (!(typeof t != "object" || t === null)) if (e.length === 0) n in t && delete t[n];else {
    const [i, ...r] = e;
    typeof i == "string" ? i in t && Pxn({
      origObject: t[i],
      pathToKey: r,
      keyToRemove: n
    }) : i === 0 && Array.isArray(t) && t.forEach(s => {
      Pxn({
        origObject: s,
        pathToKey: r,
        keyToRemove: n
      });
    });
  }
}
var SPe,
  b3k = L({
    "stateMigrations.js"() {
      "use strict";

      E(), SPe = (t => (t[t.array = 0] = "array", t))(SPe || {});
    }
  });
function Epe(t) {
  return {
    ...t,
    changes: structuredClone(t.changes),
    onAccept: void 0,
    onReject: void 0
  };
}
function y3k(t) {
  const {
    originalTextLines: e,
    newTextLines: n,
    changes: i,
    originalLineTokens: r,
    onAccept: s,
    onReject: o,
    ...a
  } = t;
  return a;
}
function bnl(t) {
  if (!t) return;
  const e = JSON.parse(JSON.stringify(t));
  e.uri = t.uri;
  const n = [...t.data.selections];
  return e.data = {
    ...t.data,
    selections: n
  }, e.abortController = t.abortController, e;
}