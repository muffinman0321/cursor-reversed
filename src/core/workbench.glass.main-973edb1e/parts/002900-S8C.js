function S8C(t, e, n) {
  const i = _8C(30),
    r = t?.header?.trackedGitRepos ?? Ym_,
    s = zu(r);
  let o;
  i[0] !== n || i[1] !== s ? (o = n ? s.find(K => K.repoPath === n) : void 0, i[0] = n, i[1] = s, i[2] = o) : o = i[2];
  const a = o,
    l = a?.activeBranchName ?? Xm_,
    c = zu(l),
    u = Q4s(c);
  let d;
  i[3] !== e || i[4] !== n ? (d = Q4s(e?.getCachedCurrentBranch(n ? {
    cwd: n
  } : void 0)), i[3] = e, i[4] = n, i[5] = d) : d = i[5];
  const h = d;
  let p;
  i[6] !== e || i[7] !== n ? (p = {
    gitContextService: e,
    selectedRepoPath: n
  }, i[6] = e, i[7] = n, i[8] = p) : p = i[8];
  const [f, g] = qUi(p),
    [_, b] = qUi(h);
  (f.gitContextService !== e || f.selectedRepoPath !== n) && (g({
    gitContextService: e,
    selectedRepoPath: n
  }), b(h));
  const [y, S] = qUi(void 0),
    [k, w] = qUi(void 0);
  let T, I;
  i[9] !== e || i[10] !== n ? (T = () => {
    if (!e) return;
    let K = !1;
    e.getOrFetchCurrentBranch(n ? {
      cwd: n
    } : void 0).then(Y => {
      K || b(Q4s(Y));
    }).catch(k8C);
    const G = e.onDidChangeCachedBranch(Y => {
      const {
        cwd: Q,
        branch: X
      } = Y;
      Q === n && b(Q4s(X));
    });
    return () => {
      K = !0, G.dispose();
    };
  }, I = [e, n], i[9] = e, i[10] = n, i[11] = T, i[12] = I) : (T = i[11], I = i[12]), Km_(T, I);
  let A, P;
  i[13] !== t || i[14] !== e || i[15] !== a || i[16] !== n ? (A = () => {
    if (!t || !e || !n || !a) return;
    const K = t.branchActions?.initBranchAncestryTracking?.(e, a.activeBranchName, n);
    return () => K?.dispose();
  }, P = [t, e, n, a], i[13] = t, i[14] = e, i[15] = a, i[16] = n, i[17] = A, i[18] = P) : (A = i[17], P = i[18]), Km_(A, P);
  const M = zu(t?.branchActions?.branchAncestryCache ?? Qm_),
    N = b8C(t?.header.id, n, u, _),
    O = y8C(t?.header.id, n, u),
    U = `${t?.header.id}
${n}`,
    [j, $] = qUi(U);
  j !== U && ($(U), w(void 0));
  const H = () => {
      if (N) {
        S(N), w(void 0);
        return;
      }
      w(O);
    },
    W = k !== void 0 && N?.startsWith(`${k}
`) === !0;
  if (W && N && (S(N), w(void 0)), W || y === N || !u) {
    let K;
    return i[19] !== H ? (K = {
      ...jyc,
      dismiss: H
    }, i[19] = H, i[20] = K) : K = i[20], K;
  }
  if (!_) {
    let K;
    return i[21] !== u || i[22] !== H ? (K = {
      hasMismatch: !1,
      agentBranch: u,
      currentBranch: "",
      dismiss: H
    }, i[21] = u, i[22] = H, i[23] = K) : K = i[23], K;
  }
  if (u === _ || M?.isAncestor === !0) {
    let K;
    return i[24] !== H ? (K = {
      ...jyc,
      dismiss: H
    }, i[24] = H, i[25] = K) : K = i[25], K;
  }
  let z;
  return i[26] !== u || i[27] !== _ || i[28] !== H ? (z = {
    hasMismatch: !0,
    agentBranch: u,
    currentBranch: _,
    dismiss: H
  }, i[26] = u, i[27] = _, i[28] = H, i[29] = z) : z = i[29], z;
}
function k8C() {}
var Ym_,
  Xm_,
  Qm_,
  Zm_,
  jyc,
  w8C = L({
    "use-branch-mismatch-detected.react.js"() {
      "use strict";

      E(), Ug(), kd(), Ym_ = new aa([]), Xm_ = {
        value: void 0,
        onChange: () => ({
          dispose: () => {}
        })
      }, Qm_ = {
        value: null,
        onChange: () => ({
          dispose: () => {}
        })
      }, Zm_ = () => {}, jyc = {
        hasMismatch: !1,
        agentBranch: "",
        currentBranch: "",
        dismiss: Zm_
      };
    }
  });
