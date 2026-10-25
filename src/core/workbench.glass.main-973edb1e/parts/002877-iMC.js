function iMC({
  open: t,
  onOpenChange: e,
  onOpenChangeComplete: n,
  executeCommand: i,
  lookupKeybindingLabel: r,
  availableModels: s,
  sidebarVisible: o,
  sidebarSettings: a,
  onSidebarSettingsChange: l,
  slashCommands: c,
  onSelectSlashCommand: u,
  recentProjects: d,
  onSelectWorkspace: h,
  onOpenLaunchpadFile: p,
  recentCloudTargets: f,
  onSelectCloudTarget: g,
  isEmptyState: _,
  fileScope: b,
  filterMode: y,
  fromSettings: S = !1,
  request: k,
  onRequestApplied: w,
  chatItems: T,
  onSelectChat: I,
  canvasSearchSource: A = Cl_,
  onFilterModeChange: P
}) {
  const {
      workspace: M
    } = ox(),
    N = Qe(Zr),
    {
      fileSearchWorkspace: O,
      fileSectionState: U,
      cloudAgentBcId: j,
      cloudAgentRepoUrls: $
    } = b,
    H = ZDe(),
    W = yb("glass_palette_simplified_tabs", t),
    z = oq(() => ({
      projectsEnabled: H,
      simplifiedTabs: W
    }), [H, W]),
    K = y === "actions",
    G = y === "files",
    Y = y === "agents",
    Q = y === "projects",
    X = y === "settings",
    ee = y === "all",
    te = Y || Q,
    ie = G,
    re = y === "all" ? Fvc : void 0,
    [se, oe] = nUi(""),
    [le, ce] = nUi(!1),
    [ae, de] = nUi(!1),
    [ue, pe] = nUi(0),
    [me, fe] = nUi(0),
    {
      currentStep: be,
      canGoBack: ge,
      push: _e,
      pop: Ee,
      reset: ye
    } = EwC(),
    Te = se.trim(),
    Ce = S ? void 0 : y === "all" || y === "agents" ? y : void 0,
    De = t && Ce !== void 0 && Te.length > 0 && be.render === void 0,
    Re = !0,
    Me = Qe(fC),
    Fe = r1e(() => {
      ce(!1), de(!1), pe(0), fe(0), ye();
    }, [ye]),
    we = r1e(() => {
      oe(""), Fe();
    }, [Fe]);
  DwC({
    open: t,
    filterMode: y,
    onOpen: we,
    onFilterModeChange: Fe
  });
  const $e = r1e(Si => {
      n?.(Si), Si || we();
    }, [n, we]),
    Le = YCC(),
    qe = Xvc([]),
    Ue = Xvc({
      recentFiles: [],
      searchedFiles: [],
      searchedFilesQuery: "",
      isSearching: !1,
      isLoadingRecentFiles: !1,
      hasWorkspaceFolders: !1
    }),
    Pe = r1e(Si => () => {
      Si?.(), e(!1);
    }, [e]),
    Oe = r1e(Si => {
      const Bs = Si.trim(),
        Cr = t && Ce !== void 0 && be.render === void 0 && Te.length === 0 && Bs.length > 0;
      oe(Si), Cr && N.trackEvent("glass.conversation_search.started", {
        indexedConversationSearchEnabled: Re,
        paletteMode: Ce
      });
    }, [N, Re, Ce, be.render, t, Te]),
    Je = Xvc(null);
  Yvc(() => {
    t && Je.current?.focus();
  }, [t]), Yvc(() => {
    const Si = Je.current;
    if (!t || !Si) return;
    const Bs = Si.ownerDocument.activeElement;
    (Bs === null || Bs === Si.ownerDocument.body) && Si.focus();
  }, [t, y]);
  const it = r1e(() => {
    ge && (Ee(), oe(""), Je.current?.focus());
  }, [ge, Ee]);
  Yvc(() => (Me.setContext(Wys.key, !!(t && be.render)), () => {
    Me.setContext(Wys.key, !1);
  }), [Me, t, be.render]);
  const rt = r1e(Si => {
      const Bs = Si.metaKey || Si.ctrlKey || Si.altKey || Si.shiftKey,
        Cr = P ? OwC({
          key: Si.key,
          ctrlKey: Si.ctrlKey,
          metaKey: Si.metaKey,
          altKey: Si.altKey,
          shiftKey: Si.shiftKey,
          isMacintosh: vr,
          searchValue: se,
          targetIsSearchInput: Si.target === Je.current,
          nestedViewOpen: !!be.render,
          isComposing: Si.nativeEvent.isComposing || Si.nativeEvent.keyCode === 229
        }, y, S, z) : void 0;
      if (Cr !== void 0) {
        Si.preventDefault(), Cr !== y && P?.(Cr);
        return;
      }
      const Hr = E8i("actions", z);
      if (Si.key === ">" && se === "" && y !== Hr && !be.render) {
        Si.preventDefault(), P?.(Hr);
        return;
      }
      if (Si.key === "@" && se === "" && y !== "agents" && !S && !be.render) {
        Si.preventDefault(), P?.("agents");
        return;
      }
      if (Si.key === "Backspace" && !Bs && se === "" && y !== "all" && !be.render) {
        Si.preventDefault(), P?.("all");
        return;
      }
      Si.key === "Backspace" && !Bs && se === "" && ge && (Si.preventDefault(), it());
    }, [se, y, S, z, ge, it, P, be.render]),
    Ke = r1e(() => {
      ce(!0), pe(Si => Si + t_c);
    }, []),
    nt = r1e(() => {
      de(!0), fe(Si => Si + t_c);
    }, []),
    ze = r1e(() => e(!1), [e]),
    ct = r1e(() => {
      oe("");
    }, []),
    ht = oq(() => ({
      searchValue: se,
      push: Si => {
        _e(Si), oe("");
      },
      pop: () => {
        Ee(), oe("");
      },
      close: ze,
      clearSearch: ct
    }), [se, _e, Ee, ze, ct]),
    xe = oq(() => s ? s.filter(Si => typeof Si.name == "string" && Si.name.length > 0 && Si.name !== "default" && Si.defaultOn).slice(0, 5).map(Si => {
      const Bs = Si.clientDisplayName ?? Si.name;
      return {
        id: `new-agent-${Si.name}`,
        label: Bs,
        icon: w7l(Si.name, 14),
        modelId: Si.name,
        keywords: [Si.name, Si.clientDisplayName, Si.inputboxShortModelName, "model", "agent", ...VH0(Si.name)].filter(Cr => typeof Cr == "string" && Cr.length > 0)
      };
    }) : [], [s]),
    lt = NPC({
      sidebarSettings: a,
      sidebarVisible: o,
      onSidebarSettingsChange: l
    }),
    He = oq(() => {
      if (!t) return qe.current;
      const Si = XCC(Le, i, Bs => Me.getCommandTitle(Bs.commandId) ?? Bs.title, Bs => Bs.f1When ? Me.contextMatchesRules(Bs.scope, Bs.f1When) : !0);
      return qe.current = Si, Si;
    }, [i, t, Me, Le]),
    Ne = oq(() => He.flatMap(([, Si]) => Si), [He]),
    {
      recents: tt,
      recentIds: ot,
      recordRecent: gt
    } = RwC(Ne),
    pt = r1e((Si, Bs) => () => {
      gt(Si), e(!1), Bs?.();
    }, [gt, e]),
    mt = Te.length > 0,
    bt = oq(() => di_(Te, Re), [Re, Te]),
    {
      results: It,
      resultQuery: Et,
      isPending: Tt,
      localResultsAuthoritative: Gt
    } = Y0C({
      query: Te,
      limit: bt.agents,
      enabled: De && bt.indexedSearchEnabled
    }),
    jt = di_(Et, Re),
    Ft = mt && Te.length > 2,
    Wt = oq(() => Ne.map(Si => ({
      value: Si.commandId,
      keywords: [Si.title, ...Si.keywords]
    })), [Ne]),
    nn = oq(() => new rC(Wt), [Wt]),
    tn = r1e((Si, Bs, Cr) => nn.hasValue(Si) ? nn.score(Si, Bs, Cr) : rC.scoreSingle(Si, Bs, Cr), [nn]),
    {
      flattenedRankedCommandItems: gn,
      recentCloudTargetsForSection: Tn,
      recentProjectsForSection: In,
      scoreSortedGroupedCommands: en,
      workspaceCommandsForSection: wn
    } = A2C({
      getPaletteScore: tn,
      groupedCommands: He,
      isEmptyState: _,
      recentCloudTargets: f,
      recentIds: ot,
      recentProjects: d,
      searchRenderBudget: bt,
      shouldFlattenRankedCommandSections: Ft,
      showFallback: mt,
      trimmedSearchValue: Te
    }),
    fn = pfc(O, {
      open: t,
      query: se,
      cloudAgent: j ? {
        bcId: j,
        repoUrls: $
      } : void 0,
      serviceWorkspace: M
    }),
    xn = kwC(t),
    di = se.trim(),
    Vn = oq(() => di ? qB(di) : void 0, [di]),
    Ti = oq(() => Vn ? owC(xn.recentFiles, Vn) : xn.recentFiles, [xn.recentFiles, Vn]),
    hi = oq(() => Vn ? awC(xn.recentWorkspaces, Vn) : xn.recentWorkspaces, [xn.recentWorkspaces, Vn]);
  t && (Ue.current = fn);
  const {
      recentFiles: Ai,
      searchedFiles: Ci,
      searchedFilesQuery: un,
      isSearching: Ln,
      hasWorkspaceFolders: Jn
    } = t ? fn : Ue.current,
    Pi = U === "hidden",
    Mi = U === "loading" || j !== void 0 && Ln,
    $n = Mi && !O,
    Nn = !Pi && (Ai.length > 0 || !mt && Mi),
    Gn = !Pi && mt && (Ci.length > 0 || Mi || Ln),
    Pn = ee && !mt && Ai.length > Zvc ? Ai.slice(0, Zvc) : Ai,
    An = oq(() => new Set([...Ai, ...Ci].map(Si => `file-${Si.uriString}`)), [Ai, Ci]),
    zn = K2C({
      getPaletteScore: tn,
      searchRenderBudget: bt,
      slashCommands: c,
      trimmedSearchValue: Te
    }),
    kn = WTC(zn),
    Di = E2C({
      canvasSearchSource: A,
      filterMode: y,
      showFallback: mt,
      trimmedSearchValue: Te
    }),
    on = oq(() => new Map(Di.map(Si => [kl_(Si), Si.score])), [Di]),
    {
      agentChats: Xt,
      projectChats: vn
    } = oq(() => WCC(T ?? [], H), [T, H]),
    {
      rankedAgentItems: Hn,
      rankedChatItems: Rn,
      rankedProjectItems: Bn
    } = oq(() => {
      const Si = Y ? jt.agents : Jvc,
        Bs = Q ? jt.agents : e_c,
        Cr = ({
          chats: _o,
          hidden: Li,
          emptyQueryLimit: cr,
          trustLocalIndex: ar
        }) => GCC({
          chats: _o,
          conversationSearchResults: It,
          getPaletteScore: tn,
          limit: Li ? 0 : Et ? jt.agents : cr,
          localResultsAuthoritative: ar,
          search: Et
        }),
        Hr = Cr({
          chats: vn,
          hidden: Y && !W,
          emptyQueryLimit: ae ? Bs + me : jt.agents,
          trustLocalIndex: !1
        }),
        Us = Cr({
          chats: Xt,
          hidden: Q,
          emptyQueryLimit: le ? Si + ue : jt.agents,
          trustLocalIndex: Gt
        });
      return {
        rankedAgentItems: Us,
        rankedChatItems: [...Hr, ...Us],
        rankedProjectItems: Hr
      };
    }, [Xt, jt.agents, Et, It, ue, me, tn, Y, Q, Gt, vn, le, ae, W]),
    Hi = oq(() => ui_(Et), [Et]),
    vi = oq(() => {
      const Si = new Map();
      if (Hi.length === 0) return Si;
      for (const Bs of Rn) Bs.titleHighlights === void 0 && Si.set(R8i(Bs.chat), $wC(Bs.title ?? Bs.chat.name, Hi));
      return Si;
    }, [Hi, Rn]),
    nr = FPC({
      agentsSearchValue: Et,
      analyticsService: N,
      conversationSearchEnabled: Re,
      conversationSearchPaletteMode: Ce,
      localResultsAuthoritative: Gt,
      onOpenChange: e,
      onSelectChat: I
    }),
    $i = oq(() => new Map(Rn.map(Si => [R8i(Si.chat), Si.score])), [Rn]),
    mi = r1e((Si, Bs, Cr) => {
      if (An.has(Si)) return 1;
      const Hr = $i.get(Si);
      if (Hr !== void 0) return Hr;
      const Us = on.get(Si);
      if (Us !== void 0) return Us;
      let _o = tn(Si, Bs, Cr);
      return _o > 0 && ot.has(Si) && (_o = Math.min(1, _o + .1)), _o;
    }, [on, $i, An, tn, ot]),
    _r = oq(() => Hi_(Xt), [Xt]),
    rs = oq(() => Hi_(vn), [vn]),
    As = !te && !mt && tt.length > 0,
    Wr = !te && Ft && gn.length > 0,
    Ji = Tn.length > 0 || In.length > 0,
    gs = !te && (wn.length > 0 || !K && Ji),
    zs = !te && !K && xe.length > 0,
    Jr = !te && !K && lt.length > 0,
    mo = !te && !K && !!c && zn.length > 0 && !!u,
    ml = ee && mt && Di.length > 0,
    Pa = !S && !K && !Q && (Y || mt || ee) && Hn.length > 0 && !!I,
    Or = H && !S && !K && (!Y || W) && (Q || Y || mt || ee) && Bn.length > 0 && !!I,
    go = jt.agents,
    $s = Y ? go : Jvc,
    ha = Q ? go : e_c,
    Jo = $s + ue,
    Ol = ha + me,
    Zs = !Et && _r > Jo,
    io = !Et && rs > Ol,
    Yo = Zs && (re === void 0 || re > $s),
    nc = io && (re === void 0 || re > ha),
    wo = Et ? Hn : Hn.slice(0, Jo),
    bl = i3e(wo, re),
    hl = Et ? Bn : Bn.slice(0, Ol),
    Fi = i3e(hl, re),
    Kn = i3e(zn, re),
    dr = oq(() => !mt || Te.length < 2 ? HFn : VwC(Te, {
      commands: Ne.map(Si => ({
        title: Si.title,
        keywords: Si.keywords
      })),
      models: xe.map(Si => Si.label),
      skills: zn.map(Si => Si.name),
      agents: Hn.flatMap($i_),
      projects: Bn.flatMap($i_),
      canvases: Di.map(Si => Si.name),
      files: [...Ai.map(Si => Si.label), ...Ci.map(Si => Si.label)]
    }, {
      projectsAboveAgents: W
    }), [mt, Te, Ne, xe, zn, Hn, Bn, Di, Ai, Ci, W]),
    Gr = jn_(dr, Tt);
  eMC(() => {
    if (!(!t || k === void 0)) {
      switch (we(), k.kind) {
        case "keybinding-help":
          _e(XPC());
          break;
        case "feature-flags":
          _e(p2C());
          break;
        case "dynamic-configs":
          _e(m2C());
          break;
        case "experiments":
          _e(f2C());
          break;
        case "theme-selection":
          _e(_2C(k.slot, k.onPicked));
          break;
        case "theme-management":
          _e(Ja_());
          break;
        case "backend-selection":
          _e(s2C());
          break;
        case "limit-hit-stage-selection":
          _e(c2C());
          break;
        case "workspace-tasks":
          _e(tMC());
          break;
        default:
          return k;
      }
      w?.();
    }
  }, [w, t, _e, k, we]);
  const es = () => {
    if (be.render) return be.render(ht);
    if (X) return t ? hy(Ra_, {
      onClosePalette: ze,
      searchValue: se
    }) : null;
    const Si = i3e(wn, re),
      Bs = re === void 0 ? void 0 : Math.max(0, re - Si.length),
      Cr = i3e(Tn, Bs),
      Hr = Bs === void 0 ? void 0 : Math.max(0, Bs - Cr.length),
      Us = i3e(In, Hr),
      _o = (eo, Vl) => {
        const Ms = Vl?.value ?? eo.commandId;
        return hy(zr_, {
          extraKeywords: Vl?.extraKeywords,
          item: eo,
          kbLabel: r?.(eo.commandId),
          onRun: pt,
          value: Ms
        }, Vl?.itemKey ?? Ms);
      },
      Li = () => hy(Rp.Section, {
        disabled: !As,
        heading: "Actions",
        children: As ? i3e(tt, re).map(eo => _o(eo, {
          value: `recent-${eo.commandId}`,
          extraKeywords: Tl_
        })) : null
      }),
      cr = () => hy(Rp.Section, {
        disabled: !Wr,
        heading: K ? "Results" : "Actions",
        children: Wr ? i3e(gn, re).map(eo => _o(eo, {
          itemKey: `flattened-${eo.commandId}`
        })) : null
      }),
      ar = () => en.map(([eo, Vl]) => {
        const Ms = Ft && !Zi_(eo),
          da = mt ? Vl : Vl.filter(yc => !ot.has(yc.commandId)),
          fl = i3e(da, re),
          ya = Ms || fl.length === 0;
        return hy(Rp.Section, {
          disabled: ya,
          heading: eo,
          children: ya ? null : fl.map(yc => _o(yc))
        }, eo);
      }),
      Ki = () => TEe(Rp.Section, {
        disabled: !gs,
        heading: "Workspace",
        children: [Si.map(eo => _o(eo)), !K && TEe(Qdt, {
          children: [Cr.map(eo => hy(Vr_, {
            isEmptyState: _ ?? !1,
            onSelectCloudTarget: g,
            target: eo,
            withClose: Pe
          }, zG(eo))), Us.map(eo => hy(Kr_, {
            isEmptyState: _ ?? !1,
            onSelectWorkspace: h,
            project: eo,
            withClose: Pe
          }, eo.id))]
        })]
      }),
      _s = () => hy(Rp.Section, {
        disabled: !zs,
        heading: "New Agent with Model",
        children: zs ? i3e(xe, re).map(eo => hy(Yr_, {
          executeCommand: i,
          model: eo,
          withClose: Pe
        }, eo.id)) : null
      }),
      Hs = () => hy(Rp.Section, {
        disabled: !Jr,
        heading: "Customize Sidebar",
        children: Jr ? i3e(lt, re).map(eo => hy(Xr_, {
          cmd: eo,
          withClose: Pe
        }, eo.id)) : null
      }),
      Is = () => hy(Rp.Section, {
        disabled: !mo,
        heading: "Skills",
        children: mo ? Kn.map(eo => hy(Qr_, {
          cmd: eo,
          detail: kn.get(eo.id),
          onSelectSlashCommand: u,
          withClose: Pe
        }, eo.id)) : null
      }),
      Ls = eo => !S && (ee || Y) && be.render === void 0 ? hy(TCC, {
        chatItems: T,
        emptyWhenNoItems: eo,
        fileScope: b,
        open: t,
        query: se,
        recentProjects: d,
        withClose: Pe
      }) : eo ?? null,
      xa = (eo, Vl) => {
        const Ms = R8i(eo.chat);
        return hy(Qi_, {
          fallbackTitleHighlights: vi.get(Ms),
          item: eo,
          onSelectChat: nr,
          resultIndex: Vl,
          search: Et
        }, Ms);
      },
      pa = eo => hy(Rp.Item, {
        keywords: ["more", eo, "see", "all"],
        leading: hy("span", {
          "aria-hidden": "true"
        }),
        onSelect: eo === "agents" ? Ke : nt,
        value: `show-more-${eo}`,
        children: hy(Jt, {
          color: "tertiary",
          size: "md",
          children: "More"
        })
      }),
      yl = (eo = "Projects") => H ? Or && Q && !Et ? hy(ji_, {
        isConversationSearchPending: !1,
        renderChatItem: xa,
        showMoreRow: nc ? pa("projects") : null,
        visibleChatItems: Fi
      }) : TEe(Rp.Section, {
        disabled: !Or,
        heading: eo,
        children: [Or ? Fi.map(xa) : null, Or && nc ? pa("projects") : null]
      }) : null,
      fr = (eo = "Agents") => Pa && Y && !Et ? hy(ji_, {
        isConversationSearchPending: Tt,
        renderChatItem: xa,
        showMoreRow: Yo ? pa("agents") : null,
        visibleChatItems: bl
      }) : TEe(Rp.Section, {
        disabled: !Pa && !Tt,
        heading: eo,
        isLoading: Tt,
        children: [Pa ? bl.map(xa) : null, Pa && Yo ? pa("agents") : null]
      }),
      Qa = () => hy(Rp.Section, {
        disabled: !ml,
        heading: "Canvas",
        isLoading: A.status === "loading",
        children: A.status === "ready" ? Di.map(eo => hy(Rp.Item, {
          keywords: [eo.name, "canvas", "open"],
          leading: hy($t, {
            name: "brush",
            size: "base"
          }),
          onSelect: () => {
            if (A.status !== "ready") return;
            const Vl = A.open;
            e(!1), Vl(eo.id);
          },
          trailing: hy(Ifc, {
            lastUpdatedAt: eo.lastUpdatedAt
          }),
          value: kl_(eo),
          children: hy("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
            children: hy(Jt, {
              size: "md",
              truncate: !0,
              children: eo.name
            })
          })
        }, eo.id)) : null
      }),
      mc = ({
        heading: eo,
        items: Vl,
        isLoading: Ms,
        showWorkspaceLoadingMessage: da,
        disabled: fl
      }) => {
        const ya = i3e(Vl, re);
        return hy(Rp.Section, {
          disabled: fl ?? !1,
          heading: eo,
          isLoading: Ms,
          children: K || fl ? null : da && Vl.length === 0 ? hy("div", {
            className: "glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e",
            children: hy(Jt, {
              color: "tertiary",
              size: "sm",
              children: "Loading workspace..."
            })
          }) : ya.map(yc => hy(tr_, {
            executeCommand: i,
            file: yc,
            withClose: Pe
          }, yc.uriString))
        });
      },
      Fc = () => mc({
        heading: "Files",
        items: Pn,
        isLoading: !mt && Mi,
        showWorkspaceLoadingMessage: !mt && $n,
        disabled: !Nn
      }),
      ac = () => mc({
        heading: ie ? Nn ? "More" : "Results" : "Files",
        items: Ci,
        isLoading: !K && (Mi || Ln),
        showWorkspaceLoadingMessage: $n,
        disabled: !Gn
      }),
      Bu = () => hy(Rp.Section, {
        heading: "Files",
        children: Ti.map(eo => hy(Rp.Item, {
          keywords: eo.keywords,
          leading: hy(I4, {
            name: eo.label,
            size: "lg"
          }),
          onSelect: Pe(() => {
            if (p) {
              p(eo);
              return;
            }
            i("glass.openFileInStableTab", {
              uri: st.parse(eo.uriString)
            });
          }),
          trailing: eo.workspaceProject ? hy(Jt, {
            color: "tertiary",
            size: "sm",
            children: eo.workspaceProject.name
          }) : void 0,
          value: `launchpad-file-${eo.uriString}`,
          children: hy(Dfc, {
            label: eo.label,
            path: eo.description
          })
        }, eo.uriString))
      }),
      Qd = () => hy(Rp.Section, {
        heading: "Workspaces",
        children: hi.map(eo => hy(Rp.Item, {
          keywords: [eo.name, "workspace", "project", "open", "switch"],
          leading: hy($t, {
            name: "folder",
            size: "base"
          }),
          onSelect: Pe(() => h?.(eo)),
          value: `recent-workspace-${eo.id}`,
          children: eo.name
        }, eo.id))
      }),
      dd = () => ee ? hy(Ra_, {
        onClosePalette: ze,
        presentation: "section",
        resultLimit: re,
        searchValue: se
      }) : null;
    if (ie) {
      const eo = hy(xPt, {
        body: "Open a workspace to get started",
        title: "No Searchable Files"
      });
      if (Pi) return eo;
      if (!Jn && !$n) return Ti.length === 0 && hi.length === 0 ? eo : TEe(Qdt, {
        children: [Ti.length > 0 ? Bu() : null, hi.length > 0 ? Qd() : null]
      });
      const Vl = t && !Mi && !Ln && Ai.length === 0 && Ci.length === 0,
        Ms = r?.(q6i);
      return TEe(Qdt, {
        children: [hy(Rp.Section, {
          disabled: !Vl,
          forceMount: !0,
          heading: "Suggested",
          children: Vl ? hy(Rp.Item, {
            keywords: ["browse", "files", "open", se.trim()],
            leading: hy($t, {
              name: "file",
              size: "base"
            }),
            onSelect: Pe(() => i(q6i)),
            trailing: Ms ? hy(Rp.Shortcut, {
              children: Ms
            }) : void 0,
            value: "suggested-browse-files",
            children: "Browse Files"
          }) : null
        }), mt ? TEe(Qdt, {
          children: [Nn ? Fc() : null, Gn ? ac() : null]
        }) : Nn ? Fc() : null]
      });
    }
    if (Q) {
      const eo = Bn.length > 0;
      return TEe(Qdt, {
        children: [eo ? null : mt ? hy(Pce, {}) : hy(xPt, {
          body: "Create a new project to get started",
          cta: Ne.some(Vl => Vl.commandId === Qvc) ? {
            label: "New Project",
            onClick: Pe(() => i(Qvc))
          } : void 0,
          title: "No Projects Yet"
        }), Or ? yl("Results") : null]
      });
    }
    if (Y) {
      const Vl = Hn.length > 0 ? null : mt ? hy(Pce, {}) : hy(xPt, {
        body: W ? "Create a new chat to get started" : "Create a new agent to get started",
        cta: {
          label: W ? "New Chat" : "New Agent",
          onClick: Pe(() => i(wl_))
        },
        title: W ? "No Chats Yet" : "No Agents Yet"
      });
      return TEe(Qdt, {
        children: [Ls(Vl), Or ? yl() : null, Pa ? fr(Or ? "Agents" : "Results") : null]
      });
    }
    const wd = eo => {
        switch (eo) {
          case "flattened-commands":
            return TEe(Qdt, {
              children: [cr(), ar()]
            });
          case "workspace":
            return Ki();
          case "models":
            return _s();
          case "sidebar":
            return Hs();
          case "skills":
            return Is();
          case "projects":
            return yl();
          case "agents":
            return fr();
          case "canvases":
            return Qa();
          case "recent-files":
            return G || Pi ? null : Nn ? Fc() : null;
          case "searched-files":
            return G || Pi ? null : mt && Gn ? ac() : null;
          default:
            return eo;
        }
      },
      Zd = eo => {
        switch (eo) {
          case "recent-projects":
            return yl();
          case "recent-agents":
            return fr();
          case "recent":
            return Li();
          case "settings":
            return dd();
          default:
            return wd(eo);
        }
      },
      $h = mt ? ["recent", ...Gr, "settings"] : ["recent-projects", "recent-agents", "recent-files", "recent", "flattened-commands", "workspace", "models", "sidebar", "skills", "settings"];
    return TEe(Qdt, {
      children: [mt ? hy(Pce, {}) : hy(xPt, {
        body: "Type to search actions",
        title: "No Recent Actions Yet"
      }), Ls(), G ? mt ? TEe(Qdt, {
        children: [Nn ? Fc() : null, Gn ? ac() : null]
      }) : Nn ? Fc() : null : null, $h.map(eo => hy(JPC, {
        children: Zd(eo)
      }, eo))]
    });
  };
  return TEe(Rp.Dialog, {
    contentStyle: Ttn.content,
    title: be.title,
    filter: mi,
    onKeyDown: rt,
    onOpenChange: e,
    onOpenChangeComplete: $e,
    onSearchChange: Oe,
    open: t,
    search: se,
    surfaceStyle: [Ttn.surface, Ttn.elevation],
    style: be.dimensions?.width === void 0 && be.dimensions?.maxWidth === void 0 ? void 0 : {
      width: be.dimensions?.width,
      maxWidth: be.dimensions?.maxWidth ?? be.dimensions?.width
    },
    children: [t && G && !ge ? hy(nMC, {}) : null, hy(Rp.Header, {
      toolbar: !be.render && P ? hy(RCC, {
        arrowKeysChangeFilter: se === "",
        filterMode: y,
        fromSettings: S,
        onFilterModeChange: P,
        projectsEnabled: H,
        simplifiedTabs: W
      }) : null,
      children: hy(Rp.Input, {
        leading: ge ? hy(QwC, {
          onClick: it
        }) : void 0,
        placeholder: be.placeholder ?? tTC({
          isProjectsOnly: Q,
          isAgentsOnly: Y,
          isFilesOnly: G,
          isActionsOnly: K,
          isSettingsOnly: X,
          simplifiedTabs: W
        }),
        ref: Je
      })
    }), hy(Rp.List, {
      "data-file-results-query": un,
      maxHeight: be.dimensions?.listMaxHeight,
      children: es()
    }), hy(jTC, {})]
  });
}
var wl_,
  Qvc,
  Cl_,
  Zvc,
  Jvc,
  e_c,
  Tl_,
  t_c,
  rMC = L({
    "glass-palette.react.js"() {
      "use strict";

      E(), Rt(), vJ(), Ri(), Sn(), Ss(), Av(), Bm(), k1(), X0C(), pu(), $n_(), E5s(), wwC(), xwC(), MwC(), NwC(), IL(), Yn(), r6(), ax(), wPt(), hDe(), C7l(), P5s(), KwC(), JwC(), ECC(), Pi_(), DCC(), D5s(), jCC(), Wi_(), KCC(), er_(), nr_(), nTC(), Zr_(), u2C(), g2C(), k2C(), I2C(), z2C(), J2C(), LPC(), BPC(), EFs(), QPC(), t4n(), wl_ = "glass.newAgent", Qvc = "glass.createProject", Cl_ = {
        status: "unavailable"
      }, Zvc = 5, Jvc = 5, e_c = 5, Tl_ = ["recent"], t_c = 100;
    }
  });
