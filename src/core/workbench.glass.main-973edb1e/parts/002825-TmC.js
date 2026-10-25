function TmC({
  eligible: t,
  onAction: e
}) {
  if (t) return {
    id: kXv,
    name: "run-everything",
    description: "Run all commands without approval or sandboxing",
    tooltip: "Run all commands without approval or sandboxing",
    type: "action",
    sectionTitle: "Actions",
    leadingIcon: "shield-x",
    onAction: e
  };
}
function EmC({
  hasExistingConversation: t
}) {
  if (t) return {
    id: h6s,
    name: "summarize",
    searchAliases: ["compact"],
    content: "/summarize",
    description: "Summarize this conversation",
    type: "command",
    scope: "built-in"
  };
}
function ImC({
  cloudSideChatsEnabled: t,
  agentHeader: e,
  hasExistingConversation: n,
  isProjectChatSurface: i,
  onCreateSideChat: r
}) {
  if (!(r === void 0 || i || e.source === "draft" || e.source === "cloud" && t !== !0 || e.isOwnedByDifferentTeamMember === !0 || !n || y1(e))) return {
    id: pBl,
    name: "side",
    searchAliases: ["btw"],
    description: "Start a side chat for this conversation",
    tooltip: "Start a side chat with this conversation as context; runs alongside without interrupting the main chat",
    type: "action",
    sectionTitle: "Actions",
    leadingIcon: "chat-bubbles",
    onAction: r ? s => {
      const o = (s ?? "").trim(),
        a = o.split(/\s+/, 1)[0]?.toLowerCase(),
        l = o.replace(/^\S+\s*/, "").trim();
      r(l, a === "btw" ? "slash_btw" : l.length > 0 ? "slash_side_with_prompt" : "slash_side");
    } : void 0
  };
}
function xmC({
  decorateSlashCommands: t,
  modeSlashCommands: e,
  includeModelSlashCommands: n,
  modelSlashCommand: i,
  perModelSlashCommands: r,
  runEverythingSlashCommand: s,
  summarizeSlashCommand: o,
  sideChatSlashCommand: a,
  pluginSlashCommands: l,
  visibleCloudPluginSkillSlashCommands: c,
  skillSlashCommands: u
}) {
  return t([...e.map(d => ftn(d, "mode")), ...(n ? [i, ...r].map(d => ftn(d, "model")) : []), ...(s ? [ftn(s, "action")] : []), ...(o ? [ftn(o, "command")] : []), ...(a ? [ftn(a, "action")] : []), ...l.map(SXv), ...c, ...u.map(SXv)]);
}
var h6s,
  kXv,
  wXv = L({
    "glass-composer-slash-corpus.js"() {
      "use strict";

      E(), RR(), CmC(), h6s = "glass-action-summarize", kXv = "glass-action-run-everything";
    }
  });
