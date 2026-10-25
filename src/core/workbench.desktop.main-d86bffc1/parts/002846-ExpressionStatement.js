Yzn.RECENTLY_SHOWN_THRESHOLD_MS = 500, Yzn = re([C(0, wt), C(1, Vc), C(2, kC), C(3, ah), C(4, Qs), C(5, Co), C(6, Oc), C(7, Af), C(8, hn), C(9, ys), C(10, _n), C(11, Tn), C(12, ei), C(13, Qy), C(14, Wn), C(15, qt), C(16, iE), C(17, d9), C(18, Yo), C(19, vLe), C(20, zr), C(21, Jy), C(22, Fne), C(23, Fte), C(24, gb)], Yzn), un(v_, Yzn, 0), upr(), I(), ro(), we(), Ct(), nt(), Mn(), Vn(), Xn(), Gc(), ep(), Ks(), Ty(), rl(), dHe(), rNe();
var Uva = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.editorGroupsService = e, this.storageService = t, this.layoutService = n, this.instantiationService = i, this.embeddedAuxBarEditorPartService = r, this.logService = s, this.experimentService = o, this.composerDataService = a, this._chatVisible = !0, this._isProgrammaticHide = !1, this._isRecoveringEmptyState = !1, this._isEnsuringChatVisible = !1, this._embeddedPartListeners = this._register(new on()), this._onDidCloseLastChatTab = this._register(new be()), this.onDidCloseLastChatTab = this._onDidCloseLastChatTab.event, this._lastAuxiliaryBarVisible = this.layoutService.isVisible("workbench.parts.auxiliarybar", rn), this._register(this.embeddedAuxBarEditorPartService.onDidCreate(l => {
      this.setupEmbeddedPartListeners(l), this.restoreOpenChatsIfNeeded();
    }));
    const c = this.embeddedAuxBarEditorPartService.getPart();
    c && (this.setupEmbeddedPartListeners(c), this.restoreOpenChatsIfNeeded()), this._register(this.layoutService.onDidChangePartVisibility(() => {
      const l = this.layoutService.isVisible("workbench.parts.auxiliarybar", rn),
        u = !this._lastAuxiliaryBarVisible && l;
      if (this._lastAuxiliaryBarVisible = l, !l) {
        this._chatVisible = !1;
        return;
      }
      (this.hasChatEditors() || this.hasOpenComposersToRestore()) && (this._chatVisible = !0), u && this.isFeatureEnabled() && !this._isEnsuringChatVisible && !this.hasChatEditors() && (this._chatVisible || this.hasOpenComposersToRestore()) && this.ensureChatVisibleOrCreate();
    }));
  }
  dispose() {
    this._embeddedPartListeners.clear(), super.dispose();
  }
  isFeatureEnabled() {
    return aI(this.storageService, this.experimentService);
  }
  getOpenComposerIdsToRestore() {
    return this.composerDataService.selectedComposerIds.filter(Boolean).filter(e => !this.isComposerOpenOutsideEmbeddedChatGroup(e));
  }
  hasOpenComposersToRestore() {
    return this.getOpenComposerIdsToRestore().length > 0;
  }
  isComposerOpenOutsideEmbeddedChatGroup(e) {
    return this.editorGroupsService.getGroups(1).some(t => t.editors.some(n => n instanceof eS && n.composerId === e));
  }
  async restoreOpenChatsIfNeeded() {
    const e = this.getOpenComposerIdsToRestore();
    !this.isFeatureEnabled() || !this._chatVisible || this.hasChatEditors() || !this.layoutService.isVisible("workbench.parts.auxiliarybar", rn) || e.length === 0 || (await this.showChatEditorGroup());
  }
  setupEmbeddedPartListeners(e) {
    this._embeddedPartListeners.clear();
    const t = new We(),
      n = t.add(new fo()),
      i = r => {
        const s = new We();
        s.add(r.onDidCloseEditor(o => {
          o.editor instanceof eS && !this._isProgrammaticHide && this.handleEditorClosed();
        })), s.add(r.onWillOpenEditor(o => {
          this.handleWillOpenEditorInChatGroup(o, r);
        })), n.set(r.id, s);
      };
    e.groups.forEach(i), t.add(e.onDidAddGroup(i)), e.onDidRemoveGroup && t.add(e.onDidRemoveGroup(r => {
      n.deleteAndDispose(r.id);
    })), t.add(e.onWillDispose(() => {
      t.dispose(), this._embeddedPartListeners.clear();
    })), this._embeddedPartListeners.value = t;
  }
  handleEditorClosed() {
    this.isFeatureEnabled() && queueMicrotask(() => this.handleEmptyChatGroup());
  }
  handleWillOpenEditorInChatGroup(e, t) {
    if (!this.isFeatureEnabled()) return;
    const n = e.editor;
    Rpe(n.typeId) || (this.logService.debug("[chat-editor-group] Redirecting non-composer editor to main part:", n.typeId), queueMicrotask(async () => {
      try {
        await (this.editorGroupsService.mainPart.getGroups(1).find(s => s.count > 0) || this.editorGroupsService.mainPart.activeGroup).openEditor(n, {
          pinned: !0
        }), await t.closeEditor(n, {
          preserveFocus: !0
        });
      } catch (i) {
        this.logService.error("[chat-editor-group] Failed to redirect editor:", i);
      }
    }));
  }
  async handleEmptyChatGroup() {
    if (!(!this.isFeatureEnabled() || this._isRecoveringEmptyState)) {
      this._isRecoveringEmptyState = !0;
      try {
        if (this.getChatEditorCount() > 0) return;
        this._onDidCloseLastChatTab.fire();
        const e = this.hasOpenComposersToRestore(),
          t = this.layoutService.isVisible("workbench.parts.editor", rn);
        if (e) {
          await this.hideChatEditorGroup(), this.logService.debug("[chat-editor-group] Last chat closed, hiding chat group with hidden composer available");
          return;
        }
        if (t) {
          this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this.logService.debug("[chat-editor-group] Last chat closed, hiding aux bar");
          return;
        }
        await this.createRecoveryChat();
      } finally {
        this._isRecoveringEmptyState = !1;
      }
    }
  }
  async createRecoveryChat() {
    try {
      const t = await this.instantiationService.invokeFunction(i => i.get(Hh)).createComposer({
        openInNewTab: !0,
        skipShowAndFocus: !0
      });
      if (!t?.composerId) return;
      const n = this.embeddedAuxBarEditorPartService.getPart()?.groups[0];
      if (n) {
        const i = this.instantiationService.createInstance(eS, t.composerId);
        await n.openEditor(i, {
          pinned: !0
        }), this.logService.debug("[chat-editor-group] Created recovery chat in maximized mode");
      }
    } catch (e) {
      this.logService.error("[chat-editor-group] Failed to create recovery chat:", e), this.layoutService.setPartHidden(!1, "workbench.parts.editor", rn);
    }
  }
  getChatEditorCount() {
    const e = this.embeddedAuxBarEditorPartService.getPart();
    return e ? e.groups.reduce((t, n) => t + n.editors.filter(i => i instanceof eS).length, 0) : 0;
  }
  getOrCreateChatEditorGroup() {
    if (!this.isFeatureEnabled()) return this.editorGroupsService.activeGroup;
    this.embeddedAuxBarEditorPartService.ensurePart() || (this.layoutService.layout(), this.embeddedAuxBarEditorPartService.ensurePart());
    const e = this.embeddedAuxBarEditorPartService.getPart();
    if (!e) throw new Error("Embedded aux bar editor part could not be initialized");
    return e.activeGroup;
  }
  getChatEditorGroupById(e) {
    if (!this.isFeatureEnabled()) return;
    const t = this.embeddedAuxBarEditorPartService.getPart();
    if (t) {
      for (const n of t.groups) if (n.id === e) return n;
    }
  }
  ensureEmbeddedPartContainer(e) {
    this.isFeatureEnabled() && this.embeddedAuxBarEditorPartService.getOrCreatePart(e);
  }
  disposeEmbeddedPart() {
    this._isProgrammaticHide = !0;
    try {
      this.embeddedAuxBarEditorPartService.disposePart();
    } finally {
      this._isProgrammaticHide = !1;
    }
  }
  hasChatEditors() {
    return this.isFeatureEnabled() && this.getChatEditorCount() > 0;
  }
  isChatPartVisible() {
    return !this.isFeatureEnabled() || this._chatVisible;
  }
  hasVisibleChat() {
    return this.isChatPartVisible() && this.layoutService.isVisible("workbench.parts.auxiliarybar", rn) && this.hasChatEditors();
  }
  async hideChatEditorGroup() {
    !this.isFeatureEnabled() || !this.layoutService.isVisible("workbench.parts.auxiliarybar", rn) || (!this.layoutService.isVisible("workbench.parts.editor", rn) && !this.layoutService.isVisible("workbench.parts.panel") && (await this.layoutService.setUnifiedMaximizeState(!1)), this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this._chatVisible = !1);
  }
  async showChatEditorGroup() {
    if (!this.isFeatureEnabled() || (this._chatVisible = !0, this.hasChatEditors())) return;
    const e = this.getOpenComposerIdsToRestore();
    if (e.length > 0) {
      const t = this.getOrCreateChatEditorGroup();
      for (const n of e) {
        const i = this.instantiationService.createInstance(eS, n);
        await t.openEditor(i, {
          pinned: !0,
          preserveFocus: !0
        });
      }
    }
  }
  forceEmbeddedPartLayout() {
    this.isFeatureEnabled() && this.embeddedAuxBarEditorPartService.forceLayout();
  }
  async ensureChatVisibleOrCreate() {
    if (!(!this.isFeatureEnabled() || this._isEnsuringChatVisible || this.hasVisibleChat())) {
      this._isEnsuringChatVisible = !0;
      try {
        if (this.hasChatEditors() || this.hasOpenComposersToRestore()) await this.showChatEditorGroup();else {
          if (await this.createRecoveryChat(), !this.hasChatEditors()) {
            this.logService.warn("[chat-editor-group] Failed to create chat editor, state not updated");
            return;
          }
          this._chatVisible = !0;
        }
        this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      } finally {
        this._isEnsuringChatVisible = !1;
      }
    }
  }
};
Uva = re([C(0, ys), C(1, _n), C(2, Vc), C(3, wt), C(4, Fte), C(5, Gn), C(6, zr), C(7, Qs)], Uva), un(Fne, Uva, 0), ZG(), Lit(), I(), we(), Obe(), Ty();
var $va = class extends Ee {
  constructor(e, t) {
    super(), this._composerService = t, this._register(e.registerHandler(this));
  }
  async handleURL(e, t) {
    if (e.authority !== "fork-shared-chat" || !Jst()) return !1;
    const n = e.path.substring(1);
    return n ? (await this._composerService.forkSharedConversation(n, {
      insertSelection: !1,
      openInNewTab: !0
    })) !== void 0 : !1;
  }
};
$va = re([C(0, Hoe), C(1, Hh)], $va), Mn(), ea(), I(), we(), qC(), gn(), Ct(), eh(), dn(), T8(), hi(), tr(), lo(), Qt(), qn(), Vn(), sd(), Na(), I();
var SHS = 1200;
function lkm(e) {
  return e.replace(/[^\p{L}\p{M}\p{N}_]/gu, "");
}
function kHS(e) {
  const t = e.trim();
  if (t.length === 0) return {
    original: "",
    cleaned: ""
  };
  const n = t.split(/\s+/),
    i = n[n.length - 1] ?? "";
  return {
    original: i,
    cleaned: lkm(i).toLowerCase()
  };
}
function ukm(e) {
  const {
    text: t,
    word: n
  } = e;
  if (n.length === 0) return t;
  const i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    r = new RegExp(`\\s*${i}\\s*$`, "i");
  return t.replace(r, "").trim().replace(/[\s.,;:\u2014\u2013-]+$/u, "");
}
function c1r(e) {
  return Array.isArray(e) ? Hva(e) : Hva(["submit"]);
}
function Hva(e) {
  const n = (Array.isArray(e) ? e : []).filter(i => typeof i == "string" && i.trim().length > 0 && !/\s/.test(i.trim())).map(i => lkm(i.toLowerCase().trim())).filter(i => i.length > 0);
  return Array.from(new Set(n));
}
function Wva(e, t) {
  const {
    original: n,
    cleaned: i
  } = kHS(e);
  return {
    isTrigger: i.length > 0 && t.some(s => s === i),
    original: n,
    cleaned: i
  };
}
var wHS = class {
  constructor(e, t = SHS) {
    this.host = e, this.debounceMs = t, this.state = "idle", this.latestPartialText = "", this.armedTimer = null;
  }
  start() {
    this.clearArmedTimer(), this.latestPartialText = "", this.state = "listening";
  }
  handleTranscript(e, t) {
    if (t === "final") {
      this.handleFinal(e);
      return;
    }
    if (this.state !== "listening" && this.state !== "armed") return;
    this.latestPartialText = e, this.host.commit(e, t);
    const {
      isTrigger: n
    } = Wva(e, c1r(this.host.readKeywords()));
    n ? this.arm() : this.state === "armed" && (this.clearArmedTimer(), this.state = "listening");
  }
  handleFinal(e) {
    if (this.state === "idle" || this.state === "submitted") return;
    this.clearArmedTimer();
    const {
      isTrigger: t,
      original: n
    } = Wva(e, c1r(this.host.readKeywords()));
    if (this.state === "pending-final") {
      this.host.commit(t ? ukm({
        text: e,
        word: n
      }) : e, "final"), this.fireSubmit();
      return;
    }
    if (!t) {
      this.host.commit(e, "final"), this.state = "idle";
      return;
    }
    this.host.commit(ukm({
      text: e,
      word: n
    }), "final"), this.fireSubmit();
  }
  dispose() {
    this.clearArmedTimer(), this.latestPartialText = "", this.state = "idle";
  }
  arm() {
    this.clearArmedTimer(), this.state = "armed", this.armedTimer = setTimeout(() => this.onArmedTimerFire(), this.debounceMs);
  }
  onArmedTimerFire() {
    if (this.armedTimer = null, this.state !== "armed") return;
    const {
      isTrigger: e
    } = Wva(this.latestPartialText, c1r(this.host.readKeywords()));
    if (!e) {
      this.state = "listening";
      return;
    }
    this.state = "pending-final", this.host.stopRecording();
  }
  fireSubmit() {
    this.state = "submitted", this.host.submit();
  }
  clearArmedTimer() {
    this.armedTimer !== null && (clearTimeout(this.armedTimer), this.armedTimer = null);
  }
};
I(), gn(), Ov(), we(), RA();
var CHS = 5e3,
  THS = 1e4,
  EHS = class {
    constructor(e) {
      this.options = e, this.phase = "open", this.lastPartial = "", this.chunks = new ATe(void 0), this.abortController = new AbortController(), this.settled = new $p(), this.stopTimer = new on(), this.outcome = this.settled.p, this.run();
    }
    pushChunk(e) {
      this.phase === "open" && this.chunks.push(e);
    }
    stop() {
      this.phase === "open" && (this.phase = "stopping", this.chunks.end(), this.armStopTimer(this.options.drainTimeoutMs ?? THS));
    }
    cancel() {
      this.settle({
        kind: "cancelled"
      });
    }
    armStopTimer(e) {
      this.stopTimer.value = nl(() => this.settleDroppedFinal(), e);
    }
    settleDroppedFinal() {
      this.settle({
        kind: "no-final",
        lastPartial: this.lastPartial
      });
    }
    settle(e) {
      this.phase !== "closed" && (this.phase = "closed", this.stopTimer.dispose(), this.chunks.end(), this.abortController.abort(), this.settled.complete(e));
    }
    async *clientMessages() {
      const {
        language: e,
        keyterms: t
      } = this.options.config;
      yield new H2n({
        payload: {
          case: "config",
          value: {
            language: e,
            keyterms: [...t]
          }
        }
      });
      for await (const n of this.chunks) yield new H2n({
        payload: {
          case: "audio",
          value: {
            pcm16: n
          }
        }
      });
      this.phase !== "closed" && (this.armStopTimer(this.options.finalTimeoutMs ?? CHS), yield new H2n({
        payload: {
          case: "control",
          value: {
            type: mso.STOP
          }
        }
      }));
    }
    async run() {
      try {
        const e = await this.options.streamStt(this.clientMessages(), this.abortController.signal);
        for await (const t of e) {
          if (this.phase === "closed") return;
          const n = IHS(t);
          if (n === "final") {
            this.settle({
              kind: "final",
              text: t.text
            });
            return;
          }
          this.lastPartial = t.text, n === "segment" ? this.options.onSegment(t.text) : this.options.onPartial(t.text);
        }
        if (this.phase === "open") {
          this.settle({
            kind: "error",
            error: new Error("STT stream ended before stop")
          });
          return;
        }
        this.settleDroppedFinal();
      } catch (e) {
        if (this.phase === "closed") return;
        if (this.phase === "stopping" && this.lastPartial.length > 0) {
          this.settleDroppedFinal();
          return;
        }
        this.settle({
          kind: "error",
          error: e instanceof Error ? e : new Error(String(e))
        });
      }
    }
  };
