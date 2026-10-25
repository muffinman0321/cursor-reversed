var wiI = class extends ln {
  constructor() {
    super({
      id: dQp,
      title: {
        value: "Test Composer Notification",
        original: "Test Composer Notification"
      },
      category: Zi.Developer,
      f1: !0,
      precondition: ft.or(ch, Sm)
    });
  }
  async run(t) {
    const e = t.get(Pl),
      n = t.get(pTt),
      r = t.get(no).selectedComposerId;
    if (!r) return;
    const s = [{
        label: "MCP Notification",
        value: GT.MCP
      }, {
        label: "Network Access Notification",
        value: GT.NetworkAccess
      }, {
        label: "GitHub Auth Notification",
        value: GT.GitHubAuth
      }, {
        label: "Mode Nudge - Plan (nudge variant)",
        value: "mode_nudge_plan"
      }, {
        label: "Mode Nudge - Debug (nudge variant)",
        value: "mode_nudge_debug"
      }, {
        label: "Mode Control - Plan (control variant)",
        value: "mode_control_plan"
      }, {
        label: "Mode Control - Debug (control variant)",
        value: "mode_control_debug"
      }, {
        label: "Clear Notification",
        value: "clear"
      }],
      o = await e.pick(s.map(a => ({
        label: a.label,
        value: a.value
      })), {
        placeHolder: "Select notification type to test"
      });
    if (o) switch (o.value) {
      case GT.MCP:
        n.showNotification({
          type: GT.MCP,
          composerId: r,
          url: "https://example.com/test-mcp-server",
          mcpInfo: {
            name: "Test MCP Server",
            description: "This is a test MCP notification for development",
            icon: "",
            endpoint: "https://example.com/mcp",
            isFeatured: !1
          },
          priority: Oqe.ACTION
        });
        break;
      case GT.NetworkAccess:
        n.showNotification({
          type: GT.NetworkAccess,
          composerId: r
        });
        break;
      case GT.GitHubAuth:
        n.showNotification({
          type: GT.GitHubAuth,
          composerId: r,
          prUrl: "https://github.com/test/repo/pull/123",
          repository: "test/repo"
        });
        break;
      case "mode_nudge_plan":
        n.showNotification({
          type: GT.ModeNudge,
          composerId: r,
          suggestedMode: "plan",
          variant: "nudge",
          priority: Oqe.INFO
        });
        break;
      case "mode_nudge_debug":
        n.showNotification({
          type: GT.ModeNudge,
          composerId: r,
          suggestedMode: "debug",
          variant: "nudge",
          priority: Oqe.INFO
        });
        break;
      case "mode_control_plan":
        n.showNotification({
          type: GT.ModeNudge,
          composerId: r,
          suggestedMode: "plan",
          variant: "control",
          priority: Oqe.INFO
        });
        break;
      case "mode_control_debug":
        n.showNotification({
          type: GT.ModeNudge,
          composerId: r,
          suggestedMode: "debug",
          variant: "control",
          priority: Oqe.INFO
        });
        break;
      case "clear":
        n.clearNotification();
        break;
    }
  }
};
Ht(wiI);
var xxb = class extends ln {
  constructor() {
    super({
      id: YGt,
      title: {
        value: "Add Files to Chat",
        original: "Add Files to Chat"
      },
      f1: !1
    });
  }
  async run(t, e, n, ...i) {
    const r = t.get(Vr),
      s = t.get(no),
      o = t.get(ep),
      a = t.get(Xb),
      l = t.get(mr),
      c = t.get(wa),
      u = t.get(pp),
      d = t.get(xR),
      h = t.get(ld),
      p = t.get(Dh),
      f = n?.useExactResource && st.isUri(e) ? [e] : iut(e, u, l, c, d),
      g = t.get(NE),
      _ = t.get(ES),
      b = s.selectedComposerId;
    if (f.length) {
      if (_.info("[composer] resources", f), !b) {
        _.error("[composer] no selected composer id");
        return;
      }
      const y = s.getHandleIfLoaded(b);
      if (!y) {
        _.error("[composer] selected composer not loaded");
        return;
      }
      const S = s.getComposerData(y)?.context?.fileSelections ?? [],
        k = f.filter(N => S.find(O => st.revive(O.uri).toString() === st.revive(N).toString()) === void 0).filter(N => !g.shouldBlockUriFromReading(N)),
        w = [],
        T = [],
        I = [],
        A = [],
        P = t.get(kr);
      for (const N of k) {
        const O = P.asRelativePath(N);
        try {
          if ((await r.resolve(N, {
            resolveMetadata: !1
          })).isDirectory) {
            if (O) {
              const j = O.startsWith("/") ? O : `/${O}`;
              T.push({
                relativePath: j
              });
              const $ = Yu(N.fsPath);
              A.push({
                display: `@${$}`,
                text: `@${O}`,
                mentionName: $,
                typeaheadType: "folder",
                storedKey: `folder:${j}`
              });
            }
          } else {
            const j = xi(),
              $ = Yu(N.fsPath);
            w.push({
              uri: N,
              uuid: j
            });
            const H = gR(h, p, N);
            I.push({
              display: `@${$}`,
              text: `@${O}`,
              mentionName: $,
              typeaheadType: "file",
              uuid: j,
              storedKey: `file:${N.toString()}`,
              metadata: {
                iconClasses: H
              }
            });
          }
        } catch {
          const U = xi(),
            j = Yu(N.fsPath);
          w.push({
            uri: N,
            uuid: U
          });
          const $ = gR(h, p, N);
          I.push({
            display: `@${j}`,
            text: `@${O}`,
            mentionName: j,
            typeaheadType: "file",
            uuid: U,
            storedKey: `file:${N.toString()}`,
            metadata: {
              iconClasses: $
            }
          });
        }
      }
      w.length && s.updateComposerDataSetStore(y, N => N("context", "fileSelections", O => [...O, ...w])), T.length && s.updateComposerDataSetStore(y, N => N("context", "folderSelections", (O = []) => [...O, ...T]));
      const M = [...I, ...A];
      if (M.length > 0) {
        const N = y ? s.getComposerData(y) : void 0;
        if (N) {
          const O = N.text || "",
            U = N.richText,
            j = WFe(U, M),
            $ = M.map(W => W.text).join(" "),
            H = O + (O && !O.endsWith(" ") ? " " : "") + $;
          s.updateComposerData(y, {
            text: H,
            richText: j
          }), a.fireShouldForceText({
            composerId: b
          });
        }
      }
      (w.length || T.length) && o.handleOpenComposer(b);
    }
  }
};
Ae([la(YGt)], xxb.prototype, "run", null), Ht(xxb);
var Axb = class extends ln {
  constructor() {
    super({
      id: Wki,
      title: {
        value: "Add Files to New Chat",
        original: "Add Files to New Chat"
      },
      f1: !1
    });
  }
  async run(t, e, ...n) {
    const i = t.get(sr);
    await t.get(ep).createComposer({
      openInNewTab: !0
    }), i.executeCommand(YGt, e);
  }
};
Ae([la(Wki)], Axb.prototype, "run", null), Ht(Axb);
var CiI = La ? dt.CtrlCmd | dt.Shift | Xe.KeyY : dt.CtrlCmd | Xe.KeyY,
  TiI = class extends ln {
    constructor() {
      super({
        id: QGt,
        title: {
          value: "Focus Chat Followup",
          original: "Focus Chat Followup"
        },
        f1: !0,
        keybinding: {
          primary: CiI,
          weight: 410
        }
      });
    }
    async run(t, ...e) {
      const n = t.get(ep),
        i = t.get(no);
      let r = i.resolveComposerIdToSelected(i.selectedComposerId);
      const s = i.allComposersData.allComposers;
      if (s.find(l => l.composerId === r)?.isWorktree === !0) {
        const l = s.find(c => c.isWorktree !== !0);
        if (l) r = l.composerId;else {
          const c = await n.createComposer();
          if (c?.composerId) r = c.composerId;else return;
        }
      }
      const a = i.getHandleIfLoaded(r);
      a && i.updateComposerData(a, {
        editingBubbleId: void 0,
        selectedBubbleId: void 0
      }), n.handleOpenComposer(r, {
        insertSelection: !0,
        focusMainInputBox: !0
      });
    }
  };
