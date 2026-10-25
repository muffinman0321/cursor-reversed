vRt._LEGACY_ROW_HEIGHT_KV_PREFIX = "composerVirtualRowHeights:", vRt.registeredActions = [], vRt = re([lI(0, _n), lI(1, ei), lI(2, Co), lI(3, wt), lI(4, lye), lI(5, Qy), lI(6, pz), lI(7, UC), lI(8, Oc), lI(9, ah), lI(10, Wn), lI(11, nr), lI(12, WCt), lI(13, c7e), lI(14, ont), lI(15, Cir), lI(16, Jy), lI(17, Gk), lI(18, pi), lI(19, wt), lI(20, Co), lI(21, Mi), lI(22, ql), lI(23, Xoe), lI(24, zr), lI(25, vqt), lI(26, Xs), lI(27, qt), lI(28, l$e), lI(29, fZ), lI(30, yp), lI(31, I8), lI(32, Gn), lI(33, gb)], vRt), un(Qs, vRt, 0, 1), irt(), JKt(), EC(), ine(), I(), Np(), zy(), we(), Qt(), jr(), di(), Xn(), Na(), srt(), Mp(), d0(), I(), iH(), YD(), _Z(), E1(), Sc(), Np(), wi(), hm(), Md(), Il(), ti(), zy(), PM(), UR(), Md(), ej(), gHu(), C8e(), Mq(), PG(), j1e(), fm(), Nu(), Su(), y8(), I(), uu();
function l7S(e) {
  switch (e) {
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
      return e;
  }
}
function u7S(e) {
  const t = e.composerDataService.getToolFormer(e.composerDataHandle);
  if (t) for (const n of e.completions) {
    if (n.kind !== "shell" || n.reason === "task_progress" || n.toolCallId === void 0) continue;
    const i = t.getBubbleIdByToolCallId(n.toolCallId);
    if (!i) continue;
    const s = e.composerDataService.getComposerBubbleUntracked(e.composerDataHandle, i)?.toolFormerData;
    if (s?.tool !== ct.RUN_TERMINAL_COMMAND_V2 || !(s.status === "loading" && s.additionalData?.backgrounded === !0 || s.result?.isRunningInBackground === !0)) continue;
    const {
      toolStatus: o,
      additionalStatus: a
    } = l7S(n.status);
    e.composerDataService.updateComposerBubbleSetStore(e.composerDataHandle, i, c => {
      c("toolFormerData", "status", o), c("toolFormerData", "additionalData", l => ({
        ...(l ?? {}),
        status: a
      })), c("toolFormerData", "result", l => l === void 0 ? l : new Iq({
        ...l,
        isRunningInBackground: !1
      }));
    });
  }
}
fEe(), T1t(), I(), we(), di(), bye(), jr(), Yw(), d0(), JBh();
var _va = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._rebuild = e, this._localProvider = t, this._workspaceCollectionService = n, this._workspaceMetadataService = i, this._environmentService = r, this._workspaceContextService = s, this._workspaceRef = this._register(new on()), this._state = {
      kind: "ready",
      provider: this._localProvider,
      authority: void 0,
      isCrossWorkbench: !1
    };
  }
  get state() {
    return this._state;
  }
  refresh(e) {
    const t = QBh({
        composerWorkspaceIdentifier: e?.workspaceIdentifier,
        workspaceMetadataService: this._workspaceMetadataService,
        workbenchEnvironmentService: this._environmentService
      }),
      n = this._resolveProvider(e?.workspaceIdentifier);
    this._state = n === void 0 ? {
      kind: "pendingWorkspace"
    } : {
      kind: "ready",
      provider: n,
      authority: t,
      isCrossWorkbench: n !== this._localProvider
    };
  }
  _resolveProvider(e) {
    if (!this._environmentService.isGlass || e === void 0 || e.id === this._workspaceContextService.getWorkspace().id) return this._releaseWorkspaceRef(), this._localProvider;
    const t = this._workspaceRef.value;
    if (t !== void 0 && this._workspaceRefId === e.id) return t.object.instantiationService.invokeFunction(n => n.get(mae));
    this._pendingResolveWorkspaceId !== e.id && this._ensureWorkspaceRef(e);
  }
  _releaseWorkspaceRef() {
    this._workspaceRef.clear(), this._workspaceRefId = void 0, this._pendingResolveWorkspaceId = void 0;
  }
  _ensureWorkspaceRef(e) {
    if (this._pendingResolveWorkspaceId === e.id) return;
    this._releaseWorkspaceRef();
    const t = e.id;
    this._pendingResolveWorkspaceId = t, this._workspaceCollectionService.createWorkspaceReference(e, P1.AgentExec).then(n => {
      if (this._store.isDisposed || this._pendingResolveWorkspaceId !== t) {
        n.dispose();
        return;
      }
      this._workspaceRef.value = n, this._workspaceRefId = t, this._pendingResolveWorkspaceId = void 0, this._rebuild();
    }).catch(() => {
      this._pendingResolveWorkspaceId === t && (this._pendingResolveWorkspaceId = void 0, this._rebuild());
    });
  }
};
_va = re([C(1, mae), C(2, oz), C(3, G2), C(4, nr), C(5, ei)], _va), gn(), ii(), Ct(), we(), hi(), Qt(), Mn(), nt(), Na(), em(), Kre(), Lk(), fv(), di(), Ks(), eo(), Gl(), Wi(), tr(), LOo(), oYt(), Her(), bNe(), dye(), srt(), Kw(), B6n(), L2o(), J2o(), bye(), I(), Ir();
var hSm = /^[0-9a-fA-F]{4,64}$/,
  d7S = "origin/main",
  pSm = "git -c diff.autoRefreshIndex=false diff --no-color --ignore-space-change";