function IHS(e) {
  switch (e.kind) {
    case W2n.PARTIAL:
      return "partial";
    case W2n.SEGMENT:
      return "segment";
    case W2n.FINAL:
      return "final";
    default:
      return e.isFinal ? "final" : "partial";
  }
}
var xHS = 300 * 1e3,
  AHS = 500;
function dkm({
  audioContext: e,
  sourceNode: t,
  processorNode: n
}) {
  "port" in n && (n.port.onmessage = null), "onaudioprocess" in n && (n.onaudioprocess = null), n.disconnect(), t.disconnect(), e.state !== "closed" && e.close();
}
var Gva = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.aiService = e, this.notificationService = n, this.openerService = i, this.storageService = r, this.reactiveStorageService = s, this.state = {
      status: "idle"
    }, this.microphoneReservations = 0, this._onDidChangeMicrophoneReserved = this._register(new be()), this.onDidChangeMicrophoneReserved = this._onDidChangeMicrophoneReserved.event, this._onStateChanged = this._register(new be()), this.onStateChanged = this._onStateChanged.event, this._onError = this._register(new be()), this.onError = this._onError.event, this._onTranscriptCommit = this._register(new be()), this.onTranscriptCommit = this._onTranscriptCommit.event, this._onSubmitRequested = this._register(new be()), this.onSubmitRequested = this._onSubmitRequested.event, this._onCancelled = this._register(new be()), this.onCancelled = this._onCancelled.event, this.startRequestId = 0, this.keywordDetectionHeld = !1, this.audioBuffer = [], this.accumulatedBytes = 0, this.MAX_BUFFER_SIZE = 50, this.TARGET_CHUNK_BYTES = 640, this.recordingCapTimer = this._register(new on()), this.voiceInputRecordingKey = ddh.bindTo(t);
  }
  forwardTranscript(e, t) {
    if (this.currentOwnerId === void 0) return;
    const n = t !== "final" && this.state.status === "processing";
    if (this.keywordDetector !== void 0 && !n) {
      this.keywordDetector.handleTranscript(e, t);
      return;
    }
    this._onTranscriptCommit.fire({
      text: e,
      kind: t,
      ownerId: this.currentOwnerId
    });
  }
  buildDetector(e) {
    return new wHS({
      commit: (t, n) => this._onTranscriptCommit.fire({
        text: t,
        kind: n,
        ownerId: e
      }),
      submit: () => this._onSubmitRequested.fire({
        ownerId: e
      }),
      stopRecording: () => void this.stop(),
      readKeywords: () => this.reactiveStorageService.applicationUserPersistentStorage.voiceModeSubmitKeywords
    });
  }
  getState() {
    return this.state;
  }
  reserveMicrophone() {
    if (this.state.status !== "idle" && this.state.status !== "error") return;
    this.microphoneReservations++, this.microphoneReservations === 1 && this._onDidChangeMicrophoneReserved.fire(!0);
    let e = !1;
    return {
      dispose: () => {
        e || (e = !0, this.microphoneReservations = Math.max(0, this.microphoneReservations - 1), this.microphoneReservations === 0 && this._onDidChangeMicrophoneReserved.fire(!1));
      }
    };
  }
  isMicrophoneReserved() {
    return this.microphoneReservations > 0;
  }
  async start(e) {
    if (this.microphoneReservations > 0 || this.state.status !== "idle" && this.state.status !== "error") return;
    const t = ++this.startRequestId,
      n = c1r(this.reactiveStorageService.applicationUserPersistentStorage.voiceModeSubmitKeywords),
      i = e.keywordDetectionEnabled === !0 && n.length > 0,
      r = e.holdToTalk === !0;
    this.currentOptions = e, this.keywordDetector?.dispose(), this.keywordDetector = void 0, this.keywordDetectionHeld = i && r, this.currentOwnerId = e.ownerId, i && !r && this.armKeywordDetection(e.ownerId), this.setState({
      status: "requesting_permission",
      ownerId: e.ownerId
    });
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: e.deviceId,
          echoCancellation: !0,
          noiseSuppression: !0,
          autoGainControl: !0,
          sampleRate: 16e3,
          channelCount: 1
        }
      });
      if (t !== this.startRequestId) {
        s.getTracks().forEach(o => o.stop());
        return;
      }
      this.mediaStream = s, await this.startStream(s, t, n);
    } catch (s) {
      if (t !== this.startRequestId) return;
      this.endKeywordSession(), this.stopStreamCapture();
      const o = s instanceof Error && s.name === "NotAllowedError";
      this.handleError(s, !o);
    }
  }
  async stop() {
    if (this.state.status === "requesting_permission") {
      this.cancelSession();
      return;
    }
    if (this.state.status === "processing" && this.streamSession !== void 0) {
      await this.streamSession.outcome;
      return;
    }
    const e = this.streamSession;
    if (this.state.status !== "recording" || e === void 0) return;
    this.setState({
      status: "processing"
    });
    const t = this.flushBuffer();
    t.length > 0 && e.pushChunk(t), this.stopStreamCapture(), e.stop(), await e.outcome;
  }
  async cancel() {
    const {
      ownerId: e
    } = this.state;
    e !== void 0 && this._onCancelled.fire({
      ownerId: e
    }), this.cancelSession();
  }
  async releaseHold() {
    const {
      status: e
    } = this.state;
    if (!(e === "requesting_permission" || e === "recording" && this.recordedMs() < AHS)) {
      await this.stop();
      return;
    }
    const n = this.currentOptions;
    n !== void 0 && (this.currentOptions = {
      ...n,
      holdToTalk: !1
    }, this.keywordDetectionHeld && (this.keywordDetectionHeld = !1, this.armKeywordDetection(n.ownerId)));
  }
  armKeywordDetection(e) {
    this.keywordDetector = this.buildDetector(e), this.keywordDetector.start();
  }
  cancelSession() {
    this.startRequestId++, this.cleanup();
  }
  endKeywordSession() {
    this.keywordDetector?.dispose(), this.keywordDetector = void 0, this.keywordDetectionHeld = !1, this.currentOwnerId = void 0;
  }
  async getAvailableDevices() {
    return (await navigator.mediaDevices.enumerateDevices()).filter(t => t.kind === "audioinput");
  }
  async setDevice(e) {
    const t = this.state.status === "recording";
    t && this.cancelSession(), this.setState({
      deviceId: e
    }), t && this.currentOptions && (await this.start({
      ...this.currentOptions,
      deviceId: e
    }));
  }
  getMediaStream() {
    return this.mediaStream;
  }
  resolveLanguage() {
    return UHv(ph(this.storageService, "voiceInputLanguage"));
  }
  async initAudioContext(e) {
    const t = new AudioContext({
        sampleRate: 16e3
      }),
      n = t.createMediaStreamSource(e);
    let i;
    try {
      const r = $d.asBrowserUri("vs/workbench/contrib/composer/browser/voice/voice-processor.js").toString(!0);
      await t.audioWorklet.addModule(r);
      const s = new AudioWorkletNode(t, "voice-processor");
      s.port.onmessage = o => {
        this.handleAudioChunk(new Uint8Array(o.data));
      }, i = s;
    } catch {
      const r = t.createScriptProcessor(512, 1, 1);
      r.onaudioprocess = s => {
        this.handleAudioChunk(this.convertToPCM16(s.inputBuffer.getChannelData(0)));
      }, i = r;
    }
    return n.connect(i), i.connect(t.destination), {
      audioContext: t,
      sourceNode: n,
      processorNode: i
    };
  }
  commitCapture({
    audioContext: e,
    sourceNode: t,
    processorNode: n
  }) {
    this.audioContext = e, this.sourceNode = t, this.processorNode = n;
  }
  convertToPCM16(e) {
    const t = new Int16Array(e.length);
    for (let n = 0; n < e.length; n++) {
      const i = Math.max(-1, Math.min(1, e[n]));
      t[n] = i < 0 ? i * 32768 : i * 32767;
    }
    return new Uint8Array(t.buffer);
  }
  handleAudioChunk(e) {
    if (this.state.status === "recording") {
      if (this.audioBuffer.length >= this.MAX_BUFFER_SIZE) {
        const t = this.audioBuffer.shift();
        t && (this.accumulatedBytes -= t.length);
      }
      this.audioBuffer.push(e), this.accumulatedBytes += e.length, this.accumulatedBytes >= this.TARGET_CHUNK_BYTES && this.streamSession?.pushChunk(this.flushBuffer());
    }
  }
  flushBuffer() {
    if (this.audioBuffer.length === 0) return new Uint8Array(0);
    const e = this.accumulatedBytes,
      t = new Uint8Array(e);
    let n = 0;
    for (const i of this.audioBuffer) t.set(i, n), n += i.length;
    return this.audioBuffer = [], this.accumulatedBytes = 0, t;
  }
  discardCapture(e, t) {
    t !== void 0 && (t.getTracks().forEach(n => n.stop()), this.mediaStream === t && (this.mediaStream = void 0)), dkm(e);
  }
  stopStreamCapture() {
    this.mediaStream?.getTracks().forEach(e => e.stop()), this.mediaStream = void 0, this.audioContext !== void 0 && this.sourceNode !== void 0 && this.processorNode !== void 0 && dkm({
      audioContext: this.audioContext,
      sourceNode: this.sourceNode,
      processorNode: this.processorNode
    }), this.audioContext = void 0, this.processorNode = void 0, this.sourceNode = void 0, this.audioBuffer = [], this.accumulatedBytes = 0;
  }
  async startStream(e, t, n) {
    const i = await this.initAudioContext(e);
    if (t !== this.startRequestId) {
      this.discardCapture(i, e);
      return;
    }
    this.commitCapture(i);
    const r = new EHS({
      streamStt: async (s, o) => (await this.aiService.aiClient()).streamStt(s, {
        signal: o
      }),
      config: {
        language: this.resolveLanguage(),
        keyterms: this.keywordDetector !== void 0 ? n : []
      },
      onPartial: s => this.forwardTranscript(s, "partial"),
      onSegment: s => this.forwardTranscript(s, "segment")
    });
    this.streamSession = r, this.recordingCapTimer.value = nl(() => void this.stop(), xHS), this.setState({
      status: "recording"
    }), r.outcome.then(s => this.onStreamSessionSettled(r, s));
  }
  onStreamSessionSettled(e, t) {
    if (this.streamSession === e) {
      switch (this.streamSession = void 0, this.recordingCapTimer.clear(), this.stopStreamCapture(), t.kind) {
        case "error":
          this.endKeywordSession(), this.setState({
            status: "error",
            error: {
              code: this.getErrorCode(t.error),
              message: this.getUserFriendlyErrorMessage(t.error),
              recoverable: !0
            }
          }), this._onError.fire(t.error);
          return;
        case "final":
          this.forwardFinal(t.text);
          break;
        case "no-final":
          this.forwardFinal(t.lastPartial);
          break;
        case "cancelled":
          break;
        default:
          eN(t);
      }
      this.endKeywordSession(), this.setState({
        status: "idle",
        error: void 0
      });
    }
  }
  forwardFinal(e) {
    const t = e.trim();
    t.length > 0 && this.forwardTranscript(t, "final");
  }
  recordedMs() {
    return this.recordingStartedAt !== void 0 ? Date.now() - this.recordingStartedAt : 0;
  }
  setState(e) {
    const t = {
      ...this.state,
      ...e
    };
    (t.status === "idle" || t.status === "error") && (t.ownerId = void 0), t.status === "recording" && this.state.status !== "recording" ? this.recordingStartedAt = Date.now() : t.status !== "recording" && (this.recordingStartedAt = void 0), this.state = t, this.voiceInputRecordingKey.set(this.state.status === "recording" || this.state.status === "processing" && this.streamSession !== void 0), this._onStateChanged.fire(this.state);
  }
  handleError(e, t = !0) {
    const n = this.getErrorCode(e),
      i = this.getUserFriendlyErrorMessage(e);
    if (this.setState({
      status: "error",
      error: {
        code: n,
        message: i,
        recoverable: t
      }
    }), this._onError.fire(e), n === "MICROPHONE_PERMISSION_DENIED") if (Di || Ho) {
      const r = Di ? "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone" : "ms-settings:privacy-microphone";
      this.notificationService.prompt(_i.Error, "Cursor does not have access to your microphone. Please enable in Settings.", [{
        label: "Open Settings",
        run: () => {
          this.openerService.open(Ae.parse(r), {
            openExternal: !0
          });
        }
      }]);
    } else this.notificationService.notify({
      severity: _i.Error,
      message: "Cursor does not have access to your microphone. Please enable in Settings."
    });
    t || this.cleanup();
  }
  getErrorCode(e) {
    return e.name === "NotAllowedError" ? "MICROPHONE_PERMISSION_DENIED" : e.name === "NotFoundError" ? "AUDIO_DEVICE_UNAVAILABLE" : e.name === "AbortError" ? "NETWORK_CONNECTION_FAILED" : e.name === "ConnectError" || e.message.includes("ConnectError") ? "SERVER_CONNECTION_FAILED" : e.message.includes("HTTP 505") || e.message.includes("HTTP 500") ? "SERVER_ERROR" : "UNKNOWN";
  }
  getUserFriendlyErrorMessage(e) {
    const t = this.getErrorCode(e),
      n = {
        MICROPHONE_PERMISSION_DENIED: "Microphone access denied. Please enable microphone permissions in your browser settings.",
        AUDIO_DEVICE_UNAVAILABLE: "No microphone found. Please connect a microphone and try again.",
        NETWORK_CONNECTION_FAILED: "Network connection failed. Please check your internet connection.",
        SERVER_CONNECTION_FAILED: "Failed to connect to voice service. Please try again.",
        SERVER_ERROR: "Voice service is temporarily unavailable. Please try again later.",
        UNKNOWN: "An error occurred with voice input. Please try again."
      };
    return n[t] || n.UNKNOWN;
  }
  cleanup() {
    this.endKeywordSession();
    const e = this.streamSession;
    this.streamSession = void 0, this.recordingCapTimer.clear(), e?.cancel(), this.stopStreamCapture(), this.setState({
      status: "idle",
      error: void 0
    });
  }
  dispose() {
    this.cleanup(), super.dispose();
  }
};
Gva = re([C(0, ju), C(1, Tn), C(2, pi), C(3, zs), C(4, _n), C(5, Co)], Gva), I(), we(), Ct(), ro(), eh(), tr(), RA();
var RHS = "This is a voice preview.",
  MHS = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
