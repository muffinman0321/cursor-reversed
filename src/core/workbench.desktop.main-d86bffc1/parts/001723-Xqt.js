async function Xqt(e, t, n, i) {
  const r = {};
  if (t.selectedImages && t.selectedImages.length > 0) {
    const o = await Promise.all(t.selectedImages.map(async a => {
      let c;
      switch (a.dataOrBlobId?.case) {
        case "data":
          c = a.dataOrBlobId.value;
          break;
        case "blobId":
          c = await n.getBlob(e, a.dataOrBlobId.value);
          break;
        case "blobIdWithData":
          c = a.dataOrBlobId.value.data, (!c || c.length === 0) && (c = await n.getBlob(e, a.dataOrBlobId.value.blobId));
          break;
        default:
          c = void 0;
          break;
      }
      if (c) return {
        uuid: a.uuid,
        dimension: a.dimension ? {
          width: a.dimension.width,
          height: a.dimension.height
        } : void 0,
        data: c
      };
    }));
    r.images = o.filter(a => a !== void 0), r.images.length === 0 && (r.images = void 0);
  }
  const s = [];
  if (t.files && t.files.length > 0) for (const o of t.files) {
    const a = o.content.split(`
`),
      c = new bhe({
        relativeWorkspacePath: o.relativePath || o.path,
        lines: a,
        intent: g8.COMPOSER_FILE
      });
    s.push(c);
  }
  if (t.codeSelections && t.codeSelections.length > 0) for (const o of t.codeSelections) {
    const a = o.content.split(`
`),
      c = new bhe({
        relativeWorkspacePath: o.relativePath || o.path,
        lines: a,
        startLineNumber: o.range?.start?.line ?? 1,
        intent: g8.CODE_SELECTION
      });
    s.push(c);
  }
  if (t.terminals && t.terminals.length > 0) for (const o of t.terminals) {
    const a = o.content.split(`
`),
      c = new bhe({
        relativeWorkspacePath: o.path || "",
        lines: a,
        intent: g8.TERMINAL_SELECTION
      });
    s.push(c);
  }
  if (t.terminalSelections && t.terminalSelections.length > 0) for (const o of t.terminalSelections) {
    const a = o.content.split(`
`),
      c = new bhe({
        relativeWorkspacePath: o.path || "",
        lines: a,
        startLineNumber: o.range?.start?.line ?? 1,
        intent: g8.TERMINAL_SELECTION
      });
    s.push(c);
  }
  return s.length > 0 && (r.attachedCodeChunks = s), t.folders && t.folders.length > 0 && (r.attachedFolders = t.folders.map(o => o.relativePath || o.path)), t.externalLinks && t.externalLinks.length > 0 && (r.externalLinks = t.externalLinks.map(o => ({
    url: o.url,
    uuid: o.uuid
  }))), t.cursorRules && t.cursorRules.length > 0 && (r.cursorRules = t.cursorRules.map(o => ({
    name: o.rule?.fullPath || "",
    description: "",
    body: o.rule?.content,
    isFromGlob: !1,
    environments: o.rule?.environments ?? [],
    disabledEnvironments: o.rule?.disabledEnvironments ?? [],
    plugin: o.rule?.plugin,
    marketplace: o.rule?.marketplace
  }))), t.cursorCommands && t.cursorCommands.length > 0 && (r.cursorCommands = t.cursorCommands.map(o => ({
    name: o.name,
    content: o.content,
    ...(o.pluginCapability !== void 0 ? {
      pluginCapability: o.pluginCapability
    } : {})
  })), r.cursorCommandsExplicitlySet = !0), t.gitDiffFromBranchToMain && i.debug("composer", "Loading git diff from branch to main from conversation state is not yet supported"), r;
}
function NS_(e) {
  switch (e) {
    case IN.PENDING:
      return "pending";
    case IN.IN_PROGRESS:
      return "in_progress";
    case IN.COMPLETED:
      return "completed";
    case IN.CANCELLED:
      return "cancelled";
    case IN.UNSPECIFIED:
    default:
      return "pending";
  }
}
async function OS_(e) {
  const {
    conversationState: t,
    blobStore: n,
    ctx: i
  } = e;
  if (!t.todos || t.todos.length === 0) return [];
  const r = new J5(mbe);
  return (await Promise.all(t.todos.map(async o => {
    try {
      const a = await n.getBlob(i, o),
        c = r.deserialize(a);
      return {
        id: c.id,
        content: c.content,
        status: NS_(c.status),
        dependencies: c.dependencies
      };
    } catch {
      return;
    }
  }))).filter(o => o !== void 0);
}
function FS_(e) {
  const {
      existingConversationMap: t,
      existingConversationHeaders: n
    } = e,
    i = new Map();
  for (const r of n) {
    const s = r.serverBubbleId;
    if (s === void 0 || s.length === 0) continue;
    const o = t[r.bubbleId];
    o && i.set(s, o);
  }
  return i;
}
function BS_(e) {
  const {
      existingConversationMap: t,
      existingConversationHeaders: n
    } = e,
    i = new Map();
  for (const r of n) {
    if (PCt(r) || r.serverBubbleId !== void 0 && r.serverBubbleId.length > 0) continue;
    const s = t[r.bubbleId];
    s?.type === kr.HUMAN && i.set(r.bubbleId, s);
  }
  return i;
}
function US_(e) {
  const {
    kickoffMessageId: t,
    existingConversationMap: n,
    existingConversationHeaders: i
  } = e;
  if (t === void 0) {
    const u = i.filter(g => n[g.bubbleId]?.type === kr.HUMAN && !g.serverBubbleId && !PCt(g));
    if (u.length === 0) return {
      baseConversationMap: {},
      baseConversationHeaders: [],
      hasLocalKickoffUserBubble: !1
    };
    const h = {};
    for (const g of u) {
      const f = n[g.bubbleId];
      f && (h[g.bubbleId] = f);
    }
    const p = u.map(g => {
      const f = h[g.bubbleId];
      return f ? jE(f) : {
        ...g
      };
    });
    return {
      baseConversationMap: h,
      baseConversationHeaders: p,
      hasLocalKickoffUserBubble: !0
    };
  }
  const s = n[t]?.type === kr.HUMAN || i.some(u => n[u.bubbleId]?.type !== kr.HUMAN ? !1 : u.bubbleId === t || u.serverBubbleId === t),
    o = i.findIndex(u => u.bubbleId === t || u.serverBubbleId === t);
  if (o === -1) return {
    baseConversationMap: {
      ...n
    },
    baseConversationHeaders: i.slice(),
    hasLocalKickoffUserBubble: s
  };
  const a = s ? o + 1 : o,
    c = i.slice(0, a),
    l = {};
  for (const u of c) {
    const h = n[u.bubbleId];
    h && (l[u.bubbleId] = h);
  }
  return {
    baseConversationMap: l,
    baseConversationHeaders: c,
    hasLocalKickoffUserBubble: s
  };
}
function $S_(e, t) {
  return e.serverBubbleId === t ? e : e.serverBubbleId === void 0 || e.serverBubbleId.length === 0 ? {
    ...e,
    serverBubbleId: t
  } : e;
}
async function O1h(e) {
  const {
      context: t,
      userMessage: n,
      userServerBubbleId: i,
      shouldSetServerBubbleId: r,
      bubbleIdOverride: s,
      createdAt: o,
      eventNotification: a,
      blobStore: c,
      structuredLogService: l,
      selectedContextService: u,
      conversationTurnIndex: h,
      requestId: p,
      resolveMessageSenderLabel: g
    } = e,
    f = P1h(t, n, c),
    v = n.selectedContext ? await Xqt(t, n.selectedContext, c, l) : {},
    b = XJi(n.simulatedMessageMetadata),
    y = await f,
    w = n.triggeringUserInfo !== void 0 ? g?.(n.triggeringUserInfo) : void 0,
    E = {
      ...Ef(),
      type: kr.HUMAN,
      createdAt: o ?? "",
      ...(h !== void 0 && {
        conversationTurnIndex: h
      }),
      ...(p ? {
        requestId: p
      } : {}),
      serverBubbleId: r ? i : void 0,
      text: n.text,
      richText: n.richText && MCt(n.richText),
      isSimulatedMsg: n.isSimulatedMsg,
      simulatedMsgReason: n.simulatedMsgReason,
      ...(n.turnSteer === !0 && {
        isSteer: !0
      }),
      isPlanExecution: n.executePlanInfo !== void 0,
      planId: n.executePlanInfo?.planId,
      planTitle: n.executePlanInfo?.planTitle,
      ...(b !== void 0 && {
        simulatedMessageMetadata: b
      }),
      ...(y !== void 0 && {
        slackThreadContext: y
      }),
      ...(a !== void 0 && {
        eventNotification: a
      }),
      ...(n.triggeringUserInfo !== void 0 && {
        triggeringUserInfo: n.triggeringUserInfo
      }),
      ...(w !== void 0 && {
        senderAttributionLabel: w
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
      ...v
    },
    x = Kqt(E, dit({
      kind: "user",
      userMessage: n
    }));
  return s !== void 0 && (x.bubbleId = s), x.context = await u.getContextObjectFromPopulatedConversationMessage(x, n.selectedContext), x;
}
function Ler() {
  return new wbe(Dfo, {
    scheduleResume: Gre
  });
}
function HS_(e) {
  const {
      placeholderMeta: t,
      finalConversationMap: n,
      finalConversationHeaders: i,
      blobStore: r,
      context: s,
      conversationStepSerde: o,
      shouldSetServerBubbleId: a,
      getSubagentRunsByParentToolCallId: c,
      instantiationService: l,
      structuredLogService: u,
      conversationParentAgentId: h
    } = e,
    p = Ler();
  let g,
    f = new Map();
  const v = () => {
    const b = c();
    return b !== g && (g = b, f = M1h(b)), {
      subagentRunsByParentToolCallId: b,
      subagentRunsBySubagentId: f
    };
  };
  return async b => {
    const y = t.get(b);
    if (!y) return;
    const w = n[b],
      E = w?.createdAt,
      x = y.blobId,
      A = y.stepServerBubbleId;
    try {
      const M = await r.getBlob(s, x);
      p.shouldYield() && (await p.yieldNow());
      const D = o.deserialize(M);
      let L = await Ner({
        step: D,
        stepServerBubbleId: A,
        shouldSetServerBubbleId: a,
        instantiationService: l,
        structuredLogService: u,
        conversationParentAgentId: h
      });
      if (L && (L.bubbleId = b, L = Zqt(L, E), L.isPlaceholder = !1, L.toolFormerData?.tool === ct.TASK_V2)) {
        const O = L.toolFormerData,
          F = eEo({
            toolFormerData: O,
            ...v()
          });
        F !== void 0 && (L = {
          ...L,
          toolFormerData: {
            ...O,
            additionalData: F
          }
        });
      }
      return L;
    } catch (M) {
      const D = Oer({
        stepServerBubbleId: A,
        shouldSetServerBubbleId: a,
        error: M,
        subject: {
          kind: "step"
        }
      });
      return D.bubbleId = b, E !== void 0 && (D.createdAt = E), w?.startedAtMs !== void 0 && (D.startedAtMs = w.startedAtMs, D.completedAtMs = w.completedAtMs), D.isPlaceholder = !1, D;
    }
  };
}
async function eEe(e, t) {
  const {
      conversationState: n,
      blobStore: i,
      instantiationService: r,
      selectedContextService: s,
      structuredLogService: o,
      signal: a,
      turnIndices: c,
      skipLeadingTurns: l = 0,
      maxTurns: u,
      kickoffMessageId: h,
      existingConversationMap: p = {},
      existingConversationHeaders: g = [],
      shouldSetServerBubbleId: f = !0,
      enableLazyStepLoading: v = !1,
      onlyLastStepForCompletedTurns: b = !1,
      lastTurnPending: y = !1,
      backgroundComposerSource: w,
      conversationParentAgentId: E
    } = e,
    x = t ?? Vh(),
    A = () => {
      a?.throwIfAborted();
    };
  A(), n.plan && o.debug("composer", "Loading plans from conversation state is not yet supported");
  const M = OS_({
      conversationState: n,
      blobStore: i,
      ctx: x
    }),
    D = FS_({
      existingConversationMap: p,
      existingConversationHeaders: g
    }),
    L = new Map(),
    O = new Map();
  for (const Q of g) Q.serverBubbleId && L.set(Q.serverBubbleId, Q), Q.serverBubbleId !== void 0 && Q.serverBubbleId.length > 0 && Q.createdAt !== void 0 && Q.createdAt.length > 0 && O.set(Q.serverBubbleId, Q.createdAt);
  const F = BS_({
      existingConversationMap: p,
      existingConversationHeaders: g
    }),
    H = US_({
      kickoffMessageId: h,
      existingConversationMap: p,
      existingConversationHeaders: g
    }),
    {
      baseConversationMap: B,
      hasLocalKickoffUserBubble: G
    } = H;
  let j = H.baseConversationHeaders;
  const q = new J5(LG),
    z = new J5(Pq),
    Y = new J5(o0),
    Z = new Map(),
    X = new Map(),
    K = [];
  try {
    const Q = n.turns.length,
      te = Math.min(Math.max(l, 0), Q),
      ee = Array.from({
        length: Q - te
      }, (at, Je) => Je + te);
    let ne = c && c.length > 0 ? c.filter(at => at >= te && at < Q) : ee;
    u !== void 0 && u >= 0 && ne.length > u && (ne = ne.slice(Math.max(0, ne.length - u)));
    const oe = ne.length > 0 && ne[0] > te,
      ce = ne[ne.length - 1],
      le = ce !== void 0,
      ue = ne,
      de = le && (y || CS_(n.subagentRunsByParentToolCallId) || TS_(p)),
      pe = Ler(),
      fe = await Promise.all(ne.map(at => i.getBlob(x, n.turns[at])));
    A();
    const me = new Map();
    for (let at = 0; at < fe.length; at++) pe.shouldYield() && (await pe.yieldNow(), A()), me.set(ne[at], q.deserialize(fe[at]));
    const Ce = [],
      ye = new Map(),
      ke = new Set();
    for (const at of ue) {
      A(), pe.shouldYield() && (await pe.yieldNow(), A());
      const Je = me.get(at);
      if (!Je || Je.turn.case !== "agentConversationTurn") continue;
      const ht = Je.turn.value,
        Tt = b && (!(at === ce) || !y);
      Tt && ke.add(at), ht.userMessage && ht.userMessage.length > 0 && Ce.push({
        turnIndex: at,
        type: "user",
        blobId: ht.userMessage
      });
      const Wt = ht.steps.length - 1,
        Ht = de && at === ce,
        Pt = new Set(ht.sendMessageStepIndices),
        Kt = new Set(ht.assistantTextStepIndices),
        gt = new Set(ht.appSecretsRequestStepIndices),
        st = 64,
        tt = new Array(ht.steps.length);
      for (let kt = 0; kt < ht.steps.length; kt += st) {
        A(), pe.shouldYield() && (await pe.yieldNow(), A());
        const bt = ht.steps.slice(kt, kt + st),
          Bt = await Promise.all(bt.map((Xt, tn) => DS_(at, Xt, kt + tn)));
        for (let Xt = 0; Xt < Bt.length; Xt++) tt[kt + Xt] = Bt[Xt];
      }
      const St = [];
      for (let kt = 0; kt < ht.steps.length; kt++) {
        const bt = ht.steps[kt],
          Bt = tt[kt],
          Xt = `${at}:${kt}`;
        ye.set(Xt, Bt);
        const tn = Tt && Pt.has(kt),
          ln = Tt && Kt.has(kt),
          an = Tt && gt.has(kt),
          pn = D.get(Bt),
          In = L.get(Bt)?.grouping,
          Nn = Tt && In?.toolFormerTool === ct.TASK_V2 && (In.toolFormerStatus === "loading" || mNe(In.taskStatus)),
          Ln = (tn || ln || an || Nn) && pn?.isPlaceholder === !0;
        Tt && kt !== Wt && !tn && !ln && !an && !Nn && !Ht || (pn === void 0 || Ln) && (!v || Ht || tn || ln || an || Nn ? Ce.push({
          turnIndex: at,
          type: "step",
          stepIndex: kt,
          blobId: bt
        }) : St.push({
          j: kt,
          stepBlobId: bt,
          stepServerBubbleId: Bt
        }));
      }
      if (v && St.length > 0) {
        const kt = St.map(bt => i.hasBlobCached(bt.stepBlobId));
        for (let bt = 0; bt < St.length; bt++) {
          const Bt = St[bt];
          kt[bt] && Ce.push({
            turnIndex: at,
            type: "step",
            stepIndex: Bt.j,
            blobId: Bt.stepBlobId
          });
        }
      }
    }
    const Re = 128,
      Ne = new Array(Ce.length);
    let Ke = 0;
    const qe = Array.from({
      length: Math.min(Re, Ce.length)
    }, () => (async () => {
      for (; Ke < Ce.length;) {
        A();
        const at = Ke;
        Ke += 1;
        const Je = Ce[at];
        Ne[at] = await i.getBlob(x, Je.blobId);
      }
    })());
    await Promise.all(qe), A();
    const je = new Map(),
      it = new Map();
    for (let at = 0; at < Ce.length; at++) {
      const Je = Ce[at],
        ht = Ne[at];
      if (Je.type === "user") je.set(Je.turnIndex, ht);else {
        let Ot = it.get(Je.turnIndex);
        Ot || (Ot = new Map(), it.set(Je.turnIndex, Ot)), Ot.set(Je.stepIndex, ht);
      }
    }
    const Ge = GS_({
        baseConversationHeaders: j,
        innerBlobRequests: Ce,
        innerBlobResults: Ne,
        stepServerBubbleIdCache: ye,
        conversationStepSerde: z
      }),
      Xe = [];
    let Be = h === void 0 || oe,
      dt;
    for (const at of ue) {
      A(), pe.shouldYield() && (await pe.yieldNow(), A());
      const Je = n.turns[at],
        ht = me.get(at);
      if (!ht) continue;
      const Ot = n.turnTimings?.[at],
        Tt = Ot?.durationMs !== void 0 ? Number(Ot.durationMs) : void 0,
        Wt = Ot?.timestampMs !== void 0 ? Number(Ot.timestampMs) : void 0;
      if (ht.turn.case !== "agentConversationTurn") {
        Be && Xe.push({
          kind: "unsupported",
          turnIdx: at,
          turnBlobId: Je,
          turnDurationMs: Tt !== void 0 && Tt > 0 ? Tt : void 0,
          turnTimestampMs: Wt !== void 0 && Number.isFinite(Wt) && Wt > 0 ? Wt : void 0,
          turnCase: ht.turn.case ?? "unknown"
        });
        continue;
      }
      const Ht = ht.turn.value;
      let Pt, Kt;
      if (Ht.userMessage && Ht.userMessage.length > 0) try {
        const tt = je.get(at);
        Pt = Y.deserialize(tt);
        const St = Pt.messageId?.trim() ?? "";
        Kt = St.length > 0 ? St : void 0;
      } catch (tt) {
        throw new Error(`[AgentResponseAdapter] Error deserializing user message: ${tt}`);
      }
      const gt = h !== void 0 && Kt !== void 0 && Kt === h;
      if (h !== void 0 && Be !== !0) if (gt) Be = !0;else continue;
      const st = Ht.requestId?.trim() || void 0;
      st && (dt = st), Xe.push({
        kind: "agent",
        turnIdx: at,
        agentTurn: Ht,
        turnBlobId: Je,
        turnDurationMs: Tt !== void 0 && Tt > 0 ? Tt : void 0,
        turnTimestampMs: Wt !== void 0 && Number.isFinite(Wt) && Wt > 0 ? Wt : void 0,
        userMessage: Pt,
        userMessageId: Kt,
        isKickoffTurn: gt,
        turnRequestId: st
      });
    }
    if (h === void 0 && j.length > 0) {
      const at = new Set();
      for (const Je of Xe) Je.kind === "agent" && Je.userMessageId !== void 0 && at.add(Je.userMessageId);
      if (at.size > 0) {
        const Je = new Set();
        for (const ht of j) (ht.serverBubbleId === void 0 || ht.serverBubbleId.length === 0) && at.has(ht.bubbleId) && Je.add(ht.bubbleId);
        Je.size > 0 && (j = j.filter(ht => !Je.has(ht.bubbleId)));
      }
    }
    const et = await Promise.all(Xe.map(async at => {
        if (A(), at.kind === "unsupported") {
          const In = await PS_(at.turnBlobId, at.turnCase),
            Nn = new Map();
          return D.has(In) || (o.warn("composer", "Rendering fallback bubble for unsupported conversation turn during conversation state hydration", {
            turnIndex: at.turnIdx,
            turnCase: at.turnCase
          }), Nn.set(In, LS_({
            turnCase: at.turnCase,
            serverBubbleId: In,
            shouldSetServerBubbleId: f
          }))), {
            plan: {
              includeUserMessage: !1,
              stepServerBubbleIds: [In],
              backgroundDispatchByStepServerBubbleId: new Map(),
              turnDurationMs: at.turnDurationMs,
              turnTimestampMs: at.turnTimestampMs
            },
            newBubbles: Nn,
            placeholderEntries: []
          };
        }
        const {
            turnIdx: Je,
            agentTurn: ht,
            turnBlobId: Ot,
            turnDurationMs: Tt,
            turnTimestampMs: Wt,
            userMessage: Ht,
            userMessageId: Pt,
            isKickoffTurn: Kt,
            turnRequestId: gt
          } = at,
          st = Ht !== void 0 && !MS_(Ht) && !(h !== void 0 && Kt && G);
        let tt;
        st && (tt = Pt ?? (await RS_(Ot)));
        const St = ht.routedModelDisplayName?.trim() ?? "",
          kt = St.length > 0 ? St : void 0,
          bt = new Map(),
          Bt = [],
          Xt = B1h(vdu({
            humanStartedAtMs: Ht === void 0 ? void 0 : dit({
              kind: "user",
              userMessage: Ht
            }).startedAtMs,
            recordedEndMs: Wt,
            recordedDurationMs: Tt
          }));
        let tn;
        if (st && tt !== void 0) {
          const In = Yqt(w, Ht),
            Nn = D.get(tt) ?? F.get(tt);
          Nn !== void 0 ? tn = (async () => {
            const Ln = XJi(Ht.simulatedMessageMetadata),
              Ni = Ht.selectedContext?.selectedImages ?? [],
              Hi = Nn.isOptimistic === !0 && Ni.length > 0 ? await Xqt(x, new Ste({
                selectedImages: Ni
              }), i, o) : {},
              Qn = Nn.slackThreadContext ?? (await P1h(x, Ht, i)),
              Bn = Ht?.triggeringUserInfo,
              Ti = {
                ...Nn,
                ...Hi,
                triggeringUserInfo: Bn,
                senderAttributionLabel: Bn !== void 0 ? e.resolveMessageSenderLabel?.(Bn) : void 0,
                sentByAgentId: Ht.sentByAgentId || void 0,
                sender: Ht.sender,
                sentByVoiceCall: Ht.sentByVoiceCall || void 0,
                replyTo: Ht.replyTo || void 0,
                conversationTurnIndex: Je,
                requestId: Nn.requestId || gt || "",
                serverBubbleId: f ? tt : void 0,
                isOptimistic: Ht.messageId.trim().length > 0 ? !1 : Nn.isOptimistic,
                text: Ht.text.trim().length > 0 || Nn.text.trim().length === 0 ? Ht.text : Nn.text,
                richText: Ht.richText ? MCt(Ht.richText) : void 0,
                isSimulatedMsg: Ht.isSimulatedMsg,
                simulatedMsgReason: Ht.simulatedMsgReason,
                ...(Ln !== void 0 && {
                  simulatedMessageMetadata: Ln
                }),
                ...(Qn !== void 0 && {
                  slackThreadContext: Qn
                }),
                ...(kt !== void 0 && {
                  routedModelLabel: kt
                }),
                ...(Ht.conversationStateBlobId.length > 0 && {
                  conversationStateBlobIdHex: av(Ht.conversationStateBlobId)
                }),
                eventNotification: In
              },
              cr = Kqt(Ti, dit({
                kind: "user",
                userMessage: Ht
              }));
            if (Object.keys(Hi).length > 0) {
              const _r = await s.getContextObjectFromPopulatedConversationMessage(cr, Ht.selectedContext);
              cr.context = {
                ..._r,
                ...Nn.context,
                selectedImages: _r.selectedImages
              };
            }
            bt.set(tt, cr);
          })() : tn = (async () => {
            const Ln = await O1h({
              context: x,
              userMessage: Ht,
              userServerBubbleId: tt,
              shouldSetServerBubbleId: f,
              bubbleIdOverride: Pt ?? (Kt && h !== void 0 ? h : void 0),
              createdAt: O.get(tt) ?? Xt,
              eventNotification: In,
              blobStore: i,
              structuredLogService: o,
              selectedContextService: s,
              conversationTurnIndex: Je,
              requestId: gt,
              resolveMessageSenderLabel: e.resolveMessageSenderLabel
            });
            kt !== void 0 && (Ln.routedModelLabel = kt), bt.set(tt, Ln);
          })();
        }
        tn?.catch(() => {});
        const ln = [],
          an = [],
          pn = it.get(Je) ?? new Map();
        for (let In = 0; In < ht.steps.length; In++) {
          pe.shouldYield() && (await pe.yieldNow(), A());
          const Nn = `${Je}:${In}`,
            Ln = ye.get(Nn);
          an[In] = Ln;
          const Ni = D.get(Ln),
            Hi = pn.get(In),
            Qn = Ni?.isPlaceholder === !0 && Hi !== void 0;
          if (Ni !== void 0 && !Qn) {
            v && Ni.isPlaceholder && Bt.push({
              bubbleId: Ni.bubbleId,
              blobId: ht.steps[In],
              stepServerBubbleId: Ln
            }), ln.push(Ln);
            continue;
          }
          if (bt.has(Ln)) {
            ln.push(Ln);
            continue;
          }
          if (!Hi) {
            if (!v && !ke.has(Je)) throw new Error(`[populateConversationFromState] Missing step blob for turn ${Je} step ${In}`);
            const Ti = zn(),
              cr = O.get(Ln) ?? Xt,
              _r = L.get(Ln),
              Qr = {
                ...Ef(),
                type: kr.AI,
                text: "",
                bubbleId: Ti,
                serverBubbleId: f ? Ln : void 0,
                isPlaceholder: !0,
                createdAt: cr ?? "",
                startedAtMs: _r?.startedAtMs,
                completedAtMs: _r?.completedAtMs
              };
            Bt.push({
              bubbleId: Ti,
              blobId: ht.steps[In],
              stepServerBubbleId: Ln
            }), bt.set(Ln, Qr), ln.push(Ln);
            continue;
          }
          let Bn;
          try {
            const Ti = z.deserialize(Hi);
            Bn = await Ner({
              step: Ti,
              stepServerBubbleId: Ln,
              shouldSetServerBubbleId: f,
              instantiationService: r,
              structuredLogService: o,
              conversationParentAgentId: E
            });
          } catch (Ti) {
            o.warn("composer", "Failed to hydrate conversation step during conversation state hydration; returning error tool bubble", {
              turnIndex: Je,
              stepIndex: In,
              stepServerBubbleId: Ln,
              error: Ti instanceof Error ? Ti.message : String(Ti)
            }), Bn = Oer({
              stepServerBubbleId: Ln,
              shouldSetServerBubbleId: f,
              error: Ti,
              subject: {
                kind: "step"
              }
            });
          }
          Bn !== void 0 && (Bn = Zqt(Bn, O.get(Ln) ?? Xt), Qn && Ni !== void 0 && (Bn = {
            ...Bn,
            bubbleId: Ni.bubbleId
          }), bt.set(Ln, Bn), ln.push(Ln));
        }
        return tn && (await tn), {
          keyFacts: {
            turnIndex: Je,
            userMessageId: Pt,
            userServerBubbleId: tt,
            stepServerBubbleIds: an,
            recordedToolCallIds: new Map((ht.subagentDispatchSteps ?? []).filter(In => In.toolCallId.length > 0).map(In => [In.stepIndex, In.toolCallId]))
          },
          plan: {
            includeUserMessage: st,
            userServerBubbleId: tt,
            stepServerBubbleIds: ln,
            backgroundDispatchByStepServerBubbleId: IS_(ht.subagentDispatchSteps ?? [], ln),
            turnDurationMs: Tt,
            turnTimestampMs: Wt,
            turnClockCreatedAt: Xt,
            ...(kt !== void 0 ? {
              routedModelLabel: kt
            } : {})
          },
          newBubbles: bt,
          placeholderEntries: Bt
        };
      })),
      Qe = [];
    for (const at of et) {
      at.keyFacts !== void 0 && Qe.push(at.keyFacts);
      for (const [Je, ht] of at.newBubbles) Z.set(Je, ht);
      for (const Je of at.placeholderEntries) X.set(Je.bubbleId, {
        blobId: Je.blobId,
        stepServerBubbleId: Je.stepServerBubbleId
      });
      K.push(at.plan);
    }
    const lt = {
        ...B
      },
      xe = j.map(at => {
        const Je = lt[at.bubbleId],
          ht = Je?.serverBubbleId ?? at.serverBubbleId,
          Ot = ht === void 0 ? void 0 : Ge.get(ht);
        if (Je === void 0) return Ot === void 0 || at.startedAtMs !== void 0 || at.createdAt === Ot ? at : {
          ...at,
          createdAt: Ot
        };
        const Tt = Zqt(Je, Ot);
        return Tt !== Je && (lt[Je.bubbleId] = Tt), at.createdAt === Tt.createdAt ? at : {
          ...at,
          createdAt: Tt.createdAt
        };
      }),
      rt = new Map(xe.map((at, Je) => [at.bubbleId, Je])),
      Ue = at => {
        const Je = rt.get(at.bubbleId);
        if (Je !== void 0) {
          xe[Je] = at;
          return;
        }
        rt.set(at.bubbleId, xe.length), xe.push(at);
      };
    for (const at of K) {
      pe.shouldYield() && (await pe.yieldNow(), A());
      const Je = at.turnClockCreatedAt ?? B1h(vdu({
          recordedEndMs: at.turnTimestampMs,
          recordedDurationMs: at.turnDurationMs
        })),
        ht = Tt => !Tt.createdAt && Je !== void 0 ? {
          ...Tt,
          createdAt: Je
        } : Tt;
      if (at.includeUserMessage && at.userServerBubbleId !== void 0) {
        const Tt = at.userServerBubbleId,
          Wt = D.get(Tt) ?? F.get(Tt),
          Pt = Z.get(Tt) ?? Wt;
        if (Pt) {
          const Kt = ht(f ? $S_(Pt, Tt) : Pt);
          lt[Kt.bubbleId] = Kt;
          const gt = jE(Kt);
          f || (gt.serverBubbleId = void 0), Ue(gt);
        }
      }
      for (const Tt of at.stepServerBubbleIds) {
        const Wt = Z.get(Tt) ?? D.get(Tt);
        if (!Wt) throw new Error(`[populateConversationFromState] Missing bubble for serverBubbleId ${Tt}`);
        const Ht = Zqt(ht(Wt), O.get(Tt));
        lt[Ht.bubbleId] = Ht;
        const Pt = jE(Ht),
          Kt = Ht.isPlaceholder === !0 ? at.backgroundDispatchByStepServerBubbleId.get(Tt) : void 0;
        Kt !== void 0 && (Pt.grouping = xS_(Pt.grouping, Kt, ES_(n.subagentRunsByParentToolCallId, Kt.toolCallId))), f || (Pt.serverBubbleId = void 0), Ue(Pt);
      }
      const Ot = at.stepServerBubbleIds[at.stepServerBubbleIds.length - 1];
      if ((at.turnDurationMs !== void 0 || at.turnTimestampMs !== void 0 || at.routedModelLabel !== void 0) && Ot) {
        const Tt = Z.get(Ot) ?? D.get(Ot);
        if (Tt) {
          const Wt = O.get(Ot),
            Ht = lt[Tt.bubbleId] ?? Tt,
            Kt = {
              ...Zqt(Ht, Wt ?? (at.turnTimestampMs === void 0 ? void 0 : new Date(at.turnTimestampMs).toISOString())),
              ...(at.turnDurationMs !== void 0 ? {
                stepDurationMs: at.turnDurationMs,
                turnDurationMs: at.turnDurationMs
              } : {}),
              ...(at.routedModelLabel !== void 0 ? {
                routedModelLabel: at.routedModelLabel
              } : {})
            };
          lt[Tt.bubbleId] = Kt;
          const gt = rt.get(Tt.bubbleId) ?? -1;
          if (gt !== -1) {
            const st = jE(Kt);
            f || (st.serverBubbleId = void 0), xe[gt] = st;
          }
        }
      }
    }
    if (ne.length < ee.length) {
      const at = ce === ee[ee.length - 1];
      yS_({
        existingConversationMap: p,
        existingConversationHeaders: g,
        finalConversationMap: lt,
        finalConversationHeaders: xe,
        rebuiltThroughNewestTurn: at
      });
    }
    QTo({
      conversationMap: lt,
      conversationHeaders: xe
    }), tEo({
      conversationMap: lt,
      conversationHeaders: xe,
      subagentRunsByParentToolCallId: n.subagentRunsByParentToolCallId
    });
    const mt = await M;
    return {
      conversationMap: lt,
      conversationHeaders: xe,
      todos: mt,
      latestAgentTurnRequestId: dt,
      turns: Qe,
      resolvePlaceholder: HS_({
        placeholderMeta: X,
        finalConversationMap: lt,
        finalConversationHeaders: xe,
        blobStore: i,
        context: x,
        conversationStepSerde: z,
        shouldSetServerBubbleId: f,
        getSubagentRunsByParentToolCallId: AS_(e.latestSubagentRunsByParentToolCallId, n.subagentRunsByParentToolCallId),
        instantiationService: r,
        structuredLogService: o,
        conversationParentAgentId: E
      })
    };
  } finally {}
}
async function Ner(e) {
  const t = await WS_(e);
  return t === void 0 ? void 0 : Kqt(t, dit({
    kind: "step",
    step: e.step
  }));
}
async function WS_(e) {
  const {
    step: t,
    stepServerBubbleId: n,
    shouldSetServerBubbleId: i,
    instantiationService: r,
    structuredLogService: s,
    conversationParentAgentId: o
  } = e;
  switch (t.message.case) {
    case "assistantMessage":
      {
        const a = t.message.value;
        return {
          ...Ef(),
          type: kr.AI,
          text: a.text,
          bubbleId: zn(),
          serverBubbleId: i ? n : void 0,
          createdAt: ""
        };
      }
    case "thinkingMessage":
      {
        const a = t.message.value,
          c = {
            ...Ef(),
            type: kr.AI,
            text: "",
            bubbleId: zn(),
            serverBubbleId: i ? n : void 0,
            createdAt: "",
            capabilityType: fs.THINKING,
            thinking: new ftt({
              text: a.text,
              isLastThinkingChunk: !0
            })
          };
        return a.durationMs > 0 && (c.thinkingDurationMs = a.durationMs), c;
      }
    case "toolCall":
      {
        const a = t.message.value,
          c = a.toolCallId?.trim() || zn();
        try {
          const l = await jS_(c, a, r, o);
          if (l) return {
            ...l,
            serverBubbleId: i ? n : void 0
          };
          {
            const u = a.tool.case ?? "unknown";
            return u === "truncatedToolCall" ? {
              ...Ef(),
              type: kr.AI,
              text: "",
              bubbleId: zn(),
              serverBubbleId: i ? n : void 0,
              isPlaceholder: !1,
              createdAt: ""
            } : (s.warn("composer", "Rendering fallback bubble for unsupported tool call during conversation state hydration", {
              toolCase: u
            }), Oer({
              toolCallId: c,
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
        } catch (l) {
          return s.warn("composer", "Failed to hydrate tool call during conversation state hydration; returning error tool bubble", {
            toolCase: a.tool.case ?? "unknown",
            error: l instanceof Error ? l.message : String(l)
          }), Oer({
            toolCallId: c,
            toolCall: a,
            stepServerBubbleId: n,
            shouldSetServerBubbleId: i,
            error: l
          });
        }
      }
    default:
      return;
  }
}
function Oer(e) {
  const {
      stepServerBubbleId: t,
      shouldSetServerBubbleId: n,
      error: i
    } = e,
    r = e.toolCall ?? new ng(),
    s = e.toolCallId ?? zn(),
    {
      toolName: o,
      clientVisibleErrorMessage: a,
      modelVisibleErrorMessage: c
    } = NZg({
      subject: e.subject ?? {
        kind: "toolCall",
        toolCase: r.tool.case ?? "unknown"
      },
      error: i
    });
  let l = "{}";
  try {
    l = JSON.stringify(r.tool.value?.args ?? {});
  } catch {}
  const u = {
    toolCallId: s,
    toolIndex: 0,
    modelCallId: s,
    status: "error",
    name: o,
    rawArgs: l,
    tool: ct.UNSPECIFIED,
    error: new loe({
      clientVisibleErrorMessage: a,
      modelVisibleErrorMessage: c
    }),
    toolCall: r
  };
  return {
    ...Ef(),
    codeBlocks: [],
    type: kr.AI,
    text: "",
    bubbleId: zn(),
    serverBubbleId: n ? t : void 0,
    capabilityType: fs.TOOL_FORMER,
    toolFormerData: u,
    createdAt: ""
  };
}
function F1h(e) {
  if (e?.tool.case !== "sendMessageToolCall") return;
  const t = e.tool.value.result?.result;
  if (t?.case !== "success") return;
  const n = Number(t.value.timestamp);
  if (!Number.isSafeInteger(n) || n <= 0) return;
  const i = new Date(n);
  return Number.isNaN(i.getTime()) ? void 0 : i.toISOString();
}
function B1h(e) {
  return e === void 0 ? void 0 : new Date(e).toISOString();
}
function GS_(e) {
  const t = new Set(e.baseConversationHeaders.flatMap(i => i.serverBubbleId === void 0 ? [] : [i.serverBubbleId])),
    n = new Map();
  for (let i = 0; i < e.innerBlobRequests.length; i++) {
    const r = e.innerBlobRequests[i];
    if (r.type !== "step" || r.stepIndex === void 0) continue;
    const s = e.stepServerBubbleIdCache.get(`${r.turnIndex}:${r.stepIndex}`);
    if (!(s === void 0 || !t.has(s))) try {
      const o = e.conversationStepSerde.deserialize(e.innerBlobResults[i]);
      if (o.message.case !== "toolCall") continue;
      const a = F1h(o.message.value);
      a !== void 0 && n.set(s, a);
    } catch {}
  }
  return n;
}
function Zqt(e, t) {
  if (e.startedAtMs !== void 0) return e;
  const n = F1h(e.toolFormerData?.toolCall) ?? t;
  return n === void 0 || e.createdAt === n ? e : {
    ...e,
    createdAt: n
  };
}