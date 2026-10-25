const bf = () => {
      if (Qf(Cb() === "none"), !o1()) {
        e.notificationService.notify({
          severity: ii.Error,
          message: "Browser URL not found"
        });
        return;
      }
      Cb() !== "none" && (e.analyticsService.trackEvent("browser_popup.enabled", {
        mode: Cb()
      }), e.reactiveStorageService.setApplicationUserPersistentStorage("lastBrowserConnectionMode", Cb()), Cb() === "editor" && e.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: o1(),
        preserveFocus: !0,
        trackingId: "composer_input"
      }));
    },
    pg = Ie(SDg, {
      get readonly() {
        return Pn();
      },
      get readonlyButSelectable() {
        return t.isBackgroundAgentRun || f()?.hasCorruptedCheckpoints === !0;
      },
      get mountMenusInPortal() {
        return t.mountMenusInPortal;
      },
      closeFilePickerMenuTrigger: () => t.role === "top" && f().fullConversationHeadersOnly.length > 0 ? $v() : 0,
      isMentionsMenuOpen: Re,
      setIsMentionsMenuOpen: Me,
      get composerDataHandle() {
        return p();
      },
      get id() {
        return `${f().composerId}-pane`;
      },
      get bubbleId() {
        return t.bubbleId;
      },
      setContainerRef: Dn => {
        ar = Dn, t.setRef?.(Dn);
      },
      images: Ls,
      videos: fr,
      documents: mc,
      addDocument: Qd,
      onVideoClick: Fc,
      onVideoRemove: ac,
      onDocumentRemove: Bu,
      onTryDeleteContext: wd,
      mentionIdsToDelete: Ee,
      setMentionIdsToDelete: ye,
      get mentionToAdd() {
        return Te();
      },
      setMentionToAdd: De,
      get class() {
        return t.class;
      },
      getContext: pa,
      setContext: Zd,
      get forceText() {
        return ge();
      },
      setForceText: _e,
      get richText() {
        return lt();
      },
      setRichText: Dn => {
        if (t.isBackgroundAgentRun) return;
        const Oi = lt() ?? "";
        if (Dn !== Oi) {
          if (me("type"), Dn && Dn.startsWith("{")) try {
            const or = JSON.parse(Dn);
            if (or?.root?.type === "root" && Array.isArray(or.root.children) && or.root.children.length === 0) {
              Oi !== "" && xe({
                richText: ""
              });
              return;
            }
          } catch {}
          xe({
            richText: Dn
          });
        }
      },
      get text() {
        return He();
      },
      get addVideo() {
        return l() ? dd : void 0;
      },
      setText: Dn => {
        if (t.isBackgroundAgentRun) return;
        const Oi = He() ?? "";
        if (Dn === Oi) return;
        me("type"), t.onChange?.(Dn), Dn.length > 0 && e.composerChatService.requestSendPrewarm(p().composerId, "typing"), xe({
          text: Dn
        });
        const or = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(p());
        or && or.setHighlightedOption(void 0);
      },
      sideEffects: Is,
      supports: _s,
      get shouldAutoParseLink() {
        return Hs();
      },
      isCompactMode: !1,
      get isPaneDragging() {
        return t.isPaneDragging;
      },
      overrideArrowUp: Dn => {
        const Oi = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(p());
        if (Oi && !t.bubbleId) {
          if (Dn.preventDefault(), Dn.stopPropagation(), Oi.getHighlightedOption()) Oi.highlightOptionAbove();else {
            const or = Oi.getCurrentlyDisplayedOptions();
            or.length > 0 && Oi.setHighlightedOption(or[or.length - 1]);
          }
          return !0;
        }
        return !1;
      },
      overrideArrowDown: Dn => {
        const Oi = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(p());
        if (Oi && !t.bubbleId) {
          if (Dn.preventDefault(), Dn.stopPropagation(), Oi.getHighlightedOption()) Oi.highlightOptionBelow();else {
            const or = Oi.getCurrentlyDisplayedOptions();
            or.length > 0 && Oi.setHighlightedOption(or[0]);
          }
          return !0;
        }
        return !1;
      },
      onFurtherArrowUp: () => {
        if (t.role === "bottom") {
          const Dn = p(),
            Oi = e.composerDataService.getComposerCapability(Dn, lo.QUEUING),
            or = Oi?.getQueueItemsReactive() ?? [],
            ns = pD0(or),
            Ea = Oi?.isSteeringFeatureEnabled() ?? !1,
            xo = mD0({
              hasQueueItems: ns !== void 0,
              isEditingQueueItem: th(),
              hasDraftText: !qIn(f()),
              focusedQueueActions: Ea
            });
          if (xo === "focus-last-queue-item") return w3g(Dn.composerId, "enterFromPromptUp", () => {
            (f().isQueueExpanded ?? !0) || g({
              isQueueExpanded: !0
            });
          });
          xo === "edit-last-queue-item" && ns !== void 0 ? S3g(e, Dn, ns) : n.selectLastHumanBubbleAboveInput(Dn);
        }
        return !0;
      },
      onFurtherArrowDown: () => {
        if (t.location === "bar" || t.role !== "bottom") return !1;
        const Dn = p(),
          Oi = e.composerDataService.getComposerCapability(Dn, lo.QUEUING);
        return !(Oi?.isSteeringFeatureEnabled() ?? !1) || !qIn(f()) || (Oi?.getQueueItemsReactive() ?? []).length === 0 ? !1 : w3g(Dn.composerId, "moveDownFromPrompt", () => {
          (f().isQueueExpanded ?? !0) || g({
            isQueueExpanded: !0
          });
        });
      },
      get style() {
        return {
          contain: "unset",
          background: `color-mix(in srgb, var(--vscode-input-background) ${VXp * 100}%, transparent)`,
          transition: "box-shadow 100ms ease-in-out, border-color 100ms ease-in-out",
          position: "relative",
          "z-index": "1",
          "--ai-input-full-input-box-border-radius": ga() && t.role === "bottom" ? "0 0 var(--conversation-surface-border-radius) var(--conversation-surface-border-radius)" : "var(--conversation-surface-border-radius)",
          ...(xn() ? {
            "z-index": 1
          } : {}),
          ...(ga() && t.role === "bottom" ? {
            "border-radius": "0 0 var(--conversation-surface-border-radius) var(--conversation-surface-border-radius)"
          } : {}),
          ...t.style,
          ...ce()
        };
      },
      get role() {
        return t.role ?? (f().fullConversationHeadersOnly.length === 0 ? "top" : "bottom");
      },
      get bottomContainerStyle() {
        return {
          ...(t.bottomContainerStyle ?? {})
        };
      },
      get bottomContent() {
        return Kr(() => !!(t.hideBottomBar || t.isBackgroundAgentRun))() ? void 0 : (() => {
          var Dn = f4l(),
            Oi = Dn.firstChild;
          return Dn.style.setProperty("flex", "1"), Dn.style.setProperty("width", "100%"), Dn.style.setProperty("height", "100%"), Dn.style.setProperty("display", "flex"), Dn.style.setProperty("align-items", "center"), Dn.style.setProperty("flex-shrink", "0"), Dn.style.setProperty("flex-direction", "column"), Dn.style.setProperty("margin-top", "calc(0.5rem + 1px)"), Dn.style.setProperty("gap", "4px"), Dn.style.setProperty("cursor", "auto"), Oi.addEventListener("click", or => {
            or.target === or.currentTarget && !e.window.getSelection()?.toString() && pe().focus();
          }), Oi.style.setProperty("display", "flex"), Oi.style.setProperty("align-items", "center"), Oi.style.setProperty("justify-content", "space-between"), Oi.style.setProperty("gap", "0.25rem"), Oi.style.setProperty("flex-shrink", "0"), Oi.style.setProperty("width", "100%"), Oi.style.setProperty("cursor", "auto"), je(Oi, Ie(Bt, {
            get when() {
              return t.customBottomBar;
            },
            get fallback() {
              return Ie(Bt, {
                get when() {
                  return u() && !xBg;
                },
                get fallback() {
                  return Ie(f30, {});
                },
                get children() {
                  return Ie(G60, {
                    get shouldHideModeLabel() {
                      return $h().width < 300;
                    },
                    shouldHideContextUsageLabel: !0,
                    get shouldHideContextUsageRing() {
                      return $h().width < 260;
                    },
                    get shouldShowBrowser() {
                      return $h().width >= 250;
                    },
                    get shouldHideAgentLabel() {
                      return $h().width < 300;
                    },
                    get shouldAllowSearchMode() {
                      return Pe();
                    },
                    get bubbleId() {
                      return t.bubbleId;
                    },
                    get location() {
                      return t.location;
                    },
                    get shouldCollapseModelToggleIn() {
                      return C_();
                    },
                    get shouldShowAgentic() {
                      return $h().width > 120;
                    },
                    get showCancelledWhenGenerating() {
                      return t.role === "bottom";
                    },
                    get composerDataHandle() {
                      return p();
                    },
                    get role() {
                      return t.role;
                    },
                    get isFocused() {
                      return ct();
                    },
                    isCompactDisplayMode: !1,
                    onSubmit: cr,
                    get plainText() {
                      return He();
                    },
                    get uniqueDropdownId() {
                      return Ms();
                    },
                    get uniqueModelDropdownId() {
                      return da();
                    },
                    get reactiveMenuCloser() {
                      return Fe();
                    },
                    get shouldShowModel() {
                      return $h().width > 260;
                    },
                    get shouldOpenModelToggleDirectly() {
                      return $e();
                    },
                    onContainerClick: () => {
                      pe().focus();
                    },
                    onCloseDropdown: () => {
                      Le(!1), Oe(!1), it(!1), pe().focus();
                    },
                    onPostPickerModelWarningRequest: Ue,
                    get shouldShowHints() {
                      return $h().width > 260;
                    },
                    style: {
                      flex: 1,
                      "justify-content": "space-between"
                    },
                    get isInputBoxHovered() {
                      return d();
                    },
                    get isContextUsageTrayAvailable() {
                      return $();
                    },
                    get isContextUsageTrayOpen() {
                      return H();
                    },
                    onContextUsageTrayToggle: () => W(or => !or),
                    get disablePrimaryAction() {
                      return Pn();
                    },
                    disabledPrimaryActionHintText: "You're out of usage",
                    onImageUpload: (or, ns) => {
                      sPi([ns], e, Is().addImage), pe().focus();
                    },
                    onPdfUpload: or => {
                      Qd(or, "PDF");
                    },
                    get onVideoUpload() {
                      return l() ? dd : void 0;
                    },
                    get isDropdownShowing() {
                      return rt();
                    },
                    setIsDropdownShowing: Ke,
                    get initialShowMaxConfirmation() {
                      return Je();
                    },
                    get queueMessageBehavior() {
                      return Jd();
                    },
                    get isInputBoxForHumanFeedback() {
                      return t.isInputBoxForHumanFeedback;
                    },
                    get overrideUnifiedMode() {
                      return ie();
                    },
                    get showSendModeSelector() {
                      return t.showSendModeSelector;
                    },
                    get onSendToCloud() {
                      return t.showSendModeSelector ? (or = !0) => {
                        const ns = p(),
                          Ea = ns.data.composerId;
                        or && e.analyticsService.trackEvent("composer.send_to_cloud.clicked", {
                          composerId: Ea
                        }), e.composerDataService.updateComposerData(ns, {
                          pendingBackgroundAgent: or
                        });
                      } : void 0;
                    }
                  });
                }
              });
            },
            children: or => or()({
              contextUsageRing: G()
            })
          })), Dn;
        })();
      },
      get placeholder() {
        return s1();
      },
      get undoRedoUri() {
        return e.selectedContextService.getUndoRedoUri(e.composerContextService.getContextId(p().composerId, ue()));
      },
      onMouseDownWithinInput: () => {
        me("click");
      },
      onFocus: () => {
        ht(!0), we(Date.now()), t.isBackgroundAgentRun || e.composerChatService.requestSendPrewarm(p().composerId, "input_focus"), ue() ? g({
          lastFocusedBubbleId: ue()
        }) : g({
          lastFocusedBubbleId: void 0,
          editingBubbleId: void 0
        }), de.set(!0);
      },
      onBlur: () => {
        t.onBlur && t.onBlur(), setTimeout(() => {
          if (e.contextKeyService.getContextKeyValue(cEi.key)) return;
          const Oi = e.window.document.activeElement,
            or = Oi && ar?.contains(Oi),
            ns = rt(),
            Ea = nt() && ar?.contains(nt()),
            xo = e.window.document.querySelectorAll(".conversations"),
            va = nt() && Array.from(xo).some(Qp => Qp.contains(nt()) || Qp === nt()),
            Ml = e.window.document.querySelectorAll(".composer-bar-input-buttons"),
            sd = Array.from(Ml).some(Qp => Qp.contains(nt())),
            hh = !!e.window.getSelection()?.toString();
          !or && !ns && !Ea && !sd && va && !hh && (ht(!1), de.set(!1));
        }, 0);
      },
      onSubmit: Dn => {
        const Oi = f().pluginFlowState;
        if (Oi) {
          if (Oi.step === "pending") {
            const Sl = p();
            if (Sl && Oi.selectedPlugin && (Sl.setData("pluginFlowState", {
              step: "confirm",
              action: Oi.action,
              selectedPlugin: Oi.selectedPlugin
            }), !t.bubbleId)) {
              const sl = Oi.selectedPlugin.slashCommandValue ?? Oi.selectedPlugin.name,
                yf = Oi.action === "add" ? `/add-plugin ${sl}` : `/remove-plugin ${sl}`,
                sf = _o(),
                Rf = sf ? JSON.stringify(sf.getEditorState()) : yf,
                l1 = {
                  ...Q_(),
                  text: yf,
                  richText: Rf
                };
              n.appendComposerBubbles(Sl, [l1]), e.composerViewsService.triggerScrollToBottom(Sl), sf && sf.update(() => {
                fg().clear();
              });
            }
          }
          return;
        }
        if (t.onSubmit && t.suppressDefaultSubmit) {
          t.onSubmit();
          return;
        }
        const or = ws(() => {
            const Sl = e.composerDataService.selectedComposerIds;
            let sl = 0;
            for (const yf of Sl) {
              if (yf === p().data.composerId) continue;
              const sf = e.composerDataService.getComposerDataIfLoaded(yf);
              sf && sf.status === "generating" && sl++;
            }
            return sl;
          }),
          ns = p().data.modelConfig?.modelName,
          Ea = ns && ns !== "" ? ns : b(),
          xo = p().data.composerId,
          va = e.composerModesService.getComposerUnifiedMode(p().composerId),
          Ml = va === "chat",
          sd = p().data,
          Qp = sd?.context?.cursorCommands?.map(Sl => Sl.filename) ?? [],
          $f = rRi(sd);
        if (rs()?.blocksSubmission) return;
        const $b = $_l({
          workspaceMetadataService: e.workspaceMetadataService,
          workspaceContextService: e.workspaceContextService,
          analyticsService: r
        });
        r.trackEvent("composer.submit", {
          mode: S()?.name ?? "unknown",
          composerId: xo ?? void 0,
          entry: "keyboard",
          isAgentic: !0,
          isEditing: va === "edit",
          isGenerating: se(),
          queueMessageBehavior: se() ? Jd().behavior : void 0,
          composerType: t.location,
          model: Ea ?? "unknown",
          thinkingLevel: y() ?? "none",
          concurrentRunning: or,
          promptLengthChars: He()?.length ?? 0,
          isWorktree: !!p().data.gitWorktree,
          isSideChat: $f,
          commandNames: Qp.length > 0 ? Qp : void 0,
          invocationID: p().data.latestChatGenerationUUID,
          activeWorkspaceId: e.cursorAuthenticationService.privacyMode() ? "redacted-workspace" : e.workspaceContextService.getWorkspace().id,
          ...$b
        }), Ml && r.trackEvent("ask_mode.submit", {
          composerId: xo ?? void 0,
          invocationID: p().data.latestChatGenerationUUID,
          context: "submit",
          commandNames: Qp.length > 0 ? Qp : void 0,
          promptLength: He()?.length ?? 0,
          model: Ea ?? "unknown"
        }), cr({
          modifierStatus: {
            altKey: Dn.altKey,
            ctrlKey: Dn.ctrlKey,
            metaKey: Dn.metaKey,
            shiftKey: Dn.shiftKey
          },
          submitRequestedAt: tds(Dn)
        }), Hi(!1);
      },
      onEscape: Dn => {
        if (Dn.stopImmediatePropagation(), Dn.preventDefault(), rs()) {
          gs();
          return;
        }
        if (t.onEscape) t.onEscape();else if (ga()) lb();else if (Df()) Go();else {
          if (!t.bubbleId && He().trim() === "") {
            const Oi = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(p());
            Oi && Oi.toggleRejectInputBox();
          }
          e.composerViewsService.blur(k());
        }
      },
      get inputBoxDelegate() {
        return pe();
      },
      setEditor: Dn => {
        Li(Dn), t.setLexicalEditor?.(Dn);
      },
      onReset: Vl,
      onManualSummarize: Dn => {
        const Oi = p();
        Oi && e.composerChatService.triggerManualSummarization(Oi, Dn);
      },
      onBugbot: () => {
        r.trackEvent("bug_bot.run_ide_bug_finder", {
          entrypoint: "prompt_bar"
        }), GNi(e), w3n(e, {
          where: {
            location: "allWorkspaces",
            source: {
              kind: "workingTree"
            }
          },
          inBackgroundSubsidized: !1
        });
      },
      onOpenBrowser: () => {
        e.commandService.executeCommand("workbench.action.openBrowserEditor");
      },
      onRunEverything: () => {
        const Dn = p();
        Dn && T3g({
          composerHandle: Dn,
          composerModesService: e.composerModesService,
          notificationService: e.notificationService
        });
      },
      onPluginAdd: () => {},
      onPluginRemove: () => {},
      get extraPlugins() {
        return [Ie(uNg, {
          get composerDataHandle() {
            return p();
          }
        }), ...(t.isBackgroundAgentRun ? [] : [Ie(j9g, {
          isMentionsMenuOpen: Re,
          isGenerating: se
        })]), Ie(mBg, {
          get composerId() {
            return k();
          },
          get bubbleId() {
            return ue();
          }
        })];
      },
      get extraCommandListeners() {
        return [...Hd(), ...(t.extraCommandListeners || []), {
          command: fqe,
          callback: Dn => {
            const Oi = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(p());
            return Oi && !t.bubbleId ? (Dn.preventDefault(), Dn.stopPropagation(), Oi.toggleRejectInputBox(), !0) : !1;
          }
        }, {
          command: RCt,
          callback: Dn => {
            const Oi = Dn.key.toLowerCase() === "enter" && (Dn.metaKey || Dn.ctrlKey) && !Dn.altKey && !Dn.shiftKey;
            if (Dn.repeat) return !0;
            if (rs()?.blocksSubmission && Oi) return Dn.preventDefault(), Dn.stopPropagation(), zs(), !0;
            if (t.onCommandEnter) return t.onCommandEnter(Dn);
            if (rs()?.blocksSubmission) return !0;
            if (e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(p())) return !1;
            if (Dn.shiftKey && (Dn.metaKey || Dn.ctrlKey)) {
              if (i.shouldShowAcceptRejectAll(k()) && He().trim() === "") {
                if (qy()) {
                  const Ml = k();
                  e.composerService.applyWorktreeToCurrentBranch(Ml);
                } else (async () => (await i.acceptAll(k()), await iat(e)))();
                return !0;
              }
              if (Ed()) {
                const Ml = e.composerDataService.getToolFormer(p());
                if (Ml) return Ml.cancel(), !0;
              }
              if (!c()) return !1;
            }
            const or = fm(),
              ns = or.filter(Ml => Ml.clientSideTool === St.ASK_QUESTION),
              Ea = or.filter(Ml => Ml.clientSideTool !== St.ASK_QUESTION);
            if (ns.length > 0) {
              if (xf) return !0;
              xf = !0;
              const Ml = jd(Dn),
                sd = tds(Dn);
              return (async () => {
                const hh = KKt({
                  handle: p(),
                  composerChatService: e.composerChatService
                });
                let Qp = !1,
                  $f = !1;
                for (const yf of ns) {
                  const sf = e.composerDataService.getComposerCapability(p(), lo.TOOL_FORMER);
                  if (!sf) continue;
                  const Rf = yf.toolCallId,
                    l1 = kRi(sf, Rf),
                    Gk = l1?.bubbleData.params;
                  if (!l1 || !Gk) continue;
                  const {
                      bubbleId: wI
                    } = l1,
                    Eb = l1.bubbleData.additionalData,
                    Gw = Eb?.currentSelections ?? {},
                    GC = Eb?.freeformTexts ?? {},
                    TT = Eb?.freeformRichTexts ?? {},
                    p0 = await CRi({
                      capability: sf,
                      toolCallId: Rf,
                      bubbleId: wI,
                      decision: {
                        kind: "answer",
                        params: Gk,
                        draft: {
                          selections: Gw,
                          freeformTexts: GC,
                          freeformRichTexts: TT
                        }
                      },
                      commit: hh.commit(() => e.composerDataService.manuallyPersistComposerOrThrow(p().composerId))
                    });
                  if (p0.kind !== "settled") {
                    $f = p0.kind === "busy", Qp = !$f;
                    break;
                  }
                }
                const sl = He().trim() !== "" || w();
                if (!$f && !(Qp && !sl)) {
                  for (const yf of Ea) yf.accept();
                  sl && cr({
                    modifierStatus: Ml,
                    submitRequestedAt: sd
                  });
                }
              })().catch(hh => {
                e.structuredLogService.error("composer", "Failed to submit pending questionnaire", hh instanceof Error ? hh : new Error(String(hh))), e.notificationService.error("Could not submit the questionnaire. Please try again.");
              }).finally(() => {
                xf = !1;
              }), !0;
            }
            for (const Ml of Ea) Ml.accept();
            if (He().trim() !== "" || w()) cr({
              modifierStatus: jd(Dn),
              submitRequestedAt: tds(Dn)
            });else if (Ea.length === 0 && ns.length === 0) {
              const Ml = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReview(p());
              if (Ml?.getKind() === hPe.PLAN) return Ml.getHumanReviewData()?.status === fv.REQUESTED ? Ml.setSelectedOption(aie.APPROVE, "agent") : Ml.completeWithRunAction(), !0;
              if (Ne() && He().trim() === "") {
                if (qy()) {
                  const sd = k();
                  e.composerService.applyWorktreeToCurrentBranch(sd);
                } else (async () => (await i.acceptAll(k()), await iat(e)))();
              } else cr({
                modifierStatus: jd(Dn),
                submitRequestedAt: tds(Dn)
              });
            }
            return !0;
          }
        }];
      },
      get maxHeight() {
        return t.maxHeight;
      },
      get minHeight() {
        return t.minHeight;
      },
      get buttonArea() {
        return t.buttonArea;
      },
      get onStartDrag() {
        return t.location === "bar" ? t.onStartDrag : void 0;
      },
      get children() {
        return [Kr(() => t.children), Ie(o2, {
          get children() {
            return [Ie(Up, {
              get when() {
                return Jr();
              },
              get children() {
                return Ie(TAt, {
                  icon: null,
                  get title() {
                    return rs().title;
                  },
                  get message() {
                    return rs().body;
                  },
                  secondaryButton: {
                    label: "Go back",
                    onClick: gs,
                    variant: "outline"
                  },
                  secondaryButtonHintText: "Revert to previous model choice (Esc)",
                  secondaryButtonKeybinding: [],
                  primaryButton: {
                    label: "Continue",
                    onClick: zs
                  },
                  primaryButtonHintText: "Confirm model choice",
                  primaryButtonKeybinding: vr ? ["meta", "enter"] : ["ctrl", "enter"],
                  get positionBottom() {
                    return t.role === "bottom";
                  },
                  get showBackdrop() {
                    return t.role === "bottom";
                  },
                  get toolbarHeight() {
                    return t.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return t.setPopupHeight ? Dn => {
                      Or(Dn);
                    } : void 0;
                  }
                });
              }
            }), Ie(Up, {
              get when() {
                return Zs();
              },
              get children() {
                return Ie(TAt, {
                  get icon() {
                    return ni.asClassName(yt.zap);
                  },
                  title: "Disable Inline Diffs",
                  message: "Enable auto-keep to have changes be updated automatically. You can also do this later in Cursor Settings.",
                  primaryButton: {
                    label: "Enable auto-keep",
                    onClick: Kn
                  },
                  onDismiss: Fi,
                  get positionBottom() {
                    return t.role === "bottom";
                  },
                  showBackdrop: !1,
                  get toolbarHeight() {
                    return t.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return t.setPopupHeight ? Dn => {
                      Or(Dn);
                    } : void 0;
                  }
                });
              }
            }), Ie(Up, {
              get when() {
                return _r();
              },
              get children() {
                return Ie(TAt, {
                  get icon() {
                    return ni.asClassName(yt.warning);
                  },
                  title: "Model Status",
                  get message() {
                    return nr().message;
                  },
                  get primaryButton() {
                    return {
                      label: xn() ? "Switch Model and Retry" : "Switch Model",
                      onClick: () => {
                        const Dn = nr()?.fallbackModel;
                        Dn && xn() ? Jgs({
                          commandService: e.commandService,
                          openerService: e.openerService,
                          cursorAuthService: e.cursorAuthenticationService,
                          notificationService: e.notificationService,
                          dismissBubbleError: (Oi, or) => {
                            const ns = or ?? e.composerDataService.getLastAiBubbleId(Oi);
                            ns && e.composerDataService.updateComposerBubble(Oi, ns, {
                              errorDetails: void 0
                            });
                          },
                          retryLastMessage: (Oi, or) => {
                            const ns = e.composerDataService.getLastHumanBubble(Oi);
                            !ns || ns.text.trim() === "" || e.composerChatService.submitChatMaybeAbortCurrent(Oi.composerId, ns.text, {
                              bubbleId: ns.bubbleId,
                              richText: ns.richText,
                              sentByVoiceCall: ns.sentByVoiceCall,
                              pendingServiceStatusUpdate: or?.pendingServiceStatusUpdate
                            });
                          },
                          aiSettingsService: e.aiSettingsService,
                          modelConfigService: e.modelConfigService,
                          adminSettingsService: e.adminSettingsService,
                          uiOverlayService: e.uiOverlayService,
                          cursorCredsService: e.cursorCredsService
                        }, p(), Dn) : Dn ? (e.commandService.executeCommand(Eni, Dn, "composer"), e.modelConfigService.setModelConfigForComposer(p(), {
                          modelName: Dn
                        }, "composer")) : e.composerViewsService.triggerModelToggle(k());
                      }
                    };
                  },
                  primaryButtonKeybinding: [],
                  onDismiss: () => mi(!0),
                  get positionBottom() {
                    return t.role === "bottom";
                  },
                  showBackdrop: !1,
                  get toolbarHeight() {
                    return t.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return t.setPopupHeight ? Dn => {
                      Or(Dn);
                    } : void 0;
                  }
                });
              }
            }), Ie(Up, {
              get when() {
                return Kr(() => !!(xn() && !on()))() && !zn();
              },
              get children() {
                return Ie(TAt, {
                  get title() {
                    return Gt();
                  },
                  get isInputFocused() {
                    return ct();
                  },
                  get icon() {
                    return en();
                  },
                  get onDismiss() {
                    return f()?.hasCorruptedCheckpoints ? void 0 : yv;
                  },
                  get message() {
                    return jt();
                  },
                  get children() {
                    return In();
                  },
                  get positionBottom() {
                    return t.role === "bottom";
                  },
                  get showBackdrop() {
                    return t.role === "bottom";
                  },
                  get allowCommandLinksPotentiallyUnsafe() {
                    return Ft();
                  },
                  get primaryButton() {
                    return Wt();
                  },
                  get secondaryButton() {
                    return nn();
                  },
                  get tertiaryButton() {
                    return tn();
                  },
                  get primaryButtonKeybinding() {
                    return Tn() ? [] : void 0;
                  },
                  get secondaryButtonKeybinding() {
                    return Tn() ? [] : void 0;
                  },
                  get toolbarHeight() {
                    return t.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return t.setPopupHeight ? Dn => {
                      Or(Dn);
                    } : void 0;
                  }
                });
              }
            }), Ie(Up, {
              get when() {
                return Qm();
              },
              get children() {
                return Ie(TAt, {
                  get icon() {
                    return ni.asClassName(yt.globe);
                  },
                  get title() {
                    return (() => {
                      var Dn = bBg(),
                        Oi = Dn.firstChild,
                        or = Oi.nextSibling,
                        ns = or.nextSibling;
                      return je(Dn, Ie(m50, {
                        get href() {
                          return o1() ?? "";
                        },
                        get children() {
                          return o1();
                        }
                      }), or), Dn;
                    })();
                  },
                  primaryButton: {
                    label: "Continue",
                    onClick: bf
                  },
                  get secondaryDropdown() {
                    return {
                      selectedId: Cb(),
                      options: [{
                        id: "editor",
                        label: "Use Cursor Browser"
                      }, {
                        id: "playwright",
                        label: "Use External Browser"
                      }, {
                        id: "none",
                        label: "Do not use browser"
                      }],
                      onSelect: Dn => {
                        m_(Dn);
                      }
                    };
                  },
                  onDismiss: Qf,
                  get positionBottom() {
                    return t.role === "bottom";
                  },
                  get showBackdrop() {
                    return t.role === "bottom";
                  },
                  get toolbarHeight() {
                    return t.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return t.setPopupHeight ? Dn => {
                      Or(Dn);
                    } : void 0;
                  },
                  wrapButtons: !0
                });
              }
            }), Ie(Up, {
              get when() {
                return vi();
              },
              get children() {
                return Ie(d30, {
                  get role() {
                    return t.role ?? "bottom";
                  },
                  setShowKeybindingPopup: Hi,
                  get keybindingService() {
                    return e.keybindingService;
                  },
                  get keybindingEditingService() {
                    return e.keybindingEditingService;
                  },
                  get toolbarHeight() {
                    return t.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return t.setPopupHeight ? Dn => {
                      $s(Dn);
                    } : void 0;
                  }
                });
              }
            })];
          }
        })];
      }
    }),
    rf = vt(() => e.composerDataService.getIsBlockingUserDecision(p())),
    Ed = kD0(p),
    zm = {
      position: "absolute",
      bottom: "100%",
      "margin-bottom": "8px",
      left: "50%",
      "z-index": 1e3,
      transform: "translateX(-50%)",
      "border-radius": "0.25rem",
      width: "fit-content",
      display: "flex",
      "align-items": "center",
      "max-width": "calc(100% - 32px)",
      padding: "4px",
      gap: "4px"
    },
    Rg = {
      padding: "2px 4px",
      transition: "100ms",
      "border-radius": "0.25rem",
      cursor: "pointer",
      "margin-left": "auto",
      "margin-right": "auto",
      "text-align": "center",
      "font-size": "12px",
      "flex-shrink": 0,
      gap: "4px",
      display: "flex",
      "align-items": "center",
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis"
    };