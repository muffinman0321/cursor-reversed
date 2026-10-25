(function () {
  const t = [[1, 0, "None", 0, "unknown", 0, "VK_UNKNOWN", "", ""], [1, 1, "Hyper", 0, "", 0, "", "", ""], [1, 2, "Super", 0, "", 0, "", "", ""], [1, 3, "Fn", 0, "", 0, "", "", ""], [1, 4, "FnLock", 0, "", 0, "", "", ""], [1, 5, "Suspend", 0, "", 0, "", "", ""], [1, 6, "Resume", 0, "", 0, "", "", ""], [1, 7, "Turbo", 0, "", 0, "", "", ""], [1, 8, "Sleep", 0, "", 0, "VK_SLEEP", "", ""], [1, 9, "WakeUp", 0, "", 0, "", "", ""], [0, 10, "KeyA", 31, "A", 65, "VK_A", "", ""], [0, 11, "KeyB", 32, "B", 66, "VK_B", "", ""], [0, 12, "KeyC", 33, "C", 67, "VK_C", "", ""], [0, 13, "KeyD", 34, "D", 68, "VK_D", "", ""], [0, 14, "KeyE", 35, "E", 69, "VK_E", "", ""], [0, 15, "KeyF", 36, "F", 70, "VK_F", "", ""], [0, 16, "KeyG", 37, "G", 71, "VK_G", "", ""], [0, 17, "KeyH", 38, "H", 72, "VK_H", "", ""], [0, 18, "KeyI", 39, "I", 73, "VK_I", "", ""], [0, 19, "KeyJ", 40, "J", 74, "VK_J", "", ""], [0, 20, "KeyK", 41, "K", 75, "VK_K", "", ""], [0, 21, "KeyL", 42, "L", 76, "VK_L", "", ""], [0, 22, "KeyM", 43, "M", 77, "VK_M", "", ""], [0, 23, "KeyN", 44, "N", 78, "VK_N", "", ""], [0, 24, "KeyO", 45, "O", 79, "VK_O", "", ""], [0, 25, "KeyP", 46, "P", 80, "VK_P", "", ""], [0, 26, "KeyQ", 47, "Q", 81, "VK_Q", "", ""], [0, 27, "KeyR", 48, "R", 82, "VK_R", "", ""], [0, 28, "KeyS", 49, "S", 83, "VK_S", "", ""], [0, 29, "KeyT", 50, "T", 84, "VK_T", "", ""], [0, 30, "KeyU", 51, "U", 85, "VK_U", "", ""], [0, 31, "KeyV", 52, "V", 86, "VK_V", "", ""], [0, 32, "KeyW", 53, "W", 87, "VK_W", "", ""], [0, 33, "KeyX", 54, "X", 88, "VK_X", "", ""], [0, 34, "KeyY", 55, "Y", 89, "VK_Y", "", ""], [0, 35, "KeyZ", 56, "Z", 90, "VK_Z", "", ""], [0, 36, "Digit1", 22, "1", 49, "VK_1", "", ""], [0, 37, "Digit2", 23, "2", 50, "VK_2", "", ""], [0, 38, "Digit3", 24, "3", 51, "VK_3", "", ""], [0, 39, "Digit4", 25, "4", 52, "VK_4", "", ""], [0, 40, "Digit5", 26, "5", 53, "VK_5", "", ""], [0, 41, "Digit6", 27, "6", 54, "VK_6", "", ""], [0, 42, "Digit7", 28, "7", 55, "VK_7", "", ""], [0, 43, "Digit8", 29, "8", 56, "VK_8", "", ""], [0, 44, "Digit9", 30, "9", 57, "VK_9", "", ""], [0, 45, "Digit0", 21, "0", 48, "VK_0", "", ""], [1, 46, "Enter", 3, "Enter", 13, "VK_RETURN", "", ""], [1, 47, "Escape", 9, "Escape", 27, "VK_ESCAPE", "", ""], [1, 48, "Backspace", 1, "Backspace", 8, "VK_BACK", "", ""], [1, 49, "Tab", 2, "Tab", 9, "VK_TAB", "", ""], [1, 50, "Space", 10, "Space", 32, "VK_SPACE", "", ""], [0, 51, "Minus", 88, "-", 189, "VK_OEM_MINUS", "-", "OEM_MINUS"], [0, 52, "Equal", 86, "=", 187, "VK_OEM_PLUS", "=", "OEM_PLUS"], [0, 53, "BracketLeft", 92, "[", 219, "VK_OEM_4", "[", "OEM_4"], [0, 54, "BracketRight", 94, "]", 221, "VK_OEM_6", "]", "OEM_6"], [0, 55, "Backslash", 93, "\\", 220, "VK_OEM_5", "\\", "OEM_5"], [0, 56, "IntlHash", 0, "", 0, "", "", ""], [0, 57, "Semicolon", 85, ";", 186, "VK_OEM_1", ";", "OEM_1"], [0, 58, "Quote", 95, "'", 222, "VK_OEM_7", "'", "OEM_7"], [0, 59, "Backquote", 91, "`", 192, "VK_OEM_3", "`", "OEM_3"], [0, 60, "Comma", 87, ",", 188, "VK_OEM_COMMA", ",", "OEM_COMMA"], [0, 61, "Period", 89, ".", 190, "VK_OEM_PERIOD", ".", "OEM_PERIOD"], [0, 62, "Slash", 90, "/", 191, "VK_OEM_2", "/", "OEM_2"], [1, 63, "CapsLock", 8, "CapsLock", 20, "VK_CAPITAL", "", ""], [1, 64, "F1", 59, "F1", 112, "VK_F1", "", ""], [1, 65, "F2", 60, "F2", 113, "VK_F2", "", ""], [1, 66, "F3", 61, "F3", 114, "VK_F3", "", ""], [1, 67, "F4", 62, "F4", 115, "VK_F4", "", ""], [1, 68, "F5", 63, "F5", 116, "VK_F5", "", ""], [1, 69, "F6", 64, "F6", 117, "VK_F6", "", ""], [1, 70, "F7", 65, "F7", 118, "VK_F7", "", ""], [1, 71, "F8", 66, "F8", 119, "VK_F8", "", ""], [1, 72, "F9", 67, "F9", 120, "VK_F9", "", ""], [1, 73, "F10", 68, "F10", 121, "VK_F10", "", ""], [1, 74, "F11", 69, "F11", 122, "VK_F11", "", ""], [1, 75, "F12", 70, "F12", 123, "VK_F12", "", ""], [1, 76, "PrintScreen", 0, "", 0, "", "", ""], [1, 77, "ScrollLock", 84, "ScrollLock", 145, "VK_SCROLL", "", ""], [1, 78, "Pause", 7, "PauseBreak", 19, "VK_PAUSE", "", ""], [1, 79, "Insert", 19, "Insert", 45, "VK_INSERT", "", ""], [1, 80, "Home", 14, "Home", 36, "VK_HOME", "", ""], [1, 81, "PageUp", 11, "PageUp", 33, "VK_PRIOR", "", ""], [1, 82, "Delete", 20, "Delete", 46, "VK_DELETE", "", ""], [1, 83, "End", 13, "End", 35, "VK_END", "", ""], [1, 84, "PageDown", 12, "PageDown", 34, "VK_NEXT", "", ""], [1, 85, "ArrowRight", 17, "RightArrow", 39, "VK_RIGHT", "Right", ""], [1, 86, "ArrowLeft", 15, "LeftArrow", 37, "VK_LEFT", "Left", ""], [1, 87, "ArrowDown", 18, "DownArrow", 40, "VK_DOWN", "Down", ""], [1, 88, "ArrowUp", 16, "UpArrow", 38, "VK_UP", "Up", ""], [1, 89, "NumLock", 83, "NumLock", 144, "VK_NUMLOCK", "", ""], [1, 90, "NumpadDivide", 113, "NumPad_Divide", 111, "VK_DIVIDE", "", ""], [1, 91, "NumpadMultiply", 108, "NumPad_Multiply", 106, "VK_MULTIPLY", "", ""], [1, 92, "NumpadSubtract", 111, "NumPad_Subtract", 109, "VK_SUBTRACT", "", ""], [1, 93, "NumpadAdd", 109, "NumPad_Add", 107, "VK_ADD", "", ""], [1, 94, "NumpadEnter", 3, "", 0, "", "", ""], [1, 95, "Numpad1", 99, "NumPad1", 97, "VK_NUMPAD1", "", ""], [1, 96, "Numpad2", 100, "NumPad2", 98, "VK_NUMPAD2", "", ""], [1, 97, "Numpad3", 101, "NumPad3", 99, "VK_NUMPAD3", "", ""], [1, 98, "Numpad4", 102, "NumPad4", 100, "VK_NUMPAD4", "", ""], [1, 99, "Numpad5", 103, "NumPad5", 101, "VK_NUMPAD5", "", ""], [1, 100, "Numpad6", 104, "NumPad6", 102, "VK_NUMPAD6", "", ""], [1, 101, "Numpad7", 105, "NumPad7", 103, "VK_NUMPAD7", "", ""], [1, 102, "Numpad8", 106, "NumPad8", 104, "VK_NUMPAD8", "", ""], [1, 103, "Numpad9", 107, "NumPad9", 105, "VK_NUMPAD9", "", ""], [1, 104, "Numpad0", 98, "NumPad0", 96, "VK_NUMPAD0", "", ""], [1, 105, "NumpadDecimal", 112, "NumPad_Decimal", 110, "VK_DECIMAL", "", ""], [0, 106, "IntlBackslash", 97, "OEM_102", 226, "VK_OEM_102", "", ""], [1, 107, "ContextMenu", 58, "ContextMenu", 93, "", "", ""], [1, 108, "Power", 0, "", 0, "", "", ""], [1, 109, "NumpadEqual", 0, "", 0, "", "", ""], [1, 110, "F13", 71, "F13", 124, "VK_F13", "", ""], [1, 111, "F14", 72, "F14", 125, "VK_F14", "", ""], [1, 112, "F15", 73, "F15", 126, "VK_F15", "", ""], [1, 113, "F16", 74, "F16", 127, "VK_F16", "", ""], [1, 114, "F17", 75, "F17", 128, "VK_F17", "", ""], [1, 115, "F18", 76, "F18", 129, "VK_F18", "", ""], [1, 116, "F19", 77, "F19", 130, "VK_F19", "", ""], [1, 117, "F20", 78, "F20", 131, "VK_F20", "", ""], [1, 118, "F21", 79, "F21", 132, "VK_F21", "", ""], [1, 119, "F22", 80, "F22", 133, "VK_F22", "", ""], [1, 120, "F23", 81, "F23", 134, "VK_F23", "", ""], [1, 121, "F24", 82, "F24", 135, "VK_F24", "", ""], [1, 122, "Open", 0, "", 0, "", "", ""], [1, 123, "Help", 0, "", 0, "", "", ""], [1, 124, "Select", 0, "", 0, "", "", ""], [1, 125, "Again", 0, "", 0, "", "", ""], [1, 126, "Undo", 0, "", 0, "", "", ""], [1, 127, "Cut", 0, "", 0, "", "", ""], [1, 128, "Copy", 0, "", 0, "", "", ""], [1, 129, "Paste", 0, "", 0, "", "", ""], [1, 130, "Find", 0, "", 0, "", "", ""], [1, 131, "AudioVolumeMute", 117, "AudioVolumeMute", 173, "VK_VOLUME_MUTE", "", ""], [1, 132, "AudioVolumeUp", 118, "AudioVolumeUp", 175, "VK_VOLUME_UP", "", ""], [1, 133, "AudioVolumeDown", 119, "AudioVolumeDown", 174, "VK_VOLUME_DOWN", "", ""], [1, 134, "NumpadComma", 110, "NumPad_Separator", 108, "VK_SEPARATOR", "", ""], [0, 135, "IntlRo", 115, "ABNT_C1", 193, "VK_ABNT_C1", "", ""], [1, 136, "KanaMode", 0, "", 0, "", "", ""], [0, 137, "IntlYen", 0, "", 0, "", "", ""], [1, 138, "Convert", 0, "", 0, "", "", ""], [1, 139, "NonConvert", 0, "", 0, "", "", ""], [1, 140, "Lang1", 0, "", 0, "", "", ""], [1, 141, "Lang2", 0, "", 0, "", "", ""], [1, 142, "Lang3", 0, "", 0, "", "", ""], [1, 143, "Lang4", 0, "", 0, "", "", ""], [1, 144, "Lang5", 0, "", 0, "", "", ""], [1, 145, "Abort", 0, "", 0, "", "", ""], [1, 146, "Props", 0, "", 0, "", "", ""], [1, 147, "NumpadParenLeft", 0, "", 0, "", "", ""], [1, 148, "NumpadParenRight", 0, "", 0, "", "", ""], [1, 149, "NumpadBackspace", 0, "", 0, "", "", ""], [1, 150, "NumpadMemoryStore", 0, "", 0, "", "", ""], [1, 151, "NumpadMemoryRecall", 0, "", 0, "", "", ""], [1, 152, "NumpadMemoryClear", 0, "", 0, "", "", ""], [1, 153, "NumpadMemoryAdd", 0, "", 0, "", "", ""], [1, 154, "NumpadMemorySubtract", 0, "", 0, "", "", ""], [1, 155, "NumpadClear", 131, "Clear", 12, "VK_CLEAR", "", ""], [1, 156, "NumpadClearEntry", 0, "", 0, "", "", ""], [1, 0, "", 5, "Ctrl", 17, "VK_CONTROL", "", ""], [1, 0, "", 4, "Shift", 16, "VK_SHIFT", "", ""], [1, 0, "", 6, "Alt", 18, "VK_MENU", "", ""], [1, 0, "", 57, "Meta", 91, "VK_COMMAND", "", ""], [1, 157, "ControlLeft", 5, "", 0, "VK_LCONTROL", "", ""], [1, 158, "ShiftLeft", 4, "", 0, "VK_LSHIFT", "", ""], [1, 159, "AltLeft", 6, "", 0, "VK_LMENU", "", ""], [1, 160, "MetaLeft", 57, "", 0, "VK_LWIN", "", ""], [1, 161, "ControlRight", 5, "", 0, "VK_RCONTROL", "", ""], [1, 162, "ShiftRight", 4, "", 0, "VK_RSHIFT", "", ""], [1, 163, "AltRight", 6, "", 0, "VK_RMENU", "", ""], [1, 164, "MetaRight", 57, "", 0, "VK_RWIN", "", ""], [1, 165, "BrightnessUp", 0, "", 0, "", "", ""], [1, 166, "BrightnessDown", 0, "", 0, "", "", ""], [1, 167, "MediaPlay", 0, "", 0, "", "", ""], [1, 168, "MediaRecord", 0, "", 0, "", "", ""], [1, 169, "MediaFastForward", 0, "", 0, "", "", ""], [1, 170, "MediaRewind", 0, "", 0, "", "", ""], [1, 171, "MediaTrackNext", 124, "MediaTrackNext", 176, "VK_MEDIA_NEXT_TRACK", "", ""], [1, 172, "MediaTrackPrevious", 125, "MediaTrackPrevious", 177, "VK_MEDIA_PREV_TRACK", "", ""], [1, 173, "MediaStop", 126, "MediaStop", 178, "VK_MEDIA_STOP", "", ""], [1, 174, "Eject", 0, "", 0, "", "", ""], [1, 175, "MediaPlayPause", 127, "MediaPlayPause", 179, "VK_MEDIA_PLAY_PAUSE", "", ""], [1, 176, "MediaSelect", 128, "LaunchMediaPlayer", 181, "VK_MEDIA_LAUNCH_MEDIA_SELECT", "", ""], [1, 177, "LaunchMail", 129, "LaunchMail", 180, "VK_MEDIA_LAUNCH_MAIL", "", ""], [1, 178, "LaunchApp2", 130, "LaunchApp2", 183, "VK_MEDIA_LAUNCH_APP2", "", ""], [1, 179, "LaunchApp1", 0, "", 0, "VK_MEDIA_LAUNCH_APP1", "", ""], [1, 180, "SelectTask", 0, "", 0, "", "", ""], [1, 181, "LaunchScreenSaver", 0, "", 0, "", "", ""], [1, 182, "BrowserSearch", 120, "BrowserSearch", 170, "VK_BROWSER_SEARCH", "", ""], [1, 183, "BrowserHome", 121, "BrowserHome", 172, "VK_BROWSER_HOME", "", ""], [1, 184, "BrowserBack", 122, "BrowserBack", 166, "VK_BROWSER_BACK", "", ""], [1, 185, "BrowserForward", 123, "BrowserForward", 167, "VK_BROWSER_FORWARD", "", ""], [1, 186, "BrowserStop", 0, "", 0, "VK_BROWSER_STOP", "", ""], [1, 187, "BrowserRefresh", 0, "", 0, "VK_BROWSER_REFRESH", "", ""], [1, 188, "BrowserFavorites", 0, "", 0, "VK_BROWSER_FAVORITES", "", ""], [1, 189, "ZoomToggle", 0, "", 0, "", "", ""], [1, 190, "MailReply", 0, "", 0, "", "", ""], [1, 191, "MailForward", 0, "", 0, "", "", ""], [1, 192, "MailSend", 0, "", 0, "", "", ""], [1, 0, "", 114, "KeyInComposition", 229, "", "", ""], [1, 0, "", 116, "ABNT_C2", 194, "VK_ABNT_C2", "", ""], [1, 0, "", 96, "OEM_8", 223, "VK_OEM_8", "", ""], [1, 0, "", 0, "", 0, "VK_KANA", "", ""], [1, 0, "", 0, "", 0, "VK_HANGUL", "", ""], [1, 0, "", 0, "", 0, "VK_JUNJA", "", ""], [1, 0, "", 0, "", 0, "VK_FINAL", "", ""], [1, 0, "", 0, "", 0, "VK_HANJA", "", ""], [1, 0, "", 0, "", 0, "VK_KANJI", "", ""], [1, 0, "", 0, "", 0, "VK_CONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_NONCONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_ACCEPT", "", ""], [1, 0, "", 0, "", 0, "VK_MODECHANGE", "", ""], [1, 0, "", 0, "", 0, "VK_SELECT", "", ""], [1, 0, "", 0, "", 0, "VK_PRINT", "", ""], [1, 0, "", 0, "", 0, "VK_EXECUTE", "", ""], [1, 0, "", 0, "", 0, "VK_SNAPSHOT", "", ""], [1, 0, "", 0, "", 0, "VK_HELP", "", ""], [1, 0, "", 0, "", 0, "VK_APPS", "", ""], [1, 0, "", 0, "", 0, "VK_PROCESSKEY", "", ""], [1, 0, "", 0, "", 0, "VK_PACKET", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_SBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_DBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_ATTN", "", ""], [1, 0, "", 0, "", 0, "VK_CRSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EXSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EREOF", "", ""], [1, 0, "", 0, "", 0, "VK_PLAY", "", ""], [1, 0, "", 0, "", 0, "VK_ZOOM", "", ""], [1, 0, "", 0, "", 0, "VK_NONAME", "", ""], [1, 0, "", 0, "", 0, "VK_PA1", "", ""], [1, 0, "", 0, "", 0, "VK_OEM_CLEAR", "", ""]],
    i = [],
    s = [];
  for (const n of t) {
    const [r, o, a, c, h, d, u, f, p] = n;
    if (s[o] || (s[o] = !0, lf[o] = a, cf[a] = o, hf[a.toLowerCase()] = o, r && (oc[o] = c, c !== 0 && c !== 3 && c !== 5 && c !== 4 && c !== 6 && c !== 57 && (Zr[c] = o))), !i[c]) {
      if (i[c] = !0, !h) throw new Error(`String representation missing for key code ${c} around scan code ${a}`);
      Tn.define(c, h), jr.define(c, f || h), Xr.define(c, p || f || h);
    }
    d && (rc[d] = c), u && (af[u] = c);
  }
  Zr[3] = 46;
})();
var An;
(e => {
  function t(a) {
    return Tn.keyCodeToStr(a);
  }
  e.toString = t;
  function i(a) {
    return Tn.strToKeyCode(a);
  }
  e.fromString = i;
  function s(a) {
    return jr.keyCodeToStr(a);
  }
  e.toUserSettingsUS = s;
  function n(a) {
    return Xr.keyCodeToStr(a);
  }
  e.toUserSettingsGeneral = n;
  function r(a) {
    return jr.strToKeyCode(a) || Xr.strToKeyCode(a);
  }
  e.fromUserSettings = r;
  function o(a) {
    if (a >= 98 && a <= 113) return null;
    switch (a) {
      case 16:
        return "Up";
      case 18:
        return "Down";
      case 15:
        return "Left";
      case 17:
        return "Right";
    }
    return Tn.keyCodeToStr(a);
  }
  e.toElectronAccelerator = o;
})(An || (An = {}));
var rv = 2091,
  ov = 2096,
  df = class Mu {
    constructor(t, i, s, n, r) {
      this.ctrlKey = t, this.shiftKey = i, this.altKey = s, this.metaKey = n, this.keyCode = r;
    }
    equals(t) {
      return t instanceof Mu && this.ctrlKey === t.ctrlKey && this.shiftKey === t.shiftKey && this.altKey === t.altKey && this.metaKey === t.metaKey && this.keyCode === t.keyCode;
    }
    getHashCode() {
      const t = this.ctrlKey ? "1" : "0",
        i = this.shiftKey ? "1" : "0",
        s = this.altKey ? "1" : "0",
        n = this.metaKey ? "1" : "0";
      return `K${t}${i}${s}${n}${this.keyCode}`;
    }
    isModifierKey() {
      return this.keyCode === 0 || this.keyCode === 5 || this.keyCode === 57 || this.keyCode === 6 || this.keyCode === 4;
    }
    toKeybinding() {
      return new uf([this]);
    }
    isDuplicateModifierCase() {
      return this.ctrlKey && this.keyCode === 5 || this.shiftKey && this.keyCode === 4 || this.altKey && this.keyCode === 6 || this.metaKey && this.keyCode === 57;
    }
  },
  uf = class {
    constructor(e) {
      if (e.length === 0) throw n1("chords");
      this.chords = e;
    }
    getHashCode() {
      let e = "";
      for (let t = 0, i = this.chords.length; t < i; t++) t !== 0 && (e += ";"), e += this.chords[t].getHashCode();
      return e;
    }
    equals(e) {
      if (e === null || this.chords.length !== e.chords.length) return !1;
      for (let t = 0; t < this.chords.length; t++) if (!this.chords[t].equals(e.chords[t])) return !1;
      return !0;
    }
  };
function ff(e) {
  if (e.charCode) {
    const i = String.fromCharCode(e.charCode).toUpperCase();
    return An.fromString(i);
  }
  const t = e.keyCode;
  if (t === 3) return 7;
  if (yn) switch (t) {
    case 59:
      return 85;
    case 60:
      if (ic) return 97;
      break;
    case 61:
      return 86;
    case 107:
      return 109;
    case 109:
      return 111;
    case 173:
      return 88;
    case 224:
      if (Pe) return 57;
      break;
  } else if (wn) {
    if (Pe && t === 93) return 57;
    if (!Pe && t === 92) return 57;
  }
  return rc[t] || 0;
}
var pf = Pe ? 256 : 2048,
  gf = 512,
  mf = 1024,
  vf = Pe ? 2048 : 256,
  Oe = class {
    constructor(e) {
      this._standardKeyboardEventBrand = !0;
      const t = e;
      this.browserEvent = t, this.target = t.target, this.ctrlKey = t.ctrlKey, this.shiftKey = t.shiftKey, this.altKey = t.altKey, this.metaKey = t.metaKey, this.altGraphKey = t.getModifierState?.("AltGraph"), this.keyCode = ff(t), this.code = t.code, this.ctrlKey = this.ctrlKey || this.keyCode === 5, this.altKey = this.altKey || this.keyCode === 6, this.shiftKey = this.shiftKey || this.keyCode === 4, this.metaKey = this.metaKey || this.keyCode === 57, this._asKeybinding = this._computeKeybinding(), this._asKeyCodeChord = this._computeKeyCodeChord();
    }
    preventDefault() {
      this.browserEvent && this.browserEvent.preventDefault && this.browserEvent.preventDefault();
    }
    stopPropagation() {
      this.browserEvent && this.browserEvent.stopPropagation && this.browserEvent.stopPropagation();
    }
    toKeyCodeChord() {
      return this._asKeyCodeChord;
    }
    equals(e) {
      return this._asKeybinding === e;
    }
    _computeKeybinding() {
      let e = 0;
      this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (e = this.keyCode);
      let t = 0;
      return this.ctrlKey && (t |= pf), this.altKey && (t |= gf), this.shiftKey && (t |= mf), this.metaKey && (t |= vf), t |= e, t;
    }
    _computeKeyCodeChord() {
      let e = 0;
      return this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (e = this.keyCode), new df(this.ctrlKey, this.shiftKey, this.altKey, this.metaKey, e);
    }
  },
  ac = new WeakMap();
function bf(e) {
  if (!e.parent || e.parent === e) return null;
  try {
    const t = e.location,
      i = e.parent.location;
    if (t.origin !== "null" && i.origin !== "null" && t.origin !== i.origin) return null;
  } catch {
    return null;
  }
  return e.parent;
}
var yf = class {
    static getSameOriginWindowChain(e) {
      let t = ac.get(e);
      if (!t) {
        t = [], ac.set(e, t);
        let i = e,
          s;
        do s = bf(i), s ? t.push({
          window: new WeakRef(i),
          iframeElement: i.frameElement || null
        }) : t.push({
          window: new WeakRef(i),
          iframeElement: null
        }), i = s; while (i);
      }
      return t.slice(0);
    }
    static getPositionOfChildWindowRelativeToAncestorWindow(e, t) {
      if (!t || e === t) return {
        top: 0,
        left: 0
      };
      let i = 0,
        s = 0;
      const n = this.getSameOriginWindowChain(e);
      for (const r of n) {
        const o = r.window.deref();
        if (i += o?.scrollY ?? 0, s += o?.scrollX ?? 0, o === t || !r.iframeElement) break;
        const a = r.iframeElement.getBoundingClientRect();
        i += a.top, s += a.left;
      }
      return {
        top: i,
        left: s
      };
    }
  },
  ri = class {
    constructor(e, t) {
      this.timestamp = Date.now(), this.browserEvent = t, this.leftButton = t.button === 0, this.middleButton = t.button === 1, this.rightButton = t.button === 2, this.buttons = t.buttons, this.target = t.target, this.detail = t.detail || 1, t.type === "dblclick" && (this.detail = 2), this.ctrlKey = t.ctrlKey, this.shiftKey = t.shiftKey, this.altKey = t.altKey, this.metaKey = t.metaKey, typeof t.pageX == "number" ? (this.posx = t.pageX, this.posy = t.pageY) : (this.posx = t.clientX + this.target.ownerDocument.body.scrollLeft + this.target.ownerDocument.documentElement.scrollLeft, this.posy = t.clientY + this.target.ownerDocument.body.scrollTop + this.target.ownerDocument.documentElement.scrollTop);
      const i = yf.getPositionOfChildWindowRelativeToAncestorWindow(e, t.view);
      this.posx -= i.left, this.posy -= i.top;
    }
    preventDefault() {
      this.browserEvent.preventDefault();
    }
    stopPropagation() {
      this.browserEvent.stopPropagation();
    }
  },
  zi = class {
    constructor(e, t = 0, i = 0) {
      this.browserEvent = e || null, this.target = e ? e.target || e.targetNode || e.srcElement : null, this.deltaY = i, this.deltaX = t;
      let s = !1;
      if (Gr) {
        const n = navigator.userAgent.match(/Chrome\/(\d+)/);
        s = (n ? parseInt(n[1]) : 123) <= 122;
      }
      if (e) {
        const n = e,
          r = e,
          o = e.view?.devicePixelRatio || 1;
        if (typeof n.wheelDeltaY < "u") s ? this.deltaY = n.wheelDeltaY / (120 * o) : this.deltaY = n.wheelDeltaY / 120;else if (typeof r.VERTICAL_AXIS < "u" && r.axis === r.VERTICAL_AXIS) this.deltaY = -r.detail / 3;else if (e.type === "wheel") {
          const a = e;
          a.deltaMode === a.DOM_DELTA_LINE ? yn && !Pe ? this.deltaY = -e.deltaY / 3 : this.deltaY = -e.deltaY : this.deltaY = -e.deltaY / 40;
        }
        if (typeof n.wheelDeltaX < "u") Ql && At ? this.deltaX = -(n.wheelDeltaX / 120) : s ? this.deltaX = n.wheelDeltaX / (120 * o) : this.deltaX = n.wheelDeltaX / 120;else if (typeof r.HORIZONTAL_AXIS < "u" && r.axis === r.HORIZONTAL_AXIS) this.deltaX = -e.detail / 3;else if (e.type === "wheel") {
          const a = e;
          a.deltaMode === a.DOM_DELTA_LINE ? yn && !Pe ? this.deltaX = -e.deltaX / 3 : this.deltaX = -e.deltaX : this.deltaX = -e.deltaX / 40;
        }
        this.deltaY === 0 && this.deltaX === 0 && e.wheelDelta && (s ? this.deltaY = e.wheelDelta / (120 * o) : this.deltaY = e.wheelDelta / 120);
      }
    }
    preventDefault() {
      this.browserEvent?.preventDefault();
    }
    stopPropagation() {
      this.browserEvent?.stopPropagation();
    }
  },
  lc = Object.freeze(function (e, t) {
    const i = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(i);
      }
    };
  }),
  Ss;
