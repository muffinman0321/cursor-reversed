function eLT({
  agentReference: t,
  isAgentGenerating: e,
  repoUrls: n,
  selectedRepoPath: i,
  gitContextService: r,
  analyticsService: s,
  mcpService: o,
  pluginsProviderService: a,
  postInstallPlugin: l,
  suppressedByPluginSurface: c,
  replacedByAppsPublish: u = !1,
  isProjectSubagentConversation: d,
  headerOnScreen: h
}) {
  const p = Qe(Vu),
    f = Qe(Om),
    g = Qe(Lc),
    _ = Qe(Fv),
    b = Qe(Fy),
    y = Qe(Mh),
    S = Qe(qh),
    k = Qe(Ein),
    w = Qe(eb),
    T = Qe(iu),
    I = Qe($C),
    A = Qe(ts),
    P = Qe(gDt),
    M = vXa(_.getOriginBackendUrl()),
    N = Gm(t?.header.startedAsNewProject) === !0,
    O = zl(t?.composerDataHandle, vi => vi?.data.startedAsNewProject === !0),
    U = N || O,
    j = lNT(t?.header.source),
    $ = t !== void 0 && GNn(t.header) || d,
    H = Gm(t?.header.publishButtonHidden) === !0,
    W = Gm(t?.header.publishButtonReconnect) === !0,
    z = Gj_(r, j === "local" ? i : void 0, j === "local" && U && !$ && i !== void 0),
    K = j === "cloud" ? dNT(n, M) : j === "local" && zj_(z?.originRemoteUrl, M),
    G = U && K && !$ && !u,
    Y = yb("glass_vercel_connect_pill_cloud", h && G && j === "cloud"),
    Q = yb("glass_vercel_connect_pill_local", h && G && j === "local"),
    X = Gm(t?.header.isProject) === !0,
    te = !(t !== void 0 && X && jf(t.header) && !U) && cNT({
      runtime: j,
      cloudGateEnabled: Y,
      localGateEnabled: Q
    }),
    ie = t?.header.id,
    re = qEe(ie);
  re.current = ie;
  const oe = $NT() ?? Qj_,
    le = oe.serverFacts.get("userOnTeam") === "true",
    ce = zNT(p, ie),
    ae = $M(() => a.pluginsCache),
    de = j === "cloud" && (W || oe.steps.some(vi => vi.visibleWhen.some(nr => nr.fact === "mcp-needs-auth") || vi.buttons.some(nr => nr.action.kind === "mcp-authenticate"))),
    ue = Vht(() => {
      const vi = new Set();
      for (const nr of oe.steps) {
        for (const $i of nr.visibleWhen) $i.fact === "mcp-needs-auth" && vi.add($i.serverNameMatch);
        for (const $i of nr.buttons) $i.action.kind === "mcp-authenticate" && vi.add($i.action.serverNameMatch);
      }
      return W && vi.add(h$s), [...vi];
    }, [W, oe]),
    pe = qEe(d$_),
    me = Dee(vi => {
      const nr = o.onDidChangeServerStatus(vi),
        $i = o.onSettingsChanged(vi);
      let mi = !1;
      return o.whenInitialized.then(() => {
        mi || vi();
      }), () => {
        mi = !0, nr.dispose(), $i.dispose();
      };
    }, [o]),
    fe = Dee(() => (pe.current = JNT(pe.current, ZNT(o, ue)), pe.current), [ue, o]),
    {
      servers: be,
      needsAuthByMatch: ge
    } = l$_(me, fe),
    [_e, Ee] = g$s(void 0),
    ye = _e !== void 0 && _e.agentId === ie ? _e : void 0,
    Te = qEe(!1),
    Ce = qEe(new Set()),
    [De, Re] = g$s(void 0),
    Me = qEe(De);
  Me.current = De;
  const Fe = qEe(0),
    we = qEe(void 0),
    $e = qEe(void 0),
    [Le, qe] = g$s(void 0),
    Ue = Le !== void 0 && Le.agentId === ie;
  GEe(() => {
    if (Le === void 0) return;
    const vi = Le.agentId,
      nr = setTimeout(() => {
        qe($i => $i?.agentId === vi ? void 0 : $i), we.current?.agentId === vi && (we.current = void 0);
      }, _$s);
    return () => {
      clearTimeout(nr);
    };
  }, [Le]);
  const Pe = Dee(vi => {
      const nr = ++Fe.current;
      return Re({
        stepId: vi.stepId,
        serverId: vi.serverId,
        attemptId: nr
      }), nr;
    }, []),
    Oe = Dee(vi => {
      Re(nr => nr?.attemptId === vi ? void 0 : nr);
    }, []),
    Je = ONT({
      enabled: de && te && G,
      cursorAuthenticationService: A,
      productService: P,
      logService: g,
      serverNameMatches: ue,
      onOAuthEvent: (vi, nr) => {
        const $i = Me.current;
        if (!($i?.serverId === void 0 || vi.serverId !== void 0 && vi.serverId !== $i.serverId)) {
          if (vi.stage === "completed" || vi.stage === "failed") {
            const mi = $i.attemptId;
            nr.finally(() => Oe(mi));
          }
          if (vi.stage === "completed") {
            const mi = we.current;
            we.current = void 0, nr.finally(() => {
              qe(void 0), mi !== void 0 && mi.agentId === re.current && $e.current?.(mi.action, mi.stepId);
            });
          }
          vi.stage === "failed" && (we.current = void 0, qe(void 0), Ee(mi => mi !== void 0 ? {
            ...mi,
            checkingUntil: void 0
          } : mi));
        }
      }
    }),
    it = Vht(() => new Set((ae?.installedPlugins ?? []).map(vi => vi.plugin.id)), [ae]),
    rt = ae?.allMarketplacePlugins,
    {
      isPending: Ke,
      isPendingNow: nt,
      begin: ze,
      end: ct
    } = HJv(ie),
    ht = j === "cloud" ? n.length === 1 ? n[0] : void 0 : z?.originRemoteUrl,
    xe = Vht(() => Vj_(ht, M), [M, ht]),
    lt = xe?.name,
    He = Dee(vi => {
      const nr = k.onDidCreateRepoForAgent(vi);
      return () => nr.dispose();
    }, [k]),
    Ne = l$_(He, () => j === "cloud" && ie !== void 0 ? k.getPublishedDraftName(ie) : void 0),
    tt = Vht(() => ({
      startedAsNewProject: U,
      repoIsStandardOrigin: K,
      isSubagentConversation: $,
      agentPublishButtonHidden: H,
      isPluginInstalled: vi => nNl(vi, rt ?? [], it) !== void 0,
      getProbeResult: () => "unknown",
      getProbeResultStrict: () => "unknown",
      isLatched: vi => ce.isLatched(vi),
      getServerFact: vi => oe.serverFacts.get(vi),
      mcpServerNeedsAuth: vi => j === "cloud" ? Je.needsAuth(vi) : ge.get(vi) ?? !1
    }), [H, rt, Je, ce, oe, it, $, ge, K, j, U]);
  GEe(() => {
    if (De === void 0) return;
    const nr = oe.steps.find($i => $i.id === De.stepId)?.buttons.find($i => $i.action.kind === "mcp-authenticate")?.action;
    nr?.kind === "mcp-authenticate" && tt.mcpServerNeedsAuth(nr.serverNameMatch) === !1 && Oe(De.attemptId);
  }, [De, oe, tt, Oe]);
  const ot = Vht(() => vNT(oe, tt), [oe, tt]),
    gt = Dee(vi => b.resolveNewRepoFlowBackendProbe(vi), [b]),
    {
      getProbeResult: pt,
      getProbeResultStrict: mt,
      refreshProbes: bt
    } = XNT({
      mcpService: o,
      logService: g,
      enabled: te && G,
      probes: oe.probes,
      demandedProbeIds: ot,
      repoUrl: ht,
      repoName: lt,
      previousRepoName: Ne,
      isAgentGenerating: e,
      fetchBackendProbePayload: gt
    }),
    It = Vht(() => ({
      ...tt,
      getProbeResult: pt,
      getProbeResultStrict: mt
    }), [pt, mt, tt]),
    {
      pending: Et,
      blocking: Tt
    } = ye !== void 0 ? gNT(oe, It) : {
      pending: !1,
      blocking: !1
    },
    Gt = Dee(() => {
      ce.unlatchForSession(dMc), Ee(void 0);
    }, [ce]),
    jt = Dee((vi, nr, $i) => {
      if (ie !== void 0) {
        for (const mi of oe.steps) mi.presentation === "blocking-tray" && ce.unlatchForSession(vDt(mi.id));
        Te.current = !1, Ce.current.clear(), Re(void 0), ce.latchForSession(dMc), Ee({
          agentId: ie,
          stepId: nr,
          action: vi,
          startedAt: Date.now(),
          resolveDeadlinePassed: !1,
          gateActionStepId: void 0,
          gateActionKind: void 0,
          checkingUntil: void 0,
          autoOpened: $i?.autoOpened === !0
        }), bt();
      }
    }, [ce, oe, bt, ie]),
    Wt = te && !((e || c) && !Ke) ? fNT(oe, It) : void 0,
    nn = ye !== void 0 && De !== void 0 ? oe.steps.find(vi => vi.id === De.stepId) : void 0,
    tn = u ? void 0 : nn ?? Wt,
    gn = tn?.presentation === "plugin-nudge" ? tn : void 0,
    Tn = gn?.buttons[0]?.action.kind === "install-plugin" ? gn.buttons[0].action : void 0,
    In = tn?.presentation === "pill" ? tn : void 0,
    en = In?.buttons[0]?.action.kind === "submit-followup" || In?.buttons[0]?.action.kind === "external-url" ? In.buttons[0].action : void 0,
    wn = In?.disabled !== void 0 && mNT(In, It) ? In.disabled.reason : void 0,
    fn = tn?.presentation === "blocking-tray" ? tn : void 0,
    xn = Vht(() => In?.brandPluginName !== void 0 ? nNl(In.brandPluginName, rt ?? [], it) : void 0, [rt, it, In]),
    di = Vht(() => Tn === void 0 ? null : vR0(Tn.pluginName, ae?.allMarketplacePlugins ?? [], it, be) ?? null, [be, it, Tn, ae]),
    Vn = ae === void 0 ? void 0 : oe.steps.find(vi => {
      if (vi.presentation !== "plugin-nudge") return !1;
      const nr = vi.buttons[0]?.action;
      return nr?.kind === "install-plugin" && ce.isLatched(vi.id) && nNl(nr.pluginName, rt ?? [], it) === void 0;
    })?.id,
    Ti = qEe(new Set());
  GEe(() => {
    ie === void 0 || !te || !G || Vn === void 0 || Ti.current.has(ie) || (Ti.current.add(ie), a.refreshInstalledPlugins({
      useReplica: !1
    }).catch(vi => {
      Ti.current.delete(ie), g.warn("[NewRepoFlow] Failed to refresh installed plugins after a latched install:", vi);
    }));
  }, [G, te, g, a, ie, Vn]);
  const hi = qEe(new Set());
  GEe(() => {
    !di || ie === void 0 || hi.current.has(ie) || (hi.current.add(ie), s.trackEvent("marketplace.plugin_nudge_shown", {
      pluginName: di.pluginName,
      pluginId: di.pluginId,
      keyword: di.pluginKeyword,
      source: "cloud_agent_forced"
    }));
  }, [s, ie, di]);
  const Ai = qEe(null),
    Ci = Dee(() => {
      di === null || ie === void 0 || gn === void 0 || (Ai.current = {
        pluginId: di.pluginId,
        agentId: ie,
        stepId: gn.id
      });
    }, [gn, ie, di]),
    un = Dee(() => {
      di !== null && ie !== void 0 && Ai.current?.agentId === ie && Ai.current.pluginId === di.pluginId && (Ai.current = null);
    }, [ie, di]),
    [Ln, Jn] = g$s(void 0);
  GEe(() => {
    const vi = Ai.current;
    if (vi !== null) {
      if (vi.agentId !== ie) {
        Ai.current = null;
        return;
      }
      l === null || String(l.id) !== vi.pluginId || (Ai.current = null, ce.latch(vi.stepId), Jn({
        agentId: vi.agentId,
        armedAt: Date.now()
      }));
    }
  }, [ce, l, ie]), GEe(() => {
    if (Ln !== void 0) {
      if (Ln.agentId !== ie) {
        Jn(void 0);
        return;
      }
      In === void 0 || en === void 0 || en.kind !== "submit-followup" || (Jn(void 0), !(Date.now() - Ln.armedAt > u$_ || wn !== void 0 || Ke || ye !== void 0) && jt(en, In.id, {
        autoOpened: !0
      }));
    }
  }, [ye, jt, Ke, en, wn, In, Ln, ie]);
  const Pi = In !== void 0 && en !== void 0,
    Mi = In?.id,
    $n = oe.configVersion,
    Nn = xn?.pluginId,
    Gn = qEe(new Set());
  GEe(() => {
    !Pi || Ke || ie === void 0 || Gn.current.has(ie) || (Gn.current.add(ie), s.trackEvent("glass.vercel_publish_pill_shown", {
      ...(Nn !== void 0 ? {
        pluginId: Nn
      } : {}),
      ...(Mi !== void 0 ? {
        stepId: Mi
      } : {}),
      configVersion: $n
    }));
  }, [s, $n, Ke, Nn, Pi, Mi, ie]);
  const Ei = qEe(new Set()),
    Pn = wn !== void 0;
  GEe(() => {
    !Pn || !Pi || ie === void 0 || Ei.current.has(ie) || (Ei.current.add(ie), s.trackEvent("glass.vercel_publish_pill_disabled_shown", {
      ...(Mi !== void 0 ? {
        stepId: Mi
      } : {}),
      configVersion: $n
    }));
  }, [s, $n, Pn, Pi, Mi, ie]);
  const An = Dee((vi, nr) => {
    if (!t) return;
    const $i = ze();
    if ($i === void 0) return;
    const mi = QX(t.composerDataHandle, f);
    s.trackEvent("glass.vercel_publish_pill_clicked", {
      ...(Nn !== void 0 ? {
        pluginId: Nn
      } : {}),
      stepId: nr,
      configVersion: $n
    });
    const _r = pNT(vi),
      rs = vi.latchKey;
    (async () => {
      try {
        await t.submitMessage(_r.text, {
          modelConfig: mi,
          simulatedMsgReason: _r.simulatedMsgReason,
          simulatedMessageMetadata: _r.simulatedMessageMetadata
        }), rs !== void 0 && ce.latch(rs);
      } catch (As) {
        g.error("[NewRepoFlow] Failed to submit followup:", As);
      } finally {
        ct($i);
      }
    })();
  }, [t, s, ze, $n, ct, ce, g, f, Nn]);
  $e.current = An;
  const zn = Dee((vi, nr, $i) => {
      const mi = oe.steps.find(_r => _r.id === nr)?.presentation === "blocking-tray";
      switch (vi.kind) {
        case "external-url":
          {
            const _r = xe !== void 0 ? vi.url.replaceAll("{repository}", encodeURIComponent(xe.name)).replaceAll("{namespace}", encodeURIComponent(xe.owner)) : vi.url;
            w.open(st.parse(_r)), mi && Ee(rs => rs !== void 0 ? {
              ...rs,
              gateActionStepId: nr,
              gateActionKind: "external-url",
              checkingUntil: Date.now() + v$s
            } : rs);
            return;
          }
        case "submit-followup":
          if (ye !== void 0) {
            mi && (ce.latchForSession(vDt(nr)), Ee(_r => _r !== void 0 && _r.autoOpened ? {
              ..._r,
              autoOpened: !1
            } : _r));
            return;
          }
          oe.steps.some(_r => _r.presentation === "blocking-tray") ? jt(vi, nr) : An(vi, nr);
          return;
        case "mcp-authenticate":
          {
            if (j === "cloud") {
              const As = Je.findEntry(vi.serverNameMatch);
              if (As === void 0) {
                g.warn(`[NewRepoFlow] No cloud MCP registry entry matches "${vi.serverNameMatch}"`), we.current = void 0, qe(void 0);
                return;
              }
              Ee(gs => gs !== void 0 ? {
                ...gs,
                gateActionStepId: nr,
                gateActionKind: "mcp-authenticate",
                checkingUntil: Date.now() + _$s
              } : gs);
              const Wr = Pe({
                  stepId: nr,
                  serverId: As.serverId
                }),
                Ji = vi.postAuthReturnPathTemplate !== void 0 && xe !== void 0 ? {
                  postAuthReturnUrl: vi.postAuthReturnPathTemplate.replaceAll("{repository}", encodeURIComponent(xe.name)).replaceAll("{namespace}", encodeURIComponent(xe.owner)),
                  portalCallbackUrl: nt1(_.getWebsiteUrl())
                } : void 0;
              Z$w({
                entry: As,
                services: {
                  cursorAuthenticationService: A,
                  productService: P,
                  openerService: w
                },
                continuation: Ji,
                ...($i?.forceReauth === !0 ? {
                  forceReauth: !0
                } : {})
              }).catch(gs => {
                Oe(Wr), we.current = void 0, qe(void 0), g.error("[NewRepoFlow] Cloud MCP auth flow failed to open:", gs instanceof Error ? gs.message : String(gs));
              });
              return;
            }
            const _r = oWi(o.allServers(), vi.serverNameMatch);
            if (_r === void 0) return;
            Ee(As => As !== void 0 ? {
              ...As,
              gateActionStepId: nr,
              gateActionKind: "mcp-authenticate",
              checkingUntil: Date.now() + _$s
            } : As);
            const rs = Pe({
              stepId: nr,
              serverId: void 0
            });
            BAi({
              serverIdentifier: _r,
              mcpService: o,
              openerService: w,
              metricsService: y,
              analyticsService: s,
              structuredLogService: S,
              metricsSource: "new_repo_flow",
              analyticsLocation: "composer",
              logSource: "auth_tool",
              onStateUpdate: () => {}
            }).then(As => {
              g.info(`[NewRepoFlow] MCP auth flow finished (success=${As.success})`), Oe(rs), bt();
            }, As => {
              g.error("[NewRepoFlow] MCP auth flow rejected:", As), Oe(rs);
            });
            return;
          }
        case "client-action":
          T.executeCommand(vi.commandId, vi.args);
          return;
        case "dismiss":
          {
            mi ? (ce.latchForSession(vDt(nr)), Gt()) : ce.latch(vDt(nr));
            return;
          }
        case "install-plugin":
          return;
      }
    }, [ye, s, Pe, jt, Gt, Je, T, A, _, ce, oe, g, o, y, w, P, bt, Oe, xe, j, S, An]),
    kn = Dee(() => {
      if (!(en === void 0 || Mi === void 0 || wn !== void 0)) {
        if (!Ke && ye === void 0 && !Ue && s.trackEvent("glass.vercel_publish_pill_pressed", {
          ...(Nn !== void 0 ? {
            pluginId: Nn
          } : {}),
          stepId: Mi,
          configVersion: $n,
          reconnect: W
        }), W) {
          if (ie === void 0) return;
          en.kind === "submit-followup" && (we.current = {
            action: en,
            stepId: Mi,
            agentId: ie
          }), qe({
            agentId: ie
          }), zn({
            kind: "mcp-authenticate",
            serverNameMatch: h$s,
            postAuthReturnPathTemplate: void 0
          }, Mi, {
            forceReauth: !0
          });
          return;
        }
        zn(en, Mi);
      }
    }, [ye, Ue, W, s, $n, zn, Ke, Nn, en, wn, Mi, ie]),
    Di = In?.dismissible === !0,
    on = ye !== void 0,
    Xt = Dee(() => {
      Mi === void 0 || !Di || nt() || on || ce.latch(vDt(Mi));
    }, [ce, nt, Di, Mi, on]),
    vn = Dee(() => {
      bt(), Je.refresh();
    }, [Je, bt]);
  CJt({
    hostService: I,
    tick: vn,
    intervalMs: c$_,
    enabled: ye !== void 0
  }), GEe(() => {
    if (ye?.checkingUntil === void 0) return;
    const vi = setTimeout(() => {
      Ee(nr => nr !== void 0 && nr.agentId === ye.agentId ? {
        ...nr,
        checkingUntil: void 0
      } : nr), ye.gateActionKind === "mcp-authenticate" && Re(nr => nr?.stepId === ye.gateActionStepId ? void 0 : nr);
    }, Math.max(0, ye.checkingUntil - Date.now()));
    return () => {
      clearTimeout(vi);
    };
  }, [ye]), GEe(() => {
    if (ye === void 0 || ye.resolveDeadlinePassed) return;
    const vi = setTimeout(() => {
      Ee(nr => nr !== void 0 && nr.agentId === ye.agentId && nr.startedAt === ye.startedAt ? {
        ...nr,
        resolveDeadlinePassed: !0
      } : nr);
    }, Math.max(0, ye.startedAt + v$s - Date.now()));
    return () => {
      clearTimeout(vi);
    };
  }, [ye]);
  const Hn = tn?.presentation === "blocking-tray";
  GEe(() => {
    if (!(ye === void 0 || Hn || Tt) && !Et && !Te.current) {
      if (ye.autoOpened) {
        Gt();
        return;
      }
      Te.current = !0, Gt(), An(ye.action, ye.stepId);
    }
  }, [ye, Gt, Tt, Et, Hn, An]), GEe(() => {
    ye === void 0 || !ye.autoOpened || !ye.resolveDeadlinePassed || Hn || Gt();
  }, [ye, Gt, Hn]);
  const Rn = Dee(() => {
      ye === void 0 || Te.current || (Te.current = !0, Gt(), An(ye.action, ye.stepId));
    }, [ye, Gt, An]),
    Bn = Dee(() => {
      Ee(vi => vi !== void 0 ? {
        ...vi,
        startedAt: Date.now(),
        resolveDeadlinePassed: !1
      } : vi), bt(), Je.refresh();
    }, [Je, bt]),
    Hi = Dee(() => {
      Ee(vi => vi !== void 0 ? {
        ...vi,
        checkingUntil: Date.now() + v$s
      } : vi), bt();
    }, [bt]);
  return GEe(() => {
    if (ye === void 0 || fn === void 0 || ye.autoOpened) return;
    const vi = fn.buttons.find(nr => nr.style === "primary") ?? fn.buttons[0];
    vi?.action.kind === "mcp-authenticate" && (Ce.current.has(fn.id) || (Ce.current.add(fn.id), zn(vi.action, fn.id)));
  }, [ye, zn, fn]), Vht(() => {
    if (gn !== void 0 && di !== null) return {
      kind: "add-plugin",
      suggestion: di,
      noteAccepted: Ci,
      noteInstallFailed: un
    };
    if (ye !== void 0 && !ye.autoOpened && ye.resolveDeadlinePassed && Et && fn === void 0) return {
      kind: "blocking-tray",
      answersPublish: !0,
      stepId: "publish-verification-failed",
      title: "Couldn't verify publish requirements",
      bodyMarkdown: "A status check didn't respond, so we couldn't confirm this workspace is ready to publish. Retry the check, or publish anyway \u2014 if something is missing, the agent will surface it.",
      buttons: [{
        label: "Publish anyway",
        style: void 0,
        onClick: Rn
      }, {
        label: "Try again",
        style: "primary",
        onClick: Bn
      }],
      onDismiss: Gt,
      primaryButtonState: "idle",
      checkingLabel: "Checking...",
      onTryAgain: Bn,
      showTeamHobbyWarning: !1
    };
    if (In !== void 0 && en !== void 0) return {
      kind: "publish",
      label: W ? Kj_ : In.pillLabel,
      logoUrl: xn?.pluginLogoUrl,
      isSubmitting: Ke || ye !== void 0 || Ue,
      disabledReason: wn,
      onClick: kn,
      onDismiss: Xt
    };
    if (fn !== void 0) {
      const vi = fn.id,
        nr = fn.buttons.find(mi => mi.style === "primary") ?? fn.buttons[0],
        $i = nr?.action.kind === "mcp-authenticate";
      return {
        kind: "blocking-tray",
        answersPublish: ye !== void 0,
        stepId: vi,
        title: fn.title,
        bodyMarkdown: fn.bodyMarkdown,
        buttons: fn.buttons.map(mi => ({
          label: mi.label,
          style: mi.style,
          onClick: () => zn(mi.action, vi)
        })),
        onDismiss: fn.dismissible ? () => {
          ce.latchForSession(vDt(vi)), Gt();
        } : void 0,
        primaryButtonState: ye !== void 0 && ye.gateActionStepId === vi ? ye.checkingUntil !== void 0 ? "checking" : "retry" : "idle",
        checkingLabel: ye?.gateActionKind === "mcp-authenticate" ? "Waiting for sign-in..." : "Checking...",
        onTryAgain: () => {
          $i && nr !== void 0 ? zn(nr.action, vi) : Hi();
        },
        showTeamHobbyWarning: sNT({
          userOnCursorTeam: le,
          stepId: vi
        })
      };
    }
    return {
      kind: "hidden"
    };
  }, [ye, W, Gt, zn, ce, Et, Ke, Ci, un, gn, kn, Xt, Rn, Bn, Hi, xn, en, wn, In, Ue, di, fn, le]);
}
var dMc,
  v$s,
  _$s,
  c$_,
  u$_,
  d$_,
  tLT = L({
    "use-connect-vercel-pill.react.js"() {
      "use strict";

      E(), ux(), _a(), zo(), Sn(), h7(), jm(), Lk(), msc(), iAt(), s_(), UAi(), rp(), Rs(), qf(), qj_(), Dp(), v7n(), Cu(), Bb(), Iin(), fu(), put(), wce(), Xj_(), aWi(), Fb(), WJv(), BNT(), pu(), TJt(), HNT(), VNT(), QNT(), kd(), Yn(), zf(), dMc = "publish-intent", v$s = 15e3, _$s = 6e4, c$_ = 5e3, u$_ = 15e3, d$_ = {
        servers: [],
        needsAuthByMatch: new Map()
      };
    }
  });
