var e = sEw();
    const n = e.u(fA("openComposerPane")),
      i = as(),
      r = i.workbenchEnvironmentService.isGlass === !0,
      [s, o] = Yt(i.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar")),
      a = () => {
        const Er = i.window ?? al();
        if (!i.workbenchLayoutService.isVisible("workbench.parts.titlebar", Er)) return !0;
        const Go = i.contextKeyService.getContextKeyValue(Kqe);
        if (Go === !0) return !0;
        if (Go === !1) return !1;
        try {
          return bE().body.classList.contains("no-titlebar-layout");
        } catch {
          return !1;
        }
      },
      [l, c] = Yt(a());
    jn(() => {
      const Er = i.contextKeyService,
        Go = new Set([Kqe]),
        Wi = Er.onDidChangeContext(Dn => {
          Dn.affectsSome(Go) && c(a());
        });
      Zn(() => Wi.dispose());
    }), jn(() => {
      const Er = i.workbenchLayoutService.onDidChangePartVisibility(() => {
        o(i.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar")), c(a());
      });
      Zn(() => Er.dispose());
    });
    const u = cR0(i.storageService, i.experimentService),
      {
        composerDataHandle: d,
        currentComposer: h,
        updateCurrentComposer: p,
        unifiedMode: f
      } = v3n(t.composerDataHandle);
    let g = s();
    jn(() => {
      const Er = s(),
        Go = h(),
        Wi = Go.shouldShowHistory || Go.shouldShowHistoryEditor;
      !g && Er && Wi && p({
        shouldShowHistory: !1,
        shouldShowHistoryEditor: !1
      }), g = Er;
    });
    const _ = vt(() => h().composerId),
      b = vt(() => i.composerViewsService.getInputDelegate(_())),
      {
        selectedConversationComposerId: y,
        setSelectedConversationComposerId: S,
        selectedConversationHandle: k,
        resolvedConversationHandle: w,
        resolvedBcId: T
      } = A20({
        composerDataHandle: d,
        currentComposer: h,
        composerId: _
      }),
      I = xMn(Lss, () => t.agentReference?.header.source === "cloud");
    Zn(() => {
      const Er = w();
      Er.setData("lastFocusedBubbleId", void 0), Er.setData("selectedBubbleId", void 0), Er.setData("editingBubbleId", void 0);
    }), tu(() => {
      const Er = y(),
        Go = _();
      Er !== Go && !i.composerViewsService.activeEditorHasTextFocus() && i.composerViewsService.focus(Er);
    });
    const {
        planUsage: A,
        spendLimitUsage: P,
        displayMessage: M,
        autoModelSelectedDisplayMessage: N,
        namedModelSelectedDisplayMessage: O,
        autoBucketModels: U,
        usageDisplayEnabled: j
      } = R20(),
      [$] = XIt(xfn, i.configurationService, "auto"),
      H = al(),
      [W, z] = Yt(!1),
      [K, G] = Yt(void 0),
      [Y, Q] = Yt(0),
      [X, ee] = Yt(0),
      te = vt(() => Y() + X()),
      ie = DT(YMi) ?? KIl();
    keg(ie, {
      slot: "toolbar",
      contributor: "ComposerPane",
      value: te
    }), tu(() => {
      const Er = ns => {
          if (!ns || ns.offsetParent === null) return 0;
          let Ea = ns.offsetHeight;
          const xo = ns.querySelector(".composer-debug-reproduction-toolbar");
          return xo && (Ea -= xo.offsetHeight), Ea;
        },
        Go = () => {
          const Ea = (pt?.querySelectorAll("#composer-toolbar-section") ?? [])[0];
          Q(Er(Ea));
        };
      setTimeout(Go, 0);
      const Wi = new ResizeObserver(() => {
          Go();
        }),
        Dn = () => {
          (pt?.querySelectorAll("#composer-toolbar-section") ?? []).forEach(Ea => {
            Wi.observe(Ea);
          });
        };
      Dn(), Zn(() => {
        Wi.disconnect();
      });
      const Oi = new ei(),
        or = new Pt();
      jn(() => {
        const ns = jt();
        or.clear(), ns && or.add(aoe.observe(ns, or, {
          childList: !0,
          subtree: !0
        })(() => {
          Oi.value || (Oi.value = H1(() => {
            Oi.clear(), Dn(), Go();
          }));
        }));
      }), Zn(() => {
        or.dispose(), Oi.dispose();
      });
    });
    const re = vt(() => !!h().createdFromBackgroundAgent?.bcId || !!h().pendingBackgroundAgent),
      se = vt(() => i.composerUtilsService.shouldSuggestPlanMode(h().text) && f() !== "plan" && !h().createdFromBackgroundAgent?.bcId && !h().planModeSuggestionUsed),
      oe = vt(() => i.composerUtilsService.shouldSuggestDebugMode(h().text) && f() !== "debug" && f() !== "background" && !h().debugModeSuggestionUsed && !se()),
      le = vt(() => i.composerUtilsService.shouldSuggestReviewCta(h().text)),
      ce = vt(() => le() && !se()),
      ae = vt(() => i.composerUtilsService.getPluginKeywordSuggestion(h().text), void 0, {
        equals: (Er, Go) => Er === Go || Er !== void 0 && Go !== void 0 && Er.pluginId === Go.pluginId && Er.pluginKeyword === Go.pluginKeyword
      });
    jn(Er => {
      const Go = se();
      return Go && Er === !1 && i.analyticsService.trackEvent("composer.shift_tab_plan_render"), Go;
    }, !1), jn(Er => {
      const Go = oe();
      return Go && Er === !1 && i.analyticsService.trackEvent("composer.shift_tab_debug_render"), Go;
    }, !1), jn(Er => {
      const Go = ce();
      return Go && Er === !1 && i.analyticsService.trackEvent("composer.review_cta_render"), Go;
    }, !1);
    const [de, ue] = Yt(null),
      [pe, me] = Yt(!1),
      [fe, be] = Yt(null),
      [ge, _e] = Yt(!1),
      [Ee, ye] = Yt(null),
      [Te, Ce] = Yt(!1),
      [De, Re] = Yt(!1),
      [Me, Fe] = Yt(null),
      [we, $e] = Yt(null),
      [Le, qe] = Yt(""),
      [Ue, Pe] = Yt("user"),
      Oe = vt(() => ({
        current: []
      })),
      Je = vt(() => {
        const Er = ["user"];
        return i.workspaceContextService.getWorkspace().folders.length > 0 && Er.push("project"), Er;
      }),
      it = vt(() => i.workspaceContextService.getWorkspace().folders[0]?.name),
      [rt] = mtt(async () => {
        try {
          return (await i.cursorAuthenticationService.getEmailAndSignUpType()).email ?? void 0;
        } catch {
          return;
        }
      }),
      Ke = vt(() => {
        const Er = se(),
          Go = oe();
        return !Er && !Go ? "control" : i.experimentService.getExperimentParam("suggested_mode_switch", "group", {
          disableExposureLog: !1
        }) ?? "control";
      }),
      nt = (Er, Go) => {
        me(!0), ue(Er), i.composerNotificationService.showNotification({
          type: GT.ModeNudge,
          composerId: h().composerId,
          suggestedMode: Er,
          variant: Go,
          priority: Oqe.INFO
        });
      },
      ze = Er => {
        Er && (_e(!0), i.analyticsService.trackEvent("marketplace.plugin_nudge_shown", {
          pluginName: Er.pluginName,
          pluginId: Er.pluginId,
          keyword: Er.pluginKeyword
        }), be(Er.pluginId), i.composerNotificationService.showNotification({
          type: GT.PluginSuggestion,
          composerId: h().composerId,
          pluginId: Er.pluginId,
          pluginName: Er.pluginName,
          pluginDisplayName: Er.pluginDisplayName,
          pluginKeyword: Er.pluginKeyword,
          pluginLogoUrl: Er.pluginLogoUrl,
          priority: Oqe.ACTION
        }));
      },
      ct = Er => {
        Fe(null), Pe("user"), ye(Er);
      },
      ht = () => {
        Pe("user"), ye(null), Fe(null);
      },
      xe = async () => {
        if (Te() || De()) return;
        const Er = Ee();
        if (!Er) return;
        const Go = Ue();
        Re(!1), Ce(!0), Fe(null);
        try {
          const Wi = await i.cursorAuthenticationService.dashboardClient(),
            Dn = {
              headers: bh(xi())
            };
          if (Go === "project") await i.instantiationService.invokeFunction(ns => ns.get(Gx)).installProjectPlugin({
            type: "first-party",
            key: Er.name
          });else if (Go === "team") {
            const or = i.cursorAuthenticationService.getTeamId();
            if (!or) throw new Error("No team ID available");
            await Wi.installTeamPlugin(new vIn({
              pluginId: BigInt(Er.id),
              teamId: or
            }), Dn);
          } else await Wi.installUserPlugin(new Uot({
            pluginId: BigInt(Er.id)
          }), Dn);
          i.instantiationService.invokeFunction(or => or.get(Gx)).notifyPluginsChanged(), await i.instantiationService.invokeFunction(or => RLl(or, {
            hasMcpServers: !!Er.mcpServers?.length,
            hasSkillsOrRules: !!Er.skills?.length || !!Er.rules?.length,
            hasCommands: !!Er.commands?.length,
            hasSubagents: !!Er.subagents?.length
          })), Ce(!1), qe(h().text), i.analyticsService.trackEvent("marketplace.plugin_nudge_installed", {
            pluginName: Er.name,
            pluginId: String(Er.id),
            scope: Go
          }), $e(Er), ye(null), Pe("user");
        } catch (Wi) {
          i.composerLogService.error("Failed to process inline plugin installation:", Wi);
          const Dn = NLl(Wi);
          Fe(Dn ? `Failed to install plugin: ${Dn}` : "Failed to process plugin installation");
        } finally {
          Ce(!1);
        }
      },
      lt = async Er => {
        const Wi = `Show me how the ${mks(Er)} plugin works`;
        i.analyticsService.trackEvent("marketplace.plugin_nudge_post_install_action", {
          pluginName: Er.name,
          pluginId: String(Er.id),
          action: "try_in_chat"
        }), $e(null), d().setData("recentlyAddedPlugin", Er), i.composerChatService.submitChatMaybeAbortCurrent(_(), Wi, {
          skipClearInput: !0
        });
      };
    jn(() => {
      if (!we()) return;
      const Er = h().text,
        Go = Le();
      Er !== Go && $e(null);
    }), jn(() => {
      if (r || !Ee()) return;
      const Er = Go => {
        if (Te() || De()) return;
        Go.key === "Enter" && !Go.shiftKey && (vr && Go.metaKey && !Go.ctrlKey || !vr && Go.ctrlKey && !Go.metaKey) && (Go.preventDefault(), Go.stopPropagation(), xe());
      };
      document.addEventListener("keydown", Er, {
        capture: !0
      }), Zn(() => document.removeEventListener("keydown", Er, {
        capture: !0
      }));
    }), jn(() => {
      if (r) return;
      const Er = we();
      if (!Er) return;
      const Go = Wi => {
        Wi.key === "Enter" && !Wi.shiftKey && (vr && Wi.metaKey && !Wi.ctrlKey || !vr && Wi.ctrlKey && !Wi.metaKey) && (Wi.preventDefault(), Wi.stopPropagation(), lt(Er));
      };
      document.addEventListener("keydown", Go, {
        capture: !0
      }), Zn(() => document.removeEventListener("keydown", Go, {
        capture: !0
      }));
    }), jn(Er => {
      const Go = se(),
        Wi = oe(),
        Dn = f(),
        Oi = Ke(),
        or = () => ({
          plan: Go,
          debug: Wi,
          lastUnifiedMode: Dn
        });
      if (pe()) return or();
      const ns = Er?.plan ?? !1,
        Ea = Er?.debug ?? !1,
        xo = Er?.lastUnifiedMode ?? Dn,
        va = Oi === "nudge" ? "nudge" : "control";
      return tt() && (Go && !ns && xo !== "plan" ? nt("plan", va) : Wi && !Ea && xo !== "debug" && nt("debug", va)), or();
    }), jn(() => {
      const Er = se(),
        Go = oe(),
        Wi = de(),
        Dn = f();
      if (Wi !== null) {
        const Oi = Dn === Wi,
          or = !Er && !Go;
        (Oi || or) && (ue(null), i.composerNotificationService.clearNotification(GT.ModeNudge), !Oi && or && me(!1));
      }
    }), jn(Er => {
      const Go = f();
      if (!tt() || ge()) return {
        pluginId: null,
        lastUnifiedMode: Go
      };
      const Wi = ae(),
        Dn = Wi?.pluginId ?? null,
        Oi = Er?.pluginId ?? null,
        or = Er?.lastUnifiedMode ?? Go;
      return Dn !== null && Dn !== Oi && or !== "background" && Wi !== void 0 && ze(Wi), {
        pluginId: Dn,
        lastUnifiedMode: Go
      };
    }), jn(() => {
      const Er = ae(),
        Go = fe();
      Go !== null && (Er?.pluginId === Go || (be(null), i.composerNotificationService.clearNotification(GT.PluginSuggestion), Er || _e(!1)));
    }), jn(q_(() => h().text, (Er, Go) => {
      Er !== Go && h().planModeSuggestionUsed && p({
        planModeSuggestionUsed: !1
      });
    })), jn(q_(() => h().text, (Er, Go) => {
      Er !== Go && h().debugModeSuggestionUsed && p({
        debugModeSuggestionUsed: !1
      });
    }));
    const He = vt(() => i.composerDataService.getComposerCapability(d(), lo.BACKGROUND_COMPOSER)),
      Ne = ox0(NMe, i.themeService),
      tt = vt(() => h().fullConversationHeadersOnly.length === 0 && h().plan === void 0),
      ot = vt(() => !tt()),
      gt = vt(() => !!h().pluginFlowState);
    let pt, mt;
    const [bt, It] = Yt(!1);
    let Et;
    Zn(() => clearTimeout(Et));
    const Tt = () => {
        clearTimeout(Et), It(!1);
      },
      Gt = (Er, Go, Wi) => {
        Er.preventDefault(), Er.stopPropagation();
        const Dn = new DragEvent(Er.type, Er);
        Dn.hardCodedStopper = !0, Go.dispatchEvent(Dn), Tt(), Wi && Md.stop(Er, !0);
      },
      [jt, Ft] = Yt(void 0),
      Wt = Er => oEw({
        event: Er,
        container: pt,
        inputHostedByPane: !0,
        focusInput: () => b().focus()
      }),
      nn = BOl(W),
      tn = vt(() => t.location === "bar"),
      gn = vt(() => t.hideHeader === !0 && t.location === "pane"),
      Tn = () => t.getPaneDropForwardTarget?.() ?? pt?.querySelector(FQl) ?? null,
      In = () => t.getPaneDropForwardTarget !== void 0,
      [en, wn] = Yt(!1),
      [fn, xn] = Yt(!1),
      [di, Vn] = Yt({
        x: 0,
        y: 0
      }),
      [Ti, hi] = Yt({
        x: 0,
        y: 0
      }),
      Ai = 5,
      [Ci, un] = c7(i.storageService, "composerBarPosition"),
      [Ln, Jn] = c7(i.storageService, "isComposerBarChatCollapsed"),
      Pi = vt(() => tn() && Ln()),
      Mi = Er => {
        if (!Er || !pt) return null;
        const Go = al(),
          Wi = ALl(pt),
          Dn = OQl(Er.x, Er.y - Wi.height, Wi.width, Wi.height, Go);
        return {
          x: Dn.x,
          y: Dn.y + Wi.height
        };
      };
    jn(() => {
      if (!tn()) return;
      const Er = Ci();
      if (Er) {
        const Go = Mi(Er);
        Go && (Go.x !== Er.x || Go.y !== Er.y) && un(Go);
      }
    });
    const $n = Er => {
        if (!tn()) return;
        const Go = pt?.getBoundingClientRect();
        Go && (Vn({
          x: Er.clientX - Go.left,
          y: Er.clientY - (Go.top + Go.height)
        }), hi({
          x: Er.clientX,
          y: Er.clientY
        }));
      },
      Nn = Er => {
        if (!tn()) return;
        if (!en()) {
          const Oi = Er.clientX - Ti().x,
            or = Er.clientY - Ti().y;
          if (Math.sqrt(Oi * Oi + or * or) > Ai) wn(!0);else return;
        }
        if (!pt) return;
        const Go = al(),
          Wi = ALl(pt),
          Dn = OQl(Er.clientX - di().x, Er.clientY - di().y - Wi.height, Wi.width, Wi.height, Go);
        un({
          x: Dn.x,
          y: Dn.y + Wi.height
        });
      };
    jn(() => {
      if (!tn()) return;
      const Er = al(),
        Go = () => {
          wn(!1), hi({
            x: 0,
            y: 0
          }), Er.removeEventListener("mousemove", Nn);
        };
      (Ti().x !== 0 || Ti().y !== 0) && (Er.addEventListener("mousemove", Nn), Er.addEventListener("mouseup", Go)), Zn(() => {
        Er.removeEventListener("mousemove", Nn), Er.removeEventListener("mouseup", Go);
      });
    });
    const [Gn, Ei] = Yt({
        width: qXp,
        height: zXp
      }),
      [Pn, An] = Yt(null),
      zn = (Er, Go) => {
        !tn() || !ot() && Er !== "e" && Er !== "w" || (Go.preventDefault(), Go.stopPropagation(), An(Er));
      },
      kn = JIt(() => pt),
      Di = Er => {
        if (!Pn() || !pt) return;
        const Go = Pn();
        if (!Go) return;
        const Wi = ALl(pt);
        let Dn = Wi.width,
          Oi = Wi.height,
          or = Ci() ? {
            ...Ci()
          } : void 0;
        const ns = Er.movementX,
          Ea = Er.movementY,
          xo = al();
        if (Go.includes("e") || Go.includes("w")) if (Go.includes("e")) {
          const va = Dn + ns;
          va >= Uki && va <= KYr && (Dn = va);
        } else {
          const va = Dn - ns;
          va >= Uki && va <= KYr && (Dn = va, or && (or.x += ns));
        }
        if (Go.includes("n") || Go.includes("s")) if (Go.includes("n")) {
          const va = Oi - Ea;
          va >= jki && va <= YYr && (Oi = va, Pi() && Ea < 0 && Jn(!1));
        } else {
          const va = Oi + Ea;
          va >= jki && va <= YYr && (Oi = va, or && (or.y += Ea));
        }
        if (or) {
          const va = OQl(or.x, or.y - Oi, Dn, Oi, xo);
          un({
            x: va.x,
            y: va.y + Oi
          });
        }
        Ei({
          width: Dn,
          height: Oi
        });
      },
      on = () => {
        An(null);
      };
    jn(() => {
      if (!tn()) return;
      const Er = al();
      Pn() && (Er.addEventListener("mousemove", Di), Er.addEventListener("mouseup", on)), Zn(() => {
        Er.removeEventListener("mousemove", Di), Er.removeEventListener("mouseup", on);
      });
    });
    const Xt = () => {
        if (Pn()) switch (Pn()) {
          case "n":
          case "s":
            return "ns-resize";
          case "e":
          case "w":
            return "ew-resize";
        }
        return en() ? "grabbing" : "auto";
      },
      vn = JIt(() => tn() ? K() : void 0);
    jn(() => {
      if (!tn()) return;
      const Er = al(),
        Go = () => {
          const Wi = Ci();
          if (Wi) {
            const Oi = Mi(Wi);
            Oi && un(Oi);
          }
          const Dn = {
            width: Math.min(Math.max(Gn().width, Uki), Er.innerWidth - 2 * zGt),
            height: Math.min(Math.max(Gn().height, jki), Er.innerHeight - 2 * zGt)
          };
          Ei(Dn);
        };
      Er.addEventListener("resize", Go), Zn(() => Er.removeEventListener("resize", Go));
    });
    const Hn = vt(() => ot() && !Pi() ? `${Gn().height}px` : "fit-content"),
      Rn = vt(() => ot() && !Pi() ? `${jki}px` : "0px"),
      Bn = FNi(d),
      Hi = vt(() => `composer-history-menu-${h().composerId}`),
      vi = P3g(t.composerDataHandle),
      [nr, $i] = Yt(!1),
      [mi, _r] = Yt(void 0, {
        equals: PBg
      }),
      [rs, As] = Yt(void 0, {
        equals: PBg
      }),
      Wr = vt(() => i.composerDataService.getHandleIfLoaded(y())),
      Ji = vt(() => {
        try {
          const Er = Wr();
          if (!Er) return !1;
          const Go = i.toolCallHumanReviewService.getReviewModelForBubbleWithReview(Er, mi());
          return Go ? Go.getKind?.() === hPe.TERMINAL && !Go.getIsShowingInput?.() && Go.getHumanReviewData()?.status === fv.REQUESTED : !1;
        } catch (Er) {
          return i.composerLogService.error("[composer-debug] error in isRunCommandReviewVisible", Er, _()), !1;
        }
      }),
      gs = vt(() => {
        try {
          const Er = Wr();
          if (!Er) return !1;
          const Go = i.toolCallHumanReviewService.getReviewModelForBubbleWithReview(Er, mi());
          return Go ? !Go.isExecutionBlocking?.() && Go.getIsShowingInput?.() && Go.getHumanReviewData()?.status === fv.REQUESTED : !1;
        } catch (Er) {
          return i.composerLogService.error("[composer-debug] error in isNonBlockingReviewWithRejectReason", Er, _()), !1;
        }
      }),
      zs = vt(() => h().plan !== void 0 ? f() === "plan" : gs()),
      Jr = vt(() => {
        if (zs()) return "Steer the plan, or add more details";
        if (h().plan?.isSpec === !0) return "Spin up a new thread with this plan as context";
      }),
      mo = vt(() => 1),
      ml = vt(() => {
        const Er = i.composerDataService.getLoadedConversation(d());
        return ws(() => {
          const Go = i.serverConfigService.cachedServerConfig.chatConfig?.numSummarizationsBeforeWarningShown ?? 10;
          let Wi = 0;
          for (const Dn of Er) if (Dn.conversationSummary !== void 0 && (Wi++, Wi >= Go)) return !0;
          return !1;
        });
      }),
      Pa = vt(() => {
        if (!(kn().width > 200 && !tn())) return !1;
        if (nr()) return !0;
        const Go = ml();
        return Go && $i(!0), Go;
      }),
      Or = vt(() => t.location === "editor"),
      go = vt(() => {
        const {
          width: Er,
          height: Go
        } = kn();
        return Er > Go;
      }),
      $s = vt(() => {
        const Er = t.composerPaneMaxWidth();
        return kn().width < Er + 40 || !go();
      }),
      ha = vt(() => "var(--composer-max-width, 840px)"),
      Jo = vt(() => tt() && !$s()),
      Ol = vt(() => !s()),
      Zs = vt(() => qV(h())),
      io = vt(() => k()?.data ?? h()),
      Yo = vt(() => qV(io())),
      nc = vt(() => Yo() && !rRi(io())),
      wo = vt(() => u() || Zs() || t.location === "editor" ? !0 : Ol() || !l()),
      bl = vt(() => !(!wo() || t.location === "editor")),
      hl = vt(() => u() || t.location === "editor" ? !1 : Ol() && l()),
      [Fi, Kn] = Yt(!1),
      [dr, Gr] = Yt(!1),
      es = Er => {
        Gr(Er);
      },
      Si = vt(() => {
        const Er = _(),
          Go = tt();
        if (hl() && Er && !Go) return Ie(IQl, {
          currentComposerId: Er
        });
      }),
      Bs = vt(() => hl() ? "inline-tabs" : "default"),
      Cr = vt(() => {
        if (t.backgroundComposerData) return t.backgroundComposerData;
        const Er = T();
        if (Er) return i.backgroundComposerDataService.data.backgroundComposers.find(Go => Go.bcId === Er);
      }),
      Hr = vt(() => Cr()?.status ?? Io.UNSPECIFIED),
      [Us, _o] = Yt(!0),
      [Li, cr] = Yt({}),
      ar = Er => Er ? Li()[Er] ?? !1 : !1,
      Ki = (Er, Go) => {
        Er && cr(Wi => ({
          ...Wi,
          [Er]: Go
        }));
      },
      _s = vt(() => {
        const Er = T();
        return ar(Er);
      }),
      [Hs] = Yt(0),
      Is = N2("send_to_cloud_on_followup"),
      Ls = N2("midturn_move_to_cloud_ads"),
      xa = vt(() => Is() || Ls()),
      [pa, yl] = Yt(i.workspaceContextService.getWorkspace().folders.length),
      fr = () => {
        yl(i.workspaceContextService.getWorkspace().folders.length);
      };
    tu(() => {
      const Er = i.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        fr();
      });
      Zn(() => {
        Er.dispose();
      });
    });
    const Qa = vt(() => pa() === 1),
      [mc, Fc] = Yt(new Set()),
      ac = async () => {
        if (!xa()) {
          Fc(new Set());
          return;
        }
        if (!i.cursorAuthenticationService.isAuthenticated()) {
          Fc(new Set());
          return;
        }
        try {
          const Go = await (await i.cursorAuthenticationService.dashboardClient()).getAvailableMcpServers({}),
            Wi = new Set((Go.servers ?? []).filter(Dn => Dn.enabled).map(Dn => Dn.name));
          Fc(Wi);
        } catch {
          Fc(new Set());
        }
      };
    jn(() => {
      if (!xa()) {
        Fc(new Set());
        return;
      }
      ac();
    }), tu(() => {
      const Er = Go => {
        if (!xa()) {
          Fc(new Set());
          return;
        }
        ac();
      };
      i.cursorAuthenticationService.addLoginChangedListener(Er), Zn(() => {
        i.cursorAuthenticationService.removeLoginChangedListener(Er);
      });
    });
    const [Bu] = mtt(() => {
        if (!xa()) return;
        const Er = w(),
          Go = i.composerDataService.getComposerData(Er);
        if (!Go) return;
        const Wi = Go.fullConversationHeadersOnly;
        ZRn(Wi);
        const Dn = D20(Jc(Wi));
        if (Dn !== void 0) return `${Er.composerId}
${Dn}`;
      }, Er => {
        const [Go, ...Wi] = Er.split(`
`),
          Dn = N20(Wi);
        return pPg(Dn, Oi => {
          const or = i.composerDataService.getHandleIfLoaded(Go);
          return or ? oYt(i.composerDataService, or, Oi) : Promise.reject(new Error(`composer ${Go} unloaded during MCP peek`));
        });
      }),
      Qd = vt(() => {
        if (Bu.loading || Bu.error !== void 0) return !0;
        const Er = Bu();
        if (!Er || Er.size === 0) return !1;
        const Go = mc();
        for (const Wi of Er) if (!Go.has(Wi)) return !0;
        return !1;
      }),
      [dd, wd] = c7(i.storageService, "lastCloudHandoffUpsellAtUnixMs"),
      [Zd, $h] = Yt(!1),
      [eo, Vl] = Yt(!1),
      [Ms, da] = Yt(void 0),
      fl = vt(() => He()?.backgroundComposerState),
      ya = vt(() => fl()?.handoffInProgress?.() ?? !1),
      yc = vt(() => fl()?.handoffError?.() ?? void 0),
      jd = () => {
        const Er = i.window.navigator;
        if (Er.onLine === !1) return !0;
        const Go = Er.connection ?? Er.mozConnection ?? Er.webkitConnection;
        if (!Go) return !1;
        if (Go.saveData === !0) return !0;
        const Wi = Go.effectiveType;
        if (Wi === "slow-2g" || Wi === "2g") return !0;
        const Dn = Go.rtt;
        if (typeof Dn == "number" && Dn >= 800) return !0;
        const Oi = Go.downlink;
        return typeof Oi == "number" && Oi > 0 && Oi <= .5;
      },
      [Tm, Jd] = Yt(!1);
    tu(() => {
      const Er = () => {
        Jd(jd());
      };
      Er();
      const Go = i.window.navigator,
        Wi = Go.connection ?? Go.mozConnection ?? Go.webkitConnection,
        Dn = () => Er(),
        Oi = () => Er();
      i.window.addEventListener("online", Dn), i.window.addEventListener("offline", Oi), Wi?.addEventListener && Wi?.removeEventListener && (Wi.addEventListener("change", Er), Zn(() => {
        Wi.removeEventListener?.("change", Er);
      })), Zn(() => {
        i.window.removeEventListener("online", Dn), i.window.removeEventListener("offline", Oi);
      });
    });
    const Hd = vt(() => Ms() ?? "manual"),
      fm = vt(() => {
        const Er = Wr();
        return Er ? i.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(Er) : !1;
      }),
      xf = vt(() => Ji() || ce() || fm()),
      C_ = vt(() => f() === "agent" && !T() && !h().createdFromBackgroundAgent && !!He() && h().createdFromBackgroundAgent === void 0),
      bo = vt(() => Is() && C_()),
      cp = vt(() => C_() && Bn() === "generating"),
      Ag = 864e5,
      jv = () => {
        const Er = ws(() => dd());
        return Er <= 0 ? !0 : Date.now() - Er >= Ag;
      },
      _g = () => Qa() && !Qd(),
      Zg = () => Ls() && _g() && jv(),
      ga = vt(() => {
        const Er = f() === "agent" && (ya() || yc() !== void 0),
          Go = xf(),
          Wi = _g() && Ls(),
          Dn = Zd() ? Wi : Zg();
        return (cp() && Dn || Er) && !eo() && (Zd() || Ms() !== void 0 || Er) && (!Go || Er);
      }),
      th = vt(() => Zg() && ga());
    jn(Er => {
      const Go = th();
      return Go && Er === !1 && wd(Date.now()), Go;
    }, !1);
    const Hh = vt(() => {
        switch (Ms()) {
          case "auto_timeout":
            return {
              title: "Still running locally?",
              subtitle: "Move to Cloud to keep running longer without your computer open."
            };
          case "auto_bad_connection":
            return {
              title: "Connection looks slow",
              subtitle: "Move to Cloud so the agent can keep running even if you disconnect."
            };
          default:
            return {
              title: "Continue running in Cloud?",
              subtitle: "Move this agent to the Cloud to run longer without your computer open."
            };
        }
      }),
      lb = 18e4;
    jn(q_(() => Bn(), (Er, Go) => {
      if (Er !== "generating" || Go === "generating" || !Zg()) return;
      const Wi = setTimeout(() => {
          cp() && Zg() && Ms() === void 0 && eo() === !1 && Zd() === !1 && ya() === !1 && yc() === void 0 && Tm() && da("auto_bad_connection");
        }, 1e4),
        Dn = setTimeout(() => {
          cp() && Zg() && Ms() === void 0 && eo() === !1 && Zd() === !1 && ya() === !1 && yc() === void 0 && da("auto_timeout");
        }, lb);
      Zn(() => {
        clearTimeout(Wi), clearTimeout(Dn);
      });
    })), jn(() => {
      cp() && Zg() && Ms() === void 0 && eo() === !1 && Zd() === !1 && ya() === !1 && yc() === void 0 && Tm() && da("auto_bad_connection");
    }), jn(() => {
      Bn() !== "generating" && ya() === !1 && yc() === void 0 && (Vl(!1), $h(!1), da(void 0));
    }), jn(() => {
      Zd() && He() && He()?.backgroundComposerActions.initializeBackgroundComposerState();
    });
    const s1 = () => {
        $h(!0);
      },
      yv = () => {
        i.analyticsService.trackEvent("composer.cloud_handoff.dismissed", {
          composerId: _() ?? void 0,
          trigger: Hd()
        }), He()?.backgroundComposerSetters.setHandoffError(void 0), Vl(!0), $h(!1), da(void 0);
      },
      $v = async () => {
        const Er = He();
        Er && (i.analyticsService.trackEvent("composer.send_to_cloud.clicked", {
          composerId: _() ?? void 0,
          entrypoint: "move_to_cloud_confirm",
          trigger: Hd()
        }), await Er.backgroundComposerActions.initializeBackgroundComposerState(), await Er.backgroundComposerActions.handoffLocalRunToCloud(Hd()));
      },
      qy = vt(() => i.composerDataService.getComposerCapability(w(), lo.QUEUING)),
      V1 = vt(() => qy()?.getQueueItemsReactive() ?? []),
      fy = vt(() => {
        const Er = w(),
          Go = i.composerDataService.getComposerData(Er);
        if (!Go) return 0;
        const Wi = Go.fullConversationHeadersOnly.length;
        return ws(() => BQa({
          composerDataService: i.composerDataService,
          handle: Er,
          conversation: Go.fullConversationHeadersOnly
        }).length);
      }),
      pS = vt(() => V1().length > 0 || fy() > 0),
      o1 = vt(() => {
        const Er = w(),
          Go = i.composerDataService.getComposerData(Er);
        if (!Go) return [];
        const Wi = Go.fullConversationHeadersOnly.length;
        return i.composerDataService.getLoadedBubbleCount(Er), ws(() => {
          const Dn = Jc(Go.fullConversationHeadersOnly),
            Oi = Jc(Go.conversationMap),
            or = [];
          for (let ns = Dn.length - 1; ns >= 0; ns--) {
            const Ea = Dn[ns];
            if (!Ea) continue;
            const xo = Oi[Ea.bubbleId];
            if (!xo) continue;
            xo.capabilityType === lo.TOOL_FORMER && xo.toolFormerData?.tool === St.ASK_QUESTION && or.push(Ea.bubbleId);
          }
          return or;
        });
      }),
      Af = vt(() => {
        const Er = w();
        for (const Go of o1()) {
          const Wi = i.composerDataService.getComposerBubble(Er, Go);
          if (!Wi) continue;
          const Dn = Wi.toolFormerData?.additionalData,
            Oi = Dn && "status" in Dn ? Dn.status : "pending";
          if (Oi === "pending" || Oi === "loading") return !0;
        }
        return !1;
      }),
      Cb = vt(() => {
        const Er = w(),
          Go = i.composerDataService.getComposerData(Er);
        if (!Go || Go.unifiedMode !== "debug") return !1;
        const Wi = i.composerDataService.getLastAiBubble(Er, {
          skipSummarization: !0
        });
        return Wi ? gks(Wi.text || "").found : !1;
      }),
      C1 = vt(() => tn() && (pS() || Cb() || Af())),
      m_ = vt(() => {
        const Er = Cr();
        return Er?.isLoaded ? Er.modelDetails : void 0;
      }),
      Qm = Er => {
        i.modelConfigService.setModelConfig("background-composer", {
          modelName: Er.modelName,
          maxMode: Er.maxMode
        });
      },
      [Qf, bf] = Yt(!1),
      [pg, rf] = Yt(!1);
    jn(() => {
      pg() || (async () => {
        try {
          const Er = i.workspaceContextService.getWorkspace().folders;
          if (Er.length !== 1) {
            bf(!1), rf(!0);
            return;
          }
          const Go = Er[0].uri,
            Wi = await i.composerFileService.exists({
              uri: st.joinPath(Go, ".git"),
              composerData: void 0
            });
          let Dn = !1;
          try {
            const Oi = await i.gitContextService.getGitUpstreamURL(Go.fsPath);
            Dn = typeof Oi == "string" && Oi.toLowerCase().includes("github");
          } catch {
            Dn = !1;
          }
          bf(!!(Wi && Dn));
        } catch {
          bf(!1);
        } finally {
          rf(!0);
        }
      })();
    });
    const Ed = vt(() => !t.hideHeader),
      zm = vt(() => !t.hideHeader && l() && !Ed() && !h().isSpec && !Zs()),
      Rg = dPg(() => h().subagentInfo?.parentComposerId),
      Tb = vt(() => h().subagentInfo?.parentComposerId),
      B_ = () => {
        const Er = Tb();
        Er && i.composerService.openComposer(Er);
      },
      f_ = RTt.bindTo(i.contextKeyService);
    jn(() => {
      if (i.workbenchEnvironmentService.isGlass) return;
      const Er = CTw(i.instantiationService, i.contextKeyService);
      Zn(() => Er.dispose());
    });
    const $c = j1v({
        composerDataHandle: () => k() ?? d(),
        tabComposerId: _
      }),
      [tm, Ld] = Yt(),
      [Df, gm] = Yt();
    jn(() => {
      const Er = k()?.data ?? h(),
        Go = Er.fullConversationHeadersOnly,
        Wi = Er.conversationMap,
        Dn = Go.length,
        Oi = Er.isNAL === !0,
        or = ws(() => {
          const xo = Jc(Go),
            va = Jc(Wi),
            Ml = [];
          let sd = 5;
          for (let hh = Dn - 1; hh >= 0 && sd > 0; hh--) {
            const Qp = va[xo[hh].bubbleId];
            if (Qp?.capabilityType !== lo.TOOL_FORMER) continue;
            const $f = Qp.toolFormerData;
            $f && ($f.tool !== St.EDIT_FILE && $f.tool !== St.EDIT_FILE_V2 && $f.tool !== St.RUN_TERMINAL_COMMAND_V2 && $f.tool !== St.MCP && $f.tool !== St.CALL_MCP_TOOL && $f.tool !== St.CREATE_PLAN && $f.tool !== St.WEB_FETCH || (Ml.push(xo[hh].bubbleId), sd--));
          }
          return Ml;
        }),
        ns = (() => {
          for (const xo of or) {
            const va = Wi[xo];
            if (!va) continue;
            const Ml = va?.toolFormerData?.additionalData,
              sd = Ml?.reviewData,
              hh = Ml?.status;
            if (sd?.status === fv.REQUESTED && hh !== "cancelled" && hh !== "rejected" && hh !== "skipped" && hh !== "success" && hh !== "error") return va;
          }
        })();
      _r(ns ? {
        bubbleId: ns.bubbleId,
        bubbleTool: ns.toolFormerData.tool
      } : void 0);
      let Ea;
      if (Oi) {
        const xo = ws(() => {
          const va = Jc(Go),
            Ml = Jc(Wi),
            sd = [];
          for (let hh = 0; hh < va.length; hh++) {
            const Qp = Ml[va[hh].bubbleId];
            if (!Qp || Qp.capabilityType !== lo.TOOL_FORMER) continue;
            const $f = Qp.toolFormerData;
            $f && ($f.tool !== St.EDIT_FILE && $f.tool !== St.EDIT_FILE_V2 && $f.tool !== St.RUN_TERMINAL_COMMAND_V2 && $f.tool !== St.MCP && $f.tool !== St.CALL_MCP_TOOL && $f.tool !== St.CREATE_PLAN && $f.tool !== St.WEB_FETCH || sd.push(va[hh].bubbleId));
          }
          return sd;
        });
        Ea = (() => {
          for (const va of xo) {
            const Ml = Wi[va];
            if (!Ml) continue;
            const sd = Ml?.toolFormerData?.additionalData,
              hh = sd?.reviewData,
              Qp = sd?.status;
            if (hh?.status === fv.REQUESTED && Qp !== "cancelled" && Qp !== "rejected" && Qp !== "skipped" && Qp !== "success" && Qp !== "error") return Ml;
          }
        })(), As(Ea ? {
          bubbleId: Ea.bubbleId,
          bubbleTool: Ea.toolFormerData.tool
        } : void 0);
      } else As(void 0);
    });
    const Nf = {
        isStandalone: () => !1,
        hasScrollInset: () => !1,
        cloudAgentResubmitGateEnabled: I,
        switchModeAcceptKeybinding: vt(() => t.switchModeAcceptKeybinding),
        firstUnreadBubbleId: vt(() => t.composerHeader?.firstUnreadBubbleId)
      },
      a1 = vt(() => t.agentReference);