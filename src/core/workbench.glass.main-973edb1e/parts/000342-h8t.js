function h8t() {
  return dD && !!dD.VSCODE_DEV_DEBUG;
}
function Oah(t) {
  if (h8t()) {
    const e = nf1();
    return e.add(t), {
      dispose() {
        e.delete(t);
      }
    };
  } else return {
    dispose() {}
  };
}
function nf1() {
  tci || (tci = new Set());
  const t = globalThis;
  return t.$hotReload_applyNewExports || (t.$hotReload_applyNewExports = e => {
    const n = {
        config: {
          mode: void 0
        },
        ...e
      },
      i = [];
    for (const r of tci) {
      const s = r(n);
      s && i.push(s);
    }
    if (i.length > 0) return r => {
      let s = !1;
      for (const o of i) o(r) && (s = !0);
      return s;
    };
  }), tci;
}
var tci,
  qZo = L({
    "hotReload.js"() {
      "use strict";

      E(), mY(), tci = void 0, h8t() && Oah(({
        oldExports: t,
        newSrc: e,
        config: n
      }) => {
        if (n.mode === "patch-prototype") return i => {
          for (const r in i) {
            const s = i[r];
            if (console.log(`[hot-reload] Patching prototype methods of '${r}'`, {
              exportedItem: s
            }), typeof s == "function" && s.prototype) {
              const o = t[r];
              if (o) {
                for (const a of Object.getOwnPropertyNames(s.prototype)) {
                  const l = Object.getOwnPropertyDescriptor(s.prototype, a),
                    c = Object.getOwnPropertyDescriptor(o.prototype, a);
                  l?.value?.toString() !== c?.value?.toString() && console.log(`[hot-reload] Patching prototype method '${r}.${a}'`), Object.defineProperty(o.prototype, a, l);
                }
                i[r] = o;
              }
            }
          }
          return !0;
        };
      });
    }
  });
function g0e(t, e) {
  return if1([t], e), t;
}
function if1(t, e) {
  h8t() && SW("reload", i => Oah(({
    oldExports: r
  }) => {
    if ([...Object.values(r)].some(s => t.includes(s))) return s => (i(void 0), !0);
  })).read(e);
}
function nci(t) {
  if (!h8t()) return _E(t);
  const e = t.name;
  let n = zZo.get(e);
  return n ? setTimeout(() => {
    n.set(t, void 0);
  }, 0) : (n = Sc(e, t), zZo.set(e, n)), n;
}
var zZo,
  Fnt = L({
    "hotReloadHelpers.js"() {
      "use strict";

      E(), qZo(), Qc(), zZo = new Map();
    }
  });
