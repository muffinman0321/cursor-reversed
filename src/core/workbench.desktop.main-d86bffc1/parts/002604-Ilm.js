function Ilm(e) {
  const t = e?.workspaceFactory.workspace.value;
  if (t) try {
    return t.instantiationService.invokeFunction(n => ({
      workspaceContextService: n.get(ei),
      cursorRulesService: n.get(BR),
      cursorCommandsService: n.get(FZ),
      pathService: n.get(ql),
      composerFileService: eda(n, pz),
      canvasMentionProvider: eda(n, A1t)
    }));
  } catch {
    return;
  }
}
function SbS(e, t) {
  const n = Ilm(e);
  if (e !== void 0 && n === void 0) return;
  const i = n?.composerFileService ?? t.composerFileService;
  return {
    commandService: t.commandService,
    openerService: t.openerService,
    environmentService: t.environmentService,
    cursorRulesService: n?.cursorRulesService ?? t.cursorRulesService,
    cursorCommandsService: n?.cursorCommandsService ?? t.cursorCommandsService,
    workspaceContextService: n?.workspaceContextService ?? t.workspaceContextService,
    userHomeUri: (n?.pathService ?? t.pathService)?.resolvedUserHome,
    fileExists: i === void 0 ? void 0 : r => i.exists({
      uri: r,
      composerData: void 0
    })
  };
}
function kbS(e, t) {
  const n = Ilm(e);
  if (!(e !== void 0 && n === void 0)) return {
    commandService: t.commandService,
    openerService: t.openerService,
    environmentService: t.environmentService,
    workspaceContextService: n?.workspaceContextService ?? t.workspaceContextService,
    canvasMentionProvider: e !== void 0 ? n?.canvasMentionProvider : t.canvasMentionProvider,
    notificationService: t.notificationService
  };
}
function xlm(e, t, n, i) {
  const r = kbS(t, n);
  r && u2h(e, r, i);
}
T9n(), I(), mi();
function wbS(e, t) {
  const n = e.chipIcon;
  return n === void 0 || y7t(e.payload)?.case !== "pastChatSelection" ? t : {
    ...t,
    icon: {
      kind: "cursor",
      name: n.name
    },
    ...(n.color === void 0 ? {} : {
      iconColor: n.color
    })
  };
}
var CbS = ({
    attrs: e,
    iconSrcByMentionId: t,
    mcpWellKnownDetectionService: n
  }) => {
    const i = wbS(e, EPe(e)),
      {
        icon: r
      } = i;
    if (r.kind !== "image" || ucu(e) !== "mcp") return i;
    const s = y7t(e.payload),
      o = s?.case === "mcpSelection" ? s.serverId : void 0;
    if (o !== void 0 && t?.has(o)) {
      const l = t.get(o);
      return l === void 0 || l === "" ? i : {
        ...i,
        icon: {
          ...r,
          src: l
        }
      };
    }
    const a = e.label ?? e.rawText;
    if (!a) return i;
    const c = n.getServerIcon(a);
    return c ? {
      ...i,
      icon: {
        ...r,
        src: c
      }
    } : i;
  },
  Alm = (e, t) => CbS({
    attrs: e,
    mcpWellKnownDetectionService: t
  });
