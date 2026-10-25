Ir({
  id: qHl,
  title: "Get Active File Tab URI",
  icon: "file",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: SZb
}), Ir({
  id: $tv,
  title: "Copy Path of Active File",
  icon: "file",
  glassCategory: "View",
  keywords: ["copy", "path", "file"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  run: t => kZb(t, !1)
}), Ir({
  id: Htv,
  title: "Copy Relative Path of Active File",
  icon: "file",
  glassCategory: "View",
  keywords: ["copy", "relative", "path", "file"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  run: t => kZb(t, !0)
}), Ir({
  id: dgl,
  title: "Insert Selection into Glass Composer",
  icon: "file",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybinding: JR_,
  run: async (t, e) => {
    await WY0(t, e);
  }
}), Ir({
  id: zHl,
  title: "Add Project Item to Chat",
  icon: "plus",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: GUl
});
async function Dlu(t) {
  const e = await AG(t.workspaceFactory, Oc.Editor, tme),
    n = t9(e, dh);
  return {
    label: t.label,
    tabPersistenceService: n
  };
}
Ir({
  id: YHl,
  title: "New Side Chat",
  icon: "chat-bubble",
  glassCategory: "Agent",
  f1: {
    when: ft.and(D9e, Tct.negate())
  },
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: gp + 5,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyS,
    when: ft.and(is.focusInAny.negate(), Tct.negate()),
    availableWhen: Tct.negate()
  },
  run: async (t, e) => {
    try {
      var n = Plu();
      const i = t.get(Pr),
        r = t.get(Jp),
        s = r.getActiveAgentId();
      if (!s) return;
      const o = t.get(oa),
        a = t.get(rRt),
        l = t.get(Zr),
        c = t.get(el),
        u = n.u(o.getAgent(s));
      if (!u) return;
      const d = u.header,
        h = u.composerDataHandle,
        p = u.workspaceFactory;
      if (!DNn({
        header: d,
        conversationData: h.data,
        cloudSideChatsEnabled: i.checkFeatureGate("cloud_agent_side_chats", {
          disableExposureLog: d.source !== "cloud"
        }),
        getAgentHeader: f => o.getAgentHeader(f)
      })) return;
      try {
        let f;
        try {
          let b = [];
          const y = {
              agentRepositoryService: o,
              chatSelectionAddToChatService: a,
              glassActiveAgentService: r
            },
            S = a.collectMention(al());
          if (S && (b = [S]), b.length === 0) {
            const k = await AG(p, Oc.Editor, tme);
            b = await xEs(rY0(k, y), e);
          }
          b.length > 0 && (f = x6i(b));
        } catch {}
        const g = await Dlu({
          workspaceFactory: p,
          label: YOe
        });
        (await hBl({
          agentRepositoryService: o,
          analyticsService: l,
          parentAgentId: d.id,
          presentation: g,
          creationOptions: {
            name: YOe,
            ...(f ? {
              initialPrompt: f
            } : {})
          },
          creationMethod: "keyboard_shortcut",
          hasInitialPrompt: f !== void 0,
          parentSource: d.source === "cloud" ? "cloud" : "local"
        })).dispose();
      } catch (f) {
        c.notify({
          severity: ii.Error,
          message: `Failed to start side chat: ${f instanceof Error ? f.message : String(f)}`
        });
      }
    } catch (i) {
      n.e = i;
    } finally {
      n.d();
    }
  }
});
function f2x(t, e) {
  if (typeof t != "string" || typeof e != "string") return;
  const n = t.trim(),
    i = e.trim();
  if (!(n.length === 0 || i.length === 0)) return {
    parentAgentId: n,
    sideChatId: i
  };
}
Ir({
  id: QHl,
  title: "Open Side Chat",
  icon: "chat-bubble",
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  run: async (t, e, n) => {
    try {
      var i = Plu();
      const r = f2x(e, n);
      if (!r) return;
      const s = t.get(oa),
        o = t.get(el),
        a = s.getAgentHeader(r.sideChatId);
      if (a === void 0 || !y1(a)) return;
      if (!(await GB_({
        agentRepositoryService: s,
        agentId: r.parentAgentId
      }))) {
        o.notify({
          severity: ii.Error,
          message: "Failed to open side chat: parent agent did not load"
        });
        return;
      }
      const c = i.u(s.getAgent(r.parentAgentId));
      if (!c) return;
      try {
        const u = await Dlu({
          workspaceFactory: c.workspaceFactory,
          label: a.name.value || YOe
        });
        Q$g({
          sideChatId: r.sideChatId,
          parentAgentId: r.parentAgentId,
          presentation: u
        });
      } catch (u) {
        o.notify({
          severity: ii.Error,
          message: `Failed to open side chat: ${u instanceof Error ? u.message : String(u)}`
        });
      }
    } catch (r) {
      i.e = r;
    } finally {
      i.d();
    }
  }
}), Ir({
  id: KHl,
  title: "Add to Side Chat",
  icon: "comment-discussion",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, e) => {
    try {
      var n = Plu();
      const i = t.get(Pr),
        r = t.get(Jp),
        s = t.get(oa),
        o = t.get(el),
        a = t.get(Zr),
        l = r.getActiveAgentId(),
        c = n.u(l ? s.getAgent(l) : void 0);
      if (!c) return;
      const u = c.header;
      if (!DNn({
        header: u,
        conversationData: c.composerDataHandle.data,
        cloudSideChatsEnabled: i.checkFeatureGate("cloud_agent_side_chats", {
          disableExposureLog: u.source !== "cloud"
        }),
        getAgentHeader: _ => s.getAgentHeader(_)
      })) return;
      const h = u.id,
        p = c.workspaceFactory,
        f = await xEs(jUl(t), e);
      if (f.length === 0) return;
      const g = x6i(f);
      try {
        const _ = await Dlu({
          workspaceFactory: p,
          label: YOe
        });
        return (await hBl({
          agentRepositoryService: s,
          analyticsService: a,
          parentAgentId: h,
          presentation: _,
          creationOptions: {
            initialPrompt: g,
            name: YOe
          },
          creationMethod: "selection_menu_side_chat",
          hasInitialPrompt: !0,
          parentSource: u.source === "cloud" ? "cloud" : "local"
        })).dispose(), !0;
      } catch (_) {
        o.notify({
          severity: ii.Error,
          message: `Failed to start side chat: ${_ instanceof Error ? _.message : String(_)}`
        });
        return;
      }
    } catch (i) {
      n.e = i;
    } finally {
      n.d();
    }
  }
}), Ir({
  id: JHl,
  title: "New Agent with Context",
  icon: "sparkle",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybinding: {
    weight: 1602,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyL,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyI],
    when: ft.or(cf.isEqualTo(Ot.File), cf.isEqualTo(Ot.Terminal), ft.and(ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.Pr)), XDi))
  },
  run: async (t, e) => {
    const n = t.get(Zr),
      i = t.get(ll),
      r = t.get(NE),
      s = t.get(Jp).getActiveAgentId(),
      a = h2x(e, r) ?? (await xEs(jUl(t)));
    n.trackEvent("agent_layout.new_agent_clicked", {
      source: "keyboard_shortcut",
      keybinding: "Ctrl+Shift+L"
    }), i.emit({
      type: "newAgentWithContextRequested",
      payload: s === void 0 ? {
        mentions: a
      } : {
        mentions: a,
        sourceAgentId: s
      }
    });
  }
}), Ir({
  id: "saveFile",
  title: "Save File",
  icon: "floppy-disc",
  glassCategory: "View",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyS
  },
  run: async t => {
    const e = t.get(dh),
      n = t.get(ll),
      i = t.get(el),
      r = await e.saveActiveEditor();
    if (r.handled) {
      YRx(r, i);
      return;
    }
    n.emit({
      type: "saveActiveEditorRequested"
    });
  }
}), Ir({
  id: "saveAllFiles",
  title: "Save All Files",
  icon: "floppy-disc",
  glassCategory: "View",
  f1: {
    when: u7
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Alt | dt.Shift | Xe.KeyS,
    mac: {
      primary: dt.CtrlCmd | dt.Alt | Xe.KeyS
    }
  },
  run: async t => {
    await t.get(dh).saveAllEditors();
  }
}), Ir({
  id: "updateCursor",
  title: "Update Cursor",
  icon: "desktop-download",
  glassCategory: "Settings",
  keywords: ["update", "upgrade", "version", "download", "attempt"],
  f1: !0,
  run: async t => {
    await t.get(iu).executeCommand("cursor.doupdate", "glass_command_palette");
  }
}), Ir({
  id: "openIde",
  title: "Open IDE",
  icon: "window",
  glassCategory: "Workspace",
  keywords: ["open", "new", "editor", "window", "ide", "cursor", "workspace", "classic"],
  f1: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyN
  },
  menu: {
    column: Nt.MenubarFileMenu,
    group: "2_open",
    order: 3,
    title: "Open IDE"
  },
  run: async (t, e) => {
    const n = typeof e == "object" && e !== null && typeof e.source == "string" ? e.source : "command_palette_or_file_menu";
    await t.get(iu).executeCommand(ths, {
      source: n
    });
  }
}), Ir({
  id: "closeActiveConversationTab",
  title: "Close Chat Tab",
  icon: "close",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: cZI,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: uZI
  },
  run: t => {
    t.get(ll).emit({
      type: "closeActiveConversationTabRequested"
    });
  }
}), Ir({
  id: "closeActiveProjectConversationTab",
  title: "Close Chat Tab",
  icon: "close",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: [{
    weight: CHb,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: dZI
  }, {
    weight: CHb,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: hZI
  }],
  run: t => {
    t.get(ll).emit({
      type: "closeActiveConversationTabRequested"
    });
  }
}), Ir({
  id: "reopenLastClosedProjectConversationTab",
  title: "Reopen Last Closed Chat Tab",
  icon: "history",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: pZI,
    primary: mZI,
    when: fZI
  },
  run: t => {
    t.get(ll).emit({
      type: "reopenLastClosedProjectConversationTabRequested"
    });
  }
}), Ir({
  id: "closeWindow",
  title: "Close Window",
  icon: "close",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: ft.and(ft.not(u7.key), n3i.negate())
  }, {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyW
  }],
  run: async t => {
    const e = t.get(zX),
      n = t.get($C),
      i = t.get(Lc);
    if (await e.confirm({
      title: "Close this window?",
      description: "Are you sure you want to close this window?",
      primaryLabel: "Close",
      regretLabel: "Cancel"
    })) try {
      await n.close();
    } catch (s) {
      i.error("[GlassCommand] Failed to close window:", s);
    }
  }
}), Ir({
  id: "closeChatPopout",
  title: "Close Window",
  icon: "close",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  activeInAuxiliaryWindow: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: FE
  }, {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyW,
    when: FE
  }],
  run: t => {
    t.get(z1e).closePopoutByWindow(al());
  }
}), Ir({
  id: "quitApplication",
  title: "Quit",
  icon: "close",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  activeInAuxiliaryWindow: !0,
  menu: {
    column: Nt.MenubarFileMenu,
    group: "9_exit",
    order: 0,
    title: "Exit"
  },
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: gp,
    mac: {
      primary: dt.CtrlCmd | Xe.KeyQ
    },
    linux: {
      primary: dt.CtrlCmd | Xe.KeyQ
    }
  },
  run: async t => {
    const e = t.get($C),
      n = t.get(Lc);
    try {
      await e.quit();
    } catch (i) {
      n.error("[GlassCommand] Failed to quit application:", i);
    }
  }
}), Ir({
  id: "closeActiveTab",
  title: "Close Tab",
  icon: "close",
  glassCategory: "View",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp + 1,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: ft.has(u7.key)
  },
  run: t => {
    t.get(dh).closeActiveTab();
  }
}), Ir({
  id: ZZg,
  title: "Reopen Last Closed Tab",
  icon: "history",
  glassCategory: "View",
  keywords: ["reopen", "closed", "tab", "undo"],
  f1: {
    when: u7
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp + 1,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyT,
    when: u7
  },
  run: async t => {
    const n = t.get(Mw).getSnapshot();
    n.editorPanelDisallowed || !n.editorPanelVisible || (await t.get(dh).reopenLastClosed());
  }
}), Ir({
  id: "closeAllFileTabs",
  title: "Close All Open Files",
  icon: "close",
  glassCategory: "View",
  keywords: ["close", "all", "files", "tabs", "editors"],
  f1: {
    when: u7
  },
  scope: wl.AGENT_WORKSPACE,
  run: async t => {
    const n = t.get(Mw).getSnapshot();
    n.editorPanelDisallowed || !n.editorPanelVisible || (await t.get(dh).closeAllFileTabs());
  }
}), Ir({
  id: "toggleFullScreen",
  title: "Toggle Full Screen",
  icon: "corners-out",
  glassCategory: "View",
  keywords: ["fullscreen", "full", "screen", "maximize"],
  f1: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: gp,
    primary: Xe.F11,
    mac: {
      primary: dt.CtrlCmd | dt.WinCtrl | Xe.KeyF
    }
  },
  run: async t => {
    await t.get(iu).executeCommand("workbench.action.toggleFullScreen");
  }
}), Ir({
  id: "zoomIn",
  title: "Zoom In",
  icon: "zoom-in",
  glassCategory: "View",
  keywords: ["zoom", "magnify", "bigger", "larger", "scale"],
  f1: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | Xe.Equal,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.Equal, dt.CtrlCmd | Xe.NumpadAdd]
  },
  menu: {
    column: Nt.MenubarViewMenu,
    group: "5_zoom",
    order: 1,
    title: "Zoom In",
    acceleratorOverride: {
      mac: "Cmd+Plus"
    }
  },
  run: async t => {
    t.get(WYe).stepZoomFontSizes(1);
  }
}), Ir({
  id: "zoomOut",
  title: "Zoom Out",
  icon: "zoom-out",
  glassCategory: "View",
  keywords: ["zoom", "shrink", "smaller", "scale"],
  f1: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | Xe.Minus,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.Minus, dt.CtrlCmd | Xe.NumpadSubtract]
  },
  menu: {
    column: Nt.MenubarViewMenu,
    group: "5_zoom",
    order: 2,
    title: "Zoom Out"
  },
  run: async t => {
    t.get(WYe).stepZoomFontSizes(-1);
  }
}), Ir({
  id: "zoomReset",
  title: "Reset Zoom",
  icon: "search",
  glassCategory: "View",
  keywords: ["zoom", "reset", "default", "scale", "100%"],
  f1: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | Xe.Digit0,
    secondary: [dt.CtrlCmd | Xe.Numpad0]
  },
  menu: {
    column: Nt.MenubarViewMenu,
    group: "5_zoom",
    order: 3,
    title: "Reset Zoom"
  },
  run: async t => {
    t.get(WYe).resetZoomFontSizes();
  }
}), Ir({
  id: f$l,
  title: "Open Browser Tab",
  icon: "globe",
  glassCategory: "View",
  keywords: ["browser", "web", "preview"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyB
  }, {
    weight: gp + 1,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyB,
    when: is.focusInAny
  }],
  menu: {
    column: Nt.MenubarViewMenu,
    group: "1_open",
    order: 2,
    title: "Browser"
  },
  run: (t, ...e) => {
    const n = t.get(Mw),
      i = t.get(dh),
      r = i2x.safeParse(e[0]);
    if (r.success) {
      r.data.reveal !== !1 && r.data.inactive !== !0 && Eno(n, r.data.agentId);
      const o = {
        url: r.data.url,
        focusOmnibar: r.data.focusOmnibar,
        preserveFocus: r.data.preserveFocus,
        inactive: r.data.inactive,
        browserId: r.data.browserId,
        transient: r.data.transient,
        ownerAgentId: r.data.agentId,
        agentControlled: r.data.agentControlled
      };
      if (r.data.designMode === !0) BRx(i, o, r.data.reuseExistingUrlTab === !0);else {
        if (r.data.reuseExistingUrlTab === !0 && r.data.url !== void 0 && i.focusBrowserTabForUrl({
          url: r.data.url,
          ownerAgentId: r.data.agentId
        }) !== void 0) return;
        i.createBrowserTab(o);
      }
    } else XJi({
      layoutService: n,
      tabPersistenceService: i,
      tabKind: Ot.Browser,
      activate: () => {
        const s = t.get(Jp).getActiveAgentId();
        i.activateApp("browser", {
          agentId: s
        });
      },
      whenTargetAlreadyActive: () => {
        const s = t.get(Jp).getActiveAgentId();
        i.createBrowserTab({
          ownerAgentId: s
        });
      }
    });
  }
});
var g2x = Ge.object({
    browserId: Ge.string(),
    visibleToAgentId: Ge.string().optional()
  }),
  wZb = Ge.object({
    outputChannelId: Ge.string()
  }).strict();
