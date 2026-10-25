var AsyncIterPushable = class {
    constructor(e, a) {
      this.timeoutMs = e, this.queue = [], this.waiter = void 0, this.wakeWaiter = void 0, this._end = !1, this._overflowed = !1, this.e = void 0, this._maxQueueSize = a?.maxQueueSize, this._onOverflow = a?.onOverflow;
    }
    get size() {
      return this.queue.length;
    }
    push(e) {
      if (this._maxQueueSize !== void 0 && this.queue.length >= this._maxQueueSize) {
        if (!this._overflowed) {
          this._overflowed = !0;
          const a = this._onOverflow ? this._onOverflow(this.queue.length, this._maxQueueSize) : new Error(`AsyncIterPushable: queue overflow (size=${this.queue.length}, max=${this._maxQueueSize})`);
          this.error(a);
        }
        return;
      }
      this.queue.push(e), this.wake();
    }
    end() {
      this._end = !0, this.wake();
    }
    error(e) {
      this.e ??= e, this.wake();
    }
    wake() {
      const e = this.wakeWaiter;
      e !== void 0 && (this.waiter = void 0, this.wakeWaiter = void 0, e());
    }
    [Symbol.asyncIterator]() {
      return {
        next: () => this.e !== void 0 ? Promise.reject(this.e) : this.queue.length > 0 ? Promise.resolve({
          done: !1,
          value: this.queue.shift()
        }) : this._end ? Promise.resolve({
          done: !0,
          value: void 0
        }) : this.waitForNext()
      };
    }
    async waitForNext() {
      this.waiter === void 0 && (this.waiter = new Promise(n => {
        this.wakeWaiter = n;
      }));
      const e = this.waiter;
      let a = !1;
      if (this.timeoutMs === void 0 ? await e : a = await raceAgainstTimeout(e, this.timeoutMs), this.e !== void 0) throw this.e;
      if (this.queue.length > 0) return {
        done: !1,
        value: this.queue.shift()
      };
      if (a || this._end) return this.waiter === e && (this.waiter = void 0, this.wakeWaiter = void 0), {
        done: !0,
        value: void 0
      };
      throw new Error("AsyncIterPushable: should not be here");
    }
  },
  BurstCoalescer = class {
    constructor(e, a = {}) {
      this._task = e, this._counters = new Map(), this._queues = new Map(), this._burstThreshold = a.burstThreshold ?? 100, this._windowMs = a.windowMs ?? 1e3, this._now = a.now ?? Date.now;
    }
    queue(e, a) {
      let n = this._queues.get(e);
      if (!n) {
        if (!this._noteBurst(e)) return this._task(e, a);
        n = {
          inFlight: !1
        }, this._queues.set(e, n);
      }
      return this._enqueue(e, n, a);
    }
    _noteBurst(e) {
      let a = this._counters.get(e);
      return a || (a = new IntervalCounter(this._windowMs, this._now), this._counters.set(e, a)), a.increment() < this._burstThreshold ? !1 : (this._counters.delete(e), !0);
    }
    _enqueue(e, a, n) {
      if (a.pending) return a.pending.args = n, a.pending.deferred.p;
      const t = new DeferredPromise();
      return a.pending = {
        args: n,
        deferred: t
      }, this._flush(e, a), t.p;
    }
    _flush(e, a) {
      if (a.inFlight) return;
      const n = a.pending;
      if (!n) {
        this._queues.delete(e);
        return;
      }
      a.pending = void 0, a.inFlight = !0;
      let t;
      try {
        t = Promise.resolve(this._task(e, n.args));
      } catch (s) {
        t = Promise.reject(s);
      }
      t.then(s => {
        n.deferred.complete(s), a.inFlight = !1, this._flush(e, a);
      }, s => {
        n.deferred.error(s), a.inFlight = !1, this._flush(e, a);
      });
    }
  },
  ScrollbarVisibility = (e => (e[e.Auto = 1] = "Auto", e[e.Hidden = 2] = "Hidden", e[e.Visible = 3] = "Visible", e))(ScrollbarVisibility || {}),
  EDITOR_MODEL_DEFAULTS = {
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
  },
  product,
  vscodeGlobal2 = globalThis.vscode;
