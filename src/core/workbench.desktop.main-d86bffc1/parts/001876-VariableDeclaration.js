var R4h,
  uN_ = W({
    "cloudSubagentTranscriptProjection.js"() {
      "use strict";

      I(), Np(), Md(), Nu(), qm(), If(), qTo(), dH(), KLo(), R4h = class {
        constructor(e) {
          this.options = e, this.processedOffsets = new Set(), this.toolCallIds = new Set(), this.toolMessageIndexByCallId = new Map(), this.messages = [], this.pendingWork = Promise.resolve(), this.isPlainAiGenerating = !1, this.hasLiveOverlay = !1, this.hasSeenTargetMessage = !1, this.lastInteractionCompletedPlainAi = !1, this.fallbackStartTurnIndex = e.fallbackStartTurnIndex;
        }
        setFallbackStartTurnIndex(e) {
          this.fallbackStartTurnIndex = e;
        }
        seedFromState(e, t) {
          return this.enqueue(async () => {
            (await this.seedFromStateNow(e)) && t !== void 0 && this.processedOffsets.add(t);
          });
        }
        applyInteractionUpdate(e, t) {
          return this.enqueue(async () => {
            if (t !== void 0) {
              if (this.processedOffsets.has(t)) return;
              this.processedOffsets.add(t);
            }
            await this.applyInteractionUpdateNow(e);
          });
        }
        whenIdle() {
          return this.pendingWork;
        }
        getFinalMessage() {
          return zLo(this.messages);
        }
        getToolCallCount() {
          return this.toolCallIds.size;
        }
        enqueue(e) {
          return this.pendingWork = this.pendingWork.then(e).catch(t => {
            this.options.structuredLogService.warn("background_composer", "CloudSubagentTranscriptProjection: failed to project cloud subagent update", {
              error: t instanceof Error ? t.message : String(t),
              toolCallId: this.options.toolCallId
            });
          }), this.pendingWork;
        }
        async seedFromStateNow(e) {
          if (this.hasLiveOverlay) return !1;
          const t = await A4h(this.options.blobStore, e, this.options.targetMessageId);
          t !== void 0 && (this.hasSeenTargetMessage = !0);
          const n = t ?? Math.max(0, Math.min(this.fallbackStartTurnIndex, e.turns.length));
          if (n >= e.turns.length) return this.hasSeenTargetMessage || this.clearCheckpointProjection(), !0;
          const i = await eEe({
            conversationState: e,
            blobStore: this.options.blobStore,
            instantiationService: this.options.instantiationService,
            selectedContextService: this.options.selectedContextService,
            structuredLogService: this.options.structuredLogService,
            turnIndices: Array.from({
              length: e.turns.length - n
            }, (s, o) => n + o),
            shouldSetServerBubbleId: !1,
            enableLazyStepLoading: !1,
            onlyLastStepForCompletedTurns: !1,
            conversationParentAgentId: this.options.parentConversationId
          });
          this.messages.length = 0;
          for (const s of i.conversationHeaders) {
            const o = i.conversationMap[s.bubbleId];
            o !== void 0 && this.messages.push(o);
          }
          this.rebuildToolCallIndexes();
          const r = this.messages[this.messages.length - 1];
          return this.isPlainAiGenerating = r?.type === kr.AI && r.capabilityType === void 0 && !this.lastInteractionCompletedPlainAi, !0;
        }
        async applyInteractionUpdateNow(e) {
          if (e.message.case === "userMessageAppended") {
            e.message.value.userMessage?.messageId === this.options.targetMessageId && (this.hasSeenTargetMessage = !0, this.isPlainAiGenerating = !1);
            return;
          }
          if (this.hasSeenTargetMessage) switch (e.message.case) {
            case "textDelta":
              this.lastInteractionCompletedPlainAi = !1, this.appendTextDelta(e.message.value.text);
              return;
            case "toolCallStarted":
              this.lastInteractionCompletedPlainAi = !0, await this.upsertToolCall(e.message.value.callId, e.message.value.toolCall);
              return;
            case "toolCallCompleted":
              this.lastInteractionCompletedPlainAi = !0, await this.upsertToolCall(e.message.value.callId, e.message.value.toolCall);
              return;
            case "stepCompleted":
              this.lastInteractionCompletedPlainAi = !0, this.isPlainAiGenerating = !1;
              return;
            case "turnEnded":
              this.lastInteractionCompletedPlainAi = !0, this.isPlainAiGenerating = !1;
              return;
            default:
              return;
          }
        }
        appendTextDelta(e) {
          if (e.length === 0) return;
          this.hasLiveOverlay = !0;
          const t = this.messages[this.messages.length - 1];
          (t?.type !== kr.AI || t.capabilityType !== void 0 || !this.isPlainAiGenerating) && this.messages.push({
            ...Ef(),
            codeBlocks: [],
            type: kr.AI,
            text: ""
          });
          const n = this.messages[this.messages.length - 1];
          n?.type !== kr.AI || n.capabilityType !== void 0 || (n.text = `${n.text}${e}`, this.isPlainAiGenerating = !0);
        }
        async upsertToolCall(e, t) {
          if (!e || t === void 0) return;
          this.toolCallIds.add(e), this.isPlainAiGenerating = !1;
          let n;
          try {
            const r = await U5n(t, e, this.options.instantiationService, {
              conversationParentAgentId: this.options.parentConversationId
            });
            n = {
              ...Ef(),
              codeBlocks: [],
              type: kr.AI,
              text: "",
              capabilityType: fs.TOOL_FORMER,
              toolFormerData: r
            };
          } catch (r) {
            if (!(r instanceof Error && r.message.includes("Unsupported tool type"))) throw r;
          }
          if (n === void 0) return;
          cN_(t) && (this.hasLiveOverlay = !0);
          const i = this.toolMessageIndexByCallId.get(e);
          if (i !== void 0) {
            const r = this.messages[i];
            this.messages[i] = {
              ...n,
              bubbleId: r?.bubbleId ?? n.bubbleId
            };
            return;
          }
          this.toolMessageIndexByCallId.set(e, this.messages.length), this.messages.push(n);
        }
        rebuildToolCallIndexes() {
          this.toolMessageIndexByCallId.clear(), this.toolCallIds.clear();
          for (let e = 0; e < this.messages.length; e++) {
            const t = this.messages[e].toolFormerData?.toolCallId;
            t && (this.toolCallIds.add(t), this.toolMessageIndexByCallId.set(t, e));
          }
        }
        clearCheckpointProjection() {
          this.messages.length = 0, this.toolMessageIndexByCallId.clear(), this.toolCallIds.clear(), this.isPlainAiGenerating = !1;
        }
      };
    }
  });