Ir({
  id: "activateBrowserTab",
  title: "Activate Browser Tab",
  icon: "globe",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: (t, ...e) => {
    const n = t.get(Mw),
      i = t.get(Jp),
      r = t.get(FG),
      s = t.get(dh),
      o = g2x.safeParse(e[0]);
    if (!o.success) return;
    const {
      browserId: a,
      visibleToAgentId: l
    } = o.data;
    if (!s.manager.getGroup(Ds)) return;
    const c = s.manager.getAllTabs().find(p => p.kind === Ot.Browser && p.props.browserId === a),
      {
        ownerAgentId: u,
        targetAgentId: d,
        shouldActivate: h
      } = ORx({
        registeredOwnerAgentId: r.getBrowserOwner(a),
        existingTabProps: c?.kind === Ot.Browser ? c.props : void 0,
        visibleRequestedAgentId: l !== void 0 && c !== void 0 && s.isTabVisibleForAgent(c, l) ? l : void 0,
        activeAgentId: i.getActiveAgentId()
      });
    if (Eno(n, d), !h) {
      !c && a !== s.stableBrowserId && s.createBrowserTab({
        browserId: a,
        preserveFocus: !0,
        inactive: !0,
        focusOmnibar: !1,
        ownerAgentId: u
      });
      return;
    }
    c ? s.manager.setActive({
      groupId: Ds,
      tabId: c.id,
      force: !0
    }) : s.createBrowserTab({
      browserId: a,
      preserveFocus: !1,
      inactive: !1,
      focusOmnibar: !1,
      ownerAgentId: u
    });
  }
});
var v2x = Ge.object({
  browserId: Ge.string()
});
Ir({
  id: "closeBrowserTab",
  title: "Close Browser Tab",
  icon: "close",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: (t, ...e) => {
    const n = t.get(dh),
      i = v2x.safeParse(e[0]);
    if (!i.success) return {
      success: !1
    };
    const {
      browserId: r
    } = i.data;
    if (!n.manager.getGroup(Ds)) return {
      success: !1
    };
    const s = n.manager.getAllTabs().find(o => o.kind === "browser" && o.props.browserId === r);
    return s ? (n.manager.close({
      groupId: Ds,
      tabId: s.id
    }), {
      success: !0
    }) : {
      success: !1
    };
  }
}), Ir({
  id: QJg,
  title: "View Plan",
  icon: "cursor-text",
  glassCategory: "View",
  keywords: ["view", "plan", "focus", "editor"],
  f1: {
    when: cf.isEqualTo(Ot.Plan)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyI,
    secondary: t => [t | Xe.KeyL],
    when: cf.isEqualTo(Ot.Plan)
  }),
  run: t => {
    t.get(ll).emit({
      type: "focusInEditorRequested"
    });
  }
}), Ir({
  id: ZJg,
  title: "Focus in Code Editor",
  icon: "cursor-text",
  glassCategory: "View",
  keywords: ["focus", "editor", "code", "file"],
  f1: {
    when: cf.isEqualTo(Ot.File)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyI,
    secondary: t => [t | Xe.KeyL],
    when: cf.isEqualTo(Ot.File)
  }),
  run: t => {
    t.get(ll).emit({
      type: "focusInEditorRequested"
    });
  }
}), Ir({
  id: JJg,
  title: "Focus in Terminal",
  icon: "terminal",
  glassCategory: "View",
  keywords: ["focus", "terminal", "shell", "console"],
  f1: {
    when: cf.isEqualTo(Ot.Terminal)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.TERMINAL,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyL,
    when: ft.and(cf.isEqualTo(Ot.Terminal), ft.or(gni.negate(), is.focusInAny.negate()))
  }),
  run: t => {
    t.get(ll).emit({
      type: "focusInEditorRequested"
    });
  }
});
function Nlu(t) {
  const e = t.get(Mw);
  e.getSnapshot().editorPanelDisallowed || (e.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  }), t.get(ll).emit({
    type: "editorPanelNewTabMenuRequested"
  }));
}
Ir({
  id: P$l,
  title: "New Tab",
  icon: "plus",
  glassCategory: "View",
  keywords: ["new", "tab", "duplicate", "editor", "panel"],
  f1: !0,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp + 5,
    primary: dt.CtrlCmd | Xe.KeyT
  },
  run: Nlu
}), Ir({
  id: "newTabFromAgentWorkspace",
  title: "New Tab",
  icon: "plus",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybindingDescription: "when agent workspace focused",
  keybinding: {
    weight: gp + 5,
    primary: dt.CtrlCmd | Xe.KeyT
  },
  run: Nlu
}), Ir({
  id: _Jg,
  title: "New Tab Menu",
  icon: "plus",
  glassCategory: "View",
  keywords: ["new", "tab", "menu", "plus", "editor", "panel"],
  f1: !1,
  run: Nlu
}), Ir({
  id: Z$l,
  title: "Open Build Menu",
  icon: "ellipsis",
  glassCategory: "View",
  keywords: ["plan", "build", "menu", "dropdown", "editor", "panel"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybindingDescription: "from plan tab",
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Backslash,
    when: cf.isEqualTo(Ot.Plan)
  }),
  run: t => {
    t.get(ll).emit({
      type: "editorPanelCtaMenuRequested"
    });
  }
}), Ir({
  id: J$l,
  title: "Open diff menu",
  icon: "ellipsis",
  glassCategory: "View",
  keywords: ["action", "menu", "dropdown", "diff", "editor", "panel"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Backslash,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "editorPanelCtaMenuRequested"
    });
  }
}), Ir({
  id: oev,
  title: "Toggle Selection of File",
  icon: "check-square",
  glassCategory: "View",
  keywords: ["toggle", "select", "item", "selection", "editor", "panel"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyH,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "editorPanelToggleItemSelectionRequested"
    });
  }
}), Ir({
  id: aev,
  title: "Toggle Expansion of File",
  icon: "list-bullets",
  glassCategory: "View",
  keywords: ["toggle", "diff", "file", "card", "expand", "collapse"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Semicolon,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "editorPanelToggleItemFoldRequested"
    });
  }
}), Ir({
  id: tev,
  title: "Stage",
  icon: "plus-minus",
  glassCategory: "View",
  keywords: ["stage", "selected", "changes", "git", "diff"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybindingDescription: "in unstaged scope",
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Diff), Nxt.isEqualTo("unstaged"), Mxt.negate())
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffActionRequested",
      payload: {
        action: "stage"
      }
    }), t.get(Zr).trackEvent("glass.git_action.submitted", {
      action: "stage",
      source: "keybinding"
    });
  }
}), Ir({
  id: nev,
  title: "Commit & Push",
  icon: "plus-minus",
  glassCategory: "View",
  keywords: ["commit", "push", "staged", "changes", "git", "diff"],
  f1: {
    when: ft.and(cf.isEqualTo(Ot.Diff), Nxt.isEqualTo("staged"))
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybindingDescription: "in staged scope",
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Diff), Nxt.isEqualTo("staged"), Mxt.negate())
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffActionRequested",
      payload: {
        action: "commitAndPush"
      }
    }), t.get(Zr).trackEvent("glass.git_action.submitted", {
      action: "commitAndPush",
      source: "keybinding"
    });
  }
}), Ir({
  id: iev,
  title: "Push",
  icon: "plus-minus",
  glassCategory: "View",
  keywords: ["push", "committed", "changes", "git", "diff"],
  f1: {
    when: ft.and(cf.isEqualTo(Ot.Diff), Nxt.isEqualTo("committed"))
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybindingDescription: "in committed scope",
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Diff), Nxt.isEqualTo("committed"), Mxt.negate())
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffActionRequested",
      payload: {
        action: "push"
      }
    }), t.get(Zr).trackEvent("glass.git_action.submitted", {
      action: "push",
      source: "keybinding"
    });
  }
}), Ir({
  id: Rtv,
  title: "Scroll Down",
  icon: "arrow-down",
  glassCategory: "View",
  keywords: ["scroll", "down"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyJ,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffTabLineScrollRequested",
      payload: {
        direction: 1
      }
    });
  }
}), Ir({
  id: Ptv,
  title: "Scroll Up",
  icon: "arrow-up",
  glassCategory: "View",
  keywords: ["scroll", "up"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyK,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffTabLineScrollRequested",
      payload: {
        direction: -1
      }
    });
  }
}), Ir({
  id: xtv,
  title: "Jump to Next File",
  icon: "arrow-down",
  glassCategory: "View",
  keywords: ["jump", "next", "file"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyY,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffTabScrollRequested",
      payload: {
        direction: 1
      }
    });
  }
}), Ir({
  id: Atv,
  title: "Jump to Previous File",
  icon: "arrow-up",
  glassCategory: "View",
  keywords: ["jump", "previous", "file"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyU,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffTabScrollRequested",
      payload: {
        direction: -1
      }
    });
  }
}), Ir({
  id: Mtv,
  title: "Toggle Local / GitHub",
  icon: "plus-minus",
  glassCategory: "View",
  keywords: ["diff", "toggle", "local", "github", "view"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyG,
    when: cf.isEqualTo(Ot.Diff)
  }),
  run: t => {
    t.get(ll).emit({
      type: "diffTabToggleViewRequested"
    });
  }
}), Ir({
  id: NHl,
  title: "Refresh Changes",
  icon: "refresh",
  glassCategory: "View",
  keywords: ["diff", "refresh", "reload", "changes"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyR,
    when: ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.Pr))
  },
  run: t => {
    t.get(ll).emit({
      type: "refreshRequested"
    });
  }
}), Ir({
  id: OHl,
  title: "Edit Pull Request Title",
  icon: "pencil",
  glassCategory: "View",
  keywords: ["edit", "pull", "request", "pr", "title", "rename", "github"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybindingDescription: "from pull request tab",
  keybinding: j7({
    weight: gp,
    primary: t => t | dt.Shift | Xe.KeyT,
    when: ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.Pr)),
    suppressBackwardCompatibility: !0
  }),
  run: t => {
    t.get(ll).emit({
      type: "editPullRequestTitleRequested"
    });
  }
}), Ir({
  id: FHl,
  title: "Collapse / Expand All Files",
  icon: "list-bullets",
  glassCategory: "View",
  keywords: ["collapse", "expand", "files", "diffs", "all"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: j7({
    weight: gp,
    primary: t => t | dt.Shift | Xe.Semicolon,
    when: ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.AgentChanges), cf.isEqualTo(Ot.Pr)),
    suppressBackwardCompatibility: !0
  }),
  run: t => {
    t.get(ll).emit({
      type: "collapseOrExpandAllDiffsRequested"
    });
  }
}), Ir({
  id: Q$l,
  title: "Build Plan",
  icon: "list-todo",
  glassCategory: "View",
  keywords: ["build", "plan", "editor", "panel"],
  f1: {
    when: cf.isEqualTo(Ot.Plan)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybindingDescription: "from plan tab",
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Plan), Mxt.negate())
  }),
  run: t => {
    t.get(ll).emit({
      type: "planBuildRequested"
    });
  }
}), Ir({
  id: eev,
  title: "Customize Sidebar",
  icon: "list-filter",
  glassCategory: "View",
  keywords: ["sidebar", "customize", "filter", "menu", "agents"],
  f1: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyF
  },
  run: t => {
    t.get(ll).emit({
      type: "openSidebarFilterMenuRequested"
    });
  }
}), Ir({
  id: "openSidebarFilterMenuInAgentWorkspace",
  title: "Customize Sidebar",
  icon: "list-filter",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyF,
    when: ui.focus.negate()
  },
  run: t => {
    t.get(ll).emit({
      type: "openSidebarFilterMenuRequested"
    });
  }
}), Ir({
  id: sgl,
  title: "Focus Browser Location Bar",
  icon: "search",
  glassCategory: "View",
  keywords: ["browser", "url", "address", "location", "omnibar"],
  f1: {
    when: cf.isEqualTo(Ot.Browser)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: gp + 5,
    primary: dt.CtrlCmd | Xe.KeyL,
    when: ft.and(cf.isEqualTo(Ot.Browser), ui.editorTextFocus.negate(), ft.not("browserViewFocused"), YXt.negate())
  },
  run: t => {
    const e = t.get(dh),
      n = e.getActiveTabId();
    if (!n) return;
    const i = e.manager.getTab({
      groupId: Ds,
      tabId: n
    });
    i?.kind === Ot.Browser && e.requestOmnibarFocus(i.props.browserId);
  }
}), YJi({
  id: yJg,
  activeInAuxiliaryWindow: !0,
  title: "Find in Chat",
  icon: "search",
  glassCategory: "Agent",
  keywords: ["chat", "find", "search", "conversation"],
  f1: {
    when: D9e
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: gp + 7,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: yRx
  },
  run: t => {
    t.get(F2t).run("show");
  }
}), YJi({
  id: L$l,
  activeInAuxiliaryWindow: !0,
  title: "Close Find in Chat",
  icon: "close",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: gp + 7,
    primary: Xe.Escape,
    when: EDn
  },
  run: t => {
    t.get(F2t).run("hide");
  }
}), YJi({
  id: O$l,
  activeInAuxiliaryWindow: !0,
  title: "Find Next in Chat",
  icon: "arrow-down",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: gp + 7,
    primary: Xe.Enter,
    secondary: [Xe.F3],
    when: ft.and(EDn, IDn)
  },
  run: t => {
    t.get(F2t).run("next");
  }
}), YJi({
  id: F$l,
  activeInAuxiliaryWindow: !0,
  title: "Find Previous in Chat",
  icon: "arrow-up",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: gp + 7,
    primary: dt.Shift | Xe.Enter,
    secondary: [dt.Shift | Xe.F3],
    when: ft.and(EDn, IDn)
  },
  run: t => {
    t.get(F2t).run("previous");
  }
}), Ir({
  id: agl,
  title: "Find in Browser Page",
  icon: "search",
  glassCategory: "View",
  keywords: ["browser", "find", "search", "page"],
  f1: {
    when: cf.isEqualTo(Ot.Browser)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.Browser], ft.or(ui.editorTextFocus.negate(), dye))
  },
  run: t => {
    const e = p2x(t);
    e && t.get(dh).requestBrowserFind(e);
  }
}), Ir({
  id: bJg,
  title: "Find in Terminal",
  icon: "search",
  glassCategory: "View",
  keywords: ["terminal", "find", "search"],
  f1: {
    when: cf.isEqualTo(Ot.Terminal)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.TERMINAL,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.Terminal], ft.or(ui.editorTextFocus.negate(), dye))
  },
  run: t => {
    const e = t.get(dh),
      n = e.getActiveTabId();
    if (!n) return;
    const i = e.manager.getTab({
      groupId: Ds,
      tabId: n
    });
    i?.kind !== Ot.Terminal || i.props.terminalId === void 0 || e.requestTerminalFind(i.props.terminalId);
  }
}), Ir({
  id: CJg,
  title: "Find in File",
  icon: "search",
  glassCategory: "View",
  keywords: ["find", "search", "file", "editor", "buffer"],
  f1: {
    when: cf.isEqualTo(Ot.File)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.File])
  },
  run: t => {
    $Rx(t);
  }
}), Ir({
  id: TJg,
  title: "Select All in File",
  icon: "file",
  glassCategory: "View",
  keywords: ["select", "all", "file", "editor"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyA,
    when: ft.and(u7, cf.isEqualTo(Ot.File), ui.focus.negate(), ui.textInputFocus.negate(), uW.negate(), dye.negate())
  },
  run: t => {
    VRx(t);
  }
}), Ir({
  id: EJg,
  title: "Select All in Diff",
  icon: "plus-minus",
  glassCategory: "View",
  keywords: ["select", "all", "diff", "changes", "pr"],
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyA,
    when: ft.and(u7, ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.AgentChanges), cf.isEqualTo(Ot.Pr)), ui.focus.negate(), ui.textInputFocus.negate(), uW.negate(), dye.negate())
  },
  run: t => {
    t.get(ll).emit({
      type: "diffCardSelectAllRequested"
    });
  }
});
for (const t of WRx) Ir({
  id: t.id,
  title: t.title,
  icon: t.icon,
  glassCategory: "View",
  keywords: [...t.keywords],
  f1: {
    when: ft.and(u7, cf.isEqualTo(Ot.File))
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  run: e => {
    GRx(e, t.monacoCommandId);
  }
});