Ht(TiI);
async function Rxb({
  accessor: t,
  direction: e,
  selectComposer: n,
  listenerState: i
}) {
  const r = t.get(FM),
    s = t.get(UIt),
    o = t.get(Dr),
    a = t.get(Td),
    l = dVt.agentNavigationMode.bindTo(o);
  if (!a.isVisible("workbench.parts.unifiedsidebar")) {
    if (s.isInNavigationMode()) {
      s.exitNavigationMode(), l.set(!1);
      const u = al();
      i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null);
    }
    await n(r);
    return;
  }
  if (!s.isInNavigationMode()) {
    s.enterNavigationMode(), l.set(!0);
    const u = al();
    i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null), i.keyUpListener = d => {
      !d.ctrlKey && !d.metaKey && (s.fireDidFinalizeNavigation(), s.exitNavigationMode(), l.set(!1), i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null));
    }, u.addEventListener("keyup", i.keyUpListener), i.blurListener = () => {
      s.exitNavigationMode(), l.set(!1), i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null);
    }, u.addEventListener("blur", i.blurListener, {
      once: !0
    });
  }
  s.fireDidNavigateAgents({
    direction: e,
    quickNavigate: !0
  });
}
var sXs = class pfy extends ln {
  constructor() {
    super({
      id: i8a,
      title: {
        value: "Select Previous Chat",
        original: "Select Previous Chat"
      },
      f1: !0,
      keybinding: {
        primary: dt.Alt | dt.CtrlCmd | Xe.LeftArrow,
        weight: 410,
        when: ft.and(ft.or(ft.has("composerFocused"), ft.has("agentsPaneFocused")), ui.editorTextFocus.negate())
      }
    });
  }
  async run(e, ...n) {
    await Rxb({
      accessor: e,
      direction: "up",
      selectComposer: i => i.selectPrevComposer(),
      listenerState: pfy
    });
  }
};
sXs.keyUpListener = null, sXs.blurListener = null, Ae([la(i8a)], sXs.prototype, "run", null);
var EiI = sXs,
  oXs = class mfy extends ln {
    constructor() {
      super({
        id: r8a,
        title: {
          value: "Select Next Chat",
          original: "Select Next Chat"
        },
        f1: !0,
        keybinding: {
          primary: dt.Alt | dt.CtrlCmd | Xe.RightArrow,
          weight: 410,
          when: ft.and(ft.or(ft.has("composerFocused"), ft.has("agentsPaneFocused")), ui.editorTextFocus.negate())
        }
      });
    }
    async run(e, ...n) {
      await Rxb({
        accessor: e,
        direction: "down",
        selectComposer: i => i.selectNextComposer(),
        listenerState: mfy
      });
    }
  };