function cRe(t, e, n) {
  return zAe({
    debugName: () => `Configuration Key "${t}"`
  }, i => n.onDidChangeConfiguration(r => {
    r.affectsConfiguration(t) && i(r);
  }), () => n.getValue(t) ?? e);
}
function bHe(t, e, n) {
  const i = t.bindTo(e);
  return Pyt({
    debugName: () => `Set Context Key "${t.key}"`
  }, r => {
    i.set(n(r));
  });
}
var uRe = L({
  "platformObservableUtils.js"() {
    "use strict";

    E(), Qc();
  }
});
function Fah(t, e, n) {
  return t === "on" || t === "always" || t === "auto" && e() || t === "userGesture" && n;
}
function Bah(t, e) {
  return new Promise((n, i) => {
    const r = new Audio(t);
    r.volume = e, r.addEventListener("ended", () => {
      n(r);
    }), r.addEventListener("error", s => {
      const o = r.error,
        a = o ? `Audio error: ${o.message || `code ${o.code}`}` : "Failed to load audio file";
      i(new Error(a));
    }), r.play().catch(s => {
      i(s);
    });
  });
}
var Fx,
  sbn,
  TRr,
  Ky,
  OT,
  Uah,
  Lv,
  Nb,
  p2 = L({
    "accessibilitySignalService.js"() {
      "use strict";

      E(), qn(), Ns(), Xn(), kMo(), x8(), Ve(), Yi(), Sn(), Qc(), Lt(), Cy(), ur(), kt(), uRe(), Fx = Qn("accessibilitySignalService"), sbn = Symbol("AcknowledgeDocCommentsToken"), TRr = class extends at {
        constructor(t, e) {
          super(), this.configurationService = t, this.accessibilityService = e, this.audioContextResumeBlocked = !1, this.audioContextResumeUnblock = this._register(new ei()), this.activeWebAudioPlays = 0, this.playingCustomSounds = new Set(), this.sounds = new Map(), this.screenReaderAttached = qv(this, this.accessibilityService.onDidChangeScreenReaderOptimized, () => this.accessibilityService.isScreenReaderOptimized()), this.playingSounds = new Set(), this._signalConfigValue = new yei(n => cRe(n.settingsKey, {
            sound: "off",
            announcement: "off"
          }, this.configurationService)), this._signalEnabledState = new yei({
            getCacheKey: Xa1
          }, n => ea(i => {
            const r = this._signalConfigValue.get(n.signal).read(i);
            return !!((n.modality === "sound" || n.modality === void 0) && Fah(r.sound, () => this.screenReaderAttached.read(i), n.userGesture) || (n.modality === "announcement" || n.modality === void 0) && Fah(r.announcement, () => this.screenReaderAttached.read(i), n.userGesture));
          }).recomputeInitiallyAndOnChange(this._store)), this._register(mAe(() => void this.prewarmAudioContext()));
        }
        async prewarmAudioContext() {
          await this.ensureAudioContextRunning(), this.suspendAudioContextIfIdle();
        }
        suspendAudioContextIfIdle() {
          const t = this.audioContext;
          !t || t.state !== "running" || this.activeWebAudioPlays > 0 || (this.audioContextSuspending = t.suspend().catch(() => {}));
        }
        endWebAudioPlay() {
          this.activeWebAudioPlays--, this.suspendAudioContextIfIdle();
        }
        getEnabledState(t, e, n) {
          return new Nvn(this._signalEnabledState.get({
            signal: t,
            userGesture: e,
            modality: n
          }));
        }
        async playSignal(t, e = {}) {
          const n = e.modality === "announcement" || e.modality === void 0,
            i = t.announcementMessage;
          n && this.isAnnouncementEnabled(t, e.userGesture) && i && this.accessibilityService.status(i), (e.modality === "sound" || e.modality === void 0) && this.isSoundEnabled(t, e.userGesture) && (await this.playSound(t.sound.getSound(), e.allowManyInParallel));
        }
        async playSignals(t) {
          const e = t.map(r => "signal" in r ? r.signal : r),
            n = e.filter(r => this.isAnnouncementEnabled(r)).map(r => r.announcementMessage);
          n.length && this.accessibilityService.status(n.join(", "));
          const i = new Set(e.filter(r => this.isSoundEnabled(r)).map(r => r.sound.getSound()));
          await Promise.all(Array.from(i).map(r => this.playSound(r, !0)));
        }
        getVolumeInPercent() {
          const t = this.configurationService.getValue("accessibility.signalOptions.volume");
          return typeof t != "number" ? 50 : Math.max(Math.min(t, 100), 0);
        }
        async ensureAudioContextRunning() {
          const t = Ut,
            e = t.AudioContext ?? t.webkitAudioContext;
          if (e && (this.audioContext || (this.audioContext = new e(), this._register(On(() => {
            this.audioContext?.close(), this.audioContext = void 0;
          }))), await this.audioContextSuspending, !!this.audioContext)) {
            if (this.audioContext.state === "suspended") {
              if (this.audioContextResumeBlocked) return;
              try {
                await this.audioContext.resume();
              } finally {
                if (this.audioContext?.state === "suspended" && !this.audioContextResumeBlocked) {
                  this.audioContextResumeBlocked = !0;
                  const n = new Pt(),
                    i = () => {
                      this.audioContextResumeBlocked = !1, this.audioContextResumeUnblock.clear();
                    };
                  n.add(AIr(Ut, i, !0)), n.add(si(Ut, Mr.KEY_DOWN, i, !0)), this.audioContextResumeUnblock.value = n;
                }
              }
            }
            return this.audioContext.state === "running" ? this.audioContext : void 0;
          }
        }
        async playViaWebAudio(t, e) {
          this.activeWebAudioPlays++;
          let n = !1;
          try {
            const i = await this.ensureAudioContextRunning();
            if (!i) return !1;
            const r = await fetch(t);
            if (!r.ok) return !1;
            const s = await i.decodeAudioData(await r.arrayBuffer()),
              o = i.createBufferSource();
            o.buffer = s;
            const a = i.createGain();
            return a.gain.value = Math.max(0, Math.min(1, e)), o.connect(a), a.connect(i.destination), o.onended = () => this.endWebAudioPlay(), o.start(0), n = !0, !0;
          } catch {
            return !1;
          } finally {
            n || this.endWebAudioPlay();
          }
        }
        async playSound(t, e = !1) {
          if (!e && this.playingSounds.has(t)) return;
          this.playingSounds.add(t);
          const n = Gp.asBrowserUri(`vs/platform/accessibilitySignal/browser/media/${t.fileName}`).toString(!0);
          try {
            if (await this.playViaWebAudio(n, this.getVolumeInPercent() / 100)) return;
            const i = this.sounds.get(n);
            if (i) i.volume = this.getVolumeInPercent() / 100, i.currentTime = 0, await i.play();else {
              const r = await Bah(n, this.getVolumeInPercent() / 100);
              this.sounds.set(n, r);
            }
          } catch (i) {
            i.message.includes("play() can only be initiated by a user gesture") || console.error("Error while playing sound", i);
          } finally {
            this.playingSounds.delete(t);
          }
        }
        async playCustomSound(t, e = !1) {
          if (!t || !e && this.playingCustomSounds.has(t)) return;
          this.playingCustomSounds.add(t);
          let n;
          if (t.startsWith("http://") || t.startsWith("https://")) n = t;else {
            let i;
            t.startsWith("file://") ? i = st.parse(t) : (t.startsWith("/") || /^[a-zA-Z]:/.test(t), i = st.file(t)), n = Gp.uriToBrowserUri(i).toString(!0);
          }
          try {
            if (await this.playViaWebAudio(n, this.getVolumeInPercent() / 100)) return;
            const i = this.sounds.get(n);
            if (i) i.volume = this.getVolumeInPercent() / 100, i.currentTime = 0, await i.play();else {
              const r = await Bah(n, this.getVolumeInPercent() / 100);
              this.sounds.set(n, r);
            }
          } catch (i) {
            throw (i instanceof Error ? i.message : String(i)).includes("play() can only be initiated by a user gesture") || console.error("Error while playing custom sound", i), i;
          } finally {
            this.playingCustomSounds.delete(t);
          }
        }
        playSignalLoop(t, e) {
          let n = !0;
          const i = () => {
            n && this.playSignal(t, {
              allowManyInParallel: !0
            }).finally(() => {
              setTimeout(() => {
                n && i();
              }, e);
            });
          };
          return i(), On(() => n = !1);
        }
        isAnnouncementEnabled(t, e) {
          return t.announcementMessage ? this._signalEnabledState.get({
            signal: t,
            userGesture: !!e,
            modality: "announcement"
          }).get() : !1;
        }
        isSoundEnabled(t, e) {
          return this._signalEnabledState.get({
            signal: t,
            userGesture: !!e,
            modality: "sound"
          }).get();
        }
        onSoundEnabledChanged(t) {
          return this.getEnabledState(t, !1).onDidChange;
        }
        getDelayMs(t, e, n) {
          if (!this.configurationService.getValue("accessibility.signalOptions.debouncePositionChanges")) return 0;
          let i;
          return t.name === Nb.errorAtPosition.name && n === "positional" ? i = this.configurationService.getValue("accessibility.signalOptions.experimental.delays.errorAtPosition") : t.name === Nb.warningAtPosition.name && n === "positional" ? i = this.configurationService.getValue("accessibility.signalOptions.experimental.delays.warningAtPosition") : i = this.configurationService.getValue("accessibility.signalOptions.experimental.delays.general"), e === "sound" ? i.sound : i.announcement;
        }
      }, TRr = Ae([F(0, fi), F(1, Q1)], TRr), Ky = class Dcy {
        constructor(e) {
          this.fileName = e;
        }
        static register(e) {
          return new Dcy(e.fileName);
        }
      }, Ky.error = Ky.register({
        fileName: "error.mp3"
      }), Ky.warning = Ky.register({
        fileName: "warning.mp3"
      }), Ky.success = Ky.register({
        fileName: "success.mp3"
      }), Ky.foldedArea = Ky.register({
        fileName: "foldedAreas.mp3"
      }), Ky.break = Ky.register({
        fileName: "break.mp3"
      }), Ky.quickFixes = Ky.register({
        fileName: "quickFixes.mp3"
      }), Ky.taskCompleted = Ky.register({
        fileName: "taskCompleted.mp3"
      }), Ky.taskFailed = Ky.register({
        fileName: "taskFailed.mp3"
      }), Ky.terminalBell = Ky.register({
        fileName: "terminalBell.mp3"
      }), Ky.diffLineInserted = Ky.register({
        fileName: "diffLineInserted.mp3"
      }), Ky.diffLineDeleted = Ky.register({
        fileName: "diffLineDeleted.mp3"
      }), Ky.diffLineModified = Ky.register({
        fileName: "diffLineModified.mp3"
      }), Ky.requestSent = Ky.register({
        fileName: "requestSent.mp3"
      }), Ky.responseReceived1 = Ky.register({
        fileName: "responseReceived1.mp3"
      }), Ky.responseReceived2 = Ky.register({
        fileName: "responseReceived2.mp3"
      }), Ky.responseReceived3 = Ky.register({
        fileName: "responseReceived3.mp3"
      }), Ky.responseReceived4 = Ky.register({
        fileName: "responseReceived4.mp3"
      }), Ky.clear = Ky.register({
        fileName: "clear.mp3"
      }), Ky.save = Ky.register({
        fileName: "save.mp3"
      }), Ky.format = Ky.register({
        fileName: "format.mp3"
      }), Ky.voiceRecordingStarted = Ky.register({
        fileName: "voiceRecordingStarted.mp3"
      }), Ky.voiceRecordingStopped = Ky.register({
        fileName: "voiceRecordingStopped.mp3"
      }), Ky.progress = Ky.register({
        fileName: "progress.mp3"
      }), Ky.chatEditModifiedFile = Ky.register({
        fileName: "chatEditModifiedFile.mp3"
      }), Ky.editsKept = Ky.register({
        fileName: "editsKept.mp3"
      }), Ky.editsUndone = Ky.register({
        fileName: "editsUndone.mp3"
      }), Ky.done1 = Ky.register({
        fileName: "done1.mp3"
      }), OT = Ky, Uah = class {
        constructor(t) {
          this.randomOneOf = t;
        }
        getSound(t = !1) {
          if (t || this.randomOneOf.length === 1) return this.randomOneOf[0];
          {
            const e = Math.floor(Math.random() * this.randomOneOf.length);
            return this.randomOneOf[e];
          }
        }
      }, Lv = class Vgu {
        constructor(e, n, i, r, s, o) {
          this.sound = e, this.name = n, this.legacySoundSettingsKey = i, this.settingsKey = r, this.legacyAnnouncementSettingsKey = s, this.announcementMessage = o;
        }
        static register(e) {
          const n = new Uah("randomOneOf" in e.sound ? e.sound.randomOneOf : [e.sound]),
            i = new Vgu(n, e.name, e.legacySoundSettingsKey, e.settingsKey, e.legacyAnnouncementSettingsKey, e.announcementMessage);
          return Vgu._signals.add(i), i;
        }
        static get allAccessibilitySignals() {
          return [...this._signals];
        }
      }, Lv._signals = new Set(), Lv.errorAtPosition = Lv.register({
        name: D(1709, null),
        sound: OT.error,
        announcementMessage: D(1710, null),
        settingsKey: "accessibility.signals.positionHasError",
        delaySettingsKey: "accessibility.signalOptions.delays.errorAtPosition"
      }), Lv.warningAtPosition = Lv.register({
        name: D(1711, null),
        sound: OT.warning,
        announcementMessage: D(1712, null),
        settingsKey: "accessibility.signals.positionHasWarning",
        delaySettingsKey: "accessibility.signalOptions.delays.warningAtPosition"
      }), Lv.errorOnLine = Lv.register({
        name: D(1713, null),
        sound: OT.error,
        legacySoundSettingsKey: "audioCues.lineHasError",
        legacyAnnouncementSettingsKey: "accessibility.alert.error",
        announcementMessage: D(1714, null),
        settingsKey: "accessibility.signals.lineHasError"
      }), Lv.warningOnLine = Lv.register({
        name: D(1715, null),
        sound: OT.warning,
        legacySoundSettingsKey: "audioCues.lineHasWarning",
        legacyAnnouncementSettingsKey: "accessibility.alert.warning",
        announcementMessage: D(1716, null),
        settingsKey: "accessibility.signals.lineHasWarning"
      }), Lv.foldedArea = Lv.register({
        name: D(1717, null),
        sound: OT.foldedArea,
        legacySoundSettingsKey: "audioCues.lineHasFoldedArea",
        legacyAnnouncementSettingsKey: "accessibility.alert.foldedArea",
        announcementMessage: D(1718, null),
        settingsKey: "accessibility.signals.lineHasFoldedArea"
      }), Lv.break = Lv.register({
        name: D(1719, null),
        sound: OT.break,
        legacySoundSettingsKey: "audioCues.lineHasBreakpoint",
        legacyAnnouncementSettingsKey: "accessibility.alert.breakpoint",
        announcementMessage: D(1720, null),
        settingsKey: "accessibility.signals.lineHasBreakpoint"
      }), Lv.inlineSuggestion = Lv.register({
        name: D(1721, null),
        sound: OT.quickFixes,
        legacySoundSettingsKey: "audioCues.lineHasInlineSuggestion",
        settingsKey: "accessibility.signals.lineHasInlineSuggestion"
      }), Lv.terminalQuickFix = Lv.register({
        name: D(1722, null),
        sound: OT.quickFixes,
        legacySoundSettingsKey: "audioCues.terminalQuickFix",
        legacyAnnouncementSettingsKey: "accessibility.alert.terminalQuickFix",
        announcementMessage: D(1723, null),
        settingsKey: "accessibility.signals.terminalQuickFix"
      }), Lv.onDebugBreak = Lv.register({
        name: D(1724, null),
        sound: OT.break,
        legacySoundSettingsKey: "audioCues.onDebugBreak",
        legacyAnnouncementSettingsKey: "accessibility.alert.onDebugBreak",
        announcementMessage: D(1725, null),
        settingsKey: "accessibility.signals.onDebugBreak"
      }), Lv.noInlayHints = Lv.register({
        name: D(1726, null),
        sound: OT.error,
        legacySoundSettingsKey: "audioCues.noInlayHints",
        legacyAnnouncementSettingsKey: "accessibility.alert.noInlayHints",
        announcementMessage: D(1727, null),
        settingsKey: "accessibility.signals.noInlayHints"
      }), Lv.taskCompleted = Lv.register({
        name: D(1728, null),
        sound: OT.taskCompleted,
        legacySoundSettingsKey: "audioCues.taskCompleted",
        legacyAnnouncementSettingsKey: "accessibility.alert.taskCompleted",
        announcementMessage: D(1729, null),
        settingsKey: "accessibility.signals.taskCompleted"
      }), Lv.taskFailed = Lv.register({
        name: D(1730, null),
        sound: OT.taskFailed,
        legacySoundSettingsKey: "audioCues.taskFailed",
        legacyAnnouncementSettingsKey: "accessibility.alert.taskFailed",
        announcementMessage: D(1731, null),
        settingsKey: "accessibility.signals.taskFailed"
      }), Lv.terminalCommandFailed = Lv.register({
        name: D(1732, null),
        sound: OT.error,
        legacySoundSettingsKey: "audioCues.terminalCommandFailed",
        legacyAnnouncementSettingsKey: "accessibility.alert.terminalCommandFailed",
        announcementMessage: D(1733, null),
        settingsKey: "accessibility.signals.terminalCommandFailed"
      }), Lv.terminalCommandSucceeded = Lv.register({
        name: D(1734, null),
        sound: OT.success,
        announcementMessage: D(1735, null),
        settingsKey: "accessibility.signals.terminalCommandSucceeded"
      }), Lv.terminalBell = Lv.register({
        name: D(1736, null),
        sound: OT.terminalBell,
        legacySoundSettingsKey: "audioCues.terminalBell",
        legacyAnnouncementSettingsKey: "accessibility.alert.terminalBell",
        announcementMessage: D(1737, null),
        settingsKey: "accessibility.signals.terminalBell"
      }), Lv.notebookCellCompleted = Lv.register({
        name: D(1738, null),
        sound: OT.taskCompleted,
        legacySoundSettingsKey: "audioCues.notebookCellCompleted",
        legacyAnnouncementSettingsKey: "accessibility.alert.notebookCellCompleted",
        announcementMessage: D(1739, null),
        settingsKey: "accessibility.signals.notebookCellCompleted"
      }), Lv.notebookCellFailed = Lv.register({
        name: D(1740, null),
        sound: OT.taskFailed,
        legacySoundSettingsKey: "audioCues.notebookCellFailed",
        legacyAnnouncementSettingsKey: "accessibility.alert.notebookCellFailed",
        announcementMessage: D(1741, null),
        settingsKey: "accessibility.signals.notebookCellFailed"
      }), Lv.diffLineInserted = Lv.register({
        name: D(1742, null),
        sound: OT.diffLineInserted,
        legacySoundSettingsKey: "audioCues.diffLineInserted",
        settingsKey: "accessibility.signals.diffLineInserted"
      }), Lv.diffLineDeleted = Lv.register({
        name: D(1743, null),
        sound: OT.diffLineDeleted,
        legacySoundSettingsKey: "audioCues.diffLineDeleted",
        settingsKey: "accessibility.signals.diffLineDeleted"
      }), Lv.diffLineModified = Lv.register({
        name: D(1744, null),
        sound: OT.diffLineModified,
        legacySoundSettingsKey: "audioCues.diffLineModified",
        settingsKey: "accessibility.signals.diffLineModified"
      }), Lv.chatEditModifiedFile = Lv.register({
        name: D(1745, null),
        sound: OT.chatEditModifiedFile,
        announcementMessage: D(1746, null),
        settingsKey: "accessibility.signals.chatEditModifiedFile"
      }), Lv.chatRequestSent = Lv.register({
        name: D(1747, null),
        sound: OT.requestSent,
        legacySoundSettingsKey: "audioCues.chatRequestSent",
        legacyAnnouncementSettingsKey: "accessibility.alert.chatRequestSent",
        announcementMessage: D(1748, null),
        settingsKey: "accessibility.signals.chatRequestSent"
      }), Lv.chatResponseReceived = Lv.register({
        name: D(1749, null),
        legacySoundSettingsKey: "audioCues.chatResponseReceived",
        sound: {
          randomOneOf: [OT.responseReceived1, OT.responseReceived2, OT.responseReceived3, OT.responseReceived4]
        },
        settingsKey: "accessibility.signals.chatResponseReceived"
      }), Lv.codeActionTriggered = Lv.register({
        name: D(1750, null),
        sound: OT.voiceRecordingStarted,
        legacySoundSettingsKey: "audioCues.codeActionRequestTriggered",
        legacyAnnouncementSettingsKey: "accessibility.alert.codeActionRequestTriggered",
        announcementMessage: D(1751, null),
        settingsKey: "accessibility.signals.codeActionTriggered"
      }), Lv.codeActionApplied = Lv.register({
        name: D(1752, null),
        legacySoundSettingsKey: "audioCues.codeActionApplied",
        sound: OT.voiceRecordingStopped,
        settingsKey: "accessibility.signals.codeActionApplied"
      }), Lv.progress = Lv.register({
        name: D(1753, null),
        sound: OT.progress,
        legacySoundSettingsKey: "audioCues.chatResponsePending",
        legacyAnnouncementSettingsKey: "accessibility.alert.progress",
        announcementMessage: D(1754, null),
        settingsKey: "accessibility.signals.progress"
      }), Lv.clear = Lv.register({
        name: D(1755, null),
        sound: OT.clear,
        legacySoundSettingsKey: "audioCues.clear",
        legacyAnnouncementSettingsKey: "accessibility.alert.clear",
        announcementMessage: D(1756, null),
        settingsKey: "accessibility.signals.clear"
      }), Lv.save = Lv.register({
        name: D(1757, null),
        sound: OT.save,
        legacySoundSettingsKey: "audioCues.save",
        legacyAnnouncementSettingsKey: "accessibility.alert.save",
        announcementMessage: D(1758, null),
        settingsKey: "accessibility.signals.save"
      }), Lv.format = Lv.register({
        name: D(1759, null),
        sound: OT.format,
        legacySoundSettingsKey: "audioCues.format",
        legacyAnnouncementSettingsKey: "accessibility.alert.format",
        announcementMessage: D(1760, null),
        settingsKey: "accessibility.signals.format"
      }), Lv.voiceRecordingStarted = Lv.register({
        name: D(1761, null),
        sound: OT.voiceRecordingStarted,
        legacySoundSettingsKey: "audioCues.voiceRecordingStarted",
        settingsKey: "accessibility.signals.voiceRecordingStarted"
      }), Lv.voiceRecordingStopped = Lv.register({
        name: D(1762, null),
        sound: OT.voiceRecordingStopped,
        legacySoundSettingsKey: "audioCues.voiceRecordingStopped",
        settingsKey: "accessibility.signals.voiceRecordingStopped"
      }), Lv.editsKept = Lv.register({
        name: D(1763, null),
        sound: OT.editsKept,
        announcementMessage: D(1764, null),
        settingsKey: "accessibility.signals.editsKept"
      }), Lv.editsUndone = Lv.register({
        name: D(1765, null),
        sound: OT.editsUndone,
        announcementMessage: D(1766, null),
        settingsKey: "accessibility.signals.editsUndone"
      }), Nb = Lv;
    }
  }),
  HS,
  jah,
  dRe,
  VZo,
  $ah,
  Jte,
  Hah,
  Wah,
  sb = L({
    "progress.js"() {
      "use strict";

      E(), Xn(), fo(), Ve(), Un(), kt(), HS = Qn("progressService"), jah = Object.freeze({
        total() {},
        worked() {},
        done() {}
      }), dRe = class {
        constructor(t) {
          this.callback = t;
        }
        get value() {
          return this._value;
        }
        report(t) {
          this._value = t, this.callback(this._value);
        }
      }, dRe.None = Object.freeze({
        report() {}
      }), VZo = class extends at {
        constructor(t, e) {
          super(), this.deferred = new df(), e.withProgress(t, n => (this.reporter = n, this.lastStep && n.report(this.lastStep), this.deferred.p)), this._register(On(() => this.deferred.complete()));
        }
        report(t) {
          this.reporter ? this.reporter.report(t) : this.lastStep = t;
        }
      }, VZo = Ae([F(1, HS)], VZo), $ah = class extends at {
        constructor(t) {
          super(), this.progressIndicator = t, this.currentOperationId = 0, this.currentOperationDisposables = this._register(new Pt());
        }
        start(t) {
          this.stop();
          const e = ++this.currentOperationId,
            n = new Al();
          return this.currentProgressTimeout = setTimeout(() => {
            e === this.currentOperationId && (this.currentProgressRunner = this.progressIndicator.show(!0));
          }, t), this.currentOperationDisposables.add(On(() => clearTimeout(this.currentProgressTimeout))), this.currentOperationDisposables.add(On(() => n.cancel())), this.currentOperationDisposables.add(On(() => this.currentProgressRunner ? this.currentProgressRunner.done() : void 0)), {
            id: e,
            token: n.token,
            stop: () => this.doStop(e),
            isCurrent: () => this.currentOperationId === e
          };
        }
        stop() {
          this.doStop(this.currentOperationId);
        }
        doStop(t) {
          this.currentOperationId === t && this.currentOperationDisposables.clear();
        }
      }, Jte = Qn("editorProgressService"), Hah = Object.freeze({
        total() {},
        worked() {},
        done() {}
      }), Wah = class extends at {
        show(t, e) {
          return Hah;
        }
        showWhile(t, e) {
          return Promise.resolve();
        }
      }, Cn(Jte, Wah, 1);
    }
  }),
  Bnt,
  obn = L({
    "stableEditorScroll.js"() {
      "use strict";

      E(), Bnt = class Kgu {
        constructor(e, n, i, r, s) {
          this._initialScrollTop = e, this._initialContentHeight = n, this._visiblePosition = i, this._visiblePositionScrollDelta = r, this._cursorPosition = s;
        }
        static capture(e) {
          if (e.getScrollTop() === 0 || e.hasPendingScrollAnimation()) return new Kgu(e.getScrollTop(), e.getContentHeight(), null, 0, null);
          let n = null,
            i = 0;
          const r = e.getVisibleRanges();
          if (r.length > 0) {
            n = r[0].getStartPosition();
            const s = e.getTopForPosition(n.lineNumber, n.column);
            i = e.getScrollTop() - s;
          }
          return new Kgu(e.getScrollTop(), e.getContentHeight(), n, i, e.getPosition());
        }
        restore(e) {
          if (!(this._initialContentHeight === e.getContentHeight() && this._initialScrollTop === e.getScrollTop()) && this._visiblePosition) {
            const n = e.getTopForPosition(this._visiblePosition.lineNumber, this._visiblePosition.column);
            e.setScrollTop(n + this._visiblePositionScrollDelta);
          }
        }
        restoreRelativeVerticalPositionOfCursor(e) {
          if (this._initialContentHeight === e.getContentHeight() && this._initialScrollTop === e.getScrollTop()) return;
          const n = e.getPosition();
          if (!this._cursorPosition || !n) return;
          const i = e.getTopForLineNumber(n.lineNumber) - e.getTopForLineNumber(this._cursorPosition.lineNumber);
          e.setScrollTop(e.getScrollTop() + i, 1);
        }
      };
    }
  }),
  Gah,
  dF,
  v0e = L({
    "dnd.js"() {
      "use strict";

      E(), qn(), Ve(), tB(), Gah = class extends at {
        constructor(t, e) {
          super(), this._register(si(t, "dragover", n => {
            n.preventDefault(), this.timeout || (this.timeout = setTimeout(() => {
              e(), this.timeout = null;
            }, 800));
          })), ["dragleave", "drop", "dragend"].forEach(n => {
            this._register(si(t, n, () => {
              this.clearDragTimeout();
            }));
          });
        }
        clearDragTimeout() {
          this.timeout && (clearTimeout(this.timeout), this.timeout = null);
        }
        dispose() {
          super.dispose(), this.clearDragTimeout();
        }
      }, dF = {
        RESOURCES: "ResourceURLs",
        DOWNLOAD_URL: "DownloadURL",
        FILES: "Files",
        TEXT: Zk.text,
        INTERNAL_URI_LIST: "application/vnd.code.uri-list"
      };
    }
  });