function M4h(e, t, n) {
  e.get(t) === n && (e.deleteAndLeak(t), DCe(n));
}
var dN_ = W({
    "releaseSessionCancelHandle.js"() {
      "use strict";

      I(), we();
    }
  }),
  XNe,
  bTt = W({
    "agentAnalyticsOperationsService.js"() {
      "use strict";

      I(), nt(), XNe = vn("agentAnalyticsOperationsService");
    }
  }),
  YLo,
  D4h,
  P4h,
  u4n,
  L4h,
  N4h,
  XLo,
  O4h,
  F4h,
  B4h,
  yTt,
  qrr = W({
    "conversationClassificationService.js"() {
      "use strict";

      I(), B1t(), Md(), E1(), Np(), ro(), hm(), wo(), qE(), t9(), gn(), we(), lc(), bTt(), Wi(), Mn(), nt(), rl(), DA(), Ks(), Nd(), I1(), Bte(), Vn(), Tu(), lT(), y3n(), b3n(), di(), UR(), pEe(), YLo = "agentKv:blob:", D4h = "agentKv:checkpoint:", P4h = class {
        constructor(e, t) {
          this.storageService = e, this.composerDataService = t;
        }
        async listConversations(e) {
          const t = this.composerDataService.allComposersData.allComposers,
            n = [];
          for (const i of t) {
            if (i.type !== "head") continue;
            const r = await this.getLatestCheckpoint(e, i.composerId);
            let s = 0;
            r && (s = r.rootPromptMessagesJson.length), n.push({
              conversationId: i.composerId,
              lastUpdatedAt: i.lastUpdatedAt || i.createdAt || Date.now(),
              messageCount: s
            });
          }
          return n.sort((i, r) => r.lastUpdatedAt - i.lastUpdatedAt);
        }
        async getLatestCheckpoint(e, t) {
          try {
            const n = `${D4h}${t}`,
              i = await this.storageService.cursorDiskKVGet(n);
            if (!i) return;
            const r = Hq(i),
              s = `${YLo}${av(r)}`,
              o = await this.storageService.cursorDiskKVGet(s);
            if (!o) return;
            const a = Hq(o);
            return ig.fromBinary(a);
          } catch {
            return;
          }
        }
      }, u4n = vn("conversationClassificationService"), L4h = 600 * 1e3, N4h = .1, XLo = 10, O4h = 1e3, F4h = "conversationClassificationScoredConversations", B4h = 30 * 1e3, yTt = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(), this.composerDataService = e, this.composerModesService = t, this.experimentService = n, this.lifecycleService = i, this.devConsoleService = r, this.storageService = s, this.instantiationService = o, this.gitOperationsService = a, this.workspaceContextService = c, this.fileService = l, this.pathService = u, this.adminSettingsService = h, this.cursorAuthenticationService = p, this.privateInferenceEnablementService = g, this.pollingTimer = this._register(new on()), this.scoredConversations = new ug(O4h), this.inFlightClassifications = new Map();
          const f = {
              getBlob: async (b, y) => {
                const w = `${YLo}${av(y)}`,
                  E = await this.storageService.cursorDiskKVGet(w);
                if (E) try {
                  return Hq(E);
                } catch {
                  return;
                }
              }
            },
            v = new P4h(this.storageService, this.composerDataService);
          this.transcriptLoader = new nPh(f, v), this.backendClient = this.instantiationService.createInstance(fb, {
            service: wVt
          }), this.backendClient.createServer(), this.loadScoredConversations(), this._register(r.register("classifyRecentConversations", async () => {
            console.log("[ConversationClassification] Manually triggering classification for recent conversations...");
            try {
              await this.classifyConversations({
                force: !0
              });
              const b = this.scoredConversations.size;
              return console.log(`[ConversationClassification] Classification complete. Total conversations scored: ${b}`), {
                message: "Classification triggered",
                conversationsScored: b
              };
            } catch (b) {
              return console.error("[ConversationClassification] Error during manual classification:", b), {
                error: String(b)
              };
            }
          })), this.lifecycleService.when(2).then(() => {
            this._store.isDisposed || this.experimentService.checkFeatureGate("cursor_blame", {
              disableExposureLog: !1
            }) && this.adminSettingsService.isCursorBlameEnabledForTeam() && this.scheduleNextPoll();
          }), this._register(this.storageService.onWillSaveState(() => this.saveScoredConversations())), this._register(en(() => {
            for (const b of this.inFlightClassifications.values()) b.abort();
            this.inFlightClassifications.clear(), this.saveScoredConversations();
          }));
        }
        scheduleNextPoll() {
          if (this._store.isDisposed) return;
          const e = (Math.random() * 2 - 1) * N4h,
            t = Math.floor(L4h * (1 + e));
          this.pollingTimer.value = nl(() => {
            this.pollingTimer.clear(), this.pollAndScheduleNext();
          }, t);
        }
        async pollAndScheduleNext() {
          try {
            await this.classifyConversations();
          } catch (e) {
            console.error("[ConversationClassification] Error during classification polling:", e);
          } finally {
            !this._store.isDisposed && this.experimentService.checkFeatureGate("cursor_blame", {
              disableExposureLog: !1
            }) && this.adminSettingsService.isCursorBlameEnabledForTeam() && this.scheduleNextPoll();
          }
        }
        async classifyConversations(e) {
          if (e?.force !== !0 && (!this.experimentService.checkFeatureGate("cursor_blame", {
            disableExposureLog: !1
          }) || !this.adminSettingsService.isCursorBlameEnabledForTeam())) return;
          const t = Vh(),
            n = this.composerDataService.allComposersData.allComposers,
            i = [];
          for (const a of n) a.type === "head" && i.push({
            conversationId: a.composerId,
            lastUpdatedAt: a.lastUpdatedAt || a.createdAt || Date.now(),
            title: a.name
          });
          const r = i.sort((a, c) => c.lastUpdatedAt - a.lastUpdatedAt).slice(0, XLo * 10);
          let s = [];
          for (const a of r) (e?.force || this.shouldScoreConversation(a)) && s.push(a);
          s = s.sort((a, c) => {
            const l = this.scoredConversations.get(a.conversationId),
              u = this.scoredConversations.get(c.conversationId),
              h = l === void 0;
            return h !== (u === void 0) ? h ? -1 : 1 : c.lastUpdatedAt - a.lastUpdatedAt;
          });
          const o = s.slice(0, XLo);
          for (const a of o) this.classifySingleConversation(a.conversationId);
        }
        async classifyConversationsByIds(e) {
          if (!this.experimentService.checkFeatureGate("cursor_blame", {
            disableExposureLog: !1
          }) || !this.adminSettingsService.isCursorBlameEnabledForTeam() || e.length === 0) return;
          const t = [...new Set(e)];
          for (const n of t) this.classifySingleConversation(n);
        }
        shouldScoreConversation(e) {
          const t = this.scoredConversations.get(e.conversationId);
          return t === void 0 ? !0 : e.lastUpdatedAt > t;
        }
        async readTranscriptFromDisk(e) {
          try {
            const t = this.workspaceContextService.getWorkspace(),
              n = await o$e(t, this.pathService);
            return (await APh(this.fileService, r$e({
              transcriptsDir: n,
              conversationId: e,
              preferJsonl: !0
            }), {
              maxBytes: mRo,
              headBytes: gRo
            }))?.content;
          } catch {
            return;
          }
        }
        classifySingleConversation(e) {
          const t = this.inFlightClassifications.get(e);
          t && t.abort();
          const n = new AbortController();
          this.inFlightClassifications.set(e, n);
          const i = n.signal,
            r = rn.setTimeout(() => {
              n.abort();
            }, B4h);
          this.doClassifyConversation(e, i).finally(() => {
            rn.clearTimeout(r), this.inFlightClassifications.get(e) === n && this.inFlightClassifications.delete(e), this.scoredConversations.set(e, Date.now());
          });
        }
        async doClassifyConversation(e, t) {
          const n = !XD(this.privateInferenceEnablementService, "conversation-classification");
          if (Dc.localMode || n || t.aborted) return;
          const i = await this.readTranscriptFromDisk(e).catch(() => {}),
            r = this.composerDataService.getComposerDataIfLoaded(e),
            o = this.composerModesService.getComposerUnifiedMode(e) || "unknown",
            a = r?.modelConfig?.modelName || "unknown",
            c = r?.name || void 0,
            l = r?.lastUpdatedAt || r?.createdAt || Date.now();
          this.backendClient.get().then(u => u.ingestConversation(new d_o({
            conversationId: e,
            transcript: i?.trim() || "",
            transcriptJson: "",
            mode: o,
            model: a,
            lastUpdatedAt: BigInt(l)
          }))).then(u => {
            u.success && u.summary && this.gitOperationsService.storeConversationSummary({
              conversationId: e,
              title: c ?? null,
              tldr: u.summary ?? null,
              overview: u.detailedSummary ?? null,
              summaryBullets: [],
              model: a !== "unknown" ? a : null,
              mode: o !== "unknown" ? o : null,
              updatedAt: l
            }).catch(h => {
              console.debug("[ConversationClassification] Failed to store summary locally:", e, h);
            });
          }).catch(u => {
            console.debug("[ConversationClassification] Fire-and-forget summarization failed (non-fatal):", e, u);
          }), this.scoredConversations.set(e, Date.now());
        }
        loadScoredConversations() {
          const e = this.storageService.get(yTt.STORAGE_KEY, 0, "");
          if (e) try {
            const t = JSON.parse(e);
            if (Array.isArray(t)) {
              this.scoredConversations.clear();
              for (const n of t) n && typeof n.conversationId == "string" && typeof n.timestamp == "number" && this.scoredConversations.set(n.conversationId, n.timestamp);
            }
          } catch (t) {
            console.error("[ConversationClassification] Error parsing stored scored conversations:", t);
          }
        }
        saveScoredConversations() {
          try {
            const e = Array.from(this.scoredConversations.entries()).map(([t, n]) => ({
              conversationId: t,
              timestamp: n
            }));
            this.storageService.store(yTt.STORAGE_KEY, JSON.stringify(e), 0, 1);
          } catch (e) {
            console.error("[ConversationClassification] Error saving scored conversations:", e);
          }
        }
      }, yTt.STORAGE_KEY = F4h, yTt = re([C(0, Qs), C(1, PC), C(2, zr), C(3, Ed), C(4, I8), C(5, _n), C(6, wt), C(7, XNe), C(8, ei), C(9, Mi), C(10, ql), C(11, kw), C(12, Xs), C(13, A1)], yTt), un(u4n, yTt, 0);
    }
  });
