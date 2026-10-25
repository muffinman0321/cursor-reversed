function JAe(t) {
  return t === "hcDark" || t === "hcLight";
}
function she(t) {
  return t === "dark" || t === "hcDark";
}
var Lg,
  UI,
  SE = L({
    "theme.js"() {
      "use strict";

      E(), Lg = (t => (t.DARK = "dark", t.LIGHT = "light", t.HIGH_CONTRAST_DARK = "hcDark", t.HIGH_CONTRAST_LIGHT = "hcLight", t))(Lg || {}), UI = (t => (t.VS = "vs", t.VS_DARK = "vs-dark", t.HC_BLACK = "hc-black", t.HC_LIGHT = "hc-light", t))(UI || {});
    }
  });
function jI(t) {
  return {
    id: t
  };
}
function qai(t) {
  switch (t) {
    case Lg.DARK:
      return UI.VS_DARK;
    case Lg.HIGH_CONTRAST_DARK:
      return UI.HC_BLACK;
    case Lg.HIGH_CONTRAST_LIGHT:
      return UI.HC_LIGHT;
    default:
      return UI.VS;
  }
}
function Yte(t) {
  return hYo.onColorThemeChange(t);
}
var Ul,
  dYo,
  Uxr,
  jxr,
  ieh,
  hYo,
  eRe,
  jl = L({
    "themeService.js"() {
      "use strict";

      E(), vs(), qt(), Ve(), kt(), To(), SE(), Ul = Qn("themeService"), dYo = yt.file, Uxr = yt.folder, jxr = {
        ThemingContribution: "base.contributions.theming"
      }, ieh = class extends at {
        constructor() {
          super(), this.themingParticipants = [], this.themingParticipants = [], this.onThemingParticipantAddedEmitter = this._register(new Ze());
        }
        onColorThemeChange(t) {
          return this.themingParticipants.push(t), this.onThemingParticipantAddedEmitter.fire(t), On(() => {
            const e = this.themingParticipants.indexOf(t);
            this.themingParticipants.splice(e, 1);
          });
        }
        get onThemingParticipantAdded() {
          return this.onThemingParticipantAddedEmitter.event;
        }
        getThemingParticipants() {
          return this.themingParticipants;
        }
      }, hYo = new ieh(), Ui.add(jxr.ThemingContribution, hYo), eRe = class extends at {
        constructor(t) {
          super(), this.themeService = t, this.theme = t.getColorTheme(), this._register(this.themeService.onDidColorThemeChange(e => this.onThemeChange(e)));
        }
        onThemeChange(t) {
          this.theme = t, this.updateStyles();
        }
        updateStyles() {}
        getColor(t, e) {
          let n = this.theme.getColor(t);
          return n && e && (n = e(n, this.theme)), n ? n.toString() : null;
        }
      };
    }
  }),
  zai,
  reh,
  sd1 = L({
    "tooltipPipelines.js"() {
      "use strict";

      E(), Ri(), zai = vr ? "\u2318" : "Ctrl", reh = [{
        name: "terminal.cmdk",
        showOn: {
          sequences: [{
            events: [["*", "terminal.show", "terminal.focus", "terminal.type"], ["*", "chat.open", "chat.input.focus", "chat.insert_selection.terminal.empty"], ["*", "chat.type", "chat.paste", "_"], "chat.submit", ["*", "!", "chat.submit", "editor.paste", "_"], "chat.copy.codeblock", ["*", "!", "chat.submit", "editor.type", "editor.paste", "_"], ["*", "terminal.type", "_"], "terminal.paste"],
            timeout_ms: 12e4
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        },
        popup: {
          header: `Generate Terminal Command (${zai} + K)`,
          subheader: `You can use ${zai} + K to generate commands directly inside the terminal`,
          location: "terminal"
        },
        disableOn: {
          sequences: [{
            events: ["terminal.cmdk.submit"],
            timeout_ms: 1 / 0
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        }
      }, {
        name: "editor.cmdk",
        showOn: {
          sequences: [{
            events: ["editor.copy", ["*", "chat.open", "chat.input.focus", "chat.insert_selection.editor.empty"], ["*", "chat.type", "_"], ["*", "chat.paste"], ["*", "chat.type", "_"], "chat.submit", ["*", "!", "chat.submit", "editor.paste", "_"], "chat.copy.codeblock", ["*", "!", "chat.submit", "terminal.paste", "terminal.type", "_"], ["*", "editor.type", "_"], "editor.paste"],
            timeout_ms: 12e4
          }, {
            events: ["chat.open", "chat.insert_selection.editor.non_empty", ["*", "_", "chat.input.focus"], ["*", "chat.type", "_"], "chat.submit", ["*", "!", "chat.submit", "terminal.paste", "_"], "chat.copy.codeblock", ["*", "!", "chat.submit", "terminal.paste", "terminal.type", "_"], ["*", "editor.type", "_"], "editor.paste"],
            timeout_ms: 12e4
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        },
        popup: {
          header: `Edit Code (${zai} + K)`,
          subheader: `You can select code and edit it in your editor using ${zai} + K`,
          location: "editor"
        },
        disableOn: {
          sequences: [{
            events: ["editor.cmdk.submit"],
            timeout_ms: 1 / 0
          }],
          gracePeriod_ms: 720 * 60 * 6e4
        }
      }];
    }
  }),
  $xr,
  pYo,
  seh,
  oeh,
  aeh,
  mYo,
  lHe,
  $7t,
  leh,
  Vai,
  ohe,
  Hxr,
  d0e = L({
    "tooltipService.js"() {
      "use strict";

      E(), Un(), kt(), Ve(), er(), sd1(), yy(), ds(), ba(), ss(), $xr = "tooltipServicePipelines", pYo = "lastShownTooltipTime", seh = 14400 * 1e3, oeh = 336 * 60 * 60 * 1e3, aeh = 3600 * 1e3, mYo = !1, lHe = !1, $7t = !1, leh = !1, Vai = [], ohe = Qn("tooltipService"), Hxr = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._commandService = e, this._sequenceConfigToSequenceHashMap = new Map(), this._initializedState = !1, this._numActivePromises = 0, this._pipelineConfigs = reh, this._loadEventPipelineStates();
        }
        _initializeEmptyStates() {
          const t = {
            state: []
          };
          this._pipelineConfigs.forEach(e => {
            t.state.push({
              name: e.name,
              disableStatus: void 0,
              createdAt: Date.now()
            });
          }), this.pipelinesState_persistent = t, this._initializeEmptySequenceState();
        }
        _initializeEmptySequenceState() {
          const t = {
            sequences: []
          };
          this._pipelineConfigs.forEach(e => {
            e.showOn.sequences.forEach(n => {
              t.sequences.push({
                activeEventIndices: [],
                sequenceHash: this._getSequenceConfigHash(n)
              });
            }), e.disableOn.sequences.forEach(n => {
              t.sequences.push({
                activeEventIndices: [],
                sequenceHash: this._getSequenceConfigHash(n)
              });
            });
          }), this._sequenceStates_nonPersistent = t;
        }
        _getSavedEventPipelineStateByName(t) {
          if ($7t) return;
          const e = this._storageService.get($xr, -1);
          if (!e || e === "") {
            lHe && console.log("[Tooltip][Initializing Empty Pipeline State]"), this._initializeEmptyStates();
            return;
          }
          return JSON.parse(e).state.find(r => r.name === t);
        }
        _updatePipelineStateIfDisabledInBackgroundIsHigher(t) {
          if ($7t) return this.pipelinesState_persistent?.state.find(s => s.name === t);
          if (this.pipelinesState_persistent === void 0) return;
          const e = this.pipelinesState_persistent.state.findIndex(s => s.name === t);
          if (e === -1) return;
          const n = this._getSavedEventPipelineStateByName(t),
            i = n?.disableStatus?.disabledUntil,
            r = this.pipelinesState_persistent.state[e].disableStatus?.disabledUntil;
          return n === void 0 || i === void 0 ? this.pipelinesState_persistent.state[e] : r !== void 0 && r >= i ? this.pipelinesState_persistent.state[e] : (this.pipelinesState_persistent.state[e] = n, n);
        }
        _loadEventPipelineStates() {
          try {
            const t = this._storageService.get($xr, -1);
            if ($7t || !t || t === "") {
              lHe && console.log("[Tooltip][Initializing Empty Pipeline State]"), this._initializeEmptyStates();
              return;
            }
            lHe && console.log("[Tooltip][Loading Pipeline State]");
            const e = JSON.parse(t);
            lHe && console.log("[Tooltip][Current Pipelines State]", e);
            const n = {
              state: []
            };
            for (let i of this._pipelineConfigs) {
              const r = e.state.find(s => s.name === i.name);
              r ? n.state.push(r) : n.state.push({
                name: i.name,
                disableStatus: void 0,
                createdAt: Date.now()
              });
            }
            this.pipelinesState_persistent = n;
          } catch (t) {
            lHe && console.log("[Tooltip][Error Loading Pipeline State]", t), this._initializeEmptyStates();
          } finally {
            this._initializeEmptySequenceState(), this._initializedState = !0;
          }
        }
        _getSequenceConfigHash(t) {
          const e = {
            ...t
          };
          return "debug" in e && delete e.debug, sR(JSON.stringify(e));
        }
        _getSequenceState(t) {
          const e = {
            ...t
          };
          "debug" in e && delete e.debug;
          let n = this._sequenceConfigToSequenceHashMap.get(e);
          return n === void 0 && (n = this._getSequenceConfigHash(t), this._sequenceConfigToSequenceHashMap.set(t, n)), this._sequenceStates_nonPersistent.sequences.find(i => i.sequenceHash === n);
        }
        _resetSequence(t) {
          const e = this._getSequenceState(t);
          e && (e.activeEventIndices = []);
        }
        _savePipelineState() {
          $7t || (lHe && console.log("[Tooltip][Saving Pipeline State]", this.pipelinesState_persistent), this._storageService.store($xr, JSON.stringify(this.pipelinesState_persistent), -1, 1), this._lastStateSaveTime = Date.now());
        }
        _maybeSavePipelineState() {
          this._lastStateSaveTime && Date.now() - this._lastStateSaveTime < aeh || this._savePipelineState();
        }
        _triggerPipeline(t) {
          if (this.pipelinesState_persistent === void 0) return;
          t.showOn.sequences.forEach(n => this._resetSequence(n));
          const e = this.pipelinesState_persistent.state.find(n => n.name === t.name);
          e && (e.disableStatus = {
            disabledUntil: Date.now() + t.showOn.gracePeriod_ms
          }, this._commandService.executeCommand(VFo, {
            location: t.popup.location,
            header: t.popup.header,
            subheader: t.popup.subheader,
            name: t.name
          }), console.log(`[Tooltip][Show Tooltip]
${t.popup.header}
---
${t.popup.subheader}`), mYo || this._storageService.store(pYo, new Date().getTime().toString(), -1, 1), $7t || this._savePipelineState());
        }
        _disablePipeline(t) {
          if (this.pipelinesState_persistent === void 0) return;
          const e = this._pipelineConfigs.find(r => r.name === t);
          let n = this.pipelinesState_persistent.state.find(r => r.name === t);
          if (!e || !n || (lHe && console.log(`[Tooltip][Disable Tooltip]
${e.name}`), n = this._updatePipelineStateIfDisabledInBackgroundIsHigher(t), !n)) return;
          const i = Date.now() + e.disableOn.gracePeriod_ms;
          n?.disableStatus !== void 0 && n.disableStatus.disabledUntil > i || (e.showOn.sequences.forEach(r => this._resetSequence(r)), e.disableOn.sequences.forEach(r => this._resetSequence(r)), n.disableStatus = {
            disabledUntil: i
          }, this._savePipelineState());
        }
        _processEventInSequenceEvent(t, e) {
          if (typeof e == "string") return {
            isEventAccepted: t.startsWith(e),
            shouldAllowMultipleOfCurrentEvent: !1,
            isSkippingAllowed: !1
          };
          if (e.length == 2 && e[0] === "*" && e[1] === "*") return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !0,
            isSkippingAllowed: !1
          };
          if (e.length === 3 && e.filter(o => o === "*").length === 2 && e.filter(o => o === "_").length === 1) return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !0,
            isSkippingAllowed: !0
          };
          if (e.length === 1 && e[0] === "*") return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !1,
            isSkippingAllowed: !1
          };
          if (e.length == 2 && e.filter(o => o === "*").length === 1 && e.filter(o => o === "_").length === 1) return {
            isEventAccepted: !0,
            shouldAllowMultipleOfCurrentEvent: !1,
            isSkippingAllowed: !0
          };
          const n = e.includes("!"),
            i = e.includes("*"),
            r = e.includes("_");
          return {
            isEventAccepted: n ? !e.some(o => t.startsWith(o)) : e.some(o => t.startsWith(o)),
            shouldAllowMultipleOfCurrentEvent: i,
            isSkippingAllowed: r
          };
        }
        _processEventInSequence(t, e, n, i, r) {
          const s = this._getSequenceState(e);
          if (!s) return;
          s.activeEventIndices.length === 0 && s.activeEventIndices.push(0), s.startTime && Date.now() - s.startTime > e.timeout_ms && this._resetSequence(e);
          const o = s.activeEventIndices;
          let a = !1,
            l = !1,
            c = [],
            u = [];
          for (let d = 0; d < o.length; d++) {
            const h = o[d],
              p = e.events[h],
              {
                shouldAllowMultipleOfCurrentEvent: f,
                isEventAccepted: g,
                isSkippingAllowed: _
              } = this._processEventInSequenceEvent(n, p);
            if (_) {
              if (h + 1 === e.events.length) {
                l = !0, i();
                break;
              }
              o.includes(h + 1) || o.push(h + 1);
            }
            if (g && (a = !0, s.startTime === void 0 && (s.activeEventIndices.length === 1 && s.activeEventIndices[0] === 0 && !f || s.activeEventIndices.some(b => b > 0)) && (s.startTime = Date.now()), s.activeEventIndices.includes(h + 1) || (Vai.includes(t) && e.debug && console.log(`[Accepted Event ${n} as Event ${p}. Adding index ${h + 1}]`), c.push(h + 1)), f || u.push(d), h + 1 === e.events.length)) {
              l = !0, i();
              break;
            }
          }
          if (!l) {
            u.sort((d, h) => h - d);
            for (const d of u) s.activeEventIndices.splice(d, 1), Vai.includes(t) && e.debug && console.log("[Finished Removing]", s.activeEventIndices);
            for (const d of c) s.activeEventIndices.includes(d) || s.activeEventIndices.push(d), Vai.includes(t) && e.debug && console.log("[Finished Adding]", s.activeEventIndices);
            a || (Vai.includes(t) && e.debug && console.log(`[Failed Sequence], ${JSON.stringify(e)}`), r());
          }
        }
        async _registerEvent(t) {
          if (!(!this._initializedState || this.pipelinesState_persistent === void 0)) {
            lHe && console.log("[Tooltip][Registering event]", t);
            for (const e of this._pipelineConfigs) {
              let n = this.pipelinesState_persistent.state.find(s => s.name === e.name);
              if (n === void 0) continue;
              for (const s of e.disableOn.sequences) this._processEventInSequence(e.name, s, t, () => {
                this._disablePipeline(e.name);
              }, () => {
                this._resetSequence(s);
              });
              if (n.disableStatus) if (n.disableStatus.disabledUntil < Date.now()) n.disableStatus = void 0, e.showOn.sequences.forEach(s => this._resetSequence(s));else continue;
              const i = n.createdAt ? Date.now() - n.createdAt : 0,
                r = e.initialDisabledPeriod_ms ?? oeh;
              if (!leh && i <= r) {
                lHe && console.log("[Tooltip][Initial Disable Period]", e.name, i, r);
                continue;
              }
              for (const s of e.showOn.sequences) this._processEventInSequence(e.name, s, t, () => {
                if (n = this._updatePipelineStateIfDisabledInBackgroundIsHigher(e.name), n?.disableStatus !== void 0 && n.disableStatus.disabledUntil > Date.now()) return;
                const o = Number(this._storageService.get(pYo, -1)),
                  a = Date.now() - o;
                (mYo || a > seh || isNaN(a) || isNaN(o)) && this._triggerPipeline(e);
              }, () => {
                this._resetSequence(s);
              });
            }
            $7t || this._maybeSavePipelineState();
          }
        }
        async registerEvent(t) {
          if (this._numActivePromises > 1e3) {
            console.error("Too many active promises from tooltipservice. Possible leak");
            return;
          }
          Promise.resolve().then(async () => {
            const e = new Promise((n, i) => setTimeout(() => i(new Error("Timeout")), 1));
            this._numActivePromises++, Promise.race([e, new Promise(n => {
              this._registerEvent(t).then(() => {
                n(!0);
              });
            })]).then(() => {
              this._numActivePromises--;
            }).catch(n => {
              console.error(n), this._numActivePromises--;
            });
          }).catch(e => {
            console.error("tooltipservice timeout!");
          });
        }
        async registerUserCloseTooltip(t) {
          if (this.pipelinesState_persistent === void 0) return;
          const e = this.pipelinesState_persistent.state.find(n => n.name === t);
          e !== void 0 && (e.disableStatus = {
            disabledUntil: Date.now() + 10 * 365 * 24 * 60 * 60 * 1e3
          }, this._savePipelineState());
        }
      }, Hxr = Ae([F(0, yi), F(1, sr)], Hxr), Cn(ohe, Hxr, 1), Ht(class extends ln {
        constructor() {
          super({
            id: KFo,
            title: "Register Close Tooltip",
            category: "Tooltip",
            f1: !1
          });
        }
        run(t, e) {
          const {
            tooltipName: n
          } = e;
          t.get(ohe).registerUserCloseTooltip(n);
        }
      });
    }
  });
function Zh(t) {
  if (!t || typeof t != "object" || t instanceof RegExp) return t;
  const e = Array.isArray(t) ? [] : {};
  return Object.entries(t).forEach(([n, i]) => {
    e[n] = i && typeof i == "object" ? Zh(i) : i;
  }), e;
}
function od1(t) {
  if (!t || typeof t != "object") return t;
  const e = [t];
  for (; e.length > 0;) {
    const n = e.shift();
    Object.freeze(n);
    for (const i in n) if (vYo.call(n, i)) {
      const r = n[i];
      typeof r == "object" && !Object.isFrozen(r) && !eXy(r) && e.push(r);
    }
  }
  return t;
}
function Wxr(t, e) {
  return fYo(t, e, new Set());
}
function fYo(t, e, n) {
  if (G0(t)) return t;
  const i = e(t);
  if (typeof i < "u") return i;
  if (Array.isArray(t)) {
    const r = [];
    for (const s of t) r.push(fYo(s, e, n));
    return r;
  }
  if (Sg(t)) {
    if (n.has(t)) throw new Error("Cannot clone recursive data-structure");
    n.add(t);
    const r = {};
    for (const s in t) vYo.call(t, s) && (r[s] = fYo(t[s], e, n));
    return n.delete(t), r;
  }
  return t;
}
function RY(t, e, n = !0) {
  return Sg(t) ? (Sg(e) && Object.keys(e).forEach(i => {
    i in t ? n && (Sg(t[i]) && Sg(e[i]) ? RY(t[i], e[i], n) : t[i] = e[i]) : t[i] = e[i];
  }), t) : e;
}
function Jh(t, e) {
  if (t === e) return !0;
  if (t == null || e === null || e === void 0 || typeof t != typeof e || typeof t != "object" || Array.isArray(t) !== Array.isArray(e)) return !1;
  let n, i;
  if (Array.isArray(t)) {
    if (t.length !== e.length) return !1;
    for (n = 0; n < t.length; n++) if (!Jh(t[n], e[n])) return !1;
  } else {
    const r = [];
    for (i in t) r.push(i);
    r.sort();
    const s = [];
    for (i in e) s.push(i);
    if (s.sort(), !Jh(r, s)) return !1;
    for (n = 0; n < r.length; n++) if (!Jh(t[r[n]], e[r[n]])) return !1;
  }
  return !0;
}
function Kai(t) {
  const e = new Set();
  return JSON.stringify(t, (n, i) => {
    if (Sg(i) || Array.isArray(i)) {
      if (e.has(i)) return "[Circular]";
      e.add(i);
    }
    return typeof i == "bigint" ? `[BigInt ${i.toString()}]` : i;
  });
}
function gYo(t, e) {
  const n = Object.create(null);
  return !t || !e || Object.keys(e).forEach(r => {
    const s = t[r],
      o = e[r];
    Jh(s, o) || (n[r] = o);
  }), n;
}
function ceh(t, e) {
  const n = Object.create(null);
  for (const [i, r] of Object.entries(t)) e(i, r) && (n[i] = r);
  return n;
}
function ad1(t) {
  return Object.keys(t);
}
var vYo,
  sp = L({
    "objects.js"() {
      "use strict";

      E(), Eo(), vYo = Object.prototype.hasOwnProperty;
    }
  });
function _Yo(t, e) {
  const n = e - t;
  return function (i) {
    return t + n * ud1(i);
  };
}
function ld1(t, e, n) {
  return function (i) {
    return i < n ? t(i / n) : e((i - n) / (1 - n));
  };
}
function cd1(t) {
  return Math.pow(t, 3);
}
function ud1(t) {
  return 1 - cd1(1 - t);
}
var oO,
  ueh,
  S6e,
  bYo,
  yYo,
  Xte = L({
    "scrollable.js"() {
      "use strict";

      E(), qt(), Ve(), oO = (t => (t[t.Auto = 1] = "Auto", t[t.Hidden = 2] = "Hidden", t[t.Visible = 3] = "Visible", t))(oO || {}), ueh = class xgu {
        constructor(e, n, i, r, s, o, a) {
          this._forceIntegerValues = e, this._scrollStateBrand = void 0, this._forceIntegerValues && (n = n | 0, i = i | 0, r = r | 0, s = s | 0, o = o | 0, a = a | 0), this.rawScrollLeft = r, this.rawScrollTop = a, n < 0 && (n = 0), r + n > i && (r = i - n), r < 0 && (r = 0), s < 0 && (s = 0), a + s > o && (a = o - s), a < 0 && (a = 0), this.width = n, this.scrollWidth = i, this.scrollLeft = r, this.height = s, this.scrollHeight = o, this.scrollTop = a;
        }
        equals(e) {
          return this.rawScrollLeft === e.rawScrollLeft && this.rawScrollTop === e.rawScrollTop && this.width === e.width && this.scrollWidth === e.scrollWidth && this.scrollLeft === e.scrollLeft && this.height === e.height && this.scrollHeight === e.scrollHeight && this.scrollTop === e.scrollTop;
        }
        withScrollDimensions(e, n) {
          return new xgu(this._forceIntegerValues, typeof e.width < "u" ? e.width : this.width, typeof e.scrollWidth < "u" ? e.scrollWidth : this.scrollWidth, n ? this.rawScrollLeft : this.scrollLeft, typeof e.height < "u" ? e.height : this.height, typeof e.scrollHeight < "u" ? e.scrollHeight : this.scrollHeight, n ? this.rawScrollTop : this.scrollTop);
        }
        withScrollPosition(e) {
          return new xgu(this._forceIntegerValues, this.width, this.scrollWidth, typeof e.scrollLeft < "u" ? e.scrollLeft : this.rawScrollLeft, this.height, this.scrollHeight, typeof e.scrollTop < "u" ? e.scrollTop : this.rawScrollTop);
        }
        createScrollEvent(e, n) {
          const i = this.width !== e.width,
            r = this.scrollWidth !== e.scrollWidth,
            s = this.scrollLeft !== e.scrollLeft,
            o = this.height !== e.height,
            a = this.scrollHeight !== e.scrollHeight,
            l = this.scrollTop !== e.scrollTop;
          return {
            inSmoothScrolling: n,
            oldWidth: e.width,
            oldScrollWidth: e.scrollWidth,
            oldScrollLeft: e.scrollLeft,
            width: this.width,
            scrollWidth: this.scrollWidth,
            scrollLeft: this.scrollLeft,
            oldHeight: e.height,
            oldScrollHeight: e.scrollHeight,
            oldScrollTop: e.scrollTop,
            height: this.height,
            scrollHeight: this.scrollHeight,
            scrollTop: this.scrollTop,
            widthChanged: i,
            scrollWidthChanged: r,
            scrollLeftChanged: s,
            heightChanged: o,
            scrollHeightChanged: a,
            scrollTopChanged: l
          };
        }
      }, S6e = class extends at {
        constructor(t) {
          super(), this._options = t, this._scrollableBrand = void 0, this._onScroll = this._register(new Ze()), this.onScroll = this._onScroll.event, this._smoothScrollDuration = this._options.smoothScrollDuration, this._scheduleAtNextAnimationFrame = this._options.scheduleAtNextAnimationFrame, this._state = new ueh(this._options.forceIntegerValues, 0, 0, 0, 0, 0, 0), this._smoothScrolling = null;
        }
        dispose() {
          this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), super.dispose();
        }
        setSmoothScrollDuration(t) {
          this._smoothScrollDuration = t;
        }
        validateScrollPosition(t) {
          return this._state.withScrollPosition(t);
        }
        getScrollDimensions() {
          return this._state;
        }
        setScrollDimensions(t, e) {
          const n = this._state.withScrollDimensions(t, e);
          this._setState(n, !!this._smoothScrolling), this._smoothScrolling?.acceptScrollDimensions(this._state);
        }
        getFutureScrollPosition() {
          return this._smoothScrolling ? this._smoothScrolling.to : this._state;
        }
        getCurrentScrollPosition() {
          return this._state;
        }
        setScrollPositionNow(t) {
          const e = this._state.withScrollPosition(t);
          this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), this._setState(e, !1);
        }
        setScrollPositionSmooth(t, e) {
          if (this._smoothScrollDuration === 0) return this.setScrollPositionNow(t);
          if (this._smoothScrolling) {
            t = {
              scrollLeft: typeof t.scrollLeft > "u" ? this._smoothScrolling.to.scrollLeft : t.scrollLeft,
              scrollTop: typeof t.scrollTop > "u" ? this._smoothScrolling.to.scrollTop : t.scrollTop
            };
            const n = this._state.withScrollPosition(t);
            if (this._smoothScrolling.to.scrollLeft === n.scrollLeft && this._smoothScrolling.to.scrollTop === n.scrollTop) return;
            let i;
            e ? i = new yYo(this._smoothScrolling.from, n, this._smoothScrolling.startTime, this._smoothScrolling.duration) : i = this._smoothScrolling.combine(this._state, n, this._smoothScrollDuration), this._smoothScrolling.dispose(), this._smoothScrolling = i;
          } else {
            const n = this._state.withScrollPosition(t);
            this._smoothScrolling = yYo.start(this._state, n, this._smoothScrollDuration);
          }
          this._smoothScrolling.animationFrameDisposable.value = this._scheduleAtNextAnimationFrame(() => {
            this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable.clear(), this._performSmoothScrolling());
          });
        }
        hasPendingScrollAnimation() {
          return !!this._smoothScrolling;
        }
        _performSmoothScrolling() {
          if (!this._smoothScrolling) return;
          const t = this._smoothScrolling.tick(),
            e = this._state.withScrollPosition(t);
          if (this._setState(e, !0), !!this._smoothScrolling) {
            if (t.isDone) {
              this._smoothScrolling.dispose(), this._smoothScrolling = null;
              return;
            }
            this._smoothScrolling.animationFrameDisposable.value = this._scheduleAtNextAnimationFrame(() => {
              this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable.clear(), this._performSmoothScrolling());
            });
          }
        }
        _setState(t, e) {
          const n = this._state;
          n.equals(t) || (this._options.stickyScrollHorizontal && ((this._options.stickyScrollHorizontal === "right" || typeof this._options.stickyScrollHorizontal == "function" && this._options.stickyScrollHorizontal() === "right") && t.scrollLeft + t.width >= t.scrollWidth && (t = t.withScrollPosition({
            scrollLeft: 1 / 0
          })), (this._options.stickyScrollHorizontal === "left" || typeof this._options.stickyScrollHorizontal == "function" && this._options.stickyScrollHorizontal() === "left") && t.scrollLeft <= 0 && (t = t.withScrollPosition({
            scrollLeft: -1 / 0
          }))), this._options.stickyScrollVertical && ((this._options.stickyScrollVertical === "down" || typeof this._options.stickyScrollVertical == "function" && this._options.stickyScrollVertical() === "down") && t.scrollTop + t.height >= t.scrollHeight && (t = t.withScrollPosition({
            scrollTop: 1 / 0
          })), (this._options.stickyScrollVertical === "up" || typeof this._options.stickyScrollVertical == "function" && this._options.stickyScrollVertical() === "up") && t.scrollTop <= 0 && (t = t.withScrollPosition({
            scrollTop: -1 / 0
          }))), this._state = t, this._onScroll.fire(this._state.createScrollEvent(n, e)));
        }
        getScrollHeight() {
          return this._state.scrollHeight;
        }
      }, bYo = class {
        constructor(t, e, n) {
          this.scrollLeft = t, this.scrollTop = e, this.isDone = n;
        }
      }, yYo = class Agu extends at {
        constructor(e, n, i, r) {
          super(), this.animationFrameDisposable = this._register(new ei()), this.from = e, this.to = n, this.duration = r, this.startTime = i, this._initAnimations();
        }
        _initAnimations() {
          this.scrollLeft = this._initAnimation(this.from.scrollLeft, this.to.scrollLeft, this.to.width), this.scrollTop = this._initAnimation(this.from.scrollTop, this.to.scrollTop, this.to.height);
        }
        _initAnimation(e, n, i) {
          if (Math.abs(e - n) > 2.5 * i) {
            let s, o;
            return e < n ? (s = e + .75 * i, o = n - .75 * i) : (s = e - .75 * i, o = n + .75 * i), ld1(_Yo(e, s), _Yo(o, n), .33);
          }
          return _Yo(e, n);
        }
        acceptScrollDimensions(e) {
          this.to = e.withScrollPosition(this.to), this._initAnimations();
        }
        tick() {
          return this._tick(Date.now());
        }
        _tick(e) {
          const n = (e - this.startTime) / this.duration;
          if (n < 1) {
            const i = this.scrollLeft(n),
              r = this.scrollTop(n);
            return new bYo(i, r, !1);
          }
          return new bYo(this.to.scrollLeft, this.to.scrollTop, !0);
        }
        combine(e, n, i) {
          return Agu.start(e, n, i);
        }
        static start(e, n, i) {
          i = i + 10;
          const r = Date.now() - 10;
          return new Agu(e, n, r, i);
        }
      };
    }
  }),
  wz,
  Gxr = L({
    "textModelDefaults.js"() {
      "use strict";

      E(), wz = {
        tabSize: 4,
        indentSize: 4,
        insertSpaces: !0,
        detectIndentation: !0,
        trimAutoWhitespace: !0,
        largeFileOptimizations: !0,
        bracketPairColorizationOptions: {
          enabled: !0,
          independentColorPoolPerBracketType: !1
        }
      };
    }
  });
