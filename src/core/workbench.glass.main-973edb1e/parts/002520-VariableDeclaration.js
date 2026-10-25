var Qxs = L({
    "use-voice-toolbar.react.js"() {
      "use strict";

      E(), Rt(), PDe(), Mhw();
    }
  }),
  tEe,
  mVl = L({
    "composerPromptMode.js"() {
      "use strict";

      E(), tEe = (t, e) => {
        if (t === "plan" || t === "debug" || t === "chat") return t;
        if (t === "multitask" && e?.multitaskEnabled !== !1) return "multitask";
      };
    }
  }),
  odv,
  fOn,
  tFi,
  Zxs,
  fVl,
  adv,
  ldv,
  gOn,
  Jxs,
  cdv,
  gVl,
  vVl,
  eAs,
  tAs,
  DBe = L({
    "glass-mode-utils.js"() {
      "use strict";

      E(), a0s(), mVl(), odv = ["plan", "debug", "multitask", "chat"], fOn = t => ({
        multitaskEnabled: !t
      }), tFi = (t, e) => {
        const n = tEe(t, e);
        if (n !== void 0) return n === o0s.id ? o0s : _30(n);
      }, Zxs = t => odv.flatMap(e => {
        const n = tFi(e, t);
        return n ? [n] : [];
      }), fVl = t => Zxs(t).map(e => ({
        id: e.id,
        label: e.label,
        icon: e.icon,
        color: e.color,
        placeholder: e.placeholder,
        description: e.description
      })), adv = t => {
        if (t.preferProvided) return t.placeholder;
        if (t.tight) {
          const e = t.modeLabel ?? t.compactPlaceholder;
          if (e !== void 0) return e;
        }
        return t.modePlaceholder ?? t.placeholder;
      }, ldv = "ui-prompt-input-mode-chip", gOn = (t, e) => {
        const n = t ?? void 0;
        return tEe(n) !== void 0 && tEe(n, e) === void 0;
      }, Jxs = (t, e) => {
        const n = [void 0, ...Zxs(e).map(o => o.id)],
          i = tEe(t, e),
          r = n.indexOf(i);
        if (r === -1) return n.find(o => o !== void 0);
        const s = (r + 1) % n.length;
        return n[s];
      }, cdv = t => {
        const {
            composerUnifiedMode: e,
            pendingMode: n,
            isDraftAgent: i,
            multitaskEnabled: r
          } = t,
          s = tEe(e, {
            multitaskEnabled: r
          });
        return s || (e !== void 0 ? null : i ? n === void 0 ? null : tEe(n, {
          multitaskEnabled: r
        }) ?? null : null);
      }, gVl = t => t.hasExplicitModeOverride ? gOn(t.modeOverride, {
        multitaskEnabled: t.multitaskEnabled
      }) ? null : t.modeOverride ?? null : cdv({
        composerUnifiedMode: t.composerUnifiedMode,
        pendingMode: t.pendingMode,
        isDraftAgent: t.isDraftAgent,
        multitaskEnabled: t.multitaskEnabled
      }), vVl = t => t === "plan" || t === "chat" || t === "debug" || t === "multitask", eAs = t => vVl(t) ? t : void 0, tAs = t => vVl(t) ? t : "agent";
    }
  });
import { createElement as udv } from "./react-runtime/react/esm-index-production.js";
function ddv(t) {
  const {
    selectedMode: e,
    onModeSelect: n,
    onModeApply: i,
    focus: r,
    sectionTitle: s = "Modes",
    idPrefix: o = "glass-mode-",
    resolveLeadingIcon: a,
    modeOptions: l
  } = t;
  return Zxs(l).map(u => ({
    id: `${o}${u.id}`,
    name: u.label,
    description: u.description,
    type: "action",
    sectionTitle: s,
    tooltip: () => udv(Dat, {
      title: v30(u.label),
      description: u.description
    }),
    leadingIcon: a?.(u) ?? udv($t, {
      name: u.icon,
      size: 12,
      color: u.color
    }),
    onAction: () => {
      n(e === u.id ? void 0 : u.id), r?.();
    },
    onPasteApply: i ? () => i(u.id) : void 0
  }));
}
var _Vl = L({
  "mode-slash-commands.react.js"() {
    "use strict";

    E(), Rt(), lp(), a0s(), DBe();
  }
});
import { useCallback as Nhw } from "./react-runtime/react/esm-index-production.js";
function hdv(t, e) {
  return Nhw(() => {
    t === void 0 || t.header.source !== "cloud" || lN(t.header.id) || e.recordPendingCloudModelOverride(t.header.id, t.composerDataHandle.data.modelConfig);
  }, [t, e]);
}
var pdv = L({
    "use-record-cloud-model-pick.react.js"() {
      "use strict";

      E(), oS();
    }
  }),
  Lhw = L({
    "PromptEditInput.css"() {}
  });