if (typeof vscodeGlobal2 < "u" && typeof vscodeGlobal2.context < "u") {
  const e = vscodeGlobal2.context.configuration();
  if (e) product = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
} else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
  if (product = globalThis._VSCODE_PRODUCT_JSON, env.VSCODE_DEV, env.VSCODE_DEV_ONBOARDING && Object.assign(product, {
    nameShort: `${product.nameShort} Onboarding`,
    nameLong: `${product.nameLong} Onboarding`,
    dataFolderName: `${product.dataFolderName}-onboarding`,
    serverDataFolderName: product.serverDataFolderName ? `${product.serverDataFolderName}-onboarding` : void 0
  }), !product.version) {
    const e = globalThis._VSCODE_PACKAGE_JSON;
    Object.assign(product, {
      version: e.version
    });
  }
} else product = {}, Object.keys(product).length === 0 && Object.assign(product, {
  version: "1.94.0-dev",
  nameShort: "Cursor Dev",
  nameLong: "Cursor Dev",
  applicationName: "cursor",
  dataFolderName: ".cursor",
  urlProtocol: "cursor",
  reportIssueUrl: "https://github.com/getcursor/cursor/issues/new",
  licenseName: "MIT",
  licenseUrl: "https://github.com/getcursor/cursor/",
  serverLicenseUrl: "https://github.com/getcursor/cursor/"
});
var product_default = product,
  MINIMAP_GUTTER_WIDTH = 8,
  ComputeOptionsMemory = class {
    constructor() {
      this.stableMinimapLayoutInput = null, this.stableFitMaxMinimapScale = 0, this.stableFitRemainingWidth = 0;
    }
  },
  BaseEditorOption = class {
    constructor(e, a, n, t) {
      this.id = e, this.name = a, this.defaultValue = n, this.schema = t;
    }
    applyUpdate(e, a) {
      return applyUpdate(e, a);
    }
    compute(e, a, n) {
      return n;
    }
  },
  ApplyUpdateResult = class {
    constructor(e, a) {
      this.newValue = e, this.didChange = a;
    }
  };
function applyUpdate(e, a) {
  if (typeof e != "object" || typeof a != "object" || !e || !a) return new ApplyUpdateResult(a, e !== a);
  if (Array.isArray(e) || Array.isArray(a)) {
    const t = Array.isArray(e) && Array.isArray(a) && equals(e, a);
    return new ApplyUpdateResult(a, !t);
  }
  let n = !1;
  for (const t in a) if (a.hasOwnProperty(t)) {
    const s = applyUpdate(e[t], a[t]);
    s.didChange && (e[t] = s.newValue, n = !0);
  }
  return new ApplyUpdateResult(e, n);
}
var ComputedEditorOption = class {
    constructor(e) {
      this.schema = void 0, this.id = e, this.name = "_never_", this.defaultValue = void 0;
    }
    applyUpdate(e, a) {
      return applyUpdate(e, a);
    }
    validate(e) {
      return this.defaultValue;
    }
  },
  SimpleEditorOption = class {
    constructor(e, a, n, t) {
      this.id = e, this.name = a, this.defaultValue = n, this.schema = t;
    }
    applyUpdate(e, a) {
      return applyUpdate(e, a);
    }
    validate(e) {
      return typeof e > "u" ? this.defaultValue : e;
    }
    compute(e, a, n) {
      return n;
    }
  };