function h$_(t) {
  const {
    composerDataHandle: e,
    selectedPlugin: n,
    prefill: i
  } = t;
  e.setData("pluginFlowState", {
    step: "confirm",
    action: "add",
    selectedPlugin: n,
    prefill: i
  });
}
function nLT(t) {
  const {
    prefill: e,
    selectedPlugin: n,
    pluginReady: i,
    pendingIntentService: r,
    analyticsService: s
  } = t;
  if (e !== void 0 && (r.setPendingPluginPromptActivation({
    prompt: e.prompt,
    pluginReady: i,
    recommendedAction: e.recommendedAction,
    confirmedPlugin: {
      pluginId: n.id.toString(),
      pluginName: n.name
    }
  }), e.recommendedAction !== void 0 && e.trackPluginInstalled)) {
    const o = {
      actionId: e.recommendedAction.actionId,
      pluginName: e.recommendedAction.pluginName,
      pluginId: e.recommendedAction.pluginId
    };
    s.trackEvent("glass.empty_state.recommended_action.plugin_installed", o);
  }
}
var hMc = L({
  "plugin-confirm-prefill.js"() {
    "use strict";

    E();
  }
});
function p$_(t, e) {
  const n = c_(N0(e, t));
  switch (n.type) {
    case "local":
    case "remote-ssh":
    case "remote-wsl":
    case "dev-container":
      return uBg(t);
    case "background-agent":
      return !1;
    default:
      {
        const i = n;
        return !1;
      }
  }
}
function iLT(t, e, n, i) {
  const r = lTs(t);
  for (const s of e) {
    if (s.source === "draft" || s.id === t.id || lTs(s) !== r) continue;
    const o = s.environment.value;
    if (p$_(o, i)) return o;
  }
  for (const s of n) {
    if (c_(s.remoteAuthority).type === "background-agent" || !p$_(s.workspaceIdentifier, i)) continue;
    const o = dut(s);
    if (VG(o) === r) return s.workspaceIdentifier;
  }
}
function m$_(t, e, n, i) {
  const r = t.environment.value;
  return c_(N0(i, r)).type !== "background-agent" ? uBg(r) ? r : void 0 : iLT(t, e, n, i);
}
function rLT(t) {
  return t.selectedScope !== "project" ? t.currentWorkspaceIdentifier : m$_(t.contextHeader, t.allAgents, t.workspaceProjects, t.workspaceMetadataService);
}
function sLT(t) {
  return t.mcpServers !== void 0 || t.skills !== void 0 || t.rules !== void 0 || t.commands !== void 0 || t.subagents !== void 0;
}
function oLT(t, e) {
  if (sLT(t)) return {
    presence: dBg(t),
    isAuthoritative: !0
  };
  const n = e.pluginsCache.get(),
    i = t.id.toString(),
    r = o => String(o.id) === i || o.name === t.name,
    s = (n?.installedPlugins ?? []).map(o => o.plugin).find(r) ?? (n?.allMarketplacePlugins ?? []).find(r);
  return s === void 0 ? {
    presence: g$_,
    isAuthoritative: !1
  } : {
    presence: p3n({
      mcpServers: s.mcpServers,
      skills: s.skills,
      rules: s.rules,
      commands: s.commands,
      subagents: s.subagents
    }),
    isAuthoritative: !0
  };
}
function aLT(t) {
  return t.agentWorkspace !== void 0 ? t.agentWorkspace : t.rootWorkspace;
}
async function f$_(t) {
  const e = aLT(t),
    n = rLT({
      selectedScope: t.scope,
      contextHeader: t.contextHeader,
      currentWorkspaceIdentifier: e.workspaceIdentifier,
      allAgents: t.allAgents,
      workspaceProjects: t.workspaceProjects,
      workspaceMetadataService: t.workspaceMetadataService
    });
  if (!n) throw new Error("No workspace available for project plugin installation");
  let i = e,
    r;
  try {
    KCs(n, e.workspaceIdentifier) || (r = await t.workspaceCollectionService.createWorkspaceReference(n, Oc.Customizations), i = r.object);
    const s = dg(i, Gx),
      {
        presence: o,
        isAuthoritative: a
      } = oLT(t.selectedPlugin, s),
      l = t.flowState.prefill !== void 0;
    if (await hBg({
      flowState: t.flowState,
      scope: t.scope,
      pluginsProviderService: s,
      cursorAuthenticationService: t.cursorAuthenticationService,
      instantiationService: dg(i, _n),
      pluginComponents: l ? v$_ : o
    }), !l) return hks({
      workspaceCollectionService: t.workspaceCollectionService,
      targetWorkspaceIdentifier: i.workspaceIdentifier,
      scope: t.scope,
      components: o,
      excludeTargetWorkspace: !0
    }).catch(d => {
      t.logService.warn("[executeGlassPluginConfirmAction] Failed to refresh plugin components in other Glass workspaces:", d);
    }), {
      pluginReady: Promise.resolve(!0)
    };
    const c = r;
    return r = void 0, {
      pluginReady: (async () => {
        try {
          const {
            firstPassFailed: d
          } = await iPg({
            workspaceCollectionService: t.workspaceCollectionService,
            targetWorkspaceIdentifier: i.workspaceIdentifier,
            scope: t.scope,
            components: o,
            logService: t.logService,
            logPrefix: "[executeGlassPluginConfirmAction]"
          });
          return a || !d;
        } catch (d) {
          return t.logService.warn("[executeGlassPluginConfirmAction] Plugin installed, but component refresh did not settle across Glass workspaces:", d), !1;
        } finally {
          c?.dispose();
        }
      })()
    };
  } finally {
    r?.dispose();
  }
}
function lLT(t, e) {
  const n = new Map(),
    i = r => {
      c_(r.remoteAuthority).type !== "background-agent" && (n.has(r.workspaceIdentifier.id) || n.set(r.workspaceIdentifier.id, r));
    };
  for (const r of t) lS(r) && i(r);
  for (const r of e) i(r);
  return [...n.values()];
}
function cLT(t, e, n, i) {
  const r = m$_(t, e, n, i);
  return r ? {
    scopeOptions: Pws({
      hasWorkspaceFolder: !0
    }),
    projectWorkspaceDisplayName: RF(r)
  } : {
    scopeOptions: Pws({
      hasWorkspaceFolder: !1
    }),
    projectWorkspaceDisplayName: void 0
  };
}
var g$_,
  v$_,
  uLT = L({
    "plugin-flow-glass-scope.js"() {
      "use strict";

      E(), kt(), gNn(), O_(), yR(), DLl(), m3n(), zd(), Bh(), $X(), HX(), mm(), WO(), g$_ = {
        hasMcpServers: !0,
        hasSkillsOrRules: !0,
        hasCommands: !0,
        hasSubagents: !0
      }, v$_ = {
        hasMcpServers: !1,
        hasSkillsOrRules: !1,
        hasCommands: !1,
        hasSubagents: !1
      };
    }
  });
