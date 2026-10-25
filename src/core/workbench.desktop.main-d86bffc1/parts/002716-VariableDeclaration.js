var Rgm = class extends vt {
  constructor() {
    super({
      id: vWt,
      title: {
        value: "Close Tab",
        original: "Close Tab"
      },
      f1: !0,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyW,
        weight: 500,
        when: he.and(he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`))), mn.editorTextFocus.negate())
      },
      menu: {
        id: Le.ViewTitle,
        group: "0_chatManage",
        order: 1,
        when: he.regex("view", new RegExp(`^${gA}`))
      }
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = e.get(m0),
      s = (typeof t == "string" ? t : void 0) ?? i.selectedComposerId,
      o = s ? i.getHandleIfLoaded(s) : void 0;
    if (o && i.isComposerRunning(o)) {
      const a = i.getComposerData(o),
        c = a ? !!a.createdFromBackgroundAgent?.bcId : !1,
        l = a ? o7(a) : !1;
      if (!c && !l && (await r.openDialog({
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
        dialogIcon: Oe.warning
      })) !== "close") return;
    }
    await n.closeComposer(s);
  }
};
re([Zs(vWt)], Rgm.prototype, "run", null), Ye(Rgm);
var Mgm = class extends vt {
  constructor() {
    super({
      id: uLn,
      title: {
        value: "Close Other Tabs",
        original: "Close Other Tabs"
      },
      f1: !0,
      menu: {
        id: Le.ViewTitle,
        group: "0_chatManage",
        order: 2,
        when: he.and(he.regex("view", new RegExp(`^${gA}`)), YSo)
      }
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = (typeof t == "string" ? t : void 0) ?? i.selectedComposerId,
      s = [...i.selectedComposerIds];
    for (const o of s) o !== r && (await n.closeComposer(o, {
      skipOpenComposer: !0
    }));
  }
};
re([Zs(uLn)], Mgm.prototype, "run", null), Ye(Mgm);
var Dgm = class extends vt {
  constructor() {
    super({
      id: Ykt,
      title: {
        value: "Cancel Chat",
        original: "Cancel Chat"
      },
      f1: !0,
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.Backspace,
        weight: 600,
        when: he.and(he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`))))
      }
    });
  }
  async run(e) {
    const t = e.get(Hh),
      n = e.get(Qs),
      i = e.get(HR),
      r = e.get(Yo),
      s = e.get(iE),
      o = e.get(vT),
      a = n.selectedComposerId,
      {
        resolvedComposerId: c,
        shouldProceed: l
      } = Lgm(n, s, o, a);
    if (!l || !c) return;
    const u = n.getHandleIfLoaded(c);
    u && i.shouldShowCancel(u) ? (r.trackEvent("composer.cancel_chat", {
      composerId: a,
      source: "cmd_backspace"
    }), t.cancelCurrentStep(c)) : t.shouldShowAcceptRejectAll(c) && t.rejectAll(c);
  }
};
re([Zs(Ykt)], Dgm.prototype, "run", null), Ye(Dgm);
var Pgm = class extends vt {
  constructor() {
    super({
      id: SWt,
      title: {
        value: "Accept pending agent pane action",
        original: "Accept pending agent pane action"
      },
      f1: !0,
      keybinding: [{
        primary: Me.CtrlCmd | ve.Enter,
        weight: 600,
        when: he.and(he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`))), WXi.negate())
      }, {
        primary: Me.CtrlCmd | Me.Alt | ve.Enter,
        weight: 600,
        when: he.and(he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`))), he.has(WXi.key))
      }]
    });
  }
  async run(e) {
    const t = e.get(Qtt),
      n = e.get(Qs),
      i = n.selectedComposerId,
      r = i ? n.getHandleIfLoaded(i) : void 0,
      s = r ? n.getPendingUserDecisionGroup(r) : [];
    if (s.length > 0) {
      for (const o of s) o.accept();
      return;
    }
    t.acceptNotification();
  }
};
re([Zs(SWt)], Pgm.prototype, "run", null), Ye(Pgm);
var n2S = class extends vt {
  constructor() {
    super({
      id: OYs,
      title: {
        value: "Approve pending shell tool (run)",
        original: "Approve pending shell tool (run)"
      },
      f1: !0,
      keybinding: {
        primary: ve.Enter,
        weight: 600,
        when: he.and(nI.negate(), he.has("composerShellToolPendingKeybindingsActive"))
      }
    });
  }
  async run(e) {
    await kpa(e, "run");
  }
};
Ye(n2S);
var i2S = class extends vt {
  constructor() {
    super({
      id: FYs,
      title: {
        value: "Approve pending shell tool and allowlist",
        original: "Approve pending shell tool and allowlist"
      },
      f1: !0,
      keybinding: {
        primary: Me.Shift | ve.Enter,
        weight: 600,
        when: he.and(nI.negate(), he.has("composerShellToolAllowlistShortcutActive"))
      }
    });
  }
  async run(e) {
    await kpa(e, "allowlist");
  }
};
Ye(i2S);
var r2S = class extends vt {
  constructor() {
    super({
      id: BYs,
      title: {
        value: "Skip pending shell tool",
        original: "Skip pending shell tool"
      },
      f1: !0,
      keybinding: {
        primary: ve.Escape,
        weight: 600,
        when: he.and(nI.negate(), he.has("composerShellToolPendingKeybindingsActive"))
      }
    });
  }
  async run(e) {
    await kpa(e, "skip");
  }
};
Ye(r2S);
function Lgm(e, t, n, i, r) {
  if (t.data.backgroundComposerFollowUpInputBoxDelegate.isFocused()) {
    const c = i ? e.resolveComposerIdToSelected(i) : void 0,
      l = c ? e.getHandleIfLoaded(c) : void 0,
      h = (l ? e.getComposerData(l) : void 0)?.createdFromBackgroundAgent?.bcId;
    return h && n.triggerPause(h), {
      resolvedComposerId: void 0,
      shouldProceed: !1
    };
  }
  if (!i) return {
    resolvedComposerId: void 0,
    shouldProceed: !1
  };
  const s = r?.skipResolve === !0 ? i : e.resolveComposerIdToSelected(i),
    o = e.getHandleIfLoaded(s);
  if (!o) return {
    resolvedComposerId: s,
    shouldProceed: !0
  };
  const a = e.getPendingUserDecisionGroup(o);
  if (a.length > 0) {
    for (const c of a) c.reject();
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
var Ngm = class extends vt {
  constructor() {
    super({
      id: r8e,
      title: {
        value: "Cancel Chat (Input Focused)",
        original: "Cancel Chat (Input Focused)"
      },
      f1: !0,
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.Backspace,
        weight: 600,
        when: he.and(he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`)))),
        mac: {
          primary: Me.WinCtrl | ve.KeyC
        }
      }
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = e.get(HR),
      s = e.get(Yo),
      o = e.get(iE),
      a = e.get(vT),
      c = e.get(yz),
      l = t ?? i.selectedComposerId,
      {
        resolvedComposerId: u,
        shouldProceed: h
      } = Lgm(i, o, a, l, {
        skipResolve: t !== void 0
      });
    if (!h || !u) return;
    const p = i.getHandleIfLoaded(l),
      g = i.getHandleIfLoaded(u);
    if (g && r.shouldShowCancel(g)) {
      s.trackEvent("composer.cancel_chat", {
        composerId: l,
        source: "winctrl_c"
      });
      const f = p ? c.getReviewModelForLastBubbleUnderReviewUntracked(p) : void 0,
        v = f?.getKind() === Sbe.TERMINAL && f?.getHumanReviewData()?.status === pg.REQUESTED && !f?.getIsShowingInput();
      n.cancelCurrentStep(u, v ? {
        focusBottomInput: !0
      } : void 0);
    }
  }
};
re([Zs(r8e)], Ngm.prototype, "run", null), Ye(Ngm);
var Ogm = class extends vt {
  constructor() {
    super({
      id: sHi,
      title: {
        value: "Cancel Terminal Tool Call",
        original: "Cancel Terminal Tool Call"
      },
      keybinding: {
        primary: Me.Shift | ve.Backspace,
        weight: 600,
        when: he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`)))
      }
    });
  }
  async run(e) {
    const t = e.get(Qs),
      n = e.get(Brt),
      i = e.get(gb),
      r = t.selectedComposerId;
    if (r) {
      const s = t.getHandleIfLoaded(r);
      if (!s) return;
      const o = t.getPendingUserDecisionGroup(s);
      if (o.length > 0) {
        for (const c of o) c.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2 && c.reject();
        return;
      }
      const a = t.getToolFormer(s);
      if (a) {
        const c = await rNS(s.data.fullConversationHeadersOnly, l => CKt(t, s, l));
        for (const {
          bubbleId: l
        } of c) {
          const u = await ZBh(t, s, l),
            h = Bmm(u);
          if (h) try {
            n.cancelStream(h), a.setBubbleData(l, {
              status: "cancelled",
              additionalData: {
                ...Fmm(u)?.additionalData,
                status: "cancelled"
              }
            }), a.cancel();
          } catch (p) {
            i.error("[CancelTerminalToolCall] Failed to cancel terminal stream:", p);
          }
        }
      }
    }
  }
};
re([Zs(sHi)], Ogm.prototype, "run", null), Ye(Ogm);
var Fgm = class extends vt {
  constructor() {
    super({
      id: HYs,
      title: {
        value: "Create Worktree / Submit",
        original: "Create Worktree / Submit"
      },
      f1: !1,
      keybinding: {
        primary: $Bu,
        weight: 600,
        when: he.has("composerFocused")
      }
    });
  }
  async run(e) {
    const t = e.get(Qs),
      n = e.get($R),
      i = t.selectedComposerId;
    if (!i) return;
    const r = t.getHandleIfLoaded(i),
      s = r ? t.getComposerData(r) : void 0;
    !s || (s.fullConversationHeadersOnly?.length ?? 0) > 0 || (s.text ?? "").trim().length === 0 || (await n.submitChatMaybeAbortCurrent(i, s.text ?? ""));
  }
};
re([Zs(HYs)], Fgm.prototype, "run", null), Ye(Fgm);
var Bgm = class extends vt {
  constructor() {
    super({
      id: VYs,
      title: {
        value: "Get Ordered Pane Composer IDs",
        original: "Get Ordered Pane Composer IDs"
      }
    });
  }
  run(e) {
    return e.get(v_).getOrderedSelectedComposerIds();
  }
};
re([Zs(VYs)], Bgm.prototype, "run", null), Ye(Bgm);
var Ugm = class extends vt {
  constructor() {
    super({
      id: $Ys,
      title: {
        value: "Reset Mode to Default",
        original: "Reset Mode to Default"
      },
      category: Kn.Cursor,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Co);
    (await e.get(m0).openDialog({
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
    })) === "resetMode" && t.setApplicationUserPersistentStorage("composerState", "modes4", bF.modes4);
  }
};
re([Zs($Ys)], Ugm.prototype, "run", null), Ye(Ugm);
var $gm = class Oeg extends vt {
  constructor() {
    super({
      id: Oeg.ID,
      title: {
        value: "Agent Settings",
        original: "Agent Settings"
      },
      menu: {
        id: Le.ViewTitle,
        group: "2_moreActions",
        when: he.regex("view", new RegExp(`^${gA}`)),
        order: 2
      },
      f1: !1
    });
  }
  async run(t) {
    t.get(Wn).executeCommand(cR, "chat", "cursor-settings-chat-composer");
  }
};
$gm.ID = bBu;
var Hgm = $gm;
Ye(Hgm);
var s2S = class extends vt {
  constructor() {
    super({
      id: EBu,
      f1: !0,
      title: {
        value: "Focus Agent",
        original: "Focus Agent"
      },
      category: Kn.Cursor
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs);
    t ? n.handleOpenComposer(t, {
      focusMainInputBox: !0
    }) : n.handleOpenComposer(i.selectedComposerId, {
      focusMainInputBox: !0
    });
  }
};
Ye(s2S);
var Wgm = class extends vt {
  constructor() {
    super({
      id: bWt,
      title: {
        value: "Open chat mode menu",
        original: "Open chat mode menu"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.Period,
        secondary: [Me.CtrlCmd | Me.Alt | ve.Period, Me.Shift | ve.Tab],
        weight: 600,
        when: he.and(he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`)), he.equals("activeEditor", Mtn), he.has("chatModeMenuFocused")), mn.editorTextFocus.negate(), Or.focusInAny.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(Qs),
      n = e.get(PC),
      i = e.get(Hh),
      r = e.get(Yo),
      s = e.get(HR),
      o = e.get(Jy),
      a = e.get(m0),
      c = e.get(Wn),
      l = t.resolveComposerIdToSelected(t.selectedComposerId) || t.selectedComposerId;
    if (l) {
      const u = n.getComposerUnifiedMode(l),
        h = t.getHandleIfLoaded(l),
        p = h ? t.getComposerData(h) : void 0,
        g = h ? o.getSelectedModelsForComposer(h).length > 1 : !1;
      if (p?.isProject) return;
      if (p && !p.planModeSuggestionUsed && u !== "plan" && s.shouldSuggestPlanMode(p.text)) {
        const w = t.getHandleIfLoaded(l);
        w && (n.setComposerUnifiedMode(w, "plan"), t.updateComposerData(w, {
          planModeSuggestionUsed: !0
        })), r.trackEvent("composer.plan_mode.entry_point", {
          entrypoint: "keyboard_shortcut",
          model: p?.modelConfig?.modelName || "unknown",
          composerId: l,
          invocationID: p?.latestChatGenerationUUID
        });
        return;
      }
      if (p && !p.debugModeSuggestionUsed && u !== "debug" && s.shouldSuggestDebugMode(p.text) && !g) {
        const w = t.getHandleIfLoaded(l);
        w && (n.setComposerUnifiedMode(w, "debug"), t.updateComposerData(w, {
          debugModeSuggestionUsed: !0
        })), r.trackEvent("composer.debug_mode.entry_point", {
          entrypoint: "keyboard_shortcut",
          model: p?.modelConfig?.modelName || "unknown",
          composerId: l,
          invocationID: p?.latestChatGenerationUUID
        });
        return;
      }
      let f = n.getAllModes();
      if (!f.length || (f = f.filter(w => w.id !== "background"), g && (f = f.filter(w => w.id !== "debug")), u === "background")) return;
      const v = f.findIndex(w => w.id === u),
        b = v >= 0 ? (v + 1) % f.length : 0,
        y = f[b]?.id;
      if (y && y !== u) {
        if (y === "plan") {
          const E = t.getHandleIfLoaded(l),
            x = E ? t.getComposerData(E) : void 0;
          r.trackEvent("composer.plan_mode.entry_point", {
            entrypoint: "keyboard_shortcut",
            model: x?.modelConfig?.modelName || "unknown",
            composerId: l,
            invocationID: x?.latestChatGenerationUUID
          });
        }
        const w = t.getHandleIfLoaded(l);
        w && n.setComposerUnifiedMode(w, y);
      }
    } else e.get(gb).warn(`Action ${bWt}: No selected composer found.`);
  }
};
re([Zs(bWt)], Wgm.prototype, "run", null), Ye(Wgm);
var Ggm = class extends vt {
  constructor() {
    super({
      id: tHi,
      title: {
        value: "Toggle open as editor",
        original: "Toggle open as editor"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyD,
        weight: 600,
        when: he.and(he.has("composerFocused"), mn.editorTextFocus.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(Hh),
      i = e.get(Qs).selectedComposerId,
      r = e.get(v_),
      o = e.get(PC).getComposerUnifiedMode(i);
    if (!i || o === "chat") return;
    const a = r.getComposerLocation(i),
      c = ["pane", "editor"],
      l = c[(c.indexOf(a) + 1) % c.length];
    l === "pane" ? t.handleOpenComposerPane(i) : l === "editor" && t.handleOpenComposerEditor(i);
  }
};
re([Zs(tHi)], Ggm.prototype, "run", null), Ye(Ggm);
var jgm = class extends vt {
  constructor() {
    super({
      id: nHi,
      title: {
        value: "Previous chat tab",
        original: "Previous chat tab"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.BracketLeft,
        weight: 200,
        when: he.and(he.has("composerFocused"), mn.editorTextFocus.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(HR),
      n = e.get(v_),
      i = e.get(Qs);
    return t.selectPrevComposer(), setTimeout(() => {
      n.focus(i.selectedComposerId, !0);
    }), !0;
  }
};
re([Zs(nHi)], jgm.prototype, "run", null), Ye(jgm);
var Vgm = class extends vt {
  constructor() {
    super({
      id: iHi,
      title: {
        value: "Next chat tab",
        original: "Next chat tab"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.BracketRight,
        weight: 200,
        when: he.and(he.has("composerFocused"), mn.editorTextFocus.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(HR),
      n = e.get(v_),
      i = e.get(Qs);
    return t.selectNextComposer(), setTimeout(() => {
      n.focus(i.selectedComposerId, !0);
    }), !0;
  }
};
re([Zs(iHi)], Vgm.prototype, "run", null), Ye(Vgm);
var qgm = class extends vt {
  constructor() {
    super({
      id: _Wt,
      title: {
        value: "Open model toggle",
        original: "Open model toggle"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.Slash,
        secondary: [Me.CtrlCmd | Me.Alt | ve.Slash],
        win: {
          primary: Me.CtrlCmd | ve.Slash
        },
        weight: 200,
        when: he.and(he.has("composerFocused"), mn.editorTextFocus.negate())
      }
    });
  }
  async run(e, t) {
    const n = e.get(v_),
      i = e.get(Qs),
      r = e.get(iE),
      s = e.get(vT);
    if (r.data.backgroundComposerFollowUpInputBoxDelegate.isFocused()) return s.triggerFollowUpInputModelToggle(), !0;
    const o = i.selectedComposerId;
    if (o) {
      const a = i.resolveComposerIdToSelected(o);
      n.triggerModelToggle(a, t);
    } else e.get(gb).warn(`Action ${_Wt}: No selected composer found.`);
    return !0;
  }
};
re([Zs(_Wt)], qgm.prototype, "run", null), Ye(qgm);
var zgm = class extends vt {
  constructor() {
    super({
      id: rHi,
      title: {
        value: "Cycle model parameter",
        original: "Cycle model parameter"
      },
      f1: !1,
      keybinding: {
        primary: 0,
        mac: {
          primary: Me.CtrlCmd | Me.Shift | ve.Slash
        },
        win: {
          primary: Me.CtrlCmd | Me.Alt | ve.Slash,
          secondary: [Me.CtrlCmd | Me.Shift | ve.Slash]
        },
        linux: {
          primary: Me.CtrlCmd | Me.Shift | ve.Slash
        },
        weight: 201,
        when: he.and(he.has("composerFocused"), mn.editorTextFocus.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(Jy),
      n = e.get(Qs),
      r = e.get(iE).data.backgroundComposerFollowUpInputBoxDelegate.isFocused() ? "background-composer" : "composer",
      s = n.selectedComposerId,
      o = s ? n.resolveComposerIdToSelected(s) : void 0,
      a = o ? n.getHandleIfLoaded(o) : void 0;
    return t.cycleHotkeyParameter(r, a), !0;
  }
};
re([Zs(rHi)], zgm.prototype, "run", null), Ye(zgm);
var Kgm = class extends vt {
  constructor() {
    super({
      id: dLn,
      title: {
        value: "Open add context menu",
        original: "Open add context menu"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | Me.Alt | ve.KeyP,
        weight: 200,
        when: he.and(he.has("composerFocused"), mn.editorTextFocus.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(v_),
      i = e.get(Qs).selectedComposerId;
    return i ? t.triggerAddContextMenu(i) : e.get(gb).warn(`Action ${dLn}: No selected composer found.`), !0;
  }
};
re([Zs(dLn)], Kgm.prototype, "run", null), Ye(Kgm);
var Ygm = class extends vt {
  constructor() {
    super({
      id: GYs,
      title: {
        value: "Handle Bugbot Deeplink",
        original: "Handle Bugbot Deeplink"
      },
      f1: !1
    });
  }
  async run(e, t, n, i) {
    if (!e.get(nr).isGlass) {
      await e.get(Hh).handleBugBotDeeplink(t, n, i);
      return;
    }
    const s = e.get(dae),
      o = e.get(Spa),
      a = e.get($f),
      c = i?.glassPreferredWorkspaceIdentifier ?? Gmm(o, i, a.agents.value);
    await jmm(e, c, async l => await l.handleBugBotDeeplink(t, n, {
      ...i,
      glassEmptyDraftHandoff: {
        onHandoff: u => {
          s.emit({
            type: "bugbotGlassEmptyDraftHandoffRequested",
            payload: {
              workspaceIdentifier: c,
              text: u.text,
              richText: u.richText
            }
          });
        }
      },
      glassPickWorkspaceAndRetryBugbotDeeplink: u => Umm(s, u)
    }), void 0);
  }
};
re([Zs(GYs)], Ygm.prototype, "run", null), Ye(Ygm);
var Xgm = class extends vt {
  constructor() {
    super({
      id: jYs,
      title: {
        value: "Handle Bugbot Multiple Deeplinks",
        original: "Handle Bugbot Multiple Deeplinks"
      },
      f1: !1
    });
  }
  async run(e, t, n, i) {
    if (!e.get(nr).isGlass) {
      await e.get(Hh).handleBugBotMultipleDeeplink(t, n, i);
      return;
    }
    const s = e.get(dae),
      o = e.get($f),
      a = e.get(Spa),
      c = i?.glassPreferredWorkspaceIdentifier ?? Gmm(a, i, o.agents.value);
    await jmm(e, c, async l => await l.handleBugBotMultipleDeeplink(t, n, {
      ...i,
      glassPickWorkspaceAndRetryBugbotDeeplink: u => Umm(s, u)
    }), async l => {
      l && (await o.syncLocalAgentsFromComposerHeaders(), s.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: l
        }
      }));
    });
  }
};
re([Zs(jYs)], Xgm.prototype, "run", null), Ye(Xgm);
var o2S = class extends vt {
  constructor() {
    super({
      id: Tpa,
      title: {
        value: "Open in Prompt Quality",
        original: "Open in Prompt Quality"
      },
      f1: !1,
      precondition: he.or(wg, sy)
    });
  }
  async run(e, t) {
    const n = e.get(zs),
      i = e.get(pi),
      r = e.get(Qs),
      s = e.get(v_),
      o = e.get(hn),
      a = bgm(r, s, o, t);
    a ? n.open(a.startsWith("bc-") ? `http://go/prompts/?conversationId=${a}` : `http://go/prompts/?requestId=${a}`, {
      openExternal: !0
    }) : i.notify({
      message: "No request ID found",
      severity: _i.Info
    });
  }
};
Ye(o2S);
var a2S = class extends vt {
  constructor() {
    super({
      id: VNS,
      title: {
        value: "Open in Prompt Quality",
        original: "Open in Prompt Quality"
      },
      f1: !1,
      precondition: he.or(wg, sy),
      menu: {
        id: Le.ViewTitle,
        group: "2_moreActions",
        order: 99,
        when: he.and(he.regex("view", new RegExp(`^${gA}`)), he.or(wg, sy))
      }
    });
  }
  async run(e) {
    await e.get(Wn).executeCommand(Tpa, {
      kind: "pane"
    });
  }
};
Ye(a2S);
var c2S = class extends vt {
  constructor() {
    super({
      id: XBu,
      title: {
        value: "Resolve All Conflicts in Chat",
        original: "Resolve All Conflicts in Chat"
      },
      f1: !1
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(UZ),
      r = e.get(Gk),
      s = e.get(Qs),
      o = e.get(Qy),
      a = e.get($R),
      c = e.get(lye),
      l = e.get(pi),
      u = e.get(gb),
      p = (await n.createComposer({
        openInNewTab: !0
      }))?.composerId ?? s.selectedComposerId,
      g = s.getHandleIfLoaded(p);
    if (!g) {
      l.error("Failed to create or find a composer to fix merge conflicts");
      return;
    }
    let f = 0;
    for (const E of t.conflictedFiles) {
      const x = Ae.parse(E.uri);
      try {
        const A = s.selectedComposerId,
          M = A ? s.getHandleIfLoaded(A) : void 0,
          D = M ? s.getComposerData(M) : void 0,
          L = await c.createModelReference(x, D),
          O = L.object.textEditorModel,
          F = this.findAllConflictMarkers(O);
        if (F && F.length > 0) {
          i.addContext({
            composerHandle: g,
            contextType: "fileSelections",
            value: {
              uri: x
            },
            shouldShowPreview: !1
          });
          for (const H of F) {
            const B = {
              uri: x,
              uuid: zn(),
              text: H.text,
              rawText: H.text,
              range: {
                selectionStartLineNumber: H.startLine,
                selectionStartColumn: 1,
                positionLineNumber: H.endLine,
                positionColumn: 1
              }
            };
            i.addContext({
              composerHandle: g,
              contextType: "selections",
              value: B,
              shouldShowPreview: !1
            }), f++;
          }
        }
        L.dispose();
      } catch (A) {
        u.warn(`Could not process conflicted file ${x.toString()}:`, A);
      }
    }
    const v = t.fileCount === 1 ? "file" : "files",
      b = f === 1 ? "conflict" : "conflicts",
      y = f > 1 ? `Resolve these ${f} merge ${b} across ${t.fileCount} ${v}` : "Resolve this merge conflict";
    s.updateComposerData(g, {
      text: y,
      richText: y
    }), o.fireShouldForceText({
      composerId: p
    }), (await r.getCurrentBranch()) && i.addContext({
      composerHandle: g,
      contextType: "gitDiffFromBranchToMain",
      value: !0,
      shouldShowPreview: !1
    }), n.handleOpenComposer(p, {
      focusMainInputBox: !0
    });
  }
  findAllConflictMarkers(e) {
    const t = "<<<<<<<",
      n = ">>>>>>>",
      i = [];
    let r = !1,
      s = -1;
    for (let o = 0; o < e.getLineCount(); o++) {
      const a = e.getLineContent(o + 1);
      if (!r) a.startsWith(t) && (r = !0, s = o);else if (a.startsWith(n)) {
        const c = o,
          l = new _t(s + 1, 1, c + 1, a.length + 1),
          u = e.getValueInRange(l);
        i.push({
          startLine: s + 1,
          endLine: c + 1,
          text: u
        }), r = !1, s = -1;
      }
    }
    return i.length > 0 ? i : void 0;
  }
};
Ye(c2S);
var Ipa = [{
    command: {
      id: mWt,
      title: "Export Transcript",
      icon: Oe.saveAll
    },
    group: "1_chatTools",
    order: 1,
    when: Ru.Scheme.isEqualTo(ft.composer)
  }, {
    command: {
      id: gWt,
      title: "Share Transcript",
      icon: Oe.link
    },
    group: "1_chatTools",
    order: 2,
    when: he.and(Ru.Scheme.isEqualTo(ft.composer), MQt)
  }, {
    command: {
      id: MYs,
      title: "Copy Request ID"
    },
    group: "1_chatTools",
    order: 3,
    when: Ru.Scheme.isEqualTo(ft.composer)
  }, {
    command: {
      id: Sgm.ID,
      title: "Give Feedback"
    },
    group: "1_chatTools",
    order: 4,
    when: Ru.Scheme.isEqualTo(ft.composer)
  }, {
    command: {
      id: Hgm.ID,
      title: "Agent Settings"
    },
    group: "2_moreActions",
    order: 2,
    when: Ru.Scheme.isEqualTo(ft.composer)
  }],
  xpa = he.and(Ru.Scheme.isEqualTo(ft.composer), he.or(wg, sy));
xpa && (Ipa.push({
  command: {
    id: Tpa,
    title: "Open in Prompt Quality"
  },
  group: "2_moreActions",
  order: 99,
  when: xpa
}), Ipa.push({
  command: {
    id: TWt,
    title: "Export Chat (Developer)"
  },
  group: "2_moreActions",
  order: 100,
  when: xpa
}));
for (const e of Ipa) Fn.appendMenuItem(Le.EditorTitleContext, e), Fn.appendMenuItem(Le.EditorTitle, e);
Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: oHi,
    title: "Rename Chat",
    icon: Oe.edit,
    precondition: jXi
  },
  group: "1_chatTools",
  order: 5,
  when: Ru.Scheme.isEqualTo(ft.composer)
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: kWt,
    title: "Fork Chat",
    icon: Oe.clone
  },
  group: "1_chatTools",
  order: 6,
  when: he.and(Ru.Scheme.isEqualTo(ft.composer), GXi.toNegated())
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: F8n,
    title: "Move into New Window"
  },
  group: "5z_new_window",
  order: 10,
  when: Ru.Scheme.isEqualTo(ft.composer)
}), xi.registerCommand("composer.acceptPlan", async (e, t, n) => {
  const i = e.get(gz),
    s = e.get(Qs).getHandleIfLoaded(t);
  if (s) {
    const o = i.getPlanUriFromBubble(s, n);
    o && (await i.acceptPlan(s, o, n));
  }
});
async function l2S(e, t) {
  const n = e.get(Yo),
    i = e.get(m0),
    r = e.get(ei),
    s = e.get(Mi),
    o = e.get(pi),
    a = e.get(FZ),
    c = t.name,
    l = t.content,
    u = t.correlationId ?? crypto.randomUUID();
  n.trackEvent("deeplink.opened", {
    type: "command",
    correlationId: u,
    commandName: c,
    commandLength: l.length
  });
  const h = r.getWorkspace(),
    p = h.folders.length > 0,
    g = p ? `Add to ${h.folders[0].name}` : "Add to Project";
  let f = !1,
    v = !1;
  try {
    const A = [s.exists(a.getCommandUri(c, !0))];
    p && A.unshift(s.exists(a.getCommandUri(c, !1)));
    const M = await Promise.all(A);
    p ? (f = M[0], v = M[1]) : v = M[0];
  } catch {}
  const b = f || v,
    y = [{
      message: b ? `This will override the existing command "${c}"` : `This will create a new command "${c}"`
    }, {
      message: l,
      className: T1i
    }, {
      message: "Review this command content carefully before proceeding",
      type: "callout",
      icon: Oe.warningTwo,
      iconColor: "var(--vscode-editorWarning-foreground)"
    }],
    w = await i.openDialog({
      title: b ? "Override Custom Command" : "Create Custom Command",
      message: y,
      width: "min(520px, calc(100vw - 64px))",
      dialogClass: "pretty-dialog-modal--no-top-margin",
      dialogParentClass: "pretty-dialog-parent--center",
      primaryButton: p ? {
        id: "install-project",
        label: g
      } : {
        id: "install-home",
        label: "Add to Home"
      },
      extraButtons: p ? [{
        id: "install-home",
        label: "Add to Home",
        type: "secondary"
      }] : [],
      cancelButton: {
        id: "cancel",
        label: "Decline"
      }
    });
  if (w === "cancel") {
    n.trackEvent("deeplink.declined", {
      type: "command",
      correlationId: u,
      commandName: c
    });
    return;
  }
  const E = w === "install-home" ? "home" : "project",
    x = w === "install-home";
  n.trackEvent("deeplink.accepted", {
    type: "command",
    correlationId: u,
    commandName: c,
    commandLength: l.length,
    location: E
  });
  try {
    const A = await a.createCommand(c, l, x),
      M = await a.getCommands();
    n.trackEvent("cursor_command.created", {
      commandName: c,
      totalCommandCount: M.length
    }), o.notify({
      severity: _i.Info,
      message: `Command '${c}' created successfully in ${E} commands directory: ${A.fsPath}`
    });
  } catch (A) {
    const M = A instanceof Error ? A.message : String(A);
    n.trackEvent("deeplink.error", {
      type: "command",
      correlationId: u,
      errorType: "file_system_error",
      errorMessage: M,
      commandName: c
    }), o.error(`Failed to create command: ${M}`);
  }
}
xi.registerCommand("deeplink.command.create", l2S);
async function u2S(e, t) {
  const n = e.get(Yo),
    i = e.get(m0),
    r = e.get(ei),
    s = e.get(Mi),
    o = e.get(pi),
    a = e.get(BR),
    c = t.name,
    l = t.content,
    u = t.correlationId ?? crypto.randomUUID();
  n.trackEvent("deeplink.opened", {
    type: "rule",
    correlationId: u,
    ruleName: c,
    ruleLength: l.length
  });
  const h = r.getWorkspace(),
    p = h.folders.length > 0,
    g = p ? `Add to ${h.folders[0].name}` : "Add to Project";
  let f = !1,
    v = !1;
  try {
    const A = [s.exists(a.getRuleUri(c, !0))];
    p && A.unshift(s.exists(a.getRuleUri(c, !1)));
    const M = await Promise.all(A);
    p ? (f = M[0], v = M[1]) : v = M[0];
  } catch {}
  const b = f || v,
    y = [{
      message: b ? `This will override the existing rule "${c}"` : `This will create a new rule "${c}"`
    }, {
      message: l,
      className: T1i
    }, {
      message: "Review this rule content carefully before proceeding",
      type: "callout",
      icon: Oe.warningTwo,
      iconColor: "var(--vscode-editorWarning-foreground)"
    }],
    w = await i.openDialog({
      title: b ? "Override Custom Rule" : "Create Custom Rule",
      message: y,
      width: "min(520px, calc(100vw - 64px))",
      dialogClass: "pretty-dialog-modal--no-top-margin",
      dialogParentClass: "pretty-dialog-parent--center",
      primaryButton: p ? {
        id: "install-project",
        label: g
      } : {
        id: "install-home",
        label: "Add to Home"
      },
      extraButtons: p ? [{
        id: "install-home",
        label: "Add to Home",
        type: "secondary"
      }] : [],
      cancelButton: {
        id: "cancel",
        label: "Decline"
      }
    });
  if (w === "cancel") {
    n.trackEvent("deeplink.declined", {
      type: "rule",
      correlationId: u,
      ruleName: c
    });
    return;
  }
  const E = w === "install-home" ? "home" : "project",
    x = w === "install-home";
  n.trackEvent("deeplink.accepted", {
    type: "rule",
    correlationId: u,
    ruleName: c,
    ruleLength: l.length,
    location: E
  });
  try {
    const A = await a.createRule(c, l, x);
    o.notify({
      severity: _i.Info,
      message: `Rule '${c}' created successfully in ${E} rules directory: ${A.fsPath}`
    });
  } catch (A) {
    const M = A instanceof Error ? A.message : String(A);
    n.trackEvent("deeplink.error", {
      type: "rule",
      correlationId: u,
      errorType: "file_system_error",
      errorMessage: M,
      ruleName: c
    }), o.error(`Failed to create rule: ${M}`);
  }
}
xi.registerCommand("deeplink.rule.create", u2S);
var d2S = class extends vt {
  constructor() {
    super({
      id: "composer.toggleSandboxDebugLogging",
      title: {
        value: "Toggle Sandbox Debug Logging",
        original: "Toggle Sandbox Debug Logging"
      },
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(_n),
      n = e.get(pi),
      i = e.get(zs),
      r = e.get(Mi),
      s = e.get(rv),
      o = ph(t, "sandboxDebugOutputDir");
    if (o && o !== "") Lv(t, "sandboxDebugOutputDir", ""), n.info("Sandbox debug logging disabled");else {
      const a = s.logsHome,
        c = Ae.joinPath(a, "cursor-sandbox-debug"),
        l = c.fsPath;
      try {
        (await r.exists(c)) || (await r.createFolder(c));
      } catch (u) {
        n.error(`Failed to create debug directory: ${u instanceof Error ? u.message : String(u)}`);
        return;
      }
      Lv(t, "sandboxDebugOutputDir", l), n.notify({
        severity: _i.Info,
        message: "Sandbox debug logging enabled",
        actions: {
          primary: [{
            id: "open-debug-dir",
            label: "Open Debug Directory",
            tooltip: "Open Debug Directory",
            class: void 0,
            enabled: !0,
            run: () => (i.open(Ae.file(l), {
              openExternal: !0
            }), Promise.resolve())
          }]
        }
      });
    }
  }
};
Ye(d2S);
var Zgm = class Feg extends vt {
  constructor() {
    super({
      id: Feg.ID,
      title: {
        value: "Toggle Voice Mode",
        original: "Toggle Voice Mode"
      },
      category: Kn.Cursor,
      f1: !0,
      precondition: nI.negate(),
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.Space,
        weight: 201,
        when: he.and(nI.negate(), he.not("terminalFocus"))
      }
    });
  }
  async run(t) {
    if (t.get(Tn).getContextKeyValue(nI.key)) return;
    const i = t.get(vLe),
      r = t.get(v_),
      s = t.get(Qs),
      o = i.getState();
    if (o.status === "idle" || o.status === "error") {
      const a = s.selectedComposerId;
      r.isShowing(a) || (await r.showAndFocus(a, {
        skipFocus: !0
      })), await i.start(TKp({
        composerId: a,
        bubbleId: s.getComposerDataIfLoaded(a)?.lastFocusedBubbleId
      }));
    } else o.status === "recording" && (await i.stop());
  }
};
Zgm.ID = UYs;
var h2S = Zgm,
  Qgm = class Beg extends vt {
    constructor() {
      super({
        id: Beg.ID,
        title: {
          value: "Cancel Voice Mode",
          original: "Cancel Voice Mode"
        },
        category: Kn.Cursor,
        f1: !1,
        keybinding: {
          when: he.and(he.or(he.equals("activeEditor", Mtn), he.and(he.equals("view", gA), he.has("composerIsVisible"))), he.has("voiceInputRecording")),
          primary: ve.Escape,
          weight: 201
        }
      });
    }
    async run(t) {
      const n = t.get(vLe),
        i = n.getState().status;
      (i === "recording" || i === "processing") && (await n.cancel());
    }
  };
Qgm.ID = "composer.cancelVoiceDictation";
var p2S = Qgm;