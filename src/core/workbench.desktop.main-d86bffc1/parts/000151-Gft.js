function Gft() {
  return oR && !!oR.VSCODE_DEV_DEBUG;
}
function BQc(e) {
  if (Gft()) {
    const t = YVg();
    return t.add(e), {
      dispose() {
        t.delete(e);
      }
    };
  } else return {
    dispose() {}
  };
}
function YVg() {
  hSn || (hSn = new Set());
  const e = globalThis;
  return e.$hotReload_applyNewExports || (e.$hotReload_applyNewExports = t => {
    const n = {
        config: {
          mode: void 0
        },
        ...t
      },
      i = [];
    for (const r of hSn) {
      const s = r(n);
      s && i.push(s);
    }
    if (i.length > 0) return r => {
      let s = !1;
      for (const o of i) o(r) && (s = !0);
      return s;
    };
  }), hSn;
}
var hSn,
  yus = W({
    "hotReload.js"() {
      "use strict";

      I(), PW(), hSn = void 0, Gft() && BQc(({
        oldExports: e,
        newSrc: t,
        config: n
      }) => {
        if (n.mode === "patch-prototype") return i => {
          for (const r in i) {
            const s = i[r];
            if (console.log(`[hot-reload] Patching prototype methods of '${r}'`, {
              exportedItem: s
            }), typeof s == "function" && s.prototype) {
              const o = e[r];
              if (o) {
                for (const a of Object.getOwnPropertyNames(s.prototype)) {
                  const c = Object.getOwnPropertyDescriptor(s.prototype, a),
                    l = Object.getOwnPropertyDescriptor(o.prototype, a);
                  c?.value?.toString() !== l?.value?.toString() && console.log(`[hot-reload] Patching prototype method '${r}.${a}'`), Object.defineProperty(o.prototype, a, c);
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
function Eue(e, t) {
  return XVg([e], t), e;
}
function XVg(e, t) {
  Gft() && S6("reload", i => BQc(({
    oldExports: r
  }) => {
    if ([...Object.values(r)].some(s => e.includes(s))) return s => (i(void 0), !0);
  })).read(t);
}
function pSn(e) {
  if (!Gft()) return Nw(e);
  const t = e.name;
  let n = Sus.get(t);
  return n ? setTimeout(() => {
    n.set(e, void 0);
  }, 0) : (n = Qo(t, e), Sus.set(t, n)), n;
}
var Sus,
  a6e = W({
    "hotReloadHelpers.js"() {
      "use strict";

      I(), yus(), Ya(), Sus = new Map();
    }
  });
function JW(e, t, n) {
  return Kfe({
    debugName: () => `Configuration Key "${e}"`
  }, i => n.onDidChangeConfiguration(r => {
    r.affectsConfiguration(e) && i(r);
  }), () => n.getValue(e) ?? t);
}
function _$(e, t, n) {
  const i = e.bindTo(t);
  return m9e({
    debugName: () => `Set Context Key "${e.key}"`
  }, r => {
    i.set(n(r));
  });
}
var b$ = W({
  "platformObservableUtils.js"() {
    "use strict";

    I(), Ya();
  }
});
function UQc(e, t, n) {
  return e === "on" || e === "always" || e === "auto" && t() || e === "userGesture" && n;
}
function $Qc(e, t) {
  return new Promise((n, i) => {
    const r = new Audio(e);
    r.volume = t, r.addEventListener("ended", () => {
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
var P0,
  y5t,
  a0i,
  n_,
  Fw,
  HQc,
  Sg,
  Of,
  QT = W({
    "accessibilitySignalService.js"() {
      "use strict";

      I(), Jt(), ro(), gn(), Kvn(), Jre(), we(), hi(), Qt(), Ya(), ut(), Hp(), Sn(), nt(), b$(), P0 = vn("accessibilitySignalService"), y5t = Symbol("AcknowledgeDocCommentsToken"), a0i = class extends Ee {
        constructor(e, t) {
          super(), this.configurationService = e, this.accessibilityService = t, this.audioContextResumeBlocked = !1, this.audioContextResumeUnblock = this._register(new on()), this.activeWebAudioPlays = 0, this.playingCustomSounds = new Set(), this.sounds = new Map(), this.screenReaderAttached = Yp(this, this.accessibilityService.onDidChangeScreenReaderOptimized, () => this.accessibilityService.isScreenReaderOptimized()), this.playingSounds = new Set(), this._signalConfigValue = new RFt(n => JW(n.settingsKey, {
            sound: "off",
            announcement: "off"
          }, this.configurationService)), this._signalEnabledState = new RFt({
            getCacheKey: w8g
          }, n => Os(i => {
            const r = this._signalConfigValue.get(n.signal).read(i);
            return !!((n.modality === "sound" || n.modality === void 0) && UQc(r.sound, () => this.screenReaderAttached.read(i), n.userGesture) || (n.modality === "announcement" || n.modality === void 0) && UQc(r.announcement, () => this.screenReaderAttached.read(i), n.userGesture));
          }).recomputeInitiallyAndOnChange(this._store)), this._register(jfe(() => void this.prewarmAudioContext()));
        }
        async prewarmAudioContext() {
          await this.ensureAudioContextRunning(), this.suspendAudioContextIfIdle();
        }
        suspendAudioContextIfIdle() {
          const e = this.audioContext;
          !e || e.state !== "running" || this.activeWebAudioPlays > 0 || (this.audioContextSuspending = e.suspend().catch(() => {}));
        }
        endWebAudioPlay() {
          this.activeWebAudioPlays--, this.suspendAudioContextIfIdle();
        }
        getEnabledState(e, t, n) {
          return new f3t(this._signalEnabledState.get({
            signal: e,
            userGesture: t,
            modality: n
          }));
        }
        async playSignal(e, t = {}) {
          const n = t.modality === "announcement" || t.modality === void 0,
            i = e.announcementMessage;
          n && this.isAnnouncementEnabled(e, t.userGesture) && i && this.accessibilityService.status(i), (t.modality === "sound" || t.modality === void 0) && this.isSoundEnabled(e, t.userGesture) && (await this.playSound(e.sound.getSound(), t.allowManyInParallel));
        }
        async playSignals(e) {
          const t = e.map(r => "signal" in r ? r.signal : r),
            n = t.filter(r => this.isAnnouncementEnabled(r)).map(r => r.announcementMessage);
          n.length && this.accessibilityService.status(n.join(", "));
          const i = new Set(t.filter(r => this.isSoundEnabled(r)).map(r => r.sound.getSound()));
          await Promise.all(Array.from(i).map(r => this.playSound(r, !0)));
        }
        getVolumeInPercent() {
          const e = this.configurationService.getValue("accessibility.signalOptions.volume");
          return typeof e != "number" ? 50 : Math.max(Math.min(e, 100), 0);
        }
        async ensureAudioContextRunning() {
          const e = rn,
            t = e.AudioContext ?? e.webkitAudioContext;
          if (t && (this.audioContext || (this.audioContext = new t(), this._register(en(() => {
            this.audioContext?.close(), this.audioContext = void 0;
          }))), await this.audioContextSuspending, !!this.audioContext)) {
            if (this.audioContext.state === "suspended") {
              if (this.audioContextResumeBlocked) return;
              try {
                await this.audioContext.resume();
              } finally {
                if (this.audioContext?.state === "suspended" && !this.audioContextResumeBlocked) {
                  this.audioContextResumeBlocked = !0;
                  const n = new We(),
                    i = () => {
                      this.audioContextResumeBlocked = !1, this.audioContextResumeUnblock.clear();
                    };
                  n.add(G_n(rn, i, !0)), n.add(Yt(rn, On.KEY_DOWN, i, !0)), this.audioContextResumeUnblock.value = n;
                }
              }
            }
            return this.audioContext.state === "running" ? this.audioContext : void 0;
          }
        }
        async playViaWebAudio(e, t) {
          this.activeWebAudioPlays++;
          let n = !1;
          try {
            const i = await this.ensureAudioContextRunning();
            if (!i) return !1;
            const r = await fetch(e);
            if (!r.ok) return !1;
            const s = await i.decodeAudioData(await r.arrayBuffer()),
              o = i.createBufferSource();
            o.buffer = s;
            const a = i.createGain();
            return a.gain.value = Math.max(0, Math.min(1, t)), o.connect(a), a.connect(i.destination), o.onended = () => this.endWebAudioPlay(), o.start(0), n = !0, !0;
          } catch {
            return !1;
          } finally {
            n || this.endWebAudioPlay();
          }
        }
        async playSound(e, t = !1) {
          if (!t && this.playingSounds.has(e)) return;
          this.playingSounds.add(e);
          const n = $d.asBrowserUri(`vs/platform/accessibilitySignal/browser/media/${e.fileName}`).toString(!0);
          try {
            if (await this.playViaWebAudio(n, this.getVolumeInPercent() / 100)) return;
            const i = this.sounds.get(n);
            if (i) i.volume = this.getVolumeInPercent() / 100, i.currentTime = 0, await i.play();else {
              const r = await $Qc(n, this.getVolumeInPercent() / 100);
              this.sounds.set(n, r);
            }
          } catch (i) {
            i.message.includes("play() can only be initiated by a user gesture") || console.error("Error while playing sound", i);
          } finally {
            this.playingSounds.delete(e);
          }
        }
        async playCustomSound(e, t = !1) {
          if (!e || !t && this.playingCustomSounds.has(e)) return;
          this.playingCustomSounds.add(e);
          let n;
          if (e.startsWith("http://") || e.startsWith("https://")) n = e;else {
            let i;
            e.startsWith("file://") ? i = Ae.parse(e) : (e.startsWith("/") || /^[a-zA-Z]:/.test(e), i = Ae.file(e)), n = $d.uriToBrowserUri(i).toString(!0);
          }
          try {
            if (await this.playViaWebAudio(n, this.getVolumeInPercent() / 100)) return;
            const i = this.sounds.get(n);
            if (i) i.volume = this.getVolumeInPercent() / 100, i.currentTime = 0, await i.play();else {
              const r = await $Qc(n, this.getVolumeInPercent() / 100);
              this.sounds.set(n, r);
            }
          } catch (i) {
            throw (i instanceof Error ? i.message : String(i)).includes("play() can only be initiated by a user gesture") || console.error("Error while playing custom sound", i), i;
          } finally {
            this.playingCustomSounds.delete(e);
          }
        }
        playSignalLoop(e, t) {
          let n = !0;
          const i = () => {
            n && this.playSignal(e, {
              allowManyInParallel: !0
            }).finally(() => {
              setTimeout(() => {
                n && i();
              }, t);
            });
          };
          return i(), en(() => n = !1);
        }
        isAnnouncementEnabled(e, t) {
          return e.announcementMessage ? this._signalEnabledState.get({
            signal: e,
            userGesture: !!t,
            modality: "announcement"
          }).get() : !1;
        }
        isSoundEnabled(e, t) {
          return this._signalEnabledState.get({
            signal: e,
            userGesture: !!t,
            modality: "sound"
          }).get();
        }
        onSoundEnabledChanged(e) {
          return this.getEnabledState(e, !1).onDidChange;
        }
        getDelayMs(e, t, n) {
          if (!this.configurationService.getValue("accessibility.signalOptions.debouncePositionChanges")) return 0;
          let i;
          return e.name === Of.errorAtPosition.name && n === "positional" ? i = this.configurationService.getValue("accessibility.signalOptions.experimental.delays.errorAtPosition") : e.name === Of.warningAtPosition.name && n === "positional" ? i = this.configurationService.getValue("accessibility.signalOptions.experimental.delays.warningAtPosition") : i = this.configurationService.getValue("accessibility.signalOptions.experimental.delays.general"), t === "sound" ? i.sound : i.announcement;
        }
      }, a0i = re([C(0, qt), C(1, Cm)], a0i), n_ = class _Ym {
        constructor(t) {
          this.fileName = t;
        }
        static register(t) {
          return new _Ym(t.fileName);
        }
      }, n_.error = n_.register({
        fileName: "error.mp3"
      }), n_.warning = n_.register({
        fileName: "warning.mp3"
      }), n_.success = n_.register({
        fileName: "success.mp3"
      }), n_.foldedArea = n_.register({
        fileName: "foldedAreas.mp3"
      }), n_.break = n_.register({
        fileName: "break.mp3"
      }), n_.quickFixes = n_.register({
        fileName: "quickFixes.mp3"
      }), n_.taskCompleted = n_.register({
        fileName: "taskCompleted.mp3"
      }), n_.taskFailed = n_.register({
        fileName: "taskFailed.mp3"
      }), n_.terminalBell = n_.register({
        fileName: "terminalBell.mp3"
      }), n_.diffLineInserted = n_.register({
        fileName: "diffLineInserted.mp3"
      }), n_.diffLineDeleted = n_.register({
        fileName: "diffLineDeleted.mp3"
      }), n_.diffLineModified = n_.register({
        fileName: "diffLineModified.mp3"
      }), n_.requestSent = n_.register({
        fileName: "requestSent.mp3"
      }), n_.responseReceived1 = n_.register({
        fileName: "responseReceived1.mp3"
      }), n_.responseReceived2 = n_.register({
        fileName: "responseReceived2.mp3"
      }), n_.responseReceived3 = n_.register({
        fileName: "responseReceived3.mp3"
      }), n_.responseReceived4 = n_.register({
        fileName: "responseReceived4.mp3"
      }), n_.clear = n_.register({
        fileName: "clear.mp3"
      }), n_.save = n_.register({
        fileName: "save.mp3"
      }), n_.format = n_.register({
        fileName: "format.mp3"
      }), n_.voiceRecordingStarted = n_.register({
        fileName: "voiceRecordingStarted.mp3"
      }), n_.voiceRecordingStopped = n_.register({
        fileName: "voiceRecordingStopped.mp3"
      }), n_.progress = n_.register({
        fileName: "progress.mp3"
      }), n_.chatEditModifiedFile = n_.register({
        fileName: "chatEditModifiedFile.mp3"
      }), n_.editsKept = n_.register({
        fileName: "editsKept.mp3"
      }), n_.editsUndone = n_.register({
        fileName: "editsUndone.mp3"
      }), n_.done1 = n_.register({
        fileName: "done1.mp3"
      }), Fw = n_, HQc = class {
        constructor(e) {
          this.randomOneOf = e;
        }
        getSound(e = !1) {
          if (e || this.randomOneOf.length === 1) return this.randomOneOf[0];
          {
            const t = Math.floor(Math.random() * this.randomOneOf.length);
            return this.randomOneOf[t];
          }
        }
      }, Sg = class sUa {
        constructor(t, n, i, r, s, o) {
          this.sound = t, this.name = n, this.legacySoundSettingsKey = i, this.settingsKey = r, this.legacyAnnouncementSettingsKey = s, this.announcementMessage = o;
        }
        static register(t) {
          const n = new HQc("randomOneOf" in t.sound ? t.sound.randomOneOf : [t.sound]),
            i = new sUa(n, t.name, t.legacySoundSettingsKey, t.settingsKey, t.legacyAnnouncementSettingsKey, t.announcementMessage);
          return sUa._signals.add(i), i;
        }
        static get allAccessibilitySignals() {
          return [...this._signals];
        }
      }, Sg._signals = new Set(), Sg.errorAtPosition = Sg.register({
        name: k(1709, null),
        sound: Fw.error,
        announcementMessage: k(1710, null),
        settingsKey: "accessibility.signals.positionHasError",
        delaySettingsKey: "accessibility.signalOptions.delays.errorAtPosition"
      }), Sg.warningAtPosition = Sg.register({
        name: k(1711, null),
        sound: Fw.warning,
        announcementMessage: k(1712, null),
        settingsKey: "accessibility.signals.positionHasWarning",
        delaySettingsKey: "accessibility.signalOptions.delays.warningAtPosition"
      }), Sg.errorOnLine = Sg.register({
        name: k(1713, null),
        sound: Fw.error,
        legacySoundSettingsKey: "audioCues.lineHasError",
        legacyAnnouncementSettingsKey: "accessibility.alert.error",
        announcementMessage: k(1714, null),
        settingsKey: "accessibility.signals.lineHasError"
      }), Sg.warningOnLine = Sg.register({
        name: k(1715, null),
        sound: Fw.warning,
        legacySoundSettingsKey: "audioCues.lineHasWarning",
        legacyAnnouncementSettingsKey: "accessibility.alert.warning",
        announcementMessage: k(1716, null),
        settingsKey: "accessibility.signals.lineHasWarning"
      }), Sg.foldedArea = Sg.register({
        name: k(1717, null),
        sound: Fw.foldedArea,
        legacySoundSettingsKey: "audioCues.lineHasFoldedArea",
        legacyAnnouncementSettingsKey: "accessibility.alert.foldedArea",
        announcementMessage: k(1718, null),
        settingsKey: "accessibility.signals.lineHasFoldedArea"
      }), Sg.break = Sg.register({
        name: k(1719, null),
        sound: Fw.break,
        legacySoundSettingsKey: "audioCues.lineHasBreakpoint",
        legacyAnnouncementSettingsKey: "accessibility.alert.breakpoint",
        announcementMessage: k(1720, null),
        settingsKey: "accessibility.signals.lineHasBreakpoint"
      }), Sg.inlineSuggestion = Sg.register({
        name: k(1721, null),
        sound: Fw.quickFixes,
        legacySoundSettingsKey: "audioCues.lineHasInlineSuggestion",
        settingsKey: "accessibility.signals.lineHasInlineSuggestion"
      }), Sg.terminalQuickFix = Sg.register({
        name: k(1722, null),
        sound: Fw.quickFixes,
        legacySoundSettingsKey: "audioCues.terminalQuickFix",
        legacyAnnouncementSettingsKey: "accessibility.alert.terminalQuickFix",
        announcementMessage: k(1723, null),
        settingsKey: "accessibility.signals.terminalQuickFix"
      }), Sg.onDebugBreak = Sg.register({
        name: k(1724, null),
        sound: Fw.break,
        legacySoundSettingsKey: "audioCues.onDebugBreak",
        legacyAnnouncementSettingsKey: "accessibility.alert.onDebugBreak",
        announcementMessage: k(1725, null),
        settingsKey: "accessibility.signals.onDebugBreak"
      }), Sg.noInlayHints = Sg.register({
        name: k(1726, null),
        sound: Fw.error,
        legacySoundSettingsKey: "audioCues.noInlayHints",
        legacyAnnouncementSettingsKey: "accessibility.alert.noInlayHints",
        announcementMessage: k(1727, null),
        settingsKey: "accessibility.signals.noInlayHints"
      }), Sg.taskCompleted = Sg.register({
        name: k(1728, null),
        sound: Fw.taskCompleted,
        legacySoundSettingsKey: "audioCues.taskCompleted",
        legacyAnnouncementSettingsKey: "accessibility.alert.taskCompleted",
        announcementMessage: k(1729, null),
        settingsKey: "accessibility.signals.taskCompleted"
      }), Sg.taskFailed = Sg.register({
        name: k(1730, null),
        sound: Fw.taskFailed,
        legacySoundSettingsKey: "audioCues.taskFailed",
        legacyAnnouncementSettingsKey: "accessibility.alert.taskFailed",
        announcementMessage: k(1731, null),
        settingsKey: "accessibility.signals.taskFailed"
      }), Sg.terminalCommandFailed = Sg.register({
        name: k(1732, null),
        sound: Fw.error,
        legacySoundSettingsKey: "audioCues.terminalCommandFailed",
        legacyAnnouncementSettingsKey: "accessibility.alert.terminalCommandFailed",
        announcementMessage: k(1733, null),
        settingsKey: "accessibility.signals.terminalCommandFailed"
      }), Sg.terminalCommandSucceeded = Sg.register({
        name: k(1734, null),
        sound: Fw.success,
        announcementMessage: k(1735, null),
        settingsKey: "accessibility.signals.terminalCommandSucceeded"
      }), Sg.terminalBell = Sg.register({
        name: k(1736, null),
        sound: Fw.terminalBell,
        legacySoundSettingsKey: "audioCues.terminalBell",
        legacyAnnouncementSettingsKey: "accessibility.alert.terminalBell",
        announcementMessage: k(1737, null),
        settingsKey: "accessibility.signals.terminalBell"
      }), Sg.notebookCellCompleted = Sg.register({
        name: k(1738, null),
        sound: Fw.taskCompleted,
        legacySoundSettingsKey: "audioCues.notebookCellCompleted",
        legacyAnnouncementSettingsKey: "accessibility.alert.notebookCellCompleted",
        announcementMessage: k(1739, null),
        settingsKey: "accessibility.signals.notebookCellCompleted"
      }), Sg.notebookCellFailed = Sg.register({
        name: k(1740, null),
        sound: Fw.taskFailed,
        legacySoundSettingsKey: "audioCues.notebookCellFailed",
        legacyAnnouncementSettingsKey: "accessibility.alert.notebookCellFailed",
        announcementMessage: k(1741, null),
        settingsKey: "accessibility.signals.notebookCellFailed"
      }), Sg.diffLineInserted = Sg.register({
        name: k(1742, null),
        sound: Fw.diffLineInserted,
        legacySoundSettingsKey: "audioCues.diffLineInserted",
        settingsKey: "accessibility.signals.diffLineInserted"
      }), Sg.diffLineDeleted = Sg.register({
        name: k(1743, null),
        sound: Fw.diffLineDeleted,
        legacySoundSettingsKey: "audioCues.diffLineDeleted",
        settingsKey: "accessibility.signals.diffLineDeleted"
      }), Sg.diffLineModified = Sg.register({
        name: k(1744, null),
        sound: Fw.diffLineModified,
        legacySoundSettingsKey: "audioCues.diffLineModified",
        settingsKey: "accessibility.signals.diffLineModified"
      }), Sg.chatEditModifiedFile = Sg.register({
        name: k(1745, null),
        sound: Fw.chatEditModifiedFile,
        announcementMessage: k(1746, null),
        settingsKey: "accessibility.signals.chatEditModifiedFile"
      }), Sg.chatRequestSent = Sg.register({
        name: k(1747, null),
        sound: Fw.requestSent,
        legacySoundSettingsKey: "audioCues.chatRequestSent",
        legacyAnnouncementSettingsKey: "accessibility.alert.chatRequestSent",
        announcementMessage: k(1748, null),
        settingsKey: "accessibility.signals.chatRequestSent"
      }), Sg.chatResponseReceived = Sg.register({
        name: k(1749, null),
        legacySoundSettingsKey: "audioCues.chatResponseReceived",
        sound: {
          randomOneOf: [Fw.responseReceived1, Fw.responseReceived2, Fw.responseReceived3, Fw.responseReceived4]
        },
        settingsKey: "accessibility.signals.chatResponseReceived"
      }), Sg.codeActionTriggered = Sg.register({
        name: k(1750, null),
        sound: Fw.voiceRecordingStarted,
        legacySoundSettingsKey: "audioCues.codeActionRequestTriggered",
        legacyAnnouncementSettingsKey: "accessibility.alert.codeActionRequestTriggered",
        announcementMessage: k(1751, null),
        settingsKey: "accessibility.signals.codeActionTriggered"
      }), Sg.codeActionApplied = Sg.register({
        name: k(1752, null),
        legacySoundSettingsKey: "audioCues.codeActionApplied",
        sound: Fw.voiceRecordingStopped,
        settingsKey: "accessibility.signals.codeActionApplied"
      }), Sg.progress = Sg.register({
        name: k(1753, null),
        sound: Fw.progress,
        legacySoundSettingsKey: "audioCues.chatResponsePending",
        legacyAnnouncementSettingsKey: "accessibility.alert.progress",
        announcementMessage: k(1754, null),
        settingsKey: "accessibility.signals.progress"
      }), Sg.clear = Sg.register({
        name: k(1755, null),
        sound: Fw.clear,
        legacySoundSettingsKey: "audioCues.clear",
        legacyAnnouncementSettingsKey: "accessibility.alert.clear",
        announcementMessage: k(1756, null),
        settingsKey: "accessibility.signals.clear"
      }), Sg.save = Sg.register({
        name: k(1757, null),
        sound: Fw.save,
        legacySoundSettingsKey: "audioCues.save",
        legacyAnnouncementSettingsKey: "accessibility.alert.save",
        announcementMessage: k(1758, null),
        settingsKey: "accessibility.signals.save"
      }), Sg.format = Sg.register({
        name: k(1759, null),
        sound: Fw.format,
        legacySoundSettingsKey: "audioCues.format",
        legacyAnnouncementSettingsKey: "accessibility.alert.format",
        announcementMessage: k(1760, null),
        settingsKey: "accessibility.signals.format"
      }), Sg.voiceRecordingStarted = Sg.register({
        name: k(1761, null),
        sound: Fw.voiceRecordingStarted,
        legacySoundSettingsKey: "audioCues.voiceRecordingStarted",
        settingsKey: "accessibility.signals.voiceRecordingStarted"
      }), Sg.voiceRecordingStopped = Sg.register({
        name: k(1762, null),
        sound: Fw.voiceRecordingStopped,
        legacySoundSettingsKey: "audioCues.voiceRecordingStopped",
        settingsKey: "accessibility.signals.voiceRecordingStopped"
      }), Sg.editsKept = Sg.register({
        name: k(1763, null),
        sound: Fw.editsKept,
        announcementMessage: k(1764, null),
        settingsKey: "accessibility.signals.editsKept"
      }), Sg.editsUndone = Sg.register({
        name: k(1765, null),
        sound: Fw.editsUndone,
        announcementMessage: k(1766, null),
        settingsKey: "accessibility.signals.editsUndone"
      }), Of = Sg;
    }
  }),
  Om,
  WQc,
  Iue,
  c0i,
  kus,
  _2,
  GQc,
  jQc,
  bp = W({
    "progress.js"() {
      "use strict";

      I(), gn(), Lr(), we(), Mn(), nt(), Om = vn("progressService"), WQc = Object.freeze({
        total() {},
        worked() {},
        done() {}
      }), Iue = class {
        constructor(e) {
          this.callback = e;
        }
        get value() {
          return this._value;
        }
        report(e) {
          this._value = e, this.callback(this._value);
        }
      }, Iue.None = Object.freeze({
        report() {}
      }), c0i = class extends Ee {
        constructor(e, t) {
          super(), this.deferred = new $p(), t.withProgress(e, n => (this.reporter = n, this.lastStep && n.report(this.lastStep), this.deferred.p)), this._register(en(() => this.deferred.complete()));
        }
        report(e) {
          this.reporter ? this.reporter.report(e) : this.lastStep = e;
        }
      }, c0i = re([C(1, Om)], c0i), kus = class extends Ee {
        constructor(e) {
          super(), this.progressIndicator = e, this.currentOperationId = 0, this.currentOperationDisposables = this._register(new We());
        }
        start(e) {
          this.stop();
          const t = ++this.currentOperationId,
            n = new So();
          return this.currentProgressTimeout = setTimeout(() => {
            t === this.currentOperationId && (this.currentProgressRunner = this.progressIndicator.show(!0));
          }, e), this.currentOperationDisposables.add(en(() => clearTimeout(this.currentProgressTimeout))), this.currentOperationDisposables.add(en(() => n.cancel())), this.currentOperationDisposables.add(en(() => this.currentProgressRunner ? this.currentProgressRunner.done() : void 0)), {
            id: t,
            token: n.token,
            stop: () => this.doStop(t),
            isCurrent: () => this.currentOperationId === t
          };
        }
        stop() {
          this.doStop(this.currentOperationId);
        }
        doStop(e) {
          this.currentOperationId === e && this.currentOperationDisposables.clear();
        }
      }, _2 = vn("editorProgressService"), GQc = Object.freeze({
        total() {},
        worked() {},
        done() {}
      }), jQc = class extends Ee {
        show(e, t) {
          return GQc;
        }
        showWhile(e, t) {
          return Promise.resolve();
        }
      }, un(_2, jQc, 1);
    }
  }),
  BMe,
  jft = W({
    "stableEditorScroll.js"() {
      "use strict";

      I(), BMe = class oUa {
        constructor(t, n, i, r, s) {
          this._initialScrollTop = t, this._initialContentHeight = n, this._visiblePosition = i, this._visiblePositionScrollDelta = r, this._cursorPosition = s;
        }
        static capture(t) {
          if (t.getScrollTop() === 0 || t.hasPendingScrollAnimation()) return new oUa(t.getScrollTop(), t.getContentHeight(), null, 0, null);
          let n = null,
            i = 0;
          const r = t.getVisibleRanges();
          if (r.length > 0) {
            n = r[0].getStartPosition();
            const s = t.getTopForPosition(n.lineNumber, n.column);
            i = t.getScrollTop() - s;
          }
          return new oUa(t.getScrollTop(), t.getContentHeight(), n, i, t.getPosition());
        }
        restore(t) {
          if (!(this._initialContentHeight === t.getContentHeight() && this._initialScrollTop === t.getScrollTop()) && this._visiblePosition) {
            const n = t.getTopForPosition(this._visiblePosition.lineNumber, this._visiblePosition.column);
            t.setScrollTop(n + this._visiblePositionScrollDelta);
          }
        }
        restoreRelativeVerticalPositionOfCursor(t) {
          if (this._initialContentHeight === t.getContentHeight() && this._initialScrollTop === t.getScrollTop()) return;
          const n = t.getPosition();
          if (!this._cursorPosition || !n) return;
          const i = t.getTopForLineNumber(n.lineNumber) - t.getTopForLineNumber(this._cursorPosition.lineNumber);
          t.setScrollTop(t.getScrollTop() + i, 1);
        }
      };
    }
  }),
  wus,
  CM,
  BY = W({
    "dnd.js"() {
      "use strict";

      I(), Jt(), we(), E6(), wus = class extends Ee {
        constructor(e, t) {
          super(), this._register(Yt(e, "dragover", n => {
            n.preventDefault(), this.timeout || (this.timeout = setTimeout(() => {
              t(), this.timeout = null;
            }, 800));
          })), ["dragleave", "drop", "dragend"].forEach(n => {
            this._register(Yt(e, n, () => {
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
      }, CM = {
        RESOURCES: "ResourceURLs",
        DOWNLOAD_URL: "DownloadURL",
        FILES: "Files",
        TEXT: ab.text,
        INTERNAL_URI_LIST: "application/vnd.code.uri-list"
      };
    }
  });
function ZVg(e) {
  mSn = e;
}
function dh(e) {
  return e === "element" ? zQc.value : qQc.value;
}
function PV() {
  return mSn("element", !0);
}
var VQc,
  mSn,
  qQc,
  zQc,
  Ff = W({
    "hoverDelegateFactory.js"() {
      "use strict";

      I(), zC(), VQc = () => ({
        get delay() {
          return -1;
        },
        dispose: () => {},
        showHover: () => {}
      }), mSn = VQc, qQc = new zf(() => mSn("mouse", !1)), zQc = new zf(() => mSn("element", !1));
    }
  });
function P8w(e) {
  return e;
}
function UMe(e, t) {
  if (e !== void 0) {
    const n = e.match(/^\s*var\((.+)\)$/);
    if (n) {
      const i = n[1].split(",", 2);
      return i.length === 2 && (t = UMe(i[1].trim(), t)), `var(${i[0]}, ${t})`;
    }
    return e;
  }
  return t;
}
function KQc(e) {
  const t = e.replaceAll(/[^\w.%+-]/gi, "");
  return t !== e && console.warn(`CSS size ${e} modified to ${t} to be safe for CSS`), t;
}
function QVg(e) {
  const t = e.replaceAll(/[^[0-9a-fA-F#]]/gi, "");
  return t !== e && console.warn(`CSS hex color ${e} modified to ${t} to be safe for CSS`), t;
}
function l0i(e) {
  const t = e.replaceAll(/[^_\-a-z0-9]/gi, "");
  return t !== e && console.warn(`CSS ident value ${e} modified to ${t} to be safe for CSS`), t;
}
function y$(e) {
  return `'${e.replaceAll(/'/g, "\\000027")}'`;
}
function PE(e) {
  return e ? Rv`url('${CSS.escape($d.uriToBrowserUri(e).toString(!0))}')` : "url('')";
}
function Vft(e, t = !1) {
  const n = CSS.escape(e);
  return !t && n !== e && console.warn(`CSS class name ${e} modified to ${n} to be safe for CSS`), n;
}
function Rv(e, ...t) {
  return e.reduce((n, i, r) => {
    const s = t[r] || "";
    return n + i + s;
  }, "");
}
var fve,
  eF = W({
    "cssValue.js"() {
      "use strict";

      I(), hi(), fve = class {
        constructor() {
          this._parts = [];
        }
        push(...e) {
          this._parts.push(...e);
        }
        join(e = `
`) {
          return this._parts.join(e);
        }
      };
    }
  });
function JVg(e) {
  const t = eqg(e);
  if (t && t.length > 0) return new Uint32Array(t);
}
function eqg(e) {
  if (See = 0, $Me(e, u0i, 4352), See > 0 || ($Me(e, d0i, 4449), See > 0) || ($Me(e, h0i, 4520), See > 0) || ($Me(e, aXe, 12593), See)) return c6e.subarray(0, See);
  if (e >= 44032 && e <= 55203) {
    const t = e - 44032,
      n = t % 588,
      i = Math.floor(t / 588),
      r = Math.floor(n / 28),
      s = n % 28 - 1;
    if (i < u0i.length ? $Me(i, u0i, 0) : 4352 + i - 12593 < aXe.length && $Me(4352 + i, aXe, 12593), r < d0i.length ? $Me(r, d0i, 0) : 4449 + r - 12593 < aXe.length && $Me(4449 + r - 12593, aXe, 12593), s >= 0 && (s < h0i.length ? $Me(s, h0i, 0) : 4520 + s - 12593 < aXe.length && $Me(4520 + s - 12593, aXe, 12593)), See > 0) return c6e.subarray(0, See);
  }
}
function $Me(e, t, n) {
  e >= n && e < n + t.length && tqg(t[e - n]);
}
function tqg(e) {
  e !== 0 && (c6e[See++] = e & 255, e >> 8 && (c6e[See++] = e >> 8 & 255), e >> 16 && (c6e[See++] = e >> 16 & 255));
}
var See,
  c6e,
  u0i,
  d0i,
  h0i,
  aXe,
  nqg = W({
    "korean.js"() {
      "use strict";

      I(), See = 0, c6e = new Uint32Array(10), u0i = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]), d0i = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]), h0i = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]), aXe = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
    }
  });
function S5t(...e) {
  return function (t, n) {
    for (let i = 0, r = e.length; i < r; i++) {
      const s = e[i](t, n);
      if (s) return s;
    }
    return null;
  };
}
function YQc(e, t, n) {
  if (!n || n.length < t.length) return null;
  let i;
  return e ? i = WKe(n, t) : i = n.indexOf(t) === 0, i ? t.length > 0 ? [{
    start: 0,
    end: t.length
  }] : [] : null;
}
function cXe(e, t) {
  const n = t.toLowerCase().indexOf(e.toLowerCase());
  return n === -1 ? null : [{
    start: n,
    end: n + e.length
  }];
}
function Cus(e, t) {
  return Tus(e.toLowerCase(), t.toLowerCase(), 0, 0);
}
function Tus(e, t, n, i) {
  if (n === e.length) return [];
  if (i === t.length) return null;
  if (e[n] === t[i]) {
    let r = null;
    return (r = Tus(e, t, n + 1, i + 1)) ? xus({
      start: i,
      end: i + 1
    }, r) : null;
  }
  return Tus(e, t, n, i + 1);
}
function Eus(e) {
  return 97 <= e && e <= 122;
}
function gSn(e) {
  return 65 <= e && e <= 90;
}
function Ius(e) {
  return 48 <= e && e <= 57;
}
function XQc(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
function p0i(e) {
  return XQc(e) || Lus.has(e);
}
function ZQc(e, t) {
  return e === t || p0i(e) && p0i(t);
}
function QQc(e) {
  if (v0i.has(e)) return v0i.get(e);
  let t;
  const n = JVg(e);
  return n && (t = n), v0i.set(e, t), t;
}
function JQc(e) {
  return Eus(e) || gSn(e) || Ius(e);
}
function xus(e, t) {
  return t.length === 0 ? t = [e] : e.end === t[0].start ? t[0].start = e.start : t.unshift(e), t;
}
function eJc(e, t) {
  for (let n = t; n < e.length; n++) {
    const i = e.charCodeAt(n);
    if (gSn(i) || Ius(i) || n > 0 && !JQc(e.charCodeAt(n - 1))) return n;
  }
  return e.length;
}
function Aus(e, t, n, i) {
  if (n === e.length) return [];
  if (i === t.length) return null;
  if (e[n] !== t[i].toLowerCase()) return null;
  {
    let r = null,
      s = i + 1;
    for (r = Aus(e, t, n + 1, i + 1); !r && (s = eJc(t, s)) < t.length;) r = Aus(e, t, n + 1, s), s++;
    return r === null ? null : xus({
      start: i,
      end: i + 1
    }, r);
  }
}
function iqg(e) {
  let t = 0,
    n = 0,
    i = 0,
    r = 0,
    s = 0;
  for (let u = 0; u < e.length; u++) s = e.charCodeAt(u), gSn(s) && t++, Eus(s) && n++, JQc(s) && i++, Ius(s) && r++;
  const o = t / e.length,
    a = n / e.length,
    c = i / e.length,
    l = r / e.length;
  return {
    upperPercent: o,
    lowerPercent: a,
    alphaPercent: c,
    numericPercent: l
  };
}
function rqg(e) {
  const {
    upperPercent: t,
    lowerPercent: n
  } = e;
  return n === 0 && t > .6;
}