function boolean(e, a) {
  return typeof e > "u" ? a : e === "false" ? !1 : !!e;
}
var EditorBooleanOption = class extends SimpleEditorOption {
  constructor(e, a, n, t = void 0) {
    typeof t < "u" && (t.type = "boolean", t.default = n), super(e, a, n, t);
  }
  validate(e) {
    return boolean(e, this.defaultValue);
  }
};
function clampedInt(e, a, n, t) {
  if (typeof e > "u") return a;
  let s = parseInt(e, 10);
  return isNaN(s) ? a : (s = Math.max(n, s), s = Math.min(t, s), s | 0);
}
var EditorIntOption = class vs extends SimpleEditorOption {
    static clampedInt(a, n, t, s) {
      return clampedInt(a, n, t, s);
    }
    constructor(a, n, t, s, r, o = void 0) {
      typeof o < "u" && (o.type = "integer", o.default = t, o.minimum = s, o.maximum = r), super(a, n, t, o), this.minimum = s, this.maximum = r;
    }
    validate(a) {
      return vs.clampedInt(a, this.defaultValue, this.minimum, this.maximum);
    }
  },
  EditorFloatOption = class hs extends SimpleEditorOption {
    static clamp(a, n, t) {
      return a < n ? n : a > t ? t : a;
    }
    static float(a, n) {
      if (typeof a == "number") return a;
      if (typeof a > "u") return n;
      const t = parseFloat(a);
      return isNaN(t) ? n : t;
    }
    constructor(a, n, t, s, r) {
      typeof r < "u" && (r.type = "number", r.default = t), super(a, n, t, r), this.validationFn = s;
    }
    validate(a) {
      return this.validationFn(hs.float(a, this.defaultValue));
    }
  },
  EditorStringOption = class Es extends SimpleEditorOption {
    static string(a, n) {
      return typeof a != "string" ? n : a;
    }
    constructor(a, n, t, s = void 0) {
      typeof s < "u" && (s.type = "string", s.default = t), super(a, n, t, s);
    }
    validate(a) {
      return Es.string(a, this.defaultValue);
    }
  };
function stringSet(e, a, n, t) {
  return typeof e != "string" ? a : t && e in t ? t[e] : n.indexOf(e) === -1 ? a : e;
}
var EditorStringEnumOption = class extends SimpleEditorOption {
    constructor(e, a, n, t, s = void 0) {
      typeof s < "u" && (s.type = "string", s.enum = t, s.default = n), super(e, a, n, s), this._allowedValues = t;
    }
    validate(e) {
      return stringSet(e, this.defaultValue, this._allowedValues);
    }
  },
  EditorEnumOption = class extends BaseEditorOption {
    constructor(e, a, n, t, s, r, o = void 0) {
      typeof o < "u" && (o.type = "string", o.enum = s, o.default = t), super(e, a, n, o), this._allowedValues = s, this._convert = r;
    }
    validate(e) {
      return typeof e != "string" ? this.defaultValue : this._allowedValues.indexOf(e) === -1 ? this.defaultValue : this._convert(e);
    }
  };
