function LiT(t) {
  const e = MiT(89),
    {
      composerDataHandle: n,
      modelConfigService: i,
      reactiveStorageService: r,
      storageService: s,
      isPickerOpen: o
    } = t,
    a = o === void 0 ? !1 : o,
    l = Qe(Vu),
    c = Irc(l),
    u = JBe();
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    isRestrictedModelPicker: !1
  }, e[0] = d) : d = e[0];
  const {
      presentation: h
    } = q5i(d),
    p = _l("model_picker_max_badge"),
    f = yb("model_picker_hover_options", a);
  let g;
  e[1] !== i ? (g = Fe => Fe ? {
    catalogVersion: Fe.availableModelsCatalogRevision(),
    privateInferenceCatalog: i?.getPrivateInferenceCatalog(),
    persistedDisplayConfiguration: Fe.applicationUserPersistentStorage.modelPickerDisplayConfiguration,
    hasAcceptedMaxModeConfirmation: Fe.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation
  } : {
    catalogVersion: -1,
    persistedDisplayConfiguration: void 0
  }, e[1] = i, e[2] = g) : g = e[2];
  const _ = zl(r, g);
  let b;
  e: {
    if (!s) {
      b = void 0;
      break e;
    }
    let Fe;
    e[3] !== s ? (Fe = tp(s, "planExecUseChatModel"), e[3] = s, e[4] = Fe) : Fe = e[4], b = Fe;
  }
  const y = b,
    S = NiT(y);
  let k, w;
  e[5] !== y ? (k = () => {
    const Fe = S.current;
    return Fe && Fe !== y && Fe.dispose(), S.current = y, () => {
      y?.dispose();
    };
  }, w = [y], e[5] = y, e[6] = k, e[7] = w) : (k = e[6], w = e[7]), DiT(k, w);
  let T;
  e: {
    if (!s) {
      T = !0;
      break e;
    }
    let Fe;
    e[8] !== s ? (Fe = Lh(s, "planExecUseChatModel") ?? !0, e[8] = s, e[9] = Fe) : Fe = e[9], T = Fe;
  }
  const I = T,
    A = zl(n, jiT),
    P = zl(r, UiT);
  let M;
  e[10] !== n?.data || e[11] !== i || e[12] !== r?.applicationUserPersistentStorage ? (M = () => {
    if (!i) return;
    const Fe = n?.data.modelConfig;
    if (Fe?.modelName || Fe?.selectedModels?.length) return i.fixupModelConfigForCurrentFlag(Fe);
    const we = r?.applicationUserPersistentStorage.aiSettings.modelConfig.composer ?? {
      modelName: "default",
      maxMode: !1
    };
    return i.fixupModelConfigForCurrentFlag(we);
  }, e[10] = n?.data, e[11] = i, e[12] = r?.applicationUserPersistentStorage, e[13] = M) : M = e[13];
  const N = M;
  let O;
  if (e[14] !== N || e[15] !== i) {
    e: {
      let Fe;
      e[17] === Symbol.for("react.memo_cache_sentinel") ? (Fe = {
        display: "Auto",
        trigger: "Auto"
      }, e[17] = Fe) : Fe = e[17];
      const we = Fe;
      if (!i) {
        O = we;
        break e;
      }
      const $e = N();
      if (!$e) {
        O = we;
        break e;
      }
      let Le,
        qe = [];
      if ($e.selectedModels && $e.selectedModels.length > 0) {
        const Je = $e.selectedModels[0];
        Le = Je.modelId, qe = Je.parameters ?? [];
      } else Le = $e.modelName ?? "default";
      if (Le === "default" || Le.toLowerCase() === "default") {
        O = we;
        break e;
      }
      const Ue = i.getAvailableDefaultModels(),
        Pe = Ue.find(Je => Je.name === Le),
        Oe = Pe ? I0n(Pe, qe, $e.maxMode) : void 0;
      O = {
        display: A0n({
          modelId: Le,
          parameters: qe
        }, Ue),
        trigger: Oe?.displayNameOutsidePicker ?? Oe?.displayName ?? Pe?.inputboxShortModelName ?? Pe?.clientDisplayName ?? Le
      };
    }
    e[14] = N, e[15] = i, e[16] = O;
  } else O = e[16];
  const U = O;
  let j;
  e: {
    if (!i || !r) {
      let we;
      e[18] === Symbol.for("react.memo_cache_sentinel") ? (we = {
        models: [],
        displayConfiguration: MRi
      }, e[18] = we) : we = e[18], j = we;
      break e;
    }
    let Fe;
    if (e[19] !== U.display || e[20] !== U.trigger || e[21] !== i || e[22] !== r.applicationUserPersistentStorage.aiSettings) {
      const we = i.getAvailableDefaultModels();
      let $e;
      e[24] !== i ? ($e = i.getModelPickerDisplayConfiguration(), e[24] = i, e[25] = $e) : $e = e[25];
      const Le = $e,
        qe = r.applicationUserPersistentStorage.aiSettings,
        Ue = qe.modelOverrideEnabled ?? [],
        Pe = qe.modelOverrideDisabled ?? [],
        Oe = $3n(we, Ue, Pe, !1),
        Je = Oe.find(BiT)?.namedModelSectionIndex ?? 0,
        it = `<span style="display: flex; align-items: baseline; width: 100%; min-width: 0; gap: 8px;"><span style="flex: 1; overflow: hidden; white-space: nowrap; min-width: 0; mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 15px), transparent 100%);">${U.display}</span><span class="ui-model-picker__display-name-hidden" style="flex-shrink: 0; color: var(--cursor-text-secondary)">Inherit</span></span>`;
      Fe = {
        models: [{
          name: YJ,
          defaultOn: !0,
          clientDisplayName: U.trigger,
          inputboxShortModelName: "Inherit",
          namedModelSectionIndex: Je,
          parameterDefinitions: [],
          tooltipData: {
            markdownContent: `**Inherit Agent Model**

Use the existing agent model to build the plan.`
          },
          variants: [{
            displayName: it,
            suppressNameOverflowFade: !0,
            displayNameOutsidePicker: U.trigger,
            parameterValues: [],
            isMaxMode: !1,
            isDefaultNonMaxConfig: !0
          }]
        }, ...Oe],
        displayConfiguration: Le
      }, e[19] = U.display, e[20] = U.trigger, e[21] = i, e[22] = r.applicationUserPersistentStorage.aiSettings, e[23] = Fe;
    } else Fe = e[23];
    j = Fe;
  }
  const {
    models: $,
    displayConfiguration: H
  } = j;
  let W;
  if (e[26] !== i || e[27] !== I) {
    e: {
      if (!i) {
        let $e;
        e[29] === Symbol.for("react.memo_cache_sentinel") ? ($e = [], e[29] = $e) : $e = e[29], W = $e;
        break e;
      }
      if (I) {
        let $e;
        e[30] === Symbol.for("react.memo_cache_sentinel") ? ($e = [{
          modelId: YJ,
          count: 1,
          parameters: []
        }], e[30] = $e) : $e = e[30], W = $e;
        break e;
      }
      const Fe = i.getModelConfig("plan-execution");
      if (Fe.selectedModels && Fe.selectedModels.length > 0) {
        W = jQt(Fe.selectedModels);
        break e;
      }
      if (Fe.modelName && Fe.modelName !== "default") {
        let $e;
        e[31] === Symbol.for("react.memo_cache_sentinel") ? ($e = [], e[31] = $e) : $e = e[31];
        let Le;
        e[32] !== Fe ? (Le = [{
          modelId: Fe.modelName,
          count: 1,
          parameters: $e
        }], e[32] = Fe, e[33] = Le) : Le = e[33], W = Le;
        break e;
      }
      let we;
      e[34] === Symbol.for("react.memo_cache_sentinel") ? (we = [{
        modelId: YJ,
        count: 1,
        parameters: []
      }], e[34] = we) : we = e[34], W = we;
    }
    e[26] = i, e[27] = I, e[28] = W;
  } else W = e[28];
  const z = W;
  let K;
  e: {
    if (!i || I) {
      K = !1;
      break e;
    }
    const Fe = i.getModelConfig("plan-execution");
    if (!$.find(FiT)) {
      K = !1;
      break e;
    }
    if (Fe.modelName === "default" || Fe.selectedModels?.[0]?.modelId === "default") {
      K = !0;
      break e;
    }
    K = !1;
  }
  const G = K;
  let Y;
  e: {
    if (!i) {
      Y = !1;
      break e;
    }
    if (I) {
      let we;
      e[35] !== N ? (we = N(), e[35] = N, e[36] = we) : we = e[36], Y = we?.maxMode ?? !1;
      break e;
    }
    let Fe;
    e[37] !== i ? (Fe = i.getModelConfig("plan-execution"), e[37] = i, e[38] = Fe) : Fe = e[38], Y = Fe.maxMode;
  }
  const Q = Y,
    X = p && Q;
  let ee;
  e[39] !== y ? (ee = Fe => {
    y && y.set(Fe, void 0, void 0);
  }, e[39] = y, e[40] = ee) : ee = e[40];
  const te = ee;
  let ie;
  e[41] !== i || e[42] !== te ? (ie = (Fe, we) => {
    if (!i) return;
    const $e = Fe[0];
    !$e || $e.modelId === YJ ? te(!0) : (te(!1), i.setModelConfig("plan-execution", {
      maxMode: we,
      selectedModels: $Qt(Fe)
    }));
  }, e[41] = i, e[42] = te, e[43] = ie) : ie = e[43];
  const re = ie;
  let se;
  e[44] !== Q || e[45] !== i || e[46] !== $ || e[47] !== te ? (se = Fe => {
    if (!i || Fe) return;
    const we = i.getModelConfig("plan-execution");
    if (!(we.modelName === "default" || we.selectedModels?.[0]?.modelId === "default")) return;
    const Le = $.find(OiT);
    Le ? (te(!1), i.setModelConfig("plan-execution", {
      maxMode: Q,
      selectedModels: [{
        modelId: Le.name,
        parameters: []
      }]
    })) : te(!0);
  }, e[44] = Q, e[45] = i, e[46] = $, e[47] = te, e[48] = se) : se = e[48];
  const oe = se;
  let le;
  e[49] !== i || e[50] !== I ? (le = Fe => {
    !i || I || i.setModelConfig("plan-execution", {
      maxMode: Fe
    });
  }, e[49] = i, e[50] = I, e[51] = le) : le = e[51];
  const ce = le;
  let ae;
  e[52] !== i ? (ae = (Fe, we) => {
    !i || Fe === YJ || i.setModelParameterPreferences(Fe, we);
  }, e[52] = i, e[53] = ae) : ae = e[53];
  const de = ae;
  let ue;
  e: {
    if (!i) {
      let Le;
      e[54] === Symbol.for("react.memo_cache_sentinel") ? (Le = {}, e[54] = Le) : Le = e[54], ue = Le;
      break e;
    }
    let Fe;
    e[55] !== i ? (Fe = i.getAllModelParameterPreferences(), e[55] = i, e[56] = Fe) : Fe = e[56];
    const we = Fe;
    let $e;
    if (e[57] !== we) {
      $e = {};
      for (const [Le, qe] of Object.entries(we)) Le !== YJ && ($e[Le] = qe?.parameters);
      e[57] = we, e[58] = $e;
    } else $e = e[58];
    ue = $e;
  }
  const pe = ue;
  let me;
  e[59] !== u ? (me = () => {
    u({
      openTab: "models"
    });
  }, e[59] = u, e[60] = me) : me = e[60];
  const fe = me;
  let be;
  e[61] !== i ? (be = Fe => {
    !i || Fe === YJ || i.clearModelParameterPreferences(Fe);
  }, e[61] = i, e[62] = be) : be = e[62];
  const ge = be,
    _e = !_.hasAcceptedMaxModeConfirmation;
  let Ee;
  e[63] !== r ? (Ee = () => {
    r?.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !0);
  }, e[63] = r, e[64] = Ee) : Ee = e[64];
  const ye = Ee,
    Te = Qe(eb);
  let Ce;
  e[65] !== Te ? (Ce = () => {
    Te.open("https://cursor.com/docs/models", {
      openExternal: !0
    });
  }, e[65] = Te, e[66] = Ce) : Ce = e[66];
  const De = Ce;
  if (!i || !r || !s) return;
  let Re;
  e[67] !== _e ? (Re = UQt({
    hideMaxToggle: !1,
    isLocalMode: Rl.localMode,
    isMaxModeRequired: !1,
    shouldConfirmMaxMode: _e
  }), e[67] = _e, e[68] = Re) : Re = e[68];
  let Me;
  return e[69] !== H || e[70] !== fe || e[71] !== oe || e[72] !== ge || e[73] !== ce || e[74] !== ye || e[75] !== de || e[76] !== re || e[77] !== De || e[78] !== G || e[79] !== Q || e[80] !== z || e[81] !== f || e[82] !== $ || e[83] !== h || e[84] !== pe || e[85] !== c || e[86] !== X || e[87] !== Re ? (Me = {
    models: $,
    initialSelections: z,
    initialAutoMode: G,
    initialMaxMode: Q,
    initialMultiModelMode: !1,
    onSelectionChange: re,
    onAutoModeChange: oe,
    onMaxModeChange: ce,
    onParameterPreferencesChange: de,
    savedModelParameters: pe,
    ...c,
    maxModelCount: fLi,
    onAddModels: fe,
    onClearParameterPreferences: ge,
    displayConfiguration: H,
    showMaxBadgeInTrigger: X,
    showModelOptionsOnHover: f,
    maxModeControlPolicy: Re,
    presentation: h,
    onMaxModeConfirmed: ye,
    onViewPricing: De
  }, e[69] = H, e[70] = fe, e[71] = oe, e[72] = ge, e[73] = ce, e[74] = ye, e[75] = de, e[76] = re, e[77] = De, e[78] = G, e[79] = Q, e[80] = z, e[81] = f, e[82] = $, e[83] = h, e[84] = pe, e[85] = c, e[86] = X, e[87] = Re, e[88] = Me) : Me = e[88], Me;
}
function OiT(t) {
  return t.name !== "default" && t.name !== YJ;
}
function FiT(t) {
  return t.name === "default";
}
function BiT(t) {
  return t.namedModelSectionIndex !== void 0;
}
function UiT(t) {
  return XR_(t?.applicationUserPersistentStorage.aiSettings.modelConfig.composer);
}
function jiT(t) {
  return XR_(t?.data.modelConfig);
}
var $iT = L({
  "use-plan-execution-model-picker.react.js"() {
    "use strict";

    E(), Rt(), ym(), wu(), Kle(), sKe(), k2n(), Bb(), fu(), z5i(), pu(), e7e(), Arc(), Yn(), zf();
  }
});
function QR_(t, e, n) {
  return IEs({
    uri: e,
    range: {
      selectionStartLineNumber: t.range.startLine,
      selectionStartColumn: t.range.startColumn,
      positionLineNumber: t.range.endLine,
      positionColumn: t.range.endColumn
    },
    text: t.fencedText,
    rawText: t.selectedText,
    uuid: xi(),
    labelName: n
  });
}
function HiT(t, e, n, i) {
  const r = QR_(e, n, i);
  CBe({
    composerEventService: t.composerEventService,
    cursorIgnoreService: t.cursorIgnoreService,
    composerHandle: t.composerHandle
  }, [r]);
}
var WiT = L({
  "planSelectionToChat.js"() {
    "use strict";

    E(), ta(), Zie();
  }
});
function yTc(t) {
  return t.kind !== Ot.AgentChat && t.kind !== Ot.SideChat ? void 0 : (typeof t.props.agentId == "string" ? t.props.agentId.trim() : "") || void 0;
}
function GiT(t) {
  return t.some(e => e.kind === Ot.AgentChat || e.kind === Ot.SideChat);
}
function qiT(t) {
  const e = t.isCandidateEligible ?? (r => !0),
    n = t.lastFocusedConversationAgentId,
    i = t.activeTabsInPaneOrder.some(r => yTc(r) === n);
  if (n !== void 0 && i && e(n)) return n;
  for (const r of t.activeTabsInPaneOrder) {
    if (r.kind !== Ot.AgentChat) continue;
    const s = yTc(r);
    if (s !== void 0 && e(s)) return s;
  }
  for (const r of t.activeTabsInPaneOrder) {
    if (r.kind !== Ot.SideChat) continue;
    const s = yTc(r);
    if (s !== void 0 && e(s)) return s;
  }
}
function ziT(t) {
  return t.messageTargetAgentId !== void 0 && t.messageTargetAgentId !== t.panelAgentId;
}
function ViT(t) {
  return !t.editorPanelFullscreen || !t.hasVisibleConversation ? t.projectCandidateId : t.fullscreenCandidateId;
}
function KiT(t) {
  if (!t.glassProjectsEnabled || !jf(t.panelHeader)) return;
  const e = t.projectPaneConversationTargetId?.trim();
  if (!(!e || e === t.panelHeader.id)) return e;
}
function YiT(t) {
  return STc({
    glassProjectsEnabled: t.glassProjectsEnabled,
    panelHeader: t.projectHeader,
    panelComposerId: t.projectComposerId,
    subagentFollowupsEnabled: !1,
    targetHeader: t.tileHeader
  });
}
function STc(t) {
  if (t.targetHeader.source === "draft") return !1;
  const e = lZv({
      expectedParentAgentIds: [t.panelHeader.id, t.panelComposerId ?? ""],
      header: t.targetHeader,
      isKnownSubagent: !0,
      parentAgentId: t.targetHeader.subagentParentId?.trim() || t.panelHeader.id,
      parentHeader: t.panelHeader
    }),
    n = cZv({
      context: e,
      glassProjectsEnabled: t.glassProjectsEnabled
    });
  return uZv({
    mode: n,
    gateEnabled: t.subagentFollowupsEnabled
  });
}
var ZR_ = L({
  "editor-panel-message-target.js"() {
    "use strict";

    E(), M6s(), l_(), Fb();
  }
});
function XiT(t) {
  return typeof t == "object" && t !== null && t.addChatSelection === !0;
}
var kTc,
  JR_,
  wTc,
  e2_,
  t2_,
  CTc = L({
    "markdown-formatting-keybindings.js"() {
      "use strict";

      E(), Oa(), hf(), s0(), A_(), ug(), ex(), Av(), l_(), kTc = ft.or(gni, is.focusInAny.negate()), JR_ = {
        weight: 1601,
        primary: dt.CtrlCmd | Xe.KeyL,
        when: ft.and(kTc, ft.or(cf.isEqualTo(Ot.File), cf.isEqualTo(Ot.Terminal), ft.and(D9e, dye.negate(), uW.negate(), ui.editorTextFocus.negate()), ft.and(ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.Pr)), XDi)))
      }, wTc = {
        addChatSelection: !0
      }, e2_ = [{
        weight: 650,
        primary: dt.CtrlCmd | Xe.KeyI,
        when: Qys.negate()
      }, {
        weight: 600,
        primary: dt.CtrlCmd | Xe.KeyL,
        when: ft.and(kTc, ft.or(FE, ft.and(cf.notEqualsTo(Ot.Browser), cf.notEqualsTo(Ot.Plan)))),
        args: wTc
      }], t2_ = {
        weight: 250,
        primary: dt.CtrlCmd | Xe.KeyB,
        when: Qys.negate()
      };
    }
  });
