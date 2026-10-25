function eb0(t, e, n = {}) {
  const {
      normalizeLines: i = !0,
      isAiDeletedFile: r,
      attributeUnattributedToSingleAISource: s = !1
    } = n,
    o = !t.to || t.to === "/dev/null",
    a = o ? t.from || "" : t.to;
  if (!a) return ob0("");
  const l = a.replace(/\\/g, "/"),
    c = aCl(l);
  if (o && r?.(l)) {
    let j = 0,
      $ = 0;
    for (const H of t.chunks) for (const W of H.changes) W.type === "del" && (j++, W.content.slice(1).trim() === "" && $++);
    return {
      filePath: l,
      tabLinesAdded: 0,
      tabLinesDeleted: 0,
      composerLinesAdded: 0,
      composerLinesDeleted: j,
      humanLinesAdded: 0,
      humanLinesDeleted: 0,
      blankLinesAdded: 0,
      blankLinesDeleted: $,
      linesAdded: 0,
      linesDeleted: j,
      hashes: [],
      changeId: void 0,
      aiLineRanges: new Map(),
      isFullDeletion: !0
    };
  }
  let u = 0,
    d = 0,
    h = 0,
    p = 0,
    f = 0,
    g = 0,
    _ = 0,
    b = 0,
    y = 0,
    S = 0,
    k = 0,
    w = 0,
    T = 0,
    I = 0,
    A = 0,
    P = 0;
  const M = [],
    N = new Map(),
    O = [];
  for (const j of t.chunks) for (const $ of j.changes) {
    if ($.type === "normal") continue;
    const W = $.content.slice(1).trim() === "";
    if (!W && Cqf.includes($.content.trim())) continue;
    $.type === "add" ? (A++, W && T++) : $.type === "del" && (P++, W && I++);
    const K = rb0(l, $.content, c, e, i);
    O.push({
      line: $,
      isBlank: W,
      aiGenerated: K ? {
        hash: K.hash,
        metadata: K.metadata
      } : void 0
    });
  }
  for (let j = 0; j < O.length; j++) {
    const $ = O[j],
      {
        line: H,
        isBlank: W,
        aiGenerated: z
      } = $;
    let K = z;
    if (W && !K) {
      let G;
      for (let Q = j - 1; Q >= 0; Q--) {
        const X = O[Q];
        if (X.line.type === H.type && !X.isBlank) {
          G = X.aiGenerated;
          break;
        }
      }
      let Y;
      for (let Q = j + 1; Q < O.length; Q++) {
        const X = O[Q];
        if (X.line.type === H.type && !X.isBlank) {
          Y = X.aiGenerated;
          break;
        }
      }
      G && Y && (K = G);
    }
    if (K) {
      if (z && !W) {
        const Y = H.type === "add" ? "addition" : "deletion";
        M.push({
          hash: K.hash,
          metadata: K.metadata,
          operationType: Y
        });
      }
      const G = H.lineNumber ?? H.ln;
      if (typeof G == "number" && (H.type === "add" || H.type === "del")) {
        const Y = K.metadata.source,
          Q = Y === "composer" || Y === "cli" ? K.metadata.conversationId : void 0;
        ib0(N, Y, H.type, G, Q, K.metadata.requestId, K.metadata.model);
      }
      if (K.metadata.source === "tab") H.type === "add" ? (u++, W || _++) : (d++, W || b++);else if (K.metadata.source === "composer" || K.metadata.source === "cli") H.type === "add" ? (h++, W || y++) : (p++, W || S++);else if (K.metadata.source === "human") H.type === "add" ? (f++, W || k++) : (g++, W || w++);else {
        const Y = K.metadata.source;
      }
    }
  }
  if (s) {
    const j = u + d > 0,
      $ = h + p > 0;
    if (j !== $) {
      const W = A - T,
        z = P - I,
        K = Math.max(0, W - _ - y - k),
        G = Math.max(0, z - b - S - w);
      j ? (u += K, d += G) : (h += K, p += G);
    }
  }
  const U = M.length > 0 ? pqf(l, M) : void 0;
  return {
    filePath: l,
    tabLinesAdded: u,
    tabLinesDeleted: d,
    composerLinesAdded: h,
    composerLinesDeleted: p,
    humanLinesAdded: f,
    humanLinesDeleted: g,
    blankLinesAdded: T,
    blankLinesDeleted: I,
    linesAdded: A,
    linesDeleted: P,
    hashes: M,
    changeId: U,
    aiLineRanges: N,
    isFullDeletion: o
  };
}
function tb0(t, e, n = {}) {
  let i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0,
    l = 0,
    c = 0,
    u = 0,
    d = 0,
    h = 0;
  const p = [],
    f = [],
    g = new Map();
  for (const T of t.diff) {
    const I = eb0(T, e, n);
    f.push(I), i += I.tabLinesAdded, r += I.tabLinesDeleted, s += I.composerLinesAdded, o += I.composerLinesDeleted, a += I.humanLinesAdded, l += I.humanLinesDeleted, c += I.blankLinesAdded, u += I.blankLinesDeleted, d += I.linesAdded, h += I.linesDeleted, I.changeId && p.push(I.changeId), I.aiLineRanges.size > 0 && g.set(I.filePath, I.aiLineRanges);
  }
  let _ = 0,
    b = 0;
  for (const T of f) T.isFullDeletion && T.tabLinesAdded + T.tabLinesDeleted + T.composerLinesAdded + T.composerLinesDeleted === 0 && (_ += T.linesAdded + T.linesDeleted, b += T.blankLinesAdded + T.blankLinesDeleted);
  const S = d + h - _,
    k = i + r + s + o,
    w = S > 0 ? (k / S * 100).toFixed(2) : "0.00";
  return {
    tabLinesAdded: i,
    tabLinesDeleted: r,
    composerLinesAdded: s,
    composerLinesDeleted: o,
    humanLinesAdded: a,
    humanLinesDeleted: l,
    blankLinesAdded: c,
    blankLinesDeleted: u,
    linesAdded: d,
    linesDeleted: h,
    changeIds: p,
    files: f,
    aiPercentage: w,
    aiLineRanges: g,
    unattributedFullDeletionLines: _,
    unattributedFullDeletionBlankLines: b
  };
}
function nb0(t, e, n = {}) {
  return tb0({
    hash: "",
    diff: t
  }, e, n);
}
async function kqf(t, e) {
  const {
    gitOperations: n,
    repoRoot: i,
    commitHash: r,
    commitTimestamp: s,
    ...o
  } = e;
  if (!n) throw new Error("gitOperations is required for scoreAndAnnotateCommit");
  if (!n.getAiCodeHashes || !n.getTrackingStartTime) throw new Error("gitOperations must implement getAiCodeHashes and getTrackingStartTime");
  const a = await n.getTrackingStartTime(),
    l = await n.getAiCodeHashes(t, o, a, s);
  return Object.keys(l).length === 0 && !(o.isAiDeletedFile && t.some(h => (!h.to || h.to === "/dev/null") && o.isAiDeletedFile((h.from || "").replace(/\\/g, "/")))) ? null : {
    ...nb0(t, d => l[d], o)
  };
}
function ib0(t, e, n, i, r, s, o) {
  const a = t.get(e) ?? {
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
  }), t.set(e, a);
}
function rb0(t, e, n, i, r) {
  const s = sb0(t, e, n, r);
  for (const o of s) {
    const a = i(o);
    if (a) return {
      hash: o,
      metadata: a
    };
  }
}
function wqf(t, e) {
  const n = `${t}:${e}`;
  return mTe.hash(n, 0);
}
function sb0(t, e, n, i) {
  const r = [];
  if (r.push(wqf(t, e)), i) {
    const s = e.charAt(0),
      o = e.slice(1),
      a = KYt(o, n);
    if (a !== o) {
      const l = s + a;
      r.push(wqf(t, l));
    }
  }
  return r;
}
function ob0(t) {
  return {
    filePath: t,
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
var Cqf,
  ab0 = L({
    "score-commit.ts"() {
      "use strict";

      E(), mqf(), wgs(), HPn(), YYt(), WPn(), Cqf = ["+", "-", "\\ No newline at end of file"];
    }
  }),
  Glt = L({
    "index.ts"() {
      E(), O_0(), mqf(), F_0(), B_0(), H_0(), W_0(), wgs(), G_0(), HPn(), YYt(), Q_0(), J_0(), ab0(), WPn();
    }
  });
async function Cgs(t, e, n) {
  const i = e.split(`
`),
    r = n.split(`
`),
    s = await t.computeLinesDiff(i, r, {
      ignoreTrimWhitespace: !1,
      computeMoves: !1,
      maxComputationTimeMs: 500
    });
  let o = 0,
    a = 0;
  for (const l of s.changes) {
    for (let c = l.original.startLineNumber; c < l.original.endLineNumberExclusive; c++) {
      const u = c - 1;
      i[u].trim() && a++;
    }
    for (let c = l.modified.startLineNumber; c < l.modified.endLineNumberExclusive; c++) {
      const u = c - 1;
      r[u].trim() && o++;
    }
  }
  return {
    linesAdded: o,
    linesRemoved: a
  };
}
var lb0 = L({
    "aiCodeChangeUtils.js"() {
      "use strict";

      E();
    }
  }),
  Tqf,
  Eqf,
  Iqf,
  WPi,
  Tgs,
  Egs = L({
    "aiCodeEventTracking.js"() {
      "use strict";

      E(), Glt(), qt(), Ve(), hu(), Gl(), U4(), wPe(), PW(), ym(), Un(), kt(), Nxn(), wr(), JFe(), Ss(), jc(), ao(), bs(), $B(), PJ(), eTe(), Hl(), iS(), lb0(), Tqf = 100, Eqf = 25, Iqf = 100, WPi = Qn("aiCodeEventTrackingService"), Tgs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(), this.editorWorkerService = t, this.workspaceContextService = e, this.analyticsService = n, this.experimentService = i, this.aiService = r, this.environmentService = s, this.cppEventLoggerService = o, this.inlineDiffService = a, this.diffDecorationVisibilityService = l, this.composerDataService = c, this.composerChatService = u, this.composerCodeBlockService = d, this.composerEventService = h, this.aiCodeTrackingService = p, this.processedEvents = new Mv(Tqf), this.recentHashes = new Mv(Eqf), this.composerTally = new Mv(Iqf), !Rl.localMode && (this.registerTabEvents(), this.registerComposerDiffEvents(), this.registerExperimentalSuggestionEvents());
        }
        normalizePath(t) {
          return ZFe(this.workspaceContextService, t) ?? t;
        }
        getComposer(t) {
          return t ? this.composerDataService.getComposerDataIfLoaded(t) : void 0;
        }
        registerTabEvents() {
          this._register(this.cppEventLoggerService.onDidSuggestCpp(async ({
            file: t,
            previousContent: e,
            updatedContent: n,
            cppSource: i,
            requestId: r
          }) => {
            const s = ZL(t).slice(1),
              {
                linesAdded: o,
                linesRemoved: a
              } = await Cgs(this.editorWorkerService, e, n).catch(() => ({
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
          })), this._register(this.cppEventLoggerService.onDidAcceptAiContent(async t => {
            const {
                file: e,
                previousContent: n,
                updatedContent: i,
                cppSource: r,
                source: s,
                requestId: o
              } = t,
              a = ZL(e).slice(1),
              l = this.normalizePath(e);
            await Promise.all([this.aiCodeTrackingService.storeGeneratedContent(l, n, i, {
              source: s,
              fileExtension: a,
              fileName: l,
              requestId: o
            }).catch(c => console.error("[AiCodeTracking] Error storing:", c)), Cgs(this.editorWorkerService, n, i).then(({
              linesAdded: c,
              linesRemoved: u
            }) => {
              this.analyticsService.trackEvent("tab.accept", {
                linesAdded: c,
                linesRemoved: u,
                fileExtension: a,
                requestId: o,
                model: "tab",
                cppSource: r
              });
            }).catch(c => console.error("[AiCodeTracking] Error calculating lines:", c))]), this.aiCodeTrackingService.acceptedSuggestion({
              ...t,
              file: l
            });
          })), this._register(this.cppEventLoggerService.onDidRejectCpp(async ({
            file: t,
            previousContent: e,
            updatedContent: n,
            cppSource: i,
            requestId: r
          }) => {
            const s = ZL(t).slice(1),
              {
                linesAdded: o,
                linesRemoved: a
              } = await Cgs(this.editorWorkerService, e, n).catch(() => ({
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
          const t = this.environmentService.isGlass ? sn.filter(this.composerEventService.onDidFinishStreamChatForWorkspace, e => e.workspaceIdentifier.id === this.workspaceContextService.getWorkspace().id) : this.composerEventService.onDidFinishStreamChat;
          this._register(this.inlineDiffService.onDidAcceptDiff(async e => {
            const n = this.normalizePath(e.uri.path);
            if (e.change) {
              if (e.change.accepted.length === 0 && e.change.rejected.length === 0) return;
              const o = this.generateRecentHash(n, {
                added: e.change.accepted,
                removed: e.change.rejected
              });
              if (this.recentHashes.has(o)) return;
              this.recentHashes.set(o, !0);
            }
            const i = this.generateEventKey("full-diff", n, e.requestId);
            if (this.processedEvents.has(i)) return;
            const r = this.getComposer(e.composerMetadata?.composerId),
              s = await this.collectDiffMetadata(e.composerMetadata?.composerId, e.inlineDiff, e, e.requestId).catch(() => {});
            if (s) {
              const o = e.change?.accepted?.length ?? s.linesAdded,
                a = e.change?.rejected?.length ?? s.linesRemoved;
              (o > 0 || a > 0) && this.trackComposerDiffEvents("accept", {
                ...s,
                composerId: e.composerMetadata?.composerId,
                linesAdded: o,
                linesRemoved: a,
                invocationID: r?.latestChatGenerationUUID
              }, e.uri.path);
            }
            this.processedEvents.set(i, !0), this.aiCodeTrackingService.acceptedSuggestion({
              ...e,
              file: n
            });
          })), this._register(this.inlineDiffService.onDidAcceptPartialDiff(async e => {
            const n = this.normalizePath(e.diffInfo.uri.path),
              i = this.generateEventKey("partial-diff", n, e.requestId, e.change);
            if (this.processedEvents.has(i) || this.processedEvents.has(this.generateEventKey("full-diff", n, e.requestId))) return;
            const r = this.generateRecentHash(n, {
              added: e.change.accepted,
              removed: e.change.rejected
            });
            if (this.recentHashes.has(r)) return;
            const s = this.getComposer(e.diffInfo.composerMetadata?.composerId),
              o = await this.collectDiffMetadata(e.diffInfo.composerMetadata?.composerId, e.inlineDiff, e.diffInfo, e.requestId).catch(() => {});
            o && this.trackComposerDiffEvents("accept", {
              ...o,
              composerId: e.diffInfo.composerMetadata?.composerId,
              linesAdded: e.change.accepted.length,
              linesRemoved: e.change.rejected.length,
              invocationID: s?.latestChatGenerationUUID
            }, e.diffInfo.uri.path), this.processedEvents.set(i, !0), this.recentHashes.set(r, !0), this.aiCodeTrackingService.acceptedSuggestion({
              ...e,
              file: n
            });
          })), this._register(this.inlineDiffService.onDidRejectDiff(async e => {
            const n = this.getComposer(e.composerMetadata?.composerId),
              i = await this.collectDiffMetadata(e.composerMetadata?.composerId, e.inlineDiff, e).catch(() => {});
            i && this.trackComposerDiffEvents("reject", {
              ...i,
              composerId: e.composerMetadata?.composerId,
              linesAdded: e.change?.accepted?.length ?? i.linesAdded,
              linesRemoved: e.change?.rejected?.length ?? i.linesRemoved,
              source: e.sourceContext,
              invocationID: n?.latestChatGenerationUUID
            }, e.uri.path);
          })), this._register(this.inlineDiffService.onDidRejectPartialDiff(async e => {
            const n = this.getComposer(e.diffInfo.composerMetadata?.composerId),
              i = await this.collectDiffMetadata(e.diffInfo.composerMetadata?.composerId, e.inlineDiff, e.diffInfo).catch(() => {});
            i && this.trackComposerDiffEvents("reject", {
              ...i,
              composerId: e.diffInfo.composerMetadata?.composerId,
              source: e.diffInfo.sourceContext,
              invocationID: n?.latestChatGenerationUUID
            }, e.diffInfo.uri.path);
          })), this._register(t(async e => {
            e.diffEvents.length > 0 && (e.isErrored || e.isAborted) && (await this.processDiffEvents(e.diffEvents, e.isAborted ? "aborted" : "errored").catch(n => console.error("[AiCodeTracking] Error processing diff events:", n)));
          })), this._register(this.composerChatService.onDidDisplayDiffs(async e => {
            await this.processDiffEvents(e, "completed").catch(n => console.error("[AiCodeTracking] Error processing diff events:", n));
          })), this._register(this.composerEventService.onDidAcceptDiffWithoutInline(async e => {
            const n = this.normalizePath(e.uri.path),
              i = this.generateEventKey("no-inline-diff", n, e.generationUUID);
            if (this.processedEvents.has(i)) return;
            const r = this.getComposer(e.composerId),
              s = ZL(e.uri.path).slice(1),
              {
                linesAdded: o,
                linesRemoved: a,
                composerId: l,
                generationUUID: c
              } = e;
            this.analyticsService.trackEvent("composer.diff_summary", {
              filesChanged: 1,
              linesAdded: o,
              linesRemoved: a,
              model: r?.modelConfig?.modelName ?? "",
              isAgentic: !!r?.isAgentic,
              composerRequestID: c,
              invocationID: r?.latestChatGenerationUUID,
              status: "completed",
              composerId: l
            }), this.analyticsService.trackEvent("composer.diff_file", {
              linesAdded: o,
              linesRemoved: a,
              fileExtension: s,
              composerRequestID: c,
              invocationID: r?.latestChatGenerationUUID,
              status: "completed",
              composerId: l
            }), this.trackComposerDiffEvents("accept", {
              linesAdded: o,
              linesRemoved: a,
              fileExtension: s,
              model: r?.modelConfig?.modelName,
              uiSource: "composer",
              composerRequestID: c,
              promptBarID: void 0,
              isWorktree: !!r?.gitWorktree,
              composerId: l,
              source: "composer",
              invocationID: r?.latestChatGenerationUUID
            }, e.uri.path), this.processedEvents.set(i, !0), this.aiCodeTrackingService.acceptedSuggestion({
              file: n,
              previousContent: e.previousContent,
              updatedContent: e.updatedContent,
              source: dG.COMPOSER,
              requestId: c,
              range: {
                startLineNumber: 1,
                startColumn: 1,
                endLineNumber: e.updatedContent.split(`
`).length,
                endColumn: 1
              }
            });
          }));
        }
        registerExperimentalSuggestionEvents() {
          const t = e => e.map(({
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
          this._register(this.cppEventLoggerService.onDidApplyCppEdits(e => {
            this.aiCodeTrackingService.generatedSuggestion({
              uri: e.uri.toString(),
              requestId: e.requestId,
              changes: t(e.edits),
              source: e.source === dG.TAB ? "tab" : "composer"
            });
          })), this._register(this.inlineDiffService.onDidApplyDiffEdits(e => {
            this.aiCodeTrackingService.generatedSuggestion({
              uri: e.uri.toString(),
              requestId: e.requestId,
              changes: t(e.edits),
              source: e.source === dG.TAB ? "tab" : "composer"
            });
          }));
        }
        async processDiffEvents(t, e) {
          let n = {
              linesAdded: 0,
              linesRemoved: 0,
              filesProcessed: 0
            },
            i;
          for (const r of t) {
            const s = this.composerDataService.getHandleIfLoaded(r.composerId);
            if (!s) continue;
            const o = this.composerCodeBlockService.getInlineDiff(s, r.uri);
            if (!o || !r.codeblockId) continue;
            const a = this.generateEventKey("diff-display", r.uri.path, r.generationUUID);
            if (this.processedEvents.has(a)) continue;
            const l = await this.collectDiffMetadata(r.composerId, o, r.diffInfo, r.generationUUID);
            if (!l) continue;
            i = {
              composerRequestID: r.generationUUID,
              modelName: r.modelName,
              composerId: r.composerId
            };
            let {
              linesAdded: c,
              linesRemoved: u
            } = l;
            const d = `${r.composerId}-${r.uri.path}`,
              h = this.composerTally.get(d) ?? {
                linesAdded: 0,
                linesRemoved: 0
              };
            c = Math.max(0, c - h.linesAdded), u = Math.max(0, u - h.linesRemoved), this.composerTally.set(d, {
              linesAdded: h.linesAdded + c,
              linesRemoved: h.linesRemoved + u
            }), n.linesAdded += c, n.linesRemoved += u, n.filesProcessed++, this.diffDecorationVisibilityService.shouldHideInlineDiffs() || this.analyticsService.trackEvent("composer.diff_file", {
              linesAdded: c,
              linesRemoved: u,
              fileExtension: l.fileExtension,
              composerRequestID: r.generationUUID,
              composerId: r.composerId,
              status: e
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
            status: e
          }));
        }
        trackComposerDiffEvents(t, e, n) {
          const {
            source: i = "editor",
            fileExtension: r,
            linesAdded: s,
            linesRemoved: o,
            composerId: a
          } = e;
          this.analyticsService.trackEvent(`composer.${t}_diff`, {
            ...e,
            source: i
          }), r && this.analyticsService.trackEvent(`composer.${t}_diff_file`, {
            ...e,
            fileExtension: r
          });
          const l = `${a}-${n}`,
            c = this.composerTally.get(l);
          c && this.composerTally.set(l, {
            linesAdded: Math.max(0, c.linesAdded - s),
            linesRemoved: Math.max(0, c.linesRemoved - o)
          });
        }
        async collectDiffMetadata(t, e, n, i) {
          if (e) try {
            const r = e.changes ?? [],
              s = this.getComposer(t);
            let o = n?.change?.accepted?.length,
              a = n?.change?.rejected?.length;
            if (o === void 0 || a === void 0) {
              o = a = 0;
              for (const d of r) o += d.addedRange.endLineNumberExclusive - d.addedRange.startLineNumber, a += d.removedTextLines.length;
            }
            const l = n?.diffId ? this.inlineDiffService.getHandlerByDiffId(n.diffId) : void 0,
              c = !!l?.promptBarId,
              u = t ?? n?.composerMetadata?.composerId;
            return {
              linesAdded: o ?? 0,
              linesRemoved: a ?? 0,
              fileExtension: n?.uri ? ZL(n.uri.path).slice(1) : "",
              model: c ? "default" : s?.modelConfig?.modelName,
              uiSource: c ? "cmdk" : u ? "composer" : null,
              composerRequestID: i ?? e.generationUUID,
              promptBarID: l?.promptBarId,
              isWorktree: !!s?.gitWorktree,
              source: n?.sourceContext ?? "editor",
              composerId: u
            };
          } catch (r) {
            console.error("[composer] Error collecting diff metadata:", r);
            return;
          }
        }
        generateEventKey(...t) {
          return mTe.hash(t.map(e => JSON.stringify(e)).join(":"), 0).toString();
        }
        generateRecentHash(t, {
          added: e,
          removed: n
        }) {
          return mTe.hash(`${t}${e.join(`
`)}\0\0${n.join(`
`)}`, 0);
        }
        async trackNoInlineDiffEvents(t) {
          if (Rl.localMode) return;
          const {
              contentsBefore: e,
              contentsAfter: n,
              fileExtension: i,
              composerId: r,
              composerRequestID: s,
              model: o,
              isWorktree: a,
              invocationID: l
            } = t,
            {
              linesAdded: c,
              linesRemoved: u
            } = await Cgs(this.editorWorkerService, e, n).catch(() => ({
              linesAdded: 0,
              linesRemoved: 0
            }));
          this.analyticsService.trackEvent("composer.diff_file", {
            linesAdded: c,
            linesRemoved: u,
            fileExtension: i,
            composerRequestID: s,
            composerId: r,
            invocationID: l,
            status: "completed"
          }), this.analyticsService.trackEvent("composer.accept_diff_file", {
            linesAdded: c,
            linesRemoved: u,
            fileExtension: i,
            composerRequestID: s,
            composerId: r,
            model: o,
            uiSource: "composer",
            isWorktree: a,
            invocationID: l
          }), this.analyticsService.trackEvent("composer.diff_summary", {
            filesChanged: 1,
            linesAdded: c,
            linesRemoved: u,
            model: o ?? "",
            isAgentic: !0,
            composerRequestID: s,
            composerId: r,
            invocationID: l,
            status: "completed"
          }), this.analyticsService.trackEvent("composer.accept_diff", {
            linesAdded: c,
            linesRemoved: u,
            model: o ?? "",
            uiSource: "composer",
            composerRequestID: s,
            isWorktree: a,
            composerId: r,
            source: "composer",
            invocationID: l
          });
        }
      }, Tgs = Ae([F(0, CD), F(1, kr), F(2, Zr), F(3, Pr), F(4, Ql), F(5, cs), F(6, kbe), F(7, RO), F(8, RCe), F(9, no), F(10, L0), F(11, Gbe), F(12, Xb), F(13, sbe)], Tgs), Cn(WPi, Tgs, 0);
    }
  });
async function cb0(t, e) {
  const n = rne(t);
  if (!aMr(n) || !M0e(n)) return !1;
  const i = st.file(n);
  try {
    const r = await e.stat(i);
    if (!r.isFile || r.isSymbolicLink) return !1;
    const s = await e.realpath(i),
      o = rne(s.fsPath);
    return aMr(o) && M0e(o);
  } catch {
    return !1;
  }
}
var ub0 = L({
  "canvasPathValidation.js"() {
    "use strict";

    E(), Sn(), ID();
  }
});
function GPi(t) {
  return cCl.get(t) ?? t;
}
function GPn(t, e) {
  return e ? t : VPi.get(t) ?? t;
}
function lCl(t) {
  return t === "Cursor Light" ? "Cursor Light High Contrast" : t;
}
var M$,
  xqf,
  Aqf,
  qPi,
  Rqf,
  yh,
  fI,
  cCl,
  zPi,
  VPi,
  Pqf,
  Mqf,
  fTe,
  DF = L({
    "workbenchThemeService.js"() {
      "use strict";

      E(), kt(), jl(), Eo(), M$ = Ul, xqf = "[", Aqf = "]", qPi = "*", Rqf = /\[(.+?)\]/g, yh = (t => (t.COLOR_THEME = "workbench.colorTheme", t.FILE_ICON_THEME = "workbench.iconTheme", t.PRODUCT_ICON_THEME = "workbench.productIconTheme", t.COLOR_CUSTOMIZATIONS = "workbench.colorCustomizations", t.TOKEN_COLOR_CUSTOMIZATIONS = "editor.tokenColorCustomizations", t.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS = "editor.semanticTokenColorCustomizations", t.PREFERRED_DARK_THEME = "workbench.preferredDarkColorTheme", t.PREFERRED_LIGHT_THEME = "workbench.preferredLightColorTheme", t.PREFERRED_HC_DARK_THEME = "workbench.preferredHighContrastColorTheme", t.PREFERRED_HC_LIGHT_THEME = "workbench.preferredHighContrastLightColorTheme", t.DETECT_COLOR_SCHEME = "window.autoDetectColorScheme", t.DETECT_HC = "window.autoDetectHighContrast", t.SYSTEM_COLOR_THEME = "window.systemColorTheme", t))(yh || {}), fI = (t => (t.COLOR_THEME_DARK = "Cursor Dark", t.COLOR_THEME_LIGHT = "Cursor Light", t.COLOR_THEME_HC_DARK = "Default High Contrast", t.COLOR_THEME_HC_LIGHT = "Default High Contrast Light", t.COLOR_THEME_DARK_OLD = "Default Dark+", t.COLOR_THEME_LIGHT_OLD = "Default Light+", t.FILE_ICON_THEME = "vs-seti", t.PRODUCT_ICON_THEME = "Default", t))(fI || {}), cCl = new Map([["Cursor Light Colorblind (Beta)", "Cursor Light Colorblind"]]), zPi = "glass_custom_theme_support", VPi = new Map([["Cursor Dark Colorblind", "Cursor Dark"], ["Cursor Light High Contrast", "Cursor Light"]]), Pqf = {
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
      }, Mqf = {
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
      }, (t => {
        function e(r) {
          return r && {
            _extensionId: r.extensionId,
            _extensionIsBuiltin: r.extensionIsBuiltin,
            _extensionName: r.extensionName,
            _extensionPublisher: r.extensionPublisher
          };
        }
        t.toJSONObject = e;
        function n(r) {
          if (r && Zo(r._extensionId) && lP(r._extensionIsBuiltin) && Zo(r._extensionName) && Zo(r._extensionPublisher)) return {
            extensionId: r._extensionId,
            extensionIsBuiltin: r._extensionIsBuiltin,
            extensionName: r._extensionName,
            extensionPublisher: r._extensionPublisher
          };
        }
        t.fromJSONObject = n;
        function i(r, s, o = !1) {
          return {
            extensionPublisher: r,
            extensionId: `${r}.${s}`,
            extensionName: s,
            extensionIsBuiltin: o
          };
        }
        t.fromName = i;
      })(fTe || (fTe = {}));
    }
  });
function db0(t) {
  return `view.${t}.visible`;
}
function Dqf(t, e, n) {
  if (!e) {
    t.set("");
    return;
  }
  const i = e.resource;
  if (i?.scheme === Mt.untitled && e.editorId !== lT.id) t.set("");else {
    const r = i ? n.getEditors(i).map(s => s.id) : [];
    t.set(r.join(","));
  }
}