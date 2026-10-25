var yEe = 8,
  CEe = class {
    constructor() {
      this.stableMinimapLayoutInput = null, this.stableFitMaxMinimapScale = 0, this.stableFitRemainingWidth = 0;
    }
  },
  In = class {
    constructor(e, n, a, r) {
      this.id = e, this.name = n, this.defaultValue = a, this.schema = r;
    }
    applyUpdate(e, n) {
      return Wh(e, n);
    }
    compute(e, n, a) {
      return a;
    }
  },
  Vh = class {
    constructor(e, n) {
      this.newValue = e, this.didChange = n;
    }
  };
function Wh(e, n) {
  if (typeof e != "object" || typeof n != "object" || !e || !n) return new Vh(n, e !== n);
  if (Array.isArray(e) || Array.isArray(n)) {
    const r = Array.isArray(e) && Array.isArray(n) && fr(e, n);
    return new Vh(n, !r);
  }
  let a = !1;
  for (const r in n) if (n.hasOwnProperty(r)) {
    const s = Wh(e[r], n[r]);
    s.didChange && (e[r] = s.newValue, a = !0);
  }
  return new Vh(e, a);
}
var ql = class {
    constructor(e) {
      this.schema = void 0, this.id = e, this.name = "_never_", this.defaultValue = void 0;
    }
    applyUpdate(e, n) {
      return Wh(e, n);
    }
    validate(e) {
      return this.defaultValue;
    }
  },
  Fc = class {
    constructor(e, n, a, r) {
      this.id = e, this.name = n, this.defaultValue = a, this.schema = r;
    }
    applyUpdate(e, n) {
      return Wh(e, n);
    }
    validate(e) {
      return typeof e > "u" ? this.defaultValue : e;
    }
    compute(e, n, a) {
      return a;
    }
  };
function fe(e, n) {
  return typeof e > "u" ? n : e === "false" ? !1 : !!e;
}
var He = class extends Fc {
  constructor(e, n, a, r = void 0) {
    typeof r < "u" && (r.type = "boolean", r.default = a), super(e, n, a, r);
  }
  validate(e) {
    return fe(e, this.defaultValue);
  }
};
function IEe(e, n, a, r) {
  if (typeof e > "u") return n;
  let s = parseInt(e, 10);
  return isNaN(s) ? n : (s = Math.max(a, s), s = Math.min(r, s), s | 0);
}
var Tn = class t_e extends Fc {
    static clampedInt(n, a, r, s) {
      return IEe(n, a, r, s);
    }
    constructor(n, a, r, s, o, i = void 0) {
      typeof i < "u" && (i.type = "integer", i.default = r, i.minimum = s, i.maximum = o), super(n, a, r, i), this.minimum = s, this.maximum = o;
    }
    validate(n) {
      return t_e.clampedInt(n, this.defaultValue, this.minimum, this.maximum);
    }
  },
  Ms = class r_e extends Fc {
    static clamp(n, a, r) {
      return n < a ? a : n > r ? r : n;
    }
    static float(n, a) {
      if (typeof n == "number") return n;
      if (typeof n > "u") return a;
      const r = parseFloat(n);
      return isNaN(r) ? a : r;
    }
    constructor(n, a, r, s, o) {
      typeof o < "u" && (o.type = "number", o.default = r), super(n, a, r, o), this.validationFn = s;
    }
    validate(n) {
      return this.validationFn(r_e.float(n, this.defaultValue));
    }
  },
  St = class s_e extends Fc {
    static string(n, a) {
      return typeof n != "string" ? a : n;
    }
    constructor(n, a, r, s = void 0) {
      typeof s < "u" && (s.type = "string", s.default = r), super(n, a, r, s);
    }
    validate(n) {
      return s_e.string(n, this.defaultValue);
    }
  };
function bn(e, n, a, r) {
  return typeof e != "string" ? n : r && e in r ? r[e] : a.indexOf(e) === -1 ? n : e;
}
var Nn = class extends Fc {
    constructor(e, n, a, r, s = void 0) {
      typeof s < "u" && (s.type = "string", s.enum = r, s.default = a), super(e, n, a, s), this._allowedValues = r;
    }
    validate(e) {
      return bn(e, this.defaultValue, this._allowedValues);
    }
  },
  bp = class extends In {
    constructor(e, n, a, r, s, o, i = void 0) {
      typeof i < "u" && (i.type = "string", i.enum = s, i.default = r), super(e, n, a, i), this._allowedValues = s, this._convert = o;
    }
    validate(e) {
      return typeof e != "string" ? this.defaultValue : this._allowedValues.indexOf(e) === -1 ? this.defaultValue : this._convert(e);
    }
  };
