function PoT() {
  return $P_ || ($P_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = n(u8s());
    function n(a) {
      return a && a.__esModule ? a : {
        default: a
      };
    }
    var i = {};
    function r(a, l) {
      if (l === void 0) throw new Error('Undefined keysym for key "' + a + '"');
      if (a in i) throw new Error('Duplicate entry for key "' + a + '"');
      i[a] = [l, l, l, l];
    }
    function s(a, l, c) {
      if (l === void 0) throw new Error('Undefined keysym for key "' + a + '"');
      if (c === void 0) throw new Error('Undefined keysym for key "' + a + '"');
      if (a in i) throw new Error('Duplicate entry for key "' + a + '"');
      i[a] = [l, l, c, l];
    }
    function o(a, l, c) {
      if (l === void 0) throw new Error('Undefined keysym for key "' + a + '"');
      if (c === void 0) throw new Error('Undefined keysym for key "' + a + '"');
      if (a in i) throw new Error('Duplicate entry for key "' + a + '"');
      i[a] = [l, l, l, c];
    }
    s("Alt", e.default.XK_Alt_L, e.default.XK_Alt_R), r("AltGraph", e.default.XK_ISO_Level3_Shift), r("CapsLock", e.default.XK_Caps_Lock), s("Control", e.default.XK_Control_L, e.default.XK_Control_R), s("Meta", e.default.XK_Super_L, e.default.XK_Super_R), r("NumLock", e.default.XK_Num_Lock), r("ScrollLock", e.default.XK_Scroll_Lock), s("Shift", e.default.XK_Shift_L, e.default.XK_Shift_R), o("Enter", e.default.XK_Return, e.default.XK_KP_Enter), r("Tab", e.default.XK_Tab), o(" ", e.default.XK_space, e.default.XK_KP_Space), o("ArrowDown", e.default.XK_Down, e.default.XK_KP_Down), o("ArrowLeft", e.default.XK_Left, e.default.XK_KP_Left), o("ArrowRight", e.default.XK_Right, e.default.XK_KP_Right), o("ArrowUp", e.default.XK_Up, e.default.XK_KP_Up), o("End", e.default.XK_End, e.default.XK_KP_End), o("Home", e.default.XK_Home, e.default.XK_KP_Home), o("PageDown", e.default.XK_Next, e.default.XK_KP_Next), o("PageUp", e.default.XK_Prior, e.default.XK_KP_Prior), r("Backspace", e.default.XK_BackSpace), o("Clear", e.default.XK_Clear, e.default.XK_KP_Begin), r("Copy", e.default.XF86XK_Copy), r("Cut", e.default.XF86XK_Cut), o("Delete", e.default.XK_Delete, e.default.XK_KP_Delete), o("Insert", e.default.XK_Insert, e.default.XK_KP_Insert), r("Paste", e.default.XF86XK_Paste), r("Redo", e.default.XK_Redo), r("Undo", e.default.XK_Undo), r("Cancel", e.default.XK_Cancel), r("ContextMenu", e.default.XK_Menu), r("Escape", e.default.XK_Escape), r("Execute", e.default.XK_Execute), r("Find", e.default.XK_Find), r("Help", e.default.XK_Help), r("Pause", e.default.XK_Pause), r("Select", e.default.XK_Select), r("ZoomIn", e.default.XF86XK_ZoomIn), r("ZoomOut", e.default.XF86XK_ZoomOut), r("BrightnessDown", e.default.XF86XK_MonBrightnessDown), r("BrightnessUp", e.default.XF86XK_MonBrightnessUp), r("Eject", e.default.XF86XK_Eject), r("LogOff", e.default.XF86XK_LogOff), r("Power", e.default.XF86XK_PowerOff), r("PowerOff", e.default.XF86XK_PowerDown), r("PrintScreen", e.default.XK_Print), r("Hibernate", e.default.XF86XK_Hibernate), r("Standby", e.default.XF86XK_Standby), r("WakeUp", e.default.XF86XK_WakeUp), r("AllCandidates", e.default.XK_MultipleCandidate), r("Alphanumeric", e.default.XK_Eisu_toggle), r("CodeInput", e.default.XK_Codeinput), r("Compose", e.default.XK_Multi_key), r("Convert", e.default.XK_Henkan), r("GroupFirst", e.default.XK_ISO_First_Group), r("GroupLast", e.default.XK_ISO_Last_Group), r("GroupNext", e.default.XK_ISO_Next_Group), r("GroupPrevious", e.default.XK_ISO_Prev_Group), r("NonConvert", e.default.XK_Muhenkan), r("PreviousCandidate", e.default.XK_PreviousCandidate), r("SingleCandidate", e.default.XK_SingleCandidate), r("HangulMode", e.default.XK_Hangul), r("HanjaMode", e.default.XK_Hangul_Hanja), r("JunjaMode", e.default.XK_Hangul_Jeonja), r("Eisu", e.default.XK_Eisu_toggle), r("Hankaku", e.default.XK_Hankaku), r("Hiragana", e.default.XK_Hiragana), r("HiraganaKatakana", e.default.XK_Hiragana_Katakana), r("KanaMode", e.default.XK_Kana_Shift), r("KanjiMode", e.default.XK_Kanji), r("Katakana", e.default.XK_Katakana), r("Romaji", e.default.XK_Romaji), r("Zenkaku", e.default.XK_Zenkaku), r("ZenkakuHankaku", e.default.XK_Zenkaku_Hankaku), r("F1", e.default.XK_F1), r("F2", e.default.XK_F2), r("F3", e.default.XK_F3), r("F4", e.default.XK_F4), r("F5", e.default.XK_F5), r("F6", e.default.XK_F6), r("F7", e.default.XK_F7), r("F8", e.default.XK_F8), r("F9", e.default.XK_F9), r("F10", e.default.XK_F10), r("F11", e.default.XK_F11), r("F12", e.default.XK_F12), r("F13", e.default.XK_F13), r("F14", e.default.XK_F14), r("F15", e.default.XK_F15), r("F16", e.default.XK_F16), r("F17", e.default.XK_F17), r("F18", e.default.XK_F18), r("F19", e.default.XK_F19), r("F20", e.default.XK_F20), r("F21", e.default.XK_F21), r("F22", e.default.XK_F22), r("F23", e.default.XK_F23), r("F24", e.default.XK_F24), r("F25", e.default.XK_F25), r("F26", e.default.XK_F26), r("F27", e.default.XK_F27), r("F28", e.default.XK_F28), r("F29", e.default.XK_F29), r("F30", e.default.XK_F30), r("F31", e.default.XK_F31), r("F32", e.default.XK_F32), r("F33", e.default.XK_F33), r("F34", e.default.XK_F34), r("F35", e.default.XK_F35), r("Close", e.default.XF86XK_Close), r("MailForward", e.default.XF86XK_MailForward), r("MailReply", e.default.XF86XK_Reply), r("MailSend", e.default.XF86XK_Send), r("MediaFastForward", e.default.XF86XK_AudioForward), r("MediaPause", e.default.XF86XK_AudioPause), r("MediaPlay", e.default.XF86XK_AudioPlay), r("MediaRecord", e.default.XF86XK_AudioRecord), r("MediaRewind", e.default.XF86XK_AudioRewind), r("MediaStop", e.default.XF86XK_AudioStop), r("MediaTrackNext", e.default.XF86XK_AudioNext), r("MediaTrackPrevious", e.default.XF86XK_AudioPrev), r("New", e.default.XF86XK_New), r("Open", e.default.XF86XK_Open), r("Print", e.default.XK_Print), r("Save", e.default.XF86XK_Save), r("SpellCheck", e.default.XF86XK_Spell), r("AudioVolumeDown", e.default.XF86XK_AudioLowerVolume), r("AudioVolumeUp", e.default.XF86XK_AudioRaiseVolume), r("AudioVolumeMute", e.default.XF86XK_AudioMute), r("MicrophoneVolumeMute", e.default.XF86XK_AudioMicMute), r("LaunchApplication1", e.default.XF86XK_MyComputer), r("LaunchApplication2", e.default.XF86XK_Calculator), r("LaunchCalendar", e.default.XF86XK_Calendar), r("LaunchMail", e.default.XF86XK_Mail), r("LaunchMediaPlayer", e.default.XF86XK_AudioMedia), r("LaunchMusicPlayer", e.default.XF86XK_Music), r("LaunchPhone", e.default.XF86XK_Phone), r("LaunchScreenSaver", e.default.XF86XK_ScreenSaver), r("LaunchSpreadsheet", e.default.XF86XK_Excel), r("LaunchWebBrowser", e.default.XF86XK_WWW), r("LaunchWebCam", e.default.XF86XK_WebCam), r("LaunchWordProcessor", e.default.XF86XK_Word), r("BrowserBack", e.default.XF86XK_Back), r("BrowserFavorites", e.default.XF86XK_Favorites), r("BrowserForward", e.default.XF86XK_Forward), r("BrowserHome", e.default.XF86XK_HomePage), r("BrowserRefresh", e.default.XF86XK_Refresh), r("BrowserSearch", e.default.XF86XK_Search), r("BrowserStop", e.default.XF86XK_Stop), r("Dimmer", e.default.XF86XK_BrightnessAdjust), r("MediaAudioTrack", e.default.XF86XK_AudioCycleTrack), r("RandomToggle", e.default.XF86XK_AudioRandomPlay), r("SplitScreenToggle", e.default.XF86XK_SplitScreen), r("Subtitle", e.default.XF86XK_Subtitle), r("VideoModeNext", e.default.XF86XK_Next_VMode), o("=", e.default.XK_equal, e.default.XK_KP_Equal), o("+", e.default.XK_plus, e.default.XK_KP_Add), o("-", e.default.XK_minus, e.default.XK_KP_Subtract), o("*", e.default.XK_asterisk, e.default.XK_KP_Multiply), o("/", e.default.XK_slash, e.default.XK_KP_Divide), o(".", e.default.XK_period, e.default.XK_KP_Decimal), o(",", e.default.XK_comma, e.default.XK_KP_Separator), o("0", e.default.XK_0, e.default.XK_KP_0), o("1", e.default.XK_1, e.default.XK_KP_1), o("2", e.default.XK_2, e.default.XK_KP_2), o("3", e.default.XK_3, e.default.XK_KP_3), o("4", e.default.XK_4, e.default.XK_KP_4), o("5", e.default.XK_5, e.default.XK_KP_5), o("6", e.default.XK_6, e.default.XK_KP_6), o("7", e.default.XK_7, e.default.XK_KP_7), o("8", e.default.XK_8, e.default.XK_KP_8), o("9", e.default.XK_9, e.default.XK_KP_9), t.default = i;
  })(gEc)), gEc;
}
function MoT() {
  if (HP_) return Knn;
  HP_ = 1;
  function t(p) {
    "@babel/helpers - typeof";

    return t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (f) {
      return typeof f;
    } : function (f) {
      return f && typeof Symbol == "function" && f.constructor === Symbol && f !== Symbol.prototype ? "symbol" : typeof f;
    }, t(p);
  }
  Object.defineProperty(Knn, "__esModule", {
    value: !0
  }), Knn.getKey = d, Knn.getKeycode = u, Knn.getKeysym = h;
  var e = c(u8s()),
    n = c(xoT()),
    i = c(AoT()),
    r = c(RoT()),
    s = c(PoT()),
    o = l(l8s());
  function a(p) {
    if (typeof WeakMap != "function") return null;
    var f = new WeakMap(),
      g = new WeakMap();
    return (a = function (_) {
      return _ ? g : f;
    })(p);
  }
  function l(p, f) {
    if (p && p.__esModule) return p;
    if (p === null || t(p) != "object" && typeof p != "function") return {
      default: p
    };
    var g = a(f);
    if (g && g.has(p)) return g.get(p);
    var _ = {
        __proto__: null
      },
      b = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var y in p) if (y !== "default" && {}.hasOwnProperty.call(p, y)) {
      var S = b ? Object.getOwnPropertyDescriptor(p, y) : null;
      S && (S.get || S.set) ? Object.defineProperty(_, y, S) : _[y] = p[y];
    }
    return _.default = p, g && g.set(p, _), _;
  }
  function c(p) {
    return p && p.__esModule ? p : {
      default: p
    };
  }
  function u(p) {
    if (p.code) {
      switch (p.code) {
        case "OSLeft":
          return "MetaLeft";
        case "OSRight":
          return "MetaRight";
      }
      return p.code;
    }
    if (p.keyCode in i.default) {
      var f = i.default[p.keyCode];
      if (o.isMac() && f === "ContextMenu" && (f = "MetaRight"), p.location === 2) switch (f) {
        case "ShiftLeft":
          return "ShiftRight";
        case "ControlLeft":
          return "ControlRight";
        case "AltLeft":
          return "AltRight";
      }
      if (p.location === 3) switch (f) {
        case "Delete":
          return "NumpadDecimal";
        case "Insert":
          return "Numpad0";
        case "End":
          return "Numpad1";
        case "ArrowDown":
          return "Numpad2";
        case "PageDown":
          return "Numpad3";
        case "ArrowLeft":
          return "Numpad4";
        case "ArrowRight":
          return "Numpad6";
        case "Home":
          return "Numpad7";
        case "ArrowUp":
          return "Numpad8";
        case "PageUp":
          return "Numpad9";
        case "Enter":
          return "NumpadEnter";
      }
      return f;
    }
    return "Unidentified";
  }
  function d(p) {
    if (p.key !== void 0 && p.key !== "Unidentified") {
      switch (p.key) {
        case "OS":
          return "Meta";
        case "LaunchMyComputer":
          return "LaunchApplication1";
        case "LaunchCalculator":
          return "LaunchApplication2";
      }
      switch (p.key) {
        case "UIKeyInputUpArrow":
          return "ArrowUp";
        case "UIKeyInputDownArrow":
          return "ArrowDown";
        case "UIKeyInputLeftArrow":
          return "ArrowLeft";
        case "UIKeyInputRightArrow":
          return "ArrowRight";
        case "UIKeyInputEscape":
          return "Escape";
      }
      return p.key === "\0" && p.code === "NumpadDecimal" ? "Delete" : p.key;
    }
    var f = u(p);
    return f in r.default ? r.default[f] : p.charCode ? String.fromCharCode(p.charCode) : "Unidentified";
  }
  function h(p) {
    var f = d(p);
    if (f === "Unidentified") return null;
    if (f in s.default) {
      var g = p.location;
      if (f === "Meta" && g === 0 && (g = 2), f === "Clear" && g === 3) {
        var _ = u(p);
        _ === "NumLock" && (g = 0);
      }
      if ((g === void 0 || g > 3) && (g = 0), f === "Meta") {
        var b = u(p);
        if (b === "AltLeft") return e.default.XK_Meta_L;
        if (b === "AltRight") return e.default.XK_Meta_R;
      }
      if (f === "Clear") {
        var y = u(p);
        if (y === "NumLock") return e.default.XK_Num_Lock;
      }
      if (o.isWindows()) switch (f) {
        case "Zenkaku":
        case "Hankaku":
          return e.default.XK_Zenkaku_Hankaku;
        case "Romaji":
        case "KanaMode":
          return e.default.XK_Romaji;
      }
      return s.default[f][g];
    }
    if (f.length !== 1) return null;
    var S = f.charCodeAt();
    return S ? n.default.lookup(S) : null;
  }
  return Knn;
}
function DoT() {
  return WP_ || (WP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = l(jMt()),
      n = aP_(),
      i = l(MoT()),
      r = o(u8s()),
      s = l(l8s());
    function o(g) {
      return g && g.__esModule ? g : {
        default: g
      };
    }
    function a(g) {
      if (typeof WeakMap != "function") return null;
      var _ = new WeakMap(),
        b = new WeakMap();
      return (a = function (y) {
        return y ? b : _;
      })(g);
    }
    function l(g, _) {
      if (g && g.__esModule) return g;
      if (g === null || c(g) != "object" && typeof g != "function") return {
        default: g
      };
      var b = a(_);
      if (b && b.has(g)) return b.get(g);
      var y = {
          __proto__: null
        },
        S = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var k in g) if (k !== "default" && {}.hasOwnProperty.call(g, k)) {
        var w = S ? Object.getOwnPropertyDescriptor(g, k) : null;
        w && (w.get || w.set) ? Object.defineProperty(y, k, w) : y[k] = g[k];
      }
      return y.default = g, b && b.set(g, y), y;
    }
    function c(g) {
      "@babel/helpers - typeof";

      return c = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (_) {
        return typeof _;
      } : function (_) {
        return _ && typeof Symbol == "function" && _.constructor === Symbol && _ !== Symbol.prototype ? "symbol" : typeof _;
      }, c(g);
    }
    function u(g, _) {
      if (!(g instanceof _)) throw new TypeError("Cannot call a class as a function");
    }
    function d(g, _) {
      for (var b = 0; b < _.length; b++) {
        var y = _[b];
        y.enumerable = y.enumerable || !1, y.configurable = !0, "value" in y && (y.writable = !0), Object.defineProperty(g, p(y.key), y);
      }
    }
    function h(g, _, b) {
      return _ && d(g.prototype, _), Object.defineProperty(g, "prototype", {
        writable: !1
      }), g;
    }
    function p(g) {
      var _ = f(g, "string");
      return c(_) == "symbol" ? _ : _ + "";
    }
    function f(g, _) {
      if (c(g) != "object" || !g) return g;
      var b = g[Symbol.toPrimitive];
      if (b !== void 0) {
        var y = b.call(g, _);
        if (c(y) != "object") return y;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(g);
    }
    t.default = (function () {
      function g(_) {
        u(this, g), this._target = _ || null, this._keyDownList = {}, this._altGrArmed = !1, this._eventHandlers = {
          keyup: this._handleKeyUp.bind(this),
          keydown: this._handleKeyDown.bind(this),
          blur: this._allKeysUp.bind(this)
        }, this.onkeyevent = function () {};
      }
      return h(g, [{
        key: "_sendKeyEvent",
        value: function (_, b, y) {
          var S = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null,
            k = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : null;
          if (y) this._keyDownList[b] = _;else {
            if (!(b in this._keyDownList)) return;
            delete this._keyDownList[b];
          }
          e.Debug("onkeyevent " + (y ? "down" : "up") + ", keysym: " + _, ", code: " + b + ", numlock: " + S + ", capslock: " + k), this.onkeyevent(_, b, y, S, k);
        }
      }, {
        key: "_getKeyCode",
        value: function (_) {
          var b = i.getKeycode(_);
          if (b !== "Unidentified") return b;
          if (_.keyCode && _.keyCode !== 229) return "Platform" + _.keyCode;
          if (_.keyIdentifier) {
            if (_.keyIdentifier.substr(0, 2) !== "U+") return _.keyIdentifier;
            var y = parseInt(_.keyIdentifier.substr(2), 16),
              S = String.fromCharCode(y).toUpperCase();
            return "Platform" + S.charCodeAt();
          }
          return "Unidentified";
        }
      }, {
        key: "_handleKeyDown",
        value: function (_) {
          var b = this._getKeyCode(_),
            y = i.getKeysym(_),
            S = _.getModifierState("NumLock"),
            k = _.getModifierState("CapsLock");
          if ((s.isMac() || s.isIOS()) && (S = null), this._altGrArmed && (this._altGrArmed = !1, clearTimeout(this._altGrTimeout), b === "AltRight" && _.timeStamp - this._altGrCtrlTime < 50 ? y = r.default.XK_ISO_Level3_Shift : this._sendKeyEvent(r.default.XK_Control_L, "ControlLeft", !0, S, k)), b === "Unidentified") {
            y && (this._sendKeyEvent(y, b, !0, S, k), this._sendKeyEvent(y, b, !1, S, k)), (0, n.stopEvent)(_);
            return;
          }
          if (s.isMac() || s.isIOS()) switch (y) {
            case r.default.XK_Super_L:
              y = r.default.XK_Alt_L;
              break;
            case r.default.XK_Super_R:
              y = r.default.XK_Super_L;
              break;
            case r.default.XK_Alt_L:
              y = r.default.XK_Mode_switch;
              break;
            case r.default.XK_Alt_R:
              y = r.default.XK_ISO_Level3_Shift;
              break;
          }
          if (b in this._keyDownList && (y = this._keyDownList[b]), (s.isMac() || s.isIOS()) && _.metaKey && b !== "MetaLeft" && b !== "MetaRight") {
            this._sendKeyEvent(y, b, !0, S, k), this._sendKeyEvent(y, b, !1, S, k), (0, n.stopEvent)(_);
            return;
          }
          if ((s.isMac() || s.isIOS()) && b === "CapsLock") {
            this._sendKeyEvent(r.default.XK_Caps_Lock, "CapsLock", !0, S, k), this._sendKeyEvent(r.default.XK_Caps_Lock, "CapsLock", !1, S, k), (0, n.stopEvent)(_);
            return;
          }
          var w = [r.default.XK_Zenkaku_Hankaku, r.default.XK_Eisu_toggle, r.default.XK_Katakana, r.default.XK_Hiragana, r.default.XK_Romaji];
          if (s.isWindows() && w.includes(y)) {
            this._sendKeyEvent(y, b, !0, S, k), this._sendKeyEvent(y, b, !1, S, k), (0, n.stopEvent)(_);
            return;
          }
          if ((0, n.stopEvent)(_), b === "ControlLeft" && s.isWindows() && !("ControlLeft" in this._keyDownList)) {
            this._altGrArmed = !0, this._altGrTimeout = setTimeout(this._handleAltGrTimeout.bind(this), 100), this._altGrCtrlTime = _.timeStamp;
            return;
          }
          this._sendKeyEvent(y, b, !0, S, k);
        }
      }, {
        key: "_handleKeyUp",
        value: function (_) {
          (0, n.stopEvent)(_);
          var b = this._getKeyCode(_);
          if (this._altGrArmed && (this._altGrArmed = !1, clearTimeout(this._altGrTimeout), this._sendKeyEvent(r.default.XK_Control_L, "ControlLeft", !0)), (s.isMac() || s.isIOS()) && b === "CapsLock") {
            this._sendKeyEvent(r.default.XK_Caps_Lock, "CapsLock", !0), this._sendKeyEvent(r.default.XK_Caps_Lock, "CapsLock", !1);
            return;
          }
          this._sendKeyEvent(this._keyDownList[b], b, !1), s.isWindows() && (b === "ShiftLeft" || b === "ShiftRight") && ("ShiftRight" in this._keyDownList && this._sendKeyEvent(this._keyDownList.ShiftRight, "ShiftRight", !1), "ShiftLeft" in this._keyDownList && this._sendKeyEvent(this._keyDownList.ShiftLeft, "ShiftLeft", !1));
        }
      }, {
        key: "_handleAltGrTimeout",
        value: function () {
          this._altGrArmed = !1, clearTimeout(this._altGrTimeout), this._sendKeyEvent(r.default.XK_Control_L, "ControlLeft", !0);
        }
      }, {
        key: "_allKeysUp",
        value: function () {
          e.Debug(">> Keyboard.allKeysUp");
          for (var _ in this._keyDownList) this._sendKeyEvent(this._keyDownList[_], _, !1);
          e.Debug("<< Keyboard.allKeysUp");
        }
      }, {
        key: "grab",
        value: function () {
          this._target.addEventListener("keydown", this._eventHandlers.keydown), this._target.addEventListener("keyup", this._eventHandlers.keyup), window.addEventListener("blur", this._eventHandlers.blur);
        }
      }, {
        key: "ungrab",
        value: function () {
          this._target.removeEventListener("keydown", this._eventHandlers.keydown), this._target.removeEventListener("keyup", this._eventHandlers.keyup), window.removeEventListener("blur", this._eventHandlers.blur), this._allKeysUp();
        }
      }]);
    })();
  })(dEc)), dEc;
}
function NoT() {
  return GP_ || (GP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    function e(T) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (I) {
        return typeof I;
      } : function (I) {
        return I && typeof Symbol == "function" && I.constructor === Symbol && I !== Symbol.prototype ? "symbol" : typeof I;
      }, e(T);
    }
    function n(T, I) {
      if (!(T instanceof I)) throw new TypeError("Cannot call a class as a function");
    }
    function i(T, I) {
      for (var A = 0; A < I.length; A++) {
        var P = I[A];
        P.enumerable = P.enumerable || !1, P.configurable = !0, "value" in P && (P.writable = !0), Object.defineProperty(T, s(P.key), P);
      }
    }
    function r(T, I, A) {
      return I && i(T.prototype, I), Object.defineProperty(T, "prototype", {
        writable: !1
      }), T;
    }
    function s(T) {
      var I = o(T, "string");
      return e(I) == "symbol" ? I : I + "";
    }
    function o(T, I) {
      if (e(T) != "object" || !T) return T;
      var A = T[Symbol.toPrimitive];
      if (A !== void 0) {
        var P = A.call(T, I);
        if (e(P) != "object") return P;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(T);
    }
    var a = 0,
      l = 1,
      c = 2,
      u = 4,
      d = 8,
      h = 16,
      p = 32,
      f = 64,
      g = 127,
      _ = 50,
      b = 90,
      y = 250,
      S = 1e3,
      k = 1e3,
      w = 50;
    t.default = (function () {
      function T() {
        n(this, T), this._target = null, this._state = g, this._tracked = [], this._ignored = [], this._waitingRelease = !1, this._releaseStart = 0, this._longpressTimeoutId = null, this._twoTouchTimeoutId = null, this._boundEventHandler = this._eventHandler.bind(this);
      }
      return r(T, [{
        key: "attach",
        value: function (I) {
          this.detach(), this._target = I, this._target.addEventListener("touchstart", this._boundEventHandler), this._target.addEventListener("touchmove", this._boundEventHandler), this._target.addEventListener("touchend", this._boundEventHandler), this._target.addEventListener("touchcancel", this._boundEventHandler);
        }
      }, {
        key: "detach",
        value: function () {
          this._target && (this._stopLongpressTimeout(), this._stopTwoTouchTimeout(), this._target.removeEventListener("touchstart", this._boundEventHandler), this._target.removeEventListener("touchmove", this._boundEventHandler), this._target.removeEventListener("touchend", this._boundEventHandler), this._target.removeEventListener("touchcancel", this._boundEventHandler), this._target = null);
        }
      }, {
        key: "_eventHandler",
        value: function (I) {
          var A;
          switch (I.stopPropagation(), I.preventDefault(), I.type) {
            case "touchstart":
              A = this._touchStart;
              break;
            case "touchmove":
              A = this._touchMove;
              break;
            case "touchend":
            case "touchcancel":
              A = this._touchEnd;
              break;
          }
          for (var P = 0; P < I.changedTouches.length; P++) {
            var M = I.changedTouches[P];
            A.call(this, M.identifier, M.clientX, M.clientY);
          }
        }
      }, {
        key: "_touchStart",
        value: function (I, A, P) {
          if (this._hasDetectedGesture() || this._state === a) {
            this._ignored.push(I);
            return;
          }
          if (this._tracked.length > 0 && Date.now() - this._tracked[0].started > y) {
            this._state = a, this._ignored.push(I);
            return;
          }
          if (this._waitingRelease) {
            this._state = a, this._ignored.push(I);
            return;
          }
          switch (this._tracked.push({
            id: I,
            started: Date.now(),
            active: !0,
            firstX: A,
            firstY: P,
            lastX: A,
            lastY: P,
            angle: 0
          }), this._tracked.length) {
            case 1:
              this._startLongpressTimeout();
              break;
            case 2:
              this._state &= -26, this._stopLongpressTimeout();
              break;
            case 3:
              this._state &= -99;
              break;
            default:
              this._state = a;
          }
        }
      }, {
        key: "_touchMove",
        value: function (I, A, P) {
          var M = this._tracked.find(function (H) {
            return H.id === I;
          });
          if (M !== void 0) {
            M.lastX = A, M.lastY = P;
            var N = A - M.firstX,
              O = P - M.firstY;
            if ((M.firstX !== M.lastX || M.firstY !== M.lastY) && (M.angle = Math.atan2(O, N) * 180 / Math.PI), !this._hasDetectedGesture()) {
              if (Math.hypot(N, O) < _) return;
              if (this._state &= -24, this._stopLongpressTimeout(), this._tracked.length !== 1 && (this._state &= -9), this._tracked.length !== 2 && (this._state &= -97), this._tracked.length === 2) {
                var U = this._tracked.find(function (H) {
                    return H.id !== I;
                  }),
                  j = Math.hypot(U.firstX - U.lastX, U.firstY - U.lastY);
                if (j > _) {
                  var $ = Math.abs(M.angle - U.angle);
                  $ = Math.abs(($ + 180) % 360 - 180), $ > b ? this._state &= -33 : this._state &= -65, this._isTwoTouchTimeoutRunning() && this._stopTwoTouchTimeout();
                } else this._isTwoTouchTimeoutRunning() || this._startTwoTouchTimeout();
              }
              if (!this._hasDetectedGesture()) return;
              this._pushEvent("gesturestart");
            }
            this._pushEvent("gesturemove");
          }
        }
      }, {
        key: "_touchEnd",
        value: function (I, A, P) {
          if (this._ignored.indexOf(I) !== -1) {
            this._ignored.splice(this._ignored.indexOf(I), 1), this._ignored.length === 0 && this._tracked.length === 0 && (this._state = g, this._waitingRelease = !1);
            return;
          }
          if (!this._hasDetectedGesture() && this._isTwoTouchTimeoutRunning() && (this._stopTwoTouchTimeout(), this._state = a), !this._hasDetectedGesture() && (this._state &= -105, this._state &= -17, this._stopLongpressTimeout(), !this._waitingRelease)) switch (this._releaseStart = Date.now(), this._waitingRelease = !0, this._tracked.length) {
            case 1:
              this._state &= -7;
              break;
            case 2:
              this._state &= -6;
              break;
          }
          if (this._waitingRelease) {
            Date.now() - this._releaseStart > y && (this._state = a), this._tracked.some(function (O) {
              return Date.now() - O.started > S;
            }) && (this._state = a);
            var M = this._tracked.find(function (O) {
              return O.id === I;
            });
            if (M.active = !1, this._hasDetectedGesture()) this._pushEvent("gesturestart");else if (this._state !== a) return;
          }
          this._hasDetectedGesture() && this._pushEvent("gestureend");
          for (var N = 0; N < this._tracked.length; N++) this._tracked[N].active && this._ignored.push(this._tracked[N].id);
          this._tracked = [], this._state = a, this._ignored.indexOf(I) !== -1 && this._ignored.splice(this._ignored.indexOf(I), 1), this._ignored.length === 0 && (this._state = g, this._waitingRelease = !1);
        }
      }, {
        key: "_hasDetectedGesture",
        value: function () {
          return !(this._state === a || this._state & this._state - 1 || this._state & (l | c | u) && this._tracked.some(function (I) {
            return I.active;
          }));
        }
      }, {
        key: "_startLongpressTimeout",
        value: function () {
          var I = this;
          this._stopLongpressTimeout(), this._longpressTimeoutId = setTimeout(function () {
            return I._longpressTimeout();
          }, k);
        }
      }, {
        key: "_stopLongpressTimeout",
        value: function () {
          clearTimeout(this._longpressTimeoutId), this._longpressTimeoutId = null;
        }
      }, {
        key: "_longpressTimeout",
        value: function () {
          if (this._hasDetectedGesture()) throw new Error("A longpress gesture failed, conflict with a different gesture");
          this._state = h, this._pushEvent("gesturestart");
        }
      }, {
        key: "_startTwoTouchTimeout",
        value: function () {
          var I = this;
          this._stopTwoTouchTimeout(), this._twoTouchTimeoutId = setTimeout(function () {
            return I._twoTouchTimeout();
          }, w);
        }
      }, {
        key: "_stopTwoTouchTimeout",
        value: function () {
          clearTimeout(this._twoTouchTimeoutId), this._twoTouchTimeoutId = null;
        }
      }, {
        key: "_isTwoTouchTimeoutRunning",
        value: function () {
          return this._twoTouchTimeoutId !== null;
        }
      }, {
        key: "_twoTouchTimeout",
        value: function () {
          if (this._tracked.length === 0) throw new Error("A pinch or two drag gesture failed, no tracked touches");
          var I = this._getAverageMovement(),
            A = Math.abs(I.x),
            P = Math.abs(I.y),
            M = this._getAverageDistance(),
            N = Math.abs(Math.hypot(M.first.x, M.first.y) - Math.hypot(M.last.x, M.last.y));
          P < N && A < N ? this._state = f : this._state = p, this._pushEvent("gesturestart"), this._pushEvent("gesturemove");
        }
      }, {
        key: "_pushEvent",
        value: function (I) {
          var A = {
              type: this._stateToGesture(this._state)
            },
            P = this._getPosition(),
            M = P.last;
          switch (I === "gesturestart" && (M = P.first), this._state) {
            case p:
            case f:
              M = P.first;
              break;
          }
          if (A.clientX = M.x, A.clientY = M.y, this._state === f) {
            var N = this._getAverageDistance();
            I === "gesturestart" ? (A.magnitudeX = N.first.x, A.magnitudeY = N.first.y) : (A.magnitudeX = N.last.x, A.magnitudeY = N.last.y);
          } else if (this._state === p) if (I === "gesturestart") A.magnitudeX = 0, A.magnitudeY = 0;else {
            var O = this._getAverageMovement();
            A.magnitudeX = O.x, A.magnitudeY = O.y;
          }
          var U = new CustomEvent(I, {
            detail: A
          });
          this._target.dispatchEvent(U);
        }
      }, {
        key: "_stateToGesture",
        value: function (I) {
          switch (I) {
            case l:
              return "onetap";
            case c:
              return "twotap";
            case u:
              return "threetap";
            case d:
              return "drag";
            case h:
              return "longpress";
            case p:
              return "twodrag";
            case f:
              return "pinch";
          }
          throw new Error("Unknown gesture state: " + I);
        }
      }, {
        key: "_getPosition",
        value: function () {
          if (this._tracked.length === 0) throw new Error("Failed to get gesture position, no tracked touches");
          for (var I = this._tracked.length, A = 0, P = 0, M = 0, N = 0, O = 0; O < this._tracked.length; O++) A += this._tracked[O].firstX, P += this._tracked[O].firstY, M += this._tracked[O].lastX, N += this._tracked[O].lastY;
          return {
            first: {
              x: A / I,
              y: P / I
            },
            last: {
              x: M / I,
              y: N / I
            }
          };
        }
      }, {
        key: "_getAverageMovement",
        value: function () {
          if (this._tracked.length === 0) throw new Error("Failed to get gesture movement, no tracked touches");
          var I, A;
          I = A = 0;
          for (var P = this._tracked.length, M = 0; M < this._tracked.length; M++) I += this._tracked[M].lastX - this._tracked[M].firstX, A += this._tracked[M].lastY - this._tracked[M].firstY;
          return {
            x: I / P,
            y: A / P
          };
        }
      }, {
        key: "_getAverageDistance",
        value: function () {
          if (this._tracked.length === 0) throw new Error("Failed to get gesture distance, no tracked touches");
          var I = this._tracked[0],
            A = this._tracked[this._tracked.length - 1],
            P = Math.abs(A.firstX - I.firstX),
            M = Math.abs(A.firstY - I.firstY),
            N = Math.abs(A.lastX - I.lastX),
            O = Math.abs(A.lastY - I.lastY);
          return {
            first: {
              x: P,
              y: M
            },
            last: {
              x: N,
              y: O
            }
          };
        }
      }]);
    })();
  })(vEc)), vEc;
}