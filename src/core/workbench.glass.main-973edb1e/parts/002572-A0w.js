function A0w({
  canvasService: t,
  clipboardService: e,
  composerFileService: n,
  composerDataHandle: i,
  composerDataService: r,
  glassCommandService: s,
  instantiationService: o,
  notificationService: a,
  openerService: l,
  pathService: c,
  resolveCloudCanvasSourceDirectory: u,
  terminalExecutionService: d,
  toolCallHumanReviewService: h,
  workspaceCollectionService: p,
  workspaceContextService: f
}) {
  const g = async (b, y, S) => {
      if (s) {
        const k = TFi(y ?? R0w(b)),
          w = await G_v({
            composerDataHandle: i,
            composerFileService: n,
            instantiationService: o,
            path: b,
            workspaceContextService: f
          });
        return "unplaced" in w && w.unplaced ? (a.notify({
          severity: ii.Info,
          message: cXl(w.unplaced)
        }), !1) : (await s.executeCommand(Wbe, {
          ...w,
          selection: k,
          splitRightInFullscreen: !0
        })) === !0;
      }
      return await V_v({
        canvasService: t,
        composerDataHandle: i,
        composerFileService: n,
        instantiationService: o,
        notificationService: a,
        openerService: l,
        options: S,
        path: b,
        pathService: c,
        range: y,
        resolveCloudCanvasSourceDirectory: u,
        workspaceContextService: f
      });
    },
    _ = async (b, y, S) => {
      if (!nRn(b)) {
        await g(b, y, S);
        return;
      }
      const k = performance.now(),
        w = T => {
          let I;
          try {
            I = o.invokeFunction(A => A.get(Mh));
          } catch {
            return;
          }
          Mqk(I, {
            outcome: T,
            matchKind: Rul(b),
            surface: s ? "glass" : "classic",
            durationMs: performance.now() - k
          });
        };
      try {
        w((await g(b, y, S)) ? "opened" : "failed");
      } catch (T) {
        throw w("threw"), T;
      }
    };
  return {
    copyToClipboard: b => {
      e.writeText(b);
    },
    onFileClick: (b, y) => {
      _(b, y);
    },
    onTerminalClick: b => {
      const y = d.getTerminalInstance(b);
      y && wie(l, y.resource);
    },
    onUrlClick: b => {
      wie(l, b);
    },
    preloadFileTab: async b => {
      try {
        if (!s) return;
        const y = await G_v({
          composerDataHandle: i,
          composerFileService: n,
          instantiationService: o,
          path: b,
          workspaceContextService: f
        });
        if ("unplaced" in y && y.unplaced) return;
        await s.executeCommand(MAf, y);
      } catch {}
    },
    openAgentFile: s ? b => dXl(s, b) : void 0,
    openFile: _,
    resolveClickedFile: s ? async b => fRs(i) === void 0 || nRn(b) ? {
      kind: "deferred"
    } : q_v({
      composerDataHandle: i,
      composerFileService: n,
      instantiationService: o,
      path: b,
      workspaceContextService: f
    }) : void 0,
    resolveInlineCodeLinkPath: async ({
      agentWorkspacePath: b
    }) => {
      const y = fRs(i);
      return y === void 0 ? b : L0w({
        agentWorkspacePath: b,
        bcId: y,
        instantiationService: o
      });
    },
    stopShellCommand: b => {
      I0w({
        bubbleId: b,
        composerDataHandle: i,
        services: {
          composerDataService: r,
          instantiationService: o,
          terminalExecutionService: d,
          toolCallHumanReviewService: h,
          workspaceCollectionService: p
        }
      });
    }
  };
}
function TFi(t) {
  if (t?.startLine !== void 0) return {
    startLineNumber: t.startLine,
    startColumn: 1,
    endLineNumber: t.endLine ?? t.startLine,
    endColumn: Number.MAX_SAFE_INTEGER
  };
}
function R0w(t) {
  if (!EFi(t)) return;
  const e = st.parse(t);
  if (e.scheme !== Mt.file) return;
  const {
    selection: n
  } = A8t(e);
  return n === void 0 ? void 0 : {
    startLine: n.startLineNumber,
    endLine: n.endLineNumber
  };
}
function EFi(t) {
  return /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t);
}
function $_v(t, e) {
  return wc(t) ? t : e;
}
function fRs(t) {
  const e = t.data;
  return $_v(t.composerId, mG(e) ? e.createdFromBackgroundAgent?.bcId : void 0);
}
function H_v(t) {
  return EFi(t) ? {
    uri: st.parse(t).toJSON()
  } : {
    path: t
  };
}
function P0w({
  openToSide: t,
  path: e,
  pathOwnerAgentId: n,
  range: i
}) {
  return {
    ...H_v(e),
    selection: TFi(i),
    ...(t ? {
      splitRightInFullscreen: !0
    } : {}),
    ...(n === void 0 ? {} : {
      pathOwnerAgentId: n
    })
  };
}
async function dXl(t, {
  agentId: e,
  path: n,
  range: i
}) {
  if (nRn(n)) {
    await t.executeCommand(Wbe, {
      path: n,
      pathOwnerAgentId: e,
      selection: TFi(i),
      splitRightInFullscreen: !0
    });
    return;
  }
  const r = Dls({
    bcId: e,
    absolutePath: n
  });
  r !== void 0 && (await t.executeCommand(Wbe, {
    uri: r.toJSON(),
    selection: TFi(i),
    splitRightInFullscreen: !0
  }));
}
function W_v({
  linkServices: t,
  pathOwnerAgentId: e
}) {
  return P6i({
    linkServices: t,
    openAgentFile: n => dXl(t.commandService, n),
    openFile: async (n, i, r) => {
      await t.commandService.executeCommand(Wbe, P0w({
        openToSide: r?.openToSide,
        path: n,
        pathOwnerAgentId: e,
        range: i
      }));
    }
  });
}
async function G_v(t) {
  const {
      composerDataHandle: e,
      instantiationService: n,
      path: i
    } = t,
    r = e.data.createdFromBackgroundAgent?.bcId ?? e.composerId;
  if (nRn(i)) return {
    path: i,
    pathOwnerAgentId: r
  };
  const s = await q_v(t);
  switch (s.kind) {
    case "file":
      return {
        uri: s.uri.toJSON(),
        verifiedFile: s.verifiedFile,
        pathOwnerAgentId: r
      };
    case "unplaced":
      return {
        unplaced: {
          path: i,
          agentName: M0w(n, s.cloudBcId)
        }
      };
    case "deferred":
      return {
        ...H_v(i),
        pathOwnerAgentId: r
      };
  }
}
async function q_v({
  composerDataHandle: t,
  composerFileService: e,
  instantiationService: n,
  path: i,
  workspaceContextService: r
}) {
  const s = await hXl({
    cloudWorkerFiles: !0,
    composerDataHandle: t,
    composerFileService: e,
    instantiationService: n,
    path: i,
    resolveCloudWorkerWorkspaceRootPath: a => n.invokeFunction(l => l.get(kfs)).resolveWorkerWorkspaceRootPath(a, {
      timeoutMs: K_v
    }),
    workspaceContextService: r
  });
  if (s) return {
    kind: "file",
    ...s
  };
  const o = fRs(t);
  return o !== void 0 && (z_v({
    cloudBcId: o,
    workspaceContextService: r
  }) !== void 0 || EFi(i) && st.parse(i).scheme === Mt.file) ? {
    kind: "unplaced",
    cloudBcId: o
  } : {
    kind: "deferred"
  };
}
function M0w(t, e) {
  try {
    const n = t.invokeFunction(i => i.get(oa))?.getAgentHeader(e)?.name.value.trim();
    return n && n !== wG ? n : "the agent";
  } catch {
    return "the agent";
  }
}
async function hXl({
  cloudWorkerFiles: t = !1,
  composerDataHandle: e,
  composerFileService: n,
  instantiationService: i,
  path: r,
  resolveCloudWorkerWorkspaceRootPath: s,
  workspaceContextService: o
}) {
  const a = t ? fRs(e) : void 0;
  if (EFi(r)) {
    const I = st.parse(r);
    if (a !== void 0 && I.scheme === Mt.file) {
      const N = await pXl({
        bcId: a,
        absolutePath: I.path,
        resolveWorkspaceRootPath: s
      });
      return N ? {
        uri: N,
        verifiedFile: !1
      } : void 0;
    }
    if (!o.getWorkspaceFolder(I)) return {
      uri: I,
      verifiedFile: !1
    };
    const P = I.with({
      fragment: "",
      query: ""
    });
    return (await n.exists({
      uri: P,
      composerData: e.data
    })) ? {
      uri: mlt(I, e.data, o),
      verifiedFile: !1
    } : void 0;
  }
  const l = r.trim();
  if (!l) return;
  const c = e.data,
    u = i.invokeFunction(T3n),
    d = z_v({
      cloudBcId: a,
      workspaceContextService: o
    });
  if (d !== void 0) {
    if (!Cd.isAbsolute(l)) return D0w({
      bcId: d,
      relativePath: l,
      workingDirectory: N0w(i, d),
      exists: A => n.exists({
        uri: A,
        composerData: c
      })
    });
    const I = await pXl({
      bcId: d,
      absolutePath: l,
      resolveWorkspaceRootPath: s
    });
    return I ? {
      uri: I,
      verifiedFile: !1
    } : void 0;
  }
  const h = I => a === void 0 || $1f({
      bcId: a,
      uri: I
    }),
    p = await _Ol(l, u),
    f = p && h(p) ? p : void 0,
    g = f ? void 0 : a,
    _ = g === void 0 ? void 0 : await pXl({
      bcId: g,
      absolutePath: l,
      resolveWorkspaceRootPath: s
    });
  if (_) return {
    uri: _,
    verifiedFile: !1
  };
  const b = f ?? (await SMg(l, u)),
    y = b && h(b) ? b : void 0,
    S = y ?? o.resolveRelativePath(l),
    k = mlt(S, c, o);
  if (!h(k)) return;
  if (y && Xc(k, S)) return {
    uri: k,
    verifiedFile: !0
  };
  const w = S.with({
    fragment: "",
    query: ""
  });
  if (await n.exists({
    uri: w,
    composerData: c
  })) return {
    uri: k,
    verifiedFile: !1
  };
}
function z_v({
  cloudBcId: t,
  workspaceContextService: e
}) {
  if (t === void 0) return;
  const n = e.getWorkspace().folders.map(i => i.uri);
  return idl({
    bcId: t,
    folders: n
  }) === void 0 ? t : void 0;
}
async function pXl({
  bcId: t,
  absolutePath: e,
  resolveWorkspaceRootPath: n
}) {
  const i = tIi(t),
    r = j1f({
      bcId: t,
      absolutePath: e,
      workspaceRootPath: i
    });
  return r === void 0 || i !== void 0 || !n ? r : j1f({
    bcId: t,
    absolutePath: e,
    workspaceRootPath: await n(t)
  });
}
async function D0w({
  bcId: t,
  relativePath: e,
  workingDirectory: n,
  exists: i
}) {
  const r = tdl({
      bcId: t,
      relativePath: e,
      workingDirectory: n
    }),
    s = tdl({
      bcId: t,
      relativePath: e
    });
  if (r !== void 0) {
    if (s === void 0 || Xc(r, s)) return {
      uri: r,
      verifiedFile: !1
    };
    for (const o of [r, s]) if (await i(o)) return {
      uri: o,
      verifiedFile: !0
    };
    return {
      uri: r,
      verifiedFile: !1
    };
  }
}
function N0w(t, e) {
  const n = t.invokeFunction(c => c.get(oa))?.getAgentHeader(e),
    i = n?.transportRepoUrls?.value ?? [],
    r = c => i.find(u => tf(u) === tf(c)) ?? c,
    [s, ...o] = n?.trackedGitRepos.value ?? [],
    a = s?.repoUrl.value;
  if (a === void 0 || o.length === 0) return "";
  const l = [a, ...o.flatMap(c => c.repoUrl.value ?? [])].map(r);
  return Cd.relative(s.repoPath, evl({
    workspaceRootPath: s.repoPath,
    repoName: Eyd(l)(l[0])
  }));
}
async function L0w({
  agentWorkspacePath: t,
  bcId: e,
  instantiationService: n
}) {
  if (t === void 0 || !Aj(t)) return t;
  const i = await _Ol(t, n.invokeFunction(T3n));
  return i && $1f({
    bcId: e,
    uri: i
  }) ? t : void 0;
}
async function V_v({
  canvasService: t,
  composerDataHandle: e,
  composerFileService: n,
  instantiationService: i,
  notificationService: r,
  openerService: s,
  options: o,
  path: a,
  pathService: l,
  range: c,
  resolveCloudCanvasSourceDirectory: u,
  workspaceContextService: d
}) {
  const h = e.data.createdFromBackgroundAgent?.bcId,
    p = h === void 0 ? void 0 : u?.(h),
    f = a.trim();
  if (f.length > 0) {
    const w = EFi(f) ? st.parse(f) : d.resolveRelativePath(f),
      T = await Dws(w, d, l, {
        sourceDirectory: p
      });
    if (T?.kind === "bundle") return await t.openCanvasPath(T.canvasPath, {
      ownerAgentId: h,
      sourceResource: T.sourceResource
    }), !0;
  }
  const g = TFi(c),
    _ = (await hXl({
      composerDataHandle: e,
      composerFileService: n,
      instantiationService: i,
      path: a,
      workspaceContextService: d
    }))?.uri;
  if (!_) return r.notify({
    severity: ii.Info,
    message: D(5266, null, a)
  }), !1;
  const b = await Dws(_, d, l, {
    sourceDirectory: p
  });
  if (b !== void 0) return await t.openCanvasPath(b.canvasPath, {
    ownerAgentId: h,
    sourceResource: b.sourceResource
  }), !0;
  const y = g ? PZ(_, g) : _,
    S = i.invokeFunction(w => ({
      fileService: w.get(Vr),
      editorService: w.get(mr),
      editorGroupsService: w.get(wa),
      prettyDialogService: w.get(r0)
    }));
  return (await S.fileService.exists(_)) ? (await eia({
    uri: y,
    services: {
      ...S,
      notificationService: r,
      workspaceContextService: d
    },
    openToSide: o?.openToSide
  }), !0) : (await wie(s, y, o), !0);
}
var K_v,
  IFi = L({
    "composerTranscriptToolRuntime.js"() {
      "use strict";

      E(), _a(), mp(), Yi(), Gl(), Rr(), Sn(), AJ(), S_(), Mqe(), Lt(), Gs(), kc(), fs(), xul(), Bbe(), ul(), Qpe(), h0l(), vb(), fVt(), tKt(), uXl(), rp(), Nd(), $o(), BT(), OE(), zNi(), YQt(), JCe(), FEt(), x0w(), Cut(), K_v = 3e3;
    }
  });