function DHS(e) {
  const t = e instanceof Error ? e.message : "";
  return t.includes("play() can only be initiated by a user gesture") || t.includes("The play() request was interrupted") || t.toLowerCase().includes("audiocontext") ? "Click Play again to hear the voice sample" : t || "Could not play the voice sample";
}
function PHS(e) {
  return e.AudioContext ?? e.webkitAudioContext;
}
var jva = class extends Ee {
  constructor(e, t) {
    super(), this.aiService = e, this.notificationService = t, this.state = {
      status: "idle"
    }, this._onStateChanged = this._register(new be()), this.onStateChanged = this._onStateChanged.event, this.playGeneration = 0;
  }
  getState() {
    return this.state;
  }
  async playVoicePreview({
    voiceId: e,
    speed: t
  }) {
    await this.speak(new fso({
      text: RHS,
      voiceId: e,
      speed: t
    }));
  }
  stop() {
    this.playGeneration += 1, this.stopInternal(), this.setState({
      status: "idle"
    });
  }
  dispose() {
    this.playGeneration += 1, this.stopInternal(), this.audioContext && (this.audioContext.close(), this.audioContext = void 0), super.dispose();
  }
  async speak(e) {
    const t = ++this.playGeneration;
    this.stopInternal(), this.setState({
      status: "loading"
    });
    const n = this.unlockAudioContext();
    if (n?.state === "suspended" && (await n.resume()), t === this.playGeneration) {
      n || this.primePlaybackElement();
      try {
        const i = await this.aiService.aiClient();
        if (t !== this.playGeneration) return;
        const r = await i.textToSpeech(e);
        if (t !== this.playGeneration) return;
        if (r.audio.length === 0) throw new Error("Grok TTS returned no audio");
        this.setState({
          status: "playing"
        }), n ? await this.playViaWebAudio(n, r.audio, t) : await this.playAudioBytes(r.audio, r.mimeType || "audio/mpeg", t);
      } catch (i) {
        if (t !== this.playGeneration) return;
        this.setState({
          status: "idle"
        }), this.notificationService.error(DHS(i));
      }
    }
  }
  unlockAudioContext() {
    const e = PHS(rn);
    if (e) return (!this.audioContext || this.audioContext.state === "closed") && (this.audioContext = new e()), this.audioContext;
  }
  primePlaybackElement() {
    const e = new Audio(MHS);
    e.volume = 1, this.audio = e, e.play().catch(() => {});
  }
  async playViaWebAudio(e, t, n) {
    const i = new Uint8Array(t.byteLength);
    i.set(t);
    const r = await e.decodeAudioData(i.buffer);
    if (n !== this.playGeneration || (e.state === "suspended" && (await e.resume()), n !== this.playGeneration)) return;
    this.stopSourceNode();
    const s = e.createBufferSource();
    s.buffer = r, s.connect(e.destination), this.sourceNode = s, s.onended = () => {
      n === this.playGeneration && (this.stopInternal(), this.setState({
        status: "idle"
      }));
    }, s.start();
  }
  async playAudioBytes(e, t, n) {
    const i = new Uint8Array(e.byteLength);
    i.set(e);
    const r = new Blob([i], {
        type: t
      }),
      s = URL.createObjectURL(r);
    this.objectUrl && URL.revokeObjectURL(this.objectUrl), this.objectUrl = s;
    const o = this.audio ?? new Audio();
    o.volume = 1, o.src = s, this.audio = o, o.onended = () => {
      n === this.playGeneration && (this.stopInternal(), this.setState({
        status: "idle"
      }));
    }, o.onerror = () => {
      n === this.playGeneration && (this.stopInternal(), this.setState({
        status: "idle"
      }), this.notificationService.error("Could not play the voice sample audio"));
    };
    try {
      await o.play();
    } catch (a) {
      if (n === this.playGeneration) throw a;
    }
  }
  stopSourceNode() {
    if (this.sourceNode) {
      this.sourceNode.onended = null;
      try {
        this.sourceNode.stop();
      } catch {}
      try {
        this.sourceNode.disconnect();
      } catch {}
      this.sourceNode = void 0;
    }
  }
  stopInternal() {
    this.stopSourceNode(), this.audio && (this.audio.onended = null, this.audio.onerror = null, this.audio.pause(), this.audio.src = "", this.audio = void 0), this.objectUrl && (URL.revokeObjectURL(this.objectUrl), this.objectUrl = void 0);
  }
  setState(e) {
    this.state = e, this._onStateChanged.fire(e);
  }
};
jva = re([C(0, ju), C(1, pi)], jva), I(), ii(), Ct(), we(), wi(), Xn(), di(), jr(), EC();
var LHS = "cursor.codebaseTelemetry.reportComposerRequest",
  Vva = class extends Ee {
    constructor(e, t, n, i, r) {
      if (super(), this.composerEventService = e, this.commandService = t, this.workspaceContextService = n, this.environmentService = i, this.logService = r, this.reportFailureCount = 0, this.reportNextLogAt = 1, this.environmentService.isGlass) {
        const s = this.workspaceContextService.getWorkspace();
        this._register(It.filter(this.composerEventService.onDidSendRequestForWorkspace, o => o.workspaceIdentifier.id === s.id)(o => {
          this.report({
            event: "started",
            requestId: o.generationUUID
          });
        })), this._register(It.filter(this.composerEventService.onDidFinishStreamChatForWorkspace, o => o.workspaceIdentifier.id === s.id)(o => {
          this.onStreamFinish(o);
        }));
        return;
      }
      this._register(this.composerEventService.onDidSendRequest(s => {
        this.report({
          event: "started",
          requestId: s.generationUUID
        });
      })), this._register(this.composerEventService.onDidFinishStreamChat(s => {
        this.onStreamFinish(s);
      }));
    }
    onStreamFinish({
      generationUUID: e,
      requestSent: t
    }) {
      e === void 0 || !t || this.report({
        event: "ended",
        requestId: e
      });
    }
    report(e) {
      this.commandService.executeCommand(LHS, e).catch(t => {
        this.reportFailureCount++, this.reportFailureCount >= this.reportNextLogAt && (this.reportNextLogAt *= 2, this.logService.warn(`[CodebaseTelemetry] Reporting a composer request failed (failure #${this.reportFailureCount}): ${Wm(t)}`));
      });
    }
  };
Vva = re([C(0, Qy), C(1, Wn), C(2, ei), C(3, nr), C(4, Gn)], Vva), I(), Qt(), wi(), Wi(), we(), Xn(), tr(), lo(), di(), sE(), gH(), Tu(), JG(), rl(), I(), Qt(), gH(), I(), eo(), pEe(), UR();
async function NHS(e, t, n) {
  if (!Kbn(e)) return !1;
  if (await t.composerDataService.getComposerHandleById(e)) return await t.agentLayoutService.openComposer({
    type: "local",
    id: e
  }), !0;
  const r = t.workspaceContextService.getWorkspace(),
    s = await o$e(r, t.pathService),
    o = await hRo(t.fileService, r$e({
      transcriptsDir: s,
      conversationId: e,
      preferJsonl: n?.preferJsonl ?? !0
    }));
  return o ? (await t.openerService.open(o, {
    fromUserGesture: !0
  }), !0) : !1;
}