oXs.keyUpListener = null, oXs.blurListener = null, Ae([la(r8a)], oXs.prototype, "run", null);
var IiI = oXs;
Ht(EiI), Ht(IiI);
var xiI = class extends ln {
    constructor() {
      super({
        id: KXp,
        title: {
          value: "Select Previous SubComposer Tab",
          original: "Select Previous SubComposer Tab"
        },
        f1: !1,
        keybinding: {
          primary: dt.Alt | dt.CtrlCmd | Xe.LeftArrow,
          weight: 200,
          when: ft.has("composerFocused")
        }
      });
    }
    async run(t) {
      const e = t.get(Xb),
        i = t.get(no).selectedComposerId;
      i && e.fireDidRequestSwitchSubComposerTab({
        composerId: i,
        direction: "previous"
      });
    }
  },
  AiI = class extends ln {
    constructor() {
      super({
        id: YXp,
        title: {
          value: "Select Next SubComposer Tab",
          original: "Select Next SubComposer Tab"
        },
        f1: !1,
        keybinding: {
          primary: dt.Alt | dt.CtrlCmd | Xe.RightArrow,
          weight: 200,
          when: ft.has("composerFocused")
        }
      });
    }
    async run(t) {
      const e = t.get(Xb),
        i = t.get(no).selectedComposerId;
      i && e.fireDidRequestSwitchSubComposerTab({
        composerId: i,
        direction: "next"
      });
    }
  };