function hN_(e) {
  return e.replace(U4h, function (t, n, i, r, s, o) {
    if (r) return "";
    if (s) {
      const a = s.length;
      return s[a - 1] === `
` ? s[a - 2] === "\r" ? `\r
` : `
` : "";
    } else return o ? t.substring(1) : t;
  });
}
function Qit(e) {
  const t = hN_(e);
  try {
    return JSON.parse(t);
  } catch {
    const i = t.replace(/,\s*([}\]])/g, "$1");
    return JSON.parse(i);
  }
}
var U4h,
  STt = W({
    "jsonc.js"() {
      "use strict";

      I(), U4h = /("[^"\\]*(?:\\.[^"\\]*)*")|('[^'\\]*(?:\\.[^'\\]*)*')|(\/\*[^\/\*]*(?:(?:\*|\/)[^\/\*]*)*?\*\/)|(\/{2,}.*?(?:(?:\r?\n)|$))|(,\s*[}\]])/g;
    }
  });
function pN_(e) {
  return e.isLoading ? {
    browserFeatures: !1,
    verdict: "loading"
  } : e.failClosed ? {
    browserFeatures: !1,
    verdict: "unavailable"
  } : e.liveAdminBrowserFeatures !== void 0 ? e.liveAdminBrowserFeatures ? {
    browserFeatures: !0,
    verdict: "allowed"
  } : {
    browserFeatures: !1,
    verdict: "admin_denied"
  } : {
    browserFeatures: e.clientBrowserFeatures,
    verdict: e.clientBrowserFeatures ? "allowed" : "unavailable"
  };
}
function mN_(e) {
  switch (e.verdict) {
    case "loading":
      return "Checking status...";
    case "admin_denied":
      return "Browser automation disabled by admin";
    case "unavailable":
      return "Unable to verify browser policy";
    case "allowed":
      return e.mode === "editor" ? "Connected to Browser Tab" : "Browser automation disabled";
  }
}
function gN_(e) {
  const t = e.verdict === "admin_denied",
    n = t ? "none" : e.storedMode;
  return {
    verdict: e.verdict,
    displayedMode: n,
    statusText: mN_({
      verdict: e.verdict,
      mode: n
    }),
    pickerDisabled: t,
    toolsAllowed: e.verdict === "allowed"
  };
}
var $4h = W({
  "browserFeaturesAcl.js"() {
    "use strict";

    I();
  }
});
function H4h(e, t, n) {
  return n ? "smart_auto" : t ?? e.sandboxingControls?.sandboxing === "enabled" ? "sandbox" : e.isAdminControlled === !0 || e.allowedCommands.length > 0 ? "allowlist" : "ask_every_time";
}
function fN_({
  autoRun: e,
  smartAutoRun: t,
  fullAutoRun: n,
  enableSmartAuto: i,
  smartModeClassifierModelsAvailable: r,
  isDisabledByAdmin: s,
  permissionsFileConstrainsUnrestrictedMode: o
}) {
  return s || !i || !r || o ? !1 : t && e && !n;
}
function ZLo({
  enableSmartAuto: e,
  smartModeClassifierModelsAvailable: t,
  isDisabledByAdmin: n,
  permissionsFileConstrainsUnrestrictedMode: i
}) {
  return e && t && !n && !i;
}
function W4h({
  autoRun: e,
  smartAutoRun: t,
  fullAutoRun: n,
  sandboxAutoRun: i,
  isDisabledByAdmin: r,
  isAdminControlled: s,
  enableAllowlistMode: o,
  enableRunEverything: a,
  enableSmartAuto: c,
  canUseYoloWithSandbox: l,
  permissionsFileConstrainsUnrestrictedMode: u,
  permissionsFileApprovalMode: h
}) {
  let p = "ask_every_time";
  const g = (i || s) && l;
  return e && (n ? p = "full_yolo" : t ? p = g ? "smart_auto_with_sandbox" : "smart_auto" : p = g ? "yolo_with_sandbox" : "yolo"), h === "manual" ? p = "ask_every_time" : s && p === "ask_every_time" ? c ? p = l ? "smart_auto_with_sandbox" : "smart_auto" : o ? p = l ? "yolo_with_sandbox" : "yolo" : a && !u && (p = "full_yolo") : r && (p = "ask_every_time"), u && (p === "full_yolo" || p === "smart_auto" || p === "smart_auto_with_sandbox") && (p = o ? g ? "yolo_with_sandbox" : "yolo" : "ask_every_time"), p;
}
function G4h({
  enableSmartAuto: e,
  canUseSmartAutoMode: t,
  canUseSandboxSmartAutoMode: n
}) {
  if (!(!e || !t)) return n ? "smart_auto_with_sandbox" : "smart_auto";
}
function j4h(e, t) {
  return !e || !t;
}
function vN_(e, t) {
  return e === "yolo" ? "allowlist" : e === "yolo_with_sandbox" ? "sandbox" : e === "smart_auto" || e === "smart_auto_with_sandbox" ? "smart_auto" : e;
}
var kTt = W({
  "shellApprovalMode.js"() {
    "use strict";

    I();
  }
});
function _N_(e) {
  return e === void 0 || e.destructiveHint === !0 ? !1 : e.readOnlyHint === !0;
}
var bN_ = W({
  "mcp-tool-annotations.ts"() {
    "use strict";

    I(), Sc();
  }
});
function V4h(e) {
  const t = e.split(".");
  if (t.length !== 4) return;
  let n = zrr;
  for (const i of t) {
    if (!/^\d{1,3}$/.test(i)) return;
    const r = Number(i);
    if (!Number.isInteger(r) || r < 0 || r > 255) return;
    n = n << K4h | BigInt(r);
  }
  return {
    version: 4,
    value: n
  };
}
function QLo(e) {
  if (e.length === 0) return [];
  const t = [],
    n = e.split(":");
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (r.length === 0) return;
    if (r.includes(".")) {
      if (i !== n.length - 1) return;
      const s = V4h(r);
      if (!s) return;
      t.push(Number(s.value >> Krr & tNo)), t.push(Number(s.value & tNo));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(r)) return;
    t.push(Number.parseInt(r, 16));
  }
  return t;
}
function yN_(e) {
  const t = eNo(e);
  if (t.length === 0 || t.includes(":::")) return;
  const n = t.indexOf("::");
  if (n === -1) {
    const l = QLo(t);
    return !l || l.length !== 8 ? void 0 : {
      version: 6,
      value: l.reduce((u, h) => u << Krr | BigInt(h), zrr)
    };
  }
  if (t.indexOf("::", n + 1) !== -1) return;
  const i = t.slice(0, n),
    r = t.slice(n + 2),
    s = QLo(i),
    o = QLo(r);
  if (!s || !o) return;
  const a = s.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...s, ...new Array(8 - a).fill(0), ...o].reduce((l, u) => l << Krr | BigInt(u), zrr)
  };
}
function q4h(e) {
  return V4h(e) ?? yN_(e);
}
function SN_(e) {
  const t = eNo(e);
  if (t === "*") return {
    kind: "matchAll"
  };
  if (t.includes("/")) {
    const n = t.lastIndexOf("/");
    if (n <= 0 || n === t.length - 1) return {
      kind: "invalidCidr"
    };
    const i = q4h(t.slice(0, n));
    if (!i) return {
      kind: "invalidCidr"
    };
    const r = Number(t.slice(n + 1)),
      s = i.version === 4 ? 32 : 128;
    if (!Number.isInteger(r) || r < 0 || r > s) return {
      kind: "invalidCidr"
    };
    const o = BigInt(s - r);
    return {
      kind: "cidr",
      version: i.version,
      shift: o,
      shiftedNetwork: i.value >> o
    };
  }
  return t.startsWith("*.") ? {
    kind: "subdomainOrBase",
    suffix: t.slice(2)
  } : {
    kind: "exact",
    value: t
  };
}
function kN_(e) {
  const t = d4n.get(e);
  if (t) return t;
  d4n.size >= Yrr && d4n.clear();
  const n = SN_(e);
  return d4n.set(e, n), n;
}
function wN_(e) {
  if (DKt.has(e)) return DKt.get(e);
  DKt.size >= Yrr && DKt.clear();
  const t = q4h(e);
  return DKt.set(e, t), t;
}
function CN_(e, t) {
  switch (t.kind) {
    case "matchAll":
      return !0;
    case "invalidCidr":
      return !1;
    case "cidr":
      {
        const n = wN_(e);
        return n !== void 0 && n.version === t.version && n.value >> t.shift === t.shiftedNetwork;
      }
    case "subdomainOrBase":
      return e === t.suffix || e.endsWith(`.${t.suffix}`);
    case "exact":
      return e === t.value;
  }
}
function TN_(e, t) {
  return CN_(eNo(e), kN_(t));
}
function EN_(e) {
  try {
    const t = new URL(e),
      n = new URL(t.pathname, t.origin);
    return n.search = t.search, n.pathname.endsWith("/") && n.pathname.length > 1 && (n.pathname = n.pathname.slice(0, -1)), n.pathname === "/" ? n.origin + n.search : n.toString();
  } catch {
    return e.toLowerCase().trim();
  }
}
function JLo(e, t) {
  if (!e.includes("*")) return e === t;
  const i = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${i}$`).test(t);
}
function z4h(e, t) {
  if (JLo(e, t)) return !0;
  let n;
  return PKt.has(t) ? n = PKt.get(t) : (PKt.size >= Yrr && PKt.clear(), n = IN_(t), PKt.set(t, n)), n ? TN_(n.hostname, e) : !1;
}
function eNo(e) {
  const t = e.trim().toLowerCase();
  return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
}
function IN_(e) {
  const t = e.trim();
  if (t.length === 0) return;
  const n = t.includes("://") ? t : `https://${t}`;
  try {
    return new URL(n);
  } catch {
    return;
  }
}
var zrr,
  K4h,
  Krr,
  tNo,
  d4n,
  DKt,
  h4n,
  xN_,
  AN_,
  p4n,
  RN_,
  MN_,
  Yrr,
  PKt,
  nNo = W({
    "mcp-url-utils.ts"() {
      "use strict";

      I(), zrr = BigInt(0), K4h = BigInt(8), Krr = BigInt(16), tNo = BigInt(65535), d4n = new Map(), DKt = new Map(), h4n = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", xN_ = new RegExp(`^(?:${h4n}\\.)*${h4n}$`), AN_ = new RegExp(`^\\*\\.(?:${h4n}\\.)*${h4n}$`), p4n = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)", RN_ = new RegExp(`^${p4n}(?:\\.${p4n}){3}$`), MN_ = new RegExp(`^(?:${p4n}(?:\\.${p4n}){3}|[0-9a-f:]+)\\/\\d{1,3}$`), Yrr = 2048, PKt = new Map();
    }
  });
