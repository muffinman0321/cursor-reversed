var t = XLS();
    const n = t.u(GT("openComposerPane")),
      i = xr(),
      r = i.workbenchEnvironmentService.isGlass === !0,
      [s, o] = $t(i.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar")),
      a = () => {
        const er = i.window ?? ua();
        if (!i.workbenchLayoutService.isVisible("workbench.parts.titlebar", er)) return !0;
        const po = i.contextKeyService.getContextKeyValue(nNe);
        if (po === !0) return !0;
        if (po === !1) return !1;
        try {
          return _C().body.classList.contains("no-titlebar-layout");
        } catch {
          return !1;
        }
      },
      [c, l] = $t(a());
    sn(() => {
      const er = i.contextKeyService,
        po = new Set([nNe]),
        fi = er.onDidChangeContext(cn => {
          cn.affectsSome(po) && l(a());
        });
      Rn(() => fi.dispose());
    }), sn(() => {
      const er = i.workbenchLayoutService.onDidChangePartVisibility(() => {
        o(i.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar")), l(a());
      });
      Rn(() => er.dispose());
    });
    const u = P4b(i.storageService, i.experimentService),
      {
        composerDataHandle: h,
        currentComposer: p,
        updateCurrentComposer: g,
        unifiedMode: f
      } = ben(e.composerDataHandle);
    let v = s();
    sn(() => {
      const er = s(),
        po = p(),
        fi = po.shouldShowHistory || po.shouldShowHistoryEditor;
      !v && er && fi && g({
        shouldShowHistory: !1,
        shouldShowHistoryEditor: !1
      }), v = er;
    });
    const b = He(() => p().composerId),
      y = He(() => i.composerViewsService.getInputDelegate(b())),
      {
        selectedConversationComposerId: w,
        setSelectedConversationComposerId: E,
        selectedConversationHandle: x,
        resolvedConversationHandle: A,
        resolvedBcId: M
      } = xOy({
        composerDataHandle: h,
        currentComposer: p,
        composerId: b
      }),
      D = p8n(kko, () => e.agentReference?.header.source === "cloud");
    Rn(() => {
      const er = A();
      er.setData("lastFocusedBubbleId", void 0), er.setData("selectedBubbleId", void 0), er.setData("editingBubbleId", void 0);
    }), il(() => {
      const er = w(),
        po = b();
      er !== po && !i.composerViewsService.activeEditorHasTextFocus() && i.composerViewsService.focus(er);
    });
    const {
        planUsage: L,
        spendLimitUsage: O,
        displayMessage: F,
        autoModelSelectedDisplayMessage: H,
        namedModelSelectedDisplayMessage: B,
        autoBucketModels: G,
        usageDisplayEnabled: j
      } = AOy(),
      [q] = Z$e(ISi, i.configurationService, "auto"),
      z = ua(),
      [Y, Z] = $t(!1),
      [X, K] = $t(void 0),
      [Q, te] = $t(0),
      [ee, ne] = $t(0),
      oe = He(() => Q() + ee()),
      ce = gk(pYo) ?? X2p();
    rOb(ce, {
      slot: "toolbar",
      contributor: "ComposerPane",
      value: oe
    }), il(() => {
      const er = vs => {
          if (!vs || vs.offsetParent === null) return 0;
          let qc = vs.offsetHeight;
          const ca = vs.querySelector(".composer-debug-reproduction-toolbar");
          return ca && (qc -= ca.offsetHeight), qc;
        },
        po = () => {
          const qc = (ln?.querySelectorAll("#composer-toolbar-section") ?? [])[0];
          te(er(qc));
        };
      setTimeout(po, 0);
      const fi = new ResizeObserver(() => {
          po();
        }),
        cn = () => {
          (ln?.querySelectorAll("#composer-toolbar-section") ?? []).forEach(qc => {
            fi.observe(qc);
          });
        };
      cn(), Rn(() => {
        fi.disconnect();
      });
      const Xi = new on(),
        Yi = new We();
      sn(() => {
        const vs = Hi();
        Yi.clear(), vs && Yi.add(EU.observe(vs, Yi, {
          childList: !0,
          subtree: !0
        })(() => {
          Xi.value || (Xi.value = BF(() => {
            Xi.clear(), cn(), po();
          }));
        }));
      }), Rn(() => {
        Yi.dispose(), Xi.dispose();
      });
    });
    const le = He(() => !!p().createdFromBackgroundAgent?.bcId || !!p().pendingBackgroundAgent),
      ue = He(() => i.composerUtilsService.shouldSuggestPlanMode(p().text) && f() !== "plan" && !p().createdFromBackgroundAgent?.bcId && !p().planModeSuggestionUsed),
      de = He(() => i.composerUtilsService.shouldSuggestDebugMode(p().text) && f() !== "debug" && f() !== "background" && !p().debugModeSuggestionUsed && !ue()),
      pe = He(() => i.composerUtilsService.shouldSuggestReviewCta(p().text)),
      fe = He(() => pe() && !ue()),
      me = He(() => i.composerUtilsService.getPluginKeywordSuggestion(p().text), void 0, {
        equals: (er, po) => er === po || er !== void 0 && po !== void 0 && er.pluginId === po.pluginId && er.pluginKeyword === po.pluginKeyword
      });
    sn(er => {
      const po = ue();
      return po && er === !1 && i.analyticsService.trackEvent("composer.shift_tab_plan_render"), po;
    }, !1), sn(er => {
      const po = de();
      return po && er === !1 && i.analyticsService.trackEvent("composer.shift_tab_debug_render"), po;
    }, !1), sn(er => {
      const po = fe();
      return po && er === !1 && i.analyticsService.trackEvent("composer.review_cta_render"), po;
    }, !1);
    const [Ce, ye] = $t(null),
      [ke, Re] = $t(!1),
      [Ne, Ke] = $t(null),
      [qe, je] = $t(!1),
      [it, Ge] = $t(null),
      [Xe, Be] = $t(!1),
      [dt, et] = $t(!1),
      [Qe, lt] = $t(null),
      [xe, rt] = $t(null),
      [Ue, mt] = $t(""),
      [at, Je] = $t("user"),
      ht = He(() => ({
        current: []
      })),
      Ot = He(() => {
        const er = ["user"];
        return i.workspaceContextService.getWorkspace().folders.length > 0 && er.push("project"), er;
      }),
      Tt = He(() => i.workspaceContextService.getWorkspace().folders[0]?.name),
      [Wt] = KYe(async () => {
        try {
          return (await i.cursorAuthenticationService.getEmailAndSignUpType()).email ?? void 0;
        } catch {
          return;
        }
      }),
      Ht = He(() => {
        const er = ue(),
          po = de();
        return !er && !po ? "control" : i.experimentService.getExperimentParam("suggested_mode_switch", "group", {
          disableExposureLog: !1
        }) ?? "control";
      }),
      Pt = (er, po) => {
        Re(!0), ye(er), i.composerNotificationService.showNotification({
          type: jw.ModeNudge,
          composerId: p().composerId,
          suggestedMode: er,
          variant: po,
          priority: WLe.INFO
        });
      },
      Kt = er => {
        er && (je(!0), i.analyticsService.trackEvent("marketplace.plugin_nudge_shown", {
          pluginName: er.pluginName,
          pluginId: er.pluginId,
          keyword: er.pluginKeyword
        }), Ke(er.pluginId), i.composerNotificationService.showNotification({
          type: jw.PluginSuggestion,
          composerId: p().composerId,
          pluginId: er.pluginId,
          pluginName: er.pluginName,
          pluginDisplayName: er.pluginDisplayName,
          pluginKeyword: er.pluginKeyword,
          pluginLogoUrl: er.pluginLogoUrl,
          priority: WLe.ACTION
        }));
      },
      gt = er => {
        lt(null), Je("user"), Ge(er);
      },
      st = () => {
        Je("user"), Ge(null), lt(null);
      },
      tt = async () => {
        if (Xe() || dt()) return;
        const er = it();
        if (!er) return;
        const po = at();
        et(!1), Be(!0), lt(null);
        try {
          const fi = await i.cursorAuthenticationService.dashboardClient(),
            cn = {
              headers: od(zn())
            };
          if (po === "project") await i.instantiationService.invokeFunction(vs => vs.get(mL)).installProjectPlugin({
            type: "first-party",
            key: er.name
          });else if (po === "team") {
            const Yi = i.cursorAuthenticationService.getTeamId();
            if (!Yi) throw new Error("No team ID available");
            await fi.installTeamPlugin(new Sjt({
              pluginId: BigInt(er.id),
              teamId: Yi
            }), cn);
          } else await fi.installUserPlugin(new Ntt({
            pluginId: BigInt(er.id)
          }), cn);
          i.instantiationService.invokeFunction(Yi => Yi.get(mL)).notifyPluginsChanged(), await i.instantiationService.invokeFunction(Yi => NUo(Yi, {
            hasMcpServers: !!er.mcpServers?.length,
            hasSkillsOrRules: !!er.skills?.length || !!er.rules?.length,
            hasCommands: !!er.commands?.length,
            hasSubagents: !!er.subagents?.length
          })), Be(!1), mt(p().text), i.analyticsService.trackEvent("marketplace.plugin_nudge_installed", {
            pluginName: er.name,
            pluginId: String(er.id),
            scope: po
          }), rt(er), Ge(null), Je("user");
        } catch (fi) {
          i.composerLogService.error("Failed to process inline plugin installation:", fi);
          const cn = BUo(fi);
          lt(cn ? `Failed to install plugin: ${cn}` : "Failed to process plugin installation");
        } finally {
          Be(!1);
        }
      },
      St = async er => {
        const fi = `Show me how the ${Tra(er)} plugin works`;
        i.analyticsService.trackEvent("marketplace.plugin_nudge_post_install_action", {
          pluginName: er.name,
          pluginId: String(er.id),
          action: "try_in_chat"
        }), rt(null), h().setData("recentlyAddedPlugin", er), i.composerChatService.submitChatMaybeAbortCurrent(b(), fi, {
          skipClearInput: !0
        });
      };
    sn(() => {
      if (!xe()) return;
      const er = p().text,
        po = Ue();
      er !== po && rt(null);
    }), sn(() => {
      if (r || !it()) return;
      const er = po => {
        if (Xe() || dt()) return;
        po.key === "Enter" && !po.shiftKey && (Di && po.metaKey && !po.ctrlKey || !Di && po.ctrlKey && !po.metaKey) && (po.preventDefault(), po.stopPropagation(), tt());
      };
      document.addEventListener("keydown", er, {
        capture: !0
      }), Rn(() => document.removeEventListener("keydown", er, {
        capture: !0
      }));
    }), sn(() => {
      if (r) return;
      const er = xe();
      if (!er) return;
      const po = fi => {
        fi.key === "Enter" && !fi.shiftKey && (Di && fi.metaKey && !fi.ctrlKey || !Di && fi.ctrlKey && !fi.metaKey) && (fi.preventDefault(), fi.stopPropagation(), St(er));
      };
      document.addEventListener("keydown", po, {
        capture: !0
      }), Rn(() => document.removeEventListener("keydown", po, {
        capture: !0
      }));
    }), sn(er => {
      const po = ue(),
        fi = de(),
        cn = f(),
        Xi = Ht(),
        Yi = () => ({
          plan: po,
          debug: fi,
          lastUnifiedMode: cn
        });
      if (ke()) return Yi();
      const vs = er?.plan ?? !1,
        qc = er?.debug ?? !1,
        ca = er?.lastUnifiedMode ?? cn,
        Ma = Xi === "nudge" ? "nudge" : "control";
      return Bt() && (po && !vs && ca !== "plan" ? Pt("plan", Ma) : fi && !qc && ca !== "debug" && Pt("debug", Ma)), Yi();
    }), sn(() => {
      const er = ue(),
        po = de(),
        fi = Ce(),
        cn = f();
      if (fi !== null) {
        const Xi = cn === fi,
          Yi = !er && !po;
        (Xi || Yi) && (ye(null), i.composerNotificationService.clearNotification(jw.ModeNudge), !Xi && Yi && Re(!1));
      }
    }), sn(er => {
      const po = f();
      if (!Bt() || qe()) return {
        pluginId: null,
        lastUnifiedMode: po
      };
      const fi = me(),
        cn = fi?.pluginId ?? null,
        Xi = er?.pluginId ?? null,
        Yi = er?.lastUnifiedMode ?? po;
      return cn !== null && cn !== Xi && Yi !== "background" && fi !== void 0 && Kt(fi), {
        pluginId: cn,
        lastUnifiedMode: po
      };
    }), sn(() => {
      const er = me(),
        po = Ne();
      po !== null && (er?.pluginId === po || (Ke(null), i.composerNotificationService.clearNotification(jw.PluginSuggestion), er || je(!1)));
    }), sn(xv(() => p().text, (er, po) => {
      er !== po && p().planModeSuggestionUsed && g({
        planModeSuggestionUsed: !1
      });
    })), sn(xv(() => p().text, (er, po) => {
      er !== po && p().debugModeSuggestionUsed && g({
        debugModeSuggestionUsed: !1
      });
    }));
    const kt = He(() => i.composerDataService.getComposerCapability(h(), fs.BACKGROUND_COMPOSER)),
      bt = ZFb(cj, i.themeService),
      Bt = He(() => p().fullConversationHeadersOnly.length === 0 && p().plan === void 0),
      Xt = He(() => !Bt()),
      tn = He(() => !!p().pluginFlowState);
    let ln, an;
    const [pn, In] = $t(!1);
    let Nn;
    Rn(() => clearTimeout(Nn));
    const Ln = () => {
        clearTimeout(Nn), In(!1);
      },
      Ni = (er, po, fi) => {
        er.preventDefault(), er.stopPropagation();
        const cn = new DragEvent(er.type, er);
        cn.hardCodedStopper = !0, po.dispatchEvent(cn), Ln(), fi && Xc.stop(er, !0);
      },
      [Hi, Qn] = $t(void 0),
      Bn = er => QLS({
        event: er,
        container: ln,
        inputHostedByPane: !0,
        focusInput: () => y().focus()
      }),
      Ti = tsa(Y),
      cr = He(() => e.location === "bar"),
      _r = He(() => e.hideHeader === !0 && e.location === "pane"),
      Qr = () => e.getPaneDropForwardTarget?.() ?? ln?.querySelector(Nmm) ?? null,
      Dr = () => e.getPaneDropForwardTarget !== void 0,
      [si, Pr] = $t(!1),
      [Tr, wr] = $t(!1),
      [gs, Er] = $t({
        x: 0,
        y: 0
      }),
      [so, ss] = $t({
        x: 0,
        y: 0
      }),
      ra = 5,
      [Vo, li] = jF(i.storageService, "composerBarPosition"),
      [gr, es] = jF(i.storageService, "isComposerBarChatCollapsed"),
      Ra = He(() => cr() && gr()),
      _c = er => {
        if (!er || !ln) return null;
        const po = ua(),
          fi = kra(ln),
          cn = vpa(er.x, er.y - fi.height, fi.width, fi.height, po);
        return {
          x: cn.x,
          y: cn.y + fi.height
        };
      };
    sn(() => {
      if (!cr()) return;
      const er = Vo();
      if (er) {
        const po = _c(er);
        po && (po.x !== er.x || po.y !== er.y) && li(po);
      }
    });
    const ji = er => {
        if (!cr()) return;
        const po = ln?.getBoundingClientRect();
        po && (Er({
          x: er.clientX - po.left,
          y: er.clientY - (po.top + po.height)
        }), ss({
          x: er.clientX,
          y: er.clientY
        }));
      },
      hr = er => {
        if (!cr()) return;
        if (!si()) {
          const Xi = er.clientX - so().x,
            Yi = er.clientY - so().y;
          if (Math.sqrt(Xi * Xi + Yi * Yi) > ra) Pr(!0);else return;
        }
        if (!ln) return;
        const po = ua(),
          fi = kra(ln),
          cn = vpa(er.clientX - gs().x, er.clientY - gs().y - fi.height, fi.width, fi.height, po);
        li({
          x: cn.x,
          y: cn.y + fi.height
        });
      };
    sn(() => {
      if (!cr()) return;
      const er = ua(),
        po = () => {
          Pr(!1), ss({
            x: 0,
            y: 0
          }), er.removeEventListener("mousemove", hr);
        };
      (so().x !== 0 || so().y !== 0) && (er.addEventListener("mousemove", hr), er.addEventListener("mouseup", po)), Rn(() => {
        er.removeEventListener("mousemove", hr), er.removeEventListener("mouseup", po);
      });
    });
    const [Gi, bs] = $t({
        width: pBu,
        height: mBu
      }),
      [qo, Fa] = $t(null),
      ta = (er, po) => {
        !cr() || !Xt() && er !== "e" && er !== "w" || (po.preventDefault(), po.stopPropagation(), Fa(er));
      },
      Ss = $rt(() => ln),
      la = er => {
        if (!qo() || !ln) return;
        const po = qo();
        if (!po) return;
        const fi = kra(ln);
        let cn = fi.width,
          Xi = fi.height,
          Yi = Vo() ? {
            ...Vo()
          } : void 0;
        const vs = er.movementX,
          qc = er.movementY,
          ca = ua();
        if (po.includes("e") || po.includes("w")) if (po.includes("e")) {
          const Ma = cn + vs;
          Ma >= nLn && Ma <= Y$i && (cn = Ma);
        } else {
          const Ma = cn - vs;
          Ma >= nLn && Ma <= Y$i && (cn = Ma, Yi && (Yi.x += vs));
        }
        if (po.includes("n") || po.includes("s")) if (po.includes("n")) {
          const Ma = Xi - qc;
          Ma >= iLn && Ma <= X$i && (Xi = Ma, Ra() && qc < 0 && es(!1));
        } else {
          const Ma = Xi + qc;
          Ma >= iLn && Ma <= X$i && (Xi = Ma, Yi && (Yi.y += qc));
        }
        if (Yi) {
          const Ma = vpa(Yi.x, Yi.y - Xi, cn, Xi, ca);
          li({
            x: Ma.x,
            y: Ma.y + Xi
          });
        }
        bs({
          width: cn,
          height: Xi
        });
      },
      xn = () => {
        Fa(null);
      };
    sn(() => {
      if (!cr()) return;
      const er = ua();
      qo() && (er.addEventListener("mousemove", la), er.addEventListener("mouseup", xn)), Rn(() => {
        er.removeEventListener("mousemove", la), er.removeEventListener("mouseup", xn);
      });
    });
    const An = () => {
        if (qo()) switch (qo()) {
          case "n":
          case "s":
            return "ns-resize";
          case "e":
          case "w":
            return "ew-resize";
        }
        return si() ? "grabbing" : "auto";
      },
      Jn = $rt(() => cr() ? X() : void 0);
    sn(() => {
      if (!cr()) return;
      const er = ua(),
        po = () => {
          const fi = Vo();
          if (fi) {
            const Xi = _c(fi);
            Xi && li(Xi);
          }
          const cn = {
            width: Math.min(Math.max(Gi().width, nLn), er.innerWidth - 2 * Gkt),
            height: Math.min(Math.max(Gi().height, iLn), er.innerHeight - 2 * Gkt)
          };
          bs(cn);
        };
      er.addEventListener("resize", po), Rn(() => er.removeEventListener("resize", po));
    });
    const or = He(() => Xt() && !Ra() ? `${Gi().height}px` : "fit-content"),
      $n = He(() => Xt() && !Ra() ? `${iLn}px` : "0px"),
      vi = Tjn(h),
      no = He(() => `composer-history-menu-${p().composerId}`),
      oo = IXp(e.composerDataHandle),
      [jo, qs] = $t(!1),
      [Ba, Fc] = $t(void 0, {
        equals: kQp
      }),
      [iu, gh] = $t(void 0, {
        equals: kQp
      }),
      Kp = He(() => i.composerDataService.getHandleIfLoaded(w())),
      na = He(() => {
        try {
          const er = Kp();
          if (!er) return !1;
          const po = i.toolCallHumanReviewService.getReviewModelForBubbleWithReview(er, Ba());
          return po ? po.getKind?.() === Sbe.TERMINAL && !po.getIsShowingInput?.() && po.getHumanReviewData()?.status === pg.REQUESTED : !1;
        } catch (er) {
          return i.composerLogService.error("[composer-debug] error in isRunCommandReviewVisible", er, b()), !1;
        }
      }),
      Zc = He(() => {
        try {
          const er = Kp();
          if (!er) return !1;
          const po = i.toolCallHumanReviewService.getReviewModelForBubbleWithReview(er, Ba());
          return po ? !po.isExecutionBlocking?.() && po.getIsShowingInput?.() && po.getHumanReviewData()?.status === pg.REQUESTED : !1;
        } catch (er) {
          return i.composerLogService.error("[composer-debug] error in isNonBlockingReviewWithRejectReason", er, b()), !1;
        }
      }),
      pl = He(() => p().plan !== void 0 ? f() === "plan" : Zc()),
      ia = He(() => {
        if (pl()) return "Steer the plan, or add more details";
        if (p().plan?.isSpec === !0) return "Spin up a new thread with this plan as context";
      }),
      Ll = He(() => 1),
      om = He(() => {
        const er = i.composerDataService.getLoadedConversation(h());
        return yr(() => {
          const po = i.serverConfigService.cachedServerConfig.chatConfig?.numSummarizationsBeforeWarningShown ?? 10;
          let fi = 0;
          for (const cn of er) if (cn.conversationSummary !== void 0 && (fi++, fi >= po)) return !0;
          return !1;
        });
      }),
      am = He(() => {
        if (!(Ss().width > 200 && !cr())) return !1;
        if (jo()) return !0;
        const po = om();
        return po && qs(!0), po;
      }),
      Ro = He(() => e.location === "editor"),
      zl = He(() => {
        const {
          width: er,
          height: po
        } = Ss();
        return er > po;
      }),
      th = He(() => {
        const er = e.composerPaneMaxWidth();
        return Ss().width < er + 40 || !zl();
      }),
      Mh = He(() => "var(--composer-max-width, 840px)"),
      sh = He(() => Bt() && !th()),
      Xv = He(() => !s()),
      Ha = He(() => o7(p())),
      ch = He(() => x()?.data ?? p()),
      tp = He(() => o7(ch())),
      J_ = He(() => tp() && !_6n(ch())),
      sk = He(() => u() || Ha() || e.location === "editor" ? !0 : Xv() || !c()),
      ex = He(() => !(!sk() || e.location === "editor")),
      Gg = He(() => u() || e.location === "editor" ? !1 : Xv() && c()),
      [ir, Hn] = $t(!1),
      [Br, Ys] = $t(!1),
      Xo = er => {
        Ys(er);
      },
      as = He(() => {
        const er = b(),
          po = Bt();
        if (Gg() && er && !po) return _e(mpa, {
          currentComposerId: er
        });
      }),
      Kl = He(() => Gg() ? "inline-tabs" : "default"),
      Ns = He(() => {
        if (e.backgroundComposerData) return e.backgroundComposerData;
        const er = M();
        if (er) return i.backgroundComposerDataService.data.backgroundComposers.find(po => po.bcId === er);
      }),
      go = He(() => Ns()?.status ?? yo.UNSPECIFIED),
      [va, Ic] = $t(!0),
      [qh, Nl] = $t({}),
      ml = er => er ? qh()[er] ?? !1 : !1,
      au = (er, po) => {
        er && Nl(fi => ({
          ...fi,
          [er]: po
        }));
      },
      Hl = He(() => {
        const er = M();
        return ml(er);
      }),
      [Vu] = $t(0),
      cp = iI("send_to_cloud_on_followup"),
      Eu = iI("midturn_move_to_cloud_ads"),
      Bp = He(() => cp() || Eu()),
      [Sv, MT] = $t(i.workspaceContextService.getWorkspace().folders.length),
      cm = () => {
        MT(i.workspaceContextService.getWorkspace().folders.length);
      };
    il(() => {
      const er = i.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        cm();
      });
      Rn(() => {
        er.dispose();
      });
    });
    const Aw = He(() => Sv() === 1),
      [bE, nS] = $t(new Set()),
      iS = async () => {
        if (!Bp()) {
          nS(new Set());
          return;
        }
        if (!i.cursorAuthenticationService.isAuthenticated()) {
          nS(new Set());
          return;
        }
        try {
          const po = await (await i.cursorAuthenticationService.dashboardClient()).getAvailableMcpServers({}),
            fi = new Set((po.servers ?? []).filter(cn => cn.enabled).map(cn => cn.name));
          nS(fi);
        } catch {
          nS(new Set());
        }
      };
    sn(() => {
      if (!Bp()) {
        nS(new Set());
        return;
      }
      iS();
    }), il(() => {
      const er = po => {
        if (!Bp()) {
          nS(new Set());
          return;
        }
        iS();
      };
      i.cursorAuthenticationService.addLoginChangedListener(er), Rn(() => {
        i.cursorAuthenticationService.removeLoginChangedListener(er);
      });
    });
    const [Xf] = KYe(() => {
        if (!Bp()) return;
        const er = A(),
          po = i.composerDataService.getComposerData(er);
        if (!po) return;
        const fi = po.fullConversationHeadersOnly;
        Zzt(fi);
        const cn = MOy(xl(fi));
        if (cn !== void 0) return `${er.composerId}
${cn}`;
      }, er => {
        const [po, ...fi] = er.split(`
`),
          cn = DOy(fi);
        return POy(cn, Xi => {
          const Yi = i.composerDataService.getHandleIfLoaded(po);
          return Yi ? CKt(i.composerDataService, Yi, Xi) : Promise.reject(new Error(`composer ${po} unloaded during MCP peek`));
        });
      }),
      ok = He(() => {
        if (Xf.loading || Xf.error !== void 0) return !0;
        const er = Xf();
        if (!er || er.size === 0) return !1;
        const po = bE();
        for (const fi of er) if (!po.has(fi)) return !0;
        return !1;
      }),
      [Zf, u_] = jF(i.storageService, "lastCloudHandoffUpsellAtUnixMs"),
      [Wv, y_] = $t(!1),
      [tx, $1] = $t(!1),
      [tD, nD] = $t(void 0),
      WB = He(() => kt()?.backgroundComposerState),
      OS = He(() => WB()?.handoffInProgress?.() ?? !1),
      yE = He(() => WB()?.handoffError?.() ?? void 0),
      O9 = () => {
        const er = i.window.navigator;
        if (er.onLine === !1) return !0;
        const po = er.connection ?? er.mozConnection ?? er.webkitConnection;
        if (!po) return !1;
        if (po.saveData === !0) return !0;
        const fi = po.effectiveType;
        if (fi === "slow-2g" || fi === "2g") return !0;
        const cn = po.rtt;
        if (typeof cn == "number" && cn >= 800) return !0;
        const Xi = po.downlink;
        return typeof Xi == "number" && Xi > 0 && Xi <= .5;
      },
      [nM, rS] = $t(!1);
    il(() => {
      const er = () => {
        rS(O9());
      };
      er();
      const po = i.window.navigator,
        fi = po.connection ?? po.mozConnection ?? po.webkitConnection,
        cn = () => er(),
        Xi = () => er();
      i.window.addEventListener("online", cn), i.window.addEventListener("offline", Xi), fi?.addEventListener && fi?.removeEventListener && (fi.addEventListener("change", er), Rn(() => {
        fi.removeEventListener?.("change", er);
      })), Rn(() => {
        i.window.removeEventListener("online", cn), i.window.removeEventListener("offline", Xi);
      });
    });
    const H1 = He(() => tD() ?? "manual"),
      SE = He(() => {
        const er = Kp();
        return er ? i.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(er) : !1;
      }),
      wP = He(() => na() || fe() || SE()),
      GB = He(() => f() === "agent" && !M() && !p().createdFromBackgroundAgent && !!kt() && p().createdFromBackgroundAgent === void 0),
      Kd = He(() => cp() && GB()),
      DT = He(() => GB() && vi() === "generating"),
      XN = 864e5,
      QH = () => {
        const er = yr(() => Zf());
        return er <= 0 ? !0 : Date.now() - er >= XN;
      },
      nx = () => Aw() && !ok(),
      JH = () => Eu() && nx() && QH(),
      wa = He(() => {
        const er = f() === "agent" && (OS() || yE() !== void 0),
          po = wP(),
          fi = nx() && Eu(),
          cn = Wv() ? fi : JH();
        return (DT() && cn || er) && !tx() && (Wv() || tD() !== void 0 || er) && (!po || er);
      }),
      Ym = He(() => JH() && wa());
    sn(er => {
      const po = Ym();
      return po && er === !1 && u_(Date.now()), po;
    }, !1);
    const vg = He(() => {
        switch (tD()) {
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
      uO = 18e4;
    sn(xv(() => vi(), (er, po) => {
      if (er !== "generating" || po === "generating" || !JH()) return;
      const fi = setTimeout(() => {
          DT() && JH() && tD() === void 0 && tx() === !1 && Wv() === !1 && OS() === !1 && yE() === void 0 && nM() && nD("auto_bad_connection");
        }, 1e4),
        cn = setTimeout(() => {
          DT() && JH() && tD() === void 0 && tx() === !1 && Wv() === !1 && OS() === !1 && yE() === void 0 && nD("auto_timeout");
        }, uO);
      Rn(() => {
        clearTimeout(fi), clearTimeout(cn);
      });
    })), sn(() => {
      DT() && JH() && tD() === void 0 && tx() === !1 && Wv() === !1 && OS() === !1 && yE() === void 0 && nM() && nD("auto_bad_connection");
    }), sn(() => {
      vi() !== "generating" && OS() === !1 && yE() === void 0 && ($1(!1), y_(!1), nD(void 0));
    }), sn(() => {
      Wv() && kt() && kt()?.backgroundComposerActions.initializeBackgroundComposerState();
    });
    const dO = () => {
        y_(!0);
      },
      hO = () => {
        i.analyticsService.trackEvent("composer.cloud_handoff.dismissed", {
          composerId: b() ?? void 0,
          trigger: H1()
        }), kt()?.backgroundComposerSetters.setHandoffError(void 0), $1(!0), y_(!1), nD(void 0);
      },
      iD = async () => {
        const er = kt();
        er && (i.analyticsService.trackEvent("composer.send_to_cloud.clicked", {
          composerId: b() ?? void 0,
          entrypoint: "move_to_cloud_confirm",
          trigger: H1()
        }), await er.backgroundComposerActions.initializeBackgroundComposerState(), await er.backgroundComposerActions.handoffLocalRunToCloud(H1()));
      },
      FL = He(() => i.composerDataService.getComposerCapability(A(), fs.QUEUING)),
      jB = He(() => FL()?.getQueueItemsReactive() ?? []),
      F9 = He(() => {
        const er = A(),
          po = i.composerDataService.getComposerData(er);
        if (!po) return 0;
        const fi = po.fullConversationHeadersOnly.length;
        return yr(() => Rmo({
          composerDataService: i.composerDataService,
          handle: er,
          conversation: po.fullConversationHeadersOnly
        }).length);
      }),
      eW = He(() => jB().length > 0 || F9() > 0),
      pO = He(() => {
        const er = A(),
          po = i.composerDataService.getComposerData(er);
        if (!po) return [];
        const fi = po.fullConversationHeadersOnly.length;
        return i.composerDataService.getLoadedBubbleCount(er), yr(() => {
          const cn = xl(po.fullConversationHeadersOnly),
            Xi = xl(po.conversationMap),
            Yi = [];
          for (let vs = cn.length - 1; vs >= 0; vs--) {
            const qc = cn[vs];
            if (!qc) continue;
            const ca = Xi[qc.bubbleId];
            if (!ca) continue;
            ca.capabilityType === fs.TOOL_FORMER && ca.toolFormerData?.tool === ct.ASK_QUESTION && Yi.push(qc.bubbleId);
          }
          return Yi;
        });
      }),
      Qb = He(() => {
        const er = A();
        for (const po of pO()) {
          const fi = i.composerDataService.getComposerBubble(er, po);
          if (!fi) continue;
          const cn = fi.toolFormerData?.additionalData,
            Xi = cn && "status" in cn ? cn.status : "pending";
          if (Xi === "pending" || Xi === "loading") return !0;
        }
        return !1;
      }),
      BL = He(() => {
        const er = A(),
          po = i.composerDataService.getComposerData(er);
        if (!po || po.unifiedMode !== "debug") return !1;
        const fi = i.composerDataService.getLastAiBubble(er, {
          skipSummarization: !0
        });
        return fi ? xra(fi.text || "").found : !1;
      }),
      VB = He(() => cr() && (eW() || BL() || Qb())),
      tW = He(() => {
        const er = Ns();
        return er?.isLoaded ? er.modelDetails : void 0;
      }),
      Zv = er => {
        i.modelConfigService.setModelConfig("background-composer", {
          modelName: er.modelName,
          maxMode: er.maxMode
        });
      },
      [Ek, Oy] = $t(!1),
      [W1, ak] = $t(!1);
    sn(() => {
      W1() || (async () => {
        try {
          const er = i.workspaceContextService.getWorkspace().folders;
          if (er.length !== 1) {
            Oy(!1), ak(!0);
            return;
          }
          const po = er[0].uri,
            fi = await i.composerFileService.exists({
              uri: Ae.joinPath(po, ".git"),
              composerData: void 0
            });
          let cn = !1;
          try {
            const Xi = await i.gitContextService.getGitUpstreamURL(po.fsPath);
            cn = typeof Xi == "string" && Xi.toLowerCase().includes("github");
          } catch {
            cn = !1;
          }
          Oy(!!(fi && cn));
        } catch {
          Oy(!1);
        } finally {
          ak(!0);
        }
      })();
    });
    const ck = He(() => !e.hideHeader),
      mO = He(() => !e.hideHeader && c() && !ck() && !p().isSpec && !Ha()),
      gO = LKp(() => p().subagentInfo?.parentComposerId),
      fO = He(() => p().subagentInfo?.parentComposerId),
      CP = () => {
        const er = fO();
        er && i.composerService.openComposer(er);
      },
      vO = b0t.bindTo(i.contextKeyService);
    sn(() => {
      if (i.workbenchEnvironmentService.isGlass) return;
      const er = $PS(i.instantiationService, i.contextKeyService);
      Rn(() => er.dispose());
    });
    const ad = _mm({
        composerDataHandle: () => x() ?? h(),
        tabComposerId: b
      }),
      [Wf, Dp] = $t(),
      [S_, uf] = $t();
    sn(() => {
      const er = x()?.data ?? p(),
        po = er.fullConversationHeadersOnly,
        fi = er.conversationMap,
        cn = po.length,
        Xi = er.isNAL === !0,
        Yi = yr(() => {
          const ca = xl(po),
            Ma = xl(fi),
            Yl = [];
          let Ep = 5;
          for (let lm = cn - 1; lm >= 0 && Ep > 0; lm--) {
            const Df = Ma[ca[lm].bubbleId];
            if (Df?.capabilityType !== fs.TOOL_FORMER) continue;
            const lk = Df.toolFormerData;
            lk && (lk.tool !== ct.EDIT_FILE && lk.tool !== ct.EDIT_FILE_V2 && lk.tool !== ct.RUN_TERMINAL_COMMAND_V2 && lk.tool !== ct.MCP && lk.tool !== ct.CALL_MCP_TOOL && lk.tool !== ct.CREATE_PLAN && lk.tool !== ct.WEB_FETCH || (Yl.push(ca[lm].bubbleId), Ep--));
          }
          return Yl;
        }),
        vs = (() => {
          for (const ca of Yi) {
            const Ma = fi[ca];
            if (!Ma) continue;
            const Yl = Ma?.toolFormerData?.additionalData,
              Ep = Yl?.reviewData,
              lm = Yl?.status;
            if (Ep?.status === pg.REQUESTED && lm !== "cancelled" && lm !== "rejected" && lm !== "skipped" && lm !== "success" && lm !== "error") return Ma;
          }
        })();
      Fc(vs ? {
        bubbleId: vs.bubbleId,
        bubbleTool: vs.toolFormerData.tool
      } : void 0);
      let qc;
      if (Xi) {
        const ca = yr(() => {
          const Ma = xl(po),
            Yl = xl(fi),
            Ep = [];
          for (let lm = 0; lm < Ma.length; lm++) {
            const Df = Yl[Ma[lm].bubbleId];
            if (!Df || Df.capabilityType !== fs.TOOL_FORMER) continue;
            const lk = Df.toolFormerData;
            lk && (lk.tool !== ct.EDIT_FILE && lk.tool !== ct.EDIT_FILE_V2 && lk.tool !== ct.RUN_TERMINAL_COMMAND_V2 && lk.tool !== ct.MCP && lk.tool !== ct.CALL_MCP_TOOL && lk.tool !== ct.CREATE_PLAN && lk.tool !== ct.WEB_FETCH || Ep.push(Ma[lm].bubbleId));
          }
          return Ep;
        });
        qc = (() => {
          for (const Ma of ca) {
            const Yl = fi[Ma];
            if (!Yl) continue;
            const Ep = Yl?.toolFormerData?.additionalData,
              lm = Ep?.reviewData,
              Df = Ep?.status;
            if (lm?.status === pg.REQUESTED && Df !== "cancelled" && Df !== "rejected" && Df !== "skipped" && Df !== "success" && Df !== "error") return Yl;
          }
        })(), gh(qc ? {
          bubbleId: qc.bubbleId,
          bubbleTool: qc.toolFormerData.tool
        } : void 0);
      } else gh(void 0);
    });
    const Ik = {
        isStandalone: () => !1,
        hasScrollInset: () => !1,
        cloudAgentResubmitGateEnabled: D,
        switchModeAcceptKeybinding: He(() => e.switchModeAcceptKeybinding),
        firstUnreadBubbleId: He(() => e.composerHeader?.firstUnreadBubbleId)
      },
      UL = He(() => e.agentReference);