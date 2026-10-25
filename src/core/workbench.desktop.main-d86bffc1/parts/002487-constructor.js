constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
    super(), this._composerDataService = e, this._composerFileService = t, this._workspaceContextService = n, this._editorWorkerService = i, this._reactiveStorageService = r, this.composerTextModelService = s, this._instantiationService = o, this._commandService = a, this._uiOverlayService = c, this._composerEventService = l, this._aiFileInfoService = u, this._composerCodeBlockDiffStorageService = h, this._metricsService = p, this._composerCheckpointStorageService = g, this._composerMessageStorageService = f, this._composerCodeBlockService = v, this._aiService = b, this._composerModesService = y, this._experimentService = w, this._cursorAuthenticationService = E, this._blobUploadService = x, this._pluginsProviderService = A, this._asyncOperationRegistry = M, this._composerLogService = D, this._composerDiffCache = new ug(50), this._composerDiffSemaphore = new l7e(5), this._composerIdToDisposables = this._register(new fo()), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => CTe(this._composerDataService.loadedComposers.ids), () => CTe(this._composerDataService.allComposersData.selectedComposerIds)],
      onChange: ({
        deps: [L, O]
      }) => {
        const F = L.filter(H => O.includes(H));
        for (const H of F) if (!this._composerIdToDisposables.has(H)) {
          const B = this._composerDataService.loadedComposers.byId[H];
          this._composerIdToDisposables.set(H, this.setupComposerListeners(B));
        }
        for (const H of this._composerIdToDisposables.keys()) F.includes(H) || this._composerIdToDisposables.deleteAndDispose(H);
      },
      runNowToo: !0
    }));
  }
  get _composerViewsService() {
    return this._instantiationService.invokeFunction(e => e.get(v_));
  }
  setupComposerListeners(e) {
    const t = CTe(e),
      n = new We();
    return n.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => e.editingBubbleId],
      onChange: ({
        deps: [i],
        prevDeps: [r] = [void 0]
      }) => {
        if (r === void 0 || i === r) return;
        const s = t.fullConversationHeadersOnly.findIndex(p => p.bubbleId === r);
        if (s === -1 || s >= t.fullConversationHeadersOnly.length - 1) return;
        const o = t.fullConversationHeadersOnly[s + 1]?.bubbleId,
          a = t.fullConversationHeadersOnly[s - 1]?.bubbleId,
          c = o ? t.conversationMap[o] : void 0,
          l = a ? t.conversationMap[a] : void 0;
        if ((c?.type !== kr.AI || c?.capabilityType !== fs.TOOL_FORMER) && (l?.type !== kr.AI || l?.capabilityType !== fs.TOOL_FORMER) || t.conversationMap[r]?.text?.trim() !== "") return;
        const h = this._composerDataService.getHandleIfLoaded(t.composerId);
        h && this._composerDataService.deleteComposerBubbles(h, [r]);
      }
    })), n;
  }
  async decideRunningComposerTabAction(e, t) {
    var n = [];
    try {
      const s = gWe(n, GT("ComposerUtilsService.decideRunningComposerTabAction")),
        o = this._composerDataService.selectedComposerId,
        a = this._composerDataService.getHandleIfLoaded(o),
        c = a ? this._composerDataService.isComposerRunning(a) : !1;
      return t && this._composerDataService.selectedComposerIds.includes(t) ? "skip" : e === "switch" ? "new-tab" : !c || !a ? "skip" : this._composerDataService.getPendingUserDecisionGroup(a).length > 0 ? "replace" : "new-tab";
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      fWe(n, i, r);
    }
  }
  async getFileLinesContent(e) {
    const {
        uri: t,
        composerId: n
      } = e,
      i = this._composerDataService.getHandleIfLoaded(n),
      r = i ? this._composerDataService.getComposerData(i) : void 0;
    if (!(await this._composerFileService.exists({
      uri: t,
      composerData: r
    }))) return null;
    let o;
    try {
      return o = await this.composerTextModelService.createModelReference(t, r, !0), o.object.textEditorModel.getLinesContent();
    } catch (a) {
      return this._composerLogService.error("[composer] error getting content of file", t, a), null;
    } finally {
      o?.dispose();
    }
  }
  async getFileContents(e) {
    const {
        uri: t,
        composerId: n
      } = e,
      i = this._composerDataService.getHandleIfLoaded(n),
      r = i ? this._composerDataService.getComposerData(i) : void 0;
    if (!(await this._composerFileService.exists({
      uri: t,
      composerData: r
    }))) return null;
    let o;
    try {
      return o = await this.composerTextModelService.createModelReference(t, r, !0), o.object.textEditorModel.getValue();
    } catch (a) {
      return this._composerLogService.error("[composer] error getting full content of file", t, a), null;
    } finally {
      o?.dispose();
    }
  }
  async ensureCapabilitiesAreLoaded(e, t) {
    var n = [];
    try {
      const s = gWe(n, t ? bD(t, "ComposerUtilsService.ensureCapabilitiesAreLoaded") : GT("ComposerUtilsService.ensureCapabilitiesAreLoaded")),
        o = this._composerDataService.getComposerData(e);
      if (!o || o.capabilities.length > 0) return;
      const a = kTe(this._instantiationService, e.composerId);
      if (a.length === 0) throw new Error(`[composer] No capabilities found for composer ${e.composerId}`);
      this._composerDataService.updateComposerData(e, {
        capabilities: a
      });
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      fWe(n, i, r);
    }
  }
  async getShouldWebSearchBeEnabled(e = !1, t) {
    var n = [];
    try {
      const s = gWe(n, GT("ComposerUtilsService.getShouldWebSearchBeEnabled")),
        o = this._reactiveStorageService.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3;
      return o ?? !0;
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      fWe(n, i, r);
    }
  }
  getShouldAutoSaveAgenticEdits() {
    var e = [];
    try {
      const i = gWe(e, GT("ComposerUtilsService.getShouldAutoSaveAgenticEdits"));
      return !0;
    } catch (i) {
      var t = i,
        n = !0;
    } finally {
      fWe(e, t, n);
    }
  }
  replacedBubbleForEdit(e, t, n) {
    if (e.additionalData === void 0) return n;
    const i = e.params?.instructions;
    if (i === void 0) return n;
    let r = "";
    i !== void 0 && (r += `${i}

`);
    let s;
    try {
      s = this._workspaceContextService.asRelativePath(t.uri);
    } catch {
      s = t.uri.fsPath;
    }
    return r += `\`\`\`${s}
${t.content}
\`\`\``, new Nv({
      ...n,
      text: r
    });
  }
  replacedBubbleForFastEdit(e, t, n) {
    var i = [];
    try {
      const o = gWe(i, GT("ComposerUtilsService.replacedBubbleForFastEdit")),
        a = this._composerDataService.getComposerCapability(e, fs.TOOL_FORMER);
      if (a === void 0) return new Nv(t);
      const c = a.getBubbleData(t.bubbleId),
        l = t.codeBlocks?.find(u => !u.unregistered && u.uri ? u.codeblockId === n.codeblockId && ins(u.uri, n.uri) : !1);
      return !c || !l ? new Nv(t) : c.tool === ct.EDIT_FILE ? this.replacedBubbleForEdit(c, l, new Nv(t)) : new Nv(t);
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      fWe(i, r, s);
    }
  }
  processConversationForFastEdit(e, t, n) {
    var i = [];
    try {
      const o = gWe(i, GT("ComposerUtilsService.processConversationForFastEdit")),
        a = t.findIndex(h => h.type === kr.AI && h.codeBlocks?.some(p => !p.unregistered && p.uri ? p.codeblockId === n.codeblockId && ins(p.uri, n.uri) : !1)),
        l = t.slice(0, a + 1).map((h, p) => {
          if (h.type === kr.AI && p !== a) {
            const g = h.text.replace(/```[\s\S]*?```/g, "[old_code]");
            return new Nv({
              ...h,
              text: g
            });
          }
          return new Nv(h);
        }),
        u = t.at(a);
      if (u.capabilityType === fs.TOOL_FORMER) {
        const h = this.replacedBubbleForFastEdit(e, u, n);
        l[l.length - 1] = h;
      }
      return l;
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      fWe(i, r, s);
    }
  }
  async readFileContents(e, t) {
    var n = [];
    try {
      const s = gWe(n, GT("ComposerUtilsService.readFileContents")),
        o = this._composerDataService.getHandleIfLoaded(t),
        a = o ? this._composerDataService.getComposerData(o) : void 0;
      return (await this._composerFileService.readFile({
        uri: e,
        composerData: a
      })).value.toString();
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      fWe(n, i, r);
    }
  }
  async getCodeBlockDataAfterRemovingBubbles(e, t) {
    const n = this._composerDataService.getComposerData(e);
    if (!n) throw new Error("[composer] Cannot get bubble for unloaded composer");
    const i = await CKt(this._composerDataService, e, t),
      r = {};
    for (const o of i.bodies.values()) o.codeBlocks?.filter(a => !a.unregistered && a.uri !== void 0).forEach(a => {
      const c = a.uri.toString();
      r[c] || (r[c] = new Set()), r[c].add(a.codeblockId);
    });
    const s = {
      ...n.codeBlockData
    };
    for (const [o, a] of Object.entries(r)) if (s[o]) {
      const c = {};
      for (const [l, u] of Object.entries(s[o])) a.has(l) || (c[l] = u);
      Object.keys(c).length === 0 ? delete s[o] : s[o] = c;
    }
    return s;
  }
  async removeMessagesAfterBubble(e, t) {
    const n = this._composerDataService.getComposerData(e);
    if (!n || t === void 0) return;
    const i = n.fullConversationHeadersOnly,
      r = i.findIndex(f => f.bubbleId === t);
    if (r === -1) return;
    const s = zM_(i, t),
      o = IQi(i, t),
      a = await this.getCodeBlockDataAfterRemovingBubbles(e, s),
      c = TDo(i.slice(r), ct.CREATE_PLAN),
      l = await CKt(this._composerDataService, e, c),
      h = (f => {
        const v = new Map();
        for (const b of f) {
          const y = b.toolFormerData;
          if (y?.tool !== ct.CREATE_PLAN) continue;
          const w = y.additionalData?.planUri;
          if (!w) continue;
          const E = gZ(w);
          v.set(E.fsPath, E);
        }
        return Array.from(v.values());
      })([...l.bodies.values()]);
    await this._composerDataService.deleteComposerBubbles(e, s), xQi(art(this._instantiationService, e.composerId)?.hints, o), h.length > 0 && this._instantiationService.invokeFunction(v => v.get(UIy)).dereferencePlansCreatedByDeletedBubbles(e.composerId, h).catch(v => {
      this._composerLogService.warn("[composer] Failed to dereference deleted plan entries:", v);
    });
    let p = n.plan;
    if (n.plan?.bubbleId && s.includes(n.plan.bubbleId)) {
      const f = this._composerDataService.getToolFormer(e);
      if (f) {
        for (let v = r - 1; v >= 0; v--) {
          const b = i[v],
            y = f.getBubbleData(b.bubbleId);
          if (y?.tool === ct.CREATE_PLAN && y.params) {
            const w = y.params.steps && y.params.steps.length > 0;
            p = {
              content: y.params.plan || "",
              bubbleId: b.bubbleId,
              steps: y.params.steps,
              overview: y.params.overview,
              todos: y.params.todos?.map(E => ({
                id: E.id,
                content: E.content,
                status: "pending",
                dependencies: E.dependencies || []
              })),
              isSpec: w
            };
            break;
          }
        }
        p === n.plan && (p = void 0);
      }
    }
    const g = Object.keys(n.codeBlockData).filter(f => !(f in a));
    this._composerDataService.updateComposerDataSetStore(e, f => {
      f("editingBubbleId", void 0), f("currentBubbleId", void 0), f("latestCheckpointId", void 0), p !== n.plan && (f("plan", p), f("isSpec", p?.isSpec ?? !1));
      for (const [v, b] of Object.entries(n.originalFileStates)) s.includes(b.firstEditBubbleId) && f("originalFileStates", v, void 0);
      for (const v of g) f("codeBlockData", v, void 0);
      for (const v of Object.keys(a)) f("codeBlockData", v, a[v]);
    });
    for (const f of g) try {
      const v = Ae.parse(f);
      this._composerEventService.fireToRemoveDiffs({
        uri: v
      });
    } catch (v) {
      this._composerLogService.warn(`[composer] Failed to remove diffs for URI ${f}:`, v);
    }
  }
  applyDiffToLines(e, t) {
    const n = [];
    let i = 0;
    for (let r = 0; r < e.length; r++) {
      const s = e[r];
      if (i < t.length) {
        const {
          original: o,
          modified: a
        } = t[i];
        if (r === o.startLineNumber - 1 && (n.push(...a), i++, o.endLineNumberExclusive !== o.startLineNumber)) {
          r += o.endLineNumberExclusive - o.startLineNumber - 1;
          continue;
        }
      }
      n.push(s);
    }
    for (; i < t.length;) {
      const {
        modified: r
      } = t[i];
      n.push(...r), i++;
    }
    return n;
  }
  async runCapabilitiesForProcess(e, t, n) {
    var i = [];
    try {
      const o = gWe(i, bD(n.parentSpanCtx, `runCapabilitiesForProcess.${t}`)),
        a = this._composerDataService.getComposerData(e);
      if (!a) return;
      const c = rYv(a.capabilities, t, n);
      if (t === "start-submit-chat") {
        const l = c.filter(u => !!u.onStartSubmitChatReturnShouldStop).sort((u, h) => u.priority - h.priority);
        for (const u of l) if (u.onStartSubmitChatReturnShouldStop) {
          this._asyncOperationRegistry.updateMetadata(n.composerId, "capability_start_submit_chat", {
            capabilityName: u.name
          });
          try {
            const h = await this.measureCapabilityExecution({
              process: "start-submit-chat",
              capabilityName: u.name,
              parentSpanCtx: o,
              capabilityFn: () => u.onStartSubmitChatReturnShouldStop.bind(u)(n)
            });
            if (typeof h == "object" && h.shouldStop) return h;
          } catch (h) {
            this._composerLogService.error(`[composer] Error running capability '${u.name}' during start-submit-chat`, h);
          }
        }
      }
      if (t === "before-submit-chat") {
        const l = c.filter(u => !!u.onBeforeSubmitChat).sort((u, h) => u.priority - h.priority);
        for (const u of l) if (u.onBeforeSubmitChat) {
          this._asyncOperationRegistry.updateMetadata(n.composerId, "capability_before_submit_chat", {
            capabilityName: u.name
          });
          try {
            if ((await this.measureCapabilityExecution({
              process: "before-submit-chat",
              capabilityName: u.name,
              parentSpanCtx: o,
              capabilityFn: () => u.onBeforeSubmitChat.bind(u)(n)
            })) === !0) return !0;
          } catch (h) {
            if (this._composerLogService.error(`[composer] Error running capability '${u.name}' during before-submit-chat`, h), h instanceof Wo) throw h;
          }
        }
        return !1;
      }
      await Promise.all(c.map(async l => {
        try {
          switch (t) {
            case "chat-stream-finished":
              {
                l.onChatStreamFinished && (await this.measureCapabilityExecution({
                  process: "chat-stream-finished",
                  capabilityName: l.name,
                  parentSpanCtx: o,
                  capabilityFn: () => l.onChatStreamFinished.bind(l)(n)
                }));
                return;
              }
            case "after-apply":
              {
                l.onAfterApply && (await this.measureCapabilityExecution({
                  process: "after-apply",
                  capabilityName: l.name,
                  parentSpanCtx: o,
                  capabilityFn: () => l.onAfterApply.bind(l)(n)
                }));
                return;
              }
            case "before-apply":
              {
                l.onBeforeApply && (await this.measureCapabilityExecution({
                  process: "before-apply",
                  capabilityName: l.name,
                  parentSpanCtx: o,
                  capabilityFn: () => l.onBeforeApply.bind(l)(n)
                }));
                return;
              }
            case "accept-all-edits":
              {
                l.onAcceptAllEdits && (await this.measureCapabilityExecution({
                  process: "accept-all-edits",
                  capabilityName: l.name,
                  parentSpanCtx: o,
                  capabilityFn: () => l.onAcceptAllEdits.bind(l)(n)
                }));
                return;
              }
            case "add-pending-action":
              {
                l.onAddPendingAction && (await this.measureCapabilityExecution({
                  process: "add-pending-action",
                  capabilityName: l.name,
                  parentSpanCtx: o,
                  capabilityFn: () => l.onAddPendingAction.bind(l)(n)
                }));
                return;
              }
            case "composer-done":
              {
                l.onComposerDone && (await this.measureCapabilityExecution({
                  process: "composer-done",
                  capabilityName: l.name,
                  parentSpanCtx: o,
                  capabilityFn: () => l.onComposerDone.bind(l)(n)
                }));
                return;
              }
            default:
              return;
          }
        } catch (u) {
          this._composerLogService.error(`[composer] Error running capability '${l.name}' during ${t}`, u);
          return;
        }
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      fWe(i, r, s);
    }
  }
  async selectNextComposer(e) {
    var t = [];
    try {
      const r = gWe(t, GT("ComposerUtilsService.selectNextComposer")),
        s = this._composerDataService.selectedComposerId;
      if (this._composerDataService.selectedComposerIds.length > 1) {
        const a = this._composerViewsService.getOrderedSelectedComposerIds(),
          c = a.findIndex(p => p === s);
        if (c === -1 || a.length <= 1) return;
        const l = a.length,
          u = (c + (e ? -1 : 1) + l) % l,
          h = a[u];
        h && (await this._commandService.executeCommand(yWt, h));
      } else {
        const a = RJd([...this._composerDataService.allComposersData.allComposers]),
          c = a.findIndex(p => p.composerId === s);
        if (c === -1 || a.length <= 1) return;
        const l = a.length,
          u = (c + (e ? -1 : 1) + l) % l,
          h = a[u].composerId;
        if (h) {
          const p = this._composerDataService.getHandleIfLoaded(s);
          if (p ? this._composerDataService.isComposerRunning(p) : !1) {
            const f = await this.decideRunningComposerTabAction("switch", h);
            if (f === "cancel") return;
            if (f === "new-tab") {
              await this._commandService.executeCommand(yWt, h, {
                openInNewTab: !0
              });
              return;
            }
          }
          await this._commandService.executeCommand(yWt, h);
        }
      }
    } catch (r) {
      var n = r,
        i = !0;
    } finally {
      fWe(t, n, i);
    }
  }
  async selectPrevComposer() {
    await this.selectNextComposer(!0);
  }
  async computeDiff(e, t, n) {
    if (e === t) return [];
    const i = await this.computeLinesDiffWithSemaphore({
      first: e,
      second: t,
      options: {
        ignoreTrimWhitespace: !1,
        computeMoves: !1,
        maxComputationTimeMs: 1e3,
        ...(n ?? {})
      }
    });
    return i.hitTimeout ? [] : i.changes.map(r => ({
      original: r.original,
      modified: ry(t).slice(r.modified.startLineNumber - 1, r.modified.endLineNumberExclusive - 1)
    }));
  }
  async computeDiffAndFormat(e, t, n) {
    if (e === t) return new Gwt({
      chunks: [],
      hitTimeout: !1
    });
    const i = await this.computeLinesDiffWithSemaphore({
      first: e,
      second: t,
      options: {
        ignoreTrimWhitespace: !1,
        computeMoves: !1,
        maxComputationTimeMs: this._experimentService.getDynamicConfigParam("tool_limits_config", "composerDiffMaxComputationTimeMs", {
          disableExposureLog: !1
        }),
        ...(n ?? {})
      }
    });
    if (i.hitTimeout) return new Gwt({
      chunks: [],
      hitTimeout: !0
    });
    const a = i.changes.map(c => {
      const l = ry(e).slice(c.original.startLineNumber - 1, c.original.endLineNumberExclusive - 1).map(h => "- " + h),
        u = ry(t).slice(c.modified.startLineNumber - 1, c.modified.endLineNumberExclusive - 1).map(h => "+ " + h);
      return new VGt({
        diffString: [...l, ...u].join(`
`),
        oldStart: c.original.startLineNumber,
        newStart: c.modified.startLineNumber,
        oldLines: c.original.endLineNumberExclusive - c.original.startLineNumber,
        newLines: c.modified.endLineNumberExclusive - c.modified.startLineNumber,
        linesAdded: c.modified.endLineNumberExclusive - c.modified.startLineNumber,
        linesRemoved: c.original.endLineNumberExclusive - c.original.startLineNumber
      });
    }).reduce((c, l) => {
      if (c.length === 0) return [l];
      const u = c[c.length - 1];
      return this.shouldMergeChunks(u, l) ? c[c.length - 1] = this.mergeChunks(u, l, e, t) : c.push(l), c;
    }, []).map(c => this.growChunk(c, e, t));
    return new Gwt({
      chunks: a,
      hitTimeout: !1
    });
  }
  async computeLinesDiffWithSemaphore({
    first: e,
    second: t,
    options: n
  }) {
    const i = new Promise(o => {
        setTimeout(() => {
          o(new nG([], [], !0));
        }, n.maxComputationTimeMs);
      }),
      r = this._composerDiffSemaphore.withSemaphore(async () => {
        const o = await ggt(Array.isArray(e) ? e.join(`
`) : e),
          a = await ggt(Array.isArray(t) ? t.join(`
`) : t),
          c = JSON.stringify({
            firstSha1: o,
            secondSha1: a
          }),
          l = this._composerDiffCache.get(c);
        if (l) return l;
        const u = await this._editorWorkerService.computeLinesDiff(Array.isArray(e) ? e : ry(e), Array.isArray(t) ? t : ry(t), n);
        return this._composerDiffCache.set(c, u), u;
      }),
      s = await Promise.race([r, i]);
    return s.hitTimeout && this._metricsService.increment({
      stat: "composer.computeLinesDiff.timedOut"
    }), s;
  }
  shouldMergeChunks(e, t) {
    return t.newStart - (e.newStart + e.newLines) <= FIy;
  }
  mergeChunks(e, t, n, i) {
    const r = ry(i).slice(e.newStart + e.newLines - 1, t.newStart - 1).map(s => "  " + s);
    return new VGt({
      diffString: e.diffString + (r.length > 0 ? `
` + r.join(`
`) + `
` : `
`) + t.diffString,
      oldStart: e.oldStart,
      newStart: e.newStart,
      oldLines: t.oldStart + t.oldLines - e.oldStart,
      newLines: t.newStart + t.newLines - e.newStart,
      linesRemoved: e.linesRemoved + t.linesRemoved,
      linesAdded: e.linesAdded + t.linesAdded
    });
  }
  growChunk(e, t, n) {
    const i = ry(t),
      r = ry(n),
      s = Math.max(1, e.newStart - $br),
      o = Math.min(r.length + 1, e.newStart + e.newLines + $br),
      a = Math.max(1, e.oldStart - $br),
      c = Math.min(i.length + 1, e.oldStart + e.oldLines + $br),
      l = r.slice(s - 1, e.newStart - 1).map(p => "  " + p),
      u = r.slice(e.newStart + e.newLines - 1, o - 1).map(p => "  " + p),
      h = e.diffString.split(`
`);
    return new VGt({
      diffString: [...l, ...h, ...u].join(`
`),
      oldStart: a,
      newStart: s,
      oldLines: c - a,
      newLines: o - s,
      linesAdded: e.linesAdded,
      linesRemoved: e.linesRemoved
    });
  }
  codeChunkHasFullFileIntent(e) {
    return e.intent !== void 0 && [g8.COMPOSER_FILE, g8.MENTIONED_FILE].includes(e.intent);
  }
  shouldShowCancel(e) {
    try {
      const t = this._composerDataService.getComposerData(e);
      return t ? this._composerDataService.getPendingUserDecisionGroup(e).length > 0 || t.status === "generating" || this._composerCodeBlockService.getCodeBlocksOfStatuses(e, "applying").filter(r => !r.isNotApplied).length > 0 : !1;
    } catch (t) {
      return this._composerLogService.error("[composer] Error in shouldShowCancel", t), !1;
    }
  }
  getHasPendingQuestionnaireAwaitingInput(e) {
    const t = this._composerDataService.getComposerData(e);
    if (!t) return !1;
    const n = t.fullConversationHeadersOnly,
      i = n.length,
      r = CTe(n);
    let s = !1,
      o;
    for (let a = i - 1; a >= 0; a--) {
      const c = r[a];
      if (!c) continue;
      if (c.type === kr.HUMAN) break;
      const l = yr(() => this._composerDataService.getComposerBubble(e, c.bubbleId));
      if (!l) continue;
      const u = CTe(l);
      if (!(u.capabilityType === fs.TOOL_FORMER && u.toolFormerData?.tool === ct.ASK_QUESTION)) continue;
      o === void 0 && (o = c.bubbleId);
      const p = u.toolFormerData?.additionalData,
        g = p && "status" in p ? p.status : "pending";
      if (g === "pending" || g === "loading") {
        s = !0, o = c.bubbleId;
        break;
      }
    }
    if (o !== void 0) {
      const c = this._composerDataService.getComposerBubble(e, o)?.toolFormerData?.additionalData;
      c && c.status;
    }
    return s;
  }
  clearErrorDetailsAndServiceStatusUpdatesFromLatestAIMessages(e) {
    if (!this._composerDataService.getComposerData(e)) return;
    const n = this._composerDataService.getLoadedConversation(e);
    for (let i = n.length - 1; i >= 0; i--) {
      const r = n[i];
      if (r.type === kr.AI) {
        if (r.errorDetails || r.serviceStatusUpdate) {
          this._composerDataService.updateComposerBubbleSetStore(e, r.bubbleId, s => {
            s("errorDetails", void 0), s("serviceStatusUpdate", void 0);
          });
          break;
        }
      } else break;
    }
  }
  resumeFromToolFormerBubble(e, t, n) {
    const i = this._composerDataService.getComposerData(e);
    if (!i) throw new Error("[composer] Cannot get bubble for unloaded composer");
    const r = this._composerDataService.getLoadedConversation(e),
      s = r.findIndex(l => l.bubbleId === t);
    if (s === -1) throw new Error(`[composer] No message found with bubble ID ${t}`);
    const o = this._composerDataService.getComposerBubble(e, t);
    if (!o || o.type !== kr.AI) throw new Error(`[composer] Message with bubble ID ${t} is not an AI message`);
    const a = {
      ...Ef(),
      text: "",
      context: i.context,
      skipRendering: !0
    };
    if (n) o.afterCheckpointId && (a.checkpointId = o.afterCheckpointId);else if (!n) o.checkpointId && (a.checkpointId = o.checkpointId);else for (let l = s - 1; l >= 0; l--) if (r[l].checkpointId) {
      r[l].checkpointId && (a.checkpointId = r[l].checkpointId);
      break;
    }
    const c = s + (n ? 1 : 0);
    return this._composerDataService.insertComposerBubblesAtIndex(e, [a], c), a.bubbleId;
  }
  clearText(e) {
    const t = this._composerDataService.getComposerData(e);
    t && (this._composerDataService.updateComposerData(e, {
      text: "",
      richText: ""
    }), this._composerEventService.fireShouldForceText({
      composerId: t.composerId
    }));
  }
  getCurrentFile() {
    const e = this._aiFileInfoService.getLastActiveFileEditor();
    if (!e) return;
    let t = Cd.getOriginalUri(e.input);
    if (!(!t && (Ngs(e.input) && (t = e.input.modified.resource), !t))) {
      if (t.scheme === ft.git) try {
        const n = JSON.parse(t.query);
        if (n && n.path) return {
          uri: Ae.file(n.path),
          isCurrentFile: !0
        };
      } catch (n) {
        this._composerLogService.error("Failed to parse git URI", n);
      }
      if (this.isCompatibleScheme(t.scheme)) return {
        uri: t,
        isCurrentFile: !0
      };
    }
  }
  isCompatibleScheme(e) {
    return this._composerDataService.isCompatibleScheme(e);
  }
  isComposerEmpty(e) {
    let t;
    try {
      t = this._composerDataService.getComposerData(e);
    } catch (i) {
      return this._composerLogService.warn("tried to check if composer is empty but missing composer", i), !1;
    }
    if (!t || t.isSpec || t.isProject || t.createdFromBackgroundAgent?.bcId) return !1;
    const n = jue(t.activeCanvas) !== void 0;
    return t.fullConversationHeadersOnly.length === 0 && t.text.trim() === "" && !n;
  }
  async abortGenerationUUID(e) {
    const t = this._aiService.streamingAbortControllers.get(e);
    t && (t.abort(), this._aiService.streamingAbortControllers.delete(e));
  }
  getBestOfNGroupId(e) {
    const t = this._composerDataService.getHandleIfLoaded(e),
      n = t ? this._composerDataService.getComposerData(t) : void 0;
    return n && n.isBestOfNSubcomposer && n.subagentInfo?.parentComposerId ? n.subagentInfo.parentComposerId : e;
  }
  unformatComposerDiff(e) {
    if (!e.chunks || e.chunks.length === 0 || e.hitTimeout) return [];
    const t = [];
    for (const n of e.chunks) {
      const i = n.diffString.split(`
`);
      let r = n.oldStart,
        s = [],
        o = [],
        a = null;
      const c = () => {
        if (a !== null) {
          const l = new Zl(a - 1, r - 1);
          t.push({
            original: l,
            modified: [...o]
          }), s = [], o = [], a = null;
        }
      };
      for (const l of i) l.startsWith("- ") ? (a === null && (a = r), s.push(l.substring(2)), r += 1) : l.startsWith("+ ") ? (a === null && (a = r), o.push(l.substring(2))) : l.startsWith("  ") ? (c(), r += 1) : c();
      c();
    }
    return t;
  }
  async measureCapabilityExecution(e) {
    const t = performance.now();
    let n;
    const i = bD(e.parentSpanCtx, `composerCapability.${e.process}.${e.capabilityName}`);
    try {
      return n = await e.capabilityFn(), n;
    } catch (r) {
      throw i?.setError(r instanceof Error ? r : String(r)), r;
    } finally {
      const s = performance.now() - t;
      i?.end(), this._metricsService.distribution({
        stat: "composer.runCapabilities",
        value: s,
        tags: {
          capability: e.capabilityName,
          process: e.process
        }
      });
    }
  }
  async getDiffsFromSubagent(e, t) {
    const n = [],
      i = this._composerDataService.getHandleIfLoaded(t),
      r = i ? this._composerDataService.getComposerData(i) : void 0;
    if (!r) return n;
    const s = this._composerDataService.getHandleIfLoaded(e);
    if (!(s ? this._composerDataService.getComposerData(s) : void 0) || !s) return n;
    for (const [a] of Object.entries(r.codeBlockData)) try {
      const c = Ae.parse(a),
        l = this._composerDataService.getComposerData(s);
      if (!(await this._composerFileService.exists({
        uri: c,
        composerData: l
      })) || c.path.endsWith(".ipynb")) continue;
      const h = this._composerDataService.getHandleIfLoaded(t);
      if (!h) continue;
      const p = this._composerCodeBlockService.getLastAppliedCodeBlock(h, c);
      if (!p) continue;
      const g = await this._composerCodeBlockService.getCodeBlockV0ModelLines(h, c),
        f = await this._composerCodeBlockService.getCodeBlockNewModelLines(h, c, p.codeblockId);
      if (!g || !f) continue;
      const v = g.join(`
`),
        b = f.join(`
`);
      if (v === b) continue;
      const y = await this.computeDiffAndFormat(v, b),
        w = this._workspaceContextService.asRelativePath(c);
      n.push({
        filePath: w,
        diff: y,
        uri: c
      });
    } catch (c) {
      this._composerLogService.error("[ComposerUtilsService] Failed computing diff for", a, c);
      continue;
    }
    return n;
  }
  _dropOrphanedBubbleHeaders(e, t, n, i, r) {
    const s = i.filter(c => r?.[c] === void 0);
    if (s.length === 0) return n;
    const o = new Set(s),
      a = n.filter(c => !o.has(c.bubbleId));
    if (a.length === 0) throw new Error(`[composer] Failed to clone stored messages: ${s.join(", ")}`);
    return e.fullConversationHeadersOnly = e.fullConversationHeadersOnly.filter(c => !o.has(c.bubbleId)), this._metricsService.increment({
      stat: "composer.deepCloneComposer.orphanedHeadersDropped",
      value: s.length
    }), HIy(t, s, n.length), a;
  }