SKi.RECENTLY_SHOWN_THRESHOLD_MS = 500, SKi = Ae([F(0, _n), F(1, Td), F(2, WI), F(3, KS), F(4, no), F(5, ia), F(6, bb), F(7, uy), F(8, mr), F(9, wa), F(10, yi), F(11, Dr), F(12, kr), F(13, Xb), F(14, sr), F(15, fi), F(16, RA), F(17, EG), F(18, Zr), F(19, oCe), F(20, Pr), F(21, Om), F(22, zle), F(23, Ppe), F(24, ES)], SKi), Cn(Uy, SKi, 0), sRt(), E(), Ns(), Ve(), qt(), kt(), Un(), er(), Xi(), Nd(), Iv(), bs(), _L(), K9e(), g1(), Hl(), MRt(), gct(), Yqe();
var aqc = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.editorGroupsService = t, this.storageService = e, this.layoutService = n, this.instantiationService = i, this.embeddedAuxBarEditorPartService = r, this.logService = s, this.experimentService = o, this.composerDataService = a, this._chatVisible = !0, this._isProgrammaticHide = !1, this._isRecoveringEmptyState = !1, this._isEnsuringChatVisible = !1, this._embeddedPartListeners = this._register(new ei()), this._onDidCloseLastChatTab = this._register(new Ze()), this.onDidCloseLastChatTab = this._onDidCloseLastChatTab.event, this._lastAuxiliaryBarVisible = this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut), this._register(this.embeddedAuxBarEditorPartService.onDidCreate(c => {
      this.setupEmbeddedPartListeners(c), this.restoreOpenChatsIfNeeded();
    }));
    const l = this.embeddedAuxBarEditorPartService.getPart();
    l && (this.setupEmbeddedPartListeners(l), this.restoreOpenChatsIfNeeded()), this._register(this.layoutService.onDidChangePartVisibility(() => {
      const c = this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut),
        u = !this._lastAuxiliaryBarVisible && c;
      if (this._lastAuxiliaryBarVisible = c, !c) {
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
    return NP(this.storageService, this.experimentService);
  }
  getOpenComposerIdsToRestore() {
    return this.composerDataService.selectedComposerIds.filter(Boolean).filter(t => !this.isComposerOpenOutsideEmbeddedChatGroup(t));
  }
  hasOpenComposersToRestore() {
    return this.getOpenComposerIdsToRestore().length > 0;
  }
  isComposerOpenOutsideEmbeddedChatGroup(t) {
    return this.editorGroupsService.getGroups(1).some(e => e.editors.some(n => n instanceof jk && n.composerId === t));
  }
  async restoreOpenChatsIfNeeded() {
    const t = this.getOpenComposerIdsToRestore();
    !this.isFeatureEnabled() || !this._chatVisible || this.hasChatEditors() || !this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut) || t.length === 0 || (await this.showChatEditorGroup());
  }
  setupEmbeddedPartListeners(t) {
    this._embeddedPartListeners.clear();
    const e = new Pt(),
      n = e.add(new ua()),
      i = r => {
        const s = new Pt();
        s.add(r.onDidCloseEditor(o => {
          o.editor instanceof jk && !this._isProgrammaticHide && this.handleEditorClosed();
        })), s.add(r.onWillOpenEditor(o => {
          this.handleWillOpenEditorInChatGroup(o, r);
        })), n.set(r.id, s);
      };
    t.groups.forEach(i), e.add(t.onDidAddGroup(i)), t.onDidRemoveGroup && e.add(t.onDidRemoveGroup(r => {
      n.deleteAndDispose(r.id);
    })), e.add(t.onWillDispose(() => {
      e.dispose(), this._embeddedPartListeners.clear();
    })), this._embeddedPartListeners.value = e;
  }
  handleEditorClosed() {
    this.isFeatureEnabled() && queueMicrotask(() => this.handleEmptyChatGroup());
  }
  handleWillOpenEditorInChatGroup(t, e) {
    if (!this.isFeatureEnabled()) return;
    const n = t.editor;
    MTe(n.typeId) || (this.logService.debug("[chat-editor-group] Redirecting non-composer editor to main part:", n.typeId), queueMicrotask(async () => {
      try {
        await (this.editorGroupsService.mainPart.getGroups(1).find(s => s.count > 0) || this.editorGroupsService.mainPart.activeGroup).openEditor(n, {
          pinned: !0
        }), await e.closeEditor(n, {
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
        const t = this.hasOpenComposersToRestore(),
          e = this.layoutService.isVisible("workbench.parts.editor", Ut);
        if (t) {
          await this.hideChatEditorGroup(), this.logService.debug("[chat-editor-group] Last chat closed, hiding chat group with hidden composer available");
          return;
        }
        if (e) {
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
      const e = await this.instantiationService.invokeFunction(i => i.get(ep)).createComposer({
        openInNewTab: !0,
        skipShowAndFocus: !0
      });
      if (!e?.composerId) return;
      const n = this.embeddedAuxBarEditorPartService.getPart()?.groups[0];
      if (n) {
        const i = this.instantiationService.createInstance(jk, e.composerId);
        await n.openEditor(i, {
          pinned: !0
        }), this.logService.debug("[chat-editor-group] Created recovery chat in maximized mode");
      }
    } catch (t) {
      this.logService.error("[chat-editor-group] Failed to create recovery chat:", t), this.layoutService.setPartHidden(!1, "workbench.parts.editor", Ut);
    }
  }
  getChatEditorCount() {
    const t = this.embeddedAuxBarEditorPartService.getPart();
    return t ? t.groups.reduce((e, n) => e + n.editors.filter(i => i instanceof jk).length, 0) : 0;
  }
  getOrCreateChatEditorGroup() {
    if (!this.isFeatureEnabled()) return this.editorGroupsService.activeGroup;
    this.embeddedAuxBarEditorPartService.ensurePart() || (this.layoutService.layout(), this.embeddedAuxBarEditorPartService.ensurePart());
    const t = this.embeddedAuxBarEditorPartService.getPart();
    if (!t) throw new Error("Embedded aux bar editor part could not be initialized");
    return t.activeGroup;
  }
  getChatEditorGroupById(t) {
    if (!this.isFeatureEnabled()) return;
    const e = this.embeddedAuxBarEditorPartService.getPart();
    if (e) {
      for (const n of e.groups) if (n.id === t) return n;
    }
  }
  ensureEmbeddedPartContainer(t) {
    this.isFeatureEnabled() && this.embeddedAuxBarEditorPartService.getOrCreatePart(t);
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
    return this.isChatPartVisible() && this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut) && this.hasChatEditors();
  }
  async hideChatEditorGroup() {
    !this.isFeatureEnabled() || !this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut) || (!this.layoutService.isVisible("workbench.parts.editor", Ut) && !this.layoutService.isVisible("workbench.parts.panel") && (await this.layoutService.setUnifiedMaximizeState(!1)), this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this._chatVisible = !1);
  }
  async showChatEditorGroup() {
    if (!this.isFeatureEnabled() || (this._chatVisible = !0, this.hasChatEditors())) return;
    const t = this.getOpenComposerIdsToRestore();
    if (t.length > 0) {
      const e = this.getOrCreateChatEditorGroup();
      for (const n of t) {
        const i = this.instantiationService.createInstance(jk, n);
        await e.openEditor(i, {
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
aqc = Ae([F(0, wa), F(1, yi), F(2, Td), F(3, _n), F(4, Ppe), F(5, Ni), F(6, Pr), F(7, no)], aqc), Cn(zle, aqc, 0), AF(), sMe(), E(), Ve(), EPe(), g1(), qOn();
var lqc = class extends at {
  constructor(t, e) {
    super(), this._composerService = e, this._register(t.registerHandler(this));
  }
  async handleURL(t, e) {
    if (t.authority !== "fork-shared-chat" || !QFe()) return !1;
    const n = t.path.substring(1);
    return n ? (await this._composerService.forkSharedConversation(n, {
      insertSelection: !1,
      openInNewTab: !0
    })) !== void 0 : !1;
  }
};
lqc = Ae([F(0, Tbe), F(1, ep)], lqc), Un(), Ss(), E(), Ve(), gE(), Xn(), qt(), jc(), Vi(), F4(), Yi(), Gs(), kc(), Sn(), Ri(), er(), wu(), Ja(), S0v(), E(), Xn(), Kg(), Ve(), cM();
var eaI = 5e3,
  taI = 1e4,
  naI = class {
    constructor(t) {
      this.options = t, this.phase = "open", this.lastPartial = "", this.chunks = new mPe(void 0), this.abortController = new AbortController(), this.settled = new df(), this.stopTimer = new ei(), this.outcome = this.settled.p, this.run();
    }
    pushChunk(t) {
      this.phase === "open" && this.chunks.push(t);
    }
    stop() {
      this.phase === "open" && (this.phase = "stopping", this.chunks.end(), this.armStopTimer(this.options.drainTimeoutMs ?? taI));
    }
    cancel() {
      this.settle({
        kind: "cancelled"
      });
    }
    armStopTimer(t) {
      this.stopTimer.value = $l(() => this.settleDroppedFinal(), t);
    }
    settleDroppedFinal() {
      this.settle({
        kind: "no-final",
        lastPartial: this.lastPartial
      });
    }
    settle(t) {
      this.phase !== "closed" && (this.phase = "closed", this.stopTimer.dispose(), this.chunks.end(), this.abortController.abort(), this.settled.complete(t));
    }
    async *clientMessages() {
      const {
        language: t,
        keyterms: e
      } = this.options.config;
      yield new Loi({
        payload: {
          case: "config",
          value: {
            language: t,
            keyterms: [...e]
          }
        }
      });
      for await (const n of this.chunks) yield new Loi({
        payload: {
          case: "audio",
          value: {
            pcm16: n
          }
        }
      });
      this.phase !== "closed" && (this.armStopTimer(this.options.finalTimeoutMs ?? eaI), yield new Loi({
        payload: {
          case: "control",
          value: {
            type: Izo.STOP
          }
        }
      }));
    }
    async run() {
      try {
        const t = await this.options.streamStt(this.clientMessages(), this.abortController.signal);
        for await (const e of t) {
          if (this.phase === "closed") return;
          const n = iaI(e);
          if (n === "final") {
            this.settle({
              kind: "final",
              text: e.text
            });
            return;
          }
          this.lastPartial = e.text, n === "segment" ? this.options.onSegment(e.text) : this.options.onPartial(e.text);
        }
        if (this.phase === "open") {
          this.settle({
            kind: "error",
            error: new Error("STT stream ended before stop")
          });
          return;
        }
        this.settleDroppedFinal();
      } catch (t) {
        if (this.phase === "closed") return;
        if (this.phase === "stopping" && this.lastPartial.length > 0) {
          this.settleDroppedFinal();
          return;
        }
        this.settle({
          kind: "error",
          error: t instanceof Error ? t : new Error(String(t))
        });
      }
    }
  };
function iaI(t) {
  switch (t.kind) {
    case Ooi.PARTIAL:
      return "partial";
    case Ooi.SEGMENT:
      return "segment";
    case Ooi.FINAL:
      return "final";
    default:
      return t.isFinal ? "final" : "partial";
  }
}
var raI = 300 * 1e3,
  saI = 500;
function YRb({
  audioContext: t,
  sourceNode: e,
  processorNode: n
}) {
  "port" in n && (n.port.onmessage = null), "onaudioprocess" in n && (n.onaudioprocess = null), n.disconnect(), e.disconnect(), t.state !== "closed" && t.close();
}
var cqc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.aiService = t, this.notificationService = n, this.openerService = i, this.storageService = r, this.reactiveStorageService = s, this.state = {
      status: "idle"
    }, this.microphoneReservations = 0, this._onDidChangeMicrophoneReserved = this._register(new Ze()), this.onDidChangeMicrophoneReserved = this._onDidChangeMicrophoneReserved.event, this._onStateChanged = this._register(new Ze()), this.onStateChanged = this._onStateChanged.event, this._onError = this._register(new Ze()), this.onError = this._onError.event, this._onTranscriptCommit = this._register(new Ze()), this.onTranscriptCommit = this._onTranscriptCommit.event, this._onSubmitRequested = this._register(new Ze()), this.onSubmitRequested = this._onSubmitRequested.event, this._onCancelled = this._register(new Ze()), this.onCancelled = this._onCancelled.event, this.startRequestId = 0, this.keywordDetectionHeld = !1, this.audioBuffer = [], this.accumulatedBytes = 0, this.MAX_BUFFER_SIZE = 50, this.TARGET_CHUNK_BYTES = 640, this.recordingCapTimer = this._register(new ei()), this.voiceInputRecordingKey = nrf.bindTo(e);
  }
  forwardTranscript(t, e) {
    if (this.currentOwnerId === void 0) return;
    const n = e !== "final" && this.state.status === "processing";
    if (this.keywordDetector !== void 0 && !n) {
      this.keywordDetector.handleTranscript(t, e);
      return;
    }
    this._onTranscriptCommit.fire({
      text: t,
      kind: e,
      ownerId: this.currentOwnerId
    });
  }
  buildDetector(t) {
    return new y0v({
      commit: (e, n) => this._onTranscriptCommit.fire({
        text: e,
        kind: n,
        ownerId: t
      }),
      submit: () => this._onSubmitRequested.fire({
        ownerId: t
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
    let t = !1;
    return {
      dispose: () => {
        t || (t = !0, this.microphoneReservations = Math.max(0, this.microphoneReservations - 1), this.microphoneReservations === 0 && this._onDidChangeMicrophoneReserved.fire(!1));
      }
    };
  }
  isMicrophoneReserved() {
    return this.microphoneReservations > 0;
  }
  async start(t) {
    if (this.microphoneReservations > 0 || this.state.status !== "idle" && this.state.status !== "error") return;
    const e = ++this.startRequestId,
      n = N2s(this.reactiveStorageService.applicationUserPersistentStorage.voiceModeSubmitKeywords),
      i = t.keywordDetectionEnabled === !0 && n.length > 0,
      r = t.holdToTalk === !0;
    this.currentOptions = t, this.keywordDetector?.dispose(), this.keywordDetector = void 0, this.keywordDetectionHeld = i && r, this.currentOwnerId = t.ownerId, i && !r && this.armKeywordDetection(t.ownerId), this.setState({
      status: "requesting_permission",
      ownerId: t.ownerId
    });
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: t.deviceId,
          echoCancellation: !0,
          noiseSuppression: !0,
          autoGainControl: !0,
          sampleRate: 16e3,
          channelCount: 1
        }
      });
      if (e !== this.startRequestId) {
        s.getTracks().forEach(o => o.stop());
        return;
      }
      this.mediaStream = s, await this.startStream(s, e, n);
    } catch (s) {
      if (e !== this.startRequestId) return;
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
    const t = this.streamSession;
    if (this.state.status !== "recording" || t === void 0) return;
    this.setState({
      status: "processing"
    });
    const e = this.flushBuffer();
    e.length > 0 && t.pushChunk(e), this.stopStreamCapture(), t.stop(), await t.outcome;
  }
  async cancel() {
    const {
      ownerId: t
    } = this.state;
    t !== void 0 && this._onCancelled.fire({
      ownerId: t
    }), this.cancelSession();
  }
  async releaseHold() {
    const {
      status: t
    } = this.state;
    if (!(t === "requesting_permission" || t === "recording" && this.recordedMs() < saI)) {
      await this.stop();
      return;
    }
    const n = this.currentOptions;
    n !== void 0 && (this.currentOptions = {
      ...n,
      holdToTalk: !1
    }, this.keywordDetectionHeld && (this.keywordDetectionHeld = !1, this.armKeywordDetection(n.ownerId)));
  }
  armKeywordDetection(t) {
    this.keywordDetector = this.buildDetector(t), this.keywordDetector.start();
  }
  cancelSession() {
    this.startRequestId++, this.cleanup();
  }
  endKeywordSession() {
    this.keywordDetector?.dispose(), this.keywordDetector = void 0, this.keywordDetectionHeld = !1, this.currentOwnerId = void 0;
  }
  async getAvailableDevices() {
    return (await navigator.mediaDevices.enumerateDevices()).filter(e => e.kind === "audioinput");
  }
  async setDevice(t) {
    const e = this.state.status === "recording";
    e && this.cancelSession(), this.setState({
      deviceId: t
    }), e && this.currentOptions && (await this.start({
      ...this.currentOptions,
      deviceId: t
    }));
  }
  getMediaStream() {
    return this.mediaStream;
  }
  resolveLanguage() {
    return Fbk(Lh(this.storageService, "voiceInputLanguage"));
  }
  async initAudioContext(t) {
    const e = new AudioContext({
        sampleRate: 16e3
      }),
      n = e.createMediaStreamSource(t);
    let i;
    try {
      const r = Gp.asBrowserUri("vs/workbench/contrib/composer/browser/voice/voice-processor.js").toString(!0);
      await e.audioWorklet.addModule(r);
      const s = new AudioWorkletNode(e, "voice-processor");
      s.port.onmessage = o => {
        this.handleAudioChunk(new Uint8Array(o.data));
      }, i = s;
    } catch {
      const r = e.createScriptProcessor(512, 1, 1);
      r.onaudioprocess = s => {
        this.handleAudioChunk(this.convertToPCM16(s.inputBuffer.getChannelData(0)));
      }, i = r;
    }
    return n.connect(i), i.connect(e.destination), {
      audioContext: e,
      sourceNode: n,
      processorNode: i
    };
  }
  commitCapture({
    audioContext: t,
    sourceNode: e,
    processorNode: n
  }) {
    this.audioContext = t, this.sourceNode = e, this.processorNode = n;
  }
  convertToPCM16(t) {
    const e = new Int16Array(t.length);
    for (let n = 0; n < t.length; n++) {
      const i = Math.max(-1, Math.min(1, t[n]));
      e[n] = i < 0 ? i * 32768 : i * 32767;
    }
    return new Uint8Array(e.buffer);
  }
  handleAudioChunk(t) {
    if (this.state.status === "recording") {
      if (this.audioBuffer.length >= this.MAX_BUFFER_SIZE) {
        const e = this.audioBuffer.shift();
        e && (this.accumulatedBytes -= e.length);
      }
      this.audioBuffer.push(t), this.accumulatedBytes += t.length, this.accumulatedBytes >= this.TARGET_CHUNK_BYTES && this.streamSession?.pushChunk(this.flushBuffer());
    }
  }
  flushBuffer() {
    if (this.audioBuffer.length === 0) return new Uint8Array(0);
    const t = this.accumulatedBytes,
      e = new Uint8Array(t);
    let n = 0;
    for (const i of this.audioBuffer) e.set(i, n), n += i.length;
    return this.audioBuffer = [], this.accumulatedBytes = 0, e;
  }
  discardCapture(t, e) {
    e !== void 0 && (e.getTracks().forEach(n => n.stop()), this.mediaStream === e && (this.mediaStream = void 0)), YRb(t);
  }
  stopStreamCapture() {
    this.mediaStream?.getTracks().forEach(t => t.stop()), this.mediaStream = void 0, this.audioContext !== void 0 && this.sourceNode !== void 0 && this.processorNode !== void 0 && YRb({
      audioContext: this.audioContext,
      sourceNode: this.sourceNode,
      processorNode: this.processorNode
    }), this.audioContext = void 0, this.processorNode = void 0, this.sourceNode = void 0, this.audioBuffer = [], this.accumulatedBytes = 0;
  }
  async startStream(t, e, n) {
    const i = await this.initAudioContext(t);
    if (e !== this.startRequestId) {
      this.discardCapture(i, t);
      return;
    }
    this.commitCapture(i);
    const r = new naI({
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
    this.streamSession = r, this.recordingCapTimer.value = $l(() => void this.stop(), raI), this.setState({
      status: "recording"
    }), r.outcome.then(s => this.onStreamSessionSettled(r, s));
  }
  onStreamSessionSettled(t, e) {
    if (this.streamSession === t) {
      switch (this.streamSession = void 0, this.recordingCapTimer.clear(), this.stopStreamCapture(), e.kind) {
        case "error":
          this.endKeywordSession(), this.setState({
            status: "error",
            error: {
              code: this.getErrorCode(e.error),
              message: this.getUserFriendlyErrorMessage(e.error),
              recoverable: !0
            }
          }), this._onError.fire(e.error);
          return;
        case "final":
          this.forwardFinal(e.text);
          break;
        case "no-final":
          this.forwardFinal(e.lastPartial);
          break;
        case "cancelled":
          break;
        default:
          QL(e);
      }
      this.endKeywordSession(), this.setState({
        status: "idle",
        error: void 0
      });
    }
  }
  forwardFinal(t) {
    const e = t.trim();
    e.length > 0 && this.forwardTranscript(e, "final");
  }
  recordedMs() {
    return this.recordingStartedAt !== void 0 ? Date.now() - this.recordingStartedAt : 0;
  }
  setState(t) {
    const e = {
      ...this.state,
      ...t
    };
    (e.status === "idle" || e.status === "error") && (e.ownerId = void 0), e.status === "recording" && this.state.status !== "recording" ? this.recordingStartedAt = Date.now() : e.status !== "recording" && (this.recordingStartedAt = void 0), this.state = e, this.voiceInputRecordingKey.set(this.state.status === "recording" || this.state.status === "processing" && this.streamSession !== void 0), this._onStateChanged.fire(this.state);
  }
  handleError(t, e = !0) {
    const n = this.getErrorCode(t),
      i = this.getUserFriendlyErrorMessage(t);
    if (this.setState({
      status: "error",
      error: {
        code: n,
        message: i,
        recoverable: e
      }
    }), this._onError.fire(t), n === "MICROPHONE_PERMISSION_DENIED") if (vr || La) {
      const r = vr ? "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone" : "ms-settings:privacy-microphone";
      this.notificationService.prompt(ii.Error, "Cursor does not have access to your microphone. Please enable in Settings.", [{
        label: "Open Settings",
        run: () => {
          this.openerService.open(st.parse(r), {
            openExternal: !0
          });
        }
      }]);
    } else this.notificationService.notify({
      severity: ii.Error,
      message: "Cursor does not have access to your microphone. Please enable in Settings."
    });
    e || this.cleanup();
  }
  getErrorCode(t) {
    return t.name === "NotAllowedError" ? "MICROPHONE_PERMISSION_DENIED" : t.name === "NotFoundError" ? "AUDIO_DEVICE_UNAVAILABLE" : t.name === "AbortError" ? "NETWORK_CONNECTION_FAILED" : t.name === "ConnectError" || t.message.includes("ConnectError") ? "SERVER_CONNECTION_FAILED" : t.message.includes("HTTP 505") || t.message.includes("HTTP 500") ? "SERVER_ERROR" : "UNKNOWN";
  }
  getUserFriendlyErrorMessage(t) {
    const e = this.getErrorCode(t),
      n = {
        MICROPHONE_PERMISSION_DENIED: "Microphone access denied. Please enable microphone permissions in your browser settings.",
        AUDIO_DEVICE_UNAVAILABLE: "No microphone found. Please connect a microphone and try again.",
        NETWORK_CONNECTION_FAILED: "Network connection failed. Please check your internet connection.",
        SERVER_CONNECTION_FAILED: "Failed to connect to voice service. Please try again.",
        SERVER_ERROR: "Voice service is temporarily unavailable. Please try again later.",
        UNKNOWN: "An error occurred with voice input. Please try again."
      };
    return n[e] || n.UNKNOWN;
  }
  cleanup() {
    this.endKeywordSession();
    const t = this.streamSession;
    this.streamSession = void 0, this.recordingCapTimer.clear(), t?.cancel(), this.stopStreamCapture(), this.setState({
      status: "idle",
      error: void 0
    });
  }
  dispose() {
    this.cleanup(), super.dispose();
  }
};
cqc = Ae([F(0, Ql), F(1, Dr), F(2, $r), F(3, oc), F(4, yi), F(5, ia)], cqc), E(), Ve(), qt(), Ns(), jc(), Gs(), cM();
var oaI = "This is a voice preview.",
  aaI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
function laI(t) {
  const e = t instanceof Error ? t.message : "";
  return e.includes("play() can only be initiated by a user gesture") || e.includes("The play() request was interrupted") || e.toLowerCase().includes("audiocontext") ? "Click Play again to hear the voice sample" : e || "Could not play the voice sample";
}
function caI(t) {
  return t.AudioContext ?? t.webkitAudioContext;
}
var uqc = class extends at {
  constructor(t, e) {
    super(), this.aiService = t, this.notificationService = e, this.state = {
      status: "idle"
    }, this._onStateChanged = this._register(new Ze()), this.onStateChanged = this._onStateChanged.event, this.playGeneration = 0;
  }
  getState() {
    return this.state;
  }
  async playVoicePreview({
    voiceId: t,
    speed: e
  }) {
    await this.speak(new Azo({
      text: oaI,
      voiceId: t,
      speed: e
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
  async speak(t) {
    const e = ++this.playGeneration;
    this.stopInternal(), this.setState({
      status: "loading"
    });
    const n = this.unlockAudioContext();
    if (n?.state === "suspended" && (await n.resume()), e === this.playGeneration) {
      n || this.primePlaybackElement();
      try {
        const i = await this.aiService.aiClient();
        if (e !== this.playGeneration) return;
        const r = await i.textToSpeech(t);
        if (e !== this.playGeneration) return;
        if (r.audio.length === 0) throw new Error("Grok TTS returned no audio");
        this.setState({
          status: "playing"
        }), n ? await this.playViaWebAudio(n, r.audio, e) : await this.playAudioBytes(r.audio, r.mimeType || "audio/mpeg", e);
      } catch (i) {
        if (e !== this.playGeneration) return;
        this.setState({
          status: "idle"
        }), this.notificationService.error(laI(i));
      }
    }
  }
  unlockAudioContext() {
    const t = caI(Ut);
    if (t) return (!this.audioContext || this.audioContext.state === "closed") && (this.audioContext = new t()), this.audioContext;
  }
  primePlaybackElement() {
    const t = new Audio(aaI);
    t.volume = 1, this.audio = t, t.play().catch(() => {});
  }
  async playViaWebAudio(t, e, n) {
    const i = new Uint8Array(e.byteLength);
    i.set(e);
    const r = await t.decodeAudioData(i.buffer);
    if (n !== this.playGeneration || (t.state === "suspended" && (await t.resume()), n !== this.playGeneration)) return;
    this.stopSourceNode();
    const s = t.createBufferSource();
    s.buffer = r, s.connect(t.destination), this.sourceNode = s, s.onended = () => {
      n === this.playGeneration && (this.stopInternal(), this.setState({
        status: "idle"
      }));
    }, s.start();
  }
  async playAudioBytes(t, e, n) {
    const i = new Uint8Array(t.byteLength);
    i.set(t);
    const r = new Blob([i], {
        type: e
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
  setState(t) {
    this.state = t, this._onStateChanged.fire(t);
  }
};
uqc = Ae([F(0, Ql), F(1, $r)], uqc), E(), bi(), qt(), Ve(), ds(), Xi(), wr(), ao(), iS();
var uaI = "cursor.codebaseTelemetry.reportComposerRequest",
  gXs = class extends at {
    constructor(t, e, n, i, r) {
      if (super(), this.composerEventService = t, this.commandService = e, this.workspaceContextService = n, this.environmentService = i, this.logService = r, this.reportFailureCount = 0, this.reportNextLogAt = 1, this.environmentService.isGlass) {
        const s = this.workspaceContextService.getWorkspace();
        this._register(sn.filter(this.composerEventService.onDidSendRequestForWorkspace, o => o.workspaceIdentifier.id === s.id)(o => {
          this.report({
            event: "started",
            requestId: o.generationUUID
          });
        })), this._register(sn.filter(this.composerEventService.onDidFinishStreamChatForWorkspace, o => o.workspaceIdentifier.id === s.id)(o => {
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
      generationUUID: t,
      requestSent: e
    }) {
      t === void 0 || !e || this.report({
        event: "ended",
        requestId: t
      });
    }
    report(t) {
      this.commandService.executeCommand(uaI, t).catch(e => {
        this.reportFailureCount++, this.reportFailureCount >= this.reportNextLogAt && (this.reportNextLogAt *= 2, this.logService.warn(`[CodebaseTelemetry] Reporting a composer request failed (failure #${this.reportFailureCount}): ${sg(e)}`));
      });
    }
  };
gXs = Ae([F(0, Xb), F(1, sr), F(2, kr), F(3, cs), F(4, Ni)], gXs), E(), Sn(), ds(), fs(), Ve(), Xi(), Gs(), kc(), wr(), s_(), R2(), sh(), nme(), Hl(), E(), Sn(), R2(), E(), ta(), D4e(), A2();
async function daI(t, e, n) {
  if (!A9t(t)) return !1;
  if (await e.composerDataService.getComposerHandleById(t)) return await e.agentLayoutService.openComposer({
    type: "local",
    id: t
  }), !0;
  const r = e.workspaceContextService.getWorkspace(),
    s = await Dze(r, e.pathService),
    o = await $ml(e.fileService, olt({
      transcriptsDir: s,
      conversationId: t,
      preferJsonl: n?.preferJsonl ?? !0
    }));
  return o ? (await e.openerService.open(o, {
    fromUserGesture: !0
  }), !0) : !1;
}
async function haI(t, e) {
  try {
    if (t.kind === "project") {
      e.notificationService.info("Project links open in Cursor's Agent Window");
      return;
    }
    if (t.kind === "local") {
      (await daI(t.id, e)) || e.notificationService.info("Chat not found");
      return;
    }
    const n = OEt(t.id, e.cursorCredsService.getWebsiteUrl(), t.view);
    await e.openerService.open(st.parse(n), {
      fromUserGesture: !0,
      openExternal: !0
    });
  } catch (n) {
    e.logService?.error("[AgentLinkNavigation] Failed to open agent link", n), e.notificationService.info(t.kind === "cloud" ? "Subagent not found" : "Chat not found");
  }
}
async function paI(t, e, n) {
  const i = t.kind === "project" ? "Project view is unavailable" : t.kind === "cloud" && t.view !== void 0 ? "Cloud agent view is unavailable" : t.kind === "cloud" ? "Subagent not found" : "Chat not found";
  try {
    if (t.kind === "project") {
      (await e.commandService.executeCommand("glass.openProjectTasksPage", {
        section: t.section,
        taskId: t.taskId,
        agentId: t.agentId
      })) !== !0 && e.notificationService.info(i);
      return;
    }
    if (t.kind === "cloud" && t.view !== void 0) {
      (await e.commandService.executeCommand("glass.openCloudAgentViewById", {
        agentId: t.id,
        view: t.view
      })) !== !0 && e.notificationService.info(i);
      return;
    }
    if ((await e.commandService.executeCommand("glass.tryOpenSubagentPreviewById", n?.forceSplit === !0 ? {
      agentId: t.id,
      forceSplit: !0
    } : t.id)) === !0) return;
    (await e.commandService.executeCommand(t.kind === "cloud" ? "glass.openCloudAgentById" : "glass.openAgentById", t.id)) !== !0 && e.notificationService.info(i);
  } catch (r) {
    e.logService?.error("[AgentLinkNavigation] Failed to open Glass agent link", r), e.notificationService.info(i);
  }
}
function XRb({
  logService: t,
  notificationService: e,
  openTarget: n,
  openerService: i
}) {
  const r = {
    async open(s, o) {
      let a;
      try {
        a = typeof s == "string" ? st.parse(s) : s;
      } catch {
        return !1;
      }
      const l = RKt(a);
      return l.kind === "not-agent-link" ? !1 : l.kind === "malformed-agent-link" ? (t.warn(`[AgentLinkOpener] Refusing malformed agent URI: ${a.toString(!0)}`), e.info("Agent link is invalid"), !0) : (await n(l.target, {
        forceSplit: o && "openToSide" in o && o.openToSide === !0
      }), !0);
    }
  };
  return i.registerOpener(r);
}