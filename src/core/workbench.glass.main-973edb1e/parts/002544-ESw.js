function ESw({
  bubbleId: t,
  composerDataHandle: e,
  instantiationService: n,
  isGlass: i,
  latestTaskBySubagentStore: r,
  sourceComposerId: s,
  getAgentReference: o
}) {
  const a = Yut(() => n.invokeFunction(ye => ({
      agentRepositoryService: ye.get(oa),
      cloudAgentRepositoryService: ye.get(BC),
      composerDataService: ye.get(no),
      backgroundComposerDataService: ye.get(RA),
      aiServerConfigService: ye.get(Fy),
      serverConfigService: ye.get(Fy),
      backgroundWorkService: ye.get(WD),
      commandService: ye.get(sr),
      composerPlanService: ye.get(z4),
      composerService: ye.get(ep),
      composerUtilsService: ye.get(FM),
      composerViewsService: ye.get(Uy),
      editorGroupService: ye.get(wa),
      editorService: ye.get(mr),
      experimentService: ye.get(Pr),
      mcpService: ye.get(Iw),
      modelConfigService: ye.get(Om),
      storageService: ye.get(yi),
      structuredLogService: ye.get(qh),
      subagentsService: ye.get(YPe),
      workspaceMetadataService: ye.get(tg),
      toolCallHumanReviewService: ye.get(TX),
      parentConversationStatusFallbackEnabled: ye.get(Sie).isCursorAgentHostEnabled()
    })), [n]),
    l = zut(ye => {
      const Te = () => {
          a.subagentsService.getRawSubagents().then(() => ye(), () => {});
        },
        Ce = a.subagentsService.onDidSubagentsChange(Te);
      return Te(), () => Ce.dispose();
    }, () => wSw(a.subagentsService), [a], CSw),
    c = zut(ye => {
      const Te = new Pt();
      return Te.add(a.storageService.onDidChangeValue(-1, void 0, Te)(ye)), () => Te.dispose();
    }, () => Lh(a.storageService, "subagentModelOverrides").explore?.mode, [a]),
    u = Yut(() => a.experimentService.checkFeatureGate("task_card_tips_enabled", {
      disableExposureLog: !0
    }), [a]),
    d = Yut(() => a.experimentService.getDynamicConfigParam(Dmv, "startup_tips", {
      disableExposureLog: !0
    }), [a]),
    h = Yut(() => fSw(t), [t]),
    [p, f] = mSw(void 0),
    g = p?.handle,
    _ = p?.isReal === !0,
    b = dSw(a.composerDataService, g),
    y = RYl(r.subscribe, r.getSnapshot, r.getSnapshot),
    S = zut(ye => {
      const Te = a.backgroundWorkService.backgroundWorkItems.event(ye);
      return () => Te.dispose();
    }, () => a.backgroundWorkService.backgroundWorkItems.value, [a]),
    k = Yut(() => ({
      composerDataService: a.composerDataService,
      parentHandle: e,
      bubbleId: t
    }), [a, e, t]),
    w = O2(k, vSw),
    T = ySw(a.agentRepositoryService, w),
    I = O2(k, _Sw),
    A = bSw(a.agentRepositoryService, I ? w : void 0),
    P = Yut(() => ({
      services: a,
      parentHandle: e,
      bubbleId: t,
      subagentHandle: g,
      hasRealSubagentHandle: _,
      latestTaskBySubagent: y,
      isGlass: i,
      startupTipsEnabled: u,
      startupTips: d,
      startupTipRandom: h,
      getAgentReference: o,
      backgroundWorkItems: S,
      childConversationState: T,
      cloudChildRemoteStatus: A,
      customAgentModelByName: l,
      exploreModelOverrideMode: c
    }), [a, e, t, g, _, y, i, u, d, h, o, S, T, A, l, c]),
    M = O2(P, kSw),
    N = a.composerDataService.getRootComposerId(e.composerId),
    O = o()?.header,
    U = a.agentRepositoryService.getAgentHeader(N) ?? (O?.id === N ? O : void 0),
    j = M?.wiring.childComposerId,
    $ = j === void 0 ? void 0 : a.agentRepositoryService.getAgentHeader(j),
    H = SSw(a.cloudAgentRepositoryService, O, j),
    W = qWg({
      placement: H,
      childHeader: $,
      rootHeader: U,
      workspaceMetadataService: a.workspaceMetadataService
    }),
    z = M?.isSelfHostedPlacement === !0 && H !== "same_vm" && (W === void 0 || W === "cloud") ? "device-desktop" : W,
    K = jo(M),
    G = jo(g),
    Y = jo(b),
    Q = Yut(() => ({
      instantiationService: n,
      parentHandle: e,
      bubbleId: t,
      sourceComposerId: s,
      isGlass: i,
      composerDataService: a.composerDataService,
      backgroundComposerDataService: a.backgroundComposerDataService,
      aiServerConfigService: a.aiServerConfigService,
      commandService: a.commandService,
      composerService: a.composerService,
      composerUtilsService: a.composerUtilsService,
      composerViewsService: a.composerViewsService,
      editorGroupService: a.editorGroupService,
      editorService: a.editorService,
      structuredLogService: a.structuredLogService,
      toolCallHumanReviewService: a.toolCallHumanReviewService,
      getMcpServers: () => a.mcpService.allServers(),
      getSubagentHandle: () => G.current,
      getChildComposerId: () => K.current?.wiring.childComposerId,
      getNestedNodes: () => Y.current,
      getCardTitle: () => K.current?.title ?? ""
    }), [n, e, t, s, i, a, K, G, Y]),
    X = jo(Q),
    ee = M?.wiring.childComposerId,
    te = M?.wiring.taskReachedTerminalStatus === !0,
    ie = M?.wiring.taskParamModelNameForDisplay,
    re = M?.wiring.legacyFallbackComposerId,
    se = M?.wiring.toolCallId;
  TSw({
    hasModel: M !== void 0,
    services: a,
    instantiationService: n,
    parentHandle: e,
    bubbleId: t,
    sourceComposerId: s,
    childComposerId: ee,
    taskReachedTerminalStatus: te,
    taskParamModelName: ie,
    legacyFallbackComposerId: re,
    toolCallId: se,
    actionContextRef: X,
    setSubagentHandleState: f
  });
  const le = LBe(ye => {
      const Te = K.current?.wiring.shouldOpenReviewSubagentToSide === !0 || yJt(ye);
      DKl(Q, {
        openToSide: Te
      }).catch(Sr);
    }, [Q, K]),
    {
      onLinkTargetContextMenu: ce
    } = VI(),
    ae = LBe(ye => {
      const Te = K.current,
        Ce = Te?.wiring.childComposerId;
      ce === void 0 || Ce === void 0 || ce(ye.nativeEvent, {
        kind: "agent",
        agentId: Ce,
        name: Te?.title ?? "",
        open: () => {
          DKl(Q, {
            openToSide: Te?.wiring.shouldOpenReviewSubagentToSide === !0
          }).catch(Sr);
        }
      });
    }, [Q, K, ce]),
    de = LBe(ye => {
      if (ye === "allow") {
        U_w(Q).catch(Sr);
        return;
      }
      ye === "stop" && j_w(Q, {
        chatGenerationUUID: K.current?.wiring.chatGenerationUUID
      });
    }, [Q, K]),
    ue = LBe(() => {
      a.commandService.executeCommand(hP, "models", s_l);
    }, [a]),
    pe = Yut(() => {
      const ye = new Map();
      for (const Te of b) ye.set(Te.composerId, {
        node: Te
      });
      return ye;
    }, [b]),
    me = Yut(() => ({
      ...a,
      customAgentModelByName: l,
      exploreModelOverrideMode: c
    }), [a, l, c]),
    fe = LBe((ye, Te, Ce) => xvw(ye, {
      node: Ce.node,
      mcpServers: ye.mcpService.allServers(),
      modelLookupModels: ye.modelConfigService.getAvailableDefaultModels(),
      hideModelIndicators: iAs(o()),
      isGlass: i,
      customAgentModelByName: ye.customAgentModelByName,
      exploreModelOverrideMode: ye.exploreModelOverrideMode
    }), [o, i]),
    be = mws(me, pe, fe),
    ge = LBe((ye, Te) => {
      dfv(Q, ye, {
        openToSide: yJt(Te)
      }).catch(Sr);
    }, [Q]),
    _e = LBe((ye, Te) => {
      if (Te === "allow") {
        $_w(Q, ye);
        return;
      }
      if (Te === "answer") {
        dfv(Q, ye).catch(Sr);
        return;
      }
      Te === "view-plan" && H_w(Q, ye).catch(Sr);
    }, [Q]);
  if (!M) return null;
  const Ee = Evw(M);
  return PYl(OEa, {
    actions: Ee.actions,
    clickable: Ee.clickable,
    environmentIcon: z === void 0 ? void 0 : PYl(gvv, {
      icon: z
    }),
    indicator: Svv(Ee.indicator),
    model: M.model ? {
      ...M.model,
      onEdit: M.modelEditOpensExploreSettings ? ue : void 0
    } : void 0,
    nestedRows: Ivw(b, be).map(gSw),
    onActionClick: de,
    onClick: le,
    onContextMenu: ae,
    onNestedRowActionClick: _e,
    onNestedRowClick: ge,
    startupTip: Ee.startupTip,
    status: Ee.status,
    title: Ee.title
  });
}
var ISw = L({
  "ComposerTaskTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), vvv(), _i(), ba(), mp(), Ve(), bi(), p5(), IAs(), ds(), wu(), er(), jm(), jB(), Lk(), SJt(), I2(), Nze(), MO(), C2i(), ul(), vT(), qf(), Nd(), $o(), bs(), Ype(), Bh(), Kie(), qAn(), g1(), Hl(), t7(), C2(), CVl(), oxi(), rle(), pEt(), Emv(), VKl(), efv(), AF(), Pie(), Lmv(), pfv(), TAs(), Fmv(), hSw(), UAs();
  }
});
import { createElement as nEe, Fragment as xSw } from "./react-runtime/react/esm-index-production.js";
function ASw(t) {
  const {
    composerDataHandle: e,
    instantiationService: n,
    isGlass: i,
    getAgentReference: r,
    getSwitchModeAcceptKeybinding: s,
    latestTaskBySubagentStore: o,
    ensureLatestTaskBySubagentSeed: a
  } = t;
  return ({
    sourceIds: l,
    vm: c,
    loading: u,
    hasError: d
  }) => {
    const h = l[0];
    if (h) switch (c.case) {
      case "createPlanToolCall":
        return nEe(_1w, {
          bubbleId: h,
          composerDataHandle: e,
          detail: i ? "glass" : "ide",
          instantiationService: n,
          vm: c
        });
      case "computerUseToolCall":
        return nEe(myw, {
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          stepLoading: u
        });
      case "connectScmToolCall":
        return nEe(Syw, {
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          vm: c
        });
      case "switchModeToolCall":
        return nEe(oSw, {
          acceptKeybinding: s(),
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          vm: c
        });
      case "mcpAuthToolCall":
        return nEe(q1w, {
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          vm: c
        });
      case "askQuestionToolCall":
        {
          const p = d ? void 0 : OAs(c),
            f = p === void 0 ? void 0 : pvv({
              request: p,
              vm: c
            });
          return f === void 0 ? void 0 : nEe(omp, f);
        }
      case "unrendered":
        return (c.toolCase === "stopAgentToolCall" || c.toolCase === "sendToAgentToolCall") && Afv(n) ? nEe(Pfv, {
          toolCase: c.toolCase,
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          isGlass: i,
          loading: u,
          hasError: d
        }) : void 0;
      case "taskToolCall":
        return c.agentTool !== void 0 ? nEe(Pfv, {
          toolCase: c.agentTool,
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          isGlass: i,
          loading: u,
          hasError: d
        }) : (a(), nEe(ESw, {
          bubbleId: h,
          composerDataHandle: e,
          instantiationService: n,
          isGlass: i,
          latestTaskBySubagentStore: o,
          sourceComposerId: i ? e.composerId : void 0,
          getAgentReference: r
        }));
      default:
        return;
    }
  };
}
function RSw(t) {
  const {
    composerDataHandle: e,
    instantiationService: n,
    isGlass: i
  } = t;
  return ({
    sourceIds: r
  }) => {
    const s = r[0];
    if (!s || !Afv(n)) return;
    const o = n.invokeFunction(a => a.get(no).getComposerBubbleUntracked(e, s));
    return AQa(o) === void 0 ? void 0 : nEe(ryw, {
      bubbleId: s,
      composerDataHandle: e,
      instantiationService: n,
      isGlass: i
    });
  };
}
function PSw(t) {
  const {
    analyticsService: e,
    composerDataHandle: n,
    instantiationService: i,
    mcpService: r
  } = t;
  return ({
    sourceIds: s,
    vm: o,
    callId: a,
    allowScriptedContent: l
  }) => {
    if (o.case !== "mcpToolCall") return;
    const c = s[0],
      u = o.providerIdentifier,
      d = o.toolName || o.rawName,
      h = l && c && u && d ? nEe(A1w, {
        bubbleId: c,
        composerId: n.composerId,
        instantiationService: i,
        providerIdentifier: u,
        toolName: d
      }) : void 0,
      p = a ? nEe(X1w, {
        analyticsService: e,
        mcpService: r,
        toolCallId: a
      }) : void 0;
    if (!(h === void 0 && p === void 0)) return nEe(xSw, null, h, p);
  };
}
var MSw = L({
  "composerTranscriptToolCardRegistry.react.js"() {
    "use strict";

    E(), Rt(), Hl(), hbe(), FAs(), Dfv(), fyw(), kyw(), b1w(), R1w(), z1w(), Z1w(), mvv(), aSw(), ISw();
  }
});
async function kvv(t, e, n) {
  const i = e.composerId,
    r = e.data.createdFromBackgroundAgent?.bcId;
  if (t.analyticsService.trackEvent("review_changes.opened", {
    entrypoint: "end_of_turn_summary",
    composer_id: i
  }), t.workbenchEnvironmentService.isGlass === !0) {
    await t.commandService.executeCommand(Uus, {
      scope: "lastTurn",
      agentId: n.agentId,
      ...(n.filePath !== void 0 ? {
        filePath: n.filePath
      } : {})
    });
    return;
  }
  await t.reviewChangesService.openOrUpdateReviewChangesEditor(i, r !== void 0 ? {
    fromBackgroundAgent: {
      bcId: r
    }
  } : void 0);
}
var DSw = L({
  "openComposerReviewChanges.js"() {
    "use strict";

    E(), AJ();
  }
});
import { createElement as NSw, useCallback as wvv, useEffect as LSw, useMemo as MYl, useState as OSw } from "./react-runtime/react/esm-index-production.js";
import { jsx as FSw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BSw({
  summary: t,
  lookupHeader: e,
  agentId: n,
  composerDataHandle: i,
  instantiationService: r
}) {
  const s = t.turnBubbleIds.map(o => e(o)).filter(o => o !== void 0);
  if (s.length !== 0) return NSw(USw, {
    agentId: n,
    aiHeaders: s,
    composerDataHandle: i,
    instantiationService: r,
    pairIndex: t.pairIndex
  });
}
function USw({
  agentId: t,
  aiHeaders: e,
  composerDataHandle: n,
  instantiationService: i,
  pairIndex: r
}) {
  const {
    files: s,
    onReview: o,
    reviewFileInLastTurn: a
  } = jSw({
    agentId: t,
    aiHeaders: e,
    composerDataHandle: n,
    instantiationService: i,
    pairIndex: r
  });
  return s.length === 0 ? null : FSw(sap, {
    files: s,
    onFileClick: a,
    onReview: o
  });
}
function jSw({
  agentId: t,
  aiHeaders: e,
  composerDataHandle: n,
  instantiationService: i,
  pairIndex: r
}) {
  const s = MYl(() => i.invokeFunction(h => ({
      diffScopeService: h.get(kOn),
      vsContext: {
        analyticsService: h.get(Zr),
        commandService: h.get(sr),
        composerDataService: h.get(no),
        instantiationService: i,
        reviewChangesService: h.get(rMe),
        workbenchEnvironmentService: h.get(cs)
      }
    })), [i]),
    o = MYl(() => `${n.composerId}|${r}|${e.map(h => h.bubbleId).join(",")}`, [e, n.composerId, r]),
    [a, l] = OSw();
  LSw(() => {
    if (e.length === 0) return;
    let h = !1;
    return kfv({
      aiHeaders: [...e],
      composerDataHandle: n,
      diffScopeService: s.diffScopeService,
      pairIndex: r,
      vsContext: s.vsContext
    }).then(p => {
      h || l(p);
    }).catch(() => {
      h || l(void 0);
    }), () => {
      h = !0;
    };
  }, [n, r, s, o]);
  const c = MYl(() => a ? rap(a) : [], [a]),
    u = wvv(() => {
      kvv(s.vsContext, n, {
        agentId: t
      });
    }, [t, n, s]),
    d = wvv(h => {
      kvv(s.vsContext, n, {
        agentId: t,
        filePath: h
      });
    }, [t, n, s]);
  return {
    files: c,
    onReview: u,
    reviewFileInLastTurn: d
  };
}
var $Sw = L({
  "ComposerEndOfTurnSummary.react.js"() {
    "use strict";

    E(), Rt(), ds(), Ss(), ao(), gFi(), Hl(), flt(), zKl(), DSw();
  }
});
import { useCallback as HSw, useEffect as WSw, useReducer as GSw, useRef as qSw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Cvv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zSw({
  codeProps: t,
  wordWrap: e,
  createStreamingTokenizer: n,
  onOpenFile: i
}) {
  const [, r] = GSw(f => f + 1, 0),
    s = qSw(void 0),
    o = n != null;
  WSw(() => {
    if (!o) return;
    const f = HI.onDidChange(() => {
      r();
    });
    return () => f.dispose();
  }, [o]);
  const a = t.children.replace(/\n$/, "");
  let l;
  n ? (s.current ??= n(), l = s.current.update({
    code: a,
    language: t.language,
    streaming: t.streaming
  })) : s.current = void 0;
  const {
      filePath: c,
      startLine: u,
      endLine: d,
      onHeaderContextMenu: h
    } = t,
    p = HSw(() => {
      c && i && i(c, u !== void 0 ? {
        startLine: u,
        endLine: d
      } : void 0);
    }, [c, u, d, i]);
  return Cvv("div", {
    className: "composer-message-codeblock",
    children: Cvv(Pkt, {
      className: `language-${t.language || "text"}`,
      copyText: t.copyText,
      endLine: d,
      filePath: c,
      onHeaderClick: c && i ? p : void 0,
      onHeaderContextMenu: h,
      showIndentGuides: !1,
      startLine: u,
      streaming: t.streaming,
      tokens: l,
      wordWrap: t.wordWrap ?? e,
      children: t.children
    })
  });
}
var VSw = L({
  "ComposerTranscriptCodeBlock.react.js"() {
    "use strict";

    E(), Rt(), Ey();
  }
});
function eRs(t) {
  return Tvv.exec(t.trim())?.[1];
}
async function KSw(t) {
  const {
      fileService: e,
      storeRoot: n,
      sourcePath: i
    } = t,
    r = st.joinPath(n, "visualizations"),
    s = st.joinPath(r, i);
  try {
    const [l, c] = await Promise.all([e.stat(r), e.stat(s)]);
    if (!l.isDirectory || l.isSymbolicLink || !c.isFile || c.isSymbolicLink) return {
      status: "file-error",
      reason: "unsafe-path"
    };
    if (c.size !== void 0 && c.size > tRs) return {
      status: "file-error",
      reason: "file-too-large"
    };
  } catch (l) {
    return aM(l) === 1 ? {
      status: "waiting-for-file"
    } : {
      status: "file-error",
      reason: "read-failed"
    };
  }
  const o = [n, r, s],
    a = await Promise.all(o.map(l => e.realpath(l))).catch(() => {});
  if (a === void 0 || Iu.isEqual(a[1], a[0]) || !Iu.isEqualOrParent(a[1], a[0]) || Iu.isEqual(a[2], a[1]) || !Iu.isEqualOrParent(a[2], a[1])) return {
    status: "file-error",
    reason: "unsafe-path"
  };
  try {
    const l = await e.readFileStream(a[2], {
        position: 0,
        length: DYl,
        limits: {
          size: DYl
        }
      }),
      c = await aW(l.value);
    if (c.byteLength > tRs) return {
      status: "file-error",
      reason: "file-too-large"
    };
    const [u, d, h] = await Promise.all([Promise.all(o.map(p => e.realpath(p))).catch(() => {}), e.stat(r), e.stat(s)]);
    return u === void 0 || !a.every((p, f) => Iu.isEqual(p, u[f])) || !d.isDirectory || d.isSymbolicLink || !h.isFile || h.isSymbolicLink ? {
      status: "file-error",
      reason: "unsafe-path"
    } : {
      status: "ready",
      html: c.toString()
    };
  } catch (l) {
    const c = aM(l);
    return c === 7 ? {
      status: "file-error",
      reason: "file-too-large"
    } : c === 1 ? {
      status: "waiting-for-file"
    } : {
      status: "file-error",
      reason: "read-failed"
    };
  }
}
async function YSw(t) {
  const e = eRs(t.src);
  return e === void 0 ? {
    status: "file-error",
    reason: "invalid-source"
  } : KSw({
    fileService: t.fileService,
    storeRoot: st.file(t.storeFilesDir),
    sourcePath: e
  });
}
var tRs,
  DYl,
  Tvv,
  Evv = L({
    "agentStoreVisualizationLoader.js"() {
      "use strict";

      E(), za(), Rr(), Sn(), fs(), HZa(), tRs = Math.floor(_A.MB * 1.5), DYl = tRs + 1, Tvv = new RegExp(`^(?:visualizations\\/)?(${$Za})$`, "i");
    }
  });
function XSw(t) {
  return function (n) {
    const i = HHk(n);
    return i === void 0 || !Object.hasOwn(t, i.kind) ? null : t[i.kind](i);
  };
}
var QSw = L({
  "cursorContentMarkdownComponent.react.js"() {
    "use strict";

    E(), lp();
  }
});
function ZSw(t) {
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const e = t;
  if (!(e.type !== FYl || typeof e.frameInstanceId != "string" || e.frameInstanceId.length === 0 || e.frameInstanceId.length > 128 || e.kind !== "exception" && e.kind !== "rejection" || typeof e.message != "string")) return {
    frameInstanceId: e.frameInstanceId,
    kind: e.kind,
    message: e.message.slice(0, Pvv),
    stack: typeof e.stack == "string" && e.stack.length > 0 ? e.stack.slice(0, Mvv) : void 0
  };
}
function JSw(t) {
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const e = t;
  if (!(e.type !== BYl || typeof e.frameInstanceId != "string" || typeof e.x != "number" || typeof e.y != "number" || !Number.isFinite(e.x) || !Number.isFinite(e.y))) return {
    frameInstanceId: e.frameInstanceId,
    x: e.x,
    y: e.y
  };
}
function ekw(t) {
  return t.includes(UYl) ? {
    fragment: t.replaceAll(UYl, ""),
    injectD3: !0
  } : {
    fragment: t,
    injectD3: !1
  };
}
function tkw(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Ivv(t, e) {
  const n = e === "script" ? /<\/script/gi : /<\/style/gi;
  return t.replace(n, `<\\/${e}`);
}
function xvv(t) {
  return `<style>${Ivv(t, "style")}</style>`;
}
function NYl(t) {
  return `<script>${Ivv(t, "script")}</script>`;
}
function nkw(t) {
  const e = [`<meta http-equiv="Content-Security-Policy" content="${Avv}">`, '<meta charset="utf-8">', `<title>${tkw(t.title)}</title>`, xvv(Dvv)];
  if (t.kitCss && e.push(xvv(t.kitCss)), e.push(NYl(Nvv)), t.headScripts) for (const i of t.headScripts) e.push(NYl(i));
  const n = [];
  if (t.runtimeScripts) for (const i of t.runtimeScripts) n.push(NYl(i));
  return `<!DOCTYPE html>
<html lang="en" data-theme="${t.theme}">
<head>
${e.join(`
`)}
</head>
<body>
<main>${t.fragment}</main>
${n.join(`
`)}
</body>
</html>`;
}
var Avv,
  LYl,
  OYl,
  FYl,
  BYl,
  Rvv,
  Pvv,
  Mvv,
  Dvv,
  Nvv,
  UYl,
  nRs = L({
    "visualizationShell.js"() {
      "use strict";

      E(), Avv = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; object-src 'none'; worker-src 'none'; media-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'", LYl = "visualization-height", OYl = "visualization-chart-tooltip", FYl = "visualization-error", BYl = "visualization-context-menu", Rvv = 2e4, Pvv = 2e3, Mvv = 8e3, Dvv = `
html { color-scheme: light; }
html[data-theme="dark"] { color-scheme: dark; }
html, body {
	margin: 0;
	overflow: hidden;
	background: transparent;
	box-sizing: border-box;
}
body {
	padding: 12px 0;
	color: var(--foreground);
	font-family: var(--font-sans);
	font-size: var(--font-size-normal);
	font-weight: var(--font-weight-normal);
	line-height: var(--line-height-normal);
}
main { display: block; width: 100%; }
`.trim(), Nvv = `(function () {
	const sendToHost = window.parent.postMessage.bind(window.parent);
	const postToHost = (message) => sendToHost(message, '*');
	const params = new URL(location.href).searchParams;
	const parentOrigin = params.get('parentOrigin');
	const frameInstanceId = params.get('frameInstanceId');

	// Fragment scripts can throw any value, including ones whose properties
	// throw; reading a report must never throw from these listeners.
	const read = (value, key) => {
		try {
			return value !== null && (typeof value === 'object' || typeof value === 'function')
				? value[key]
				: undefined;
		} catch {
			return undefined;
		}
	};
	const text = (value) => {
		if (value === undefined || value === null) {
			return undefined;
		}
		try {
			return String(value);
		} catch {
			return undefined;
		}
	};
	// The host caps every field; the bridge only stringifies.
	const postError = (kind, message, stack) => {
		postToHost({
			type: '${FYl}',
			frameInstanceId: frameInstanceId,
			kind: kind,
			message: message || '',
			stack: text(stack)
		});
	};
	window.addEventListener('error', (event) => {
		const error = event.error;
		const message = text(event.message) || text(read(error, 'message'));
		// Chromium reports a ResizeObserver whose callback resized what it
		// observes as an error with no thrown value; delivery only moves to
		// the next frame, so nothing failed to render.
		if (error == null && message && message.startsWith('ResizeObserver loop')) {
			return;
		}
		postError('exception', message, read(error, 'stack'));
	});
	window.addEventListener('unhandledrejection', (event) => {
		const reason = event.reason;
		const reasonMessage = text(read(reason, 'message'));
		const reasonName = text(read(reason, 'name'));
		postError(
			'rejection',
			reasonMessage === undefined
				? text(reason)
				: reasonName ? reasonName + ': ' + reasonMessage : reasonMessage,
			read(reason, 'stack')
		);
	});

	let lastHeight = -1;
	let heightRaf = 0;

	const measureHeight = () => {
		const body = document.body;
		const main = document.querySelector('main');
		if (!body && !main) {
			const docEl = document.documentElement;
			return Math.ceil(Math.max(docEl.scrollHeight, docEl.offsetHeight));
		}
		return Math.ceil(Math.max(
			(body && body.scrollHeight) || 0,
			(body && body.offsetHeight) || 0,
			(main && main.scrollHeight) || 0,
			(main && main.offsetHeight) || 0
		));
	};

	const postHeight = () => {
		heightRaf = 0;
		const height = measureHeight();
		if (height === lastHeight) {
			return;
		}
		lastHeight = height;
		postToHost({
			type: '${LYl}',
			frameInstanceId: frameInstanceId,
			height: height
		});
	};

	const scheduleHeight = () => {
		if (heightRaf) {
			return;
		}
		heightRaf = requestAnimationFrame(postHeight);
	};

	window.addEventListener('load', scheduleHeight);
	window.addEventListener('resize', scheduleHeight, { passive: true });

	const resizeObserver = new ResizeObserver(scheduleHeight);
	const observedNodes = new WeakSet();
	const observeContent = () => {
		for (const node of [document.documentElement, document.body, document.querySelector('main')]) {
			if (node && !observedNodes.has(node)) {
				observedNodes.add(node);
				resizeObserver.observe(node);
			}
		}
	};
	observeContent();

	const mutationObserver = new MutationObserver(() => {
		observeContent();
		scheduleHeight();
	});
	mutationObserver.observe(document.documentElement, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true
	});

	document.addEventListener('click', (event) => {
		const anchor = event.target instanceof Element
			? event.target.closest('a[href]')
			: null;
		if (anchor) event.preventDefault();
	}, true);

	// The host draws the card's menu, so it needs the point of a right-click.
	document.addEventListener('contextmenu', (event) => {
		event.preventDefault();
		postToHost({
			type: '${BYl}',
			frameInstanceId: frameInstanceId,
			x: event.clientX,
			y: event.clientY
		});
	}, true);

	scheduleHeight();
})();`, UYl = '<script data-runtime="d3"></script>';
    }
  });
import { useLayoutEffect as ikw, useRef as rkw } from "./react-runtime/react/esm-index-production.js";
import { createPortal as skw } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as jYl, jsxs as Lvv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function okw(t) {
  const e = t;
  if (e?.type !== OYl || typeof e.frameInstanceId != "string") return;
  if (e.tooltip === null) return {
    frameInstanceId: e.frameInstanceId,
    tooltip: null
  };
  const n = e.tooltip,
    i = Array.isArray(n?.rows) ? n.rows.slice(0, Fvv) : void 0;
  if (!(!Number.isFinite(n?.x) || !Number.isFinite(n?.y) || typeof n?.context != "string" || !i?.every(r => typeof r?.label == "string" && typeof r?.value == "string"))) return {
    frameInstanceId: e.frameInstanceId,
    tooltip: {
      x: n.x,
      y: n.y,
      context: n.context.slice(0, sRs),
      rows: i.map(r => ({
        label: (r?.label).slice(0, sRs),
        value: (r?.value).slice(0, sRs)
      }))
    }
  };
}
function Ovv({
  at: t,
  size: e,
  min: n,
  max: i
}) {
  const r = i - iRs - e,
    s = t + rRs > r ? t - rRs - e : t + rRs;
  return Math.max(n + iRs, Math.min(s, r));
}
function akw(t) {
  const e = Qr(t);
  for (let n = t.parentElement; n; n = n.parentElement) if (/^(auto|scroll)$/.test(e.getComputedStyle(n).overflowY)) return n.getBoundingClientRect();
  return e.document.documentElement.getBoundingClientRect();
}
function lkw({
  iframe: t,
  theme: e,
  tooltip: n
}) {
  const i = eL(),
    r = rkw(null);
  return ikw(() => {
    const s = r.current;
    if (s === null) return;
    const o = t.getBoundingClientRect(),
      a = akw(t);
    s.style.maxHeight = `${Math.max(0, a.bottom - a.top - iRs * 2)}px`;
    const l = s.getBoundingClientRect(),
      c = Ovv({
        at: o.left + Math.min(Math.max(n.x, 0), o.width),
        size: l.width,
        min: a.left,
        max: a.right
      }),
      u = Ovv({
        at: o.top + Math.min(Math.max(n.y, 0), o.height),
        size: l.height,
        min: a.top,
        max: a.bottom
      });
    s.style.transform = `translate(${Math.round(c)}px, ${Math.round(u)}px)`, s.style.visibility = "visible";
  }, [t, n]), skw(Lvv("div", {
    "aria-hidden": "true",
    className: "composer-visualization-chart-tooltip",
    ref: r,
    style: {
      colorScheme: e
    },
    children: [n.context ? jYl("div", {
      className: "composer-visualization-chart-tooltip-context",
      children: n.context
    }) : null, n.rows.map((s, o) => Lvv("div", {
      className: "composer-visualization-chart-tooltip-row",
      children: [jYl("span", {
        className: "composer-visualization-chart-tooltip-label",
        children: s.label
      }), jYl("span", {
        className: "composer-visualization-chart-tooltip-value",
        children: s.value
      })]
    }, o))]
  }), i ?? t.ownerDocument.body);
}
var iRs,
  rRs,
  Fvv,
  sRs,
  ckw = L({
    "visualizationChartTooltip.react.js"() {
      "use strict";

      E(), Rt(), qn(), nRs(), iRs = 8, rRs = 12, Fvv = 50, sRs = 200;
    }
  }),
  ukw = L({
    "composerVisualization.react.css"() {}
  });
import { Fragment as dkw, useCallback as Bvv, useEffect as $Yl, useRef as bFi, useState as kJt } from "./react-runtime/react/esm-index-production.js";
import { jsx as JV, jsxs as wJt, Fragment as hkw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pkw(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : Uvv;
}
function mkw(t) {
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const e = t;
  return e.type === LYl && typeof e.frameInstanceId == "string" && e.frameInstanceId.length > 0 && e.frameInstanceId.length <= 128 && typeof e.height == "number" && Number.isFinite(e.height) ? {
    frameInstanceId: e.frameInstanceId,
    height: e.height
  } : void 0;
}
function fkw(t) {
  const e = t.message.replace(/^Uncaught\s+/, "").trim();
  if (e.length === 0) return WYl;
  const n = e.length > GYl ? `${e.slice(0, GYl)}\u2026` : e;
  return `${WYl}: ${n}`;
}
function gkw({
  message: t,
  reservedHeightPx: e
}) {
  return JV("div", {
    "aria-busy": "true",
    "aria-live": "polite",
    className: "composer-visualization-loading-row",
    "data-visualization-card-state": "loading",
    role: "status",
    style: e === void 0 ? void 0 : {
      minHeight: `${e}px`
    },
    children: JV(DC, {
      action: t,
      loading: !0
    })
  });
}
function HYl({
  message: t,
  onRetry: e,
  title: n
}) {
  const i = n?.trim();
  return wJt("div", {
    className: "composer-visualization-status composer-visualization-status--error",
    "data-visualization-card-state": "error",
    role: "alert",
    children: [JV($t, {
      "aria-hidden": !0,
      className: "composer-visualization-status-icon",
      color: "tertiary",
      name: "image-square",
      size: "base"
    }), wJt("div", {
      className: "composer-visualization-status-copy",
      children: [i !== void 0 && i.length > 0 ? JV("span", {
        className: "composer-visualization-status-title",
        children: i
      }) : null, JV("span", {
        className: "composer-visualization-status-message",
        children: t
      })]
    }), e === void 0 ? null : JV(Fn, {
      className: "composer-visualization-status-retry",
      frame: "content",
      onClick: e,
      size: "sm",
      variant: "text",
      children: "Retry"
    })]
  });
}