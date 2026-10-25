Wsn._LEGACY_ROW_HEIGHT_KV_PREFIX = "composerVirtualRowHeights:", Wsn.registeredActions = [], Wsn = Ae([z2(0, yi), z2(1, kr), z2(2, ia), z2(3, _n), z2(4, iMe), z2(5, Xb), z2(6, xG), z2(7, jO), z2(8, bb), z2(9, KS), z2(10, sr), z2(11, cs), z2(12, Ezt), z2(13, lat), z2(14, bTt), z2(15, pds), z2(16, Om), z2(17, ob), z2(18, $r), z2(19, _n), z2(20, ia), z2(21, Vr), z2(22, yd), z2(23, JB), z2(24, Pr), z2(25, aAn), z2(26, ts), z2(27, fi), z2(28, clt), z2(29, SY), z2(30, Mh), z2(31, KB), z2(32, Ni), z2(33, ES)], Wsn), Cn(no, Wsn, 0, 1), gFi(), hIt(), rPn(), MRt(), iS(), Tie(), E(), Ef(), D1(), Ve(), Sn(), ao(), wr(), Xi(), Ja(), sVe(), If(), Bh(), E(), dV(), TP(), uie(), TE(), _a(), Ef(), ds(), ym(), Su(), zo(), _i(), D1(), Ng(), A2(), Su(), I$(), FNd(), Dtt(), Ote(), fW(), r6e(), Gd(), ju(), qu(), cG(), E(), Lu();
function UrI(t) {
  switch (t) {
    case "success":
      return {
        toolStatus: "completed",
        additionalStatus: "success"
      };
    case "error":
      return {
        toolStatus: "error",
        additionalStatus: "error"
      };
    case "aborted":
      return {
        toolStatus: "cancelled",
        additionalStatus: "cancelled"
      };
    default:
      return t;
  }
}
function jrI(t) {
  const e = t.composerDataService.getToolFormer(t.composerDataHandle);
  if (e) for (const n of t.completions) {
    if (n.kind !== "shell" || n.reason === "task_progress" || n.toolCallId === void 0) continue;
    const i = e.getBubbleIdByToolCallId(n.toolCallId);
    if (!i) continue;
    const s = t.composerDataService.getComposerBubbleUntracked(t.composerDataHandle, i)?.toolFormerData;
    if (s?.tool !== St.RUN_TERMINAL_COMMAND_V2 || !(s.status === "loading" && s.additionalData?.backgrounded === !0 || s.result?.isRunningInBackground === !0)) continue;
    const {
      toolStatus: o,
      additionalStatus: a
    } = UrI(n.status);
    t.composerDataService.updateComposerBubbleSetStore(t.composerDataHandle, i, l => {
      l("toolFormerData", "status", o), l("toolFormerData", "additionalData", c => ({
        ...(c ?? {}),
        status: a
      })), l("toolFormerData", "result", c => c === void 0 ? c : new Nte({
        ...c,
        isRunningInBackground: !1
      }));
    });
  }
}
ZPe(), uKt(), E(), Ve(), wr(), lTe(), ao(), zd(), Bh(), EDf();
var FGc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._rebuild = t, this._localProvider = e, this._workspaceCollectionService = n, this._workspaceMetadataService = i, this._environmentService = r, this._workspaceContextService = s, this._workspaceRef = this._register(new ei()), this._state = {
      kind: "ready",
      provider: this._localProvider,
      authority: void 0,
      isCrossWorkbench: !1
    };
  }
  get state() {
    return this._state;
  }
  refresh(t) {
    const e = TDf({
        composerWorkspaceIdentifier: t?.workspaceIdentifier,
        workspaceMetadataService: this._workspaceMetadataService,
        workbenchEnvironmentService: this._environmentService
      }),
      n = this._resolveProvider(t?.workspaceIdentifier);
    this._state = n === void 0 ? {
      kind: "pendingWorkspace"
    } : {
      kind: "ready",
      provider: n,
      authority: e,
      isCrossWorkbench: n !== this._localProvider
    };
  }
  _resolveProvider(t) {
    if (!this._environmentService.isGlass || t === void 0 || t.id === this._workspaceContextService.getWorkspace().id) return this._releaseWorkspaceRef(), this._localProvider;
    const e = this._workspaceRef.value;
    if (e !== void 0 && this._workspaceRefId === t.id) return e.object.instantiationService.invokeFunction(n => n.get(Vbe));
    this._pendingResolveWorkspaceId !== t.id && this._ensureWorkspaceRef(t);
  }
  _releaseWorkspaceRef() {
    this._workspaceRef.clear(), this._workspaceRefId = void 0, this._pendingResolveWorkspaceId = void 0;
  }
  _ensureWorkspaceRef(t) {
    if (this._pendingResolveWorkspaceId === t.id) return;
    this._releaseWorkspaceRef();
    const e = t.id;
    this._pendingResolveWorkspaceId = e, this._workspaceCollectionService.createWorkspaceReference(t, Oc.AgentExec).then(n => {
      if (this._store.isDisposed || this._pendingResolveWorkspaceId !== e) {
        n.dispose();
        return;
      }
      this._workspaceRef.value = n, this._workspaceRefId = e, this._pendingResolveWorkspaceId = void 0, this._rebuild();
    }).catch(() => {
      this._pendingResolveWorkspaceId === e && (this._pendingResolveWorkspaceId = void 0, this._rebuild());
    });
  }
};
FGc = Ae([F(1, Vbe), F(2, i0), F(3, tg), F(4, cs), F(5, kr)], FGc), Xn(), bi(), qt(), Ve(), Yi(), Sn(), Un(), kt(), Ja(), jm(), lve(), Zw(), g_(), wr(), bs(), ta(), Ep(), fs(), Gs(), dPn(), RYt(), Cxi(), Bbe(), Iie(), sVe(), S_(), xRi(), q1l(), cSl(), lTe(), E(), Eo(), eZl();
var GAb = /^[0-9a-fA-F]{4,64}$/,
  $rI = "origin/main",
  qAb = "git -c diff.autoRefreshIndex=false diff --no-color --ignore-space-change";