(e => {
  function t(i) {
    return i === e.None || i === e.Cancelled || i instanceof xn ? !0 : !i || typeof i != "object" ? !1 : typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: x.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: lc
  });
})(Ss || (Ss = {}));
var xn = class {
    constructor() {
      this._isCancelled = !1, this._emitter = null;
    }
    cancel() {
      this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      return this._isCancelled ? lc : (this._emitter || (this._emitter = new L()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  cc = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new xn()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof xn && this._token.cancel() : this._token = Ss.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof xn && this._token.dispose() : this._token = Ss.None;
    }
  },
  oi,
  Qr = globalThis.vscode;
if (typeof Qr < "u" && typeof Qr.process < "u") {
  const e = Qr.process;
  oi = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? oi = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : oi = {
  get platform() {
    return At ? "win32" : Pe ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var Nn = oi.cwd,
  Jr = oi.env,
  wf = oi.platform,
  av = oi.arch,
  _f = 65,
  Sf = 97,
  Cf = 90,
  Df = 122,
  ai = 46,
  Te = 47,
  Ye = 92,
  xt = 58,
  Ef = 63,
  hc = class extends Error {
    constructor(e, t, i) {
      let s;
      typeof t == "string" && t.indexOf("not ") === 0 ? (s = "must not be", t = t.replace(/^not /, "")) : s = "must be";
      const n = e.indexOf(".") !== -1 ? "property" : "argument";
      let r = `The "${e}" ${n} ${s} of type ${t}`;
      r += `. Received type ${typeof i}`, super(r), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function kf(e, t) {
  if (e === null || typeof e != "object") throw new hc(t, "Object", e);
}
function ye(e, t) {
  if (typeof e != "string") throw new hc(t, "string", e);
}
var je = wf === "win32";
function K(e) {
  return e === Te || e === Ye;
}
function eo(e) {
  return e === Te;
}
function Nt(e) {
  return e >= _f && e <= Cf || e >= Sf && e <= Df;
}
function In(e, t, i, s) {
  let n = "",
    r = 0,
    o = -1,
    a = 0,
    c = 0;
  for (let h = 0; h <= e.length; ++h) {
    if (h < e.length) c = e.charCodeAt(h);else {
      if (s(c)) break;
      c = Te;
    }
    if (s(c)) {
      if (!(o === h - 1 || a === 1)) if (a === 2) {
        if (n.length < 2 || r !== 2 || n.charCodeAt(n.length - 1) !== ai || n.charCodeAt(n.length - 2) !== ai) {
          if (n.length > 2) {
            const d = n.lastIndexOf(i);
            d === -1 ? (n = "", r = 0) : (n = n.slice(0, d), r = n.length - 1 - n.lastIndexOf(i)), o = h, a = 0;
            continue;
          } else if (n.length !== 0) {
            n = "", r = 0, o = h, a = 0;
            continue;
          }
        }
        t && (n += n.length > 0 ? `${i}..` : "..", r = 2);
      } else n.length > 0 ? n += `${i}${e.slice(o + 1, h)}` : n = e.slice(o + 1, h), r = h - o - 1;
      o = h, a = 0;
    } else c === ai && a !== -1 ? ++a : a = -1;
  }
  return n;
}
function Tf(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function dc(e, t) {
  kf(t, "pathObject");
  const i = t.dir || t.root,
    s = t.base || `${t.name || ""}${Tf(t.ext)}`;
  return i ? i === t.root ? `${i}${s}` : `${i}${e}${s}` : s;
}