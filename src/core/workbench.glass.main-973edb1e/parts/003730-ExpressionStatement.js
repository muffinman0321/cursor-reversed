Ir({
  id: K6i,
  title: "Proceed",
  icon: "arrow-right",
  glassCategory: "Agent",
  keywords: ["tray", "debug", "repro", "proceed"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DEBUG,
  keybinding: San({
    commandId: K6i,
    weight: yk,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("debug-repro"))
  }),
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: D$l,
  title: "New Agent",
  icon: "plus",
  glassCategory: "Agent",
  keywords: ["project", "subagent", "new", "agent", "thread", "tab"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: iZI,
    primary: rZI,
    when: wHb,
    availableWhen: sZI
  },
  run: t => {
    t.get(ll).emit({
      type: "newProjectSubagentRequested",
      payload: {
        source: "keyboard_shortcut"
      }
    });
  }
}), Ir({
  id: dHl,
  title: "Mark as Fixed",
  icon: "arrow-right",
  glassCategory: "Agent",
  keywords: ["tray", "debug", "repro", "fixed"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DEBUG,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("debug-repro"))
  },
  run: t => {
    t.get(ll).emit({
      type: "traySecondaryActionRequested"
    });
  }
}), Ir({
  id: hHl,
  title: "Use Current Branch",
  icon: "git-branch",
  glassCategory: "Agent",
  keywords: ["tray", "branch", "mismatch", "current"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("branch-mismatch"))
  },
  run: t => {
    t.get(ll).emit({
      type: "traySecondaryActionRequested"
    });
  }
}), Ir({
  id: Y6i,
  title: "Checkout Agent Branch",
  icon: "git-branch",
  glassCategory: "Agent",
  keywords: ["tray", "branch", "mismatch", "checkout"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: San({
    commandId: Y6i,
    weight: yk,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("branch-mismatch"))
  }),
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: pHl,
  title: "Cancel Branch Mismatch",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["tray", "branch", "mismatch", "cancel", "dismiss"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: Xe.Escape,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("branch-mismatch"))
  },
  run: t => {
    t.get(ll).emit({
      type: "trayCancelRequested"
    });
  }
}), Ir({
  id: mHl,
  title: "View Uncommitted Changes",
  icon: "plus-minus",
  glassCategory: "Agent",
  keywords: ["tray", "branch", "mismatch", "changes", "diff", "uncommitted"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk + 1,
    primary: dt.CtrlCmd | Xe.KeyE,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("branch-mismatch"), Jys, hye.negate())
  },
  run: t => {
    t.get(ll).emit({
      type: "trayViewChangesRequested"
    });
  }
}), Ir({
  id: X6i,
  title: "Build Plan",
  icon: "list-todo",
  glassCategory: "Agent",
  keywords: ["tray", "plan", "build"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybindingDescription: "from plan tray",
  keybinding: San({
    commandId: X6i,
    weight: yk,
    when: ft.and(hlu, Mxt.negate())
  }),
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: fHl,
  title: "View Plan",
  icon: "list-todo",
  glassCategory: "Agent",
  keywords: ["tray", "plan", "view"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybindingDescription: "from plan tray",
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
    when: hlu
  },
  run: t => {
    t.get(ll).emit({
      type: "traySecondaryActionRequested"
    });
  }
}), Ir({
  id: Gev,
  title: "Open Build Menu",
  icon: "ellipsis",
  glassCategory: "Agent",
  keywords: ["tray", "plan", "menu", "build", "dropdown"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybindingDescription: "from plan tray",
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Backslash,
    when: hlu
  },
  run: t => {
    t.get(ll).emit({
      type: "trayCtaMenuRequested"
    });
  }
}), Ir({
  id: Q6i,
  title: "Accept Mode Switch",
  icon: "arrow-swap",
  glassCategory: "Agent",
  keywords: ["tray", "switch", "mode", "accept"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybindingDescription: "from switch mode card",
  keybinding: San({
    commandId: Q6i,
    weight: yk,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("switch-mode"))
  }),
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: zev,
  title: "Skip Mode Switch",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["tray", "switch", "mode", "reject", "skip"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybindingDescription: "from switch mode card",
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("switch-mode"))
  },
  run: t => {
    t.get(ll).emit({
      type: "traySecondaryActionRequested"
    });
  }
}), Ir({
  id: Z6i,
  title: "Continue / Submit",
  icon: "arrow-right",
  glassCategory: "Agent",
  keywords: ["tray", "questionnaire", "continue", "submit"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUESTIONNAIRE,
  keybinding: San({
    commandId: Z6i,
    weight: yk,
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), dye.negate(), GJ.isEqualTo("questionnaire"))
  }),
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: Kev,
  title: "Skip",
  icon: "arrow-right",
  glassCategory: "Agent",
  keywords: ["tray", "questionnaire", "skip"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUESTIONNAIRE,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("questionnaire"))
  },
  run: t => {
    t.get(ll).emit({
      type: "traySecondaryActionRequested"
    });
  }
}), Ir({
  id: gHl,
  title: "Plugin Tray Primary Action",
  icon: "extensions",
  glassCategory: "Agent",
  keywords: ["tray", "plugin", "skill", "nudge", "install", "confirm"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: vHl,
  title: "Plugin Tray Primary Action",
  icon: "extensions",
  glassCategory: "Agent",
  keywords: ["tray", "plugin", "skill", "nudge", "install", "confirm"],
  f1: !1,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: Qev,
  title: "Plugin Tray Cancel",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["tray", "plugin", "cancel", "dismiss", "escape"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: Xe.Escape,
    when: TQb
  },
  run: t => {
    t.get(ll).emit({
      type: "trayCancelRequested"
    });
  }
}), Ir({
  id: Zev,
  title: "Plugin Tray Cancel",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["tray", "plugin", "cancel", "dismiss", "escape"],
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: Xe.Escape,
    when: TQb
  },
  run: t => {
    t.get(ll).emit({
      type: "trayCancelRequested"
    });
  }
}), Ir({
  id: _Hl,
  title: "Edit Queued Message",
  icon: "pencil",
  glassCategory: "Agent",
  keywords: ["queue", "queued", "message", "edit"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUEUED_MESSAGE,
  keybinding: {
    weight: yk + 1,
    primary: Xe.RightArrow,
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), Ect)
  },
  run: t => {
    t.get(ll).emit({
      type: "queueRowEditRequested"
    });
  }
}), Ir({
  id: J6i,
  title: "Send Queued Message Now",
  icon: "arrow-block-up",
  glassCategory: "Agent",
  keywords: ["queue", "queued", "message", "send"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUEUED_MESSAGE,
  keybinding: Axx({
    weight: yk + 1,
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), Ect)
  }),
  run: t => {
    t.get(ll).emit({
      type: "queueRowSendRequested"
    });
  }
}), Ir({
  id: bHl,
  title: "Remove Queued Message",
  icon: "trash",
  glassCategory: "Agent",
  keywords: ["queue", "queued", "message", "remove", "delete"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUEUED_MESSAGE,
  keybinding: {
    weight: yk + 1,
    primary: dt.CtrlCmd | Xe.Delete,
    mac: {
      primary: dt.CtrlCmd | Xe.Backspace
    },
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), Ect)
  },
  run: t => {
    t.get(ll).emit({
      type: "queueRowRemoveRequested"
    });
  }
}), Ir({
  id: ntv,
  title: "Focus Previous Queued Message",
  icon: "chevron-up",
  glassCategory: "Agent",
  keywords: ["queue", "queued", "message", "focus", "previous", "up"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUEUED_MESSAGE,
  keybinding: {
    weight: yk + 1,
    primary: Xe.UpArrow,
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), Ect)
  },
  run: t => {
    t.get(ll).emit({
      type: "queueRowFocusPreviousRequested"
    });
  }
}), Ir({
  id: itv,
  title: "Focus Next Queued Message",
  icon: "chevron-down",
  glassCategory: "Agent",
  keywords: ["queue", "queued", "message", "focus", "next", "down"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUEUED_MESSAGE,
  keybinding: {
    weight: yk + 1,
    primary: Xe.DownArrow,
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), Ect)
  },
  run: t => {
    t.get(ll).emit({
      type: "queueRowFocusNextRequested"
    });
  }
}), Ir({
  id: rtv,
  title: "Clear Queued Message Focus",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["queue", "queued", "message", "focus", "escape", "clear"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.QUEUED_MESSAGE,
  keybinding: {
    weight: yk + 1,
    primary: Xe.Escape,
    when: ft.and(is.focusInAny.negate(), uW.toNegated(), Ect)
  },
  run: t => {
    t.get(ll).emit({
      type: "queueRowFocusExitRequested"
    });
  }
}), Ir({
  id: aIs,
  title: "Try Again",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["tray", "error", "primary", "action"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybindingDescription: "from error tray",
  keybinding: San({
    commandId: aIs,
    weight: yk,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("error"))
  }),
  run: t => {
    t.get(ll).emit({
      type: "trayPrimaryActionRequested"
    });
  }
}), Ir({
  id: stv,
  title: "Copy ID",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["tray", "error", "secondary", "action"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybindingDescription: "from error tray",
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
    when: ft.and(is.focusInAny.negate(), GJ.isEqualTo("error"))
  },
  run: t => {
    t.get(ll).emit({
      type: "traySecondaryActionRequested"
    });
  }
}), Ir({
  id: "newAgent",
  title: "New Agent",
  icon: "agent",
  glassCategory: "Agent",
  f1: !0,
  keybindingCommandId: KZg,
  run: async (t, ...e) => {
    const n = e[0];
    if (t.get(Zr).trackEvent("agent_layout.new_agent_clicked", {
      source: n?.source ?? "command_palette"
    }), Array.isArray(n?.cloudRepoUrls)) {
      t.get(ll).emit({
        type: "newAgentWithCloudTargetRequested",
        payload: {
          repoUrls: n.cloudRepoUrls.filter(i => typeof i == "string" && i.trim().length > 0)
        }
      });
      return;
    }
    if (typeof n?.folderUri == "string" && n.folderUri.length > 0) {
      let i;
      try {
        i = st.parse(n.folderUri);
      } catch (o) {
        Sr(o), t.get(ll).emit({
          type: "newAgentRequested"
        });
        return;
      }
      if (i.scheme !== Mt.file) {
        t.get(ll).emit({
          type: "newAgentRequested"
        });
        return;
      }
      const r = t.get(SU),
        s = t.get(ll);
      try {
        const o = await r.getSingleFolderWorkspaceIdentifier(i);
        if (!o) {
          s.emit({
            type: "newAgentRequested"
          });
          return;
        }
        s.emit({
          type: "newAgentWithWorkspaceTargetRequested",
          payload: {
            workspaceIdentifier: o,
            ...(n?.source === "cli" ? {
              presentation: {
                kind: "picker-with-files"
              }
            } : {})
          }
        });
      } catch (o) {
        Sr(o), s.emit({
          type: "newAgentRequested"
        });
      }
      return;
    }
    t.get(ll).emit({
      type: "newAgentRequested"
    });
  }
}), Ir({
  id: "createProject",
  title: "Create Project",
  icon: "folder-library",
  glassCategory: "Agent",
  keywords: ["project", "new", "workspace"],
  f1: {
    when: Xys
  },
  run: t => {
    kZt(t.get(fb)) && t.get(ll).emit({
      type: "newProjectRequested"
    });
  }
}), Ir({
  id: "tryCloudAgentFromAd",
  title: "Try Cloud Agent",
  icon: "agent",
  glassCategory: "Agent",
  f1: !1,
  hidden: !0,
  run: t => {
    t.get(ll).emit({
      type: "activateCloudAgentRequested",
      payload: {
        source: "in_app_ad"
      }
    });
  }
}), Ir({
  id: r$l,
  title: "New Agent",
  icon: "agent",
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | Xe.KeyN
  },
  menu: {
    column: Nt.MenubarFileMenu,
    group: "1_new",
    order: 0,
    title: "New Agent"
  },
  run: t => {
    t.get(Zr).trackEvent("agent_layout.new_agent_clicked", {
      source: "keyboard_shortcut",
      keybinding: "Ctrl+N"
    }), t.get(ll).emit({
      type: "newAgentRequested"
    });
  }
}), Ir({
  id: "newAgentKeepPaneFromKeyboard",
  title: "New Agent (preserve editor panel)",
  icon: "agent",
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyN
  },
  run: t => {
    t.get(Zr).trackEvent("agent_layout.new_agent_clicked", {
      source: "keyboard_shortcut",
      keybinding: "Ctrl+Alt+N"
    }), t.get(ll).emit({
      type: "newAgentRequested",
      payload: {
        shouldOpenEditorPanel: !0
      }
    });
  }
}), Ir({
  id: MHl,
  title: "Open in New Window",
  icon: "link-external",
  glassCategory: "Agent",
  keywords: ["open", "new", "window", "chat", "popout"],
  f1: {
    when: e3i
  },
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyO,
    when: ft.and(D9e, e3i)
  },
  run: t => {
    t.get(QD).getContextKeyValue(e3i.key) && t.get(Jp).getActiveAgentId() && t.get(ll).emit({
      type: "openAgentInNewWindowRequested",
      payload: {
        source: "keyboard_shortcut",
        keybinding: "ctrl+shift+o"
      }
    });
  }
});
var sAx = 3e4;
Ir({
  id: nWl,
  title: "Hold to Talk",
  icon: "mic",
  glassCategory: "Agent",
  keywords: ["voice", "mic", "dictate", "speak", "speech", "hold", "push to talk", "ptt"],
  f1: !1,
  activeInAuxiliaryWindow: !0,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: 200,
    primary: dt.CtrlCmd | Xe.KeyM,
    mac: {
      primary: dt.WinCtrl | Xe.KeyM
    }
  },
  run: t => {
    const e = t.get(oCe),
      n = t.get(Pye);
    if (n.inKeybindingHoldMode) return;
    const {
        status: i
      } = e.getState(),
      r = n.enableKeybindingHoldMode(iWl);
    if (!r) {
      i === "recording" ? e.stop() : (i === "idle" || i === "error") && mlu(t, "detect-submit-keywords");
      return;
    }
    if (i !== "idle" && i !== "error") {
      n.resetKeybindingHoldMode();
      return;
    }
    const s = setTimeout(() => {
        n.resetKeybindingHoldMode();
      }, sAx),
      o = e.onStateChanged(a => {
        a.status !== "recording" && a.status !== "requesting_permission" && n.resetKeybindingHoldMode();
      });
    r.finally(() => {
      clearTimeout(s), o.dispose(), e.stop();
    }), mlu(t, "dictation-only");
  }
}), Ir({
  id: env,
  title: "Dictate",
  icon: "mic",
  glassCategory: "Agent",
  keywords: ["voice", "mic", "dictate", "speak", "speech", "toggle"],
  f1: !0,
  activeInAuxiliaryWindow: !0,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: 201,
    primary: dt.CtrlCmd | dt.Shift | Xe.Space
  },
  run: t => {
    const e = t.get(oCe),
      {
        status: n
      } = e.getState();
    n === "recording" ? e.stop() : (n === "idle" || n === "error") && mlu(t, "detect-submit-keywords");
  }
}), Ir({
  id: kHl,
  title: "Abort Chat",
  icon: "close",
  glassCategory: "Agent",
  scope: wl.EMPTY_WORKSPACE,
  f1: !1,
  activeInAuxiliaryWindow: !0,
  keybindingCategory: Sa.AGENT,
  keybinding: [{
    weight: 600,
    primary: 0,
    mac: {
      primary: dt.WinCtrl | Xe.KeyC
    },
    when: is.focusInAny.negate()
  }, {
    weight: 600,
    primary: dt.CtrlCmd | dt.Shift | Xe.Backspace,
    when: is.focusInAny.negate()
  }],
  run: t => Fxx(t)
}), Ir({
  id: "newAgentWithModel",
  title: "New Agent with Model",
  icon: "sparkle",
  glassCategory: "Agent",
  run: (t, e) => {
    typeof e != "string" || e.trim().length === 0 || EQb(t, {
      modelId: e
    });
  }
}), Ir({
  id: "cursorai.action.switchToModelSlug",
  title: "Switch to Model Slug",
  icon: "sparkle",
  glassCategory: "Agent",
  f1: !1,
  run: (t, e) => {
    IQb(t, e);
  }
}), Ir({
  id: "cursorai.action.switchToModelSlugInGlass",
  title: "Switch to Model Slug In Glass",
  icon: "sparkle",
  glassCategory: "Agent",
  f1: !1,
  run: (t, e) => {
    IQb(t, e);
  }
}), Ir({
  id: "cursor.resetInAppAdViews",
  title: "Reset In-App Ad Views",
  icon: "discard",
  glassCategory: "Developer",
  keywords: ["ads", "in-app", "reset", "views", "devtools"],
  f1: !0,
  run: async t => {
    if (t.get(jC).isBuilt) return;
    const n = t.get(el);
    try {
      await wxx(t), n.info("Successfully reset in-app ad views. Ads will show again.");
    } catch {
      n.error("Error resetting in-app ad views.");
    }
  }
}), Ir({
  id: IHl,
  title: "Pin / Unpin Agent",
  icon: "pin",
  glassCategory: "Agent",
  f1: !0,
  keybindingCategory: Sa.AGENT,
  run: t => {
    rAx(t);
  }
});
var gno = zXt.negate(),
  xQb = ft.and(gno, ft.or(u7.negate(), ft.and(cf.notEqualsTo(Ot.Browser), cf.notEqualsTo(Ot.Canvas))), is.focusInAny.negate(), ft.not("editorTextFocus"));