function qxr(t, e) {
  if (typeof t != "object" || typeof e != "object" || !t || !e) return new Yai(e, t !== e);
  if (Array.isArray(t) || Array.isArray(e)) {
    const i = Array.isArray(t) && Array.isArray(e) && dm(t, e);
    return new Yai(e, !i);
  }
  let n = !1;
  for (const i in e) if (e.hasOwnProperty(i)) {
    const r = qxr(t[i], e[i]);
    r.didChange && (t[i] = r.newValue, n = !0);
  }
  return new Yai(t, n);
}
function bp(t, e) {
  return typeof t > "u" ? e : t === "false" ? !1 : !!t;
}
function H7t(t, e, n, i) {
  if (typeof t > "u") return e;
  let r = parseInt(t, 10);
  return isNaN(r) ? e : (r = Math.max(n, r), r = Math.min(i, r), r | 0);
}
function dd1(t, e, n, i) {
  if (typeof t > "u") return e;
  const r = h0e.float(t, e);
  return h0e.clamp(r, n, i);
}
function gP(t, e, n, i) {
  return typeof t != "string" ? e : i && t in i ? i[t] : n.indexOf(t) === -1 ? e : t;
}
function hd1(t) {
  switch (t) {
    case "none":
      return 0;
    case "keep":
      return 1;
    case "brackets":
      return 2;
    case "advanced":
      return 3;
    case "full":
      return 4;
  }
}
function pd1(t) {
  switch (t) {
    case "blink":
      return 1;
    case "smooth":
      return 2;
    case "phase":
      return 3;
    case "expand":
      return 4;
    case "solid":
      return 5;
    case "hidden":
      return 0;
  }
}
function md1(t) {
  switch (t) {
    case 1:
      return "line";
    case 2:
      return "block";
    case 3:
      return "underline";
    case 4:
      return "line-thin";
    case 5:
      return "block-outline";
    case 6:
      return "underline-thin";
  }
}
function deh(t) {
  switch (t) {
    case "line":
      return 1;
    case "block":
      return 2;
    case "underline":
      return 3;
    case "line-thin":
      return 4;
    case "block-outline":
      return 5;
    case "underline-thin":
      return 6;
  }
}
function fd1(t) {
  return t === "ctrlCmd" ? vr ? "metaKey" : "ctrlKey" : "altKey";
}
function zxr(t) {
  const e = t.get(103);
  return e === "editable" ? t.get(96) : e !== "on";
}
function heh(t, e) {
  if (typeof t != "string") return e;
  switch (t) {
    case "hidden":
      return oO.Hidden;
    case "visible":
      return oO.Visible;
    default:
      return oO.Auto;
  }
}
function f_n(t, e, n) {
  const i = n.indexOf(t);
  return i === -1 ? e : n[i];
}
function tc(t) {
  return t1t[t.id] = t, t;
}