function bVl(t, e) {
  try {
    return t.get(e);
  } catch {
    return;
  }
}
var Ohw = L({
  "tryGetOptionalService.js"() {
    "use strict";

    E();
  }
});
function Fhw(t, e) {
  return {
    commandService: t.commandService,
    environmentService: t.workbenchEnvironmentService,
    openerService: e,
    workspaceContextService: t.workspaceContextService,
    canvasMentionProvider: t.instantiationService.invokeFunction(n => bVl(n, TEt)),
    notificationService: t.notificationService
  };
}
function mdv(t) {
  const e = t?.workspaceFactory.workspace.value;
  if (e) try {
    return e.instantiationService.invokeFunction(n => ({
      workspaceContextService: n.get(kr),
      cursorRulesService: n.get(SR),
      cursorCommandsService: n.get(TV),
      pathService: n.get(yd),
      composerFileService: bVl(n, xG),
      canvasMentionProvider: bVl(n, TEt)
    }));
  } catch {
    return;
  }
}
function fdv(t, e) {
  const n = mdv(t);
  if (t !== void 0 && n === void 0) return;
  const i = n?.composerFileService ?? e.composerFileService;
  return {
    commandService: e.commandService,
    openerService: e.openerService,
    environmentService: e.environmentService,
    cursorRulesService: n?.cursorRulesService ?? e.cursorRulesService,
    cursorCommandsService: n?.cursorCommandsService ?? e.cursorCommandsService,
    workspaceContextService: n?.workspaceContextService ?? e.workspaceContextService,
    userHomeUri: (n?.pathService ?? e.pathService)?.resolvedUserHome,
    fileExists: i === void 0 ? void 0 : r => i.exists({
      uri: r,
      composerData: void 0
    })
  };
}
function Bhw(t, e) {
  const n = mdv(t);
  if (!(t !== void 0 && n === void 0)) return {
    commandService: e.commandService,
    openerService: e.openerService,
    environmentService: e.environmentService,
    workspaceContextService: n?.workspaceContextService ?? e.workspaceContextService,
    canvasMentionProvider: t !== void 0 ? n?.canvasMentionProvider : e.canvasMentionProvider,
    notificationService: e.notificationService
  };
}
function yVl(t, e, n, i) {
  const r = Bhw(e, n);
  r && KAf(t, r, i);
}
var SVl = L({
  "resolveCommandChipClickServices.js"() {
    "use strict";

    E(), wr(), IRn(), Tie(), sh(), xw(), kie(), BEt(), Ohw();
  }
});
function gdv(t, e) {
  const n = t.chipIcon;
  return n === void 0 || pGe(t.payload)?.case !== "pastChatSelection" ? e : {
    ...e,
    icon: {
      kind: "cursor",
      name: n.name
    },
    ...(n.color === void 0 ? {} : {
      iconColor: n.color
    })
  };
}
var kVl,
  wVl,
  nAs = L({
    "mentionChipMcpIconResolver.js"() {
      "use strict";

      E(), Rt(), kVl = ({
        attrs: t,
        iconSrcByMentionId: e,
        mcpWellKnownDetectionService: n
      }) => {
        const i = gdv(t, M_e(t)),
          {
            icon: r
          } = i;
        if (r.kind !== "image" || Axa(t) !== "mcp") return i;
        const s = pGe(t.payload),
          o = s?.case === "mcpSelection" ? s.serverId : void 0;
        if (o !== void 0 && e?.has(o)) {
          const c = e.get(o);
          return c === void 0 || c === "" ? i : {
            ...i,
            icon: {
              ...r,
              src: c
            }
          };
        }
        const a = t.label ?? t.rawText;
        if (!a) return i;
        const l = n.getServerIcon(a);
        return l ? {
          ...i,
          icon: {
            ...r,
            src: l
          }
        } : i;
      }, wVl = (t, e) => kVl({
        attrs: t,
        mcpWellKnownDetectionService: e
      });
    }
  });