Ht(xiI), Ht(AiI);
var Pxb = class extends ln {
  constructor() {
    super({
      id: hot,
      title: {
        value: "New Chat with Selections",
        original: "New Chat with Selections"
      },
      f1: !1
    });
  }
  async run(t, e, ...n) {
    const i = t.get(ep),
      r = t.get(gle),
      s = t.get(no),
      o = t.get(iMe);
    let a = [];
    if (e.codeSelections && e.codeSelections.length > 0) a = e.codeSelections;else if (e.locationLinks && e.locationLinks.length > 0) {
      const c = t.get(ZIb),
        u = t.get(kr),
        d = t.get(Xu).getFocusedCodeEditor(),
        h = d?.getModel();
      if (!h) return;
      a = (await Promise.all(e.locationLinks.map(async p => {
        const {
            range: f,
            uri: g,
            originSelectionRange: _,
            targetSelectionRange: b
          } = p,
          y = e.positionOverride ?? d?.getPosition();
        if (!y) return;
        const k = new Al().token,
          w = await c.getSymbolContextForSymbolAtThisPositionProto({
            symbol: {
              uri: g,
              position: y
            },
            ctxtInfo: {
              getRawText: !0
            },
            model: h,
            cancellationOptions: {
              token: k,
              timeout: 5e3
            }
          }),
          [T] = w?.definitions ?? [];
        if (!T || !T.symbol) return;
        const I = u.resolveRelativePath(T.relativeWorkspacePath),
          A = T.symbol.range;
        if (!A) return;
        let P;
        try {
          const M = s.resolveComposerIdToSelected(s.selectedComposerId),
            N = s.getHandleIfLoaded(M),
            O = N ? s.getComposerData(N) : void 0;
          P = await o.createModelReference(I, O, !0);
          const U = P.object,
            j = {
              startLineNumber: A.startLineNumber,
              startColumn: 1,
              endLineNumber: A.endLineNumber,
              endColumn: A.endColumn
            },
            $ = U.textEditorModel.getValueInRange(j),
            W = `\`\`\`${U.getLanguageId()}
${$}
\`\`\``,
            z = {
              selectionStartLineNumber: A.startLineNumber,
              selectionStartColumn: A.startColumn,
              positionLineNumber: A.endLineNumber,
              positionColumn: A.endColumn
            };
          return {
            uri: I,
            range: z,
            text: W,
            rawText: $
          };
        } finally {
          P?.dispose();
        }
      }))).filter(Ym);
    } else return;
    const l = s.resolveComposerIdToSelected(s.selectedComposerId);
    i.handleOpenComposer(l), i.addCodeSelectionsWithInlineMentionsBatch(l, a, "editor");
  }
};
Ae([la(hot)], Pxb.prototype, "run", null), Ht(Pxb);
var Mxb = class extends ln {
  constructor() {
    super({
      id: qki,
      title: {
        value: "New Chat with Selections",
        original: "New Chat with Selections"
      },
      f1: !1
    });
  }
  async run(t, e, ...n) {
    const i = t.get(sr);
    await t.get(ep).createComposer({
      openInNewTab: !0
    }), await i.executeCommand(hot, e);
  }
};
Ae([la(qki)], Mxb.prototype, "run", null), Ht(Mxb);
var Dxb = class extends ln {
  constructor() {
    super({
      id: Vki,
      title: {
        value: "Cancel Chat",
        original: "Cancel Chat"
      },
      f1: !1
    });
  }
  run(t, e, ...n) {
    t.get(ep).cancelChat(e);
  }
};
Ae([la(Vki)], Dxb.prototype, "run", null), Ht(Dxb);
var Nxb = class extends ln {
  constructor() {
    super({
      id: Gki,
      title: {
        value: "Open Chat",
        original: "Open Chat"
      },
      f1: !1,
      keybinding: {
        primary: mQp,
        weight: 500,
        when: ft.not(BA.key)
      }
    });
  }
  async run(t, e) {
    t.get(sr).executeCommand(KGt, void 0, e);
  }
};
Ae([la(Gki)], Nxb.prototype, "run", null);
var Lxb = class extends ln {
  constructor() {
    super({
      id: t8a,
      title: {
        value: "Open Chat",
        original: "Open Chat"
      },
      f1: !0,
      keybinding: {
        primary: fQp,
        weight: 1600
      }
    });
  }
  async run(t, e) {
    t.get(sr).executeCommand(KGt, void 0, e);
  }
};
Ae([la(t8a)], Lxb.prototype, "run", null);
var Oxb = class extends ln {
  constructor() {
    super({
      id: Q2e,
      title: {
        value: "Open New Agent Chat",
        original: "Open New Agent Chat"
      },
      f1: !0,
      keybinding: {
        primary: gQp,
        secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyI],
        weight: 1600
      }
    });
  }
  async run(t, e = {}, ...n) {
    if (t.get(cs).isGlass) {
      await t.get(sr).executeCommand("glass.newAgent");
      return;
    }
    const r = t.get(ep),
      s = t.get(Uy),
      o = t.get(FM),
      a = t.get(no),
      l = t.get(Xb),
      c = t.get(hk),
      u = s.getDefaultLocation(),
      d = a.selectedComposerId,
      h = s.isFocused(d),
      p = a.getHandleIfLoaded(d),
      f = p ? o.isComposerEmpty(p) : !1,
      g = c.getComposerUnifiedMode(d),
      _ = s.getComposerLocation(d);
    if (!s.wasRecentlyShown(d) && h && f && g === "agent" && _ === "pane") {
      s.hideAndBlur(d);
      return;
    }
    const S = a.allComposersData.allComposers.find(w => {
      if (w.isWorktree || c.getComposerUnifiedMode(w.composerId) !== "agent" || s.getComposerLocation(w.composerId) !== u) return !1;
      const I = a.getHandleIfLoaded(w.composerId);
      return I ? o.isComposerEmpty(I) : !1;
    });
    if (S) {
      await r.openComposer(S.composerId, {
        view: u,
        insertSelection: !0,
        focusMainInputBox: !0
      }), l.fireShouldForceText({
        composerId: S.composerId
      });
      return;
    }
    const k = await r.createComposer({
      unifiedMode: "agent",
      openInNewTab: !0,
      insertSelection: !0,
      view: u
    });
    k?.composerId && (l.fireShouldForceText({
      composerId: k.composerId
    }), await s.showAndFocus(k.composerId, {
      focusMainInputBox: !0
    }));
  }
};
Ae([la(Q2e)], Oxb.prototype, "run", null), Ht(Nxb);
var Fxb = class ffy extends ln {
  constructor() {
    super({
      id: ffy.ID,
      title: {
        value: "Open Browser",
        original: "Open Browser"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(sr),
      i = e.get(Td),
      r = e.get(QS),
      s = e.get(mr);
    i.isVisible("workbench.parts.editor", Ut) || i.setPartHidden(!1, "workbench.parts.editor", Ut);
    const o = r.getLastInteractedViewId();
    if (o) {
      for (const a of s.editors) if (a instanceof AS && a.browserId === o) {
        await s.openEditor(a);
        return;
      }
    }
    for (const a of s.editors) if (a instanceof AS) {
      await s.openEditor(a);
      return;
    }
    await n.executeCommand("workbench.action.openBrowserEditor");
  }
};
Fxb.ID = "composer.openBrowserTab";
var RiI = Fxb;
Ht(RiI), Ht(Lxb), Ht(Oxb);
var Bxb = class extends ln {
  constructor() {
    super({
      id: bfn,
      title: {
        value: "Create New Composer",
        original: "Create New Composer"
      }
    });
  }
  async run(t, e, ...n) {
    await t.get(ep).createComposer(e);
  }
};
Ae([la(bfn)], Bxb.prototype, "run", null);
var Uxb = class extends ln {
  constructor() {
    super({
      id: yfn,
      title: {
        value: "New Chat",
        original: "New Chat"
      },
      f1: !0,
      icon: yt.brush
    });
  }
  async run(t, e, ...n) {
    const i = t.get(E$),
      r = t.get(wa),
      s = t.get(zle);
    let o, a;
    pMr(e) ? (a = r.getGroup(e.groupId), a || (a = s.getChatEditorGroupById(e.groupId))) : (o = e, a = o?.targetGroup);
    const l = o?.view === "pane" || o?.view === "bar";
    if (!a && !l) {
      const h = r.activeGroup;
      h?.activeEditor?.typeId === iF && (a = h);
    }
    const c = o?.source ?? "keyboard_shortcut",
      u = t.get(Nl),
      d = c === "keyboard_shortcut" ? u.lookupKeybinding(yfn)?.getLabel() ?? void 0 : void 0;
    await i.createNewComposer({
      openInNewTab: !1,
      targetGroup: l ? void 0 : a,
      source: c,
      keybinding: d
    });
  }
};
Ae([la(yfn)], Uxb.prototype, "run", null);
var jxb = class extends ln {
  constructor() {
    const t = ft.or(ft.has("composerFocused"), ft.regex("focusedView", new RegExp(`^${pD}`)), ft.equals("activeEditor", DJt), ft.has("agentsPaneFocused")),
      e = ft.and(t, ft.not("editorTextFocus"), ft.not("filesExplorerFocus"), ft.not("explorerViewletFocus"));
    super({
      id: Z_e,
      title: {
        value: "New Chat Tab",
        original: "New Chat Tab"
      },
      f1: !0,
      icon: yt.add,
      keybinding: [{
        primary: dt.CtrlCmd | Xe.KeyT,
        weight: 600,
        when: t
      }, {
        primary: dt.CtrlCmd | Xe.KeyN,
        weight: 600,
        when: e
      }]
    });
  }
  async run(t, e) {
    const n = t.get(E$),
      i = t.get(wa),
      r = t.get(zle),
      s = t.get(Nl),
      o = t.get(Dr),
      a = t.get(Uy);
    let l, c;
    if (pMr(e)) c = i.getGroup(e.groupId), c || (c = r.getChatEditorGroupById(e.groupId));else if (st.isUri(e)) {
      const p = t.get(mr).findEditors(e)[0],
        f = e.scheme === Mt.composer ? a.getComposerLocation(e.path) : void 0;
      p ? (l = {
        ...l,
        source: "composer_header"
      }, c = i.getGroup(p.groupId) ?? r.getChatEditorGroupById(p.groupId)) : (f === "pane" || f === "bar") && (l = {
        ...l,
        view: "pane"
      });
    } else l = e, c = l?.targetGroup;
    const u = l?.view === "pane" || l?.view === "bar";
    let d = l?.source,
      h;
    if (d || (d = "keyboard_shortcut", h = s.lookupKeybinding(Z_e)?.getLabel() ?? void 0), !c && !u) {
      const p = o.getContextKeyValue("focusedView"),
        f = o.getContextKeyValue("view"),
        g = typeof f == "string" && f.startsWith(pD),
        _ = typeof p == "string" && p.startsWith(pD) || g,
        b = o.getContextKeyValue("editorTextFocus") === !0,
        y = i.activeGroup,
        k = y?.activeEditor?.typeId === iF && (b || !_);
      g ? l = {
        ...l,
        view: "pane"
      } : k ? (l = {
        ...l,
        view: "editor"
      }, c = y) : l = {
        ...l,
        view: "pane"
      };
    }
    await n.createNewComposer({
      openInNewTab: !0,
      targetGroup: c,
      source: d,
      keybinding: h
    });
  }
};
Ae([la(Z_e)], jxb.prototype, "run", null);
var $xb = class extends ln {
  constructor() {
    super({
      id: b8a,
      title: {
        value: "Close All Tabs",
        original: "Close All Tabs"
      },
      menu: {
        id: Nt.ViewTitle,
        group: "0_chatManage",
        when: ft.regex("view", new RegExp(`^${pD}`)),
        order: 3
      },
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(ep),
      n = t.get(no),
      i = n.selectedComposerId,
      r = n.selectedComposerIds.filter(s => s !== i);
    for (const s of r) await e.closeComposer(s);
    await e.createComposer({
      openInNewTab: !1
    });
  }
};
Ae([la(b8a)], $xb.prototype, "run", null);
function PiI(t, e) {
  let n, i, r;
  for (const s of e) if (s != null) {
    if (st.isUri(s)) {
      s.scheme === Mt.composer && (n = s.path);
      continue;
    }
    if (typeof s == "string") {
      i = s;
      continue;
    }
    if (typeof s == "object") {
      const o = s;
      typeof o.composerId == "string" && (n = o.composerId), typeof o.bubbleId == "string" && (i = o.bubbleId), typeof o.targetGroupId == "number" && (r = o.targetGroupId), typeof o.groupId == "number" && (r = o.groupId);
    }
  }
  return {
    sourceComposerId: n ?? t.selectedComposerId,
    bubbleId: i,
    preferredTargetGroupId: r
  };
}
var Hxb = class extends ln {
  constructor() {
    super({
      id: mEn,
      title: {
        value: "Fork Chat",
        original: "Fork Chat"
      },
      category: Zi.Cursor,
      f1: !0
    });
  }
  async run(t, ...e) {
    const n = t.get(ep),
      i = t.get(no),
      r = t.get(Zr),
      s = t.get(FM),
      o = t.get(Uy),
      a = t.get(wa),
      l = t.get(zle),
      c = t.get(mr),
      u = t.get(Ni),
      d = t.get($r),
      h = t.get(ES),
      {
        sourceComposerId: p,
        bubbleId: f,
        preferredTargetGroupId: g
      } = PiI(i, e);
    if (!p) return;
    if (i.allComposersData.allComposers.find($ => $.composerId === p)?.createdFromBackgroundAgent?.bcId) {
      d.info("Fork is not available for Cloud Agent chats.");
      return;
    }
    const b = i.getHandleIfLoaded(p);
    if (!b) return;
    const y = i.getComposerData(b);
    if (!y) return;
    if (f) try {
      if (y.fullConversationHeadersOnly.length > 0) {
        const $ = y.fullConversationHeadersOnly[0].bubbleId;
        await i.loadConversationFromBubble(b, $);
      }
    } catch ($) {
      h.error("Error loading conversation prefix for fork:", $);
    }
    const S = i.getComposerData(b);
    if (!S) {
      h.error("Could not get updated composer data after loading messages");
      return;
    }
    let k = [...S.fullConversationHeadersOnly],
      w = {
        ...S.conversationMap
      },
      T = S.conversationState;
    if (f && f !== k[k.length - 1]?.bubbleId) {
      const $ = k.findIndex(H => H.bubbleId === f);
      if ($ !== -1) {
        if (k = k.slice(0, $ + 1), $ + 1 < S.fullConversationHeadersOnly.length) {
          const W = S.fullConversationHeadersOnly[$ + 1];
          W.type === qr.AI && k.push(W);
        }
        const H = {};
        k.forEach(W => {
          w[W.bubbleId] && (H[W.bubbleId] = w[W.bubbleId]);
        }), w = H;
      }
    }
    const I = uRg({
      allHeaders: S.fullConversationHeadersOnly,
      retainedHeaders: k,
      retainedConversationMap: w,
      sourceConversationMap: S.conversationMap,
      topLevelConversationState: T,
      forkBubbleId: f
    });
    T = I.conversationState, !KMe(T) && k.some($ => $.type === qr.AI) && u.warn("[composer] Duplicate chat retained transcript history without checkpoint-backed conversationState", {
      sourceComposerId: S.composerId,
      forkBubbleId: f ?? "latest",
      retainedMessageCount: k.length,
      resolutionSource: I.source
    });
    const A = new Set(i.allComposersData.allComposers.map($ => $.name).filter($ => !!$)),
      P = gs0(S.name, A);
    r.trackEvent("composer.duplicate_tab");
    const M = {
        ...S,
        fullConversationHeadersOnly: k,
        conversationMap: w,
        conversationState: T
      },
      N = xi(),
      O = await s.deepCloneComposer(M, N);
    O.name = P, O.createdAt = Date.now(), O.lastUpdatedAt = Date.now();
    const U = o.getComposerLocation(S.composerId);
    let j;
    if (g !== void 0 && (j = a.getGroup(g) ?? l.getChatEditorGroupById(g)), U === "editor") {
      const $ = c.findEditors(Ang(S.composerId)).find(({
        editor: H
      }) => H.typeId === iF);
      if (!j && $ && (j = a.getGroup($.groupId) ?? l.getChatEditorGroupById($.groupId)), !j) {
        const H = a.activeGroup;
        H?.activeEditor?.typeId === iF && (j = H);
      }
    }
    await n.createComposer({
      openInNewTab: !0,
      partialState: O,
      targetGroup: j,
      view: j !== void 0 || U === "editor" ? "editor" : void 0
    });
  }
};
Ae([la(mEn)], Hxb.prototype, "run", null);
function MiI(t, e) {
  if (typeof e == "string") return e;
  if (st.isUri(e) && e.scheme === Mt.composer) return e.path;
  const n = t.activeEditor;
  if (n instanceof jk) return n.resource.path;
}
var Wxb = class extends ln {
  constructor() {
    super({
      id: rXr,
      title: {
        value: "Rename Chat",
        original: "Rename Chat"
      },
      category: Zi.Cursor,
      f1: !1
    });
  }
  async run(t, e) {
    const n = t.get(mr),
      i = t.get(Pl),
      r = t.get(no),
      s = t.get(ep),
      o = t.get(XS),
      a = t.get($r),
      l = MiI(n, e);
    if (!l) {
      a.warn("No chat tab selected to rename.");
      return;
    }
    const c = r.allComposersData.allComposers.find(g => g.composerId === l),
      u = r.getComposerDataIfLoaded(l),
      d = c?.name ?? u?.name ?? "",
      h = c?.createdFromBackgroundAgent?.bcId ?? u?.createdFromBackgroundAgent?.bcId,
      f = ((await i.input({
        prompt: "Enter new chat name",
        placeHolder: "Chat name",
        value: d,
        ignoreFocusLost: !0
      })) ?? "").trim();
    if (!(!f || f === d)) {
      if (h) {
        await o.renameBackgroundComposer(h, f);
        return;
      }
      await s.renameComposer(l, f);
    }
  }
};
Ae([la(rXr)], Wxb.prototype, "run", null);
var Gxb = class extends ln {
  constructor() {
    super({
      id: Jne,
      title: {
        value: J7a,
        original: J7a
      },
      f1: !0,
      icon: yt.historyTwo,
      menu: {
        id: Nt.ViewTitle,
        group: lKi,
        order: 2,
        when: ft.and(ft.regex("view", new RegExp(`^${pD}`)), Hil)
      },
      keybinding: {
        primary: dt.CtrlCmd | dt.Alt | Xe.Quote,
        weight: 500
      }
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no),
      r = t.get(Dr),
      s = t.get($r);
    let a = typeof e == "string" ? e : void 0;
    if (!a) {
      const l = r.getContextKeyValue("view");
      if (l) {
        const c = l.match(new RegExp(`^${pD}\\.(.+)$`));
        c && (a = c[1]);
      }
    }
    if (a || (a = i.selectedComposerId), a) {
      const l = await i.getComposerHandleById(a);
      l && n.showComposerHistory(l);
    } else s.info("No active composer found. Start a new chat to view history.");
  }
};
Ae([la(Jne)], Gxb.prototype, "run", null);
var qxb = class extends ln {
  constructor() {
    super({
      id: XGt,
      title: {
        value: e8a,
        original: e8a
      },
      f1: !0,
      icon: yt.historyTwo
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no),
      r = t.get(mr);
    let s = e;
    if (!s) {
      const o = r.activeEditor;
      if (o instanceof jk) s = o.composerId;else if (o instanceof pC) {
        const a = [];
        o.primary instanceof jk && a.push(o.primary.composerId), o.secondary instanceof jk && a.push(o.secondary.composerId), a.length === 1 ? s = a[0] : a.length > 1 && (s = i.getLastFocusedComposerIds().find(c => a.includes(c)) ?? a[0]);
      }
    }
    if (typeof s == "object" && "path" in s && (s = s.path), s || (s = i.selectedComposerId), s) {
      const o = await i.getComposerHandleById(s);
      o && n.showComposerHistoryEditor(o);
    }
  }
};
Ae([la(XGt)], qxb.prototype, "run", null);
var aXs = class gfy extends ln {
  constructor() {
    super({
      id: gfy.ID,
      title: {
        value: "Open Tab as Editor",
        original: "Open Tab as Editor"
      },
      f1: !0,
      icon: yt.screenFull,
      menu: {
        id: Nt.ViewTitle,
        group: "0_composer",
        order: -1,
        when: ft.regex("view", new RegExp(`^${pD}`))
      }
    });
  }
  async run(e, n) {
    const i = e.get(ep),
      r = e.get(no),
      s = e.get(Zr),
      o = e.get(Uy);
    let a = (typeof n == "string" ? n : void 0) ?? r.selectedComposerId;
    if (o.getComposerLocation(a) === "editor") {
      const c = r.selectedComposerIds.find(u => o.getComposerLocation(u) === "pane");
      c && (a = c);
    }
    i.handleOpenComposerEditor(a, {
      createNewIfEmptyPane: !0
    }), s.trackEvent("composer.open_as_editor");
  }
};
aXs.ID = QYr, Ae([la(aXs.ID)], aXs.prototype, "run", null);
var EGc = aXs;
function DiI(t, e) {
  let n = "";
  t.title && (n += `**${t.title}**

`);
  for (const i of t.questions) {
    if (n += `> **${i.prompt}**
`, i.options.length > 0) {
      const s = e?.answers.find(a => a.questionId === i.id),
        o = new Set(s?.selectedOptionIds ?? []);
      for (const a of i.options) {
        const l = o.has(a.id) ? " \u2714" : "";
        n += `> - ${a.label}${l}
`;
      }
    }
    const r = e?.answers.find(s => s.questionId === i.id);
    r?.freeformText && (n += `>
> Answer: ${r.freeformText}
`), n += `
`;
  }
  return n;
}