function qah(t) {
  ici = t;
}
function m2(t) {
  return t === "element" ? Kah.value : Vah.value;
}
function yHe() {
  return ici("element", !0);
}
var zah,
  ici,
  Vah,
  Kah,
  lR = L({
    "hoverDelegateFactory.js"() {
      "use strict";

      E(), cP(), zah = () => ({
        get delay() {
          return -1;
        },
        dispose: () => {},
        showHover: () => {}
      }), ici = zah, Vah = new A1(() => ici("mouse", !1)), Kah = new A1(() => ici("element", !1));
    }
  });
function kIA(t) {
  return t;
}
function SHe(t, e) {
  if (t !== void 0) {
    const n = t.match(/^\s*var\((.+)\)$/);
    if (n) {
      const i = n[1].split(",", 2);
      return i.length === 2 && (e = SHe(i[1].trim(), e)), `var(${i[0]}, ${e})`;
    }
    return t;
  }
  return e;
}
function Yah(t) {
  const e = t.replaceAll(/[^\w.%+-]/gi, "");
  return e !== t && console.warn(`CSS size ${t} modified to ${e} to be safe for CSS`), e;
}
function rf1(t) {
  const e = t.replaceAll(/[^[0-9a-fA-F#]]/gi, "");
  return e !== t && console.warn(`CSS hex color ${t} modified to ${e} to be safe for CSS`), e;
}
function ERr(t) {
  const e = t.replaceAll(/[^_\-a-z0-9]/gi, "");
  return e !== t && console.warn(`CSS ident value ${t} modified to ${e} to be safe for CSS`), e;
}
function NY(t) {
  return `'${t.replaceAll(/'/g, "\\000027")}'`;
}
function Iz(t) {
  return t ? Iy`url('${CSS.escape(Gp.uriToBrowserUri(t).toString(!0))}')` : "url('')";
}
function p8t(t, e = !1) {
  const n = CSS.escape(t);
  return !e && n !== t && console.warn(`CSS class name ${t} modified to ${n} to be safe for CSS`), n;
}
function Iy(t, ...e) {
  return t.reduce((n, i, r) => {
    const s = e[r] || "";
    return n + i + s;
  }, "");
}
var hRe,
  EZ = L({
    "cssValue.js"() {
      "use strict";

      E(), Yi(), hRe = class {
        constructor() {
          this._parts = [];
        }
        push(...t) {
          this._parts.push(...t);
        }
        join(t = `
`) {
          return this._parts.join(t);
        }
      };
    }
  });
function sf1(t) {
  const e = of1(t);
  if (e && e.length > 0) return new Uint32Array(e);
}
function of1(t) {
  if (hhe = 0, kHe(t, IRr, 4352), hhe > 0 || (kHe(t, xRr, 4449), hhe > 0) || (kHe(t, ARr, 4520), hhe > 0) || (kHe(t, D1t, 12593), hhe)) return Unt.subarray(0, hhe);
  if (t >= 44032 && t <= 55203) {
    const e = t - 44032,
      n = e % 588,
      i = Math.floor(e / 588),
      r = Math.floor(n / 28),
      s = n % 28 - 1;
    if (i < IRr.length ? kHe(i, IRr, 0) : 4352 + i - 12593 < D1t.length && kHe(4352 + i, D1t, 12593), r < xRr.length ? kHe(r, xRr, 0) : 4449 + r - 12593 < D1t.length && kHe(4449 + r - 12593, D1t, 12593), s >= 0 && (s < ARr.length ? kHe(s, ARr, 0) : 4520 + s - 12593 < D1t.length && kHe(4520 + s - 12593, D1t, 12593)), hhe > 0) return Unt.subarray(0, hhe);
  }
}
function kHe(t, e, n) {
  t >= n && t < n + e.length && af1(e[t - n]);
}
function af1(t) {
  t !== 0 && (Unt[hhe++] = t & 255, t >> 8 && (Unt[hhe++] = t >> 8 & 255), t >> 16 && (Unt[hhe++] = t >> 16 & 255));
}
var hhe,
  Unt,
  IRr,
  xRr,
  ARr,
  D1t,
  lf1 = L({
    "korean.js"() {
      "use strict";

      E(), hhe = 0, Unt = new Uint32Array(10), IRr = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]), xRr = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]), ARr = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]), D1t = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
    }
  });