function Y_v(t) {
  return t.subagentParentId !== void 0 && t.subagentTypeName === tI;
}
function X_v(t) {
  return t.agentSource === "local" && t.isSideChat !== !0;
}
function O0w(t) {
  return t ? Y_v(t) : !1;
}
function F0w(t) {
  return t !== void 0 && (jf(t) || bVt(t));
}
async function B0w(t) {
  const e = t.agentReference;
  if (!(!e || !X_v({
    agentSource: e.header.source,
    isSideChat: Y_v(e.header)
  }) || !t.bubbleId)) try {
    const {
        agentRepositoryService: n,
        commandBridgeService: i
      } = t.instantiationService.invokeFunction(s => ({
        agentRepositoryService: s.get(oa),
        commandBridgeService: s.get(nTe)
      })),
      r = await n.duplicateAgent(e.header.id, {
        forkAfterBubbleId: t.bubbleId
      });
    try {
      i.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: r.header.id
        }
      });
    } finally {
      r.dispose();
    }
  } catch (n) {
    t.structuredLogService.error("composer", `${t.logSource}: failed to fork agent after turn`, n instanceof Error ? n : void 0, {
      sourceAgentId: e.header.id,
      bubbleId: t.bubbleId
    });
  }
}
async function U0w(t) {
  const {
    cloudAgentRepositoryService: e,
    commandBridgeService: n,
    notificationService: i
  } = t.instantiationService.invokeFunction(r => ({
    cloudAgentRepositoryService: r.get(BC),
    commandBridgeService: r.get(nTe),
    notificationService: r.get($r)
  }));
  try {
    const r = await e.forkCloudAgent({
      agentId: t.agentReference.header.id,
      turnCount: t.turnCount
    });
    n.emit({
      type: "selectAgentRequested",
      payload: {
        agentId: r
      }
    });
  } catch (r) {
    if (Ra(r)) return;
    t.structuredLogService.error("composer", `${t.logSource}: failed to fork cloud agent after turn`, r instanceof Error ? r : void 0, {
      sourceAgentId: t.agentReference.header.id,
      turnCount: t.turnCount
    }), i.error("Failed to fork agent. Please try again.");
  }
}
var j0w = L({
  "assistantMessageTurnActions.js"() {
    "use strict";

    E(), _a(), bi(), Gs(), glt(), ul(), vT(), pAn(), ZB();
  }
});
function $0w(t) {
  const e = t.invokeFunction(r => ({
      analyticsService: r.get(Zr),
      clipboardService: r.get(Wf),
      commandService: r.get(sr),
      composerDataService: r.get(no),
      contextKeyService: r.get(Dr),
      environmentService: r.get(oy),
      experimentService: r.get(Pr),
      notificationService: r.get($r),
      openerService: r.get(oc),
      structuredLogService: r.get(qh)
    })),
    n = () => {
      const r = e.contextKeyService.getContextKeyValue(Sm.key) ?? !1;
      return !e.environmentService.isBuilt || r;
    };
  return {
    getTurnActions: (r, s) => {
      const o = {
          services: e,
          instantiationService: t,
          callContext: s,
          composer: e.composerDataService.getComposerData(s.composerDataHandle),
          turn: r
        },
        a = [];
      if (n()) {
        const d = [V0w(o), ...K0w(o)];
        d.length > 0 && a.push({
          id: "debug",
          title: "Internal",
          items: d
        });
      }
      const l = H0w(o),
        c = q0w(o),
        u = e.experimentService.checkFeatureGate(ebv, {
          disableExposureLog: !0
        });
      return {
        copyMessage: () => z0w(o),
        replyToMessage: c,
        replyToTurn: u ? c : void 0,
        forkChat: W0w(o),
        ...(l !== void 0 ? {
          timestampMs: l
        } : {}),
        moreSections: a
      };
    }
  };
}
function H0w(t) {
  const e = t.turn.turnBubbleIds.at(-1);
  if (t.turn.finalBubbleId === void 0 || e === void 0) return;
  const n = t.callContext.lookupHeader(e);
  return (n ? bns(n) : void 0) ?? ws(() => {
    const i = t.composer?.conversationMap[e];
    return i ? bns(i) : void 0;
  });
}
function W0w(t) {
  const {
      callContext: e,
      composer: n,
      turn: i
    } = t,
    r = i.finalBubbleId;
  if (!r) return;
  const s = e.agentReference?.header,
    o = i.turnBubbleIds.at(-1),
    a = o !== void 0 && X_v({
      agentSource: s?.source,
      isSideChat: O0w(s)
    }),
    l = e.agentReference === void 0 && n !== void 0 && n.isProject !== !0 && !n.createdFromBackgroundAgent && !n.gitWorktree && !qV(n) && n.subagentInfo?.subagentTypeName !== tI;
  if (a || l) return () => {
    if (a) {
      B0w({
        agentReference: e.agentReference,
        bubbleId: o,
        instantiationService: t.instantiationService,
        logSource: "ReactComposerTranscriptTurnActions",
        structuredLogService: t.services.structuredLogService
      });
      return;
    }
    const u = n?.composerId;
    u && t.services.commandService.executeCommand(mEn, {
      bubbleId: r,
      composerId: u
    });
  };
  const c = G0w(t);
  if (c !== void 0 && e.agentReference !== void 0) {
    const u = e.agentReference;
    return () => U0w({
      agentReference: u,
      turnCount: c,
      instantiationService: t.instantiationService,
      logSource: "ReactComposerTranscriptTurnActions",
      structuredLogService: t.services.structuredLogService
    });
  }
}
function G0w(t) {
  const {
      callContext: e,
      composer: n,
      turn: i
    } = t,
    r = e.agentReference?.header;
  if (r?.source !== "cloud" || F0w(r) || n === void 0 || n.composerId !== r.id || r.cloudSource === Ll.AS_SIDE_CHAT_FROM_CLOUD || !t.services.experimentService.checkFeatureGate(J_v, {
    disableExposureLog: !0
  })) return;
  const s = i.humanBubbleId;
  if (!s) return;
  const o = a => t.services.composerDataService.getComposerBubble(e.composerDataHandle, a)?.conversationTurnIndex;
  return Jvp({
    conversationTurnIndex: o(s),
    continuationTurnIndices: (i.continuationHumanBubbleIds ?? []).map(o)
  });
}
function q0w(t) {
  const {
      callContext: e,
      composer: n,
      instantiationService: i
    } = t,
    r = e.agentReference?.header.id ?? n?.composerId;
  if (r !== void 0) return () => {
    const s = Q_v(t);
    if (s.trim().length === 0) return;
    const o = WUl({
      agentId: r,
      labelName: e.agentReference?.header.name?.value ?? void 0,
      selectedText: s
    });
    i.invokeFunction(a => {
      CBe({
        composerEventService: a.get(Xb),
        cursorIgnoreService: a.get(NE),
        composerHandle: e.composerDataHandle
      }, [o], {
        focusOptions: {
          focusMode: "instant"
        }
      });
    }), t.services.analyticsService.trackEvent("composer.reply_to_message");
  };
}
function z0w(t) {
  t.services.clipboardService.writeText(Q_v(t)), t.services.analyticsService.trackEvent("composer.copy_message"), t.services.notificationService.notify({
    message: "Message copied to clipboard",
    severity: ii.Info
  });
}
function V0w(t) {
  return {
    id: "copy-request-id",
    icon: "copy",
    label: "Copy Request ID",
    onSelect: () => {
      const e = Y0w(t.services.composerDataService, t.callContext.composerDataHandle, t.composer, t.turn);
      if (!e) {
        t.services.notificationService.notify({
          message: "No request ID found for this message",
          severity: ii.Info
        });
        return;
      }
      t.services.clipboardService.writeText(e), t.services.notificationService.notify({
        message: "Request ID copied to clipboard",
        severity: ii.Info
      });
    }
  };
}
function K0w(t) {
  const {
      composer: e,
      turn: n
    } = t,
    i = [],
    r = X0w(e, n);
  return r && i.push({
    id: "download-request-content",
    icon: "desktop-download",
    label: "Download request content",
    onSelect: () => {
      Q0w(r, mXl(t.services.composerDataService, t.callContext.composerDataHandle, e, n) ?? "content");
    }
  }), n.finalBubbleId && i.push({
    id: "open-in-prompt-quality",
    icon: "arrow-right-up",
    label: "Open in Prompt Quality",
    onSelect: () => {
      const s = mXl(t.services.composerDataService, t.callContext.composerDataHandle, e, n);
      if (!s) return;
      const o = s.startsWith("bc-") ? `http://go/prompts/?conversationId=${s}` : `http://go/prompts/?requestId=${s}`;
      t.services.openerService.open(o, {
        openExternal: !0
      });
    }
  }), i;
}
function Q_v(t) {
  const {
      composerDataService: e
    } = t.services,
    n = t.callContext.composerDataHandle,
    i = s => cTt(s?.toolFormerData)?.message ?? s?.text ?? "",
    r = t.turn.finalBubbleId ? e.getComposerBubble(n, t.turn.finalBubbleId) : void 0;
  return Zvp({
    finalText: i(r),
    turnBubbleIds: t.turn.turnBubbleIds,
    getFallbackText: s => {
      const o = e.getComposerBubble(n, s);
      return o?.capabilityType === void 0 ? i(o) : void 0;
    }
  });
}
function mXl(t, e, n, i) {
  if (n) return Z_v(t, e, n, i) ?? ws(() => n.createdFromBackgroundAgent?.bcId);
}
function Y0w(t, e, n, i) {
  if (!n) return;
  const r = Z_v(t, e, n, i);
  if (r) return r;
  if (i.isLastTurn) return ws(() => n.latestCloudAgentTurnRequestId);
}
function Z_v(t, e, n, i) {
  const r = i.finalBubbleId,
    s = r ? t.getComposerBubble(e, r) : void 0;
  if (s?.requestId) return s.requestId;
  if (i.isLastTurn && n.latestChatGenerationUUID) return n.latestChatGenerationUUID;
  if (i.humanBubbleId) {
    const o = t.getComposerBubbleUntracked(e, i.humanBubbleId);
    if (o?.requestId) return o.requestId;
  }
  if (!i.humanBubbleId && r) {
    const o = ws(() => {
      _Ke.turnRequestIdScans += 1;
      const a = n.fullConversationHeadersOnly,
        l = n.createdFromBackgroundAgent?.shouldStreamMessages === !0,
        c = t.getComposerBubbleIndex(e, r);
      if (c !== -1) for (let u = c - 1; u >= 0; u -= 1) {
        const d = a[u];
        if (!d) continue;
        const h = t.getComposerBubble(e, d.bubbleId);
        if (h?.requestId) {
          if (!l && h.type !== qr.HUMAN) continue;
          return h.requestId;
        }
      }
    });
    if (o) return o;
  }
}
function X0w(t, e) {
  if (!t) return;
  const n = r => {
      const s = r?.modelProviderRequestJson;
      return s && s.length > 0 ? s : void 0;
    },
    i = e.finalBubbleId ? n(t.conversationMap[e.finalBubbleId]) : void 0;
  if (i) return i;
  for (const r of [...e.turnBubbleIds].reverse()) {
    const s = n(t.conversationMap[r]);
    if (s) return s;
  }
}
function Q0w(t, e) {
  const n = new Blob([t], {
      type: "application/json"
    }),
    i = URL.createObjectURL(n);
  try {
    const r = document.createElement("a");
    r.href = i, r.download = `request-${e}.json`, r.click();
  } finally {
    URL.revokeObjectURL(i);
  }
}
var J_v,
  ebv,
  Z0w = L({
    "composerTranscriptTurnActions.js"() {
      "use strict";

      E(), Rt(), _i(), Hu(), ju(), M_(), ds(), Vi(), A_(), hb(), Gs(), kc(), jm(), _a(), Ss(), x2(), bs(), tDe(), j0w(), LC(), Vg(), Hl(), iS(), Zie(), Bg(), dLn(), J_v = "glass_cloud_agent_fork_from_turn", ebv = "glass_turn_actions_reply";
    }
  });
