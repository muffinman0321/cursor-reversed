function ppc(t) {
  const e = yQv(22),
    {
      header: n,
      status: i,
      hasUnreadMessages: r,
      isArchived: s,
      appearance: o,
      isMigrating: a,
      hasRunningSubagentWork: l
    } = t,
    c = _l(SQv);
  if (o !== void 0) {
    let h;
    e[0] !== c || e[1] !== l || e[2] !== r || e[3] !== n.source || e[4] !== s || e[5] !== a || e[6] !== i ? (h = o4k({
      status: i,
      source: n.source,
      hasUnreadMessages: r,
      isArchived: s,
      isMigrating: a,
      hasRunningSubagentWork: l,
      fullLoaderOnly: c
    }), e[0] = c, e[1] = l, e[2] = r, e[3] = n.source, e[4] = s, e[5] = a, e[6] = i, e[7] = h) : h = e[7];
    const p = h;
    e: switch (p.kind) {
      case "glyph":
        {
          let f;
          return e[8] !== o || e[9] !== p.badge ? (f = T6s(fos, {
            appearance: o,
            badge: p.badge
          }), e[8] = o, e[9] = p.badge, e[10] = f) : f = e[10], f;
        }
      case "loader":
        {
          let f;
          return e[11] !== o || e[12] !== n.id || e[13] !== p.badge ? (f = T6s(fos, {
            appearance: o,
            badge: p.badge,
            loaderSyncKey: n.id
          }), e[11] = o, e[12] = n.id, e[13] = p.badge, e[14] = f) : f = e[14], f;
        }
      case "status-icon":
        break e;
      default:
        return p;
    }
  }
  const u = o?.colorId;
  let d;
  return e[15] !== r || e[16] !== n || e[17] !== s || e[18] !== a || e[19] !== i || e[20] !== u ? (d = T6s(zYw, {
    hasUnreadMessages: r,
    header: n,
    isArchived: s,
    isMigrating: a,
    progressColorId: u,
    status: i
  }), e[15] = r, e[16] = n, e[17] = s, e[18] = a, e[19] = i, e[20] = u, e[21] = d) : d = e[21], d;
}
var SQv,
  _Fn = L({
    "agent-row-leading-icon.react.js"() {
      "use strict";

      E(), lp(), Rt(), C6s(), pu(), Pen(), SQv = "glass_sidebar_full_loader_only";
    }
  });