If(), PVt(), WI(), I(), Jt(), E6(), vae();
function TbS(e) {
  const t = e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
    n = sqh(t),
    r = (n === "image/jpeg" || n === "image/jpg" ? ".jpg" : uss(n))?.slice(1) ?? "png";
  return new File([Uint8Array.from(e)], `image.${r}`, {
    type: n
  });
}
async function EbS(e, t) {
  const {
      clipboardService: n,
      onPasteImage: i,
      tryHandleSelectionPaste: r,
      logDevPasteNoop: s
    } = t,
    o = l => {
      s?.(l);
    },
    [a, c] = await Promise.all([n.readText().catch(() => ""), n.readImage().catch(() => new Uint8Array(0))]);
  try {
    if (e.commands.focus(), r && (await r(e, a))) return;
    const l = TYo(a);
    if (l.length > 0) {
      e.view.pasteText(l);
      return;
    }
    if (c.length > 0) {
      i(TbS(c));
      return;
    }
    o("contextMenuPaste.emptyAfterNormalize");
  } catch {
    o("contextMenuPaste.clipboardOrEditorFailed");
  }
}
function IbS(e, t) {
  return [{
    id: "edit",
    items: [{
      id: "cut",
      label: "Cut",
      onSelect: () => {
        e.commands.focus(), _C().execCommand("cut");
      }
    }, {
      id: "copy",
      label: "Copy",
      onSelect: () => {
        e.commands.focus(), _C().execCommand("copy");
      }
    }, {
      id: "paste",
      label: "Paste",
      onSelect: () => {
        EbS(e, t);
      }
    }]
  }, {
    id: "selectAll",
    items: [{
      id: "selectAll",
      label: "Select All",
      onSelect: () => {
        e.chain().focus().selectAll().run();
      }
    }]
  }];
}
function xbS(e, t, n) {
  return !t || e.defaultPrevented ? !1 : (e.preventDefault(), e.stopPropagation(), n.openMenu({
    point: {
      x: e.clientX,
      y: e.clientY
    },
    ariaLabel: "Prompt input actions",
    sections: IbS(t, n)
  }), !0);
}
I();
function AbS(e, t) {
  try {
    const n = new URL(t);
    if (n.protocol !== "http:" && n.protocol !== "https:") return;
  } catch {
    return;
  }
  e.open(t, {
    allowContributedOpeners: !0,
    fromUserGesture: !0
  });
}
SF(), nIe(), I(), Rp();
function tda(e) {
  return e?.header.source === "cloud" && (e.header.cloudSource === Rc.ENVIRONMENT_SETUP_WEB || e.header.cloudSource === Rc.ENVIRONMENT_SETUP_GLASS || e.header.cloudSource === Rc.ENVIRONMENT_SETUP_ONBOARDING_AUTO || e.backgroundComposerData?.source === Rc.ENVIRONMENT_SETUP_WEB || e.backgroundComposerData?.source === Rc.ENVIRONMENT_SETUP_GLASS || e.backgroundComposerData?.source === Rc.ENVIRONMENT_SETUP_ONBOARDING_AUTO);
}
import { jsx as txe, Fragment as RbS, jsxs as mqn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var MbS = new zd([]),
  DbS = {};
function PbS({
  modelPickerOpen: e,
  presentation: t
}) {
  return cI(({
    isMaxMode: n,
    models: i,
    selections: r,
    triggerProps: s
  }) => {
    const o = r.length === 1 ? r[0] : void 0,
      a = Uup(t) && o !== void 0 && t.compactTrigger.modelIds.includes(o.modelId) ? t.compactTrigger.formatLabel({
        selection: o,
        models: i,
        maxMode: n
      }) : void 0;
    return txe(wZp, {
      appearance: "prompt",
      displayNameOverride: a,
      isMaxMode: n,
      models: i,
      open: e,
      selections: r,
      triggerProps: s
    });
  }, [e, t]);
}
function LbS({
  composerId: e,
  hideModelControls: t,
  modelPickerOpen: n,
  promptInputRef: i,
  setModelPickerOpen: r,
  workbench: s
}) {
  const o = cI(() => t ? !1 : (r(!0), !0), [t, r]),
    a = cI(() => {
      const u = i.current?.editor?.view;
      if (u?.hasFocus?.()) return !0;
      const h = u?.dom,
        p = h?.ownerDocument.activeElement;
      return h != null && p != null && (h === p || h.contains(p));
    }, [i]),
    c = cI(() => !1, []),
    l = lst(s, v_);
  v_S({
    composerId: e,
    kind: "edit",
    isFocused: a,
    isOpen: n,
    onCycleHotkeyParameter: c,
    onOpen: o
  }), bat(() => {
    if (l === void 0 || e === void 0) return;
    const u = l.onTriggerModelToggle(h => {
      h.composerId === e && o();
    });
    return () => u.dispose();
  }, [e, l, o]);
}
function NbS(e) {
  return cI(async t => {
    await e(t.image.id, {
      bytes: t.bytes
    });
  }, [e]);
}
function ObS(e) {
  return cI(() => e?.warmSlashMenuCache?.(), [e]);
}
function FbS({
  initialText: e,
  initialRichText: t,
  onChange: n,
  onSubmit: i,
  onCancel: r,
  modelConfigService: s,
  reactiveStorageService: o,
  commandService: a,
  workbench: c,
  agentReference: l,
  initialContextImages: u,
  initialContextVideos: h,
  composerId: p,
  selectedMode: g = null,
  multitaskModeAvailable: f = !0,
  onModeSelect: v
}) {
  const b = ntn(null),
    y = ntn(null),
    [w, E] = Tca(!1),
    [x, A] = Tca(!1),
    [M, D] = Tca(null),
    L = ntn(u ?? []).current,
    O = ntn(h ?? []).current,
    F = tda(l),
    H = Ou(c, Fu),
    {
      menu: B,
      openMenu: G
    } = SYp(),
    j = Ou(c, Uf),
    q = Ou(c, Mi),
    z = Ou(c, wt),
    Y = Ou(c, Yo),
    Z = Ou(c, pi),
    X = Ou(c, _n),
    K = b0(_n),
    Q = _j(K ?? X, "chatSubmitOnCmdEnter") === !0,
    te = Ou(c, zs),
    ee = Ou(c, ei),
    ne = EQ(() => new mkr(ee), [ee]),
    oe = lst(c, FZ),
    ce = lst(c, BR),
    le = Ou(c, Wn),
    ue = Ou(c, nr),
    de = Ou(c, iEe),
    pe = lst(c, A1t),
    fe = a ?? le;
  LbS({
    composerId: p,
    hideModelControls: F,
    modelPickerOpen: w,
    promptInputRef: b,
    setModelPickerOpen: E,
    workbench: c
  });
  const me = b0(grm),
    Ce = EQ(() => me?.registerPromptInputFocusSource({
      getRootElement: () => b.current?.editor?.view.dom ?? y.current
    }) ?? ioS, [me, b]),
    ye = pbS(b),
    ke = cI(() => {
      Ce.setFocused(!0);
    }, [Ce]),
    Re = bJe(),
    Ne = cI(() => {
      Ce.setFocused(!1), Re.schedule(() => {
        const Ha = y.current,
          ch = Ha ? Ii(Ha) : rn;
        qeb(p, ch.document.activeElement, ch) && r();
      }, 0);
    }, [p, Re, r, Ce]);
  bat(() => () => {
    Ce.dispose();
  }, [Ce]), b_S(M, Ce);
  const Ke = EQ(() => {
      const Ha = Q5({
        modelName: "default",
        maxMode: !1
      });
      return L.length > 0 && (Ha.context.selectedImages = [...L]), O.length > 0 && (Ha.context.selectedVideos = [...O]), {
        composerDataHandle: FXi(Ha)
      };
    }, []),
    qe = ye.isRecording;
  bat(() => {
    qe && w && E(!1);
  }, [qe, w]);
  const je = l?.agentEnvironment,
    {
      getMentionItems: it,
      resolvePastChatSelection: Ge,
      renderPastChatIcon: Xe,
      pendingStatusText: Be,
      refresh: dt
    } = t_S(je, c),
    {
      mentionItems: et,
      isMentionItemsLoading: Qe,
      handleMentionQueryChange: lt
    } = u_S(it),
    xe = rVn(je?.slashMenuItems ?? MbS),
    rt = H_S(xe),
    Ue = EQ(() => xe.filter(Ha => Ha.type === "skill").map(Ha => ({
      id: Ha.id,
      label: Ha.name,
      commandName: Ha.commandName,
      ...(Ha.searchAliases?.length ? {
        searchAliases: Ha.searchAliases
      } : {}),
      description: Ha.description,
      sourceUri: Ha.sourceUri,
      badgeAppearance: Ha.badgeAppearance
    })), [xe]),
    mt = alm(),
    {
      anchoredTrays: at,
      decorateMentionItems: Je,
      decorateSlashCommands: ht,
      slashRankingContext: Ot
    } = XvS({
      config: DbS,
      rankingEnabled: !0,
      rowActions: {
        workspaceContextService: ne,
        cursorRulesService: ce,
        cursorCommandsService: oe,
        userHomeUri: void 0,
        fileExists: void 0,
        onOpenPluginMarketplace: mt
      }
    }),
    {
      hashMenu: Tt
    } = DcS({
      agentReference: l,
      isEligible: l !== void 0
    }),
    Wt = EQ(() => Je(et), [Je, et]),
    Ht = FH(l?.composerDataHandle, Ha => Ha?.data.usePrivateWorker === !0),
    Pt = ST("enable_watch_video_in_ide"),
    Kt = l?.header.source === "cloud" && !Ht,
    gt = l !== void 0 ? !Kt : !F8(c.workspaceIdentifier),
    st = Pt && gt,
    tt = gt ? "attachments" : "image",
    {
      images: St,
      videos: kt,
      handleImageDrop: bt,
      handleAttachmentDrop: Bt,
      handleAttachmentSelect: Xt,
      handleImageSelect: tn,
      handleImageRemove: ln,
      handleVideoRemove: an,
      replaceAnnotatedPromptImage: pn,
      clearAttachments: In,
      restoreAttachmentsFromComposerContext: Nn
    } = O_S(Ke, c),
    Ln = St.length > 0 || kt.length > 0,
    Ni = NbS(pn),
    Hi = EQ(() => ({
      clipboardService: H,
      fileDialogService: j,
      fileService: q,
      notificationService: Z,
      storageService: X
    }), [H, j, q, Z, X]),
    Qn = lme(l?.workspaceFactory.workspace),
    Bn = tlm(Qn, l?.header.id),
    {
      handleFileDrop: Ti,
      handleFileDropFromNativeEvent: cr
    } = kvS(b, {
      includeConversionImageAttachments: tt === "attachments",
      includeDocumentAttachments: st,
      includeVideoAttachments: st,
      importResource: Bn
    }),
    _r = cI(Ha => Xra({
      services: Hi,
      source: {
        alt: Ha.alt,
        src: Ha.url
      }
    }), [Hi]),
    Qr = cI((Ha, ch) => {
      const tp = _r(ch);
      tp.length !== 0 && (Ha.preventDefault(), Ha.stopPropagation(), G({
        point: {
          x: Ha.clientX,
          y: Ha.clientY
        },
        ariaLabel: "Image actions",
        sections: Zra(tp)
      }));
    }, [_r, G]),
    Dr = cI(Ha => {
      if (!Ha.url) return;
      const ch = y.current?.ownerDocument ?? b.current?.editor?.view.dom.ownerDocument;
      if (!ch) return;
      const tp = ch.body;
      ISr({
        videoUrl: Ha.url,
        title: Ha.name,
        instantiationService: z,
        portalElement: tp,
        document: tp.ownerDocument
      });
    }, [z]);
  bat(() => {
    Nn();
  }, [Nn]), bat(() => () => {
    In();
  }, [In]);
  const si = l?.composerDataHandle,
    {
      presentation: Pr
    } = W_p({
      isRestrictedModelPicker: !1
    }),
    Tr = EQ(() => g7n({
      hideMaxToggle: !1,
      isLocalMode: Dc.localMode,
      isMaxModeRequired: !1,
      shouldConfirmMaxMode: !1
    }), []),
    wr = PbS({
      modelPickerOpen: w,
      presentation: Pr
    }),
    gs = cI(Ha => {
      Csa(Y, l ? "glass_agent" : "composer", Ha, {
        maxMode: si?.data.modelConfig?.maxMode ?? s?.getModelConfig("composer").maxMode ?? !1,
        chatGenerationUUID: si?.data.latestChatGenerationUUID ?? ""
      });
    }, [l, Y, si, s]),
    Er = cI(() => {
      b.current?.focus();
    }, [b]),
    so = cI(() => {
      if (!s) return {
        modelName: "default",
        maxMode: !1
      };
      if (si?.data.modelConfig) return si.data.modelConfig;
      const Ha = si?.data.unifiedMode === "background" ? "background-composer" : "composer";
      return s.getModelConfig(Ha);
    }, [s, si]),
    ss = FH(si, Ha => Ha?.data.unifiedMode === "background"),
    ra = qi(kz),
    Vo = bbS(l, ra),
    li = cI(Ha => {
      if (s) if (si) {
        const ch = si.data.unifiedMode === "background" ? "background-composer" : void 0;
        s.setModelConfigForComposer(si, Ha, ch, {
          updateGlobalConfig: !0
        }), Vo();
      } else s.setModelConfig("composer", Ha);
    }, [s, si, Vo]),
    {
      models: gr,
      displayConfiguration: es
    } = EQ(() => {
      if (!s || !o) return {
        models: [],
        displayConfiguration: cPo
      };
      const Ha = s.getModelPickerDisplayConfiguration(),
        ch = s.getAvailableDefaultModels(),
        tp = o.applicationUserPersistentStorage.aiSettings,
        J_ = tp.modelOverrideEnabled ?? [],
        sk = tp.modelOverrideDisabled ?? [];
      return {
        models: Tsa(ch, J_, sk, !1),
        displayConfiguration: Ha
      };
    }, [s, o]),
    Ra = EQ(() => {
      const Ha = so(),
        ch = tp => {
          if (ss) return tp;
          const [J_] = tp;
          return J_ ? [{
            ...J_,
            count: 1
          }] : [];
        };
      if (Ha.selectedModels && Ha.selectedModels.length > 0) return ch(jSr(Ha.selectedModels));
      if (Ha.modelName && Ha.modelName !== "default") {
        const tp = String(Ha.modelName).split(",").map(J_ => J_.trim());
        return ch(tp.map(J_ => ({
          modelId: J_,
          count: 1,
          parameters: []
        })));
      }
      return [];
    }, [ss, so]),
    _c = EQ(() => {
      const Ha = so();
      return gr.find(tp => tp.name === "default") ? Ha.modelName === "default" || Ha.selectedModels?.[0]?.modelId === "default" : !1;
    }, [gr, so]),
    ji = EQ(() => so().maxMode ?? !1, [so]),
    hr = cI((Ha, ch) => {
      const tp = ss ? Ha : Ha.slice(0, 1).map(J_ => ({
        ...J_,
        count: 1
      }));
      li({
        maxMode: ch,
        selectedModels: VSr(tp)
      });
    }, [ss, li]),
    Gi = cI(Ha => {
      const ch = so(),
        tp = ch.modelName === "default" || ch.selectedModels?.[0]?.modelId === "default";
      if (Ha) {
        tp || li({
          selectedModels: [{
            modelId: "default",
            parameters: []
          }]
        });
        return;
      }
      if (tp) {
        const J_ = gr.find(sk => sk.name !== "default");
        J_ && li({
          selectedModels: [{
            modelId: J_.name,
            parameters: []
          }]
        });
      }
    }, [so, gr, li]),
    bs = cI(Ha => {
      li({
        maxMode: Ha
      });
    }, [li]),
    qo = cI((Ha, ch) => {
      s?.setModelParameterPreferences(Ha, ch);
    }, [s]),
    Fa = EQ(() => {
      if (!s) return {};
      const Ha = s.getAllModelParameterPreferences(),
        ch = {};
      for (const [tp, J_] of Object.entries(Ha)) ch[tp] = J_?.parameters;
      return ch;
    }, [s]),
    ta = cI(() => {
      fe.executeCommand(cR, "models");
    }, [fe]),
    Ss = cI(Ha => {
      s?.clearModelParameterPreferences(Ha);
    }, [s]),
    la = !F && !!s && !!o && !!fe,
    xn = EQ(() => v ? gbS({
      multitaskEnabled: f
    }) : [], [f, v]),
    An = cI(Ha => {
      if (!v) return;
      const ch = hSr(Ha, {
        multitaskEnabled: f
      });
      ch !== void 0 && (v(g === ch ? void 0 : ch), b.current?.focus());
    }, [v, g, b, f]),
    Jn = cI(() => {
      v?.(void 0), b.current?.focus();
    }, [v, b]),
    or = v && g ? Clm(g, {
      multitaskEnabled: f
    }) ?? null : null,
    $n = EQ(() => v ? vbS({
      selectedMode: g,
      onModeSelect: v,
      focus: () => b.current?.focus(),
      modeOptions: {
        multitaskEnabled: f
      }
    }) : [], [v, g, f]),
    vi = EQ(() => ht([...$n, ...rt]), [ht, $n, rt]);
  bat(() => {
    if (l) return Veb(p, "edit", {
      focus: () => b.current?.focus(),
      clear: () => b.current?.clear(),
      isFocused: () => b.current?.editor?.view?.hasFocus?.() ?? !1,
      agentId: l.header.id,
      voiceOwnerId: ye.voiceOwnerId
    });
  }, [l, p, ye.voiceOwnerId]), bat(() => LaS(p, {
    handleImageDrop: bt,
    handleAttachmentDrop: tt === "attachments" ? Bt : bt,
    handleFileDrop: cr,
    setIsDragging: A
  }), [p, tt, bt, Bt, cr]);
  const no = cI(Ha => {
      D(Ha), T4s(Ha, hqv(t, e)), b.current?.focus();
    }, [t, e]),
    oo = lst(c, v_);
  bat(() => {
    if (oo === void 0 || M === null) return;
    const Ha = M.view.dom,
      ch = oo.getPrevEditingBubbleInputDelegate(p);
    if (ch !== void 0) return ch.registerFocusElement(Ha), () => {
      ch.detachFocusElement(Ha);
    };
  }, [p, oo, M]);
  const jo = cI(Ha => {
      const ch = M ?? b.current?.editor;
      return xbS(Ha, ch, {
        clipboardService: H,
        openMenu: G,
        onPasteImage: tp => tt === "attachments" ? Bt([tp], "paste") : bt([tp], "paste")
      });
    }, [H, Bt, bt, G, tt, M]),
    qs = cI(() => M ?? b.current?.editor ?? void 0, [b, M]),
    Ba = wvS(b, Xt, {
      includeDocumentAttachments: st,
      includeVideoAttachments: st,
      getEditor: qs,
      importResource: Bn
    }),
    Fc = cI(Ha => {
      const ch = Array.from(Ha.dataTransfer.files).filter(tp => !tp.type.startsWith("image/")).filter(tp => tt === "attachments" ? Hua(tp, void 0, {
        includeDocumentAttachments: st,
        includeVideoAttachments: st
      }) : Jcm(tp));
      ch.length > 0 && (tt === "attachments" ? Bt(ch) : bt(ch)), Ti(Ha);
    }, [Bt, Ti, bt, tt, st]),
    iu = cI(Ha => {
      const ch = b.current?.editor;
      if (!ch) return;
      const tp = Ue.find(J_ => J_.id === Ha);
      tp && (L6i(ch, {
        id: tp.id,
        name: tp.commandName ?? tp.label,
        displayName: tp.commandName && tp.commandName !== tp.label ? tp.label : void 0,
        description: tp.description,
        content: "",
        type: "skill",
        sourceUri: tp.sourceUri,
        badgeAppearance: tp.badgeAppearance
      }), je?.applySkillSelectionSideEffects(tp.id), b.current?.focus());
    }, [je, Ue]),
    gh = cI(Ha => {
      je?.applySelectionSideEffects(Ha);
    }, [je]),
    Kp = cI((Ha, ch) => {
      xlm(Ha, l, {
        commandService: fe,
        environmentService: ue,
        openerService: te,
        workspaceContextService: ee,
        canvasMentionProvider: pe,
        notificationService: Z
      }, ch);
    }, [l, pe, ue, Z, te, fe, ee]),
    na = cI(Ha => Alm(Ha, de), [de]),
    Zc = cI(Ha => AbS(te, Ha), [te]),
    pl = cI(Ha => {
      const ch = Ha.text?.trim() ?? "";
      if (!(ch.length > 0 || Ha.hasCommands || Ha.hasMentions || Ln)) return;
      const J_ = Ke.composerDataHandle.data?.context?.selectedImages ?? [],
        sk = new Set(J_.map(Ns => Ns.uuid)),
        ex = new Set(L.map(Ns => Ns.uuid)),
        Gg = L.filter(Ns => !sk.has(Ns.uuid)).map(Ns => Ns.uuid),
        ir = J_.filter(Ns => ex.has(Ns.uuid)),
        Hn = St.filter(Ns => !Ns.id.startsWith("restore-")).map(Ns => Ns.file),
        Br = Ke.composerDataHandle.data?.context?.selectedVideos ?? [],
        Ys = new Set(Br.map(Ns => Ns.uuid)),
        Xo = new Set(O.map(Ns => Ns.uuid)),
        as = O.filter(Ns => !Ys.has(Ns.uuid)).map(Ns => Ns.uuid),
        Kl = Br.filter(Ns => !Xo.has(Ns.uuid));
      i({
        text: ch,
        richText: Ha.richText,
        newImageFiles: Hn,
        keptContextImages: ir,
        removedImageIds: Gg,
        newVideoAttachments: Kl,
        removedVideoIds: as,
        commands: Ha.commands,
        mentions: Ha.mentions
      });
    }, [i, Ln, St, Ke, L, O]),
    ia = cI((Ha, ch) => {
      ye.handleEditorChange(Ha), n && n(Ha, typeof ch == "function" ? ch() : ch);
    }, [n, ye]),
    Ll = UbS(Wt, Qe, lt, na, Ge, Xe, dt, Be),
    om = arS(),
    am = ntn(null),
    Ro = ntn(null),
    zl = cfS({
      listboxId: om,
      triggerRef: am,
      fileInputRef: Ro,
      promptInputRef: b,
      modeItems: xn,
      onModeSelect: An,
      filePickerMode: tt
    }),
    th = ObS(je),
    Mh = fvS({
      editor: M,
      suggestionChrome: {
        kind: "anchored",
        config: at
      },
      slashCommands: vi,
      slashRankingContext: Ot,
      slashMenuVariant: "glass",
      onSlashCommandSelect: gh,
      onSlashSessionStart: th,
      mentionSuggestions: Ll,
      hashMenu: Tt,
      shouldConsumeTabForIndent: !1,
      renderPlusTray: zl
    }),
    {
      togglePlus: sh
    } = Mh,
    Xv = {
      ariaLabel: k(5256, null),
      autoFocus: !0,
      onFocus: ke,
      onBlur: Ne,
      plainText: !0,
      onMentionChipAction: Kp,
      onOpenLink: Zc,
      onChange: ia,
      onContextMenu: jo,
      onEditorReady: no,
      placeholder: or?.placeholder ?? "Edit message..."
    };
  return mqn("div", {
    className: qe ? "prompt-edit-input prompt-edit-input-voice-recording" : "prompt-edit-input",
    ref: y,
    style: {
      width: "100%"
    },
    children: [B, mqn(Z_e, {
      hasAttachmentMedia: Ln,
      isDragging: x,
      mentionChipResolve: na,
      onDrop: Fc,
      onEscape: w ? void 0 : r,
      onImageDrop: tt === "attachments" ? Bt : bt,
      onSubmit: pl,
      ref: b,
      slashMenuPlacement: "bottom-start",
      submitOnCmdEnter: Q,
      suggestionSlots: Mh.suggestionSlots,
      variant: "expanded",
      children: [Ln && txe(Z_e.ImageGrid, {
        getFullscreenActions: _r,
        images: St,
        onFullscreenContextMenu: Qr,
        onRemove: ln,
        onSaveDrawing: Ni,
        onVideoClick: Dr,
        onVideoRemove: an,
        videos: kt
      }), txe(Z_e.Editor, {
        ...Xv
      }), mqn(Z_e.Toolbar, {
        children: [mqn(Z_e.Toolbar.Left, {
          children: [txe(UcS, {
            fileInputRef: Ro,
            filePickerMode: tt,
            includeVideoAttachments: st,
            modeItems: xn,
            onAttachmentSelect: tt === "attachments" ? Ba : void 0,
            onImageSelect: tt === "image" ? tn : void 0,
            onModeSelect: An,
            onSkillSelect: iu,
            onTogglePlus: sh,
            plusListboxId: om,
            plusOpen: Mh.plusOpen,
            plusTriggerRef: am,
            selectedMode: g,
            skillsItems: Ue
          }), !qe && mqn(RbS, {
            children: [or && txe(Ode, {
              className: fbS,
              color: or.color,
              icon: or.icon,
              onClose: Jn,
              title: or.description,
              variant: "filled",
              children: or.label
            }), la && txe(Z_e.ModelPicker, {
              displayConfiguration: es,
              hideMaxToggle: Tr.hideMaxToggle,
              hideMultiModelToggle: !ss,
              initialAutoMode: _c,
              initialMaxMode: ji,
              initialMultiModelMode: ss && Ra.length > 1,
              initialSelections: Ra,
              maxModeActionMode: Tr.maxModeActionMode,
              maxModelCount: ss ? rZp : 1,
              maxSelectedModelCount: ss ? sZp : void 0,
              models: gr,
              onAddModels: ta,
              onAutoModeChange: Gi,
              onClearParameterPreferences: Ss,
              onClose: Er,
              onInteraction: gs,
              onMaxModeChange: bs,
              onOpenChange: E,
              onParameterPreferencesChange: qo,
              onSelectionChange: hr,
              open: w,
              placement: "top-start",
              savedModelParameters: Fa,
              selectionFocusTarget: "host",
              trigger: wr,
              children: txe(_Zp, {
                onInteraction: gs,
                presentation: Pr
              })
            })]
          })]
        }), txe(Z_e.Toolbar.Right, {
          children: txe(PaS, {
            hasAttachmentMedia: Ln,
            hasContent: ye.hasContent,
            isProcessing: ye.isProcessing,
            isRecording: ye.isRecording,
            onCancelClick: ye.handleCancelClick,
            onMicClick: ye.handleMicClick,
            onMicHoldEnd: ye.handleMicHoldEnd,
            onMicHoldStart: ye.handleMicHoldStart,
            onStopClick: ye.handleStopClick,
            primarySubmitAction: "send",
            recordingDuration: ye.recordingDuration,
            stream: ye.stream
          })
        })]
      })]
    })]
  });
}
function BbS(e) {
  return txe(F5o, {
    children: txe(FbS, {
      ...e
    })
  });
}
function UbS(e, t, n, i, r, s, o, a) {
  return EQ(() => ({
    items: e,
    loading: t,
    pendingStatusText: a,
    onQueryChange: n,
    resolve: i,
    resolvePastChatSelection: r,
    renderPastChatIcon: s,
    refresh: o
  }), [e, t, a, n, i, r, s, o]);
}
I();
import { useEffect as $bS, useRef as HbS } from "./react-runtime/react/esm-index-production.js";
I(), Jt();
var WbS = "ui-prompt-input-editor__content";
function GbS(e, t) {
  const n = e.closest(`.${WbS}`);
  if (!n) return !1;
  const {
    scrollTop: i,
    scrollHeight: r,
    clientHeight: s
  } = n;
  return t < 0 ? i > 0 : t > 0 ? i + s < r : !1;
}
function jbS(e, t) {
  return cu(e) && GbS(e, t);
}
function VbS(e) {
  const t = n => {
    jbS(n.target, n.deltaY) && n.stopPropagation();
  };
  return e.addEventListener("wheel", t), () => {
    e.removeEventListener("wheel", t);
  };
}
function qbS() {
  const e = HbS(null);
  return $bS(() => {
    const t = e.current;
    if (t !== null) return VbS(t);
  }, []), e;
}
import { jsx as Rlm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zbS(e) {
  const t = e.runtime.inputs.getBubble(e.bubbleId);
  return {
    composerId: e.runtime.inputs.composerDataHandle().data.composerId,
    agentReference: e.runtime.inputs.agentReference(),
    initialText: t ? prm(t) : "",
    initialRichText: t ? ZiS(t) : void 0,
    initialContextImages: t?.context?.selectedImages,
    initialContextVideos: t?.context?.selectedVideos,
    selectedMode: hSr(e.runtime.inputs.messageContext.currentComposer().unifiedMode)
  };
}
function KbS({
  model: e,
  runtime: t
}) {
  const n = orS(() => ({
      bubbleId: e.bubbleId,
      runtime: t
    }), [e.bubbleId, t]),
    i = nce(n, zbS),
    r = i.agentReference?.header,
    o = !(lme(r?.isProject) === !0 && r !== void 0 && YS_(r)),
    a = () => t.actions.cancelEditing(e.bubbleId),
    c = t.actions.selectPromptEditMode,
    l = h => {
      t.actions.submitEditedMessage(e.bubbleId, h);
    },
    u = qbS();
  return Rlm("div", {
    ref: u,
    style: {
      width: "100%"
    },
    children: Rlm(BbS, {
      agentReference: i.agentReference,
      commandService: t.editServices.commandService,
      composerId: i.composerId,
      initialContextImages: i.initialContextImages,
      initialContextVideos: i.initialContextVideos,
      initialRichText: i.initialRichText,
      initialText: i.initialText,
      modelConfigService: t.editServices.modelConfigService,
      multitaskModeAvailable: o,
      onCancel: a,
      onModeSelect: c,
      onSubmit: l,
      reactiveStorageService: t.editServices.reactiveStorageService,
      selectedMode: i.selectedMode,
      workbench: t.editServices.workbench
    })
  });
}
I(), a_(), mi();
import { useEffect as YbS, useState as Mlm } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { jsx as nda } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Dlm({
  onClick: e,
  shortcut: t
}) {
  const n = t !== void 0 && t.length > 0;
  return nda(Zh, {
    content: nda(cy, {
      shortcut: n ? t : void 0,
      title: "Stop"
    }),
    offset: 6,
    children: nda(rp, {
      "aria-label": n ? `Stop ${t}` : "Stop",
      className: "stop-button",
      icon: "stop-circle",
      iconSize: 24,
      iconVariant: "filled",
      onClick: i => {
        i.stopPropagation(), i.nativeEvent.stopImmediatePropagation(), e();
      },
      rounded: !0,
      size: "md",
      tone: "monochrome"
    })
  });
}
import { jsx as $Oe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XbS({
  isGlass: e,
  isSubagent: t,
  isSticky: n,
  loadTitle: i,
  onRedo: r,
  onRestore: s,
  onStop: o,
  plan: a,
  showRestoreButton: c,
  showStopButton: l,
  stopKeybinding: u
}) {
  const [h, p] = Mlm(),
    [g, f] = Mlm(!1),
    v = x => {
      f(!0), x().finally(() => f(!1));
    };
  YbS(() => {
    const x = a.planUri;
    if (!ykh({
      explicitTitle: a.explicitPlanTitle
    }) || !x) return;
    let M = !1;
    return i(x).then(D => {
      M || p({
        uri: x,
        title: D
      });
    }).catch(() => {
      M || p({
        uri: x,
        title: void 0
      });
    }), () => {
      M = !0;
    };
  }, [i, a.explicitPlanTitle, a.planUri]);
  const b = bkh({
      explicitTitle: a.explicitPlanTitle,
      resolvedTitle: h !== void 0 && h.uri === a.planUri ? h.title : void 0
    }),
    y = a.isCheckedOutToThisBubble && !t ? $Oe(Zh, {
      content: "Restore edits to the latest checkpoint",
      children: $Oe("button", {
        "aria-label": "Restore edits to the latest checkpoint",
        className: "opacity-60 hover:opacity-100 cursor-pointer transition-opacity duration-100",
        disabled: g,
        onClick: () => v(r),
        style: {
          all: "unset",
          cursor: "pointer",
          marginBottom: "6px",
          padding: "0px 8px"
        },
        type: "button",
        children: $Oe(r0, {
          action: "Redo checkpoint",
          loading: g
        })
      })
    }) : void 0,
    w = l || c ? g ? $Oe(xx, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    }) : l && e ? $Oe(Dlm, {
      onClick: o,
      shortcut: u
    }) : $Oe(Zh, {
      content: l ? `Stop ${u ?? ""}`.trimEnd() : "Restore Checkpoint",
      children: $Oe("button", {
        "aria-label": l ? `Stop ${u ?? ""}`.trimEnd() : "Restore Checkpoint",
        className: `anysphere-icon-button bg-[transparent] border-none text-[var(--cursor-text-primary)] flex w-4 items-center justify-center ${l ? "leading-[17px] px-1.5 h-[26px] box-border shrink-0 stop-button" : "box-border shrink-0 hover:bg-[var(--vscode-toolbar-hoverBackground)] rounded-[5px] !w-[20px] !h-[20px] restore-button"}`,
        "data-variant": l ? "background" : void 0,
        onClick: x => {
          x.stopPropagation(), x.nativeEvent.stopImmediatePropagation(), l ? o() : v(s);
        },
        style: {
          width: "20px",
          height: "20px"
        },
        type: "button",
        children: $Oe("span", {
          "aria-hidden": !0,
          className: `codicon ${l ? "codicon-debug-stop" : "codicon-restore"} !text-[16px]`
        })
      })
    }) : void 0;
  return $Oe(qv_, {
    actionControl: w === void 0 ? void 0 : l && e ? $Oe("span", {
      "data-glass-plan-stop-slot": !0,
      style: {
        alignItems: "center",
        display: "flex",
        height: "24px",
        justifyContent: "center",
        width: "24px"
      },
      children: w
    }) : w,
    checkedOut: a.isCheckedOutToThisBubble,
    executionLabel: a.executionLabel,
    redoControl: y,
    sticky: n,
    title: b,
    todos: a.todos.map(kkh),
    variant: e ? "glass" : "classic"
  });
}
G7n(), I(), a_();
import { jsx as ZbS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QbS({
  action: e,
  onOpenHref: t
}) {
  const n = e.href;
  return ZbS(B__, {
    href: n,
    icon: e.icon,
    label: e.action,
    onLinkClick: i => {
      n !== void 0 && (i.preventDefault(), i.stopPropagation(), t({
        metaKey: i.metaKey,
        ctrlKey: i.ctrlKey
      }, n));
    }
  });
}
I(), mi(), Jt();
import { useLayoutEffect as JbS } from "./react-runtime/react/esm-index-production.js";
function eyS(e, t, n, i) {
  const r = zDv(e);
  if (r !== void 0) return {
    lineCountAt: o => R4i(r, o).lineCount,
    tightWidthAt: o => KDv(r, o)
  };
  const s = MYf(t, n);
  return {
    lineCountAt: o => LYf({
      prepared: s,
      maxWidth: o,
      lineHeightPx: i
    }).lineCount,
    tightWidthAt: o => PYf(s, o, i)
  };
}
var gqn;
function tyS(e) {
  if (gqn === void 0) {
    const t = new Set();
    gqn = t, queueMicrotask(() => {
      gqn = void 0;
      for (const i of t) i.clear();
      const n = [...t].map(i => i.measure());
      for (const i of n) i?.();
    });
  }
  gqn.add(e);
}
function nyS({
  bubbleRef: e,
  bodyRef: t,
  enabled: n,
  remeasureKey: i
}) {
  JbS(() => {
    const r = e.current;
    if (r === null || t.current === null) return;
    if (!n) {
      r.style.removeProperty("max-width");
      return;
    }
    const s = Ii(r),
      o = r.parentElement;
    let a,
      c = !1;
    const u = {
        clear: () => r.style.removeProperty("max-width"),
        measure: () => {
          if (r.getClientRects().length === 0) return;
          c = !0;
          const f = t.current;
          if (f === null) return;
          const v = r.getBoundingClientRect().width,
            b = f.getBoundingClientRect().width;
          if (b <= 0) return;
          const w = (() => {
            const B = f.innerText;
            if (B.trim() !== "") return B;
            const G = f.style.getPropertyValue("visibility");
            f.style.setProperty("visibility", "visible");
            const j = f.innerText;
            return G === "" ? f.style.removeProperty("visibility") : f.style.setProperty("visibility", G), j;
          })();
          if (w.trim() === "") {
            if (a === void 0) {
              const B = new s.MutationObserver(() => {
                f.textContent?.trim() !== "" && (B.disconnect(), a === B && (a = void 0), h());
              });
              B.observe(f, {
                childList: !0,
                characterData: !0,
                subtree: !0
              }), a = B;
            }
            return;
          }
          a?.disconnect(), a = void 0;
          const E = f.querySelector(".aislash-editor-input-readonly") ?? f,
            x = s.getComputedStyle(E),
            A = AYf(x),
            M = Math.max(1, Math.round(E.getBoundingClientRect().height / A));
          if (M === 1) return;
          const D = I3i(x),
            L = eyS(f, w, D, A);
          if (L.lineCountAt(b) > M) return;
          const O = L.tightWidthAt(b);
          if (O <= 0) return;
          const F = v - b,
            H = `min(100%, ${Math.ceil(O + DYf(D) + F)}px)`;
          return () => {
            r.style.maxWidth = H;
          };
        }
      },
      h = () => tyS(u);
    h();
    let p;
    const g = new s.ResizeObserver(f => {
      const v = f[f.length - 1]?.contentRect.width;
      if (v === void 0 || v === p) return;
      const b = p === void 0;
      p = v, (!b || !c) && h();
    });
    return o !== null && g.observe(o), () => {
      gqn?.delete(u), g.disconnect(), a?.disconnect();
    };
  }, [e, t, n, i]);
}
import { jsx as Zb, jsxs as fqn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ida = "2px",
  iyS = {
    "--composer-human-message-content-padding-block": Ixn.paddingBlock,
    "--composer-human-message-content-padding-inline": Ixn.paddingInline,
    "--composer-human-message-content-padding": `${Ixn.paddingBlock} ${Ixn.paddingInline}`
  };
function ryS(e, t) {
  return {
    marginTop: e.todoSummary === void 0 ? "-1px" : void 0,
    "--conversation-todo-tray-background": e.location === "bar" || t ? "var(--vscode-sideBar-background)" : "color-mix(in srgb, var(--vscode-input-background) 60%, var(--vscode-sideBar-background))"
  };
}