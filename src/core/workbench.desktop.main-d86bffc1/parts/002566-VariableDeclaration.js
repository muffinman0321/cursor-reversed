const Oy = () => {
      if (Ek(BL() === "none"), !pO()) {
        t.notificationService.notify({
          severity: _i.Error,
          message: "Browser URL not found"
        });
        return;
      }
      BL() !== "none" && (t.analyticsService.trackEvent("browser_popup.enabled", {
        mode: BL()
      }), t.reactiveStorageService.setApplicationUserPersistentStorage("lastBrowserConnectionMode", BL()), BL() === "editor" && t.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: pO(),
        preserveFocus: !0,
        trackingId: "composer_input"
      }));
    },
    W1 = _e(q3y, {
      get readonly() {
        return qo();
      },
      get readonlyButSelectable() {
        return e.isBackgroundAgentRun || f()?.hasCorruptedCheckpoints === !0;
      },
      get mountMenusInPortal() {
        return e.mountMenusInPortal;
      },
      closeFilePickerMenuTrigger: () => e.role === "top" && f().fullConversationHeadersOnly.length > 0 ? iD() : 0,
      isMentionsMenuOpen: et,
      setIsMentionsMenuOpen: Qe,
      get composerDataHandle() {
        return g();
      },
      get id() {
        return `${f().composerId}-pane`;
      },
      get bubbleId() {
        return e.bubbleId;
      },
      setContainerRef: cn => {
        ml = cn, e.setRef?.(cn);
      },
      images: Eu,
      videos: cm,
      documents: bE,
      addDocument: ok,
      onVideoClick: nS,
      onVideoRemove: iS,
      onDocumentRemove: Xf,
      onTryDeleteContext: u_,
      mentionIdsToDelete: it,
      setMentionIdsToDelete: Ge,
      get mentionToAdd() {
        return Xe();
      },
      setMentionToAdd: dt,
      get class() {
        return e.class;
      },
      getContext: Sv,
      setContext: Wv,
      get forceText() {
        return qe();
      },
      setForceText: je,
      get richText() {
        return St();
      },
      setRichText: cn => {
        if (e.isBackgroundAgentRun) return;
        const Xi = St() ?? "";
        if (cn !== Xi) {
          if (Re("type"), cn && cn.startsWith("{")) try {
            const Yi = JSON.parse(cn);
            if (Yi?.root?.type === "root" && Array.isArray(Yi.root.children) && Yi.root.children.length === 0) {
              Xi !== "" && tt({
                richText: ""
              });
              return;
            }
          } catch {}
          tt({
            richText: cn
          });
        }
      },
      get text() {
        return kt();
      },
      get addVideo() {
        return c() ? Zf : void 0;
      },
      setText: cn => {
        if (e.isBackgroundAgentRun) return;
        const Xi = kt() ?? "";
        if (cn === Xi) return;
        Re("type"), e.onChange?.(cn), cn.length > 0 && t.composerChatService.requestSendPrewarm(g().composerId, "typing"), tt({
          text: cn
        });
        const Yi = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(g());
        Yi && Yi.setHighlightedOption(void 0);
      },
      sideEffects: cp,
      supports: Hl,
      get shouldAutoParseLink() {
        return Vu();
      },
      isCompactMode: !1,
      get isPaneDragging() {
        return e.isPaneDragging;
      },
      overrideArrowUp: cn => {
        const Xi = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(g());
        if (Xi && !e.bubbleId) {
          if (cn.preventDefault(), cn.stopPropagation(), Xi.getHighlightedOption()) Xi.highlightOptionAbove();else {
            const Yi = Xi.getCurrentlyDisplayedOptions();
            Yi.length > 0 && Xi.setHighlightedOption(Yi[Yi.length - 1]);
          }
          return !0;
        }
        return !1;
      },
      overrideArrowDown: cn => {
        const Xi = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(g());
        if (Xi && !e.bubbleId) {
          if (cn.preventDefault(), cn.stopPropagation(), Xi.getHighlightedOption()) Xi.highlightOptionBelow();else {
            const Yi = Xi.getCurrentlyDisplayedOptions();
            Yi.length > 0 && Xi.setHighlightedOption(Yi[0]);
          }
          return !0;
        }
        return !1;
      },
      onFurtherArrowUp: () => {
        if (e.role === "bottom") {
          const cn = g(),
            Xi = t.composerDataService.getComposerCapability(cn, fs.QUEUING),
            Yi = Xi?.getQueueItemsReactive() ?? [],
            vs = o5y(Yi),
            qc = Xi?.isSteeringFeatureEnabled() ?? !1,
            ca = a5y({
              hasQueueItems: vs !== void 0,
              isEditingQueueItem: Ym(),
              hasDraftText: !Gjt(f()),
              focusedQueueActions: qc
            });
          if (ca === "focus-last-queue-item") return wXp(cn.composerId, "enterFromPromptUp", () => {
            (f().isQueueExpanded ?? !0) || v({
              isQueueExpanded: !0
            });
          });
          ca === "edit-last-queue-item" && vs !== void 0 ? kXp(t, cn, vs) : n.selectLastHumanBubbleAboveInput(cn);
        }
        return !0;
      },
      onFurtherArrowDown: () => {
        if (e.location === "bar" || e.role !== "bottom") return !1;
        const cn = g(),
          Xi = t.composerDataService.getComposerCapability(cn, fs.QUEUING);
        return !(Xi?.isSteeringFeatureEnabled() ?? !1) || !Gjt(f()) || (Xi?.getQueueItemsReactive() ?? []).length === 0 ? !1 : wXp(cn.composerId, "moveDownFromPrompt", () => {
          (f().isQueueExpanded ?? !0) || v({
            isQueueExpanded: !0
          });
        });
      },
      get style() {
        return {
          contain: "unset",
          background: `color-mix(in srgb, var(--vscode-input-background) ${gBu * 100}%, transparent)`,
          transition: "box-shadow 100ms ease-in-out, border-color 100ms ease-in-out",
          position: "relative",
          "z-index": "1",
          "--ai-input-full-input-box-border-radius": wa() && e.role === "bottom" ? "0 0 var(--conversation-surface-border-radius) var(--conversation-surface-border-radius)" : "var(--conversation-surface-border-radius)",
          ...(wr() ? {
            "z-index": 1
          } : {}),
          ...(wa() && e.role === "bottom" ? {
            "border-radius": "0 0 var(--conversation-surface-border-radius) var(--conversation-surface-border-radius)"
          } : {}),
          ...e.style,
          ...fe()
        };
      },
      get role() {
        return e.role ?? (f().fullConversationHeadersOnly.length === 0 ? "top" : "bottom");
      },
      get bottomContainerStyle() {
        return {
          ...(e.bottomContainerStyle ?? {})
        };
      },
      get bottomContent() {
        return Wr(() => !!(e.hideBottomBar || e.isBackgroundAgentRun))() ? void 0 : (() => {
          var cn = gQp(),
            Xi = cn.firstChild;
          return cn.style.setProperty("flex", "1"), cn.style.setProperty("width", "100%"), cn.style.setProperty("height", "100%"), cn.style.setProperty("display", "flex"), cn.style.setProperty("align-items", "center"), cn.style.setProperty("flex-shrink", "0"), cn.style.setProperty("flex-direction", "column"), cn.style.setProperty("margin-top", "calc(0.5rem + 1px)"), cn.style.setProperty("gap", "4px"), cn.style.setProperty("cursor", "auto"), Xi.addEventListener("click", Yi => {
            Yi.target === Yi.currentTarget && !t.window.getSelection()?.toString() && ke().focus();
          }), Xi.style.setProperty("display", "flex"), Xi.style.setProperty("align-items", "center"), Xi.style.setProperty("justify-content", "space-between"), Xi.style.setProperty("gap", "0.25rem"), Xi.style.setProperty("flex-shrink", "0"), Xi.style.setProperty("width", "100%"), Xi.style.setProperty("cursor", "auto"), Fe(Xi, _e(Dt, {
            get when() {
              return e.customBottomBar;
            },
            get fallback() {
              return _e(Dt, {
                get when() {
                  return u() && !I7y;
                },
                get fallback() {
                  return _e(h9y, {});
                },
                get children() {
                  return _e(N4y, {
                    get shouldHideModeLabel() {
                      return y_().width < 300;
                    },
                    shouldHideContextUsageLabel: !0,
                    get shouldHideContextUsageRing() {
                      return y_().width < 260;
                    },
                    get shouldShowBrowser() {
                      return y_().width >= 250;
                    },
                    get shouldHideAgentLabel() {
                      return y_().width < 300;
                    },
                    get shouldAllowSearchMode() {
                      return Je();
                    },
                    get bubbleId() {
                      return e.bubbleId;
                    },
                    get location() {
                      return e.location;
                    },
                    get shouldCollapseModelToggleIn() {
                      return GB();
                    },
                    get shouldShowAgentic() {
                      return y_().width > 120;
                    },
                    get showCancelledWhenGenerating() {
                      return e.role === "bottom";
                    },
                    get composerDataHandle() {
                      return g();
                    },
                    get role() {
                      return e.role;
                    },
                    get isFocused() {
                      return gt();
                    },
                    isCompactDisplayMode: !1,
                    onSubmit: Nl,
                    get plainText() {
                      return kt();
                    },
                    get uniqueDropdownId() {
                      return tD();
                    },
                    get uniqueModelDropdownId() {
                      return nD();
                    },
                    get reactiveMenuCloser() {
                      return lt();
                    },
                    get shouldShowModel() {
                      return y_().width > 260;
                    },
                    get shouldOpenModelToggleDirectly() {
                      return rt();
                    },
                    onContainerClick: () => {
                      ke().focus();
                    },
                    onCloseDropdown: () => {
                      Ue(!1), ht(!1), Tt(!1), ke().focus();
                    },
                    onPostPickerModelWarningRequest: at,
                    get shouldShowHints() {
                      return y_().width > 260;
                    },
                    style: {
                      flex: 1,
                      "justify-content": "space-between"
                    },
                    get isInputBoxHovered() {
                      return h();
                    },
                    get isContextUsageTrayAvailable() {
                      return q();
                    },
                    get isContextUsageTrayOpen() {
                      return z();
                    },
                    onContextUsageTrayToggle: () => Y(Yi => !Yi),
                    get disablePrimaryAction() {
                      return qo();
                    },
                    disabledPrimaryActionHintText: "You're out of usage",
                    onImageUpload: (Yi, vs) => {
                      Q4n([vs], t, cp().addImage), ke().focus();
                    },
                    onPdfUpload: Yi => {
                      ok(Yi, "PDF");
                    },
                    get onVideoUpload() {
                      return c() ? Zf : void 0;
                    },
                    get isDropdownShowing() {
                      return Wt();
                    },
                    setIsDropdownShowing: Ht,
                    get initialShowMaxConfirmation() {
                      return Ot();
                    },
                    get queueMessageBehavior() {
                      return rS();
                    },
                    get isInputBoxForHumanFeedback() {
                      return e.isInputBoxForHumanFeedback;
                    },
                    get overrideUnifiedMode() {
                      return ce();
                    },
                    get showSendModeSelector() {
                      return e.showSendModeSelector;
                    },
                    get onSendToCloud() {
                      return e.showSendModeSelector ? (Yi = !0) => {
                        const vs = g(),
                          qc = vs.data.composerId;
                        Yi && t.analyticsService.trackEvent("composer.send_to_cloud.clicked", {
                          composerId: qc
                        }), t.composerDataService.updateComposerData(vs, {
                          pendingBackgroundAgent: Yi
                        });
                      } : void 0;
                    }
                  });
                }
              });
            },
            children: Yi => Yi()({
              contextUsageRing: K()
            })
          })), cn;
        })();
      },
      get placeholder() {
        return dO();
      },
      get undoRedoUri() {
        return t.selectedContextService.getUndoRedoUri(t.composerContextService.getContextId(g().composerId, ye()));
      },
      onMouseDownWithinInput: () => {
        Re("click");
      },
      onFocus: () => {
        st(!0), xe(Date.now()), e.isBackgroundAgentRun || t.composerChatService.requestSendPrewarm(g().composerId, "input_focus"), ye() ? v({
          lastFocusedBubbleId: ye()
        }) : v({
          lastFocusedBubbleId: void 0,
          editingBubbleId: void 0
        }), Ce.set(!0);
      },
      onBlur: () => {
        e.onBlur && e.onBlur(), setTimeout(() => {
          if (t.contextKeyService.getContextKeyValue(VXi.key)) return;
          const Xi = t.window.document.activeElement,
            Yi = Xi && ml?.contains(Xi),
            vs = Wt(),
            qc = Pt() && ml?.contains(Pt()),
            ca = t.window.document.querySelectorAll(".conversations"),
            Ma = Pt() && Array.from(ca).some(Df => Df.contains(Pt()) || Df === Pt()),
            Yl = t.window.document.querySelectorAll(".composer-bar-input-buttons"),
            Ep = Array.from(Yl).some(Df => Df.contains(Pt())),
            lm = !!t.window.getSelection()?.toString();
          !Yi && !vs && !qc && !Ep && Ma && !lm && (st(!1), Ce.set(!1));
        }, 0);
      },
      onSubmit: cn => {
        const Xi = f().pluginFlowState;
        if (Xi) {
          if (Xi.step === "pending") {
            const TP = g();
            if (TP && Xi.selectedPlugin && (TP.setData("pluginFlowState", {
              step: "confirm",
              action: Xi.action,
              selectedPlugin: Xi.selectedPlugin
            }), !e.bubbleId)) {
              const a3 = Xi.selectedPlugin.slashCommandValue ?? Xi.selectedPlugin.name,
                Jx = Xi.action === "add" ? `/add-plugin ${a3}` : `/remove-plugin ${a3}`,
                G1 = Ic(),
                iM = G1 ? JSON.stringify(G1.getEditorState()) : Jx,
                _O = {
                  ...Ef(),
                  text: Jx,
                  richText: iM
                };
              n.appendComposerBubbles(TP, [_O]), t.composerViewsService.triggerScrollToBottom(TP), G1 && G1.update(() => {
                Qp().clear();
              });
            }
          }
          return;
        }
        if (e.onSubmit && e.suppressDefaultSubmit) {
          e.onSubmit();
          return;
        }
        const Yi = yr(() => {
            const TP = t.composerDataService.selectedComposerIds;
            let a3 = 0;
            for (const Jx of TP) {
              if (Jx === g().data.composerId) continue;
              const G1 = t.composerDataService.getComposerDataIfLoaded(Jx);
              G1 && G1.status === "generating" && a3++;
            }
            return a3;
          }),
          vs = g().data.modelConfig?.modelName,
          qc = vs && vs !== "" ? vs : y(),
          ca = g().data.composerId,
          Ma = t.composerModesService.getComposerUnifiedMode(g().composerId),
          Yl = Ma === "chat",
          Ep = g().data,
          Df = Ep?.context?.cursorCommands?.map(TP => TP.filename) ?? [],
          lk = _6n(Ep);
        if (iu()?.blocksSubmission) return;
        const qB = APo({
          workspaceMetadataService: t.workspaceMetadataService,
          workspaceContextService: t.workspaceContextService,
          analyticsService: r
        });
        r.trackEvent("composer.submit", {
          mode: E()?.name ?? "unknown",
          composerId: ca ?? void 0,
          entry: "keyboard",
          isAgentic: !0,
          isEditing: Ma === "edit",
          isGenerating: ue(),
          queueMessageBehavior: ue() ? rS().behavior : void 0,
          composerType: e.location,
          model: qc ?? "unknown",
          thinkingLevel: w() ?? "none",
          concurrentRunning: Yi,
          promptLengthChars: kt()?.length ?? 0,
          isWorktree: !!g().data.gitWorktree,
          isSideChat: lk,
          commandNames: Df.length > 0 ? Df : void 0,
          invocationID: g().data.latestChatGenerationUUID,
          activeWorkspaceId: t.cursorAuthenticationService.privacyMode() ? "redacted-workspace" : t.workspaceContextService.getWorkspace().id,
          ...qB
        }), Yl && r.trackEvent("ask_mode.submit", {
          composerId: ca ?? void 0,
          invocationID: g().data.latestChatGenerationUUID,
          context: "submit",
          commandNames: Df.length > 0 ? Df : void 0,
          promptLength: kt()?.length ?? 0,
          model: qc ?? "unknown"
        }), Nl({
          modifierStatus: {
            altKey: cn.altKey,
            ctrlKey: cn.ctrlKey,
            metaKey: cn.metaKey,
            shiftKey: cn.shiftKey
          },
          submitRequestedAt: hir(cn)
        }), no(!1);
      },
      onEscape: cn => {
        if (cn.stopImmediatePropagation(), cn.preventDefault(), iu()) {
          Zc();
          return;
        }
        if (e.onEscape) e.onEscape();else if (wa()) uO();else if (S_()) po();else {
          if (!e.bubbleId && kt().trim() === "") {
            const Xi = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(g());
            Xi && Xi.toggleRejectInputBox();
          }
          t.composerViewsService.blur(x());
        }
      },
      get inputBoxDelegate() {
        return ke();
      },
      setEditor: cn => {
        qh(cn), e.setLexicalEditor?.(cn);
      },
      onReset: $1,
      onManualSummarize: cn => {
        const Xi = g();
        Xi && t.composerChatService.triggerManualSummarization(Xi, cn);
      },
      onBugbot: () => {
        r.trackEvent("bug_bot.run_ide_bug_finder", {
          entrypoint: "prompt_bar"
        }), Rjn(t), iAt(t, {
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
        t.commandService.executeCommand("workbench.action.openBrowserEditor");
      },
      onRunEverything: () => {
        const cn = g();
        cn && h5y({
          composerHandle: cn,
          composerModesService: t.composerModesService,
          notificationService: t.notificationService
        });
      },
      onPluginAdd: () => {},
      onPluginRemove: () => {},
      get extraPlugins() {
        return [_e(d9y, {
          get composerDataHandle() {
            return g();
          }
        }), ...(e.isBackgroundAgentRun ? [] : [_e(N8y, {
          isMentionsMenuOpen: et,
          isGenerating: ue
        })]), _e(g7y, {
          get composerId() {
            return x();
          },
          get bubbleId() {
            return ye();
          }
        })];
      },
      get extraCommandListeners() {
        return [...H1(), ...(e.extraCommandListeners || []), {
          command: Q1e,
          callback: cn => {
            const Xi = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(g());
            return Xi && !e.bubbleId ? (cn.preventDefault(), cn.stopPropagation(), Xi.toggleRejectInputBox(), !0) : !1;
          }
        }, {
          command: _8e,
          callback: cn => {
            const Xi = cn.key.toLowerCase() === "enter" && (cn.metaKey || cn.ctrlKey) && !cn.altKey && !cn.shiftKey;
            if (cn.repeat) return !0;
            if (iu()?.blocksSubmission && Xi) return cn.preventDefault(), cn.stopPropagation(), pl(), !0;
            if (e.onCommandEnter) return e.onCommandEnter(cn);
            if (iu()?.blocksSubmission) return !0;
            if (t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(g())) return !1;
            if (cn.shiftKey && (cn.metaKey || cn.ctrlKey)) {
              if (i.shouldShowAcceptRejectAll(x()) && kt().trim() === "") {
                if (FL()) {
                  const Yl = x();
                  t.composerService.applyWorktreeToCurrentBranch(Yl);
                } else (async () => (await i.acceptAll(x()), await s7e(t)))();
                return !0;
              }
              if (ck()) {
                const Yl = t.composerDataService.getToolFormer(g());
                if (Yl) return Yl.cancel(), !0;
              }
              if (!l()) return !1;
            }
            const Yi = SE(),
              vs = Yi.filter(Yl => Yl.clientSideTool === ct.ASK_QUESTION),
              qc = Yi.filter(Yl => Yl.clientSideTool !== ct.ASK_QUESTION);
            if (vs.length > 0) {
              if (wP) return !0;
              wP = !0;
              const Yl = O9(cn),
                Ep = hir(cn);
              return (async () => {
                const lm = Nir({
                  handle: g(),
                  composerChatService: t.composerChatService
                });
                let Df = !1,
                  lk = !1;
                for (const Jx of vs) {
                  const G1 = t.composerDataService.getComposerCapability(g(), fs.TOOL_FORMER);
                  if (!G1) continue;
                  const iM = Jx.toolCallId,
                    _O = P6n(G1, iM),
                    B9 = _O?.bubbleData.params;
                  if (!_O || !B9) continue;
                  const {
                      bubbleId: SK
                    } = _O,
                    PT = _O.bubbleData.additionalData,
                    ZN = PT?.currentSelections ?? {},
                    U9 = PT?.freeformTexts ?? {},
                    I7 = PT?.freeformRichTexts ?? {},
                    zB = await DDo({
                      capability: G1,
                      toolCallId: iM,
                      bubbleId: SK,
                      decision: {
                        kind: "answer",
                        params: B9,
                        draft: {
                          selections: ZN,
                          freeformTexts: U9,
                          freeformRichTexts: I7
                        }
                      },
                      commit: lm.commit(() => t.composerDataService.manuallyPersistComposerOrThrow(g().composerId))
                    });
                  if (zB.kind !== "settled") {
                    lk = zB.kind === "busy", Df = !lk;
                    break;
                  }
                }
                const a3 = kt().trim() !== "" || A();
                if (!lk && !(Df && !a3)) {
                  for (const Jx of qc) Jx.accept();
                  a3 && Nl({
                    modifierStatus: Yl,
                    submitRequestedAt: Ep
                  });
                }
              })().catch(lm => {
                t.structuredLogService.error("composer", "Failed to submit pending questionnaire", lm instanceof Error ? lm : new Error(String(lm))), t.notificationService.error("Could not submit the questionnaire. Please try again.");
              }).finally(() => {
                wP = !1;
              }), !0;
            }
            for (const Yl of qc) Yl.accept();
            if (kt().trim() !== "" || A()) Nl({
              modifierStatus: O9(cn),
              submitRequestedAt: hir(cn)
            });else if (qc.length === 0 && vs.length === 0) {
              const Yl = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReview(g());
              if (Yl?.getKind() === Sbe.PLAN) return Yl.getHumanReviewData()?.status === pg.REQUESTED ? Yl.setSelectedOption(Wq.APPROVE, "agent") : Yl.completeWithRunAction(), !0;
              if (bt() && kt().trim() === "") {
                if (FL()) {
                  const Ep = x();
                  t.composerService.applyWorktreeToCurrentBranch(Ep);
                } else (async () => (await i.acceptAll(x()), await s7e(t)))();
              } else Nl({
                modifierStatus: O9(cn),
                submitRequestedAt: hir(cn)
              });
            }
            return !0;
          }
        }];
      },
      get maxHeight() {
        return e.maxHeight;
      },
      get minHeight() {
        return e.minHeight;
      },
      get buttonArea() {
        return e.buttonArea;
      },
      get onStartDrag() {
        return e.location === "bar" ? e.onStartDrag : void 0;
      },
      get children() {
        return [Wr(() => e.children), _e(XT, {
          get children() {
            return [_e(Gd, {
              get when() {
                return ia();
              },
              get children() {
                return _e(lAt, {
                  icon: null,
                  get title() {
                    return iu().title;
                  },
                  get message() {
                    return iu().body;
                  },
                  secondaryButton: {
                    label: "Go back",
                    onClick: Zc,
                    variant: "outline"
                  },
                  secondaryButtonHintText: "Revert to previous model choice (Esc)",
                  secondaryButtonKeybinding: [],
                  primaryButton: {
                    label: "Continue",
                    onClick: pl
                  },
                  primaryButtonHintText: "Confirm model choice",
                  primaryButtonKeybinding: Di ? ["meta", "enter"] : ["ctrl", "enter"],
                  get positionBottom() {
                    return e.role === "bottom";
                  },
                  get showBackdrop() {
                    return e.role === "bottom";
                  },
                  get toolbarHeight() {
                    return e.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return e.setPopupHeight ? cn => {
                      Ro(cn);
                    } : void 0;
                  }
                });
              }
            }), _e(Gd, {
              get when() {
                return Ha();
              },
              get children() {
                return _e(lAt, {
                  get icon() {
                    return Ft.asClassName(Oe.zap);
                  },
                  title: "Disable Inline Diffs",
                  message: "Enable auto-keep to have changes be updated automatically. You can also do this later in Cursor Settings.",
                  primaryButton: {
                    label: "Enable auto-keep",
                    onClick: Hn
                  },
                  onDismiss: ir,
                  get positionBottom() {
                    return e.role === "bottom";
                  },
                  showBackdrop: !1,
                  get toolbarHeight() {
                    return e.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return e.setPopupHeight ? cn => {
                      Ro(cn);
                    } : void 0;
                  }
                });
              }
            }), _e(Gd, {
              get when() {
                return Fc();
              },
              get children() {
                return _e(lAt, {
                  get icon() {
                    return Ft.asClassName(Oe.warning);
                  },
                  title: "Model Status",
                  get message() {
                    return jo().message;
                  },
                  get primaryButton() {
                    return {
                      label: wr() ? "Switch Model and Retry" : "Switch Model",
                      onClick: () => {
                        const cn = jo()?.fallbackModel;
                        cn && wr() ? r5o({
                          commandService: t.commandService,
                          openerService: t.openerService,
                          cursorAuthService: t.cursorAuthenticationService,
                          notificationService: t.notificationService,
                          dismissBubbleError: (Xi, Yi) => {
                            const vs = Yi ?? t.composerDataService.getLastAiBubbleId(Xi);
                            vs && t.composerDataService.updateComposerBubble(Xi, vs, {
                              errorDetails: void 0
                            });
                          },
                          retryLastMessage: (Xi, Yi) => {
                            const vs = t.composerDataService.getLastHumanBubble(Xi);
                            !vs || vs.text.trim() === "" || t.composerChatService.submitChatMaybeAbortCurrent(Xi.composerId, vs.text, {
                              bubbleId: vs.bubbleId,
                              richText: vs.richText,
                              sentByVoiceCall: vs.sentByVoiceCall,
                              pendingServiceStatusUpdate: Yi?.pendingServiceStatusUpdate
                            });
                          },
                          aiSettingsService: t.aiSettingsService,
                          modelConfigService: t.modelConfigService,
                          adminSettingsService: t.adminSettingsService,
                          uiOverlayService: t.uiOverlayService,
                          cursorCredsService: t.cursorCredsService
                        }, g(), cn) : cn ? (t.commandService.executeCommand(b_n, cn, "composer"), t.modelConfigService.setModelConfigForComposer(g(), {
                          modelName: cn
                        }, "composer")) : t.composerViewsService.triggerModelToggle(x());
                      }
                    };
                  },
                  primaryButtonKeybinding: [],
                  onDismiss: () => Ba(!0),
                  get positionBottom() {
                    return e.role === "bottom";
                  },
                  showBackdrop: !1,
                  get toolbarHeight() {
                    return e.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return e.setPopupHeight ? cn => {
                      Ro(cn);
                    } : void 0;
                  }
                });
              }
            }), _e(Gd, {
              get when() {
                return Wr(() => !!(wr() && !xn()))() && !ta();
              },
              get children() {
                return _e(lAt, {
                  get title() {
                    return Ni();
                  },
                  get isInputFocused() {
                    return gt();
                  },
                  get icon() {
                    return si();
                  },
                  get onDismiss() {
                    return f()?.hasCorruptedCheckpoints ? void 0 : hO;
                  },
                  get message() {
                    return Hi();
                  },
                  get children() {
                    return Dr();
                  },
                  get positionBottom() {
                    return e.role === "bottom";
                  },
                  get showBackdrop() {
                    return e.role === "bottom";
                  },
                  get allowCommandLinksPotentiallyUnsafe() {
                    return Qn();
                  },
                  get primaryButton() {
                    return Bn();
                  },
                  get secondaryButton() {
                    return Ti();
                  },
                  get tertiaryButton() {
                    return cr();
                  },
                  get primaryButtonKeybinding() {
                    return Qr() ? [] : void 0;
                  },
                  get secondaryButtonKeybinding() {
                    return Qr() ? [] : void 0;
                  },
                  get toolbarHeight() {
                    return e.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return e.setPopupHeight ? cn => {
                      Ro(cn);
                    } : void 0;
                  }
                });
              }
            }), _e(Gd, {
              get when() {
                return Zv();
              },
              get children() {
                return _e(lAt, {
                  get icon() {
                    return Ft.asClassName(Oe.globe);
                  },
                  get title() {
                    return (() => {
                      var cn = v7y(),
                        Xi = cn.firstChild,
                        Yi = Xi.nextSibling,
                        vs = Yi.nextSibling;
                      return Fe(cn, _e(vUy, {
                        get href() {
                          return pO() ?? "";
                        },
                        get children() {
                          return pO();
                        }
                      }), Yi), cn;
                    })();
                  },
                  primaryButton: {
                    label: "Continue",
                    onClick: Oy
                  },
                  get secondaryDropdown() {
                    return {
                      selectedId: BL(),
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
                      onSelect: cn => {
                        tW(cn);
                      }
                    };
                  },
                  onDismiss: Ek,
                  get positionBottom() {
                    return e.role === "bottom";
                  },
                  get showBackdrop() {
                    return e.role === "bottom";
                  },
                  get toolbarHeight() {
                    return e.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return e.setPopupHeight ? cn => {
                      Ro(cn);
                    } : void 0;
                  },
                  wrapButtons: !0
                });
              }
            }), _e(Gd, {
              get when() {
                return oo();
              },
              get children() {
                return _e(o9y, {
                  get role() {
                    return e.role ?? "bottom";
                  },
                  setShowKeybindingPopup: no,
                  get keybindingService() {
                    return t.keybindingService;
                  },
                  get keybindingEditingService() {
                    return t.keybindingEditingService;
                  },
                  get toolbarHeight() {
                    return e.toolbarHeight?.();
                  },
                  get onHeightChange() {
                    return e.setPopupHeight ? cn => {
                      th(cn);
                    } : void 0;
                  }
                });
              }
            })];
          }
        })];
      }
    }),
    ak = He(() => t.composerDataService.getIsBlockingUserDecision(g())),
    ck = f5y(g),
    mO = {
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
    gO = {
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