import { c as QiT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ZiT } from "./react-runtime/react/esm-index-production.js";
function JiT(t) {
  const e = QiT(29),
    {
      workspace: n,
      planEditorRef: i,
      planId: r,
      filename: s,
      isActive: o
    } = t,
    a = cre(),
    {
      inputComposer: l,
      messageTargetAgentReference: c,
      resolvedAgentReference: u
    } = _f(),
    d = ji(n, iu),
    h = Qe(Xb),
    p = ji(n, NE),
    f = ji(n, qKt),
    g = Qe(Jp),
    _ = Op(hot);
  let b;
  e[0] !== a || e[1] !== g ? (b = () => {
    const O = g.getActiveAgentId();
    if (O) {
      const U = ult(a, O, erT);
      if (U) return U;
    }
    return a.getEmptyStateDraft().composerDataHandle;
  }, e[0] = a, e[1] = g, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== h || e[4] !== p || e[5] !== s || e[6] !== y || e[7] !== l || e[8] !== c?.header || e[9] !== u.header.id || e[10] !== r || e[11] !== f ? (S = O => {
    if (!O.selectedText || !r) return;
    const U = y(),
      j = ziT({
        messageTargetAgentId: c?.header.id,
        panelAgentId: u.header.id
      }) ? l.composerHandle : U,
      $ = f.getVirtualUri(r).toJSON();
    HiT({
      composerEventService: h,
      cursorIgnoreService: p,
      composerHandle: j
    }, O, $, s);
  }, e[3] = h, e[4] = p, e[5] = s, e[6] = y, e[7] = l, e[8] = c?.header, e[9] = u.header.id, e[10] = r, e[11] = f, e[12] = S) : S = e[12];
  const k = S;
  let w;
  e[13] !== s || e[14] !== r || e[15] !== f ? (w = O => {
    if (!O.selectedText || !r) return;
    const U = f.getVirtualUri(r).toJSON();
    return QR_(O, U, s);
  }, e[13] = s, e[14] = r, e[15] = f, e[16] = w) : w = e[16];
  const T = w;
  let I;
  e[17] !== k ? (I = O => {
    k(O);
  }, e[17] = k, e[18] = I) : I = e[18];
  const A = I;
  let P, M;
  e[19] !== d || e[20] !== T || e[21] !== k || e[22] !== o || e[23] !== i ? (P = () => {
    const O = U => {
      if (!o) return;
      const j = vr ? U.metaKey : U.ctrlKey,
        $ = U.key === "l" || U.key === "L";
      if (!j || !$ || U.altKey) return;
      U.preventDefault(), U.stopPropagation();
      const H = U.shiftKey,
        W = i.current?.editor;
      if (!W?.view.hasFocus()) {
        if (H) {
          d.executeCommand(dIs);
          return;
        }
        d.executeCommand(`glass.${V6i}`, wTc);
        return;
      }
      const {
        from: z,
        to: K
      } = W.state.selection;
      if (z === K) {
        if (H) {
          d.executeCommand(dIs);
          return;
        }
        d.executeCommand(`glass.${V6i}`);
        return;
      }
      const G = hki(W, z, K);
      if (H) {
        const Y = T(G);
        d.executeCommand(dIs, Y ? {
          mentions: [Y]
        } : void 0);
        return;
      }
      k(G);
    };
    return Ut.addEventListener("keydown", O, !0), () => {
      Ut.removeEventListener("keydown", O, !0);
    };
  }, M = [d, T, k, o, i], e[19] = d, e[20] = T, e[21] = k, e[22] = o, e[23] = i, e[24] = P, e[25] = M) : (P = e[24], M = e[25]), ZiT(P, M);
  let N;
  return e[26] !== _ || e[27] !== A ? (N = {
    onAddToChat: A,
    addToChatShortcut: _
  }, e[26] = _, e[27] = A, e[28] = N) : N = e[28], N;
}
function erT(t) {
  return t.composerDataHandle;
}
var trT = L({
  "use-plan-selection-to-chat.react.js"() {
    "use strict";

    E(), Rt(), Ns(), Ri(), iS(), Bg(), WiT(), sMe(), OM(), gv(), x2(), Xg(), Dp(), ZR_(), Bm(), CTc(), CL(), Uk(), Yn();
  }
});
async function n2_({
  agentReference: t,
  onBuild: e,
  submitEventCtx: n,
  submitBuildInParallel: i = g1w
}) {
  await e(), await i({
    agentReference: t,
    submitEventCtx: n
  });
}
var i2_ = L({
  "build-plan-in-parallel.js"() {
    "use strict";

    E(), IRt();
  }
});
import { c as nrT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as irT, useRef as r2_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as E$i, jsxs as s2_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rrT(t, e) {
  if (typeof t == "function") {
    t(e);
    return;
  }
  t && (t.current = e);
}
function srT(t) {
  const e = nrT(59),
    {
      plan: n,
      onPlanChange: i,
      onBuildSelectedTodos: r,
      initialBody: s,
      bodySourceVersion: o,
      onBodyChange: a,
      loadingState: l,
      isEditable: c,
      isStreaming: u,
      isDirty: d,
      hasExternalChanges: h,
      onSaveToWorkspace: p,
      showSaveToWorkspace: f,
      onReload: g,
      codeBlockTokenizer: _,
      codeBlockHighlightDebounceMs: b,
      onLinkClick: y,
      onAddToChat: S,
      addToChatShortcut: k,
      editorRef: w,
      selectionScrollContainer: T
    } = t,
    I = l === void 0 ? "loaded" : l,
    A = c === void 0 ? !0 : c,
    P = u === void 0 ? !1 : u,
    M = d === void 0 ? !1 : d,
    N = h === void 0 ? !1 : h,
    O = f === void 0 ? !1 : f,
    U = b === void 0 ? 120 : b,
    j = r2_(null),
    $ = r2_(null);
  let H;
  e[0] !== w ? (H = _e => {
    j.current = _e, rrT(w, _e);
  }, e[0] = w, e[1] = H) : H = e[1];
  const W = H;
  let z;
  if (e[2] !== U || e[3] !== _ || e[4] !== y) {
    z = [];
    let _e;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (_e = fYr(), e[6] = _e) : _e = e[6], z.push(_e);
    let Ee;
    if (e[7] === Symbol.for("react.memo_cache_sentinel") ? (Ee = SYr({
      resizable: !1
    }), e[7] = Ee) : Ee = e[7], z.push(Ee), y) {
      let ye;
      e[8] !== y ? (ye = BKr({
        onLinkClick: y
      }), e[8] = y, e[9] = ye) : ye = e[9], z.push(ye);
      let Te;
      e[10] !== y ? (Te = eYr({
        onLinkClick: y
      }), e[10] = y, e[11] = Te) : Te = e[11], z.push(Te);
    }
    if (_) {
      let ye;
      e[12] !== U || e[13] !== _ ? (ye = jKr({
        tokenizer: _,
        asyncDebounceMs: U
      }), e[12] = U, e[13] = _, e[14] = ye) : ye = e[14], z.push(ye);
    }
    e[2] = U, e[3] = _, e[4] = y, e[5] = z;
  } else z = e[5];
  const K = z;
  let G;
  e: {
    if (!S) {
      G = void 0;
      break e;
    }
    let _e;
    e[15] !== S ? (_e = ye => {
      const {
        editor: Te,
        from: Ce,
        to: De
      } = ye;
      S(hki(Te, Ce, De));
    }, e[15] = S, e[16] = _e) : _e = e[16];
    let Ee;
    e[17] !== k || e[18] !== _e ? (Ee = {
      actions: [{
        key: "addToChat",
        label: "Add to Chat",
        shortcut: k,
        onAction: _e
      }]
    }, e[17] = k, e[18] = _e, e[19] = Ee) : Ee = e[19], G = Ee;
  }
  const Y = G;
  let Q;
  e[20] !== i ? (Q = _e => {
    i?.({
      todos: _e
    });
  }, e[20] = i, e[21] = Q) : Q = e[21];
  const X = Q,
    ee = I === "loading",
    te = {
      className: "glass-78zum5 glass-dt5ytf glass-z65tgg glass-1jlwbde glass-1jowytg glass-1o9oefx glass-1ffnkcp glass-1cc8a3a glass-jbqb8w"
    };
  let ie;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (ie = {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-i3av73"
  }, e[22] = ie) : ie = e[22];
  const re = ie;
  let se;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (se = {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-2lah0s glass-sejkeq"
  }, e[23] = se) : se = e[23];
  const oe = se;
  let le, ce;
  e[24] !== o || e[25] !== s ? (le = () => {
    if ($.current === null) {
      $.current = o;
      return;
    }
    $.current !== o && (j.current?.setMarkdown(s), $.current = o);
  }, ce = [o, s], e[24] = o, e[25] = s, e[26] = le, e[27] = ce) : (le = e[26], ce = e[27]), irT(le, ce);
  const ae = A && !P,
    de = K.length > 0 ? K : void 0;
  let ue;
  e[28] !== W || e[29] !== s || e[30] !== P || e[31] !== a || e[32] !== T || e[33] !== Y || e[34] !== ae || e[35] !== de ? (ue = E$i(_Yr, {
    ref: W,
    initialMarkdown: s,
    onMarkdownChange: a,
    editable: ae,
    isStreaming: P,
    variant: "document",
    plugins: de,
    placeholder: "Plan body...",
    selectionScrollContainer: T,
    selectionTooltip: Y
  }), e[28] = W, e[29] = s, e[30] = P, e[31] = a, e[32] = T, e[33] = Y, e[34] = ae, e[35] = de, e[36] = ue) : ue = e[36];
  let pe;
  e[37] !== re.className || e[38] !== re.style || e[39] !== ue ? (pe = E$i("div", {
    className: re.className,
    style: re.style,
    children: ue
  }), e[37] = re.className, e[38] = re.style, e[39] = ue, e[40] = pe) : pe = e[40];
  let me;
  e[41] !== X || e[42] !== A || e[43] !== r || e[44] !== n.todos ? (me = E$i(sgv, {
    todos: n.todos,
    onTodosChange: X,
    onBuildSelectedTodos: r,
    isEditable: A
  }), e[41] = X, e[42] = A, e[43] = r, e[44] = n.todos, e[45] = me) : me = e[45];
  let fe;
  e[46] !== M || e[47] !== ee || e[48] !== p || e[49] !== O ? (fe = O && p && E$i(Fn, {
    size: "sm",
    variant: "outline",
    onClick: p,
    disabled: !M || ee,
    children: "Save to workspace"
  }), e[46] = M, e[47] = ee, e[48] = p, e[49] = O, e[50] = fe) : fe = e[50];
  let be;
  e[51] !== N || e[52] !== g ? (be = N && g && E$i(Fn, {
    size: "sm",
    variant: "text",
    onClick: g,
    children: "Reload"
  }), e[51] = N, e[52] = g, e[53] = be) : be = e[53];
  let ge;
  return e[54] !== oe.className || e[55] !== oe.style || e[56] !== fe || e[57] !== be ? (ge = s2_("div", {
    className: oe.className,
    style: oe.style,
    children: [fe, be]
  }), e[54] = oe.className, e[55] = oe.style, e[56] = fe, e[57] = be, e[58] = ge) : ge = e[58], s2_("div", {
    className: pi("ui-plan-editor", te.className),
    style: te.style,
    children: [pe, me, ge]
  });
}
var orT = L({
  "plan-editor.react.js"() {
    "use strict";

    E(), Rt(), ogv();
  }
});
import { c as o2_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as MU, Fragment as arT, jsxs as Iht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function a2_(t) {
  let e = t.replace(/\.plan\.md$/i, "").replace(/\.md$/i, "");
  return e = e.replace(/[-_][a-f0-9]{6,}$/i, ""), e.split(/[-_]/).map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ");
}
function lrT(t) {
  const e = o2_(28);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    maxModeControlPolicy: n,
    onInteraction: r,
    onMaxModeConfirmed: s,
    onViewPricing: o,
    open: a,
    presentation: l,
    showMaxBadgeInTrigger: c,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = n.toggle.kind === "disabled",
    d = n.toggle.kind === "disabled" ? n.toggle.maxModeToggleDisabledTooltip : void 0;
  let h;
  e[9] !== a || e[10] !== l || e[11] !== c ? (h = g => {
    const {
        isMaxMode: _,
        models: b,
        selections: y,
        triggerProps: S
      } = g,
      k = y.length === 1 ? y[0] : void 0,
      w = hLi(l) && k !== void 0 && l.compactTrigger.modelIds.includes(k.modelId) ? l.compactTrigger.formatLabel({
        selection: k,
        models: b,
        maxMode: _
      }) : void 0;
    return MU(H3n, {
      displayNameOverride: w,
      isMaxMode: _,
      models: b,
      open: a,
      selections: y,
      showMaxBadge: c,
      size: "md",
      triggerProps: S
    });
  }, e[9] = a, e[10] = l, e[11] = c, e[12] = h) : h = e[12];
  let p;
  e[13] !== r || e[14] !== s || e[15] !== o || e[16] !== l ? (p = MU(yLi, {
    onInteraction: r,
    onMaxModeConfirmed: s,
    onViewPricing: o,
    presentation: l
  }), e[13] = r, e[14] = s, e[15] = o, e[16] = l, e[17] = p) : p = e[17];
  let f;
  return e[18] !== n.hideMaxToggle || e[19] !== n.maxModeActionMode || e[20] !== i || e[21] !== r || e[22] !== a || e[23] !== u || e[24] !== d || e[25] !== h || e[26] !== p ? (f = MU(iX, {
    ...i,
    hideMaxToggle: n.hideMaxToggle,
    maxModeActionMode: n.maxModeActionMode,
    maxModeToggleDisabled: u,
    maxModeToggleDisabledTooltip: d,
    onInteraction: r,
    open: a,
    placement: "bottom-end",
    trigger: h,
    children: p
  }), e[18] = n.hideMaxToggle, e[19] = n.maxModeActionMode, e[20] = i, e[21] = r, e[22] = a, e[23] = u, e[24] = d, e[25] = h, e[26] = p, e[27] = f) : f = e[27], f;
}
function crT(t) {
  const e = o2_(58),
    {
      filename: n,
      workspaceName: i,
      modelPicker: r,
      buildStatus: s,
      isStreaming: o,
      onBuild: a,
      onBuildParallel: l,
      buildLabel: c,
      buildMainTooltip: u,
      buildDropdownTooltip: d,
      ctaMenuOpen: h,
      onCtaMenuOpenChange: p,
      showCloudBuild: f,
      showSeparateCloudBuildButton: g,
      showParallelBuild: _,
      parallelBuildUsesMultitask: b,
      editorMode: y,
      onEditorModeChange: S,
      onCopyAsMarkdown: k,
      onFind: w,
      findInPlanShortcut: T,
      showSaveToWorkspace: I,
      onSaveToWorkspace: A,
      plans: P,
      onPlanSelect: M
    } = t,
    N = s === void 0 ? "none" : s,
    O = o === void 0 ? !1 : o,
    U = c === void 0 ? "Build" : c,
    j = f === void 0 ? !1 : f,
    $ = g === void 0 ? !1 : g,
    H = _ === void 0 ? !1 : _,
    W = b === void 0 ? !0 : b,
    z = y === void 0 ? "rich" : y,
    K = I === void 0 ? !1 : I,
    G = S !== void 0 || k !== void 0 || w !== void 0 || K && A !== void 0;
  let Y, Q, X, ee, te, ie, re;
  if (e[0] !== d || e[1] !== U || e[2] !== u || e[3] !== N || e[4] !== h || e[5] !== n || e[6] !== O || e[7] !== r || e[8] !== a || e[9] !== l || e[10] !== p || e[11] !== M || e[12] !== W || e[13] !== P || e[14] !== j || e[15] !== H || e[16] !== $ || e[17] !== i) {
    const ce = {
        className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-2lah0s glass-9f619 glass-f2gx5w glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-ehausa glass-178xt8z glass-13fuv20 glass-1aeic0j glass-so031l glass-1q0q8m5 glass-17fyfba"
      },
      ae = {
        className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli glass-6ikm8r glass-10wlt62 glass-1o7kk3e"
      },
      de = {
        className: "glass-11wthnw glass-4b2ntj glass-2lah0s"
      },
      ue = {
        className: "glass-2lah0s glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b"
      },
      pe = {
        className: "glass-11wthnw glass-1wd3ewq glass-64790e glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft"
      },
      me = {
        className: "glass--default-marker glass-jyslct glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-euugli glass-1heor9g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t"
      },
      fe = {
        className: "glass-78zum5 glass-6s0dn4 glass-12mrbbr glass-2lah0s glass-1yxiud8"
      },
      be = {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-11wthnw glass-1yl5bsf glass-1ja60sm glass-1w5rjie"
      };
    te = pi("ui-plan-tab-header", ce.className, "plan-tab-header"), ie = ce.style;
    const ge = pi("ui-plan-tab-header__left", ae.className, "plan-tab-header__left"),
      _e = ae.style,
      Ee = i && Iht(arT, {
        children: [MU("span", {
          className: pi("ui-plan-tab-header__breadcrumb-prefix", de.className, "plan-tab-header__breadcrumb-prefix"),
          style: de.style,
          children: i
        }), MU($t, {
          name: "chevron-right-small",
          size: "sm",
          color: "tertiary",
          className: pi("ui-plan-tab-header__breadcrumb-separator", ue.className, "plan-tab-header__breadcrumb-separator"),
          style: ue.style,
          "aria-hidden": "true"
        })]
      }),
      ye = pi("ui-plan-tab-header__breadcrumb-prefix", de.className, "plan-tab-header__breadcrumb-prefix");
    let Te;
    e[25] !== de || e[26] !== ye ? (Te = MU("span", {
      className: ye,
      style: de.style,
      children: "Plans"
    }), e[25] = de, e[26] = ye, e[27] = Te) : Te = e[27];
    const Ce = pi("ui-plan-tab-header__breadcrumb-separator", ue.className, "plan-tab-header__breadcrumb-separator");
    let De;
    e[28] !== ue || e[29] !== Ce ? (De = MU($t, {
      name: "chevron-right-small",
      size: "sm",
      color: "tertiary",
      className: Ce,
      style: ue.style,
      "aria-hidden": "true"
    }), e[28] = ue, e[29] = Ce, e[30] = De) : De = e[30];
    const Re = P && P.length > 1 && M ? Iht(mn, {
      children: [MU(mn.Trigger, {
        children: Iht("button", {
          type: "button",
          className: pi("ui-plan-tab-header__plan-switcher", me.className, "plan-tab-header__plan-switcher"),
          style: me.style,
          "aria-label": "Switch plan",
          children: [MU("span", {
            className: pi("ui-plan-tab-header__breadcrumb-title", pe.className, "plan-tab-header__breadcrumb-title"),
            style: pe.style,
            children: a2_(n)
          }), MU($t, {
            name: "chevron-down",
            rootStyle: l2_.planSwitcherChevron,
            size: "xs",
            "aria-hidden": "true"
          })]
        })
      }), MU(mn.Content, {
        "aria-label": "Switch plan",
        children: P.map(Me => MU(mn.Item, {
          onSelect: () => M(Me.id),
          children: Me.title
        }, Me.id))
      })]
    }) : MU("span", {
      className: pi("ui-plan-tab-header__breadcrumb-title", pe.className, "plan-tab-header__breadcrumb-title"),
      style: pe.style,
      children: a2_(n)
    });
    e[31] !== Ee || e[32] !== Te || e[33] !== De || e[34] !== Re ? (re = Iht("div", {
      className: ge,
      style: _e,
      children: [Ee, Te, De, Re]
    }), e[31] = Ee, e[32] = Te, e[33] = De, e[34] = Re, e[35] = re) : re = e[35], Y = pi("ui-plan-tab-header__right", fe.className, "plan-tab-header__right"), Q = fe.style, e[36] !== r ? (X = r && MU(lrT, {
      ...r
    }), e[36] = r, e[37] = X) : X = e[37], ee = N === "complete" ? MU("span", {
      className: pi("ui-plan-tab-header__built-indicator", be.className, "plan-tab-header__built-indicator"),
      style: be.style,
      children: "Built"
    }) : a && MU(eYl, {
      ctaMenuOpen: h,
      disabled: O || N === "active",
      dropdownTooltip: d,
      label: U,
      mainTooltip: u,
      onBuild: a,
      onBuildParallel: l,
      onCtaMenuOpenChange: p,
      showCloudBuild: j,
      showSeparateCloudBuildButton: $,
      showParallelBuild: H,
      parallelBuildUsesMultitask: W,
      buildStatus: N
    }), e[0] = d, e[1] = U, e[2] = u, e[3] = N, e[4] = h, e[5] = n, e[6] = O, e[7] = r, e[8] = a, e[9] = l, e[10] = p, e[11] = M, e[12] = W, e[13] = P, e[14] = j, e[15] = H, e[16] = $, e[17] = i, e[18] = Y, e[19] = Q, e[20] = X, e[21] = ee, e[22] = te, e[23] = ie, e[24] = re;
  } else Y = e[18], Q = e[19], X = e[20], ee = e[21], te = e[22], ie = e[23], re = e[24];
  let se;
  e[38] !== z || e[39] !== T || e[40] !== G || e[41] !== k || e[42] !== S || e[43] !== w || e[44] !== A || e[45] !== K ? (se = G && Iht(mn, {
    children: [MU(mn.Trigger, {
      children: MU(co, {
        "aria-label": "More actions",
        icon: "dots-3-horizontal",
        size: "md",
        iconSize: "base"
      })
    }), Iht(mn.Content, {
      "aria-label": "More actions",
      children: [S && Iht(mn.RadioGroup, {
        "aria-label": "Editor mode",
        onValueChange: S,
        value: z,
        children: [MU(mn.RadioItem, {
          closeOnSelect: !0,
          value: "rich",
          children: "Preview"
        }), MU(mn.RadioItem, {
          closeOnSelect: !0,
          value: "raw",
          children: "Markdown"
        })]
      }), k && MU(mn.Item, {
        onSelect: k,
        children: "Copy as Markdown"
      }), w && MU(mn.Item, {
        onSelect: w,
        trailing: T,
        children: "Find in Plan"
      }), K && A && MU(mn.Item, {
        onSelect: A,
        children: "Save to Workspace"
      })]
    })]
  }), e[38] = z, e[39] = T, e[40] = G, e[41] = k, e[42] = S, e[43] = w, e[44] = A, e[45] = K, e[46] = se) : se = e[46];
  let oe;
  e[47] !== Y || e[48] !== Q || e[49] !== X || e[50] !== ee || e[51] !== se ? (oe = Iht("div", {
    className: Y,
    style: Q,
    children: [X, ee, se]
  }), e[47] = Y, e[48] = Q, e[49] = X, e[50] = ee, e[51] = se, e[52] = oe) : oe = e[52];
  let le;
  return e[53] !== te || e[54] !== ie || e[55] !== re || e[56] !== oe ? (le = Iht("div", {
    className: te,
    style: ie,
    children: [re, oe]
  }), e[53] = te, e[54] = ie, e[55] = re, e[56] = oe, e[57] = le) : le = e[57], le;
}
var l2_,
  urT = L({
    "plan-tab-header.react.js"() {
      "use strict";

      E(), Rt(), Kle(), SLi(), kLi(), tYl(), l2_ = {
        planSwitcherChevron: {
          kmuXW: "glass-2lah0s",
          kMwMTN: "glass-4b2ntj glass-74kmj3",
          $$css: !0
        }
      };
    }
  });
import { c as drT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hrT } from "./react-runtime/react/esm-jsx-runtime-production.js";