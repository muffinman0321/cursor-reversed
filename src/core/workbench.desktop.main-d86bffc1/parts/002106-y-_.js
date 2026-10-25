function y$_(e, t, n = {}) {
  const {
      normalizeLines: i = !0,
      isAiDeletedFile: r,
      attributeUnattributedToSingleAISource: s = !1
    } = n,
    o = !e.to || e.to === "/dev/null",
    a = o ? e.from || "" : e.to;
  if (!a) return E$_("");
  const c = a.replace(/\\/g, "/"),
    l = xBo(c);
  if (o && r?.(c)) {
    let j = 0,
      q = 0;
    for (const z of e.chunks) for (const Y of z.changes) Y.type === "del" && (j++, Y.content.slice(1).trim() === "" && q++);
    return {
      filePath: c,
      tabLinesAdded: 0,
      tabLinesDeleted: 0,
      composerLinesAdded: 0,
      composerLinesDeleted: j,
      humanLinesAdded: 0,
      humanLinesDeleted: 0,
      blankLinesAdded: 0,
      blankLinesDeleted: q,
      linesAdded: 0,
      linesDeleted: j,
      hashes: [],
      changeId: void 0,
      aiLineRanges: new Map(),
      isFullDeletion: !0
    };
  }
  let u = 0,
    h = 0,
    p = 0,
    g = 0,
    f = 0,
    v = 0,
    b = 0,
    y = 0,
    w = 0,
    E = 0,
    x = 0,
    A = 0,
    M = 0,
    D = 0,
    L = 0,
    O = 0;
  const F = [],
    H = new Map(),
    B = [];
  for (const j of e.chunks) for (const q of j.changes) {
    if (q.type === "normal") continue;
    const Y = q.content.slice(1).trim() === "";
    if (!Y && CZh.includes(q.content.trim())) continue;
    q.type === "add" ? (L++, Y && M++) : q.type === "del" && (O++, Y && D++);
    const X = C$_(c, q.content, l, t, i);
    B.push({
      line: q,
      isBlank: Y,
      aiGenerated: X ? {
        hash: X.hash,
        metadata: X.metadata
      } : void 0
    });
  }
  for (let j = 0; j < B.length; j++) {
    const q = B[j],
      {
        line: z,
        isBlank: Y,
        aiGenerated: Z
      } = q;
    let X = Z;
    if (Y && !X) {
      let K;
      for (let te = j - 1; te >= 0; te--) {
        const ee = B[te];
        if (ee.line.type === z.type && !ee.isBlank) {
          K = ee.aiGenerated;
          break;
        }
      }
      let Q;
      for (let te = j + 1; te < B.length; te++) {
        const ee = B[te];
        if (ee.line.type === z.type && !ee.isBlank) {
          Q = ee.aiGenerated;
          break;
        }
      }
      K && Q && (X = K);
    }
    if (X) {
      if (Z && !Y) {
        const Q = z.type === "add" ? "addition" : "deletion";
        F.push({
          hash: X.hash,
          metadata: X.metadata,
          operationType: Q
        });
      }
      const K = z.lineNumber ?? z.ln;
      if (typeof K == "number" && (z.type === "add" || z.type === "del")) {
        const Q = X.metadata.source,
          te = Q === "composer" || Q === "cli" ? X.metadata.conversationId : void 0;
        w$_(H, Q, z.type, K, te, X.metadata.requestId, X.metadata.model);
      }
      if (X.metadata.source === "tab") z.type === "add" ? (u++, Y || b++) : (h++, Y || y++);else if (X.metadata.source === "composer" || X.metadata.source === "cli") z.type === "add" ? (p++, Y || w++) : (g++, Y || E++);else if (X.metadata.source === "human") z.type === "add" ? (f++, Y || x++) : (v++, Y || A++);else {
        const Q = X.metadata.source;
      }
    }
  }
  if (s) {
    const j = u + h > 0,
      q = p + g > 0;
    if (j !== q) {
      const Y = L - M,
        Z = O - D,
        X = Math.max(0, Y - b - w - x),
        K = Math.max(0, Z - y - E - A);
      j ? (u += X, h += K) : (p += X, g += K);
    }
  }
  const G = F.length > 0 ? pZh(c, F) : void 0;
  return {
    filePath: c,
    tabLinesAdded: u,
    tabLinesDeleted: h,
    composerLinesAdded: p,
    composerLinesDeleted: g,
    humanLinesAdded: f,
    humanLinesDeleted: v,
    blankLinesAdded: M,
    blankLinesDeleted: D,
    linesAdded: L,
    linesDeleted: O,
    hashes: F,
    changeId: G,
    aiLineRanges: H,
    isFullDeletion: o
  };
}
function S$_(e, t, n = {}) {
  let i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0,
    c = 0,
    l = 0,
    u = 0,
    h = 0,
    p = 0;
  const g = [],
    f = [],
    v = new Map();
  for (const M of e.diff) {
    const D = y$_(M, t, n);
    f.push(D), i += D.tabLinesAdded, r += D.tabLinesDeleted, s += D.composerLinesAdded, o += D.composerLinesDeleted, a += D.humanLinesAdded, c += D.humanLinesDeleted, l += D.blankLinesAdded, u += D.blankLinesDeleted, h += D.linesAdded, p += D.linesDeleted, D.changeId && g.push(D.changeId), D.aiLineRanges.size > 0 && v.set(D.filePath, D.aiLineRanges);
  }
  let b = 0,
    y = 0;
  for (const M of f) M.isFullDeletion && M.tabLinesAdded + M.tabLinesDeleted + M.composerLinesAdded + M.composerLinesDeleted === 0 && (b += M.linesAdded + M.linesDeleted, y += M.blankLinesAdded + M.blankLinesDeleted);
  const E = h + p - b,
    x = i + r + s + o,
    A = E > 0 ? (x / E * 100).toFixed(2) : "0.00";
  return {
    tabLinesAdded: i,
    tabLinesDeleted: r,
    composerLinesAdded: s,
    composerLinesDeleted: o,
    humanLinesAdded: a,
    humanLinesDeleted: c,
    blankLinesAdded: l,
    blankLinesDeleted: u,
    linesAdded: h,
    linesDeleted: p,
    changeIds: g,
    files: f,
    aiPercentage: A,
    aiLineRanges: v,
    unattributedFullDeletionLines: b,
    unattributedFullDeletionBlankLines: y
  };
}
function k$_(e, t, n = {}) {
  return S$_({
    hash: "",
    diff: e
  }, t, n);
}
async function kZh(e, t) {
  const {
    gitOperations: n,
    repoRoot: i,
    commitHash: r,
    commitTimestamp: s,
    ...o
  } = t;
  if (!n) throw new Error("gitOperations is required for scoreAndAnnotateCommit");
  if (!n.getAiCodeHashes || !n.getTrackingStartTime) throw new Error("gitOperations must implement getAiCodeHashes and getTrackingStartTime");
  const a = await n.getTrackingStartTime(),
    c = await n.getAiCodeHashes(e, o, a, s);
  return Object.keys(c).length === 0 && !(o.isAiDeletedFile && e.some(p => (!p.to || p.to === "/dev/null") && o.isAiDeletedFile((p.from || "").replace(/\\/g, "/")))) ? null : {
    ...k$_(e, h => c[h], o)
  };
}
function w$_(e, t, n, i, r, s, o) {
  const a = e.get(t) ?? {
    additions: [],
    deletions: []
  };
  n === "add" ? a.additions.push({
    lineNumber: i,
    conversationId: r,
    requestId: s,
    model: o
  }) : a.deletions.push({
    lineNumber: i,
    conversationId: r,
    requestId: s,
    model: o
  }), e.set(t, a);
}
function C$_(e, t, n, i, r) {
  const s = T$_(e, t, n, r);
  for (const o of s) {
    const a = i(o);
    if (a) return {
      hash: o,
      metadata: a
    };
  }
}
function wZh(e, t) {
  const n = `${e}:${t}`;
  return _pe.hash(n, 0);
}
function T$_(e, t, n, i) {
  const r = [];
  if (r.push(wZh(e, t)), i) {
    const s = t.charAt(0),
      o = t.slice(1),
      a = QTt(o, n);
    if (a !== o) {
      const c = s + a;
      r.push(wZh(e, c));
    }
  }
  return r;
}
function E$_(e) {
  return {
    filePath: e,
    tabLinesAdded: 0,
    tabLinesDeleted: 0,
    composerLinesAdded: 0,
    composerLinesDeleted: 0,
    humanLinesAdded: 0,
    humanLinesDeleted: 0,
    blankLinesAdded: 0,
    blankLinesDeleted: 0,
    linesAdded: 0,
    linesDeleted: 0,
    hashes: [],
    changeId: void 0,
    aiLineRanges: new Map(),
    isFullDeletion: !1
  };
}
var CZh,
  I$_ = W({
    "score-commit.ts"() {
      "use strict";

      I(), mZh(), vcr(), UYt(), JTt(), $Yt(), CZh = ["+", "-", "\\ No newline at end of file"];
    }
  }),
  brt = W({
    "index.ts"() {
      I(), n$_(), mZh(), i$_(), r$_(), c$_(), l$_(), vcr(), u$_(), UYt(), JTt(), v$_(), b$_(), I$_(), $Yt();
    }
  });