function fXl(t) {
  return typeof t == "string" && t.length > 0;
}
function J0w(t) {
  const e = t?.[gXl];
  if (!e || typeof e != "object") return;
  const {
    loading: n,
    success: i,
    error: r
  } = e;
  if (!(!fXl(n) || !fXl(i) || !fXl(r))) return {
    loading: n,
    success: i,
    error: r
  };
}
var gXl,
  tbv = L({
    "mcpToolTranscriptDisplay.js"() {
      "use strict";

      E(), gXl = "transcriptDisplay";
    }
  });
function eww(t, e) {
  const n = new Map();
  return (async () => {
    for (const i of t.getAllProviders()) try {
      const s = (await i.listOfferings())?.tools;
      if (!s?.length) continue;
      const o = new Map();
      for (const a of s) {
        const l = J0w(a._meta);
        l && o.set(a.name, l);
      }
      o.size > 0 && n.set(i.id, o);
    } catch {}
  })(), {
    resolveMcpToolDisplay: (i, r) => n.get(i)?.get(r) ?? ehf(Jdf($Of(e)), i, r),
    isInternalMcpServer: i => Psl(i) || t.getAllProviders().some(r => r.id === i)
  };
}
var tww = L({
  "internalMcpToolDisplayResolver.js"() {
    "use strict";

    E(), B6f(), wyl(), tbv();
  }
});
function nww(t, e) {
  const n = l => {
      const c = l.toLowerCase(),
        u = t.allServers(),
        d = u.filter(p => p.name.toLowerCase() === c);
      return d.length > 1 ? {
        server: void 0,
        ambiguous: !0
      } : {
        server: d[0] ?? u.find(p => p.identifier.toLowerCase() === c),
        ambiguous: !1
      };
    },
    i = new Set(),
    r = () => {
      for (const l of i) l();
    };
  jn(() => {
    t.allServers(), r();
  });
  const s = e.onDidResolveIcons(r);
  return Zn(() => s.dispose()), {
    mcpServerIconStore: {
      getIcon: l => e.getServerIcon(l),
      subscribe: (l, c) => (i.add(c), () => {
        i.delete(c);
      })
    },
    resolveMcpToolTitle: (l, c) => {
      const {
        server: u
      } = n(l);
      return u ? t.toolsCache()[u.identifier]?.find(h => h.name === c || h.originalName === c)?.title : void 0;
    }
  };
}
var iww = L({
  "mcpServerIconStore.js"() {
    "use strict";

    E(), _i();
  }
});
function rww(t) {
  t.headers[g4];
  const e = ws(() => [...Jc(t.headers)]),
    n = [];
  for (const i of e) {
    if (i.type === qr.HUMAN) continue;
    const r = i.grouping;
    if (r?.toolFormerTool !== void 0 && r.toolFormerStatus !== void 0) {
      if (!ibv(r, t.pendingToolCallIds)) {
        nbv(i.bubbleId, t.getToolDataUntracked, t.pendingToolCallIds) && n.push(i.bubbleId);
        continue;
      }
      if (r.toolFormerTool === St.TASK_V2 && FPe(r.taskStatus)) {
        n.push(i.bubbleId);
        continue;
      }
      const o = t.getToolData(i.bubbleId);
      o !== void 0 && vXl(o, t.pendingToolCallIds) && n.push(i.bubbleId);
      continue;
    }
    if (r?.toolDisplayComputed === !0 && r.toolFormerTool === void 0 || !nbv(i.bubbleId, t.getToolDataUntracked, t.pendingToolCallIds)) continue;
    const s = t.getToolData(i.bubbleId);
    s !== void 0 && vXl(s, t.pendingToolCallIds) && n.push(i.bubbleId);
  }
  return n;
}
function nbv(t, e, n) {
  return ws(() => {
    const i = e(t);
    return i !== void 0 && vXl(i, n);
  });
}
function vXl(t, e) {
  return ibv({
    toolCallId: t.toolCallId,
    toolFormerTool: t.tool,
    toolFormerStatus: t.status,
    taskStatus: t.tool === St.TASK_V2 ? t.additionalData?.status : void 0,
    shellStatus: t.tool === St.RUN_TERMINAL_COMMAND_V2 ? t.additionalData?.status : void 0
  }, e);
}
function ibv(t, e) {
  return t.toolCallId !== void 0 && e.has(t.toolCallId) || t.toolFormerStatus === "loading" ? !0 : t.toolFormerTool !== St.RUN_TERMINAL_COMMAND_V2 ? !1 : t.shellStatus === "pending" || t.shellStatus === "loading" || t.shellStatus === "running";
}
var sww = L({
  "composerActiveToolBubbleRetention.js"() {
    "use strict";

    E(), ju(), Lu(), _i(), D1(), Fbe();
  }
});
function oww(t, e) {
  return e !== void 0 && aww(t, e) ? e : t.grouping === void 0 ? {
    ...t
  } : {
    ...t,
    grouping: {
      ...t.grouping
    }
  };
}
function aww(t, e) {
  const n = new Set([...Object.keys(t), ...Object.keys(e)]);
  for (const i of n) {
    if (i === "grouping") {
      const r = t.grouping,
        s = e.grouping;
      if (r === void 0 || s === void 0) {
        if (r !== s) return !1;
        continue;
      }
      if (!ZCi(s, r)) return !1;
      continue;
    }
    if (!Object.is(t[i], e[i])) return !1;
  }
  return !0;
}
var lww = L({
  "composerTranscriptHeaderProjection.js"() {
    "use strict";

    E(), Vg();
  }
});
function AOn(t) {
  if (typeof t != "string") return;
  const e = t.trim();
  return e.length > 0 ? e : void 0;
}
function cww(t) {
  return AOn(t?.smartModeApprovalReason) ?? AOn(t?.blockReason);
}
var uww = L({
  "shellApprovalReason.js"() {
    "use strict";

    E();
  }
});
function dww(t, e) {
  if (e) switch (t) {
    case St.RUN_TERMINAL_COMMAND_V2:
      return cww(e);
    case St.MCP:
    case St.WEB_FETCH:
    case St.WEB_SEARCH:
      return AOn(e.smartModeApprovalReason);
    case St.READ_FILE:
    case St.READ_FILE_V2:
      return AOn(e.blockReason);
    case St.EDIT_FILE_V2:
      return AOn(e.smartModeApprovalReason) ?? pww(e);
    default:
      return;
  }
}
function hww(t, e) {
  if (!(t !== St.EDIT_FILE_V2 || !e || AOn(e.smartModeApprovalReason) !== void 0)) return e.blockReason === "outOfWorkspace" ? "externalFileProtection" : void 0;
}
function pww(t) {
  const e = t.isNewFile === !0 ? "creates" : "edits";
  switch (t.blockReason) {
    case "outOfWorkspace":
      return `This ${e} a file outside your workspace.`;
    case "protectedConfig":
      return `This ${e} a protected config file.`;
    default:
      return;
  }
}
var mww = L({
  "transcriptToolApprovalReason.js"() {
    "use strict";

    E(), Lu(), uww();
  }
});
function fww(t) {
  return gRs(t).standalone === !0;
}
function gww(t, e) {
  if (t === St.UNSPECIFIED && e) return {
    kind: "rendered"
  };
  const n = gRs(t);
  switch (n.support) {
    case "rendered":
      return e ? {
        kind: "rendered"
      } : {
        kind: "placeholder",
        reason: "not-converted"
      };
    case "placeholder":
      return {
        kind: "placeholder",
        reason: "converted-placeholder"
      };
    default:
      return n.support;
  }
}
function rbv(t) {
  return t === St.MCP ? "default" : gRs(t).lane ?? "default";
}
function vww(t) {
  return gRs(t).label;
}
function _ww(t) {
  return t !== St.UNSPECIFIED && _Xl[t] !== void 0;
}
function gRs(t) {
  return _Xl[t] ?? sbv;
}
var sbv,
  _Xl,
  bww = L({
    "composerTranscriptToolSupport.js"() {
      "use strict";

      E(), Lu(), sbv = {
        label: "Tool call",
        support: "placeholder"
      }, _Xl = {
        [St.UNSPECIFIED]: {
          label: "UNSPECIFIED",
          support: "placeholder"
        },
        [St.AWAIT]: {
          label: "Await",
          support: "rendered",
          lane: "waiting"
        },
        [St.AWAIT_TASK]: {
          label: "Await task",
          support: "rendered",
          lane: "waiting"
        },
        [St.DELETE_FILE]: {
          label: "Delete file",
          support: "rendered",
          lane: "fileChange"
        },
        [St.EDIT_FILE_V2]: {
          label: "Edit file",
          support: "rendered",
          lane: "fileChange"
        },
        [St.GET_MCP_TOOLS]: {
          label: "Get MCP tools",
          support: "rendered"
        },
        [St.GLOB_FILE_SEARCH]: {
          label: "Find files",
          support: "rendered"
        },
        [St.LIST_DIR_V2]: {
          label: "List directory",
          support: "rendered"
        },
        [St.MCP]: {
          label: "MCP",
          support: "rendered"
        },
        [St.READ_FILE_V2]: {
          label: "Read file",
          support: "rendered"
        },
        [St.READ_LINTS]: {
          label: "Read lints",
          support: "rendered"
        },
        [St.RIPGREP_RAW_SEARCH]: {
          label: "Search",
          support: "rendered"
        },
        [St.RUN_TERMINAL_COMMAND_V2]: {
          label: "Run command",
          support: "rendered",
          lane: "shell"
        },
        [St.SEMANTIC_SEARCH_FULL]: {
          label: "Semantic search",
          support: "rendered"
        },
        [St.TASK_V2]: {
          label: "Task",
          support: "rendered",
          standalone: !0
        },
        [St.TODO_WRITE]: {
          label: "Update todos",
          support: "rendered"
        },
        [St.WEB_FETCH]: {
          label: "Fetch webpage",
          support: "rendered"
        },
        [St.WEB_SEARCH]: {
          label: "Search web",
          support: "rendered"
        },
        [St.ASK_QUESTION]: {
          label: "Ask question",
          support: "rendered",
          standalone: !0
        },
        [St.COMPUTER_USE]: {
          label: "Computer use",
          support: "rendered",
          standalone: !0
        },
        [St.CREATE_PLAN]: {
          label: "Create plan",
          support: "rendered",
          standalone: !0
        },
        [St.GENERATE_IMAGE]: {
          label: "Generate image",
          support: "rendered"
        },
        [St.MCP_AUTH]: {
          label: "Authenticate MCP",
          support: "rendered",
          standalone: !0
        },
        [St.CONNECT_SCM]: {
          label: "Connect GitHub",
          support: "rendered",
          standalone: !0
        },
        [St.READ_MCP_RESOURCE]: {
          label: "Read MCP resource",
          support: "rendered"
        },
        [St.RECORD_SCREEN]: {
          label: "Screen recording",
          support: "rendered"
        },
        [St.SWITCH_MODE]: {
          label: "Switch mode",
          support: "rendered",
          standalone: !0
        }
      };
    }
  });
