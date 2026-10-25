var ggm = class extends vt {
  constructor() {
    super({
      id: gWt,
      title: {
        value: "Share Transcript",
        original: "Share Transcript"
      },
      f1: !1,
      icon: Oe.link,
      precondition: MQt,
      menu: {
        id: Le.ViewTitle,
        group: "1_chatTools",
        order: 2,
        when: he.and(he.regex("view", new RegExp(`^${gA}`)), he.has("composerIsBackgroundMode").negate(), MQt)
      }
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(m0),
      r = e.get(pi),
      s = e.get(Fu),
      o = e.get(Gn),
      a = e.get(Qs),
      c = e.get(Xs),
      l = e.get(nr),
      u = e.get(m1),
      p = mNS(e, typeof t == "string" ? t : void 0);
    if (!p.success) {
      r.info(p.reason);
      return;
    }
    const {
        composerId: g,
        composerData: f,
        visibilityOptions: v,
        teamId: b
      } = p,
      y = a.getHandleIfLoaded(g);
    if (!y) {
      r.info("Cannot share: composer is not loaded");
      return;
    }
    const w = f.name ?? "Untitled Chat",
      E = gNS(v),
      x = (async () => {
        try {
          const H = await c.getTeams();
          return b !== void 0 ? H.find(B => B.id === b)?.name : void 0;
        } catch (H) {
          o.warn("[ShareChatAction] Failed to fetch team info for share transcript", H);
          return;
        }
      })(),
      A = ({
        shareId: H,
        shareUrl: B,
        shareVisibility: G
      } = {}) => {
        a.updateComposerDataSetStore(y, j => {
          j("shareId", H), j("shareUrl", B), j("shareVisibility", G);
        });
      };
    let M = f.shareId,
      D = f.shareUrl,
      L = f.shareVisibility ?? E;
    const O = async H => {
      const B = await n.shareConversation(y, w, H),
        G = await x,
        j = XAt(H, G);
      return A({
        shareId: B.shareId,
        shareUrl: B.shareUrl,
        shareVisibility: H
      }), {
        shareId: B.shareId,
        shareUrl: B.shareUrl,
        visibility: H,
        description: j,
        linkLabel: VCr(H)
      };
    };
    try {
      const H = await n.listOwnSharedConversationsForComposer(g);
      if (H.length > 0) {
        const B = H[0],
          G = M === B.shareId && L === B.visibility && D !== void 0 && D.length > 0;
        M = B.shareId, G || (D = B.shareUrl), L = B.visibility, A({
          shareId: M,
          shareUrl: D,
          shareVisibility: L
        });
      }
    } catch (H) {
      o.warn("[ShareChatAction] Failed to reconcile existing shared conversations", H);
    }
    const F = !!(M && D);
    if (l.isGlass) {
      const H = await x,
        B = vNS(v),
        G = F ? L : E,
        j = _NS(G, F),
        q = G === L2.TEAM ? "team" : "public";
      u.showManageSharingModal({
        shareUrl: F ? D : void 0,
        agentName: w,
        title: B ? "Sharable link" : VCr(G),
        accessDescription: B ? Lqn(j, H) : XAt(G, H),
        control: B ? "dropdown" : "switch",
        access: j,
        switchOnAccess: B ? void 0 : q,
        optionDescriptions: B ? {
          private: Lqn("private", H),
          team: Lqn("team", H),
          public: Lqn("public", H)
        } : void 0,
        onChangeAccess: async z => {
          if (z === "private") return await n.deleteOwnSharedConversationsForComposer(g, M), M = void 0, D = void 0, L = E, A(), {
            title: B ? "Sharable link" : VCr(E),
            description: B ? Lqn("private", H) : XAt(E, H),
            access: "private"
          };
          const Y = bNS(z);
          if (M) return D = (await n.updateSharedConversationVisibility(M, Y)).shareUrl, L = Y, A({
            shareId: M,
            shareUrl: D,
            shareVisibility: Y
          }), {
            shareUrl: D,
            title: B ? "Sharable link" : VCr(Y),
            description: XAt(Y, H),
            access: z
          };
          const Z = await O(Y);
          return M = Z.shareId, D = Z.shareUrl, L = Z.visibility, {
            shareUrl: Z.shareUrl,
            title: B ? "Sharable link" : Z.linkLabel,
            description: Z.description,
            access: z
          };
        }
      });
      return;
    }
    try {
      if (!F) {
        const G = await O(fNS(v));
        M = G.shareId, D = G.shareUrl, L = G.visibility;
      }
      if (!D || !M) {
        r.error("Failed to share transcript. Try again later.");
        return;
      }
      const H = await x;
      if ((await i.openDialog({
        title: CNS(w),
        width: "420px",
        dialogClass: "pretty-dialog-modal--no-top-margin",
        dialogParentClass: "pretty-dialog-parent--center",
        noEnterToSubmit: !0,
        message: [{
          type: "copyableValue",
          message: D,
          value: D,
          copyAriaLabel: "Copy transcript link",
          onCopy: async () => {
            D && (await s.writeText(D));
          }
        }, {
          message: XAt(L, H),
          isDeemphasized: !0
        }],
        extraButtons: [{
          id: "unshare",
          label: "Stop sharing",
          onClick: async () => {
            try {
              await n.deleteOwnSharedConversationsForComposer(g, M), A();
            } catch (G) {
              throw r.error("Failed to unshare transcript. Try again later."), o.error("[ShareChatAction] Failed to stop sharing transcript", G), G;
            }
          }
        }],
        primaryButton: {
          id: "done",
          label: "Done"
        }
      })) === "unshare") return;
    } catch (H) {
      r.error(kNS(H)), o.error("[ShareChatAction] Manage Sharing dialog failed", H);
    }
  }
};
re([Zs(gWt)], ggm.prototype, "run", null);
var fgm = class extends vt {
  constructor() {
    super({
      id: RYs,
      title: {
        value: "Fork Shared Chat",
        original: "Fork Shared Chat"
      },
      f1: !0,
      precondition: MQt
    });
  }
  async run(e) {
    const t = e.get(Hh),
      i = await e.get(Vs).input({
        prompt: "Enter shared chat ID or URL",
        placeHolder: "e.g., abc123 or https://cursor.com/s/abc123",
        validateInput: async s => {
          if (!s.trim()) return "Share ID cannot be empty";
        }
      });
    if (!i) return;
    const r = i.includes("/s/") ? i.split("/s/").pop()?.split(/[?#]/)[0] : i.trim();
    r && (await t.forkSharedConversation(r, {
      insertSelection: !1,
      openInNewTab: !0
    }));
  }
};
re([Zs(RYs)], fgm.prototype, "run", null), Ye(ogm), Ye(agm), Ye(cgm), Ye(lgm);
var vgm = class extends vt {
  constructor() {
    super({
      id: CWt,
      title: {
        value: "More Actions",
        original: "More Actions"
      },
      f1: !1
    });
  }
  async run(e, t) {
    const n = e.get(Jo),
      i = e.get(Tn),
      r = e.get(Qs),
      s = e.get(hu),
      o = r.selectedComposerId,
      a = `${gA}.${o}`,
      c = ua(),
      {
        anchor: l,
        targetWindow: u
      } = UNS(t, c),
      h = Cpa(u.document),
      p = h ?? Cpa(c.document) ?? Cpa(rn.document);
    if (!p) return;
    const g = h ?? p,
      f = i.createScoped(g);
    f.createKey("view", a);
    const v = s.createMenu(Le.ViewTitle, f),
      b = v.getActions({
        shouldForwardArgs: !0
      }),
      y = new Set([goe, xq, cLn]),
      w = [];
    for (const [E, x] of b) {
      if (E === Nqn) continue;
      const A = x.filter(M => !y.has(M.id));
      A.length > 0 && (w.length > 0 && w.push(new Jc()), w.push(...A));
    }
    v.dispose(), n.showContextMenu({
      getAnchor: () => l,
      getActions: () => w
    });
  }
};
vgm.ID = CWt;
function Cpa(e) {
  return e ? cu(e.body) ? e.body : cu(e.documentElement) ? e.documentElement : null : null;
}
function BNS(e) {
  return !e || typeof e != "object" ? !1 : k6(e.browserEvent);
}
function UNS(e, t) {
  const n = t ?? rn;
  if (e && typeof e == "object") {
    const r = e;
    if (cu(r.currentTarget)) {
      const a = Ii(r.currentTarget) ?? n;
      return {
        anchor: r.currentTarget,
        targetWindow: a
      };
    }
    const s = e;
    if (cu(s.target)) {
      const a = Ii(s.target) ?? n;
      return {
        anchor: s.target,
        targetWindow: a
      };
    }
    if (BNS(e)) {
      const a = e.browserEvent?.view ?? n;
      return {
        anchor: e,
        targetWindow: a
      };
    }
    if (k6(e)) {
      const a = e.view ?? n;
      return {
        anchor: new sb(a, e),
        targetWindow: a
      };
    }
    const o = e;
    if (typeof o?.clientX == "number" && typeof o?.clientY == "number") {
      const a = o.view ?? n;
      return {
        anchor: {
          x: o.clientX,
          y: o.clientY,
          width: 0,
          height: 0
        },
        targetWindow: a
      };
    }
  }
  return {
    anchor: {
      x: Math.max(n.innerWidth - 220, 0),
      y: 35,
      width: 0,
      height: 0
    },
    targetWindow: n
  };
}
Ye(vgm), Ye(ugm), Ye(dgm), Ye(hgm), Ye(wpa), Ye(mgm), Ye(ggm), Ye(fgm), Ye(pgm), Fn.appendMenuItem(Le.ViewTitle, {
  command: {
    id: goe,
    title: "New Chat",
    icon: Oe.addTwo
  },
  alt: {
    id: s3t,
    title: "Replace Chat",
    icon: Oe.addTwo
  },
  group: Nqn,
  when: he.and(he.regex("view", new RegExp(`^${gA}`))),
  order: 2
}), Fn.appendMenuItem(Le.ViewTitle, {
  command: {
    id: "workbench.action.toggleAuxiliaryBar",
    title: "Toggle Chat Pane"
  },
  group: "0_a_visibility",
  when: he.and(he.regex("view", new RegExp(`^${gA}`))),
  order: 1
}), Fn.appendMenuItem(Le.ViewTitle, {
  command: {
    id: "workbench.action.maximizeChatSize",
    title: "Maximize Chat",
    toggled: he.equals("agentChatMaximized", !0)
  },
  group: "0_a_visibility",
  when: he.and(he.regex("view", new RegExp(`^${gA}`))),
  order: 2
});
var _gm = class extends vt {
  constructor() {
    super({
      id: Z$i,
      title: {
        value: "Open Agent as Pane",
        original: "Open Agent as Pane"
      },
      f1: !0,
      icon: Oe.layoutSidebarRight
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(Qs),
      r = e.get(hn),
      s = e.get(Yo);
    let o = typeof t == "string" ? t : void 0;
    if (!o) {
      const a = r.activeEditor;
      a instanceof eS && (o = a?.resource?.path);
    }
    if (o || (o = i.selectedComposerId), o) {
      try {
        s.trackEvent("composer.open_chat_sidebar", {
          with_code_context: !1
        });
      } catch {}
      n.handleOpenComposerPane(o);
    }
  }
};
re([Zs("composer.openAsPane")], _gm.prototype, "run", null);
var $NS = class extends vt {
    constructor() {
      super({
        id: fWt,
        title: {
          value: "Copy Request ID",
          original: "Copy Request ID"
        },
        f1: !1
      });
    }
    async run(e, t) {
      const n = e.get(Fu),
        i = e.get(Qs),
        r = e.get(v_),
        s = e.get(hn),
        o = bgm(i, r, s, t);
      n.writeText(o ?? "No request ID found");
    }
  },
  HNS = class extends vt {
    constructor() {
      super({
        id: _Bu,
        title: {
          value: "Copy Request ID",
          original: "Copy Request ID"
        },
        f1: !1,
        menu: {
          id: Le.ViewTitle,
          group: "1_chatTools",
          order: 3,
          when: he.regex("view", new RegExp(`^${gA}`))
        }
      });
    }
    async run(e) {
      await e.get(Wn).executeCommand(fWt, {
        kind: "pane"
      });
    }
  },
  WNS = class extends vt {
    constructor() {
      super({
        id: MYs,
        title: {
          value: "Copy Request ID",
          original: "Copy Request ID"
        },
        f1: !1
      });
    }
    async run(e, t) {
      const n = e.get(Wn),
        i = t?.scheme === ft.composer ? {
          kind: "composerId",
          composerId: t.path
        } : {
          kind: "editor"
        };
      await n.executeCommand(fWt, i);
    }
  };
Ye(_gm), Ye($NS), Ye(HNS), Ye(WNS);
function GNS(e) {
  return typeof e == "string" ? {
    kind: "composerId",
    composerId: e
  } : Ae.isUri(e) ? e.scheme === ft.composer ? {
    kind: "composerId",
    composerId: e.path
  } : void 0 : e;
}
function jNS(e, t, n, i) {
  const r = GNS(i);
  if (r?.kind === "composerId") return e.resolveComposerIdToSelected(r.composerId);
  let s = e.selectedComposerId;
  const o = e.selectedComposerIds,
    a = e.getLastFocusedComposerIds();
  if (r?.kind === "pane") {
    const c = o.filter(u => t.getComposerLocation(u) === "pane");
    s = a.find(u => c.includes(u)) ?? c[0] ?? s;
  } else {
    const c = n.activeEditor;
    if (c instanceof eS) s = c.composerId;else if (r?.kind === "editor") {
      const l = o.filter(h => t.getComposerLocation(h) === "editor");
      s = a.find(h => l.includes(h)) ?? l[0] ?? s;
    }
  }
  return s ? e.resolveComposerIdToSelected(s) : void 0;
}
function bgm(e, t, n, i) {
  const r = jNS(e, t, n, i);
  if (!r) return;
  const s = e.getHandleIfLoaded(r),
    o = s ? e.getComposerData(s) : void 0;
  return o?.latestChatGenerationUUID ?? o?.createdFromBackgroundAgent?.bcId;
}
var Tpa = "composer.openPromptQuality",
  VNS = "composer.openPromptQualityFromPane",
  qNS = class extends vt {
    constructor() {
      super({
        id: IBu,
        title: {
          value: "Open Terminal in Worktree",
          original: "Open Terminal in Worktree"
        },
        f1: !1
      });
    }
    async run(e) {
      const t = e.get(Qs),
        n = e.get(Wn),
        i = t.selectedComposerId,
        r = t.resolveComposerIdToSelected(i),
        s = t.getHandleIfLoaded(r),
        a = (s ? t.getComposerData(s) : void 0)?.gitWorktree?.worktreePath;
      a && (await n.executeCommand("workbench.action.terminal.newWithCwd", {
        cwd: a
      }));
    }
  };
Ye(qNS), xi.registerCommand("composer.splitEditorWithNewComposer", async (e, t, n) => {
  const i = e.get(Hh),
    r = e.get(wt);
  if (!(t instanceof eS)) return;
  const s = await i.createComposer({
    openInNewTab: !1
  });
  if (!s) return;
  const o = r.createInstance(eS, s.composerId);
  await n.replaceEditors([{
    editor: t,
    replacement: r.createInstance(wk, void 0, void 0, t, o),
    forceReplaceDirty: !0
  }]);
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: goe,
    title: "New Agent",
    icon: Oe.addTwo
  },
  alt: {
    id: s3t,
    title: "Replace Agent",
    icon: Oe.addTwo
  },
  group: Nqn,
  when: Ru.Scheme.isEqualTo(ft.composer),
  order: 1
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: zkt,
    title: "Show Chat History",
    icon: Oe.historyTwo
  },
  group: Nqn,
  when: he.and(Ru.Scheme.isEqualTo(ft.composer), Dph.negate()),
  order: 2
}), vp(kjn.ID, kjn, 0), vo(class extends Ka {
  constructor() {
    super({
      id: xYs,
      label: "Investigate Error in Chat",
      alias: "Investigate Error in Chat",
      precondition: he.and(dKp, he.has("composerFocused").negate(), he.has("chatModeMenuFocused").negate()),
      kbOpts: {
        primary: UBu,
        weight: 1400
      }
    });
  }
  async run(t, n) {
    const i = t.get(Hh),
      r = hKp(n, t.get(tT));
    r && i.fixLinterErrorWithAI({
      errorMessage: r.message,
      editorUri: r.resource.toString(),
      range: new _t(r.startLineNumber, r.startColumn, r.endLineNumber, r.endColumn),
      addToCurrent: !0,
      editor: n
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: U8c,
      title: {
        value: "Disable Fallback Models",
        original: "Disable Fallback Models"
      },
      f1: !0,
      icon: Oe.close
    });
  }
  async run(t) {
    t.get($R).allowModelFallbacks.set(!1, void 0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: $8c,
      title: {
        value: "Increment Shown Model Fallbacks Count",
        original: "Increment Shown Model Fallbacks Count"
      },
      f1: !0,
      icon: Oe.add
    });
  }
  async run(t) {
    const n = t.get($R);
    n.numberOfTimesShownFallbackModelWarning.set(n.numberOfTimesShownFallbackModelWarning.get() + 1, void 0);
  }
});
var ygm = class Peg extends vt {
  constructor() {
    super({
      id: Peg.ID,
      title: {
        value: "Give Feedback",
        original: "Give Feedback"
      },
      f1: !1,
      menu: {
        id: Le.ViewTitle,
        group: "1_chatTools",
        order: 4,
        when: he.regex("view", new RegExp(`^${gA}`))
      }
    });
  }
  async run(t, n) {
    const i = t.get(Qs),
      r = t.get(m1),
      s = t.get(Sjn),
      o = n ?? i.selectedComposerId,
      a = i.getHandleIfLoaded(o),
      l = (a ? i.getComposerData(a) : void 0)?.latestChatGenerationUUID;
    l ? r.showReportFeedbackModal(l) : s.openPopup();
  }
};
ygm.ID = cLn;
var Sgm = ygm;
Ye(Sgm);
var kgm = class extends vt {
  constructor() {
    super({
      id: DYs,
      title: {
        value: "Resume Current Chat",
        original: "Resume Current Chat"
      }
    });
  }
  async run(e, t) {
    const n = e.get($R),
      i = e.get(Qs),
      r = e.get(pi),
      s = i.selectedComposerId;
    if (s) {
      const o = i.getHandleIfLoaded(s);
      if (!o) {
        r.warn("Cannot resume: composer not loaded");
        return;
      }
      try {
        n.resumeChat(o, {
          isAutoResume: t?.isAutoResume === !0
        });
      } catch (a) {
        r.warn(a instanceof Error ? a.message : "Cannot resume");
      }
    }
  }
};
re([Zs(DYs)], kgm.prototype, "run", null), Ye(kgm);
var wgm = class extends vt {
  constructor() {
    super({
      id: J$i,
      title: {
        value: "Update Composer Title",
        original: "Update Composer Title"
      }
    });
  }
  async run(e, t, n) {
    e.get(v_).updateComposerTitle(t, n);
  }
};
re([Zs(J$i)], wgm.prototype, "run", null), Ye(wgm);
var Cgm = class extends vt {
  constructor() {
    super({
      id: eHi,
      title: {
        value: "Update Composer Status",
        original: "Update Composer Status"
      }
    });
  }
  async run(e, t, n) {
    e.get(v_).updateComposerStatus(t, n);
  }
};
re([Zs(eHi)], Cgm.prototype, "run", null), Ye(Cgm);
var Tgm = class extends vt {
  constructor() {
    super({
      id: yWt,
      title: {
        value: "Open Composer",
        original: "Open Composer"
      }
    });
  }
  async run(e, t, n) {
    await e.get(Hh).openComposer(t, n);
  }
};
re([Zs(yWt)], Tgm.prototype, "run", null), Ye(Tgm);
var zNS = class extends vt {
  constructor() {
    super({
      id: QBu,
      title: {
        value: "Simulate slow model provider response (local backend only)",
        original: "Simulate slow model provider response (local backend only)"
      },
      category: Kn.Developer,
      f1: !0,
      precondition: wg
    });
  }
  async run(e) {
    const t = e.get(Tn),
      n = e.get(pi),
      i = Tyo.bindTo(t),
      r = !(i.get() ?? !1);
    i.set(r), n.info(r ? "Simulate slow provider response enabled (local backend only)." : "Simulate slow provider response disabled.");
  }
};
Ye(zNS);
var KNS = "cursor.developer.resetHasAcceptedMaxModeConfirmation",
  YNS = class extends vt {
    constructor() {
      super({
        id: KNS,
        title: {
          value: "Developer: Reset Max Mode Confirmation (model picker)",
          original: "Developer: Reset Max Mode Confirmation (model picker)"
        },
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      const t = e.get(Co),
        n = e.get(pi);
      t.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !1), n.info("Max mode confirmation reset; the picker will show the confirmation again when needed.");
    }
  };
Ye(YNS);
var Epa = class hLr extends vt {
  constructor() {
    super({
      id: hLr.ID,
      title: {
        value: hLr.LABEL,
        original: hLr.LABEL
      },
      f1: !0,
      precondition: he.or(wg, sy)
    });
  }
  async run(t) {
    const n = t.get(Qs),
      i = t.get(hn),
      r = t.get(pi),
      s = t.get(ei),
      o = t.get(ql),
      a = t.get(Mi);
    let c = n.selectedComposerId;
    const l = i.activeEditor;
    if (l instanceof eS && (c = l?.resource?.path ?? c), !c) {
      r.warn("No active chat to open transcript for.");
      return;
    }
    c = n.resolveComposerIdToSelected(c);
    const u = n.getHandleIfLoaded(c),
      p = (u ? n.getComposerData(u) : void 0)?.subagentInfo?.parentComposerId,
      g = s.getWorkspace(),
      f = await o$e(g, o),
      v = await hRo(a, r$e({
        transcriptsDir: f,
        conversationId: c,
        parentConversationId: p,
        preferJsonl: !0
      }));
    if (!v) {
      const b = xPh(f, c);
      r.warn(`No transcript found for this chat. Transcript may not have been saved yet.

Expected path: ${b.fsPath}`);
      return;
    }
    await i.openEditor({
      resource: v,
      options: {
        pinned: !1
      }
    });
  }
};
Epa.ID = ZBu, Epa.LABEL = "Developer: Open Agent Transcript for Current Chat";
var XNS = Epa;
Ye(XNS);
var YCr = class pLr extends vt {
  constructor() {
    super({
      id: pLr.ID,
      title: {
        value: pLr.LABEL,
        original: pLr.LABEL
      },
      category: Kn.Developer,
      f1: !1,
      precondition: he.and(nI.negate(), he.or(wg, sy))
    });
  }
  async run(t, n) {
    const i = t.get(pi),
      r = t.get(Uf),
      s = t.get(Mi),
      o = t.get(ql),
      a = t.get(Gn),
      c = t.get(Qs),
      l = t.get(hn),
      u = t.get(_n);
    let h = typeof n == "string" ? n : void 0;
    if (!h) {
      const p = l.activeEditor;
      p instanceof eS && (h = p?.resource?.path);
    }
    if (h || (h = c.selectedComposerId), !h) {
      i.warn("No active chat to export.");
      return;
    }
    h = c.resolveComposerIdToSelected(h);
    try {
      const p = c.getHandleIfLoaded(h);
      if (!p) {
        i.warn("No active chat to export.");
        return;
      }
      const g = p.data,
        f = LQi(g.name),
        v = new AN(u, g.composerId),
        b = {
          async getBlob(y, w) {
            const E = await v.getBlob(y, w);
            if (!E) throw new Error(`Missing blob: ${av(w)}`);
            return E;
          }
        };
      await lNS(y => $1h({
        conversationState: g.conversationState,
        blobStore: b,
        name: f,
        fileUri: y,
        fileService: s
      }), f, {
        fileDialogService: r,
        notificationService: i,
        pathService: o
      });
    } catch (p) {
      a.error("[composer] Failed to export chat:", p), i.error(`Failed to export chat: ${p instanceof Error ? p.message : "Unknown error"}`);
    }
  }
};
YCr.ID = TWt, YCr.LABEL = "Export Chat (Developer)", re([Zs(TWt)], YCr.prototype, "run", null);
var ZNS = YCr;
Ye(ZNS);
var XCr = class mLr extends vt {
  constructor() {
    super({
      id: mLr.ID,
      title: {
        value: mLr.LABEL,
        original: mLr.LABEL
      },
      category: Kn.Developer,
      f1: !0,
      precondition: he.and(nI.negate(), he.or(wg, sy))
    });
  }
  async run(t) {
    const n = t.get(Uf),
      i = t.get(Mi),
      r = t.get(pi),
      s = t.get(ei),
      o = t.get(Hh),
      a = t.get(Qs),
      c = t.get(_n),
      l = t.get(wt),
      u = t.get(OZ),
      h = t.get(Yh),
      p = t.get(Gn),
      g = await n.showOpenDialog({
        title: "Import Chat",
        filters: [{
          name: "Cursor Chat",
          extensions: ["json"]
        }],
        canSelectFiles: !0,
        availableFileSystems: [ft.file],
        canSelectMany: !1
      });
    if (!(!g || g.length === 0)) try {
      const f = await i.readFile(g[0]),
        v = JSON.parse(f.value.toString());
      if (v.version !== 1) {
        r.error("Unsupported chat export format");
        return;
      }
      const b = s.getWorkspace();
      if (b.folders.length === 0) {
        r.warn("Import Chat requires an open folder to import into.");
        return;
      }
      const y = fS(b),
        {
          composerId: w,
          importName: E
        } = await sKp(v, y, {
          storageService: c,
          composerService: o,
          composerDataService: a,
          instantiationService: l,
          selectedContextService: u,
          structuredLogService: h
        });
      r.info(`Chat "${E}" imported`);
      try {
        await o.openComposer(w);
      } catch (x) {
        p.warn("[composer] Failed to open imported chat:", x);
      }
    } catch (f) {
      p.error("[composer] Failed to import chat:", f), r.error(`Failed to import chat: ${f instanceof Error ? f.message : "Unknown error"}`);
    }
  }
};
XCr.ID = QYs, XCr.LABEL = "Import Chat... (Developer)", re([Zs(QYs)], XCr.prototype, "run", null);
var QNS = XCr;
Ye(QNS);
var ZCr = class gLr extends vt {
  constructor() {
    super({
      id: gLr.ID,
      title: {
        value: gLr.LABEL,
        original: gLr.LABEL
      },
      category: Kn.Developer,
      f1: !0,
      precondition: he.and(nI.negate(), he.or(wg, sy))
    });
  }
  async run(t, n) {
    const i = t.get(Uf),
      r = t.get(Mi),
      s = t.get(pi),
      o = t.get(ei),
      a = t.get(_n),
      c = t.get(Hh),
      l = t.get(Qs),
      u = t.get(wt),
      h = t.get(OZ),
      p = t.get(Yh),
      g = t.get(Gn);
    let f;
    if (typeof n == "string" && n.length > 0 ? f = Ae.file(n) : f = (await i.showOpenDialog({
      title: "Bulk Import Chats \u2014 pick directory of exported chats",
      canSelectFiles: !1,
      canSelectFolders: !0,
      canSelectMany: !1,
      availableFileSystems: [ft.file]
    }))?.[0], !f) return {
      imported: 0,
      failed: 0
    };
    const v = o.getWorkspace();
    if (v.folders.length === 0) return s.warn("Bulk Import Chats requires an open folder to import into."), {
      imported: 0,
      failed: 0
    };
    const b = fS(v);
    let y;
    try {
      y = ((await r.resolve(f)).children ?? []).filter(A => !A.isDirectory && A.name.toLowerCase().endsWith(".json")).map(A => ({
        name: A.name,
        resource: A.resource
      }));
    } catch (x) {
      const A = x instanceof Error ? x.message : String(x);
      return s.error(`Failed to read directory ${f.fsPath}: ${A}`), {
        imported: 0,
        failed: 0
      };
    }
    if (y.length === 0) return s.info(`No *.json chat exports found in ${f.fsPath}`), {
      imported: 0,
      failed: 0
    };
    let w = 0;
    const E = [];
    for (const x of y) try {
      const A = await r.readFile(x.resource),
        M = JSON.parse(A.value.toString());
      if (M.version !== 1) {
        E.push(`${x.name}: unsupported version ${M?.version}`);
        continue;
      }
      const {
        importName: D
      } = await sKp(M, b, {
        storageService: a,
        composerService: c,
        composerDataService: l,
        instantiationService: u,
        selectedContextService: h,
        structuredLogService: p
      });
      w++, g.info(`[composer] Bulk-import: ${x.name} \u2192 "${D}"`);
    } catch (A) {
      const M = A instanceof Error ? A.message : String(A);
      g.error(`[composer] Bulk-import failed for ${x.name}: ${M}`), E.push(`${x.name}: ${M}`);
    }
    return E.length === 0 ? s.info(`Bulk-imported ${w} chats from ${f.fsPath}`) : s.warn(`Bulk-import: ${w} succeeded, ${E.length} failed. First failures: ${E.slice(0, 3).join(" | ")}`), {
      imported: w,
      failed: E.length
    };
  }
};
ZCr.ID = JYs, ZCr.LABEL = "Bulk Import Chats from Directory... (Developer)", re([Zs(JYs)], ZCr.prototype, "run", null);
var JNS = ZCr;
Ye(JNS);
var Egm = class Leg extends vt {
  constructor() {
    super({
      id: Leg.ID,
      title: {
        value: "Delete Old Chats...",
        original: "Delete Old Chats..."
      },
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(Hh),
      r = t.get(Qs),
      s = t.get(_n),
      o = t.get(mra),
      a = t.get(pi),
      c = t.get(Gn),
      l = t.get(ec),
      u = await n.input({
        prompt: "Delete chats older than how many days?",
        value: "30",
        validateInput: y => {
          const w = parseInt(y, 10);
          return isNaN(w) || w < 1 ? Promise.resolve("Please enter a positive integer") : Promise.resolve(void 0);
        }
      });
    if (!u) return;
    const h = parseInt(u, 10),
      p = Date.now() - h * 24 * 60 * 60 * 1e3,
      f = r.allComposersData.allComposers.filter(y => (y.lastUpdatedAt ?? y.createdAt) < p);
    if (f.length === 0) {
      a.info(`No chats older than ${h} days found.`);
      return;
    }
    const v = await n.pick([{
      label: `Yes, delete ${f.length} chat(s)`,
      id: "confirm"
    }, {
      label: "Cancel",
      id: "cancel"
    }], {
      placeHolder: `Delete ${f.length} chat(s) older than ${h} days?`
    });
    if (!v || v.id === "cancel") return;
    const b = a.prompt(_i.Info, `Deleting ${f.length} old chat(s)...`, [], {
      sticky: !0
    });
    try {
      const y = Date.now();
      let w = 0;
      const E = f.length;
      c.info(`[DeleteOldChats] Starting deletion of ${E} chat(s) older than ${h} days`);
      for (const L of f) try {
        await new AN(s, L.composerId).clearLegacyCheckpoints(), await i.deleteComposer(L.composerId, !0), w++, (w % 10 === 0 || w === E) && (b.updateMessage(`Deleting old chats (${w}/${E})...`), c.info(`[DeleteOldChats] Progress: ${w}/${E}`));
      } catch (O) {
        c.error(`[DeleteOldChats] Failed to delete composer ${L.composerId}:`, O);
      }
      const x = ((Date.now() - y) / 1e3).toFixed(1);
      c.info(`[DeleteOldChats] Deletion took ${x}s`), await r.saveComposers();
      const A = await fKp({
        storageService: s,
        logService: c,
        updateMessage: L => b.updateMessage(L),
        logPrefix: "DeleteOldChats",
        messagePrefix: "GC Agent KV Blobs",
        isComposerLoaded: L => r.loadedComposers.getUntrackedSnapshot(L) !== void 0,
        readListedChatIds: () => vKp(s, () => o.listChatIdsInWorkspaceLists()),
        compaction: "reclaim"
      });
      b.close();
      const M = await aOy({
          storageService: s,
          quickInputService: n,
          notificationService: a,
          logService: c
        }),
        D = `Deleted ${w} chat(s) older than ${h} days in ${x}s. ${A}${M ? `. ${M}` : ""}`;
      c.info(`[DeleteOldChats] ${D}`), a.prompt(_i.Info, D, [{
        label: "Reload Window",
        run: () => l.reload()
      }]);
    } catch (y) {
      b.close(), c.error("[DeleteOldChats] Error during cleanup:", y), a.error(`Error deleting old chats: ${y}`);
    }
  }
};
Egm.ID = "developer.deleteOldChats";
var e2S = Egm;
Ye(e2S);
var Igm = class Neg extends vt {
  constructor() {
    super({
      id: Neg.ID,
      title: {
        value: "GC Agent KV Blobs",
        original: "GC Agent KV Blobs"
      },
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(_n),
      i = t.get(mra),
      r = t.get(Qs),
      s = t.get(pi),
      o = t.get(Gn),
      a = t.get(ec),
      c = s.prompt(_i.Info, "GC Agent KV Blobs: starting...", [], {
        sticky: !0
      });
    try {
      const l = await fKp({
        storageService: n,
        logService: o,
        updateMessage: u => c.updateMessage(u),
        logPrefix: "GCAgentKvBlobs",
        messagePrefix: "GC Agent KV Blobs",
        isComposerLoaded: u => r.loadedComposers.getUntrackedSnapshot(u) !== void 0,
        readListedChatIds: () => vKp(n, () => i.listChatIdsInWorkspaceLists())
      });
      c.close(), s.prompt(_i.Info, l, [{
        label: "Reload Window",
        run: () => a.reload()
      }]);
    } catch (l) {
      c.close(), o.error("[GCAgentKvBlobs] Error:", l), s.error(`GC Agent KV Blobs failed: ${l}`);
    }
  }
};
Igm.ID = "developer.gcAgentKvBlobs";
var t2S = Igm;
Ye(t2S), xi.registerCommand(kBu, async (e, t) => {
  const n = e.get(Hh),
    i = e.get(LN),
    r = e.get(Yo),
    s = e.get(Qs),
    o = e.get(ec),
    a = typeof t == "string" ? t : t?.composerId;
  if (!a) return;
  const c = s.getHandleIfLoaded(a),
    l = c ? s.getComposerData(c) : void 0,
    u = (typeof t == "string" ? void 0 : t?.source) ?? (l?.status === "completed" ? "composer.notifications.completed" : "composer.notifications.pendingAction");
  if (r.trackEvent("systemNotification.clicked", {
    composerId: a,
    source: u
  }), l?.isBestOfNSubcomposer === !0 || l?.isBestOfNParent === !0 || (l?.subComposerIds?.length ?? 0) > 0) {
    await o.focus(rn, {
      force: !0
    });
    return;
  }
  e.get(nr).isGlass ? await e.get(Wn).executeCommand("glass.openAgentById", a) : await n.openComposer(a);
});
async function xgm(e, t, n) {
  const i = e.get($f),
    r = e.get(Yo),
    s = e.get(pi),
    o = e.get(Mc),
    a = t?.composerId,
    c = t?.approvalId;
  if (!(!a || !c)) {
    r.trackEvent("systemNotification.clicked", {
      composerId: a,
      source: "composer.notifications.cloudApproval",
      action: n === "approved" ? "approve" : "deny"
    });
    try {
      if (n === "approved") {
        const u = await i.fetchCloudAgentApproval({
          approvalId: c,
          agentId: a
        });
        if (u.state !== void 0 && u.state !== "pending") {
          s.info(zor);
          return;
        }
        const {
          confirmed: h
        } = await o.confirm({
          type: "warning",
          title: u.approval === void 0 ? "Allow this action?" : O6_(u.approval),
          message: u.approval === void 0 ? "A cloud agent is waiting for your approval." : F6_(u.approval),
          detail: u.summary,
          primaryButton: "Allow",
          cancelButton: "Cancel"
        });
        if (!h) return;
      }
      (await i.resolveCloudAgentApproval({
        agentId: a,
        approvalId: c,
        decision: n
      })) || s.info(zor);
    } catch (l) {
      const u = B6_(l, n);
      u.severity === "info" ? s.info(u.message) : s.warn(u.message);
    }
  }
}
xi.registerCommand(wBu, async (e, t) => {
  await xgm(e, t, "approved");
}), xi.registerCommand(CBu, async (e, t) => {
  await xgm(e, t, "denied");
}), xi.registerCommand(PYs, async (e, t) => {
  const n = e.get(Qs),
    i = e.get(Yo),
    r = e.get(yz),
    s = typeof t == "string" ? t : t?.composerId;
  if (!s) return;
  i.trackEvent("systemNotification.clicked", {
    composerId: s,
    source: "composer.notifications.pendingAction",
    action: "accept"
  });
  const o = n.getHandleIfLoaded(s);
  if (!o) return;
  const a = n.getComposerCapability(o, fs.TOOL_FORMER);
  if (a) {
    const c = a.getPendingUserDecisionGroup()();
    for (const l of c) {
      const u = a.getBubbleIdByToolCallId(l.toolCallId);
      if (u) {
        let h = !1;
        if (l.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2) {
          const p = r.getTerminalReviewModelForBubble(o, u);
          p && (p.setSelectedOption(cT.RUN), h = !0);
        } else if (l.clientSideTool === ct.MCP || l.clientSideTool === ct.CALL_MCP_TOOL) {
          const p = r.getMCPReviewModelForBubble(o, u);
          p && (p.setSelectedOption(KD.RUN), h = !0);
        }
        h || a.acceptToolCall(l.toolCallId);
      }
    }
  }
}), xi.registerCommand(LYs, async (e, t) => {
  const n = e.get(Qs),
    i = e.get(Yo),
    r = e.get(yz),
    s = typeof t == "string" ? t : t?.composerId;
  if (!s) return;
  i.trackEvent("systemNotification.clicked", {
    composerId: s,
    source: "composer.notifications.pendingAction",
    action: "reject"
  });
  const o = n.getHandleIfLoaded(s);
  if (!o) return;
  const a = c => {
    const l = n.getComposerCapability(c, fs.TOOL_FORMER);
    if (l) {
      const u = l.getPendingUserDecisionGroup()();
      for (const h of u) {
        const p = l.getBubbleIdByToolCallId(h.toolCallId);
        if (p) {
          let g = !1;
          if (h.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2) {
            const f = r.getTerminalReviewModelForBubble(c, p);
            f && (f.setSelectedOption(cT.SKIP), g = !0);
          } else if (h.clientSideTool === ct.MCP || h.clientSideTool === ct.CALL_MCP_TOOL) {
            const f = r.getMCPReviewModelForBubble(c, p);
            f && (f.setSelectedOption(KD.SKIP), g = !0);
          }
          g || l.rejectToolCall(h.toolCallId);
        }
      }
    }
  };
  a(o), await ypa(n, o, c => {
    a(c);
  });
});
var Agm = class extends vt {
  constructor() {
    super({
      id: NYs,
      title: {
        value: "Get Composer Handle By Id",
        original: "Get Composer Handle By Id"
      }
    });
  }
  async run(e, t) {
    return e.get(Qs).getComposerHandleById(t);
  }
};
re([Zs(NYs)], Agm.prototype, "run", null), Ye(Agm);