function Uhw(t) {
  const e = t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
    n = QUf(e),
    r = (n === "image/jpeg" || n === "image/jpg" ? ".jpg" : MQd(n))?.slice(1) ?? "png";
  return new File([Uint8Array.from(t)], `image.${r}`, {
    type: n
  });
}
async function jhw(t, e) {
  const {
      clipboardService: n,
      onPasteImage: i,
      tryHandleSelectionPaste: r,
      logDevPasteNoop: s
    } = e,
    o = c => {
      s?.(c);
    },
    [a, l] = await Promise.all([n.readText().catch(() => ""), n.readImage().catch(() => new Uint8Array(0))]);
  try {
    if (t.commands.focus(), r && (await r(t, a))) return;
    const c = vDn(a);
    if (c.length > 0) {
      t.view.pasteText(c);
      return;
    }
    if (l.length > 0) {
      i(Uhw(l));
      return;
    }
    o("contextMenuPaste.emptyAfterNormalize");
  } catch {
    o("contextMenuPaste.clipboardOrEditorFailed");
  }
}
function $hw(t, e) {
  return [{
    id: "edit",
    items: [{
      id: "cut",
      label: "Cut",
      onSelect: () => {
        t.commands.focus(), bE().execCommand("cut");
      }
    }, {
      id: "copy",
      label: "Copy",
      onSelect: () => {
        t.commands.focus(), bE().execCommand("copy");
      }
    }, {
      id: "paste",
      label: "Paste",
      onSelect: () => {
        jhw(t, e);
      }
    }]
  }, {
    id: "selectAll",
    items: [{
      id: "selectAll",
      label: "Select All",
      onSelect: () => {
        t.chain().focus().selectAll().run();
      }
    }]
  }];
}
function vdv(t, e, n) {
  return !e || t.defaultPrevented ? !1 : (t.preventDefault(), t.stopPropagation(), n.openMenu({
    point: {
      x: t.clientX,
      y: t.clientY
    },
    ariaLabel: "Prompt input actions",
    sections: $hw(e, n)
  }), !0);
}
var _dv = L({
  "prompt-input-context-menu.js"() {
    "use strict";

    E(), qn(), tB(), LJ(), BDi();
  }
});
function bdv(t, e) {
  try {
    const n = new URL(e);
    if (n.protocol !== "http:" && n.protocol !== "https:") return;
  } catch {
    return;
  }
  t.open(e, {
    allowContributedOpeners: !0,
    fromUserGesture: !0
  });
}
var ydv = L({
  "openPromptInputLink.js"() {
    "use strict";

    E();
  }
});
function iAs(t) {
  return t?.header.source === "cloud" && (t.header.cloudSource === Ll.ENVIRONMENT_SETUP_WEB || t.header.cloudSource === Ll.ENVIRONMENT_SETUP_GLASS || t.header.cloudSource === Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO || t.backgroundComposerData?.source === Ll.ENVIRONMENT_SETUP_WEB || t.backgroundComposerData?.source === Ll.ENVIRONMENT_SETUP_GLASS || t.backgroundComposerData?.source === Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO);
}
var CVl = L({
  "agentModelControlsVisibility.js"() {
    "use strict";

    E(), Hu();
  }
});
import { useCallback as F2, useEffect as kRt, useId as Hhw, useMemo as uce, useRef as vOn, useState as TVl } from "./react-runtime/react/esm-index-production.js";
import { jsx as NBe, Fragment as Whw, jsxs as nFi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ghw({
  modelPickerOpen: t,
  presentation: e
}) {
  return F2(({
    isMaxMode: n,
    models: i,
    selections: r,
    triggerProps: s
  }) => {
    const o = r.length === 1 ? r[0] : void 0,
      a = hLi(e) && o !== void 0 && e.compactTrigger.modelIds.includes(o.modelId) ? e.compactTrigger.formatLabel({
        selection: o,
        models: i,
        maxMode: n
      }) : void 0;
    return NBe(H3n, {
      appearance: "prompt",
      displayNameOverride: a,
      isMaxMode: n,
      models: i,
      open: t,
      selections: r,
      triggerProps: s
    });
  }, [t, e]);
}
function qhw({
  composerId: t,
  hideModelControls: e,
  modelPickerOpen: n,
  promptInputRef: i,
  setModelPickerOpen: r,
  workbench: s
}) {
  const o = F2(() => e ? !1 : (r(!0), !0), [e, r]),
    a = F2(() => {
      const u = i.current?.editor?.view;
      if (u?.hasFocus?.()) return !0;
      const d = u?.dom,
        h = d?.ownerDocument.activeElement;
      return d != null && h != null && (d === h || d.contains(h));
    }, [i]),
    l = F2(() => !1, []),
    c = Np(s, Uy);
  Zzl({
    composerId: t,
    kind: "edit",
    isFocused: a,
    isOpen: n,
    onCycleHotkeyParameter: l,
    onOpen: o
  }), kRt(() => {
    if (c === void 0 || t === void 0) return;
    const u = c.onTriggerModelToggle(d => {
      d.composerId === t && o();
    });
    return () => u.dispose();
  }, [t, c, o]);
}
function zhw(t) {
  return F2(async e => {
    await t(e.image.id, {
      bytes: e.bytes
    });
  }, [t]);
}
function Vhw(t) {
  return F2(() => t?.warmSlashMenuCache?.(), [t]);
}
function Khw({
  initialText: t,
  initialRichText: e,
  onChange: n,
  onSubmit: i,
  onCancel: r,
  modelConfigService: s,
  reactiveStorageService: o,
  commandService: a,
  workbench: l,
  agentReference: c,
  initialContextImages: u,
  initialContextVideos: d,
  composerId: h,
  selectedMode: p = null,
  multitaskModeAvailable: f = !0,
  onModeSelect: g
}) {
  const _ = vOn(null),
    b = vOn(null),
    [y, S] = TVl(!1),
    [k, w] = TVl(!1),
    [T, I] = TVl(null),
    A = vOn(u ?? []).current,
    P = vOn(d ?? []).current,
    M = iAs(c),
    N = ji(l, Wf),
    {
      menu: O,
      openMenu: U
    } = Dks(),
    j = ji(l, Zy),
    $ = ji(l, Vr),
    H = ji(l, _n),
    W = ji(l, Zr),
    z = ji(l, $r),
    K = ji(l, yi),
    G = jh(yi),
    Y = qO(G ?? K, "chatSubmitOnCmdEnter") === !0,
    Q = ji(l, oc),
    X = ji(l, kr),
    ee = uce(() => new r3i(X), [X]),
    te = Np(l, TV),
    ie = Np(l, SR),
    re = ji(l, sr),
    se = ji(l, cs),
    oe = ji(l, qCe),
    le = Np(l, TEt),
    ce = a ?? re;
  qhw({
    composerId: h,
    hideModelControls: M,
    modelPickerOpen: y,
    promptInputRef: _,
    setModelPickerOpen: S,
    workbench: l
  });
  const ae = jh(sWl),
    de = uce(() => ae?.registerPromptInputFocusSource({
      getRootElement: () => _.current?.editor?.view.dom ?? b.current
    }) ?? rnv, [ae, _]),
    ue = Xxs(_),
    pe = F2(() => {
      de.setFocused(!0);
    }, [de]),
    me = Q8(),
    fe = F2(() => {
      de.setFocused(!1), me.schedule(() => {
        const Zs = b.current,
          io = Zs ? Qr(Zs) : Ut;
        kK0(h, io.document.activeElement, io) && r();
      }, 0);
    }, [h, me, r, de]);
  kRt(() => () => {
    de.dispose();
  }, [de]), Uuv(T, de);
  const be = uce(() => {
      const Zs = wF({
        modelName: "default",
        maxMode: !1
      });
      return A.length > 0 && (Zs.context.selectedImages = [...A]), P.length > 0 && (Zs.context.selectedVideos = [...P]), {
        composerDataHandle: Gzt(Zs)
      };
    }, []),
    ge = ue.isRecording;
  kRt(() => {
    ge && y && S(!1);
  }, [ge, y]);
  const _e = c?.agentEnvironment,
    {
      getMentionItems: Ee,
      resolvePastChatSelection: ye,
      renderPastChatIcon: Te,
      pendingStatusText: Ce,
      refresh: De
    } = Tdw(_e, l),
    {
      mentionItems: Re,
      isMentionItemsLoading: Me,
      handleMentionQueryChange: Fe
    } = Duv(Ee),
    we = zu(_e?.slashMenuItems ?? Sdv),
    $e = hVl(we),
    Le = uce(() => we.filter(Zs => Zs.type === "skill").map(Zs => ({
      id: Zs.id,
      label: Zs.name,
      commandName: Zs.commandName,
      ...(Zs.searchAliases?.length ? {
        searchAliases: Zs.searchAliases
      } : {}),
      description: Zs.description,
      sourceUri: Zs.sourceUri,
      badgeAppearance: Zs.badgeAppearance
    })), [we]),
    qe = K5i(),
    {
      anchoredTrays: Ue,
      decorateMentionItems: Pe,
      decorateSlashCommands: Oe,
      slashRankingContext: Je
    } = Iuv({
      config: kdv,
      rankingEnabled: !0,
      rowActions: {
        workspaceContextService: ee,
        cursorRulesService: ie,
        cursorCommandsService: te,
        userHomeUri: void 0,
        fileExists: void 0,
        onOpenPluginMarketplace: qe
      }
    }),
    {
      hashMenu: it
    } = uiv({
      agentReference: c,
      isEligible: c !== void 0
    }),
    rt = uce(() => Pe(Re), [Pe, Re]),
    Ke = zl(c?.composerDataHandle, Zs => Zs?.data.usePrivateWorker === !0),
    nt = _l("enable_watch_video_in_ide"),
    ze = c?.header.source === "cloud" && !Ke,
    ct = c !== void 0 ? !ze : !_b(l.workspaceIdentifier),
    ht = nt && ct,
    xe = ct ? "attachments" : "image",
    {
      images: lt,
      videos: He,
      handleImageDrop: Ne,
      handleAttachmentDrop: tt,
      handleAttachmentSelect: ot,
      handleImageSelect: gt,
      handleImageRemove: pt,
      handleVideoRemove: mt,
      replaceAnnotatedPromptImage: bt,
      clearAttachments: It,
      restoreAttachmentsFromComposerContext: Et
    } = Yuv(be, l),
    Tt = lt.length > 0 || He.length > 0,
    Gt = zhw(bt),
    jt = uce(() => ({
      clipboardService: N,
      fileDialogService: j,
      fileService: $,
      notificationService: z,
      storageService: K
    }), [N, j, $, z, K]),
    Ft = Gm(c?.workspaceFactory.workspace),
    Wt = jxs(Ft, c?.header.id),
    {
      handleFileDrop: nn,
      handleFileDropFromNativeEvent: tn
    } = cuv(_, {
      includeConversionImageAttachments: xe === "attachments",
      includeDocumentAttachments: ht,
      includeVideoAttachments: ht,
      importResource: Wt
    }),
    gn = F2(Zs => PQt({
      services: jt,
      source: {
        alt: Zs.alt,
        src: Zs.url
      }
    }), [jt]),
    Tn = F2((Zs, io) => {
      const Yo = gn(io);
      Yo.length !== 0 && (Zs.preventDefault(), Zs.stopPropagation(), U({
        point: {
          x: Zs.clientX,
          y: Zs.clientY
        },
        ariaLabel: "Image actions",
        sections: Nks(Yo)
      }));
    }, [gn, U]),
    In = F2(Zs => {
      if (!Zs.url) return;
      const io = b.current?.ownerDocument ?? _.current?.editor?.view.dom.ownerDocument;
      if (!io) return;
      const Yo = io.body;
      LQt({
        videoUrl: Zs.url,
        title: Zs.name,
        instantiationService: H,
        portalElement: Yo,
        document: Yo.ownerDocument
      });
    }, [H]);
  kRt(() => {
    Et();
  }, [Et]), kRt(() => () => {
    It();
  }, [It]);
  const en = c?.composerDataHandle,
    {
      presentation: wn
    } = q5i({
      isRestrictedModelPicker: !1
    }),
    fn = uce(() => UQt({
      hideMaxToggle: !1,
      isLocalMode: Rl.localMode,
      isMaxModeRequired: !1,
      shouldConfirmMaxMode: !1
    }), []),
    xn = Ghw({
      modelPickerOpen: y,
      presentation: wn
    }),
    di = F2(Zs => {
      U3n(W, c ? "glass_agent" : "composer", Zs, {
        maxMode: en?.data.modelConfig?.maxMode ?? s?.getModelConfig("composer").maxMode ?? !1,
        chatGenerationUUID: en?.data.latestChatGenerationUUID ?? ""
      });
    }, [c, W, en, s]),
    Vn = F2(() => {
      _.current?.focus();
    }, [_]),
    Ti = F2(() => {
      if (!s) return {
        modelName: "default",
        maxMode: !1
      };
      if (en?.data.modelConfig) return en.data.modelConfig;
      const Zs = en?.data.unifiedMode === "background" ? "background-composer" : "composer";
      return s.getModelConfig(Zs);
    }, [s, en]),
    hi = zl(en, Zs => Zs?.data.unifiedMode === "background"),
    Ai = Qe(BC),
    Ci = hdv(c, Ai),
    un = F2(Zs => {
      if (s) if (en) {
        const io = en.data.unifiedMode === "background" ? "background-composer" : void 0;
        s.setModelConfigForComposer(en, Zs, io, {
          updateGlobalConfig: !0
        }), Ci();
      } else s.setModelConfig("composer", Zs);
    }, [s, en, Ci]),
    {
      models: Ln,
      displayConfiguration: Jn
    } = uce(() => {
      if (!s || !o) return {
        models: [],
        displayConfiguration: MRi
      };
      const Zs = s.getModelPickerDisplayConfiguration(),
        io = s.getAvailableDefaultModels(),
        Yo = o.applicationUserPersistentStorage.aiSettings,
        nc = Yo.modelOverrideEnabled ?? [],
        wo = Yo.modelOverrideDisabled ?? [];
      return {
        models: $3n(io, nc, wo, !1),
        displayConfiguration: Zs
      };
    }, [s, o]),
    Pi = uce(() => {
      const Zs = Ti(),
        io = Yo => {
          if (hi) return Yo;
          const [nc] = Yo;
          return nc ? [{
            ...nc,
            count: 1
          }] : [];
        };
      if (Zs.selectedModels && Zs.selectedModels.length > 0) return io(jQt(Zs.selectedModels));
      if (Zs.modelName && Zs.modelName !== "default") {
        const Yo = String(Zs.modelName).split(",").map(nc => nc.trim());
        return io(Yo.map(nc => ({
          modelId: nc,
          count: 1,
          parameters: []
        })));
      }
      return [];
    }, [hi, Ti]),
    Mi = uce(() => {
      const Zs = Ti();
      return Ln.find(Yo => Yo.name === "default") ? Zs.modelName === "default" || Zs.selectedModels?.[0]?.modelId === "default" : !1;
    }, [Ln, Ti]),
    $n = uce(() => Ti().maxMode ?? !1, [Ti]),
    Nn = F2((Zs, io) => {
      const Yo = hi ? Zs : Zs.slice(0, 1).map(nc => ({
        ...nc,
        count: 1
      }));
      un({
        maxMode: io,
        selectedModels: $Qt(Yo)
      });
    }, [hi, un]),
    Gn = F2(Zs => {
      const io = Ti(),
        Yo = io.modelName === "default" || io.selectedModels?.[0]?.modelId === "default";
      if (Zs) {
        Yo || un({
          selectedModels: [{
            modelId: "default",
            parameters: []
          }]
        });
        return;
      }
      if (Yo) {
        const nc = Ln.find(wo => wo.name !== "default");
        nc && un({
          selectedModels: [{
            modelId: nc.name,
            parameters: []
          }]
        });
      }
    }, [Ti, Ln, un]),
    Ei = F2(Zs => {
      un({
        maxMode: Zs
      });
    }, [un]),
    Pn = F2((Zs, io) => {
      s?.setModelParameterPreferences(Zs, io);
    }, [s]),
    An = uce(() => {
      if (!s) return {};
      const Zs = s.getAllModelParameterPreferences(),
        io = {};
      for (const [Yo, nc] of Object.entries(Zs)) io[Yo] = nc?.parameters;
      return io;
    }, [s]),
    zn = F2(() => {
      ce.executeCommand(hP, "models");
    }, [ce]),
    kn = F2(Zs => {
      s?.clearModelParameterPreferences(Zs);
    }, [s]),
    Di = !M && !!s && !!o && !!ce,
    on = uce(() => g ? fVl({
      multitaskEnabled: f
    }) : [], [f, g]),
    Xt = F2(Zs => {
      if (!g) return;
      const io = tEe(Zs, {
        multitaskEnabled: f
      });
      io !== void 0 && (g(p === io ? void 0 : io), _.current?.focus());
    }, [g, p, _, f]),
    vn = F2(() => {
      g?.(void 0), _.current?.focus();
    }, [g, _]),
    Hn = g && p ? tFi(p, {
      multitaskEnabled: f
    }) ?? null : null,
    Rn = uce(() => g ? ddv({
      selectedMode: p,
      onModeSelect: g,
      focus: () => _.current?.focus(),
      modeOptions: {
        multitaskEnabled: f
      }
    }) : [], [g, p, f]),
    Bn = uce(() => Oe([...Rn, ...$e]), [Oe, Rn, $e]);
  kRt(() => {
    if (c) return b6i(h, "edit", {
      focus: () => _.current?.focus(),
      clear: () => _.current?.clear(),
      isFocused: () => _.current?.editor?.view?.hasFocus?.() ?? !1,
      agentId: c.header.id,
      voiceOwnerId: ue.voiceOwnerId
    });
  }, [c, h, ue.voiceOwnerId]), kRt(() => Cnw(h, {
    handleImageDrop: Ne,
    handleAttachmentDrop: xe === "attachments" ? tt : Ne,
    handleFileDrop: tn,
    setIsDragging: w
  }), [h, xe, Ne, tt, tn]);
  const Hi = F2(Zs => {
      I(Zs), Yhe(Zs, dbe(e, t)), _.current?.focus();
    }, [e, t]),
    vi = Np(l, Uy);
  kRt(() => {
    if (vi === void 0 || T === null) return;
    const Zs = T.view.dom,
      io = vi.getPrevEditingBubbleInputDelegate(h);
    if (io !== void 0) return io.registerFocusElement(Zs), () => {
      io.detachFocusElement(Zs);
    };
  }, [h, vi, T]);
  const nr = F2(Zs => {
      const io = T ?? _.current?.editor;
      return vdv(Zs, io, {
        clipboardService: N,
        openMenu: U,
        onPasteImage: Yo => xe === "attachments" ? tt([Yo], "paste") : Ne([Yo], "paste")
      });
    }, [N, tt, Ne, U, xe, T]),
    $i = F2(() => T ?? _.current?.editor ?? void 0, [_, T]),
    mi = uuv(_, ot, {
      includeDocumentAttachments: ht,
      includeVideoAttachments: ht,
      getEditor: $i,
      importResource: Wt
    }),
    _r = F2(Zs => {
      const io = Array.from(Zs.dataTransfer.files).filter(Yo => !Yo.type.startsWith("image/")).filter(Yo => xe === "attachments" ? uOn(Yo, void 0, {
        includeDocumentAttachments: ht,
        includeVideoAttachments: ht
      }) : Hut(Yo));
      io.length > 0 && (xe === "attachments" ? tt(io) : Ne(io)), nn(Zs);
    }, [tt, nn, Ne, xe, ht]),
    rs = F2(Zs => {
      const io = _.current?.editor;
      if (!io) return;
      const Yo = Le.find(nc => nc.id === Zs);
      Yo && (aGt(io, {
        id: Yo.id,
        name: Yo.commandName ?? Yo.label,
        displayName: Yo.commandName && Yo.commandName !== Yo.label ? Yo.label : void 0,
        description: Yo.description,
        content: "",
        type: "skill",
        sourceUri: Yo.sourceUri,
        badgeAppearance: Yo.badgeAppearance
      }), _e?.applySkillSelectionSideEffects(Yo.id), _.current?.focus());
    }, [_e, Le]),
    As = F2(Zs => {
      _e?.applySelectionSideEffects(Zs);
    }, [_e]),
    Wr = F2((Zs, io) => {
      yVl(Zs, c, {
        commandService: ce,
        environmentService: se,
        openerService: Q,
        workspaceContextService: X,
        canvasMentionProvider: le,
        notificationService: z
      }, io);
    }, [c, le, se, z, Q, ce, X]),
    Ji = F2(Zs => wVl(Zs, oe), [oe]),
    gs = F2(Zs => bdv(Q, Zs), [Q]),
    zs = F2(Zs => {
      const io = Zs.text?.trim() ?? "";
      if (!(io.length > 0 || Zs.hasCommands || Zs.hasMentions || Tt)) return;
      const nc = be.composerDataHandle.data?.context?.selectedImages ?? [],
        wo = new Set(nc.map(Cr => Cr.uuid)),
        bl = new Set(A.map(Cr => Cr.uuid)),
        hl = A.filter(Cr => !wo.has(Cr.uuid)).map(Cr => Cr.uuid),
        Fi = nc.filter(Cr => bl.has(Cr.uuid)),
        Kn = lt.filter(Cr => !Cr.id.startsWith("restore-")).map(Cr => Cr.file),
        dr = be.composerDataHandle.data?.context?.selectedVideos ?? [],
        Gr = new Set(dr.map(Cr => Cr.uuid)),
        es = new Set(P.map(Cr => Cr.uuid)),
        Si = P.filter(Cr => !Gr.has(Cr.uuid)).map(Cr => Cr.uuid),
        Bs = dr.filter(Cr => !es.has(Cr.uuid));
      i({
        text: io,
        richText: Zs.richText,
        newImageFiles: Kn,
        keptContextImages: Fi,
        removedImageIds: hl,
        newVideoAttachments: Bs,
        removedVideoIds: Si,
        commands: Zs.commands,
        mentions: Zs.mentions
      });
    }, [i, Tt, lt, be, A, P]),
    Jr = F2((Zs, io) => {
      ue.handleEditorChange(Zs), n && n(Zs, typeof io == "function" ? io() : io);
    }, [n, ue]),
    mo = Xhw(rt, Me, Fe, Ji, ye, Te, De, Ce),
    ml = Hhw(),
    Pa = vOn(null),
    Or = vOn(null),
    go = Scv({
      listboxId: ml,
      triggerRef: Pa,
      fileInputRef: Or,
      promptInputRef: _,
      modeItems: on,
      onModeSelect: Xt,
      filePickerMode: xe
    }),
    $s = Vhw(_e),
    ha = xzl({
      editor: T,
      suggestionChrome: {
        kind: "anchored",
        config: Ue
      },
      slashCommands: Bn,
      slashRankingContext: Je,
      slashMenuVariant: "glass",
      onSlashCommandSelect: As,
      onSlashSessionStart: $s,
      mentionSuggestions: mo,
      hashMenu: it,
      shouldConsumeTabForIndent: !1,
      renderPlusTray: go
    }),
    {
      togglePlus: Jo
    } = ha,
    Ol = {
      ariaLabel: D(5256, null),
      autoFocus: !0,
      onFocus: pe,
      onBlur: fe,
      plainText: !0,
      onMentionChipAction: Wr,
      onOpenLink: gs,
      onChange: Jr,
      onContextMenu: nr,
      onEditorReady: Hi,
      placeholder: Hn?.placeholder ?? "Edit message..."
    };
  return nFi("div", {
    className: ge ? "prompt-edit-input prompt-edit-input-voice-recording" : "prompt-edit-input",
    ref: b,
    style: {
      width: "100%"
    },
    children: [O, nFi(uk, {
      hasAttachmentMedia: Tt,
      isDragging: k,
      mentionChipResolve: Ji,
      onDrop: _r,
      onEscape: y ? void 0 : r,
      onImageDrop: xe === "attachments" ? tt : Ne,
      onSubmit: zs,
      ref: _,
      slashMenuPlacement: "bottom-start",
      submitOnCmdEnter: Y,
      suggestionSlots: ha.suggestionSlots,
      variant: "expanded",
      children: [Tt && NBe(uk.ImageGrid, {
        getFullscreenActions: gn,
        images: lt,
        onFullscreenContextMenu: Tn,
        onRemove: pt,
        onSaveDrawing: Gt,
        onVideoClick: In,
        onVideoRemove: mt,
        videos: He
      }), NBe(uk.Editor, {
        ...Ol
      }), nFi(uk.Toolbar, {
        children: [nFi(uk.Toolbar.Left, {
          children: [NBe(viv, {
            fileInputRef: Or,
            filePickerMode: xe,
            includeVideoAttachments: ht,
            modeItems: on,
            onAttachmentSelect: xe === "attachments" ? mi : void 0,
            onImageSelect: xe === "image" ? gt : void 0,
            onModeSelect: Xt,
            onSkillSelect: rs,
            onTogglePlus: Jo,
            plusListboxId: ml,
            plusOpen: ha.plusOpen,
            plusTriggerRef: Pa,
            selectedMode: p,
            skillsItems: Le
          }), !ge && nFi(Whw, {
            children: [Hn && NBe(DD, {
              className: ldv,
              color: Hn.color,
              icon: Hn.icon,
              onClose: vn,
              title: Hn.description,
              variant: "filled",
              children: Hn.label
            }), Di && NBe(uk.ModelPicker, {
              displayConfiguration: Jn,
              hideMaxToggle: fn.hideMaxToggle,
              hideMultiModelToggle: !hi,
              initialAutoMode: Mi,
              initialMaxMode: $n,
              initialMultiModelMode: hi && Pi.length > 1,
              initialSelections: Pi,
              maxModeActionMode: fn.maxModeActionMode,
              maxModelCount: hi ? fLi : 1,
              maxSelectedModelCount: hi ? U6l : void 0,
              models: Ln,
              onAddModels: zn,
              onAutoModeChange: Gn,
              onClearParameterPreferences: kn,
              onClose: Vn,
              onInteraction: di,
              onMaxModeChange: Ei,
              onOpenChange: S,
              onParameterPreferencesChange: Pn,
              onSelectionChange: Nn,
              open: y,
              placement: "top-start",
              savedModelParameters: An,
              selectionFocusTarget: "host",
              trigger: xn,
              children: NBe(yLi, {
                onInteraction: di,
                presentation: wn
              })
            })]
          })]
        }), NBe(uk.Toolbar.Right, {
          children: NBe(dWl, {
            hasAttachmentMedia: Tt,
            hasContent: ue.hasContent,
            isProcessing: ue.isProcessing,
            isRecording: ue.isRecording,
            onCancelClick: ue.handleCancelClick,
            onMicClick: ue.handleMicClick,
            onMicHoldEnd: ue.handleMicHoldEnd,
            onMicHoldStart: ue.handleMicHoldStart,
            onStopClick: ue.handleStopClick,
            primarySubmitAction: "send",
            recordingDuration: ue.recordingDuration,
            stream: ue.stream
          })
        })]
      })]
    })]
  });
}
function Yhw(t) {
  return NBe(Evs, {
    children: NBe(Khw, {
      ...t
    })
  });
}
function Xhw(t, e, n, i, r, s, o, a) {
  return uce(() => ({
    items: t,
    loading: e,
    pendingStatusText: a,
    onQueryChange: n,
    resolve: i,
    resolvePastChatSelection: r,
    renderPastChatIcon: s,
    refresh: o
  }), [t, e, a, n, i, r, s, o]);
}
var Sdv,
  kdv,
  Qhw = L({
    "PromptEditInput.react.js"() {
      "use strict";

      E(), Rt(), ba(), ym(), hWl(), Env(), qn(), Ns(), Lt(), nce(), snv(), hiv(), _iv(), kcv(), Pzl(), yRt(), $xs(), z5i(), pN(), xuv(), Idw(), Nuv(), Jzl(), Y5i(), juv(), lVl(), aut(), MP(), p5(), Nc(), pVl(), Qxs(), Sd(), DBe(), _Vl(), M_(), ds(), _d(), fs(), kt(), Gs(), kc(), VJ(), er(), vT(), pdv(), i1(), Ug(), k2n(), wr(), ao(), Ss(), WPe(), kie(), xw(), Lhw(), SVl(), IRn(), nAs(), Vg(), ATt(), C2(), Wct(), _dv(), pAt(), OQt(), ydv(), KI(), sKe(), j3n(), Kle(), SLi(), kLi(), CVl(), Sdv = new aa([]), kdv = {};
    }
  });
function Zhw(t, e) {
  const n = t.closest(`.${wdv}`);
  if (!n) return !1;
  const {
    scrollTop: i,
    scrollHeight: r,
    clientHeight: s
  } = n;
  return e < 0 ? i > 0 : e > 0 ? i + s < r : !1;
}
function Jhw(t, e) {
  return Vc(t) && Zhw(t, e);
}
function epw(t) {
  const e = n => {
    Jhw(n.target, n.deltaY) && n.stopPropagation();
  };
  return t.addEventListener("wheel", e), () => {
    t.removeEventListener("wheel", e);
  };
}
var wdv,
  tpw = L({
    "composerHumanRowEditWheel.js"() {
      "use strict";

      E(), qn(), wdv = "ui-prompt-input-editor__content";
    }
  });
import { useEffect as npw, useRef as ipw } from "./react-runtime/react/esm-index-production.js";
function rpw() {
  const t = ipw(null);
  return npw(() => {
    const e = t.current;
    if (e !== null) return epw(e);
  }, []), t;
}
var spw = L({
  "useHumanRowEditShellRef.react.js"() {
    "use strict";

    E(), tpw();
  }
});
import { useMemo as opw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Cdv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function apw(t) {
  const e = t.runtime.inputs.getBubble(t.bubbleId);
  return {
    composerId: t.runtime.inputs.composerDataHandle().data.composerId,
    agentReference: t.runtime.inputs.agentReference(),
    initialText: e ? GZg(e) : "",
    initialRichText: e ? wtw(e) : void 0,
    initialContextImages: e?.context?.selectedImages,
    initialContextVideos: e?.context?.selectedVideos,
    selectedMode: tEe(t.runtime.inputs.messageContext.currentComposer().unifiedMode)
  };
}
function lpw({
  model: t,
  runtime: e
}) {
  const n = opw(() => ({
      bubbleId: t.bubbleId,
      runtime: e
    }), [t.bubbleId, e]),
    i = O2(n, apw),
    r = i.agentReference?.header,
    o = !(Gm(r?.isProject) === !0 && r !== void 0 && _xi(r)),
    a = () => e.actions.cancelEditing(t.bubbleId),
    l = e.actions.selectPromptEditMode,
    c = d => {
      e.actions.submitEditedMessage(t.bubbleId, d);
    },
    u = rpw();
  return Cdv("div", {
    ref: u,
    style: {
      width: "100%"
    },
    children: Cdv(Yhw, {
      agentReference: i.agentReference,
      commandService: e.editServices.commandService,
      composerId: i.composerId,
      initialContextImages: i.initialContextImages,
      initialContextVideos: i.initialContextVideos,
      initialRichText: i.initialRichText,
      initialText: i.initialText,
      modelConfigService: e.editServices.modelConfigService,
      multitaskModeAvailable: o,
      onCancel: a,
      onModeSelect: l,
      onSubmit: c,
      reactiveStorageService: e.editServices.reactiveStorageService,
      selectedMode: i.selectedMode,
      workbench: e.editServices.workbench
    })
  });
}
var cpw = L({
  "ComposerHumanRowEditInput.react.js"() {
    "use strict";

    E(), aut(), ZB(), p5(), Qhw(), mVl(), qZg(), spw();
  }
});
import { jsx as EVl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Tdv({
  onClick: t,
  shortcut: e
}) {
  const n = e !== void 0 && e.length > 0;
  return EVl(Cs, {
    content: EVl(to, {
      shortcut: n ? e : void 0,
      title: "Stop"
    }),
    offset: 6,
    children: EVl(co, {
      "aria-label": n ? `Stop ${e}` : "Stop",
      className: "stop-button",
      icon: "stop-circle",
      iconSize: 24,
      iconVariant: "filled",
      onClick: i => {
        i.stopPropagation(), i.nativeEvent.stopImmediatePropagation(), t();
      },
      rounded: !0,
      size: "md",
      tone: "monochrome"
    })
  });
}
var Edv = L({
  "GlassHumanMessageStopButton.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { useEffect as upw, useState as Idv } from "./react-runtime/react/esm-index-production.js";
import { jsx as OKe } from "./react-runtime/react/esm-jsx-runtime-production.js";