import { useCallback as b7n, useEffect as b$s, useMemo as _$_, useState as xin } from "./react-runtime/react/esm-index-production.js";
function b$_(t) {
  return t?.fromKeywordNudge === !0 || t?.prefill !== void 0;
}
function y$_({
  agentReference: t,
  allAgentHeaders: e,
  promptInputRef: n,
  agentWorkspace: i,
  recentProjects: r,
  setPostInstallPlugin: s
}) {
  const {
      workspace: o
    } = ox(),
    a = Qe(i0),
    l = Qe(Lc),
    c = Qe(Zr),
    u = Qe(Ece),
    d = Qe(LP),
    h = Qe(ts),
    p = Qe(tg),
    f = K5i(),
    g = jo(i),
    _ = zl(t?.composerDataHandle, oe => {
      const le = oe?.data.pluginFlowState;
      return le ? {
        step: le.step,
        action: le.action,
        selectedPlugin: le.selectedPlugin,
        prefill: le.prefill,
        fromKeywordNudge: le.fromKeywordNudge
      } : null;
    }),
    [b, y] = xin(null),
    S = b ?? _,
    k = S?.step === "confirm" ? S.selectedPlugin : null,
    [w, T] = xin(!1),
    [I, A] = xin(!1),
    [P, M] = xin(null),
    [N, O] = xin("user"),
    U = zu(d.recentlyOpenedWorkspaceProjects),
    j = _$_(() => lLT(r, U), [r, U]),
    {
      scopeOptions: $,
      projectWorkspaceDisplayName: H
    } = _$_(() => t ? cLT(t.header, e, j, p) : {
      scopeOptions: Pws({
        hasWorkspaceFolder: !1
      }),
      projectWorkspaceDisplayName: void 0
    }, [t, e, j, p]),
    [W, z] = xin(void 0);
  b$s(() => {
    let oe = !1;
    return h.getEmailAndSignUpType().then(le => {
      oe || z(le.email ?? void 0);
    }).catch(() => {
      oe || z(void 0);
    }), () => {
      oe = !0;
    };
  }, [h]), b$s(() => {
    S?.step !== "confirm" && (O("user"), M(null), A(!1), T(!1)), S?.step === "confirm" && s(null);
  }, [S?.step, s]), b$s(() => {
    M(null);
  }, [k?.id]);
  const K = b7n(() => {
    M(null);
  }, []);
  b$s(() => {
    if (b) {
      if (_ == null) {
        y(null);
        return;
      }
      if (_.step === "confirm" && _.action === b.action && _.selectedPlugin?.id === b.selectedPlugin?.id) {
        y(null);
        return;
      }
      _.step !== "pending" && y(null);
    }
  }, [b, _, _?.action, _?.selectedPlugin?.id, _?.step]);
  const G = t?.header.id,
    Y = jo(G),
    [Q, X] = xin(G);
  Q !== G && (X(G), y(null));
  const ee = b7n(() => {
      if (w || I) return;
      const oe = t?.composerDataHandle;
      if (!oe) return;
      const le = b$_(oe.data.pluginFlowState);
      s(null), y(null), O("user"), M(null), oe.setData("pluginFlowState", null), le || n.current?.clear(), n.current?.focus();
    }, [t, I, w, n, s]),
    te = b7n(async () => {
      if (w || I) return;
      const oe = t?.composerDataHandle;
      if (!oe) return;
      const le = oe.data.pluginFlowState;
      if (!le?.selectedPlugin || le.step !== "confirm") return;
      A(!1), T(!0), M(null);
      const ce = "Failed to process plugin installation";
      try {
        const {
          pluginReady: ae
        } = await f$_({
          flowState: le,
          selectedPlugin: le.selectedPlugin,
          scope: N,
          contextHeader: t.header,
          agentWorkspace: g.current,
          rootWorkspace: o,
          allAgents: e,
          workspaceProjects: j,
          workspaceCollectionService: a,
          cursorAuthenticationService: h,
          logService: l,
          workspaceMetadataService: p
        });
        A(!0), T(!1), await pd(S$_);
        const de = oe.data.pluginFlowState,
          ue = de?.step === "confirm" && de.selectedPlugin?.id === le.selectedPlugin.id,
          pe = de != null && !ue,
          me = b$_(le),
          fe = le.prefill;
        ue && oe.setData("pluginFlowState", null), fe !== void 0 && ue && nLT({
          prefill: fe,
          selectedPlugin: le.selectedPlugin,
          pluginReady: ae,
          pendingIntentService: u,
          analyticsService: c
        }), le.action === "add" && !pe && s(le.selectedPlugin), ue && (me || n.current?.clear(), n.current?.focus());
      } catch (ae) {
        l.error("[AgentPanel] Failed to process plugin action:", ae), M(ce);
      } finally {
        T(!1), A(!1);
      }
    }, [t, e, c, h, g, l, u, I, w, N, j, n, o, s, a, p]),
    ie = b7n(() => {
      f(k?.id.toString());
    }, [f, k]),
    re = b7n(() => {
      te();
    }, [te]),
    se = b7n(async oe => {
      const le = t?.header;
      if (le === void 0) return !1;
      try {
        return await f$_({
          flowState: {
            step: "confirm",
            action: "add",
            selectedPlugin: oe
          },
          selectedPlugin: oe,
          scope: "user",
          contextHeader: le,
          agentWorkspace: g.current,
          rootWorkspace: o,
          allAgents: e,
          workspaceProjects: j,
          workspaceCollectionService: a,
          cursorAuthenticationService: h,
          logService: l,
          workspaceMetadataService: p
        }), Y.current === le.id && s(oe), !0;
      } catch (ce) {
        return l.error("[AgentPanel] Failed to install plugin without confirmation:", ce), !1;
      }
    }, [t, e, h, Y, g, l, j, o, s, a, p]);
  return {
    pluginFlowState: S,
    setOptimisticPluginFlowState: y,
    pluginConfirmSelectedPlugin: k,
    pluginConfirmProcessing: w,
    pluginConfirmCompleting: I,
    pluginConfirmError: P,
    resetPluginConfirmError: K,
    pluginSelectedScope: N,
    setPluginSelectedScope: O,
    pluginScopeOptions: $,
    pluginWorkspaceName: H,
    pluginUserEmail: W,
    handlePluginActionCancel: ee,
    handlePluginActionConfirm: te,
    handlePluginActionConfirmClick: re,
    handlePluginActionDetailsClick: ie,
    installPluginWithoutConfirm: se
  };
}
var S$_,
  k$_ = L({
    "use-followup-plugin-flow.react.js"() {
      "use strict";

      E(), Rt(), Xn(), gNn(), Ss(), Rs(), zd(), Bh(), Gme(), Cu(), Ice(), hMc(), uLT(), Y5i(), kd(), Yn(), zf(), r6(), S$_ = 320;
    }
  });
