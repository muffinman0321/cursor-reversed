var ve,
  Go,
  zyi,
  d_n,
  Kyi,
  Yyi,
  Sns,
  Xyi,
  kns,
  wns,
  Cns,
  SV,
  pY,
  KFt,
  UP,
  Me,
  Pd,
  Th,
  Hr = W({
    "keyCodes.js"() {
      "use strict";

      I(), ve = (e => (e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.Unknown = 0] = "Unknown", e[e.Backspace = 1] = "Backspace", e[e.Tab = 2] = "Tab", e[e.Enter = 3] = "Enter", e[e.Shift = 4] = "Shift", e[e.Ctrl = 5] = "Ctrl", e[e.Alt = 6] = "Alt", e[e.PauseBreak = 7] = "PauseBreak", e[e.CapsLock = 8] = "CapsLock", e[e.Escape = 9] = "Escape", e[e.Space = 10] = "Space", e[e.PageUp = 11] = "PageUp", e[e.PageDown = 12] = "PageDown", e[e.End = 13] = "End", e[e.Home = 14] = "Home", e[e.LeftArrow = 15] = "LeftArrow", e[e.UpArrow = 16] = "UpArrow", e[e.RightArrow = 17] = "RightArrow", e[e.DownArrow = 18] = "DownArrow", e[e.Insert = 19] = "Insert", e[e.Delete = 20] = "Delete", e[e.Digit0 = 21] = "Digit0", e[e.Digit1 = 22] = "Digit1", e[e.Digit2 = 23] = "Digit2", e[e.Digit3 = 24] = "Digit3", e[e.Digit4 = 25] = "Digit4", e[e.Digit5 = 26] = "Digit5", e[e.Digit6 = 27] = "Digit6", e[e.Digit7 = 28] = "Digit7", e[e.Digit8 = 29] = "Digit8", e[e.Digit9 = 30] = "Digit9", e[e.KeyA = 31] = "KeyA", e[e.KeyB = 32] = "KeyB", e[e.KeyC = 33] = "KeyC", e[e.KeyD = 34] = "KeyD", e[e.KeyE = 35] = "KeyE", e[e.KeyF = 36] = "KeyF", e[e.KeyG = 37] = "KeyG", e[e.KeyH = 38] = "KeyH", e[e.KeyI = 39] = "KeyI", e[e.KeyJ = 40] = "KeyJ", e[e.KeyK = 41] = "KeyK", e[e.KeyL = 42] = "KeyL", e[e.KeyM = 43] = "KeyM", e[e.KeyN = 44] = "KeyN", e[e.KeyO = 45] = "KeyO", e[e.KeyP = 46] = "KeyP", e[e.KeyQ = 47] = "KeyQ", e[e.KeyR = 48] = "KeyR", e[e.KeyS = 49] = "KeyS", e[e.KeyT = 50] = "KeyT", e[e.KeyU = 51] = "KeyU", e[e.KeyV = 52] = "KeyV", e[e.KeyW = 53] = "KeyW", e[e.KeyX = 54] = "KeyX", e[e.KeyY = 55] = "KeyY", e[e.KeyZ = 56] = "KeyZ", e[e.Meta = 57] = "Meta", e[e.ContextMenu = 58] = "ContextMenu", e[e.F1 = 59] = "F1", e[e.F2 = 60] = "F2", e[e.F3 = 61] = "F3", e[e.F4 = 62] = "F4", e[e.F5 = 63] = "F5", e[e.F6 = 64] = "F6", e[e.F7 = 65] = "F7", e[e.F8 = 66] = "F8", e[e.F9 = 67] = "F9", e[e.F10 = 68] = "F10", e[e.F11 = 69] = "F11", e[e.F12 = 70] = "F12", e[e.F13 = 71] = "F13", e[e.F14 = 72] = "F14", e[e.F15 = 73] = "F15", e[e.F16 = 74] = "F16", e[e.F17 = 75] = "F17", e[e.F18 = 76] = "F18", e[e.F19 = 77] = "F19", e[e.F20 = 78] = "F20", e[e.F21 = 79] = "F21", e[e.F22 = 80] = "F22", e[e.F23 = 81] = "F23", e[e.F24 = 82] = "F24", e[e.NumLock = 83] = "NumLock", e[e.ScrollLock = 84] = "ScrollLock", e[e.Semicolon = 85] = "Semicolon", e[e.Equal = 86] = "Equal", e[e.Comma = 87] = "Comma", e[e.Minus = 88] = "Minus", e[e.Period = 89] = "Period", e[e.Slash = 90] = "Slash", e[e.Backquote = 91] = "Backquote", e[e.BracketLeft = 92] = "BracketLeft", e[e.Backslash = 93] = "Backslash", e[e.BracketRight = 94] = "BracketRight", e[e.Quote = 95] = "Quote", e[e.OEM_8 = 96] = "OEM_8", e[e.IntlBackslash = 97] = "IntlBackslash", e[e.Numpad0 = 98] = "Numpad0", e[e.Numpad1 = 99] = "Numpad1", e[e.Numpad2 = 100] = "Numpad2", e[e.Numpad3 = 101] = "Numpad3", e[e.Numpad4 = 102] = "Numpad4", e[e.Numpad5 = 103] = "Numpad5", e[e.Numpad6 = 104] = "Numpad6", e[e.Numpad7 = 105] = "Numpad7", e[e.Numpad8 = 106] = "Numpad8", e[e.Numpad9 = 107] = "Numpad9", e[e.NumpadMultiply = 108] = "NumpadMultiply", e[e.NumpadAdd = 109] = "NumpadAdd", e[e.NUMPAD_SEPARATOR = 110] = "NUMPAD_SEPARATOR", e[e.NumpadSubtract = 111] = "NumpadSubtract", e[e.NumpadDecimal = 112] = "NumpadDecimal", e[e.NumpadDivide = 113] = "NumpadDivide", e[e.KEY_IN_COMPOSITION = 114] = "KEY_IN_COMPOSITION", e[e.ABNT_C1 = 115] = "ABNT_C1", e[e.ABNT_C2 = 116] = "ABNT_C2", e[e.AudioVolumeMute = 117] = "AudioVolumeMute", e[e.AudioVolumeUp = 118] = "AudioVolumeUp", e[e.AudioVolumeDown = 119] = "AudioVolumeDown", e[e.BrowserSearch = 120] = "BrowserSearch", e[e.BrowserHome = 121] = "BrowserHome", e[e.BrowserBack = 122] = "BrowserBack", e[e.BrowserForward = 123] = "BrowserForward", e[e.MediaTrackNext = 124] = "MediaTrackNext", e[e.MediaTrackPrevious = 125] = "MediaTrackPrevious", e[e.MediaStop = 126] = "MediaStop", e[e.MediaPlayPause = 127] = "MediaPlayPause", e[e.LaunchMediaPlayer = 128] = "LaunchMediaPlayer", e[e.LaunchMail = 129] = "LaunchMail", e[e.LaunchApp2 = 130] = "LaunchApp2", e[e.Clear = 131] = "Clear", e[e.MAX_VALUE = 132] = "MAX_VALUE", e))(ve || {}), Go = (e => (e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.None = 0] = "None", e[e.Hyper = 1] = "Hyper", e[e.Super = 2] = "Super", e[e.Fn = 3] = "Fn", e[e.FnLock = 4] = "FnLock", e[e.Suspend = 5] = "Suspend", e[e.Resume = 6] = "Resume", e[e.Turbo = 7] = "Turbo", e[e.Sleep = 8] = "Sleep", e[e.WakeUp = 9] = "WakeUp", e[e.KeyA = 10] = "KeyA", e[e.KeyB = 11] = "KeyB", e[e.KeyC = 12] = "KeyC", e[e.KeyD = 13] = "KeyD", e[e.KeyE = 14] = "KeyE", e[e.KeyF = 15] = "KeyF", e[e.KeyG = 16] = "KeyG", e[e.KeyH = 17] = "KeyH", e[e.KeyI = 18] = "KeyI", e[e.KeyJ = 19] = "KeyJ", e[e.KeyK = 20] = "KeyK", e[e.KeyL = 21] = "KeyL", e[e.KeyM = 22] = "KeyM", e[e.KeyN = 23] = "KeyN", e[e.KeyO = 24] = "KeyO", e[e.KeyP = 25] = "KeyP", e[e.KeyQ = 26] = "KeyQ", e[e.KeyR = 27] = "KeyR", e[e.KeyS = 28] = "KeyS", e[e.KeyT = 29] = "KeyT", e[e.KeyU = 30] = "KeyU", e[e.KeyV = 31] = "KeyV", e[e.KeyW = 32] = "KeyW", e[e.KeyX = 33] = "KeyX", e[e.KeyY = 34] = "KeyY", e[e.KeyZ = 35] = "KeyZ", e[e.Digit1 = 36] = "Digit1", e[e.Digit2 = 37] = "Digit2", e[e.Digit3 = 38] = "Digit3", e[e.Digit4 = 39] = "Digit4", e[e.Digit5 = 40] = "Digit5", e[e.Digit6 = 41] = "Digit6", e[e.Digit7 = 42] = "Digit7", e[e.Digit8 = 43] = "Digit8", e[e.Digit9 = 44] = "Digit9", e[e.Digit0 = 45] = "Digit0", e[e.Enter = 46] = "Enter", e[e.Escape = 47] = "Escape", e[e.Backspace = 48] = "Backspace", e[e.Tab = 49] = "Tab", e[e.Space = 50] = "Space", e[e.Minus = 51] = "Minus", e[e.Equal = 52] = "Equal", e[e.BracketLeft = 53] = "BracketLeft", e[e.BracketRight = 54] = "BracketRight", e[e.Backslash = 55] = "Backslash", e[e.IntlHash = 56] = "IntlHash", e[e.Semicolon = 57] = "Semicolon", e[e.Quote = 58] = "Quote", e[e.Backquote = 59] = "Backquote", e[e.Comma = 60] = "Comma", e[e.Period = 61] = "Period", e[e.Slash = 62] = "Slash", e[e.CapsLock = 63] = "CapsLock", e[e.F1 = 64] = "F1", e[e.F2 = 65] = "F2", e[e.F3 = 66] = "F3", e[e.F4 = 67] = "F4", e[e.F5 = 68] = "F5", e[e.F6 = 69] = "F6", e[e.F7 = 70] = "F7", e[e.F8 = 71] = "F8", e[e.F9 = 72] = "F9", e[e.F10 = 73] = "F10", e[e.F11 = 74] = "F11", e[e.F12 = 75] = "F12", e[e.PrintScreen = 76] = "PrintScreen", e[e.ScrollLock = 77] = "ScrollLock", e[e.Pause = 78] = "Pause", e[e.Insert = 79] = "Insert", e[e.Home = 80] = "Home", e[e.PageUp = 81] = "PageUp", e[e.Delete = 82] = "Delete", e[e.End = 83] = "End", e[e.PageDown = 84] = "PageDown", e[e.ArrowRight = 85] = "ArrowRight", e[e.ArrowLeft = 86] = "ArrowLeft", e[e.ArrowDown = 87] = "ArrowDown", e[e.ArrowUp = 88] = "ArrowUp", e[e.NumLock = 89] = "NumLock", e[e.NumpadDivide = 90] = "NumpadDivide", e[e.NumpadMultiply = 91] = "NumpadMultiply", e[e.NumpadSubtract = 92] = "NumpadSubtract", e[e.NumpadAdd = 93] = "NumpadAdd", e[e.NumpadEnter = 94] = "NumpadEnter", e[e.Numpad1 = 95] = "Numpad1", e[e.Numpad2 = 96] = "Numpad2", e[e.Numpad3 = 97] = "Numpad3", e[e.Numpad4 = 98] = "Numpad4", e[e.Numpad5 = 99] = "Numpad5", e[e.Numpad6 = 100] = "Numpad6", e[e.Numpad7 = 101] = "Numpad7", e[e.Numpad8 = 102] = "Numpad8", e[e.Numpad9 = 103] = "Numpad9", e[e.Numpad0 = 104] = "Numpad0", e[e.NumpadDecimal = 105] = "NumpadDecimal", e[e.IntlBackslash = 106] = "IntlBackslash", e[e.ContextMenu = 107] = "ContextMenu", e[e.Power = 108] = "Power", e[e.NumpadEqual = 109] = "NumpadEqual", e[e.F13 = 110] = "F13", e[e.F14 = 111] = "F14", e[e.F15 = 112] = "F15", e[e.F16 = 113] = "F16", e[e.F17 = 114] = "F17", e[e.F18 = 115] = "F18", e[e.F19 = 116] = "F19", e[e.F20 = 117] = "F20", e[e.F21 = 118] = "F21", e[e.F22 = 119] = "F22", e[e.F23 = 120] = "F23", e[e.F24 = 121] = "F24", e[e.Open = 122] = "Open", e[e.Help = 123] = "Help", e[e.Select = 124] = "Select", e[e.Again = 125] = "Again", e[e.Undo = 126] = "Undo", e[e.Cut = 127] = "Cut", e[e.Copy = 128] = "Copy", e[e.Paste = 129] = "Paste", e[e.Find = 130] = "Find", e[e.AudioVolumeMute = 131] = "AudioVolumeMute", e[e.AudioVolumeUp = 132] = "AudioVolumeUp", e[e.AudioVolumeDown = 133] = "AudioVolumeDown", e[e.NumpadComma = 134] = "NumpadComma", e[e.IntlRo = 135] = "IntlRo", e[e.KanaMode = 136] = "KanaMode", e[e.IntlYen = 137] = "IntlYen", e[e.Convert = 138] = "Convert", e[e.NonConvert = 139] = "NonConvert", e[e.Lang1 = 140] = "Lang1", e[e.Lang2 = 141] = "Lang2", e[e.Lang3 = 142] = "Lang3", e[e.Lang4 = 143] = "Lang4", e[e.Lang5 = 144] = "Lang5", e[e.Abort = 145] = "Abort", e[e.Props = 146] = "Props", e[e.NumpadParenLeft = 147] = "NumpadParenLeft", e[e.NumpadParenRight = 148] = "NumpadParenRight", e[e.NumpadBackspace = 149] = "NumpadBackspace", e[e.NumpadMemoryStore = 150] = "NumpadMemoryStore", e[e.NumpadMemoryRecall = 151] = "NumpadMemoryRecall", e[e.NumpadMemoryClear = 152] = "NumpadMemoryClear", e[e.NumpadMemoryAdd = 153] = "NumpadMemoryAdd", e[e.NumpadMemorySubtract = 154] = "NumpadMemorySubtract", e[e.NumpadClear = 155] = "NumpadClear", e[e.NumpadClearEntry = 156] = "NumpadClearEntry", e[e.ControlLeft = 157] = "ControlLeft", e[e.ShiftLeft = 158] = "ShiftLeft", e[e.AltLeft = 159] = "AltLeft", e[e.MetaLeft = 160] = "MetaLeft", e[e.ControlRight = 161] = "ControlRight", e[e.ShiftRight = 162] = "ShiftRight", e[e.AltRight = 163] = "AltRight", e[e.MetaRight = 164] = "MetaRight", e[e.BrightnessUp = 165] = "BrightnessUp", e[e.BrightnessDown = 166] = "BrightnessDown", e[e.MediaPlay = 167] = "MediaPlay", e[e.MediaRecord = 168] = "MediaRecord", e[e.MediaFastForward = 169] = "MediaFastForward", e[e.MediaRewind = 170] = "MediaRewind", e[e.MediaTrackNext = 171] = "MediaTrackNext", e[e.MediaTrackPrevious = 172] = "MediaTrackPrevious", e[e.MediaStop = 173] = "MediaStop", e[e.Eject = 174] = "Eject", e[e.MediaPlayPause = 175] = "MediaPlayPause", e[e.MediaSelect = 176] = "MediaSelect", e[e.LaunchMail = 177] = "LaunchMail", e[e.LaunchApp2 = 178] = "LaunchApp2", e[e.LaunchApp1 = 179] = "LaunchApp1", e[e.SelectTask = 180] = "SelectTask", e[e.LaunchScreenSaver = 181] = "LaunchScreenSaver", e[e.BrowserSearch = 182] = "BrowserSearch", e[e.BrowserHome = 183] = "BrowserHome", e[e.BrowserBack = 184] = "BrowserBack", e[e.BrowserForward = 185] = "BrowserForward", e[e.BrowserStop = 186] = "BrowserStop", e[e.BrowserRefresh = 187] = "BrowserRefresh", e[e.BrowserFavorites = 188] = "BrowserFavorites", e[e.ZoomToggle = 189] = "ZoomToggle", e[e.MailReply = 190] = "MailReply", e[e.MailForward = 191] = "MailForward", e[e.MailSend = 192] = "MailSend", e[e.MAX_VALUE = 193] = "MAX_VALUE", e))(Go || {}), zyi = class {
        constructor() {
          this._keyCodeToStr = [], this._strToKeyCode = Object.create(null);
        }
        define(e, t) {
          this._keyCodeToStr[e] = t, this._strToKeyCode[t.toLowerCase()] = e;
        }
        keyCodeToStr(e) {
          return this._keyCodeToStr[e];
        }
        strToKeyCode(e) {
          return this._strToKeyCode[e.toLowerCase()] || 0;
        }
      }, d_n = new zyi(), Kyi = new zyi(), Yyi = new zyi(), Sns = new Array(230), Xyi = {}, kns = [], wns = Object.create(null), Cns = Object.create(null), SV = {
        lowerCaseToEnum: e => Cns[e] || 0,
        toEnum: e => wns[e] || 0,
        toString: e => kns[e] || "None"
      }, pY = [], KFt = [];
      for (let e = 0; e <= 193; e++) pY[e] = -1;
      for (let e = 0; e <= 132; e++) KFt[e] = -1;
      (function () {
        const t = [[1, 0, "None", 0, "unknown", 0, "VK_UNKNOWN", "", ""], [1, 1, "Hyper", 0, "", 0, "", "", ""], [1, 2, "Super", 0, "", 0, "", "", ""], [1, 3, "Fn", 0, "", 0, "", "", ""], [1, 4, "FnLock", 0, "", 0, "", "", ""], [1, 5, "Suspend", 0, "", 0, "", "", ""], [1, 6, "Resume", 0, "", 0, "", "", ""], [1, 7, "Turbo", 0, "", 0, "", "", ""], [1, 8, "Sleep", 0, "", 0, "VK_SLEEP", "", ""], [1, 9, "WakeUp", 0, "", 0, "", "", ""], [0, 10, "KeyA", 31, "A", 65, "VK_A", "", ""], [0, 11, "KeyB", 32, "B", 66, "VK_B", "", ""], [0, 12, "KeyC", 33, "C", 67, "VK_C", "", ""], [0, 13, "KeyD", 34, "D", 68, "VK_D", "", ""], [0, 14, "KeyE", 35, "E", 69, "VK_E", "", ""], [0, 15, "KeyF", 36, "F", 70, "VK_F", "", ""], [0, 16, "KeyG", 37, "G", 71, "VK_G", "", ""], [0, 17, "KeyH", 38, "H", 72, "VK_H", "", ""], [0, 18, "KeyI", 39, "I", 73, "VK_I", "", ""], [0, 19, "KeyJ", 40, "J", 74, "VK_J", "", ""], [0, 20, "KeyK", 41, "K", 75, "VK_K", "", ""], [0, 21, "KeyL", 42, "L", 76, "VK_L", "", ""], [0, 22, "KeyM", 43, "M", 77, "VK_M", "", ""], [0, 23, "KeyN", 44, "N", 78, "VK_N", "", ""], [0, 24, "KeyO", 45, "O", 79, "VK_O", "", ""], [0, 25, "KeyP", 46, "P", 80, "VK_P", "", ""], [0, 26, "KeyQ", 47, "Q", 81, "VK_Q", "", ""], [0, 27, "KeyR", 48, "R", 82, "VK_R", "", ""], [0, 28, "KeyS", 49, "S", 83, "VK_S", "", ""], [0, 29, "KeyT", 50, "T", 84, "VK_T", "", ""], [0, 30, "KeyU", 51, "U", 85, "VK_U", "", ""], [0, 31, "KeyV", 52, "V", 86, "VK_V", "", ""], [0, 32, "KeyW", 53, "W", 87, "VK_W", "", ""], [0, 33, "KeyX", 54, "X", 88, "VK_X", "", ""], [0, 34, "KeyY", 55, "Y", 89, "VK_Y", "", ""], [0, 35, "KeyZ", 56, "Z", 90, "VK_Z", "", ""], [0, 36, "Digit1", 22, "1", 49, "VK_1", "", ""], [0, 37, "Digit2", 23, "2", 50, "VK_2", "", ""], [0, 38, "Digit3", 24, "3", 51, "VK_3", "", ""], [0, 39, "Digit4", 25, "4", 52, "VK_4", "", ""], [0, 40, "Digit5", 26, "5", 53, "VK_5", "", ""], [0, 41, "Digit6", 27, "6", 54, "VK_6", "", ""], [0, 42, "Digit7", 28, "7", 55, "VK_7", "", ""], [0, 43, "Digit8", 29, "8", 56, "VK_8", "", ""], [0, 44, "Digit9", 30, "9", 57, "VK_9", "", ""], [0, 45, "Digit0", 21, "0", 48, "VK_0", "", ""], [1, 46, "Enter", 3, "Enter", 13, "VK_RETURN", "", ""], [1, 47, "Escape", 9, "Escape", 27, "VK_ESCAPE", "", ""], [1, 48, "Backspace", 1, "Backspace", 8, "VK_BACK", "", ""], [1, 49, "Tab", 2, "Tab", 9, "VK_TAB", "", ""], [1, 50, "Space", 10, "Space", 32, "VK_SPACE", "", ""], [0, 51, "Minus", 88, "-", 189, "VK_OEM_MINUS", "-", "OEM_MINUS"], [0, 52, "Equal", 86, "=", 187, "VK_OEM_PLUS", "=", "OEM_PLUS"], [0, 53, "BracketLeft", 92, "[", 219, "VK_OEM_4", "[", "OEM_4"], [0, 54, "BracketRight", 94, "]", 221, "VK_OEM_6", "]", "OEM_6"], [0, 55, "Backslash", 93, "\\", 220, "VK_OEM_5", "\\", "OEM_5"], [0, 56, "IntlHash", 0, "", 0, "", "", ""], [0, 57, "Semicolon", 85, ";", 186, "VK_OEM_1", ";", "OEM_1"], [0, 58, "Quote", 95, "'", 222, "VK_OEM_7", "'", "OEM_7"], [0, 59, "Backquote", 91, "`", 192, "VK_OEM_3", "`", "OEM_3"], [0, 60, "Comma", 87, ",", 188, "VK_OEM_COMMA", ",", "OEM_COMMA"], [0, 61, "Period", 89, ".", 190, "VK_OEM_PERIOD", ".", "OEM_PERIOD"], [0, 62, "Slash", 90, "/", 191, "VK_OEM_2", "/", "OEM_2"], [1, 63, "CapsLock", 8, "CapsLock", 20, "VK_CAPITAL", "", ""], [1, 64, "F1", 59, "F1", 112, "VK_F1", "", ""], [1, 65, "F2", 60, "F2", 113, "VK_F2", "", ""], [1, 66, "F3", 61, "F3", 114, "VK_F3", "", ""], [1, 67, "F4", 62, "F4", 115, "VK_F4", "", ""], [1, 68, "F5", 63, "F5", 116, "VK_F5", "", ""], [1, 69, "F6", 64, "F6", 117, "VK_F6", "", ""], [1, 70, "F7", 65, "F7", 118, "VK_F7", "", ""], [1, 71, "F8", 66, "F8", 119, "VK_F8", "", ""], [1, 72, "F9", 67, "F9", 120, "VK_F9", "", ""], [1, 73, "F10", 68, "F10", 121, "VK_F10", "", ""], [1, 74, "F11", 69, "F11", 122, "VK_F11", "", ""], [1, 75, "F12", 70, "F12", 123, "VK_F12", "", ""], [1, 76, "PrintScreen", 0, "", 0, "", "", ""], [1, 77, "ScrollLock", 84, "ScrollLock", 145, "VK_SCROLL", "", ""], [1, 78, "Pause", 7, "PauseBreak", 19, "VK_PAUSE", "", ""], [1, 79, "Insert", 19, "Insert", 45, "VK_INSERT", "", ""], [1, 80, "Home", 14, "Home", 36, "VK_HOME", "", ""], [1, 81, "PageUp", 11, "PageUp", 33, "VK_PRIOR", "", ""], [1, 82, "Delete", 20, "Delete", 46, "VK_DELETE", "", ""], [1, 83, "End", 13, "End", 35, "VK_END", "", ""], [1, 84, "PageDown", 12, "PageDown", 34, "VK_NEXT", "", ""], [1, 85, "ArrowRight", 17, "RightArrow", 39, "VK_RIGHT", "Right", ""], [1, 86, "ArrowLeft", 15, "LeftArrow", 37, "VK_LEFT", "Left", ""], [1, 87, "ArrowDown", 18, "DownArrow", 40, "VK_DOWN", "Down", ""], [1, 88, "ArrowUp", 16, "UpArrow", 38, "VK_UP", "Up", ""], [1, 89, "NumLock", 83, "NumLock", 144, "VK_NUMLOCK", "", ""], [1, 90, "NumpadDivide", 113, "NumPad_Divide", 111, "VK_DIVIDE", "", ""], [1, 91, "NumpadMultiply", 108, "NumPad_Multiply", 106, "VK_MULTIPLY", "", ""], [1, 92, "NumpadSubtract", 111, "NumPad_Subtract", 109, "VK_SUBTRACT", "", ""], [1, 93, "NumpadAdd", 109, "NumPad_Add", 107, "VK_ADD", "", ""], [1, 94, "NumpadEnter", 3, "", 0, "", "", ""], [1, 95, "Numpad1", 99, "NumPad1", 97, "VK_NUMPAD1", "", ""], [1, 96, "Numpad2", 100, "NumPad2", 98, "VK_NUMPAD2", "", ""], [1, 97, "Numpad3", 101, "NumPad3", 99, "VK_NUMPAD3", "", ""], [1, 98, "Numpad4", 102, "NumPad4", 100, "VK_NUMPAD4", "", ""], [1, 99, "Numpad5", 103, "NumPad5", 101, "VK_NUMPAD5", "", ""], [1, 100, "Numpad6", 104, "NumPad6", 102, "VK_NUMPAD6", "", ""], [1, 101, "Numpad7", 105, "NumPad7", 103, "VK_NUMPAD7", "", ""], [1, 102, "Numpad8", 106, "NumPad8", 104, "VK_NUMPAD8", "", ""], [1, 103, "Numpad9", 107, "NumPad9", 105, "VK_NUMPAD9", "", ""], [1, 104, "Numpad0", 98, "NumPad0", 96, "VK_NUMPAD0", "", ""], [1, 105, "NumpadDecimal", 112, "NumPad_Decimal", 110, "VK_DECIMAL", "", ""], [0, 106, "IntlBackslash", 97, "OEM_102", 226, "VK_OEM_102", "", ""], [1, 107, "ContextMenu", 58, "ContextMenu", 93, "", "", ""], [1, 108, "Power", 0, "", 0, "", "", ""], [1, 109, "NumpadEqual", 0, "", 0, "", "", ""], [1, 110, "F13", 71, "F13", 124, "VK_F13", "", ""], [1, 111, "F14", 72, "F14", 125, "VK_F14", "", ""], [1, 112, "F15", 73, "F15", 126, "VK_F15", "", ""], [1, 113, "F16", 74, "F16", 127, "VK_F16", "", ""], [1, 114, "F17", 75, "F17", 128, "VK_F17", "", ""], [1, 115, "F18", 76, "F18", 129, "VK_F18", "", ""], [1, 116, "F19", 77, "F19", 130, "VK_F19", "", ""], [1, 117, "F20", 78, "F20", 131, "VK_F20", "", ""], [1, 118, "F21", 79, "F21", 132, "VK_F21", "", ""], [1, 119, "F22", 80, "F22", 133, "VK_F22", "", ""], [1, 120, "F23", 81, "F23", 134, "VK_F23", "", ""], [1, 121, "F24", 82, "F24", 135, "VK_F24", "", ""], [1, 122, "Open", 0, "", 0, "", "", ""], [1, 123, "Help", 0, "", 0, "", "", ""], [1, 124, "Select", 0, "", 0, "", "", ""], [1, 125, "Again", 0, "", 0, "", "", ""], [1, 126, "Undo", 0, "", 0, "", "", ""], [1, 127, "Cut", 0, "", 0, "", "", ""], [1, 128, "Copy", 0, "", 0, "", "", ""], [1, 129, "Paste", 0, "", 0, "", "", ""], [1, 130, "Find", 0, "", 0, "", "", ""], [1, 131, "AudioVolumeMute", 117, "AudioVolumeMute", 173, "VK_VOLUME_MUTE", "", ""], [1, 132, "AudioVolumeUp", 118, "AudioVolumeUp", 175, "VK_VOLUME_UP", "", ""], [1, 133, "AudioVolumeDown", 119, "AudioVolumeDown", 174, "VK_VOLUME_DOWN", "", ""], [1, 134, "NumpadComma", 110, "NumPad_Separator", 108, "VK_SEPARATOR", "", ""], [0, 135, "IntlRo", 115, "ABNT_C1", 193, "VK_ABNT_C1", "", ""], [1, 136, "KanaMode", 0, "", 0, "", "", ""], [0, 137, "IntlYen", 0, "", 0, "", "", ""], [1, 138, "Convert", 0, "", 0, "", "", ""], [1, 139, "NonConvert", 0, "", 0, "", "", ""], [1, 140, "Lang1", 0, "", 0, "", "", ""], [1, 141, "Lang2", 0, "", 0, "", "", ""], [1, 142, "Lang3", 0, "", 0, "", "", ""], [1, 143, "Lang4", 0, "", 0, "", "", ""], [1, 144, "Lang5", 0, "", 0, "", "", ""], [1, 145, "Abort", 0, "", 0, "", "", ""], [1, 146, "Props", 0, "", 0, "", "", ""], [1, 147, "NumpadParenLeft", 0, "", 0, "", "", ""], [1, 148, "NumpadParenRight", 0, "", 0, "", "", ""], [1, 149, "NumpadBackspace", 0, "", 0, "", "", ""], [1, 150, "NumpadMemoryStore", 0, "", 0, "", "", ""], [1, 151, "NumpadMemoryRecall", 0, "", 0, "", "", ""], [1, 152, "NumpadMemoryClear", 0, "", 0, "", "", ""], [1, 153, "NumpadMemoryAdd", 0, "", 0, "", "", ""], [1, 154, "NumpadMemorySubtract", 0, "", 0, "", "", ""], [1, 155, "NumpadClear", 131, "Clear", 12, "VK_CLEAR", "", ""], [1, 156, "NumpadClearEntry", 0, "", 0, "", "", ""], [1, 0, "", 5, "Ctrl", 17, "VK_CONTROL", "", ""], [1, 0, "", 4, "Shift", 16, "VK_SHIFT", "", ""], [1, 0, "", 6, "Alt", 18, "VK_MENU", "", ""], [1, 0, "", 57, "Meta", 91, "VK_COMMAND", "", ""], [1, 157, "ControlLeft", 5, "", 0, "VK_LCONTROL", "", ""], [1, 158, "ShiftLeft", 4, "", 0, "VK_LSHIFT", "", ""], [1, 159, "AltLeft", 6, "", 0, "VK_LMENU", "", ""], [1, 160, "MetaLeft", 57, "", 0, "VK_LWIN", "", ""], [1, 161, "ControlRight", 5, "", 0, "VK_RCONTROL", "", ""], [1, 162, "ShiftRight", 4, "", 0, "VK_RSHIFT", "", ""], [1, 163, "AltRight", 6, "", 0, "VK_RMENU", "", ""], [1, 164, "MetaRight", 57, "", 0, "VK_RWIN", "", ""], [1, 165, "BrightnessUp", 0, "", 0, "", "", ""], [1, 166, "BrightnessDown", 0, "", 0, "", "", ""], [1, 167, "MediaPlay", 0, "", 0, "", "", ""], [1, 168, "MediaRecord", 0, "", 0, "", "", ""], [1, 169, "MediaFastForward", 0, "", 0, "", "", ""], [1, 170, "MediaRewind", 0, "", 0, "", "", ""], [1, 171, "MediaTrackNext", 124, "MediaTrackNext", 176, "VK_MEDIA_NEXT_TRACK", "", ""], [1, 172, "MediaTrackPrevious", 125, "MediaTrackPrevious", 177, "VK_MEDIA_PREV_TRACK", "", ""], [1, 173, "MediaStop", 126, "MediaStop", 178, "VK_MEDIA_STOP", "", ""], [1, 174, "Eject", 0, "", 0, "", "", ""], [1, 175, "MediaPlayPause", 127, "MediaPlayPause", 179, "VK_MEDIA_PLAY_PAUSE", "", ""], [1, 176, "MediaSelect", 128, "LaunchMediaPlayer", 181, "VK_MEDIA_LAUNCH_MEDIA_SELECT", "", ""], [1, 177, "LaunchMail", 129, "LaunchMail", 180, "VK_MEDIA_LAUNCH_MAIL", "", ""], [1, 178, "LaunchApp2", 130, "LaunchApp2", 183, "VK_MEDIA_LAUNCH_APP2", "", ""], [1, 179, "LaunchApp1", 0, "", 0, "VK_MEDIA_LAUNCH_APP1", "", ""], [1, 180, "SelectTask", 0, "", 0, "", "", ""], [1, 181, "LaunchScreenSaver", 0, "", 0, "", "", ""], [1, 182, "BrowserSearch", 120, "BrowserSearch", 170, "VK_BROWSER_SEARCH", "", ""], [1, 183, "BrowserHome", 121, "BrowserHome", 172, "VK_BROWSER_HOME", "", ""], [1, 184, "BrowserBack", 122, "BrowserBack", 166, "VK_BROWSER_BACK", "", ""], [1, 185, "BrowserForward", 123, "BrowserForward", 167, "VK_BROWSER_FORWARD", "", ""], [1, 186, "BrowserStop", 0, "", 0, "VK_BROWSER_STOP", "", ""], [1, 187, "BrowserRefresh", 0, "", 0, "VK_BROWSER_REFRESH", "", ""], [1, 188, "BrowserFavorites", 0, "", 0, "VK_BROWSER_FAVORITES", "", ""], [1, 189, "ZoomToggle", 0, "", 0, "", "", ""], [1, 190, "MailReply", 0, "", 0, "", "", ""], [1, 191, "MailForward", 0, "", 0, "", "", ""], [1, 192, "MailSend", 0, "", 0, "", "", ""], [1, 0, "", 114, "KeyInComposition", 229, "", "", ""], [1, 0, "", 116, "ABNT_C2", 194, "VK_ABNT_C2", "", ""], [1, 0, "", 96, "OEM_8", 223, "VK_OEM_8", "", ""], [1, 0, "", 0, "", 0, "VK_KANA", "", ""], [1, 0, "", 0, "", 0, "VK_HANGUL", "", ""], [1, 0, "", 0, "", 0, "VK_JUNJA", "", ""], [1, 0, "", 0, "", 0, "VK_FINAL", "", ""], [1, 0, "", 0, "", 0, "VK_HANJA", "", ""], [1, 0, "", 0, "", 0, "VK_KANJI", "", ""], [1, 0, "", 0, "", 0, "VK_CONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_NONCONVERT", "", ""], [1, 0, "", 0, "", 0, "VK_ACCEPT", "", ""], [1, 0, "", 0, "", 0, "VK_MODECHANGE", "", ""], [1, 0, "", 0, "", 0, "VK_SELECT", "", ""], [1, 0, "", 0, "", 0, "VK_PRINT", "", ""], [1, 0, "", 0, "", 0, "VK_EXECUTE", "", ""], [1, 0, "", 0, "", 0, "VK_SNAPSHOT", "", ""], [1, 0, "", 0, "", 0, "VK_HELP", "", ""], [1, 0, "", 0, "", 0, "VK_APPS", "", ""], [1, 0, "", 0, "", 0, "VK_PROCESSKEY", "", ""], [1, 0, "", 0, "", 0, "VK_PACKET", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_SBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_DBE_DBCSCHAR", "", ""], [1, 0, "", 0, "", 0, "VK_ATTN", "", ""], [1, 0, "", 0, "", 0, "VK_CRSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EXSEL", "", ""], [1, 0, "", 0, "", 0, "VK_EREOF", "", ""], [1, 0, "", 0, "", 0, "VK_PLAY", "", ""], [1, 0, "", 0, "", 0, "VK_ZOOM", "", ""], [1, 0, "", 0, "", 0, "VK_NONAME", "", ""], [1, 0, "", 0, "", 0, "VK_PA1", "", ""], [1, 0, "", 0, "", 0, "VK_OEM_CLEAR", "", ""]],
          n = [],
          i = [];
        for (const r of t) {
          const [s, o, a, c, l, u, h, p, g] = r;
          if (i[o] || (i[o] = !0, kns[o] = a, wns[a] = o, Cns[a.toLowerCase()] = o, s && (pY[o] = c, c !== 0 && c !== 3 && c !== 5 && c !== 4 && c !== 6 && c !== 57 && (KFt[c] = o))), !n[c]) {
            if (n[c] = !0, !l) throw new Error(`String representation missing for key code ${c} around scan code ${a}`);
            d_n.define(c, l), Kyi.define(c, p || l), Yyi.define(c, g || p || l);
          }
          u && (Sns[u] = c), h && (Xyi[h] = c);
        }
        KFt[3] = 46;
      })(), (e => {
        function t(a) {
          return d_n.keyCodeToStr(a);
        }
        e.toString = t;
        function n(a) {
          return d_n.strToKeyCode(a);
        }
        e.fromString = n;
        function i(a) {
          return Kyi.keyCodeToStr(a);
        }
        e.toUserSettingsUS = i;
        function r(a) {
          return Yyi.keyCodeToStr(a);
        }
        e.toUserSettingsGeneral = r;
        function s(a) {
          return Kyi.strToKeyCode(a) || Yyi.strToKeyCode(a);
        }
        e.fromUserSettings = s;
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
          return d_n.keyCodeToStr(a);
        }
        e.toElectronAccelerator = o;
      })(UP || (UP = {})), Me = (e => (e[e.CtrlCmd = 2048] = "CtrlCmd", e[e.Shift = 1024] = "Shift", e[e.Alt = 512] = "Alt", e[e.WinCtrl = 256] = "WinCtrl", e))(Me || {}), Pd = 2091, Th = 2096;
    }
  }),
  YFt,
  l$,
  sMe = W({
    "canIUse.js"() {
      "use strict";

      I(), e_(), ro(), qn(), YFt = (e => (e[e.Always = 0] = "Always", e[e.FullScreen = 1] = "FullScreen", e[e.None = 2] = "None", e))(YFt || {}), l$ = {
        clipboard: {
          writeText: rb || document.queryCommandSupported && document.queryCommandSupported("copy") || !!(navigator && navigator.clipboard && navigator.clipboard.writeText),
          readText: rb || !!(navigator && navigator.clipboard && navigator.clipboard.readText)
        },
        keyboard: rb || bns() ? 0 : navigator.keyboard || rue ? 1 : 2,
        touch: "ontouchstart" in rn || navigator.maxTouchPoints > 0,
        pointerEvents: rn.PointerEvent && ("ontouchstart" in rn || navigator.maxTouchPoints > 0)
      };
    }
  });
