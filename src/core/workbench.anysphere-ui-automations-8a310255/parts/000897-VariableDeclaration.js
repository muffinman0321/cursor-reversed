const qb = va(jt => {
      const vr = jt?.silent === !0,
        Ci = jt?.action ?? "save",
        co = jt?.report !== !1;
      vr || $p(null);
      const Mi = {},
        Ko = [];
      let Gu = !1,
        Vg = !1;
      const kv = Ke.triggers.map(qo => ({
          state: qo,
          triggerType: ng(qo.trigger)
        })),
        WU = kv.filter(({
          triggerType: qo
        }) => qo === null),
        HU = WU.map(({
          state: qo
        }) => qo.id),
        xne = kv.filter(qo => qo.triggerType !== null).map(({
          state: qo
        }) => qo);
      if (Ke.triggers.length === 0) Mi["agent-triggers-section"] = "Add a trigger before saving.";else if (HU.length > 0) {
        const qo = WU.every(({
          state: Xo
        }) => MFe(Xo) === "loaded");
        Mi["agent-triggers-section"] = qo ? "Upgrade your app to view this trigger in the UI. Saving now would remove the trigger." : "Remove the invalid trigger before saving.", Vg = qo, Ko.push(...HU);
      }
      for (const qo of xne) {
        const Xo = qo.trigger;
        switch (Xo.kind) {
          case "cron":
            {
              const Sd = u1e(Xo.expression);
              Sd !== void 0 && (Mi["agent-triggers-section"] = Sd, Ko.push(qo.id));
              break;
            }
          case "gitPullRequest":
            {
              const Sd = Xo.repos.length > 0,
                B0 = Xo.orgs.length > 0;
              !Sd && !B0 && (Mi["agent-triggers-section"] = "Select repositories or organizations for the Pull Request trigger", Ko.push(qo.id));
              const Z8 = XC(Xo.commentContains, Xo.commentContainsIsRegex);
              Z8 !== null && Mi["agent-triggers-section"] === void 0 && (Mi["agent-triggers-section"] = `Invalid GitHub comment regex: ${Z8}`, Ko.push(qo.id));
              break;
            }
          case "gitPush":
            {
              Xo.repos.length === 0 ? (Mi["agent-triggers-section"] = "Select a repository for the Push trigger", Ko.push(qo.id)) : Xo.branch || (Mi["agent-triggers-section"] = "Specify a branch for the Push trigger", Ko.push(qo.id));
              break;
            }
          case "gitCiCompleted":
            {
              Xo.repos.length === 0 && (Mi["agent-triggers-section"] = "Select a repository for the Checks completed trigger", Ko.push(qo.id));
              break;
            }
          case "gitLabel":
            {
              Xo.repos.length === 0 && (Mi["agent-triggers-section"] = "Select repositories for the Label trigger", Ko.push(qo.id));
              break;
            }
          case "gitIssueComment":
            {
              if (Xo.repos.length === 0) Mi["agent-triggers-section"] = "Select repositories for the Issue Comment trigger", Ko.push(qo.id);else {
                const Sd = XC(Xo.commentContains, Xo.commentContainsIsRegex);
                Sd !== null && (Mi["agent-triggers-section"] = `Invalid Issue Comment regex: ${Sd}`, Ko.push(qo.id));
              }
              break;
            }
          case "gitPullRequestReviewComment":
            {
              if (Xo.repos.length === 0) Mi["agent-triggers-section"] = "Select repositories for the PR Review Comment trigger", Ko.push(qo.id);else {
                const Sd = XC(Xo.commentContains, Xo.commentContainsIsRegex);
                Sd !== null && (Mi["agent-triggers-section"] = `Invalid PR Review Comment regex: ${Sd}`, Ko.push(qo.id));
              }
              break;
            }
          case "gitPullRequestReview":
            {
              Xo.repos.length === 0 ? (Mi["agent-triggers-section"] = "Select repositories for the Pull Request Review trigger", Ko.push(qo.id)) : !Xo.onApproved && !Xo.onChangesRequested && !Xo.onCommented && (Mi["agent-triggers-section"] = "Select at least one review state for the Pull Request Review trigger", Ko.push(qo.id));
              break;
            }
          case "gitWorkflowRun":
            {
              Xo.repos.length === 0 && (Mi["agent-triggers-section"] = "Select repositories for the Workflow Run trigger", Ko.push(qo.id));
              break;
            }
          case "gitReviewThread":
            {
              Xo.repos.length === 0 ? (Mi["agent-triggers-section"] = "Select repositories for the Review Thread trigger", Ko.push(qo.id)) : !Xo.onResolved && !Xo.onUnresolved && (Mi["agent-triggers-section"] = "Select at least one thread state for the Review Thread trigger", Ko.push(qo.id));
              break;
            }
          case "slackMessage":
            {
              Xo.channels.length === 0 && (Mi["agent-triggers-section"] = "Select a Slack channel for the Slack trigger", Ko.push(qo.id));
              const Sd = XC(Xo.messageContains, Xo.messageContainsIsRegex);
              Sd !== null && Mi["agent-triggers-section"] === void 0 && (Mi["agent-triggers-section"] = `Invalid Slack regex: ${Sd}`, Ko.push(qo.id));
              break;
            }
          case "slackReactionAdded":
            {
              let Sd = !1;
              Xo.channels.length === 0 && (Mi["agent-triggers-section"] = "Select a Slack channel for the Slack reaction trigger", Sd = !0);
              const B0 = Xo.emojiName.trim(),
                Z8 = B0.startsWith(":") && B0.endsWith(":") ? B0.slice(1, -1) : B0;
              Z8 === "" ? (Mi["agent-triggers-section"] = "Enter an emoji shortcode for the Slack reaction trigger", Sd = !0) : /^[a-z0-9_+-]+$/i.test(Z8) || (Mi["agent-triggers-section"] = "Slack reaction emoji must be a shortcode like eyes or thumbsup", Sd = !0), Sd && Ko.push(qo.id);
              break;
            }
          case "microsoftTeamsMessage":
            {
              (Xo.tenantId.trim() === "" || Xo.teamIds.length === 0) && (Mi["agent-triggers-section"] = "Enter a tenant ID and team ID for the Microsoft Teams trigger", Ko.push(qo.id));
              break;
            }
          case "microsoftTeamsChannelCreated":
            {
              (Xo.tenantId.trim() === "" || Xo.teamIds.length === 0) && (Mi["agent-triggers-section"] = "Select a Microsoft Teams team for the channel-created trigger", Ko.push(qo.id));
              break;
            }
          case "linear":
            {
              Xo.event.kind === "unrecognized" && (Mi["agent-triggers-section"] = "Select a Linear event type", Ko.push(qo.id));
              break;
            }
        }
      }
      if (Ko.length > 1 && !Vg && (Mi["agent-triggers-section"] = "Some triggers need additional configuration"), O3 && Mi["agent-triggers-section"] === void 0 && !c2) {
        const qo = Ke.privateWorker.enabled || B8,
          Xo = Q({
            useCursordCluster: qo
          }),
          Sd = MY(Ke.privateWorker);
        if (Ke.workflowGitRepo === void 0 && z8 === void 0 && !Sd) {
          if (Gd && Yl.length === 0) Mi["agent-triggers-section"] = "Add at least one repository";else {
            const B0 = $ti(Ke.triggers);
            Mi["agent-triggers-section"] = s2 ? `Select a repository \u2014 ${B0} triggers need one when you also have a git trigger` : `Select a repository for your ${B0} triggers`;
          }
          Gu = !0;
        } else z8 === void 0 && Ke.workflowGitBranch.trim() === "" && !Xo && (Mi["agent-triggers-section"] = "Select a branch for the workflow repository", Gu = !0);
      }
      vr || (i2(Ko), P3(Gu)), Ke.prompts.length === 0 ? Mi["agent-prompts-section"] = "Add a prompt before saving." : Ke.prompts.every(qo => qo.text.trim() === "") && (Mi["agent-prompts-section"] = "Enter instructions for the agent before saving.");
      const Xj = [];
      for (const qo of Ke.workflowActions) {
        const Xo = qo.action;
        Xo.kind === "slack" && Vt && !Xo.generalized && Xo.channels.length === 0 && (Mi["agent-actions-section"] = "Select a Slack channel for the Slack action", Xj.push(qo.id)), Xo.kind === "microsoftTeams" && !Xo.generalized && (Xo.tenantId.trim() === "" || Xo.teamId.trim() === "" || Xo.channelIds.length === 0) && (Mi["agent-actions-section"] = "Enter tenant, team, and channel IDs for the Microsoft Teams action", Xj.push(qo.id));
      }
      for (const qo of Ke.triggers) {
        if (qo.trigger.kind !== "slackMessage") continue;
        const Xo = qo.trigger;
        if (Xo.completionReactionMode !== "custom") continue;
        const Sd = Xo.completionReactionCustomEmoji?.trim() ?? "",
          B0 = Sd.startsWith(":") && Sd.endsWith(":") ? Sd.slice(1, -1) : Sd;
        if (B0 === "") {
          Mi["agent-triggers-section"] = "Enter a custom emoji shortcode for each Slack trigger (e.g. frog)";
          break;
        }
        if (!/^[a-z0-9_+-]+$/i.test(B0)) {
          Mi["agent-triggers-section"] = "Custom emoji must be a shortcode like tada or thumbsup";
          break;
        }
      }
      vr || (sp(Mi), bv(Xj));
      const g7 = Object.keys(Mi);
      if (c7 && !g7.includes("agent-actions-section") && g7.push("agent-actions-section"), g7.length > 0) {
        if (!vr && co && pe("web.automations.creation_form.validation_failed", {
          variant: ie(l2),
          action: ie(Ci),
          mode: ie(ze ? "edit" : "create"),
          first_error_section: ie(g7[0] ?? "unknown"),
          error_count: ne(g7.length)
        }), !vr && co) {
          const qo = g7[0];
          if (qo === void 0) return !1;
          Fe.scrollToSection(qo);
        }
        return !1;
      }
      return !0;
    }, [Ke, l2, s2, O3, Vt, ze, Gd, Fe, B8, z8, Yl.length, c2, jw.kind, c7]),
    lI = va(async jt => {
      if (jj.current || !Fc && !kc || jt?.skipValidation !== !0 && !qb({
        silent: jt?.silentValidation
      })) return null;
      jj.current = !0, Ro(!0);
      try {
        let vr = rI;
        const Ci = bOe(Yl);
        if (c2) {
          const Mi = await rc.mutateAsync({
            scope: hs ? "team" : "personal"
          });
          vr = Mi.publicId, Ke.setSelectedWorkflowEnvironmentId(Mi.publicId);
        } else if (Gd && Ci !== void 0) {
          const Mi = hs ? "team" : "personal",
            Ko = re.numericId,
            Gu = Je.teamId;
          if (Mi === "team" && Gu === void 0) throw new Error("Unable to resolve team for multi-repo environment");
          if (Mi === "personal" && !Number.isFinite(Ko)) throw new Error("Unable to resolve user for multi-repo environment");
          const Vg = yv.current,
            kv = await ro.mutateAsync({
              ownerId: Mi === "team" ? {
                case: "teamId",
                value: Gu
              } : {
                case: "userId",
                value: Ko
              },
              repoConfig: Ci,
              writeSource: "dashboard",
              reusePolicy: "allow-team-named-for-personal"
            });
          vr = kv.publicId, Iw(kv), Ke.setSelectedWorkflowEnvironmentId(kv.publicId || kv.id), yv.current === Vg && (Ug(!1), bm([]));
        } else switch (jw.kind) {
          case "keep":
            break;
          case "unset":
            vr = void 0, Ke.setSelectedWorkflowEnvironmentId(void 0);
            break;
          case "create-team-no-repo":
            {
              const Mi = await rc.mutateAsync({
                scope: "team"
              });
              vr = Mi.publicId, Ke.setSelectedWorkflowEnvironmentId(Mi.publicId);
              break;
            }
          case "create-team-multi-repo":
            {
              const Mi = Je.teamId;
              if (Mi === void 0) throw new Error("Unable to resolve team for multi-repo environment");
              const Ko = await ro.mutateAsync({
                ownerId: {
                  case: "teamId",
                  value: Mi
                },
                repoConfig: jw.repoConfig,
                writeSource: "dashboard",
                reusePolicy: "allow-team-named-for-personal"
              });
              vr = Ko.publicId, Iw(Ko), Ke.setSelectedWorkflowEnvironmentId(Ko.publicId || Ko.id);
              break;
            }
          default:
            return jw;
        }
        vr !== void 0 && (Ke.setWorkflowGitRepo(void 0), Ke.setWorkflowGitBranch(""));
        const co = z3({
          environmentPublicId: vr,
          omitWorkflowGitConfig: vr !== void 0
        });
        if (ze && e !== null) return await s(e.automationId, co), pe("web.automations.automation_updated", {
          automation_id: ie(e.automationId),
          scope: ie(Ke.automationScope),
          is_owner: te(xn)
        }), e.automationId;
        if (a !== void 0) {
          const Mi = await a(co, {
            ...jt,
            enabled: Er
          });
          return Qo(Mi.automationId), pe("web.automations.creation_form.automation_saved", {
            variant: ie(l2),
            automation_id: ie(Mi.automationId),
            mode: ie("create")
          }), W !== void 0 ? W(Mi.automationId, jt) : lt({
            kind: "edit",
            automationId: Mi.automationId
          }), Mi.automationId;
        }
      } catch (vr) {
        const {
          message: Ci
        } = dYt({
          detail: ye(vr),
          error: vr,
          fallback: "An unknown error occurred"
        });
        return pe("web.automations.creation_form.save_failed", {
          variant: ie(l2),
          mode: ie(ze ? "edit" : "create")
        }), rt.error(Ci), null;
      } finally {
        jj.current = !1, Ro(!1);
      }
      return null;
    }, [qb, z3, rI, Yl, Gd, hs, ro, Je.teamId, rc, re.numericId, jw, Ke, ze, xn, Fc, kc, e, te, ie, W, Er, a, s, lt, c2, l2, rt, pe]),
    wm = va(async (jt = !1) => {
      const vr = await lI(jt ? {
        skipValidation: !0
      } : void 0);
      return vr !== null && ze && Dr(), vr !== null;
    }, [lI, ze, Dr]),
    q3 = il(() => Nj.result?.suggestions ?? KLi, [Nj.result]),
    [uI, LU] = wd(() => new Set()),
    H8 = Ty(q3);
  kb(() => {
    q3 !== H8.current && (H8.current = q3, LU(new Set()));
  }, [q3]);
  const U3 = il(() => Fnn({
      suggestions: q3,
      workflowActions: Ke.workflowActions,
      memoryEnabled: Ke.memoryEnabled,
      dismissedSuggestionSlugs: uI
    }), [q3, Ke.workflowActions, Ke.memoryEnabled, uI]),
    dI = va(jt => Pti({
      suggestions: jt,
      workflowActions: Ke.workflowActions,
      memoryEnabled: Ke.memoryEnabled,
      dismissedSuggestionSlugs: uI
    }), [Ke.workflowActions, Ke.memoryEnabled, uI]),
    Vj = il(() => dI(q3), [dI, q3]),
    DU = il(() => Vj.map(jt => ({
      id: jt.slug,
      label: jt.label,
      suggestionSlug: jt.slug
    })), [Vj]),
    pI = il(() => {
      const jt = [];
      for (const vr of Ke.triggers) {
        const Ci = ng(vr.trigger);
        Ci !== null && !jt.includes(Ci) && jt.push(Ci);
      }
      return jt;
    }, [Ke.triggers]),
    d7 = va(async () => {
      const jt = await iI(Zo, pI);
      return jt?.status !== "success" ? !1 : dI(jt.result.suggestions).length > 0;
    }, [Zo, pI, dI, iI]),
    p7 = va(async jt => {
      if (!qb({
        action: jt
      }) || Lj.current) return !1;
      if (jt === "test" && Oj) return sp({
        "agent-actions-section": "Save this automation before testing MCP tools"
      }), Fe.scrollToSection("agent-actions-section"), !1;
      Lj.current = !0, Ki(jt);
      try {
        const vr = await d7();
        if (G8 !== null || U8 !== null || q8 !== null || u7 !== null || vr) return Mw(jt), o2(!0), !1;
        const Ci = await wm();
        return jt === "test" && Ci && Ke.setShowTestModal(!0), Ci;
      } finally {
        Lj.current = !1, Ki(null);
      }
    }, [qb, d7, G8, U8, q8, u7, wm, Ke, Oj, Fe]),
    mI = il(() => {
      const jt = [];
      return G8 !== null && jt.push({
        id: "private-trigger-warning",
        message: G8
      }), U8 !== null && jt.push({
        id: "slack-trigger-warning",
        message: U8
      }), q8 !== null && jt.push({
        id: "slack-action-warning",
        message: q8
      }), u7 !== null && jt.push({
        id: "environment-trigger-repo-mismatch-warning",
        message: u7
      }), jt;
    }, [G8, U8, q8, u7]),
    Rte = va(async () => {
      fc && (Sj(0), Ej("automation"), await p7("test"));
    }, [fc, p7]),
    Zj = va(async jt => {
      if (!fc) return;
      const vr = jt === void 0 ? 0 : Ke.triggers.findIndex(Ci => Ci.id === jt);
      Sj(vr >= 0 ? vr : 0), Ej("filter"), await p7("test");
    }, [fc, Ke.triggers, p7]),
    Mte = va(jt => {
      Zj(jt);
    }, [Zj]),
    Pte = il(() => U3.flatMap(jt => jt.evidence), [U3]),
    G3 = ze ? (Ke.optimisticEnabled ?? !1) || (e?.enabled ?? !1) : Er,
    m7 = !Jo || G3,
    jte = va(async () => {
      if (Jo && ze) {
        const jt = qb({
          action: "save",
          report: !1
        });
        if (!G3) {
          if (!jt) {
            await wm(!0);
            return;
          }
          await d7(), Wg("enable");
          return;
        }
        if (!jt) {
          Wg("disable");
          return;
        }
        await wm();
        return;
      }
      if (!m7) {
        await wm(!0);
        return;
      }
      await p7("save");
    }, [Jo, ze, qb, G3, d7, m7, wm, p7]),
    FU = va(() => {
      sp({}), i2([]), bv([]), $p(null);
    }, []),
    W3 = va(() => {
      ze ? (L3(jt => jt + 1), Ke.setOptimisticEnabled(null)) : Ke.resetForm(), FU(), Dr();
    }, [FU, Ke, ze, Dr]),
    Ub = va(jt => {
      const vr = a2.current;
      a2.current = null, _v(!1), vr?.(jt);
    }, []),
    OU = va(async () => {
      if (Jo && ze) {
        const vr = qb({
          action: "save",
          report: !1
        });
        return G3 ? vr ? (await wm()) ? "saved" : "blocked" : (Wg("disable"), "pending") : (await wm(!vr)) ? "saved" : "blocked";
      }
      return (await wm(!m7)) ? "saved" : "blocked";
    }, [Jo, ze, qb, G3, wm, m7]),
    f7 = va(async () => $r ? a2.current !== null ? !1 : new Promise(jt => {
      a2.current = jt, _v(!0);
    }) : !0, [$r]),
    Lte = va(async () => {
      _v(!1);
      const jt = await OU();
      jt !== "pending" && Ub(jt === "saved");
    }, [Ub, OU]),
    Dte = va(() => {
      W3(), Ub(!0);
    }, [W3, Ub]),
    Fte = va(() => {
      Ub(!1);
    }, [Ub]);
  kb(() => () => {
    a2.current?.(!1), a2.current = null;
  }, []), Me($r, f7);
  const Ote = va(() => {
      iI(Zo, pI);
    }, [Zo, pI, iI]),
    zte = $1 === "test" ? "Review before testing" : $1 === "enable" ? Object.keys(sd).length > 0 || c7 ? "Resolve these issues to activate" : "Review before activating" : "Review before saving",
    Bte = $1 === "test" ? "Save and test anyway" : $1 === "enable" ? "Activate anyway" : "Save anyway",
    qte = va(() => {
      Ke.setMemoryEnabled(!0);
    }, [Ke]),
    Ute = va(jt => {
      LU(vr => new Set(vr).add(jt));
    }, []),
    Gte = va(() => {
      (ze ? Ke.name.trim() === "" : Ke.name.trim() === "" || Ke.name === "Untitled") && (ze ? Ke.setName("Untitled Automation") : Ke.loadFormData({
        name: no
      }));
    }, [ze, Ke, no]),
    fI = va(async jt => {
      const vr = Ke.automationScope,
        Ci = Ke.workflowActions;
      if (vr !== jt) {
        if (!Cr(jt)) {
          Ke.setAutomationScope(vr);
          return;
        }
        if (oj(jt) && Su === void 0 && Ke.setWorkflowActions(Ke.workflowActions.filter(co => co.action.kind !== "mcp")), Ke.setAutomationScope(jt), !(!ze || e === null || l === void 0)) try {
          await l(e.automationId, {
            scope: jt
          });
        } catch (co) {
          Ke.setAutomationScope(vr), Ke.setWorkflowActions(Ci);
          const {
            message: Mi
          } = dYt({
            detail: ye(co),
            error: co,
            fallback: "Failed to update how this automation runs"
          });
          rt.error(Mi);
        }
      }
    }, [Su, ze, e, l, Cr, Ke, ye, rt]),
    Wte = va(async jt => {
      ze || ce?.trackDefaultVisibilityChange?.({
        previousScope: Ke.automationScope,
        nextScope: jt
      });
      const vr = Rnn({
          isEditMode: ze,
          isTeamEditableEnabled: !0,
          currentScope: Ke.automationScope,
          nextScope: jt
        }),
        Ci = Mnn({
          isEditMode: ze,
          isOwner: xn,
          currentScope: Ke.automationScope,
          nextScope: jt
        }),
        co = Pnn({
          isEditMode: ze,
          currentScope: Ke.automationScope,
          nextScope: jt,
          triggers: Ke.triggers
        });
      if (co || vr || Ci) {
        Eu({
          webhook: co,
          serviceAccount: vr,
          userTeamEditable: Ci
        }), Pn(jt), Zc(!0);
        return;
      }
      await fI(jt);
    }, [ze, xn, Ke.automationScope, Ke.triggers, fI]),
    Hte = va(() => {
      Zc(!1), Pn(null), Eu({
        webhook: !1,
        serviceAccount: !1,
        userTeamEditable: !1
      });
    }, []),
    Vte = va(async () => {
      if (Il === null) return;
      const jt = Il;
      Zc(!1), Pn(null), Eu({
        webhook: !1,
        serviceAccount: !1,
        userTeamEditable: !1
      }), await fI(jt);
    }, [Il, fI]),
    Zte = va(async () => {
      try {
        const jt = await lI({
          redirectSearchParams: {
            showWebhook: "true"
          },
          silentValidation: !0
        });
        return jt !== null && ze && Dr(), jt !== null;
      } catch (jt) {
        return console.error("Failed to save agent before opening webhook config:", jt), $p("Failed to save agent. Please try again."), !1;
      }
    }, [lI, ze, Dr]),
    Kte = va(async () => {
      e === null || u === void 0 || !as || !ca && !(await f7()) || Rw(!0);
    }, [e, u, as, ca, f7]),
    zU = va(async (jt, vr) => {
      if (!(e === null || u === void 0)) {
        Ob(!0);
        try {
          await u(e.automationId, jt, vr), Dr(), Rw(!1);
        } catch (Ci) {
          const co = Ci instanceof Error ? Ci.message : "Failed to update automation managed-by";
          rt.error(co);
        } finally {
          Ob(!1);
        }
      }
    }, [e, u, Dr]),
    Xte = va(async (jt, vr) => {
      await zU(jt, vr);
    }, [zU]),
    Yte = va(async () => {
      e === null || !(await Fe.confirmDeleteAutomation(e.name || "this automation")) || (Dr(), await p(e.automationId), pe("web.automations.automation_deleted", {
        automation_id: ie(e.automationId),
        scope: ie(Ke.automationScope),
        is_owner: te(xn)
      }));
    }, [e, p, Dr, Ke.automationScope, te, ie, pe, xn, Fe]),
    hI = va(async (jt, vr) => {
      if (m !== void 0) {
        Ke.setOptimisticEnabled(vr);
        try {
          await m(jt, vr);
        } catch {
          Ke.setOptimisticEnabled(!vr);
        }
      }
    }, [m, Ke]),
    h7 = va(async () => e === null || m === void 0 || $r && !(await wm()) ? !1 : (await hI(e.automationId, !0), !0), [e, m, $r, wm, hI]),
    gI = va(async () => {
      if (e === null || m === void 0) return;
      if (!qb({
        action: "enable"
      })) {
        Mw("enable"), o2(!0);
        return;
      }
      const vr = await d7();
      if (mI.length > 0 || vr) {
        Mw("enable"), o2(!0);
        return;
      }
      await h7();
    }, [e, m, qb, d7, mI.length, h7]),
    [Kj, BU] = wd(!1);
  kb(() => {
    e !== null && Otn(e.automationId) && BU(!0);
  }, [e]), kb(() => {
    if (Kj) {
      if (BU(!1), Ke.workflowActions.some(jt => jt.action.kind === "mcp")) {
        qb({
          action: "enable"
        }) || (Mw("enable"), o2(!0));
        return;
      }
      gI();
    }
  }, [Kj, Ke.workflowActions, qb, gI]);
  const Jte = va(jt => {
      if (e !== null) {
        if (Jo && jt) {
          gI();
          return;
        }
        hI(e.automationId, jt);
      }
    }, [e, Jo, gI, hI]),
    qU = il(() => {
      const jt = Object.entries(sd).map(([vr, Ci]) => ({
        id: vr,
        message: Ci
      }));
      return l7 !== void 0 && jt.push({
        id: "agent-actions-section-mcp",
        message: l7
      }), jt;
    }, [sd, l7]),
    Qte = va(() => {
      Wg("none");
    }, []),
    ene = va(async () => {
      Wg("none"), await wm();
    }, [wm]),
    tne = va(async () => {
      Wg("none"), await h7();
    }, [h7]),
    nne = va(() => {
      Wg("none"), Ub(!1);
    }, [Ub]),
    rne = va(() => {
      Wg("none"), W3(), Ub(!0);
    }, [W3, Ub]),
    ine = va(async () => {
      if (e === null || m === void 0) {
        Wg("none"), Ub(!1);
        return;
      }
      Wg("none"), Ke.setOptimisticEnabled(!1);
      try {
        await m(e.automationId, !1);
      } catch {
        Ke.setOptimisticEnabled(!0), rt.error("Couldn't disable the automation. Your changes weren't saved."), Ub(!1);
        return;
      }
      const jt = await wm(!0);
      if (Ub(jt), !jt) {
        Ke.setOptimisticEnabled(!0);
        try {
          await m(e.automationId, !0);
        } catch {
          Ke.setOptimisticEnabled(!1), rt.error("Couldn't re-enable the automation after the save failed; it's now disabled.");
        }
      }
    }, [e, m, Ke, wm, rt, Ub]),
    ane = va(async () => {
      const jt = $1;
      if (o2(!1), jt === "enable") {
        await h7();
        return;
      }
      const vr = await wm();
      jt === "test" && vr && Ke.setShowTestModal(!0);
    }, [$1, h7, wm, Ke]),
    one = va(async () => {
      if (o2(!1), G3 && !qb({
        action: "save",
        report: !1
      })) {
        Wg("disable");
        return;
      }
      await wm(!0);
    }, [G3, qb, wm]),
    V8 = Ke.optimisticEnabled !== null ? Ke.optimisticEnabled : e?.enabled ?? !1;
  kb(() => {
    !ze || e === null || wU.current || (wU.current = !0, pe("web.automations.detail_page_viewed", {
      automation_id: ie(e.automationId),
      scope: ie(Ke.automationScope),
      is_owner: te(xn),
      can_edit: te(Fc),
      enabled: te(V8),
      managed_by: ie(Lti(e.managedBy))
    }));
  }, [Fc, V8, e, te, ie, Ke.automationScope, ze, xn]);
  const sne = va(async (jt, vr) => {
      try {
        const Ci = Fe.buildDeploySpecYaml({
          workflowData: z3(),
          enabled: V8,
          deployKey: vr,
          managedBy: jti(jt),
          chainPromptsEnabled: Na
        });
        await Fe.writeClipboardText(Ci), rt.success("Copied automation config");
      } catch (Ci) {
        console.error("Failed to copy automation config", Ci), rt.error("Failed to copy automation config");
      }
    }, [Na, V8, z3, Fe, rt]),
    cne = va(() => {
      const jt = JSON.stringify(Fe.serializeWorkflowToLegacyJson(z3()), null, 2);
      Fe.writeClipboardText(jt).catch(() => {});
    }, [z3, Fe]),
    lne = ze && e !== null,
    une = va(() => {
      if (!ze || e === null) return;
      const jt = Fe.getAutomationShareUrl(e.automationId);
      Fe.writeClipboardText(jt).then(() => {
        ce?.trackAutomationShareLinkCopied?.({
          automationId: e.automationId,
          scope: e.scope,
          isOwner: xn
        }), rt.success("Copied automation link");
      }).catch(() => {
        rt.error("Failed to copy automation link");
      });
    }, [e, ze, xn, Fe, ce, rt]),
    dne = "Manage with code [DEV]",
    pne = ze && e !== null,
    mne = va(() => {
      if (!ze || e === null) return;
      if (pr === void 0) {
        rt.error("Automation settings are still loading. Try again in a moment.");
        return;
      }
      const jt = z3(),
        vr = jt.name?.trim(),
        Ci = e.name.trim(),
        co = vr !== void 0 && vr !== "" ? vr : Ci !== "" ? Ci : "Automation",
        Mi = co.startsWith("Copy of ") ? co : `Copy of ${co}`;
      if (bn && OKt(jt)) {
        rt.error("Slack channels are still loading. Try again in a moment.");
        return;
      }
      const Ko = zKt({
        workflowData: jt,
        name: Mi,
        scope: pr,
        slackConversations: St
      });
      try {
        const Gu = Fe.persistPrefillWorkflowData(Ko);
        ce?.trackSharedAutomationDuplicated?.({
          automationId: e.automationId,
          scope: e.scope,
          isOwner: xn
        }), lt({
          kind: "new",
          prefillKey: Gu
        });
      } catch (Gu) {
        console.error("Failed to prepare automation duplicate payload", Gu), rt.error("Failed to duplicate automation");
      }
    }, [e, pr, z3, ze, xn, Fe, lt, ce, bn, St, rt]),
    fne = va((jt, vr) => qt(jt, vr), [qt]),
    hne = il(() => On !== null && hs ? fn : Rn, [On, hs, fn, Rn]),
    gne = Xl.canCreateWebhookApiKey,
    bne = Xl.restrictionTitle,
    yne = Xl.restrictionMessage,
    UU = xi !== null,
    GU = es || xi === "save",
    wne = es || UU,
    _ne = va(async jt => {
      (await f7()) && _?.(jt);
    }, [f7, _]),
    vne = (() => {
      if (ze) return Ke.name || "Untitled Automation";
      const jt = Ke.name;
      return !jt || jt === "Untitled" ? "New Automation" : jt;
    })();
  kb(() => {
    ze && Fe.setDocumentTitle?.(Ke.name);
  }, [Ke.name, ze, Fe]);
  const kne = np(z, {
    readOnly: so || !Fc,
    defaultEnvironmentSelectionEnabled: !0,
    isNoRepositorySelected: c2,
    inlinePrivateWorkerState: W8,
    RepositoryDropdownComponent: q,
    hasGitTrigger: s2,
    hasNonGitTrigger: O3,
    workflowRepoHasError: m6,
    includeTeamOwnedRepos: !1,
    teamScopeOnly: hs,
    workflowGitRepo: Ke.workflowGitRepo,
    selectedWorkflowEnvironmentId: xj,
    onRepositoryPickerOpenChange: jt => {
      jt && nI(!0);
    },
    workflowMultiRepos: Yl,
    isWorkflowMultiRepoSelectionActive: Gd,
    workflowEnvironmentRefs: z0,
    workflowEnvironmentOptions: zb,
    onWorkflowGitRepoChange: Fc ? TU : void 0,
    onWorkflowEnvironmentRefSelect: Fc ? xte : void 0,
    onSelectMultipleWorkflowRepos: Fc ? wte : void 0,
    onSelectSingleWorkflowRepo: Fc ? _te : void 0,
    onWorkflowMultiRepoSelect: Fc ? vte : void 0,
    onWorkflowMultiRepoDeselect: Fc ? kte : void 0,
    onClearWorkflowTarget: Fc ? s2 && !O3 ? Ste : Cte : void 0,
    workflowGitBranch: Ke.workflowGitBranch,
    onWorkflowGitBranchChange: Fc ? $U : void 0,
    hideBranch: Rj,
    cloudEnvironments: Cj ? lte : void 0,
    selectedCloudEnvironmentId: Cj ? Ke.selectedWorkflowEnvironmentId : void 0,
    onSelectCloudEnvironment: Fc ? dte : void 0,
    onSelectNoEnvironment: Fc ? pte : void 0,
    isNoEnvironmentSelected: ute
  });