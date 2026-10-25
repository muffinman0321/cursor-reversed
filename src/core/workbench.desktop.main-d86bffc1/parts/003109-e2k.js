function e2k(e) {
  const t = VNk(63),
    {
      isGlass: n,
      trackSettingChange: i,
      settingsWorkspace: r,
      defaultEnvironmentEntry: s
    } = e,
    o = qi(Co),
    a = qi(_n),
    c = qi(pye),
    l = ST(THe),
    u = FH(c, i2k),
    [h, p] = zH(wSi, 1),
    [g, f] = zH(Qre, "queue"),
    [v, b] = zH(uMe, "interrupt"),
    [y, w] = zH(uSi, $Fe.defaultValue),
    [E, x] = zH(ISi, "auto"),
    A = ST("agent_context_injection"),
    M = g === "send" ? "queue" : g,
    D = v === "steer" ? "steer" : "interrupt",
    L = ult("chatSubmitOnCmdEnter") ?? !1,
    O = ult("composerAutocompleteHeuristicsEnabled") ?? !1,
    F = ult("modelNudgesEnabled") ?? !0,
    H = PL(o, n2k);
  let B;
  t[0] !== h || t[1] !== n || t[2] !== p || t[3] !== i ? (B = n ? null : r3(to.Entry, {
    description: "Adjust the conversation text size",
    label: "Text Size",
    children: r3(_1, {
      onValueChange: fe => {
        if (fe === null) return;
        const me = Number.parseFloat(fe);
        Number.isNaN(me) || (p(me), i("chat_text_size", "agents", me));
      },
      options: ESi.map(t2k),
      placement: "bottom-end",
      value: `${h}`
    })
  }), t[0] = h, t[1] = n, t[2] = p, t[3] = i, t[4] = B) : B = t[4];
  const G = L === !0;
  let j;
  t[5] !== a || t[6] !== i ? (j = fe => {
    Lv(a, "chatSubmitOnCmdEnter", fe), i("chat_submit_on_cmd_enter", "agents", fe);
  }, t[5] = a, t[6] = i, t[7] = j) : j = t[7];
  let q;
  t[8] !== G || t[9] !== j ? (q = r3(to.Entry, {
    description: `${Di ? "\u2318Enter" : "Ctrl+Enter"} submits chat, Enter inserts a newline, and primary actions move to ${Di ? "\u2325\u2318Enter" : "Ctrl+Alt+Enter"}`,
    label: `Submit with ${Di ? "\u2318 + " : "Ctrl + "}Enter`,
    children: r3(eM, {
      checked: G,
      onCheckedChange: j
    })
  }), t[8] = G, t[9] = j, t[10] = q) : q = t[10];
  let z;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (z = ["model default", "last used model", "model nudges", "model suggestions", "model auto switching"], t[11] = z) : z = t[11];
  let Y;
  t[12] !== a || t[13] !== i ? (Y = fe => {
    if (fe === null) return;
    const me = fe === "cursor-default";
    Lv(a, "modelNudgesEnabled", me), i("model_recommendations_enabled", "agents", me);
  }, t[12] = a, t[13] = i, t[14] = Y) : Y = t[14];
  let Z;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (Z = [{
    value: "cursor-default",
    label: "Cursor Default"
  }, {
    value: "last-model-used",
    label: "Last Used"
  }], t[15] = Z) : Z = t[15];
  const X = F ? "cursor-default" : "last-model-used";
  let K;
  t[16] !== Y || t[17] !== X ? (K = r3(to.Entry, {
    description: "What model new agents use by default",
    label: "Default Model",
    searchAliases: z,
    children: r3(_1, {
      onValueChange: Y,
      options: Z,
      placement: "bottom-end",
      value: X
    })
  }), t[16] = Y, t[17] = X, t[18] = K) : K = t[18];
  let Q;
  t[19] !== D || t[20] !== M || t[21] !== g || t[22] !== b || t[23] !== f || t[24] !== A || t[25] !== a || t[26] !== i ? (Q = A ? O9m(ZNk, {
    children: [r3(to.Entry, {
      description: "Choose the default behavior of messages sent while Agent is working",
      id: Qir,
      label: "New Messages",
      searchAliases: ["steer", "steering", "interrupt", "send now", "queue messages"],
      children: r3(_1, {
        "aria-label": "New Messages",
        contentWidth: 280,
        onValueChange: fe => {
          fe !== null && (f(fe), Lv(a, "steerQueuedMessagesNuxDismissed", !0), Lv(a, "firstSteerNoticeShown", !0), i("queue_messages_behavior", "agents", fe));
        },
        options: QNk,
        placement: "bottom-end",
        renderTrigger: (fe, me) => r3(T1n, {
          ...fe,
          open: me.open,
          size: "md",
          children: F9m[M] ?? "Queue"
        }),
        value: M
      })
    }), r3(to.Entry, {
      description: "Choose the default behavior of messages sent from the queue",
      label: "Manually Sent Messages from Queue",
      searchAliases: ["steer", "interrupt", "send now", "queue"],
      children: r3(_1, {
        "aria-label": "Manually Sent Messages from Queue",
        contentWidth: 280,
        onValueChange: fe => {
          fe !== null && (b(fe), Lv(a, "steerQueuedMessagesNuxDismissed", !0), i("queue_manual_send_behavior", "agents", fe));
        },
        options: JNk,
        placement: "bottom-end",
        renderTrigger: (fe, me) => r3(T1n, {
          ...fe,
          open: me.open,
          size: "md",
          children: F9m[D] ?? "Interrupt"
        }),
        value: D
      })
    })]
  }) : r3(to.Entry, {
    description: "Adjust the default behavior of sending a message while Agent is running",
    id: Qir,
    label: "Queue Messages",
    searchAliases: ["steer", "steering", "interrupt", "send now"],
    children: r3(_1, {
      onValueChange: fe => {
        fe !== null && (f(fe), i("queue_messages_behavior", "agents", fe));
      },
      options: _Lk,
      placement: "bottom-end",
      value: g === "send" || g === "steer" ? "queue" : g
    })
  }), t[19] = D, t[20] = M, t[21] = g, t[22] = b, t[23] = f, t[24] = A, t[25] = a, t[26] = i, t[27] = Q) : Q = t[27];
  let te;
  t[28] !== y || t[29] !== n || t[30] !== w || t[31] !== i ? (te = n ? null : r3(to.Entry, {
    description: $Fe.description,
    label: $Fe.label,
    searchAliases: $Fe.searchAliases,
    children: r3(eM, {
      checked: y,
      onCheckedChange: fe => {
        w(fe), i("code_block_word_wrap", "agents", fe);
      }
    })
  }), t[28] = y, t[29] = n, t[30] = w, t[31] = i, t[32] = te) : te = t[32];
  let ee;
  t[33] !== x || t[34] !== i || t[35] !== u || t[36] !== E ? (ee = u ? r3(to.Entry, {
    description: "When to show the usage summary at the bottom of the chat pane",
    label: "Usage Summary",
    children: r3(_1, {
      onValueChange: fe => {
        fe !== null && (x(fe), i("usage_summary_display", "agents", fe));
      },
      options: bLk,
      placement: "bottom-end",
      value: E
    })
  }) : null, t[33] = x, t[34] = i, t[35] = u, t[36] = E, t[37] = ee) : ee = t[37];
  const ne = O === !0;
  let oe;
  t[38] !== a ? (oe = fe => {
    Lv(a, "composerAutocompleteHeuristicsEnabled", fe);
  }, t[38] = a, t[39] = oe) : oe = t[39];
  let ce;
  t[40] !== ne || t[41] !== oe ? (ce = r3(to.Entry, {
    description: "Contextual suggestions while prompting Agent",
    label: "Agent Autocomplete",
    children: r3(eM, {
      checked: ne,
      onCheckedChange: oe
    })
  }), t[40] = ne, t[41] = oe, t[42] = ce) : ce = t[42];
  let le;
  t[43] !== o || t[44] !== i ? (le = fe => {
    o.setApplicationUserPersistentStorage("composerState", me => ({
      ...me,
      autoApproveModeTransitions: fe,
      autoApprovedModeTransitions: [],
      autoRejectedModeTransitions: fe ? [] : me?.autoRejectedModeTransitions ?? []
    })), i("auto_approve_mode_transitions", "agents", fe);
  }, t[43] = o, t[44] = i, t[45] = le) : le = t[45];
  let ue;
  t[46] !== H || t[47] !== le ? (ue = r3(to.Entry, {
    description: "Allow agent to switch to modes like Plan or Debug without asking. When off, Cursor asks first, but skips if unanswered within 15 seconds.",
    label: "Auto-Approve Mode Transitions",
    children: r3(eM, {
      checked: H,
      onCheckedChange: le
    })
  }), t[46] = H, t[47] = le, t[48] = ue) : ue = t[48];
  let de;
  t[49] !== r || t[50] !== l ? (de = l ? null : r3(M9m, {
    placement: "agents",
    settingsWorkspace: r
  }), t[49] = r, t[50] = l, t[51] = de) : de = t[51];
  let pe;
  return t[52] !== s || t[53] !== B || t[54] !== Q || t[55] !== te || t[56] !== ee || t[57] !== ce || t[58] !== ue || t[59] !== de || t[60] !== q || t[61] !== K ? (pe = r3(Vv, {
    title: "Conversation",
    children: O9m(to.Root, {
      accessibleLabel: "Conversation",
      children: [B, q, s, K, Q, te, ee, ce, ue, de]
    })
  }), t[52] = s, t[53] = B, t[54] = Q, t[55] = te, t[56] = ee, t[57] = ce, t[58] = ue, t[59] = de, t[60] = q, t[61] = K, t[62] = pe) : pe = t[62], pe;
}
function t2k(e) {
  return {
    value: `${e}`,
    label: vLk(e)
  };
}
function n2k(e) {
  return Ior(e.composerState);
}
function i2k(e) {
  return e.usageDisplayEnabled();
}
I(), mi(), xo(), qn(), UTe(), Na(), sd();
import { c as B9m } from "./react-runtime/react/esm-compiler-runtime-production.js";
V2(), Ec(), mne(), Vn();
import { jsx as C7, jsxs as U9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function r2k(e) {
  const t = B9m(24),
    {
      trackSettingChange: n
    } = e,
    i = qi(_n),
    r = qi(jhe);
  let s;
  t[0] !== r ? (s = E => {
    const x = r.onDidChangeGlobal(() => E());
    return () => x.dispose();
  }, t[0] = r, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== r ? (a = () => r.shouldHideInlineDiffs(), t[2] = r, t[3] = a) : a = t[3];
  const c = zx(o, a),
    l = ult("jumpOnDiffAccept"),
    u = ult("autoFormatOnAgentFinish"),
    h = !c;
  let p;
  t[4] !== r ? (p = E => {
    r.setNoInlineDiffsSetting(!E);
  }, t[4] = r, t[5] = p) : p = t[5];
  let g;
  t[6] !== h || t[7] !== p ? (g = C7(to.Entry, {
    description: "Show inline diff decorations in the editor instead of only showing changes in the review panel",
    label: "Inline Diffs",
    children: C7(eM, {
      checked: h,
      onCheckedChange: p
    })
  }), t[6] = h, t[7] = p, t[8] = g) : g = t[8];
  let f;
  t[9] !== c || t[10] !== l || t[11] !== i || t[12] !== n ? (f = c ? null : C7(to.Entry, {
    description: `Automatically jump to the next diff when accepting changes with ${Di ? "\u2318" : "Ctrl+"}Y`,
    label: "Jump to Next Diff on Accept",
    children: C7(eM, {
      checked: l ?? !0,
      onCheckedChange: E => {
        Lv(i, "jumpOnDiffAccept", E), n("jump_on_diff_accept", "applying_changes", E);
      }
    })
  }), t[9] = c, t[10] = l, t[11] = i, t[12] = n, t[13] = f) : f = t[13];
  const v = u === !0;
  let b;
  t[14] !== i || t[15] !== n ? (b = E => {
    Lv(i, "autoFormatOnAgentFinish", E), n("auto_format_on_agent_finish", "applying_changes", E);
  }, t[14] = i, t[15] = n, t[16] = b) : b = t[16];
  let y;
  t[17] !== v || t[18] !== b ? (y = C7(to.Entry, {
    description: "Automatically format files when the agent finishes",
    label: "Auto Format on Agent Finish",
    children: C7(eM, {
      checked: v,
      onCheckedChange: b
    })
  }), t[17] = v, t[18] = b, t[19] = y) : y = t[19];
  let w;
  return t[20] !== g || t[21] !== f || t[22] !== y ? (w = C7(Vv, {
    title: "Applying Changes",
    children: U9m(to.Root, {
      accessibleLabel: "Applying Changes",
      children: [g, f, y]
    })
  }), t[20] = g, t[21] = f, t[22] = y, t[23] = w) : w = t[23], w;
}
function s2k(e) {
  const t = B9m(39),
    {
      isGlass: n,
      trackSettingChange: i
    } = e,
    r = qi(Co),
    [s, o] = zH(lMe, HFe.defaultValue),
    [a, c] = zH(T_n, lSi),
    l = PL(r, l2k),
    u = PL(r, c2k),
    h = PL(r, a2k),
    p = PL(r, o2k);
  let g;
  t[0] !== r || t[1] !== i ? (g = M => {
    r.setApplicationUserPersistentStorage("composerState", "useLegacyTerminalTool", M), i("legacy_terminal_tool", "inline_terminal", M);
  }, t[0] = r, t[1] = i, t[2] = g) : g = t[2];
  let f;
  t[3] !== g || t[4] !== l ? (f = C7(to.Entry, {
    description: "Use the legacy terminal tool in agent mode, for use on systems with unsupported shell configurations",
    label: "Legacy Terminal Tool",
    children: C7(eM, {
      checked: l,
      onCheckedChange: g
    })
  }), t[3] = g, t[4] = l, t[5] = f) : f = t[5];
  let v;
  t[6] !== n || t[7] !== r || t[8] !== u || t[9] !== i ? (v = n ? null : C7(to.Entry, {
    description: "Show Add to Chat & Quick Edit buttons when selecting code",
    label: "Toolbar on Selection",
    children: C7(eM, {
      checked: u,
      onCheckedChange: M => {
        r.setApplicationUserPersistentStorage("hideChatEditTooltip", !M), i("toolbar_on_selection", "inline_terminal", M);
      }
    })
  }), t[6] = n, t[7] = r, t[8] = u, t[9] = i, t[10] = v) : v = t[10];
  let b;
  t[11] !== r || t[12] !== i ? (b = M => {
    r.setApplicationUserPersistentStorage("shouldAutoParseCmdKLinks", M), i("auto_parse_links", "inline_terminal", M);
  }, t[11] = r, t[12] = i, t[13] = b) : b = t[13];
  let y;
  t[14] !== h || t[15] !== b ? (y = C7(to.Entry, {
    description: `Automatically parse links when pasted into Quick Edit (${Di ? "\u2318" : "Ctrl+"}K) input`,
    label: "Auto-Parse Links",
    children: C7(eM, {
      checked: h,
      onCheckedChange: b
    })
  }), t[14] = h, t[15] = b, t[16] = y) : y = t[16];
  let w;
  t[17] !== n || t[18] !== o || t[19] !== s || t[20] !== i ? (w = n ? null : C7(to.Entry, {
    description: HFe.description,
    label: HFe.label,
    searchAliases: HFe.searchAliases,
    children: C7(eM, {
      checked: s,
      onCheckedChange: M => {
        o(M), i("themed_diff_background", "inline_terminal", M);
      }
    })
  }), t[17] = n, t[18] = o, t[19] = s, t[20] = i, t[21] = w) : w = t[21];
  let E;
  t[22] !== n || t[23] !== r || t[24] !== p || t[25] !== i ? (E = n ? null : C7(to.Entry, {
    description: `Show a hint for ${Di ? "\u2318" : "Ctrl+"}K in the Terminal`,
    label: "Terminal Hint",
    children: C7(eM, {
      checked: p,
      onCheckedChange: M => {
        r.setApplicationUserPersistentStorage("hideTerminalTooltip", !M), i("terminal_hint", "inline_terminal", M);
      }
    })
  }), t[22] = n, t[23] = r, t[24] = p, t[25] = i, t[26] = E) : E = t[26];
  let x;
  t[27] !== n || t[28] !== c || t[29] !== a || t[30] !== i ? (x = n ? null : C7(to.Entry, {
    description: "Use a preview box instead of streaming responses directly into the shell",
    id: YDo,
    label: `Preview Box for Terminal ${Di ? "\u2318" : "Ctrl+"}K`,
    children: C7(eM, {
      checked: a,
      onCheckedChange: M => {
        c(M), i("terminal_preview_box", "inline_terminal", M);
      }
    })
  }), t[27] = n, t[28] = c, t[29] = a, t[30] = i, t[31] = x) : x = t[31];
  let A;
  return t[32] !== f || t[33] !== v || t[34] !== y || t[35] !== w || t[36] !== E || t[37] !== x ? (A = C7(Vv, {
    title: "Terminal and Editing",
    children: U9m(to.Root, {
      accessibleLabel: "Terminal and Editing",
      children: [f, v, y, w, E, x]
    })
  }), t[32] = f, t[33] = v, t[34] = y, t[35] = w, t[36] = E, t[37] = x, t[38] = A) : A = t[38], A;
}
function o2k(e) {
  return e.hideTerminalTooltip === !1;
}
function a2k(e) {
  return e.shouldAutoParseCmdKLinks !== !1;
}
function c2k(e) {
  return e.hideChatEditTooltip !== !0;
}
function l2k(e) {
  return e.composerState.useLegacyTerminalTool ?? !1;
}
I(), mi();
import { c as u2k } from "./react-runtime/react/esm-compiler-runtime-production.js";
sd(), V2(), NC(), uP(), Ec(), Vn();
import { jsx as IJn, jsxs as d2k } from "./react-runtime/react/esm-jsx-runtime-production.js";
function h2k(e) {
  const t = u2k(13),
    {
      isGlass: n
    } = e,
    i = qi(_n),
    r = qi(BR),
    s = ST("import_cc_conversation"),
    o = ST("import_cc_conversation_default"),
    a = n && s,
    c = _j(i, "thirdPartyExtensibilityEnabled") ?? !1,
    l = _j(i, "importClaudeCodeAgents", o) ?? !1,
    u = c === !0;
  let h;
  t[0] !== r || t[1] !== i ? (h = v => {
    Lv(i, "thirdPartyExtensibilityEnabled", v), r.refresh();
  }, t[0] = r, t[1] = i, t[2] = h) : h = t[2];
  let p;
  t[3] !== u || t[4] !== h ? (p = IJn(to.Entry, {
    description: "Automatically import agent configs from other tools",
    id: Xir,
    label: "Include Third-Party Plugins, Skills, and Other Configs",
    children: IJn(eM, {
      checked: u,
      onCheckedChange: h
    })
  }), t[3] = u, t[4] = h, t[5] = p) : p = t[5];
  let g;
  t[6] !== l || t[7] !== a || t[8] !== i ? (g = a ? IJn(to.Entry, {
    description: "Sync chats and continue them in Cursor",
    id: XDo,
    label: "Import Claude Code Conversations",
    children: IJn(eM, {
      checked: l === !0,
      onCheckedChange: v => {
        Lv(i, "importClaudeCodeAgents", v);
      }
    })
  }) : null, t[6] = l, t[7] = a, t[8] = i, t[9] = g) : g = t[9];
  let f;
  return t[10] !== p || t[11] !== g ? (f = IJn(Vv, {
    title: "Third-Party Imports",
    children: d2k(to.Root, {
      accessibleLabel: "Third-Party Imports",
      children: [p, g]
    })
  }), t[10] = p, t[11] = g, t[12] = f) : f = t[12], f;
}
I(), qn(), Ar(), Na(), sd(), g9();
import { c as xJn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ZAr, useState as xLa } from "./react-runtime/react/esm-index-production.js";
kTt(), irt(), DA(), WR(), wo(), Vw(), Mp(), uP(), Ec(), kmr(), Xa(), Vn();
function p2k() {
  const e = xJn(3),
    t = qi(Jd),
    n = ST("composer_sandbox_settings_visible"),
    i = ST("sandbox_force_disable_win32"),
    [r, s] = xLa(void 0);
  let o, a;
  return e[0] !== t ? (o = () => {
    let c = !1;
    return t.getEnvironment().then(l => {
      c || s(l?.os ?? dp);
    }).catch(() => {
      c || s(dp);
    }), () => {
      c = !0;
    };
  }, a = [t], e[0] = t, e[1] = o, e[2] = a) : (o = e[1], a = e[2]), ZAr(o, a), r === void 0 || !n ? !1 : !(r === Wl.Windows && i);
}
function m2k(e) {
  const t = xJn(3),
    [n, i] = xLa(0);
  let r, s;
  return t[0] !== e ? (r = () => {
    const o = e.onDidChangePermissionsFile(() => i(g2k));
    return () => o.dispose();
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), ZAr(r, s), n;
}
function g2k(e) {
  return e + 1;
}
function f2k() {
  const e = xJn(6),
    t = qi(PC),
    n = qi(e2e),
    i = qi(Jy),
    r = qi(Co),
    s = m2k(n);
  let o;
  return e[0] !== t || e[1] !== n || e[2] !== i || e[3] !== s || e[4] !== r ? (o = {
    composerModesService: t,
    effectiveAllowlistService: n,
    modelConfigService: i,
    reactiveStorageService: r,
    permissionsFileVersion: s
  }, e[0] = t, e[1] = n, e[2] = i, e[3] = s, e[4] = r, e[5] = o) : o = e[5], FH(o, v2k);
}
function v2k(e) {
  const t = e.reactiveStorageService.applicationUserPersistentStorage.composerState,
    n = e.composerModesService.getModeAutoRun("agent"),
    i = e.composerModesService.getModeFullAutoRun("agent"),
    r = e.composerModesService.getModeSmartModeAutoRun("agent"),
    s = n ? i ? Fm.FULL_YOLO : r ? Fm.SMART_AUTO : Fm.YOLO : Fm.ASK_EVERY_TIME;
  return {
    settings: lE(),
    currentAutoRunMode: s,
    terminalAllowlist: e.effectiveAllowlistService.getEffectiveTerminalAllowlist(),
    mcpAllowlist: e.effectiveAllowlistService.getEffectiveMcpAllowlist(),
    terminalAllowlistSource: e.effectiveAllowlistService.getEffectiveTerminalAllowlistSource(),
    mcpAllowlistSource: e.effectiveAllowlistService.getEffectiveMcpAllowlistSource(),
    canEditTerminalAllowlist: e.effectiveAllowlistService.canAddToAllowlistFromIde("terminal"),
    canAddMcpAllowlistFromIde: e.effectiveAllowlistService.canAddToAllowlistFromIde("mcp"),
    permissionsFileApprovalMode: e.effectiveAllowlistService.getEffectivePermissionsFileApprovalMode(),
    permissionsFileApprovalModeSource: e.effectiveAllowlistService.getEffectivePermissionsFileApprovalModeSource(),
    hasAdminConfiguredPermissionsFilePaths: e.effectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths(),
    permissionsFileConstrainsUnrestrictedMode: e.effectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
    smartModeClassifierModelsAvailable: e.modelConfigService.hasSmartModeClassifierModel(),
    legacyTerminalEnabled: t.useLegacyTerminalTool ?? !1,
    storedSmartAllowlistEnabled: t.smartAllowlistEnabled ?? !0,
    commandDenylist: t.yoloCommandDenylist ?? [],
    webFetchDomainAllowlist: t.webFetchDomainAllowlist ?? [],
    sandboxReadBoundary: e.effectiveAllowlistService.getSandboxJsonReadBoundary(),
    sandboxReadAllowlist: e.effectiveAllowlistService.getSandboxJsonReadAllowlist(),
    sandboxReadBoundarySource: e.effectiveAllowlistService.getSandboxJsonReadBoundarySource(),
    sandboxReadAllowlistSource: e.effectiveAllowlistService.getSandboxJsonReadAllowlistSource()
  };
}
function _2k() {
  const e = xJn(57),
    t = qi(PC),
    n = qi(e2e),
    i = qi(m0),
    r = qi(Ko),
    s = qi(Co),
    o = qi(_n),
    a = qi(Xs),
    c = f2k(),
    l = p2k(),
    u = ult("sandboxSupported"),
    h = ult("sandboxAutoRunSettingEnabled"),
    p = ult("sandboxNetworkDefault") ?? "user_config_with_defaults";
  let g;
  e[0] !== o ? (g = pe => {
    Lv(o, "sandboxAutoRunSettingEnabled", pe);
  }, e[0] = o, e[1] = g) : g = e[1];
  const f = g;
  let v;
  e[2] !== o ? (v = pe => {
    Lv(o, "sandboxNetworkDefault", pe);
  }, e[2] = o, e[3] = v) : v = e[3];
  const b = v,
    y = Pva({
      settings: c.settings,
      legacyTerminalEnabled: c.legacyTerminalEnabled,
      sandboxSupported: u === !0,
      sandboxSettingsGateEnabled: l
    }),
    w = b2k(a, o, c.settings),
    E = h === !0 || c.settings.isAdminControlled && y,
    x = !c.settings.isAdminControlled || c.settings.enableSmartAuto,
    A = W4h({
      autoRun: c.currentAutoRunMode !== Fm.ASK_EVERY_TIME,
      smartAutoRun: x && c.currentAutoRunMode === Fm.SMART_AUTO,
      fullAutoRun: c.currentAutoRunMode === Fm.FULL_YOLO,
      sandboxAutoRun: E,
      isDisabledByAdmin: c.settings.isDisabledByAdmin,
      isAdminControlled: c.settings.isAdminControlled,
      enableAllowlistMode: c.settings.enableAllowlistMode,
      enableRunEverything: c.settings.enableRunEverything,
      enableSmartAuto: x,
      allowedCommandsLength: c.terminalAllowlist.length,
      mcpAllowedToolsLength: c.mcpAllowlist.length,
      canUseYoloWithSandbox: y && c.settings.sandboxingControls?.sandboxing !== "disabled",
      permissionsFileConstrainsUnrestrictedMode: c.permissionsFileConstrainsUnrestrictedMode,
      permissionsFileApprovalMode: c.permissionsFileApprovalMode
    }),
    M = !c.hasAdminConfiguredPermissionsFilePaths || c.terminalAllowlist.length > 0 || c.mcpAllowlist.length > 0 || c.settings.sandboxingControls?.sandboxing === "enabled" && y,
    D = c.settings.isAdminControlled ? c.settings.enableAllowlistMode : M;
  let L;
  e[4] !== x || e[5] !== c.permissionsFileConstrainsUnrestrictedMode || e[6] !== c.settings.isDisabledByAdmin || e[7] !== c.smartModeClassifierModelsAvailable ? (L = ZLo({
    enableSmartAuto: x,
    smartModeClassifierModelsAvailable: c.smartModeClassifierModelsAvailable,
    isDisabledByAdmin: c.settings.isDisabledByAdmin,
    permissionsFileConstrainsUnrestrictedMode: c.permissionsFileConstrainsUnrestrictedMode
  }), e[4] = x, e[5] = c.permissionsFileConstrainsUnrestrictedMode, e[6] = c.settings.isDisabledByAdmin, e[7] = c.smartModeClassifierModelsAvailable, e[8] = L) : L = e[8];
  const O = L,
    F = (!c.settings.isAdminControlled && !c.hasAdminConfiguredPermissionsFilePaths || c.settings.enableRunEverything === !0) && !c.permissionsFileConstrainsUnrestrictedMode,
    H = D && y,
    B = O && y;
  let G;
  e[9] !== F || e[10] !== O || e[11] !== D || e[12] !== H || e[13] !== B ? (G = {
    canUseYoloMode: D,
    canUseSandboxYoloMode: H,
    canUseSmartAutoMode: O,
    canUseSandboxSmartAutoMode: B,
    canUseRunEverythingMode: F
  }, e[9] = F, e[10] = O, e[11] = D, e[12] = H, e[13] = B, e[14] = G) : G = e[14];
  const j = G,
    q = !c.settings.isDisabledByAdmin && c.permissionsFileApprovalMode === void 0 && (c.settings.isAdminControlled || !c.hasAdminConfiguredPermissionsFilePaths);
  let z;
  e[15] !== t || e[16] !== f ? (z = pe => {
    const fe = me => {
      const {
        autoRun: Ce,
        fullAutoRun: ye,
        smartAutoRun: ke,
        sandbox: Re
      } = me;
      t.setModeAutoRun("agent", Ce), t.setModeFullAutoRun("agent", ye), t.setModeSmartModeAutoRun("agent", ke), f(Re);
    };
    e: switch (pe) {
      case Fm.ASK_EVERY_TIME:
        {
          fe({
            autoRun: !1,
            fullAutoRun: !1,
            smartAutoRun: !1,
            sandbox: !1
          });
          break e;
        }
      case Fm.YOLO:
        {
          fe({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !1,
            sandbox: !1
          });
          break e;
        }
      case Fm.YOLO_WITH_SANDBOX:
        {
          fe({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !1,
            sandbox: !0
          });
          break e;
        }
      case Fm.SMART_AUTO:
        {
          fe({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !0,
            sandbox: !1
          });
          break e;
        }
      case Fm.SMART_AUTO_WITH_SANDBOX:
        {
          fe({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !0,
            sandbox: !0
          });
          break e;
        }
      case Fm.FULL_YOLO:
        fe({
          autoRun: !0,
          fullAutoRun: !0,
          smartAutoRun: !1,
          sandbox: !1
        });
    }
  }, e[15] = t, e[16] = f, e[17] = z) : z = e[17];
  const Y = z;
  let Z;
  e[18] !== i || e[19] !== s ? (Z = async pe => {
    if (s.applicationUserPersistentStorage.composerState.doNotShowYoloModeWarningAgain) return !0;
    const fe = pe === Fm.YOLO_WITH_SANDBOX || pe === Fm.SMART_AUTO_WITH_SANDBOX;
    return (await i.openDialog({
      title: `About ${fe ? "Sandbox" : "Allowlist"}`,
      primaryButton: {
        id: "continue",
        label: "Continue"
      },
      cancelButton: {
        id: "cancel",
        label: "Cancel"
      },
      dialogIcon: Ft.fromId("info"),
      dialogIconColor: "var(--cursor-text-secondary)",
      message: lNo(fe)
    })) === "cancel" ? !1 : (s.setApplicationUserPersistentStorage("composerState", "doNotShowYoloModeWarningAgain", !0), !0);
  }, e[18] = i, e[19] = s, e[20] = Z) : Z = e[20];
  const X = Z;
  let K;
  e[21] !== Y || e[22] !== X || e[23] !== A || e[24] !== n || e[25] !== i || e[26] !== s || e[27] !== y || e[28] !== c.settings.isAdminControlled || e[29] !== c.settings.isDisabledByAdmin ? (K = pe => {
    (async () => {
      if (!c.settings.isDisabledByAdmin && n.getEffectivePermissionsFileApprovalMode() === void 0 && !(!c.settings.isAdminControlled && n.hasAdminConfiguredPermissionsFilePaths()) && !(A === Fm.ASK_EVERY_TIME && pe !== Fm.ASK_EVERY_TIME && (await Jrr({
        prettyDialogService: i
      })) === "cancelled")) {
        if (pe === Fm.FULL_YOLO) {
          const fe = await Qrr({
            prettyDialogService: i,
            reactiveStorageService: s,
            sandboxAvailable: y
          });
          if (fe === "cancelled") return;
          Y(fe === "switch-to-safer" ? y ? Fm.YOLO_WITH_SANDBOX : Fm.YOLO : Fm.FULL_YOLO);
          return;
        }
        pe !== Fm.ASK_EVERY_TIME && !(await X(pe)) || Y(pe);
      }
    })();
  }, e[21] = Y, e[22] = X, e[23] = A, e[24] = n, e[25] = i, e[26] = s, e[27] = y, e[28] = c.settings.isAdminControlled, e[29] = c.settings.isDisabledByAdmin, e[30] = K) : K = e[30];
  const Q = K,
    te = h === !0;
  let ee;
  e[31] !== Y || e[32] !== j || e[33] !== i || e[34] !== s || e[35] !== y || e[36] !== f || e[37] !== c.currentAutoRunMode || e[38] !== te ? (ee = {
    currentAutoRunMode: c.currentAutoRunMode,
    modeAvailability: j,
    sandboxAutoRunSettingEnabled: te,
    sandboxOptionsVisible: y,
    applyAutoRunMode: Y,
    setSandboxAutoRunSettingEnabled: f,
    prettyDialogService: i,
    reactiveStorageService: s
  }, e[31] = Y, e[32] = j, e[33] = i, e[34] = s, e[35] = y, e[36] = f, e[37] = c.currentAutoRunMode, e[38] = te, e[39] = ee) : ee = e[39], y2k(ee);
  let ne;
  e[40] !== A ? (ne = gLk(A), e[40] = A, e[41] = ne) : ne = e[41];
  const {
      isInAllowlistMode: oe,
      isInAutoMode: ce,
      isRunEverythingMode: le
    } = ne,
    ue = !ce && c.settings.mcpToolsProtection || !c.canAddMcpAllowlistFromIde;
  let de;
  return e[42] !== w || e[43] !== A || e[44] !== q || e[45] !== oe || e[46] !== ce || e[47] !== le || e[48] !== j || e[49] !== r.dataFolderName || e[50] !== p || e[51] !== y || e[52] !== Q || e[53] !== b || e[54] !== c || e[55] !== ue ? (de = {
    ...c,
    sandboxOptionsVisible: y,
    sandboxNetworkDefault: p,
    setSandboxNetworkDefault: b,
    adminNetworkState: w,
    displayedMode: A,
    modeAvailability: j,
    isAutoRunEditable: q,
    isInAllowlistMode: oe,
    isInAutoMode: ce,
    isRunEverythingMode: le,
    isMcpAllowlistDisabled: ue,
    setAutoRunMode: Q,
    dataFolderName: r.dataFolderName
  }, e[42] = w, e[43] = A, e[44] = q, e[45] = oe, e[46] = ce, e[47] = le, e[48] = j, e[49] = r.dataFolderName, e[50] = p, e[51] = y, e[52] = Q, e[53] = b, e[54] = c, e[55] = ue, e[56] = de) : de = e[56], de;
}
function b2k(e, t, n) {
  const [i, r] = xLa(!1);
  return ZAr(() => {
    let s = !1;
    return (async () => {
      try {
        const o = await oNo(e, t);
        if (s) return;
        r((o?.networkAllowlist?.length ?? 0) > 0 || (o?.cloudAgentEgressAllowlist?.length ?? 0) > 0 || (o?.networkDenylist?.length ?? 0) > 0);
      } catch {}
    })(), () => {
      s = !0;
    };
  }, [e, t]), n.sandboxingControls?.sandboxNetworking === "always_disabled" ? "disabled" : i ? "controlled" : "none";
}
function y2k(e) {
  const t = xJn(13),
    {
      currentAutoRunMode: n,
      modeAvailability: i,
      sandboxAutoRunSettingEnabled: r,
      sandboxOptionsVisible: s,
      applyAutoRunMode: o,
      setSandboxAutoRunSettingEnabled: a,
      prettyDialogService: c,
      reactiveStorageService: l
    } = e,
    {
      canUseYoloMode: u,
      canUseSmartAutoMode: h,
      canUseSandboxSmartAutoMode: p,
      canUseRunEverythingMode: g
    } = i,
    f = Rl(o),
    v = Rl(a);
  let b, y;
  t[0] !== f || t[1] !== g || t[2] !== p || t[3] !== h || t[4] !== u || t[5] !== n || t[6] !== c || t[7] !== l || t[8] !== r || t[9] !== s || t[10] !== v ? (b = () => {
    const w = () => u ? Fm.YOLO : p ? Fm.SMART_AUTO_WITH_SANDBOX : h ? Fm.SMART_AUTO : g ? Fm.FULL_YOLO : Fm.ASK_EVERY_TIME,
      E = async x => {
        if (x === Fm.FULL_YOLO && (await Qrr({
          prettyDialogService: c,
          reactiveStorageService: l,
          sandboxAvailable: s
        })) !== "confirmed") {
          f(Fm.ASK_EVERY_TIME);
          return;
        }
        f(x);
      };
    if (n === Fm.FULL_YOLO && !g) {
      E(w());
      return;
    }
    if (n === Fm.SMART_AUTO && p && !r) {
      v(!0);
      return;
    }
    if (n === Fm.SMART_AUTO && !h) {
      E(w());
      return;
    }
    n === Fm.YOLO && !u && E(w());
  }, y = [f, g, p, h, u, n, c, l, r, s, v], t[0] = f, t[1] = g, t[2] = p, t[3] = h, t[4] = u, t[5] = n, t[6] = c, t[7] = l, t[8] = r, t[9] = s, t[10] = v, t[11] = b, t[12] = y) : (b = t[11], y = t[12]), ZAr(b, y);
}
jr(), Ec(), L2e(), oXt();
import { jsx as jFe, jsxs as S2k } from "./react-runtime/react/esm-jsx-runtime-production.js";
var k2k = "cursor-settings-chat-composer",
  w2k = "auto-run-section";
function C2k(e) {
  const t = f9m(12);
  let n, i;
  t[0] !== e ? ({
    settingsWorkspace: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const {
    workspaceCollectionService: r
  } = SHe();
  let s;
  t[3] !== n || t[4] !== r ? (s = {
    workspace: n,
    workspaceCollectionService: r
  }, t[3] = n, t[4] = r, t[5] = s) : s = t[5];
  const o = s;
  let a;
  t[6] !== n || t[7] !== i ? (a = jFe(T2k, {
    settingsWorkspace: n,
    ...i
  }), t[6] = n, t[7] = i, t[8] = a) : a = t[8];
  let c;
  return t[9] !== o || t[10] !== a ? (c = jFe(KUn, {
    services: o,
    children: a
  }), t[9] = o, t[10] = a, t[11] = c) : c = t[11], c;
}
function T2k(e) {
  const t = f9m(42),
    {
      settingsWorkspace: n,
      renderDefaultEnvironmentEntry: i,
      renderRemoteControlSection: r,
      renderComputerUseSection: s
    } = e,
    a = Ou(n, nr).isGlass === !0,
    c = mLa(n),
    l = _2k();
  let u;
  t[0] !== i || t[1] !== n || t[2] !== c ? (u = i?.({
    trackSettingChange: c,
    settingsWorkspace: n
  }), t[0] = i, t[1] = n, t[2] = c, t[3] = u) : u = t[3];
  let h;
  t[4] !== a || t[5] !== n || t[6] !== u || t[7] !== c ? (h = jFe("div", {
    id: k2k,
    children: jFe(e2k, {
      isGlass: a,
      trackSettingChange: c,
      settingsWorkspace: n,
      defaultEnvironmentEntry: u
    })
  }), t[4] = a, t[5] = n, t[6] = u, t[7] = c, t[8] = h) : h = t[8];
  let p;
  t[9] !== a ? (p = jFe(h2k, {
    isGlass: a
  }), t[9] = a, t[10] = p) : p = t[10];
  let g;
  t[11] !== r || t[12] !== n || t[13] !== c ? (g = r?.({
    trackSettingChange: c,
    settingsWorkspace: n
  }), t[11] = r, t[12] = n, t[13] = c, t[14] = g) : g = t[14];
  let f;
  t[15] !== l.isRunEverythingMode || t[16] !== l.settings.isDisabledByAdmin || t[17] !== c ? (f = jFe($Nk, {
    isAutoRunDisabledByAdmin: l.settings.isDisabledByAdmin,
    isRunEverythingMode: l.isRunEverythingMode,
    trackSettingChange: c
  }), t[15] = l.isRunEverythingMode, t[16] = l.settings.isDisabledByAdmin, t[17] = c, t[18] = f) : f = t[18];
  const v = s !== void 0;
  let b;
  t[19] !== l || t[20] !== v || t[21] !== c ? (b = jFe("div", {
    id: w2k,
    children: jFe(QLk, {
      autoRun: l,
      trackSettingChange: c,
      hideComputerUseApps: v
    })
  }), t[19] = l, t[20] = v, t[21] = c, t[22] = b) : b = t[22];
  let y;
  t[23] !== s || t[24] !== n || t[25] !== c ? (y = s?.({
    trackSettingChange: c,
    settingsWorkspace: n
  }), t[23] = s, t[24] = n, t[25] = c, t[26] = y) : y = t[26];
  let w;
  t[27] !== a || t[28] !== c ? (w = a ? null : jFe(r2k, {
    trackSettingChange: c
  }), t[27] = a, t[28] = c, t[29] = w) : w = t[29];
  let E;
  t[30] !== a || t[31] !== c ? (E = jFe(s2k, {
    isGlass: a,
    trackSettingChange: c
  }), t[30] = a, t[31] = c, t[32] = E) : E = t[32];
  let x;
  return t[33] !== E || t[34] !== h || t[35] !== p || t[36] !== g || t[37] !== f || t[38] !== b || t[39] !== y || t[40] !== w ? (x = S2k(Cce, {
    title: "Agents",
    children: [h, p, g, f, b, y, w, E]
  }), t[33] = E, t[34] = h, t[35] = p, t[36] = g, t[37] = f, t[38] = b, t[39] = y, t[40] = w, t[41] = x) : x = t[41], x;
}
I(), mi();
import { c as QAr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as E2k, useEffect as $9m, useState as ALa, useSyncExternalStore as I2k } from "./react-runtime/react/esm-index-production.js";
sd(), em(), y3h(), sE(), B0(), wo(), Ec(), wi(), lo(), Vn(), di();
import { jsx as BB, jsxs as AJn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var x2k = 1e4,
  A2k = "Please open a folder to use background agents.",
  H9m = "Background agents only work in folders with a git repository. Please open a folder that contains a git repository to use this feature.",
  R2k = "Error checking repo readiness. Please try again.",
  sDt = {
    legacyTertiaryButton: {
      kGuDYH: "glass-1wm8ruf",
      kLWn49: "glass-spwq11",
      kb6lSQ: "glass-14s4slr",
      kWkggS: "glass-jbqb8w",
      "--ui-button-bg-hover": "glass-tfm7ca glass-h1khig",
      kVAM5u: "glass-13747pv glass-1y001m6",
      kaIpWk: "glass-rxccvt",
      $$css: !0
    },
    legacySectionBody: {
      kaIpWk: "glass-1gsccot",
      $$css: !0
    },
    legacyPrimaryButton: {
      kGuDYH: "glass-1wm8ruf",
      kLWn49: "glass-spwq11",
      kb6lSQ: "glass-14s4slr",
      kwRFfy: "glass-19bzwdx",
      kZCmMZ: "glass-v853mj",
      kMzoRj: "glass-c342km",
      $$css: !0
    }
  };
function W9m(e) {
  const t = QAr(13),
    {
      title: n,
      description: i,
      actionTitle: r,
      onAction: s
    } = e;
  let o;
  t[0] !== n ? (o = BB($s, {
    as: "p",
    color: "secondary",
    size: "sm",
    weight: "medium",
    children: n
  }), t[0] = n, t[1] = o) : o = t[1];
  let a;
  t[2] !== i ? (a = BB($s, {
    as: "p",
    color: "tertiary",
    size: "sm",
    children: i
  }), t[2] = i, t[3] = a) : a = t[3];
  let c;
  t[4] !== o || t[5] !== a ? (c = AJn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-195vfkc glass-kh2ocl glass-2b8uid",
    children: [o, a]
  }), t[4] = o, t[5] = a, t[6] = c) : c = t[6];
  let l;
  t[7] !== r || t[8] !== s ? (l = BB(Sr, {
    onClick: s,
    rootStyle: sDt.legacyTertiaryButton,
    size: "md",
    variant: "outline",
    children: r
  }), t[7] = r, t[8] = s, t[9] = l) : l = t[9];
  let u;
  return t[10] !== c || t[11] !== l ? (u = BB("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-kh2ocl glass-5yr21d glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687",
    children: AJn("div", {
      className: "glass-78zum5 glass-j6ak53 glass-dt5ytf glass-6s0dn4 glass-1aut5rd",
      children: [c, l]
    })
  }), t[10] = c, t[11] = l, t[12] = u) : u = t[12], u;
}