async function ZAn(t, e, n, i) {
  const r = {};
  if (e.selectedImages && e.selectedImages.length > 0) {
    const o = await Promise.all(e.selectedImages.map(async a => {
      let l;
      switch (a.dataOrBlobId?.case) {
        case "data":
          l = a.dataOrBlobId.value;
          break;
        case "blobId":
          l = await n.getBlob(t, a.dataOrBlobId.value);
          break;
        case "blobIdWithData":
          l = a.dataOrBlobId.value.data, (!l || l.length === 0) && (l = await n.getBlob(t, a.dataOrBlobId.value.blobId));
          break;
        default:
          l = void 0;
          break;
      }
      if (l) return {
        uuid: a.uuid,
        dimension: a.dimension ? {
          width: a.dimension.width,
          height: a.dimension.height
        } : void 0,
        data: l
      };
    }));
    r.images = o.filter(a => a !== void 0), r.images.length === 0 && (r.images = void 0);
  }
  const s = [];
  if (e.files && e.files.length > 0) for (const o of e.files) {
    const a = o.content.split(`
`),
      l = new Yke({
        relativeWorkspacePath: o.relativePath || o.path,
        lines: a,
        intent: vz.COMPOSER_FILE
      });
    s.push(l);
  }
  if (e.codeSelections && e.codeSelections.length > 0) for (const o of e.codeSelections) {
    const a = o.content.split(`
`),
      l = new Yke({
        relativeWorkspacePath: o.relativePath || o.path,
        lines: a,
        startLineNumber: o.range?.start?.line ?? 1,
        intent: vz.CODE_SELECTION
      });
    s.push(l);
  }
  if (e.terminals && e.terminals.length > 0) for (const o of e.terminals) {
    const a = o.content.split(`
`),
      l = new Yke({
        relativeWorkspacePath: o.path || "",
        lines: a,
        intent: vz.TERMINAL_SELECTION
      });
    s.push(l);
  }
  if (e.terminalSelections && e.terminalSelections.length > 0) for (const o of e.terminalSelections) {
    const a = o.content.split(`
`),
      l = new Yke({
        relativeWorkspacePath: o.path || "",
        lines: a,
        startLineNumber: o.range?.start?.line ?? 1,
        intent: vz.TERMINAL_SELECTION
      });
    s.push(l);
  }
  return s.length > 0 && (r.attachedCodeChunks = s), e.folders && e.folders.length > 0 && (r.attachedFolders = e.folders.map(o => o.relativePath || o.path)), e.externalLinks && e.externalLinks.length > 0 && (r.externalLinks = e.externalLinks.map(o => ({
    url: o.url,
    uuid: o.uuid
  }))), e.cursorRules && e.cursorRules.length > 0 && (r.cursorRules = e.cursorRules.map(o => ({
    name: o.rule?.fullPath || "",
    description: "",
    body: o.rule?.content,
    isFromGlob: !1,
    environments: o.rule?.environments ?? [],
    disabledEnvironments: o.rule?.disabledEnvironments ?? [],
    plugin: o.rule?.plugin,
    marketplace: o.rule?.marketplace
  }))), e.cursorCommands && e.cursorCommands.length > 0 && (r.cursorCommands = e.cursorCommands.map(o => ({
    name: o.name,
    content: o.content,
    ...(o.pluginCapability !== void 0 ? {
      pluginCapability: o.pluginCapability
    } : {})
  })), r.cursorCommandsExplicitlySet = !0), e.gitDiffFromBranchToMain && i.debug("composer", "Loading git diff from branch to main from conversation state is not yet supported"), r;
}
function _qk(t) {
  switch (t) {
    case sF.PENDING:
      return "pending";
    case sF.IN_PROGRESS:
      return "in_progress";
    case sF.COMPLETED:
      return "completed";
    case sF.CANCELLED:
      return "cancelled";
    case sF.UNSPECIFIED:
    default:
      return "pending";
  }
}
async function bqk(t) {
  const {
    conversationState: e,
    blobStore: n,
    ctx: i
  } = t;
  if (!e.todos || e.todos.length === 0) return [];
  const r = new IO(jAe);
  return (await Promise.all(e.todos.map(async o => {
    try {
      const a = await n.getBlob(i, o),
        l = r.deserialize(a);
      return {
        id: l.id,
        content: l.content,
        status: _qk(l.status),
        dependencies: l.dependencies
      };
    } catch {
      return;
    }
  }))).filter(o => o !== void 0);
}
function yqk(t) {
  const {
      existingConversationMap: e,
      existingConversationHeaders: n
    } = t,
    i = new Map();
  for (const r of n) {
    const s = r.serverBubbleId;
    if (s === void 0 || s.length === 0) continue;
    const o = e[r.bubbleId];
    o && i.set(s, o);
  }
  return i;
}
function Sqk(t) {
  const {
      existingConversationMap: e,
      existingConversationHeaders: n
    } = t,
    i = new Map();
  for (const r of n) {
    if (gzt(r) || r.serverBubbleId !== void 0 && r.serverBubbleId.length > 0) continue;
    const s = e[r.bubbleId];
    s?.type === qr.HUMAN && i.set(r.bubbleId, s);
  }
  return i;
}
function kqk(t) {
  const {
    kickoffMessageId: e,
    existingConversationMap: n,
    existingConversationHeaders: i
  } = t;
  if (e === void 0) {
    const u = i.filter(p => n[p.bubbleId]?.type === qr.HUMAN && !p.serverBubbleId && !gzt(p));
    if (u.length === 0) return {
      baseConversationMap: {},
      baseConversationHeaders: [],
      hasLocalKickoffUserBubble: !1
    };
    const d = {};
    for (const p of u) {
      const f = n[p.bubbleId];
      f && (d[p.bubbleId] = f);
    }
    const h = u.map(p => {
      const f = d[p.bubbleId];
      return f ? _R(f) : {
        ...p
      };
    });
    return {
      baseConversationMap: d,
      baseConversationHeaders: h,
      hasLocalKickoffUserBubble: !0
    };
  }
  const s = n[e]?.type === qr.HUMAN || i.some(u => n[u.bubbleId]?.type !== qr.HUMAN ? !1 : u.bubbleId === e || u.serverBubbleId === e),
    o = i.findIndex(u => u.bubbleId === e || u.serverBubbleId === e);
  if (o === -1) return {
    baseConversationMap: {
      ...n
    },
    baseConversationHeaders: i.slice(),
    hasLocalKickoffUserBubble: s
  };
  const a = s ? o + 1 : o,
    l = i.slice(0, a),
    c = {};
  for (const u of l) {
    const d = n[u.bubbleId];
    d && (c[u.bubbleId] = d);
  }
  return {
    baseConversationMap: c,
    baseConversationHeaders: l,
    hasLocalKickoffUserBubble: s
  };
}
function wqk(t, e) {
  return t.serverBubbleId === e ? t : t.serverBubbleId === void 0 || t.serverBubbleId.length === 0 ? {
    ...t,
    serverBubbleId: e
  } : t;
}
async function Oyf(t) {
  const {
      context: e,
      userMessage: n,
      userServerBubbleId: i,
      shouldSetServerBubbleId: r,
      bubbleIdOverride: s,
      createdAt: o,
      eventNotification: a,
      blobStore: l,
      structuredLogService: c,
      selectedContextService: u,
      conversationTurnIndex: d,
      requestId: h,
      resolveMessageSenderLabel: p
    } = t,
    f = Dyf(e, n, l),
    g = n.selectedContext ? await ZAn(e, n.selectedContext, l, c) : {},
    _ = Tas(n.simulatedMessageMetadata),
    b = await f,
    y = n.triggeringUserInfo !== void 0 ? p?.(n.triggeringUserInfo) : void 0,
    S = {
      ...Q_(),
      type: qr.HUMAN,
      createdAt: o ?? "",
      ...(d !== void 0 && {
        conversationTurnIndex: d
      }),
      ...(h ? {
        requestId: h
      } : {}),
      serverBubbleId: r ? i : void 0,
      text: n.text,
      richText: n.richText && mzt(n.richText),
      isSimulatedMsg: n.isSimulatedMsg,
      simulatedMsgReason: n.simulatedMsgReason,
      ...(n.turnSteer === !0 && {
        isSteer: !0
      }),
      isPlanExecution: n.executePlanInfo !== void 0,
      planId: n.executePlanInfo?.planId,
      planTitle: n.executePlanInfo?.planTitle,
      ...(_ !== void 0 && {
        simulatedMessageMetadata: _
      }),
      ...(b !== void 0 && {
        slackThreadContext: b
      }),
      ...(a !== void 0 && {
        eventNotification: a
      }),
      ...(n.triggeringUserInfo !== void 0 && {
        triggeringUserInfo: n.triggeringUserInfo
      }),
      ...(y !== void 0 && {
        senderAttributionLabel: y
      }),
      ...(n.sentByAgentId ? {
        sentByAgentId: n.sentByAgentId
      } : {}),
      ...(n.sender !== void 0 ? {
        sender: n.sender
      } : {}),
      ...(n.sentByVoiceCall && {
        sentByVoiceCall: !0
      }),
      ...(n.replyTo ? {
        replyTo: n.replyTo
      } : {}),
      ...(n.conversationStateBlobId.length > 0 && {
        conversationStateBlobIdHex: av(n.conversationStateBlobId)
      }),
      ...g
    },
    k = XAn(S, fEt({
      kind: "user",
      userMessage: n
    }));
  return s !== void 0 && (k.bubbleId = s), k.context = await u.getContextObjectFromPopulatedConversationMessage(k, n.selectedContext), k;
}
function cls() {
  return new _be(NJa, {
    scheduleResume: Mde
  });
}
function Cqk(t) {
  const {
      placeholderMeta: e,
      finalConversationMap: n,
      finalConversationHeaders: i,
      blobStore: r,
      context: s,
      conversationStepSerde: o,
      shouldSetServerBubbleId: a,
      getSubagentRunsByParentToolCallId: l,
      instantiationService: c,
      structuredLogService: u,
      conversationParentAgentId: d
    } = t,
    h = cls();
  let p,
    f = new Map();
  const g = () => {
    const _ = l();
    return _ !== p && (p = _, f = Pyf(_)), {
      subagentRunsByParentToolCallId: _,
      subagentRunsBySubagentId: f
    };
  };
  return async _ => {
    const b = e.get(_);
    if (!b) return;
    const y = n[_],
      S = y?.createdAt,
      k = b.blobId,
      w = b.stepServerBubbleId;
    try {
      const T = await r.getBlob(s, k);
      h.shouldYield() && (await h.yieldNow());
      const I = o.deserialize(T);
      let A = await uls({
        step: I,
        stepServerBubbleId: w,
        shouldSetServerBubbleId: a,
        instantiationService: c,
        structuredLogService: u,
        conversationParentAgentId: d
      });
      if (A && (A.bubbleId = _, A = JAn(A, S), A.isPlaceholder = !1, A.toolFormerData?.tool === St.TASK_V2)) {
        const P = A.toolFormerData,
          M = kul({
            toolFormerData: P,
            ...g()
          });
        M !== void 0 && (A = {
          ...A,
          toolFormerData: {
            ...P,
            additionalData: M
          }
        });
      }
      return A;
    } catch (T) {
      const I = dls({
        stepServerBubbleId: w,
        shouldSetServerBubbleId: a,
        error: T,
        subject: {
          kind: "step"
        }
      });
      return I.bubbleId = _, S !== void 0 && (I.createdAt = S), y?.startedAtMs !== void 0 && (I.startedAtMs = y.startedAtMs, I.completedAtMs = y.completedAtMs), I.isPlaceholder = !1, I;
    }
  };
}
async function Hpe(t, e) {
  const {
      conversationState: n,
      blobStore: i,
      instantiationService: r,
      selectedContextService: s,
      structuredLogService: o,
      signal: a,
      turnIndices: l,
      skipLeadingTurns: c = 0,
      maxTurns: u,
      kickoffMessageId: d,
      existingConversationMap: h = {},
      existingConversationHeaders: p = [],
      shouldSetServerBubbleId: f = !0,
      enableLazyStepLoading: g = !1,
      onlyLastStepForCompletedTurns: _ = !1,
      lastTurnPending: b = !1,
      backgroundComposerSource: y,
      conversationParentAgentId: S
    } = t,
    k = e ?? Yp(),
    w = () => {
      a?.throwIfAborted();
    };
  w(), n.plan && o.debug("composer", "Loading plans from conversation state is not yet supported");
  const T = bqk({
      conversationState: n,
      blobStore: i,
      ctx: k
    }),
    I = yqk({
      existingConversationMap: h,
      existingConversationHeaders: p
    }),
    A = new Map(),
    P = new Map();
  for (const Y of p) Y.serverBubbleId && A.set(Y.serverBubbleId, Y), Y.serverBubbleId !== void 0 && Y.serverBubbleId.length > 0 && Y.createdAt !== void 0 && Y.createdAt.length > 0 && P.set(Y.serverBubbleId, Y.createdAt);
  const M = Sqk({
      existingConversationMap: h,
      existingConversationHeaders: p
    }),
    N = kqk({
      kickoffMessageId: d,
      existingConversationMap: h,
      existingConversationHeaders: p
    }),
    {
      baseConversationMap: O,
      hasLocalKickoffUserBubble: U
    } = N;
  let j = N.baseConversationHeaders;
  const $ = new IO(vW),
    H = new IO(gW),
    W = new IO(Qk),
    z = new Map(),
    K = new Map(),
    G = [];
  try {
    const Y = n.turns.length,
      Q = Math.min(Math.max(c, 0), Y),
      X = Array.from({
        length: Y - Q
      }, (Ue, Pe) => Pe + Q);
    let ee = l && l.length > 0 ? l.filter(Ue => Ue >= Q && Ue < Y) : X;
    u !== void 0 && u >= 0 && ee.length > u && (ee = ee.slice(Math.max(0, ee.length - u)));
    const te = ee.length > 0 && ee[0] > Q,
      ie = ee[ee.length - 1],
      re = ie !== void 0,
      se = ee,
      oe = re && (b || aqk(n.subagentRunsByParentToolCallId) || lqk(h)),
      le = cls(),
      ce = await Promise.all(ee.map(Ue => i.getBlob(k, n.turns[Ue])));
    w();
    const ae = new Map();
    for (let Ue = 0; Ue < ce.length; Ue++) le.shouldYield() && (await le.yieldNow(), w()), ae.set(ee[Ue], $.deserialize(ce[Ue]));
    const de = [],
      ue = new Map(),
      pe = new Set();
    for (const Ue of se) {
      w(), le.shouldYield() && (await le.yieldNow(), w());
      const Pe = ae.get(Ue);
      if (!Pe || Pe.turn.case !== "agentConversationTurn") continue;
      const Oe = Pe.turn.value,
        it = _ && (!(Ue === ie) || !b);
      it && pe.add(Ue), Oe.userMessage && Oe.userMessage.length > 0 && de.push({
        turnIndex: Ue,
        type: "user",
        blobId: Oe.userMessage
      });
      const rt = Oe.steps.length - 1,
        Ke = oe && Ue === ie,
        nt = new Set(Oe.sendMessageStepIndices),
        ze = new Set(Oe.assistantTextStepIndices),
        ct = new Set(Oe.appSecretsRequestStepIndices),
        ht = 64,
        xe = new Array(Oe.steps.length);
      for (let He = 0; He < Oe.steps.length; He += ht) {
        w(), le.shouldYield() && (await le.yieldNow(), w());
        const Ne = Oe.steps.slice(He, He + ht),
          tt = await Promise.all(Ne.map((ot, gt) => fqk(Ue, ot, He + gt)));
        for (let ot = 0; ot < tt.length; ot++) xe[He + ot] = tt[ot];
      }
      const lt = [];
      for (let He = 0; He < Oe.steps.length; He++) {
        const Ne = Oe.steps[He],
          tt = xe[He],
          ot = `${Ue}:${He}`;
        ue.set(ot, tt);
        const gt = it && nt.has(He),
          pt = it && ze.has(He),
          mt = it && ct.has(He),
          bt = I.get(tt),
          It = A.get(tt)?.grouping,
          Et = it && It?.toolFormerTool === St.TASK_V2 && (It.toolFormerStatus === "loading" || FPe(It.taskStatus)),
          Tt = (gt || pt || mt || Et) && bt?.isPlaceholder === !0;
        it && He !== rt && !gt && !pt && !mt && !Et && !Ke || (bt === void 0 || Tt) && (!g || Ke || gt || pt || mt || Et ? de.push({
          turnIndex: Ue,
          type: "step",
          stepIndex: He,
          blobId: Ne
        }) : lt.push({
          j: He,
          stepBlobId: Ne,
          stepServerBubbleId: tt
        }));
      }
      if (g && lt.length > 0) {
        const He = lt.map(Ne => i.hasBlobCached(Ne.stepBlobId));
        for (let Ne = 0; Ne < lt.length; Ne++) {
          const tt = lt[Ne];
          He[Ne] && de.push({
            turnIndex: Ue,
            type: "step",
            stepIndex: tt.j,
            blobId: tt.stepBlobId
          });
        }
      }
    }
    const me = 128,
      fe = new Array(de.length);
    let be = 0;
    const ge = Array.from({
      length: Math.min(me, de.length)
    }, () => (async () => {
      for (; be < de.length;) {
        w();
        const Ue = be;
        be += 1;
        const Pe = de[Ue];
        fe[Ue] = await i.getBlob(k, Pe.blobId);
      }
    })());
    await Promise.all(ge), w();
    const _e = new Map(),
      Ee = new Map();
    for (let Ue = 0; Ue < de.length; Ue++) {
      const Pe = de[Ue],
        Oe = fe[Ue];
      if (Pe.type === "user") _e.set(Pe.turnIndex, Oe);else {
        let Je = Ee.get(Pe.turnIndex);
        Je || (Je = new Map(), Ee.set(Pe.turnIndex, Je)), Je.set(Pe.stepIndex, Oe);
      }
    }
    const ye = Eqk({
        baseConversationHeaders: j,
        innerBlobRequests: de,
        innerBlobResults: fe,
        stepServerBubbleIdCache: ue,
        conversationStepSerde: H
      }),
      Te = [];
    let Ce = d === void 0 || te,
      De;
    for (const Ue of se) {
      w(), le.shouldYield() && (await le.yieldNow(), w());
      const Pe = n.turns[Ue],
        Oe = ae.get(Ue);
      if (!Oe) continue;
      const Je = n.turnTimings?.[Ue],
        it = Je?.durationMs !== void 0 ? Number(Je.durationMs) : void 0,
        rt = Je?.timestampMs !== void 0 ? Number(Je.timestampMs) : void 0;
      if (Oe.turn.case !== "agentConversationTurn") {
        Ce && Te.push({
          kind: "unsupported",
          turnIdx: Ue,
          turnBlobId: Pe,
          turnDurationMs: it !== void 0 && it > 0 ? it : void 0,
          turnTimestampMs: rt !== void 0 && Number.isFinite(rt) && rt > 0 ? rt : void 0,
          turnCase: Oe.turn.case ?? "unknown"
        });
        continue;
      }
      const Ke = Oe.turn.value;
      let nt, ze;
      if (Ke.userMessage && Ke.userMessage.length > 0) try {
        const xe = _e.get(Ue);
        nt = W.deserialize(xe);
        const lt = nt.messageId?.trim() ?? "";
        ze = lt.length > 0 ? lt : void 0;
      } catch (xe) {
        throw new Error(`[AgentResponseAdapter] Error deserializing user message: ${xe}`);
      }
      const ct = d !== void 0 && ze !== void 0 && ze === d;
      if (d !== void 0 && Ce !== !0) if (ct) Ce = !0;else continue;
      const ht = Ke.requestId?.trim() || void 0;
      ht && (De = ht), Te.push({
        kind: "agent",
        turnIdx: Ue,
        agentTurn: Ke,
        turnBlobId: Pe,
        turnDurationMs: it !== void 0 && it > 0 ? it : void 0,
        turnTimestampMs: rt !== void 0 && Number.isFinite(rt) && rt > 0 ? rt : void 0,
        userMessage: nt,
        userMessageId: ze,
        isKickoffTurn: ct,
        turnRequestId: ht
      });
    }
    if (d === void 0 && j.length > 0) {
      const Ue = new Set();
      for (const Pe of Te) Pe.kind === "agent" && Pe.userMessageId !== void 0 && Ue.add(Pe.userMessageId);
      if (Ue.size > 0) {
        const Pe = new Set();
        for (const Oe of j) (Oe.serverBubbleId === void 0 || Oe.serverBubbleId.length === 0) && Ue.has(Oe.bubbleId) && Pe.add(Oe.bubbleId);
        Pe.size > 0 && (j = j.filter(Oe => !Pe.has(Oe.bubbleId)));
      }
    }
    const Re = await Promise.all(Te.map(async Ue => {
        if (w(), Ue.kind === "unsupported") {
          const It = await gqk(Ue.turnBlobId, Ue.turnCase),
            Et = new Map();
          return I.has(It) || (o.warn("composer", "Rendering fallback bubble for unsupported conversation turn during conversation state hydration", {
            turnIndex: Ue.turnIdx,
            turnCase: Ue.turnCase
          }), Et.set(It, vqk({
            turnCase: Ue.turnCase,
            serverBubbleId: It,
            shouldSetServerBubbleId: f
          }))), {
            plan: {
              includeUserMessage: !1,
              stepServerBubbleIds: [It],
              backgroundDispatchByStepServerBubbleId: new Map(),
              turnDurationMs: Ue.turnDurationMs,
              turnTimestampMs: Ue.turnTimestampMs
            },
            newBubbles: Et,
            placeholderEntries: []
          };
        }
        const {
            turnIdx: Pe,
            agentTurn: Oe,
            turnBlobId: Je,
            turnDurationMs: it,
            turnTimestampMs: rt,
            userMessage: Ke,
            userMessageId: nt,
            isKickoffTurn: ze,
            turnRequestId: ct
          } = Ue,
          ht = Ke !== void 0 && !mqk(Ke) && !(d !== void 0 && ze && U);
        let xe;
        ht && (xe = nt ?? (await pqk(Je)));
        const lt = Oe.routedModelDisplayName?.trim() ?? "",
          He = lt.length > 0 ? lt : void 0,
          Ne = new Map(),
          tt = [],
          ot = Byf(dRa({
            humanStartedAtMs: Ke === void 0 ? void 0 : fEt({
              kind: "user",
              userMessage: Ke
            }).startedAtMs,
            recordedEndMs: rt,
            recordedDurationMs: it
          }));
        let gt;
        if (ht && xe !== void 0) {
          const It = QAn(y, Ke),
            Et = I.get(xe) ?? M.get(xe);
          Et !== void 0 ? gt = (async () => {
            const Tt = Tas(Ke.simulatedMessageMetadata),
              Gt = Ke.selectedContext?.selectedImages ?? [],
              jt = Et.isOptimistic === !0 && Gt.length > 0 ? await ZAn(k, new Xse({
                selectedImages: Gt
              }), i, o) : {},
              Ft = Et.slackThreadContext ?? (await Dyf(k, Ke, i)),
              Wt = Ke?.triggeringUserInfo,
              nn = {
                ...Et,
                ...jt,
                triggeringUserInfo: Wt,
                senderAttributionLabel: Wt !== void 0 ? t.resolveMessageSenderLabel?.(Wt) : void 0,
                sentByAgentId: Ke.sentByAgentId || void 0,
                sender: Ke.sender,
                sentByVoiceCall: Ke.sentByVoiceCall || void 0,
                replyTo: Ke.replyTo || void 0,
                conversationTurnIndex: Pe,
                requestId: Et.requestId || ct || "",
                serverBubbleId: f ? xe : void 0,
                isOptimistic: Ke.messageId.trim().length > 0 ? !1 : Et.isOptimistic,
                text: Ke.text.trim().length > 0 || Et.text.trim().length === 0 ? Ke.text : Et.text,
                richText: Ke.richText ? mzt(Ke.richText) : void 0,
                isSimulatedMsg: Ke.isSimulatedMsg,
                simulatedMsgReason: Ke.simulatedMsgReason,
                ...(Tt !== void 0 && {
                  simulatedMessageMetadata: Tt
                }),
                ...(Ft !== void 0 && {
                  slackThreadContext: Ft
                }),
                ...(He !== void 0 && {
                  routedModelLabel: He
                }),
                ...(Ke.conversationStateBlobId.length > 0 && {
                  conversationStateBlobIdHex: av(Ke.conversationStateBlobId)
                }),
                eventNotification: It
              },
              tn = XAn(nn, fEt({
                kind: "user",
                userMessage: Ke
              }));
            if (Object.keys(jt).length > 0) {
              const gn = await s.getContextObjectFromPopulatedConversationMessage(tn, Ke.selectedContext);
              tn.context = {
                ...gn,
                ...Et.context,
                selectedImages: gn.selectedImages
              };
            }
            Ne.set(xe, tn);
          })() : gt = (async () => {
            const Tt = await Oyf({
              context: k,
              userMessage: Ke,
              userServerBubbleId: xe,
              shouldSetServerBubbleId: f,
              bubbleIdOverride: nt ?? (ze && d !== void 0 ? d : void 0),
              createdAt: P.get(xe) ?? ot,
              eventNotification: It,
              blobStore: i,
              structuredLogService: o,
              selectedContextService: s,
              conversationTurnIndex: Pe,
              requestId: ct,
              resolveMessageSenderLabel: t.resolveMessageSenderLabel
            });
            He !== void 0 && (Tt.routedModelLabel = He), Ne.set(xe, Tt);
          })();
        }
        gt?.catch(() => {});
        const pt = [],
          mt = [],
          bt = Ee.get(Pe) ?? new Map();
        for (let It = 0; It < Oe.steps.length; It++) {
          le.shouldYield() && (await le.yieldNow(), w());
          const Et = `${Pe}:${It}`,
            Tt = ue.get(Et);
          mt[It] = Tt;
          const Gt = I.get(Tt),
            jt = bt.get(It),
            Ft = Gt?.isPlaceholder === !0 && jt !== void 0;
          if (Gt !== void 0 && !Ft) {
            g && Gt.isPlaceholder && tt.push({
              bubbleId: Gt.bubbleId,
              blobId: Oe.steps[It],
              stepServerBubbleId: Tt
            }), pt.push(Tt);
            continue;
          }
          if (Ne.has(Tt)) {
            pt.push(Tt);
            continue;
          }
          if (!jt) {
            if (!g && !pe.has(Pe)) throw new Error(`[populateConversationFromState] Missing step blob for turn ${Pe} step ${It}`);
            const nn = xi(),
              tn = P.get(Tt) ?? ot,
              gn = A.get(Tt),
              Tn = {
                ...Q_(),
                type: qr.AI,
                text: "",
                bubbleId: nn,
                serverBubbleId: f ? Tt : void 0,
                isPlaceholder: !0,
                createdAt: tn ?? "",
                startedAtMs: gn?.startedAtMs,
                completedAtMs: gn?.completedAtMs
              };
            tt.push({
              bubbleId: nn,
              blobId: Oe.steps[It],
              stepServerBubbleId: Tt
            }), Ne.set(Tt, Tn), pt.push(Tt);
            continue;
          }
          let Wt;
          try {
            const nn = H.deserialize(jt);
            Wt = await uls({
              step: nn,
              stepServerBubbleId: Tt,
              shouldSetServerBubbleId: f,
              instantiationService: r,
              structuredLogService: o,
              conversationParentAgentId: S
            });
          } catch (nn) {
            o.warn("composer", "Failed to hydrate conversation step during conversation state hydration; returning error tool bubble", {
              turnIndex: Pe,
              stepIndex: It,
              stepServerBubbleId: Tt,
              error: nn instanceof Error ? nn.message : String(nn)
            }), Wt = dls({
              stepServerBubbleId: Tt,
              shouldSetServerBubbleId: f,
              error: nn,
              subject: {
                kind: "step"
              }
            });
          }
          Wt !== void 0 && (Wt = JAn(Wt, P.get(Tt) ?? ot), Ft && Gt !== void 0 && (Wt = {
            ...Wt,
            bubbleId: Gt.bubbleId
          }), Ne.set(Tt, Wt), pt.push(Tt));
        }
        return gt && (await gt), {
          keyFacts: {
            turnIndex: Pe,
            userMessageId: nt,
            userServerBubbleId: xe,
            stepServerBubbleIds: mt,
            recordedToolCallIds: new Map((Oe.subagentDispatchSteps ?? []).filter(It => It.toolCallId.length > 0).map(It => [It.stepIndex, It.toolCallId]))
          },
          plan: {
            includeUserMessage: ht,
            userServerBubbleId: xe,
            stepServerBubbleIds: pt,
            backgroundDispatchByStepServerBubbleId: uqk(Oe.subagentDispatchSteps ?? [], pt),
            turnDurationMs: it,
            turnTimestampMs: rt,
            turnClockCreatedAt: ot,
            ...(He !== void 0 ? {
              routedModelLabel: He
            } : {})
          },
          newBubbles: Ne,
          placeholderEntries: tt
        };
      })),
      Me = [];
    for (const Ue of Re) {
      Ue.keyFacts !== void 0 && Me.push(Ue.keyFacts);
      for (const [Pe, Oe] of Ue.newBubbles) z.set(Pe, Oe);
      for (const Pe of Ue.placeholderEntries) K.set(Pe.bubbleId, {
        blobId: Pe.blobId,
        stepServerBubbleId: Pe.stepServerBubbleId
      });
      G.push(Ue.plan);
    }
    const Fe = {
        ...O
      },
      we = j.map(Ue => {
        const Pe = Fe[Ue.bubbleId],
          Oe = Pe?.serverBubbleId ?? Ue.serverBubbleId,
          Je = Oe === void 0 ? void 0 : ye.get(Oe);
        if (Pe === void 0) return Je === void 0 || Ue.startedAtMs !== void 0 || Ue.createdAt === Je ? Ue : {
          ...Ue,
          createdAt: Je
        };
        const it = JAn(Pe, Je);
        return it !== Pe && (Fe[Pe.bubbleId] = it), Ue.createdAt === it.createdAt ? Ue : {
          ...Ue,
          createdAt: it.createdAt
        };
      }),
      $e = new Map(we.map((Ue, Pe) => [Ue.bubbleId, Pe])),
      Le = Ue => {
        const Pe = $e.get(Ue.bubbleId);
        if (Pe !== void 0) {
          we[Pe] = Ue;
          return;
        }
        $e.set(Ue.bubbleId, we.length), we.push(Ue);
      };
    for (const Ue of G) {
      le.shouldYield() && (await le.yieldNow(), w());
      const Pe = Ue.turnClockCreatedAt ?? Byf(dRa({
          recordedEndMs: Ue.turnTimestampMs,
          recordedDurationMs: Ue.turnDurationMs
        })),
        Oe = it => !it.createdAt && Pe !== void 0 ? {
          ...it,
          createdAt: Pe
        } : it;
      if (Ue.includeUserMessage && Ue.userServerBubbleId !== void 0) {
        const it = Ue.userServerBubbleId,
          rt = I.get(it) ?? M.get(it),
          nt = z.get(it) ?? rt;
        if (nt) {
          const ze = Oe(f ? wqk(nt, it) : nt);
          Fe[ze.bubbleId] = ze;
          const ct = _R(ze);
          f || (ct.serverBubbleId = void 0), Le(ct);
        }
      }
      for (const it of Ue.stepServerBubbleIds) {
        const rt = z.get(it) ?? I.get(it);
        if (!rt) throw new Error(`[populateConversationFromState] Missing bubble for serverBubbleId ${it}`);
        const Ke = JAn(Oe(rt), P.get(it));
        Fe[Ke.bubbleId] = Ke;
        const nt = _R(Ke),
          ze = Ke.isPlaceholder === !0 ? Ue.backgroundDispatchByStepServerBubbleId.get(it) : void 0;
        ze !== void 0 && (nt.grouping = dqk(nt.grouping, ze, cqk(n.subagentRunsByParentToolCallId, ze.toolCallId))), f || (nt.serverBubbleId = void 0), Le(nt);
      }
      const Je = Ue.stepServerBubbleIds[Ue.stepServerBubbleIds.length - 1];
      if ((Ue.turnDurationMs !== void 0 || Ue.turnTimestampMs !== void 0 || Ue.routedModelLabel !== void 0) && Je) {
        const it = z.get(Je) ?? I.get(Je);
        if (it) {
          const rt = P.get(Je),
            Ke = Fe[it.bubbleId] ?? it,
            ze = {
              ...JAn(Ke, rt ?? (Ue.turnTimestampMs === void 0 ? void 0 : new Date(Ue.turnTimestampMs).toISOString())),
              ...(Ue.turnDurationMs !== void 0 ? {
                stepDurationMs: Ue.turnDurationMs,
                turnDurationMs: Ue.turnDurationMs
              } : {}),
              ...(Ue.routedModelLabel !== void 0 ? {
                routedModelLabel: Ue.routedModelLabel
              } : {})
            };
          Fe[it.bubbleId] = ze;
          const ct = $e.get(it.bubbleId) ?? -1;
          if (ct !== -1) {
            const ht = _R(ze);
            f || (ht.serverBubbleId = void 0), we[ct] = ht;
          }
        }
      }
    }
    if (ee.length < X.length) {
      const Ue = ie === X[X.length - 1];
      iqk({
        existingConversationMap: h,
        existingConversationHeaders: p,
        finalConversationMap: Fe,
        finalConversationHeaders: we,
        rebuiltThroughNewestTurn: Ue
      });
    }
    yul({
      conversationMap: Fe,
      conversationHeaders: we
    }), wul({
      conversationMap: Fe,
      conversationHeaders: we,
      subagentRunsByParentToolCallId: n.subagentRunsByParentToolCallId
    });
    const qe = await T;
    return {
      conversationMap: Fe,
      conversationHeaders: we,
      todos: qe,
      latestAgentTurnRequestId: De,
      turns: Me,
      resolvePlaceholder: Cqk({
        placeholderMeta: K,
        finalConversationMap: Fe,
        finalConversationHeaders: we,
        blobStore: i,
        context: k,
        conversationStepSerde: H,
        shouldSetServerBubbleId: f,
        getSubagentRunsByParentToolCallId: hqk(t.latestSubagentRunsByParentToolCallId, n.subagentRunsByParentToolCallId),
        instantiationService: r,
        structuredLogService: o,
        conversationParentAgentId: S
      })
    };
  } finally {}
}
async function uls(t) {
  const e = await Tqk(t);
  return e === void 0 ? void 0 : XAn(e, fEt({
    kind: "step",
    step: t.step
  }));
}
async function Tqk(t) {
  const {
    step: e,
    stepServerBubbleId: n,
    shouldSetServerBubbleId: i,
    instantiationService: r,
    structuredLogService: s,
    conversationParentAgentId: o
  } = t;
  switch (e.message.case) {
    case "assistantMessage":
      {
        const a = e.message.value;
        return {
          ...Q_(),
          type: qr.AI,
          text: a.text,
          bubbleId: xi(),
          serverBubbleId: i ? n : void 0,
          createdAt: ""
        };
      }
    case "thinkingMessage":
      {
        const a = e.message.value,
          l = {
            ...Q_(),
            type: qr.AI,
            text: "",
            bubbleId: xi(),
            serverBubbleId: i ? n : void 0,
            createdAt: "",
            capabilityType: lo.THINKING,
            thinking: new myt({
              text: a.text,
              isLastThinkingChunk: !0
            })
          };
        return a.durationMs > 0 && (l.thinkingDurationMs = a.durationMs), l;
      }
    case "toolCall":
      {
        const a = e.message.value,
          l = a.toolCallId?.trim() || xi();
        try {
          const c = await Iqk(l, a, r, o);
          if (c) return {
            ...c,
            serverBubbleId: i ? n : void 0
          };
          {
            const u = a.tool.case ?? "unknown";
            return u === "truncatedToolCall" ? {
              ...Q_(),
              type: qr.AI,
              text: "",
              bubbleId: xi(),
              serverBubbleId: i ? n : void 0,
              isPlaceholder: !1,
              createdAt: ""
            } : (s.warn("composer", "Rendering fallback bubble for unsupported tool call during conversation state hydration", {
              toolCase: u
            }), dls({
              toolCallId: l,
              toolCall: a,
              stepServerBubbleId: n,
              shouldSetServerBubbleId: i,
              error: new Error(`Unsupported tool type during conversation state hydration: ${u}`),
              subject: {
                kind: "unsupportedToolCall",
                toolCase: u
              }
            }));
          }
        } catch (c) {
          return s.warn("composer", "Failed to hydrate tool call during conversation state hydration; returning error tool bubble", {
            toolCase: a.tool.case ?? "unknown",
            error: c instanceof Error ? c.message : String(c)
          }), dls({
            toolCallId: l,
            toolCall: a,
            stepServerBubbleId: n,
            shouldSetServerBubbleId: i,
            error: c
          });
        }
      }
    default:
      return;
  }
}
function dls(t) {
  const {
      stepServerBubbleId: e,
      shouldSetServerBubbleId: n,
      error: i
    } = t,
    r = t.toolCall ?? new Xm(),
    s = t.toolCallId ?? xi(),
    {
      toolName: o,
      clientVisibleErrorMessage: a,
      modelVisibleErrorMessage: l
    } = Ue1({
      subject: t.subject ?? {
        kind: "toolCall",
        toolCase: r.tool.case ?? "unknown"
      },
      error: i
    });
  let c = "{}";
  try {
    c = JSON.stringify(r.tool.value?.args ?? {});
  } catch {}
  const u = {
    toolCallId: s,
    toolIndex: 0,
    modelCallId: s,
    status: "error",
    name: o,
    rawArgs: c,
    tool: St.UNSPECIFIED,
    error: new yve({
      clientVisibleErrorMessage: a,
      modelVisibleErrorMessage: l
    }),
    toolCall: r
  };
  return {
    ...Q_(),
    codeBlocks: [],
    type: qr.AI,
    text: "",
    bubbleId: xi(),
    serverBubbleId: n ? e : void 0,
    capabilityType: lo.TOOL_FORMER,
    toolFormerData: u,
    createdAt: ""
  };
}
function Fyf(t) {
  if (t?.tool.case !== "sendMessageToolCall") return;
  const e = t.tool.value.result?.result;
  if (e?.case !== "success") return;
  const n = Number(e.value.timestamp);
  if (!Number.isSafeInteger(n) || n <= 0) return;
  const i = new Date(n);
  return Number.isNaN(i.getTime()) ? void 0 : i.toISOString();
}
function Byf(t) {
  return t === void 0 ? void 0 : new Date(t).toISOString();
}
function Eqk(t) {
  const e = new Set(t.baseConversationHeaders.flatMap(i => i.serverBubbleId === void 0 ? [] : [i.serverBubbleId])),
    n = new Map();
  for (let i = 0; i < t.innerBlobRequests.length; i++) {
    const r = t.innerBlobRequests[i];
    if (r.type !== "step" || r.stepIndex === void 0) continue;
    const s = t.stepServerBubbleIdCache.get(`${r.turnIndex}:${r.stepIndex}`);
    if (!(s === void 0 || !e.has(s))) try {
      const o = t.conversationStepSerde.deserialize(t.innerBlobResults[i]);
      if (o.message.case !== "toolCall") continue;
      const a = Fyf(o.message.value);
      a !== void 0 && n.set(s, a);
    } catch {}
  }
  return n;
}
function JAn(t, e) {
  if (t.startedAtMs !== void 0) return t;
  const n = Fyf(t.toolFormerData?.toolCall) ?? e;
  return n === void 0 || t.createdAt === n ? t : {
    ...t,
    createdAt: n
  };
}