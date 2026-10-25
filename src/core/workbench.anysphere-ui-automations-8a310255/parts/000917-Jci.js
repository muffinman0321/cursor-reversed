function Jci({
  triggers: r,
  allRepos: e,
  workflowId: a,
  workflowGitRepo: s,
  workflowGitBranch: l,
  selectedWorkflowEnvironmentId: u,
  workflowEnvironments: p,
  initialTriggerIndex: m,
  onClose: b,
  privateWorkerConfig: g,
  isNoRepositorySelected: _ = !1,
  deps: k
}) {
  const x = L0(),
    {
      RepositoryPickerComponent: C,
      BranchPickerComponent: E,
      maxMultiRepoSelectionCount: A,
      runAutomationTest: $,
      isAutomationTestPending: I,
      usePrivateWorkerState: R,
      shouldHideBranchForPrivateWorker: M,
      onPostRun: P
    } = k,
    j = xan(m, r.length),
    L = r[j],
    [z, B] = Zm(null),
    [F, q] = Zm(() => j),
    [H, Z] = Zm(() => {
      const Cr = L !== void 0 ? SBe(L) : [];
      return Cr.length === 1 ? Cr[0] : "";
    }),
    [V, K] = Zm(""),
    [X, J] = Zm(""),
    [te, ne] = Zm(""),
    [ie, W] = Zm(!1),
    [oe, le] = Zm(""),
    [Q, ce] = Zm(""),
    [de, pe] = Zm(""),
    [ye, ue] = Zm(""),
    [ge, we] = Zm(""),
    [Ce, Ae] = Zm(""),
    [Se, je] = Zm(() => ABe(L)[0]?.value ?? EBe.value),
    [He, Ue] = Zm(""),
    [et, ut] = Zm(() => L !== void 0 && ng(L.trigger) === "sentry" ? kan(L.trigger) : "created"),
    [nt, Ve] = Zm(""),
    Ie = u !== void 0,
    [De, Ze] = Zm(() => Ie || s === void 0 ? "" : _j(s)),
    [Ge, at] = Zm(Ie ? "" : l),
    [Me, We] = Zm(u),
    [re, Je] = Zm(_),
    [rt, lt] = Zm(!1),
    [Fe, ze] = Zm([]),
    [Re, vt] = Zm(""),
    Rt = xan(F, r.length),
    ht = r[Rt],
    wt = $S(() => ht !== void 0 ? ng(ht.trigger) : null, [ht]),
    dn = $S(() => ht === void 0 || wt !== "git_ci_completed" ? "" : qq(ht.trigger).branch, [ht, wt]),
    Vt = wt === "git_ci_completed" && dn !== "",
    bn = $S(() => Ie || s === void 0 ? "" : _j(s), [s, Ie]),
    St = $S(() => bn !== "" ? Zci(bn) : "", [bn]),
    qt = wt === "cron" || wt === "slack" || wt === "slack_channel_created" || wt === "slack_reaction_added" || wt === "microsoft_teams" || wt === "microsoft_teams_channel_created" || wt === "linear" || wt === "webhook" || wt === "pagerduty" || wt === "sentry",
    fn = $S(() => ht !== void 0 ? SBe(ht) : [], [ht]),
    Rn = $S(() => Xci(e, De), [e, De]),
    Hn = R({
      workflowGitRepo: Rn,
      workflowGitBranch: Ge,
      onWorkflowGitBranchChange: at,
      privateWorkerConfig: g
    }),
    Gt = $S(() => p?.find(Cr => Cr.id === u || Cr.publicId === u), [u, p]),
    vn = $S(() => p?.find(Cr => Cr.id === Me || Cr.publicId === Me), [Me, p]),
    On = $S(() => {
      if (!rt) return !1;
      const Cr = bOe(Fe);
      return Cr === void 0 || Gt?.repoConfig === void 0 ? !1 : rOe(Cr, {
        includeEnvironmentJsonLocation: !1
      }) === rOe(Gt.repoConfig, {
        includeEnvironmentJsonLocation: !1
      });
    }, [Gt, rt, Fe]),
    Bn = $S(() => ABe(ht), [ht]),
    pr = Bn[0]?.value ?? EBe.value,
    on = LT(Cr => {
      B(null), K(""), J(""), ne(""), W(!1), le(""), ce(""), pe(""), ue(""), we(""), Ae(""), je(ABe(Cr)[0]?.value ?? EBe.value), ut(Cr !== void 0 && ng(Cr.trigger) === "sentry" ? kan(Cr.trigger) : "created"), Ue(""), Ve(""), Ze(bn), at(Ie ? "" : l), We(u), Je(_), lt(!1), ze([]), vt("");
      const so = Cr !== void 0 ? SBe(Cr) : [];
      Z(so.length === 1 ? so[0] : "");
    }, [bn, _, u, l, Ie]),
    zn = LT(Cr => {
      q(Cr), on(r[Cr]);
    }, [on, r]),
    gn = LT(() => {
      const Cr = Wq(vn),
        so = Cr.length > 0 ? Cr : Rn !== void 0 ? [Rn] : [];
      Je(!1), lt(!0), ze(so), We(void 0), at("");
    }, [vn, Rn]),
    Ke = LT(() => {
      const Cr = Fe[0] ?? Rn;
      Je(!1), lt(!1), ze([]), We(void 0), Ze(Cr !== void 0 ? _j(Cr) : ""), at("");
    }, [Rn, Fe]),
    $r = LT(Cr => {
      Je(!1), ze(so => {
        const Ts = Qy(Cr);
        return so.some(hs => Qy(hs) === Ts) ? so : [...so, Cr];
      }), We(void 0), at("");
    }, []),
    Dr = LT(Cr => {
      const so = Qy(Cr),
        Ts = Fe.filter(hs => Qy(hs) !== so);
      if (ze(Ts), Ts.length <= 1) {
        const hs = Ts[0];
        lt(!1), Ze(hs !== void 0 ? _j(hs) : "");
      }
      We(void 0), at("");
    }, [Fe]),
    Hi = LT(() => {
      Je(!0), lt(!1), ze([]), We(void 0), Ze(""), at("");
    }, []),
    Vn = LT(() => {
      if (wt === null) return null;
      switch (wt) {
        case "cron":
          return {
            case: "cron",
            value: {}
          };
        case "git_pr":
          return {
            case: "pullRequest",
            value: {
              prUrl: Re.trim()
            }
          };
        case "git_push":
          {
            const Cr = ht?.trigger,
              so = Cr?.kind === "gitPush" ? Cr.branch : "";
            return {
              case: "push",
              value: {
                repo: H || void 0,
                ref: X || so
              }
            };
          }
        case "git_ci_completed":
          {
            const Cr = Vt ? {} : {
              prNumber: V !== "" ? parseInt(V, 10) : 1
            };
            return H !== "" && (Cr.repo = H), {
              case: "ciCompleted",
              value: Cr
            };
          }
        case "slack":
          return {
            case: "slack",
            value: {
              message: te.trim() || "Test message from the platform builder.",
              isThreadReply: ie
            }
          };
        case "slack_channel_created":
          return {
            case: "slackChannelCreated",
            value: {
              channelName: oe.trim() || "test-channel"
            }
          };
        case "slack_reaction_added":
          return {
            case: "slackReactionAdded",
            value: {
              emojiName: (ht !== void 0 ? zFe(ht.trigger) : void 0)?.emojiName.trim() || "eyes",
              message: te.trim() || "Test message from the platform builder."
            }
          };
        case "microsoft_teams":
          return {
            case: "microsoftTeams",
            value: {
              message: te.trim() || "Test message from the platform builder."
            }
          };
        case "microsoft_teams_channel_created":
          return {
            case: "microsoftTeamsChannelCreated",
            value: {
              channelName: oe.trim() || "test-channel"
            }
          };
        case "linear":
          return {
            case: "linear",
            value: {
              issueIdentifier: Q.trim() || "TEST-123",
              issueId: de.trim() || "test-issue-id"
            }
          };
        case "webhook":
          return {
            case: "webhook",
            value: {
              context: ye.trim() || void 0,
              webhookPayloadJson: ge.trim() || void 0
            }
          };
        case "pagerduty":
          return {
            case: "pagerduty",
            value: {
              incidentId: Ce.trim() || void 0,
              eventType: Se
            }
          };
        case "sentry":
          return {
            case: "sentry",
            value: {
              issueId: He.trim(),
              action: et.trim(),
              projectId: nt.trim()
            }
          };
        case "git_label":
        case "git_issue_comment":
        case "git_pr_review_comment":
        case "git_pr_review":
        case "git_review_thread":
        case "git_workflow_run":
          return null;
        default:
          {
            const Cr = wt;
            return null;
          }
      }
    }, [wt, ht, V, X, H, te, ie, oe, Q, de, ye, ge, Ce, Se, He, et, nt, Vt, Re]),
    mr = LT(async () => {
      if (a === null) {
        B("Cannot test an automation that hasn't been saved yet");
        return;
      }
      if ((wt === "git_push" || wt === "git_ci_completed") && fn.length > 1 && H === "") {
        B("Select a repository before running this test");
        return;
      }
      if (wt === "git_pr") {
        const sp = Re.trim();
        if (!((sp.startsWith("https://") || sp.startsWith("http://")) && Yci.test(sp))) {
          B("Enter a valid PR or MR URL");
          return;
        }
      }
      const so = Vn();
      if (so === null) {
        B("Unsupported trigger type for testing");
        return;
      }
      B(null);
      const Ts = p?.find(sp => sp.id === u || sp.publicId === u),
        hs = Ts === void 0 ? new Set(u === void 0 ? [] : [u]) : new Set([Ts.id, ...(Ts.publicId !== void 0 && Ts.publicId !== "" ? [Ts.publicId] : [])]);
      if (Me !== void 0 && !hs.has(Me)) {
        B("Save the automation with this environment before running a test");
        return;
      }
      if (qt && re && !_) {
        B("Save the automation with No Repository selected before running this test");
        return;
      }
      if (qt && rt && Fe.length > 1 && !On) {
        B("Save the automation with this multi-repo environment before running a test");
        return;
      }
      const r2 = qt && rt && Fe.length > 1 && On,
        od = qt && Me !== void 0 && hs.has(Me),
        Su = e7(De),
        of = Ge.trim(),
        Tp = e7(bn),
        Kl = l.trim(),
        Xl = Su.toLowerCase() === Tp.toLowerCase(),
        Xp = of === Kl;
      let $p, sd;
      if (od || r2) $p = void 0, sd = void 0;else if (qt && re) $p = void 0, sd = void 0;else if (qt) {
        if (Xl && Xp) $p = void 0, sd = void 0;else {
          if (Xl) $p = void 0;else {
            if (Su === "" || !Su.startsWith("https://") && !Su.startsWith("http://")) {
              B("Select a repository (full URL required for test overrides)");
              return;
            }
            $p = Su;
          }
          sd = Xp ? void 0 : of || void 0;
        }
      } else $p = void 0, sd = void 0;
      try {
        await $({
          automationId: a,
          samplePayload: so,
          triggerIndex: Rt,
          testRepo: $p,
          testBranch: sd
        }), x.toast.success("Test run started."), P?.({
          workflowId: a
        }), b();
      } catch (sp) {
        B(sp instanceof Error ? sp.message : "Failed to run test");
      }
    }, [a, wt, fn, H, Re, Vn, Rt, qt, _, re, rt, Fe.length, On, Me, bn, l, $, Ge, De, u, p, b, P, x.toast]),
    Ji = I,
    Ca = r.length > 1,
    fa = (wt === "git_push" || wt === "git_ci_completed") && fn.length > 1,
    po = wt !== "git_pr" || (() => {
      const Cr = Re.trim();
      return (Cr.startsWith("https://") || Cr.startsWith("http://")) && Yci.test(Cr);
    })(),
    fs = Ji === !1 && r.length > 0 && po && (fa === !1 || H !== ""),
    to = i(() => fn.length > 1 ? Zi(Kp, {
      label: "Repository",
      children: ed(ln, {
        children: [Zi(ln.Trigger, {
          children: Zi(TBe, {
            label: Zi("span", {
              className: Ne({
                rootClass: "ui-automations-truncate",
                stylexStyles: xBe(),
                className: "automations-truncate"
              }).className,
              children: H || "Select repo"
            })
          })
        }), Zi(ln.Content, {
          "aria-label": "Select repository",
          children: Zi(ln.RadioGroup, {
            "aria-label": "Select repository",
            value: H,
            onValueChange: Z,
            children: fn.map(Cr => Zi(ln.RadioItem, {
              closeOnSelect: !0,
              label: Cr,
              value: Cr,
              children: Zi("span", {
                className: Ne({
                  rootClass: "ui-automations-truncate",
                  stylexStyles: xBe(),
                  className: "automations-truncate"
                }).className,
                children: Cr
              })
            }, Cr))
          })
        })]
      })
    }) : fn.length === 1 ? Zi(Kp, {
      label: "Repository",
      children: Zi("div", {
        className: Ne({
          rootClass: "ui-automations-test-modal__readonly",
          stylexStyles: yan(),
          className: "automations-test-modal__readonly"
        }).className,
        children: fn[0]
      })
    }) : null, "renderRepoField"),
    Dc = p?.find(Cr => Cr.id === Me || Cr.publicId === Me),
    Zo = Dc?.name?.trim(),
    bo = Zo !== void 0 && Zo !== "",
    yo = Dc?.repoConfig?.repos?.length ?? 0,
    xn = yo > 1 ? H$(yo) : void 0,
    ca = Rn !== void 0 ? Yy(`${Rn.owner}/${Rn.name}`) : "Select environment",
    pi = bo ? Zo : xn !== void 0 ? xn : ca,
    Pr = Fe.length > 0 ? H$(Fe.length) : "Select repos",
    qa = Rn !== void 0 || Me !== void 0 || Dc !== void 0 || rt,
    Na = re || !qa,
    Jo = Na ? Ree : rt ? Pr : pi,
    xs = Na ? void 0 : rt ? Fe.map(Cr => `${Cr.owner}/${Cr.name}`).join(", ") : xn !== void 0 && !bo ? J1e(Dc) || xn : void 0,
    Fc = Me,
    kc = rt || re || Me !== void 0 ? void 0 : Rn,
    Ud = Dc !== void 0 && !bo && yo > 1,
    mc = i(() => {
      if (g.usePrivateWorker) return Zi(Kp, {
        label: "Cloud Agent Environment",
        children: Zi("div", {
          className: Ne({
            rootClass: "ui-automations-test-modal__env-pill",
            stylexStyles: Dci(),
            className: "automations-test-modal__env-pill"
          }).className,
          children: Zi("span", {
            className: Ne({
              rootClass: "ui-automations-test-modal__env-pill-text",
              stylexStyles: Fci(),
              className: "automations-test-modal__env-pill-text"
            }).className,
            children: g.privateWorkerName?.trim() || "Self hosted"
          })
        })
      });
      const so = !(M?.({
          useCursordCluster: Hn.useCursordCluster
        }) ?? !1) && !rt && Rn !== void 0 && Me === void 0 && !Na && qa,
        Ts = Me !== void 0 && u !== void 0 && (Me === u || Dc?.id === u || Dc?.publicId === u),
        hs = Rn !== void 0 ? _j(Rn) : "",
        r2 = hs !== "" && bn !== "" && e7(hs).toLowerCase() === e7(bn).toLowerCase(),
        od = Ge.trim() === l.trim(),
        of = re !== _ || rt && !On || Me !== void 0 && !Ts || Rn !== void 0 && (Ie || !r2 || !od) ? rt ? Fe.length > 0 ? `This test run will use ${H$(Fe.length)}. Save the automation to make this target the default.` : "Select repositories for this test run, or use the default environment." : Me !== void 0 ? `This test run will use ${pi}. Save the automation to make this target the default.` : Rn !== void 0 ? `This test run will use ${ca}${Ge.trim() !== "" ? ` on branch ${Ge.trim()}` : ""}. Save the automation to make this target the default.` : "This test run will use No Repository. Save the automation to make this target the default." : Na ? `Tests with ${re ? "No Repository" : "Default Environment"} selected. Pick another environment or repo to override.` : Gt !== void 0 ? `Defaults to configured environment (${Gt.name?.trim() || "environment"}). You can override it for this test run.` : `Defaults to configured repo (${St || "owner/repo"}) on branch (${l || "default branch"}). You can override either for this test run.`;
      return ed(Kp, {
        label: "Environment",
        children: [ed("div", {
          className: Ne({
            rootClass: "ui-automations-test-modal__env-row",
            stylexStyles: Oci(),
            className: "automations-test-modal__env-row"
          }).className,
          children: [Zi(C, {
            selectedRepo: kc,
            multiSelect: rt,
            selectedRepos: rt ? Fe.map(wee) : void 0,
            additionalRepos: Hn.additionalReposForDropdown,
            onRepoSelect: Tp => {
              rt ? $r(Tp) : (Je(!1), We(void 0), ze([]), Ze(_j(Tp)), at(""));
            },
            onRepoDeselect: Dr,
            allowClearSelection: _,
            isNoRepositorySelected: re,
            onClearSelection: Hi,
            clearSelectionLabel: Ree,
            getRepoDisabledReason: Tp => cen(Fe, Tp, A),
            onSelectMultipleRepositories: gn,
            onSelectSingleRepository: Ke,
            environments: p,
            selectedEnvironmentId: Fc,
            onEnvironmentSelect: Tp => {
              Je(!1), We(Tp.id), lt(!1), ze([]), Ze(""), at("");
            },
            placeholderText: Jo,
            alignMenuLeft: !0,
            renderTrigger: ({
              ref: Tp,
              onClick: Kl,
              isOpen: Xl
            }) => ed($a, {
              ref: Tp,
              "aria-expanded": Xl,
              className: Ne({
                rootClass: "ui-automations-header-target-button",
                stylexStyles: _an(),
                className: "automations-header-target-button"
              }).className,
              onClick: () => {
                if (Ud) {
                  gn(), setTimeout(Kl, 0);
                  return;
                }
                Kl();
              },
              size: "sm",
              title: xs,
              type: "button",
              variant: "text",
              children: [ed("span", {
                className: Ne({
                  rootClass: "ui-automations-header-target-button__content",
                  stylexStyles: Ici(),
                  className: "automations-header-target-button__content"
                }).className,
                children: [Na ? Zi(Mn, {
                  "aria-hidden": !0,
                  className: Ne({
                    rootClass: "ui-automations-header-target-button__icon",
                    stylexStyles: Nci(),
                    className: "automations-header-target-button__icon"
                  }).className,
                  name: "cloud",
                  size: 13
                }) : null, Zi("span", {
                  className: Ne({
                    rootClass: "ui-automations-header-target-button__label",
                    stylexStyles: van(),
                    className: "automations-header-target-button__label"
                  }).className,
                  children: Jo
                })]
              }), Zi(Mn, {
                color: "tertiary",
                name: "chevron-down",
                size: "base"
              })]
            })
          }), so ? Zi("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__branch-target",
              stylexStyles: Mci(),
              className: "automations-test-modal__branch-target"
            }).className,
            children: Zi(E, {
              selectedRepo: Rn,
              selectedBranch: Ge,
              onBranchSelect: at,
              renderTrigger: ({
                isOpen: Tp,
                isLoading: Kl,
                isDisabled: Xl,
                onClick: Xp,
                ref: $p
              }) => ed($a, {
                ref: $p,
                "aria-expanded": Tp,
                className: Ne({
                  rootClass: "ui-automations-header-target-button",
                  stylexStyles: _an(),
                  className: "automations-header-target-button"
                }).className,
                disabled: Xl === !0,
                onClick: Xp,
                size: "sm",
                type: "button",
                variant: "text",
                children: [Zi("span", {
                  className: Ne({
                    rootClass: "ui-automations-header-target-button__label",
                    stylexStyles: van(),
                    className: "automations-header-target-button__label"
                  }).className,
                  "data-placeholder": Ge === "" || void 0,
                  children: Ge !== "" ? Ge : Kl === !0 ? "Loading..." : "Select a branch"
                }), Zi(Mn, {
                  color: "tertiary",
                  name: "chevron-down",
                  size: "base"
                })]
              })
            })
          }) : null]
        }), Zi("div", {
          className: Ne({
            rootClass: "ui-automations-test-modal__hint",
            stylexStyles: eye(),
            className: "automations-test-modal__hint"
          }).className,
          children: of
        })]
      });
    }, "renderWorkflowGitOverrideFields"),
    as = i(() => {
      if (ht === void 0 || wt === null) return null;
      switch (wt) {
        case "cron":
          return mc();
        case "webhook":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Context (optional)",
              children: Zi("textarea", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__textarea",
                  stylexStyles: wan(),
                  className: "automations-test-modal__textarea"
                }).className,
                onChange: Cr => ue(Cr.target.value),
                placeholder: "Extra context for the test run...",
                rows: 2,
                value: ye
              })
            }), Zi(Kp, {
              label: "JSON Payload (optional)",
              children: Zi("textarea", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__textarea",
                  stylexStyles: [wan(), Hci()],
                  className: "automations-test-modal__textarea automations-test-modal__textarea--mono"
                }).className,
                onChange: Cr => we(Cr.target.value),
                placeholder: '{"key": "value"}',
                rows: 2,
                value: ge
              })
            })]
          });
        case "git_pr":
          return Zi("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: Zi(Kp, {
              label: "Pull request or merge request",
              children: Zi("input", {
                autoComplete: "off",
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => vt(Cr.target.value),
                placeholder: "https://github.com/org/repo/pull/1",
                type: "url",
                value: Re
              })
            })
          });
        case "git_ci_completed":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [to(), Vt ? Zi(Kp, {
              label: "Branch",
              children: ed("div", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__hint",
                  stylexStyles: eye(),
                  className: "automations-test-modal__hint"
                }).className,
                children: ["This will look at a recent SHA on branch", " ", Zi("span", {
                  className: Ne({
                    rootClass: "ui-automations-test-modal__mono",
                    stylexStyles: Wci(),
                    className: "automations-test-modal__mono"
                  }).className,
                  children: dn
                }), " ", "that has completed CI."]
              })
            }) : Zi(Kp, {
              label: "PR Number",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                inputMode: "numeric",
                onChange: Cr => K(Cr.target.value.replace(/\D/g, "")),
                placeholder: "e.g., 123",
                type: "text",
                value: V
              })
            })]
          });
        case "git_push":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [to(), Zi(Kp, {
              label: "Ref / Branch",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => J(Cr.target.value),
                placeholder: "e.g., main",
                type: "text",
                value: X
              })
            })]
          });
        case "slack":
          {
            const so = (ht !== void 0 ? P1e(ht.trigger) : void 0)?.topLevelOnly === !0;
            return ed("div", {
              className: Ne({
                rootClass: "ui-automations-test-modal__field-stack",
                stylexStyles: N3(),
                className: "automations-test-modal__field-stack"
              }).className,
              children: [mc(), Zi(Kp, {
                label: "Test Message",
                children: Zi("input", {
                  className: Ne({
                    rootClass: "ui-automations-test-modal__input",
                    stylexStyles: Tw(),
                    className: "automations-test-modal__input"
                  }).className,
                  onChange: Ts => ne(Ts.target.value),
                  placeholder: "Enter a test message...",
                  type: "text",
                  value: te
                })
              }), ed(Kp, {
                label: "Message Type",
                children: [ed("label", {
                  className: Ne({
                    rootClass: "ui-automations-test-modal__hint",
                    stylexStyles: eye(),
                    className: "automations-test-modal__hint"
                  }).className,
                  children: [Zi(BZt, {
                    checked: ie,
                    onCheckedChange: W
                  }), " ", "Simulate a thread reply"]
                }), Zi("div", {
                  className: Ne({
                    rootClass: "ui-automations-test-modal__hint",
                    stylexStyles: eye(),
                    className: "automations-test-modal__hint"
                  }).className,
                  children: so ? "This trigger ignores thread replies and only fires on top-level channel messages, so a simulated thread reply will be skipped." : "This trigger fires on thread replies as well as top-level channel messages."
                })]
              })]
            });
          }
        case "slack_channel_created":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Channel Name",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => le(Cr.target.value),
                placeholder: "e.g., new-project-channel",
                type: "text",
                value: oe
              })
            })]
          });
        case "slack_reaction_added":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Reacted Message",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => ne(Cr.target.value),
                placeholder: "Enter the message that was reacted to...",
                type: "text",
                value: te
              })
            })]
          });
        case "microsoft_teams":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Test Message",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => ne(Cr.target.value),
                placeholder: "Enter a test Teams message...",
                type: "text",
                value: te
              })
            })]
          });
        case "microsoft_teams_channel_created":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Channel Name",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => le(Cr.target.value),
                placeholder: "e.g., new-project-channel",
                type: "text",
                value: oe
              })
            })]
          });
        case "linear":
          {
            const Cr = ht.trigger;
            return Cr.kind === "linear" && Cr.event.kind === "endOfCycle" ? mc() : ed("div", {
              className: Ne({
                rootClass: "ui-automations-test-modal__field-stack",
                stylexStyles: N3(),
                className: "automations-test-modal__field-stack"
              }).className,
              children: [mc(), Zi(Kp, {
                label: "Issue Identifier",
                children: Zi("input", {
                  className: Ne({
                    rootClass: "ui-automations-test-modal__input",
                    stylexStyles: Tw(),
                    className: "automations-test-modal__input"
                  }).className,
                  onChange: Ts => ce(Ts.target.value),
                  placeholder: "e.g., ENG-123",
                  type: "text",
                  value: Q
                })
              }), Zi(Kp, {
                label: "Issue ID (optional)",
                children: Zi("input", {
                  className: Ne({
                    rootClass: "ui-automations-test-modal__input",
                    stylexStyles: Tw(),
                    className: "automations-test-modal__input"
                  }).className,
                  onChange: Ts => pe(Ts.target.value),
                  placeholder: "e.g., abc123-def456",
                  type: "text",
                  value: de
                })
              })]
            });
          }
        case "pagerduty":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Incident ID (optional)",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => Ae(Cr.target.value),
                placeholder: "e.g., P1234567",
                type: "text",
                value: Ce
              })
            }), Zi(Kp, {
              label: "Event Type",
              children: ed(ln, {
                children: [Zi(ln.Trigger, {
                  children: Zi(TBe, {
                    label: Zi("span", {
                      className: Ne({
                        rootClass: "ui-automations-truncate",
                        stylexStyles: xBe(),
                        className: "automations-truncate"
                      }).className,
                      children: Bn.find(Cr => Cr.value === Se)?.label ?? ete(pr).label
                    })
                  })
                }), Zi(ln.Content, {
                  "aria-label": "PagerDuty event type",
                  children: Zi(ln.RadioGroup, {
                    "aria-label": "PagerDuty event type",
                    value: Se,
                    onValueChange: Cr => {
                      const so = tye.find(Ts => Ts.value === Cr);
                      so !== void 0 && je(so.value);
                    },
                    children: Bn.map(Cr => Zi(ln.RadioItem, {
                      closeOnSelect: !0,
                      label: Cr.label,
                      value: Cr.value,
                      children: Cr.label
                    }, Cr.value))
                  })
                })]
              })
            })]
          });
        case "sentry":
          return ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__field-stack",
              stylexStyles: N3(),
              className: "automations-test-modal__field-stack"
            }).className,
            children: [mc(), Zi(Kp, {
              label: "Issue ID (optional)",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => Ue(Cr.target.value),
                placeholder: "Defaults if empty",
                type: "text",
                value: He
              })
            }), Zi(Kp, {
              label: "Action (optional)",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => ut(Cr.target.value),
                placeholder: "e.g., created, resolved",
                type: "text",
                value: et
              })
            }), Zi(Kp, {
              label: "Project ID (optional)",
              children: Zi("input", {
                className: Ne({
                  rootClass: "ui-automations-test-modal__input",
                  stylexStyles: Tw(),
                  className: "automations-test-modal__input"
                }).className,
                onChange: Cr => Ve(Cr.target.value),
                placeholder: "Defaults if empty",
                type: "text",
                value: nt
              })
            })]
          });
        case "git_label":
        case "git_issue_comment":
        case "git_pr_review_comment":
        case "git_pr_review":
        case "git_review_thread":
        case "git_workflow_run":
          return null;
        default:
          {
            const Cr = wt;
            return null;
          }
      }
    }, "renderTriggerFields"),
    fc = "Run Test",
    af = Ji ? "Running..." : "Run Now";
  return ed(rd, {
    onOpenChange: Cr => {
      Cr || b();
    },
    open: !0,
    children: [Zi(u3, {
      title: fc
    }), ed(l3, {
      children: [ed("div", {
        className: Ne({
          rootClass: "ui-automations-test-modal__body",
          stylexStyles: Rci(),
          className: "automations-test-modal__body"
        }).className,
        children: [Ca && ht !== void 0 ? Zi(Kp, {
          label: "Trigger",
          children: ed(ln, {
            children: [Zi(ln.Trigger, {
              children: Zi(TBe, {
                label: ed(i3i, {
                  children: [Zi(N8, {
                    className: Ne({
                      rootClass: "ui-automations-test-modal__trigger-icon",
                      stylexStyles: CBe(),
                      className: "automations-test-modal__trigger-icon"
                    }).className,
                    triggerType: cj(ht.trigger)
                  }), Zi("span", {
                    children: L1e(ht.trigger)
                  })]
                })
              })
            }), Zi(ln.Content, {
              "aria-label": "Select trigger",
              minWidth: 280,
              children: Zi(ln.RadioGroup, {
                "aria-label": "Select trigger",
                value: ht.id,
                onValueChange: Cr => {
                  const so = r.findIndex(Ts => Ts.id === Cr);
                  so >= 0 && zn(so);
                },
                children: r.map(Cr => Zi(ln.RadioItem, {
                  closeOnSelect: !0,
                  label: L1e(Cr.trigger),
                  leading: Zi(N8, {
                    className: Ne({
                      rootClass: "ui-automations-test-modal__trigger-icon",
                      stylexStyles: CBe(),
                      className: "automations-test-modal__trigger-icon"
                    }).className,
                    triggerType: cj(Cr.trigger)
                  }),
                  value: Cr.id,
                  children: L1e(Cr.trigger)
                }, Cr.id))
              })
            })]
          })
        }) : r.length === 1 ? Zi(Kp, {
          label: "Trigger",
          children: ed("div", {
            className: Ne({
              rootClass: "ui-automations-test-modal__readonly",
              stylexStyles: yan(),
              className: "automations-test-modal__readonly"
            }).className,
            children: [Zi(N8, {
              className: Ne({
                rootClass: "ui-automations-test-modal__trigger-icon",
                stylexStyles: CBe(),
                className: "automations-test-modal__trigger-icon"
              }).className,
              triggerType: cj(r[0].trigger)
            }), Zi("span", {
              children: L1e(r[0].trigger)
            })]
          })
        }) : null, as()]
      }), z !== null && ed("div", {
        className: Ne({
          rootClass: "ui-automations-test-modal__error",
          stylexStyles: zci(),
          className: "automations-test-modal__error"
        }).className,
        children: [Zi("span", {
          className: Ne({
            rootClass: "ui-automations-test-modal__error-message",
            stylexStyles: qci(),
            className: "automations-test-modal__error-message"
          }).className,
          children: z
        }), Zi("button", {
          "aria-label": "Dismiss error",
          className: Ne({
            rootClass: "ui-automations-test-modal__error-dismiss",
            stylexStyles: Bci(),
            className: "automations-test-modal__error-dismiss"
          }).className,
          onClick: () => B(null),
          type: "button",
          children: Zi(Mn, {
            name: "close",
            size: "base"
          })
        })]
      })]
    }), ed(q4, {
      children: [Zi($a, {
        onClick: b,
        size: "md",
        variant: "outline",
        children: "Cancel"
      }), Zi($a, {
        disabled: !fs,
        onClick: mr,
        size: "md",
        variant: "secondary",
        children: af
      })]
    })]
  });
}