import { c as El_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as sMC, useLayoutEffect as oMC, useRef as Il_, useState as aMC, createElement as lMC } from "./react-runtime/react/esm-index-production.js";
import { jsx as FPt, jsxs as cMC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xl_({
  index: t,
  length: e
}) {
  return (t + e) % e;
}
function Al_(t) {
  return `recent-agent-${t}`;
}
function Rl_(t) {
  return t.closest(Nl_) !== null || t.closest(Ll_) !== null;
}
function uMC(t) {
  return t instanceof Ut.Node;
}
function Pl_(t) {
  return t instanceof Ut.Element;
}
function dMC(t, e) {
  const n = t.composedPath();
  for (const r of n) if (uMC(r) && (e?.contains(r) || Pl_(r) && Rl_(r))) return !0;
  const i = t.target;
  return Pl_(i) ? !!(e?.contains(i) || Rl_(i)) : !1;
}
function Ml_({
  highlightedIndex: t,
  itemCount: e
}) {
  if (t !== void 0 && e !== 0) return Math.min(t, e - 1);
}
function hMC(t) {
  const e = El_(9),
    {
      chat: n,
      index: i,
      onSelectIndex: r
    } = t;
  let s;
  e[0] !== i || e[1] !== r ? (s = () => {
    r(i);
  }, e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n || e[4] !== o ? (a = c => lMC(Rp.Item, {
    [n_c]: "",
    disablePointerHighlight: !0,
    key: n.id,
    leading: FPt(qi_, {
      chat: n
    }),
    onMouseDown: o,
    onSelect: o,
    ref: c?.setNodeRef,
    trailing: FPt(Ifc, {
      lastUpdatedAt: n.lastUpdatedAt
    }),
    value: Al_(n.id),
    ...c?.listeners,
    ...c?.sourceProps
  }, n.name), e[3] = n, e[4] = o, e[5] = a) : a = e[5];
  let l;
  return e[6] !== n.id || e[7] !== a ? (l = FPt(n8l, {
    agentId: n.id,
    children: a
  }), e[6] = n.id, e[7] = a, e[8] = l) : l = e[8], l;
}
function Dl_({
  chatItems: t,
  selectedChatId: e,
  currentIndex: n,
  direction: i
}) {
  if (t.length === 0) return;
  if (n !== void 0) return xl_({
    index: n + i,
    length: t.length
  });
  const r = e === void 0 ? -1 : t.findIndex(s => s.id === e);
  return r !== -1 ? xl_({
    index: r + i,
    length: t.length
  }) : i === 1 ? 0 : t.length - 1;
}
function pMC(t) {
  const e = El_(58),
    {
      open: n,
      chatItems: i,
      selectedChatId: r,
      onSelectChat: s,
      initialDirection: o,
      requestKey: a,
      onClose: l
    } = t;
  let c;
  e[0] !== i ? (c = i.filter(mMC).slice(0, 10), e[0] = i, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    index: void 0,
    handledRequestKey: void 0
  }, e[2] = d) : d = e[2];
  const [h, p] = aMC(d),
    f = jo(u),
    g = jo(r),
    _ = jo(l),
    b = jo(s),
    y = Il_(!1),
    S = Il_(null);
  let k, w;
  e[3] !== n ? (k = () => {
    n && (y.current = !1);
  }, w = [n], e[3] = n, e[4] = k, e[5] = w) : (k = e[4], w = e[5]), oMC(k, w);
  let T;
  if (e[6] !== h || e[7] !== o || e[8] !== n || e[9] !== a || e[10] !== r || e[11] !== u) {
    const ce = n && a !== void 0 && o !== void 0 && h.handledRequestKey !== a ? Dl_({
      chatItems: u,
      selectedChatId: r,
      currentIndex: void 0,
      direction: o
    }) : h.index;
    T = Ml_({
      highlightedIndex: n ? ce : void 0,
      itemCount: u.length
    }), e[6] = h, e[7] = o, e[8] = n, e[9] = a, e[10] = r, e[11] = u, e[12] = T;
  } else T = e[12];
  const I = T,
    A = jo(I);
  let P;
  e[13] !== _ || e[14] !== b ? (P = ce => y.current ? !1 : (y.current = !0, _.current(), ce !== void 0 && b.current?.(ce), !0), e[13] = _, e[14] = b, e[15] = P) : P = e[15];
  const M = P;
  let N;
  e[16] !== M || e[17] !== A || e[18] !== f ? (N = () => {
    const ce = Ml_({
        highlightedIndex: A.current,
        itemCount: f.current.length
      }),
      ae = ce === void 0 ? void 0 : f.current[ce];
    M(ae?.id);
  }, e[16] = M, e[17] = A, e[18] = f, e[19] = N) : N = e[19];
  const O = N;
  let U;
  e[20] !== M ? (U = () => {
    M();
  }, e[20] = M, e[21] = U) : U = e[21];
  const j = U;
  let $;
  e[22] !== A || e[23] !== a || e[24] !== g || e[25] !== f ? ($ = ce => {
    p({
      index: Dl_({
        chatItems: f.current,
        selectedChatId: g.current,
        currentIndex: A.current,
        direction: ce
      }),
      handledRequestKey: a
    });
  }, e[22] = A, e[23] = a, e[24] = g, e[25] = f, e[26] = $) : $ = e[26];
  const H = $;
  let W, z;
  e[27] !== H || e[28] !== j || e[29] !== O || e[30] !== n ? (W = () => {
    if (!n) return;
    const ce = pe => {
        if (pe.key === "Escape") {
          pe.preventDefault(), pe.stopPropagation(), j();
          return;
        }
        if (pe.key === "Enter") {
          pe.preventDefault(), pe.stopPropagation(), O();
          return;
        }
        pe.key !== "Tab" || !pe.ctrlKey && !pe.metaKey || (pe.preventDefault(), pe.stopPropagation(), H(pe.shiftKey ? -1 : 1));
      },
      ae = pe => {
        if ((pe.key === "Control" || pe.key === "Meta") && !pe.ctrlKey && !pe.metaKey) {
          O();
          return;
        }
      },
      de = () => {
        j();
      },
      ue = pe => {
        dMC(pe, S.current) || j();
      };
    return Ut.addEventListener("keydown", ce, !0), Ut.addEventListener("keyup", ae, !0), Ut.addEventListener("blur", de), Ut.addEventListener("mousedown", ue, !0), () => {
      Ut.removeEventListener("keydown", ce, !0), Ut.removeEventListener("keyup", ae, !0), Ut.removeEventListener("blur", de), Ut.removeEventListener("mousedown", ue, !0);
    };
  }, z = [H, j, O, n], e[27] = H, e[28] = j, e[29] = O, e[30] = n, e[31] = W, e[32] = z) : (W = e[31], z = e[32]), sMC(W, z);
  let K;
  e[33] !== j ? (K = ce => {
    ce || j();
  }, e[33] = j, e[34] = K) : K = e[34];
  const G = K;
  let Y;
  e[35] !== u || e[36] !== I ? (Y = I === void 0 ? void 0 : Al_(u[I].id), e[35] = u, e[36] = I, e[37] = Y) : Y = e[37];
  const Q = Y;
  let X;
  e[38] !== M || e[39] !== A || e[40] !== a || e[41] !== f ? (X = ce => {
    if (y.current) return;
    const ae = f.current[ce];
    p({
      index: ce,
      handledRequestKey: a
    }), A.current = ce, M(ae?.id);
  }, e[38] = M, e[39] = A, e[40] = a, e[41] = f, e[42] = X) : X = e[42];
  const ee = X;
  let te;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (te = [Ttn.content, Ttn.elevation], e[43] = te) : te = e[43];
  let ie;
  e[44] === Symbol.for("react.memo_cache_sentinel") ? (ie = [Ttn.surface, Ol_.popupOverflow], e[44] = ie) : ie = e[44];
  let re;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (re = FPt(Rp.Empty, {
    children: "No recent agents"
  }), e[45] = re) : re = e[45];
  let se;
  if (e[46] !== ee || e[47] !== u) {
    let ce;
    e[49] !== ee ? (ce = (ae, de) => FPt(hMC, {
      chat: ae,
      index: de,
      onSelectIndex: ee
    }, ae.id), e[49] = ee, e[50] = ce) : ce = e[50], se = u.map(ce), e[46] = ee, e[47] = u, e[48] = se;
  } else se = e[48];
  let oe;
  e[51] !== se ? (oe = FPt("div", {
    "data-glass-recent-agent-switcher-root": "",
    ref: S,
    children: cMC(Rp.List, {
      maxHeight: 480,
      children: [re, FPt(Rp.Section, {
        children: se
      })]
    })
  }), e[51] = se, e[52] = oe) : oe = e[52];
  let le;
  return e[53] !== G || e[54] !== Q || e[55] !== n || e[56] !== oe ? (le = FPt(Rp.Dialog, {
    contentStyle: te,
    modal: !1,
    onOpenChange: G,
    open: n,
    shouldFilter: !1,
    surfaceStyle: ie,
    title: "Recent agents switcher",
    value: Q,
    children: oe
  }), e[53] = G, e[54] = Q, e[55] = n, e[56] = oe, e[57] = le) : le = e[57], le;
}
function mMC(t) {
  return !A5s(t);
}
var Nl_,
  n_c,
  Ll_,
  Ol_,
  fMC = L({
    "glass-recent-agent-switcher.react.js"() {
      "use strict";

      E(), Rt(), Ns(), JOi(), wPt(), Pi_(), D5s(), zi_(), Nl_ = "[data-glass-recent-agent-switcher-root]", n_c = "data-glass-recent-agent-switcher-item", Ll_ = `[${n_c}]`, Ol_ = {
        popupOverflow: {
          kXHlph: "glass-1plvlek",
          kORKVm: "glass-ryxfnj",
          $$css: !0
        }
      };
    }
  });
import { c as Fl_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as gMC, useId as vMC } from "./react-runtime/react/esm-index-production.js";
import { jsx as r3e, jsxs as Bl_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _MC(t) {
  return t.replace(/([a-z\d])([A-Z])/g, "$1 $2").split(/\s+/).map(n => n.length === 0 ? n : n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()).join(" ");
}