function _autoIndentFromString(e) {
  switch (e) {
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
var EditorAccessibilitySupport = class extends BaseEditorOption {
    constructor() {
      super(2, "accessibilitySupport", 0, {
        type: "string",
        enum: ["auto", "on", "off"],
        enumDescriptions: [localize(322, null), localize(323, null), localize(324, null)],
        default: "auto",
        tags: ["accessibility"],
        description: localize(325, null)
      });
    }
    validate(e) {
      switch (e) {
        case "auto":
          return 0;
        case "off":
          return 1;
        case "on":
          return 2;
      }
      return this.defaultValue;
    }
    compute(e, a, n) {
      return n === 0 ? e.accessibilitySupport : n;
    }
  },
  EditorComments = class extends BaseEditorOption {
    constructor() {
      const e = {
        insertSpace: !0,
        ignoreEmptyLines: !0
      };
      super(23, "comments", e, {
        "editor.comments.insertSpace": {
          type: "boolean",
          default: e.insertSpace,
          description: localize(326, null)
        },
        "editor.comments.ignoreEmptyLines": {
          type: "boolean",
          default: e.ignoreEmptyLines,
          description: localize(327, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        insertSpace: boolean(a.insertSpace, this.defaultValue.insertSpace),
        ignoreEmptyLines: boolean(a.ignoreEmptyLines, this.defaultValue.ignoreEmptyLines)
      };
    }
  };
function cursorBlinkingStyleFromString(e) {
  switch (e) {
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
var TextEditorCursorStyle = (e => (e[e.Line = 1] = "Line", e[e.Block = 2] = "Block", e[e.Underline = 3] = "Underline", e[e.LineThin = 4] = "LineThin", e[e.BlockOutline = 5] = "BlockOutline", e[e.UnderlineThin = 6] = "UnderlineThin", e))(TextEditorCursorStyle || {});
function cursorStyleFromString(e) {
  switch (e) {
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
var EditorClassName = class extends ComputedEditorOption {
    constructor() {
      super(148);
    }
    compute(e, a, n) {
      const t = ["monaco-editor"];
      return a.get(41) && t.push(a.get(41)), e.extraEditorClassName && t.push(e.extraEditorClassName), a.get(75) === "default" ? t.push("mouse-default") : a.get(75) === "copy" && t.push("mouse-copy"), a.get(116) && t.push("showUnused"), a.get(145) && t.push("showDeprecated"), t.join(" ");
    }
  },
  EditorEmptySelectionClipboard = class extends EditorBooleanOption {
    constructor() {
      super(38, "emptySelectionClipboard", !0, {
        description: localize(328, null)
      });
    }
    compute(e, a, n) {
      return n && e.emptySelectionClipboard;
    }
  },
  EditorFind = class extends BaseEditorOption {
    constructor() {
      const e = {
        cursorMoveOnType: !0,
        seedSearchStringFromSelection: "always",
        autoFindInSelection: "never",
        globalFindClipboard: !1,
        addExtraSpaceOnTop: !0,
        loop: !0,
        history: "workspace",
        replaceHistory: "workspace"
      };
      super(43, "find", e, {
        "editor.find.cursorMoveOnType": {
          type: "boolean",
          default: e.cursorMoveOnType,
          description: localize(329, null)
        },
        "editor.find.seedSearchStringFromSelection": {
          type: "string",
          enum: ["never", "always", "selection"],
          default: e.seedSearchStringFromSelection,
          enumDescriptions: [localize(330, null), localize(331, null), localize(332, null)],
          description: localize(333, null)
        },
        "editor.find.autoFindInSelection": {
          type: "string",
          enum: ["never", "always", "multiline"],
          default: e.autoFindInSelection,
          enumDescriptions: [localize(334, null), localize(335, null), localize(336, null)],
          description: localize(337, null)
        },
        "editor.find.globalFindClipboard": {
          type: "boolean",
          default: e.globalFindClipboard,
          description: localize(338, null),
          included: isMacintosh
        },
        "editor.find.addExtraSpaceOnTop": {
          type: "boolean",
          default: e.addExtraSpaceOnTop,
          description: localize(339, null)
        },
        "editor.find.loop": {
          type: "boolean",
          default: e.loop,
          description: localize(340, null)
        },
        "editor.find.history": {
          type: "string",
          enum: ["never", "workspace"],
          default: "workspace",
          enumDescriptions: [localize(341, null), localize(342, null)],
          description: localize(343, null)
        },
        "editor.find.replaceHistory": {
          type: "string",
          enum: ["never", "workspace"],
          default: "workspace",
          enumDescriptions: [localize(344, null), localize(345, null)],
          description: localize(346, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        cursorMoveOnType: boolean(a.cursorMoveOnType, this.defaultValue.cursorMoveOnType),
        seedSearchStringFromSelection: typeof e.seedSearchStringFromSelection == "boolean" ? e.seedSearchStringFromSelection ? "always" : "never" : stringSet(a.seedSearchStringFromSelection, this.defaultValue.seedSearchStringFromSelection, ["never", "always", "selection"]),
        autoFindInSelection: typeof e.autoFindInSelection == "boolean" ? e.autoFindInSelection ? "always" : "never" : stringSet(a.autoFindInSelection, this.defaultValue.autoFindInSelection, ["never", "always", "multiline"]),
        globalFindClipboard: boolean(a.globalFindClipboard, this.defaultValue.globalFindClipboard),
        addExtraSpaceOnTop: boolean(a.addExtraSpaceOnTop, this.defaultValue.addExtraSpaceOnTop),
        loop: boolean(a.loop, this.defaultValue.loop),
        history: stringSet(a.history, this.defaultValue.history, ["never", "workspace"]),
        replaceHistory: stringSet(a.replaceHistory, this.defaultValue.replaceHistory, ["never", "workspace"])
      };
    }
  },
  _EditorFontLigatures = class $e extends BaseEditorOption {
    constructor() {
      super(53, "fontLigatures", $e.OFF, {
        anyOf: [{
          type: "boolean",
          description: localize(347, null)
        }, {
          type: "string",
          description: localize(348, null)
        }],
        description: localize(349, null),
        default: !1
      });
    }
    validate(a) {
      return typeof a > "u" ? this.defaultValue : typeof a == "string" ? a === "false" || a.length === 0 ? $e.OFF : a === "true" ? $e.ON : a : a ? $e.ON : $e.OFF;
    }
  };
_EditorFontLigatures.OFF = '"liga" off, "calt" off', _EditorFontLigatures.ON = '"liga" on, "calt" on';
var EditorFontLigatures = _EditorFontLigatures,
  _EditorFontVariations = class Ye extends BaseEditorOption {
    constructor() {
      super(56, "fontVariations", Ye.OFF, {
        anyOf: [{
          type: "boolean",
          description: localize(350, null)
        }, {
          type: "string",
          description: localize(351, null)
        }],
        description: localize(352, null),
        default: !1
      });
    }
    validate(a) {
      return typeof a > "u" ? this.defaultValue : typeof a == "string" ? a === "false" ? Ye.OFF : a === "true" ? Ye.TRANSLATE : a : a ? Ye.TRANSLATE : Ye.OFF;
    }
    compute(a, n, t) {
      return a.fontInfo.fontVariationSettings;
    }
  };
_EditorFontVariations.OFF = "normal", _EditorFontVariations.TRANSLATE = "translate";
var EditorFontVariations = _EditorFontVariations,
  EditorFontInfo = class extends ComputedEditorOption {
    constructor() {
      super(52);
    }
    compute(e, a, n) {
      return e.fontInfo;
    }
  },
  EffectiveCursorStyle = class extends ComputedEditorOption {
    constructor() {
      super(147);
    }
    compute(e, a, n) {
      return e.inputMode === "overtype" ? a.get(84) : a.get(28);
    }
  },
  EffectiveExperimentalEditContextEnabled = class extends ComputedEditorOption {
    constructor() {
      super(157);
    }
    compute(e, a) {
      return typeof globalThis.EditContext == "function" && a.get(37);
    }
  },
  EditorFontSize = class extends SimpleEditorOption {
    constructor() {
      super(54, "fontSize", EDITOR_FONT_DEFAULTS.fontSize, {
        type: "number",
        minimum: 6,
        maximum: 100,
        default: EDITOR_FONT_DEFAULTS.fontSize,
        description: localize(353, null)
      });
    }
    validate(e) {
      const a = EditorFloatOption.float(e, this.defaultValue);
      return a === 0 ? EDITOR_FONT_DEFAULTS.fontSize : EditorFloatOption.clamp(a, 6, 100);
    }
    compute(e, a, n) {
      return e.fontInfo.fontSize;
    }
  },
  _EditorFontWeight = class ze extends BaseEditorOption {
    constructor() {
      super(55, "fontWeight", EDITOR_FONT_DEFAULTS.fontWeight, {
        anyOf: [{
          type: "number",
          minimum: ze.MINIMUM_VALUE,
          maximum: ze.MAXIMUM_VALUE,
          errorMessage: localize(354, null)
        }, {
          type: "string",
          pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
        }, {
          enum: ze.SUGGESTION_VALUES
        }],
        default: EDITOR_FONT_DEFAULTS.fontWeight,
        description: localize(355, null)
      });
    }
    validate(a) {
      return a === "normal" || a === "bold" ? a : String(EditorIntOption.clampedInt(a, EDITOR_FONT_DEFAULTS.fontWeight, ze.MINIMUM_VALUE, ze.MAXIMUM_VALUE));
    }
  };
_EditorFontWeight.SUGGESTION_VALUES = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], _EditorFontWeight.MINIMUM_VALUE = 1, _EditorFontWeight.MAXIMUM_VALUE = 1e3;