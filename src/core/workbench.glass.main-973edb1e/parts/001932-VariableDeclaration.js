var iOf,
  Io0 = L({
    "cloudSubagentTranscriptProjection.js"() {
      "use strict";

      E(), Ef(), Su(), ju(), og(), Vg(), mul(), S$(), zhs(), iOf = class {
        constructor(t) {
          this.options = t, this.processedOffsets = new Set(), this.toolCallIds = new Set(), this.toolMessageIndexByCallId = new Map(), this.messages = [], this.pendingWork = Promise.resolve(), this.isPlainAiGenerating = !1, this.hasLiveOverlay = !1, this.hasSeenTargetMessage = !1, this.lastInteractionCompletedPlainAi = !1, this.fallbackStartTurnIndex = t.fallbackStartTurnIndex;
        }
        setFallbackStartTurnIndex(t) {
          this.fallbackStartTurnIndex = t;
        }
        seedFromState(t, e) {
          return this.enqueue(async () => {
            (await this.seedFromStateNow(t)) && e !== void 0 && this.processedOffsets.add(e);
          });
        }
        applyInteractionUpdate(t, e) {
          return this.enqueue(async () => {
            if (e !== void 0) {
              if (this.processedOffsets.has(e)) return;
              this.processedOffsets.add(e);
            }
            await this.applyInteractionUpdateNow(t);
          });
        }
        whenIdle() {
          return this.pendingWork;
        }
        getFinalMessage() {
          return qhs(this.messages);
        }
        getToolCallCount() {
          return this.toolCallIds.size;
        }
        enqueue(t) {
          return this.pendingWork = this.pendingWork.then(t).catch(e => {
            this.options.structuredLogService.warn("background_composer", "CloudSubagentTranscriptProjection: failed to project cloud subagent update", {
              error: e instanceof Error ? e.message : String(e),
              toolCallId: this.options.toolCallId
            });
          }), this.pendingWork;
        }
        async seedFromStateNow(t) {
          if (this.hasLiveOverlay) return !1;
          const e = await nOf(this.options.blobStore, t, this.options.targetMessageId);
          e !== void 0 && (this.hasSeenTargetMessage = !0);
          const n = e ?? Math.max(0, Math.min(this.fallbackStartTurnIndex, t.turns.length));
          if (n >= t.turns.length) return this.hasSeenTargetMessage || this.clearCheckpointProjection(), !0;
          const i = await Hpe({
            conversationState: t,
            blobStore: this.options.blobStore,
            instantiationService: this.options.instantiationService,
            selectedContextService: this.options.selectedContextService,
            structuredLogService: this.options.structuredLogService,
            turnIndices: Array.from({
              length: t.turns.length - n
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
          return this.isPlainAiGenerating = r?.type === qr.AI && r.capabilityType === void 0 && !this.lastInteractionCompletedPlainAi, !0;
        }
        async applyInteractionUpdateNow(t) {
          if (t.message.case === "userMessageAppended") {
            t.message.value.userMessage?.messageId === this.options.targetMessageId && (this.hasSeenTargetMessage = !0, this.isPlainAiGenerating = !1);
            return;
          }
          if (this.hasSeenTargetMessage) switch (t.message.case) {
            case "textDelta":
              this.lastInteractionCompletedPlainAi = !1, this.appendTextDelta(t.message.value.text);
              return;
            case "toolCallStarted":
              this.lastInteractionCompletedPlainAi = !0, await this.upsertToolCall(t.message.value.callId, t.message.value.toolCall);
              return;
            case "toolCallCompleted":
              this.lastInteractionCompletedPlainAi = !0, await this.upsertToolCall(t.message.value.callId, t.message.value.toolCall);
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
        appendTextDelta(t) {
          if (t.length === 0) return;
          this.hasLiveOverlay = !0;
          const e = this.messages[this.messages.length - 1];
          (e?.type !== qr.AI || e.capabilityType !== void 0 || !this.isPlainAiGenerating) && this.messages.push({
            ...Q_(),
            codeBlocks: [],
            type: qr.AI,
            text: ""
          });
          const n = this.messages[this.messages.length - 1];
          n?.type !== qr.AI || n.capabilityType !== void 0 || (n.text = `${n.text}${t}`, this.isPlainAiGenerating = !0);
        }
        async upsertToolCall(t, e) {
          if (!t || e === void 0) return;
          this.toolCallIds.add(t), this.isPlainAiGenerating = !1;
          let n;
          try {
            const r = await gxi(e, t, this.options.instantiationService, {
              conversationParentAgentId: this.options.parentConversationId
            });
            n = {
              ...Q_(),
              codeBlocks: [],
              type: qr.AI,
              text: "",
              capabilityType: lo.TOOL_FORMER,
              toolFormerData: r
            };
          } catch (r) {
            if (!(r instanceof Error && r.message.includes("Unsupported tool type"))) throw r;
          }
          if (n === void 0) return;
          To0(e) && (this.hasLiveOverlay = !0);
          const i = this.toolMessageIndexByCallId.get(t);
          if (i !== void 0) {
            const r = this.messages[i];
            this.messages[i] = {
              ...n,
              bubbleId: r?.bubbleId ?? n.bubbleId
            };
            return;
          }
          this.toolMessageIndexByCallId.set(t, this.messages.length), this.messages.push(n);
        }
        rebuildToolCallIndexes() {
          this.toolMessageIndexByCallId.clear(), this.toolCallIds.clear();
          for (let t = 0; t < this.messages.length; t++) {
            const e = this.messages[t].toolFormerData?.toolCallId;
            e && (this.toolCallIds.add(e), this.toolMessageIndexByCallId.set(e, t));
          }
        }
        clearCheckpointProjection() {
          this.messages.length = 0, this.toolMessageIndexByCallId.clear(), this.toolCallIds.clear(), this.isPlainAiGenerating = !1;
        }
      };
    }
  });
function rOf(t, e, n) {
  t.get(e) === n && (t.deleteAndLeak(e), LOe(n));
}
var xo0 = L({
    "releaseSessionCancelHandle.js"() {
      "use strict";

      E(), Ve();
    }
  }),
  Jze,
  mYt = L({
    "agentAnalyticsOperationsService.js"() {
      "use strict";

      E(), kt(), Jze = Qn("agentAnalyticsOperationsService");
    }
  }),
  Xbl,
  sOf,
  oOf,
  a2i,
  aOf,
  lOf,
  Qbl,
  cOf,
  uOf,
  dOf,
  fYt,
  Vhs = L({
    "conversationClassificationService.js"() {
      "use strict";

      E(), slt(), Su(), TE(), Ef(), Ns(), ym(), Rs(), uI(), sU(), Xn(), Ve(), hu(), mYt(), fs(), Un(), kt(), Hl(), ME(), bs(), jp(), Jy(), _J(), er(), sh(), cC(), UTi(), BTi(), wr(), A2(), D4e(), Xbl = "agentKv:blob:", sOf = "agentKv:checkpoint:", oOf = class {
        constructor(t, e) {
          this.storageService = t, this.composerDataService = e;
        }
        async listConversations(t) {
          const e = this.composerDataService.allComposersData.allComposers,
            n = [];
          for (const i of e) {
            if (i.type !== "head") continue;
            const r = await this.getLatestCheckpoint(t, i.composerId);
            let s = 0;
            r && (s = r.rootPromptMessagesJson.length), n.push({
              conversationId: i.composerId,
              lastUpdatedAt: i.lastUpdatedAt || i.createdAt || Date.now(),
              messageCount: s
            });
          }
          return n.sort((i, r) => r.lastUpdatedAt - i.lastUpdatedAt);
        }
        async getLatestCheckpoint(t, e) {
          try {
            const n = `${sOf}${e}`,
              i = await this.storageService.cursorDiskKVGet(n);
            if (!i) return;
            const r = oie(i),
              s = `${Xbl}${av(r)}`,
              o = await this.storageService.cursorDiskKVGet(s);
            if (!o) return;
            const a = oie(o);
            return mg.fromBinary(a);
          } catch {
            return;
          }
        }
      }, a2i = Qn("conversationClassificationService"), aOf = 600 * 1e3, lOf = .1, Qbl = 10, cOf = 1e3, uOf = "conversationClassificationScoredConversations", dOf = 30 * 1e3, fYt = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(), this.composerDataService = t, this.composerModesService = e, this.experimentService = n, this.lifecycleService = i, this.devConsoleService = r, this.storageService = s, this.instantiationService = o, this.gitOperationsService = a, this.workspaceContextService = l, this.fileService = c, this.pathService = u, this.adminSettingsService = d, this.cursorAuthenticationService = h, this.privateInferenceEnablementService = p, this.pollingTimer = this._register(new ei()), this.scoredConversations = new Mv(cOf), this.inFlightClassifications = new Map();
          const f = {
              getBlob: async (_, b) => {
                const y = `${Xbl}${av(b)}`,
                  S = await this.storageService.cursorDiskKVGet(y);
                if (S) try {
                  return oie(S);
                } catch {
                  return;
                }
              }
            },
            g = new oOf(this.storageService, this.composerDataService);
          this.transcriptLoader = new JEf(f, g), this.backendClient = this.instantiationService.createInstance(gb, {
            service: fxn
          }), this.backendClient.createServer(), this.loadScoredConversations(), this._register(r.register("classifyRecentConversations", async () => {
            console.log("[ConversationClassification] Manually triggering classification for recent conversations...");
            try {
              await this.classifyConversations({
                force: !0
              });
              const _ = this.scoredConversations.size;
              return console.log(`[ConversationClassification] Classification complete. Total conversations scored: ${_}`), {
                message: "Classification triggered",
                conversationsScored: _
              };
            } catch (_) {
              return console.error("[ConversationClassification] Error during manual classification:", _), {
                error: String(_)
              };
            }
          })), this.lifecycleService.when(2).then(() => {
            this._store.isDisposed || this.experimentService.checkFeatureGate("cursor_blame", {
              disableExposureLog: !1
            }) && this.adminSettingsService.isCursorBlameEnabledForTeam() && this.scheduleNextPoll();
          }), this._register(this.storageService.onWillSaveState(() => this.saveScoredConversations())), this._register(On(() => {
            for (const _ of this.inFlightClassifications.values()) _.abort();
            this.inFlightClassifications.clear(), this.saveScoredConversations();
          }));
        }
        scheduleNextPoll() {
          if (this._store.isDisposed) return;
          const t = (Math.random() * 2 - 1) * lOf,
            e = Math.floor(aOf * (1 + t));
          this.pollingTimer.value = $l(() => {
            this.pollingTimer.clear(), this.pollAndScheduleNext();
          }, e);
        }
        async pollAndScheduleNext() {
          try {
            await this.classifyConversations();
          } catch (t) {
            console.error("[ConversationClassification] Error during classification polling:", t);
          } finally {
            !this._store.isDisposed && this.experimentService.checkFeatureGate("cursor_blame", {
              disableExposureLog: !1
            }) && this.adminSettingsService.isCursorBlameEnabledForTeam() && this.scheduleNextPoll();
          }
        }
        async classifyConversations(t) {
          if (t?.force !== !0 && (!this.experimentService.checkFeatureGate("cursor_blame", {
            disableExposureLog: !1
          }) || !this.adminSettingsService.isCursorBlameEnabledForTeam())) return;
          const e = Yp(),
            n = this.composerDataService.allComposersData.allComposers,
            i = [];
          for (const a of n) a.type === "head" && i.push({
            conversationId: a.composerId,
            lastUpdatedAt: a.lastUpdatedAt || a.createdAt || Date.now(),
            title: a.name
          });
          const r = i.sort((a, l) => l.lastUpdatedAt - a.lastUpdatedAt).slice(0, Qbl * 10);
          let s = [];
          for (const a of r) (t?.force || this.shouldScoreConversation(a)) && s.push(a);
          s = s.sort((a, l) => {
            const c = this.scoredConversations.get(a.conversationId),
              u = this.scoredConversations.get(l.conversationId),
              d = c === void 0;
            return d !== (u === void 0) ? d ? -1 : 1 : l.lastUpdatedAt - a.lastUpdatedAt;
          });
          const o = s.slice(0, Qbl);
          for (const a of o) this.classifySingleConversation(a.conversationId);
        }
        async classifyConversationsByIds(t) {
          if (!this.experimentService.checkFeatureGate("cursor_blame", {
            disableExposureLog: !1
          }) || !this.adminSettingsService.isCursorBlameEnabledForTeam() || t.length === 0) return;
          const e = [...new Set(t)];
          for (const n of e) this.classifySingleConversation(n);
        }
        shouldScoreConversation(t) {
          const e = this.scoredConversations.get(t.conversationId);
          return e === void 0 ? !0 : t.lastUpdatedAt > e;
        }
        async readTranscriptFromDisk(t) {
          try {
            const e = this.workspaceContextService.getWorkspace(),
              n = await Dze(e, this.pathService);
            return (await EIf(this.fileService, olt({
              transcriptsDir: n,
              conversationId: t,
              preferJsonl: !0
            }), {
              maxBytes: Wml,
              headBytes: Gml
            }))?.content;
          } catch {
            return;
          }
        }
        classifySingleConversation(t) {
          const e = this.inFlightClassifications.get(t);
          e && e.abort();
          const n = new AbortController();
          this.inFlightClassifications.set(t, n);
          const i = n.signal,
            r = Ut.setTimeout(() => {
              n.abort();
            }, dOf);
          this.doClassifyConversation(t, i).finally(() => {
            Ut.clearTimeout(r), this.inFlightClassifications.get(t) === n && this.inFlightClassifications.delete(t), this.scoredConversations.set(t, Date.now());
          });
        }
        async doClassifyConversation(t, e) {
          const n = !dL(this.privateInferenceEnablementService, "conversation-classification");
          if (Rl.localMode || n || e.aborted) return;
          const i = await this.readTranscriptFromDisk(t).catch(() => {}),
            r = this.composerDataService.getComposerDataIfLoaded(t),
            o = this.composerModesService.getComposerUnifiedMode(t) || "unknown",
            a = r?.modelConfig?.modelName || "unknown",
            l = r?.name || void 0,
            c = r?.lastUpdatedAt || r?.createdAt || Date.now();
          this.backendClient.get().then(u => u.ingestConversation(new qJa({
            conversationId: t,
            transcript: i?.trim() || "",
            transcriptJson: "",
            mode: o,
            model: a,
            lastUpdatedAt: BigInt(c)
          }))).then(u => {
            u.success && u.summary && this.gitOperationsService.storeConversationSummary({
              conversationId: t,
              title: l ?? null,
              tldr: u.summary ?? null,
              overview: u.detailedSummary ?? null,
              summaryBullets: [],
              model: a !== "unknown" ? a : null,
              mode: o !== "unknown" ? o : null,
              updatedAt: c
            }).catch(d => {
              console.debug("[ConversationClassification] Failed to store summary locally:", t, d);
            });
          }).catch(u => {
            console.debug("[ConversationClassification] Fire-and-forget summarization failed (non-fatal):", t, u);
          }), this.scoredConversations.set(t, Date.now());
        }
        loadScoredConversations() {
          const t = this.storageService.get(fYt.STORAGE_KEY, 0, "");
          if (t) try {
            const e = JSON.parse(t);
            if (Array.isArray(e)) {
              this.scoredConversations.clear();
              for (const n of e) n && typeof n.conversationId == "string" && typeof n.timestamp == "number" && this.scoredConversations.set(n.conversationId, n.timestamp);
            }
          } catch (e) {
            console.error("[ConversationClassification] Error parsing stored scored conversations:", e);
          }
        }
        saveScoredConversations() {
          try {
            const t = Array.from(this.scoredConversations.entries()).map(([e, n]) => ({
              conversationId: e,
              timestamp: n
            }));
            this.storageService.store(fYt.STORAGE_KEY, JSON.stringify(t), 0, 1);
          } catch (t) {
            console.error("[ConversationClassification] Error saving scored conversations:", t);
          }
        }
      }, fYt.STORAGE_KEY = uOf, fYt = Ae([F(0, no), F(1, hk), F(2, Pr), F(3, Cp), F(4, KB), F(5, yi), F(6, _n), F(7, Jze), F(8, kr), F(9, Vr), F(10, yd), F(11, fb), F(12, ts), F(13, zT)], fYt), Cn(a2i, fYt, 0);
    }
  });
function Ao0(t) {
  return t.replace(hOf, function (e, n, i, r, s, o) {
    if (r) return "";
    if (s) {
      const a = s.length;
      return s[a - 1] === `
` ? s[a - 2] === "\r" ? `\r
` : `
` : "";
    } else return o ? e.substring(1) : e;
  });
}
function sIt(t) {
  const e = Ao0(t);
  try {
    return JSON.parse(e);
  } catch {
    const i = e.replace(/,\s*([}\]])/g, "$1");
    return JSON.parse(i);
  }
}
var hOf,
  gYt = L({
    "jsonc.js"() {
      "use strict";

      E(), hOf = /("[^"\\]*(?:\\.[^"\\]*)*")|('[^'\\]*(?:\\.[^'\\]*)*')|(\/\*[^\/\*]*(?:(?:\*|\/)[^\/\*]*)*?\*\/)|(\/{2,}.*?(?:(?:\r?\n)|$))|(,\s*[}\]])/g;
    }
  });
function Ro0(t) {
  return t.isLoading ? {
    browserFeatures: !1,
    verdict: "loading"
  } : t.failClosed ? {
    browserFeatures: !1,
    verdict: "unavailable"
  } : t.liveAdminBrowserFeatures !== void 0 ? t.liveAdminBrowserFeatures ? {
    browserFeatures: !0,
    verdict: "allowed"
  } : {
    browserFeatures: !1,
    verdict: "admin_denied"
  } : {
    browserFeatures: t.clientBrowserFeatures,
    verdict: t.clientBrowserFeatures ? "allowed" : "unavailable"
  };
}
function Po0(t) {
  switch (t.verdict) {
    case "loading":
      return "Checking status...";
    case "admin_denied":
      return "Browser automation disabled by admin";
    case "unavailable":
      return "Unable to verify browser policy";
    case "allowed":
      return t.mode === "editor" ? "Connected to Browser Tab" : "Browser automation disabled";
  }
}
function Mo0(t) {
  const e = t.verdict === "admin_denied",
    n = e ? "none" : t.storedMode;
  return {
    verdict: t.verdict,
    displayedMode: n,
    statusText: Po0({
      verdict: t.verdict,
      mode: n
    }),
    pickerDisabled: e,
    toolsAllowed: t.verdict === "allowed"
  };
}
var pOf = L({
  "browserFeaturesAcl.js"() {
    "use strict";

    E();
  }
});
function mOf(t, e, n) {
  return n ? "smart_auto" : e ?? t.sandboxingControls?.sandboxing === "enabled" ? "sandbox" : t.isAdminControlled === !0 || t.allowedCommands.length > 0 ? "allowlist" : "ask_every_time";
}
function Do0({
  autoRun: t,
  smartAutoRun: e,
  fullAutoRun: n,
  enableSmartAuto: i,
  smartModeClassifierModelsAvailable: r,
  isDisabledByAdmin: s,
  permissionsFileConstrainsUnrestrictedMode: o
}) {
  return s || !i || !r || o ? !1 : e && t && !n;
}
function Zbl({
  enableSmartAuto: t,
  smartModeClassifierModelsAvailable: e,
  isDisabledByAdmin: n,
  permissionsFileConstrainsUnrestrictedMode: i
}) {
  return t && e && !n && !i;
}
function fOf({
  autoRun: t,
  smartAutoRun: e,
  fullAutoRun: n,
  sandboxAutoRun: i,
  isDisabledByAdmin: r,
  isAdminControlled: s,
  enableAllowlistMode: o,
  enableRunEverything: a,
  enableSmartAuto: l,
  canUseYoloWithSandbox: c,
  permissionsFileConstrainsUnrestrictedMode: u,
  permissionsFileApprovalMode: d
}) {
  let h = "ask_every_time";
  const p = (i || s) && c;
  return t && (n ? h = "full_yolo" : e ? h = p ? "smart_auto_with_sandbox" : "smart_auto" : h = p ? "yolo_with_sandbox" : "yolo"), d === "manual" ? h = "ask_every_time" : s && h === "ask_every_time" ? l ? h = c ? "smart_auto_with_sandbox" : "smart_auto" : o ? h = c ? "yolo_with_sandbox" : "yolo" : a && !u && (h = "full_yolo") : r && (h = "ask_every_time"), u && (h === "full_yolo" || h === "smart_auto" || h === "smart_auto_with_sandbox") && (h = o ? p ? "yolo_with_sandbox" : "yolo" : "ask_every_time"), h;
}
function gOf({
  enableSmartAuto: t,
  canUseSmartAutoMode: e,
  canUseSandboxSmartAutoMode: n
}) {
  if (!(!t || !e)) return n ? "smart_auto_with_sandbox" : "smart_auto";
}
function vOf(t, e) {
  return !t || !e;
}
function No0(t, e) {
  return t === "yolo" ? "allowlist" : t === "yolo_with_sandbox" ? "sandbox" : t === "smart_auto" || t === "smart_auto_with_sandbox" ? "smart_auto" : t;
}
var vYt = L({
  "shellApprovalMode.js"() {
    "use strict";

    E();
  }
});
function Lo0(t) {
  return t === void 0 || t.destructiveHint === !0 ? !1 : t.readOnlyHint === !0;
}
var Oo0 = L({
  "mcp-tool-annotations.ts"() {
    "use strict";

    E(), _a();
  }
});
function _Of(t) {
  const e = t.split(".");
  if (e.length !== 4) return;
  let n = Khs;
  for (const i of e) {
    if (!/^\d{1,3}$/.test(i)) return;
    const r = Number(i);
    if (!Number.isInteger(r) || r < 0 || r > 255) return;
    n = n << SOf | BigInt(r);
  }
  return {
    version: 4,
    value: n
  };
}
function Jbl(t) {
  if (t.length === 0) return [];
  const e = [],
    n = t.split(":");
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (r.length === 0) return;
    if (r.includes(".")) {
      if (i !== n.length - 1) return;
      const s = _Of(r);
      if (!s) return;
      e.push(Number(s.value >> Yhs & nyl)), e.push(Number(s.value & nyl));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(r)) return;
    e.push(Number.parseInt(r, 16));
  }
  return e;
}
function Fo0(t) {
  const e = tyl(t);
  if (e.length === 0 || e.includes(":::")) return;
  const n = e.indexOf("::");
  if (n === -1) {
    const c = Jbl(e);
    return !c || c.length !== 8 ? void 0 : {
      version: 6,
      value: c.reduce((u, d) => u << Yhs | BigInt(d), Khs)
    };
  }
  if (e.indexOf("::", n + 1) !== -1) return;
  const i = e.slice(0, n),
    r = e.slice(n + 2),
    s = Jbl(i),
    o = Jbl(r);
  if (!s || !o) return;
  const a = s.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...s, ...new Array(8 - a).fill(0), ...o].reduce((c, u) => c << Yhs | BigInt(u), Khs)
  };
}
function bOf(t) {
  return _Of(t) ?? Fo0(t);
}
function Bo0(t) {
  const e = tyl(t);
  if (e === "*") return {
    kind: "matchAll"
  };
  if (e.includes("/")) {
    const n = e.lastIndexOf("/");
    if (n <= 0 || n === e.length - 1) return {
      kind: "invalidCidr"
    };
    const i = bOf(e.slice(0, n));
    if (!i) return {
      kind: "invalidCidr"
    };
    const r = Number(e.slice(n + 1)),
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
  return e.startsWith("*.") ? {
    kind: "subdomainOrBase",
    suffix: e.slice(2)
  } : {
    kind: "exact",
    value: e
  };
}
function Uo0(t) {
  const e = l2i.get(t);
  if (e) return e;
  l2i.size >= Xhs && l2i.clear();
  const n = Bo0(t);
  return l2i.set(t, n), n;
}
function jo0(t) {
  if (F2n.has(t)) return F2n.get(t);
  F2n.size >= Xhs && F2n.clear();
  const e = bOf(t);
  return F2n.set(t, e), e;
}
function $o0(t, e) {
  switch (e.kind) {
    case "matchAll":
      return !0;
    case "invalidCidr":
      return !1;
    case "cidr":
      {
        const n = jo0(t);
        return n !== void 0 && n.version === e.version && n.value >> e.shift === e.shiftedNetwork;
      }
    case "subdomainOrBase":
      return t === e.suffix || t.endsWith(`.${e.suffix}`);
    case "exact":
      return t === e.value;
  }
}
function Ho0(t, e) {
  return $o0(tyl(t), Uo0(e));
}
function Wo0(t) {
  try {
    const e = new URL(t),
      n = new URL(e.pathname, e.origin);
    return n.search = e.search, n.pathname.endsWith("/") && n.pathname.length > 1 && (n.pathname = n.pathname.slice(0, -1)), n.pathname === "/" ? n.origin + n.search : n.toString();
  } catch {
    return t.toLowerCase().trim();
  }
}
function eyl(t, e) {
  if (!t.includes("*")) return t === e;
  const i = t.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${i}$`).test(e);
}
function yOf(t, e) {
  if (eyl(t, e)) return !0;
  let n;
  return B2n.has(e) ? n = B2n.get(e) : (B2n.size >= Xhs && B2n.clear(), n = Go0(e), B2n.set(e, n)), n ? Ho0(n.hostname, t) : !1;
}
function tyl(t) {
  const e = t.trim().toLowerCase();
  return e.startsWith("[") && e.endsWith("]") ? e.slice(1, -1) : e;
}
function Go0(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = e.includes("://") ? e : `https://${e}`;
  try {
    return new URL(n);
  } catch {
    return;
  }
}
var Khs,
  SOf,
  Yhs,
  nyl,
  l2i,
  F2n,
  c2i,
  qo0,
  zo0,
  u2i,
  Vo0,
  Ko0,
  Xhs,
  B2n,
  iyl = L({
    "mcp-url-utils.ts"() {
      "use strict";

      E(), Khs = BigInt(0), SOf = BigInt(8), Yhs = BigInt(16), nyl = BigInt(65535), l2i = new Map(), F2n = new Map(), c2i = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", qo0 = new RegExp(`^(?:${c2i}\\.)*${c2i}$`), zo0 = new RegExp(`^\\*\\.(?:${c2i}\\.)*${c2i}$`), u2i = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)", Vo0 = new RegExp(`^${u2i}(?:\\.${u2i}){3}$`), Ko0 = new RegExp(`^(?:${u2i}(?:\\.${u2i}){3}|[0-9a-f:]+)\\/\\d{1,3}$`), Xhs = 2048, B2n = new Map();
    }
  });
function Yo0(t) {
  return [...new Set(t)];
}
function d2i(t) {
  return t.trim().toLowerCase();
}
function Xo0(t) {
  return (t ?? []).map(d2i).filter(e => e.length > 0);
}
function Qo0(t, e) {
  const n = d2i(t);
  return n.length === 0 ? !1 : e.some(i => d2i(i) === n);
}
function kOf({
  mode: t,
  tools: e
}) {
  const n = Xo0(e),
    i = t === void 0 ? void 0 : d2i(t);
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
function Zo0(t, e) {
  switch (t.mode) {
    case "all":
      return !0;
    case "custom":
      return Qo0(e.name, t.tools);
    case "reads":
      return Lo0(e.annotations);
    default:
      return t;
  }
}
function Jo0(t, e) {
  switch (e.mode) {
    case "all":
      return [`${t}:*`];
    case "custom":
      return e.tools.map(n => `${t}:${n}`);
    case "reads":
      return [];
    default:
      return e;
  }
}
function ea0(t) {
  return (t ?? []).flatMap(e => {
    const n = e.name === void 0 ? "" : d2i(e.name);
    if (n.length === 0) return [];
    const i = kOf({
      mode: e.toolAllowlistMode,
      tools: e.toolAllowlist
    });
    return [{
      name: n,
      policy: i,
      flattened: Jo0(n, i)
    }];
  });
}
function ta0({
  autoRunControls: t,
  allowedMcpServers: e
}) {
  const n = t?.enabled === !0 ? t.mcpToolAllowlist ?? [] : [],
    i = ea0(e);
  return {
    tools: Yo0([...i.flatMap(r => [...r.flattened]), ...n]),
    policies: i.map(r => ({
      name: r.name,
      policy: r.policy
    }))
  };
}
function na0(t) {
  return ta0(t).tools;
}
var wOf = L({
  "admin-mcp-tool-allowlist.ts"() {
    E(), Oo0(), iyl();
  }
});
function ia0(t) {
  return t === jHa.WORKSPACE ? "workspace" : "system";
}
function COf(t, e) {
  return e === "workspace" ? {
    boundary: "workspace",
    isAdminForcedWorkspace: !0
  } : {
    boundary: t,
    isAdminForcedWorkspace: !1
  };
}
function ra0(t) {
  const e = [],
    n = new Set();
  for (const i of t ?? []) {
    const r = i.trim();
    r.length === 0 || n.has(r) || (n.add(r), e.push(r));
  }
  return e;
}
function TOf({
  localAllowlist: t,
  adminBoundary: e,
  adminAllowlist: n,
  adminAllowUserOverride: i
}) {
  return e === "workspace" ? {
    allowlist: i === !1 ? [...(n ?? [])] : [...new Set([...t, ...(n ?? [])])],
    isAdminForced: !0
  } : {
    allowlist: [...t],
    isAdminForced: !1
  };
}
function sa0({
  localReadBoundary: t,
  localReadAllowlist: e,
  adminReadBoundary: n,
  adminReadAllowlistPaths: i,
  adminAllowUserOverrideReadAllowlist: r
}) {
  const {
      boundary: s
    } = COf(t, n),
    {
      allowlist: o
    } = TOf({
      localAllowlist: e,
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
var Qhs = L({
    "agentReadAccessPolicy.js"() {
      "use strict";

      E(), Mu();
    }
  }),
  ryl = {};
fa(ryl, {
  AUTORUN_DISCLAIMERS: () => $2n,
  AUTO_RUN_MODE: () => Yg,
  LEAVE_ASK_EVERY_TIME_MESSAGE: () => _yl,
  _setRefreshFn: () => ROf,
  canUserChangeExternalFileProtection: () => cyl,
  confirmLeaveAskEveryTimeMode: () => eps,
  confirmRunEverythingMode: () => Jhs,
  fetchServerAdminSettings: () => ayl,
  forceRefreshAutorunSettings: () => AOf,
  getAutorunModeDisclaimer: () => uyl,
  getAutorunSettingsValuesWithLoadingState_reactive: () => POf,
  getAutorunSettingsValues_reactive: () => kR,
  getRunEverythingConfirmationMessage: () => MOf,
  getShellApprovalModeForAnalytics: () => mOf,
  initializeAutorunSettings: () => xOf,
  resolveCachedBrowserFeaturesAcl: () => EOf,
  resolveServerMcpAllowedTools: () => IOf
});
function oa0(t) {
  switch (t) {
    case Mqt.DISABLED:
      return "disabled";
    case Mqt.ENABLED:
    case Mqt.UNSPECIFIED:
    default:
      return "enabled";
  }
}
function aa0(t) {
  switch (t) {
    case dwi.ALWAYS_DISABLED:
      return "always_disabled";
    case dwi.USER_CONTROLLED:
    case dwi.UNSPECIFIED:
    default:
      return "user_controlled";
  }
}
function la0(t) {
  switch (t) {
    case hwi.ALWAYS_DISABLED:
      return "always_disabled";
    case hwi.USER_CONTROLLED:
    case hwi.UNSPECIFIED:
    default:
      return "user_controlled";
  }
}
function syl(t) {
  const e = t.applicationUserPersistentStorage.composerState;
  return {
    isAdminControlled: !1,
    isDisabledByAdmin: !1,
    browserFeatures: !0,
    browserFeaturesVerdict: "allowed",
    allowedCommands: e.yoloCommandAllowlist ?? [],
    blockedCommands: e.yoloCommandDenylist ?? [],
    deleteFileProtection: e.yoloDeleteFileDisabled ?? !1,
    outsideWorkspaceProtection: e.yoloOutsideWorkspaceDisabled ?? !0,
    enableAllowlistMode: !0,
    enableRunEverything: e.yoloEnableRunEverything ?? !1,
    enableSmartAuto: e.enableSmartAuto ?? !1,
    mcpAllowedTools: e.mcpAllowedTools ?? [],
    mcpToolsProtection: e.yoloMcpToolsDisabled ?? !0,
    playwrightProtection: e.playwrightProtection ?? !0
  };
}
function EOf(t) {
  const e = Ro0({
    isLoading: !1,
    failClosed: t.hasTeam && t.cachedBrowserFeatures === void 0,
    liveAdminBrowserFeatures: t.cachedBrowserFeatures,
    clientBrowserFeatures: t.clientBrowserFeatures
  });
  return {
    browserFeatures: e.browserFeatures,
    browserFeaturesVerdict: e.verdict
  };
}
function oyl(t, e, n) {
  return EOf({
    hasTeam: e.getTeamId() !== void 0,
    cachedBrowserFeatures: n.getBrowserFeaturesForCurrentIdentity(),
    clientBrowserFeatures: syl(t).browserFeatures
  });
}
function IOf(t, e) {
  return na0({
    autoRunControls: t?.autoRunControls,
    allowedMcpServers: e ? t?.allowedMcpConfiguration?.allowedMcpServers : void 0
  });
}
async function ayl(t, e) {
  const n = await t.dashboardClient(),
    i = t.getTeamId();
  if (i) try {
    const r = await n.getTeamAdminSettings({
      teamId: i
    });
    if (r) try {
      const s = new qqt(r);
      e.store("autorun.cachedAdminSettings", s.toJsonString(), -1, 1);
    } catch (s) {
      console.error("Failed to cache admin settings:", s);
    }
    return r;
  } catch (r) {
    console.error("Failed to fetch team admin settings:", r);
    const s = e.get("autorun.cachedAdminSettings", -1);
    if (s) try {
      return qqt.fromJsonString(s, {
        ignoreUnknownFields: !0
      });
    } catch (o) {
      console.error("Failed to parse cached admin settings:", o);
    }
    throw r;
  }
}
function Zhs(t, e, n) {
  const i = e instanceof Error ? e : new Error(String(e));
  t === Lde ? ubt(i, n) : t.reportException(i, n);
}
function lyl(t, e, n) {
  if (e instanceof Error && uD.isErrorNoTelemetry(e)) {
    const i = e.constructor?.name || e.name || "Error",
      r = new Error("<redacted: ErrorNoTelemetry>");
    r.name = i, r.stack = "", Zhs(t, r, {
      ...n,
      "autorun.settings.error.no_telemetry": !0
    });
    return;
  }
  Zhs(t, e, n);
}