function pMc(t, e) {
  return e instanceof Node && (t?.contains(e) ?? !1);
}
function y$s(t) {
  return pMc(t, t?.ownerDocument.activeElement);
}
var w$_,
  cWi = L({
    "focus-containment.js"() {
      "use strict";

      E(), w$_ = "[data-floating-ui-portal], [data-base-ui-portal]";
    }
  });
import { createRef as dLT, useCallback as _Dt, useEffect as hLT, useMemo as pLT, useState as mLT } from "./react-runtime/react/esm-index-production.js";
function mMc(t, e, n) {
  return e <= 0 ? -1 : !Number.isFinite(t) || t < 0 ? n === "first" ? 0 : e - 1 : t >= e ? e - 1 : t;
}
function fLT(t) {
  return t.length > 0 ? {
    type: "queue",
    index: t.length - 1
  } : {
    type: "none"
  };
}
function gLT(t) {
  return t.length > 0 ? {
    type: "queue",
    index: 0
  } : {
    type: "none"
  };
}
function vLT(t, e) {
  if (t.length <= 0) return {
    type: "prompt"
  };
  const n = mMc(e ? t.indexOf(e) : -1, t.length, "last");
  return n > 0 ? {
    type: "queue",
    index: n - 1
  } : {
    type: "queue",
    index: 0
  };
}
function _LT(t, e) {
  if (t.length <= 0) return {
    type: "prompt"
  };
  const n = mMc(e ? t.indexOf(e) : -1, t.length, "first");
  return n < t.length - 1 ? {
    type: "queue",
    index: n + 1
  } : {
    type: "prompt"
  };
}
function bLT(t, e, n) {
  if (t.length <= 0) return;
  if (e !== void 0 && t.includes(e)) return e;
  const i = Math.min(Math.max(n, 0), t.length - 1);
  return t[i] ?? t[t.length - 1];
}
function S$s(t, e = 0) {
  return {
    sessionId: t,
    focus: "idle",
    activeId: void 0,
    lastIndex: e
  };
}
function C$_(t, e, n) {
  if (t.sessionId !== e) return S$s(e);
  if (t.focus === "idle") return t;
  const i = bLT(n, t.activeId, t.lastIndex);
  if (i === void 0) return S$s(t.sessionId, t.lastIndex);
  const r = n.indexOf(i);
  return i === t.activeId && r === t.lastIndex ? t : {
    sessionId: t.sessionId,
    focus: "queue",
    activeId: i,
    lastIndex: r
  };
}
function fMc(t) {
  return t.focus === "idle" ? t : S$s(t.sessionId, t.lastIndex);
}
function T$_(t, e, n) {
  return t.focus === "queue" && t.activeId === e && t.lastIndex === n ? t : {
    sessionId: t.sessionId,
    focus: "queue",
    activeId: e,
    lastIndex: n
  };
}
function gMc(t, e, n) {
  switch (e.type) {
    case "queue":
      {
        const i = mMc(e.index, n.length, "first"),
          r = n[i];
        return r === void 0 ? t : T$_(t, r, i);
      }
    case "prompt":
      return fMc(t);
    case "none":
      return t;
    default:
      return e;
  }
}
function yLT(t, e, n, i) {
  return t.sessionId !== e ? {
    type: "stale"
  } : {
    type: "accepted",
    value: i(C$_(t, e, n))
  };
}