import "./react-runtime/react/esm-jsx-runtime-production.js";
var CXv = L({
  "glass-composer-slash-corpus.react.js"() {
    "use strict";

    E(), lp(), a0s(), _Vl(), wXv();
  }
});
import { c as AmC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as RmC, useContext as PmC } from "./react-runtime/react/esm-index-production.js";
import { jsx as MmC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DmC({
  mentionSuggestions: t,
  onToggleSlashMenuSkillPin: e,
  pinnedSkillIds: n,
  slashCommands: i,
  skillPinningEnabled: r,
  ...s
}) {
  const {
      onSelect: o,
      ...a
    } = t,
    l = i.filter(c => c.id !== h6s && c.type !== "action" && c.onAction === void 0 && c.onPasteApply === void 0);
  return {
    ...s,
    mentionSuggestions: a,
    onToggleSlashMenuSkillPin: r ? e : void 0,
    pinnedSkillIds: r ? n : void 0,
    slashCommands: l
  };
}
function TXv(t) {
  const e = AmC(3),
    {
      children: n,
      value: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = MmC(jhc.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function NmC() {
  const t = PmC(jhc);
  if (t === void 0) throw new Error("useGlassNestedComposerSuggestions must be used within GlassNestedComposerSuggestionsProvider");
  return t;
}
var jhc,
  $hc = L({
    "glass-composer-suggestions-context.react.js"() {
      "use strict";

      E(), wXv(), jhc = RmC(void 0);
    }
  });
function LmC(t, e) {
  return t.mcp || e === void 0 ? e : e.filter(n => n.type !== "mcp");
}
var sPt,
  H7i = L({
    "prompt-capabilities.js"() {
      "use strict";

      E(), sPt = {
        modelSelection: !0,
        modes: !0,
        mcp: !0,
        environment: !0,
        branch: !0,
        contextUsage: !0
      };
    }
  });
function OmC({
  modes: t,
  selectedMode: e,
  modeOptions: n,
  applyMode: i,
  questionnaireCard: r,
  visitedCardRef: s,
  focusPrompt: o
}) {
  return {
    applyMode: a => {
      t && (i(a), o());
    },
    cycleMode: () => {
      const a = r();
      if (!t) {
        a !== void 0 && !a.isFocused() ? a.focus() : o();
        return;
      }
      if (!a) s.current = void 0;else if (a.isFocused()) s.current = a;else if (s.current !== a) {
        s.current = a, a.focus();
        return;
      }
      const l = Jxs(a?.isFocused() ? void 0 : e, n);
      i(l), a && l === void 0 ? (s.current = void 0, a.focus()) : o();
    }
  };
}
var FmC = L({
  "prompt-mode-keybindings.js"() {
    "use strict";

    E(), DBe();
  }
});
import { c as BmC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UmC(t) {
  const e = BmC(37),
    {
      agentReference: n,
      customModesAvailable: i,
      customModeDisplayById: r,
      effectiveActiveCustomModeForDisplay: s,
      onModeOverrideChange: o,
      isDraftAgent: a,
      setPendingMode: l,
      selectedMode: c,
      modeOptions: u
    } = t,
    d = Qe(Zr),
    h = Qe(hk);
  let p;
  e[0] !== r || e[1] !== i || e[2] !== s ? (p = M => {
    if (!(!M || !i)) return r.get(M) ?? (s?.id === M ? s : void 0);
  }, e[0] = r, e[1] = i, e[2] = s, e[3] = p) : p = e[3];
  const f = p;
  let g;
  e[4] !== n || e[5] !== d ? (g = (M, N, O) => {
    const U = n.composerDataHandle.data,
      j = mCf(N);
    d.trackEvent("custom_mode.lifecycle", vCf({
      action: M,
      activeCustomMode: j,
      composerId: U.composerId,
      conversationId: U.composerId,
      entrypoint: O
    }));
  }, e[4] = n, e[5] = d, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== n || e[8] !== _ ? (b = M => {
    const O = n.composerDataHandle.data.activeCustomMode;
    M !== void 0 && O != null && _("exited", O, M), O != null && n.composerDataHandle.setData("activeCustomMode", null);
  }, e[7] = n, e[8] = _, e[9] = b) : b = e[9];
  const y = b;
  let S;
  e[10] !== n || e[11] !== d || e[12] !== y || e[13] !== h || e[14] !== a || e[15] !== u || e[16] !== o || e[17] !== l ? (S = M => {
    if (!gOn(M, u)) {
      if (M !== void 0 && y("builtin_mode"), o) {
        o(M);
        return;
      }
      if (h.setComposerUnifiedMode(n.composerDataHandle, M ?? "agent"), a && l(M), M === "plan") {
        const N = n.composerDataHandle.data;
        d.trackEvent("composer.plan_mode.entry_point", {
          entrypoint: "dropdown",
          model: N.modelConfig?.modelName ?? "unknown",
          composerId: N.composerId,
          invocationID: N.latestChatGenerationUUID
        });
      }
    }
  }, e[10] = n, e[11] = d, e[12] = y, e[13] = h, e[14] = a, e[15] = u, e[16] = o, e[17] = l, e[18] = S) : S = e[18];
  const k = S;
  let w;
  e[19] !== n || e[20] !== h || e[21] !== a || e[22] !== o || e[23] !== l ? (w = () => {
    if (o) {
      o(void 0);
      return;
    }
    h.setComposerUnifiedMode(n.composerDataHandle, "agent"), a && l(void 0);
  }, e[19] = n, e[20] = h, e[21] = a, e[22] = o, e[23] = l, e[24] = w) : w = e[24];
  const T = w;
  let I;
  e[25] !== n || e[26] !== T || e[27] !== k || e[28] !== u || e[29] !== f || e[30] !== c || e[31] !== _ ? (I = (M, N, O) => {
    const U = O ?? f(M);
    if (U) {
      const H = n.composerDataHandle.data.activeCustomMode;
      if (H != null && gCf(H.mode, U)) {
        _("exited", H, N), n.composerDataHandle.setData("activeCustomMode", null), T();
        return;
      }
      H && _("exited", H, N);
      const W = JYk(U);
      n.composerDataHandle.setData("activeCustomMode", W), _("entered", W, N), T();
      return;
    }
    const j = tEe(M, u);
    if (j === void 0) return;
    k(c === j ? void 0 : j);
  }, e[25] = n, e[26] = T, e[27] = k, e[28] = u, e[29] = f, e[30] = c, e[31] = _, e[32] = I) : I = e[32];
  const A = I;
  let P;
  return e[33] !== k || e[34] !== A || e[35] !== f ? (P = {
    applyMode: k,
    resolveCustomModeForDisplay: f,
    applyModeSelection: A
  }, e[33] = k, e[34] = A, e[35] = f, e[36] = P) : P = e[36], P;
}
var jmC = L({
  "use-custom-mode-actions.react.js"() {
    "use strict";

    E(), ME(), TRn(), Ss(), Yn(), DBe();
  }
});
async function $mC(t) {
  if (!eRl({
    lastCopyData: t.lastCopyData,
    pastedText: t.pastedText,
    disableSelectionCopyPaste: t.disableSelectionCopyPaste,
    allowedUriSchemes: t.allowedUriSchemes
  })) return !1;
  const e = t.lastCopyData;
  if (!e) return !1;
  try {
    const n = await Tfh(e);
    return n ? (t.insertMention(t.createMention(n)), !0) : !1;
  } catch {
    return !1;
  }
}
var HmC = L({
  "glass-selection-paste-orchestrator.js"() {
    "use strict";

    E(), BDi(), BT();
  }
});
import { c as WmC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GmC(t) {
  const e = WmC(23),
    {
      promptInputRef: n,
      mcpServers: i,
      allowedSelectionPasteUriSchemes: r,
      handleMCPServerToggle: s,
      handleMCPServerConnect: o
    } = t,
    a = Qe(Vu),
    l = Qe(Y_),
    c = Qe(Iw),
    u = Qe(qCe),
    d = qmC;
  let h;
  e[0] !== r || e[1] !== l ? (h = async (A, P) => $mC({
    lastCopyData: l.lastCopyData,
    pastedText: P,
    allowedUriSchemes: r,
    createMention: IEs,
    insertMention: M => {
      d(A, M);
    }
  }), e[0] = r, e[1] = l, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e[3] !== i ? (f = i ?? [], e[3] = i, e[4] = f) : f = e[4];
  let g;
  e[5] !== f ? (g = qQk(f), e[5] = f, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== _ || e[8] !== u ? (b = A => kVl({
    attrs: A,
    iconSrcByMentionId: _,
    mcpWellKnownDetectionService: u
  }), e[7] = _, e[8] = u, e[9] = b) : b = e[9];
  const y = b;
  let S;
  e[10] !== o || e[11] !== s || e[12] !== i || e[13] !== c || e[14] !== a ? (S = A => {
    const P = nfl(A);
    if (P) {
      zZk(a, P);
      return;
    }
    if (A.type === "mcp") {
      const M = i?.find(j => TKt(j.id) === A.id);
      if (M) {
        const j = zQk(M);
        if (j === "enable") {
          s(M.id, !0), Mze(M.id) === void 0 && o(M.id, void 0, {
            restartIfActive: !0
          });
          return;
        }
        j === "connect" && o(M.id, M.authorizationUrl, {
          restartIfActive: !0
        });
        return;
      }
      const N = c.allServers().find(j => TKt(j.identifier) === A.id),
        O = N ? c.statusCache()[N.identifier] : void 0;
      if (!N || c.isServerBlocked(N)) return;
      if (!c.isServerEnabled(N)) {
        c.setServerEnabled(N, !0), o(N.identifier, void 0, {
          restartIfActive: !0
        });
        return;
      }
      if (HEf(O?.type)) {
        const j = O?.type === "needsAuth" ? O.authorizationUrl : void 0;
        o(N.identifier, j, {
          restartIfActive: !0
        });
      }
    }
  }, e[10] = o, e[11] = s, e[12] = i, e[13] = c, e[14] = a, e[15] = S) : S = e[15];
  const k = S;
  let w;
  e[16] !== n ? (w = A => {
    const P = n.current?.editor;
    if (!P) return;
    const M = [];
    if (P.state.doc.descendants((O, U) => {
      if (O.type.name !== "mentionNode") return;
      const j = pGe(O.attrs.payload);
      if (j?.case !== "mcpSelection" || !j.serverId) return;
      const $ = A.get(j.serverId);
      $ !== void 0 && j.status !== $ && M.push({
        pos: U,
        payload: j,
        status: $
      });
    }), M.length === 0) return;
    const N = P.state.tr;
    for (const {
      pos: O,
      payload: U,
      status: j
    } of M) N.setNodeAttribute(O, "payload", {
      ...U,
      status: j
    });
    N.setMeta("addToHistory", !1), P.view.dispatch(N);
  }, e[16] = n, e[17] = w) : w = e[17];
  const T = w;
  let I;
  return e[18] !== k || e[19] !== y || e[20] !== p || e[21] !== T ? (I = {
    insertPromptMention: d,
    tryHandleSelectionPasteMention: p,
    resolveMentionChip: y,
    handleMentionSelect: k,
    updateMcpMentionChipStatuses: T
  }, e[18] = k, e[19] = y, e[20] = p, e[21] = T, e[22] = I) : I = e[22], I;
}
function qmC(t, e) {
  LGe(t, {
    uuid: e.uuid,
    type: e.mentionType ?? e.mentionTypeRaw ?? "file",
    label: e.label ?? e.rawText ?? e.uuid,
    rawText: e.rawText,
    plainText: e.plainText ?? void 0,
    chipIcon: e.chipIcon,
    secondaryText: e.secondaryText,
    payload: e.payload
  });
}
var zmC = L({
  "use-mention-actions.react.js"() {
    "use strict";

    E(), Rt(), Zie(), nAs(), sfl(), AEt(), nxf(), DV(), WPe(), Yy(), HmC(), Yn(), fu();
  }
});
import { c as VmC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function KmC(t) {
  return typeof t == "object" && t !== null && "scheme" in t && "path" in t && typeof t.scheme == "string" && typeof t.path == "string";
}
function EXv(t) {
  try {
    return st.from({
      scheme: t.scheme,
      authority: t.authority ?? "",
      path: t.path,
      query: t.query ?? "",
      fragment: t.fragment ?? ""
    });
  } catch {
    return;
  }
}
function IXv(t) {
  const e = t.payload;
  if (e !== void 0 && (e.case === "fileSelection" || e.case === "codeSelection" && KmC(e.uri))) return EXv(e.uri);
}
function YmC(t) {
  const e = VmC(10),
    {
      anchoredMentionPreviewPlugins: n
    } = t,
    i = Qe(eb),
    r = Qe(NE);
  let s;
  e[0] !== r ? (s = h => {
    const p = IXv(h);
    if (!p) return;
    const f = r.shouldIgnoreUriSync(p);
    if (!(f?.type !== "cursorIgnore" || f.source === Bxi)) return f.source === "globalIgnore" ? "globalignore" : "cursorignore";
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i ? (a = h => {
    const p = IXv(h);
    p && i.open(p);
  }, e[2] = i, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== n || e[5] !== l || e[6] !== o ? (c = h => {
    if (n.some(p => p.match(h))) return () => aol(n, h, {
      flatIndex: 0,
      menuContentElement: null,
      rowElement: null,
      mentionCursorIgnore: o(h),
      onMentionCursorIgnoreOverlayClick: () => {
        l(h);
      }
    });
  }, e[4] = n, e[5] = l, e[6] = o, e[7] = c) : c = e[7];
  const u = c;
  let d;
  return e[8] !== u ? (d = {
    resolveMentionTooltip: u
  }, e[8] = u, e[9] = d) : d = e[9], d;
}
var XmC = L({
  "use-mention-preview-actions.react.js"() {
    "use strict";

    E(), lp(), Sn(), x2(), Yn(), Bb();
  }
});
import { c as QmC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as ZmC } from "./react-runtime/react/esm-index-production.js";
function xXv(t) {
  const e = QmC(30),
    {
      agentReference: n,
      composerDataHandle: i,
      promptInputRef: r,
      modelPickerHandleRef: s,
      hideModelControls: o,
      modelSelectionOpenBlockedTooltipRef: a,
      postPickerModelWarningController: l,
      setModelPickerOpen: c,
      setPostPickerModelWarning: u
    } = t,
    d = Qe(Vu),
    h = Qe(Zr);
  let p;
  e[0] !== i || e[1] !== l || e[2] !== u || e[3] !== d ? (p = M => {
    const N = l.onPickerClosed(M);
    N !== void 0 && (_Lg(d, {
      conversationId: i.data.composerId,
      warningKey: N.key
    }), u(N));
  }, e[0] = i, e[1] = l, e[2] = u, e[3] = d, e[4] = p) : p = e[4];
  const f = p;
  let g;
  e[5] !== o || e[6] !== s || e[7] !== a || e[8] !== l || e[9] !== c ? (g = M => {
    const N = M === void 0 ? "parameters" : M;
    return o || a.current !== void 0 ? !1 : s.current !== null ? (s.current.open(N), !0) : (l.onPickerOpened("toolbar"), c(!0), !0);
  }, e[5] = o, e[6] = s, e[7] = a, e[8] = l, e[9] = c, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  e[11] !== _ ? (b = () => _("model-selection"), e[11] = _, e[12] = b) : b = e[12];
  const y = b;
  let S;
  e[13] !== f || e[14] !== a || e[15] !== l || e[16] !== c ? (S = M => {
    M && a.current !== void 0 || (M ? l.onPickerOpened("toolbar") : f("toolbar"), c(M));
  }, e[13] = f, e[14] = a, e[15] = l, e[16] = c, e[17] = S) : S = e[17];
  const k = S;
  let w;
  e[18] !== r ? (w = () => {
    r.current?.focus();
  }, e[18] = r, e[19] = w) : w = e[19];
  const T = w;
  let I;
  e[20] !== n || e[21] !== h ? (I = M => {
    U3n(h, "glass_agent", M, {
      maxMode: n.composerDataHandle.data.modelConfig?.maxMode ?? !1,
      chatGenerationUUID: n.composerDataHandle.data.latestChatGenerationUUID ?? ""
    });
  }, e[20] = n, e[21] = h, e[22] = I) : I = e[22];
  const A = I;
  let P;
  return e[23] !== f || e[24] !== T || e[25] !== A || e[26] !== k || e[27] !== _ || e[28] !== y ? (P = {
    finalizePostPickerModelWarning: f,
    openModelPicker: _,
    openModelSelectionPicker: y,
    handleModelPickerOpenChange: k,
    handleModelPickerClose: T,
    handleModelPickerInteraction: A
  }, e[23] = f, e[24] = T, e[25] = A, e[26] = k, e[27] = _, e[28] = y, e[29] = P) : P = e[29], P;
}
function AXv(t) {
  const {
      composerDataHandle: e,
      postPickerModelWarningController: n,
      modelPickerProps: i
    } = t,
    r = Qe(Vu);
  return ZmC((s, o) => {
    n.onSelectionChanged(i.models, s, new Set(m0s(r)), new Set(vLg(r, e.data.composerId))), i.handleSelectionChange(s, o);
  }, [n, i.handleSelectionChange, i.models, r, e]);
}
var RXv = L({
  "use-model-picker-actions.react.js"() {
    "use strict";

    E(), vLi(), j3n(), Ss(), Yn(), fu();
  }
});
import { c as JmC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function PXv(t, e) {
  return t && e?.type === "selected-model-parameters-submenu" ? "selected-model-parameters-submenu" : "default";
}
function efC(t) {
  const e = JmC(5),
    {
      presentation: n,
      open: i
    } = t;
  let r;
  e[0] !== n ? (r = PXv(!0, n), e[0] = n, e[1] = r) : r = e[1];
  const o = yb("glass_model_picker_new_menu", i && r !== "default");
  let a;
  return e[2] !== o || e[3] !== n ? (a = PXv(o, n), e[2] = o, e[3] = n, e[4] = a) : a = e[4], a;
}
var tfC = L({
    "use-model-picker-menu-presentation.react.js"() {
      "use strict";

      E(), pu();
    }
  }),
  W7i,
  p6s,
  MXv = L({
    "glass-post-picker-model-warning-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), vLi(), fu(), W7i = gl("glassPostPickerModelWarningService"), p6s = class extends at {
        constructor(t) {
          super(), this.storageService = t, this.notices = new Map(), this.surfaceCounts = new Map(), this.nextAppearance = 0, this.onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this.onDidChangeEmitter.event;
        }
        get(t) {
          return this.notices.get(t);
        }
        show(t, e) {
          this.nextAppearance += 1, this.notices.set(t, {
            appearance: this.nextAppearance,
            warning: e
          }), this.onDidChangeEmitter.fire(t);
        }
        dismiss(t) {
          this.notices.delete(t) && this.onDidChangeEmitter.fire(t);
        }
        retain(t) {
          this.surfaceCounts.set(t, (this.surfaceCounts.get(t) ?? 0) + 1);
          let e = !1;
          return () => {
            if (e) return;
            e = !0;
            const n = (this.surfaceCounts.get(t) ?? 1) - 1;
            if (n > 0) {
              this.surfaceCounts.set(t, n);
              return;
            }
            this.surfaceCounts.delete(t), queueMicrotask(() => {
              (this.surfaceCounts.get(t) ?? 0) === 0 && this.dismiss(t);
            });
          };
        }
        dismissForever(t) {
          const e = this.notices.get(t);
          e !== void 0 && (f0s(this.storageService, e.warning.key), this.dismiss(t));
        }
      }, p6s = Ae([F(0, Vu)], p6s), Cn(W7i, p6s, 1, 1);
    }
  });
import { c as nfC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ifC } from "./react-runtime/react/esm-index-production.js";
import { jsx as DYe, jsxs as Hhc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rfC(t) {
  const e = nfC(21),
    {
      warning: n,
      onConfirm: i,
      onDismissForever: r
    } = t,
    [s, o] = ifC(!1);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = DYe(gi.BannerLeading, {
    children: DYe($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: "info",
      size: "base"
    })
  }), e[0] = a) : a = e[0];
  let l;
  e[1] !== n.title ? (l = DYe(gi.BannerTitle, {
    children: n.title
  }), e[1] = n.title, e[2] = l) : l = e[2];
  let c;
  e[3] !== n.body ? (c = n.body ? DYe(gi.BannerDescription, {
    children: n.body
  }) : null, e[3] = n.body, e[4] = c) : c = e[4];
  let u;
  e[5] !== l || e[6] !== c ? (u = Hhc(gi.BannerContent, {
    children: [l, c]
  }), e[5] = l, e[6] = c, e[7] = u) : u = e[7];
  let d;
  e[8] !== s ? (d = DYe(gi.BannerActionsStart, {
    children: DYe(gi.FooterCheckbox, {
      checked: s,
      onCheckedChange: o,
      children: "Don't show again"
    })
  }), e[8] = s, e[9] = d) : d = e[9];
  const h = s ? r : i;
  let p;
  e[10] !== h ? (p = DYe(Fn, {
    variant: "primary",
    onClick: h,
    children: "Got It"
  }), e[10] = h, e[11] = p) : p = e[11];
  let f;
  e[12] !== d || e[13] !== p ? (f = Hhc(gi.BannerActions, {
    children: [d, p]
  }), e[12] = d, e[13] = p, e[14] = f) : f = e[14];
  let g;
  e[15] !== i ? (g = DYe(gi.BannerCloseButton, {
    "aria-label": "Dismiss model warning",
    onClick: i
  }), e[15] = i, e[16] = g) : g = e[16];
  let _;
  return e[17] !== u || e[18] !== f || e[19] !== g ? (_ = DYe(gi.Root, {
    children: Hhc(gi.Banner, {
      children: [a, u, f, g]
    })
  }), e[17] = u, e[18] = f, e[19] = g, e[20] = _) : _ = e[20], _;
}
function sfC({
  eventKey: t,
  onConfirm: e,
  onDismissForever: n,
  warning: i
}) {
  return {
    actions: {
      cancel: {
        run: e
      }
    },
    announcement: i?.title,
    available: i !== void 0,
    content: i === void 0 ? null : DYe(rfC, {
      onConfirm: e,
      onDismissForever: n,
      warning: i
    }),
    eventKey: t,
    id: "post-picker-model-warning",
    presentation: {
      type: "informative"
    }
  };
}
var ofC = L({
  "post-picker-model-warning-tray.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function n1e(t) {
  return t.presentation.type === "anchored";
}
function Whc(t) {
  return t.presentation.type === "informative";
}
function afC(t) {
  return n1e(t) || Whc(t);
}
function Udt(t) {
  return t.presentation.type === "blocking";
}
function DXv(t) {
  return !Udt(t) || t.presentation.closeBehavior.type !== "locked";
}
function NXv(t) {
  return n1e(t) || LXv(t) !== null;
}
function LXv(t) {
  if (!Udt(t)) return null;
  const e = t.presentation.closeBehavior;
  return e.type === "collapse" ? e : null;
}
var hFn = L({
  "followup-tray-descriptor.js"() {
    "use strict";

    E();
  }
});
import { c as OXv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as lfC, useContext as FXv } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ghc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BXv(t) {
  const e = OXv(6),
    {
      children: n,
      run: i,
      tray: r
    } = t;
  let s;
  e[0] !== i || e[1] !== r ? (s = i && {
    collapses: NXv(r),
    run: i
  }, e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  let o;
  return e[3] !== n || e[4] !== s ? (o = Ghc(m6s.Provider, {
    value: s,
    children: n
  }), e[3] = n, e[4] = s, e[5] = o) : o = e[5], o;
}
function G7i() {
  return FXv(m6s)?.run;
}
function yEe() {
  const t = OXv(3),
    e = FXv(m6s);
  if (e === void 0) return null;
  let n;
  return t[0] !== e.collapses || t[1] !== e.run ? (n = e.collapses ? Ghc(gi.HeaderActionButton, {
    "aria-label": "Minimize",
    icon: "minus",
    onClick: e.run,
    shortcut: "Esc",
    tooltip: "Minimize"
  }) : Ghc(gi.HeaderCloseButton, {
    "aria-label": "Dismiss",
    onClick: e.run,
    shortcut: "Esc",
    tooltip: "Dismiss"
  }), t[0] = e.collapses, t[1] = e.run, t[2] = n) : n = t[2], n;
}
var m6s,
  Ace = L({
    "followup-tray-close-button.react.js"() {
      "use strict";

      E(), Rt(), hFn(), m6s = lfC(void 0);
    }
  });
import { createElement as cfC } from "./react-runtime/react/esm-index-production.js";
function UXv(t) {
  const e = t.slot.shown;
  return e === null ? null : cfC(BXv, {
    children: typeof e.content == "function" ? e.content({
      active: !0,
      close: () => t.close(e.id)
    }) : e.content,
    run: t.handleEscape,
    tray: e
  });
}
var jXv = L({
  "shown-followup-tray.react.js"() {
    "use strict";

    E(), Ace();
  }
});
function ufC({
  activeTray: t
}) {
  if (t === null) return !1;
  switch (t.presentation.type) {
    case "anchored":
      return !1;
    case "informative":
      return t.actions?.cancel === void 0;
    case "blocking":
      return !0;
    default:
      return t.presentation;
  }
}
function dfC({
  activeTray: t,
  rowAnchoredTrayIds: e,
  trayEscape: n
}) {
  if (n === void 0 || t === null) return !1;
  switch (t.presentation.type) {
    case "informative":
      return t.actions?.cancel !== void 0;
    case "anchored":
      return t.presentation.trigger === "external" || e.has(t.id);
    case "blocking":
      return !1;
    default:
      return t.presentation;
  }
}
function hfC({
  close: t,
  tray: e
}) {
  const n = e.actions?.cancel,
    i = NXv(e);
  if (!(!i && n === void 0)) return () => (n?.run(), !i && Udt(e) ? !0 : t(e.id) || n !== void 0);
}
function qhc({
  promptEscape: t,
  trayEscape: e
}) {
  if (t !== void 0) return t;
  if (e !== void 0) return () => {
    e();
  };
}
var q7i = L({
  "active-followup-tray-escape.js"() {
    "use strict";

    E(), hFn();
  }
});
function pfC(t) {
  return t.inputHeight + t.postPromptSiblingsHeight + l6v;
}
function $Xv(t) {
  return t.closest("[data-agent-panel-conversation-shell]") ?? t.closest(".ui-tiling-panel-content");
}
function mfC(t) {
  const e = t.anchorBottom ?? t.followupTop - t.promptGap;
  return Math.max(0, Math.floor(e - t.tileTop - GXv));
}
function ffC(t) {
  let e;
  for (const n of t) if (!(n.hidden || n.height <= 0)) {
    if (!n.displaced) return n.bottom;
    e = n.bottom;
  }
  return e;
}
function gfC(t) {
  return Math.min(t.listCap, Math.max(0, t.availableHeight - t.frameHeight));
}
var HXv,
  zhc,
  WXv,
  GXv,
  qXv = L({
    "followup-overlay-height.js"() {
      "use strict";

      E(), v2t(), HXv = "--agent-panel-followup-tray-available-height", zhc = "--agent-panel-followup-list-tray-max-height", WXv = 324, GXv = 8;
    }
  }),
  zXv,
  Vhc,
  VXv,
  Khc,
  f6s,
  Yhc,
  pFn = L({
    "tray-constants.js"() {
      "use strict";

      E(), qXv(), zXv = ["error", "environment-setup-popout", "cloud-approval", "questionnaire", "app-secrets-request", "branch-mismatch", "new-repo-flow-gate", "plugin-confirm"], Vhc = ["queue", "create-repo", "apps-publish", "agent-prs", "fullscreen-conversation", "subagent-tray", "subscriptions", "background-work-platter", "plan", "canvas-preview", "goal", "debug-repro", "usage-details", "context-usage", "browser-preview"], VXv = ["post-picker-model-warning", "new-project-origin-unavailable", "usage-limit-policy", "third-party-usage-nudge", "billing-status", "local-agent-interruption", "worktree-missing", "credit-grant", "grok-bot-contextual-banner", "plugin-installed", "env-setup", "env-setup-in-progress", "env-setup-save", "environment-setup-promo", "new-repo-flow", "pinned-worker-offline"], Khc = 260, f6s = `var(${zhc}, ${Khc}px)`, Yhc = ["tray-anchor:queue", "project-tasks", "tray-anchor:debug-repro", "tray-collapsed:questionnaire", "tray-collapsed:app-secrets-request", "review", "agent-status", "tray-anchor:subagent-tray", "tray-anchor:agent-prs", "tray-anchor:subscriptions", "tray-anchor:background-work-platter", "tray-anchor:canvas-preview", "tray-anchor:plan", "tray-anchor:goal", "local-loop-indicator", "open-desktop", "create-repo", "connect-vercel", "apps-publish", "continue-working", "git-action", "fix-ci", "babysit-pr-in-cloud", "tray-anchor:browser-preview", "design-mode", "branch-mismatch-pill", "branch-mismatch-continue-in-cloud", "cloud-setup-cta", "steer-from-phone", "pinned-skill-*", "plugin-nudge"];
    }
  });
function KXv(t) {
  return {
    activeTrayId: null,
    closedEventKeys: new Set(),
    ownerId: null,
    ownerAutoOpened: !1,
    requestedTrayIds: new Set(),
    scopeKey: t,
    seenEventKeys: new Set()
  };
}
function YXv(t) {
  return n1e(t) && t.presentation.openRequest?.requested === !0;
}
function g6s(t, e) {
  const n = r => {
    const s = t.indexOf(r.id);
    return s === -1 ? t.length : s;
  };
  let i = null;
  for (const r of e) (i === null || n(r) < n(i)) && (i = r);
  return i;
}
function XXv(t, e) {
  return Udt(e) && !t.closedEventKeys.has(e.eventKey);
}
function Xhc(t, e) {
  const n = e.filter(o => o.available),
    i = n.find(o => o.id === t.ownerId),
    r = n.filter(o => Whc(o) && !t.closedEventKeys.has(o.eventKey)),
    s = g6s(zXv, n.filter(o => XXv(t, o))) ?? i ?? g6s(VXv, r);
  return {
    ...t,
    activeTrayId: s?.id ?? null
  };
}
function vfC(t, e) {
  return QXv(KXv(t), {
    descriptors: e,
    scopeKey: t,
    type: "sync"
  });
}
function QXv(t, e) {
  const n = t.scopeKey === e.scopeKey ? t : KXv(e.scopeKey),
    i = e.descriptors.filter(g => g.available),
    r = new Set(n.seenEventKeys),
    s = i.filter(g => {
      const _ = !r.has(g.eventKey);
      return r.add(g.eventKey), _;
    });
  let o = {
    ...n,
    requestedTrayIds: new Set(i.filter(YXv).map(g => g.id)),
    seenEventKeys: r
  };
  const a = i.find(g => g.id === n.ownerId && g.id === n.activeTrayId),
    l = s.some(Whc);
  if (a !== void 0 && l && !i.some(g => XXv(o, g))) {
    const g = s.includes(a) && n1e(a) && a.presentation.autoOpen !== !1;
    o = {
      ...o,
      closedEventKeys: g ? o.closedEventKeys : new Set(o.closedEventKeys).add(a.eventKey),
      ownerId: null,
      ownerAutoOpened: !1
    };
  }
  const c = g6s(Vhc, i.filter(g => YXv(g) && !n.requestedTrayIds.has(g.id)));
  c !== null && (o = ZXv(o, c, i));
  const u = i.find(g => g.id === o.ownerId),
    d = u !== void 0 && n1e(u) && u.presentation.openRequest?.requested !== !1 && !o.closedEventKeys.has(u.eventKey) ? u : void 0;
  d === void 0 && (o = {
    ...o,
    ownerId: null,
    ownerAutoOpened: !1
  });
  const h = o.closedEventKeys,
    p = g6s(Vhc, s.filter(g => g.id !== d?.id && n1e(g) && g.presentation.autoOpen !== !1 && !h.has(g.eventKey))),
    f = o.ownerAutoOpened && d?.presentation.yieldsToAutoOpen === !0;
  return p !== null && (d === void 0 || f) && (o = {
    ...o,
    ownerId: p.id,
    ownerAutoOpened: !0
  }), Xhc(o, i);
}
function _fC(t, e) {
  return e.flatMap(n => {
    const i = LXv(n);
    return i === null || !Udt(n) || !n.available || t.activeTrayId === n.id || !t.closedEventKeys.has(n.eventKey) ? [] : [{
      closeBehavior: i,
      descriptor: n
    }];
  });
}
function bfC(t, e) {
  const n = e.filter(a => a.available),
    i = n.find(a => a.id === t.activeTrayId) ?? null,
    r = i !== null && Udt(i) ? i : null,
    s = n.find(a => a.id === t.ownerId),
    o = s !== void 0 && n1e(s) ? s : null;
  return {
    shown: i,
    blocker: r,
    floating: i !== null && afC(i) ? i : null,
    retainedBlockers: n.filter(Udt).filter(a => a.presentation.keepMountedWhileDisplaced === !0),
    owner: o,
    retainedOwner: o?.presentation.keepMountedWhileDisplaced === !0 ? o : null,
    collapsed: _fC(t, n),
    pillsAllowed: r === null
  };
}
function ZXv(t, e, n) {
  if (!e.available) return t;
  const i = new Set(t.closedEventKeys);
  i.delete(e.eventKey);
  const r = Xhc({
    ...t,
    closedEventKeys: i,
    ownerId: n1e(e) ? e.id : t.ownerId,
    ownerAutoOpened: n1e(e) ? !1 : t.ownerAutoOpened,
    seenEventKeys: new Set(t.seenEventKeys).add(e.eventKey)
  }, n);
  return r.activeTrayId === e.id ? r : t;
}
function yfC(t, e, n) {
  return t.activeTrayId !== e.id || !DXv(e) ? t : Xhc({
    ...t,
    closedEventKeys: new Set(t.closedEventKeys).add(e.eventKey),
    ownerId: t.ownerId === e.id ? null : t.ownerId,
    ownerAutoOpened: t.ownerId === e.id ? !1 : t.ownerAutoOpened
  }, n);
}
function Qhc(t, e) {
  switch (e.type) {
    case "sync":
      return QXv(t, e);
    case "open":
      return ZXv(t, e.descriptor, e.descriptors);
    case "close":
      return yfC(t, e.descriptor, e.descriptors);
    default:
      return e;
  }
}
var SfC = L({
  "followup-tray-controller.js"() {
    "use strict";

    E(), pFn(), hFn();
  }
});
function oPt(t) {
  return NYe.get(t);
}
function Zhc(t, e) {
  const n = e(NYe.get(t) ?? {
    eventGenerations: new Map()
  });
  NYe.delete(t), NYe.set(t, n);
  for (const i of NYe.keys()) {
    if (NYe.size <= JXv) break;
    NYe.delete(i);
  }
}
function kfC(t) {
  return v6s.add(t), () => v6s.delete(t);
}
function wfC(t, e) {
  const n = NYe.get(t);
  if (n?.traysWriter === e) {
    NYe.set(t, {
      ...n,
      traysWriter: void 0
    });
    for (const i of v6s) i();
  }
}
var JXv,
  NYe,
  v6s,
  eQv = L({
    "followup-tray-memory.js"() {
      "use strict";

      E(), JXv = 100, NYe = new Map(), v6s = new Set();
    }
  });
import { c as CfC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as TfC, useLayoutEffect as z7i, useReducer as EfC, useRef as tQv, useState as _6s, useSyncExternalStore as IfC } from "./react-runtime/react/esm-index-production.js";
function b6s(t, e, n) {
  return t === void 0 ? vfC(e, n) : Qhc(t, {
    descriptors: n.map(i => n1e(i) && i.presentation.openRequest !== void 0 ? {
      ...i,
      presentation: {
        ...i.presentation,
        openRequest: {
          ...i.presentation.openRequest,
          requested: i.id === t.ownerId
        }
      }
    } : i),
    scopeKey: e,
    type: "sync"
  });
}
function Jhc(t, e) {
  const n = t?.ownerId ?? null;
  return n !== null && !e.has(n) ? n : null;
}
function xfC(t, e) {
  return e.type === "restore" ? e.state : Qhc(t, e);
}
function AfC(t) {
  return t.map(e => {
    const n = e.presentation.type === "anchored" ? String(e.presentation.openRequest?.requested) : "";
    return [e.id, e.available ? "1" : "0", e.presentation.type, e.eventKey, n].join(":");
  }).join("|");
}
function RfC(t) {
  const e = new Map();
  for (const n of t) n.available && e.set(n.id, n);
  return e;
}
function y6s(t, e) {
  if (!n1e(t)) return;
  const n = t.presentation.openRequest;
  n === void 0 || n.requested === e || n.onRequestChange(e);
}
function epc(t, e) {
  for (const n of t) n.id !== e && y6s(n, !1);
}