function C8C(t) {
  const e = t?.header,
    n = e?.targetEnvironment;
  if (n?.type !== "new" || n.environment.usePrivateWorker !== !0) return;
  const i = n.environment.privateWorkspaceIdentifier;
  if (i !== void 0) return i;
  const r = e?.environment.value;
  if (kBl(r)) return r;
}
function T8C(t) {
  const e = C8C(t.agentReference);
  if (e !== void 0) {
    const i = t.workspaceMetadataService.getMetadata(e)?.trackedGitRepos?.[0]?.repoPath?.trim();
    if (i) return i;
  }
  return t.diffSelectedRepoPath;
}
var E8C = L({
  "branch-mismatch-repo-path.js"() {
    "use strict";

    E(), BX();
  }
});
import { c as I8C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function x8C(t, e) {
  return t === void 0 || e.header.id === t ? "panel" : UJv(e) ? "followup-target" : "none";
}
function A8C(t) {
  const e = I8C(4),
    {
      panelAgentId: n,
      panelAgentWorkspace: i,
      followupTargetAgentReference: r
    } = t,
    s = x8C(n, r),
    o = s6(s === "followup-target" ? r : void 0, Oc.Git),
    a = R8C(s, i, o),
    l = Np(a, ob),
    c = Np(a, iq),
    u = Qe(tg),
    d = pKv(c);
  let h;
  return e[0] !== d || e[1] !== r || e[2] !== u ? (h = T8C({
    agentReference: r,
    diffSelectedRepoPath: d,
    workspaceMetadataService: u
  }), e[0] = d, e[1] = r, e[2] = u, e[3] = h) : h = e[3], S8C(r, l, h);
}
function R8C(t, e, n) {
  switch (t) {
    case "panel":
      return e;
    case "followup-target":
      return n;
    case "none":
      return;
    default:
      return t;
  }
}
var P8C = L({
  "use-followup-target-branch-mismatch.react.js"() {
    "use strict";

    E(), j1(), zd(), Bh(), o6(), w8C(), Yn(), eQ(), JX(), pmc(), E8C();
  }
});
function Jm_(t) {
  t.layoutService.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  }), t.commandService.executeCommand(Uus).catch(Sr);
}
function M8C(t) {
  if (t.isReviewSurfaceOpen) {
    t.layoutService.setEditorPanelVisibleByUserNavigation({
      source: "local-user-intent",
      visible: !1
    });
    return;
  }
  Jm_(t);
}
var ef_ = L({
  "request-glass-changes-tab.js"() {
    "use strict";

    E(), bi(), Bm();
  }
});
function rMt(t) {
  const e = t.reconnectionProperties;
  if (e?.ownerId !== $yc) return;
  const n = e.data;
  return typeof n != "object" || n === null || !("persistenceId" in n) || typeof n.persistenceId != "string" ? void 0 : n.persistenceId.trim() || void 0;
}
function D8C(t) {
  return t.attachPersistentProcess !== void 0 || t.reconnectionProperties !== void 0 || t.hideFromUser === !0 || t.isFeatureTerminal === !0 || t.isTransient === !0 || t.customPtyImplementation !== void 0 || t.isExtensionOwnedTerminal === !0 ? t : {
    ...t,
    reconnectionProperties: {
      ownerId: $yc,
      data: {
        persistenceId: xi()
      }
    }
  };
}
function N8C(t, e) {
  return e.terminalPersistenceId ? t.find(n => !n.isDisposed && rMt(n) === e.terminalPersistenceId) : typeof e.terminalId == "number" ? t.find(n => !n.isDisposed && n.instanceId === e.terminalId) : void 0;
}
function L8C(t, e) {
  return e.terminalPersistenceId ? e.terminalPersistenceId === rMt(t) : e.terminalId === t.instanceId;
}
var $yc,
  Hyc = L({
    "glass-local-terminal-persistence.js"() {
      "use strict";

      E(), ta(), $yc = "glass-local-terminal";
    }
  }),
  Wyc,
  O8C = L({
    "internal-key-classifier.js"() {
      "use strict";

      E(), Eyt(), Ri(), t8t(), Wyc = class YM {
        static shouldSkipTerminal(e, n) {
          return n && !vr && e.altKey || oRe.getTabFocusMode() && e.key === "Tab" || La && e.altKey && e.key === "F4" && !e.ctrlKey || !jte.clipboard.readText && e.key === "v" && e.ctrlKey;
        }
        static handles(e, n) {
          return YM._classify(e, n) !== 0;
        }
        static shouldPreventDefault(e, n) {
          const i = YM._classify(e, n);
          return i === 3 ? !0 : i === 0 || i === 2 ? !1 : !e.options.screenReaderMode || n.altKey || n.ctrlKey;
        }
        static _classify(e, n) {
          return YM._isMacSelectAll(n) ? 2 : YM._isForcedPreventDefault(e, n) ? 3 : YM._isNavigationKey(n) || YM._isEditingKey(n) || YM._isFunctionKey(n) || YM._isPlainTextInput(n) || YM._isCtrlInput(n) || YM._isAltInput(e, n) ? 1 : 0;
        }
        static _matchesKey(e, n, i) {
          return e.key === n || i !== void 0 && e.keyCode === i;
        }
        static _matchesAnyKey(e, n, i = []) {
          return n.includes(e.key) || i.includes(e.keyCode);
        }
        static _isLetterKey(e) {
          return /^[a-z]$/i.test(e.key) || e.keyCode >= 65 && e.keyCode <= 90;
        }
        static _isFunctionKey(e) {
          return /^F\d{1,2}$/.test(e.key) || e.keyCode >= 112 && e.keyCode <= 123;
        }
        static _isSingleCharKey(e) {
          return !!e.key && e.key.length === 1;
        }
        static _isShiftTab(e) {
          return YM._matchesKey(e, "Tab", 9) && e.shiftKey;
        }
        static _isShiftPageNav(e) {
          return e.shiftKey && YM._matchesAnyKey(e, ["PageUp", "PageDown"], [33, 34]);
        }
        static _isMacSelectAll(e) {
          return vr && e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey && (YM._matchesKey(e, "a", 65) || YM._matchesKey(e, "A", 65));
        }
        static _isForcedPreventDefault(e, n) {
          return YM._isShiftTab(n) || YM._isShiftPageNav(n) || YM._matchesKey(n, "Tab", 9) || YM._matchesKey(n, "Enter", 13) || YM._matchesAnyKey(n, ["Escape", "Esc"], [27]) ? !0 : (!vr || !!e.options.macOptionIsMeta) && n.altKey && !n.metaKey && n.key === "Dead" && n.code.startsWith("Key");
        }
        static _isNavigationKey(e) {
          return YM._matchesAnyKey(e, ["UIKeyInputUpArrow", "UIKeyInputLeftArrow", "UIKeyInputRightArrow", "UIKeyInputDownArrow"]) || !e.metaKey && YM._matchesAnyKey(e, ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"], [37, 39, 38, 40]) ? !0 : YM._matchesAnyKey(e, ["Home", "End", "PageUp", "PageDown"], [36, 35, 33, 34]);
        }
        static _isEditingKey(e) {
          return YM._matchesKey(e, "Backspace", 8) || YM._matchesKey(e, "Delete", 46) ? !0 : YM._matchesKey(e, "Insert", 45) && !e.shiftKey && !e.ctrlKey;
        }
        static _isPlainTextInput(e) {
          return !e.ctrlKey && !e.altKey && !e.metaKey && YM._isSingleCharKey(e);
        }
        static _isCtrlInput(e) {
          return !e.ctrlKey || e.altKey || e.metaKey ? !1 : !e.shiftKey && (YM._isLetterKey(e) || YM._matchesKey(e, " ", 32) || YM._matchesAnyKey(e, ["3", "4", "5", "6", "7", "8"], [51, 52, 53, 54, 55, 56]) || YM._matchesAnyKey(e, ["[", "\\", "]"], [219, 220, 221])) ? !0 : e.key === "_" || e.key === "@";
        }
        static _isAltInput(e, n) {
          return vr && !e.options.macOptionIsMeta || !n.altKey || n.metaKey ? !1 : YM._isSingleCharKey(n) || n.key === "Dead" && n.code.startsWith("Key");
        }
      };
    }
  });
function F8C(t) {
  return t instanceof Gyc;
}
var Gyc,
  tf_ = L({
    "glass-terminal-instance.js"() {
      "use strict";

      E(), iT(), gDn(), c4n(), fu(), Hyc(), O8C(), Gyc = class extends gU {
        _registerLayoutSettingsInvalidators() {
          this._register(this._storageService.onDidChangeValue(qo.APPLICATION, q8i, this._store)(() => {
            this._invalidateLayoutSettings();
          }));
        }
        get shouldPersist() {
          return rMt(this) === void 0 ? super.shouldPersist : this._terminalConfigurationService.config.enablePersistentSessions && this.shellLaunchConfig.isTransient !== !0 && this.persistentProcessId !== void 0;
        }
        _isGlassCommand(t) {
          return t.startsWith("glass.");
        }
        wouldConsumeKeyboardEvent(t) {
          return this._isExiting ? !1 : this._wouldConsumeKeyboardEvent(t);
        }
        _wouldConsumeKeyboardEvent(t) {
          const e = new tv(t),
            n = this._keybindingService.softDispatch(e, e.target),
            i = n.kind === 1 && this._terminalConfigurationService.config.allowChords && t.key !== "Escape";
          if (this._keybindingService.inChordMode || i || n.kind === 2 && n.commandId && this._terminalConfigurationService.shouldSkipTerminalCommand(n.commandId) && !this._terminalConfigurationService.config.sendKeybindingsToShell) return !1;
          const r = this._terminalConfigurationService.config.allowMnemonics;
          if (Wyc.shouldSkipTerminal(t, r)) return !1;
          const {
            xterm: s
          } = this;
          return s ? Wyc.handles(s.raw, t) : !1;
        }
      };
    }
  }),
  lht,
  Z4s,
  rnn = L({
    "glass-keybinding-consumer-service.js"() {
      "use strict";

      E(), gEe(), _I(), Ve(), s0(), ug(), Un(), kt(), SDe(), Sd(), Av(), l_(), tf_(), ax(), lht = Qn("glassKeybindingConsumerService"), Z4s = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._workspaceContextService = t, this._terminalService = e, this._keybindingService = n, this._contextKeyService = i, this._routerService = r, this._environmentService = s, this._isDisposed = !1, this._dispatchContextOverrides = new Map(), this._dispatchContextServices = new WeakMap(), this._workspaceId = this._workspaceContextService.getWorkspace().id, this._agentWorkspaceContextKeyService = this._contextKeyService.createOverlay([[BA.key, !0], [zDi.key, !0], [CDn.key, !1]]), this._environmentService.isGlass && (this._register(this._routerService.registerConsumer(this._workspaceId, this)), this._workspaceId !== eI.id && this._register(this._keybindingService.onDidDispatchKeybinding(o => {
            this._routerService.reportEventDispatch(o.commandId, "agent");
          })));
        }
        setContext(t, e) {
          const n = this._dispatchContextOverrides.get(t);
          Object.is(n, e) || (this._dispatchContextOverrides.set(t, e), this._dispatchContextServices = new WeakMap(), this._routerService.reportContextKeyChange());
        }
        deleteContext(t) {
          this._dispatchContextOverrides.has(t) && (this._dispatchContextOverrides.delete(t), this._dispatchContextServices = new WeakMap(), this._routerService.reportContextKeyChange());
        }
        dispatchEvent({
          event: t,
          target: e,
          rootDispatchContextOverrides: n
        }) {
          if (this._isDisposed) return "unhandled";
          const i = this._getDispatchContextService(n),
            r = this._shouldYieldGlassKeybindingToTerminal(t, i);
          return this._keybindingService.mightDispatch(t) && this._keybindingService.dispatchEventWithContext(t, i.getContext(e)) ? "glass" : r ? "terminal" : "unhandled";
        }
        contextMatchesRules(t, e) {
          return this._isDisposed ? !1 : this._getDispatchContextService(e).contextMatchesRules(t);
        }
        getCommandTitle(t, e) {
          if (this._isDisposed) return t.title;
          const n = this._getDispatchContextService(e);
          for (const i of t.dynamicTitle) if (!i.when || n.contextMatchesRules(i.when)) return i.title;
          return t.title;
        }
        _shouldYieldGlassKeybindingToTerminal(t, e) {
          if (e.getContextKeyValue(cf.key) !== Ot.Terminal) return !1;
          const n = this._terminalService.activeInstance;
          return !n?.hasFocus || !F8C(n) ? !1 : n.wouldConsumeKeyboardEvent(t.browserEvent);
        }
        _getDispatchContextService(t) {
          const e = this._dispatchContextServices.get(t);
          if (e !== void 0) return e;
          let n = this._agentWorkspaceContextKeyService;
          return t.size > 0 && (n = n.createOverlay(t)), this._dispatchContextOverrides.size > 0 && (n = n.createOverlay(this._dispatchContextOverrides)), this._dispatchContextServices.set(t, n), n;
        }
        dispose() {
          this._isDisposed = !0, super.dispose();
        }
      }, Z4s = Ae([F(0, J_), F(1, dre), F(2, Pye), F(3, QD), F(4, fC), F(5, jC)], Z4s), Cn(lht, Z4s, 0);
    }
  });
