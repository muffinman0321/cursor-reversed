function La1(t, e, n) {
  typeof e == "string" && (e = t.matchMedia(e)), e.addEventListener("change", n);
}
function Oa1(t, e) {
  Ztt.INSTANCE.setZoomLevel(t, e);
}
function Ave(t) {
  return Ztt.INSTANCE.getZoomLevel(t);
}
function E8(t) {
  return Ztt.INSTANCE.getZoomFactor(t);
}
function Fa1(t, e) {
  Ztt.INSTANCE.setZoomFactor(t, e);
}
function Uoi(t, e) {
  Ztt.INSTANCE.setFullscreen(t, e);
}
function TY(t) {
  return Ztt.INSTANCE.isFullscreen(t);
}
function Jzo() {
  return joi;
}
function lIr() {
  return navigator?.windowControlsOverlay?.visible;
}
function Ba1(t) {
  return t.navigator?.windowControlsOverlay?.getTitlebarAreaRect();
}
var cIr,
  Ztt,
  GAe,
  Zde,
  o7t,
  I8,
  Cyt,
  Tyt,
  Zke,
  dYd,
  Ua1,
  eVo,
  joi,
  R_ = L({
    "browser.js"() {
      "use strict";

      if (E(), Ns(), qt(), cIr = class {
        constructor() {
          this.mapWindowIdToZoomLevel = new Map(), this._onDidChangeZoomLevel = new Ze(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event, this.mapWindowIdToZoomFactor = new Map(), this._onDidChangeFullscreen = new Ze(), this.onDidChangeFullscreen = this._onDidChangeFullscreen.event, this.mapWindowIdToFullScreen = new Map();
        }
        getZoomLevel(e) {
          return this.mapWindowIdToZoomLevel.get(this.getWindowId(e)) ?? 0;
        }
        setZoomLevel(e, n) {
          if (this.getZoomLevel(n) === e) return;
          const i = this.getWindowId(n);
          this.mapWindowIdToZoomLevel.set(i, e), this._onDidChangeZoomLevel.fire(i);
        }
        getZoomFactor(e) {
          return this.mapWindowIdToZoomFactor.get(this.getWindowId(e)) ?? 1;
        }
        setZoomFactor(e, n) {
          this.mapWindowIdToZoomFactor.set(this.getWindowId(n), e);
        }
        setFullscreen(e, n) {
          if (this.isFullscreen(n) === e) return;
          const i = this.getWindowId(n);
          this.mapWindowIdToFullScreen.set(i, e), this._onDidChangeFullscreen.fire(i);
        }
        isFullscreen(e) {
          return !!this.mapWindowIdToFullScreen.get(this.getWindowId(e));
        }
        getWindowId(e) {
          return e.vscodeWindowId;
        }
      }, cIr.INSTANCE = new cIr(), Ztt = cIr, GAe = Ztt.INSTANCE.onDidChangeZoomLevel, Zde = Ztt.INSTANCE.onDidChangeFullscreen, o7t = navigator.userAgent, I8 = o7t.indexOf("Firefox") >= 0, Cyt = o7t.indexOf("AppleWebKit") >= 0, Tyt = o7t.indexOf("Chrome") >= 0, Zke = !Tyt && o7t.indexOf("Safari") >= 0, dYd = !Tyt && !Zke && Cyt, Ua1 = o7t.indexOf("Electron/") >= 0, eVo = o7t.indexOf("Android") >= 0, joi = !1, typeof Ut.matchMedia == "function") {
        const t = Ut.matchMedia("(display-mode: standalone) or (display-mode: window-controls-overlay)"),
          e = Ut.matchMedia("(display-mode: fullscreen)");
        joi = t.matches, La1(Ut, t, ({
          matches: n
        }) => {
          joi && e.matches || (joi = n);
        });
      }
    }
  });
function Xl(t, e) {
  const n = (e & 65535) << 16 >>> 0;
  return (t | n) >>> 0;
}
var Xe,
  pl,
  uIr,
  $oi,
  dIr,
  hIr,
  tVo,
  pIr,
  nVo,
  iVo,
  rVo,
  Ute,
  Jse,
  Svn,
  D6,
  dt,
  wf,
  ag,
  Oa = L({
    "keyCodes.js"() {
      "use strict";

      E(), Xe = (t => (t[t.DependsOnKbLayout = -1] = "DependsOnKbLayout", t[t.Unknown = 0] = "Unknown", t[t.Backspace = 1] = "Backspace", t[t.Tab = 2] = "Tab", t[t.Enter = 3] = "Enter", t[t.Shift = 4] = "Shift", t[t.Ctrl = 5] = "Ctrl", t[t.Alt = 6] = "Alt", t[t.PauseBreak = 7] = "PauseBreak", t[t.CapsLock = 8] = "CapsLock", t[t.Escape = 9] = "Escape", t[t.Space = 10] = "Space", t[t.PageUp = 11] = "PageUp", t[t.PageDown = 12] = "PageDown", t[t.End = 13] = "End", t[t.Home = 14] = "Home", t[t.LeftArrow = 15] = "LeftArrow", t[t.UpArrow = 16] = "UpArrow", t[t.RightArrow = 17] = "RightArrow", t[t.DownArrow = 18] = "DownArrow", t[t.Insert = 19] = "Insert", t[t.Delete = 20] = "Delete", t[t.Digit0 = 21] = "Digit0", t[t.Digit1 = 22] = "Digit1", t[t.Digit2 = 23] = "Digit2", t[t.Digit3 = 24] = "Digit3", t[t.Digit4 = 25] = "Digit4", t[t.Digit5 = 26] = "Digit5", t[t.Digit6 = 27] = "Digit6", t[t.Digit7 = 28] = "Digit7", t[t.Digit8 = 29] = "Digit8", t[t.Digit9 = 30] = "Digit9", t[t.KeyA = 31] = "KeyA", t[t.KeyB = 32] = "KeyB", t[t.KeyC = 33] = "KeyC", t[t.KeyD = 34] = "KeyD", t[t.KeyE = 35] = "KeyE", t[t.KeyF = 36] = "KeyF", t[t.KeyG = 37] = "KeyG", t[t.KeyH = 38] = "KeyH", t[t.KeyI = 39] = "KeyI", t[t.KeyJ = 40] = "KeyJ", t[t.KeyK = 41] = "KeyK", t[t.KeyL = 42] = "KeyL", t[t.KeyM = 43] = "KeyM", t[t.KeyN = 44] = "KeyN", t[t.KeyO = 45] = "KeyO", t[t.KeyP = 46] = "KeyP", t[t.KeyQ = 47] = "KeyQ", t[t.KeyR = 48] = "KeyR", t[t.KeyS = 49] = "KeyS", t[t.KeyT = 50] = "KeyT", t[t.KeyU = 51] = "KeyU", t[t.KeyV = 52] = "KeyV", t[t.KeyW = 53] = "KeyW", t[t.KeyX = 54] = "KeyX", t[t.KeyY = 55] = "KeyY", t[t.KeyZ = 56] = "KeyZ", t[t.Meta = 57] = "Meta", t[t.ContextMenu = 58] = "ContextMenu", t[t.F1 = 59] = "F1", t[t.F2 = 60] = "F2", t[t.F3 = 61] = "F3", t[t.F4 = 62] = "F4", t[t.F5 = 63] = "F5", t[t.F6 = 64] = "F6", t[t.F7 = 65] = "F7", t[t.F8 = 66] = "F8", t[t.F9 = 67] = "F9", t[t.F10 = 68] = "F10", t[t.F11 = 69] = "F11", t[t.F12 = 70] = "F12", t[t.F13 = 71] = "F13", t[t.F14 = 72] = "F14", t[t.F15 = 73] = "F15", t[t.F16 = 74] = "F16", t[t.F17 = 75] = "F17", t[t.F18 = 76] = "F18", t[t.F19 = 77] = "F19", t[t.F20 = 78] = "F20", t[t.F21 = 79] = "F21", t[t.F22 = 80] = "F22", t[t.F23 = 81] = "F23", t[t.F24 = 82] = "F24", t[t.NumLock = 83] = "NumLock", t[t.ScrollLock = 84] = "ScrollLock", t[t.Semicolon = 85] = "Semicolon", t[t.Equal = 86] = "Equal", t[t.Comma = 87] = "Comma", t[t.Minus = 88] = "Minus", t[t.Period = 89] = "Period", t[t.Slash = 90] = "Slash", t[t.Backquote = 91] = "Backquote", t[t.BracketLeft = 92] = "BracketLeft", t[t.Backslash = 93] = "Backslash", t[t.BracketRight = 94] = "BracketRight", t[t.Quote = 95] = "Quote", t[t.OEM_8 = 96] = "OEM_8", t[t.IntlBackslash = 97] = "IntlBackslash", t[t.Numpad0 = 98] = "Numpad0", t[t.Numpad1 = 99] = "Numpad1", t[t.Numpad2 = 100] = "Numpad2", t[t.Numpad3 = 101] = "Numpad3", t[t.Numpad4 = 102] = "Numpad4", t[t.Numpad5 = 103] = "Numpad5", t[t.Numpad6 = 104] = "Numpad6", t[t.Numpad7 = 105] = "Numpad7", t[t.Numpad8 = 106] = "Numpad8", t[t.Numpad9 = 107] = "Numpad9", t[t.NumpadMultiply = 108] = "NumpadMultiply", t[t.NumpadAdd = 109] = "NumpadAdd", t[t.NUMPAD_SEPARATOR = 110] = "NUMPAD_SEPARATOR", t[t.NumpadSubtract = 111] = "NumpadSubtract", t[t.NumpadDecimal = 112] = "NumpadDecimal", t[t.NumpadDivide = 113] = "NumpadDivide", t[t.KEY_IN_COMPOSITION = 114] = "KEY_IN_COMPOSITION", t[t.ABNT_C1 = 115] = "ABNT_C1", t[t.ABNT_C2 = 116] = "ABNT_C2", t[t.AudioVolumeMute = 117] = "AudioVolumeMute", t[t.AudioVolumeUp = 118] = "AudioVolumeUp", t[t.AudioVolumeDown = 119] = "AudioVolumeDown", t[t.BrowserSearch = 120] = "BrowserSearch", t[t.BrowserHome = 121] = "BrowserHome", t[t.BrowserBack = 122] = "BrowserBack", t[t.BrowserForward = 123] = "BrowserForward", t[t.MediaTrackNext = 124] = "MediaTrackNext", t[t.MediaTrackPrevious = 125] = "MediaTrackPrevious", t[t.MediaStop = 126] = "MediaStop", t[t.MediaPlayPause = 127] = "MediaPlayPause", t[t.LaunchMediaPlayer = 128] = "LaunchMediaPlayer", t[t.LaunchMail = 129] = "LaunchMail", t[t.LaunchApp2 = 130] = "LaunchApp2", t[t.Clear = 131] = "Clear", t[t.MAX_VALUE = 132] = "MAX_VALUE", t))(Xe || {}), pl = (t => (t[t.DependsOnKbLayout = -1] = "DependsOnKbLayout", t[t.None = 0] = "None", t[t.Hyper = 1] = "Hyper", t[t.Super = 2] = "Super", t[t.Fn = 3] = "Fn", t[t.FnLock = 4] = "FnLock", t[t.Suspend = 5] = "Suspend", t[t.Resume = 6] = "Resume", t[t.Turbo = 7] = "Turbo", t[t.Sleep = 8] = "Sleep", t[t.WakeUp = 9] = "WakeUp", t[t.KeyA = 10] = "KeyA", t[t.KeyB = 11] = "KeyB", t[t.KeyC = 12] = "KeyC", t[t.KeyD = 13] = "KeyD", t[t.KeyE = 14] = "KeyE", t[t.KeyF = 15] = "KeyF", t[t.KeyG = 16] = "KeyG", t[t.KeyH = 17] = "KeyH", t[t.KeyI = 18] = "KeyI", t[t.KeyJ = 19] = "KeyJ", t[t.KeyK = 20] = "KeyK", t[t.KeyL = 21] = "KeyL", t[t.KeyM = 22] = "KeyM", t[t.KeyN = 23] = "KeyN", t[t.KeyO = 24] = "KeyO", t[t.KeyP = 25] = "KeyP", t[t.KeyQ = 26] = "KeyQ", t[t.KeyR = 27] = "KeyR", t[t.KeyS = 28] = "KeyS", t[t.KeyT = 29] = "KeyT", t[t.KeyU = 30] = "KeyU", t[t.KeyV = 31] = "KeyV", t[t.KeyW = 32] = "KeyW", t[t.KeyX = 33] = "KeyX", t[t.KeyY = 34] = "KeyY", t[t.KeyZ = 35] = "KeyZ", t[t.Digit1 = 36] = "Digit1", t[t.Digit2 = 37] = "Digit2", t[t.Digit3 = 38] = "Digit3", t[t.Digit4 = 39] = "Digit4", t[t.Digit5 = 40] = "Digit5", t[t.Digit6 = 41] = "Digit6", t[t.Digit7 = 42] = "Digit7", t[t.Digit8 = 43] = "Digit8", t[t.Digit9 = 44] = "Digit9", t[t.Digit0 = 45] = "Digit0", t[t.Enter = 46] = "Enter", t[t.Escape = 47] = "Escape", t[t.Backspace = 48] = "Backspace", t[t.Tab = 49] = "Tab", t[t.Space = 50] = "Space", t[t.Minus = 51] = "Minus", t[t.Equal = 52] = "Equal", t[t.BracketLeft = 53] = "BracketLeft", t[t.BracketRight = 54] = "BracketRight", t[t.Backslash = 55] = "Backslash", t[t.IntlHash = 56] = "IntlHash", t[t.Semicolon = 57] = "Semicolon", t[t.Quote = 58] = "Quote", t[t.Backquote = 59] = "Backquote", t[t.Comma = 60] = "Comma", t[t.Period = 61] = "Period", t[t.Slash = 62] = "Slash", t[t.CapsLock = 63] = "CapsLock", t[t.F1 = 64] = "F1", t[t.F2 = 65] = "F2", t[t.F3 = 66] = "F3", t[t.F4 = 67] = "F4", t[t.F5 = 68] = "F5", t[t.F6 = 69] = "F6", t[t.F7 = 70] = "F7", t[t.F8 = 71] = "F8", t[t.F9 = 72] = "F9", t[t.F10 = 73] = "F10", t[t.F11 = 74] = "F11", t[t.F12 = 75] = "F12", t[t.PrintScreen = 76] = "PrintScreen", t[t.ScrollLock = 77] = "ScrollLock", t[t.Pause = 78] = "Pause", t[t.Insert = 79] = "Insert", t[t.Home = 80] = "Home", t[t.PageUp = 81] = "PageUp", t[t.Delete = 82] = "Delete", t[t.End = 83] = "End", t[t.PageDown = 84] = "PageDown", t[t.ArrowRight = 85] = "ArrowRight", t[t.ArrowLeft = 86] = "ArrowLeft", t[t.ArrowDown = 87] = "ArrowDown", t[t.ArrowUp = 88] = "ArrowUp", t[t.NumLock = 89] = "NumLock", t[t.NumpadDivide = 90] = "NumpadDivide", t[t.NumpadMultiply = 91] = "NumpadMultiply", t[t.NumpadSubtract = 92] = "NumpadSubtract", t[t.NumpadAdd = 93] = "NumpadAdd", t[t.NumpadEnter = 94] = "NumpadEnter", t[t.Numpad1 = 95] = "Numpad1", t[t.Numpad2 = 96] = "Numpad2", t[t.Numpad3 = 97] = "Numpad3", t[t.Numpad4 = 98] = "Numpad4", t[t.Numpad5 = 99] = "Numpad5", t[t.Numpad6 = 100] = "Numpad6", t[t.Numpad7 = 101] = "Numpad7", t[t.Numpad8 = 102] = "Numpad8", t[t.Numpad9 = 103] = "Numpad9", t[t.Numpad0 = 104] = "Numpad0", t[t.NumpadDecimal = 105] = "NumpadDecimal", t[t.IntlBackslash = 106] = "IntlBackslash", t[t.ContextMenu = 107] = "ContextMenu", t[t.Power = 108] = "Power", t[t.NumpadEqual = 109] = "NumpadEqual", t[t.F13 = 110] = "F13", t[t.F14 = 111] = "F14", t[t.F15 = 112] = "F15", t[t.F16 = 113] = "F16", t[t.F17 = 114] = "F17", t[t.F18 = 115] = "F18", t[t.F19 = 116] = "F19", t[t.F20 = 117] = "F20", t[t.F21 = 118] = "F21", t[t.F22 = 119] = "F22", t[t.F23 = 120] = "F23", t[t.F24 = 121] = "F24", t[t.Open = 122] = "Open", t[t.Help = 123] = "Help", t[t.Select = 124] = "Select", t[t.Again = 125] = "Again", t[t.Undo = 126] = "Undo", t[t.Cut = 127] = "Cut", t[t.Copy = 128] = "Copy", t[t.Paste = 129] = "Paste", t[t.Find = 130] = "Find", t[t.AudioVolumeMute = 131] = "AudioVolumeMute", t[t.AudioVolumeUp = 132] = "AudioVolumeUp", t[t.AudioVolumeDown = 133] = "AudioVolumeDown", t[t.NumpadComma = 134] = "NumpadComma", t[t.IntlRo = 135] = "IntlRo", t[t.KanaMode = 136] = "KanaMode", t[t.IntlYen = 137] = "IntlYen", t[t.Convert = 138] = "Convert", t[t.NonConvert = 139] = "NonConvert", t[t.Lang1 = 140] = "Lang1", t[t.Lang2 = 141] = "Lang2", t[t.Lang3 = 142] = "Lang3", t[t.Lang4 = 143] = "Lang4", t[t.Lang5 = 144] = "Lang5", t[t.Abort = 145] = "Abort", t[t.Props = 146] = "Props", t[t.NumpadParenLeft = 147] = "NumpadParenLeft", t[t.NumpadParenRight = 148] = "NumpadParenRight", t[t.NumpadBackspace = 149] = "NumpadBackspace", t[t.NumpadMemoryStore = 150] = "NumpadMemoryStore", t[t.NumpadMemoryRecall = 151] = "NumpadMemoryRecall", t[t.NumpadMemoryClear = 152] = "NumpadMemoryClear", t[t.NumpadMemoryAdd = 153] = "NumpadMemoryAdd", t[t.NumpadMemorySubtract = 154] = "NumpadMemorySubtract", t[t.NumpadClear = 155] = "NumpadClear", t[t.NumpadClearEntry = 156] = "NumpadClearEntry", t[t.ControlLeft = 157] = "ControlLeft", t[t.ShiftLeft = 158] = "ShiftLeft", t[t.AltLeft = 159] = "AltLeft", t[t.MetaLeft = 160] = "MetaLeft", t[t.ControlRight = 161] = "ControlRight", t[t.ShiftRight = 162] = "ShiftRight", t[t.AltRight = 163] = "AltRight", t[t.MetaRight = 164] = "MetaRight", t[t.BrightnessUp = 165] = "BrightnessUp", t[t.BrightnessDown = 166] = "BrightnessDown", t[t.MediaPlay = 167] = "MediaPlay", t[t.MediaRecord = 168] = "MediaRecord", t[t.MediaFastForward = 169] = "MediaFastForward", t[t.MediaRewind = 170] = "MediaRewind", t[t.MediaTrackNext = 171] = "MediaTrackNext", t[t.MediaTrackPrevious = 172] = "MediaTrackPrevious", t[t.MediaStop = 173] = "MediaStop", t[t.Eject = 174] = "Eject", t[t.MediaPlayPause = 175] = "MediaPlayPause", t[t.MediaSelect = 176] = "MediaSelect", t[t.LaunchMail = 177] = "LaunchMail", t[t.LaunchApp2 = 178] = "LaunchApp2", t[t.LaunchApp1 = 179] = "LaunchApp1", t[t.SelectTask = 180] = "SelectTask", t[t.LaunchScreenSaver = 181] = "LaunchScreenSaver", t[t.BrowserSearch = 182] = "BrowserSearch", t[t.BrowserHome = 183] = "BrowserHome", t[t.BrowserBack = 184] = "BrowserBack", t[t.BrowserForward = 185] = "BrowserForward", t[t.BrowserStop = 186] = "BrowserStop", t[t.BrowserRefresh = 187] = "BrowserRefresh", t[t.BrowserFavorites = 188] = "BrowserFavorites", t[t.ZoomToggle = 189] = "ZoomToggle", t[t.MailReply = 190] = "MailReply", t[t.MailForward = 191] = "MailForward", t[t.MailSend = 192] = "MailSend", t[t.MAX_VALUE = 193] = "MAX_VALUE", t))(pl || {}), uIr = class {
        constructor() {
          this._keyCodeToStr = [], this._strToKeyCode = Object.create(null);
        }
        define(t, e) {
          this._keyCodeToStr[t] = e, this._strToKeyCode[e.toLowerCase()] = t;
        }
        keyCodeToStr(t) {
          return this._keyCodeToStr[t];
        }
        strToKeyCode(t) {
          return this._strToKeyCode[t.toLowerCase()] || 0;
        }
      }, $oi = new uIr(), dIr = new uIr(), hIr = new uIr(), tVo = new Array(230), pIr = {}, nVo = [], iVo = Object.create(null), rVo = Object.create(null), Ute = {
        lowerCaseToEnum: t => rVo[t] || 0,
        toEnum: t => iVo[t] || 0,
        toString: t => nVo[t] || "None"
      }, Jse = [], Svn = [];
      for (let t = 0; t <= 193; t++) Jse[t] = -1;
      for (let t = 0; t <= 132; t++) Svn[t] = -1;
      (function () {
        const e = [[1, 0, "None", 0, "unknown", 0, "VK_UNKNOWN", "", ""], [1, 1, "Hyper", 0, "", 0, "", "", ""], [1, 2, "Super", 0, "", 0, "", "", ""], [1, 3, "Fn", 0, "", 0, "", "", ""], [1, 4, "FnLock", 0, "", 0, "", "", ""], [1, 5, "Suspend", 0, "", 0, "", "", ""], [1, 6, "Resume", 0, "", 0, "", "", ""], [1, 7, "Turbo", 0, "", 0, "", "", ""], [1, 8, "Sleep", 0, "", 0, "VK_SLEEP", "", ""], [1, 9, "WakeUp", 0, "", 0, "", "", ""], [0, 10, "KeyA", 31, "A", 65, "VK_A", "", ""], [0, 11, "KeyB", 32, "B", 66, "VK_B", "", ""], [0, 12, "KeyC", 33, "C", 67, "VK_C", "", ""], [0, 13, "KeyD", 34, "D", 68, "VK_D", "", ""], [0, 14, "KeyE", 35, "E", 69, "VK_E", "", ""], [0, 15, "KeyF", 36, "F", 70, "VK_F", "", ""], [0, 16, "KeyG", 37, "G", 71, "VK_G", "", ""], [0, 17, "KeyH", 38, "H", 72, "VK_H", "", ""], [0, 18, "KeyI", 39, "I", 73, "VK_I", "", ""], [0, 19, "KeyJ", 40, "J", 74, "VK_J", "", ""], [0, 20, "KeyK", 41, "K", 75, "VK_K", "", ""], [0, 21, "KeyL", 42, "L", 76, "VK_L", "", ""], [0, 22, "KeyM", 43, "M", 77, "VK_M", "", ""], [0, 23, "KeyN", 44, "N", 78, "VK_N", "", ""], [0, 24, "KeyO", 45, "O", 79, "VK_O", "", ""], [0, 25, "KeyP", 46, "P", 80, "VK_P", "", ""], [0, 26, "KeyQ", 47, "Q", 81, "VK_Q", "", ""], [0, 27, "KeyR", 48, "R", 82, "VK_R", "", ""], [0, 28, "KeyS", 49, "S", 83, "VK_S", "", ""], [0, 29, "KeyT", 50, "T", 84, "VK_T", "", ""], [0, 30, "KeyU", 51, "U", 85, "VK_U", "", ""], [0, 31, "KeyV", 52, "V", 86, "VK_V", "", ""], [0, 32, "KeyW", 53, "W", 87, "VK_W", "", ""], [0, 33, "KeyX", 54, "X", 88, "VK_X", "", ""], [0, 34, "KeyY", 55, "Y", 89, "VK_Y", "", ""], [0, 35, "KeyZ", 56, "Z", 90, "VK_Z", "", ""], [0, 36, "Digit1", 22, "1", 49, "VK_1", "", ""], [0, 37, "Digit2", 23, "2", 50, "VK_2", "", ""], [0, 38, "Digit3", 24, "3", 51, "VK_3", "", ""], [0, 39, "Digit4", 25, "4", 52, "VK_4", "", ""], [0, 40, "Digit5", 26, "5", 53, "VK_5", "", ""], [0, 41, "Digit6", 27, "6", 54, "VK_6", "", ""], [0, 42, "Digit7", 28, "7", 55, "VK_7", "", ""], [0, 43, "Digit8", 29, "8", 56, "VK_8", "", ""], [0, 44, "Digit9", 30, "9", 57, "VK_9", "", ""], [0, 45, "Digit0", 21, "0", 48, "VK_0", "", ""], [1, 46, "Enter", 3, "Enter", 13, "VK_RETURN", "", ""], [1, 47, "Escape", 9, "Escape", 27, "VK_ESCAPE", "", ""], [1, 48, "Backspace", 1, "Backspace", 8, "VK_BACK", "", ""], [1, 49, "Tab", 2, "Tab", 9, "VK_TAB", "", ""], [1, 50, "Space", 10, "Space", 32, "VK_SPACE", "", ""], [0, 51, "Minus", 88, "-", 189, "VK_OEM_MINUS", "-", "OEM_MINUS"], [0, 52, "Equal", 86, "=", 187, "VK_OEM_PLUS", "=", "OEM_PLUS"], [0, 53, "BracketLeft", 92, "[", 219, "VK_OEM_4", "[", "OEM_4"], [0, 54, "BracketRight", 94, "]", 221, "VK_OEM_6", "]", "OEM_6"], [0, 55, "Backslash", 93, "\\", 220, "VK_OEM_5", "\\", "OEM_5"], [0, 56, "IntlHash", 0, "", 0, "", "", ""], [0, 57, "Semicolon", 85, ";", 186, "VK_OEM_1", ";", "OEM_1"], [0, 58, "Quote", 95, "'", 222, "VK_OEM_7", "'", "OEM_7"], [0, 59, "Backquote", 91, "`", 192, "VK_OEM_3", "`", "OEM_3"], [0, 60, "Comma", 87, ",", 188, "VK_OEM_COMMA", ",", "OEM_COMMA"], [0, 61, "Period", 89, ".", 190, "VK_OEM_PERIOD", ".", "OEM_PERIOD"], [0, 62, "Slash", 90, "/", 191, "VK_OEM_2", "/", "OEM_2"], [1, 63, "CapsLock", 8, "CapsLock", 20, "VK_CAPITAL", "", ""], [1, 64, "F1", 59, "F1", 112, "VK_F1", "", ""], [1, 65, "F2", 60, "F2", 113, "VK_F2", "", ""], [1, 66, "F3", 61, "F3", 114, "VK_F3", "", ""], [1, 67, "F4", 62, "F4", 115, "VK_F4", "", ""], [1, 68, "F5", 63, "F5", 116, "VK_F5", "", ""], [1, 69, "F6", 64, "F6", 117, "VK_F6", "", ""], [1, 70, "F7", 65, "F7", 118, "VK_F7", "", ""], [1, 71, "F8", 66, "F8", 119, "VK_F8", "", ""], [1, 72, "F9", 67, "F9", 120, "VK_F9", "", ""], [1, 73, "F10", 68, "F10", 121, "VK_F10", "", ""], [1, 74, "F11", 69, "F11", 122, "VK_F11", "", ""], [1, 75, "F12", 70, "F12", 123, "VK_F12", "", ""], [1, 76, "PrintScreen", 0, "", 0, "", "", ""], [1, 77, "ScrollLock", 84, "ScrollLock", 145, "VK_SCROLL", "", ""], [1, 78, "Pause", 7, "PauseBreak", 19, "VK_PAUSE", "", ""], [1, 79, "Insert", 19, "Insert", 45, "VK_INSERT", "", ""], [1, 80, "Home", 14, "Home", 36, "VK_HOME", "", ""], [1, 81, "PageUp", 11, "PageUp", 33, "VK_PRIOR", "", ""], [1, 82, "Delete", 20, "Delete", 46, "VK_DELETE", "", ""], [1, 83, "End", 13, "End", 35, "VK_END", "", ""], [1, 84, "PageDown", 12, "PageDown", 34, "VK_NEXT", "", ""], [1, 85, "ArrowRight", 17, "RightArrow", 39, "VK_RIGHT", "Right", ""], [1, 86, "ArrowLeft", 15, "LeftArrow", 37, "VK_LEFT", "Left", ""], [1, 87, "ArrowDown", 18, "DownArrow", 40, "VK_DOWN", "Down", ""], [1, 88, "ArrowUp", 16, "UpArrow", 38, "VK_UP", "Up", ""], [1, 89, "NumLock", 83, "NumLock", 144, "VK_NUMLOCK", "", ""], [1, 90, "NumpadDivide", 113, "NumPad_Divide", 111, "VK_DIVIDE", "", ""], [1, 91, "NumpadMultiply", 108, "NumPad_Multiply", 106, "VK_MULTIPLY", "", ""], [1, 92, "NumpadSubtract", 111, "NumPad_Subtract", 109, "VK_SUBTRACT", "", ""], [1, 93, "NumpadAdd", 109, "NumPad_Add", 107, "VK_ADD", "", ""], [1, 94, "NumpadEnter", 3, "", 0, "", "", ""], [1, 95, "Numpad1", 99, "NumPad1", 97, "VK_NUMPAD1", "", ""], [1, 96, "Numpad2", 100, "NumPad2", 98, "VK_NUMPAD2", "", ""], [1, 97, "Numpad3", 101, "NumPad3", 99, "VK_NUMPAD3", "", ""], [1, 98, "Numpad4", 102, "NumPad4", 100, "VK_NUMPAD4", "", ""], [1, 99, "Numpad5", 103, "NumPad5", 101, "VK_NUMPAD5", "", ""], [1, 100, "Numpad6", 104, "NumPad6", 102, "VK_NUMPAD6", "", ""], [1, 101, "Numpad7", 105, "NumPad7", 103, "VK_NUMPAD7", "", ""], [1, 102, "Numpad8", 106, "NumPad8", 104, "VK_NUMPAD8", "", ""], [1, 103, "Numpad9", 107, "NumPad9", 105, "VK_NUMPAD9", "", ""], [1, 104, "Numpad0", 98, "NumPad0", 96, "VK_NUMPAD0", "", ""], [1, 105, "NumpadDecimal", 112, "NumPad_Decimal", 110, "VK_DECIMAL", "", ""], [0, 106, "IntlBackslash", 97, "OEM_102", 226, "VK_OEM_102", "", ""], [1, 107, "ContextMenu", 58, "ContextMenu", 93, "", "", ""], [1, 108, "Power", 0, "", 0, "", "", ""], [1, 109, "NumpadEqual", 0, "", 0, "", "", ""], [1, 110, "F13", 71, "F13", 124, "VK_F13", "", ""], [1, 111, "F14", 72, "F14", 125, "VK_F14", "", ""], [1, 112, "F15", 73, "F15", 126, "VK_F15", "", ""], [1, 113, "F16", 74, "F16", 127, "VK_F16", "", ""], [1, 114, "F17", 75, "F17", 128, "VK_F17", "", ""], [1, 115, "F18", 76, "F18", 129, "VK_F18", "", ""], [1, 116, "F19", 77, "F19", 130, "VK_F19", "", ""], [1, 117, "F20", 78, "F20", 131, "VK_F20", "", ""], [1, 118, "F21", 79, "F21", 132, "VK_F21", "", ""], [1, 119, "F22", 80, "F22", 133, "VK_F22", "", ""], [1, 120, "F23", 81, "F23", 134, "VK_F23", "", ""], [1, 121, "F24", 82, "F24", 135, "VK_F24", "", ""], [1, 122, "Open", 0, "", 0, "", "", ""], [1, 123, "Help", 0, "", 0, "", "", ""], [1, 124, "Select", 0, "", 0, "", "", ""], [1, 125, "Again", 0, "", 0, "", "", ""], [1, 126, "Undo", 0, "", 0, "", "", ""], [1, 127, "Cut", 0, "", 0, "", "", ""], [1, 128, "Copy", 0, "", 0, "", "", ""], [1, 129, "Paste", 0, "", 0, "", "", ""], [1, 130, "Find", 0, "", 0, "", "", ""], [1, 131, "AudioVolumeMute", 117, "AudioVolumeMute", 173, "VK_VOLUME_MUTE", "", ""], [1, 132, "AudioVolumeUp", 118, "AudioVolumeUp", 175, "VK_VOLUME_UP", "", ""], [1, 133, "AudioVolumeDown", 119, "AudioVolumeDown", 174, "VK_VOLUME_DOWN", "", ""], [1, 134, "NumpadComma", 110, "NumPad_Separator", 108, "VK_SEPARATOR", "", ""], [0, 135, "IntlRo", 115, "ABNT_C1", 193, "VK_ABNT_C1", "", ""], [1, 136, "KanaMode", 0, "", 0, "", "", ""], [0, 137, "IntlYen", 0, "", 0, "", "", ""], [1, 138, "Convert", 0, "", 0, "", "", ""], [1, 139, "NonConvert", 0, "", 0, "", "", ""], [1, 140, "Lang1", 0, "", 0, "", "", ""], [1, 141, "Lang2", 0, "", 0, "", "", ""], [1, 142, "Lang3", 0, "", 0, "", "", ""], [1, 143, "Lang4", 0, "", 0, "", "", ""], [1, 144, "Lang5", 0, "", 0, "", "", ""], [1, 145, "Abort", 0, "", 0, "", "", ""], [1, 146, "Props", 0, "", 0, "", "", ""], [1, 147, "NumpadParenLeft", 0, "", 0, "", "", ""], [1, 148, "NumpadParenRight", 0, "", 0, "", "", ""], [1, 149, "NumpadBackspace", 0, "", 0, "", "", ""], [1, 150, "NumpadMemoryStore", 0, "", 0, "", "", ""], [1, 151, "NumpadMemoryRecall", 0, "", 0, "", "", ""], [1, 152, "NumpadMemoryClear", 0, "", 0, "", "", ""], [1, 153, "NumpadMemoryAdd", 0, "", 0, "", "", ""], [1, 154, "NumpadMemorySubtract", 0, "", 0, "", "", ""], [1, 155, "NumpadClear", 131, "Clear", 12, "VK_CLEAR", "", ""], [1, 156, "NumpadClearEntry", 0, "", 0, "", "", ""], [1, 0, "", 5, "Ctrl", 17, "VK_CONTROL", "", ""], [1, 0, "", 4, "Shift", 16, "VK_SHIFT", "", ""], [1, 0, "", 6, "Alt", 18, "VK_MENU", "", ""], [1, 0, "", 57, "Meta", 91, "VK_COMMAND", "", ""], [1, 157, "ControlLeft", 5, "", 0, "VK_LCONTROL", "", ""], [1, 158, "ShiftLeft", 4, "", 0, "VK_LSHIFT", "", ""], [1, 159, "AltLeft", 6, "", 0, "VK_LMENU", "", ""], [1, 160, "MetaLeft", 57, "", 0, "VK_LWIN", "", ""], [1, 161, "ControlRight", 5, "", 0, "VK_RCONTROL", "", ""], [1, 162, "ShiftRight", 4, "", 0, "VK_RSHIFT", "", ""], [1, 163, "AltRight", 6, "", 0, "VK_RMENU", "", ""], [1, 164, "MetaRight", 57, "", 0, "VK_RWIN", "", ""], [1, 165, "BrightnessUp", 0, "", 0, "", "", ""], [1, 166, "BrightnessDown", 0, "", 0, "", "", ""], [1, 167, "MediaPlay", 0, "", 0, "", "", ""], [1, 168, "MediaRecord", 0, "", 0, "", "", ""], [1, 169, "MediaFastForward", 0, "", 0, "", "", ""], [1, 170, "MediaRewind", 0, "", 0, "", "", ""], [1, 171, "MediaTrackNext", 124, "MediaTrackNext", 176, "VK_MEDIA_NEXT_TRACK", "", ""], [1, 172, "MediaTrackPrevious", 125, "MediaTrackPrevious", 177, "VK_MEDIA_PREV_TRACK", "", ""], [1, 173, "MediaStop", 126, "MediaStop", 178, "VK_MEDIA_STOP", "", ""], [1, 174, "Eject", 0, "", 0, "", "", ""], [1, 175, "MediaPlayPause", 127, "MediaPlayPause", 179, "VK_MEDIA_PLAY_PAUSE", "", ""], [1, 176, "MediaSelect", 128, "LaunchMediaPlayer", 181, "VK_MEDIA_LAUNCH_MEDIA_SELECT", "", ""], [1, 177, "LaunchMail", 129, "LaunchMail", 180, "VK_MEDIA_LAUNCH_MAIL", "", ""], [1, 178, "LaunchApp2", 130, "LaunchApp2", 183, "VK_MEDIA_LAUNCH_APP2", "", ""], [1, 179, "LaunchApp1", 0, "", 0, "VK_MEDIA_LAUNCH_APP1", "", ""], [1, 180, "SelectTask", 0, "", 0, "", "", ""], [1, 181, "LaunchScreenSaver", 0, "", 0, "", "", ""], [1, 182, "BrowserSearch", 120, "BrowserSearch", 170, "VK_BROWSER_SEARCH", "", ""], [1, 183, "BrowserHome", 121, "BrowserHome", 172, "VK_BROWSER_HOME", "", ""], [1, 184, "BrowserBack", 122, "BrowserBack", 166, "VK_BROWSER_BACK", "", ""], [1, 185, "BrowserForward", 123, "BrowserForward", 167, "VK_BROWSER_FORWARD", "", ""], [1, 186, "BrowserStop", 0, "", 0, "VK_BROWSER_STOP", "", ""], [1, 187, "BrowserRefresh", 0, "", 0, "VK_BROWSER_REFRESH", "", ""], [1, 188, "BrowserFavorites", 0, "", 0, "VK_BROWSER_FAVORITES", "", ""], [1, 189, "ZoomToggle", 0, "", 0, "", "", ""], [1, 190, "MailReply", 0, "", 0, "", "", ""], [1, 191, "MailForward", 0, "", 0, "", "", ""], [1, 192, "MailSend", 0, "", 0, "", "", ""], [1, 0, "", 114, "KeyInComposition", 229, "", "", ""], [1, 0, "", 116, "ABNT_C2", 194, "VK_ABNT_C2", "", ""], [1, 0, "", 96, "OEM_8", 223, "VK_OEM_8", "", ""], [1, 0, "", 0, "", 0, "VK_KANA", "", ""], [1, 0, "", 0, "", 0, "VK_HANGUL", "", ""], [1, 0, "", 0, "", 0, "VK_JUNJA", "", ""], [1, 0, "", 0, "", 0, "VK_FINAL", "", ""], [1, 0, "", 0, "", 0, "VK_HANJA", "", ""], [1, 0, "", 0, "", 0, "VK_KANJI", "", ""], [1, 0, "", 0, "", 0, "VK_CONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_NONCONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_ACCEPT", "", ""], [1, 0, "", 0, "", 0, "VK_MODECHANGE", "", ""], [1, 0, "", 0, "", 0, "VK_SELECT", "", ""], [1, 0, "", 0, "", 0, "VK_PRINT", "", ""], [1, 0, "", 0, "", 0, "VK_EXECUTE", "", ""], [1, 0, "", 0, "", 0, "VK_SNAPSHOT", "", ""], [1, 0, "", 0, "", 0, "VK_HELP", "", ""], [1, 0, "", 0, "", 0, "VK_APPS", "", ""], [1, 0, "", 0, "", 0, "VK_PROCESSKEY", "", ""], [1, 0, "", 0, "", 0, "VK_PACKET", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_SBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_DBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_ATTN", "", ""], [1, 0, "", 0, "", 0, "VK_CRSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EXSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EREOF", "", ""], [1, 0, "", 0, "", 0, "VK_PLAY", "", ""], [1, 0, "", 0, "", 0, "VK_ZOOM", "", ""], [1, 0, "", 0, "", 0, "VK_NONAME", "", ""], [1, 0, "", 0, "", 0, "VK_PA1", "", ""], [1, 0, "", 0, "", 0, "VK_OEM_CLEAR", "", ""]],
          n = [],
          i = [];
        for (const r of e) {
          const [s, o, a, l, c, u, d, h, p] = r;
          if (i[o] || (i[o] = !0, nVo[o] = a, iVo[a] = o, rVo[a.toLowerCase()] = o, s && (Jse[o] = l, l !== 0 && l !== 3 && l !== 5 && l !== 4 && l !== 6 && l !== 57 && (Svn[l] = o))), !n[l]) {
            if (n[l] = !0, !c) throw new Error(`String representation missing for key code ${l} around scan code ${a}`);
            $oi.define(l, c), dIr.define(l, h || c), hIr.define(l, p || h || c);
          }
          u && (tVo[u] = l), d && (pIr[d] = l);
        }
        Svn[3] = 46;
      })(), (t => {
        function e(a) {
          return $oi.keyCodeToStr(a);
        }
        t.toString = e;
        function n(a) {
          return $oi.strToKeyCode(a);
        }
        t.fromString = n;
        function i(a) {
          return dIr.keyCodeToStr(a);
        }
        t.toUserSettingsUS = i;
        function r(a) {
          return hIr.keyCodeToStr(a);
        }
        t.toUserSettingsGeneral = r;
        function s(a) {
          return dIr.strToKeyCode(a) || hIr.strToKeyCode(a);
        }
        t.fromUserSettings = s;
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
          return $oi.keyCodeToStr(a);
        }
        t.toElectronAccelerator = o;
      })(D6 || (D6 = {})), dt = (t => (t[t.CtrlCmd = 2048] = "CtrlCmd", t[t.Shift = 1024] = "Shift", t[t.Alt = 512] = "Alt", t[t.WinCtrl = 256] = "WinCtrl", t))(dt || {}), wf = 2091, ag = 2096;
    }
  }),
  kvn,
  jte,
  Eyt = L({
    "canIUse.js"() {
      "use strict";

      E(), R_(), Ns(), Ri(), kvn = (t => (t[t.Always = 0] = "Always", t[t.FullScreen = 1] = "FullScreen", t[t.None = 2] = "None", t))(kvn || {}), jte = {
        clipboard: {
          writeText: vw || document.queryCommandSupported && document.queryCommandSupported("copy") || !!(navigator && navigator.clipboard && navigator.clipboard.writeText),
          readText: vw || !!(navigator && navigator.clipboard && navigator.clipboard.readText)
        },
        keyboard: vw || Jzo() ? 0 : navigator.keyboard || Zke ? 1 : 2,
        touch: "ontouchstart" in Ut || navigator.maxTouchPoints > 0,
        pointerEvents: Ut.PointerEvent && ("ontouchstart" in Ut || navigator.maxTouchPoints > 0)
      };
    }
  });
function wvn(t, e) {
  if (typeof t == "number") {
    if (t === 0) return null;
    const n = (t & 65535) >>> 0,
      i = (t & 4294901760) >>> 16;
    return i !== 0 ? new a7t([mIr(n, e), mIr(i, e)]) : new a7t([mIr(n, e)]);
  } else {
    const n = [];
    for (let i = 0; i < t.length; i++) n.push(mIr(t[i], e));
    return new a7t(n);
  }
}
function mIr(t, e) {
  const n = !!(t & 2048),
    i = !!(t & 256),
    r = e === 2 ? i : n,
    s = !!(t & 1024),
    o = !!(t & 512),
    a = e === 2 ? n : i,
    l = t & 255;
  return new eoe(r, s, o, a, l);
}
var eoe,
  Jtt,
  a7t,
  hYd,
  pYd,
  Jke = L({
    "keybindings.js"() {
      "use strict";

      E(), bi(), eoe = class Oly {
        constructor(e, n, i, r, s) {
          this.ctrlKey = e, this.shiftKey = n, this.altKey = i, this.metaKey = r, this.keyCode = s;
        }
        equals(e) {
          return e instanceof Oly && this.ctrlKey === e.ctrlKey && this.shiftKey === e.shiftKey && this.altKey === e.altKey && this.metaKey === e.metaKey && this.keyCode === e.keyCode;
        }
        getHashCode() {
          const e = this.ctrlKey ? "1" : "0",
            n = this.shiftKey ? "1" : "0",
            i = this.altKey ? "1" : "0",
            r = this.metaKey ? "1" : "0";
          return `K${e}${n}${i}${r}${this.keyCode}`;
        }
        isModifierKey() {
          return this.keyCode === 0 || this.keyCode === 5 || this.keyCode === 57 || this.keyCode === 6 || this.keyCode === 4;
        }
        toKeybinding() {
          return new a7t([this]);
        }
        isDuplicateModifierCase() {
          return this.ctrlKey && this.keyCode === 5 || this.shiftKey && this.keyCode === 4 || this.altKey && this.keyCode === 6 || this.metaKey && this.keyCode === 57;
        }
      }, Jtt = class Fly {
        constructor(e, n, i, r, s) {
          this.ctrlKey = e, this.shiftKey = n, this.altKey = i, this.metaKey = r, this.scanCode = s;
        }
        equals(e) {
          return e instanceof Fly && this.ctrlKey === e.ctrlKey && this.shiftKey === e.shiftKey && this.altKey === e.altKey && this.metaKey === e.metaKey && this.scanCode === e.scanCode;
        }
        getHashCode() {
          const e = this.ctrlKey ? "1" : "0",
            n = this.shiftKey ? "1" : "0",
            i = this.altKey ? "1" : "0",
            r = this.metaKey ? "1" : "0";
          return `S${e}${n}${i}${r}${this.scanCode}`;
        }
        isDuplicateModifierCase() {
          return this.ctrlKey && (this.scanCode === 157 || this.scanCode === 161) || this.shiftKey && (this.scanCode === 158 || this.scanCode === 162) || this.altKey && (this.scanCode === 159 || this.scanCode === 163) || this.metaKey && (this.scanCode === 160 || this.scanCode === 164);
        }
      }, a7t = class {
        constructor(t) {
          if (t.length === 0) throw _S("chords");
          this.chords = t;
        }
        getHashCode() {
          let t = "";
          for (let e = 0, n = this.chords.length; e < n; e++) e !== 0 && (t += ";"), t += this.chords[e].getHashCode();
          return t;
        }
        equals(t) {
          if (t === null || this.chords.length !== t.chords.length) return !1;
          for (let e = 0; e < this.chords.length; e++) if (!this.chords[e].equals(t.chords[e])) return !1;
          return !0;
        }
      }, hYd = class {
        constructor(t, e, n, i, r, s) {
          this.ctrlKey = t, this.shiftKey = e, this.altKey = n, this.metaKey = i, this.keyLabel = r, this.keyAriaLabel = s;
        }
      }, pYd = class {};
    }
  });
function ja1(t) {
  if (t.charCode) {
    const n = String.fromCharCode(t.charCode).toUpperCase();
    return D6.fromString(n);
  }
  const e = t.keyCode;
  if (e === 3) return 7;
  if (I8) switch (e) {
    case 59:
      return 85;
    case 60:
      if (n_) return 97;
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
      if (vr) return 57;
      break;
  } else if (Cyt) {
    if (vr && e === 93) return 57;
    if (!vr && e === 92) return 57;
  }
  return tVo[e] || 0;
}
function $a1(t) {
  const e = [];
  return t.ctrlKey && e.push("ctrl"), t.shiftKey && e.push("shift"), t.altKey && e.push("alt"), t.metaKey && e.push("meta"), `modifiers: [${e.join(",")}], code: ${t.code}, keyCode: ${t.keyCode}, key: ${t.key}`;
}
function Ha1(t) {
  const e = [];
  return t.ctrlKey && e.push("ctrl"), t.shiftKey && e.push("shift"), t.altKey && e.push("alt"), t.metaKey && e.push("meta"), `modifiers: [${e.join(",")}], code: ${t.code}, keyCode: ${t.keyCode} ('${D6.toString(t.keyCode)}')`;
}
var mYd,
  fYd,
  gYd,
  vYd,
  tv,
  iT = L({
    "keyboardEvent.js"() {
      "use strict";

      E(), R_(), Oa(), Jke(), Ri(), mYd = vr ? 256 : 2048, fYd = 512, gYd = 1024, vYd = vr ? 2048 : 256, tv = class {
        constructor(t) {
          this._standardKeyboardEventBrand = !0;
          const e = t;
          this.browserEvent = e, this.target = e.target, this.ctrlKey = e.ctrlKey, this.shiftKey = e.shiftKey, this.altKey = e.altKey, this.metaKey = e.metaKey, this.altGraphKey = e.getModifierState?.("AltGraph"), this.keyCode = ja1(e), this.code = e.code, this.ctrlKey = this.ctrlKey || this.keyCode === 5, this.altKey = this.altKey || this.keyCode === 6, this.shiftKey = this.shiftKey || this.keyCode === 4, this.metaKey = this.metaKey || this.keyCode === 57, this._asKeybinding = this._computeKeybinding(), this._asKeyCodeChord = this._computeKeyCodeChord();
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
        equals(t) {
          return this._asKeybinding === t;
        }
        _computeKeybinding() {
          let t = 0;
          this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (t = this.keyCode);
          let e = 0;
          return this.ctrlKey && (e |= mYd), this.altKey && (e |= fYd), this.shiftKey && (e |= gYd), this.metaKey && (e |= vYd), e |= t, e;
        }
        _computeKeyCodeChord() {
          let t = 0;
          return this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (t = this.keyCode), new eoe(this.ctrlKey, this.shiftKey, this.altKey, this.metaKey, t);
        }
      };
    }
  });
function Wa1(t) {
  if (!t.parent || t.parent === t) return null;
  try {
    const e = t.location,
      n = t.parent.location;
    if (e.origin !== "null" && n.origin !== "null" && e.origin !== n.origin) return null;
  } catch {
    return null;
  }
  return t.parent;
}
async function _Yd(t, e) {
  if (!crypto.subtle) throw new Error("'crypto.subtle' is not available so webviews will not work. This is likely because the editor is not running in a secure context (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  const n = JSON.stringify({
      parentOrigin: t,
      salt: e
    }),
    r = new TextEncoder().encode(n),
    s = await crypto.subtle.digest("sha-256", r);
  return Ga1(s);
}
function Ga1(t) {
  const n = Array.from(new Uint8Array(t)).map(i => i.toString(16).padStart(2, "0")).join("");
  return BigInt(`0x${n}`).toString(32).padStart(52, "0");
}