function mSm(e) {
  if (e.startsWith("-") || e.includes("..")) return;
  const t = xzn("git merge-base", [e, "HEAD"]),
    n = xzn(pSm, [e]);
  return t !== void 0 && n !== void 0 ? {
    mergeBase: t,
    diff: n
  } : void 0;
}
var h7S = al(mSm(d7S));
function p7S(e) {
  const t = e === void 0 ? void 0 : mSm(e);
  return t !== void 0 ? {
    ...t,
    refusedSymbolicRef: !1
  } : {
    ...h7S,
    refusedSymbolicRef: e !== void 0
  };
}
function m7S(e) {
  return hSm.test(e) ? `${pSm} ${e}` : void 0;
}
function g7S(e) {
  if (hSm.test(e)) return {
    message: `git log --format=%B -n 1 ${e}`,
    show: `git show --no-color --ignore-space-change ${e}`
  };
}
$1t(), dEe(), mc(), lYt(), kZ(), F6n(), pEe(), uBo(), eh(), qZ(), Tp(), FNe(), fz(), Cw(), NC(), Mp(), rae(), lL(), K6n(), d0(), zOh(), I(), Sc(), PG();
function f7S(e) {
  return {
    bubble: {
      bubbleId: kul(e.composerId),
      text: sJg(),
      isSimulatedMsg: !0
    },
    selectedContext: new Ste()
  };
}
var v7S = 5;
function _7S(e) {
  const t = e.maxEntries ?? v7S,
    n = f7S({
      composerId: e.composerId
    });
  if (t <= 1) return [n];
  const i = e.unconfirmedPrepends.slice(-(t - 1));
  return [n, ...i];
}
function b7S(e) {
  return e === gN;
}
function y7S(e) {
  const t = e.baseReminder?.trim(),
    n = t !== void 0 && t.length > 0 ? e.baseReminder : void 0;
  return !b7S(e.subagentTypeName) || e.isResume ? n : n === void 0 ? Igs : `${Igs}

${n}`;
}
Qzt(), FCt(), _ir(), zMo(), I(), E1(), Md(), Nu(), oYt();
async function S7S(e, t) {
  const {
    bubble: n,
    blobStore: i
  } = t;
  if (IIe(n.conversationState) || !k7S(t.conversationHeaders, n.bubbleId) || !G4n(t.conversationState)) return {
    kind: "resolved",
    source: "bubble",
    conversationState: n.conversationState
  };
  if (n.conversationStateBlobIdHex !== void 0 && n.conversationStateBlobIdHex.length > 0) {
    const o = await gSm(e, i, Hq(n.conversationStateBlobIdHex));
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
    s = t.conversationState.turns ?? [];
  for (let o = s.length - 1; o >= 0; o -= 1) {
    const a = await w7S(e, i, s[o]);
    if (a === void 0 || !r.has(a.messageId)) continue;
    if (a.conversationStateBlobId.length === 0) return {
      kind: "missing",
      reason: "no_snapshot_for_message"
    };
    const c = await gSm(e, i, a.conversationStateBlobId);
    return c === void 0 ? {
      kind: "missing",
      reason: "snapshot_unreadable"
    } : {
      kind: "resolved",
      source: "transcript_walk",
      conversationState: c
    };
  }
  return {
    kind: "missing",
    reason: "no_snapshot_for_message"
  };
}
function k7S(e, t) {
  for (const n of e) {
    if (n.bubbleId === t) return !1;
    if (n.type === kr.HUMAN || n.type === kr.AI) return !0;
  }
  return !1;
}
async function bva(e, t, n) {
  try {
    return await t.getBlob(e, n);
  } catch {
    return;
  }
}
async function gSm(e, t, n) {
  const i = await bva(e, t, n);
  if (i !== void 0) try {
    return ig.fromBinary(i);
  } catch {
    return;
  }
}
async function w7S(e, t, n) {
  const i = await bva(e, t, n);
  if (i !== void 0) try {
    const r = LG.fromBinary(i);
    if (r.turn.case !== "agentConversationTurn" || r.turn.value.userMessage.length === 0) return;
    const s = await bva(e, t, r.turn.value.userMessage);
    return s === void 0 ? void 0 : o0.fromBinary(s);
  } catch {
    return;
  }
}
p$e(), rg(), nZt(), cE(), lo(), sd(), Vn(), dH(), W4n(), sYt(), AQi(), Vnt(), I(), Sc(), Nu(), Sc(), iYt(), QG(), ea(), B0(), nne(), dzt(), wo(), mye(), jr(), Vw(), Tu(), g9(), Xrr(), Mit(), I();
function fSm(e) {
  return e.replace(/\.(md|mcp|cursor-command|txt)$/i, "").replace(/.*\//, "");
}
function vSm(e) {
  const t = e.trim();
  if (!t) return {
    positional: [],
    raw: ""
  };
  const n = [];
  let i = "",
    r = !1,
    s = !1,
    o = !1;
  for (let a = 0; a < t.length; a++) {
    const c = t[a];
    if (o) {
      i += c, o = !1;
      continue;
    }
    if (c === "\\" && (r || s)) {
      const l = t[a + 1];
      if (r && (l === '"' || l === "\\") || s && (l === "'" || l === "\\")) {
        o = !0;
        continue;
      }
      i += c;
      continue;
    }
    if (c === '"' && !s) {
      r = !r;
      continue;
    }
    if (c === "'" && !r) {
      s = !s;
      continue;
    }
    if (c === " " && !r && !s) {
      i && (n.push(i), i = "");
      continue;
    }
    i += c;
  }
  return i && n.push(i), {
    positional: n,
    raw: t
  };
}
function C7S(e, t, n, i) {
  const r = fSm(n),
    o = (u => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))(r),
    a = [],
    c = new RegExp(`(^|[\\s])\\/${o}(?:[ \\t]+([^\\n]+)|(?=$|[\\s]))`, "g");
  let l = null;
  for (; (l = c.exec(e)) !== null;) {
    const u = l.index + l[1].length,
      h = l[2]?.trim();
    if (h) {
      const p = vSm(h);
      (p.raw || p.positional.length > 0) && a.push({
        args: p,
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
  if (a.sort((u, h) => u.index - h.index), i && i.length > 0) {
    const h = i.filter(p => p.filename === n).findIndex(p => p.uuid === t);
    if (h >= 0 && h < a.length) {
      const p = a[h].args;
      return p.raw || p.positional.length > 0 ? p : void 0;
    }
  }
  if (a.length > 0) {
    const u = a[0].args;
    return u.raw || u.positional.length > 0 ? u : void 0;
  }
}
function _Sm(e, t, n) {
  if (t < 0 || t >= e.length || e[t] !== "/" || e.slice(t + 1, t + 1 + n.length) !== n) return;
  let r = t + 1 + n.length;
  for (; r < e.length && (e[r] === " " || e[r] === "	");) r++;
  if (r >= e.length) return;
  const s = e.indexOf(`
`, r),
    a = (s === -1 ? e.slice(r) : e.slice(r, s)).trim();
  if (!a) return;
  const c = vSm(a);
  return c.raw || c.positional.length > 0 ? c : void 0;
}
function yva(e, t) {
  let n = e,
    i = !1;
  n.includes("$ARGUMENTS") && (i = !0, t.raw ? n = n.replace(/\$ARGUMENTS/g, t.raw) : n = n.replace(/\$ARGUMENTS/g, ""));
  const r = /(?<!\w)\$(\d{1,2})\b/g;
  return r.test(n) && (i = !0, r.lastIndex = 0, n = n.replace(r, (s, o) => {
    const a = parseInt(o, 10);
    return a > 0 && a <= t.positional.length ? t.positional[a - 1] : "";
  })), {
    result: n,
    hadPlaceholders: i
  };
}
hz(), I(), nt();
var T7S = vn("subscriptionNotificationWakeupService");
If(), rl(), JKt(), irt(), EC(), I(), gn(), we(), ga(), Ls(), eo(), wi(), UTe(), MN(), bA(), jl(), Mn(), di(), Mbe(), Xn(), Dg(), ycr(), aae(), pTt(), upe(), rl(), EC(), d$h(), ine(), Q7h(), cae(), EKt(), h$e(), GLe(), wF(), Kg(), jr(), O2o(), c0();
var Sva = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super(), this.composerDataService = e, this.composerCodeBlockService = t, this.composerCheckpointService = n, this.inlineDiffService = i, this.composerFileService = r, this.diffChangeSourceRegistry = s, this.workspaceContextService = o, this.environmentService = a, this.commandService = c, this.textFileService = l, this.notebookEditorModelResolverService = u, this.textModelService = h, this.aiCodeEventTrackingService = p, this.diffDecorationVisibilityService = g, this.pendingApprovalRegistry = f, this.composerEventService = v, this.logService = b, this._composerLogService = y, this._pendingFileChangesByKey = new Map(), this._pendingWaitStartedByKey = new Set(), this._heldGlassLspModelRefs = this._register(new fo()), this._nextHeldGlassLspModelRefId = 0;
  }
  async shouldHoldGlassLspModelReference() {
    if (!this.environmentService.isGlass) return !1;
    try {
      return (await this.commandService.executeCommand(Qsr)) ?? !1;
    } catch {
      return !1;
    }
  }
  holdGlassLspModelReference(e) {
    const t = String(this._nextHeldGlassLspModelRefId++),
      n = new We();
    n.add(e), n.add(nl(() => {
      this._heldGlassLspModelRefs.deleteAndDispose(t);
    }, tHh)), this._heldGlassLspModelRefs.set(t, n);
  }
  resolveIpynbNotebookModelReference(e) {
    return this.notebookEditorModelResolverService.resolve(e, SUn);
  }
  async runBestEffortNotebookUiFollowUp(e, t, n) {
    try {
      await n();
    } catch (i) {
      this.logService.warn(`[composer] Failed to ${t} for notebook ${e.toString()}:`, i);
    }
  }
  async maybeHoldGlassLspTextModelReference(e) {
    if (!(await this.shouldHoldGlassLspModelReference())) return;
    const t = await this.textModelService.createModelReference(e);
    this.holdGlassLspModelReference(t);
  }
  async maybeHoldGlassLspNotebookModelReference(e) {
    if (!(await this.shouldHoldGlassLspModelReference())) return;
    const t = await this.resolveIpynbNotebookModelReference(e);
    this.holdGlassLspModelReference(t);
  }
  async handleFileChange(e, t) {
    return this._handleFileChangeImpl(e, t, !0);
  }
  makePendingKey(e, t) {
    return JSON.stringify([e, t]);
  }
  enqueuePendingChange(e, t) {
    const n = this.makePendingKey(e, t.metadata.toolCallId),
      r = [...(this._pendingFileChangesByKey.get(n) ?? []), t].slice(-10);
    this._pendingFileChangesByKey.set(n, r);
  }
  async drainPendingChanges(e, t) {
    const n = this.makePendingKey(e, t),
      i = this._pendingFileChangesByKey.get(n);
    if (this._pendingFileChangesByKey.delete(n), this._pendingWaitStartedByKey.delete(n), !(!i || i.length === 0)) for (const r of i) await this._handleFileChangeImpl(e, r, !1);
  }
  async _handleFileChangeImpl(e, t, n) {
    const i = await this.composerDataService.getComposerHandleById(e);
    if (!i) throw new Error(`[composer] Could not get composer handle for composerId: ${e}`);
    if (!this.composerDataService.getComposerData(i)) throw new Error("[composer] No composer found for file change");
    if (!t.metadata?.toolCallId) throw new Error("[composer] No toolCallId found for file change");
    const s = t.metadata.toolCallId,
      o = Osr(this.composerDataService, i, s);
    if (!o) {
      if (!n) return;
      this.enqueuePendingChange(e, t);
      const v = this.makePendingKey(e, s);
      this._pendingWaitStartedByKey.has(v) || (this._pendingWaitStartedByKey.add(v), this.pendingApprovalRegistry.waitForBubbleCreation(e, s, 5e3).then(() => this.drainPendingChanges(e, s)).catch(b => {
        this._pendingFileChangesByKey.delete(v), this._pendingWaitStartedByKey.delete(v);
      }));
      return;
    }
    const a = this.composerDataService.getComposerData(i);
    if (!a) throw new Error("[composer] Composer not found for file change");
    const c = o.rootBubbleId ?? o.bubbleId,
      l = eTt(t.path, this.workspaceContextService, a);
    if (!l) throw new Error(`[composer] Failed to resolve path: ${t.path}`);
    a.originalFileStates[l.toString()] === void 0 && (x6n(l, this.workspaceContextService) || this.composerDataService.updateComposerDataSetStore(i, v => v("originalFileStates", l.toString(), {
      content: t.before ?? "",
      firstEditBubbleId: c,
      isNewlyCreated: t.before === void 0,
      newlyCreatedFolders: []
    })));
    const u = {
      isNewlyCreated: t.before === void 0,
      forceModelContent: t.before !== void 0 ? ry(t.before) : []
    };
    await this.composerCheckpointService.updateLastCheckpointWithFileIfNotTracked(i, l, u);
    let h = a.subagentInfo?.parentComposerId;
    const p = new Set([a.composerId]);
    for (; h && !p.has(h);) {
      p.add(h);
      const v = await this.composerDataService.getComposerHandleById(h);
      if (!v) break;
      await this.composerCheckpointService.updateLastCheckpointWithFileIfNotTracked(v, l, u), h = this.composerDataService.getComposerData(v)?.subagentInfo?.parentComposerId;
    }
    if (t.after === void 0) {
      this._composerLogService.info("[composer] Handling file deletion");
      const v = this.composerCodeBlockService.getInlineDiff(i, l);
      v && this.inlineDiffService.remove(v.id), this.composerEventService.fireDidAiEditFile({
        composerId: e,
        path: l
      });
      return;
    }
    t.before === void 0 && this.composerDataService.updateComposerDataSetStore(i, v => v("newlyCreatedFiles", b => [...b.filter(y => y.uri.toString() !== l.toString()), {
      uri: l
    }]));
    const g = t.after;
    await this.composerFileService.revertFile({
      uri: l,
      composerData: a,
      options: {
        soft: !1
      }
    }), l.path.endsWith(".ipynb") ? (await this.runBestEffortNotebookUiFollowUp(l, "hold Glass LSP notebook model reference", () => this.maybeHoldGlassLspNotebookModelReference(l)), await this.runBestEffortNotebookUiFollowUp(l, "update notebook inline diff decorations", () => this._handleNotebookFileChange(i, l, t.before, g, s))) : (await this.maybeHoldGlassLspTextModelReference(l), await this.handleRegularFileChangeWithInlineDiffs(i, l, t.before, g, t.metadata.toolCallId ?? "")), this.composerEventService.fireDidAiEditFile({
      composerId: e,
      path: l
    });
  }
  async handleRegularFileChangeWithInlineDiffs(e, t, n, i, r) {
    return this._handleRegularFileChange(e, t, n, i, r);
  }
  async _handleRegularFileChange(e, t, n, i, r) {
    if (jq(t) || Jtt(t.toString())) return;
    const s = this.diffDecorationVisibilityService.shouldHideInlineDiffs();
    s && this.aiCodeEventTrackingService.trackNoInlineDiffEvents({
      contentsBefore: n ?? "",
      contentsAfter: i,
      fileExtension: fD(t.path).slice(1),
      composerId: e.data.composerId,
      composerRequestID: e.data.chatGenerationUUID ?? "",
      model: e.data.modelConfig?.modelName,
      isWorktree: !!e.data.gitWorktree,
      invocationID: e.data.latestChatGenerationUUID
    }).catch(a => this._composerLogService.error("[AiCodeTracking] Error tracking no-inline-diff events:", a));
    const o = await this.textModelService.createModelReference(t);
    try {
      const a = {
          composerId: e.data.composerId,
          codeblockId: r,
          toolCallId: r,
          composerGenerationID: e.data.chatGenerationUUID ?? ""
        },
        c = this.inlineDiffService.inlineDiffs.nonReactive().find(b => b.uri.toString() === t.toString() && b.composerMetadata !== void 0);
      if (c) {
        const b = this.inlineDiffService.getHandlerByDiffId(c.id);
        b.agentEditedTextLines = ry(i), b.toolCallId = r, this.inlineDiffService.updateComposerMetadata(b.id, a);
      }
      await this.textFileService.files.resolve(t, {
        reload: {
          async: !1
        },
        forceReadFromFile: !0
      });
      const l = c ?? this.inlineDiffService.inlineDiffs.nonReactive().find(b => b.uri.toString() === t.toString() && b.composerMetadata !== void 0),
        u = zn(),
        h = ry(i).length,
        p = new Zl(1, h + 1),
        g = l ? l.originalTextLines.slice() : n !== void 0 ? ry(n) : [],
        f = ry(i);
      if (g.length === f.length && g.every((b, y) => b === f[y])) {
        l && this.inlineDiffService.remove(l.id);
        return;
      }
      l || (await this.inlineDiffService.addDecorationsOnlyDiff({
        uri: t,
        generationUUID: u,
        currentRange: p,
        originalTextLines: g,
        newTextLines: f,
        prompt: "<composer-file-change-handler>",
        attachedToPromptBar: !1,
        source: Lte,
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
  async _handleNotebookFileChange(e, t, n, i, r) {
    if (this.diffDecorationVisibilityService.shouldHideInlineDiffs() || n === void 0) return;
    let o;
    try {
      o = await this.resolveIpynbNotebookModelReference(t), await o.object.load({
        forceReadFromFile: !0
      });
      let a = null;
      const c = JSON.parse(i);
      n && (a = JSON.parse(n));
      const l = o.object.notebook,
        u = this._findChangedCell(a, c, l);
      if (u) {
        const {
            cellUri: h,
            cellId: p,
            originalContent: g,
            newContent: f,
            isNewlyCreatedCell: v
          } = u,
          b = zn(),
          y = ry(f).length,
          w = new Zl(1, y + 1),
          E = this.inlineDiffService.inlineDiffs.nonReactive().find(D => D.uri.toString() === h.toString() && D.composerMetadata !== void 0),
          x = E ? E.originalTextLines.slice() : ry(g),
          A = E?.isNewlyCreatedCell === !0 || v,
          M = {
            composerId: e.data.composerId,
            toolCallId: r,
            composerGenerationID: e.data.chatGenerationUUID ?? ""
          };
        await this.inlineDiffService.addDecorationsOnlyDiff({
          uri: h,
          generationUUID: b,
          currentRange: w,
          originalTextLines: x,
          newTextLines: ry(f),
          prompt: "hi2",
          attachedToPromptBar: !1,
          hideDeletionViewZones: !1,
          source: Lte,
          createdAt: Date.now(),
          composerMetadata: M,
          cellId: p,
          isNewlyCreatedCell: A
        });
      }
    } finally {
      o?.dispose();
    }
  }
  _findChangedCell(e, t, n) {
    if (!e || !e.cells) {
      if (t.cells.length > 0) {
        const i = t.cells[0],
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
    if (t.cells.length === e.cells.length + 1) for (let i = 0; i < t.cells.length; i++) {
      const r = e.cells[i],
        s = t.cells[i];
      if (!r && s) {
        const o = n.cells[i];
        if (o) {
          const a = Array.isArray(s.source) ? s.source.join("") : s.source || "",
            c = o.metadata?.id;
          return {
            cellIndex: i,
            cellUri: o.uri,
            cellId: c,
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
          const c = n.cells[i];
          if (c) {
            const l = c.metadata?.id;
            return {
              cellIndex: i,
              cellUri: c.uri,
              cellId: l,
              originalContent: "",
              newContent: a,
              isNewlyCreatedCell: !0
            };
          }
        }
      }
    }
    if (t.cells.length === e.cells.length) for (let i = 0; i < t.cells.length; i++) {
      const r = e.cells[i],
        s = t.cells[i];
      if (r && s) {
        const o = Array.isArray(r.source) ? r.source.join("") : r.source || "",
          a = Array.isArray(s.source) ? s.source.join("") : s.source || "";
        if (o !== a) {
          const c = n.cells[i];
          if (c) {
            const l = c.metadata?.id;
            return {
              cellIndex: i,
              cellUri: c.uri,
              cellId: l,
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
Sva = re([C(0, Qs), C(1, lae), C(2, Git), C(3, QD), C(4, pz), C(5, sH), C(6, ei), C(7, nr), C(8, Wn), C(9, tm), C(10, XG), C(11, wc), C(12, AUn), C(13, jhe), C(14, mTt), C(15, Qy), C(16, Gn), C(17, gb)], Sva), un(M4n, Sva, 1), ine(), DA(), DPo(), eor(), vrr(), I(), Sc(), Np(), Mq(), Hp(), wi(), hm(), Na(), sd(), Vn(), iYt(), I1(), I(), we(), nt(), Mn(), wi(), V_(), em(), fm(), Su(), Lk(), Ir(), ii(), mc();
var s1r = vn("debugServerService");
function kva(e) {
  return e === !0 ? "glass" : "classic";
}
var bSm = "The extension host did not start in time.",
  E7S = `${bSm}

Reload the window and try again. If this keeps happening, disable recently added extensions or others that may slow extension host startup.`,
  ySm = new Bu("anysphere.cursor-ndjson-ingest"),
  I7S = "onCommand:cursor.ndjsonIngest.start",
  SSm = "The debug server did not start in time.",
  x7S = `${SSm}

Please check the [NDJSON port setting](command:workbench.action.openWorkspaceSettings?%5B%22ndjson.port%22%5D) and ensure:
- The port is not already in use by another service
- You have permission to use the port (try a port above 1024)`;
function o1r(e) {
  return {
    subkey: "debug_server_config",
    surface: e.surface,
    debugSessionId: e.sessionId ?? "none"
  };
}
var wva = class extends Ee {
  constructor(e, t, n) {
    super(), this._commandService = e, this._extensionService = t, this._structuredLogService = n;
  }
  async getConfig(e, t) {
    const n = new Error("Debug server failed to start"),
      i = AbortSignal.any([AbortSignal.timeout(6e4), t].filter(Pl)),
      r = Date.now();
    let s, o;
    try {
      await j5e(this._extensionService.whenInstalledExtensionsRegistered().then(() => this._extensionService.activateById(ySm, {
        startup: !1,
        extensionId: ySm,
        activationEvent: I7S
      })), "Debug server extension activation aborted", i);
    } catch (a) {
      if (Bes(a)) o = {
        failureStage: "extension_host_timeout",
        result: bSm
      };else throw this._structuredLogService.error("composer", "Debug server extension activation failed", a instanceof Error ? a : new Error(String(a)), {
        ...o1r(e),
        failureStage: "extension_activation",
        durationMs: String(Date.now() - r)
      }), a;
    }
    if (o === void 0) {
      s = Date.now();
      try {
        o = await this._commandService.executeCommandWithAbortSignal("cursor.ndjsonIngest.start", i, e);
      } catch (a) {
        if (Bes(a)) o = {
          failureStage: "command_execute_timeout",
          result: SSm
        };else throw this._structuredLogService.error("composer", "Debug server start command failed", a instanceof Error ? a : new Error(String(a)), {
          ...o1r(e),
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
        ...o1r(e),
        failureStage: o.failureStage,
        ...(s !== void 0 ? {
          commandDurationMs: String(Date.now() - s)
        } : {}),
        totalDurationMs: String(Date.now() - r),
        result: o.result
      });
      const c = new Mb({
          error: uo.CUSTOM_MESSAGE,
          details: {
            title: a ? "Extension Host Failed to Start" : "Debug Server Failed to Start",
            detail: a ? E7S : o.failureStage === "command_execute_timeout" ? x7S : `${o.result}

Please check the [NDJSON port setting](command:workbench.action.openWorkspaceSettings?%5B%22ndjson.port%22%5D) and ensure:
- The port is not already in use by another service
- You have permission to use the port (try a port above 1024)`,
            allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown: !0,
            isRetryable: !0
          }
        }),
        l = new Wo("Debug server failed to start", ps.FailedPrecondition);
      throw l.details.push(c), Jm(n, {
        fingerprint: ["debug-server-failed-to-start"],
        extra: {
          result: o.result,
          surface: e.surface,
          debugSessionId: e.sessionId
        }
      }), l;
    }
    if (!o) {
      this._structuredLogService.warn("composer", "Debug server start returned no config", {
        ...o1r(e),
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
wva = re([C(0, Wn), C(1, Ua), C(2, Yh)], wva), un(s1r, wva, 1), NA(), Xsr(), $1t(), aHh(), cHh(), N_(), wo(), NC(), HZ(), jr(), O2o(), Ks(), eor(), vrr(), h$e(), I(), Np(), Mq(), Ui(), Qt(), Zbe(), NA(), Tp(), N_(), ine(), c0(), Na(), rl(), jr(), Tu(), HZ(), h$e(), eor(), vrr();
var kSm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  wSm = e => {
    throw TypeError(e);
  },
  Cva = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && wSm("Object expected");
      var i, r;
      n && (i = t[kSm("asyncDispose")]), i === void 0 && (i = t[kSm("dispose")], n && (r = i)), typeof i != "function" && wSm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  CSm = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  TSm = 10 * 1024 * 1024;
function ESm(e) {
  const t = new Map(),
    n = i => {
      if (!i) return;
      const r = i.toString();
      t.has(r) || t.set(r, i);
    };
  for (const i of e.fileStatePaths) n(e.toLocalUri(i));
  for (const i of e.fileSelectionUris) n(i);
  return Array.from(t.values());
}
function A7S(e) {
  return ESm(e).map(t => t.fsPath);
}
function R7S(e, t) {
  return t ? e.map(n => n.path !== t.repoPath ? n : new kGi({
    ...n,
    branchName: t.currentBranch,
    previousBranchIsAncestor: t.isAncestor
  })) : [...e];
}
function ISm(e) {
  return e.isLocalMode || !e.isGlass || !e.isIndexSearchEnabled() || !e.isConversationSearchAvailable() ? !1 : e.isToolEnabled();
}