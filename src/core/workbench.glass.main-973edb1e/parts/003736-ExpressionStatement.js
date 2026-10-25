Ir({
  id: NJg,
  title: "Format Document",
  icon: "magic-wand",
  glassCategory: "View",
  keywords: ["format", "document", "prettier", "beautify", "indent", "file"],
  f1: {
    when: ft.and(u7, cf.isEqualTo(Ot.File))
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  run: t => {
    qRx(t);
  }
}), Ir({
  id: LJg,
  title: "Go to Line",
  icon: "list-bullets",
  glassCategory: "View",
  keywords: ["goto", "line", "file", "editor", "jump"],
  f1: {
    when: ft.and(u7, cf.isEqualTo(Ot.File))
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: j7({
    weight: gp + 10,
    primary: t => t | Xe.KeyG,
    when: ft.and(u7, cf.isEqualTo(Ot.File), dye.negate(), nqt.negate()),
    suppressBackwardCompatibility: !0
  }),
  run: t => {
    if (!t.get(Mw).getSnapshot().editorPanelVisible) return;
    const n = t.get(dh),
      i = n.getActiveTabId();
    if (!i || n.manager.getTab({
      groupId: Ds,
      tabId: i
    })?.kind !== Ot.File) return;
    const s = t.get(p3e).getHandle(i),
      o = s?.getEditorControl();
    (o ? hO(o) : void 0)?.getModel() && (s?.focus(), t.get(ll).emit({
      type: "fileGoToLineRequested"
    }));
  }
}), Ir({
  id: B$l,
  title: "Close Go to Line",
  icon: "close",
  glassCategory: "View",
  keywords: ["file", "goto", "line", "close", "hide"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Escape,
    when: ft.and(cf.isEqualTo(Ot.File), ERl)
  },
  run: t => {
    t.get(ll).emit({
      type: "fileGoToLineCloseRequested"
    });
  }
}), Ir({
  id: jJg,
  title: "Find in Output",
  icon: "search",
  glassCategory: "View",
  keywords: ["output", "find", "search"],
  f1: {
    when: cf.isEqualTo(Ot.Output)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.Output], ft.or(ui.editorTextFocus.negate(), dye))
  },
  run: t => {
    t.get(dh).requestOutputFind();
  }
}), Ir({
  id: H$l,
  title: "Find in Plan",
  icon: "search",
  glassCategory: "View",
  keywords: ["plan", "find", "search"],
  f1: {
    when: cf.isEqualTo(Ot.Plan)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.Plan])
  },
  run: t => {
    t.get(ll).emit({
      type: "planFindRequested"
    });
  }
}), Ir({
  id: W$l,
  title: "Close Plan Find",
  icon: "close",
  glassCategory: "View",
  keywords: ["plan", "find", "close", "hide"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Escape,
    when: ft.and(cf.isEqualTo(Ot.Plan), ZDi)
  },
  run: t => {
    t.get(ll).emit({
      type: "planFindCloseRequested"
    });
  }
}), Ir({
  id: G$l,
  title: "Find Next in Plan",
  icon: "arrow-down",
  glassCategory: "View",
  keywords: ["plan", "find", "next", "match"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Plan), ZDi, MX)
  },
  run: t => {
    t.get(ll).emit({
      type: "planFindNextMatchRequested"
    });
  }
}), Ir({
  id: q$l,
  title: "Find Previous in Plan",
  icon: "arrow-up",
  glassCategory: "View",
  keywords: ["plan", "find", "previous", "match"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybinding: {
    weight: gp + 6,
    primary: dt.Shift | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Plan), ZDi, MX)
  },
  run: t => {
    t.get(ll).emit({
      type: "planFindPreviousMatchRequested"
    });
  }
}), Ir({
  id: U$l,
  title: "Close Find in Preview",
  icon: "close",
  glassCategory: "View",
  keywords: ["markdown", "preview", "find", "close", "hide"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Escape,
    when: ft.and(cf.isEqualTo(Ot.File), JDi)
  },
  run: t => {
    t.get(ll).emit({
      type: "markdownPreviewFindCloseRequested"
    });
  }
}), Ir({
  id: j$l,
  title: "Find Next in Preview",
  icon: "arrow-down",
  glassCategory: "View",
  keywords: ["markdown", "preview", "find", "next", "match"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.File), JDi, MX)
  },
  run: t => {
    t.get(ll).emit({
      type: "markdownPreviewFindNextMatchRequested"
    });
  }
}), Ir({
  id: $$l,
  title: "Find Previous in Preview",
  icon: "arrow-up",
  glassCategory: "View",
  keywords: ["markdown", "preview", "find", "previous", "match"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp + 6,
    primary: dt.Shift | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.File), JDi, MX)
  },
  run: t => {
    t.get(ll).emit({
      type: "markdownPreviewFindPreviousMatchRequested"
    });
  }
}), Ir({
  id: qJg,
  title: "Find in Changes",
  icon: "search",
  glassCategory: "View",
  keywords: ["diff", "changes", "find", "search"],
  f1: {
    when: ft.or(cf.isEqualTo(Ot.Diff), cf.isEqualTo(Ot.AgentChanges), cf.isEqualTo(Ot.Pr))
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.Diff, Ot.AgentChanges, Ot.Pr], ft.or(ui.editorTextFocus.negate(), dye))
  },
  run: t => {
    t.get(ll).emit({
      type: "diffFindRequested"
    });
  }
}), Ir({
  id: K$l,
  title: "Close Browser Find",
  icon: "close",
  glassCategory: "View",
  keywords: ["browser", "find", "close", "hide"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Escape,
    when: ft.and(cf.isEqualTo(Ot.Browser), dnl)
  },
  run: t => {
    GJi(t)?.hideFind();
  }
}), Ir({
  id: Y$l,
  title: "Find Next in Browser Page",
  icon: "arrow-down",
  glassCategory: "View",
  keywords: ["browser", "find", "next", "match"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: gp + 6,
    primary: Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Browser), trs)
  },
  run: t => {
    GJi(t)?.findNext();
  }
}), Ir({
  id: X$l,
  title: "Find Previous in Browser Page",
  icon: "arrow-up",
  glassCategory: "View",
  keywords: ["browser", "find", "previous", "match"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: gp + 6,
    primary: dt.Shift | Xe.Enter,
    when: ft.and(cf.isEqualTo(Ot.Browser), trs)
  },
  run: t => {
    GJi(t)?.findPrevious();
  }
}), Ir({
  id: "newTerminal",
  title: "New Terminal",
  icon: "terminal",
  glassCategory: "Workspace",
  keywords: ["terminal", "shell", "console", "cmd", "powershell", "zsh", "bash"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.TERMINAL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.Backquote,
    mac: {
      primary: dt.WinCtrl | dt.Shift | Xe.Backquote
    },
    when: hye.negate()
  },
  menu: {
    column: Nt.MenubarFileMenu,
    group: "2_new_tabs",
    order: 1,
    title: "New Terminal"
  },
  run: t => {
    const e = t.get(Mw),
      n = t.get(dh);
    e.getSnapshot().editorPanelDisallowed || (e.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), n.createTerminal());
  }
}), Ir({
  id: _$l,
  title: "Browse Files",
  icon: "file",
  glassCategory: "View",
  keywords: ["files", "file", "explorer", "panel", "tab", "open", "browse"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyG,
    when: ft.and(nqt.negate(), MX.negate(), hye.negate())
  }, {
    weight: gp + 1,
    primary: dt.CtrlCmd | Xe.KeyG,
    when: ft.and(is.focusInAny, MX.negate(), hye.negate())
  }],
  menu: {
    column: Nt.MenubarViewMenu,
    group: "1_open",
    order: 3,
    title: "Files"
  },
  run: t => {
    const e = t.get(Mw),
      n = t.get(dh);
    if (e.getSnapshot().editorPanelDisallowed) return;
    const i = t.get(ll),
      r = t.get(fC),
      s = () => {
        al().requestAnimationFrame(() => {
          i.emit({
            type: "focusInEditorRequested"
          });
        });
      };
    XJi({
      layoutService: e,
      tabPersistenceService: n,
      tabKind: Ot.File,
      activate: () => {
        n.activateApp("file"), s();
      },
      whenTargetAlreadyActive: () => {
        r.contextMatchesRules(wl.AGENT_WORKSPACE, dye) && i.emit({
          type: "focusInEditorRequested"
        });
      }
    });
  }
}), Ir({
  id: b$l,
  title: "Toggle File Tree",
  icon: "list-bullets",
  glassCategory: "View",
  keywords: ["file", "tree", "files", "sidebar", "menu", "hover"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: j7({
    weight: gp,
    primary: t => t | Xe.KeyS,
    when: hye.negate()
  }),
  run: t => {
    const e = t.get(Mw),
      n = e.getSnapshot();
    if (n.editorPanelDisallowed) return;
    const i = t.get(dh),
      r = i.getActiveTabId(),
      s = r ? i.manager.getTab({
        groupId: Ds,
        tabId: r
      }) : void 0,
      o = n.editorPanelVisible && s?.kind === Ot.File;
    if (e.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), i.activateApp("file"), o) {
      const c = t.get(ll);
      setTimeout(() => {
        c.emit({
          type: "fileTreeSidebarModeToggleRequested"
        });
      }, 0);
      return;
    }
    t.get(Uxt).updateState({
      sidebarMode: "files"
    });
    const a = t.get(Vu),
      l = Ict(a.get(Uh.EDITOR_PREFERENCES, qo.APPLICATION), jle, pye);
    (!l.fileTreeSidebarExpanded || !l.fileTreeSidebarExpandedExplicitlySet) && a.store(Uh.EDITOR_PREFERENCES, JSON.stringify(xDn(l, !0)), qo.APPLICATION, qg.USER);
  }
}), Ir({
  id: WHl,
  title: "Toggle Search in Files",
  icon: "search",
  glassCategory: "View",
  keywords: ["search", "find", "workspace", "grep"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyF,
    when: hye.negate()
  }, {
    weight: gp + 1,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyF,
    when: ft.and(is.focusInAny, hye.negate())
  }],
  run: (t, ...e) => {
    DYC(MYC(e[0]));
    const n = t.get(Mw);
    if (n.getSnapshot().editorPanelDisallowed) return;
    n.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), t.get(dh).activateApp("file");
    const r = t.get(ll);
    setTimeout(() => {
      r.emit({
        type: "workspaceSearchRequested"
      });
    }, 0);
  }
}), Ga.registerKeybindingRule({
  id: GHl,
  weight: gp + 2,
  primary: dt.CtrlCmd | dt.Shift | Xe.KeyF,
  when: hye.negate()
}), Ir({
  id: egl,
  title: "Review Changes",
  icon: "plus-minus",
  glassCategory: "View",
  keywords: ["changes", "diff", "review", "panel", "tab"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.DIFF,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyE,
    when: hye.negate()
  }, {
    weight: gp + 1,
    primary: dt.CtrlCmd | Xe.KeyE,
    when: ft.and(is.focusInAny, hye.negate())
  }],
  menu: {
    column: Nt.MenubarViewMenu,
    group: "1_open",
    order: 1,
    title: "Changes"
  },
  run: (t, ...e) => {
    const n = t.get(Mw),
      i = t.get(dh),
      r = m2x(e[0]);
    if (r?.scope === "lastTurn") {
      const c = t.get(oa),
        u = VUT({
          requestedAgentId: r.agentId,
          activeAgentId: t.get(Jp).getActiveAgentId(),
          getAgentHeader: d => c.getAgentHeader(d)
        });
      if (u !== void 0) {
        jq_({
          tabPersistenceService: i,
          notificationService: t.get(el),
          ...u,
          presentation: r.filePath ? {
            initialFilterScope: "lastTurn",
            filePath: r.filePath
          } : {
            initialFilterScope: "lastTurn"
          }
        });
        return;
      }
    }
    const s = r?.scope,
      o = s === "lastTurn",
      a = s === "unstaged" || s === "staged" || s === "committed" ? s : void 0,
      l = () => {
        r?.scope === "lastTurn" ? i.activateDiffTab({
          filterScope: "lastTurn",
          ...(r.filePath ? {
            filePath: r.filePath
          } : {})
        }) : i.activateDiffTab(a ? {
          scope: a
        } : void 0);
      };
    XJi({
      layoutService: n,
      tabPersistenceService: i,
      tabId: $O,
      activate: l,
      whenTargetAlreadyActive: o ? l : void 0
    });
  }
}), Ir({
  id: oJg,
  title: "Open Plan",
  icon: "list-todo",
  glassCategory: "View",
  keywords: ["plan", "planning", "tab", "panel"],
  f1: {
    when: wRl
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.PLAN,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyU
  }, {
    weight: gp + 1,
    primary: dt.CtrlCmd | Xe.KeyU,
    when: is.focusInAny
  }],
  run: t => {
    const e = t.get(Mw),
      n = t.get(dh);
    XJi({
      layoutService: e,
      tabPersistenceService: n,
      tabKind: Ot.Plan,
      activate: () => {
        n.activatePlanTab();
      }
    });
  }
}), Ir({
  id: Qfl,
  title: "Open Agent Plan",
  icon: "list-todo",
  scope: wl.AGENT_WORKSPACE,
  run: dUT
});
function CZb(t, e) {
  const n = t.get(fC),
    i = n.getContextOverride(HMe.key) === !0,
    r = n.getContextOverride(is.focusInAny.key) === !0,
    s = t.get(Jp).getActiveAgentId(),
    o = t.get(oa),
    a = s ? o.getAgentHeader(s) : void 0,
    l = a === void 0 ? void 0 : o.getAgentHeader(L9e(a.id, u => o.getAgentHeader(u))) ?? a,
    c = l !== void 0 && jf(l) ? uZi(l.id) : void 0;
  return rOI({
    editorPanelFocused: i,
    terminalFocused: r,
    instance: c,
    direction: e
  });
}
var TZb = {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.BracketRight,
    when: Ule.negate()
  },
  EZb = {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.BracketLeft,
    when: Ule.negate()
  };
