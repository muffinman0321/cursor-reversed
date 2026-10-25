function Hee(r) {
  const e = IAt(17),
    {
      actionType: a,
      dimmed: s,
      forRow: l
    } = r,
    u = s === void 0 ? !1 : s,
    p = l === void 0 ? !1 : l,
    m = A1[a],
    b = u ? "tertiary" : "secondary";
  switch (m.group) {
    case "slack":
      {
        let g;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
          rootClass: "ui-automations-tool-icon",
          stylexStyles: $ee(),
          className: "automations-tool-icon"
        }), e[0] = g) : g = e[0];
        let _;
        return e[1] !== g.className ? (_ = Ma(nP, {
          className: g.className
        }), e[1] = g.className, e[2] = _) : _ = e[2], _;
      }
    case "microsoftTeams":
      {
        let g;
        e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
          rootClass: "ui-automations-tool-icon",
          stylexStyles: $ee(),
          className: "automations-tool-icon"
        }), e[3] = g) : g = e[3];
        let _;
        return e[4] !== g.className ? (_ = Ma(bB, {
          className: g.className
        }), e[4] = g.className, e[5] = _) : _ = e[5], _;
      }
    case "sourceControl":
      {
        let g;
        e[6] !== a ? (g = rri(a), e[6] = a, e[7] = g) : g = e[7];
        const _ = p ? "base" : "sm";
        let k;
        return e[8] !== b || e[9] !== g || e[10] !== _ ? (k = Ma(Mn, {
          name: g,
          size: _,
          color: b
        }), e[8] = b, e[9] = g, e[10] = _, e[11] = k) : k = e[11], k;
      }
    case "custom":
      {
        let g;
        return e[12] !== p || e[13] !== b ? (g = p ? Ma(Mn, {
          name: "logo-mcp",
          size: QOe,
          className: f0e()
        }) : Ma(Mn, {
          name: "logo-mcp",
          size: "sm",
          color: b
        }), e[12] = p, e[13] = b, e[14] = g) : g = e[14], g;
      }
    default:
      {
        let g;
        return e[15] !== b ? (g = Ma(Mn, {
          name: "logo-mcp",
          size: "sm",
          color: b
        }), e[15] = b, e[16] = g) : g = e[16], g;
      }
  }
}
i(Hee, "BuiltinActionIcon");
function crn({
  availableServers: r,
  serverId: e,
  serverName: a,
  preferTeamServer: s
}) {
  if (r === void 0) return;
  if (e !== void 0) {
    const u = r.find(p => String(p.id) === e);
    if (u !== void 0) return u;
  }
  const l = r.filter(u => u.name.toLowerCase() === a.toLowerCase());
  return l.find(u => u.isTeamServer === s) ?? l[0];
}
i(crn, "findAvailableMcpServerForAction");
function iri(r) {
  const e = IAt(48),
    {
      mcpState: a,
      serverName: s,
      serverId: l,
      label: u,
      setupHint: p,
      isMissing: m,
      needsAuth: b,
      mcpServerNeedsAuth: g,
      matchedPlugin: _,
      isTeamScoped: k,
      teamId: x,
      serviceAccountId: C,
      mcpAuthMode: E,
      onBeforeMcpAuthenticate: A,
      canConfigureMcpConfig: $,
      onSetupMcp: I,
      onUpdate: R,
      onRemove: M,
      onEdit: P,
      workflowOwnerId: j,
      slackConversations: L,
      SlackConversationPicker: z,
      MicrosoftTeamsChannelPicker: B,
      McpStatusBadgeComponent: F,
      McpActionFormComponent: q
    } = r,
    Z = p !== void 0 || m || b ? "This MCP isn't connected or couldn't be found. Check the MCP name, then set it up or reconnect it before running this automation." : void 0,
    V = a.id;
  let K;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (K = Ne({
    rootClass: "ui-automations-section-card-row",
    stylexStyles: Qq(),
    className: "automations-section-card-row"
  }), e[0] = K) : K = e[0];
  let X;
  e[1] !== _ ? (X = _?.logoUrl !== void 0 ? Ma("div", {
    className: Ne({
      rootClass: "ui-automations-plugin-icon",
      stylexStyles: Xni(),
      className: "automations-plugin-icon"
    }).className,
    children: Ma("img", {
      src: _.logoUrl,
      alt: _.displayName,
      className: Ne({
        rootClass: "ui-automations-plugin-icon__image",
        stylexStyles: Yni(),
        className: "automations-plugin-icon__image"
      }).className
    })
  }) : Ma(Mn, {
    name: "logo-mcp",
    size: QOe,
    className: f0e()
  }), e[1] = _, e[2] = X) : X = e[2];
  let J;
  e[3] !== F || e[4] !== k || e[5] !== E || e[6] !== l || e[7] !== s || e[8] !== C || e[9] !== x ? (J = Ma(F, {
    serverName: s,
    serverId: l,
    isTeamScoped: k,
    teamId: x,
    serviceAccountId: C,
    mcpAuthMode: E
  }), e[3] = F, e[4] = k, e[5] = E, e[6] = l, e[7] = s, e[8] = C, e[9] = x, e[10] = J) : J = e[10];
  let te;
  e[11] !== q || e[12] !== B || e[13] !== z || e[14] !== k || e[15] !== E || e[16] !== g || e[17] !== a || e[18] !== A || e[19] !== R || e[20] !== C || e[21] !== L || e[22] !== x || e[23] !== j ? (te = Ma(C0e, {
    state: a,
    onUpdate: R,
    workflowOwnerId: j,
    isTeamScoped: k,
    teamId: x,
    serviceAccountId: C,
    mcpAuthMode: E,
    mcpServerNeedsAuth: g,
    onBeforeMcpAuthenticate: A,
    slackConversations: L,
    SlackConversationPicker: z,
    MicrosoftTeamsChannelPicker: B,
    McpActionForm: q
  }), e[11] = q, e[12] = B, e[13] = z, e[14] = k, e[15] = E, e[16] = g, e[17] = a, e[18] = A, e[19] = R, e[20] = C, e[21] = L, e[22] = x, e[23] = j, e[24] = te) : te = e[24];
  let ne;
  e[25] !== $ || e[26] !== I || e[27] !== p ? (ne = $ && p !== void 0 && Ma($a, {
    variant: "outline",
    size: "md",
    className: Ne({
      rootClass: "ui-automations-row-button",
      stylexStyles: qC(),
      className: "automations-row-button"
    }).className,
    onClick: () => I(p),
    trailingIcon: "arrow-right-up",
    children: "Set up MCP"
  }), e[25] = $, e[26] = I, e[27] = p, e[28] = ne) : ne = e[28];
  let ie;
  e[29] !== $ || e[30] !== P ? (ie = $ && Ma($b, {
    icon: "pencil-square",
    size: "md",
    iconSize: "base",
    onClick: P,
    "aria-label": "Edit MCP server"
  }), e[29] = $, e[30] = P, e[31] = ie) : ie = e[31];
  let W;
  e[32] !== M ? (W = Ma($b, {
    icon: "trash",
    size: "md",
    iconSize: "base",
    onClick: M,
    "aria-label": "Remove MCP server"
  }), e[32] = M, e[33] = W) : W = e[33];
  let oe;
  e[34] !== te || e[35] !== ne || e[36] !== ie || e[37] !== W ? (oe = Zk(jYn, {
    children: [te, ne, ie, W]
  }), e[34] = te, e[35] = ne, e[36] = ie, e[37] = W, e[38] = oe) : oe = e[38];
  let le;
  e[39] !== Z || e[40] !== u || e[41] !== X || e[42] !== J || e[43] !== oe ? (le = Ma(I8, {
    icon: X,
    label: u,
    labelTooltip: Z,
    labelSuffix: J,
    trailing: oe
  }), e[39] = Z, e[40] = u, e[41] = X, e[42] = J, e[43] = oe, e[44] = le) : le = e[44];
  let Q;
  return e[45] !== a.id || e[46] !== le ? (Q = Ma("div", {
    className: K.className,
    children: le
  }, V), e[45] = a.id, e[46] = le, e[47] = Q) : Q = e[47], Q;
}
i(iri, "McpActionRow");
function ari({
  actionErrorIds: r = [],
  workflowActions: e,
  triggers: a,
  workflowGitRepo: s,
  workflowMultiRepos: l,
  selectedEnvironment: u,
  hasUnresolvedEnvironmentSelection: p,
  isTeamAdmin: m,
  includeTeamOwnedRepos: b,
  teamScopeOnly: g,
  automationId: _,
  onAddWorkflowAction: k,
  onRemoveWorkflowAction: x,
  onUpdateWorkflowAction: C,
  onAddMcpAction: E,
  workflowOwnerId: A,
  isTeamScoped: $,
  teamId: I,
  serviceAccountId: R,
  mcpAuthMode: M,
  onBeforeMcpAuthenticate: P,
  canConfigureMcpConfig: j,
  mcpRestrictionMessage: L,
  memoryEnabled: z,
  onMemoryEnabledChange: B,
  openGitPrEnabled: F,
  onOpenGitPrEnabledChange: q,
  anyMcpNeedsAuth: H,
  anyMcpNeedsSetup: Z,
  mcpServerNamesNeedingAuth: V = [],
  mcpBlockedMessage: K,
  suggestions: X = [],
  onDismissSuggestion: J,
  onToggleMemoryFromSuggestion: te,
  readOnly: ne = !1,
  inferMcpSuggestionHint: ie,
  availableMcpServers: W,
  mcpServersLoading: oe = !1,
  mcpPluginByServerName: le,
  slackConversations: Q,
  onOpenMarketplace: ce,
  onOpenServerModal: de,
  onEditMcpServer: pe,
  SlackConversationPicker: ye,
  MicrosoftTeamsChannelPicker: ue,
  McpStatusBadgeComponent: ge,
  McpActionFormComponent: we,
  MemoriesSectionComponent: Ce
}) {
  const Ae = L0(),
    Se = Ew("automations_validate_on_enable"),
    je = Ew("automations_origin_request_reviewers"),
    [He, Ue] = NAt(!1),
    et = ij(),
    ut = Dy(() => new Map(Q.map(on => [on.id, on])), [Q]),
    {
      hasSlackAuth: nt,
      hasMicrosoftTeamsAuth: Ve,
      githubConnected: Ie
    } = Ae.integrationAuth,
    De = Ae.useRepositoryOptions({
      includeTeamOwnedRepos: b,
      isTeamAdmin: m,
      teamScopeOnly: g
    }),
    Ze = Dy(() => {
      const on = De.data,
        zn = on?.scmProviderConnections;
      return {
        github: zn?.github ?? on?.githubConnectedOnly ?? Ie,
        gitlab: zn?.gitlab ?? on?.gitlabConnectedOnly ?? on === void 0
      };
    }, [De.data, Ie]),
    Ge = Dy(() => {
      const on = new Map();
      for (const zn of De.data?.installations ?? []) for (const gn of zn.repos) gn.provider !== void 0 && on.set(gn.htmlUrl, gn.provider);
      return on;
    }, [De.data]),
    at = Dy(() => Wni({
      triggers: a,
      workflowGitRepo: s,
      workflowMultiRepos: l,
      environment: u,
      hasUnresolvedEnvironmentSelection: p,
      repoUrlToScmProvider: Ge,
      originRequestReviewersEnabled: je
    }), [a, s, l, u, p, Ge, je]),
    Me = gY(on => {
      j && E(on);
    }, [j, E]),
    [We, re] = NAt(() => new Map()),
    Je = gY((on, zn) => {
      re(gn => new Map(gn).set(on, zn));
    }, []),
    rt = gY(on => {
      if (on.slug === "memories") te?.();else {
        if (on.slug === "mcp" && !j) return;
        {
          const zn = We.get(on.slug) ?? arn(on.slug, on.configNote, at.supportsApproval);
          k(on.slug, zn);
        }
      }
      re(zn => {
        const gn = new Map(zn);
        return gn.delete(on.slug), gn;
      });
    }, [j, at.supportsApproval, We, k, te]),
    lt = gY(on => {
      J?.(on);
    }, [J]),
    Fe = Dy(() => {
      const on = new Map();
      for (const zn of e) {
        const gn = oee(zn.action);
        gn !== null && on.set(gn, zn);
      }
      return on;
    }, [e]),
    ze = Dy(() => e.filter(on => on.action.kind === "mcp"), [e]),
    Re = Dy(() => {
      const on = [];
      for (const zn of ze) {
        const gn = zn.action.kind === "mcp" ? zn.action.server : void 0,
          Ke = gn?.name,
          $r = Ke !== void 0 ? crn({
            availableServers: W,
            serverId: gn?.id,
            serverName: Ke,
            preferTeamServer: $
          }) : void 0,
          Dr = $r?.id ?? (gn?.id !== void 0 ? Number(gn.id) : void 0),
          Hi = $r?.name ?? Ke;
        Hi !== void 0 && Hi !== "" && on.push({
          id: Dr,
          name: Hi
        });
      }
      return on;
    }, [W, $, ze]),
    vt = Dy(() => new Set(V.map(on => on.toLowerCase())), [V]),
    Rt = Dy(() => {
      const on = new Set(),
        zn = new Set();
      for (const gn of W ?? []) {
        const Ke = gn.name.toLowerCase();
        on.has(Ke) && zn.add(Ke), on.add(Ke);
      }
      return zn;
    }, [W]),
    ht = Dy(() => {
      const on = Fe.get("slack");
      return on === void 0 ? !1 : on.action.kind === "slack" && on.action.generalized;
    }, [Fe]),
    wt = Dy(() => {
      const on = Fe.get("microsoftTeams");
      return on === void 0 ? !1 : on.action.kind === "microsoftTeams" && on.action.generalized;
    }, [Fe]),
    dn = Dy(() => x1e.filter(on => Fe.has(on)).map(on => ({
      actionType: on,
      state: Fe.get(on)
    })), [Fe]),
    Vt = F && at.hasRepositoryContext,
    bn = Vt ? M0e({
      actionType: "gitPr",
      hasSlack: nt,
      hasMicrosoftTeams: Ve,
      scmContext: at,
      scmConnections: Ze
    }) : null,
    St = Wee("gitPr", at),
    qt = orn("gitPr", at),
    fn = srn(bn),
    Rn = Dy(() => {
      let on = bn?.kind === "auth";
      for (const {
        actionType: Ke
      } of dn) M0e({
        actionType: Ke,
        hasSlack: nt,
        hasMicrosoftTeams: Ve,
        scmContext: at,
        scmConnections: Ze
      })?.kind === "auth" && (on = !0);
      const gn = on || H || Z;
      return K !== void 0 ? K : gn ? "One or more tools require additional authentication to be used" : null;
    }, [dn, bn, nt, Ve, at, Ze, H, Z, K]),
    {
      actionWarning: Hn
    } = Dy(() => n0e({
      workflowActions: e,
      conversationsById: ut,
      resolvedById: et
    }), [e, ut, et]),
    Gt = Dy(() => {
      const on = [];
      return Hn !== null && on.push({
        message: Hn
      }), Rn !== null && on.push({
        message: Rn
      }), on;
    }, [Hn, Rn]),
    vn = X.filter(on => on.slug === "prComment" ? at.supportsComment : on.slug === "requestReviewers" ? at.supportsReviewers : !0),
    On = gY((on, zn) => {
      on === "readSlack" && ht || on === "readMicrosoftTeams" && wt || x(zn);
    }, [x, ht, wt]),
    Bn = gY((on, zn) => {
      C(on, zn), zn.action.kind === "slack" && zn.action.generalized && !Fe.has("readSlack") && k("readSlack"), zn.action.kind === "microsoftTeams" && zn.action.generalized && !Fe.has("readMicrosoftTeams") && k("readMicrosoftTeams");
    }, [C, k, Fe]),
    pr = Dy(() => [...x1e], []);
  return Zk(jYn, {
    children: [Zk(UP, {
      title: "Tools",
      containerStyle: Kni(),
      footer: Gt.length > 0 ? Ma("div", {
        className: Ne({
          rootClass: "ui-automations-caption-stack",
          stylexStyles: uXt(),
          className: "automations-caption-stack"
        }).className,
        children: Gt.map(on => Ma(uv, {
          variant: "warning",
          message: on.message
        }, on.message))
      }) : void 0,
      children: [vn.length > 0 && Ma("div", {
        className: Ne({
          rootClass: "ui-automations-section-card",
          stylexStyles: [rrn(), irn(), Qni()],
          className: "automations-section-card automations-section-card--rows"
        }).className,
        children: vn.map(on => {
          const zn = on.slug,
            gn = on.slug === "mcp",
            Ke = on.slug !== "memories" && on.slug !== "mcp" && eri.has(zn),
            $r = A1[zn] !== void 0 ? M0e({
              actionType: zn,
              hasSlack: nt,
              hasMicrosoftTeams: Ve,
              scmContext: at,
              scmConnections: Ze
            }) : null,
            Dr = Ke ? We.get(on.slug) ?? arn(on.slug, on.configNote, at.supportsApproval) : void 0,
            Hi = Lze($r);
          return Ma("div", {
            className: Ne({
              rootClass: "ui-automations-section-card-row",
              stylexStyles: Qq(),
              className: "automations-section-card-row group"
            }).className,
            children: Ma(I8, {
              rootStyle: gn ? Jni() : void 0,
              icon: A1[zn] !== void 0 ? Ma(Hee, {
                actionType: zn,
                forRow: !0
              }) : on.slug === "memories" ? Ma(Mn, {
                name: "brain",
                size: "sm",
                color: "tertiary"
              }) : Ma(trn, {
                slug: on.slug,
                className: Ne({
                  rootClass: "ui-automations-tool-icon",
                  stylexStyles: $ee(),
                  className: "automations-tool-icon"
                }).className
              }),
              label: A1[zn]?.group === "sourceControl" ? Wee(zn, at) : on.label,
              labelSuffix: Hi,
              trailing: Zk("div", {
                className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy",
                children: [on.slug !== "mcp" && Ma($a, {
                  variant: "primary",
                  tone: "warning",
                  size: "md",
                  className: Ne({
                    rootClass: "ui-automations-row-button",
                    stylexStyles: qC(),
                    className: "automations-row-button"
                  }).className,
                  onClick: () => rt(on),
                  children: "Add"
                }), gn && j && Ma($a, {
                  variant: "primary",
                  tone: "warning",
                  size: "md",
                  className: Ne({
                    rootClass: "ui-automations-row-button",
                    stylexStyles: qC(),
                    className: "automations-row-button"
                  }).className,
                  onClick: () => {
                    const Vn = ie?.(on);
                    ce({
                      hint: Vn
                    });
                  },
                  children: "Configure"
                }), Ma($b, {
                  icon: "x",
                  size: "md",
                  iconSize: "base",
                  onClick: () => lt(on.slug),
                  "aria-label": `Dismiss ${on.label}`
                })]
              }),
              children: Ke && Dr !== void 0 && $r?.kind !== "auth" && Ma(C0e, {
                state: Dr,
                onUpdate: Vn => Je(on.slug, Vn),
                workflowOwnerId: A,
                isTeamScoped: $,
                teamId: I,
                serviceAccountId: R,
                mcpAuthMode: M,
                onBeforeMcpAuthenticate: P,
                slackConversations: Q,
                SlackConversationPicker: ye,
                MicrosoftTeamsChannelPicker: ue,
                showPrApprovalControl: at.supportsApproval,
                McpActionForm: we
              })
            })
          }, on.slug);
        })
      }), Zk("div", {
        className: Ne({
          rootClass: "ui-automations-section-card",
          stylexStyles: [rrn(), irn()],
          className: "automations-section-card automations-section-card--rows"
        }).className,
        children: [Vt && Ma("div", {
          className: Ne({
            rootClass: "ui-automations-section-card-row",
            stylexStyles: Qq(),
            className: "automations-section-card-row group"
          }).className,
          children: Ma(I8, {
            icon: Ma(Hee, {
              actionType: "gitPr",
              forRow: !0
            }),
            label: St,
            labelTooltip: bn?.message ?? qt,
            labelSuffix: Lze(bn),
            trailing: Zk("div", {
              className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy",
              children: [Ma($b, {
                icon: "trash",
                size: "md",
                iconSize: "base",
                onClick: () => q(!1),
                "aria-label": `Remove ${St}`
              }), fn !== null && Ma(Iee, {
                kind: fn
              })]
            })
          })
        }), z && Ma("div", {
          className: Ne({
            rootClass: "ui-automations-section-card-row",
            stylexStyles: Qq(),
            className: "automations-section-card-row group"
          }).className,
          children: Ma(I8, {
            icon: Ma(Mn, {
              name: "brain",
              size: "base",
              color: "secondary"
            }),
            label: "Memories",
            labelTooltip: "Allows the agent to read and write persistent notes with the memory tool",
            trailing: Zk("div", {
              className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy",
              children: [Ma($a, {
                variant: "outline",
                size: "md",
                className: Ne({
                  rootClass: "ui-automations-row-button",
                  stylexStyles: qC(),
                  className: "automations-row-button"
                }).className,
                onClick: () => Ue(!0),
                children: "Manage"
              }), Ma($b, {
                icon: "trash",
                size: "md",
                iconSize: "base",
                onClick: () => B(!1),
                "aria-label": "Remove Memories"
              })]
            })
          })
        }), dn.map(({
          actionType: on,
          state: zn
        }) => {
          const gn = A1[on],
            Ke = on === "readSlack" && ht,
            $r = on === "readMicrosoftTeams" && wt,
            Dr = M0e({
              actionType: on,
              hasSlack: nt,
              hasMicrosoftTeams: Ve,
              scmContext: at,
              scmConnections: Ze
            }),
            Hi = Dr?.message ?? null,
            Vn = Dr !== null,
            mr = r.includes(zn.id),
            Ji = srn(Dr),
            Ca = Lze(Dr),
            fa = gn.group === "sourceControl",
            po = fa ? Wee(on, at) : gn.label,
            fs = fa ? orn(on, at) : gn.description;
          return Ma("div", {
            className: Ne({
              rootClass: "ui-automations-section-card-row",
              stylexStyles: Qq(),
              className: "automations-section-card-row group"
            }).className,
            children: Ma(I8, {
              hasError: mr,
              icon: Ma(Hee, {
                actionType: on,
                forRow: !0
              }),
              label: po,
              labelTooltip: Vn ? Hi ?? void 0 : fs,
              labelSuffix: Ca,
              trailing: Ke || $r ? Zk("div", {
                className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy",
                children: [Ma(hm, {
                  content: Ke ? 'Required when Send to Slack is set to "Any Channel"' : 'Required when Send to Microsoft Teams is set to "Any channel"',
                  placement: "top",
                  openDelay: 200,
                  children: Ma(m0e, {
                    icon: "trash",
                    size: "md",
                    iconSize: "base",
                    disabled: !0,
                    "aria-label": `Cannot remove ${po}`
                  })
                }), Ji !== null && Ma(Iee, {
                  kind: Ji
                })]
              }) : Zk("div", {
                className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy",
                children: [Ma(m0e, {
                  icon: "trash",
                  size: "md",
                  iconSize: "base",
                  onClick: () => On(on, zn.id),
                  "aria-label": `Remove ${po}`
                }), Ji !== null && Ma(Iee, {
                  kind: Ji
                })]
              }),
              children: eri.has(on) && Dr === null && Ma(C0e, {
                state: zn,
                onUpdate: to => Bn(zn.id, to),
                hasError: mr,
                workflowOwnerId: A,
                isTeamScoped: $,
                teamId: I,
                serviceAccountId: R,
                mcpAuthMode: M,
                onBeforeMcpAuthenticate: P,
                slackConversations: Q,
                SlackConversationPicker: ye,
                MicrosoftTeamsChannelPicker: ue,
                showPrApprovalControl: at.supportsApproval,
                McpActionForm: we
              })
            })
          }, on);
        }), ze.map(on => {
          const zn = on.action.kind === "mcp" ? on.action.server : void 0,
            gn = zn?.name ?? "MCP",
            Ke = zn?.id,
            $r = crn({
              availableServers: W,
              serverId: Ke,
              serverName: gn,
              preferTeamServer: $
            }),
            Dr = $r?.name ?? gn,
            Hi = M !== "creator_user" && W !== void 0 && $r === void 0,
            Vn = Se && j && W !== void 0 && $r === void 0,
            mr = on.mcpSetupHint ?? (Vn ? {
              name: Dr
            } : void 0),
            Ji = le.get(Dr.toLowerCase()),
            Ca = vt.has(Dr.toLowerCase()),
            fa = Ca && !Rt.has(Dr.toLowerCase()),
            po = Ji !== void 0 ? Ji.displayName : Dr;
          return Ma(iri, {
            mcpState: on,
            serverName: Dr,
            serverId: Ke,
            label: po,
            setupHint: mr,
            isMissing: Hi,
            needsAuth: Ca,
            mcpServerNeedsAuth: fa,
            matchedPlugin: Ji,
            isTeamScoped: $,
            teamId: I,
            serviceAccountId: R,
            mcpAuthMode: M,
            onBeforeMcpAuthenticate: P,
            canConfigureMcpConfig: j,
            onSetupMcp: i(to => {
              Ji !== void 0 ? ce({
                hint: to
              }) : de?.(to);
            }, "onSetupMcp"),
            onUpdate: to => C(on.id, to),
            onRemove: () => x(on.id),
            onEdit: () => pe?.({
              serverId: $r?.id,
              serverName: Dr,
              isTeamScoped: $
            }),
            workflowOwnerId: A,
            slackConversations: Q,
            SlackConversationPicker: ye,
            MicrosoftTeamsChannelPicker: ue,
            McpStatusBadgeComponent: ge,
            McpActionFormComponent: we
          }, on.id);
        }), !ne && Ma("div", {
          className: Ne({
            rootClass: "ui-automations-section-card-row",
            stylexStyles: Qq(),
            className: "automations-section-card-row"
          }).className,
          children: Ma(ori, {
            allDropdownActions: pr,
            actionsByType: Fe,
            memoryEnabled: z,
            scmContext: at,
            openGitPrEnabled: F,
            onAddWorkflowAction: k,
            onMemoryEnabledChange: B,
            onOpenGitPrEnabledChange: q,
            canConfigureMcpConfig: j,
            mcpRestrictionMessage: L,
            availableMcpServers: W,
            mcpServersLoading: oe,
            addedMcpServers: Re,
            handleAddMcpServer: Me,
            userMcpServersDisabled: $,
            onOpenMarketplace: ce
          })
        })]
      })]
    }), Ma(Ce, {
      automationId: _,
      memoryEnabled: z,
      isConfigOpen: He,
      onConfigOpenChange: Ue
    })]
  });
}
i(ari, "ActionsSection");
function ori(r) {
  const e = IAt(44),
    {
      allDropdownActions: a,
      actionsByType: s,
      memoryEnabled: l,
      scmContext: u,
      openGitPrEnabled: p,
      onAddWorkflowAction: m,
      onMemoryEnabledChange: b,
      onOpenGitPrEnabledChange: g,
      canConfigureMcpConfig: _,
      mcpRestrictionMessage: k,
      availableMcpServers: x,
      mcpServersLoading: C,
      addedMcpServers: E,
      handleAddMcpServer: A,
      userMcpServersDisabled: $,
      onOpenMarketplace: I
    } = r;
  let R;
  e[0] !== s || e[1] !== m || e[2] !== u ? (R = i(Ue => {
    const et = A1[Ue],
      ut = s.has(Ue),
      nt = ut,
      Ve = ut ? "Added" : null;
    return Ma(ln.Item, {
      leading: Ma(Hee, {
        actionType: Ue,
        dimmed: nt
      }),
      trailing: nt && Ve !== null ? Ve : void 0,
      disabled: nt,
      onSelect: () => m(Ue),
      children: et.group === "sourceControl" ? Wee(Ue, u) : et.label
    }, Ue);
  }, "t1"), e[0] = s, e[1] = m, e[2] = u, e[3] = R) : R = e[3];
  const M = R,
    P = a.filter(lri),
    j = a.filter(cri);
  let L;
  e[4] !== u.supportsComment ? (L = i(Ue => Ue !== "prComment" || u.supportsComment, "t2"), e[4] = u.supportsComment, e[5] = L) : L = e[5];
  let z;
  e[6] !== u.supportsReviewers ? (z = i(Ue => Ue !== "requestReviewers" || u.supportsReviewers, "t3"), e[6] = u.supportsReviewers, e[7] = z) : z = e[7];
  const B = a.filter(sri).filter(L).filter(z),
    F = !_,
    q = PYn(null),
    H = PYn(!1),
    [Z, V] = NAt(void 0);
  let K;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (K = i(() => {
    H.current = !0, V(!1);
  }, "t4"), e[8] = K) : K = e[8];
  const X = K;
  let J;
  e[9] !== I ? (J = i(Ue => {
    if (Ue) {
      V(void 0);
      return;
    }
    H.current && (H.current = !1, I({
      returnFocusRef: q
    }));
  }, "t5"), e[9] = I, e[10] = J) : J = e[10];
  const te = J,
    ne = ln;
  let ie;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (ie = Ma(ln.Trigger, {
    children: Ma(Yen, {
      ref: q,
      "data-vr": "add-action",
      icon: Ma(Mn, {
        name: "add",
        size: "sm"
      }),
      children: "Add Tool or MCP"
    })
  }), e[11] = ie) : ie = e[11];
  const W = ln,
    oe = "Add tool or MCP",
    le = 320,
    Q = 420,
    ce = l ? "tertiary" : "secondary";
  let de;
  e[12] !== ce ? (de = Ma(Mn, {
    name: "brain",
    size: "sm",
    color: ce
  }), e[12] = ce, e[13] = de) : de = e[13];
  const pe = l ? "Added" : void 0;
  let ye;
  e[14] !== b ? (ye = i(() => b(!0), "t14"), e[14] = b, e[15] = ye) : ye = e[15];
  let ue;
  e[16] !== l || e[17] !== de || e[18] !== pe || e[19] !== ye ? (ue = Ma(ln.Section, {
    title: "Built-in",
    children: Ma(ln.Item, {
      leading: de,
      trailing: pe,
      disabled: l,
      onSelect: ye,
      children: "Memories"
    })
  }), e[16] = l, e[17] = de, e[18] = pe, e[19] = ye, e[20] = ue) : ue = e[20];
  let ge;
  e[21] !== E || e[22] !== x || e[23] !== A || e[24] !== F || e[25] !== k || e[26] !== C || e[27] !== $ ? (ge = Ma(ln.Section, {
    title: "MCP",
    children: k != null && F ? Ma(ln.Item, {
      disabled: !0,
      children: k
    }) : Zk(ln.SubMenu, {
      children: [Ma(ln.SubMenuTrigger, {
        leading: Ma(Mn, {
          name: "logo-mcp",
          size: "sm",
          color: "secondary"
        }),
        children: "MCP Server"
      }), Ma(ln.SubMenuContent, {
        "aria-label": "MCP Server",
        maxHeight: 320,
        children: Ma(ern, {
          availableServers: x,
          isLoading: C,
          onAddServer: A,
          onNewConnection: X,
          addedServers: E,
          userServersDisabled: $
        })
      })]
    })
  }), e[21] = E, e[22] = x, e[23] = A, e[24] = F, e[25] = k, e[26] = C, e[27] = $, e[28] = ge) : ge = e[28];
  const we = P.map(M);
  let Ce;
  e[29] !== we ? (Ce = Ma(ln.Section, {
    title: "Slack",
    children: we
  }), e[29] = we, e[30] = Ce) : Ce = e[30];
  const Ae = j.length > 0 && Ma(ln.Section, {
      title: "Microsoft Teams",
      children: j.map(M)
    }),
    Se = u.hasRepositoryContext && Zk(ln.Section, {
      title: "Source Control",
      children: [Ma(ln.Item, {
        leading: Ma(Hee, {
          actionType: "gitPr",
          dimmed: p
        }),
        trailing: p ? "Added" : void 0,
        disabled: p,
        onSelect: () => g(!0),
        children: Wee("gitPr", u)
      }), B.map(M)]
    });
  let je;
  e[31] !== ue || e[32] !== ge || e[33] !== Ce || e[34] !== Ae || e[35] !== Se || e[36] !== W.Content ? (je = Zk(W.Content, {
    "aria-label": oe,
    width: le,
    maxHeight: Q,
    children: [ue, ge, Ce, Ae, Se]
  }), e[31] = ue, e[32] = ge, e[33] = Ce, e[34] = Ae, e[35] = Se, e[36] = W.Content, e[37] = je) : je = e[37];
  let He;
  return e[38] !== ne || e[39] !== te || e[40] !== Z || e[41] !== je || e[42] !== ie ? (He = Zk(ne, {
    returnFocusOnSelect: Z,
    onOpenChangeComplete: te,
    children: [ie, je]
  }), e[38] = ne, e[39] = te, e[40] = Z, e[41] = je, e[42] = ie, e[43] = He) : He = e[43], He;
}
i(ori, "AddToolMenu");
function sri(r) {
  return A1[r].group === "sourceControl";
}
i(sri, "_temp3");
function cri(r) {
  return A1[r].group === "microsoftTeams";
}
i(cri, "_temp2");
function lri(r) {
  return A1[r].group === "slack";
}
i(lri, "_temp");
function lrn(r) {
  const e = LYn(12),
    {
      children: a,
      footerStart: s,
      footerEnd: l,
      afterFooter: u
    } = r;
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-1n2onr6 ui-6ikm8r ui-10wlt62 ui-9f619 ui-f1vpex ui-178xt8z ui-13fuv20 ui-1aeic0j ui-9afaxg ui-s1s249 ui-32b0ac ui-141kqco ui-7asvek ui-so031l ui-1q0q8m5 ui-17fyfba ui-illscj ui-e0pwq ui-19ypqd9 ui-1arpupx ui-vv26sj ui-1m7fhj7 ui-shfolx ui-g3p6pi ui-6ekqhr"
  }, e[0] = p) : p = e[0];
  const m = p;
  let b;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-oyc9vk ui-16b7oty ui-2lprc ui-o7x2bt"
  }, e[1] = b) : b = e[1];
  const g = b;
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-67bb7w"
  }, e[2] = _) : _ = e[2];
  const k = _;
  let x;
  e[3] !== s ? (x = DYn("div", {
    ...k,
    children: s
  }), e[3] = s, e[4] = x) : x = e[4];
  let C;
  e[5] !== l || e[6] !== x ? (C = FYn("div", {
    ...g,
    children: [x, l]
  }), e[5] = l, e[6] = x, e[7] = C) : C = e[7];
  let E;
  return e[8] !== u || e[9] !== a || e[10] !== C ? (E = FYn("div", {
    ...m,
    children: [a, C, u]
  }), e[8] = u, e[9] = a, e[10] = C, e[11] = E) : E = e[11], E;
}
i(lrn, "AutomationPromptEditorCard");
function uri(r) {
  const e = LYn(9),
    {
      ariaLabel: a,
      maxLength: s,
      onChange: l,
      placeholder: u,
      rows: p,
      value: m
    } = r,
    b = p === void 0 ? 4 : p;
  let g;
  e[0] !== l ? (g = i(k => l(k.currentTarget.value), "t2"), e[0] = l, e[1] = g) : g = e[1];
  let _;
  return e[2] !== a || e[3] !== s || e[4] !== u || e[5] !== b || e[6] !== g || e[7] !== m ? (_ = DYn("textarea", {
    "aria-label": a,
    maxLength: s,
    onChange: g,
    placeholder: u,
    rows: b,
    value: m,
    className: "ui-9f619 ui-h8yej3 ui-1sslpiy ui-tt52l0 ui-1odjw0f ui-126k92a ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-2u8bby ui-jbqb8w ui-1t8xvyj ui-10cfkro ui-1ydvtx5 ui-193t4r6 ui-1wd3ewq ui-zx44go ui-if65rj ui-1j61x8r ui-20ajya ui-1fc57z9 ui-1a2a7pz ui-ompknl ui-yc4ar7"
  }), e[2] = a, e[3] = s, e[4] = u, e[5] = b, e[6] = g, e[7] = m, e[8] = _) : _ = e[8], _;
}
i(uri, "AutomationPromptTextarea"), Aa();
function dri(r) {
  return r instanceof Error ? r.message : "Failed to change owner";
}
i(dri, "getErrorMessage");
function pri(r, e) {
  return e === "" ? !0 : `${r.displayName} ${r.email ?? ""}`.toLowerCase().includes(e);
}
i(pri, "matchesMemberSearch");