function XFt(e, t) {
  if (typeof e == "number") {
    if (e === 0) return null;
    const n = (e & 65535) >>> 0,
      i = (e & 4294901760) >>> 16;
    return i !== 0 ? new hgt([Zyi(n, t), Zyi(i, t)]) : new hgt([Zyi(n, t)]);
  } else {
    const n = [];
    for (let i = 0; i < e.length; i++) n.push(Zyi(e[i], t));
    return new hgt(n);
  }
}
function Zyi(e, t) {
  const n = !!(e & 2048),
    i = !!(e & 256),
    r = t === 2 ? i : n,
    s = !!(e & 1024),
    o = !!(e & 512),
    a = t === 2 ? n : i,
    c = e & 255;
  return new mY(r, s, o, a, c);
}
var mY,
  s9e,
  hgt,
  NUc,
  Tns,
  Xre = W({
    "keybindings.js"() {
      "use strict";

      I(), ii(), mY = class oKm {
        constructor(t, n, i, r, s) {
          this.ctrlKey = t, this.shiftKey = n, this.altKey = i, this.metaKey = r, this.keyCode = s;
        }
        equals(t) {
          return t instanceof oKm && this.ctrlKey === t.ctrlKey && this.shiftKey === t.shiftKey && this.altKey === t.altKey && this.metaKey === t.metaKey && this.keyCode === t.keyCode;
        }
        getHashCode() {
          const t = this.ctrlKey ? "1" : "0",
            n = this.shiftKey ? "1" : "0",
            i = this.altKey ? "1" : "0",
            r = this.metaKey ? "1" : "0";
          return `K${t}${n}${i}${r}${this.keyCode}`;
        }
        isModifierKey() {
          return this.keyCode === 0 || this.keyCode === 5 || this.keyCode === 57 || this.keyCode === 6 || this.keyCode === 4;
        }
        toKeybinding() {
          return new hgt([this]);
        }
        isDuplicateModifierCase() {
          return this.ctrlKey && this.keyCode === 5 || this.shiftKey && this.keyCode === 4 || this.altKey && this.keyCode === 6 || this.metaKey && this.keyCode === 57;
        }
      }, s9e = class aKm {
        constructor(t, n, i, r, s) {
          this.ctrlKey = t, this.shiftKey = n, this.altKey = i, this.metaKey = r, this.scanCode = s;
        }
        equals(t) {
          return t instanceof aKm && this.ctrlKey === t.ctrlKey && this.shiftKey === t.shiftKey && this.altKey === t.altKey && this.metaKey === t.metaKey && this.scanCode === t.scanCode;
        }
        getHashCode() {
          const t = this.ctrlKey ? "1" : "0",
            n = this.shiftKey ? "1" : "0",
            i = this.altKey ? "1" : "0",
            r = this.metaKey ? "1" : "0";
          return `S${t}${n}${i}${r}${this.scanCode}`;
        }
        isDuplicateModifierCase() {
          return this.ctrlKey && (this.scanCode === 157 || this.scanCode === 161) || this.shiftKey && (this.scanCode === 158 || this.scanCode === 162) || this.altKey && (this.scanCode === 159 || this.scanCode === 163) || this.metaKey && (this.scanCode === 160 || this.scanCode === 164);
        }
      }, hgt = class {
        constructor(e) {
          if (e.length === 0) throw C_("chords");
          this.chords = e;
        }
        getHashCode() {
          let e = "";
          for (let t = 0, n = this.chords.length; t < n; t++) t !== 0 && (e += ";"), e += this.chords[t].getHashCode();
          return e;
        }
        equals(e) {
          if (e === null || this.chords.length !== e.chords.length) return !1;
          for (let t = 0; t < this.chords.length; t++) if (!this.chords[t].equals(e.chords[t])) return !1;
          return !0;
        }
      }, NUc = class {
        constructor(e, t, n, i, r, s) {
          this.ctrlKey = e, this.shiftKey = t, this.altKey = n, this.metaKey = i, this.keyLabel = r, this.keyAriaLabel = s;
        }
      }, Tns = class {};
    }
  });