function yww({
  headers: t,
  generatingBubbleIds: e,
  isConversationGenerating: n = !1,
  sendMessageNormalizationMode: i
}) {
  const r = new Set(e),
    s = f2f(i),
    o = s === "sentMessage" ? Ut0(t, n) : void 0;
  return t.flatMap(a => {
    const l = r.has(a.bubbleId) || a.bubbleId === o,
      c = bXl.get(a);
    if (c !== void 0 && c.isStreaming === l && c.assistantVoice === s && c.contentHeightHint === a.contentHeightHint) return c.entries;
    const u = obv({
      header: a,
      isStreaming: l,
      assistantVoice: s
    });
    return bXl.set(a, {
      isStreaming: l,
      assistantVoice: s,
      contentHeightHint: a.contentHeightHint,
      entries: u
    }), u;
  });
}
function Sww(t) {
  const e = t.grouping;
  if (e?.eventNotificationHeadline !== void 0) return {
    ...(e.eventNotificationSource !== void 0 ? {
      source: e.eventNotificationSource
    } : {}),
    headline: e.eventNotificationHeadline,
    ...(e.eventNotificationDetail !== void 0 ? {
      detail: e.eventNotificationDetail
    } : {}),
    ...(e.eventNotificationUrl !== void 0 ? {
      url: e.eventNotificationUrl
    } : {})
  };
}
function kww(t) {
  const e = JPe(t);
  return dPe(e) || t.grouping?.isSimulatedMsg === !0 && t.grouping?.isRenderable === !1 || QRn(e) ? !0 : t.grouping?.hasEventNotification === !0 || t.grouping?.simulatedMsgReason === Ou.SUBSCRIPTION;
}
function www(t) {
  if (t) for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e];
    if (!n) continue;
    if (n.type === qr.HUMAN) {
      if (kww(n)) continue;
      return;
    }
    if (n.type !== qr.AI) continue;
    const i = n.grouping?.progressStep?.trim();
    if (i) return i;
  }
}
function Cww(t) {
  if (t.kind === "toolPlaceholder") return (t.summaryToolCase === "editToolCall" || t.summaryToolCase === "deleteToolCall") && t.summaryPath !== void 0 && jZa(t.summaryPath);
  if (t.kind === "activity" && t.step.type === "tool-call") {
    const e = t.step.toolCallVm;
    return (e.case === "editToolCall" || e.case === "deleteToolCall") && jZa(e.path);
  }
  return !1;
}
function vRs(t) {
  const e = Cww(t) || void 0;
  if (t.kind === "toolPlaceholder") {
    const {
      sourceIds: n,
      ...i
    } = t;
    return {
      ...i,
      isStreaming: t.isStreaming === !0,
      suppress: e
    };
  }
  if (t.kind === "activity" && t.step.type === "tool-call") {
    const {
      sourceIds: n,
      ...i
    } = t;
    return {
      ...i,
      isStreaming: t.isStreaming === !0,
      step: t.step,
      suppress: e
    };
  }
  throw new Error(`Unexpected normalized tool entry: ${t.kind}`);
}