import { c as B8C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as U8C, useEffect as nf_, useRef as j8C } from "./react-runtime/react/esm-index-production.js";
import { jsx as G2, jsxs as d3e, Fragment as JYe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $8C(t) {
  return t ? of_ : sf_;
}
function H8C(t) {
  const e = B8C(52),
    {
      visible: n,
      isTopActionableTray: i,
      phase: r,
      conflictChoice: s,
      onConflictChoiceChange: o,
      onCancel: a
    } = t,
    l = i === void 0 ? !0 : i,
    c = j8C(null),
    u = U8C(TYe);
  let d, h;
  if (e[0] !== t) {
    const K = {
      className: "glass-1yl5bsf glass-1wd3ewq"
    };
    let G;
    e[3] === Symbol.for("react.memo_cache_sentinel") ? (G = {
      className: "glass-78zum5 glass-dt5ytf glass-137clkk"
    }, e[3] = G) : G = e[3], d = G, h = Y8C(t, K), e[0] = t, e[1] = d, e[2] = h;
  } else d = e[1], h = e[2];
  const p = h,
    f = t.onMoveToCloud !== void 0;
  let g;
  e[4] !== t || e[5] !== f ? (g = if_({
    ...t,
    moveToCloudOffered: f
  }), e[4] = t, e[5] = f, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== t.showCloudConflictOption ? (b = $8C(t.showCloudConflictOption), e[7] = t.showCloudConflictOption, e[8] = b) : b = e[8];
  const y = b;
  let S;
  e[9] !== y || e[10] !== o ? (S = K => {
    const G = y.find(Y => Y.id === K)?.id;
    G !== void 0 && o(G);
  }, e[9] = y, e[10] = o, e[11] = S) : S = e[11];
  const k = S;
  let w, T;
  e[12] !== l || e[13] !== n ? (w = () => {
    if (!n || !l) return;
    const K = H1(() => {
      const G = c.current;
      G && G.focus();
    }, void 0, window);
    return () => {
      K.dispose();
    };
  }, T = [n, l], e[12] = l, e[13] = n, e[14] = w, e[15] = T) : (w = e[14], T = e[15]), nf_(w, T);
  let I, A;
  e[16] !== s || e[17] !== y || e[18] !== l || e[19] !== o || e[20] !== u || e[21] !== r || e[22] !== n ? (I = () => {
    if (r !== "conflict" || !n || !l || u) return;
    const K = G => {
      if (G.metaKey || G.ctrlKey || G.altKey) return;
      const Y = G.target;
      if (!(Y instanceof HTMLElement && (Y.tagName === "INPUT" || Y.tagName === "TEXTAREA" || Y.isContentEditable))) {
        if (G.key === "ArrowDown" || G.key === "ArrowUp") {
          G.preventDefault();
          const Q = y.findIndex(te => te.id === s),
            X = G.key === "ArrowDown" ? 1 : -1,
            ee = (Q + X + y.length) % y.length;
          o(y[ee].id);
          return;
        }
        if (G.key.length === 1) {
          const Q = G.key.toUpperCase().charCodeAt(0) - 65;
          Q >= 0 && Q < y.length && (G.preventDefault(), o(y[Q].id));
        }
      }
    };
    return window.addEventListener("keydown", K, {
      capture: !0
    }), () => {
      window.removeEventListener("keydown", K, {
        capture: !0
      });
    };
  }, A = [r, n, l, u, s, y, o], e[16] = s, e[17] = y, e[18] = l, e[19] = o, e[20] = u, e[21] = r, e[22] = n, e[23] = I, e[24] = A) : (I = e[23], A = e[24]), nf_(I, A);
  const P = t.motion,
    M = t.placement;
  let N;
  e[25] !== _ ? (N = G2(gi.HeaderTitle, {
    children: _
  }), e[25] = _, e[26] = N) : N = e[26];
  let O;
  e[27] !== p ? (O = p ? G2(gi.HeaderDescription, {
    children: p
  }) : null, e[27] = p, e[28] = O) : O = e[28];
  let U;
  e[29] !== N || e[30] !== O ? (U = d3e(gi.HeaderContent, {
    children: [N, O]
  }), e[29] = N, e[30] = O, e[31] = U) : U = e[31];
  let j;
  e[32] !== a ? (j = G2(gi.HeaderTrailing, {
    children: G2(gi.HeaderCloseButton, {
      "aria-label": "Dismiss",
      onClick: a
    })
  }), e[32] = a, e[33] = j) : j = e[33];
  let $;
  e[34] !== U || e[35] !== j ? ($ = d3e(gi.Header, {
    children: [U, j]
  }), e[34] = U, e[35] = j, e[36] = $) : $ = e[36];
  let H;
  e[37] !== y || e[38] !== k || e[39] !== d || e[40] !== r || e[41] !== t.conflictChoice ? (H = r === "conflict" ? G2(gi.Body, {
    children: G2("div", {
      className: d.className,
      style: d.style,
      children: y.map((K, G) => G2(gi.Option, {
        description: K.description,
        id: K.id,
        index: G,
        label: K.label,
        labelStyle: "letter",
        onSelect: k,
        selected: t.conflictChoice === K.id
      }, K.id))
    })
  }) : null, e[37] = y, e[38] = k, e[39] = d, e[40] = r, e[41] = t.conflictChoice, e[42] = H) : H = e[42];
  let W;
  e[43] !== t ? (W = X8C(t), e[43] = t, e[44] = W) : W = e[44];
  let z;
  return e[45] !== t.motion || e[46] !== t.placement || e[47] !== $ || e[48] !== H || e[49] !== W || e[50] !== n ? (z = d3e(gi.Root, {
    ref: c,
    className: "ui-branch-mismatch-tray",
    motion: P,
    placement: M,
    rootStyle: zUi.base,
    tabIndex: -1,
    visible: n,
    children: [$, H, W]
  }), e[45] = t.motion, e[46] = t.placement, e[47] = $, e[48] = H, e[49] = W, e[50] = n, e[51] = z) : z = e[51], z;
}
function W8C(t) {
  const e = t.split(VUi);
  if (e.length < 3) return null;
  const n = e.at(-1);
  if (!n) return null;
  let i = null;
  for (let r = 1; r <= e.length - 2; r += 1) {
    const s = `${e.slice(0, r).join(VUi)}${VUi}${Vyc}${VUi}${n}`;
    if (s.length > e9s) break;
    i = s;
  }
  return i;
}
function G8C(t) {
  const e = t.slice(t.length - (e9s - zyc - 1));
  return `${t.slice(0, zyc)}${Vyc}${e}`;
}
function qyc(t) {
  return t.length <= e9s ? t : W8C(t) ?? G8C(t);
}
function J4s(t, e) {
  return e ? t : qyc(t);
}
function q8C(t) {
  return t.onMoveToCloud !== void 0 && t.agentBranchExistsLocally !== !1 && (t.phase === "decision" || t.phase === "checking-out");
}
function if_({
  agentBranch: t,
  agentBranchExistsLocally: e,
  moveToCloudOffered: n,
  phase: i,
  repoLabel: r,
  title: s
}) {
  switch (i) {
    case "conflict":
      return s ?? (r ? `Uncommitted changes in ${r}` : "Uncommitted changes");
    case "checking-out":
    case "decision":
      {
        if (s !== void 0) return s;
        if (n && e !== !1) return "Starting a New Task";
        const o = qyc(t);
        return r ? `Checkout ${o} in ${r}?` : `Checkout ${o}?`;
      }
  }
}
function z8C(t, e, n) {
  switch (t) {
    case "stash":
      return n ? `Stashing changes in ${n}` : "Stashing changes";
    case "commit":
      return n ? `Committing changes in ${n}` : "Committing changes";
    case "discard":
      return n ? `Discarding changes in ${n}` : "Discarding changes";
    case "checkout":
      {
        const i = qyc(e);
        return n ? `Switching to ${i} in ${n}` : `Switching to ${i}`;
      }
  }
}
function V8C(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function rf_(t, e, n, i, r) {
  if (typeof t != "string") return t;
  const s = [...new Set([e, n].filter(l => l.length > 0))].sort((l, c) => c.length - l.length);
  if (s.length === 0) return t;
  const o = new RegExp(`(${s.map(V8C).join("|")})`, "g"),
    a = new Map();
  return t.split(o).map(l => {
    if (!s.includes(l)) return l;
    const c = a.get(l) ?? 0;
    a.set(l, c + 1);
    const u = c === 0 ? `pill-${l}` : `pill-${l}-${c}`;
    return G2("span", {
      className: i.className,
      style: i.style,
      children: J4s(l, r)
    }, u);
  });
}
function K8C(t) {
  const {
    currentBranch: e,
    agentBranch: n,
    repoLabel: i
  } = t;
  return q8C(t) ? i ? `In ${i}, you're on ${e}. Switch to ${n} for this agent or run in cloud to work in parallel.` : `You're on ${e}. Switch to ${n} for this agent or run in cloud to work in parallel.` : i ? `In ${i}, you're on ${e}. Switch to ${n} for this agent, or stay on the current branch.` : "";
}
function Y8C(t, e) {
  switch (t.phase) {
    case "conflict":
      return t.description !== void 0 ? t.description : t.repoLabel ? d3e(JYe, {
        children: ["You have uncommitted changes in ", t.repoLabel, " before switching to", " ", J4s(t.agentBranch, t.showFullBranchNamesInDescription), ". How would you like to handle them?"]
      }) : G2(JYe, {
        children: "You have uncommitted changes on your current branch. How would you like to handle them before switching?"
      });
    case "decision":
    case "checking-out":
      {
        if (t.description !== void 0) return rf_(t.description, t.currentBranch, t.agentBranch, e, t.showFullBranchNamesInDescription);
        if (t.agentBranchExistsLocally === !1) return d3e(JYe, {
          children: [t.repoLabel ? d3e(JYe, {
            children: ["In ", t.repoLabel, ", this agent was working on "]
          }) : G2(JYe, {
            children: "This agent was working on "
          }), G2("span", {
            className: e.className,
            style: e.style,
            children: J4s(t.agentBranch, t.showFullBranchNamesInDescription)
          }), ", but that branch is not available locally. Make sure you've pulled the latest changes to switch to it."]
        });
        const n = K8C(t);
        return n.length > 0 ? rf_(n, t.currentBranch, t.agentBranch, e, t.showFullBranchNamesInDescription) : d3e(JYe, {
          children: ["Switch to this agent's working branch to continue, or stay on your current", " ", G2("span", {
            className: e.className,
            style: e.style,
            children: J4s(t.currentBranch, t.showFullBranchNamesInDescription)
          }), " ", "branch."]
        });
      }
  }
}
function X8C(t) {
  const {
    phase: e,
    agentBranch: n,
    agentBranchExistsLocally: i = !0,
    onCheckout: r,
    onUseCurrentBranch: s,
    onDontAskAgain: o,
    onConflictSubmit: a,
    onConflictCancel: l,
    useCurrentBranchKbs: c,
    checkoutKbs: u,
    cancelKbs: d,
    viewChangesKbs: h,
    switchIsPrimary: p = !1
  } = t;
  switch (e) {
    case "conflict":
      {
        const f = t.onViewUncommittedChanges,
          g = f ? [{
            label: "View Changes",
            onSelect: f
          }, {
            label: "Cancel",
            onSelect: l
          }] : [{
            label: "Cancel",
            onSelect: l
          }];
        return t.showCloudConflictOption === !0 ? G2(gi.Footer, {
          overflowItems: [{
            label: "Cancel",
            onSelect: l
          }],
          primaryAction: d3e(JYe, {
            children: [f ? G2(Fn, {
              onClick: f,
              variant: "secondary",
              children: "View Changes"
            }, "view-changes") : null, G2(Fn, {
              onClick: a,
              variant: "primary",
              children: "Continue"
            }, "continue")]
          }),
          tertiaryAction: G2(Fn, {
            onClick: l,
            rootStyle: zUi.flushLeadingTextButton,
            variant: "text",
            children: "Cancel"
          })
        }) : G2(gi.Footer, {
          overflowItems: g,
          primaryAction: G2(Fn, {
            kbs: c,
            onClick: a,
            variant: "primary",
            children: "Continue"
          }),
          secondaryAction: f ? d3e(JYe, {
            children: [G2(Fn, {
              kbs: d,
              onClick: l,
              children: "Cancel"
            }), G2(Fn, {
              kbs: h,
              onClick: f,
              variant: "secondary",
              children: "View Changes"
            })]
          }) : G2(Fn, {
            kbs: d,
            onClick: l,
            children: "Cancel"
          })
        });
      }
    case "checking-out":
      return G2(gi.Footer, {
        primaryAction: d3e(Fn, {
          disabled: !0,
          onClick: r,
          variant: p ? "primary" : "ghost",
          children: [G2("span", {
            children: z8C("checkout", n, t.repoLabel)
          }), G2("span", {
            children: G2(CB, {
              indeterminate: !0,
              size: "sm"
            })
          })]
        })
      });
    case "decision":
      {
        if (t.onMoveToCloud !== void 0 && i) return G2(gi.Footer, {
          overflowItems: [{
            label: "Stay on Current Branch",
            onSelect: s
          }],
          primaryAction: d3e(JYe, {
            children: [G2(Fn, {
              onClick: t.onMoveToCloud,
              variant: "secondary",
              children: "Run in Cloud"
            }, "cloud"), G2(Fn, {
              onClick: r,
              variant: "primary",
              children: "Checkout"
            }, "checkout")]
          }),
          tertiaryAction: G2(Fn, {
            onClick: s,
            rootStyle: zUi.flushLeadingTextButton,
            variant: "text",
            children: "Stay on Current Branch"
          })
        });
        const f = o != null && G2(Fn, {
            onClick: o,
            rootStyle: zUi.dontAskAgainButton,
            variant: "text",
            children: "Don't ask again"
          }),
          g = i ? d3e(JYe, {
            children: [G2(Fn, {
              kbs: c,
              onClick: s,
              children: "Stay on Current Branch"
            }, "stay"), G2(Fn, {
              kbs: u,
              onClick: r,
              variant: "primary",
              children: "Checkout"
            }, "checkout")]
          }) : G2(Fn, {
            kbs: c,
            onClick: s,
            variant: "primary",
            children: "Continue"
          });
        return G2(gi.Footer, {
          overflowItem: o != null ? {
            label: "Don't ask again",
            onSelect: o
          } : void 0,
          primaryAction: g,
          tertiaryAction: f
        });
      }
  }
}
var zUi,
  sf_,
  of_,
  e9s,
  zyc,
  VUi,
  Vyc,
  Q8C = L({
    "branch-mismatch-tray-view.react.js"() {
      "use strict";

      E(), Rt(), CR(), Ddt(), zUi = {
        base: {
          k1ekBW: "glass-fekmg9",
          kIyJzY: "glass-neo3ci",
          kAMwcw: "glass-18dzw4d",
          $$css: !0
        },
        dontAskAgainButton: {
          kEafiO: "glass-972fbf",
          ke9TFa: "glass-10w94by",
          kt9PQ7: "glass-1qhh985",
          k2ei4v: "glass-14e42zd",
          kPef9Z: "glass-1ejq31n",
          k8ry5P: "glass-18oe1m7",
          kfdmCh: "glass-1sy0etr",
          kVhnKS: "glass-stzfhl",
          $$css: !0
        },
        flushLeadingTextButton: {
          keTefX: "glass-wtk18v",
          $$css: !0
        }
      }, sf_ = [{
        id: "commit",
        label: "Commit changes",
        description: "Create a checkpoint commit with your current changes"
      }, {
        id: "stash",
        label: "Stash changes",
        description: "Save your changes to a stash and restore them later"
      }, {
        id: "discard",
        label: "Discard changes",
        description: "Delete your current uncommitted changes before switching"
      }], of_ = [{
        id: "cloud",
        label: "Continue in cloud and leave changes on this branch undisturbed"
      }, {
        id: "commit",
        label: "Commit current changes to checkpoint"
      }, {
        id: "stash",
        label: "Stash and save your changes so you can restore them later"
      }, {
        id: "discard",
        label: "Discard your current uncommitted changes"
      }], e9s = 25, zyc = 10, VUi = "/", Vyc = "\u2026";
    }
  });
import { c as Z8C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as J8C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eXe(t) {
  const e = Z8C(15);
  let n, i, r, s;
  e[0] !== t ? ({
    iconOnly: n,
    rootStyle: s,
    labelStyle: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o;
  e[5] !== i ? (o = [t9s.label, i], e[5] = i, e[6] = o) : o = e[6];
  const a = n ? t9s.iconOnly : null;
  let l;
  e[7] !== s || e[8] !== a ? (l = [t9s.chrome, a, s], e[7] = s, e[8] = a, e[9] = l) : l = e[9];
  let c;
  return e[10] !== n || e[11] !== r || e[12] !== o || e[13] !== l ? (c = J8C(DD, {
    ...r,
    emphasis: "border",
    iconOnly: n,
    labelStyle: o,
    rootStyle: l
  }), e[10] = n, e[11] = r, e[12] = o, e[13] = l, e[14] = c) : c = e[14], c;
}
var t9s,
  tXe = L({
    "agent-header-pill.react.js"() {
      "use strict";

      E(), Rt(), t9s = {
        chrome: {
          kZKoxP: "glass-1th6cxs",
          kLKAdn: "glass-exx8yu",
          kGO01o: "glass-18d9i69",
          kWkggS: "glass-1va4qhv",
          $$css: !0
        },
        iconOnly: {
          kzqmXN: "glass-16w9d4f",
          k7Eaqz: "glass-1xtzc7q",
          kZKoxP: "glass-1th6cxs",
          kAzted: "glass-pwgvza",
          $$css: !0
        },
        label: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-11twubx",
          $$css: !0
        }
      };
    }
  });
import { c as eUC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Kyc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tUC({
  label: t,
  loadingLabel: e,
  loadingProgressLabel: n
}) {
  return n !== void 0 ? n : typeof e == "string" ? e : typeof t == "string" ? t : "Loading";
}
function qF(t) {
  const e = eUC(25);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    children: n,
    className: i,
    loading: s,
    loadingLabel: o,
    loadingProgressLabel: a,
    replaceIconWhenLoading: c,
    icon: r,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = s === !0,
    d = u && o !== void 0 ? o : n;
  let h;
  e[9] !== n || e[10] !== u || e[11] !== o || e[12] !== a || e[13] !== c ? (h = u ? Kyc("span", {
    ...{
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-1xr3403"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-j3b58b"
      }
    }[(c === !0) << 0],
    children: u ? Kyc(Ig, {
      "aria-label": tUC({
        label: n,
        loadingLabel: o,
        loadingProgressLabel: a
      }),
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    }) : null
  }) : null, e[9] = n, e[10] = u, e[11] = o, e[12] = a, e[13] = c, e[14] = h) : h = e[14];
  const p = h,
    f = u || void 0;
  let g;
  e[15] !== i ? (g = pi("agent-panel-composer-pill", i), e[15] = i, e[16] = g) : g = e[16];
  const _ = l.disabled === !0 || u || void 0,
    b = u && c === !0 ? void 0 : r;
  let y;
  return e[17] !== d || e[18] !== p || e[19] !== l || e[20] !== f || e[21] !== g || e[22] !== _ || e[23] !== b ? (y = Kyc(eXe, {
    ...l,
    "aria-busy": f,
    className: g,
    "data-disabled": _,
    icon: b,
    leadingContent: p,
    variant: "ghost",
    children: d
  }), e[17] = d, e[18] = p, e[19] = l, e[20] = f, e[21] = g, e[22] = _, e[23] = b, e[24] = y) : y = e[24], y;
}
var bre = L({
  "composer-pill.react.js"() {
    "use strict";

    E(), Rt(), tXe();
  }
});
import { c as n9s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as nUC, useEffect as iUC, useRef as rUC, useState as af_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as C7e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sUC(t) {
  switch (t) {
    case "stash":
      return D("glass.agentPanel.branchMismatch.stashing", "Stashing...");
    case "commit":
      return D("glass.agentPanel.branchMismatch.committing", "Committing...");
    case "discard":
      return D("glass.agentPanel.branchMismatch.discarding", "Discarding...");
    case "checkout":
      return D("glass.agentPanel.branchMismatch.switching", "Checking Out...");
  }
}
function oUC(t) {
  const e = n9s(25),
    {
      agentBranch: n,
      checkoutInProgressOperation: i,
      onCheckout: r
    } = t,
    s = i !== null;
  let o;
  e[0] !== i || e[1] !== s ? (o = s ? sUC(i) : D("glass.agentPanel.branchMismatch.checkout", "Checkout Branch"), e[0] = i, e[1] = s, e[2] = o) : o = e[2];
  const a = o;
  let l, c, u;
  e[3] !== n ? (u = n.trim(), l = qF, c = u.length === 0 ? void 0 : D("glass.agentPanel.branchMismatch.checkoutAria", "Checkout {0}", u), e[3] = n, e[4] = l, e[5] = c, e[6] = u) : (l = e[4], c = e[5], u = e[6]);
  const d = s ? void 0 : r;
  let h;
  e[7] !== l || e[8] !== s || e[9] !== a || e[10] !== c || e[11] !== d ? (h = C7e(l, {
    "aria-label": c,
    className: "agent-panel-checkout-branch-pill",
    loading: s,
    loadingProgressLabel: a,
    onClick: d,
    children: a
  }), e[7] = l, e[8] = s, e[9] = a, e[10] = c, e[11] = d, e[12] = h) : h = e[12];
  const p = h;
  if (u.length === 0) return p;
  if (s) {
    let _;
    e[13] !== u ? (_ = C7e(to, {
      title: u
    }), e[13] = u, e[14] = _) : _ = e[14];
    let b;
    e[15] !== p ? (b = C7e("span", {
      className: "glass-3nfvp2",
      children: p
    }), e[15] = p, e[16] = b) : b = e[16];
    let y;
    return e[17] !== _ || e[18] !== b ? (y = C7e(Cs, {
      content: _,
      placement: "top",
      children: b
    }), e[17] = _, e[18] = b, e[19] = y) : y = e[19], y;
  }
  let f;
  e[20] !== u ? (f = C7e(to, {
    title: u
  }), e[20] = u, e[21] = f) : f = e[21];
  let g;
  return e[22] !== p || e[23] !== f ? (g = C7e(Cs, {
    content: f,
    placement: "top",
    children: p
  }), e[22] = p, e[23] = f, e[24] = g) : g = e[24], g;
}