function DN_(e) {
  return [...new Set(e)];
}
function m4n(e) {
  return e.trim().toLowerCase();
}
function PN_(e) {
  return (e ?? []).map(m4n).filter(t => t.length > 0);
}
function LN_(e, t) {
  const n = m4n(e);
  return n.length === 0 ? !1 : t.some(i => m4n(i) === n);
}
function Y4h({
  mode: e,
  tools: t
}) {
  const n = PN_(t),
    i = e === void 0 ? void 0 : m4n(e);
  return i === "all" ? {
    mode: "all"
  } : i === "reads" ? {
    mode: "reads"
  } : i === "custom" ? n.length > 0 ? {
    mode: "custom",
    tools: n
  } : {
    mode: "all"
  } : n.length > 0 ? {
    mode: "custom",
    tools: n
  } : {
    mode: "all"
  };
}
function NN_(e, t) {
  switch (e.mode) {
    case "all":
      return !0;
    case "custom":
      return LN_(t.name, e.tools);
    case "reads":
      return _N_(t.annotations);
    default:
      return e;
  }
}
function ON_(e, t) {
  switch (t.mode) {
    case "all":
      return [`${e}:*`];
    case "custom":
      return t.tools.map(n => `${e}:${n}`);
    case "reads":
      return [];
    default:
      return t;
  }
}
function FN_(e) {
  return (e ?? []).flatMap(t => {
    const n = t.name === void 0 ? "" : m4n(t.name);
    if (n.length === 0) return [];
    const i = Y4h({
      mode: t.toolAllowlistMode,
      tools: t.toolAllowlist
    });
    return [{
      name: n,
      policy: i,
      flattened: ON_(n, i)
    }];
  });
}
function BN_({
  autoRunControls: e,
  allowedMcpServers: t
}) {
  const n = e?.enabled === !0 ? e.mcpToolAllowlist ?? [] : [],
    i = FN_(t);
  return {
    tools: DN_([...i.flatMap(r => [...r.flattened]), ...n]),
    policies: i.map(r => ({
      name: r.name,
      policy: r.policy
    }))
  };
}
function UN_(e) {
  return BN_(e).tools;
}
var X4h = W({
  "admin-mcp-tool-allowlist.ts"() {
    I(), bN_(), nNo();
  }
});
function $N_(e) {
  return e === zoo.WORKSPACE ? "workspace" : "system";
}
function Z4h(e, t) {
  return t === "workspace" ? {
    boundary: "workspace",
    isAdminForcedWorkspace: !0
  } : {
    boundary: e,
    isAdminForcedWorkspace: !1
  };
}
function HN_(e) {
  const t = [],
    n = new Set();
  for (const i of e ?? []) {
    const r = i.trim();
    r.length === 0 || n.has(r) || (n.add(r), t.push(r));
  }
  return t;
}
function Q4h({
  localAllowlist: e,
  adminBoundary: t,
  adminAllowlist: n,
  adminAllowUserOverride: i
}) {
  return t === "workspace" ? {
    allowlist: i === !1 ? [...(n ?? [])] : [...new Set([...e, ...(n ?? [])])],
    isAdminForced: !0
  } : {
    allowlist: [...e],
    isAdminForced: !1
  };
}
function WN_({
  localReadBoundary: e,
  localReadAllowlist: t,
  adminReadBoundary: n,
  adminReadAllowlistPaths: i,
  adminAllowUserOverrideReadAllowlist: r
}) {
  const {
      boundary: s
    } = Z4h(e, n),
    {
      allowlist: o
    } = Q4h({
      localAllowlist: t,
      adminBoundary: n,
      adminAllowlist: i,
      adminAllowUserOverride: r
    });
  return {
    agentReadBoundary: s,
    readAllowlistEntries: o.map(a => `Read(${a})`),
    additionalReadPaths: s === "workspace" ? o : void 0
  };
}
var Xrr = W({
    "agentReadAccessPolicy.js"() {
      "use strict";

      I(), $u();
    }
  }),
  iNo = {};
