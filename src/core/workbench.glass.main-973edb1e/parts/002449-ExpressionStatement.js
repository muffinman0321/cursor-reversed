jn(() => {
    const Dn = _o();
    if (!Dn) return;
    const Oi = Dn.getRootElement();
    if (!Oi) return;
    const or = Ea => {
        yc({
          altKey: Ea.altKey,
          ctrlKey: Ea.ctrlKey,
          metaKey: Ea.metaKey,
          shiftKey: Ea.shiftKey
        });
      },
      ns = () => {
        yc({
          altKey: !1,
          ctrlKey: !1,
          metaKey: !1,
          shiftKey: !1
        });
      };
    Oi.addEventListener("keyup", or), Oi.addEventListener("blur", ns), Zn(() => {
      Oi.removeEventListener("keyup", or), Oi.removeEventListener("blur", ns);
    });
  }), jn(() => {
    const Dn = _o();
    if (!Dn) return;
    const Oi = Dn.getRootElement();
    if (!Oi) return;
    const or = xo => {
        const va = xo ?? "";
        e.composerEventService.fireDidPaste({
          composerId: k(),
          text: va,
          length: va.length,
          newlineCount: (va.match(/\n/g) ?? []).length,
          ts: Date.now()
        });
      },
      ns = xo => {
        const sd = Array.from(xo.clipboardData?.items || []).find(Qp => Qp.kind === "file")?.getAsFile();
        sd && sd.type.startsWith("image/") && e.composerEventService.fireDidPasteImage({
          composerId: k(),
          mimeType: sd.type,
          ts: Date.now()
        });
        const hh = xo.clipboardData?.getData("text/plain") ?? "";
        or(hh);
      },
      Ea = xo => {
        const va = xo.dataTransfer?.getData("text/plain") ?? "";
        va && or(va);
      };
    Oi.addEventListener("paste", ns), Oi.addEventListener("drop", Ea), Zn(() => {
      Oi.removeEventListener("paste", ns), Oi.removeEventListener("drop", Ea);
    });
  });
  const Hd = vt(() => [{
      command: ACt,
      callback: Dn => {
        if (yc({
          altKey: Dn.altKey,
          ctrlKey: Dn.ctrlKey,
          metaKey: Dn.metaKey,
          shiftKey: Dn.shiftKey
        }), Dn.key === "Backspace") {
          if (JRn(ya())) He() === "" && f().status === "generating" && e.storageService.get(wni, -1, "false") === "false" && (Hi(!0), e.storageService.store(wni, "true", -1, 1));else if (Dn.shiftKey) {
            const Ea = _o();
            Ea && Pu(Ea, rPe, !0);
          }
        }
        const Oi = new tv(Dn),
          or = e.keybindingService.softDispatch(Oi, Oi.target, !0);
        if (or.kind === 2) {
          if (Dn.key === "Enter" && (or.commandId === p8a || or.commandId === m8a || or.commandId === f8a)) return !0;
          for (const ns of fl) if (ns === or.commandId) return !0;
          if (or.commandId === pEn && (fm().length > 0 || Gr() && mt())) return !0;
          if (or.commandId === SCl) return e.commandService.executeCommand(pEn), !0;
        }
        return !1;
      }
    }, {
      command: Vja,
      callback: Dn => {
        if (Dn.shiftKey) return !1;
        const Oi = e.keybindingService.lookupKeybinding(bfn);
        return Oi?.getDispatchChords()[0] === "meta+[KeyN]" || Oi?.getDispatchChords()[0] === "ctrl+[KeyN]" ? (Vl(!1), !0) : !1;
      }
    }, {
      command: Aot,
      callback: Dn => {
        const Oi = _o();
        if (Oi && a6l(Oi) !== void 0 || Re() || !f()) return !1;
        const ns = t.bubbleId,
          Ea = ns ? e.composerDataService.getComposerBubbleIndex(p(), ns) : -1,
          xo = Ml => {
            g({
              selectedBubbleId: void 0,
              editingBubbleId: Ml,
              lastFocusedBubbleId: Ml
            }), sxn({
              composerId: k(),
              bubbleId: Ml
            }), setTimeout(() => {
              e.composerViewsService.getPrevEditingBubbleInputDelegate(k())?.focus();
            });
          },
          va = e.composerDataService.getLoadedConversation(p());
        if (Dn.shiftKey) {
          if (e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(p())) return !1;
          const Ml = Ea === -1 ? va.length - 1 : Ea - 1;
          for (let sd = Ml; sd >= 0; sd--) {
            const hh = va[sd];
            if (hh.type === qr.HUMAN) return xo(hh.bubbleId), !0;
          }
          return !1;
        }
        if (Ea !== -1) {
          for (let Ml = Ea + 1; Ml < va.length; Ml++) {
            const sd = va[Ml];
            if (sd.type === qr.HUMAN) return xo(sd.bubbleId), !0;
          }
          return g({
            selectedBubbleId: void 0,
            editingBubbleId: void 0
          }), e.composerViewsService.focus(k(), !0), !0;
        }
        return !1;
      }
    }]),
    fm = vt(() => e.composerDataService.getPendingUserDecisionGroup(p()));
  let xf = !1;
  const C_ = vt(() => $h().width < 200),
    bo = vt(() => p().data.fullConversationHeadersOnly.length > 0),
    cp = vt(() => !!p().data.gitWorktree),
    Ag = vt(() => {
      const Oi = f().fullConversationHeadersOnly;
      if (Oi.length === 0) return !1;
      let or = Oi[Oi.length - 1];
      if (!or) return !1;
      let ns = n.getComposerBubble(p(), or.bubbleId);
      if (Oi.length > 1 && ns && !ns.text && !ns.thinking?.text && ns.capabilityType !== lo.TOOL_FORMER) {
        if (or = Oi[Oi.length - 2], !or) return !1;
        ns = n.getComposerBubble(p(), or.bubbleId);
      }
      if (!ns || !(ns.capabilityType === lo.TOOL_FORMER && ns.toolFormerData?.tool === St.ASK_QUESTION)) return !1;
      const xo = ns.toolFormerData?.additionalData,
        va = xo && "status" in xo ? xo.status : "pending";
      return va === "pending" || va === "loading";
    }),
    jv = vt(() => {
      if (f().unifiedMode !== "debug") return !1;
      const Oi = n.getLastAiBubble(p(), {
        skipSummarization: !0
      });
      return Oi ? gks(Oi.text || "").found : !1;
    }),
    _g = vt(() => UTe(f())),
    Zg = vt(() => HV(f())),
    ga = vt(() => _g() !== void 0),
    th = vt(() => Zg() !== void 0),
    Hh = Dn => lAt(f())?.editId !== Dn.editId ? !1 : (g(OLl(Dn)), e.composerEventService.fireShouldForceText({
      composerId: f().composerId
    }), !0),
    lb = () => {
      const Dn = _g();
      Dn && ONi(Dn, {
        goal: Oi => {
          Hh(Oi);
        },
        queueItem: Oi => {
          g(x20(Oi)), Oi.restoreSnapshot || e.composerContextService.resetContext(p()), e.composerEventService.fireShouldForceText({
            composerId: f().composerId
          }), e.composerDataService.getComposerCapability(p(), lo.QUEUING)?.tryDispatchNextQueueItem();
        }
      });
    },
    s1 = vt(() => {
      if (An()) return "You're out of usage";
      if (t.placeholder) return t.placeholder;
      if (tt()?.header?.source === "claude-code") return "Continue chatting in Cursor";
      const Dn = f(),
        Oi = _g();
      if (Oi) return g3n(Oi).placeholder;
      if (Ag()) return "Add more optional details";
      if (jv()) {
        const ns = sOl();
        if (ns && ns.composerId === Dn.composerId) {
          if (ns.button === "proceed") return e.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
            disableExposureLog: !1
          }) ?? "Issue reproduced, please proceed";
          if (ns.button === "markFixed") return e.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "mark_fixed_instructions", {
            disableExposureLog: !1
          }) ?? "The issue has been fixed. Please clean up the instrumentation.";
        }
        return "Enter additional context about the issue";
      }
      if (fm().filter(ns => ns.clientSideTool !== St.ASK_QUESTION).length > 0) return "Reject, suggest, follow up?";
      if (bo() && Dn.applied === !0 && Dn.reservedWorktree) return "Continue locally";
      if (cp() && bo()) return "Ask follow-ups in the worktree";
      if (se()) return "Add a follow-up";
      if (s()) return __CURSOR_REVERSED_AGENT_PLACEHOLDER__;
      switch (ie()) {
        case "chat":
          return "Ask, learn, brainstorm";
        case "edit":
          return "Work on explicitly added files (no tools)";
        case "background":
          return aMg;
        case "agent":
        default:
          return "Plan, search, build anything";
      }
    }),
    yv = () => {
      const Dn = ot?.(),
        Oi = p();
      Dn && Oi && e.composerDataService.updateComposerBubble(Oi, Dn, {
        errorDetails: void 0
      });
    },
    $v = xC(e.uiOverlayService.forceComposerDropdownRerender),
    qy = vt(() => !!f()?.gitWorktree?.worktreePath),
    V1 = tp(e.storageService, "browserUrlPopupDismissed"),
    [fy, pS] = Yt(V1.get());
  jn(() => {
    const Dn = new Pt();
    Dn.add(V1), V1.recomputeInitiallyAndOnChange(Dn, Oi => {
      pS(Oi);
    }), Zn(() => Dn.dispose());
  });
  const [o1, Af] = Yt(void 0),
    [Cb, C1] = Yt("editor"),
    m_ = Dn => {
      C1(Dn);
    },
    Qm = vt(() => !(bo() || t.role === "bottom" || !e.experimentService.checkFeatureGate("show_browser_popup", {
      disableExposureLog: !1
    }) || o1() === void 0 || fy() || mze(e.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode) !== "none"));
  jn(() => {
    Qm() && e.analyticsService.trackEvent("browser_popup.viewed", void 0);
  });
  const Qf = (Dn = !0) => {
    Dn && e.analyticsService.trackEvent("browser_popup.dismissed", void 0), V1.set(!0, void 0);
  };
  jn(() => {
    mze(e.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode) !== "none" && !fy() && V1.set(!0, void 0);
  }), jn(() => {
    const Dn = e.openBrowserUrlsService.getLatestUrl();
    Dn && Af(Dn);
    const Oi = e.openBrowserUrlsService.onDidChangeUrls(or => {
      Af(or);
    });
    Zn(() => {
      Oi.dispose();
    });
  });