async function _cr(e, t, n) {
  const i = t.split(`
`),
    r = n.split(`
`),
    s = await e.computeLinesDiff(i, r, {
      ignoreTrimWhitespace: !1,
      computeMoves: !1,
      maxComputationTimeMs: 500
    });
  let o = 0,
    a = 0;
  for (const c of s.changes) {
    for (let l = c.original.startLineNumber; l < c.original.endLineNumberExclusive; l++) {
      const u = l - 1;
      i[u].trim() && a++;
    }
    for (let l = c.modified.startLineNumber; l < c.modified.endLineNumberExclusive; l++) {
      const u = l - 1;
      r[u].trim() && o++;
    }
  }
  return {
    linesAdded: o,
    linesRemoved: a
  };
}
var x$_ = W({
    "aiCodeChangeUtils.js"() {
      "use strict";

      I();
    }
  }),
  TZh,
  EZh,
  IZh,
  AUn,
  bcr,
  ycr = W({
    "aiCodeEventTracking.js"() {
      "use strict";

      I(), brt(), Ct(), we(), lc(), ga(), MN(), UTe(), TD(), hm(), Mn(), nt(), HVt(), di(), OTe(), ea(), eh(), jr(), Ks(), dB(), vz(), upe(), rl(), EC(), x$_(), TZh = 100, EZh = 25, IZh = 100, AUn = vn("aiCodeEventTrackingService"), bcr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(), this.editorWorkerService = e, this.workspaceContextService = t, this.analyticsService = n, this.experimentService = i, this.aiService = r, this.environmentService = s, this.cppEventLoggerService = o, this.inlineDiffService = a, this.diffDecorationVisibilityService = c, this.composerDataService = l, this.composerChatService = u, this.composerCodeBlockService = h, this.composerEventService = p, this.aiCodeTrackingService = g, this.processedEvents = new ug(TZh), this.recentHashes = new ug(EZh), this.composerTally = new ug(IZh), !Dc.localMode && (this.registerTabEvents(), this.registerComposerDiffEvents(), this.registerExperimentalSuggestionEvents());
        }
        normalizePath(e) {
          return Rbe(this.workspaceContextService, e) ?? e;
        }
        getComposer(e) {
          return e ? this.composerDataService.getComposerDataIfLoaded(e) : void 0;
        }
        registerTabEvents() {
          this._register(this.cppEventLoggerService.onDidSuggestCpp(async ({
            file: e,
            previousContent: t,
            updatedContent: n,
            cppSource: i,
            requestId: r
          }) => {
            const s = fD(e).slice(1),
              {
                linesAdded: o,
                linesRemoved: a
              } = await _cr(this.editorWorkerService, t, n).catch(() => ({
                linesAdded: 0,
                linesRemoved: 0
              }));
            this.analyticsService.trackEvent("tab.suggestion", {
              requestId: r,
              model: "tab",
              fileExtension: s,
              linesAdded: o,
              linesRemoved: a,
              cppSource: i
            });
          })), this._register(this.cppEventLoggerService.onDidAcceptAiContent(async e => {
            const {
                file: t,
                previousContent: n,
                updatedContent: i,
                cppSource: r,
                source: s,
                requestId: o
              } = e,
              a = fD(t).slice(1),
              c = this.normalizePath(t);
            await Promise.all([this.aiCodeTrackingService.storeGeneratedContent(c, n, i, {
              source: s,
              fileExtension: a,
              fileName: c,
              requestId: o
            }).catch(l => console.error("[AiCodeTracking] Error storing:", l)), _cr(this.editorWorkerService, n, i).then(({
              linesAdded: l,
              linesRemoved: u
            }) => {
              this.analyticsService.trackEvent("tab.accept", {
                linesAdded: l,
                linesRemoved: u,
                fileExtension: a,
                requestId: o,
                model: "tab",
                cppSource: r
              });
            }).catch(l => console.error("[AiCodeTracking] Error calculating lines:", l))]), this.aiCodeTrackingService.acceptedSuggestion({
              ...e,
              file: c
            });
          })), this._register(this.cppEventLoggerService.onDidRejectCpp(async ({
            file: e,
            previousContent: t,
            updatedContent: n,
            cppSource: i,
            requestId: r
          }) => {
            const s = fD(e).slice(1),
              {
                linesAdded: o,
                linesRemoved: a
              } = await _cr(this.editorWorkerService, t, n).catch(() => ({
                linesAdded: 0,
                linesRemoved: 0
              }));
            this.analyticsService.trackEvent("tab.reject", {
              requestId: r,
              model: "tab",
              fileExtension: s,
              linesAdded: o,
              linesRemoved: a,
              cppSource: i
            });
          }));
        }
        registerComposerDiffEvents() {
          const e = this.environmentService.isGlass ? It.filter(this.composerEventService.onDidFinishStreamChatForWorkspace, t => t.workspaceIdentifier.id === this.workspaceContextService.getWorkspace().id) : this.composerEventService.onDidFinishStreamChat;
          this._register(this.inlineDiffService.onDidAcceptDiff(async t => {
            const n = this.normalizePath(t.uri.path);
            if (t.change) {
              if (t.change.accepted.length === 0 && t.change.rejected.length === 0) return;
              const o = this.generateRecentHash(n, {
                added: t.change.accepted,
                removed: t.change.rejected
              });
              if (this.recentHashes.has(o)) return;
              this.recentHashes.set(o, !0);
            }
            const i = this.generateEventKey("full-diff", n, t.requestId);
            if (this.processedEvents.has(i)) return;
            const r = this.getComposer(t.composerMetadata?.composerId),
              s = await this.collectDiffMetadata(t.composerMetadata?.composerId, t.inlineDiff, t, t.requestId).catch(() => {});
            if (s) {
              const o = t.change?.accepted?.length ?? s.linesAdded,
                a = t.change?.rejected?.length ?? s.linesRemoved;
              (o > 0 || a > 0) && this.trackComposerDiffEvents("accept", {
                ...s,
                composerId: t.composerMetadata?.composerId,
                linesAdded: o,
                linesRemoved: a,
                invocationID: r?.latestChatGenerationUUID
              }, t.uri.path);
            }
            this.processedEvents.set(i, !0), this.aiCodeTrackingService.acceptedSuggestion({
              ...t,
              file: n
            });
          })), this._register(this.inlineDiffService.onDidAcceptPartialDiff(async t => {
            const n = this.normalizePath(t.diffInfo.uri.path),
              i = this.generateEventKey("partial-diff", n, t.requestId, t.change);
            if (this.processedEvents.has(i) || this.processedEvents.has(this.generateEventKey("full-diff", n, t.requestId))) return;
            const r = this.generateRecentHash(n, {
              added: t.change.accepted,
              removed: t.change.rejected
            });
            if (this.recentHashes.has(r)) return;
            const s = this.getComposer(t.diffInfo.composerMetadata?.composerId),
              o = await this.collectDiffMetadata(t.diffInfo.composerMetadata?.composerId, t.inlineDiff, t.diffInfo, t.requestId).catch(() => {});
            o && this.trackComposerDiffEvents("accept", {
              ...o,
              composerId: t.diffInfo.composerMetadata?.composerId,
              linesAdded: t.change.accepted.length,
              linesRemoved: t.change.rejected.length,
              invocationID: s?.latestChatGenerationUUID
            }, t.diffInfo.uri.path), this.processedEvents.set(i, !0), this.recentHashes.set(r, !0), this.aiCodeTrackingService.acceptedSuggestion({
              ...t,
              file: n
            });
          })), this._register(this.inlineDiffService.onDidRejectDiff(async t => {
            const n = this.getComposer(t.composerMetadata?.composerId),
              i = await this.collectDiffMetadata(t.composerMetadata?.composerId, t.inlineDiff, t).catch(() => {});
            i && this.trackComposerDiffEvents("reject", {
              ...i,
              composerId: t.composerMetadata?.composerId,
              linesAdded: t.change?.accepted?.length ?? i.linesAdded,
              linesRemoved: t.change?.rejected?.length ?? i.linesRemoved,
              source: t.sourceContext,
              invocationID: n?.latestChatGenerationUUID
            }, t.uri.path);
          })), this._register(this.inlineDiffService.onDidRejectPartialDiff(async t => {
            const n = this.getComposer(t.diffInfo.composerMetadata?.composerId),
              i = await this.collectDiffMetadata(t.diffInfo.composerMetadata?.composerId, t.inlineDiff, t.diffInfo).catch(() => {});
            i && this.trackComposerDiffEvents("reject", {
              ...i,
              composerId: t.diffInfo.composerMetadata?.composerId,
              source: t.diffInfo.sourceContext,
              invocationID: n?.latestChatGenerationUUID
            }, t.diffInfo.uri.path);
          })), this._register(e(async t => {
            t.diffEvents.length > 0 && (t.isErrored || t.isAborted) && (await this.processDiffEvents(t.diffEvents, t.isAborted ? "aborted" : "errored").catch(n => console.error("[AiCodeTracking] Error processing diff events:", n)));
          })), this._register(this.composerChatService.onDidDisplayDiffs(async t => {
            await this.processDiffEvents(t, "completed").catch(n => console.error("[AiCodeTracking] Error processing diff events:", n));
          })), this._register(this.composerEventService.onDidAcceptDiffWithoutInline(async t => {
            const n = this.normalizePath(t.uri.path),
              i = this.generateEventKey("no-inline-diff", n, t.generationUUID);
            if (this.processedEvents.has(i)) return;
            const r = this.getComposer(t.composerId),
              s = fD(t.uri.path).slice(1),
              {
                linesAdded: o,
                linesRemoved: a,
                composerId: c,
                generationUUID: l
              } = t;
            this.analyticsService.trackEvent("composer.diff_summary", {
              filesChanged: 1,
              linesAdded: o,
              linesRemoved: a,
              model: r?.modelConfig?.modelName ?? "",
              isAgentic: !!r?.isAgentic,
              composerRequestID: l,
              invocationID: r?.latestChatGenerationUUID,
              status: "completed",
              composerId: c
            }), this.analyticsService.trackEvent("composer.diff_file", {
              linesAdded: o,
              linesRemoved: a,
              fileExtension: s,
              composerRequestID: l,
              invocationID: r?.latestChatGenerationUUID,
              status: "completed",
              composerId: c
            }), this.trackComposerDiffEvents("accept", {
              linesAdded: o,
              linesRemoved: a,
              fileExtension: s,
              model: r?.modelConfig?.modelName,
              uiSource: "composer",
              composerRequestID: l,
              promptBarID: void 0,
              isWorktree: !!r?.gitWorktree,
              composerId: c,
              source: "composer",
              invocationID: r?.latestChatGenerationUUID
            }, t.uri.path), this.processedEvents.set(i, !0), this.aiCodeTrackingService.acceptedSuggestion({
              file: n,
              previousContent: t.previousContent,
              updatedContent: t.updatedContent,
              source: a4.COMPOSER,
              requestId: l,
              range: {
                startLineNumber: 1,
                startColumn: 1,
                endLineNumber: t.updatedContent.split(`
`).length,
                endColumn: 1
              }
            });
          }));
        }
        registerExperimentalSuggestionEvents() {
          const e = t => t.map(({
            range: n,
            rangeOffset: i = 0,
            rangeLength: r = 0,
            text: s
          }) => ({
            range: {
              start: {
                line: n.startLineNumber - 1,
                character: n.startColumn - 1
              },
              end: {
                line: n.endLineNumber - 1,
                character: n.endColumn - 1
              }
            },
            rangeOffset: i,
            rangeLength: r,
            text: s ?? ""
          }));
          this._register(this.cppEventLoggerService.onDidApplyCppEdits(t => {
            this.aiCodeTrackingService.generatedSuggestion({
              uri: t.uri.toString(),
              requestId: t.requestId,
              changes: e(t.edits),
              source: t.source === a4.TAB ? "tab" : "composer"
            });
          })), this._register(this.inlineDiffService.onDidApplyDiffEdits(t => {
            this.aiCodeTrackingService.generatedSuggestion({
              uri: t.uri.toString(),
              requestId: t.requestId,
              changes: e(t.edits),
              source: t.source === a4.TAB ? "tab" : "composer"
            });
          }));
        }
        async processDiffEvents(e, t) {
          let n = {
              linesAdded: 0,
              linesRemoved: 0,
              filesProcessed: 0
            },
            i;
          for (const r of e) {
            const s = this.composerDataService.getHandleIfLoaded(r.composerId);
            if (!s) continue;
            const o = this.composerCodeBlockService.getInlineDiff(s, r.uri);
            if (!o || !r.codeblockId) continue;
            const a = this.generateEventKey("diff-display", r.uri.path, r.generationUUID);
            if (this.processedEvents.has(a)) continue;
            const c = await this.collectDiffMetadata(r.composerId, o, r.diffInfo, r.generationUUID);
            if (!c) continue;
            i = {
              composerRequestID: r.generationUUID,
              modelName: r.modelName,
              composerId: r.composerId
            };
            let {
              linesAdded: l,
              linesRemoved: u
            } = c;
            const h = `${r.composerId}-${r.uri.path}`,
              p = this.composerTally.get(h) ?? {
                linesAdded: 0,
                linesRemoved: 0
              };
            l = Math.max(0, l - p.linesAdded), u = Math.max(0, u - p.linesRemoved), this.composerTally.set(h, {
              linesAdded: p.linesAdded + l,
              linesRemoved: p.linesRemoved + u
            }), n.linesAdded += l, n.linesRemoved += u, n.filesProcessed++, this.diffDecorationVisibilityService.shouldHideInlineDiffs() || this.analyticsService.trackEvent("composer.diff_file", {
              linesAdded: l,
              linesRemoved: u,
              fileExtension: c.fileExtension,
              composerRequestID: r.generationUUID,
              composerId: r.composerId,
              status: t
            }), this.processedEvents.set(a, !0);
          }
          n.filesProcessed > 0 && i && (this.diffDecorationVisibilityService.shouldHideInlineDiffs() || this.analyticsService.trackEvent("composer.diff_summary", {
            filesChanged: n.filesProcessed,
            linesAdded: n.linesAdded,
            linesRemoved: n.linesRemoved,
            model: i.modelName,
            isAgentic: !0,
            composerRequestID: i.composerRequestID,
            composerId: i.composerId,
            status: t
          }));
        }
        trackComposerDiffEvents(e, t, n) {
          const {
            source: i = "editor",
            fileExtension: r,
            linesAdded: s,
            linesRemoved: o,
            composerId: a
          } = t;
          this.analyticsService.trackEvent(`composer.${e}_diff`, {
            ...t,
            source: i
          }), r && this.analyticsService.trackEvent(`composer.${e}_diff_file`, {
            ...t,
            fileExtension: r
          });
          const c = `${a}-${n}`,
            l = this.composerTally.get(c);
          l && this.composerTally.set(c, {
            linesAdded: Math.max(0, l.linesAdded - s),
            linesRemoved: Math.max(0, l.linesRemoved - o)
          });
        }
        async collectDiffMetadata(e, t, n, i) {
          if (t) try {
            const r = t.changes ?? [],
              s = this.getComposer(e);
            let o = n?.change?.accepted?.length,
              a = n?.change?.rejected?.length;
            if (o === void 0 || a === void 0) {
              o = a = 0;
              for (const h of r) o += h.addedRange.endLineNumberExclusive - h.addedRange.startLineNumber, a += h.removedTextLines.length;
            }
            const c = n?.diffId ? this.inlineDiffService.getHandlerByDiffId(n.diffId) : void 0,
              l = !!c?.promptBarId,
              u = e ?? n?.composerMetadata?.composerId;
            return {
              linesAdded: o ?? 0,
              linesRemoved: a ?? 0,
              fileExtension: n?.uri ? fD(n.uri.path).slice(1) : "",
              model: l ? "default" : s?.modelConfig?.modelName,
              uiSource: l ? "cmdk" : u ? "composer" : null,
              composerRequestID: i ?? t.generationUUID,
              promptBarID: c?.promptBarId,
              isWorktree: !!s?.gitWorktree,
              source: n?.sourceContext ?? "editor",
              composerId: u
            };
          } catch (r) {
            console.error("[composer] Error collecting diff metadata:", r);
            return;
          }
        }
        generateEventKey(...e) {
          return _pe.hash(e.map(t => JSON.stringify(t)).join(":"), 0).toString();
        }
        generateRecentHash(e, {
          added: t,
          removed: n
        }) {
          return _pe.hash(`${e}${t.join(`
`)}\0\0${n.join(`
`)}`, 0);
        }
        async trackNoInlineDiffEvents(e) {
          if (Dc.localMode) return;
          const {
              contentsBefore: t,
              contentsAfter: n,
              fileExtension: i,
              composerId: r,
              composerRequestID: s,
              model: o,
              isWorktree: a,
              invocationID: c
            } = e,
            {
              linesAdded: l,
              linesRemoved: u
            } = await _cr(this.editorWorkerService, t, n).catch(() => ({
              linesAdded: 0,
              linesRemoved: 0
            }));
          this.analyticsService.trackEvent("composer.diff_file", {
            linesAdded: l,
            linesRemoved: u,
            fileExtension: i,
            composerRequestID: s,
            composerId: r,
            invocationID: c,
            status: "completed"
          }), this.analyticsService.trackEvent("composer.accept_diff_file", {
            linesAdded: l,
            linesRemoved: u,
            fileExtension: i,
            composerRequestID: s,
            composerId: r,
            model: o,
            uiSource: "composer",
            isWorktree: a,
            invocationID: c
          }), this.analyticsService.trackEvent("composer.diff_summary", {
            filesChanged: 1,
            linesAdded: l,
            linesRemoved: u,
            model: o ?? "",
            isAgentic: !0,
            composerRequestID: s,
            composerId: r,
            invocationID: c,
            status: "completed"
          }), this.analyticsService.trackEvent("composer.accept_diff", {
            linesAdded: l,
            linesRemoved: u,
            model: o ?? "",
            uiSource: "composer",
            composerRequestID: s,
            isWorktree: a,
            composerId: r,
            source: "composer",
            invocationID: c
          });
        }
      }, bcr = re([C(0, ZC), C(1, ei), C(2, Yo), C(3, zr), C(4, ju), C(5, nr), C(6, Uoe), C(7, QD), C(8, jhe), C(9, Qs), C(10, $R), C(11, lae), C(12, Qy), C(13, Soe)], bcr), un(AUn, bcr, 0);
    }
  });
