sn(() => {
    const cn = Ic();
    if (!cn) return;
    const Xi = cn.getRootElement();
    if (!Xi) return;
    const Yi = qc => {
        yE({
          altKey: qc.altKey,
          ctrlKey: qc.ctrlKey,
          metaKey: qc.metaKey,
          shiftKey: qc.shiftKey
        });
      },
      vs = () => {
        yE({
          altKey: !1,
          ctrlKey: !1,
          metaKey: !1,
          shiftKey: !1
        });
      };
    Xi.addEventListener("keyup", Yi), Xi.addEventListener("blur", vs), Rn(() => {
      Xi.removeEventListener("keyup", Yi), Xi.removeEventListener("blur", vs);
    });
  }), sn(() => {
    const cn = Ic();
    if (!cn) return;
    const Xi = cn.getRootElement();
    if (!Xi) return;
    const Yi = ca => {
        const Ma = ca ?? "";
        t.composerEventService.fireDidPaste({
          composerId: x(),
          text: Ma,
          length: Ma.length,
          newlineCount: (Ma.match(/\n/g) ?? []).length,
          ts: Date.now()
        });
      },
      vs = ca => {
        const Ep = Array.from(ca.clipboardData?.items || []).find(Df => Df.kind === "file")?.getAsFile();
        Ep && Ep.type.startsWith("image/") && t.composerEventService.fireDidPasteImage({
          composerId: x(),
          mimeType: Ep.type,
          ts: Date.now()
        });
        const lm = ca.clipboardData?.getData("text/plain") ?? "";
        Yi(lm);
      },
      qc = ca => {
        const Ma = ca.dataTransfer?.getData("text/plain") ?? "";
        Ma && Yi(Ma);
      };
    Xi.addEventListener("paste", vs), Xi.addEventListener("drop", qc), Rn(() => {
      Xi.removeEventListener("paste", vs), Xi.removeEventListener("drop", qc);
    });
  });
  const H1 = He(() => [{
      command: g8e,
      callback: cn => {
        if (yE({
          altKey: cn.altKey,
          ctrlKey: cn.ctrlKey,
          metaKey: cn.metaKey,
          shiftKey: cn.shiftKey
        }), cn.key === "Backspace") {
          if (Jzt(OS())) kt() === "" && f().status === "generating" && t.storageService.get(f_n, -1, "false") === "false" && (no(!0), t.storageService.store(f_n, "true", -1, 1));else if (cn.shiftKey) {
            const qc = Ic();
            qc && kl(qc, ube, !0);
          }
        }
        const Xi = new Cu(cn),
          Yi = t.keybindingService.softDispatch(Xi, Xi.target, !0);
        if (Yi.kind === 2) {
          if (cn.key === "Enter" && (Yi.commandId === OYs || Yi.commandId === FYs || Yi.commandId === BYs)) return !0;
          for (const vs of WB) if (vs === Yi.commandId) return !0;
          if (Yi.commandId === SWt && (SE().length > 0 || Ys() && an())) return !0;
          if (Yi.commandId === jBo) return t.commandService.executeCommand(SWt), !0;
        }
        return !1;
      }
    }, {
      command: VZs,
      callback: cn => {
        if (cn.shiftKey) return !1;
        const Xi = t.keybindingService.lookupKeybinding(r3t);
        return Xi?.getDispatchChords()[0] === "meta+[KeyN]" || Xi?.getDispatchChords()[0] === "ctrl+[KeyN]" ? ($1(!1), !0) : !1;
      }
    }, {
      command: b8e,
      callback: cn => {
        const Xi = Ic();
        if (Xi && xXp(Xi) !== void 0 || et() || !f()) return !1;
        const vs = e.bubbleId,
          qc = vs ? t.composerDataService.getComposerBubbleIndex(g(), vs) : -1,
          ca = Yl => {
            v({
              selectedBubbleId: void 0,
              editingBubbleId: Yl,
              lastFocusedBubbleId: Yl
            }), iVt({
              composerId: x(),
              bubbleId: Yl
            }), setTimeout(() => {
              t.composerViewsService.getPrevEditingBubbleInputDelegate(x())?.focus();
            });
          },
          Ma = t.composerDataService.getLoadedConversation(g());
        if (cn.shiftKey) {
          if (t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(g())) return !1;
          const Yl = qc === -1 ? Ma.length - 1 : qc - 1;
          for (let Ep = Yl; Ep >= 0; Ep--) {
            const lm = Ma[Ep];
            if (lm.type === kr.HUMAN) return ca(lm.bubbleId), !0;
          }
          return !1;
        }
        if (qc !== -1) {
          for (let Yl = qc + 1; Yl < Ma.length; Yl++) {
            const Ep = Ma[Yl];
            if (Ep.type === kr.HUMAN) return ca(Ep.bubbleId), !0;
          }
          return v({
            selectedBubbleId: void 0,
            editingBubbleId: void 0
          }), t.composerViewsService.focus(x(), !0), !0;
        }
        return !1;
      }
    }]),
    SE = He(() => t.composerDataService.getPendingUserDecisionGroup(g()));
  let wP = !1;
  const GB = He(() => y_().width < 200),
    Kd = He(() => g().data.fullConversationHeadersOnly.length > 0),
    DT = He(() => !!g().data.gitWorktree),
    XN = He(() => {
      const Xi = f().fullConversationHeadersOnly;
      if (Xi.length === 0) return !1;
      let Yi = Xi[Xi.length - 1];
      if (!Yi) return !1;
      let vs = n.getComposerBubble(g(), Yi.bubbleId);
      if (Xi.length > 1 && vs && !vs.text && !vs.thinking?.text && vs.capabilityType !== fs.TOOL_FORMER) {
        if (Yi = Xi[Xi.length - 2], !Yi) return !1;
        vs = n.getComposerBubble(g(), Yi.bubbleId);
      }
      if (!vs || !(vs.capabilityType === fs.TOOL_FORMER && vs.toolFormerData?.tool === ct.ASK_QUESTION)) return !1;
      const ca = vs.toolFormerData?.additionalData,
        Ma = ca && "status" in ca ? ca.status : "pending";
      return Ma === "pending" || Ma === "loading";
    }),
    QH = He(() => {
      if (f().unifiedMode !== "debug") return !1;
      const Xi = n.getLastAiBubble(g(), {
        skipSummarization: !0
      });
      return Xi ? xra(Xi.text || "").found : !1;
    }),
    nx = He(() => mSr(f())),
    JH = He(() => ROe(f())),
    wa = He(() => nx() !== void 0),
    Ym = He(() => JH() !== void 0),
    vg = cn => gSr(f())?.editId !== cn.editId ? !1 : (v(DKp(cn)), t.composerEventService.fireShouldForceText({
      composerId: f().composerId
    }), !0),
    uO = () => {
      const cn = nx();
      cn && Cra(cn, {
        goal: Xi => {
          vg(Xi);
        },
        queueItem: Xi => {
          v(EOy(Xi)), Xi.restoreSnapshot || t.composerContextService.resetContext(g()), t.composerEventService.fireShouldForceText({
            composerId: f().composerId
          }), t.composerDataService.getComposerCapability(g(), fs.QUEUING)?.tryDispatchNextQueueItem();
        }
      });
    },
    dO = He(() => {
      if (Fa()) return "You're out of usage";
      if (e.placeholder) return e.placeholder;
      if (Bt()?.header?.source === "claude-code") return "Continue chatting in Cursor";
      const cn = f(),
        Xi = nx();
      if (Xi) return wra(Xi).placeholder;
      if (XN()) return "Add more optional details";
      if (QH()) {
        const vs = tYp();
        if (vs && vs.composerId === cn.composerId) {
          if (vs.button === "proceed") return t.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
            disableExposureLog: !1
          }) ?? "Issue reproduced, please proceed";
          if (vs.button === "markFixed") return t.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "mark_fixed_instructions", {
            disableExposureLog: !1
          }) ?? "The issue has been fixed. Please clean up the instrumentation.";
        }
        return "Enter additional context about the issue";
      }
      if (SE().filter(vs => vs.clientSideTool !== ct.ASK_QUESTION).length > 0) return "Reject, suggest, follow up?";
      if (Kd() && cn.applied === !0 && cn.reservedWorktree) return "Continue locally";
      if (DT() && Kd()) return "Ask follow-ups in the worktree";
      if (ue()) return "Add a follow-up";
      if (s()) return __CURSOR_REVERSED_AGENT_PLACEHOLDER__;
      switch (ce()) {
        case "chat":
          return "Ask, learn, brainstorm";
        case "edit":
          return "Work on explicitly added files (no tools)";
        case "background":
          return PFy;
        case "agent":
        default:
          return "Plan, search, build anything";
      }
    }),
    hO = () => {
      const cn = Xt?.(),
        Xi = g();
      cn && Xi && t.composerDataService.updateComposerBubble(Xi, cn, {
        errorDetails: void 0
      });
    },
    iD = Bk(t.uiOverlayService.forceComposerDropdownRerender),
    FL = He(() => !!f()?.gitWorktree?.worktreePath),
    jB = Rh(t.storageService, "browserUrlPopupDismissed"),
    [F9, eW] = $t(jB.get());
  sn(() => {
    const cn = new We();
    cn.add(jB), jB.recomputeInitiallyAndOnChange(cn, Xi => {
      eW(Xi);
    }), Rn(() => cn.dispose());
  });
  const [pO, Qb] = $t(void 0),
    [BL, VB] = $t("editor"),
    tW = cn => {
      VB(cn);
    },
    Zv = He(() => !(Kd() || e.role === "bottom" || !t.experimentService.checkFeatureGate("show_browser_popup", {
      disableExposureLog: !1
    }) || pO() === void 0 || F9() || _Ne(t.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode) !== "none"));
  sn(() => {
    Zv() && t.analyticsService.trackEvent("browser_popup.viewed", void 0);
  });
  const Ek = (cn = !0) => {
    cn && t.analyticsService.trackEvent("browser_popup.dismissed", void 0), jB.set(!0, void 0);
  };
  sn(() => {
    _Ne(t.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode) !== "none" && !F9() && jB.set(!0, void 0);
  }), sn(() => {
    const cn = t.openBrowserUrlsService.getLatestUrl();
    cn && Qb(cn);
    const Xi = t.openBrowserUrlsService.onDidChangeUrls(Yi => {
      Qb(Yi);
    });
    Rn(() => {
      Xi.dispose();
    });
  });