Ir({
  id: lgl,
  title: "Next Tab",
  icon: "arrow-right",
  glassCategory: "View",
  keywords: ["tab", "next", "right"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: [...j7({
    weight: gp,
    primary: t => t | Xe.BracketRight,
    secondary: () => bZb,
    when: Ule.negate(),
    suppressBackwardCompatibility: !0
  }), ...j7({
    weight: gp + 1,
    primary: t => t | Xe.BracketRight,
    secondary: () => bZb,
    when: ft.and(is.focusInAny, Ule.negate()),
    suppressBackwardCompatibility: !0
  }), TZb, {
    ...TZb,
    weight: gp + 1,
    when: ft.and(is.focusInAny, Ule.negate())
  }],
  run: t => {
    if (CZb(t, 1)) return;
    const e = t.get(Mw),
      n = t.get(dh);
    e.getSnapshot().editorPanelDisallowed || (e.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), n.activateNextTab());
  }
}), Ir({
  id: cgl,
  title: "Previous Tab",
  icon: "arrow-left",
  glassCategory: "View",
  keywords: ["tab", "previous", "left"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: [...j7({
    weight: gp,
    primary: t => t | Xe.BracketLeft,
    secondary: () => yZb,
    when: Ule.negate(),
    suppressBackwardCompatibility: !0
  }), ...j7({
    weight: gp + 1,
    primary: t => t | Xe.BracketLeft,
    secondary: () => yZb,
    when: ft.and(is.focusInAny, Ule.negate()),
    suppressBackwardCompatibility: !0
  }), EZb, {
    ...EZb,
    weight: gp + 1,
    when: ft.and(is.focusInAny, Ule.negate())
  }],
  run: t => {
    if (CZb(t, -1)) return;
    const e = t.get(Mw),
      n = t.get(dh);
    e.getSnapshot().editorPanelDisallowed || (e.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), n.activatePreviousTab());
  }
});
function IZb(t) {
  switch (t) {
    case 1:
      return Xe.Digit1;
    case 2:
      return Xe.Digit2;
    case 3:
      return Xe.Digit3;
    case 4:
      return Xe.Digit4;
    case 5:
      return Xe.Digit5;
    case 6:
      return Xe.Digit6;
    case 7:
      return Xe.Digit7;
    case 8:
      return Xe.Digit8;
    case 9:
      return Xe.Digit9;
    default:
      throw new Error("invalid digit");
  }
}
for (let t = 1; t <= 9; t++) {
  const e = t - 1;
  Ir({
    id: `${Nev}${t}`,
    title: `Go to Tab ${t}`,
    icon: "arrow-right",
    glassCategory: "View",
    keywords: ["tab", "go", String(t)],
    f1: !1,
    scope: wl.AGENT_WORKSPACE,
    keybindingCategory: Sa.EDITOR_PANEL,
    run: n => {
      const i = n.get(Mw),
        r = n.get(dh);
      i.getSnapshot().editorPanelDisallowed || (i.setEditorPanelVisibility({
        source: "local-user-intent",
        visible: !0
      }), r.activateTabAtIndex(e));
    }
  });
}
for (let t = 1; t <= 9; t++) {
  const e = t - 1;
  YJi({
    id: `${Lev}${t}`,
    title: `Go to Chat ${t}`,
    icon: "arrow-right",
    glassCategory: "Agent",
    keywords: ["chat", "agent", "go", String(t)],
    f1: !1,
    scope: wl.AGENT_WORKSPACE,
    keybindingCategory: Sa.AGENT,
    keybinding: [{
      weight: gp,
      primary: dt.CtrlCmd | IZb(t)
    }, {
      weight: gp + 1,
      primary: dt.CtrlCmd | IZb(t),
      when: is.focusInAny
    }],
    run: n => {
      n.get(ll).emit({
        type: "selectAgentAtIndexRequested",
        payload: {
          index: e
        }
      });
    }
  });
}
Ir({
  id: "openProjectTasksPage",
  title: "Open Project Notes Page",
  icon: "list-todo",
  glassCategory: "View",
  keywords: ["project", "notes", "open"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  run: (t, ...e) => QRx(t, e[0])
}), Ir({
  id: hgl,
  title: "Resolve Project Task",
  icon: "list-todo",
  glassCategory: "View",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  run: (t, ...e) => e2x(t, e[0])
}), Ir({
  id: tgl,
  title: "Open Pull Request Externally",
  icon: "link-external",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: (t, ...e) => {
    const n = r2x.safeParse(e[0]);
    return n.success ? (QcT(t, {
      prUrl: n.data.url,
      analyticsSource: "composer_pr_link"
    }), !0) : !1;
  }
}), Ir({
  id: Yfl,
  title: "Preload File Tab",
  icon: "file",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, ...e) => {
    if (!t.get(Pr).checkFeatureGate("glass_lazy_file_tabs", {
      disableExposureLog: !0
    })) return;
    const n = gZb.safeParse(e[0]);
    if (!n.success) return;
    const i = vZb(n.data);
    if ((await zPs(i, _Av(t), {
      ownerAgentId: i.pathOwnerAgentId ?? t.get(Jp).getActiveAgentId(),
      registerExistingPlan: !1,
      syncCitedStoreFile: !1
    })).kind !== "file") return;
    const {
      preloadEditorPanelTabContent: s
    } = await Promise.resolve().then(() => (oWs(), MX_));
    await s(Ot.File);
  }
}), Ir({
  id: Kfl,
  title: "Open File (Right Pane)",
  icon: "file",
  glassCategory: "View",
  keywords: ["file", "files", "open", "right", "pane", "stable", "pinned"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, ...e) => {
    const n = gZb.safeParse(e[0]);
    if (!n.success) return !1;
    const i = t.get(el),
      r = t.get(Jp).getActiveAgentId(),
      s = t.get(oa),
      o = t.get(J_),
      a = F3w(t),
      l = _Av(t),
      c = vZb(n.data),
      u = async () => {
        const g = await XPs(a, l, c, r, i);
        return g.kind === "unavailable-store-file" && rGg(i, g.path, u), g.kind === "agent-file-unplaced" && i.info(cXl(g)), g;
      },
      d = await u();
    if (d.kind !== "not-found") return d.kind === "opened";
    const h = "path" in c ? c.path : c.uri.fsPath,
      p = "uri" in c ? sAv(c.uri) : void 0;
    if (p !== void 0 && p !== r && s.getAgentHeader(p) === void 0) return i.info(E0w({
      path: h,
      agentId: p
    })), !1;
    const f = "path" in c ? wj0({
      path: c.path,
      ownerAgentId: c.pathOwnerAgentId ?? r,
      getAgentHeader: g => s.getAgentHeader(g),
      workspace: o.getWorkspace()
    }) : void 0;
    if (f !== void 0) {
      const g = s.getAgentHeader(f)?.name.value.trim() || "the agent";
      return i.info(`${h} is on ${g}'s machine, not in this workspace`), !1;
    }
    return i.info(`File not found: ${h}`), !1;
  }
}), Ir({
  id: Xfl,
  title: "Retarget File Tabs",
  icon: "file",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, ...e) => {
    const n = a2x.safeParse(e[0]);
    if (!n.success) return;
    const i = t.get(i0),
      {
        retargetTabsAcrossMaterializedWorkspaces: r
      } = await Promise.resolve().then(() => (fPt(), Ye_));
    await r(i, n.data);
  }
}), Ir({
  id: ngl,
  title: "Open Canvas",
  icon: "brush",
  glassCategory: "View",
  keywords: ["canvas", "open"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyA,
    when: is.focusInAny.negate()
  },
  run: (t, ...e) => {
    const n = t.get(Mw),
      i = t.get(dh),
      r = Ge.object({
        cloudCanvasAddress: Ge.string().min(1),
        cloudCanvasTitle: Ge.string().min(1).optional(),
        splitRightInFullscreen: Ge.boolean().optional()
      }).safeParse(e[0]);
    if (n.getSnapshot().editorPanelDisallowed) return !1;
    if (r.success) return Eno(n, void 0), i.createCanvasTab({
      cloudCanvasAddress: r.data.cloudCanvasAddress,
      ...(r.data.cloudCanvasTitle !== void 0 ? {
        cloudCanvasTitle: r.data.cloudCanvasTitle
      } : {}),
      ...(r.data.splitRightInFullscreen === !0 ? {
        splitRightInFullscreen: !0
      } : {})
    });
    const s = Ge.object({
        canvasPath: Ge.string(),
        ownerAgentId: Ge.string().min(1).optional(),
        sourceAgentId: Ge.string().min(1).optional(),
        sourceResource: Ge.string().min(1).optional(),
        cloudCanvasTitle: Ge.string().min(1).optional(),
        local: Ge.boolean().optional(),
        splitRightInFullscreen: Ge.boolean().optional()
      }).safeParse(e[0]),
      o = s.success ? s.data.ownerAgentId : void 0;
    return Eno(n, o), i.createCanvasTab(s.success ? {
      canvasPath: s.data.canvasPath,
      ...(o !== void 0 ? {
        ownerAgentId: o
      } : {}),
      ...(s.data.sourceAgentId !== void 0 ? {
        sourceAgentId: s.data.sourceAgentId
      } : {}),
      ...(s.data.sourceResource !== void 0 ? {
        sourceResource: s.data.sourceResource
      } : {}),
      ...(s.data.cloudCanvasTitle !== void 0 ? {
        cloudCanvasTitle: s.data.cloudCanvasTitle
      } : {}),
      ...(s.data.local === !0 ? {
        local: !0
      } : {}),
      ...(s.data.splitRightInFullscreen === !0 ? {
        splitRightInFullscreen: !0
      } : {})
    } : {});
  }
}), Ir({
  id: Zfl,
  title: "Resolve Workspace Path For Inline Code",
  icon: "file",
  glassCategory: "View",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, ...e) => {
    const n = l2x.safeParse(e[0]);
    if (!n.success) return;
    const i = n.data.path.trim();
    if (!i) return;
    const r = t.get(J_),
      s = T3n(t),
      o = Qs.isCancellationToken(e[1]) ? e[1] : void 0,
      a = await vOl(i, s, o);
    if (!(!a || a.path === "/")) return r.asRelativePath(a);
  }
}), Ir({
  id: QZg,
  title: "Show Sidebar",
  dynamicTitle: [{
    title: "Hide Sidebar",
    when: ft.has(zys.key)
  }],
  icon: "layout-sidebar-left",
  glassCategory: "View",
  f1: !0,
  keybindingCommandId: u$l,
  run: t => {
    t.get(Mw).toggleSidebar("command_palette");
  }
}), Ir({
  id: c$l,
  title: "Show Sidebar",
  dynamicTitle: [{
    title: "Hide Sidebar",
    when: ft.has(zys.key)
  }],
  icon: "layout-sidebar-left",
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: t2_,
  run: t => {
    t.get(Mw).toggleSidebar("keyboard");
  }
}), Ir({
  id: C$l,
  title: "Toggle Fullscreen",
  icon: "arrows-expand-simple",
  glassCategory: "View",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: 1602,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyM,
    when: ft.and(t1s.isEqualTo("tiled"), VDi, zXt.negate())
  },
  run: t => t.get(ll).emit({
    type: "tileFullscreenRequested"
  })
}), Ir({
  id: o$l,
  title: "Open Apps Panel",
  dynamicTitle: [{
    title: "Hide Apps Panel",
    when: ft.has(u7.key)
  }, {
    title: "Show Apps Panel",
    when: u7.negate()
  }],
  icon: "layout-sidebar-right",
  glassCategory: "View",
  f1: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyB
  },
  run: t => {
    t.get(Mw).toggleEditorPanelByUserIntent();
  }
});
var Llu = ft.and(VDi, zXt.negate()),
  Olu = ft.and(u7, zXt);