async function A$_(e, t) {
  const n = jV(e);
  if (!PEi(n) || !Vue(n)) return !1;
  const i = Ae.file(n);
  try {
    const r = await t.stat(i);
    if (!r.isFile || r.isSymbolicLink) return !1;
    const s = await t.realpath(i),
      o = jV(s.fsPath);
    return PEi(o) && Vue(o);
  } catch {
    return !1;
  }
}
var R$_ = W({
  "canvasPathValidation.js"() {
    "use strict";

    I(), Qt(), S2();
  }
});
function ABo(e) {
  return RBo.get(e) ?? e;
}
function xZh(e, t) {
  return t ? e : Scr.get(e) ?? e;
}
function AZh(e) {
  return e === "Cursor Light" ? "Cursor Light High Contrast" : e;
}
var OF,
  RZh,
  MZh,
  RUn,
  DZh,
  Fp,
  q2,
  RBo,
  MBo,
  Scr,
  PZh,
  LZh,
  Eye,
  w4 = W({
    "workbenchThemeService.js"() {
      "use strict";

      I(), nt(), us(), Ir(), OF = Gr, RZh = "[", MZh = "]", RUn = "*", DZh = /\[(.+?)\]/g, Fp = (e => (e.COLOR_THEME = "workbench.colorTheme", e.FILE_ICON_THEME = "workbench.iconTheme", e.PRODUCT_ICON_THEME = "workbench.productIconTheme", e.COLOR_CUSTOMIZATIONS = "workbench.colorCustomizations", e.TOKEN_COLOR_CUSTOMIZATIONS = "editor.tokenColorCustomizations", e.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS = "editor.semanticTokenColorCustomizations", e.PREFERRED_DARK_THEME = "workbench.preferredDarkColorTheme", e.PREFERRED_LIGHT_THEME = "workbench.preferredLightColorTheme", e.PREFERRED_HC_DARK_THEME = "workbench.preferredHighContrastColorTheme", e.PREFERRED_HC_LIGHT_THEME = "workbench.preferredHighContrastLightColorTheme", e.DETECT_COLOR_SCHEME = "window.autoDetectColorScheme", e.DETECT_HC = "window.autoDetectHighContrast", e.SYSTEM_COLOR_THEME = "window.systemColorTheme", e))(Fp || {}), q2 = (e => (e.COLOR_THEME_DARK = "Cursor Dark", e.COLOR_THEME_LIGHT = "Cursor Light", e.COLOR_THEME_HC_DARK = "Default High Contrast", e.COLOR_THEME_HC_LIGHT = "Default High Contrast Light", e.COLOR_THEME_DARK_OLD = "Default Dark+", e.COLOR_THEME_LIGHT_OLD = "Default Light+", e.FILE_ICON_THEME = "vs-seti", e.PRODUCT_ICON_THEME = "Default", e))(q2 || {}), RBo = new Map([["Cursor Light Colorblind (Beta)", "Cursor Light Colorblind"]]), MBo = "glass_custom_theme_support", Scr = new Map([["Cursor Dark Colorblind", "Cursor Dark"], ["Cursor Light High Contrast", "Cursor Light"]]), PZh = {
        "activityBar.activeBorder": "#0078d4",
        "activityBar.background": "#181818",
        "activityBar.border": "#2b2b2b",
        "activityBar.foreground": "#d7d7d7",
        "activityBar.inactiveForeground": "#868686",
        "editorGroup.border": "#ffffff17",
        "editorGroupHeader.tabsBackground": "#181818",
        "editorGroupHeader.tabsBorder": "#2b2b2b",
        "statusBar.background": "#181818",
        "statusBar.border": "#2b2b2b",
        "statusBar.foreground": "#cccccc",
        "statusBar.noFolderBackground": "#1f1f1f",
        "tab.activeBackground": "#1f1f1f",
        "tab.activeBorder": "#1f1f1f",
        "tab.activeBorderTop": "#0078d4",
        "tab.activeForeground": "#ffffff",
        "tab.border": "#2b2b2b",
        "textLink.foreground": "#4daafc",
        "titleBar.activeBackground": "#181818",
        "titleBar.activeForeground": "#cccccc",
        "titleBar.border": "#2b2b2b",
        "titleBar.inactiveBackground": "#1f1f1f",
        "titleBar.inactiveForeground": "#9d9d9d",
        "welcomePage.tileBackground": "#2b2b2b"
      }, LZh = {
        "activityBar.activeBorder": "#005FB8",
        "activityBar.background": "#f8f8f8",
        "activityBar.border": "#e5e5e5",
        "activityBar.foreground": "#1f1f1f",
        "activityBar.inactiveForeground": "#616161",
        "editorGroup.border": "#e5e5e5",
        "editorGroupHeader.tabsBackground": "#f8f8f8",
        "editorGroupHeader.tabsBorder": "#e5e5e5",
        "statusBar.background": "#f8f8f8",
        "statusBar.border": "#e5e5e5",
        "statusBar.foreground": "#3b3b3b",
        "statusBar.noFolderBackground": "#f8f8f8",
        "tab.activeBackground": "#ffffff",
        "tab.activeBorder": "#f8f8f8",
        "tab.activeBorderTop": "#005fb8",
        "tab.activeForeground": "#3b3b3b",
        "tab.border": "#e5e5e5",
        "textLink.foreground": "#005fb8",
        "titleBar.activeBackground": "#f8f8f8",
        "titleBar.activeForeground": "#1e1e1e",
        "titleBar.border": "#E5E5E5",
        "titleBar.inactiveBackground": "#f8f8f8",
        "titleBar.inactiveForeground": "#8b949e",
        "welcomePage.tileBackground": "#f3f3f3"
      }, (e => {
        function t(r) {
          return r && {
            _extensionId: r.extensionId,
            _extensionIsBuiltin: r.extensionIsBuiltin,
            _extensionName: r.extensionName,
            _extensionPublisher: r.extensionPublisher
          };
        }
        e.toJSONObject = t;
        function n(r) {
          if (r && ns(r._extensionId) && kI(r._extensionIsBuiltin) && ns(r._extensionName) && ns(r._extensionPublisher)) return {
            extensionId: r._extensionId,
            extensionIsBuiltin: r._extensionIsBuiltin,
            extensionName: r._extensionName,
            extensionPublisher: r._extensionPublisher
          };
        }
        e.fromJSONObject = n;
        function i(r, s, o = !1) {
          return {
            extensionPublisher: r,
            extensionId: `${r}.${s}`,
            extensionName: s,
            extensionIsBuiltin: o
          };
        }
        e.fromName = i;
      })(Eye || (Eye = {}));
    }
  });
function DBo(e) {
  return `view.${e}.visible`;
}
function NZh(e, t, n) {
  if (!t) {
    e.set("");
    return;
  }
  const i = t.resource;
  if (i?.scheme === ft.untitled && t.editorId !== yS.id) e.set("");else {
    const r = i ? n.getEditors(i).map(s => s.id) : [];
    e.set(r.join(","));
  }
}