function AEe(e) {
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
var NEe = class extends In {
    constructor() {
      super(2, "accessibilitySupport", 0, {
        type: "string",
        enum: ["auto", "on", "off"],
        enumDescriptions: [h(322, null), h(323, null), h(324, null)],
        default: "auto",
        tags: ["accessibility"],
        description: h(325, null)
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
    compute(e, n, a) {
      return a === 0 ? e.accessibilitySupport : a;
    }
  },
  MEe = class extends In {
    constructor() {
      const e = {
        insertSpace: !0,
        ignoreEmptyLines: !0
      };
      super(23, "comments", e, {
        "editor.comments.insertSpace": {
          type: "boolean",
          default: e.insertSpace,
          description: h(326, null)
        },
        "editor.comments.ignoreEmptyLines": {
          type: "boolean",
          default: e.ignoreEmptyLines,
          description: h(327, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        insertSpace: fe(n.insertSpace, this.defaultValue.insertSpace),
        ignoreEmptyLines: fe(n.ignoreEmptyLines, this.defaultValue.ignoreEmptyLines)
      };
    }
  };
function OEe(e) {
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
var m5 = (e => (e[e.Line = 1] = "Line", e[e.Block = 2] = "Block", e[e.Underline = 3] = "Underline", e[e.LineThin = 4] = "LineThin", e[e.BlockOutline = 5] = "BlockOutline", e[e.UnderlineThin = 6] = "UnderlineThin", e))(m5 || {});
function c5(e) {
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
var PEe = class extends ql {
    constructor() {
      super(148);
    }
    compute(e, n, a) {
      const r = ["monaco-editor"];
      return n.get(41) && r.push(n.get(41)), e.extraEditorClassName && r.push(e.extraEditorClassName), n.get(75) === "default" ? r.push("mouse-default") : n.get(75) === "copy" && r.push("mouse-copy"), n.get(116) && r.push("showUnused"), n.get(145) && r.push("showDeprecated"), r.join(" ");
    }
  },
  bEe = class extends He {
    constructor() {
      super(38, "emptySelectionClipboard", !0, {
        description: h(328, null)
      });
    }
    compute(e, n, a) {
      return a && e.emptySelectionClipboard;
    }
  },
  DEe = class extends In {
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
          description: h(329, null)
        },
        "editor.find.seedSearchStringFromSelection": {
          type: "string",
          enum: ["never", "always", "selection"],
          default: e.seedSearchStringFromSelection,
          enumDescriptions: [h(330, null), h(331, null), h(332, null)],
          description: h(333, null)
        },
        "editor.find.autoFindInSelection": {
          type: "string",
          enum: ["never", "always", "multiline"],
          default: e.autoFindInSelection,
          enumDescriptions: [h(334, null), h(335, null), h(336, null)],
          description: h(337, null)
        },
        "editor.find.globalFindClipboard": {
          type: "boolean",
          default: e.globalFindClipboard,
          description: h(338, null),
          included: Ia
        },
        "editor.find.addExtraSpaceOnTop": {
          type: "boolean",
          default: e.addExtraSpaceOnTop,
          description: h(339, null)
        },
        "editor.find.loop": {
          type: "boolean",
          default: e.loop,
          description: h(340, null)
        },
        "editor.find.history": {
          type: "string",
          enum: ["never", "workspace"],
          default: "workspace",
          enumDescriptions: [h(341, null), h(342, null)],
          description: h(343, null)
        },
        "editor.find.replaceHistory": {
          type: "string",
          enum: ["never", "workspace"],
          default: "workspace",
          enumDescriptions: [h(344, null), h(345, null)],
          description: h(346, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        cursorMoveOnType: fe(n.cursorMoveOnType, this.defaultValue.cursorMoveOnType),
        seedSearchStringFromSelection: typeof e.seedSearchStringFromSelection == "boolean" ? e.seedSearchStringFromSelection ? "always" : "never" : bn(n.seedSearchStringFromSelection, this.defaultValue.seedSearchStringFromSelection, ["never", "always", "selection"]),
        autoFindInSelection: typeof e.autoFindInSelection == "boolean" ? e.autoFindInSelection ? "always" : "never" : bn(n.autoFindInSelection, this.defaultValue.autoFindInSelection, ["never", "always", "multiline"]),
        globalFindClipboard: fe(n.globalFindClipboard, this.defaultValue.globalFindClipboard),
        addExtraSpaceOnTop: fe(n.addExtraSpaceOnTop, this.defaultValue.addExtraSpaceOnTop),
        loop: fe(n.loop, this.defaultValue.loop),
        history: bn(n.history, this.defaultValue.history, ["never", "workspace"]),
        replaceHistory: bn(n.replaceHistory, this.defaultValue.replaceHistory, ["never", "workspace"])
      };
    }
  },
  NN = class ep extends In {
    constructor() {
      super(53, "fontLigatures", ep.OFF, {
        anyOf: [{
          type: "boolean",
          description: h(347, null)
        }, {
          type: "string",
          description: h(348, null)
        }],
        description: h(349, null),
        default: !1
      });
    }
    validate(n) {
      return typeof n > "u" ? this.defaultValue : typeof n == "string" ? n === "false" || n.length === 0 ? ep.OFF : n === "true" ? ep.ON : n : n ? ep.ON : ep.OFF;
    }
  };
NN.OFF = '"liga" off, "calt" off', NN.ON = '"liga" on, "calt" on';
var UEe = NN,
  MN = class np extends In {
    constructor() {
      super(56, "fontVariations", np.OFF, {
        anyOf: [{
          type: "boolean",
          description: h(350, null)
        }, {
          type: "string",
          description: h(351, null)
        }],
        description: h(352, null),
        default: !1
      });
    }
    validate(n) {
      return typeof n > "u" ? this.defaultValue : typeof n == "string" ? n === "false" ? np.OFF : n === "true" ? np.TRANSLATE : n : n ? np.TRANSLATE : np.OFF;
    }
    compute(n, a, r) {
      return n.fontInfo.fontVariationSettings;
    }
  };
MN.OFF = "normal", MN.TRANSLATE = "translate";
var wEe = MN,
  LEe = class extends ql {
    constructor() {
      super(52);
    }
    compute(e, n, a) {
      return e.fontInfo;
    }
  },
  GEe = class extends ql {
    constructor() {
      super(147);
    }
    compute(e, n, a) {
      return e.inputMode === "overtype" ? n.get(84) : n.get(28);
    }
  },
  xEe = class extends ql {
    constructor() {
      super(157);
    }
    compute(e, n) {
      return typeof globalThis.EditContext == "function" && n.get(37);
    }
  },
  BEe = class extends Fc {
    constructor() {
      super(54, "fontSize", Ao.fontSize, {
        type: "number",
        minimum: 6,
        maximum: 100,
        default: Ao.fontSize,
        description: h(353, null)
      });
    }
    validate(e) {
      const n = Ms.float(e, this.defaultValue);
      return n === 0 ? Ao.fontSize : Ms.clamp(n, 6, 100);
    }
    compute(e, n, a) {
      return e.fontInfo.fontSize;
    }
  },
  Kh = class ap extends In {
    constructor() {
      super(55, "fontWeight", Ao.fontWeight, {
        anyOf: [{
          type: "number",
          minimum: ap.MINIMUM_VALUE,
          maximum: ap.MAXIMUM_VALUE,
          errorMessage: h(354, null)
        }, {
          type: "string",
          pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
        }, {
          enum: ap.SUGGESTION_VALUES
        }],
        default: Ao.fontWeight,
        description: h(355, null)
      });
    }
    validate(n) {
      return n === "normal" || n === "bold" ? n : String(Tn.clampedInt(n, Ao.fontWeight, ap.MINIMUM_VALUE, ap.MAXIMUM_VALUE));
    }
  };
Kh.SUGGESTION_VALUES = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], Kh.MINIMUM_VALUE = 1, Kh.MAXIMUM_VALUE = 1e3;