import { c as AgC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as kQv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wQv(t, e) {
  const n = fQv(t, i => e?.agents.value.find(r => r.id === i));
  return n !== void 0 && jf(n) ? n : void 0;
}
function RgC(t) {
  const e = AgC(24),
    {
      agentReference: n,
      imageActionServices: i,
      resolvePastChatFirstPrompt: r,
      applySelectionSideEffects: s,
      onSkillSelected: o
    } = t,
    a = Qe(Zr),
    l = kdt();
  let c;
  e[0] !== i ? (c = A => PQt({
    services: i,
    source: {
      alt: A.alt,
      src: A.url
    }
  }), e[0] = i, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] !== s || e[3] !== o ? (d = A => {
    s?.(A, o);
  }, e[2] = s, e[3] = o, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== r ? (p = A => kQv(EgC, {
    item: A,
    resolveFirstPrompt: r
  }), e[5] = r, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== l ? (g = A => {
    const P = wQv(A, l);
    return P === void 0 ? void 0 : kQv(hpc, {
      header: P
    });
  }, e[7] = l, e[8] = g) : g = e[8];
  const _ = g;
  let b;
  e[9] !== l ? (b = A => {
    const P = wQv(A, l);
    return P === void 0 ? void 0 : dpc(P);
  }, e[9] = l, e[10] = b) : b = e[10];
  const y = b;
  let S;
  e[11] !== n ? (S = A => cxf(A, P => n.agentEnvironment.resolvePastChatTranscript?.(P) ?? Promise.resolve(void 0)), e[11] = n, e[12] = S) : S = e[12];
  const k = S;
  let w;
  e[13] !== n || e[14] !== a ? (w = A => {
    A === "multitask" && _Fi({
      agentReference: n,
      analyticsService: a,
      entrypoint: "slash"
    });
  }, e[13] = n, e[14] = a, e[15] = w) : w = e[15];
  const T = w;
  let I;
  return e[16] !== u || e[17] !== h || e[18] !== _ || e[19] !== f || e[20] !== y || e[21] !== k || e[22] !== T ? (I = {
    getFullscreenActions: u,
    handlePastedSlashCommandSelect: h,
    renderPastChatTooltip: f,
    renderPastChatIcon: _,
    resolvePastChatChipIcon: y,
    resolvePastChatSelection: k,
    trackMultitaskSlashEntry: T
  }, e[16] = u, e[17] = h, e[18] = _, e[19] = f, e[20] = y, e[21] = k, e[22] = T, e[23] = I) : I = e[23], I;
}
var PgC = L({
  "use-prompt-misc-actions.react.js"() {
    "use strict";

    E(), Wct(), IRt(), ufl(), Ss(), CL(), Yn(), gtn(), Fb(), IgC(), _Fn();
  }
});
import { c as MgC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DgC(t) {
  const e = MgC(10),
    {
      agentReference: n,
      promptInputRef: i,
      promptHistory: r,
      hasAttachmentMedia: s,
      onSubmit: o,
      submitOverride: a
    } = t,
    l = Qe(L0);
  let c;
  e[0] !== n || e[1] !== l || e[2] !== s || e[3] !== o || e[4] !== r || e[5] !== i || e[6] !== a ? (c = h => {
    if (a) return;
    if (!h.hasMentions && !s && (h.commands.length === 1 && h.commands[0]?.id === h6s && !h.hasText || /^(?:\/summarize|\/compact)\s*$/i.test(h.text?.trim() ?? ""))) {
      n.summarize ? n.summarize() : l.triggerManualSummarization(n.composerDataHandle), i.current?.clear();
      return;
    }
    const f = h.text?.trim() ?? "";
    f.length > 0 && r.recordPrompt(f), o(h);
  }, e[0] = n, e[1] = l, e[2] = s, e[3] = o, e[4] = r, e[5] = i, e[6] = a, e[7] = c) : c = e[7];
  const u = u$(c);
  let d;
  return e[8] !== u ? (d = {
    handleSubmitWithHistory: u
  }, e[8] = u, e[9] = d) : d = e[9], d;
}
var NgC = L({
  "use-prompt-submit-with-history.react.js"() {
    "use strict";

    E(), Rt(), PJ(), Yn(), CXv();
  }
});
import { c as s7e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as CQv, cloneElement as LgC, createContext as OgC, isValidElement as TQv, useCallback as k7, useContext as EQv, useEffect as o7e, useId as FgC, useLayoutEffect as IQv, useMemo as xL, useRef as JDe, useState as aPt } from "./react-runtime/react/esm-index-production.js";
import { jsx as yN, Fragment as BgC, jsxs as bFn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UgC(t) {
  return t === "default" ? "primary" : t;
}
function xQv(t) {
  return t.startsWith(fpc) ? t.slice(fpc.length) : void 0;
}
function jgC(t) {
  const e = xQv(t.id);
  if (e === void 0) return;
  const n = t.commandName ?? t.label,
    i = aYm(n),
    r = t.sourceUri ?? n;
  return {
    cacheState: "cached-display",
    id: IZa(r),
    label: t.label,
    fullPath: r,
    badgeAppearance: t.badgeAppearance ?? {
      icon: "lightning",
      colorId: "default"
    },
    description: t.description,
    source: t.managedSkillId !== void 0 ? Yde.MANAGED_SKILL : Yde.REPO_SKILL,
    sourcePath: t.sourceUri ?? i,
    managedSkillId: t.managedSkillId,
    skillFilename: e
  };
}
function $gC(t) {
  const e = xQv(t.id);
  if (e === void 0) return;
  const n = t.slashSubject?.kind === "skill" && t.slashSubject.scope === "workspace" && t.slashSubject.syncEligibility === "server-safe";
  if (!(t.type === "skill" && (t.scope === "repo" || n))) return;
  const r = t.name,
    s = aYm(r);
  return {
    cacheState: "cached-display",
    id: IZa(r),
    label: t.displayName ?? t.name,
    fullPath: r,
    badgeAppearance: t.badgeAppearance ?? {
      icon: "lightning",
      colorId: "default"
    },
    description: t.description,
    source: Yde.REPO_SKILL,
    sourcePath: s,
    skillFilename: e
  };
}
function HgC({
  command: t,
  mappedCustomMode: e,
  requiresCloudResolvableCustomMode: n
}) {
  return n ? $gC(t) ?? (e?.source === Yde.MANAGED_SKILL ? e : void 0) : e;
}
function WgC(t, e) {
  return e || t.source === "cloud" || t.targetEnvironment.type === "new";
}
function GgC(t) {
  const e = vpc.get(t);
  if (e !== void 0) return e;
  const n = w7l(t, AQv);
  return vpc.set(t, n), n;
}
function qgC({
  displayName: t,
  maxMode: e,
  model: n
}) {
  const i = UNg(n, e);
  return i === void 0 ? yN(Dat, {
    title: t,
    description: `Select ${t} for this conversation`
  }) : yN(V6, {
    children: i
  });
}
function mpc(t) {
  const e = s7e(8);
  let n, i;
  e[0] !== t ? ({
    labelsHidden: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = n ? a7e.hidden : void 0;
  let s;
  e[3] !== r ? (s = [a7e.modeChipLabel, r], e[3] = r, e[4] = s) : s = e[4];
  let o;
  return e[5] !== i || e[6] !== s ? (o = yN(uk.CompactVisible, {
    children: yN(DD, {
      ...i,
      labelStyle: s,
      variant: "filled"
    })
  }), e[5] = i, e[6] = s, e[7] = o) : o = e[7], o;
}
function zgC(t, e) {
  return t ? e ? {
    root: [t.root, e.root],
    container: [t.container, e.container],
    header: [t.header, e.header],
    editor: [t.editor, e.editor],
    toolbarLeft: [t.toolbarLeft, e.toolbarLeft],
    toolbarRight: [t.toolbarRight, e.toolbarRight]
  } : t : e;
}
function VgC(t, e) {
  const n = s7e(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = LmC(t, e), n[0] = t, n[1] = e, n[2] = i) : i = n[2], i;
}
function KgC(t) {
  const e = s7e(8),
    {
      children: n,
      presentation: i
    } = t,
    {
      isExpanded: r,
      variant: s
    } = uk.useContext(),
    o = s !== "expanded" && !r,
    a = s === "expanded" ? "bottom-end" : "top-end";
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "glass-3nfvp2 glass-16em4ew glass-euugli glass-6ikm8r glass-10wlt62"
    },
    1: {
      className: "glass-16em4ew glass-euugli glass-6ikm8r glass-10wlt62 glass-3nfvp2 glass-1llgvfb"
    }
  }, e[0] = l) : l = e[0];
  const c = l[(i === "design-overlay") << 0],
    u = o || void 0;
  let d;
  e[1] !== n || e[2] !== a ? (d = yN(E6s.Provider, {
    value: a,
    children: n
  }), e[1] = n, e[2] = a, e[3] = d) : d = e[3];
  let h;
  return e[4] !== c || e[5] !== u || e[6] !== d ? (h = yN("span", {
    ...c,
    "data-compact-collapsed": u,
    "data-glass-model-picker-wrapper": !0,
    children: d
  }), e[4] = c, e[5] = u, e[6] = d, e[7] = h) : h = e[7], h;
}
function YgC(t) {
  const e = s7e(5),
    {
      children: n,
      isRecording: i
    } = t,
    r = i && a7e.voiceRecordingToolbarRight;
  let s;
  e[0] !== r ? (s = [a7e.trailingControls, r], e[0] = r, e[1] = s) : s = e[1];
  let o;
  return e[2] !== n || e[3] !== s ? (o = yN(uk.Toolbar.Right, {
    rootStyle: s,
    children: n
  }), e[2] = n, e[3] = s, e[4] = o) : o = e[4], o;
}
function XgC(t) {
  const e = s7e(5),
    n = EQv(E6s);
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-193iq5w glass-euugli glass-6ikm8r glass-10wlt62"
  }, e[0] = i) : i = e[0];
  const r = i.className,
    s = t.placement ?? n;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = [a7e.modelPickerTrigger, a7e.lockedModelPickerTrigger], e[1] = o) : o = e[1];
  let a;
  return e[2] !== t || e[3] !== s ? (a = yN(O6l, {
    ...t,
    placement: s,
    triggerStyle: o,
    triggerTextClassName: r
  }), e[2] = t, e[3] = s, e[4] = a) : a = e[4], a;
}
function QgC(t) {
  const e = s7e(64);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  e[0] !== t ? ({
    experimentalModelToggle: n,
    isModelCatalogLoading: i,
    limitHitViewModel: r,
    maxModeControlPolicy: s,
    onInteraction: o,
    onMaxModeConfirmed: a,
    onViewPricing: l,
    presentation: c,
    showChevronInTrigger: d,
    showMaxBadgeInTrigger: h,
    showNewModelsDotInTrigger: p,
    showTriggerAlertIcon: f,
    splitVariantDetailInTrigger: g,
    triggerAlertLabel: k,
    tooltipPlacement: _,
    tooltipShortcut: b,
    tooltipShortcutRows: y,
    tooltipTitle: S,
    ...u
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19]);
  const w = EQv(E6s),
    T = u.open === !0;
  let I;
  e[20] !== c || e[21] !== T ? (I = {
    presentation: c,
    open: T
  }, e[20] = c, e[21] = T, e[22] = I) : I = e[22];
  const A = efC(I),
    P = u.placement ?? w,
    M = n?.enabled === !0,
    N = u.hideSearchBar || n?.enabled === !0,
    O = s.toggle.kind === "disabled",
    U = s.toggle.kind === "disabled" ? s.toggle.maxModeToggleDisabledTooltip : void 0;
  let j;
  e[23] !== n || e[24] !== i || e[25] !== c || e[26] !== u.open || e[27] !== d || e[28] !== h || e[29] !== p || e[30] !== f || e[31] !== g || e[32] !== _ || e[33] !== b || e[34] !== y || e[35] !== S || e[36] !== k ? (j = W => {
    const {
        isMaxMode: z,
        models: K,
        selections: G,
        triggerProps: Y
      } = W,
      Q = G.length === 1 ? G[0] : void 0,
      X = hLi(c) && Q !== void 0 && c.compactTrigger.modelIds.includes(Q.modelId) ? c.compactTrigger.formatLabel({
        selection: Q,
        models: K,
        maxMode: z
      }) : void 0;
    return yN(H3n, {
      appearance: "prompt",
      displayNameOverride: n?.enabled === !0 ? n.displayName : X,
      isMaxMode: z,
      loading: i,
      models: K,
      open: u.open,
      selections: G,
      showChevron: d,
      showMaxBadge: h,
      showNewModelsDot: p,
      showTriggerAlertIcon: f,
      splitVariantDetail: g,
      tooltipPlacement: _,
      tooltipShortcut: b,
      tooltipShortcutRows: y,
      tooltipTitle: S,
      triggerAlertLabel: k,
      triggerProps: Y,
      triggerStyle: a7e.modelPickerTrigger,
      triggerTextStyle: a7e.modelPickerTriggerText
    });
  }, e[23] = n, e[24] = i, e[25] = c, e[26] = u.open, e[27] = d, e[28] = h, e[29] = p, e[30] = f, e[31] = g, e[32] = _, e[33] = b, e[34] = y, e[35] = S, e[36] = k, e[37] = j) : j = e[37];
  let $;
  e[38] !== n || e[39] !== r || e[40] !== A || e[41] !== o || e[42] !== a || e[43] !== l || e[44] !== c ? ($ = yN(yLi, {
    experimentalModelToggle: n,
    limitHitViewModel: r,
    menuPresentation: A,
    onInteraction: o,
    onMaxModeConfirmed: a,
    onViewPricing: l,
    presentation: c
  }), e[38] = n, e[39] = r, e[40] = A, e[41] = o, e[42] = a, e[43] = l, e[44] = c, e[45] = $) : $ = e[45];
  let H;
  return e[46] !== s.hideMaxToggle || e[47] !== s.maxModeActionMode || e[48] !== A || e[49] !== o || e[50] !== u || e[51] !== p || e[52] !== P || e[53] !== M || e[54] !== N || e[55] !== O || e[56] !== U || e[57] !== j || e[58] !== $ || e[59] !== _ || e[60] !== b || e[61] !== y || e[62] !== S ? (H = yN(uk.ModelPicker, {
    ...u,
    menuPresentation: A,
    showNewModelsDot: p,
    selectionFocusTarget: "host",
    placement: P,
    disableNamedModelSelection: M,
    hideMaxToggle: s.hideMaxToggle,
    hideSearchBar: N,
    maxModeActionMode: s.maxModeActionMode,
    maxModeToggleDisabled: O,
    maxModeToggleDisabledTooltip: U,
    onInteraction: o,
    tooltipPlacement: _,
    tooltipShortcut: b,
    tooltipShortcutRows: y,
    tooltipTitle: S,
    trigger: j,
    children: $
  }), e[46] = s.hideMaxToggle, e[47] = s.maxModeActionMode, e[48] = A, e[49] = o, e[50] = u, e[51] = p, e[52] = P, e[53] = M, e[54] = N, e[55] = O, e[56] = U, e[57] = j, e[58] = $, e[59] = _, e[60] = b, e[61] = y, e[62] = S, e[63] = H) : H = e[63], H;
}
function ZgC(t) {
  const e = s7e(12),
    {
      anchoredTrays: n,
      hashMenu: i,
      mentionSuggestions: r,
      onMentionMenuTelemetry: s,
      onSlashMenuTelemetry: o,
      onSlashSessionStart: a,
      onToggleSlashMenuSkillPin: l,
      pinnedSkillIds: c,
      slashCommands: u,
      slashRankingContext: d,
      skillPinningEnabled: h
    } = t;
  let p;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== l || e[7] !== c || e[8] !== h || e[9] !== u || e[10] !== d ? (p = DmC({
    anchoredTrays: n,
    hashMenu: i,
    mentionSuggestions: r,
    onMentionMenuTelemetry: s,
    onSlashMenuTelemetry: o,
    onSlashSessionStart: a,
    onToggleSlashMenuSkillPin: l,
    pinnedSkillIds: c,
    slashCommands: u,
    slashRankingContext: d,
    skillPinningEnabled: h
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = h, e[9] = u, e[10] = d, e[11] = p) : p = e[11], p;
}
function JgC(t) {
  const e = s7e(8),
    {
      composerId: n,
      isOpen: i,
      onCycleHotkeyParameter: r,
      onOpen: s,
      promptInputRef: o
    } = t;
  let a;
  e[0] !== o ? (a = () => o.current?.editor?.view?.hasFocus?.() ?? !1, e[0] = o, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== n || e[3] !== l || e[4] !== i || e[5] !== r || e[6] !== s ? (c = {
    composerId: n,
    kind: "main",
    isFocused: l,
    isOpen: i,
    onCycleHotkeyParameter: r,
    onOpen: s
  }, e[2] = n, e[3] = l, e[4] = i, e[5] = r, e[6] = s, e[7] = c) : c = e[7], Zzl(c);
}
function evC(t) {
  const e = s7e(10);
  let n;
  return e[0] !== t.agentReference || e[1] !== t.commandService || e[2] !== t.composerFileService || e[3] !== t.cursorCommandsService || e[4] !== t.cursorRulesService || e[5] !== t.environmentService || e[6] !== t.openerService || e[7] !== t.rootPathService || e[8] !== t.workspaceContextService ? (n = i => {
    const r = fdv(t.agentReference, {
      commandService: t.commandService,
      cursorRulesService: t.cursorRulesService,
      cursorCommandsService: t.cursorCommandsService,
      openerService: t.openerService,
      environmentService: t.environmentService,
      workspaceContextService: t.workspaceContextService,
      pathService: t.rootPathService,
      composerFileService: t.composerFileService
    });
    r && _gl(i, r);
  }, e[0] = t.agentReference, e[1] = t.commandService, e[2] = t.composerFileService, e[3] = t.cursorCommandsService, e[4] = t.cursorRulesService, e[5] = t.environmentService, e[6] = t.openerService, e[7] = t.rootPathService, e[8] = t.workspaceContextService, e[9] = n) : n = e[9], u$(n);
}
function tvC(t) {
  const e = s7e(2);
  let n;
  return e[0] !== t ? (n = i => ZAf(i, t), e[0] = t, e[1] = n) : n = e[1], u$(n);
}
function nvC(t, e) {
  const n = s7e(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = (s, o) => {
    yVl(s, t, e, o);
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2], u$(i);
}