rc(iNo, {
  AUTORUN_DISCLAIMERS: () => OKt,
  AUTO_RUN_MODE: () => Fm,
  LEAVE_ASK_EVERY_TIME_MESSAGE: () => vNo,
  _setRefreshFn: () => iUh,
  canUserChangeExternalFileProtection: () => cNo,
  confirmLeaveAskEveryTimeMode: () => Jrr,
  confirmRunEverythingMode: () => Qrr,
  fetchServerAdminSettings: () => oNo,
  forceRefreshAutorunSettings: () => nUh,
  getAutorunModeDisclaimer: () => lNo,
  getAutorunSettingsValuesWithLoadingState_reactive: () => rUh,
  getAutorunSettingsValues_reactive: () => lE,
  getRunEverythingConfirmationMessage: () => sUh,
  getShellApprovalModeForAnalytics: () => H4h,
  initializeAutorunSettings: () => tUh,
  resolveCachedBrowserFeaturesAcl: () => J4h,
  resolveServerMcpAllowedTools: () => eUh
});
function GN_(e) {
  switch (e) {
    case Zwt.DISABLED:
      return "disabled";
    case Zwt.ENABLED:
    case Zwt.UNSPECIFIED:
    default:
      return "enabled";
  }
}
function jN_(e) {
  switch (e) {
    case K2n.ALWAYS_DISABLED:
      return "always_disabled";
    case K2n.USER_CONTROLLED:
    case K2n.UNSPECIFIED:
    default:
      return "user_controlled";
  }
}
function VN_(e) {
  switch (e) {
    case Y2n.ALWAYS_DISABLED:
      return "always_disabled";
    case Y2n.USER_CONTROLLED:
    case Y2n.UNSPECIFIED:
    default:
      return "user_controlled";
  }
}
function rNo(e) {
  const t = e.applicationUserPersistentStorage.composerState;
  return {
    isAdminControlled: !1,
    isDisabledByAdmin: !1,
    browserFeatures: !0,
    browserFeaturesVerdict: "allowed",
    allowedCommands: t.yoloCommandAllowlist ?? [],
    blockedCommands: t.yoloCommandDenylist ?? [],
    deleteFileProtection: t.yoloDeleteFileDisabled ?? !1,
    outsideWorkspaceProtection: t.yoloOutsideWorkspaceDisabled ?? !0,
    enableAllowlistMode: !0,
    enableRunEverything: t.yoloEnableRunEverything ?? !1,
    enableSmartAuto: t.enableSmartAuto ?? !1,
    mcpAllowedTools: t.mcpAllowedTools ?? [],
    mcpToolsProtection: t.yoloMcpToolsDisabled ?? !0,
    playwrightProtection: t.playwrightProtection ?? !0
  };
}
function J4h(e) {
  const t = pN_({
    isLoading: !1,
    failClosed: e.hasTeam && e.cachedBrowserFeatures === void 0,
    liveAdminBrowserFeatures: e.cachedBrowserFeatures,
    clientBrowserFeatures: e.clientBrowserFeatures
  });
  return {
    browserFeatures: t.browserFeatures,
    browserFeaturesVerdict: t.verdict
  };
}
function sNo(e, t, n) {
  return J4h({
    hasTeam: t.getTeamId() !== void 0,
    cachedBrowserFeatures: n.getBrowserFeaturesForCurrentIdentity(),
    clientBrowserFeatures: rNo(e).browserFeatures
  });
}
function eUh(e, t) {
  return UN_({
    autoRunControls: e?.autoRunControls,
    allowedMcpServers: t ? e?.allowedMcpConfiguration?.allowedMcpServers : void 0
  });
}
async function oNo(e, t) {
  const n = await e.dashboardClient(),
    i = e.getTeamId();
  if (i) try {
    const r = await n.getTeamAdminSettings({
      teamId: i
    });
    if (r) try {
      const s = new hCt(r);
      t.store("autorun.cachedAdminSettings", s.toJsonString(), -1, 1);
    } catch (s) {
      console.error("Failed to cache admin settings:", s);
    }
    return r;
  } catch (r) {
    console.error("Failed to fetch team admin settings:", r);
    const s = t.get("autorun.cachedAdminSettings", -1);
    if (s) try {
      return hCt.fromJsonString(s, {
        ignoreUnknownFields: !0
      });
    } catch (o) {
      console.error("Failed to parse cached admin settings:", o);
    }
    throw r;
  }
}
function Zrr(e, t, n) {
  const i = t instanceof Error ? t : new Error(String(t));
  e === oee ? JKe(i, n) : e.reportException(i, n);
}
function aNo(e, t, n) {
  if (t instanceof Error && $T.isErrorNoTelemetry(t)) {
    const i = t.constructor?.name || t.name || "Error",
      r = new Error("<redacted: ErrorNoTelemetry>");
    r.name = i, r.stack = "", Zrr(e, r, {
      ...n,
      "autorun.settings.error.no_telemetry": !0
    });
    return;
  }
  Zrr(e, t, n);
}