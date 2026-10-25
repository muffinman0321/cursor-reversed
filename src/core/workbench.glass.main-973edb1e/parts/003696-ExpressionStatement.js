e[369] !== Eue ? (jre = {
    enabled: Eue
  }, e[369] = Eue, e[370] = jre) : jre = e[370], du("splitTileHorizontalRequested", Oq, jre);
  const Iue = Et === "agent" || Et === "loading" || Et === "empty-state";
  let e4;
  e[371] !== Iue ? (e4 = {
    enabled: Iue
  }, e[371] = Iue, e[372] = e4) : e4 = e[372], du("splitTileVerticalRequested", PK, e4);
  let $re, Vee;
  e[373] !== Hs || e[374] !== _o || e[375] !== qR ? ($re = () => (qR.setContext(Tct.key, _o), qR.setContext(QDi.key, Hs), () => {
    qR.deleteContext(Tct.key), qR.deleteContext(QDi.key);
  }), Vee = [Hs, _o, qR], e[373] = Hs, e[374] = _o, e[375] = qR, e[376] = $re, e[377] = Vee) : ($re = e[376], Vee = e[377]), uOI($re, Vee);
  let xue;
  e[378] !== Ki || e[379] !== Hn || e[380] !== Et || e[381] !== ee || e[382] !== Si ? (xue = Si !== null && gOI({
    isTilesetModeActive: Hn,
    panelViewMode: Et,
    skipPersistAdopt: ee,
    hasStandaloneTilesetManager: !Hn && !Ki
  }), e[378] = Ki, e[379] = Hn, e[380] = Et, e[381] = ee, e[382] = Si, e[383] = xue) : xue = e[383];
  const Hre = xue;
  let Wre;
  e[384] !== O || e[385] !== s ? (Wre = (Dl, Wh) => {
    const Um = O.getAgentHeader(Dl),
      T1 = {
        preserveEditorPanelVisibility: !0,
        skipAgentVisit: Wh?.recordAgentVisit !== !0,
        markAgentReadOnOpen: !0
      };
    if (!Um) {
      s(Dl, T1);
      return;
    }
    s(Dl, {
      ...T1,
      resetSelectedSubagent: !1
    });
  }, e[384] = O, e[385] = s, e[386] = Wre) : Wre = e[386];
  const NK = Wre;
  let IQ;
  e[387] !== NK || e[388] !== fc || e[389] !== _ ? (IQ = Dl => {
    _?.focusAgentTile(Dl), NK(Dl, {
      recordAgentVisit: !0
    }), fc();
  }, e[387] = NK, e[388] = fc, e[389] = _, e[390] = IQ) : IQ = e[390];
  const ej = IQ;
  let Gre;
  e[391] !== fc || e[392] !== ej || e[393] !== Si ? (Gre = () => {
    const Dl = Si ? xon(Si) : void 0;
    if (Dl !== void 0) {
      ej(Dl);
      return;
    }
    fc();
  }, e[391] = fc, e[392] = ej, e[393] = Si, e[394] = Gre) : Gre = e[394];
  const Aue = Gre;
  let Rue;
  e[395] !== Hn ? (Rue = {
    enabled: Hn
  }, e[395] = Hn, e[396] = Rue) : Rue = e[396], du("tileFullscreenRequested", Aue, Rue);
  const xQ = r$s(!S.editorPanelVisible);
  let Wfe;
  e[397] !== xe || e[398] !== xQ || e[399] !== Hn || e[400] !== S.editorPanelDisallowed || e[401] !== S.editorPanelVisible || e[402] !== $h || e[403] !== Et || e[404] !== ge ? (Wfe = Hsx({
    panelViewMode: Et,
    isTilesetModeActive: Hn,
    editorPanelVisible: S.editorPanelVisible,
    editorPanelDisallowed: S.editorPanelDisallowed,
    displayedConversationAgentReference: $h,
    agentId: ge,
    workspace: xe,
    handoff: xQ
  }), e[397] = xe, e[398] = xQ, e[399] = Hn, e[400] = S.editorPanelDisallowed, e[401] = S.editorPanelVisible, e[402] = $h, e[403] = Et, e[404] = ge, e[405] = Wfe) : Wfe = e[405];
  const C9 = Wfe,
    Pue = Hn || on || Ki || Et === "main-bot";
  let AQ;
  e[406] !== Ea || e[407] !== Nf || e[408] !== gm || e[409] !== Pue || e[410] !== l || e[411] !== ge || e[412] !== n ? (AQ = iE(Osx, {
    enabled: Pue,
    onArchiveAgent: Ea,
    onMarkAgentRead: Nf,
    onSearchClick: l,
    onSelectAgent: gm,
    selectedAgentId: ge,
    sidebarSettings: n
  }), e[406] = Ea, e[407] = Nf, e[408] = gm, e[409] = Pue, e[410] = l, e[411] = ge, e[412] = n, e[413] = AQ) : AQ = e[413];
  const IH = AQ,
    Sh = _e?.header,
    v0 = _o ? _e : void 0;
  let Aa;
  e[414] !== te || e[415] !== fc || e[416] !== II || e[417] !== b3 || e[418] !== Hn || e[419] !== MK || e[420] !== Et || e[421] !== Vl || e[422] !== ar || e[423] !== Sh || e[424] !== v0 ? (Aa = iE(lax, {
    agentHeader: Sh,
    agentMenuItems: MK,
    agentMenuOpen: b3,
    agentWorkspace: Vl,
    analyticsService: te,
    isTilesetModeActive: Hn,
    onAgentMenuOpenChange: v6,
    onEnterEditorPanelFullscreen: fc,
    onShowEditorPanel: II,
    panelViewMode: Et,
    projectAgentReference: v0,
    showOpenEditorWindowCta: ar
  }), e[414] = te, e[415] = fc, e[416] = II, e[417] = b3, e[418] = Hn, e[419] = MK, e[420] = Et, e[421] = Vl, e[422] = ar, e[423] = Sh, e[424] = v0, e[425] = Aa) : Aa = e[425];
  const vm = Aa;
  let ng;
  e: {
    if (Hn || Ki || !QF || Vn === void 0) {
      ng = null;
      break e;
    }
    const Dl = Vn;
    let Wh;
    e[426] !== Dl || e[427] !== Dn ? (Wh = sUe => Dn(Dl, sUe), e[426] = Dl, e[427] = Dn, e[428] = Wh) : Wh = e[428];
    let Um;
    e[429] !== ns || e[430] !== Dl.id ? (Um = () => ns(Dl.id), e[429] = ns, e[430] = Dl.id, e[431] = Um) : Um = e[431];
    let T1;
    e[432] !== Dl.id || e[433] !== or ? (T1 = or(Dl.id), e[432] = Dl.id, e[433] = or, e[434] = T1) : T1 = e[434];
    let E9;
    e[435] !== _e || e[436] !== Dl || e[437] !== s || e[438] !== Wh || e[439] !== Um || e[440] !== T1 ? (E9 = iE("div", {
      className: "glass-78zum5 glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-193iq5w glass-6s0dn4 glass-1jnr06f",
      children: iE(fru, {
        activeAgentReference: _e,
        header: Dl,
        isActive: !0,
        onRename: Wh,
        onRenameRequestHandled: Um,
        onSelectAgent: s,
        renameRequested: T1
      })
    }), e[435] = _e, e[436] = Dl, e[437] = s, e[438] = Wh, e[439] = Um, e[440] = T1, e[441] = E9) : E9 = e[441], ng = E9;
  }
  const ty = ng;
  let YA;
  e[442] !== nt ? (YA = nt.visibleSurface === "chat_title" ? tan(Qsu, {
    children: [iE(Zz_, {
      notifyShown: nt.notifyShown,
      surface: "chat_title"
    }), iE(w$s, {
      "aria-label": "Cloud agent environment setup",
      content: iE(dWi, {
        actionDisabled: nt.tooltipActionDisabled,
        actionLabel: nt.tooltipActionLabel,
        body: nt.tooltipBody,
        onAction: () => nt.onClickSetup("chat_title"),
        title: nt.tooltipTitle
      }),
      placement: "bottom-start",
      children: iE(box, {
        disabled: nt.tooltipActionDisabled,
        label: nt.label,
        onClick: () => nt.onClickSetup("chat_title")
      })
    })]
  }) : null, e[442] = nt, e[443] = YA) : YA = e[443];
  const Y2 = YA;
  let XA;
  e[444] !== Y2 || e[445] !== _o || e[446] !== vm ? (XA = Y2 === null || _o ? vm : tan(Qsu, {
    children: [Y2, vm]
  }), e[444] = Y2, e[445] = _o, e[446] = vm, e[447] = XA) : XA = e[447];
  const T_ = XA,
    qP = vax(_),
    $5 = bax(_);
  let t4;
  e[448] !== _e || e[449] !== C9 || e[450] !== de || e[451] !== i || e[452] !== ce || e[453] !== NK || e[454] !== EI || e[455] !== qP || e[456] !== fc || e[457] !== Qv || e[458] !== II || e[459] !== Ld || e[460] !== B_ || e[461] !== $c || e[462] !== Ed || e[463] !== Rg || e[464] !== ej || e[465] !== T || e[466] !== Hn || e[467] !== be || e[468] !== I || e[469] !== S.editorPanelDisallowed || e[470] !== S.editorPanelVisible || e[471] !== pe || e[472] !== a || e[473] !== s || e[474] !== ge || e[475] !== ue || e[476] !== Hre || e[477] !== lt || e[478] !== Nn || e[479] !== Si || e[480] !== _ || e[481] !== IH ? (t4 = Hre ? iE(NJI, {
    canAcceptDropAgent: _?.canAcceptDropAgent,
    collapsedAppsRailMinimized: de,
    composerMaxWidthPx: ce,
    conversationSidecar: Hn ? void 0 : C9,
    editorPanelFocusedRef: i,
    emptyStateIsModalOpen: T || I,
    emptyStateIsWslConnectAvailable: be,
    enableSurfaceContextMenu: Hn,
    manager: Si,
    measureSidecarLayout: !Hn && !S.editorPanelVisible,
    onCollapsedAppsRailMinimizedChange: ue,
    onActivateAgent: NK,
    onClosePanel: Dl => _?.closeTile(Dl, {
      entrypoint: "panel_menu"
    }),
    onDropAgent: qP,
    onEmptyStateCloneRepo: Ld,
    onEmptyStateConnectSsh: B_,
    onEmptyStateConnectWsl: $c,
    onEmptyStateOpenFolder: Ed,
    onEmptyStateOpenWorkspace: Rg,
    onEnterEditorPanelFullscreen: fc,
    onToggleTileFullscreen: ej,
    onHandleChange: Ml,
    onDidSendFollowupUserMessage: EI,
    onNewAgentWithContent: a,
    onOpenFilesPanel: lt ? Qv : void 0,
    onSelectAgentForFollowupSlash: Dl => {
      s(Dl);
    },
    onShowPanel: II,
    onSplitPanel: (Dl, Wh) => _?.splitTile(Dl, Wh, void 0, {
      entrypoint: "panel_menu"
    }),
    selectedAgentReference: _e,
    showFilesButtonOnTopRightTile: Hn && lt !== void 0 && !S.editorPanelVisible && !S.editorPanelDisallowed,
    showPanelButtonOnTopRightTile: Hn && !S.editorPanelVisible && !S.editorPanelDisallowed,
    showPanelHeaders: Hn,
    previewAgentId: Hn ? void 0 : ge,
    runBreadcrumbs: Nn,
    scrollRestoreStore: pe,
    showUsageStatusBar: !Hn,
    topLeftLeadingControls: IH
  }, Si.managerId) : null, e[448] = _e, e[449] = C9, e[450] = de, e[451] = i, e[452] = ce, e[453] = NK, e[454] = EI, e[455] = qP, e[456] = fc, e[457] = Qv, e[458] = II, e[459] = Ld, e[460] = B_, e[461] = $c, e[462] = Ed, e[463] = Rg, e[464] = ej, e[465] = T, e[466] = Hn, e[467] = be, e[468] = I, e[469] = S.editorPanelDisallowed, e[470] = S.editorPanelVisible, e[471] = pe, e[472] = a, e[473] = s, e[474] = ge, e[475] = ue, e[476] = Hre, e[477] = lt, e[478] = Nn, e[479] = Si, e[480] = _, e[481] = IH, e[482] = t4) : t4 = e[482];
  const tj = t4,
    RQ = tj !== null;
  let LK;
  e[483] !== s ? (LK = Dl => {
    s(Dl);
  }, e[483] = s, e[484] = LK) : LK = e[484];
  let Mue;
  e[485] !== i || e[486] !== ce || e[487] !== EI || e[488] !== pe || e[489] !== a || e[490] !== LK ? (Mue = {
    composerMaxWidthPx: ce,
    editorPanelFocusedRef: i,
    onDidSendFollowupUserMessage: EI,
    onHandleChange: Ml,
    onNewAgentWithContent: a,
    onSelectAgent: LK,
    scrollRestoreStore: pe,
    showUsageStatusBar: !0
  }, e[485] = i, e[486] = ce, e[487] = EI, e[488] = pe, e[489] = a, e[490] = LK, e[491] = Mue) : Mue = e[491];
  const T9 = Mue;
  let nj;
  e[492] !== _e || e[493] !== C9 || e[494] !== de || e[495] !== S3 || e[496] !== TQ || e[497] !== T9 || e[498] !== S.editorPanelVisible || e[499] !== ge || e[500] !== ue ? (nj = ge !== void 0 ? iE(KJI, {
    agentId: ge,
    ref: TQ,
    children: tan(BPc, {
      agentId: ge,
      measureSidecarLayout: !S.editorPanelVisible,
      minimized: de,
      onMinimizedChange: ue,
      children: [S3, iE(dHb, {
        conversationSidecar: C9,
        selectedAgentId: ge,
        selectedAgentReference: _e,
        surfaceProps: T9
      })]
    })
  }) : void 0, e[492] = _e, e[493] = C9, e[494] = de, e[495] = S3, e[496] = TQ, e[497] = T9, e[498] = S.editorPanelVisible, e[499] = ge, e[500] = ue, e[501] = nj) : nj = e[501];
  const bu = nj;
  let Im;
  e[502] !== ns || e[503] !== C9 || e[504] !== rs || e[505] !== kn || e[506] !== T_ || e[507] !== i || e[508] !== EI || e[509] !== hh || e[510] !== Us || e[511] !== or || e[512] !== pe || e[513] !== a || e[514] !== Et || e[515] !== vi || e[516] !== $i || e[517] !== Jo || e[518] !== on || e[519] !== IH ? (Im = rs !== void 0 && vi !== void 0 ? iE(RHb, {
    agentDrop: on ? Jo : void 0,
    conversationSidecar: $i ? void 0 : C9,
    editorPanelFocusedRef: i,
    instance: rs,
    isRenameRequested: or,
    leadingControls: IH,
    onComposerHandleChange: Ml,
    onDidSendFollowupUserMessage: EI,
    onNewAgentWithContent: a,
    onRenameRequestHandled: ns,
    onSelectAgent: hh,
    rootAgentReference: kn,
    rootHeader: vi,
    rootLoadError: Et === "error" ? iE(YHb, {
      agentId: vi.id,
      onRetry: Us
    }) : void 0,
    scrollRestoreStore: $i ? void 0 : pe,
    trailingSection: T_
  }, $i ? "project-panes" : "agent-panes") : void 0, e[502] = ns, e[503] = C9, e[504] = rs, e[505] = kn, e[506] = T_, e[507] = i, e[508] = EI, e[509] = hh, e[510] = Us, e[511] = or, e[512] = pe, e[513] = a, e[514] = Et, e[515] = vi, e[516] = $i, e[517] = Jo, e[518] = on, e[519] = IH, e[520] = Im) : Im = e[520];
  const Sv = Im;
  let EN;
  e[521] !== de || e[522] !== Sv || e[523] !== S.editorPanelVisible || e[524] !== $i || e[525] !== ge || e[526] !== ue ? (EN = Sv === void 0 || $i ? Sv : iE("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    children: iE(BPc, {
      agentId: ge,
      measureSidecarLayout: !S.editorPanelVisible,
      minimized: de,
      onMinimizedChange: ue,
      children: Sv
    })
  }), e[521] = de, e[522] = Sv, e[523] = S.editorPanelVisible, e[524] = $i, e[525] = ge, e[526] = ue, e[527] = EN) : EN = e[527];
  const xH = EN;
  let X2, Gfe;
  e: switch (Et) {
    case "empty-state":
      {
        const Dl = T || I,
          Wh = be ? pg : void 0;
        let Um;
        e[528] !== mt || e[529] !== i || e[530] !== fr || e[531] !== p || e[532] !== m_ || e[533] !== Qf || e[534] !== mc || e[535] !== fy || e[536] !== o1 || e[537] !== s || e[538] !== me || e[539] !== Dl || e[540] !== Wh ? (Um = iE(Uru, {
          draftAgent: mt,
          editorPanelFocusedRef: i,
          externalTarget: fr,
          isModalOpen: Dl,
          onCloneRepo: m_,
          onConnectSsh: Qf,
          onConnectWsl: Wh,
          onExternalTargetConsumed: mc,
          onOpenFolder: fy,
          onOpenWorkspace: o1,
          onProjectSelectorOpenChange: fe,
          onSelectAgent: s,
          projectSelectorOpen: me,
          resetDraftInputVersion: p
        }), e[528] = mt, e[529] = i, e[530] = fr, e[531] = p, e[532] = m_, e[533] = Qf, e[534] = mc, e[535] = fy, e[536] = o1, e[537] = s, e[538] = me, e[539] = Dl, e[540] = Wh, e[541] = Um) : Um = e[541], X2 = Um;
        break e;
      }
    case "sidebar-placeholder":
      {
        if (wn) {
          let Um;
          e[542] !== nn || e[543] !== Pn || e[544] !== Vl ? (Um = iE(cGI, {
            onAutomationRunOpened: Pn,
            toolbarPortalTargets: nn,
            workspace: Vl
          }), e[542] = nn, e[543] = Pn, e[544] = Vl, e[545] = Um) : Um = e[545], X2 = Um;
          break e;
        }
        if (f === "marketplace") {
          const Um = _e?.header,
            T1 = gn?.leading ?? null;
          let E9;
          e[546] !== Um || e[547] !== T1 ? (E9 = iE(oox, {
            defaultUsageAgentHeader: Um,
            toolbarPortalNode: T1
          }), e[546] = Um, e[547] = T1, e[548] = E9) : E9 = e[548], X2 = E9;
          break e;
        }
        if (f === "settings") {
          let Um;
          e[549] !== Vl ? (Um = iE(cOI, {
            fallback: null,
            children: iE(yax, {
              settingsWorkspace: Vl
            })
          }), e[549] = Vl, e[550] = Um) : Um = e[550], X2 = Um;
          break e;
        }
        const Dl = bt?.placeholderContent ?? "";
        let Wh;
        e[551] !== Dl ? (Wh = iE(YJI, {
          children: iE(Jt, {
            color: "tertiary",
            size: "sm",
            children: Dl
          })
        }), e[551] = Dl, e[552] = Wh) : Wh = e[552], X2 = Wh;
        break e;
      }
    case "error":
      {
        if (xH !== void 0) {
          X2 = xH, Gfe = $i ? "project-panes" : "agent-panes";
          break e;
        }
        let Dl;
        e[553] !== Us || e[554] !== ge ? (Dl = ge === void 0 ? null : iE(YHb, {
          agentId: ge,
          onRetry: Us
        }), e[553] = Us, e[554] = ge, e[555] = Dl) : Dl = e[555], X2 = Dl;
        break e;
      }
    case "loading":
    case "agent":
      {
        const Dl = SOI({
          hasTiledConversation: RQ,
          hasConversationPanes: xH !== void 0,
          hasSelectedAgent: bu !== void 0
        });
        t: switch (Dl) {
          case "tiled":
            {
              X2 = null;
              break t;
            }
          case "panes":
            {
              X2 = xH, Gfe = $i ? "project-panes" : "agent-panes";
              break t;
            }
          case "keep-alive-pool":
            {
              X2 = bu, Gfe = "keep-alive-pool";
              break t;
            }
          case "loading":
            {
              let Wh;
              e[556] !== $f ? (Wh = $f ? iE(iJ, {
                ariaLabel: "Loading chat",
                label: "Taking a little while..."
              }) : iE(iJ, {
                ariaLabel: "Loading chat"
              }), e[556] = $f, e[557] = Wh) : Wh = e[557], X2 = Wh;
              break t;
            }
          default:
            {
              const Wh = Dl;
              throw new Error(`Unhandled conversation body: ${Wh}`);
            }
        }
        break e;
      }
    case "main-bot":
      {
        X2 = null;
        break e;
      }
    default:
      {
        const Dl = Et;
        throw new Error(`Unhandled panel view mode: ${Dl}`);
      }
  }
  const fln = _ !== void 0 && !Hre && !on && (Et === "agent" || Et === "loading" || Et === "error" || Et === "empty-state");
  let zLt;
  e[558] !== $5 || e[559] !== X2 || e[560] !== ge || e[561] !== fln || e[562] !== _ ? (zLt = fln ? iE(Kru, {
    agentId: ge,
    canAcceptAgent: _.canAcceptDropAgent,
    disallowedZones: Sax,
    onDropAgent: $5,
    children: X2
  }) : X2, e[558] = $5, e[559] = X2, e[560] = ge, e[561] = fln, e[562] = _, e[563] = zLt) : zLt = e[563];
  const VLt = zLt,
    TZe = (Et === "agent" || Et === "loading" || Et === "error") && !RQ,
    KLt = !TZe && f === "settings";
  let YLt;
  e[564] !== Ai || e[565] !== Y2 || e[566] !== Mi || e[567] !== zn || e[568] !== wn || e[569] !== fn || e[570] !== Gn || e[571] !== Et || e[572] !== tn || e[573] !== Tn || e[574] !== ty ? (YLt = wn ? {
    kind: "portal",
    onTargetsChange: tn
  } : fn ? {
    kind: "portal",
    onTargetsChange: Tn
  } : znu(Et) && Mi !== null ? {
    kind: "toolbar",
    leading: iE(jsx, {
      currentLabel: Ai,
      onNavigate: zn,
      origin: Mi
    })
  } : Gn !== void 0 ? {
    kind: "toolbar",
    leading: iE(cox, {
      currentLabel: Ai,
      onNavigate: zn,
      origin: Gn
    })
  } : {
    kind: "tabs",
    leading: tan(Qsu, {
      children: [ty, Y2]
    })
  }, e[564] = Ai, e[565] = Y2, e[566] = Mi, e[567] = zn, e[568] = wn, e[569] = fn, e[570] = Gn, e[571] = Et, e[572] = tn, e[573] = Tn, e[574] = ty, e[575] = YLt) : YLt = e[575];
  const gln = YLt;
  let EZe;
  e[576] !== c1 || e[577] !== iA || e[578] !== _ ? (EZe = iE(fox, {
    available: c1,
    tilesetsController: _,
    tilesetNavKeybindingConsumerService: iA
  }), e[576] = c1, e[577] = iA, e[578] = _, e[579] = EZe) : EZe = e[579];
  let IZe;
  e[580] !== f || e[581] !== Ki || e[582] !== Ea || e[583] !== Nf || e[584] !== gm || e[585] !== wn || e[586] !== Hn || e[587] !== l || e[588] !== Et || e[589] !== on || e[590] !== ge || e[591] !== n || e[592] !== gln || e[593] !== vm ? (IZe = TOI({
    isTilesetModeActive: Hn,
    panelViewMode: Et,
    projectPanesActive: on,
    conversationTitleStripActive: Ki
  }) ? iE(Zsx, {
    center: gln,
    hideAgentChrome: EOI({
      activeSidebarAction: f,
      panelViewMode: Et
    }),
    onArchiveAgent: Ea,
    onMarkAgentRead: Nf,
    onSearchClick: l,
    onSelectAgent: gm,
    rightActions: wn ? iE(cqb, {}) : vm,
    selectedAgentId: ge,
    sidebarSettings: n
  }) : null, e[580] = f, e[581] = Ki, e[582] = Ea, e[583] = Nf, e[584] = gm, e[585] = wn, e[586] = Hn, e[587] = l, e[588] = Et, e[589] = on, e[590] = ge, e[591] = n, e[592] = gln, e[593] = vm, e[594] = IZe) : IZe = e[594];
  let xZe;
  e[595] !== Et || e[596] !== IH ? (xZe = Et === "main-bot" ? iE(hqI, {
    leadingControls: IH
  }) : null, e[595] = Et, e[596] = IH, e[597] = xZe) : xZe = e[597];
  let AZe;
  e[598] !== S3 || e[599] !== TQ || e[600] !== Hn || e[601] !== RQ || e[602] !== tj ? (AZe = RQ ? tan("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    ref: Hn ? void 0 : TQ,
    children: [Hn ? null : S3, tj]
  }) : null, e[598] = S3, e[599] = TQ, e[600] = Hn, e[601] = RQ, e[602] = tj, e[603] = AZe) : AZe = e[603];
  let RZe;
  e[604] !== KLt || e[605] !== VLt || e[606] !== k || e[607] !== rA || e[608] !== Gfe || e[609] !== TZe ? (RZe = TZe || KLt ? iE(aOs, {
    covered: KLt,
    children: TZe ? iE(MlC, {
      body: k ? Gfe : void 0,
      children: iE(DHi, {
        value: rA,
        children: VLt
      })
    }) : null
  }) : null, e[604] = KLt, e[605] = VLt, e[606] = k, e[607] = rA, e[608] = Gfe, e[609] = TZe, e[610] = RZe) : RZe = e[610];
  const vln = !RQ && !TZe ? VLt : null,
    _ln = Et === "main-bot";
  let PZe;
  e[611] !== _ln ? (PZe = iE(IGI, {
    visible: _ln
  }), e[611] = _ln, e[612] = PZe) : PZe = e[612];
  let MZe;
  e[613] !== ct || e[614] !== AZe || e[615] !== RZe || e[616] !== vln || e[617] !== PZe ? (MZe = tan(uVw, {
    gate: ct,
    children: [AZe, RZe, vln, PZe]
  }), e[613] = ct, e[614] = AZe, e[615] = RZe, e[616] = vln, e[617] = PZe, e[618] = MZe) : MZe = e[618];
  let XLt;
  return e[619] !== rA || e[620] !== EZe || e[621] !== IZe || e[622] !== xZe || e[623] !== MZe ? (XLt = tan(DHi, {
    value: rA,
    children: [EZe, IZe, xZe, MZe]
  }), e[619] = rA, e[620] = EZe, e[621] = IZe, e[622] = xZe, e[623] = MZe, e[624] = XLt) : XLt = e[624], XLt;