function abn(...t) {
  return function (e, n) {
    for (let i = 0, r = t.length; i < r; i++) {
      const s = t[i](e, n);
      if (s) return s;
    }
    return null;
  };
}
function Xah(t, e, n) {
  if (!n || n.length < e.length) return null;
  let i;
  return t ? i = X_t(n, e) : i = n.indexOf(e) === 0, i ? e.length > 0 ? [{
    start: 0,
    end: e.length
  }] : [] : null;
}
function RRr(t, e) {
  const n = e.toLowerCase().indexOf(t.toLowerCase());
  return n === -1 ? null : [{
    start: n,
    end: n + t.length
  }];
}
function Qah(t, e) {
  return KZo(t.toLowerCase(), e.toLowerCase(), 0, 0);
}
function KZo(t, e, n, i) {
  if (n === t.length) return [];
  if (i === e.length) return null;
  if (t[n] === e[i]) {
    let r = null;
    return (r = KZo(t, e, n + 1, i + 1)) ? QZo({
      start: i,
      end: i + 1
    }, r) : null;
  }
  return KZo(t, e, n, i + 1);
}
function YZo(t) {
  return 97 <= t && t <= 122;
}
function rci(t) {
  return 65 <= t && t <= 90;
}
function XZo(t) {
  return 48 <= t && t <= 57;
}
function Zah(t) {
  return t === 32 || t === 9 || t === 10 || t === 13;
}
function PRr(t) {
  return Zah(t) || nJo.has(t);
}
function Jah(t, e) {
  return t === e || PRr(t) && PRr(e);
}
function elh(t) {
  if (ORr.has(t)) return ORr.get(t);
  let e;
  const n = sf1(t);
  return n && (e = n), ORr.set(t, e), e;
}
function tlh(t) {
  return YZo(t) || rci(t) || XZo(t);
}
function QZo(t, e) {
  return e.length === 0 ? e = [t] : t.end === e[0].start ? e[0].start = t.start : e.unshift(t), e;
}
function nlh(t, e) {
  for (let n = e; n < t.length; n++) {
    const i = t.charCodeAt(n);
    if (rci(i) || XZo(i) || n > 0 && !tlh(t.charCodeAt(n - 1))) return n;
  }
  return t.length;
}
function ZZo(t, e, n, i) {
  if (n === t.length) return [];
  if (i === e.length) return null;
  if (t[n] !== e[i].toLowerCase()) return null;
  {
    let r = null,
      s = i + 1;
    for (r = ZZo(t, e, n + 1, i + 1); !r && (s = nlh(e, s)) < e.length;) r = ZZo(t, e, n + 1, s), s++;
    return r === null ? null : QZo({
      start: i,
      end: i + 1
    }, r);
  }
}
function cf1(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0,
    s = 0;
  for (let u = 0; u < t.length; u++) s = t.charCodeAt(u), rci(s) && e++, YZo(s) && n++, tlh(s) && i++, XZo(s) && r++;
  const o = e / t.length,
    a = n / t.length,
    l = i / t.length,
    c = r / t.length;
  return {
    upperPercent: o,
    lowerPercent: a,
    alphaPercent: l,
    numericPercent: c
  };
}
function uf1(t) {
  const {
    upperPercent: e,
    lowerPercent: n
  } = t;
  return n === 0 && e > .6;
}