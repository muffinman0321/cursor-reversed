Ht(QiI), us.registerCommand(eQp, async (t, e) => {
  const n = t.get(ep),
    i = t.get(E$),
    r = t.get(Zr),
    s = t.get(no),
    o = t.get(Ec),
    a = typeof e == "string" ? e : e?.composerId;
  if (!a) return;
  const l = s.getHandleIfLoaded(a),
    c = l ? s.getComposerData(l) : void 0,
    u = (typeof e == "string" ? void 0 : e?.source) ?? (c?.status === "completed" ? "composer.notifications.completed" : "composer.notifications.pendingAction");
  if (r.trackEvent("systemNotification.clicked", {
    composerId: a,
    source: u
  }), c?.isBestOfNSubcomposer === !0 || c?.isBestOfNParent === !0 || (c?.subComposerIds?.length ?? 0) > 0) {
    await o.focus(Ut, {
      force: !0
    });
    return;
  }
  t.get(cs).isGlass ? await t.get(sr).executeCommand("glass.openAgentById", a) : await n.openComposer(a);
});
async function oAb(t, e, n) {
  const i = t.get(oa),
    r = t.get(Zr),
    s = t.get($r),
    o = t.get(ud),
    a = e?.composerId,
    l = e?.approvalId;
  if (!(!a || !l)) {
    r.trackEvent("systemNotification.clicked", {
      composerId: a,
      source: "composer.notifications.cloudApproval",
      action: n === "approved" ? "approve" : "deny"
    });
    try {
      if (n === "approved") {
        const u = await i.fetchCloudAgentApproval({
          approvalId: l,
          agentId: a
        });
        if (u.state !== void 0 && u.state !== "pending") {
          s.info(tfs);
          return;
        }
        const {
          confirmed: d
        } = await o.confirm({
          type: "warning",
          title: u.approval === void 0 ? "Allow this action?" : efs(u.approval),
          message: u.approval === void 0 ? "A cloud agent is waiting for your approval." : uUf(u.approval),
          detail: u.summary,
          primaryButton: "Allow",
          cancelButton: "Cancel"
        });
        if (!d) return;
      }
      (await i.resolveCloudAgentApproval({
        agentId: a,
        approvalId: l,
        decision: n
      })) || s.info(tfs);
    } catch (c) {
      const u = dUf(c, n);
      u.severity === "info" ? s.info(u.message) : s.warn(u.message);
    }
  }
}
us.registerCommand(tQp, async (t, e) => {
  await oAb(t, e, "approved");
}), us.registerCommand(nQp, async (t, e) => {
  await oAb(t, e, "denied");
}), us.registerCommand(u8a, async (t, e) => {
  const n = t.get(no),
    i = t.get(Zr),
    r = t.get(TX),
    s = typeof e == "string" ? e : e?.composerId;
  if (!s) return;
  i.trackEvent("systemNotification.clicked", {
    composerId: s,
    source: "composer.notifications.pendingAction",
    action: "accept"
  });
  const o = n.getHandleIfLoaded(s);
  if (!o) return;
  const a = n.getComposerCapability(o, lo.TOOL_FORMER);
  if (a) {
    const l = a.getPendingUserDecisionGroup()();
    for (const c of l) {
      const u = a.getBubbleIdByToolCallId(c.toolCallId);
      if (u) {
        let d = !1;
        if (c.clientSideTool === St.RUN_TERMINAL_COMMAND_V2) {
          const h = r.getTerminalReviewModelForBubble(o, u);
          h && (h.setSelectedOption(EA.RUN), d = !0);
        } else if (c.clientSideTool === St.MCP || c.clientSideTool === St.CALL_MCP_TOOL) {
          const h = r.getMCPReviewModelForBubble(o, u);
          h && (h.setSelectedOption(xO.RUN), d = !0);
        }
        d || a.acceptToolCall(c.toolCallId);
      }
    }
  }
}), us.registerCommand(d8a, async (t, e) => {
  const n = t.get(no),
    i = t.get(Zr),
    r = t.get(TX),
    s = typeof e == "string" ? e : e?.composerId;
  if (!s) return;
  i.trackEvent("systemNotification.clicked", {
    composerId: s,
    source: "composer.notifications.pendingAction",
    action: "reject"
  });
  const o = n.getHandleIfLoaded(s);
  if (!o) return;
  const a = l => {
    const c = n.getComposerCapability(l, lo.TOOL_FORMER);
    if (c) {
      const u = c.getPendingUserDecisionGroup()();
      for (const d of u) {
        const h = c.getBubbleIdByToolCallId(d.toolCallId);
        if (h) {
          let p = !1;
          if (d.clientSideTool === St.RUN_TERMINAL_COMMAND_V2) {
            const f = r.getTerminalReviewModelForBubble(l, h);
            f && (f.setSelectedOption(EA.SKIP), p = !0);
          } else if (d.clientSideTool === St.MCP || d.clientSideTool === St.CALL_MCP_TOOL) {
            const f = r.getMCPReviewModelForBubble(l, h);
            f && (f.setSelectedOption(xO.SKIP), p = !0);
          }
          p || c.rejectToolCall(d.toolCallId);
        }
      }
    }
  };
  a(o), await CGc(n, o, l => {
    a(l);
  });
});
var aAb = class extends ln {
  constructor() {
    super({
      id: h8a,
      title: {
        value: "Get Composer Handle By Id",
        original: "Get Composer Handle By Id"
      }
    });
  }
  async run(t, e) {
    return t.get(no).getComposerHandleById(e);
  }
};
Ae([la(h8a)], aAb.prototype, "run", null), Ht(aAb);
var lAb = class extends ln {
  constructor() {
    super({
      id: cEn,
      title: {
        value: "Close Tab",
        original: "Close Tab"
      },
      f1: !0,
      keybinding: {
        primary: dt.CtrlCmd | Xe.KeyW,
        weight: 500,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`))), ui.editorTextFocus.negate())
      },
      menu: {
        id: Nt.ViewTitle,
        group: "0_chatManage",
        order: 1,
        when: ft.regex("view", new RegExp(`^${pD}`))
      }
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no),
      r = t.get(r0),
      s = (typeof e == "string" ? e : void 0) ?? i.selectedComposerId,
      o = s ? i.getHandleIfLoaded(s) : void 0;
    if (o && i.isComposerRunning(o)) {
      const a = i.getComposerData(o),
        l = a ? !!a.createdFromBackgroundAgent?.bcId : !1,
        c = a ? qV(a) : !1;
      if (!l && !c && (await r.openDialog({
        title: "Close Running Tab?",
        message: "The chat is currently running. Are you sure you want to close it?",
        primaryButton: {
          id: "close",
          label: "Close Tab"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        dialogIcon: yt.warning
      })) !== "close") return;
    }
    await n.closeComposer(s);
  }
};
Ae([la(cEn)], lAb.prototype, "run", null), Ht(lAb);
var cAb = class extends ln {
  constructor() {
    super({
      id: Kki,
      title: {
        value: "Close Other Tabs",
        original: "Close Other Tabs"
      },
      f1: !0,
      menu: {
        id: Nt.ViewTitle,
        group: "0_chatManage",
        order: 2,
        when: ft.and(ft.regex("view", new RegExp(`^${pD}`)), Hil)
      }
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no),
      r = (typeof e == "string" ? e : void 0) ?? i.selectedComposerId,
      s = [...i.selectedComposerIds];
    for (const o of s) o !== r && (await n.closeComposer(o, {
      skipOpenComposer: !0
    }));
  }
};
Ae([la(Kki)], cAb.prototype, "run", null), Ht(cAb);
var uAb = class extends ln {
  constructor() {
    super({
      id: JGt,
      title: {
        value: "Cancel Chat",
        original: "Cancel Chat"
      },
      f1: !0,
      keybinding: {
        primary: dt.CtrlCmd | dt.Shift | Xe.Backspace,
        weight: 600,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`))))
      }
    });
  }
  async run(t) {
    const e = t.get(ep),
      n = t.get(no),
      i = t.get(FM),
      r = t.get(Zr),
      s = t.get(RA),
      o = t.get(XS),
      a = n.selectedComposerId,
      {
        resolvedComposerId: l,
        shouldProceed: c
      } = hAb(n, s, o, a);
    if (!c || !l) return;
    const u = n.getHandleIfLoaded(l);
    u && i.shouldShowCancel(u) ? (r.trackEvent("composer.cancel_chat", {
      composerId: a,
      source: "cmd_backspace"
    }), e.cancelCurrentStep(l)) : e.shouldShowAcceptRejectAll(l) && e.rejectAll(l);
  }
};
Ae([la(JGt)], uAb.prototype, "run", null), Ht(uAb);
var dAb = class extends ln {
  constructor() {
    super({
      id: pEn,
      title: {
        value: "Accept pending agent pane action",
        original: "Accept pending agent pane action"
      },
      f1: !0,
      keybinding: [{
        primary: dt.CtrlCmd | Xe.Enter,
        weight: 600,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`))), Zis.negate())
      }, {
        primary: dt.CtrlCmd | dt.Alt | Xe.Enter,
        weight: 600,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`))), ft.has(Zis.key))
      }]
    });
  }
  async run(t) {
    const e = t.get(pTt),
      n = t.get(no),
      i = n.selectedComposerId,
      r = i ? n.getHandleIfLoaded(i) : void 0,
      s = r ? n.getPendingUserDecisionGroup(r) : [];
    if (s.length > 0) {
      for (const o of s) o.accept();
      return;
    }
    e.acceptNotification();
  }
};
Ae([la(pEn)], dAb.prototype, "run", null), Ht(dAb);
var ZiI = class extends ln {
  constructor() {
    super({
      id: p8a,
      title: {
        value: "Approve pending shell tool (run)",
        original: "Approve pending shell tool (run)"
      },
      f1: !0,
      keybinding: {
        primary: Xe.Enter,
        weight: 600,
        when: ft.and(BA.negate(), ft.has("composerShellToolPendingKeybindingsActive"))
      }
    });
  }
  async run(t) {
    await rXs(t, "run");
  }
};
Ht(ZiI);
var JiI = class extends ln {
  constructor() {
    super({
      id: m8a,
      title: {
        value: "Approve pending shell tool and allowlist",
        original: "Approve pending shell tool and allowlist"
      },
      f1: !0,
      keybinding: {
        primary: dt.Shift | Xe.Enter,
        weight: 600,
        when: ft.and(BA.negate(), ft.has("composerShellToolAllowlistShortcutActive"))
      }
    });
  }
  async run(t) {
    await rXs(t, "allowlist");
  }
};
Ht(JiI);
var erI = class extends ln {
  constructor() {
    super({
      id: f8a,
      title: {
        value: "Skip pending shell tool",
        original: "Skip pending shell tool"
      },
      f1: !0,
      keybinding: {
        primary: Xe.Escape,
        weight: 600,
        when: ft.and(BA.negate(), ft.has("composerShellToolPendingKeybindingsActive"))
      }
    });
  }
  async run(t) {
    await rXs(t, "skip");
  }
};
Ht(erI);
function hAb(t, e, n, i, r) {
  if (e.data.backgroundComposerFollowUpInputBoxDelegate.isFocused()) {
    const l = i ? t.resolveComposerIdToSelected(i) : void 0,
      c = l ? t.getHandleIfLoaded(l) : void 0,
      d = (c ? t.getComposerData(c) : void 0)?.createdFromBackgroundAgent?.bcId;
    return d && n.triggerPause(d), {
      resolvedComposerId: void 0,
      shouldProceed: !1
    };
  }
  if (!i) return {
    resolvedComposerId: void 0,
    shouldProceed: !1
  };
  const s = r?.skipResolve === !0 ? i : t.resolveComposerIdToSelected(i),
    o = t.getHandleIfLoaded(s);
  if (!o) return {
    resolvedComposerId: s,
    shouldProceed: !0
  };
  const a = t.getPendingUserDecisionGroup(o);
  if (a.length > 0) {
    for (const l of a) l.reject();
    return {
      resolvedComposerId: s,
      shouldProceed: !1
    };
  }
  return {
    resolvedComposerId: s,
    shouldProceed: !0
  };
}
var pAb = class extends ln {
  constructor() {
    super({
      id: pot,
      title: {
        value: "Cancel Chat (Input Focused)",
        original: "Cancel Chat (Input Focused)"
      },
      f1: !0,
      keybinding: {
        primary: dt.CtrlCmd | dt.Shift | Xe.Backspace,
        weight: 600,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`)))),
        mac: {
          primary: dt.WinCtrl | Xe.KeyC
        }
      }
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no),
      r = t.get(FM),
      s = t.get(Zr),
      o = t.get(RA),
      a = t.get(XS),
      l = t.get(TX),
      c = e ?? i.selectedComposerId,
      {
        resolvedComposerId: u,
        shouldProceed: d
      } = hAb(i, o, a, c, {
        skipResolve: e !== void 0
      });
    if (!d || !u) return;
    const h = i.getHandleIfLoaded(c),
      p = i.getHandleIfLoaded(u);
    if (p && r.shouldShowCancel(p)) {
      s.trackEvent("composer.cancel_chat", {
        composerId: c,
        source: "winctrl_c"
      });
      const f = h ? l.getReviewModelForLastBubbleUnderReviewUntracked(h) : void 0,
        g = f?.getKind() === hPe.TERMINAL && f?.getHumanReviewData()?.status === fv.REQUESTED && !f?.getIsShowingInput();
      n.cancelCurrentStep(u, g ? {
        focusBottomInput: !0
      } : void 0);
    }
  }
};
Ae([la(pot)], pAb.prototype, "run", null), Ht(pAb);
var mAb = class extends ln {
  constructor() {
    super({
      id: iXr,
      title: {
        value: "Cancel Terminal Tool Call",
        original: "Cancel Terminal Tool Call"
      },
      keybinding: {
        primary: dt.Shift | Xe.Backspace,
        weight: 600,
        when: ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`)))
      }
    });
  }
  async run(t) {
    const e = t.get(no),
      n = t.get(VIt),
      i = t.get(ES),
      r = e.selectedComposerId;
    if (r) {
      const s = e.getHandleIfLoaded(r);
      if (!s) return;
      const o = e.getPendingUserDecisionGroup(s);
      if (o.length > 0) {
        for (const l of o) l.clientSideTool === St.RUN_TERMINAL_COMMAND_V2 && l.reject();
        return;
      }
      const a = e.getToolFormer(s);
      if (a) {
        const l = await piI(s.data.fullConversationHeadersOnly, c => oYt(e, s, c));
        for (const {
          bubbleId: c
        } of l) {
          const u = await CDf(e, s, c),
            d = bxb(u);
          if (d) try {
            n.cancelStream(d), a.setBubbleData(c, {
              status: "cancelled",
              additionalData: {
                ..._xb(u)?.additionalData,
                status: "cancelled"
              }
            }), a.cancel();
          } catch (h) {
            i.error("[CancelTerminalToolCall] Failed to cancel terminal stream:", h);
          }
        }
      }
    }
  }
};
Ae([la(iXr)], mAb.prototype, "run", null), Ht(mAb);
var fAb = class extends ln {
  constructor() {
    super({
      id: _8a,
      title: {
        value: "Create Worktree / Submit",
        original: "Create Worktree / Submit"
      },
      f1: !1,
      keybinding: {
        primary: _Qp,
        weight: 600,
        when: ft.has("composerFocused")
      }
    });
  }
  async run(t) {
    const e = t.get(no),
      n = t.get(L0),
      i = e.selectedComposerId;
    if (!i) return;
    const r = e.getHandleIfLoaded(i),
      s = r ? e.getComposerData(r) : void 0;
    !s || (s.fullConversationHeadersOnly?.length ?? 0) > 0 || (s.text ?? "").trim().length === 0 || (await n.submitChatMaybeAbortCurrent(i, s.text ?? ""));
  }
};
Ae([la(_8a)], fAb.prototype, "run", null), Ht(fAb);
var gAb = class extends ln {
  constructor() {
    super({
      id: y8a,
      title: {
        value: "Get Ordered Pane Composer IDs",
        original: "Get Ordered Pane Composer IDs"
      }
    });
  }
  run(t) {
    return t.get(Uy).getOrderedSelectedComposerIds();
  }
};
Ae([la(y8a)], gAb.prototype, "run", null), Ht(gAb);
var vAb = class extends ln {
  constructor() {
    super({
      id: v8a,
      title: {
        value: "Reset Mode to Default",
        original: "Reset Mode to Default"
      },
      category: Zi.Cursor,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(ia);
    (await t.get(r0).openDialog({
      title: "Reset Chat Mode to Default",
      message: "Are you sure you want to reset the chat mode to default?",
      primaryButton: {
        id: "resetMode",
        label: "Reset"
      },
      cancelButton: {
        id: "cancelResetMode",
        label: "Cancel"
      }
    })) === "resetMode" && e.setApplicationUserPersistentStorage("composerState", "modes4", LB.modes4);
  }
};
Ae([la(v8a)], vAb.prototype, "run", null), Ht(vAb);
var _Ab = class yfy extends ln {
  constructor() {
    super({
      id: yfy.ID,
      title: {
        value: "Agent Settings",
        original: "Agent Settings"
      },
      menu: {
        id: Nt.ViewTitle,
        group: "2_moreActions",
        when: ft.regex("view", new RegExp(`^${pD}`)),
        order: 2
      },
      f1: !1
    });
  }
  async run(e) {
    e.get(sr).executeCommand(hP, "chat", "cursor-settings-chat-composer");
  }
};
_Ab.ID = QXp;
var bAb = _Ab;
Ht(bAb);
var trI = class extends ln {
  constructor() {
    super({
      id: rQp,
      f1: !0,
      title: {
        value: "Focus Agent",
        original: "Focus Agent"
      },
      category: Zi.Cursor
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no);
    e ? n.handleOpenComposer(e, {
      focusMainInputBox: !0
    }) : n.handleOpenComposer(i.selectedComposerId, {
      focusMainInputBox: !0
    });
  }
};
Ht(trI);
var yAb = class extends ln {
  constructor() {
    super({
      id: dEn,
      title: {
        value: "Open chat mode menu",
        original: "Open chat mode menu"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.Period,
        secondary: [dt.CtrlCmd | dt.Alt | Xe.Period, dt.Shift | Xe.Tab],
        weight: 600,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`)), ft.equals("activeEditor", DJt), ft.has("chatModeMenuFocused")), ui.editorTextFocus.negate(), is.focusInAny.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(no),
      n = t.get(hk),
      i = t.get(ep),
      r = t.get(Zr),
      s = t.get(FM),
      o = t.get(Om),
      a = t.get(r0),
      l = t.get(sr),
      c = e.resolveComposerIdToSelected(e.selectedComposerId) || e.selectedComposerId;
    if (c) {
      const u = n.getComposerUnifiedMode(c),
        d = e.getHandleIfLoaded(c),
        h = d ? e.getComposerData(d) : void 0,
        p = d ? o.getSelectedModelsForComposer(d).length > 1 : !1;
      if (h?.isProject) return;
      if (h && !h.planModeSuggestionUsed && u !== "plan" && s.shouldSuggestPlanMode(h.text)) {
        const y = e.getHandleIfLoaded(c);
        y && (n.setComposerUnifiedMode(y, "plan"), e.updateComposerData(y, {
          planModeSuggestionUsed: !0
        })), r.trackEvent("composer.plan_mode.entry_point", {
          entrypoint: "keyboard_shortcut",
          model: h?.modelConfig?.modelName || "unknown",
          composerId: c,
          invocationID: h?.latestChatGenerationUUID
        });
        return;
      }
      if (h && !h.debugModeSuggestionUsed && u !== "debug" && s.shouldSuggestDebugMode(h.text) && !p) {
        const y = e.getHandleIfLoaded(c);
        y && (n.setComposerUnifiedMode(y, "debug"), e.updateComposerData(y, {
          debugModeSuggestionUsed: !0
        })), r.trackEvent("composer.debug_mode.entry_point", {
          entrypoint: "keyboard_shortcut",
          model: h?.modelConfig?.modelName || "unknown",
          composerId: c,
          invocationID: h?.latestChatGenerationUUID
        });
        return;
      }
      let f = n.getAllModes();
      if (!f.length || (f = f.filter(y => y.id !== "background"), p && (f = f.filter(y => y.id !== "debug")), u === "background")) return;
      const g = f.findIndex(y => y.id === u),
        _ = g >= 0 ? (g + 1) % f.length : 0,
        b = f[_]?.id;
      if (b && b !== u) {
        if (b === "plan") {
          const S = e.getHandleIfLoaded(c),
            k = S ? e.getComposerData(S) : void 0;
          r.trackEvent("composer.plan_mode.entry_point", {
            entrypoint: "keyboard_shortcut",
            model: k?.modelConfig?.modelName || "unknown",
            composerId: c,
            invocationID: k?.latestChatGenerationUUID
          });
        }
        const y = e.getHandleIfLoaded(c);
        y && n.setComposerUnifiedMode(y, b);
      }
    } else t.get(ES).warn(`Action ${dEn}: No selected composer found.`);
  }
};
Ae([la(dEn)], yAb.prototype, "run", null), Ht(yAb);
var SAb = class extends ln {
  constructor() {
    super({
      id: eXr,
      title: {
        value: "Toggle open as editor",
        original: "Toggle open as editor"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.KeyD,
        weight: 600,
        when: ft.and(ft.has("composerFocused"), ui.editorTextFocus.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(ep),
      i = t.get(no).selectedComposerId,
      r = t.get(Uy),
      o = t.get(hk).getComposerUnifiedMode(i);
    if (!i || o === "chat") return;
    const a = r.getComposerLocation(i),
      l = ["pane", "editor"],
      c = l[(l.indexOf(a) + 1) % l.length];
    c === "pane" ? e.handleOpenComposerPane(i) : c === "editor" && e.handleOpenComposerEditor(i);
  }
};
Ae([la(eXr)], SAb.prototype, "run", null), Ht(SAb);
var kAb = class extends ln {
  constructor() {
    super({
      id: tXr,
      title: {
        value: "Previous chat tab",
        original: "Previous chat tab"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.BracketLeft,
        weight: 200,
        when: ft.and(ft.has("composerFocused"), ui.editorTextFocus.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(FM),
      n = t.get(Uy),
      i = t.get(no);
    return e.selectPrevComposer(), setTimeout(() => {
      n.focus(i.selectedComposerId, !0);
    }), !0;
  }
};
Ae([la(tXr)], kAb.prototype, "run", null), Ht(kAb);
var wAb = class extends ln {
  constructor() {
    super({
      id: nXr,
      title: {
        value: "Next chat tab",
        original: "Next chat tab"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.BracketRight,
        weight: 200,
        when: ft.and(ft.has("composerFocused"), ui.editorTextFocus.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(FM),
      n = t.get(Uy),
      i = t.get(no);
    return e.selectNextComposer(), setTimeout(() => {
      n.focus(i.selectedComposerId, !0);
    }), !0;
  }
};
Ae([la(nXr)], wAb.prototype, "run", null), Ht(wAb);
var CAb = class extends ln {
  constructor() {
    super({
      id: uEn,
      title: {
        value: "Open model toggle",
        original: "Open model toggle"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.Slash,
        secondary: [dt.CtrlCmd | dt.Alt | Xe.Slash],
        win: {
          primary: dt.CtrlCmd | Xe.Slash
        },
        weight: 200,
        when: ft.and(ft.has("composerFocused"), ui.editorTextFocus.negate())
      }
    });
  }
  async run(t, e) {
    const n = t.get(Uy),
      i = t.get(no),
      r = t.get(RA),
      s = t.get(XS);
    if (r.data.backgroundComposerFollowUpInputBoxDelegate.isFocused()) return s.triggerFollowUpInputModelToggle(), !0;
    const o = i.selectedComposerId;
    if (o) {
      const a = i.resolveComposerIdToSelected(o);
      n.triggerModelToggle(a, e);
    } else t.get(ES).warn(`Action ${uEn}: No selected composer found.`);
    return !0;
  }
};
Ae([la(uEn)], CAb.prototype, "run", null), Ht(CAb);
var TAb = class extends ln {
  constructor() {
    super({
      id: Yki,
      title: {
        value: "Cycle model parameter",
        original: "Cycle model parameter"
      },
      f1: !1,
      keybinding: {
        primary: 0,
        mac: {
          primary: dt.CtrlCmd | dt.Shift | Xe.Slash
        },
        win: {
          primary: dt.CtrlCmd | dt.Alt | Xe.Slash,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.Slash]
        },
        linux: {
          primary: dt.CtrlCmd | dt.Shift | Xe.Slash
        },
        weight: 201,
        when: ft.and(ft.has("composerFocused"), ui.editorTextFocus.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(Om),
      n = t.get(no),
      r = t.get(RA).data.backgroundComposerFollowUpInputBoxDelegate.isFocused() ? "background-composer" : "composer",
      s = n.selectedComposerId,
      o = s ? n.resolveComposerIdToSelected(s) : void 0,
      a = o ? n.getHandleIfLoaded(o) : void 0;
    return e.cycleHotkeyParameter(r, a), !0;
  }
};
Ae([la(Yki)], TAb.prototype, "run", null), Ht(TAb);
var EAb = class extends ln {
  constructor() {
    super({
      id: Xki,
      title: {
        value: "Open add context menu",
        original: "Open add context menu"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | dt.Alt | Xe.KeyP,
        weight: 200,
        when: ft.and(ft.has("composerFocused"), ui.editorTextFocus.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(Uy),
      i = t.get(no).selectedComposerId;
    return i ? e.triggerAddContextMenu(i) : t.get(ES).warn(`Action ${Xki}: No selected composer found.`), !0;
  }
};
Ae([la(Xki)], EAb.prototype, "run", null), Ht(EAb);
var IAb = class extends ln {
  constructor() {
    super({
      id: sXr,
      title: {
        value: "Handle Bugbot Deeplink",
        original: "Handle Bugbot Deeplink"
      },
      f1: !1
    });
  }
  async run(t, e, n, i) {
    if (!t.get(cs).isGlass) {
      await t.get(ep).handleBugBotDeeplink(e, n, i);
      return;
    }
    const s = t.get(nTe),
      o = t.get(e4i),
      a = t.get(oa),
      l = i?.glassPreferredWorkspaceIdentifier ?? wxb(o, i, a.agents.value);
    await Cxb(t, l, async c => await c.handleBugBotDeeplink(e, n, {
      ...i,
      glassEmptyDraftHandoff: {
        onHandoff: u => {
          s.emit({
            type: "bugbotGlassEmptyDraftHandoffRequested",
            payload: {
              workspaceIdentifier: l,
              text: u.text,
              richText: u.richText
            }
          });
        }
      },
      glassPickWorkspaceAndRetryBugbotDeeplink: u => yxb(s, u)
    }), void 0);
  }
};
Ae([la(sXr)], IAb.prototype, "run", null), Ht(IAb);
var xAb = class extends ln {
  constructor() {
    super({
      id: oXr,
      title: {
        value: "Handle Bugbot Multiple Deeplinks",
        original: "Handle Bugbot Multiple Deeplinks"
      },
      f1: !1
    });
  }
  async run(t, e, n, i) {
    if (!t.get(cs).isGlass) {
      await t.get(ep).handleBugBotMultipleDeeplink(e, n, i);
      return;
    }
    const s = t.get(nTe),
      o = t.get(oa),
      a = t.get(e4i),
      l = i?.glassPreferredWorkspaceIdentifier ?? wxb(a, i, o.agents.value);
    await Cxb(t, l, async c => await c.handleBugBotMultipleDeeplink(e, n, {
      ...i,
      glassPickWorkspaceAndRetryBugbotDeeplink: u => yxb(s, u)
    }), async c => {
      c && (await o.syncLocalAgentsFromComposerHeaders(), s.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: c
        }
      }));
    });
  }
};
Ae([la(oXr)], xAb.prototype, "run", null), Ht(xAb);
var nrI = class extends ln {
  constructor() {
    super({
      id: xGc,
      title: {
        value: "Open in Prompt Quality",
        original: "Open in Prompt Quality"
      },
      f1: !1,
      precondition: ft.or(ch, Sm)
    });
  }
  async run(t, e) {
    const n = t.get(oc),
      i = t.get($r),
      r = t.get(no),
      s = t.get(Uy),
      o = t.get(mr),
      a = Qxb(r, s, o, e);
    a ? n.open(a.startsWith("bc-") ? `http://go/prompts/?conversationId=${a}` : `http://go/prompts/?requestId=${a}`, {
      openExternal: !0
    }) : i.notify({
      message: "No request ID found",
      severity: ii.Info
    });
  }
};
Ht(nrI);
var irI = class extends ln {
  constructor() {
    super({
      id: $iI,
      title: {
        value: "Open in Prompt Quality",
        original: "Open in Prompt Quality"
      },
      f1: !1,
      precondition: ft.or(ch, Sm),
      menu: {
        id: Nt.ViewTitle,
        group: "2_moreActions",
        order: 99,
        when: ft.and(ft.regex("view", new RegExp(`^${pD}`)), ft.or(ch, Sm))
      }
    });
  }
  async run(t) {
    await t.get(sr).executeCommand(xGc, {
      kind: "pane"
    });
  }
};
Ht(irI);
var rrI = class extends ln {
  constructor() {
    super({
      id: xQp,
      title: {
        value: "Resolve All Conflicts in Chat",
        original: "Resolve All Conflicts in Chat"
      },
      f1: !1
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(gle),
      r = t.get(ob),
      s = t.get(no),
      o = t.get(Xb),
      a = t.get(L0),
      l = t.get(iMe),
      c = t.get($r),
      u = t.get(ES),
      h = (await n.createComposer({
        openInNewTab: !0
      }))?.composerId ?? s.selectedComposerId,
      p = s.getHandleIfLoaded(h);
    if (!p) {
      c.error("Failed to create or find a composer to fix merge conflicts");
      return;
    }
    let f = 0;
    for (const S of e.conflictedFiles) {
      const k = st.parse(S.uri);
      try {
        const w = s.selectedComposerId,
          T = w ? s.getHandleIfLoaded(w) : void 0,
          I = T ? s.getComposerData(T) : void 0,
          A = await l.createModelReference(k, I),
          P = A.object.textEditorModel,
          M = this.findAllConflictMarkers(P);
        if (M && M.length > 0) {
          i.addContext({
            composerHandle: p,
            contextType: "fileSelections",
            value: {
              uri: k
            },
            shouldShowPreview: !1
          });
          for (const N of M) {
            const O = {
              uri: k,
              uuid: xi(),
              text: N.text,
              rawText: N.text,
              range: {
                selectionStartLineNumber: N.startLine,
                selectionStartColumn: 1,
                positionLineNumber: N.endLine,
                positionColumn: 1
              }
            };
            i.addContext({
              composerHandle: p,
              contextType: "selections",
              value: O,
              shouldShowPreview: !1
            }), f++;
          }
        }
        A.dispose();
      } catch (w) {
        u.warn(`Could not process conflicted file ${k.toString()}:`, w);
      }
    }
    const g = e.fileCount === 1 ? "file" : "files",
      _ = f === 1 ? "conflict" : "conflicts",
      b = f > 1 ? `Resolve these ${f} merge ${_} across ${e.fileCount} ${g}` : "Resolve this merge conflict";
    s.updateComposerData(p, {
      text: b,
      richText: b
    }), o.fireShouldForceText({
      composerId: h
    }), (await r.getCurrentBranch()) && i.addContext({
      composerHandle: p,
      contextType: "gitDiffFromBranchToMain",
      value: !0,
      shouldShowPreview: !1
    }), n.handleOpenComposer(h, {
      focusMainInputBox: !0
    });
  }
  findAllConflictMarkers(t) {
    const e = "<<<<<<<",
      n = ">>>>>>>",
      i = [];
    let r = !1,
      s = -1;
    for (let o = 0; o < t.getLineCount(); o++) {
      const a = t.getLineContent(o + 1);
      if (!r) a.startsWith(e) && (r = !0, s = o);else if (a.startsWith(n)) {
        const l = o,
          c = new zt(s + 1, 1, l + 1, a.length + 1),
          u = t.getValueInRange(c);
        i.push({
          startLine: s + 1,
          endLine: l + 1,
          text: u
        }), r = !1, s = -1;
      }
    }
    return i.length > 0 ? i : void 0;
  }
};
Ht(rrI);
var RGc = [{
    command: {
      id: aEn,
      title: "Export Transcript",
      icon: yt.saveAll
    },
    group: "1_chatTools",
    order: 1,
    when: Ih.Scheme.isEqualTo(Mt.composer)
  }, {
    command: {
      id: ZGt,
      title: "Share Transcript",
      icon: yt.link
    },
    group: "1_chatTools",
    order: 2,
    when: ft.and(Ih.Scheme.isEqualTo(Mt.composer), Vzt)
  }, {
    command: {
      id: l8a,
      title: "Copy Request ID"
    },
    group: "1_chatTools",
    order: 3,
    when: Ih.Scheme.isEqualTo(Mt.composer)
  }, {
    command: {
      id: Jxb.ID,
      title: "Give Feedback"
    },
    group: "1_chatTools",
    order: 4,
    when: Ih.Scheme.isEqualTo(Mt.composer)
  }, {
    command: {
      id: bAb.ID,
      title: "Agent Settings"
    },
    group: "2_moreActions",
    order: 2,
    when: Ih.Scheme.isEqualTo(Mt.composer)
  }],
  PGc = ft.and(Ih.Scheme.isEqualTo(Mt.composer), ft.or(ch, Sm));
PGc && (RGc.push({
  command: {
    id: xGc,
    title: "Open in Prompt Quality"
  },
  group: "2_moreActions",
  order: 99,
  when: PGc
}), RGc.push({
  command: {
    id: vEn,
    title: "Export Chat (Developer)"
  },
  group: "2_moreActions",
  order: 100,
  when: PGc
}));
for (const t of RGc) Gi.appendMenuItem(Nt.EditorTitleContext, t), Gi.appendMenuItem(Nt.EditorTitle, t);
Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: rXr,
    title: "Rename Chat",
    icon: yt.edit,
    precondition: ers
  },
  group: "1_chatTools",
  order: 5,
  when: Ih.Scheme.isEqualTo(Mt.composer)
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: mEn,
    title: "Fork Chat",
    icon: yt.clone
  },
  group: "1_chatTools",
  order: 6,
  when: ft.and(Ih.Scheme.isEqualTo(Mt.composer), Jis.toNegated())
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: yDi,
    title: "Move into New Window"
  },
  group: "5z_new_window",
  order: 10,
  when: Ih.Scheme.isEqualTo(Mt.composer)
}), us.registerCommand("composer.acceptPlan", async (t, e, n) => {
  const i = t.get(z4),
    s = t.get(no).getHandleIfLoaded(e);
  if (s) {
    const o = i.getPlanUriFromBubble(s, n);
    o && (await i.acceptPlan(s, o, n));
  }
});
async function srI(t, e) {
  const n = t.get(Zr),
    i = t.get(r0),
    r = t.get(kr),
    s = t.get(Vr),
    o = t.get($r),
    a = t.get(TV),
    l = e.name,
    c = e.content,
    u = e.correlationId ?? crypto.randomUUID();
  n.trackEvent("deeplink.opened", {
    type: "command",
    correlationId: u,
    commandName: l,
    commandLength: c.length
  });
  const d = r.getWorkspace(),
    h = d.folders.length > 0,
    p = h ? `Add to ${d.folders[0].name}` : "Add to Project";
  let f = !1,
    g = !1;
  try {
    const w = [s.exists(a.getCommandUri(l, !0))];
    h && w.unshift(s.exists(a.getCommandUri(l, !1)));
    const T = await Promise.all(w);
    h ? (f = T[0], g = T[1]) : g = T[0];
  } catch {}
  const _ = f || g,
    b = [{
      message: _ ? `This will override the existing command "${l}"` : `This will create a new command "${l}"`
    }, {
      message: c,
      className: Vci
    }, {
      message: "Review this command content carefully before proceeding",
      type: "callout",
      icon: yt.warningTwo,
      iconColor: "var(--vscode-editorWarning-foreground)"
    }],
    y = await i.openDialog({
      title: _ ? "Override Custom Command" : "Create Custom Command",
      message: b,
      width: "min(520px, calc(100vw - 64px))",
      dialogClass: "pretty-dialog-modal--no-top-margin",
      dialogParentClass: "pretty-dialog-parent--center",
      primaryButton: h ? {
        id: "install-project",
        label: p
      } : {
        id: "install-home",
        label: "Add to Home"
      },
      extraButtons: h ? [{
        id: "install-home",
        label: "Add to Home",
        type: "secondary"
      }] : [],
      cancelButton: {
        id: "cancel",
        label: "Decline"
      }
    });
  if (y === "cancel") {
    n.trackEvent("deeplink.declined", {
      type: "command",
      correlationId: u,
      commandName: l
    });
    return;
  }
  const S = y === "install-home" ? "home" : "project",
    k = y === "install-home";
  n.trackEvent("deeplink.accepted", {
    type: "command",
    correlationId: u,
    commandName: l,
    commandLength: c.length,
    location: S
  });
  try {
    const w = await a.createCommand(l, c, k),
      T = await a.getCommands();
    n.trackEvent("cursor_command.created", {
      commandName: l,
      totalCommandCount: T.length
    }), o.notify({
      severity: ii.Info,
      message: `Command '${l}' created successfully in ${S} commands directory: ${w.fsPath}`
    });
  } catch (w) {
    const T = w instanceof Error ? w.message : String(w);
    n.trackEvent("deeplink.error", {
      type: "command",
      correlationId: u,
      errorType: "file_system_error",
      errorMessage: T,
      commandName: l
    }), o.error(`Failed to create command: ${T}`);
  }
}
us.registerCommand("deeplink.command.create", srI);