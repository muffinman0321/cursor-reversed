var Xmm = class extends vt {
  constructor() {
    super({
      id: qkt,
      title: {
        value: "Add Files to Chat",
        original: "Add Files to Chat"
      },
      f1: !1
    });
  }
  async run(e, t, n, ...i) {
    const r = e.get(Mi),
      s = e.get(Qs),
      o = e.get(Hh),
      a = e.get(Qy),
      c = e.get(hn),
      l = e.get(ys),
      u = e.get(fu),
      h = e.get(tk),
      p = e.get(yc),
      g = e.get(gc),
      f = n?.useExactResource && Ae.isUri(t) ? [t] : LWe(t, u, c, l, h),
      v = e.get(iP),
      b = e.get(gb),
      y = s.selectedComposerId;
    if (f.length) {
      if (b.info("[composer] resources", f), !y) {
        b.error("[composer] no selected composer id");
        return;
      }
      const w = s.getHandleIfLoaded(y);
      if (!w) {
        b.error("[composer] selected composer not loaded");
        return;
      }
      const E = s.getComposerData(w)?.context?.fileSelections ?? [],
        x = f.filter(H => E.find(B => Ae.revive(B.uri).toString() === Ae.revive(H).toString()) === void 0).filter(H => !v.shouldBlockUriFromReading(H)),
        A = [],
        M = [],
        D = [],
        L = [],
        O = e.get(ei);
      for (const H of x) {
        const B = O.asRelativePath(H);
        try {
          if ((await r.resolve(H, {
            resolveMetadata: !1
          })).isDirectory) {
            if (B) {
              const j = B.startsWith("/") ? B : `/${B}`;
              M.push({
                relativePath: j
              });
              const q = du(H.fsPath);
              L.push({
                display: `@${q}`,
                text: `@${B}`,
                mentionName: q,
                typeaheadType: "folder",
                storedKey: `folder:${j}`
              });
            }
          } else {
            const j = zn(),
              q = du(H.fsPath);
            A.push({
              uri: H,
              uuid: j
            });
            const z = w1(p, g, H);
            D.push({
              display: `@${q}`,
              text: `@${B}`,
              mentionName: q,
              typeaheadType: "file",
              uuid: j,
              storedKey: `file:${H.toString()}`,
              metadata: {
                iconClasses: z
              }
            });
          }
        } catch {
          const G = zn(),
            j = du(H.fsPath);
          A.push({
            uri: H,
            uuid: G
          });
          const q = w1(p, g, H);
          D.push({
            display: `@${j}`,
            text: `@${B}`,
            mentionName: j,
            typeaheadType: "file",
            uuid: G,
            storedKey: `file:${H.toString()}`,
            metadata: {
              iconClasses: q
            }
          });
        }
      }
      A.length && s.updateComposerDataSetStore(w, H => H("context", "fileSelections", B => [...B, ...A])), M.length && s.updateComposerDataSetStore(w, H => H("context", "folderSelections", (B = []) => [...B, ...M]));
      const F = [...D, ...L];
      if (F.length > 0) {
        const H = w ? s.getComposerData(w) : void 0;
        if (H) {
          const B = H.text || "",
            G = H.richText,
            j = ETe(G, F),
            q = F.map(Y => Y.text).join(" "),
            z = B + (B && !B.endsWith(" ") ? " " : "") + q;
          s.updateComposerData(w, {
            text: z,
            richText: j
          }), a.fireShouldForceText({
            composerId: y
          });
        }
      }
      (A.length || M.length) && o.handleOpenComposer(y);
    }
  }
};
re([Zs(qkt)], Xmm.prototype, "run", null), Ye(Xmm);
var Zmm = class extends vt {
  constructor() {
    super({
      id: sLn,
      title: {
        value: "Add Files to New Chat",
        original: "Add Files to New Chat"
      },
      f1: !1
    });
  }
  async run(e, t, ...n) {
    const i = e.get(Wn);
    await e.get(Hh).createComposer({
      openInNewTab: !0
    }), i.executeCommand(qkt, t);
  }
};
re([Zs(sLn)], Zmm.prototype, "run", null), Ye(Zmm);
var xNS = Ho ? Me.CtrlCmd | Me.Shift | ve.KeyY : Me.CtrlCmd | ve.KeyY,
  ANS = class extends vt {
    constructor() {
      super({
        id: Kkt,
        title: {
          value: "Focus Chat Followup",
          original: "Focus Chat Followup"
        },
        f1: !0,
        keybinding: {
          primary: xNS,
          weight: 410
        }
      });
    }
    async run(e, ...t) {
      const n = e.get(Hh),
        i = e.get(Qs);
      let r = i.resolveComposerIdToSelected(i.selectedComposerId);
      const s = i.allComposersData.allComposers;
      if (s.find(c => c.composerId === r)?.isWorktree === !0) {
        const c = s.find(l => l.isWorktree !== !0);
        if (c) r = c.composerId;else {
          const l = await n.createComposer();
          if (l?.composerId) r = l.composerId;else return;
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
Ye(ANS);
async function Qmm({
  accessor: e,
  direction: t,
  selectComposer: n,
  listenerState: i
}) {
  const r = e.get(HR),
    s = e.get(rEt),
    o = e.get(Tn),
    a = e.get(Vc),
    c = iNe.agentNavigationMode.bindTo(o);
  if (!a.isVisible("workbench.parts.unifiedsidebar")) {
    if (s.isInNavigationMode()) {
      s.exitNavigationMode(), c.set(!1);
      const u = ua();
      i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null);
    }
    await n(r);
    return;
  }
  if (!s.isInNavigationMode()) {
    s.enterNavigationMode(), c.set(!0);
    const u = ua();
    i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null), i.keyUpListener = h => {
      !h.ctrlKey && !h.metaKey && (s.fireDidFinalizeNavigation(), s.exitNavigationMode(), c.set(!1), i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null));
    }, u.addEventListener("keyup", i.keyUpListener), i.blurListener = () => {
      s.exitNavigationMode(), c.set(!1), i.keyUpListener && (u.removeEventListener("keyup", i.keyUpListener), i.keyUpListener = null), i.blurListener && (u.removeEventListener("blur", i.blurListener), i.blurListener = null);
    }, u.addEventListener("blur", i.blurListener, {
      once: !0
    });
  }
  s.fireDidNavigateAgents({
    direction: t,
    quickNavigate: !0
  });
}
var qCr = class Aeg extends vt {
  constructor() {
    super({
      id: EYs,
      title: {
        value: "Select Previous Chat",
        original: "Select Previous Chat"
      },
      f1: !0,
      keybinding: {
        primary: Me.Alt | Me.CtrlCmd | ve.LeftArrow,
        weight: 410,
        when: he.and(he.or(he.has("composerFocused"), he.has("agentsPaneFocused")), mn.editorTextFocus.negate())
      }
    });
  }
  async run(t, ...n) {
    await Qmm({
      accessor: t,
      direction: "up",
      selectComposer: i => i.selectPrevComposer(),
      listenerState: Aeg
    });
  }
};
qCr.keyUpListener = null, qCr.blurListener = null, re([Zs(EYs)], qCr.prototype, "run", null);
var RNS = qCr,
  zCr = class Reg extends vt {
    constructor() {
      super({
        id: IYs,
        title: {
          value: "Select Next Chat",
          original: "Select Next Chat"
        },
        f1: !0,
        keybinding: {
          primary: Me.Alt | Me.CtrlCmd | ve.RightArrow,
          weight: 410,
          when: he.and(he.or(he.has("composerFocused"), he.has("agentsPaneFocused")), mn.editorTextFocus.negate())
        }
      });
    }
    async run(t, ...n) {
      await Qmm({
        accessor: t,
        direction: "down",
        selectComposer: i => i.selectNextComposer(),
        listenerState: Reg
      });
    }
  };
zCr.keyUpListener = null, zCr.blurListener = null, re([Zs(IYs)], zCr.prototype, "run", null);
var MNS = zCr;
Ye(RNS), Ye(MNS);
var DNS = class extends vt {
    constructor() {
      super({
        id: fBu,
        title: {
          value: "Select Previous SubComposer Tab",
          original: "Select Previous SubComposer Tab"
        },
        f1: !1,
        keybinding: {
          primary: Me.Alt | Me.CtrlCmd | ve.LeftArrow,
          weight: 200,
          when: he.has("composerFocused")
        }
      });
    }
    async run(e) {
      const t = e.get(Qy),
        i = e.get(Qs).selectedComposerId;
      i && t.fireDidRequestSwitchSubComposerTab({
        composerId: i,
        direction: "previous"
      });
    }
  },
  PNS = class extends vt {
    constructor() {
      super({
        id: vBu,
        title: {
          value: "Select Next SubComposer Tab",
          original: "Select Next SubComposer Tab"
        },
        f1: !1,
        keybinding: {
          primary: Me.Alt | Me.CtrlCmd | ve.RightArrow,
          weight: 200,
          when: he.has("composerFocused")
        }
      });
    }
    async run(e) {
      const t = e.get(Qy),
        i = e.get(Qs).selectedComposerId;
      i && t.fireDidRequestSwitchSubComposerTab({
        composerId: i,
        direction: "next"
      });
    }
  };
Ye(DNS), Ye(PNS);
var Jmm = class extends vt {
  constructor() {
    super({
      id: Ret,
      title: {
        value: "New Chat with Selections",
        original: "New Chat with Selections"
      },
      f1: !1
    });
  }
  async run(e, t, ...n) {
    const i = e.get(Hh),
      r = e.get(UZ),
      s = e.get(Qs),
      o = e.get(lye);
    let a = [];
    if (t.codeSelections && t.codeSelections.length > 0) a = t.codeSelections;else if (t.locationLinks && t.locationLinks.length > 0) {
      const l = e.get(iKp),
        u = e.get(ei),
        h = e.get(ic).getFocusedCodeEditor(),
        p = h?.getModel();
      if (!p) return;
      a = (await Promise.all(t.locationLinks.map(async g => {
        const {
            range: f,
            uri: v,
            originSelectionRange: b,
            targetSelectionRange: y
          } = g,
          w = t.positionOverride ?? h?.getPosition();
        if (!w) return;
        const x = new So().token,
          A = await l.getSymbolContextForSymbolAtThisPositionProto({
            symbol: {
              uri: v,
              position: w
            },
            ctxtInfo: {
              getRawText: !0
            },
            model: p,
            cancellationOptions: {
              token: x,
              timeout: 5e3
            }
          }),
          [M] = A?.definitions ?? [];
        if (!M || !M.symbol) return;
        const D = u.resolveRelativePath(M.relativeWorkspacePath),
          L = M.symbol.range;
        if (!L) return;
        let O;
        try {
          const F = s.resolveComposerIdToSelected(s.selectedComposerId),
            H = s.getHandleIfLoaded(F),
            B = H ? s.getComposerData(H) : void 0;
          O = await o.createModelReference(D, B, !0);
          const G = O.object,
            j = {
              startLineNumber: L.startLineNumber,
              startColumn: 1,
              endLineNumber: L.endLineNumber,
              endColumn: L.endColumn
            },
            q = G.textEditorModel.getValueInRange(j),
            Y = `\`\`\`${G.getLanguageId()}
${q}
\`\`\``,
            Z = {
              selectionStartLineNumber: L.startLineNumber,
              selectionStartColumn: L.startColumn,
              positionLineNumber: L.endLineNumber,
              positionColumn: L.endColumn
            };
          return {
            uri: D,
            range: Z,
            text: Y,
            rawText: q
          };
        } finally {
          O?.dispose();
        }
      }))).filter(Pl);
    } else return;
    const c = s.resolveComposerIdToSelected(s.selectedComposerId);
    i.handleOpenComposer(c), i.addCodeSelectionsWithInlineMentionsBatch(c, a, "editor");
  }
};
re([Zs(Ret)], Jmm.prototype, "run", null), Ye(Jmm);
var egm = class extends vt {
  constructor() {
    super({
      id: aLn,
      title: {
        value: "New Chat with Selections",
        original: "New Chat with Selections"
      },
      f1: !1
    });
  }
  async run(e, t, ...n) {
    const i = e.get(Wn);
    await e.get(Hh).createComposer({
      openInNewTab: !0
    }), await i.executeCommand(Ret, t);
  }
};
re([Zs(aLn)], egm.prototype, "run", null), Ye(egm);
var tgm = class extends vt {
  constructor() {
    super({
      id: lLn,
      title: {
        value: "Cancel Chat",
        original: "Cancel Chat"
      },
      f1: !1
    });
  }
  run(e, t, ...n) {
    e.get(Hh).cancelChat(t);
  }
};
re([Zs(lLn)], tgm.prototype, "run", null), Ye(tgm);
var ngm = class extends vt {
  constructor() {
    super({
      id: oLn,
      title: {
        value: "Open Chat",
        original: "Open Chat"
      },
      f1: !1,
      keybinding: {
        primary: OBu,
        weight: 500,
        when: he.not(nI.key)
      }
    });
  }
  async run(e, t) {
    e.get(Wn).executeCommand(Vkt, void 0, t);
  }
};
re([Zs(oLn)], ngm.prototype, "run", null);
var igm = class extends vt {
  constructor() {
    super({
      id: CYs,
      title: {
        value: "Open Chat",
        original: "Open Chat"
      },
      f1: !0,
      keybinding: {
        primary: FBu,
        weight: 1600
      }
    });
  }
  async run(e, t) {
    e.get(Wn).executeCommand(Vkt, void 0, t);
  }
};
re([Zs(CYs)], igm.prototype, "run", null);
var rgm = class extends vt {
  constructor() {
    super({
      id: rbe,
      title: {
        value: "Open New Agent Chat",
        original: "Open New Agent Chat"
      },
      f1: !0,
      keybinding: {
        primary: BBu,
        secondary: [Me.CtrlCmd | Me.Shift | ve.KeyI],
        weight: 1600
      }
    });
  }
  async run(e, t = {}, ...n) {
    if (e.get(nr).isGlass) {
      await e.get(Wn).executeCommand("glass.newAgent");
      return;
    }
    const r = e.get(Hh),
      s = e.get(v_),
      o = e.get(HR),
      a = e.get(Qs),
      c = e.get(Qy),
      l = e.get(PC),
      u = s.getDefaultLocation(),
      h = a.selectedComposerId,
      p = s.isFocused(h),
      g = a.getHandleIfLoaded(h),
      f = g ? o.isComposerEmpty(g) : !1,
      v = l.getComposerUnifiedMode(h),
      b = s.getComposerLocation(h);
    if (!s.wasRecentlyShown(h) && p && f && v === "agent" && b === "pane") {
      s.hideAndBlur(h);
      return;
    }
    const E = a.allComposersData.allComposers.find(A => {
      if (A.isWorktree || l.getComposerUnifiedMode(A.composerId) !== "agent" || s.getComposerLocation(A.composerId) !== u) return !1;
      const D = a.getHandleIfLoaded(A.composerId);
      return D ? o.isComposerEmpty(D) : !1;
    });
    if (E) {
      await r.openComposer(E.composerId, {
        view: u,
        insertSelection: !0,
        focusMainInputBox: !0
      }), c.fireShouldForceText({
        composerId: E.composerId
      });
      return;
    }
    const x = await r.createComposer({
      unifiedMode: "agent",
      openInNewTab: !0,
      insertSelection: !0,
      view: u
    });
    x?.composerId && (c.fireShouldForceText({
      composerId: x.composerId
    }), await s.showAndFocus(x.composerId, {
      focusMainInputBox: !0
    }));
  }
};
re([Zs(rbe)], rgm.prototype, "run", null), Ye(ngm);
var sgm = class Meg extends vt {
  constructor() {
    super({
      id: Meg.ID,
      title: {
        value: "Open Browser",
        original: "Open Browser"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Wn),
      i = t.get(Vc),
      r = t.get(f0),
      s = t.get(hn);
    i.isVisible("workbench.parts.editor", rn) || i.setPartHidden(!1, "workbench.parts.editor", rn);
    const o = r.getLastInteractedViewId();
    if (o) {
      for (const a of s.editors) if (a instanceof bb && a.browserId === o) {
        await s.openEditor(a);
        return;
      }
    }
    for (const a of s.editors) if (a instanceof bb) {
      await s.openEditor(a);
      return;
    }
    await n.executeCommand("workbench.action.openBrowserEditor");
  }
};
sgm.ID = "composer.openBrowserTab";
var LNS = sgm;
Ye(LNS), Ye(igm), Ye(rgm);
var ogm = class extends vt {
  constructor() {
    super({
      id: r3t,
      title: {
        value: "Create New Composer",
        original: "Create New Composer"
      }
    });
  }
  async run(e, t, ...n) {
    await e.get(Hh).createComposer(t);
  }
};
re([Zs(r3t)], ogm.prototype, "run", null);
var agm = class extends vt {
  constructor() {
    super({
      id: s3t,
      title: {
        value: "New Chat",
        original: "New Chat"
      },
      f1: !0,
      icon: Oe.brush
    });
  }
  async run(e, t, ...n) {
    const i = e.get(LN),
      r = e.get(ys),
      s = e.get(Fne);
    let o, a;
    UEi(t) ? (a = r.getGroup(t.groupId), a || (a = s.getChatEditorGroupById(t.groupId))) : (o = t, a = o?.targetGroup);
    const c = o?.view === "pane" || o?.view === "bar";
    if (!a && !c) {
      const p = r.activeGroup;
      p?.activeEditor?.typeId === sN && (a = p);
    }
    const l = o?.source ?? "keyboard_shortcut",
      u = e.get(Yr),
      h = l === "keyboard_shortcut" ? u.lookupKeybinding(s3t)?.getLabel() ?? void 0 : void 0;
    await i.createNewComposer({
      openInNewTab: !1,
      targetGroup: c ? void 0 : a,
      source: l,
      keybinding: h
    });
  }
};
re([Zs(s3t)], agm.prototype, "run", null);
var cgm = class extends vt {
  constructor() {
    const e = he.or(he.has("composerFocused"), he.regex("focusedView", new RegExp(`^${gA}`)), he.equals("activeEditor", Mtn), he.has("agentsPaneFocused")),
      t = he.and(e, he.not("editorTextFocus"), he.not("filesExplorerFocus"), he.not("explorerViewletFocus"));
    super({
      id: goe,
      title: {
        value: "New Chat Tab",
        original: "New Chat Tab"
      },
      f1: !0,
      icon: Oe.add,
      keybinding: [{
        primary: Me.CtrlCmd | ve.KeyT,
        weight: 600,
        when: e
      }, {
        primary: Me.CtrlCmd | ve.KeyN,
        weight: 600,
        when: t
      }]
    });
  }
  async run(e, t) {
    const n = e.get(LN),
      i = e.get(ys),
      r = e.get(Fne),
      s = e.get(Yr),
      o = e.get(Tn),
      a = e.get(v_);
    let c, l;
    if (UEi(t)) l = i.getGroup(t.groupId), l || (l = r.getChatEditorGroupById(t.groupId));else if (Ae.isUri(t)) {
      const g = e.get(hn).findEditors(t)[0],
        f = t.scheme === ft.composer ? a.getComposerLocation(t.path) : void 0;
      g ? (c = {
        ...c,
        source: "composer_header"
      }, l = i.getGroup(g.groupId) ?? r.getChatEditorGroupById(g.groupId)) : (f === "pane" || f === "bar") && (c = {
        ...c,
        view: "pane"
      });
    } else c = t, l = c?.targetGroup;
    const u = c?.view === "pane" || c?.view === "bar";
    let h = c?.source,
      p;
    if (h || (h = "keyboard_shortcut", p = s.lookupKeybinding(goe)?.getLabel() ?? void 0), !l && !u) {
      const g = o.getContextKeyValue("focusedView"),
        f = o.getContextKeyValue("view"),
        v = typeof f == "string" && f.startsWith(gA),
        b = typeof g == "string" && g.startsWith(gA) || v,
        y = o.getContextKeyValue("editorTextFocus") === !0,
        w = i.activeGroup,
        x = w?.activeEditor?.typeId === sN && (y || !b);
      v ? c = {
        ...c,
        view: "pane"
      } : x ? (c = {
        ...c,
        view: "editor"
      }, l = w) : c = {
        ...c,
        view: "pane"
      };
    }
    await n.createNewComposer({
      openInNewTab: !0,
      targetGroup: l,
      source: h,
      keybinding: p
    });
  }
};
re([Zs(goe)], cgm.prototype, "run", null);
var lgm = class extends vt {
  constructor() {
    super({
      id: WYs,
      title: {
        value: "Close All Tabs",
        original: "Close All Tabs"
      },
      menu: {
        id: Le.ViewTitle,
        group: "0_chatManage",
        when: he.regex("view", new RegExp(`^${gA}`)),
        order: 3
      },
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Hh),
      n = e.get(Qs),
      i = n.selectedComposerId,
      r = n.selectedComposerIds.filter(s => s !== i);
    for (const s of r) await t.closeComposer(s);
    await t.createComposer({
      openInNewTab: !1
    });
  }
};
re([Zs(WYs)], lgm.prototype, "run", null);
function NNS(e, t) {
  let n, i, r;
  for (const s of t) if (s != null) {
    if (Ae.isUri(s)) {
      s.scheme === ft.composer && (n = s.path);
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
    sourceComposerId: n ?? e.selectedComposerId,
    bubbleId: i,
    preferredTargetGroupId: r
  };
}
var ugm = class extends vt {
  constructor() {
    super({
      id: kWt,
      title: {
        value: "Fork Chat",
        original: "Fork Chat"
      },
      category: Kn.Cursor,
      f1: !0
    });
  }
  async run(e, ...t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = e.get(Yo),
      s = e.get(HR),
      o = e.get(v_),
      a = e.get(ys),
      c = e.get(Fne),
      l = e.get(hn),
      u = e.get(Gn),
      h = e.get(pi),
      p = e.get(gb),
      {
        sourceComposerId: g,
        bubbleId: f,
        preferredTargetGroupId: v
      } = NNS(i, t);
    if (!g) return;
    if (i.allComposersData.allComposers.find(q => q.composerId === g)?.createdFromBackgroundAgent?.bcId) {
      h.info("Fork is not available for Cloud Agent chats.");
      return;
    }
    const y = i.getHandleIfLoaded(g);
    if (!y) return;
    const w = i.getComposerData(y);
    if (!w) return;
    if (f) try {
      if (w.fullConversationHeadersOnly.length > 0) {
        const q = w.fullConversationHeadersOnly[0].bubbleId;
        await i.loadConversationFromBubble(y, q);
      }
    } catch (q) {
      p.error("Error loading conversation prefix for fork:", q);
    }
    const E = i.getComposerData(y);
    if (!E) {
      p.error("Could not get updated composer data after loading messages");
      return;
    }
    let x = [...E.fullConversationHeadersOnly],
      A = {
        ...E.conversationMap
      },
      M = E.conversationState;
    if (f && f !== x[x.length - 1]?.bubbleId) {
      const q = x.findIndex(z => z.bubbleId === f);
      if (q !== -1) {
        if (x = x.slice(0, q + 1), q + 1 < E.fullConversationHeadersOnly.length) {
          const Y = E.fullConversationHeadersOnly[q + 1];
          Y.type === kr.AI && x.push(Y);
        }
        const z = {};
        x.forEach(Y => {
          A[Y.bubbleId] && (z[Y.bubbleId] = A[Y.bubbleId]);
        }), A = z;
      }
    }
    const D = FHp({
      allHeaders: E.fullConversationHeadersOnly,
      retainedHeaders: x,
      retainedConversationMap: A,
      sourceConversationMap: E.conversationMap,
      topLevelConversationState: M,
      forkBubbleId: f
    });
    M = D.conversationState, !IIe(M) && x.some(q => q.type === kr.AI) && u.warn("[composer] Duplicate chat retained transcript history without checkpoint-backed conversationState", {
      sourceComposerId: E.composerId,
      forkBubbleId: f ?? "latest",
      retainedMessageCount: x.length,
      resolutionSource: D.source
    });
    const L = new Set(i.allComposersData.allComposers.map(q => q.name).filter(q => !!q)),
      O = XP_(E.name, L);
    r.trackEvent("composer.duplicate_tab");
    const F = {
        ...E,
        fullConversationHeadersOnly: x,
        conversationMap: A,
        conversationState: M
      },
      H = zn(),
      B = await s.deepCloneComposer(F, H);
    B.name = O, B.createdAt = Date.now(), B.lastUpdatedAt = Date.now();
    const G = o.getComposerLocation(E.composerId);
    let j;
    if (v !== void 0 && (j = a.getGroup(v) ?? c.getChatEditorGroupById(v)), G === "editor") {
      const q = l.findEditors(Brp(E.composerId)).find(({
        editor: z
      }) => z.typeId === sN);
      if (!j && q && (j = a.getGroup(q.groupId) ?? c.getChatEditorGroupById(q.groupId)), !j) {
        const z = a.activeGroup;
        z?.activeEditor?.typeId === sN && (j = z);
      }
    }
    await n.createComposer({
      openInNewTab: !0,
      partialState: B,
      targetGroup: j,
      view: j !== void 0 || G === "editor" ? "editor" : void 0
    });
  }
};
re([Zs(kWt)], ugm.prototype, "run", null);
function ONS(e, t) {
  if (typeof t == "string") return t;
  if (Ae.isUri(t) && t.scheme === ft.composer) return t.path;
  const n = e.activeEditor;
  if (n instanceof eS) return n.resource.path;
}
var dgm = class extends vt {
  constructor() {
    super({
      id: oHi,
      title: {
        value: "Rename Chat",
        original: "Rename Chat"
      },
      category: Kn.Cursor,
      f1: !1
    });
  }
  async run(e, t) {
    const n = e.get(hn),
      i = e.get(Vs),
      r = e.get(Qs),
      s = e.get(Hh),
      o = e.get(vT),
      a = e.get(pi),
      c = ONS(n, t);
    if (!c) {
      a.warn("No chat tab selected to rename.");
      return;
    }
    const l = r.allComposersData.allComposers.find(v => v.composerId === c),
      u = r.getComposerDataIfLoaded(c),
      h = l?.name ?? u?.name ?? "",
      p = l?.createdFromBackgroundAgent?.bcId ?? u?.createdFromBackgroundAgent?.bcId,
      f = ((await i.input({
        prompt: "Enter new chat name",
        placeHolder: "Chat name",
        value: h,
        ignoreFocusLost: !0
      })) ?? "").trim();
    if (!(!f || f === h)) {
      if (p) {
        await o.renameBackgroundComposer(p, f);
        return;
      }
      await s.renameComposer(c, f);
    }
  }
};
re([Zs(oHi)], dgm.prototype, "run", null);
var hgm = class extends vt {
  constructor() {
    super({
      id: xq,
      title: {
        value: kYs,
        original: kYs
      },
      f1: !0,
      icon: Oe.historyTwo,
      menu: {
        id: Le.ViewTitle,
        group: Nqn,
        order: 2,
        when: he.and(he.regex("view", new RegExp(`^${gA}`)), YSo)
      },
      keybinding: {
        primary: Me.CtrlCmd | Me.Alt | ve.Quote,
        weight: 500
      }
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = e.get(Tn),
      s = e.get(pi);
    let a = typeof t == "string" ? t : void 0;
    if (!a) {
      const c = r.getContextKeyValue("view");
      if (c) {
        const l = c.match(new RegExp(`^${gA}\\.(.+)$`));
        l && (a = l[1]);
      }
    }
    if (a || (a = i.selectedComposerId), a) {
      const c = await i.getComposerHandleById(a);
      c && n.showComposerHistory(c);
    } else s.info("No active composer found. Start a new chat to view history.");
  }
};
re([Zs(xq)], hgm.prototype, "run", null);
var pgm = class extends vt {
  constructor() {
    super({
      id: zkt,
      title: {
        value: wYs,
        original: wYs
      },
      f1: !0,
      icon: Oe.historyTwo
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = e.get(hn);
    let s = t;
    if (!s) {
      const o = r.activeEditor;
      if (o instanceof eS) s = o.composerId;else if (o instanceof wk) {
        const a = [];
        o.primary instanceof eS && a.push(o.primary.composerId), o.secondary instanceof eS && a.push(o.secondary.composerId), a.length === 1 ? s = a[0] : a.length > 1 && (s = i.getLastFocusedComposerIds().find(l => a.includes(l)) ?? a[0]);
      }
    }
    if (typeof s == "object" && "path" in s && (s = s.path), s || (s = i.selectedComposerId), s) {
      const o = await i.getComposerHandleById(s);
      o && n.showComposerHistoryEditor(o);
    }
  }
};
re([Zs(zkt)], pgm.prototype, "run", null);
var KCr = class Deg extends vt {
  constructor() {
    super({
      id: Deg.ID,
      title: {
        value: "Open Tab as Editor",
        original: "Open Tab as Editor"
      },
      f1: !0,
      icon: Oe.screenFull,
      menu: {
        id: Le.ViewTitle,
        group: "0_composer",
        order: -1,
        when: he.regex("view", new RegExp(`^${gA}`))
      }
    });
  }
  async run(t, n) {
    const i = t.get(Hh),
      r = t.get(Qs),
      s = t.get(Yo),
      o = t.get(v_);
    let a = (typeof n == "string" ? n : void 0) ?? r.selectedComposerId;
    if (o.getComposerLocation(a) === "editor") {
      const l = r.selectedComposerIds.find(u => o.getComposerLocation(u) === "pane");
      l && (a = l);
    }
    i.handleOpenComposerEditor(a, {
      createNewIfEmptyPane: !0
    }), s.trackEvent("composer.open_as_editor");
  }
};
KCr.ID = Q$i, re([Zs(KCr.ID)], KCr.prototype, "run", null);
var wpa = KCr;
function FNS(e, t) {
  let n = "";
  e.title && (n += `**${e.title}**

`);
  for (const i of e.questions) {
    if (n += `> **${i.prompt}**
`, i.options.length > 0) {
      const s = t?.answers.find(a => a.questionId === i.id),
        o = new Set(s?.selectedOptionIds ?? []);
      for (const a of i.options) {
        const c = o.has(a.id) ? " \u2714" : "";
        n += `> - ${a.label}${c}
`;
      }
    }
    const r = t?.answers.find(s => s.questionId === i.id);
    r?.freeformText && (n += `>
> Answer: ${r.freeformText}
`), n += `
`;
  }
  return n;
}
var mgm = class extends vt {
  constructor() {
    super({
      id: mWt,
      title: {
        value: "Export Transcript",
        original: "Export Transcript"
      },
      f1: !1,
      icon: Oe.saveAll,
      menu: {
        id: Le.ViewTitle,
        group: "1_chatTools",
        order: 1,
        when: he.and(he.regex("view", new RegExp(`^${gA}`)), he.has("composerIsBackgroundMode").negate())
      }
    });
  }
  async run(e, t) {
    const n = e.get(Qs),
      i = e.get(Mi),
      r = e.get(Uf),
      s = e.get(pi),
      o = e.get(Yo),
      a = e.get(Ko),
      c = e.get(ql),
      l = e.get(Wn),
      u = e.get(hn),
      h = e.get(A1),
      p = e.get(hpe),
      g = e.get(Gn),
      f = e.get(gb);
    let v = typeof t == "string" ? t : void 0;
    if (!v) {
      const Y = u.activeEditor;
      Y instanceof eS && (v = Y?.resource?.path);
    }
    if (v || (v = n.selectedComposerId), !v) {
      s.info("No chat content to export.");
      return;
    }
    v = n.resolveComposerIdToSelected(v);
    const b = n.getHandleIfLoaded(v);
    if (!b) return;
    let y = n.getComposerData(b);
    if (y?.createdFromBackgroundAgent?.bcId) {
      s.info("Export is not available for Cloud Agent chats.");
      return;
    }
    let E;
    if (y && y.fullConversationHeadersOnly.length > 0) try {
      const Y = y.fullConversationHeadersOnly[0].bubbleId;
      E = await n.getConversationFromBubble(b, Y);
    } catch (Y) {
      f.error("[composer] Failed to load full conversation for export, falling back to loaded conversation", Y);
    }
    if ((!E || E.length === 0) && (E = n.getLoadedConversation(b)), !E || E.length === 0) {
      s.info("No chat content to export.");
      return;
    }
    const x = y?.name || "Untitled Chat",
      A = new Date(),
      M = A.toLocaleDateString(),
      D = A.toLocaleTimeString(void 0, {
        hour12: !1,
        timeZoneName: "short"
      }),
      O = `cursor_${x.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/_+/g, "_").substring(0, 32).replace(/^_+|_+$/g, "")}.md`,
      F = await c.userHome({
        preferLocal: !0
      }),
      H = Ae.joinPath(F, "Downloads"),
      B = Ae.joinPath(H, O);
    let G = `# ${x}
_Exported on ${M} at ${D} from Cursor (${a.version})_

---

`,
      j,
      q = "";
    for (const Y of E) {
      const Z = Y.type === kr.HUMAN ? "User" : "Cursor",
        X = Y.text || "",
        K = Y.toolFormerData?.tool === ct.ASK_QUESTION;
      if (!X.trim() && (!Y.codeBlocks || Y.codeBlocks.length === 0) && !K) continue;
      let Q = "";
      if (X.trim() && (Q += X + `

`), K) {
        const te = Y.toolFormerData;
        te.params && (Q += FNS(te.params, te.result));
      }
      if (Y.codeBlocks && Y.codeBlocks.length > 0) for (const te of Y.codeBlocks) {
        const {
          content: ee,
          languageId: ne
        } = te;
        if (ee && ee.trim() !== "") {
          const oe = (ne ?? "").trim();
          Q += "```" + oe + `
` + ee + "\n```\n\n";
        }
      }
      Q.trim() !== "" && (j === void 0 && (j = Z), Z === j ? q += Q : (q.trim() !== "" && (G += `**${j}**

` + q), G += `---

`, j = Z, q = Q));
    }
    q.trim() !== "" && (G += `**${j}**

` + q);
    let z;
    F2y(h.enablement) && (z = await $2y({
      agentHostProviderService: p,
      conversationId: v,
      logService: g,
      logPrefix: "[composer] Export Transcript"
    }), z !== void 0 && (G = B2y(G, z)));
    try {
      const Y = await r.showSaveDialog({
        saveLabel: "Export",
        title: "Export Transcript",
        defaultUri: B,
        filters: [{
          name: "Markdown",
          extensions: ["md"]
        }]
      });
      if (Y) try {
        await i.writeFile(Y, Ai.fromString(G)), z !== void 0 && (await i.writeFile(U2y(Y), Ai.fromString(z.json))), s.notify({
          severity: _i.Info,
          message: z === void 0 ? `Chat exported to ${Y.fsPath}` : `Chat exported to ${Y.fsPath} with ${z.invocationCount} captured model requests`,
          actions: {
            primary: [{
              id: "open.exported.chat",
              label: "Open",
              tooltip: "Open exported chat",
              class: void 0,
              enabled: !0,
              run: () => {
                l.executeCommand("vscode.open", Y);
              }
            }]
          }
        }), o.trackEvent("composer.export_chat");
      } catch (Z) {
        s.error(`Failed to export chat: ${Z.message}`);
      }
    } catch (Y) {
      f.error("Error in export dialog:", Y), s.error("Could not open save dialog");
    }
  }
};
re([Zs(mWt)], mgm.prototype, "run", null);