Ir({
  id: a$l,
  title: "Enter Full Screen",
  icon: "arrows-expand-simple",
  glassCategory: "View",
  keywords: ["editor", "panel", "fullscreen", "full", "screen", "expand"],
  f1: {
    when: Llu
  },
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyM,
    when: Llu,
    availableWhen: Llu
  },
  run: t => {
    const e = t.get(Mw);
    e.getSnapshot().editorPanelDisallowed || e.setEditorPanelFullscreen(!0, {
      entrypoint: "command"
    });
  }
}), Ir({
  id: l$l,
  title: "Exit Full Screen",
  icon: "arrows-contract-simple",
  glassCategory: "View",
  keywords: ["editor", "panel", "fullscreen", "full", "screen", "contract"],
  f1: {
    when: Olu
  },
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyM,
    when: Olu,
    availableWhen: Olu
  },
  run: t => {
    t.get(Mw).setEditorPanelFullscreen(!1, {
      entrypoint: "command"
    });
  }
}), Ir({
  id: UHl,
  title: "Toggle Design Mode",
  keywords: ["design", "mode", "browser", "annotate"],
  icon: "pen-nib",
  glassCategory: "View",
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyD,
    when: ft.and(ft.has(u7.key), ft.or(cf.isEqualTo(Ot.Browser), cf.isEqualTo(Ot.Canvas)))
  },
  run: t => {
    t.get(ll).emit({
      type: "toggleDesignModeRequested"
    });
  }
}), Ir({
  id: eJg,
  title: "Run Task",
  icon: "terminal",
  glassCategory: "Workspace",
  keywords: ["task", "tasks", "terminal", "run", "workspace"],
  opensNestedPalette: !0,
  f1: !0,
  run: t => {
    t.get(Nw).openPalette({
      request: {
        kind: "workspace-tasks"
      }
    });
  }
}), Ir({
  id: v$l,
  title: "Show Terminal",
  dynamicTitle: [{
    title: "Hide Terminal",
    when: ft.and(ft.has(u7.key), cf.isEqualTo(Ot.Terminal))
  }],
  icon: "terminal",
  glassCategory: "View",
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.TERMINAL,
  keybinding: {
    weight: gp,
    primary: dt.CtrlCmd | Xe.KeyJ,
    secondary: [dt.CtrlCmd | Xe.Backquote],
    mac: {
      primary: dt.CtrlCmd | Xe.KeyJ,
      secondary: [dt.WinCtrl | Xe.Backquote]
    },
    when: hye.negate()
  },
  menu: {
    column: Nt.MenubarViewMenu,
    group: "1_open",
    order: 4,
    title: "Terminal"
  },
  run: t => {
    const e = t.get(Mw),
      n = t.get(dh);
    XJi({
      layoutService: e,
      tabPersistenceService: n,
      tabKind: Ot.Terminal,
      activate: () => {
        n.openTerminalFromShortcut("activate");
      },
      whenTargetAlreadyActive: () => {
        e.setEditorPanelVisibleByUserNavigation({
          source: "local-user-intent",
          visible: !1
        });
      }
    });
  }
}), Ir({
  id: tJg,
  title: "Show Status Bar",
  dynamicTitle: [{
    title: "Hide Status Bar",
    when: ft.has(n1s.key)
  }],
  keywords: ["status bar", "chat status", "branch", "context", "usage"],
  icon: "layout-panel-bottom",
  glassCategory: "View",
  f1: !0,
  menu: {
    column: Nt.MenubarViewMenu,
    group: "2_workbench_layout",
    order: 10,
    title: "Status Bar",
    toggled: ft.has(n1s.key)
  },
  run: t => {
    const e = t.get(Vu),
      n = Lh(e, "glassShowChatStatusBar");
    gg(e, "glassShowChatStatusBar", !n);
  }
}), Ir({
  id: igl,
  title: "New Browser",
  icon: "globe",
  glassCategory: "View",
  keywords: ["browser", "new", "web"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  menu: {
    column: Nt.MenubarFileMenu,
    group: "2_new_tabs",
    order: 2,
    title: "New Browser"
  },
  run: t => {
    t.get(Mw).setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), t.get(dh).createBrowserTab();
  }
}), Ir({
  id: vJg,
  title: "New Output View",
  icon: "file-list",
  glassCategory: "View",
  keywords: ["output", "logs", "new", "view"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  run: t => {
    t.get(Mw).setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), t.get(dh).createOutputTab();
  }
}), Ir({
  id: OAf,
  title: "Show Output Channel",
  icon: "file-list",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, ...e) => {
    const n = wZb.safeParse(e[0]);
    if (!n.success) return;
    const {
      outputChannelId: i
    } = n.data;
    await t.get(hPt).showChannel(i, !1);
  }
}), Ir({
  id: N$l,
  title: "Show Output Channel in Tab",
  icon: "file-list",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: async (t, ...e) => {
    const n = wZb.safeParse(e[0]);
    if (!n.success) return;
    if (t.get(Mw).getSnapshot().editorPanelDisallowed) {
      await t.get(hPt).showChannel(n.data.outputChannelId, !1);
      return;
    }
    t.get(dh).showOutputTab(n.data.outputChannelId);
  }
});
var Flu = ft.and(qJ, Sm);
Ir({
  id: iJg,
  title: "Open Gallery",
  icon: "compass",
  glassCategory: "Developer",
  keywords: ["gallery", "components", "ui", "dev"],
  f1: {
    when: Flu
  },
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybinding: [{
    weight: gp,
    primary: dt.CtrlCmd | dt.Shift | Xe.Quote,
    when: Flu
  }, {
    weight: gp + 1,
    primary: dt.CtrlCmd | dt.Shift | Xe.Quote,
    when: ft.and(Flu, is.focusInAny)
  }],
  run: t => {
    const e = t.get(ts),
      n = t.get(Mw),
      i = t.get(dh);
    e.isAnysphereUser() && (n.getSnapshot().editorPanelDisallowed || (n.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), i.createGalleryTab()));
  }
}), Ir({
  id: rJg,
  title: "Open Color Reference",
  icon: "color-mode",
  glassCategory: "Developer",
  keywords: ["color", "colors", "palette", "tokens", "theme"],
  f1: {
    when: qJ
  },
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  run: t => {
    const e = t.get(Mw),
      n = t.get(dh);
    e.getSnapshot().editorPanelDisallowed || (e.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), n.createColorReferenceTab());
  }
}), E(), Oa(), IR(), Av(), Bm(), l_(), Dp(), rx(), dx(), USc();
var xZb = 250;
function _2x(t) {
  const e = t.get(dh),
    n = e.getActiveTabId();
  if (!n) return;
  const i = e.manager.getTab({
    groupId: Ds,
    tabId: n
  });
  if (i?.kind === Ot.File) return {
    agentId: ab_(i.props.ownerAgentId),
    tabId: n
  };
}
function AZb(t, e) {
  const n = t.get(O9s),
    i = _2x(t);
  e === "back" && i && n.canGoBack(i) ? n.goBack(i) : e === "forward" && i && n.canGoForward(i) ? n.goForward(i) : t.get(iu).executeCommand(e === "back" ? e5i : t5i);
}
Ir({
  id: y$l,
  title: "Go Back in Files",
  icon: "arrow-left",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: xZb,
    win: {
      primary: dt.Alt | Xe.LeftArrow
    },
    mac: {
      primary: dt.WinCtrl | Xe.Minus
    },
    linux: {
      primary: dt.CtrlCmd | dt.Alt | Xe.Minus,
      secondary: [dt.Alt | Xe.LeftArrow]
    },
    when: cf.isEqualTo(Ot.File)
  },
  run: t => AZb(t, "back")
}), Ir({
  id: k$l,
  title: "Go Forward in Files",
  icon: "arrow-right",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: xZb,
    win: {
      primary: dt.Alt | Xe.RightArrow
    },
    mac: {
      primary: dt.WinCtrl | dt.Shift | Xe.Minus
    },
    linux: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Minus,
      secondary: [dt.Alt | Xe.RightArrow]
    },
    when: cf.isEqualTo(Ot.File)
  },
  run: t => AZb(t, "forward")
}), JX(), XEc(), LD_(), HBi(), bPc(), a3(), PYv(), USc(), E(), ux(), R_(), qn(), Ns(), Xn(), qt(), Ve(), Un(), ul(), oS(), gv(), Ss(), bs(), F_(), xBe(), gdt(), Av(), l_(), WO(), ax(), Cu(), fu(), dx(), aVv(), E(), Ng();
var b2x = Ge.object({
    visible: Ge.boolean(),
    updatedAtMs: Ge.number().finite().nonnegative()
  }),
  Blu = class GLt {
    constructor(e, n) {
      this.visible = e, this.updatedAtMs = n;
    }
    static fromStorage(e) {
      if (e === void 0 || e === "") return GLt.defaultIntent;
      let n;
      try {
        n = JSON.parse(e);
      } catch {
        return GLt.defaultIntent;
      }
      const i = b2x.safeParse(n);
      if (!i.success) return GLt.defaultIntent;
      const {
        visible: r,
        updatedAtMs: s
      } = i.data;
      return new GLt(r, s);
    }
    static parseFromLegacyRightPaneBoolean(e, n) {
      if (!(e === void 0 || e === "")) try {
        const i = JSON.parse(e);
        if (typeof i == "boolean") return new GLt(i, n);
      } catch {
        return;
      }
    }
    toStorageString() {
      return JSON.stringify({
        visible: this.visible,
        updatedAtMs: this.updatedAtMs
      });
    }
    static pickNewer(e, n) {
      return n.updatedAtMs >= e.updatedAtMs ? {
        source: "local-user-intent",
        visible: n.visible
      } : {
        source: "global-user-intent",
        visible: e.visible
      };
    }
    static withFreshTimestamp(e) {
      return new GLt(e, Date.now());
    }
    static withCarriedOverTimestamp(e, n) {
      return new GLt(e, n);
    }
    get isUserExpressed() {
      return this.updatedAtMs > 0;
    }
  };
Blu.defaultIntent = Object.freeze(new Blu(!1, 0));
var kQ = Blu;
Oie(), E();
var Ulu = (t => (t.LocalIntentNewer = "local-intent-newer", t.GlobalIntentNewer = "global-intent-newer", t))(Ulu || {});
E(), xBe(), E(), aF();