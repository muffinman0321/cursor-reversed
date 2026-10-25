function SE0() {
  k_({
    id: "workbench.action.terminal.newInActiveWorkspace",
    title: xt(10229, "Create New Terminal (In Active Workspace)"),
    run: async e => {
      if (e.service.isProcessSupportRegistered) {
        const n = await e.service.createTerminal({
          location: e.service.defaultLocation
        });
        if (!n) return;
        e.service.setActiveInstance(n), await UXt(n, e);
      }
    }
  }), $ig([]), k_({
    id: "workbench.action.createTerminalEditor",
    title: xt(10230, "Create New Terminal in Editor Area"),
    run: async (e, n, i) => {
      const r = Sg(i) && "location" in i ? i : {
        location: Jb.Editor
      };
      await (await e.service.createTerminal(r)).focusWhenReady();
    }
  }), k_({
    id: "workbench.action.createTerminalEditorSameGroup",
    title: xt(10231, "Create New Terminal in Editor Area"),
    f1: !1,
    run: async (e, n, i) => {
      const r = n.get(wa);
      await (await e.service.createTerminal({
        location: {
          viewColumn: EXt(r, r.activeGroup)
        }
      })).focusWhenReady();
    }
  }), k_({
    id: "workbench.action.createTerminalEditorSide",
    title: xt(10232, "Create New Terminal in Editor Area to the Side"),
    run: async e => {
      await (await e.service.createTerminal({
        location: {
          viewColumn: _2
        }
      })).focusWhenReady();
    }
  }), eys({
    id: "workbench.action.terminal.moveToEditor",
    title: jg.moveToEditor,
    precondition: jy.terminalAvailable_and_opened,
    activeInstanceType: "view",
    run: (e, n) => n.service.moveToEditor(e),
    runAfter: e => e.at(-1)?.focus()
  }), eys({
    id: "workbench.action.terminal.moveIntoNewWindow",
    title: jg.moveIntoNewWindow,
    precondition: jy.terminalAvailable_and_opened,
    run: (e, n) => n.service.moveIntoNewEditor(e),
    runAfter: e => e.at(-1)?.focus()
  }), k_({
    id: "workbench.action.terminal.moveToTerminalPanel",
    title: jg.moveToTerminalPanel,
    precondition: jy.terminalAvailable_and_editorActive,
    run: (e, n, i) => {
      const r = Wig(i) ?? e.editorService.activeInstance;
      r && e.service.moveToTerminalView(r);
    }
  }), k_({
    id: "workbench.action.terminal.focusPreviousPane",
    title: xt(10233, "Focus Previous Terminal in Terminal Group"),
    keybinding: {
      primary: dt.Alt | Xe.LeftArrow,
      secondary: [dt.Alt | Xe.UpArrow],
      mac: {
        primary: dt.Alt | dt.CtrlCmd | Xe.LeftArrow,
        secondary: [dt.Alt | dt.CtrlCmd | Xe.UpArrow]
      },
      when: ft.and(is.focus, is.splitTerminalActive),
      weight: 201
    },
    precondition: jy.terminalAvailable,
    run: async e => {
      e.groupService.activeGroup?.focusPreviousPane(), await e.groupService.showPanel(!0);
    }
  }), k_({
    id: "workbench.action.terminal.focusNextPane",
    title: xt(10234, "Focus Next Terminal in Terminal Group"),
    keybinding: {
      primary: dt.Alt | Xe.RightArrow,
      secondary: [dt.Alt | Xe.DownArrow],
      mac: {
        primary: dt.Alt | dt.CtrlCmd | Xe.RightArrow,
        secondary: [dt.Alt | dt.CtrlCmd | Xe.DownArrow]
      },
      when: ft.and(is.focus, is.splitTerminalActive),
      weight: 201
    },
    precondition: jy.terminalAvailable,
    run: async e => {
      e.groupService.activeGroup?.focusNextPane(), await e.groupService.showPanel(!0);
    }
  }), k_({
    id: "workbench.action.terminal.resizePaneLeft",
    title: xt(10235, "Resize Terminal Left"),
    keybinding: {
      linux: {
        primary: dt.CtrlCmd | dt.Shift | Xe.LeftArrow
      },
      mac: {
        primary: dt.CtrlCmd | dt.WinCtrl | Xe.LeftArrow
      },
      when: is.focus,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.groupService.activeGroup?.resizePane(0)
  }), k_({
    id: "workbench.action.terminal.resizePaneRight",
    title: xt(10236, "Resize Terminal Right"),
    keybinding: {
      linux: {
        primary: dt.CtrlCmd | dt.Shift | Xe.RightArrow
      },
      mac: {
        primary: dt.CtrlCmd | dt.WinCtrl | Xe.RightArrow
      },
      when: is.focus,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.groupService.activeGroup?.resizePane(1)
  }), k_({
    id: "workbench.action.terminal.resizePaneUp",
    title: xt(10237, "Resize Terminal Up"),
    keybinding: {
      mac: {
        primary: dt.CtrlCmd | dt.WinCtrl | Xe.UpArrow
      },
      when: is.focus,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.groupService.activeGroup?.resizePane(2)
  }), k_({
    id: "workbench.action.terminal.resizePaneDown",
    title: xt(10238, "Resize Terminal Down"),
    keybinding: {
      mac: {
        primary: dt.CtrlCmd | dt.WinCtrl | Xe.DownArrow
      },
      when: is.focus,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.groupService.activeGroup?.resizePane(3)
  }), k_({
    id: "workbench.action.terminal.focus",
    title: jg.focus,
    keybinding: {
      when: ft.and(y4, FCf, TJ.isEqualTo("terminal")),
      primary: dt.CtrlCmd | Xe.DownArrow,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: async e => {
      const n = e.service.activeInstance || (await e.service.createTerminal({
        location: Jb.Panel
      }));
      n && (e.service.setActiveInstance(n), UXt(n, e));
    }
  }), k_({
    id: "workbench.action.terminal.focusTabs",
    title: xt(10239, "Focus Terminal Tabs View"),
    keybinding: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Backslash,
      weight: 200,
      when: ft.or(is.tabsFocus, is.focus)
    },
    precondition: jy.terminalAvailable,
    run: e => e.groupService.focusTabs()
  }), k_({
    id: "workbench.action.terminal.focusNext",
    title: xt(10240, "Focus Next Terminal Group"),
    precondition: jy.terminalAvailable,
    keybinding: {
      primary: dt.CtrlCmd | Xe.PageDown,
      mac: {
        primary: dt.CtrlCmd | dt.Shift | Xe.BracketRight
      },
      when: ft.and(is.focus, is.editorFocus.negate()),
      weight: 200
    },
    run: async e => {
      e.groupService.setActiveGroupToNext(), await e.groupService.showPanel(!0);
    }
  }), k_({
    id: "workbench.action.terminal.focusPrevious",
    title: xt(10241, "Focus Previous Terminal Group"),
    precondition: jy.terminalAvailable,
    keybinding: {
      primary: dt.CtrlCmd | Xe.PageUp,
      mac: {
        primary: dt.CtrlCmd | dt.Shift | Xe.BracketLeft
      },
      when: ft.and(is.focus, is.editorFocus.negate()),
      weight: 200
    },
    run: async e => {
      e.groupService.setActiveGroupToPrevious(), await e.groupService.showPanel(!0);
    }
  }), k_({
    id: "workbench.action.terminal.runSelectedText",
    title: xt(10242, "Run Selected Text In Active Terminal"),
    run: async (e, n) => {
      const r = n.get(Xu).getActiveCodeEditor();
      if (!r || !r.hasModel()) return;
      const s = await e.service.getActiveOrCreateInstance({
          acceptsInput: !0
        }),
        o = r.getSelection();
      let a;
      if (o.isEmpty()) a = r.getModel().getLineContent(o.selectionStartLineNumber).trim();else {
        const l = La ? 1 : 2;
        a = r.getModel().getValueInRange(o, l);
      }
      s.sendText(a, !0, !0), await e.service.revealActiveTerminal(!0);
    }
  }), k_({
    id: "workbench.action.terminal.runActiveFile",
    title: xt(10243, "Run Active File In Active Terminal"),
    precondition: jy.terminalAvailable,
    run: async (e, n) => {
      const i = n.get(Xu),
        r = n.get($r),
        s = n.get(cs),
        o = i.getActiveCodeEditor();
      if (!o || !o.hasModel()) return;
      const a = await e.service.getActiveOrCreateInstance({
          acceptsInput: !0
        }),
        l = a ? a.isRemote : !!s.remoteAuthority,
        c = o.getModel().uri;
      if (!l && c.scheme !== Mt.file && c.scheme !== Mt.vscodeUserData || l && c.scheme !== Mt.vscodeRemote) {
        r.warn(D(10212, null));
        return;
      }
      return await a.sendPath(c, !0), e.groupService.showPanel();
    }
  }), UV({
    id: "workbench.action.terminal.scrollDown",
    title: xt(10244, "Scroll Down (Line)"),
    keybinding: {
      primary: dt.CtrlCmd | dt.Alt | Xe.PageDown,
      linux: {
        primary: dt.CtrlCmd | dt.Shift | Xe.DownArrow
      },
      when: jy.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.scrollDownLine()
  }), UV({
    id: "workbench.action.terminal.scrollDownPage",
    title: xt(10245, "Scroll Down (Page)"),
    keybinding: {
      primary: dt.Shift | Xe.PageDown,
      mac: {
        primary: Xe.PageDown
      },
      when: jy.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.scrollDownPage()
  }), UV({
    id: "workbench.action.terminal.scrollToBottom",
    title: xt(10246, "Scroll to Bottom"),
    keybinding: {
      primary: dt.CtrlCmd | Xe.End,
      linux: {
        primary: dt.Shift | Xe.End
      },
      when: jy.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.scrollToBottom()
  }), UV({
    id: "workbench.action.terminal.scrollUp",
    title: xt(10247, "Scroll Up (Line)"),
    keybinding: {
      primary: dt.CtrlCmd | dt.Alt | Xe.PageUp,
      linux: {
        primary: dt.CtrlCmd | dt.Shift | Xe.UpArrow
      },
      when: jy.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.scrollUpLine()
  }), UV({
    id: "workbench.action.terminal.scrollUpPage",
    title: xt(10248, "Scroll Up (Page)"),
    f1: !0,
    keybinding: {
      primary: dt.Shift | Xe.PageUp,
      mac: {
        primary: Xe.PageUp
      },
      when: jy.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.scrollUpPage()
  }), UV({
    id: "workbench.action.terminal.scrollToTop",
    title: xt(10249, "Scroll to Top"),
    keybinding: {
      primary: dt.CtrlCmd | Xe.Home,
      linux: {
        primary: dt.Shift | Xe.Home
      },
      when: jy.focusInAny_and_normalBuffer,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => e.scrollToTop()
  }), UV({
    id: "workbench.action.terminal.clearSelection",
    title: xt(10250, "Clear Selection"),
    keybinding: {
      primary: Xe.Escape,
      when: ft.and(is.focusInAny, is.textSelected, is.notFindVisible),
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => {
      e.hasSelection() && e.clearSelection();
    }
  }), k_({
    id: "workbench.action.terminal.changeIcon",
    title: jg.changeIcon,
    precondition: jy.terminalAvailable,
    run: (e, n, i) => CDi(e, i)?.changeIcon()
  }), k_({
    id: "workbench.action.terminal.changeIconActiveTab",
    title: jg.changeIcon,
    f1: !1,
    precondition: jy.terminalAvailable_and_singularSelection,
    run: async (e, n, i) => {
      let r;
      if (e.groupService.lastAccessedMenu === "inline-tab") {
        CDi(e, i)?.changeIcon();
        return;
      }
      for (const s of hDn(n) ?? []) r = await s.changeIcon(r);
    }
  }), k_({
    id: "workbench.action.terminal.changeColor",
    title: jg.changeColor,
    precondition: jy.terminalAvailable,
    run: (e, n, i) => CDi(e, i)?.changeColor()
  }), k_({
    id: "workbench.action.terminal.changeColorActiveTab",
    title: jg.changeColor,
    f1: !1,
    precondition: jy.terminalAvailable_and_singularSelection,
    run: async (e, n, i) => {
      let r,
        s = 0;
      if (e.groupService.lastAccessedMenu === "inline-tab") {
        CDi(e, i)?.changeColor();
        return;
      }
      for (const o of hDn(n) ?? []) {
        const a = s !== 0;
        r = await o.changeColor(r, a), s++;
      }
    }
  }), k_({
    id: "workbench.action.terminal.rename",
    title: jg.rename,
    precondition: jy.terminalAvailable,
    run: (e, n, i) => Hig(e, n, i)
  }), k_({
    id: "workbench.action.terminal.renameActiveTab",
    title: jg.rename,
    f1: !1,
    keybinding: {
      primary: Xe.F2,
      mac: {
        primary: Xe.Enter
      },
      when: ft.and(is.tabsFocus),
      weight: 200
    },
    precondition: jy.terminalAvailable_and_singularSelection,
    run: async (e, n) => {
      const i = n.get(IV),
        r = n.get($r),
        s = hDn(n),
        o = s?.[0];
      if (o) {
        if (i.lastAccessedMenu === "inline-tab") return Hig(e, n, o);
        e.service.setEditingTerminal(o), e.service.setEditable(o, {
          validationMessage: a => wE0(a),
          onFinish: async (a, l) => {
            if (e.service.setEditable(o, null), e.service.setEditingTerminal(void 0), l) {
              const c = [];
              for (const u of s) c.push((async () => {
                await u.rename(a);
              })());
              try {
                await Promise.all(c);
              } catch (u) {
                r.error(u);
              }
            }
          }
        });
      }
    }
  }), ER({
    id: "workbench.action.terminal.detachSession",
    title: xt(10251, "Detach Session"),
    run: e => e.detachProcessAndDispose(MG.User)
  }), k_({
    id: "workbench.action.terminal.attachToSession",
    title: xt(10252, "Attach to Session"),
    run: async (e, n) => {
      const i = n.get(Pl),
        r = n.get(Kp),
        s = n.get(Fh),
        o = n.get($r),
        a = s.getConnection()?.remoteAuthority ?? void 0,
        l = await n.get(xJ).getBackend(a);
      if (!l) throw new Error(`No backend registered for remote authority '${a}'`);
      const c = await l.listProcesses();
      l.reduceConnectionGraceTime();
      const d = c.filter(p => !e.service.isAttachedToTerminal(p)).map(p => {
        const f = r.getUriLabel(st.file(p.cwd));
        return {
          label: p.title,
          detail: p.workspaceName ? `${p.workspaceName} \u2E31 ${f}` : f,
          description: p.pid ? String(p.pid) : "",
          term: p
        };
      });
      if (d.length === 0) {
        o.info(D(10213, null));
        return;
      }
      const h = await i.pick(d, {
        canPickMany: !1
      });
      if (h) {
        const p = await e.service.createTerminal({
          config: {
            attachPersistentProcess: h.term
          }
        });
        e.service.setActiveInstance(p), await UXt(p, e);
      }
    }
  }), ER({
    id: "workbench.action.terminal.scrollToPreviousCommand",
    title: jg.scrollToPreviousCommand,
    keybinding: {
      primary: dt.CtrlCmd | Xe.UpArrow,
      when: ft.and(is.focus, y4.negate()),
      weight: 200
    },
    precondition: jy.terminalAvailable,
    icon: yt.arrowUp,
    menu: [{
      id: Nt.ViewTitle,
      group: "navigation",
      order: 4,
      when: ft.equals("view", OA),
      isHiddenByDefault: !0
    }],
    run: e => e.xterm?.markTracker.scrollToPreviousMark(void 0, void 0, e.capabilities.has(2))
  }), ER({
    id: "workbench.action.terminal.scrollToNextCommand",
    title: jg.scrollToNextCommand,
    keybinding: {
      primary: dt.CtrlCmd | Xe.DownArrow,
      when: ft.and(is.focus, y4.negate()),
      weight: 200
    },
    precondition: jy.terminalAvailable,
    icon: yt.arrowDown,
    menu: [{
      id: Nt.ViewTitle,
      group: "navigation",
      order: 5,
      when: ft.equals("view", OA),
      isHiddenByDefault: !0
    }],
    run: e => {
      e.xterm?.markTracker.scrollToNextMark(), e.focus();
    }
  }), ER({
    id: "workbench.action.terminal.selectToPreviousCommand",
    title: xt(10253, "Select to Previous Command"),
    keybinding: {
      primary: dt.CtrlCmd | dt.Shift | Xe.UpArrow,
      when: is.focus,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => {
      e.xterm?.markTracker.selectToPreviousMark(), e.focus();
    }
  }), ER({
    id: "workbench.action.terminal.selectToNextCommand",
    title: xt(10254, "Select to Next Command"),
    keybinding: {
      primary: dt.CtrlCmd | dt.Shift | Xe.DownArrow,
      when: is.focus,
      weight: 200
    },
    precondition: jy.terminalAvailable,
    run: e => {
      e.xterm?.markTracker.selectToNextMark(), e.focus();
    }
  }), UV({
    id: "workbench.action.terminal.selectToPreviousLine",
    title: xt(10255, "Select to Previous Line"),
    precondition: jy.terminalAvailable,
    run: async (e, n, i) => {
      e.markTracker.selectToPreviousLine(), (i || e).focus();
    }
  }), UV({
    id: "workbench.action.terminal.selectToNextLine",
    title: xt(10256, "Select to Next Line"),
    precondition: jy.terminalAvailable,
    run: async (e, n, i) => {
      e.markTracker.selectToNextLine(), (i || e).focus();
    }
  }), k_({
    id: "workbench.action.terminal.newWithCwd",
    title: jg.newWithCwd,
    metadata: {
      description: jg.newWithCwd.value,
      args: [{
        name: "args",
        schema: {
          type: "object",
          required: ["cwd"],
          properties: {
            cwd: {
              description: D(10214, null),
              type: "string"
            }
          }
        }
      }]
    },
    run: async (e, n, i) => {
      const r = Sg(i) && "cwd" in i ? NAl(i.cwd) : void 0,
        s = await e.service.createTerminal({
          cwd: r
        });
      s && (e.service.setActiveInstance(s), await UXt(s, e));
    }
  }), ER({
    id: "workbench.action.terminal.renameWithArg",
    title: jg.renameWithArgs,
    metadata: {
      description: jg.renameWithArgs.value,
      args: [{
        name: "args",
        schema: {
          type: "object",
          required: ["name"],
          properties: {
            name: {
              description: D(10215, null),
              type: "string",
              minLength: 1
            }
          }
        }
      }]
    },
    precondition: jy.terminalAvailable,
    run: async (e, n, i, r) => {
      const s = i.get($r),
        o = Sg(r) && "name" in r ? NAl(r.name) : void 0;
      if (!o) {
        s.warn(D(10216, null));
        return;
      }
      e.rename(o);
    }
  }), ER({
    id: "workbench.action.terminal.relaunch",
    title: xt(10257, "Relaunch Active Terminal"),
    run: e => e.relaunch()
  }), k_({
    id: "workbench.action.terminal.split",
    title: jg.split,
    precondition: ft.or(is.processSupported, is.webExtensionContributedProfile),
    keybinding: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Digit5,
      weight: 200,
      mac: {
        primary: dt.CtrlCmd | Xe.Backslash,
        secondary: [dt.WinCtrl | dt.Shift | Xe.Digit5]
      },
      when: is.focus
    },
    icon: yt.splitHorizontal,
    run: async (e, n, i) => {
      const r = Sg(i) ? i : void 0,
        s = n.get(sr),
        o = n.get(kr),
        a = jig(r),
        l = (await e.service.getInstanceHost(a?.location)).activeInstance;
      if (!l) return;
      const c = await Big(l, o.getWorkspace().folders, s, e.configService);
      if (c === void 0) return;
      const u = await e.service.createTerminal({
        location: {
          parentTerminal: l
        },
        config: a?.config,
        cwd: c
      });
      await UXt(u, e);
    }
  }), k_({
    id: "workbench.action.terminal.splitActiveTab",
    title: jg.split,
    f1: !1,
    keybinding: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Digit5,
      mac: {
        primary: dt.CtrlCmd | Xe.Backslash,
        secondary: [dt.WinCtrl | dt.Shift | Xe.Digit5]
      },
      weight: 200,
      when: is.tabsFocus
    },
    run: async (e, n) => {
      const i = hDn(n);
      if (i) {
        const r = [];
        for (const s of i) r.push((async () => {
          await e.service.createTerminal({
            location: {
              parentTerminal: s
            }
          }), await e.groupService.showPanel(!0);
        })());
        await Promise.all(r);
      }
    }
  }), eys({
    id: "workbench.action.terminal.unsplit",
    title: jg.unsplit,
    precondition: jy.terminalAvailable,
    run: async (e, n) => {
      const i = n.groupService.getGroupForInstance(e);
      i && i?.terminalInstances.length > 1 && n.groupService.unsplitInstance(e);
    }
  }), k_({
    id: "workbench.action.terminal.joinActiveTab",
    title: xt(10258, "Join Terminals"),
    precondition: ft.and(jy.terminalAvailable, is.tabsSingularSelection.toNegated()),
    run: async (e, n) => {
      const i = hDn(n);
      i && i.length > 1 && e.groupService.joinInstances(i);
    }
  }), k_({
    id: "workbench.action.terminal.join",
    title: xt(10259, "Join Terminals..."),
    precondition: jy.terminalAvailable,
    run: async (e, n) => {
      const i = n.get(Ul),
        r = n.get($r),
        s = n.get(Pl),
        o = [];
      if (e.groupService.instances.length <= 1) {
        r.warn(D(10217, null));
        return;
      }
      const a = e.groupService.instances.filter(c => c.instanceId !== e.groupService.activeInstance?.instanceId);
      for (const c of a) if (e.groupService.getGroupForInstance(c)?.terminalInstances.length === 1) {
        const h = `$(${RAl(n, c)}): ${c.title}`,
          p = [],
          f = FVe(c);
        f && p.push(f);
        const g = cDn(c, i.getColorTheme().type);
        g && p.push(...g), o.push({
          terminal: c,
          label: h,
          iconClasses: p
        });
      }
      if (o.length === 0) {
        r.warn(D(10218, null));
        return;
      }
      const l = await s.pick(o, {});
      l && e.groupService.joinInstances([l.terminal, e.groupService.activeInstance]);
    }
  }), ER({
    id: "workbench.action.terminal.splitInActiveWorkspace",
    title: xt(10260, "Split Terminal (In Active Workspace)"),
    run: async (e, n) => {
      (await n.service.createTerminal({
        location: {
          parentTerminal: e
        }
      }))?.target !== Jb.Editor && (await n.groupService.showPanel(!0));
    }
  }), UV({
    id: "workbench.action.terminal.selectAll",
    title: xt(10261, "Select All"),
    precondition: jy.terminalAvailable,
    keybinding: [{
      primary: 0,
      mac: {
        primary: dt.CtrlCmd | Xe.KeyA
      },
      weight: 200,
      when: is.focusInAny
    }],
    run: e => e.selectAll()
  }), k_({
    id: "workbench.action.terminal.new",
    title: xt(10262, "Create New Terminal"),
    precondition: ft.or(is.processSupported, is.webExtensionContributedProfile),
    icon: Sig,
    keybinding: {
      primary: dt.CtrlCmd | dt.Shift | Xe.Backquote,
      mac: {
        primary: dt.WinCtrl | dt.Shift | Xe.Backquote
      },
      weight: 200
    },
    run: async (e, n, i) => {
      let r = Sg(i) ? i : void 0;
      const s = n.get(kr),
        o = n.get(sr),
        a = s.getWorkspace().folders;
      if (r && Wte(r) && (r.altKey || r.ctrlKey)) {
        await e.service.createTerminal({
          location: {
            splitActiveTerminal: !0
          }
        });
        return;
      }
      if (e.service.isProcessSupportRegistered) {
        r = !r || Wte(r) ? {} : r;
        let l;
        if (a.length <= 1) l = await e.service.createTerminal(r);else {
          const c = (await CE0(n))?.cwd;
          if (!c) return;
          r.cwd = c, l = await e.service.createTerminal(r);
        }
        e.service.setActiveInstance(l), await UXt(l, e);
      } else e.profileService.contributedProfiles.length > 0 ? o.executeCommand("workbench.action.terminal.newWithProfile") : o.executeCommand("workbench.action.terminal.toggleTerminal");
    }
  });
  async function t(e, n) {
    n && (await e.service.safeDisposeTerminal(n), e.groupService.instances.length > 0 && (await e.groupService.showPanel(!0)));
  }
  k_({
    id: "workbench.action.terminal.kill",
    title: xt(10263, "Kill the Active Terminal Instance"),
    precondition: ft.or(jy.terminalAvailable, is.isOpen),
    icon: PAl,
    run: async e => t(e, e.groupService.activeInstance)
  }), k_({
    id: "workbench.action.terminal.killViewOrEditor",
    title: jg.kill,
    f1: !1,
    precondition: ft.or(jy.terminalAvailable, is.isOpen),
    run: async e => t(e, e.service.activeInstance)
  }), k_({
    id: "workbench.action.terminal.killAll",
    title: xt(10264, "Kill All Terminals"),
    precondition: ft.or(jy.terminalAvailable, is.isOpen),
    icon: yt.trash,
    run: async e => {
      const n = [];
      for (const i of e.service.instances) n.push(e.service.safeDisposeTerminal(i));
      await Promise.all(n);
    }
  }), k_({
    id: "workbench.action.terminal.killEditor",
    title: xt(10265, "Kill the Active Terminal in Editor Area"),
    precondition: jy.terminalAvailable,
    keybinding: {
      primary: dt.CtrlCmd | Xe.KeyW,
      win: {
        primary: dt.CtrlCmd | Xe.F4,
        secondary: [dt.CtrlCmd | Xe.KeyW]
      },
      weight: 200,
      when: ft.and(is.focus, is.editorFocus)
    },
    run: (e, n) => n.get(sr).executeCommand(lye)
  }), k_({
    id: "workbench.action.terminal.killActiveTab",
    title: jg.kill,
    f1: !1,
    precondition: ft.or(jy.terminalAvailable, is.isOpen),
    keybinding: {
      primary: Xe.Delete,
      mac: {
        primary: dt.CtrlCmd | Xe.Backspace,
        secondary: [Xe.Delete]
      },
      weight: 200,
      when: is.tabsFocus
    },
    run: async (e, n) => {
      const i = [];
      for (const r of hDn(n, !0) ?? []) i.push(e.service.safeDisposeTerminal(r));
      await Promise.all(i), e.groupService.focusTabs();
    }
  }), k_({
    id: "workbench.action.terminal.focusHover",
    title: jg.focusHover,
    precondition: ft.or(jy.terminalAvailable, is.isOpen),
    keybinding: {
      primary: Xl(wf, dt.CtrlCmd | Xe.KeyI),
      mac: {
        primary: Xl(ag, dt.CtrlCmd | Xe.KeyI)
      },
      weight: 200,
      when: ft.or(is.tabsFocus, is.focus)
    },
    run: e => e.groupService.focusHover()
  }), ER({
    id: "workbench.action.terminal.clear",
    title: xt(10266, "Clear"),
    precondition: jy.terminalAvailable,
    keybinding: [{
      primary: 0,
      mac: {
        primary: dt.CtrlCmd | Xe.KeyK
      },
      weight: 201,
      when: ft.or(ft.and(is.focus, y4.negate()), ft.and(y4, q4, TJ.isEqualTo("terminal")))
    }],
    run: e => e.clearBuffer()
  }), k_({
    id: "workbench.action.terminal.selectDefaultShell",
    title: xt(10267, "Select Default Profile"),
    run: e => e.service.showProfileQuickPick("setDefault")
  }), k_({
    id: "workbench.action.terminal.openSettings",
    title: xt(10268, "Configure Terminal Settings"),
    precondition: jy.terminalAvailable,
    run: (e, n) => n.get(xy).openSettings({
      jsonEditor: !1,
      query: "@feature:terminal"
    })
  }), ER({
    id: "workbench.action.terminal.setDimensions",
    title: xt(10269, "Set Fixed Dimensions"),
    precondition: jy.terminalAvailable_and_opened,
    run: e => e.setFixedDimensions()
  }), eys({
    id: "workbench.action.terminal.sizeToContentWidth",
    title: jg.toggleSizeToContentWidth,
    precondition: jy.terminalAvailable_and_opened,
    keybinding: {
      primary: dt.Alt | Xe.KeyZ,
      weight: 200,
      when: is.focus
    },
    run: e => e.toggleSizeToContentWidth()
  }), k_({
    id: "workbench.action.terminal.switchTerminal",
    title: xt(10270, "Switch Terminal"),
    precondition: jy.terminalAvailable,
    run: async (e, n, i) => {
      const r = NAl(i);
      if (!r) return;
      if (r === Gig) {
        e.service.refreshActiveGroup();
        return;
      }
      if (r === qig) {
        n.get(fi).updateValue("terminal.integrated.tabs.enabled", !0);
        return;
      }
      const o = /^([0-9]+): /.exec(r);
      if (o) return e.groupService.setActiveGroupByIndex(Number(o[1]) - 1), e.groupService.showPanel(!0);
      const a = e.profileService.availableProfiles,
        l = r.substring(4);
      if (a) {
        const c = a.find(u => u.profileName === l);
        if (c) {
          const u = await e.service.createTerminal({
            config: c
          });
          e.service.setActiveInstance(u);
        } else console.warn(`No profile with name "${l}"`);
      } else console.warn(`Unmatched terminal item: "${r}"`);
    }
  }), ER({
    id: "workbench.action.terminal.addTooltip",
    title: D(10219, null),
    precondition: jy.terminalAvailable,
    f1: !1,
    run: (e, n, i, r) => {
      if (typeof r == "object" && r !== null && "tooltipInfo" in r) {
        const {
          tooltipInfo: s
        } = r;
        e.getContribution(GYt)?.showTooltipHint(s);
      }
    }
  });
}
function kE0(t, e) {
  const n = t.get(uy),
    i = [],
    r = yE0(e);
  if (r && r.length > 0) {
    for (const s of r) {
      const o = n.getInstanceFromId(s.instanceId);
      o && i.push(o);
    }
    if (i.length > 0) return i;
  }
}
function hDn(t, e, n) {
  const i = t.get(pp),
    r = t.get(uy),
    s = t.get(IV),
    o = [],
    a = i.lastFocusedList instanceof Ybs ? i.lastFocusedList : void 0,
    l = a?.getSelection();
  if (s.lastAccessedMenu === "inline-tab" && !l?.length) return s.activeInstance ? [s.activeInstance] : void 0;
  if (!a || !l) return;
  const c = a.getFocus();
  if (c.length === 1 && !l.includes(c[0])) return o.push(r.getInstanceFromIndex(c[0])), o;
  for (const u of l) o.push(r.getInstanceFromIndex(u));
  return o.filter(u => !!u);
}
function wE0(t) {
  return !t || t.trim().length === 0 ? {
    content: D(10220, null),
    severity: ii.Info
  } : null;
}
function jig(t) {
  return Sg(t) && "profileName" in t ? {
    config: t,
    location: t.location
  } : t;
}
function $ig(t) {
  const e = Ttg(t);
  Vig?.dispose(), Vig = Ht(class extends ln {
    constructor() {
      super({
        id: "workbench.action.terminal.newWithProfile",
        title: xt(10271, "Create New Terminal (With Profile)"),
        f1: !0,
        precondition: ft.or(is.processSupported, is.webExtensionContributedProfile),
        metadata: {
          description: "workbench.action.terminal.newWithProfile",
          args: [{
            name: "args",
            schema: {
              type: "object",
              required: ["profileName"],
              properties: {
                profileName: {
                  description: D(10221, null),
                  type: "string",
                  enum: e.values,
                  markdownEnumDescriptions: e.markdownDescriptions
                },
                location: {
                  description: D(10222, null),
                  type: "string",
                  enum: ["view", "editor"],
                  enumDescriptions: [D(10223, null), D(10224, null)]
                }
              }
            }
          }]
        }
      });
    }
    async run(n, i, r) {
      const s = Uig(n),
        o = n.get(kr),
        a = n.get(sr);
      let l, c, u, d;
      if (Sg(i) && i && "profileName" in i) {
        const p = s.profileService.availableProfiles.find(f => f.profileName === i.profileName);
        if (!p) throw new Error(`Could not find terminal profile "${i.profileName}"`);
        if (c = {
          config: p
        }, "location" in i) switch (i.location) {
          case "editor":
            c.location = Jb.Editor;
            break;
          case "view":
            c.location = Jb.Panel;
            break;
        }
      } else Wte(i) || BXd(i) || r0e(i) ? (l = i, c = r ? {
        config: r
      } : void 0) : c = jig(i);
      if (l && (l.altKey || l.ctrlKey)) {
        const p = s.service.activeInstance;
        if (p) {
          await s.service.createTerminal({
            location: {
              parentTerminal: p
            },
            config: c?.config
          });
          return;
        }
      }
      if (o.getWorkspace().folders.length > 1) {
        const p = {
            placeHolder: D(10225, null)
          },
          f = await a.executeCommand(axt, [p]);
        if (!f) return;
        d = f.uri;
      }
      c ? (c.cwd = d, u = await s.service.createTerminal(c)) : u = await s.service.showProfileQuickPick("createInstance", d), u && (s.service.setActiveInstance(u), await UXt(u, s));
    }
  });
}
function CDi(t, e) {
  return t.service.getInstanceFromResource(Wig(e)) || t.service.activeInstance;
}
async function CE0(t, e) {
  const n = t.get(Pl),
    i = t.get(Kp),
    r = t.get(kr),
    s = t.get(ld),
    o = t.get(Dh),
    a = t.get(fi),
    l = t.get(rme),
    c = r.getWorkspace().folders;
  if (!c.length) return;
  const u = await Promise.all(c.map(_ => TE0(_, a, l))),
    d = EE0(u);
  if (d.length === 1) return d[0];
  const h = d.map(_ => {
      const b = _.folder.name,
        y = _.isOverridden ? D(10226, null, i.getUriLabel(_.cwd, {
          relative: !_.isAbsolute
        })) : i.getUriLabel(Dc(_.cwd), {
          relative: !0
        });
      return {
        label: b,
        description: y !== b ? y : void 0,
        pair: _,
        iconClasses: gR(s, o, _.cwd, Ek.ROOT_FOLDER)
      };
    }),
    p = {
      placeHolder: D(10227, null),
      matchOnDescription: !0,
      canPickMany: !1
    },
    f = e || Qs.None;
  return (await n.pick(h, p, f))?.pair;
}
async function TE0(t, e, n) {
  const i = e.getValue("terminal.integrated.cwd", {
    resource: t.uri
  });
  if (!Zo(i) || i.length === 0) return {
    folder: t,
    cwd: t.uri,
    isAbsolute: !1,
    isOverridden: !1
  };
  const r = await n.resolveAsync(t, i);
  return Aj(r) || r.startsWith(dMe.VARIABLE_LHS) ? {
    folder: t,
    isAbsolute: !0,
    isOverridden: !0,
    cwd: st.from({
      ...t.uri,
      path: r
    })
  } : {
    folder: t,
    isAbsolute: !1,
    isOverridden: !0,
    cwd: st.joinPath(t.uri, r)
  };
}
function EE0(t) {
  const e = new Map();
  for (const r of t) {
    const s = r.cwd.toString();
    (!e.get(s) || s === r.folder.uri.toString()) && e.set(s, r);
  }
  const n = new Set(e.values());
  return t.filter(r => n.has(r));
}
async function UXt(t, e) {
  t.target === Jb.Editor ? (await e.editorService.revealActiveEditor(), await t.focusWhenReady(!0)) : await e.groupService.showPanel(!0);
}
async function Hig(t, e, n) {
  let i = n;
  if ((!i || !i?.rename) && (i = CDi(t, n)), i) {
    const r = await e.get(Pl).input({
      value: i.title,
      prompt: D(10228, null)
    });
    r && i.rename(r);
  }
}
function Wig(t) {
  return st.isUri(t) ? t : void 0;
}
function NAl(t) {
  return Zo(t) ? t : void 0;
}