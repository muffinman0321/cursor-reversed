var zxb = class extends ln {
  constructor() {
    super({
      id: aEn,
      title: {
        value: "Export Transcript",
        original: "Export Transcript"
      },
      f1: !1,
      icon: yt.saveAll,
      menu: {
        id: Nt.ViewTitle,
        group: "1_chatTools",
        order: 1,
        when: ft.and(ft.regex("view", new RegExp(`^${pD}`)), ft.has("composerIsBackgroundMode").negate())
      }
    });
  }
  async run(t, e) {
    const n = t.get(no),
      i = t.get(Vr),
      r = t.get(Zy),
      s = t.get($r),
      o = t.get(Zr),
      a = t.get(_c),
      l = t.get(yd),
      c = t.get(sr),
      u = t.get(mr),
      d = t.get(zT),
      h = t.get(AV),
      p = t.get(Ni),
      f = t.get(ES);
    let g = typeof e == "string" ? e : void 0;
    if (!g) {
      const W = u.activeEditor;
      W instanceof jk && (g = W?.resource?.path);
    }
    if (g || (g = n.selectedComposerId), !g) {
      s.info("No chat content to export.");
      return;
    }
    g = n.resolveComposerIdToSelected(g);
    const _ = n.getHandleIfLoaded(g);
    if (!_) return;
    let b = n.getComposerData(_);
    if (b?.createdFromBackgroundAgent?.bcId) {
      s.info("Export is not available for Cloud Agent chats.");
      return;
    }
    let S;
    if (b && b.fullConversationHeadersOnly.length > 0) try {
      const W = b.fullConversationHeadersOnly[0].bubbleId;
      S = await n.getConversationFromBubble(_, W);
    } catch (W) {
      f.error("[composer] Failed to load full conversation for export, falling back to loaded conversation", W);
    }
    if ((!S || S.length === 0) && (S = n.getLoadedConversation(_)), !S || S.length === 0) {
      s.info("No chat content to export.");
      return;
    }
    const k = b?.name || "Untitled Chat",
      w = new Date(),
      T = w.toLocaleDateString(),
      I = w.toLocaleTimeString(void 0, {
        hour12: !1,
        timeZoneName: "short"
      }),
      P = `cursor_${k.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/_+/g, "_").substring(0, 32).replace(/^_+|_+$/g, "")}.md`,
      M = await l.userHome({
        preferLocal: !0
      }),
      N = st.joinPath(M, "Downloads"),
      O = st.joinPath(N, P);
    let U = `# ${k}
_Exported on ${T} at ${I} from Cursor (${a.version})_

---

`,
      j,
      $ = "";
    for (const W of S) {
      const z = W.type === qr.HUMAN ? "User" : "Cursor",
        K = W.text || "",
        G = W.toolFormerData?.tool === St.ASK_QUESTION;
      if (!K.trim() && (!W.codeBlocks || W.codeBlocks.length === 0) && !G) continue;
      let Y = "";
      if (K.trim() && (Y += K + `

`), G) {
        const Q = W.toolFormerData;
        Q.params && (Y += DiI(Q.params, Q.result));
      }
      if (W.codeBlocks && W.codeBlocks.length > 0) for (const Q of W.codeBlocks) {
        const {
          content: X,
          languageId: ee
        } = Q;
        if (X && X.trim() !== "") {
          const te = (ee ?? "").trim();
          Y += "```" + te + `
` + X + "\n```\n\n";
        }
      }
      Y.trim() !== "" && (j === void 0 && (j = z), z === j ? $ += Y : ($.trim() !== "" && (U += `**${j}**

` + $), U += `---

`, j = z, $ = Y));
    }
    $.trim() !== "" && (U += `**${j}**

` + $);
    let H;
    exb(d.enablement) && (H = await nxb({
      agentHostProviderService: h,
      conversationId: g,
      logService: p,
      logPrefix: "[composer] Export Transcript"
    }), H !== void 0 && (U = qnI(U, H)));
    try {
      const W = await r.showSaveDialog({
        saveLabel: "Export",
        title: "Export Transcript",
        defaultUri: O,
        filters: [{
          name: "Markdown",
          extensions: ["md"]
        }]
      });
      if (W) try {
        await i.writeFile(W, Ar.fromString(U)), H !== void 0 && (await i.writeFile(txb(W), Ar.fromString(H.json))), s.notify({
          severity: ii.Info,
          message: H === void 0 ? `Chat exported to ${W.fsPath}` : `Chat exported to ${W.fsPath} with ${H.invocationCount} captured model requests`,
          actions: {
            primary: [{
              id: "open.exported.chat",
              label: "Open",
              tooltip: "Open exported chat",
              class: void 0,
              enabled: !0,
              run: () => {
                c.executeCommand("vscode.open", W);
              }
            }]
          }
        }), o.trackEvent("composer.export_chat");
      } catch (z) {
        s.error(`Failed to export chat: ${z.message}`);
      }
    } catch (W) {
      f.error("Error in export dialog:", W), s.error("Could not open save dialog");
    }
  }
};
Ae([la(aEn)], zxb.prototype, "run", null);
var Vxb = class extends ln {
  constructor() {
    super({
      id: ZGt,
      title: {
        value: "Share Transcript",
        original: "Share Transcript"
      },
      f1: !1,
      icon: yt.link,
      precondition: Vzt,
      menu: {
        id: Nt.ViewTitle,
        group: "1_chatTools",
        order: 2,
        when: ft.and(ft.regex("view", new RegExp(`^${pD}`)), ft.has("composerIsBackgroundMode").negate(), Vzt)
      }
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(r0),
      r = t.get($r),
      s = t.get(Wf),
      o = t.get(Ni),
      a = t.get(no),
      l = t.get(ts),
      c = t.get(cs),
      u = t.get(Y_),
      h = $Iw(t, typeof e == "string" ? e : void 0);
    if (!h.success) {
      r.info(h.reason);
      return;
    }
    const {
        composerId: p,
        composerData: f,
        visibilityOptions: g,
        teamId: _
      } = h,
      b = a.getHandleIfLoaded(p);
    if (!b) {
      r.info("Cannot share: composer is not loaded");
      return;
    }
    const y = f.name ?? "Untitled Chat",
      S = HIw(g),
      k = (async () => {
        try {
          const N = await l.getTeams();
          return _ !== void 0 ? N.find(O => O.id === _)?.name : void 0;
        } catch (N) {
          o.warn("[ShareChatAction] Failed to fetch team info for share transcript", N);
          return;
        }
      })(),
      w = ({
        shareId: N,
        shareUrl: O,
        shareVisibility: U
      } = {}) => {
        a.updateComposerDataSetStore(b, j => {
          j("shareId", N), j("shareUrl", O), j("shareVisibility", U);
        });
      };
    let T = f.shareId,
      I = f.shareUrl,
      A = f.shareVisibility ?? S;
    const P = async N => {
      const O = await n.shareConversation(b, y, N),
        U = await k,
        j = FJt(N, U);
      return w({
        shareId: O.shareId,
        shareUrl: O.shareUrl,
        shareVisibility: N
      }), {
        shareId: O.shareId,
        shareUrl: O.shareUrl,
        visibility: N,
        description: j,
        linkLabel: M2s(N)
      };
    };
    try {
      const N = await n.listOwnSharedConversationsForComposer(p);
      if (N.length > 0) {
        const O = N[0],
          U = T === O.shareId && A === O.visibility && I !== void 0 && I.length > 0;
        T = O.shareId, U || (I = O.shareUrl), A = O.visibility, w({
          shareId: T,
          shareUrl: I,
          shareVisibility: A
        });
      }
    } catch (N) {
      o.warn("[ShareChatAction] Failed to reconcile existing shared conversations", N);
    }
    const M = !!(T && I);
    if (c.isGlass) {
      const N = await k,
        O = GIw(g),
        U = M ? A : S,
        j = qIw(U, M),
        $ = U === N4.TEAM ? "team" : "public";
      u.showManageSharingModal({
        shareUrl: M ? I : void 0,
        agentName: y,
        title: O ? "Sharable link" : M2s(U),
        accessDescription: O ? t4i(j, N) : FJt(U, N),
        control: O ? "dropdown" : "switch",
        access: j,
        switchOnAccess: O ? void 0 : $,
        optionDescriptions: O ? {
          private: t4i("private", N),
          team: t4i("team", N),
          public: t4i("public", N)
        } : void 0,
        onChangeAccess: async H => {
          if (H === "private") return await n.deleteOwnSharedConversationsForComposer(p, T), T = void 0, I = void 0, A = S, w(), {
            title: O ? "Sharable link" : M2s(S),
            description: O ? t4i("private", N) : FJt(S, N),
            access: "private"
          };
          const W = zIw(H);
          if (T) return I = (await n.updateSharedConversationVisibility(T, W)).shareUrl, A = W, w({
            shareId: T,
            shareUrl: I,
            shareVisibility: W
          }), {
            shareUrl: I,
            title: O ? "Sharable link" : M2s(W),
            description: FJt(W, N),
            access: H
          };
          const z = await P(W);
          return T = z.shareId, I = z.shareUrl, A = z.visibility, {
            shareUrl: z.shareUrl,
            title: O ? "Sharable link" : z.linkLabel,
            description: z.description,
            access: H
          };
        }
      });
      return;
    }
    try {
      if (!M) {
        const U = await P(WIw(g));
        T = U.shareId, I = U.shareUrl, A = U.visibility;
      }
      if (!I || !T) {
        r.error("Failed to share transcript. Try again later.");
        return;
      }
      const N = await k;
      if ((await i.openDialog({
        title: kZl(y),
        width: "420px",
        dialogClass: "pretty-dialog-modal--no-top-margin",
        dialogParentClass: "pretty-dialog-parent--center",
        noEnterToSubmit: !0,
        message: [{
          type: "copyableValue",
          message: I,
          value: I,
          copyAriaLabel: "Copy transcript link",
          onCopy: async () => {
            I && (await s.writeText(I));
          }
        }, {
          message: FJt(A, N),
          isDeemphasized: !0
        }],
        extraButtons: [{
          id: "unshare",
          label: "Stop sharing",
          onClick: async () => {
            try {
              await n.deleteOwnSharedConversationsForComposer(p, T), w();
            } catch (U) {
              throw r.error("Failed to unshare transcript. Try again later."), o.error("[ShareChatAction] Failed to stop sharing transcript", U), U;
            }
          }
        }],
        primaryButton: {
          id: "done",
          label: "Done"
        }
      })) === "unshare") return;
    } catch (N) {
      r.error(d0v(N)), o.error("[ShareChatAction] Manage Sharing dialog failed", N);
    }
  }
};
Ae([la(ZGt)], Vxb.prototype, "run", null);
var Kxb = class extends ln {
  constructor() {
    super({
      id: a8a,
      title: {
        value: "Fork Shared Chat",
        original: "Fork Shared Chat"
      },
      f1: !0,
      precondition: Vzt
    });
  }
  async run(t) {
    const e = t.get(ep),
      i = await t.get(Pl).input({
        prompt: "Enter shared chat ID or URL",
        placeHolder: "e.g., abc123 or https://cursor.com/s/abc123",
        validateInput: async s => {
          if (!s.trim()) return "Share ID cannot be empty";
        }
      });
    if (!i) return;
    const r = i.includes("/s/") ? i.split("/s/").pop()?.split(/[?#]/)[0] : i.trim();
    r && (await e.forkSharedConversation(r, {
      insertSelection: !1,
      openInNewTab: !0
    }));
  }
};
Ae([la(a8a)], Kxb.prototype, "run", null), Ht(Bxb), Ht(Uxb), Ht(jxb), Ht($xb);
var Yxb = class extends ln {
  constructor() {
    super({
      id: gEn,
      title: {
        value: "More Actions",
        original: "More Actions"
      },
      f1: !1
    });
  }
  async run(t, e) {
    const n = t.get(Og),
      i = t.get(Dr),
      r = t.get(no),
      s = t.get(Db),
      o = r.selectedComposerId,
      a = `${pD}.${o}`,
      l = al(),
      {
        anchor: c,
        targetWindow: u
      } = LiI(e, l),
      d = IGc(u.document),
      h = d ?? IGc(l.document) ?? IGc(Ut.document);
    if (!h) return;
    const p = d ?? h,
      f = i.createScoped(p);
    f.createKey("view", a);
    const g = s.createMenu(Nt.ViewTitle, f),
      _ = g.getActions({
        shouldForwardArgs: !0
      }),
      b = new Set([Z_e, Jne, zki]),
      y = [];
    for (const [S, k] of _) {
      if (S === lKi) continue;
      const w = k.filter(T => !b.has(T.id));
      w.length > 0 && (y.length > 0 && y.push(new Qh()), y.push(...w));
    }
    g.dispose(), n.showContextMenu({
      getAnchor: () => c,
      getActions: () => y
    });
  }
};
Yxb.ID = gEn;
function IGc(t) {
  return t ? Vc(t.body) ? t.body : Vc(t.documentElement) ? t.documentElement : null : null;
}
function NiI(t) {
  return !t || typeof t != "object" ? !1 : Wte(t.browserEvent);
}
function LiI(t, e) {
  const n = e ?? Ut;
  if (t && typeof t == "object") {
    const r = t;
    if (Vc(r.currentTarget)) {
      const a = Qr(r.currentTarget) ?? n;
      return {
        anchor: r.currentTarget,
        targetWindow: a
      };
    }
    const s = t;
    if (Vc(s.target)) {
      const a = Qr(s.target) ?? n;
      return {
        anchor: s.target,
        targetWindow: a
      };
    }
    if (NiI(t)) {
      const a = t.browserEvent?.view ?? n;
      return {
        anchor: t,
        targetWindow: a
      };
    }
    if (Wte(t)) {
      const a = t.view ?? n;
      return {
        anchor: new rT(a, t),
        targetWindow: a
      };
    }
    const o = t;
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
Ht(Yxb), Ht(Hxb), Ht(Wxb), Ht(Gxb), Ht(EGc), Ht(zxb), Ht(Vxb), Ht(Kxb), Ht(qxb), Gi.appendMenuItem(Nt.ViewTitle, {
  command: {
    id: Z_e,
    title: "New Chat",
    icon: yt.addTwo
  },
  alt: {
    id: yfn,
    title: "Replace Chat",
    icon: yt.addTwo
  },
  group: lKi,
  when: ft.and(ft.regex("view", new RegExp(`^${pD}`))),
  order: 2
}), Gi.appendMenuItem(Nt.ViewTitle, {
  command: {
    id: "workbench.action.toggleAuxiliaryBar",
    title: "Toggle Chat Pane"
  },
  group: "0_a_visibility",
  when: ft.and(ft.regex("view", new RegExp(`^${pD}`))),
  order: 1
}), Gi.appendMenuItem(Nt.ViewTitle, {
  command: {
    id: "workbench.action.maximizeChatSize",
    title: "Maximize Chat",
    toggled: ft.equals("agentChatMaximized", !0)
  },
  group: "0_a_visibility",
  when: ft.and(ft.regex("view", new RegExp(`^${pD}`))),
  order: 2
});
var Xxb = class extends ln {
  constructor() {
    super({
      id: XYr,
      title: {
        value: "Open Agent as Pane",
        original: "Open Agent as Pane"
      },
      f1: !0,
      icon: yt.layoutSidebarRight
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(no),
      r = t.get(mr),
      s = t.get(Zr);
    let o = typeof e == "string" ? e : void 0;
    if (!o) {
      const a = r.activeEditor;
      a instanceof jk && (o = a?.resource?.path);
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
Ae([la("composer.openAsPane")], Xxb.prototype, "run", null);
var OiI = class extends ln {
    constructor() {
      super({
        id: lEn,
        title: {
          value: "Copy Request ID",
          original: "Copy Request ID"
        },
        f1: !1
      });
    }
    async run(t, e) {
      const n = t.get(Wf),
        i = t.get(no),
        r = t.get(Uy),
        s = t.get(mr),
        o = Qxb(i, r, s, e);
      n.writeText(o ?? "No request ID found");
    }
  },
  FiI = class extends ln {
    constructor() {
      super({
        id: XXp,
        title: {
          value: "Copy Request ID",
          original: "Copy Request ID"
        },
        f1: !1,
        menu: {
          id: Nt.ViewTitle,
          group: "1_chatTools",
          order: 3,
          when: ft.regex("view", new RegExp(`^${pD}`))
        }
      });
    }
    async run(t) {
      await t.get(sr).executeCommand(lEn, {
        kind: "pane"
      });
    }
  },
  BiI = class extends ln {
    constructor() {
      super({
        id: l8a,
        title: {
          value: "Copy Request ID",
          original: "Copy Request ID"
        },
        f1: !1
      });
    }
    async run(t, e) {
      const n = t.get(sr),
        i = e?.scheme === Mt.composer ? {
          kind: "composerId",
          composerId: e.path
        } : {
          kind: "editor"
        };
      await n.executeCommand(lEn, i);
    }
  };
Ht(Xxb), Ht(OiI), Ht(FiI), Ht(BiI);
function UiI(t) {
  return typeof t == "string" ? {
    kind: "composerId",
    composerId: t
  } : st.isUri(t) ? t.scheme === Mt.composer ? {
    kind: "composerId",
    composerId: t.path
  } : void 0 : t;
}
function jiI(t, e, n, i) {
  const r = UiI(i);
  if (r?.kind === "composerId") return t.resolveComposerIdToSelected(r.composerId);
  let s = t.selectedComposerId;
  const o = t.selectedComposerIds,
    a = t.getLastFocusedComposerIds();
  if (r?.kind === "pane") {
    const l = o.filter(u => e.getComposerLocation(u) === "pane");
    s = a.find(u => l.includes(u)) ?? l[0] ?? s;
  } else {
    const l = n.activeEditor;
    if (l instanceof jk) s = l.composerId;else if (r?.kind === "editor") {
      const c = o.filter(d => e.getComposerLocation(d) === "editor");
      s = a.find(d => c.includes(d)) ?? c[0] ?? s;
    }
  }
  return s ? t.resolveComposerIdToSelected(s) : void 0;
}
function Qxb(t, e, n, i) {
  const r = jiI(t, e, n, i);
  if (!r) return;
  const s = t.getHandleIfLoaded(r),
    o = s ? t.getComposerData(s) : void 0;
  return o?.latestChatGenerationUUID ?? o?.createdFromBackgroundAgent?.bcId;
}
var xGc = "composer.openPromptQuality",
  $iI = "composer.openPromptQualityFromPane",
  HiI = class extends ln {
    constructor() {
      super({
        id: sQp,
        title: {
          value: "Open Terminal in Worktree",
          original: "Open Terminal in Worktree"
        },
        f1: !1
      });
    }
    async run(t) {
      const e = t.get(no),
        n = t.get(sr),
        i = e.selectedComposerId,
        r = e.resolveComposerIdToSelected(i),
        s = e.getHandleIfLoaded(r),
        a = (s ? e.getComposerData(s) : void 0)?.gitWorktree?.worktreePath;
      a && (await n.executeCommand("workbench.action.terminal.newWithCwd", {
        cwd: a
      }));
    }
  };
Ht(HiI), us.registerCommand("composer.splitEditorWithNewComposer", async (t, e, n) => {
  const i = t.get(ep),
    r = t.get(_n);
  if (!(e instanceof jk)) return;
  const s = await i.createComposer({
    openInNewTab: !1
  });
  if (!s) return;
  const o = r.createInstance(jk, s.composerId);
  await n.replaceEditors([{
    editor: e,
    replacement: r.createInstance(pC, void 0, void 0, e, o),
    forceReplaceDirty: !0
  }]);
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: Z_e,
    title: "New Agent",
    icon: yt.addTwo
  },
  alt: {
    id: yfn,
    title: "Replace Agent",
    icon: yt.addTwo
  },
  group: lKi,
  when: Ih.Scheme.isEqualTo(Mt.composer),
  order: 1
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: XGt,
    title: "Show Chat History",
    icon: yt.historyTwo
  },
  group: lKi,
  when: ft.and(Ih.Scheme.isEqualTo(Mt.composer), Sof.negate()),
  order: 2
}), nv(oKi.ID, oKi, 0), Il(class extends xu {
  constructor() {
    super({
      id: s8a,
      label: "Investigate Error in Chat",
      alias: "Investigate Error in Chat",
      precondition: ft.and(rxb, ft.has("composerFocused").negate(), ft.has("chatModeMenuFocused").negate()),
      kbOpts: {
        primary: vQp,
        weight: 1400
      }
    });
  }
  async run(e, n) {
    const i = e.get(ep),
      r = sxb(n, e.get(q3));
    r && i.fixLinterErrorWithAI({
      errorMessage: r.message,
      editorUri: r.resource.toString(),
      range: new zt(r.startLineNumber, r.startColumn, r.endLineNumber, r.endColumn),
      addToCurrent: !0,
      editor: n
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: nEd,
      title: {
        value: "Disable Fallback Models",
        original: "Disable Fallback Models"
      },
      f1: !0,
      icon: yt.close
    });
  }
  async run(e) {
    e.get(L0).allowModelFallbacks.set(!1, void 0);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: iEd,
      title: {
        value: "Increment Shown Model Fallbacks Count",
        original: "Increment Shown Model Fallbacks Count"
      },
      f1: !0,
      icon: yt.add
    });
  }
  async run(e) {
    const n = e.get(L0);
    n.numberOfTimesShownFallbackModelWarning.set(n.numberOfTimesShownFallbackModelWarning.get() + 1, void 0);
  }
});
var Zxb = class vfy extends ln {
  constructor() {
    super({
      id: vfy.ID,
      title: {
        value: "Give Feedback",
        original: "Give Feedback"
      },
      f1: !1,
      menu: {
        id: Nt.ViewTitle,
        group: "1_chatTools",
        order: 4,
        when: ft.regex("view", new RegExp(`^${pD}`))
      }
    });
  }
  async run(e, n) {
    const i = e.get(no),
      r = e.get(Y_),
      s = e.get(sKi),
      o = n ?? i.selectedComposerId,
      a = i.getHandleIfLoaded(o),
      c = (a ? i.getComposerData(a) : void 0)?.latestChatGenerationUUID;
    c ? r.showReportFeedbackModal(c) : s.openPopup();
  }
};
Zxb.ID = zki;
var Jxb = Zxb;
Ht(Jxb);
var eAb = class extends ln {
  constructor() {
    super({
      id: c8a,
      title: {
        value: "Resume Current Chat",
        original: "Resume Current Chat"
      }
    });
  }
  async run(t, e) {
    const n = t.get(L0),
      i = t.get(no),
      r = t.get($r),
      s = i.selectedComposerId;
    if (s) {
      const o = i.getHandleIfLoaded(s);
      if (!o) {
        r.warn("Cannot resume: composer not loaded");
        return;
      }
      try {
        n.resumeChat(o, {
          isAutoResume: e?.isAutoResume === !0
        });
      } catch (a) {
        r.warn(a instanceof Error ? a.message : "Cannot resume");
      }
    }
  }
};
Ae([la(c8a)], eAb.prototype, "run", null), Ht(eAb);
var tAb = class extends ln {
  constructor() {
    super({
      id: ZYr,
      title: {
        value: "Update Composer Title",
        original: "Update Composer Title"
      }
    });
  }
  async run(t, e, n) {
    t.get(Uy).updateComposerTitle(e, n);
  }
};
Ae([la(ZYr)], tAb.prototype, "run", null), Ht(tAb);
var nAb = class extends ln {
  constructor() {
    super({
      id: JYr,
      title: {
        value: "Update Composer Status",
        original: "Update Composer Status"
      }
    });
  }
  async run(t, e, n) {
    t.get(Uy).updateComposerStatus(e, n);
  }
};
Ae([la(JYr)], nAb.prototype, "run", null), Ht(nAb);
var iAb = class extends ln {
  constructor() {
    super({
      id: hEn,
      title: {
        value: "Open Composer",
        original: "Open Composer"
      }
    });
  }
  async run(t, e, n) {
    await t.get(ep).openComposer(e, n);
  }
};
Ae([la(hEn)], iAb.prototype, "run", null), Ht(iAb);
var WiI = class extends ln {
  constructor() {
    super({
      id: RQp,
      title: {
        value: "Simulate slow model provider response (local backend only)",
        original: "Simulate slow model provider response (local backend only)"
      },
      category: Zi.Developer,
      f1: !0,
      precondition: ch
    });
  }
  async run(t) {
    const e = t.get(Dr),
      n = t.get($r),
      i = hnl.bindTo(e),
      r = !(i.get() ?? !1);
    i.set(r), n.info(r ? "Simulate slow provider response enabled (local backend only)." : "Simulate slow provider response disabled.");
  }
};
Ht(WiI);
var GiI = "cursor.developer.resetHasAcceptedMaxModeConfirmation",
  qiI = class extends ln {
    constructor() {
      super({
        id: GiI,
        title: {
          value: "Developer: Reset Max Mode Confirmation (model picker)",
          original: "Developer: Reset Max Mode Confirmation (model picker)"
        },
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      const e = t.get(ia),
        n = t.get($r);
      e.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !1), n.info("Max mode confirmation reset; the picker will show the confirmation again when needed.");
    }
  };
Ht(qiI);
var AGc = class uoo extends ln {
  constructor() {
    super({
      id: uoo.ID,
      title: {
        value: uoo.LABEL,
        original: uoo.LABEL
      },
      f1: !0,
      precondition: ft.or(ch, Sm)
    });
  }
  async run(e) {
    const n = e.get(no),
      i = e.get(mr),
      r = e.get($r),
      s = e.get(kr),
      o = e.get(yd),
      a = e.get(Vr);
    let l = n.selectedComposerId;
    const c = i.activeEditor;
    if (c instanceof jk && (l = c?.resource?.path ?? l), !l) {
      r.warn("No active chat to open transcript for.");
      return;
    }
    l = n.resolveComposerIdToSelected(l);
    const u = n.getHandleIfLoaded(l),
      h = (u ? n.getComposerData(u) : void 0)?.subagentInfo?.parentComposerId,
      p = s.getWorkspace(),
      f = await Dze(p, o),
      g = await $ml(a, olt({
        transcriptsDir: f,
        conversationId: l,
        parentConversationId: h,
        preferJsonl: !0
      }));
    if (!g) {
      const _ = CIf(f, l);
      r.warn(`No transcript found for this chat. Transcript may not have been saved yet.

Expected path: ${_.fsPath}`);
      return;
    }
    await i.openEditor({
      resource: g,
      options: {
        pinned: !1
      }
    });
  }
};
AGc.ID = AQp, AGc.LABEL = "Developer: Open Agent Transcript for Current Chat";
var ziI = AGc;
Ht(ziI);
var lXs = class doo extends ln {
  constructor() {
    super({
      id: doo.ID,
      title: {
        value: doo.LABEL,
        original: doo.LABEL
      },
      category: Zi.Developer,
      f1: !1,
      precondition: ft.and(BA.negate(), ft.or(ch, Sm))
    });
  }
  async run(e, n) {
    const i = e.get($r),
      r = e.get(Zy),
      s = e.get(Vr),
      o = e.get(yd),
      a = e.get(Ni),
      l = e.get(no),
      c = e.get(mr),
      u = e.get(yi);
    let d = typeof n == "string" ? n : void 0;
    if (!d) {
      const h = c.activeEditor;
      h instanceof jk && (d = h?.resource?.path);
    }
    if (d || (d = l.selectedComposerId), !d) {
      i.warn("No active chat to export.");
      return;
    }
    d = l.resolveComposerIdToSelected(d);
    try {
      const h = l.getHandleIfLoaded(d);
      if (!h) {
        i.warn("No active chat to export.");
        return;
      }
      const p = h.data,
        f = Iat(p.name),
        g = new UD(u, p.composerId),
        _ = {
          async getBlob(b, y) {
            const S = await g.getBlob(b, y);
            if (!S) throw new Error(`Missing blob: ${av(y)}`);
            return S;
          }
        };
      await biI(b => Cul({
        conversationState: p.conversationState,
        blobStore: _,
        name: f,
        fileUri: b,
        fileService: s
      }), f, {
        fileDialogService: r,
        notificationService: i,
        pathService: o
      });
    } catch (h) {
      a.error("[composer] Failed to export chat:", h), i.error(`Failed to export chat: ${h instanceof Error ? h.message : "Unknown error"}`);
    }
  }
};
lXs.ID = vEn, lXs.LABEL = "Export Chat (Developer)", Ae([la(vEn)], lXs.prototype, "run", null);
var ViI = lXs;
Ht(ViI);
var cXs = class hoo extends ln {
  constructor() {
    super({
      id: hoo.ID,
      title: {
        value: hoo.LABEL,
        original: hoo.LABEL
      },
      category: Zi.Developer,
      f1: !0,
      precondition: ft.and(BA.negate(), ft.or(ch, Sm))
    });
  }
  async run(e) {
    const n = e.get(Zy),
      i = e.get(Vr),
      r = e.get($r),
      s = e.get(kr),
      o = e.get(ep),
      a = e.get(no),
      l = e.get(yi),
      c = e.get(_n),
      u = e.get(TG),
      d = e.get(qh),
      h = e.get(Ni),
      p = await n.showOpenDialog({
        title: "Import Chat",
        filters: [{
          name: "Cursor Chat",
          extensions: ["json"]
        }],
        canSelectFiles: !0,
        availableFileSystems: [Mt.file],
        canSelectMany: !1
      });
    if (!(!p || p.length === 0)) try {
      const f = await i.readFile(p[0]),
        g = JSON.parse(f.value.toString());
      if (g.version !== 1) {
        r.error("Unsupported chat export format");
        return;
      }
      const _ = s.getWorkspace();
      if (_.folders.length === 0) {
        r.warn("Import Chat requires an open folder to import into.");
        return;
      }
      const b = _w(_),
        {
          composerId: y,
          importName: S
        } = await ixb(g, b, {
          storageService: l,
          composerService: o,
          composerDataService: a,
          instantiationService: c,
          selectedContextService: u,
          structuredLogService: d
        });
      r.info(`Chat "${S}" imported`);
      try {
        await o.openComposer(y);
      } catch (k) {
        h.warn("[composer] Failed to open imported chat:", k);
      }
    } catch (f) {
      h.error("[composer] Failed to import chat:", f), r.error(`Failed to import chat: ${f instanceof Error ? f.message : "Unknown error"}`);
    }
  }
};
cXs.ID = I8a, cXs.LABEL = "Import Chat... (Developer)", Ae([la(I8a)], cXs.prototype, "run", null);
var KiI = cXs;
Ht(KiI);
var uXs = class poo extends ln {
  constructor() {
    super({
      id: poo.ID,
      title: {
        value: poo.LABEL,
        original: poo.LABEL
      },
      category: Zi.Developer,
      f1: !0,
      precondition: ft.and(BA.negate(), ft.or(ch, Sm))
    });
  }
  async run(e, n) {
    const i = e.get(Zy),
      r = e.get(Vr),
      s = e.get($r),
      o = e.get(kr),
      a = e.get(yi),
      l = e.get(ep),
      c = e.get(no),
      u = e.get(_n),
      d = e.get(TG),
      h = e.get(qh),
      p = e.get(Ni);
    let f;
    if (typeof n == "string" && n.length > 0 ? f = st.file(n) : f = (await i.showOpenDialog({
      title: "Bulk Import Chats \u2014 pick directory of exported chats",
      canSelectFiles: !1,
      canSelectFolders: !0,
      canSelectMany: !1,
      availableFileSystems: [Mt.file]
    }))?.[0], !f) return {
      imported: 0,
      failed: 0
    };
    const g = o.getWorkspace();
    if (g.folders.length === 0) return s.warn("Bulk Import Chats requires an open folder to import into."), {
      imported: 0,
      failed: 0
    };
    const _ = _w(g);
    let b;
    try {
      b = ((await r.resolve(f)).children ?? []).filter(w => !w.isDirectory && w.name.toLowerCase().endsWith(".json")).map(w => ({
        name: w.name,
        resource: w.resource
      }));
    } catch (k) {
      const w = k instanceof Error ? k.message : String(k);
      return s.error(`Failed to read directory ${f.fsPath}: ${w}`), {
        imported: 0,
        failed: 0
      };
    }
    if (b.length === 0) return s.info(`No *.json chat exports found in ${f.fsPath}`), {
      imported: 0,
      failed: 0
    };
    let y = 0;
    const S = [];
    for (const k of b) try {
      const w = await r.readFile(k.resource),
        T = JSON.parse(w.value.toString());
      if (T.version !== 1) {
        S.push(`${k.name}: unsupported version ${T?.version}`);
        continue;
      }
      const {
        importName: I
      } = await ixb(T, _, {
        storageService: a,
        composerService: l,
        composerDataService: c,
        instantiationService: u,
        selectedContextService: d,
        structuredLogService: h
      });
      y++, p.info(`[composer] Bulk-import: ${k.name} \u2192 "${I}"`);
    } catch (w) {
      const T = w instanceof Error ? w.message : String(w);
      p.error(`[composer] Bulk-import failed for ${k.name}: ${T}`), S.push(`${k.name}: ${T}`);
    }
    return S.length === 0 ? s.info(`Bulk-imported ${y} chats from ${f.fsPath}`) : s.warn(`Bulk-import: ${y} succeeded, ${S.length} failed. First failures: ${S.slice(0, 3).join(" | ")}`), {
      imported: y,
      failed: S.length
    };
  }
};
uXs.ID = x8a, uXs.LABEL = "Bulk Import Chats from Directory... (Developer)", Ae([la(x8a)], uXs.prototype, "run", null);
var YiI = uXs;
Ht(YiI);
var rAb = class _fy extends ln {
  constructor() {
    super({
      id: _fy.ID,
      title: {
        value: "Delete Old Chats...",
        original: "Delete Old Chats..."
      },
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Pl),
      i = e.get(ep),
      r = e.get(no),
      s = e.get(yi),
      o = e.get($sn),
      a = e.get($r),
      l = e.get(Ni),
      c = e.get(Ec),
      u = await n.input({
        prompt: "Delete chats older than how many days?",
        value: "30",
        validateInput: b => {
          const y = parseInt(b, 10);
          return isNaN(y) || y < 1 ? Promise.resolve("Please enter a positive integer") : Promise.resolve(void 0);
        }
      });
    if (!u) return;
    const d = parseInt(u, 10),
      h = Date.now() - d * 24 * 60 * 60 * 1e3,
      f = r.allComposersData.allComposers.filter(b => (b.lastUpdatedAt ?? b.createdAt) < h);
    if (f.length === 0) {
      a.info(`No chats older than ${d} days found.`);
      return;
    }
    const g = await n.pick([{
      label: `Yes, delete ${f.length} chat(s)`,
      id: "confirm"
    }, {
      label: "Cancel",
      id: "cancel"
    }], {
      placeHolder: `Delete ${f.length} chat(s) older than ${d} days?`
    });
    if (!g || g.id === "cancel") return;
    const _ = a.prompt(ii.Info, `Deleting ${f.length} old chat(s)...`, [], {
      sticky: !0
    });
    try {
      const b = Date.now();
      let y = 0;
      const S = f.length;
      l.info(`[DeleteOldChats] Starting deletion of ${S} chat(s) older than ${d} days`);
      for (const A of f) try {
        await new UD(s, A.composerId).clearLegacyCheckpoints(), await i.deleteComposer(A.composerId, !0), y++, (y % 10 === 0 || y === S) && (_.updateMessage(`Deleting old chats (${y}/${S})...`), l.info(`[DeleteOldChats] Progress: ${y}/${S}`));
      } catch (P) {
        l.error(`[DeleteOldChats] Failed to delete composer ${A.composerId}:`, P);
      }
      const k = ((Date.now() - b) / 1e3).toFixed(1);
      l.info(`[DeleteOldChats] Deletion took ${k}s`), await r.saveComposers();
      const w = await nXs({
        storageService: s,
        logService: l,
        updateMessage: A => _.updateMessage(A),
        logPrefix: "DeleteOldChats",
        messagePrefix: "GC Agent KV Blobs",
        isComposerLoaded: A => r.loadedComposers.getUntrackedSnapshot(A) !== void 0,
        readListedChatIds: () => iXs(s, () => o.listChatIdsInWorkspaceLists()),
        compaction: "reclaim"
      });
      _.close();
      const T = await mxb({
          storageService: s,
          quickInputService: n,
          notificationService: a,
          logService: l
        }),
        I = `Deleted ${y} chat(s) older than ${d} days in ${k}s. ${w}${T ? `. ${T}` : ""}`;
      l.info(`[DeleteOldChats] ${I}`), a.prompt(ii.Info, I, [{
        label: "Reload Window",
        run: () => c.reload()
      }]);
    } catch (b) {
      _.close(), l.error("[DeleteOldChats] Error during cleanup:", b), a.error(`Error deleting old chats: ${b}`);
    }
  }
};
rAb.ID = "developer.deleteOldChats";
var XiI = rAb;
Ht(XiI);
var sAb = class bfy extends ln {
  constructor() {
    super({
      id: bfy.ID,
      title: {
        value: "GC Agent KV Blobs",
        original: "GC Agent KV Blobs"
      },
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(yi),
      i = e.get($sn),
      r = e.get(no),
      s = e.get($r),
      o = e.get(Ni),
      a = e.get(Ec),
      l = s.prompt(ii.Info, "GC Agent KV Blobs: starting...", [], {
        sticky: !0
      });
    try {
      const c = await nXs({
        storageService: n,
        logService: o,
        updateMessage: u => l.updateMessage(u),
        logPrefix: "GCAgentKvBlobs",
        messagePrefix: "GC Agent KV Blobs",
        isComposerLoaded: u => r.loadedComposers.getUntrackedSnapshot(u) !== void 0,
        readListedChatIds: () => iXs(n, () => i.listChatIdsInWorkspaceLists())
      });
      l.close(), s.prompt(ii.Info, c, [{
        label: "Reload Window",
        run: () => a.reload()
      }]);
    } catch (c) {
      l.close(), o.error("[GCAgentKvBlobs] Error:", c), s.error(`GC Agent KV Blobs failed: ${c}`);
    }
  }
};
sAb.ID = "developer.gcAgentKvBlobs";
var QiI = sAb;