Ir({
  id: ctv,
  title: "Split Tile Horizontally",
  icon: "split-horizontal",
  glassCategory: "Agent",
  f1: {
    when: gno
  },
  scope: wl.EMPTY_WORKSPACE,
  keybindingCommandId: cIs,
  run: t => {
    t.get(ll).emit({
      type: "splitTileHorizontalRequested",
      payload: {
        entrypoint: "command_palette"
      }
    });
  }
}), Ir({
  id: xHl,
  title: "Split Tile Horizontally",
  icon: "split-horizontal",
  glassCategory: "Agent",
  f1: !1,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | Xe.KeyD,
    when: xQb
  },
  run: t => {
    t.get(ll).emit({
      type: "splitTileHorizontalRequested",
      payload: {
        entrypoint: "keyboard_shortcut",
        keybinding: "Ctrl+D"
      }
    });
  }
}), Ir({
  id: utv,
  title: "Split Tile Vertically",
  icon: "split-vertical",
  glassCategory: "Agent",
  f1: {
    when: gno
  },
  scope: wl.EMPTY_WORKSPACE,
  keybindingCommandId: uIs,
  run: t => {
    t.get(ll).emit({
      type: "splitTileVerticalRequested",
      payload: {
        entrypoint: "command_palette"
      }
    });
  }
}), Ir({
  id: AHl,
  title: "Split Tile Vertically",
  icon: "split-vertical",
  glassCategory: "Agent",
  f1: !1,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyD,
    when: xQb
  },
  run: t => {
    t.get(ll).emit({
      type: "splitTileVerticalRequested",
      payload: {
        entrypoint: "keyboard_shortcut",
        keybinding: "Ctrl+Shift+D"
      }
    });
  }
}), Ir({
  id: dtv,
  title: "Remove from Tileset",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["remove", "close", "tile", "tileset"],
  f1: {
    when: gno
  },
  keybindingCommandId: PHl,
  run: t => {
    t.get(ll).emit({
      type: "removeFocusedTileFromTilesetRequested",
      payload: {
        entrypoint: "command_palette"
      }
    });
  }
}), Ir({
  id: RHl,
  title: "Remove from Tileset",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["remove", "close", "tile", "tileset"],
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk + 2,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: ft.and(n3i, u7.negate(), is.focusInAny.negate())
  },
  run: t => {
    t.get(ll).emit({
      type: "removeFocusedTileFromTilesetRequested",
      payload: {
        entrypoint: "keyboard_shortcut",
        keybinding: "Ctrl+W"
      }
    });
  }
}), Ir({
  id: "newComposerChat",
  title: "New Composer Chat",
  icon: "comment-discussion",
  glassCategory: "Agent",
  f1: !1,
  hidden: !0,
  run: (t, e, n) => {
    if (typeof e != "string" || e.length === 0) return;
    const i = xui(e);
    if (t.get(NE).shouldBlockUriFromReading(i)) return;
    const r = nYg(i, t.get(J_), xi());
    if (!r) return;
    const s = typeof n == "string" ? n.trim() : "",
      o = x6i([r]),
      a = s.length > 0 && o.richText ? Rzm(o.richText, s) : o.richText,
      l = a !== void 0 ? dX(a) ?? o.text : s.length > 0 ? s : o.text;
    t.get(ll).emit({
      type: "newAgentRequested",
      payload: {
        shouldOpenEditorPanel: !0,
        pendingPrompt: {
          text: l,
          richText: a
        }
      }
    });
  }
}), Ir({
  id: atv,
  title: "Copy Agent Deeplink",
  icon: "link",
  glassCategory: "Agent",
  keywords: ["deeplink", "copy", "clipboard", "cloud", "share", "link"],
  f1: {
    when: qys
  },
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybindingDescription: "for cloud agents",
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyC,
    when: ft.and(is.focusInAny.negate(), qys)
  },
  run: t => {
    try {
      var e = kan();
      const n = t.get(Jp).getActiveAgentId();
      if (!n) return;
      const i = e.u(t.get(oa).getAgent(n));
      if (!i || !_b(i.workspaceIdentifier)) return;
      t.get(Sb).writeText(pgl(n)).then(() => {
        t.get(el).notify({
          severity: ii.Info,
          message: "Copied agent deeplink to clipboard",
          id: lm.copyAgentDeeplink
        });
      });
    } catch (n) {
      e.e = n;
    } finally {
      e.d();
    }
  }
}), Ir({
  id: "openAgentById",
  title: "Open Agent by ID",
  icon: "plus",
  glassCategory: "Agent",
  f1: !1,
  run: Uxx
}), Ir({
  id: ugl,
  title: "Open Agent in New Window by ID",
  icon: "link-external",
  glassCategory: "Agent",
  f1: !1,
  run: Hxx
}), Ir({
  id: "tryOpenSubagentPreviewById",
  title: "Try Open Subagent Preview by ID",
  icon: "plus",
  glassCategory: "Agent",
  f1: !1,
  run: Vxx
}), Ir({
  id: "openCloudAgentViewById",
  title: "Open Cloud Agent View by ID",
  icon: "plus",
  glassCategory: "Agent",
  f1: !1,
  scope: wl.EMPTY_WORKSPACE,
  run: async (t, e) => {
    try {
      var n = kan();
      const i = Zxx.safeParse(e);
      if (!i.success || !wc(i.data.agentId)) return !1;
      const r = t.get(oa),
        s = t.get(Jp).getActiveAgentId(),
        o = n.u(s ? r.getAgent(s) : void 0),
        a = await tAx(t, i.data.agentId, "openCloudAgentViewById"),
        l = o?.header.conversationState.value ?? (s ? r.getAgentHeader(s)?.conversationState.value : void 0),
        c = [...(o?.composerDataHandle.data.subagentComposerIds ?? []), ...dTs(l)],
        u = new Set(hEt(l, c).values()).has(i.data.agentId),
        d = n.u(u ? r.getAgent(i.data.agentId) : void 0),
        h = u ? d?.composerDataHandle.data.name?.trim() ?? V$0(l, i.data.agentId) : void 0,
        p = r.agents.value,
        f = gQb({
          activeAgentId: s,
          activeChildAgentLabel: h,
          activeChildAgentIds: c,
          agentId: i.data.agentId,
          headers: p,
          hydratedChildHeader: p.some(g => g.id === i.data.agentId) ? void 0 : a
        });
      return f === void 0 ? !1 : Exx({
        agentRepositoryService: r,
        route: f,
        view: i.data.view
      });
    } catch (i) {
      n.e = i;
    } finally {
      n.d();
    }
  }
}), Ir({
  id: "openCloudAgentById",
  title: "Open Cloud Agent by ID",
  icon: "plus",
  glassCategory: "Agent",
  f1: !1,
  run: (t, e, n) => jxx(t, e, n)
}), Ir({
  id: "openSubagentPreviewInAgentsTray",
  title: "Open subagent preview in agents tray",
  icon: "plus",
  glassCategory: "Agent",
  f1: !1,
  run: (t, e) => {
    const n = eAx.safeParse(e);
    return n.success ? (t.get(ll).emit({
      type: "openSubagentPreviewInAgentsTrayRequested",
      payload: {
        composerId: n.data.composerId,
        name: n.data.name,
        initialPrompt: n.data.initialPrompt,
        initialPromptTaskToolCallId: n.data.initialPromptTaskToolCallId,
        environment: n.data.environment
      }
    }), !0) : !1;
  }
}), Ir({
  id: "abortAgentAndRestoreQuery",
  title: "Abort Agent and Restore Query",
  icon: "close",
  glassCategory: "Agent",
  run: (t, e) => {
    const n = Qxx.safeParse(e);
    if (!n.success) return;
    const i = t.get(oa),
      r = t.get(ll),
      s = t.get(cK),
      o = t.get(Mw),
      a = () => i.archiveAgent(n.data.agentId, {
        closePullRequest: !1,
        cleanupWorktrees: !0
      }),
      l = n.data.restoreToSection ? i.getAgentHeader(n.data.agentId)?.targetEnvironment : void 0;
    if (l !== void 0) {
      (async () => {
        try {
          const u = await i.createSidebarDraft(l, {
            text: n.data.query,
            richText: n.data.richText,
            unifiedMode: n.data.mode,
            context: n.data.context
          });
          s.handOffAbandonedAgent({
            fromAgentId: n.data.agentId,
            toAgentId: u.header.id
          }), o.persistEditorPanelVisibility(u.header.id), r.emit({
            type: "selectAgentRequested",
            payload: {
              agentId: u.header.id,
              promoteEmptyStateDraft: !1,
              exitTilesetOnSuccess: !0
            }
          }), u.dispose();
        } finally {
          await a();
        }
      })();
      return;
    }
    const c = n.data.agentId;
    a(), n.data.mode !== void 0 && r.emit({
      type: "setPendingModeRequested",
      payload: {
        mode: n.data.mode
      }
    }), r.emit({
      type: "newAgentRequested",
      payload: {
        shouldSelectPromotedDraft: !0,
        pendingPrompt: {
          text: n.data.query,
          richText: n.data.richText,
          targetDraftId: uh,
          onApplied: u => s.handOffAbandonedAgent({
            fromAgentId: c,
            toAgentId: u
          })
        }
      }
    });
  }
}), Ir({
  id: CHl,
  title: "Select Model",
  icon: "sparkle",
  glassCategory: "Agent",
  keywords: ["model", "switch", "change"],
  f1: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | Xe.Slash,
    when: ft.and(is.focusInAny.negate(), ui.editorTextFocus.negate())
  },
  run: t => t.get(ll).emit({
    type: "openModelPickerRequested"
  })
}), Ir({
  id: EHl,
  title: "Cycle Model Parameter",
  icon: "refresh",
  glassCategory: "Agent",
  keywords: ["cycle", "model", "parameter", "effort", "thinking"],
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: yk + 1,
    primary: 0,
    mac: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Slash
    },
    win: {
      primary: dt.CtrlCmd | dt.Alt | Xe.Slash
    },
    linux: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Slash
    },
    when: ft.and(is.focusInAny.negate(), ui.editorTextFocus.negate())
  },
  run: t => {
    Fdw() || t.get(iu).executeCommand(Yki);
  }
}), Ir({
  id: V6i,
  title: "Focus Chat Input",
  icon: "edit",
  glassCategory: "Agent",
  keywords: ["focus", "chat", "input", "composer", "followup"],
  f1: !1,
  scope: wl.EMPTY_WORKSPACE,
  activeInAuxiliaryWindow: !0,
  keybindingCategory: Sa.AGENT,
  keybinding: e2_,
  run: (t, e) => {
    const n = al();
    if (XiT(e) && t.get(rRt).tryExecute(n)) return;
    const i = t.get(oa);
    if (n !== Ut) try {
      var r = kan();
      const l = t.get(z1e).getAgentIdForWindow(n);
      if (l === void 0) return;
      const u = r.u(i.getAgent(l))?.composerDataHandle.composerId;
      u !== void 0 && mEs(u, n)?.focus({
        focusMode: "instant"
      });
      return;
    } catch (l) {
      r.e = l;
    } finally {
      r.d();
    }
    if (_JT(Ut)) return;
    const s = y2f(t.get(Jp).getActiveAgentId(), l => {
      try {
        var c = kan();
        return c.u(i.getAgent(l))?.composerDataHandle.data;
      } catch (u) {
        c.e = u;
      } finally {
        c.d();
      }
    });
    let o;
    if (s) try {
      var a = kan();
      const l = a.u(i.getAgent(s));
      l && (o = l.composerDataHandle.composerId);
    } catch (l) {
      a.e = l;
    } finally {
      a.d();
    }
    o || (o = i.getEmptyStateDraft().composerDataHandle.composerId), mEs(o, Ut)?.focus({
      focusMode: "instant"
    });
  }
}), Ir({
  id: yHl,
  title: "Archive",
  icon: "archive",
  glassCategory: "Agent",
  keywords: ["archive", "active", "agent", "chat"],
  f1: {
    when: D9e
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyE,
    when: is.focusInAny.negate()
  },
  run: t => {
    const n = t.get(Jp).getActiveAgentId();
    if (!n) return;
    const i = t.get(oa),
      r = t.get($7n),
      s = t.get(Zr),
      o = t.get(vee),
      a = i.getAgentHeader(n);
    r.archiveAgentWithUndoToast({
      agentId: n,
      agentName: a?.name.value,
      source: a?.source,
      archiveOptions: {
        closePullRequest: !1,
        cleanupWorktrees: !0
      },
      onDidUndoError: Sr
    }).then(l => {
      l === "archived" && a !== void 0 && jf(a) && s.trackEvent("glass.projects.archive_toggled", {
        action: "archived",
        source: "keyboard_shortcut",
        openThreadCount: o.getOpenSubagentIds(a.id).length
      });
    }).catch(Sr);
  }
}), Ir({
  id: otv,
  title: "Unarchive",
  icon: "redo",
  glassCategory: "Agent",
  keywords: ["unarchive", "restore", "active", "agent", "chat"],
  f1: !1,
  keybindingCategory: Sa.AGENT,
  run: Kxx
});
var vno = ft.and(Ule, is.focusInAny.negate());