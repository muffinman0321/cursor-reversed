function Qq_() {
  Yg({
    id: "workbench.action.terminal.newInActiveWorkspace",
    title: De(10229, "Create New Terminal (In Active Workspace)"),
    run: async t => {
      if (t.service.isProcessSupportRegistered) {
        const n = await t.service.createTerminal({
          location: t.service.defaultLocation
        });
        if (!n) return;
        t.service.setActiveInstance(n), await HEt(n, t);
      }
    }
  }), qsp([]), Yg({
    id: "workbench.action.createTerminalEditor",
    title: De(10230, "Create New Terminal in Editor Area"),
    run: async (t, n, i) => {
      const r = up(i) && "location" in i ? i : {
        location: Mf.Editor
      };
      await (await t.service.createTerminal(r)).focusWhenReady();
    }
  }), Yg({
    id: "workbench.action.createTerminalEditorSameGroup",
    title: De(10231, "Create New Terminal in Editor Area"),
    f1: !1,
    run: async (t, n, i) => {
      const r = n.get(ys);
      await (await t.service.createTerminal({
        location: {
          viewColumn: tHe(r, r.activeGroup)
        }
      })).focusWhenReady();
    }
  }), Yg({
    id: "workbench.action.createTerminalEditorSide",
    title: De(10232, "Create New Terminal in Editor Area to the Side"),
    run: async t => {
      await (await t.service.createTerminal({
        location: {
          viewColumn: cb
        }
      })).focusWhenReady();
    }
  }), ddr({
    id: "workbench.action.terminal.moveToEditor",
    title: Bm.moveToEditor,
    precondition: Kv.terminalAvailable_and_opened,
    activeInstanceType: "view",
    run: (t, n) => n.service.moveToEditor(t),
    runAfter: t => t.at(-1)?.focus()
  }), ddr({
    id: "workbench.action.terminal.moveIntoNewWindow",
    title: Bm.moveIntoNewWindow,
    precondition: Kv.terminalAvailable_and_opened,
    run: (t, n) => n.service.moveIntoNewEditor(t),
    runAfter: t => t.at(-1)?.focus()
  }), Yg({
    id: "workbench.action.terminal.moveToTerminalPanel",
    title: Bm.moveToTerminalPanel,
    precondition: Kv.terminalAvailable_and_editorActive,
    run: (t, n, i) => {
      const r = Ksp(i) ?? t.editorService.activeInstance;
      r && t.service.moveToTerminalView(r);
    }
  }), Yg({
    id: "workbench.action.terminal.focusPreviousPane",
    title: De(10233, "Focus Previous Terminal in Terminal Group"),
    keybinding: {
      primary: Me.Alt | ve.LeftArrow,
      secondary: [Me.Alt | ve.UpArrow],
      mac: {
        primary: Me.Alt | Me.CtrlCmd | ve.LeftArrow,
        secondary: [Me.Alt | Me.CtrlCmd | ve.UpArrow]
      },
      when: he.and(Or.focus, Or.splitTerminalActive),
      weight: 201
    },
    precondition: Kv.terminalAvailable,
    run: async t => {
      t.groupService.activeGroup?.focusPreviousPane(), await t.groupService.showPanel(!0);
    }
  }), Yg({
    id: "workbench.action.terminal.focusNextPane",
    title: De(10234, "Focus Next Terminal in Terminal Group"),
    keybinding: {
      primary: Me.Alt | ve.RightArrow,
      secondary: [Me.Alt | ve.DownArrow],
      mac: {
        primary: Me.Alt | Me.CtrlCmd | ve.RightArrow,
        secondary: [Me.Alt | Me.CtrlCmd | ve.DownArrow]
      },
      when: he.and(Or.focus, Or.splitTerminalActive),
      weight: 201
    },
    precondition: Kv.terminalAvailable,
    run: async t => {
      t.groupService.activeGroup?.focusNextPane(), await t.groupService.showPanel(!0);
    }
  }), Yg({
    id: "workbench.action.terminal.resizePaneLeft",
    title: De(10235, "Resize Terminal Left"),
    keybinding: {
      linux: {
        primary: Me.CtrlCmd | Me.Shift | ve.LeftArrow
      },
      mac: {
        primary: Me.CtrlCmd | Me.WinCtrl | ve.LeftArrow
      },
      when: Or.focus,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.groupService.activeGroup?.resizePane(0)
  }), Yg({
    id: "workbench.action.terminal.resizePaneRight",
    title: De(10236, "Resize Terminal Right"),
    keybinding: {
      linux: {
        primary: Me.CtrlCmd | Me.Shift | ve.RightArrow
      },
      mac: {
        primary: Me.CtrlCmd | Me.WinCtrl | ve.RightArrow
      },
      when: Or.focus,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.groupService.activeGroup?.resizePane(1)
  }), Yg({
    id: "workbench.action.terminal.resizePaneUp",
    title: De(10237, "Resize Terminal Up"),
    keybinding: {
      mac: {
        primary: Me.CtrlCmd | Me.WinCtrl | ve.UpArrow
      },
      when: Or.focus,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.groupService.activeGroup?.resizePane(2)
  }), Yg({
    id: "workbench.action.terminal.resizePaneDown",
    title: De(10238, "Resize Terminal Down"),
    keybinding: {
      mac: {
        primary: Me.CtrlCmd | Me.WinCtrl | ve.DownArrow
      },
      when: Or.focus,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.groupService.activeGroup?.resizePane(3)
  }), Yg({
    id: "workbench.action.terminal.focus",
    title: Bm.focus,
    keybinding: {
      when: he.and(AE, IAo, c9.isEqualTo("terminal")),
      primary: Me.CtrlCmd | ve.DownArrow,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: async t => {
      const n = t.service.activeInstance || (await t.service.createTerminal({
        location: Mf.Panel
      }));
      n && (t.service.setActiveInstance(n), HEt(n, t));
    }
  }), Yg({
    id: "workbench.action.terminal.focusTabs",
    title: De(10239, "Focus Terminal Tabs View"),
    keybinding: {
      primary: Me.CtrlCmd | Me.Shift | ve.Backslash,
      weight: 200,
      when: he.or(Or.tabsFocus, Or.focus)
    },
    precondition: Kv.terminalAvailable,
    run: t => t.groupService.focusTabs()
  }), Yg({
    id: "workbench.action.terminal.focusNext",
    title: De(10240, "Focus Next Terminal Group"),
    precondition: Kv.terminalAvailable,
    keybinding: {
      primary: Me.CtrlCmd | ve.PageDown,
      mac: {
        primary: Me.CtrlCmd | Me.Shift | ve.BracketRight
      },
      when: he.and(Or.focus, Or.editorFocus.negate()),
      weight: 200
    },
    run: async t => {
      t.groupService.setActiveGroupToNext(), await t.groupService.showPanel(!0);
    }
  }), Yg({
    id: "workbench.action.terminal.focusPrevious",
    title: De(10241, "Focus Previous Terminal Group"),
    precondition: Kv.terminalAvailable,
    keybinding: {
      primary: Me.CtrlCmd | ve.PageUp,
      mac: {
        primary: Me.CtrlCmd | Me.Shift | ve.BracketLeft
      },
      when: he.and(Or.focus, Or.editorFocus.negate()),
      weight: 200
    },
    run: async t => {
      t.groupService.setActiveGroupToPrevious(), await t.groupService.showPanel(!0);
    }
  }), Yg({
    id: "workbench.action.terminal.runSelectedText",
    title: De(10242, "Run Selected Text In Active Terminal"),
    run: async (t, n) => {
      const r = n.get(ic).getActiveCodeEditor();
      if (!r || !r.hasModel()) return;
      const s = await t.service.getActiveOrCreateInstance({
          acceptsInput: !0
        }),
        o = r.getSelection();
      let a;
      if (o.isEmpty()) a = r.getModel().getLineContent(o.selectionStartLineNumber).trim();else {
        const c = Ho ? 1 : 2;
        a = r.getModel().getValueInRange(o, c);
      }
      s.sendText(a, !0, !0), await t.service.revealActiveTerminal(!0);
    }
  }), Yg({
    id: "workbench.action.terminal.runActiveFile",
    title: De(10243, "Run Active File In Active Terminal"),
    precondition: Kv.terminalAvailable,
    run: async (t, n) => {
      const i = n.get(ic),
        r = n.get(pi),
        s = n.get(nr),
        o = i.getActiveCodeEditor();
      if (!o || !o.hasModel()) return;
      const a = await t.service.getActiveOrCreateInstance({
          acceptsInput: !0
        }),
        c = a ? a.isRemote : !!s.remoteAuthority,
        l = o.getModel().uri;
      if (!c && l.scheme !== ft.file && l.scheme !== ft.vscodeUserData || c && l.scheme !== ft.vscodeRemote) {
        r.warn(k(10212, null));
        return;
      }
      return await a.sendPath(l, !0), t.groupService.showPanel();
    }
  }), z8({
    id: "workbench.action.terminal.scrollDown",
    title: De(10244, "Scroll Down (Line)"),
    keybinding: {
      primary: Me.CtrlCmd | Me.Alt | ve.PageDown,
      linux: {
        primary: Me.CtrlCmd | Me.Shift | ve.DownArrow
      },
      when: Kv.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.scrollDownLine()
  }), z8({
    id: "workbench.action.terminal.scrollDownPage",
    title: De(10245, "Scroll Down (Page)"),
    keybinding: {
      primary: Me.Shift | ve.PageDown,
      mac: {
        primary: ve.PageDown
      },
      when: Kv.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.scrollDownPage()
  }), z8({
    id: "workbench.action.terminal.scrollToBottom",
    title: De(10246, "Scroll to Bottom"),
    keybinding: {
      primary: Me.CtrlCmd | ve.End,
      linux: {
        primary: Me.Shift | ve.End
      },
      when: Kv.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.scrollToBottom()
  }), z8({
    id: "workbench.action.terminal.scrollUp",
    title: De(10247, "Scroll Up (Line)"),
    keybinding: {
      primary: Me.CtrlCmd | Me.Alt | ve.PageUp,
      linux: {
        primary: Me.CtrlCmd | Me.Shift | ve.UpArrow
      },
      when: Kv.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.scrollUpLine()
  }), z8({
    id: "workbench.action.terminal.scrollUpPage",
    title: De(10248, "Scroll Up (Page)"),
    f1: !0,
    keybinding: {
      primary: Me.Shift | ve.PageUp,
      mac: {
        primary: ve.PageUp
      },
      when: Kv.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.scrollUpPage()
  }), z8({
    id: "workbench.action.terminal.scrollToTop",
    title: De(10249, "Scroll to Top"),
    keybinding: {
      primary: Me.CtrlCmd | ve.Home,
      linux: {
        primary: Me.Shift | ve.Home
      },
      when: Kv.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => t.scrollToTop()
  }), z8({
    id: "workbench.action.terminal.clearSelection",
    title: De(10250, "Clear Selection"),
    keybinding: {
      primary: ve.Escape,
      when: he.and(Or.focusInAny, Or.textSelected, Or.notFindVisible),
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => {
      t.hasSelection() && t.clearSelection();
    }
  }), Yg({
    id: "workbench.action.terminal.changeIcon",
    title: Bm.changeIcon,
    precondition: Kv.terminalAvailable,
    run: (t, n, i) => W8n(t, i)?.changeIcon()
  }), Yg({
    id: "workbench.action.terminal.changeIconActiveTab",
    title: Bm.changeIcon,
    f1: !1,
    precondition: Kv.terminalAvailable_and_singularSelection,
    run: async (t, n, i) => {
      let r;
      if (t.groupService.lastAccessedMenu === "inline-tab") {
        W8n(t, i)?.changeIcon();
        return;
      }
      for (const s of QXt(n) ?? []) r = await s.changeIcon(r);
    }
  }), Yg({
    id: "workbench.action.terminal.changeColor",
    title: Bm.changeColor,
    precondition: Kv.terminalAvailable,
    run: (t, n, i) => W8n(t, i)?.changeColor()
  }), Yg({
    id: "workbench.action.terminal.changeColorActiveTab",
    title: Bm.changeColor,
    f1: !1,
    precondition: Kv.terminalAvailable_and_singularSelection,
    run: async (t, n, i) => {
      let r,
        s = 0;
      if (t.groupService.lastAccessedMenu === "inline-tab") {
        W8n(t, i)?.changeColor();
        return;
      }
      for (const o of QXt(n) ?? []) {
        const a = s !== 0;
        r = await o.changeColor(r, a), s++;
      }
    }
  }), Yg({
    id: "workbench.action.terminal.rename",
    title: Bm.rename,
    precondition: Kv.terminalAvailable,
    run: (t, n, i) => zsp(t, n, i)
  }), Yg({
    id: "workbench.action.terminal.renameActiveTab",
    title: Bm.rename,
    f1: !1,
    keybinding: {
      primary: ve.F2,
      mac: {
        primary: ve.Enter
      },
      when: he.and(Or.tabsFocus),
      weight: 200
    },
    precondition: Kv.terminalAvailable_and_singularSelection,
    run: async (t, n) => {
      const i = n.get(rP),
        r = n.get(pi),
        s = QXt(n),
        o = s?.[0];
      if (o) {
        if (i.lastAccessedMenu === "inline-tab") return zsp(t, n, o);
        t.service.setEditingTerminal(o), t.service.setEditable(o, {
          validationMessage: a => ez_(a),
          onFinish: async (a, c) => {
            if (t.service.setEditable(o, null), t.service.setEditingTerminal(void 0), c) {
              const l = [];
              for (const u of s) l.push((async () => {
                await u.rename(a);
              })());
              try {
                await Promise.all(l);
              } catch (u) {
                r.error(u);
              }
            }
          }
        });
      }
    }
  }), eC({
    id: "workbench.action.terminal.detachSession",
    title: De(10251, "Detach Session"),
    run: t => t.detachProcessAndDispose(rj.User)
  }), Yg({
    id: "workbench.action.terminal.attachToSession",
    title: De(10252, "Attach to Session"),
    run: async (t, n) => {
      const i = n.get(Vs),
        r = n.get(pc),
        s = n.get(Jd),
        o = n.get(pi),
        a = s.getConnection()?.remoteAuthority ?? void 0,
        c = await n.get(dz).getBackend(a);
      if (!c) throw new Error(`No backend registered for remote authority '${a}'`);
      const l = await c.listProcesses();
      c.reduceConnectionGraceTime();
      const h = l.filter(g => !t.service.isAttachedToTerminal(g)).map(g => {
        const f = r.getUriLabel(Ae.file(g.cwd));
        return {
          label: g.title,
          detail: g.workspaceName ? `${g.workspaceName} \u2E31 ${f}` : f,
          description: g.pid ? String(g.pid) : "",
          term: g
        };
      });
      if (h.length === 0) {
        o.info(k(10213, null));
        return;
      }
      const p = await i.pick(h, {
        canPickMany: !1
      });
      if (p) {
        const g = await t.service.createTerminal({
          config: {
            attachPersistentProcess: p.term
          }
        });
        t.service.setActiveInstance(g), await HEt(g, t);
      }
    }
  }), eC({
    id: "workbench.action.terminal.scrollToPreviousCommand",
    title: Bm.scrollToPreviousCommand,
    keybinding: {
      primary: Me.CtrlCmd | ve.UpArrow,
      when: he.and(Or.focus, AE.negate()),
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    icon: Oe.arrowUp,
    menu: [{
      id: Le.ViewTitle,
      group: "navigation",
      order: 4,
      when: he.equals("view", O1),
      isHiddenByDefault: !0
    }],
    run: t => t.xterm?.markTracker.scrollToPreviousMark(void 0, void 0, t.capabilities.has(2))
  }), eC({
    id: "workbench.action.terminal.scrollToNextCommand",
    title: Bm.scrollToNextCommand,
    keybinding: {
      primary: Me.CtrlCmd | ve.DownArrow,
      when: he.and(Or.focus, AE.negate()),
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    icon: Oe.arrowDown,
    menu: [{
      id: Le.ViewTitle,
      group: "navigation",
      order: 5,
      when: he.equals("view", O1),
      isHiddenByDefault: !0
    }],
    run: t => {
      t.xterm?.markTracker.scrollToNextMark(), t.focus();
    }
  }), eC({
    id: "workbench.action.terminal.selectToPreviousCommand",
    title: De(10253, "Select to Previous Command"),
    keybinding: {
      primary: Me.CtrlCmd | Me.Shift | ve.UpArrow,
      when: Or.focus,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => {
      t.xterm?.markTracker.selectToPreviousMark(), t.focus();
    }
  }), eC({
    id: "workbench.action.terminal.selectToNextCommand",
    title: De(10254, "Select to Next Command"),
    keybinding: {
      primary: Me.CtrlCmd | Me.Shift | ve.DownArrow,
      when: Or.focus,
      weight: 200
    },
    precondition: Kv.terminalAvailable,
    run: t => {
      t.xterm?.markTracker.selectToNextMark(), t.focus();
    }
  }), z8({
    id: "workbench.action.terminal.selectToPreviousLine",
    title: De(10255, "Select to Previous Line"),
    precondition: Kv.terminalAvailable,
    run: async (t, n, i) => {
      t.markTracker.selectToPreviousLine(), (i || t).focus();
    }
  }), z8({
    id: "workbench.action.terminal.selectToNextLine",
    title: De(10256, "Select to Next Line"),
    precondition: Kv.terminalAvailable,
    run: async (t, n, i) => {
      t.markTracker.selectToNextLine(), (i || t).focus();
    }
  }), Yg({
    id: "workbench.action.terminal.newWithCwd",
    title: Bm.newWithCwd,
    metadata: {
      description: Bm.newWithCwd.value,
      args: [{
        name: "args",
        schema: {
          type: "object",
          required: ["cwd"],
          properties: {
            cwd: {
              description: k(10214, null),
              type: "string"
            }
          }
        }
      }]
    },
    run: async (t, n, i) => {
      const r = up(i) && "cwd" in i ? V4o(i.cwd) : void 0,
        s = await t.service.createTerminal({
          cwd: r
        });
      s && (t.service.setActiveInstance(s), await HEt(s, t));
    }
  }), eC({
    id: "workbench.action.terminal.renameWithArg",
    title: Bm.renameWithArgs,
    metadata: {
      description: Bm.renameWithArgs.value,
      args: [{
        name: "args",
        schema: {
          type: "object",
          required: ["name"],
          properties: {
            name: {
              description: k(10215, null),
              type: "string",
              minLength: 1
            }
          }
        }
      }]
    },
    precondition: Kv.terminalAvailable,
    run: async (t, n, i, r) => {
      const s = i.get(pi),
        o = up(r) && "name" in r ? V4o(r.name) : void 0;
      if (!o) {
        s.warn(k(10216, null));
        return;
      }
      t.rename(o);
    }
  }), eC({
    id: "workbench.action.terminal.relaunch",
    title: De(10257, "Relaunch Active Terminal"),
    run: t => t.relaunch()
  }), Yg({
    id: "workbench.action.terminal.split",
    title: Bm.split,
    precondition: he.or(Or.processSupported, Or.webExtensionContributedProfile),
    keybinding: {
      primary: Me.CtrlCmd | Me.Shift | ve.Digit5,
      weight: 200,
      mac: {
        primary: Me.CtrlCmd | ve.Backslash,
        secondary: [Me.WinCtrl | Me.Shift | ve.Digit5]
      },
      when: Or.focus
    },
    icon: Oe.splitHorizontal,
    run: async (t, n, i) => {
      const r = up(i) ? i : void 0,
        s = n.get(Wn),
        o = n.get(ei),
        a = Vsp(r),
        c = (await t.service.getInstanceHost(a?.location)).activeInstance;
      if (!c) return;
      const l = await Gsp(c, o.getWorkspace().folders, s, t.configService);
      if (l === void 0) return;
      const u = await t.service.createTerminal({
        location: {
          parentTerminal: c
        },
        config: a?.config,
        cwd: l
      });
      await HEt(u, t);
    }
  }), Yg({
    id: "workbench.action.terminal.splitActiveTab",
    title: Bm.split,
    f1: !1,
    keybinding: {
      primary: Me.CtrlCmd | Me.Shift | ve.Digit5,
      mac: {
        primary: Me.CtrlCmd | ve.Backslash,
        secondary: [Me.WinCtrl | Me.Shift | ve.Digit5]
      },
      weight: 200,
      when: Or.tabsFocus
    },
    run: async (t, n) => {
      const i = QXt(n);
      if (i) {
        const r = [];
        for (const s of i) r.push((async () => {
          await t.service.createTerminal({
            location: {
              parentTerminal: s
            }
          }), await t.groupService.showPanel(!0);
        })());
        await Promise.all(r);
      }
    }
  }), ddr({
    id: "workbench.action.terminal.unsplit",
    title: Bm.unsplit,
    precondition: Kv.terminalAvailable,
    run: async (t, n) => {
      const i = n.groupService.getGroupForInstance(t);
      i && i?.terminalInstances.length > 1 && n.groupService.unsplitInstance(t);
    }
  }), Yg({
    id: "workbench.action.terminal.joinActiveTab",
    title: De(10258, "Join Terminals"),
    precondition: he.and(Kv.terminalAvailable, Or.tabsSingularSelection.toNegated()),
    run: async (t, n) => {
      const i = QXt(n);
      i && i.length > 1 && t.groupService.joinInstances(i);
    }
  }), Yg({
    id: "workbench.action.terminal.join",
    title: De(10259, "Join Terminals..."),
    precondition: Kv.terminalAvailable,
    run: async (t, n) => {
      const i = n.get(Gr),
        r = n.get(pi),
        s = n.get(Vs),
        o = [];
      if (t.groupService.instances.length <= 1) {
        r.warn(k(10217, null));
        return;
      }
      const a = t.groupService.instances.filter(l => l.instanceId !== t.groupService.activeInstance?.instanceId);
      for (const l of a) if (t.groupService.getGroupForInstance(l)?.terminalInstances.length === 1) {
        const p = `$(${U4o(n, l)}): ${l.title}`,
          g = [],
          f = Uye(l);
        f && g.push(f);
        const v = ist(l, i.getColorTheme().type);
        v && g.push(...v), o.push({
          terminal: l,
          label: p,
          iconClasses: g
        });
      }
      if (o.length === 0) {
        r.warn(k(10218, null));
        return;
      }
      const c = await s.pick(o, {});
      c && t.groupService.joinInstances([c.terminal, t.groupService.activeInstance]);
    }
  }), eC({
    id: "workbench.action.terminal.splitInActiveWorkspace",
    title: De(10260, "Split Terminal (In Active Workspace)"),
    run: async (t, n) => {
      (await n.service.createTerminal({
        location: {
          parentTerminal: t
        }
      }))?.target !== Mf.Editor && (await n.groupService.showPanel(!0));
    }
  }), z8({
    id: "workbench.action.terminal.selectAll",
    title: De(10261, "Select All"),
    precondition: Kv.terminalAvailable,
    keybinding: [{
      primary: 0,
      mac: {
        primary: Me.CtrlCmd | ve.KeyA
      },
      weight: 200,
      when: Or.focusInAny
    }],
    run: t => t.selectAll()
  }), Yg({
    id: "workbench.action.terminal.new",
    title: De(10262, "Create New Terminal"),
    precondition: he.or(Or.processSupported, Or.webExtensionContributedProfile),
    icon: Isp,
    keybinding: {
      primary: Me.CtrlCmd | Me.Shift | ve.Backquote,
      mac: {
        primary: Me.WinCtrl | Me.Shift | ve.Backquote
      },
      weight: 200
    },
    run: async (t, n, i) => {
      let r = up(i) ? i : void 0;
      const s = n.get(ei),
        o = n.get(Wn),
        a = s.getWorkspace().folders;
      if (r && k6(r) && (r.altKey || r.ctrlKey)) {
        await t.service.createTerminal({
          location: {
            splitActiveTerminal: !0
          }
        });
        return;
      }
      if (t.service.isProcessSupportRegistered) {
        r = !r || k6(r) ? {} : r;
        let c;
        if (a.length <= 1) c = await t.service.createTerminal(r);else {
          const l = (await tz_(n))?.cwd;
          if (!l) return;
          r.cwd = l, c = await t.service.createTerminal(r);
        }
        t.service.setActiveInstance(c), await HEt(c, t);
      } else t.profileService.contributedProfiles.length > 0 ? o.executeCommand("workbench.action.terminal.newWithProfile") : o.executeCommand("workbench.action.terminal.toggleTerminal");
    }
  });
  async function e(t, n) {
    n && (await t.service.safeDisposeTerminal(n), t.groupService.instances.length > 0 && (await t.groupService.showPanel(!0)));
  }
  Yg({
    id: "workbench.action.terminal.kill",
    title: De(10263, "Kill the Active Terminal Instance"),
    precondition: he.or(Kv.terminalAvailable, Or.isOpen),
    icon: H4o,
    run: async t => e(t, t.groupService.activeInstance)
  }), Yg({
    id: "workbench.action.terminal.killViewOrEditor",
    title: Bm.kill,
    f1: !1,
    precondition: he.or(Kv.terminalAvailable, Or.isOpen),
    run: async t => e(t, t.service.activeInstance)
  }), Yg({
    id: "workbench.action.terminal.killAll",
    title: De(10264, "Kill All Terminals"),
    precondition: he.or(Kv.terminalAvailable, Or.isOpen),
    icon: Oe.trash,
    run: async t => {
      const n = [];
      for (const i of t.service.instances) n.push(t.service.safeDisposeTerminal(i));
      await Promise.all(n);
    }
  }), Yg({
    id: "workbench.action.terminal.killEditor",
    title: De(10265, "Kill the Active Terminal in Editor Area"),
    precondition: Kv.terminalAvailable,
    keybinding: {
      primary: Me.CtrlCmd | ve.KeyW,
      win: {
        primary: Me.CtrlCmd | ve.F4,
        secondary: [Me.CtrlCmd | ve.KeyW]
      },
      weight: 200,
      when: he.and(Or.focus, Or.editorFocus)
    },
    run: (t, n) => n.get(Wn).executeCommand(Iae)
  }), Yg({
    id: "workbench.action.terminal.killActiveTab",
    title: Bm.kill,
    f1: !1,
    precondition: he.or(Kv.terminalAvailable, Or.isOpen),
    keybinding: {
      primary: ve.Delete,
      mac: {
        primary: Me.CtrlCmd | ve.Backspace,
        secondary: [ve.Delete]
      },
      weight: 200,
      when: Or.tabsFocus
    },
    run: async (t, n) => {
      const i = [];
      for (const r of QXt(n, !0) ?? []) i.push(t.service.safeDisposeTerminal(r));
      await Promise.all(i), t.groupService.focusTabs();
    }
  }), Yg({
    id: "workbench.action.terminal.focusHover",
    title: Bm.focusHover,
    precondition: he.or(Kv.terminalAvailable, Or.isOpen),
    keybinding: {
      primary: Js(Pd, Me.CtrlCmd | ve.KeyI),
      mac: {
        primary: Js(Th, Me.CtrlCmd | ve.KeyI)
      },
      weight: 200,
      when: he.or(Or.tabsFocus, Or.focus)
    },
    run: t => t.groupService.focusHover()
  }), eC({
    id: "workbench.action.terminal.clear",
    title: De(10266, "Clear"),
    precondition: Kv.terminalAvailable,
    keybinding: [{
      primary: 0,
      mac: {
        primary: Me.CtrlCmd | ve.KeyK
      },
      weight: 201,
      when: he.or(he.and(Or.focus, AE.negate()), he.and(AE, fL, c9.isEqualTo("terminal")))
    }],
    run: t => t.clearBuffer()
  }), Yg({
    id: "workbench.action.terminal.selectDefaultShell",
    title: De(10267, "Select Default Profile"),
    run: t => t.service.showProfileQuickPick("setDefault")
  }), Yg({
    id: "workbench.action.terminal.openSettings",
    title: De(10268, "Configure Terminal Settings"),
    precondition: Kv.terminalAvailable,
    run: (t, n) => n.get(sg).openSettings({
      jsonEditor: !1,
      query: "@feature:terminal"
    })
  }), eC({
    id: "workbench.action.terminal.setDimensions",
    title: De(10269, "Set Fixed Dimensions"),
    precondition: Kv.terminalAvailable_and_opened,
    run: t => t.setFixedDimensions()
  }), ddr({
    id: "workbench.action.terminal.sizeToContentWidth",
    title: Bm.toggleSizeToContentWidth,
    precondition: Kv.terminalAvailable_and_opened,
    keybinding: {
      primary: Me.Alt | ve.KeyZ,
      weight: 200,
      when: Or.focus
    },
    run: t => t.toggleSizeToContentWidth()
  }), Yg({
    id: "workbench.action.terminal.switchTerminal",
    title: De(10270, "Switch Terminal"),
    precondition: Kv.terminalAvailable,
    run: async (t, n, i) => {
      const r = V4o(i);
      if (!r) return;
      if (r === q4o) {
        t.service.refreshActiveGroup();
        return;
      }
      if (r === z4o) {
        n.get(qt).updateValue("terminal.integrated.tabs.enabled", !0);
        return;
      }
      const o = /^([0-9]+): /.exec(r);
      if (o) return t.groupService.setActiveGroupByIndex(Number(o[1]) - 1), t.groupService.showPanel(!0);
      const a = t.profileService.availableProfiles,
        c = r.substring(4);
      if (a) {
        const l = a.find(u => u.profileName === c);
        if (l) {
          const u = await t.service.createTerminal({
            config: l
          });
          t.service.setActiveInstance(u);
        } else console.warn(`No profile with name "${c}"`);
      } else console.warn(`Unmatched terminal item: "${r}"`);
    }
  }), eC({
    id: "workbench.action.terminal.addTooltip",
    title: k(10219, null),
    precondition: Kv.terminalAvailable,
    f1: !1,
    run: (t, n, i, r) => {
      if (typeof r == "object" && r !== null && "tooltipInfo" in r) {
        const {
          tooltipInfo: s
        } = r;
        t.getContribution(zTt)?.showTooltipHint(s);
      }
    }
  });
}
function Jq_(e, t) {
  const n = e.get(Af),
    i = [],
    r = Zq_(t);
  if (r && r.length > 0) {
    for (const s of r) {
      const o = n.getInstanceFromId(s.instanceId);
      o && i.push(o);
    }
    if (i.length > 0) return i;
  }
}
function QXt(e, t, n) {
  const i = e.get(fu),
    r = e.get(Af),
    s = e.get(rP),
    o = [],
    a = i.lastFocusedList instanceof H8n ? i.lastFocusedList : void 0,
    c = a?.getSelection();
  if (s.lastAccessedMenu === "inline-tab" && !c?.length) return s.activeInstance ? [s.activeInstance] : void 0;
  if (!a || !c) return;
  const l = a.getFocus();
  if (l.length === 1 && !c.includes(l[0])) return o.push(r.getInstanceFromIndex(l[0])), o;
  for (const u of c) o.push(r.getInstanceFromIndex(u));
  return o.filter(u => !!u);
}
function ez_(e) {
  return !e || e.trim().length === 0 ? {
    content: k(10220, null),
    severity: _i.Info
  } : null;
}
function Vsp(e) {
  return up(e) && "profileName" in e ? {
    config: e,
    location: e.location
  } : e;
}
function qsp(e) {
  const t = Aip(e);
  Xsp?.dispose(), Xsp = Ye(class extends vt {
    constructor() {
      super({
        id: "workbench.action.terminal.newWithProfile",
        title: De(10271, "Create New Terminal (With Profile)"),
        f1: !0,
        precondition: he.or(Or.processSupported, Or.webExtensionContributedProfile),
        metadata: {
          description: "workbench.action.terminal.newWithProfile",
          args: [{
            name: "args",
            schema: {
              type: "object",
              required: ["profileName"],
              properties: {
                profileName: {
                  description: k(10221, null),
                  type: "string",
                  enum: t.values,
                  markdownEnumDescriptions: t.markdownDescriptions
                },
                location: {
                  description: k(10222, null),
                  type: "string",
                  enum: ["view", "editor"],
                  enumDescriptions: [k(10223, null), k(10224, null)]
                }
              }
            }
          }]
        }
      });
    }
    async run(n, i, r) {
      const s = jsp(n),
        o = n.get(ei),
        a = n.get(Wn);
      let c, l, u, h;
      if (up(i) && i && "profileName" in i) {
        const g = s.profileService.availableProfiles.find(f => f.profileName === i.profileName);
        if (!g) throw new Error(`Could not find terminal profile "${i.profileName}"`);
        if (l = {
          config: g
        }, "location" in i) switch (i.location) {
          case "editor":
            l.location = Mf.Editor;
            break;
          case "view":
            l.location = Mf.Panel;
            break;
        }
      } else k6(i) || s$c(i) || CV(i) ? (c = i, l = r ? {
        config: r
      } : void 0) : l = Vsp(i);
      if (c && (c.altKey || c.ctrlKey)) {
        const g = s.service.activeInstance;
        if (g) {
          await s.service.createTerminal({
            location: {
              parentTerminal: g
            },
            config: l?.config
          });
          return;
        }
      }
      if (o.getWorkspace().folders.length > 1) {
        const g = {
            placeHolder: k(10225, null)
          },
          f = await a.executeCommand(sHe, [g]);
        if (!f) return;
        h = f.uri;
      }
      l ? (l.cwd = h, u = await s.service.createTerminal(l)) : u = await s.service.showProfileQuickPick("createInstance", h), u && (s.service.setActiveInstance(u), await HEt(u, s));
    }
  });
}
function W8n(e, t) {
  return e.service.getInstanceFromResource(Ksp(t)) || e.service.activeInstance;
}
async function tz_(e, t) {
  const n = e.get(Vs),
    i = e.get(pc),
    r = e.get(ei),
    s = e.get(yc),
    o = e.get(gc),
    a = e.get(qt),
    c = e.get(_z),
    l = r.getWorkspace().folders;
  if (!l.length) return;
  const u = await Promise.all(l.map(b => nz_(b, a, c))),
    h = iz_(u);
  if (h.length === 1) return h[0];
  const p = h.map(b => {
      const y = b.folder.name,
        w = b.isOverridden ? k(10226, null, i.getUriLabel(b.cwd, {
          relative: !b.isAbsolute
        })) : i.getUriLabel(fl(b.cwd), {
          relative: !0
        });
      return {
        label: y,
        description: w !== y ? w : void 0,
        pair: b,
        iconClasses: w1(s, o, b.cwd, Mg.ROOT_FOLDER)
      };
    }),
    g = {
      placeHolder: k(10227, null),
      matchOnDescription: !0,
      canPickMany: !1
    },
    f = t || ur.None;
  return (await n.pick(p, g, f))?.pair;
}
async function nz_(e, t, n) {
  const i = t.getValue("terminal.integrated.cwd", {
    resource: e.uri
  });
  if (!ns(i) || i.length === 0) return {
    folder: e,
    cwd: e.uri,
    isAbsolute: !1,
    isOverridden: !1
  };
  const r = await n.resolveAsync(e, i);
  return nN(r) || r.startsWith(fye.VARIABLE_LHS) ? {
    folder: e,
    isAbsolute: !0,
    isOverridden: !0,
    cwd: Ae.from({
      ...e.uri,
      path: r
    })
  } : {
    folder: e,
    isAbsolute: !1,
    isOverridden: !0,
    cwd: Ae.joinPath(e.uri, r)
  };
}
function iz_(e) {
  const t = new Map();
  for (const r of e) {
    const s = r.cwd.toString();
    (!t.get(s) || s === r.folder.uri.toString()) && t.set(s, r);
  }
  const n = new Set(t.values());
  return e.filter(r => n.has(r));
}
async function HEt(e, t) {
  e.target === Mf.Editor ? (await t.editorService.revealActiveEditor(), await e.focusWhenReady(!0)) : await t.groupService.showPanel(!0);
}
async function zsp(e, t, n) {
  let i = n;
  if ((!i || !i?.rename) && (i = W8n(e, n)), i) {
    const r = await t.get(Vs).input({
      value: i.title,
      prompt: k(10228, null)
    });
    r && i.rename(r);
  }
}
function Ksp(e) {
  return Ae.isUri(e) ? e : void 0;
}
function V4o(e) {
  return ns(e) ? e : void 0;
}