function r8g(e) {
  if (e.charCode) {
    const n = String.fromCharCode(e.charCode).toUpperCase();
    return UP.fromString(n);
  }
  const t = e.keyCode;
  if (t === 3) return 7;
  if (w5) switch (t) {
    case 59:
      return 85;
    case 60:
      if (ff) return 97;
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
      if (Di) return 57;
      break;
  } else if (nYe) {
    if (Di && t === 93) return 57;
    if (!Di && t === 92) return 57;
  }
  return Sns[t] || 0;
}
function s8g(e) {
  const t = [];
  return e.ctrlKey && t.push("ctrl"), e.shiftKey && t.push("shift"), e.altKey && t.push("alt"), e.metaKey && t.push("meta"), `modifiers: [${t.join(",")}], code: ${e.code}, keyCode: ${e.keyCode}, key: ${e.key}`;
}
function o8g(e) {
  const t = [];
  return e.ctrlKey && t.push("ctrl"), e.shiftKey && t.push("shift"), e.altKey && t.push("alt"), e.metaKey && t.push("meta"), `modifiers: [${t.join(",")}], code: ${e.code}, keyCode: ${e.keyCode} ('${UP.toString(e.keyCode)}')`;
}
var OUc,
  FUc,
  BUc,
  UUc,
  Cu,
  jg = W({
    "keyboardEvent.js"() {
      "use strict";

      I(), e_(), Hr(), Xre(), qn(), OUc = Di ? 256 : 2048, FUc = 512, BUc = 1024, UUc = Di ? 2048 : 256, Cu = class {
        constructor(e) {
          this._standardKeyboardEventBrand = !0;
          const t = e;
          this.browserEvent = t, this.target = t.target, this.ctrlKey = t.ctrlKey, this.shiftKey = t.shiftKey, this.altKey = t.altKey, this.metaKey = t.metaKey, this.altGraphKey = t.getModifierState?.("AltGraph"), this.keyCode = r8g(t), this.code = t.code, this.ctrlKey = this.ctrlKey || this.keyCode === 5, this.altKey = this.altKey || this.keyCode === 6, this.shiftKey = this.shiftKey || this.keyCode === 4, this.metaKey = this.metaKey || this.keyCode === 57, this._asKeybinding = this._computeKeybinding(), this._asKeyCodeChord = this._computeKeyCodeChord();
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
          return this.ctrlKey && (t |= OUc), this.altKey && (t |= FUc), this.shiftKey && (t |= BUc), this.metaKey && (t |= UUc), t |= e, t;
        }
        _computeKeyCodeChord() {
          let e = 0;
          return this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57 && (e = this.keyCode), new mY(this.ctrlKey, this.shiftKey, this.altKey, this.metaKey, e);
        }
      };
    }
  });
function a8g(e) {
  if (!e.parent || e.parent === e) return null;
  try {
    const t = e.location,
      n = e.parent.location;
    if (t.origin !== "null" && n.origin !== "null" && t.origin !== n.origin) return null;
  } catch {
    return null;
  }
  return e.parent;
}
async function $Uc(e, t) {
  if (!crypto.subtle) throw new Error("'crypto.subtle' is not available so webviews will not work. This is likely because the editor is not running in a secure context (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
  const n = JSON.stringify({
      parentOrigin: e,
      salt: t
    }),
    r = new TextEncoder().encode(n),
    s = await crypto.subtle.digest("sha-256", r);
  return c8g(s);
}
function c8g(e) {
  const n = Array.from(new Uint8Array(e)).map(i => i.toString(16).padStart(2, "0")).join("");
  return BigInt(`0x${n}`).toString(32).padStart(52, "0");
}