function zAb(t) {
  if (t.startsWith("-") || t.includes("..")) return;
  const e = zFi("git merge-base", [t, "HEAD"]),
    n = zFi(qAb, [t]);
  return e !== void 0 && n !== void 0 ? {
    mergeBase: e,
    diff: n
  } : void 0;
}
var HrI = Pd(zAb($rI));
function WrI(t) {
  const e = t === void 0 ? void 0 : zAb(t);
  return e !== void 0 ? {
    ...e,
    refusedSymbolicRef: !1
  } : {
    ...HrI,
    refusedSymbolicRef: t !== void 0
  };
}
function GrI(t) {
  return GAb.test(t) ? `${qAb} ${t}` : void 0;
}
function qrI(t) {
  if (GAb.test(t)) return {
    message: `git log --format=%B -n 1 ${t}`,
    show: `git show --no-color --ignore-space-change ${t}`
  };
}
xKt(), Ype(), id(), pPn(), MO(), IRi(), D4e(), Hwl(), jc(), DV(), rp(), Nze(), RJ(), fT(), xw(), If(), hle(), IM(), BRi(), Bh(), I2f(), BKl(), VFl(), k6l(), E(), _a(), fW();
function zrI(t) {
  return {
    bubble: {
      bubbleId: rSd(t.composerId),
      text: vn1(),
      isSimulatedMsg: !0
    },
    selectedContext: new Xse()
  };
}
var VrI = 5;
function KrI(t) {
  const e = t.maxEntries ?? VrI,
    n = zrI({
      composerId: t.composerId
    });
  if (e <= 1) return [n];
  const i = t.unconfirmedPrepends.slice(-(e - 1));
  return [n, ...i];
}
function YrI(t) {
  return t === tI;
}
function XrI(t) {
  const e = t.baseReminder?.trim(),
    n = e !== void 0 && e.length > 0 ? t.baseReminder : void 0;
  return !YrI(t.subagentTypeName) || t.isResume ? n : n === void 0 ? pLo : `${pLo}

${n}`;
}
LKt(), bzt(), ads(), Wgl(), E(), TE(), Su(), ju(), RYt(), iAt();
async function QrI(t, e) {
  const {
    bubble: n,
    blobStore: i
  } = e;
  if (KMe(n.conversationState) || !ZrI(e.conversationHeaders, n.bubbleId) || !G2i(e.conversationState)) return {
    kind: "resolved",
    source: "bubble",
    conversationState: n.conversationState
  };
  if (n.conversationStateBlobIdHex !== void 0 && n.conversationStateBlobIdHex.length > 0) {
    const o = await VAb(t, i, oie(n.conversationStateBlobIdHex));
    return o === void 0 ? {
      kind: "missing",
      reason: "snapshot_unreadable"
    } : {
      kind: "resolved",
      source: "stamped_snapshot",
      conversationState: o
    };
  }
  const r = new Set([n.bubbleId, n.serverBubbleId].filter(o => o !== void 0 && o.length > 0)),
    s = e.conversationState.turns ?? [];
  for (let o = s.length - 1; o >= 0; o -= 1) {
    const a = await JrI(t, i, s[o]);
    if (a === void 0 || !r.has(a.messageId)) continue;
    if (a.conversationStateBlobId.length === 0) return {
      kind: "missing",
      reason: "no_snapshot_for_message"
    };
    const l = await VAb(t, i, a.conversationStateBlobId);
    return l === void 0 ? {
      kind: "missing",
      reason: "snapshot_unreadable"
    } : {
      kind: "resolved",
      source: "transcript_walk",
      conversationState: l
    };
  }
  return {
    kind: "missing",
    reason: "no_snapshot_for_message"
  };
}
function ZrI(t, e) {
  for (const n of t) {
    if (n.bubbleId === e) return !1;
    if (n.type === qr.HUMAN || n.type === qr.AI) return !0;
  }
  return !1;
}
async function BGc(t, e, n) {
  try {
    return await e.getBlob(t, n);
  } catch {
    return;
  }
}
async function VAb(t, e, n) {
  const i = await BGc(t, e, n);
  if (i !== void 0) try {
    return mg.fromBinary(i);
  } catch {
    return;
  }
}
async function JrI(t, e, n) {
  const i = await BGc(t, e, n);
  if (i !== void 0) try {
    const r = vW.fromBinary(i);
    if (r.turn.case !== "agentConversationTurn" || r.turn.value.userMessage.length === 0) return;
    const s = await BGc(t, e, r.turn.value.userMessage);
    return s === void 0 ? void 0 : Qk.fromBinary(s);
  } catch {
    return;
  }
}
flt(), xv(), $Xt(), gL(), kc(), wu(), er(), S$(), W2i(), cPn(), jss(), VTt(), E(), _a(), ju(), _a();
function esI({
  existing: t,
  parentConversationState: e,
  parentAgentId: n,
  parentWorkspaceIdentifier: i,
  name: r,
  subagentTypeName: s
}) {
  const o = e.clone(),
    a = gn1(o),
    l = t.conversationState.turns;
  l.length > 0 && (o.turns = [...o.turns, ...l]);
  const c = t.subagentInfo?.parentComposerId?.trim() || n,
    u = n !== c ? n : t.subagentInfo?.forkedFromComposerId;
  return {
    ...t,
    name: r,
    lastUpdatedAt: Date.now(),
    workspaceIdentifier: i,
    conversationState: o,
    todos: [],
    unifiedMode: "agent",
    subagentInfo: {
      subagentType: Qse.UNSPECIFIED,
      additionalData: {},
      parentComposerId: c,
      ...(u ? {
        forkedFromComposerId: u
      } : {}),
      conversationLengthAtSpawn: 0,
      sideChatSeedTurnCount: a,
      subagentTypeName: s
    }
  };
}
fIt(), gv(), Ss(), j1(), kie(), pRn(), Rs(), cMe(), ao(), qf(), sh(), x$(), Qhs(), jEt(), E();
function KAb(t) {
  return t.replace(/\.(md|mcp|cursor-command|txt)$/i, "").replace(/.*\//, "");
}
function YAb(t) {
  const e = t.trim();
  if (!e) return {
    positional: [],
    raw: ""
  };
  const n = [];
  let i = "",
    r = !1,
    s = !1,
    o = !1;
  for (let a = 0; a < e.length; a++) {
    const l = e[a];
    if (o) {
      i += l, o = !1;
      continue;
    }
    if (l === "\\" && (r || s)) {
      const c = e[a + 1];
      if (r && (c === '"' || c === "\\") || s && (c === "'" || c === "\\")) {
        o = !0;
        continue;
      }
      i += l;
      continue;
    }
    if (l === '"' && !s) {
      r = !r;
      continue;
    }
    if (l === "'" && !r) {
      s = !s;
      continue;
    }
    if (l === " " && !r && !s) {
      i && (n.push(i), i = "");
      continue;
    }
    i += l;
  }
  return i && n.push(i), {
    positional: n,
    raw: e
  };
}
function tsI(t, e, n, i) {
  const r = KAb(n),
    o = (u => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))(r),
    a = [],
    l = new RegExp(`(^|[\\s])\\/${o}(?:[ \\t]+([^\\n]+)|(?=$|[\\s]))`, "g");
  let c = null;
  for (; (c = l.exec(t)) !== null;) {
    const u = c.index + c[1].length,
      d = c[2]?.trim();
    if (d) {
      const h = YAb(d);
      (h.raw || h.positional.length > 0) && a.push({
        args: h,
        index: u
      });
    } else a.push({
      args: {
        positional: [],
        raw: ""
      },
      index: u
    });
  }
  if (a.sort((u, d) => u.index - d.index), i && i.length > 0) {
    const d = i.filter(h => h.filename === n).findIndex(h => h.uuid === e);
    if (d >= 0 && d < a.length) {
      const h = a[d].args;
      return h.raw || h.positional.length > 0 ? h : void 0;
    }
  }
  if (a.length > 0) {
    const u = a[0].args;
    return u.raw || u.positional.length > 0 ? u : void 0;
  }
}
function XAb(t, e, n) {
  if (e < 0 || e >= t.length || t[e] !== "/" || t.slice(e + 1, e + 1 + n.length) !== n) return;
  let r = e + 1 + n.length;
  for (; r < t.length && (t[r] === " " || t[r] === "	");) r++;
  if (r >= t.length) return;
  const s = t.indexOf(`
`, r),
    a = (s === -1 ? t.slice(r) : t.slice(r, s)).trim();
  if (!a) return;
  const l = YAb(a);
  return l.raw || l.positional.length > 0 ? l : void 0;
}
function UGc(t, e) {
  let n = t,
    i = !1;
  n.includes("$ARGUMENTS") && (i = !0, e.raw ? n = n.replace(/\$ARGUMENTS/g, e.raw) : n = n.replace(/\$ARGUMENTS/g, ""));
  const r = /(?<!\w)\$(\d{1,2})\b/g;
  return r.test(n) && (i = !0, r.lastIndex = 0, n = n.replace(r, (s, o) => {
    const a = parseInt(o, 10);
    return a > 0 && a <= e.positional.length ? e.positional[a - 1] : "";
  })), {
    result: n,
    hadPlaceholders: i
  };
}
C$(), E(), kt();
var QAb = Qn("subscriptionNotificationWakeupService");
Vg(), Hl(), rPn(), hIt(), iS(), E(), Xn(), Ve(), Gl(), Da(), ta(), ds(), wPe(), U4(), yD(), Pm(), Un(), wr(), yPe(), Xi(), y_(), Egs(), WEt(), JEt(), eTe(), Hl(), iS(), UFf(), Tie(), EFf(), JCe(), I2n(), Bze(), Fqe(), BB(), Llt(), ao(), ims(), cI();
var jGc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    super(), this.composerDataService = t, this.composerCodeBlockService = e, this.composerCheckpointService = n, this.inlineDiffService = i, this.composerFileService = r, this.diffChangeSourceRegistry = s, this.workspaceContextService = o, this.environmentService = a, this.commandService = l, this.textFileService = c, this.notebookEditorModelResolverService = u, this.textModelService = d, this.aiCodeEventTrackingService = h, this.diffDecorationVisibilityService = p, this.pendingApprovalRegistry = f, this.composerEventService = g, this.logService = _, this._composerLogService = b, this._pendingFileChangesByKey = new Map(), this._pendingWaitStartedByKey = new Set(), this._heldGlassLspModelRefs = this._register(new ua()), this._nextHeldGlassLspModelRefId = 0;
  }
  async shouldHoldGlassLspModelReference() {
    if (!this.environmentService.isGlass) return !1;
    try {
      return (await this.commandService.executeCommand(N2i)) ?? !1;
    } catch {
      return !1;
    }
  }
  holdGlassLspModelReference(t) {
    const e = String(this._nextHeldGlassLspModelRefId++),
      n = new Pt();
    n.add(t), n.add($l(() => {
      this._heldGlassLspModelRefs.deleteAndDispose(e);
    }, P4f)), this._heldGlassLspModelRefs.set(e, n);
  }
  resolveIpynbNotebookModelReference(t) {
    return this.notebookEditorModelResolverService.resolve(t, Xfs);
  }
  async runBestEffortNotebookUiFollowUp(t, e, n) {
    try {
      await n();
    } catch (i) {
      this.logService.warn(`[composer] Failed to ${e} for notebook ${t.toString()}:`, i);
    }
  }
  async maybeHoldGlassLspTextModelReference(t) {
    if (!(await this.shouldHoldGlassLspModelReference())) return;
    const e = await this.textModelService.createModelReference(t);
    this.holdGlassLspModelReference(e);
  }
  async maybeHoldGlassLspNotebookModelReference(t) {
    if (!(await this.shouldHoldGlassLspModelReference())) return;
    const e = await this.resolveIpynbNotebookModelReference(t);
    this.holdGlassLspModelReference(e);
  }
  async handleFileChange(t, e) {
    return this._handleFileChangeImpl(t, e, !0);
  }
  makePendingKey(t, e) {
    return JSON.stringify([t, e]);
  }
  enqueuePendingChange(t, e) {
    const n = this.makePendingKey(t, e.metadata.toolCallId),
      r = [...(this._pendingFileChangesByKey.get(n) ?? []), e].slice(-10);
    this._pendingFileChangesByKey.set(n, r);
  }
  async drainPendingChanges(t, e) {
    const n = this.makePendingKey(t, e),
      i = this._pendingFileChangesByKey.get(n);
    if (this._pendingFileChangesByKey.delete(n), this._pendingWaitStartedByKey.delete(n), !(!i || i.length === 0)) for (const r of i) await this._handleFileChangeImpl(t, r, !1);
  }
  async _handleFileChangeImpl(t, e, n) {
    const i = await this.composerDataService.getComposerHandleById(t);
    if (!i) throw new Error(`[composer] Could not get composer handle for composerId: ${t}`);
    if (!this.composerDataService.getComposerData(i)) throw new Error("[composer] No composer found for file change");
    if (!e.metadata?.toolCallId) throw new Error("[composer] No toolCallId found for file change");
    const s = e.metadata.toolCallId,
      o = jps(this.composerDataService, i, s);
    if (!o) {
      if (!n) return;
      this.enqueuePendingChange(t, e);
      const g = this.makePendingKey(t, s);
      this._pendingWaitStartedByKey.has(g) || (this._pendingWaitStartedByKey.add(g), this.pendingApprovalRegistry.waitForBubbleCreation(t, s, 5e3).then(() => this.drainPendingChanges(t, s)).catch(_ => {
        this._pendingFileChangesByKey.delete(g), this._pendingWaitStartedByKey.delete(g);
      }));
      return;
    }
    const a = this.composerDataService.getComposerData(i);
    if (!a) throw new Error("[composer] Composer not found for file change");
    const l = o.rootBubbleId ?? o.bubbleId,
      c = r2n(e.path, this.workspaceContextService, a);
    if (!c) throw new Error(`[composer] Failed to resolve path: ${e.path}`);
    a.originalFileStates[c.toString()] === void 0 && (gRi(c, this.workspaceContextService) || this.composerDataService.updateComposerDataSetStore(i, g => g("originalFileStates", c.toString(), {
      content: e.before ?? "",
      firstEditBubbleId: l,
      isNewlyCreated: e.before === void 0,
      newlyCreatedFolders: []
    })));
    const u = {
      isNewlyCreated: e.before === void 0,
      forceModelContent: e.before !== void 0 ? C0(e.before) : []
    };
    await this.composerCheckpointService.updateLastCheckpointWithFileIfNotTracked(i, c, u);
    let d = a.subagentInfo?.parentComposerId;
    const h = new Set([a.composerId]);
    for (; d && !h.has(d);) {
      h.add(d);
      const g = await this.composerDataService.getComposerHandleById(d);
      if (!g) break;
      await this.composerCheckpointService.updateLastCheckpointWithFileIfNotTracked(g, c, u), d = this.composerDataService.getComposerData(g)?.subagentInfo?.parentComposerId;
    }
    if (e.after === void 0) {
      this._composerLogService.info("[composer] Handling file deletion");
      const g = this.composerCodeBlockService.getInlineDiff(i, c);
      g && this.inlineDiffService.remove(g.id), this.composerEventService.fireDidAiEditFile({
        composerId: t,
        path: c
      });
      return;
    }
    e.before === void 0 && this.composerDataService.updateComposerDataSetStore(i, g => g("newlyCreatedFiles", _ => [..._.filter(b => b.uri.toString() !== c.toString()), {
      uri: c
    }]));
    const p = e.after;
    await this.composerFileService.revertFile({
      uri: c,
      composerData: a,
      options: {
        soft: !1
      }
    }), c.path.endsWith(".ipynb") ? (await this.runBestEffortNotebookUiFollowUp(c, "hold Glass LSP notebook model reference", () => this.maybeHoldGlassLspNotebookModelReference(c)), await this.runBestEffortNotebookUiFollowUp(c, "update notebook inline diff decorations", () => this._handleNotebookFileChange(i, c, e.before, p, s))) : (await this.maybeHoldGlassLspTextModelReference(c), await this.handleRegularFileChangeWithInlineDiffs(i, c, e.before, p, e.metadata.toolCallId ?? "")), this.composerEventService.fireDidAiEditFile({
      composerId: t,
      path: c
    });
  }
  async handleRegularFileChangeWithInlineDiffs(t, e, n, i, r) {
    return this._handleRegularFileChange(t, e, n, i, r);
  }
  async _handleRegularFileChange(t, e, n, i, r) {
    if (hX(e) || nat(e.toString())) return;
    const s = this.diffDecorationVisibilityService.shouldHideInlineDiffs();
    s && this.aiCodeEventTrackingService.trackNoInlineDiffEvents({
      contentsBefore: n ?? "",
      contentsAfter: i,
      fileExtension: ZL(e.path).slice(1),
      composerId: t.data.composerId,
      composerRequestID: t.data.chatGenerationUUID ?? "",
      model: t.data.modelConfig?.modelName,
      isWorktree: !!t.data.gitWorktree,
      invocationID: t.data.latestChatGenerationUUID
    }).catch(a => this._composerLogService.error("[AiCodeTracking] Error tracking no-inline-diff events:", a));
    const o = await this.textModelService.createModelReference(e);
    try {
      const a = {
          composerId: t.data.composerId,
          codeblockId: r,
          toolCallId: r,
          composerGenerationID: t.data.chatGenerationUUID ?? ""
        },
        l = this.inlineDiffService.inlineDiffs.nonReactive().find(_ => _.uri.toString() === e.toString() && _.composerMetadata !== void 0);
      if (l) {
        const _ = this.inlineDiffService.getHandlerByDiffId(l.id);
        _.agentEditedTextLines = C0(i), _.toolCallId = r, this.inlineDiffService.updateComposerMetadata(_.id, a);
      }
      await this.textFileService.files.resolve(e, {
        reload: {
          async: !1
        },
        forceReadFromFile: !0
      });
      const c = l ?? this.inlineDiffService.inlineDiffs.nonReactive().find(_ => _.uri.toString() === e.toString() && _.composerMetadata !== void 0),
        u = xi(),
        d = C0(i).length,
        h = new md(1, d + 1),
        p = c ? c.originalTextLines.slice() : n !== void 0 ? C0(n) : [],
        f = C0(i);
      if (p.length === f.length && p.every((_, b) => _ === f[b])) {
        c && this.inlineDiffService.remove(c.id);
        return;
      }
      c || (await this.inlineDiffService.addDecorationsOnlyDiff({
        uri: e,
        generationUUID: u,
        currentRange: h,
        originalTextLines: p,
        newTextLines: f,
        prompt: "<composer-file-change-handler>",
        attachedToPromptBar: !1,
        source: wbe,
        createdAt: Date.now(),
        composerMetadata: a,
        hideDeletionViewZones: s,
        hideDecorations: s,
        toolCallId: r
      }));
    } finally {
      o.dispose();
    }
  }
  async _handleNotebookFileChange(t, e, n, i, r) {
    if (this.diffDecorationVisibilityService.shouldHideInlineDiffs() || n === void 0) return;
    let o;
    try {
      o = await this.resolveIpynbNotebookModelReference(e), await o.object.load({
        forceReadFromFile: !0
      });
      let a = null;
      const l = JSON.parse(i);
      n && (a = JSON.parse(n));
      const c = o.object.notebook,
        u = this._findChangedCell(a, l, c);
      if (u) {
        const {
            cellUri: d,
            cellId: h,
            originalContent: p,
            newContent: f,
            isNewlyCreatedCell: g
          } = u,
          _ = xi(),
          b = C0(f).length,
          y = new md(1, b + 1),
          S = this.inlineDiffService.inlineDiffs.nonReactive().find(I => I.uri.toString() === d.toString() && I.composerMetadata !== void 0),
          k = S ? S.originalTextLines.slice() : C0(p),
          w = S?.isNewlyCreatedCell === !0 || g,
          T = {
            composerId: t.data.composerId,
            toolCallId: r,
            composerGenerationID: t.data.chatGenerationUUID ?? ""
          };
        await this.inlineDiffService.addDecorationsOnlyDiff({
          uri: d,
          generationUUID: _,
          currentRange: y,
          originalTextLines: k,
          newTextLines: C0(f),
          prompt: "hi2",
          attachedToPromptBar: !1,
          hideDeletionViewZones: !1,
          source: wbe,
          createdAt: Date.now(),
          composerMetadata: T,
          cellId: h,
          isNewlyCreatedCell: w
        });
      }
    } finally {
      o?.dispose();
    }
  }
  _findChangedCell(t, e, n) {
    if (!t || !t.cells) {
      if (e.cells.length > 0) {
        const i = e.cells[0],
          r = n.cells[0];
        if (r) {
          const s = Array.isArray(i.source) ? i.source.join("") : i.source || "",
            o = r.metadata?.id;
          return {
            cellIndex: 0,
            cellUri: r.uri,
            cellId: o,
            originalContent: "",
            newContent: s,
            isNewlyCreatedCell: !0
          };
        }
      }
      return null;
    }
    if (e.cells.length === t.cells.length + 1) for (let i = 0; i < e.cells.length; i++) {
      const r = t.cells[i],
        s = e.cells[i];
      if (!r && s) {
        const o = n.cells[i];
        if (o) {
          const a = Array.isArray(s.source) ? s.source.join("") : s.source || "",
            l = o.metadata?.id;
          return {
            cellIndex: i,
            cellUri: o.uri,
            cellId: l,
            originalContent: "",
            newContent: a,
            isNewlyCreatedCell: !0
          };
        }
      }
      if (r && s) {
        const o = Array.isArray(r.source) ? r.source.join("") : r.source || "",
          a = Array.isArray(s.source) ? s.source.join("") : s.source || "";
        if (o !== a) {
          const l = n.cells[i];
          if (l) {
            const c = l.metadata?.id;
            return {
              cellIndex: i,
              cellUri: l.uri,
              cellId: c,
              originalContent: "",
              newContent: a,
              isNewlyCreatedCell: !0
            };
          }
        }
      }
    }
    if (e.cells.length === t.cells.length) for (let i = 0; i < e.cells.length; i++) {
      const r = t.cells[i],
        s = e.cells[i];
      if (r && s) {
        const o = Array.isArray(r.source) ? r.source.join("") : r.source || "",
          a = Array.isArray(s.source) ? s.source.join("") : s.source || "";
        if (o !== a) {
          const l = n.cells[i];
          if (l) {
            const c = l.metadata?.id;
            return {
              cellIndex: i,
              cellUri: l.uri,
              cellId: c,
              originalContent: o,
              newContent: a,
              isNewlyCreatedCell: !1
            };
          }
        }
      }
    }
    return null;
  }
};
jGc = Ae([F(0, no), F(1, Gbe), F(2, Slt), F(3, RO), F(4, xG), F(5, gX), F(6, kr), F(7, cs), F(8, sr), F(9, lv), F(10, nMe), F(11, zh), F(12, WPi), F(13, RCe), F(14, cYt), F(15, Xb), F(16, Ni), F(17, ES)], jGc), Cn(x2i, jGc, 1), Tie(), ME(), G_l(), sms(), hhs(), E(), _a(), Ef(), Ote(), Cy(), ds(), ym(), Ja(), wu(), er(), fIt(), Jy(), E(), Ve(), kt(), Un(), ds(), M0(), jm(), Gd(), qu(), Zw(), Eo(), bi(), id();
var hXs = Qn("debugServerService");
function $Gc(t) {
  return t === !0 ? "glass" : "classic";
}
var ZAb = "The extension host did not start in time.",
  nsI = `${ZAb}

Reload the window and try again. If this keeps happening, disable recently added extensions or others that may slow extension host startup.`,
  JAb = new am("anysphere.cursor-ndjson-ingest"),
  isI = "onCommand:cursor.ndjsonIngest.start",
  eRb = "The debug server did not start in time.",
  rsI = `${eRb}

Please check the [NDJSON port setting](command:workbench.action.openWorkspaceSettings?%5B%22ndjson.port%22%5D) and ensure:
- The port is not already in use by another service
- You have permission to use the port (try a port above 1024)`;
function pXs(t) {
  return {
    subkey: "debug_server_config",
    surface: t.surface,
    debugSessionId: t.sessionId ?? "none"
  };
}
var HGc = class extends at {
  constructor(t, e, n) {
    super(), this._commandService = t, this._extensionService = e, this._structuredLogService = n;
  }
  async getConfig(t, e) {
    const n = new Error("Debug server failed to start"),
      i = AbortSignal.any([AbortSignal.timeout(6e4), e].filter(Ym)),
      r = Date.now();
    let s, o;
    try {
      await n$e(this._extensionService.whenInstalledExtensionsRegistered().then(() => this._extensionService.activateById(JAb, {
        startup: !1,
        extensionId: JAb,
        activationEvent: isI
      })), "Debug server extension activation aborted", i);
    } catch (a) {
      if (IPo(a)) o = {
        failureStage: "extension_host_timeout",
        result: ZAb
      };else throw this._structuredLogService.error("composer", "Debug server extension activation failed", a instanceof Error ? a : new Error(String(a)), {
        ...pXs(t),
        failureStage: "extension_activation",
        durationMs: String(Date.now() - r)
      }), a;
    }
    if (o === void 0) {
      s = Date.now();
      try {
        o = await this._commandService.executeCommandWithAbortSignal("cursor.ndjsonIngest.start", i, t);
      } catch (a) {
        if (IPo(a)) o = {
          failureStage: "command_execute_timeout",
          result: eRb
        };else throw this._structuredLogService.error("composer", "Debug server start command failed", a instanceof Error ? a : new Error(String(a)), {
          ...pXs(t),
          failureStage: "command_execute",
          commandDurationMs: String(Date.now() - s),
          totalDurationMs: String(Date.now() - r)
        }), a;
      }
    }
    if (typeof o == "string" && (o = {
      failureStage: "command_returned_error",
      result: o
    }), typeof o == "object" && "failureStage" in o) {
      const a = o.failureStage === "extension_host_timeout";
      this._structuredLogService.error("composer", "Debug server failed to start", void 0, {
        ...pXs(t),
        failureStage: o.failureStage,
        ...(s !== void 0 ? {
          commandDurationMs: String(Date.now() - s)
        } : {}),
        totalDurationMs: String(Date.now() - r),
        result: o.result
      });
      const l = new Mb({
          error: ko.CUSTOM_MESSAGE,
          details: {
            title: a ? "Extension Host Failed to Start" : "Debug Server Failed to Start",
            detail: a ? nsI : o.failureStage === "command_execute_timeout" ? rsI : `${o.result}

Please check the [NDJSON port setting](command:workbench.action.openWorkspaceSettings?%5B%22ndjson.port%22%5D) and ensure:
- The port is not already in use by another service
- You have permission to use the port (try a port above 1024)`,
            allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown: !0,
            isRetryable: !0
          }
        }),
        c = new Ts("Debug server failed to start", tr.FailedPrecondition);
      throw c.details.push(l), mv(n, {
        fingerprint: ["debug-server-failed-to-start"],
        extra: {
          result: o.result,
          surface: t.surface,
          debugSessionId: t.sessionId
        }
      }), c;
    }
    if (!o) {
      this._structuredLogService.warn("composer", "Debug server start returned no config", {
        ...pXs(t),
        failureStage: "command_returned_undefined",
        ...(s !== void 0 ? {
          commandDurationMs: String(Date.now() - s)
        } : {}),
        totalDurationMs: String(Date.now() - r)
      });
      return;
    }
    return o;
  }
};
HGc = Ae([F(0, sr), F(1, nd), F(2, qh)], HGc), Cn(hXs, HGc, 1), I2(), tms(), xKt(), F4f(), B4f(), ul(), Rs(), xw(), ble(), ao(), ims(), bs(), sms(), hhs(), Bze(), E(), Ef(), Ote(), Rr(), Sn(), jCe(), I2(), rp(), ul(), Tie(), cI(), Ja(), Hl(), ao(), sh(), ble(), Bze(), sms(), hhs();
var tRb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  nRb = t => {
    throw TypeError(t);
  },
  WGc = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && nRb("Object expected");
      var i, r;
      n && (i = e[tRb("asyncDispose")]), i === void 0 && (i = e[tRb("dispose")], n && (r = i)), typeof i != "function" && nRb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  iRb = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  rRb = 10 * 1024 * 1024;
function sRb(t) {
  const e = new Map(),
    n = i => {
      if (!i) return;
      const r = i.toString();
      e.has(r) || e.set(r, i);
    };
  for (const i of t.fileStatePaths) n(t.toLocalUri(i));
  for (const i of t.fileSelectionUris) n(i);
  return Array.from(e.values());
}
function ssI(t) {
  return sRb(t).map(e => e.fsPath);
}
function osI(t, e) {
  return e ? t.map(n => n.path !== e.repoPath ? n : new STr({
    ...n,
    branchName: e.currentBranch,
    previousBranchIsAncestor: e.isAncestor
  })) : [...t];
}
function oRb(t) {
  return t.isLocalMode || !t.isGlass || !t.isIndexSearchEnabled() || !t.isConversationSearchAvailable() ? !1 : t.isToolEnabled();
}