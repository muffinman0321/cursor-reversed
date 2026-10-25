var nvr = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._languageService = e, this._extensionResourceLoaderService = t, this._extensionService = n, this._languageConfigurationService = i, this._done = new Map(), this._register(this._languageService.onDidRequestBasicLanguageFeatures(async r => {
      this._extensionService.whenInstalledExtensionsRegistered().then(() => {
        this._loadConfigurationsForMode(r);
      });
    })), this._register(this._languageService.onDidChange(() => {
      for (const [r] of this._done) this._loadConfigurationsForMode(r);
    }));
  }
  async _loadConfigurationsForMode(e) {
    const t = this._languageService.getConfigurationFiles(e),
      n = vC(t.map(r => r.toString()));
    if (this._done.get(e) === n) return;
    this._done.set(e, n);
    const i = await Promise.all(t.map(r => this._readConfigFile(r)));
    for (const r of i) this._handleConfig(e, r);
  }
  async _readConfigFile(e) {
    try {
      const t = await this._extensionResourceLoaderService.readExtensionResource(e),
        n = [];
      let i = jk(t, n);
      return n.length && console.error(k(5015, null, e.toString(), n.map(r => `[${r.offset}, ${r.length}] ${XIt(r.error)}`).join(`
`))), HTe(i) !== "object" && (console.error(k(5016, null, e.toString())), i = {}), i;
    } catch (t) {
      return console.error(t), {};
    }
  }
  static _extractValidCommentRule(e, t) {
    const n = t.comments;
    if (typeof n > "u") return;
    if (!up(n)) {
      console.warn(`[${e}]: language configuration: expected \`comments\` to be an object.`);
      return;
    }
    let i;
    if (typeof n.lineComment < "u") if (typeof n.lineComment == "string") i = i || {}, i.lineComment = n.lineComment;else if (up(n.lineComment)) {
      const r = n.lineComment;
      typeof r.comment == "string" ? (i = i || {}, i.lineComment = {
        comment: r.comment,
        noIndent: r.noIndent
      }) : console.warn(`[${e}]: language configuration: expected \`comments.lineComment.comment\` to be a string.`);
    } else console.warn(`[${e}]: language configuration: expected \`comments.lineComment\` to be a string or an object with comment property.`);
    return typeof n.blockComment < "u" && (XHn(n.blockComment) ? (i = i || {}, i.blockComment = n.blockComment) : console.warn(`[${e}]: language configuration: expected \`comments.blockComment\` to be an array of two strings.`)), i;
  }
  static _extractValidBrackets(e, t) {
    const n = t.brackets;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${e}]: language configuration: expected \`brackets\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (!XHn(o)) {
        console.warn(`[${e}]: language configuration: expected \`brackets[${r}]\` to be an array of two strings.`);
        continue;
      }
      i = i || [], i.push(o);
    }
    return i;
  }
  static _extractValidAutoClosingPairs(e, t) {
    const n = t.autoClosingPairs;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${e}]: language configuration: expected \`autoClosingPairs\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (Array.isArray(o)) {
        if (!XHn(o)) {
          console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        i = i || [], i.push({
          open: o[0],
          close: o[1]
        });
      } else {
        if (!up(o)) {
          console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        if (typeof o.open != "string") {
          console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${r}].open\` to be a string.`);
          continue;
        }
        if (typeof o.close != "string") {
          console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${r}].close\` to be a string.`);
          continue;
        }
        if (typeof o.notIn < "u" && !aFp(o.notIn)) {
          console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${r}].notIn\` to be a string array.`);
          continue;
        }
        i = i || [], i.push({
          open: o.open,
          close: o.close,
          notIn: o.notIn
        });
      }
    }
    return i;
  }
  static _extractValidSurroundingPairs(e, t) {
    const n = t.surroundingPairs;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${e}]: language configuration: expected \`surroundingPairs\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (Array.isArray(o)) {
        if (!XHn(o)) {
          console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        i = i || [], i.push({
          open: o[0],
          close: o[1]
        });
      } else {
        if (!up(o)) {
          console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        if (typeof o.open != "string") {
          console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${r}].open\` to be a string.`);
          continue;
        }
        if (typeof o.close != "string") {
          console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${r}].close\` to be a string.`);
          continue;
        }
        i = i || [], i.push({
          open: o.open,
          close: o.close
        });
      }
    }
    return i;
  }
  static _extractValidColorizedBracketPairs(e, t) {
    const n = t.colorizedBracketPairs;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${e}]: language configuration: expected \`colorizedBracketPairs\` to be an array.`);
      return;
    }
    const i = [];
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (!XHn(o)) {
        console.warn(`[${e}]: language configuration: expected \`colorizedBracketPairs[${r}]\` to be an array of two strings.`);
        continue;
      }
      i.push([o[0], o[1]]);
    }
    return i;
  }
  static _extractValidOnEnterRules(e, t) {
    const n = t.onEnterRules;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${e}]: language configuration: expected \`onEnterRules\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (!up(o)) {
        console.warn(`[${e}]: language configuration: expected \`onEnterRules[${r}]\` to be an object.`);
        continue;
      }
      if (!up(o.action)) {
        console.warn(`[${e}]: language configuration: expected \`onEnterRules[${r}].action\` to be an object.`);
        continue;
      }
      let a;
      if (o.action.indent === "none") a = lR.None;else if (o.action.indent === "indent") a = lR.Indent;else if (o.action.indent === "indentOutdent") a = lR.IndentOutdent;else if (o.action.indent === "outdent") a = lR.Outdent;else {
        console.warn(`[${e}]: language configuration: expected \`onEnterRules[${r}].action.indent\` to be 'none', 'indent', 'indentOutdent' or 'outdent'.`);
        continue;
      }
      const c = {
        indentAction: a
      };
      o.action.appendText && (typeof o.action.appendText == "string" ? c.appendText = o.action.appendText : console.warn(`[${e}]: language configuration: expected \`onEnterRules[${r}].action.appendText\` to be undefined or a string.`)), o.action.removeText && (typeof o.action.removeText == "number" ? c.removeText = o.action.removeText : console.warn(`[${e}]: language configuration: expected \`onEnterRules[${r}].action.removeText\` to be undefined or a number.`));
      const l = this._parseRegex(e, `onEnterRules[${r}].beforeText`, o.beforeText);
      if (!l) continue;
      const u = {
        beforeText: l,
        action: c
      };
      if (o.afterText) {
        const h = this._parseRegex(e, `onEnterRules[${r}].afterText`, o.afterText);
        h && (u.afterText = h);
      }
      if (o.previousLineText) {
        const h = this._parseRegex(e, `onEnterRules[${r}].previousLineText`, o.previousLineText);
        h && (u.previousLineText = h);
      }
      i = i || [], i.push(u);
    }
    return i;
  }
  static extractValidConfig(e, t) {
    const n = this._extractValidCommentRule(e, t),
      i = this._extractValidBrackets(e, t),
      r = this._extractValidAutoClosingPairs(e, t),
      s = this._extractValidSurroundingPairs(e, t),
      o = this._extractValidColorizedBracketPairs(e, t),
      a = typeof t.autoCloseBefore == "string" ? t.autoCloseBefore : void 0,
      c = t.wordPattern ? this._parseRegex(e, "wordPattern", t.wordPattern) : void 0,
      l = t.indentationRules ? this._mapIndentationRules(e, t.indentationRules) : void 0;
    let u;
    if (t.folding) {
      const g = t.folding.markers,
        f = g && g.start ? this._parseRegex(e, "folding.markers.start", g.start) : void 0,
        v = g && g.end ? this._parseRegex(e, "folding.markers.end", g.end) : void 0,
        b = f && v ? {
          start: f,
          end: v
        } : void 0;
      u = {
        offSide: t.folding.offSide,
        markers: b
      };
    }
    const h = this._extractValidOnEnterRules(e, t);
    return {
      comments: n,
      brackets: i,
      wordPattern: c,
      indentationRules: l,
      onEnterRules: h,
      autoClosingPairs: r,
      surroundingPairs: s,
      colorizedBracketPairs: o,
      autoCloseBefore: a,
      folding: u,
      __electricCharacterSupport: void 0
    };
  }
  _handleConfig(e, t) {
    const n = nvr.extractValidConfig(e, t);
    this._languageConfigurationService.register(e, n, 50);
  }
  static _parseRegex(e, t, n) {
    if (typeof n == "string") try {
      return new RegExp(n, "");
    } catch (i) {
      console.warn(`[${e}]: Invalid regular expression in \`${t}\`: `, i);
      return;
    }
    if (up(n)) {
      if (typeof n.pattern != "string") {
        console.warn(`[${e}]: language configuration: expected \`${t}.pattern\` to be a string.`);
        return;
      }
      if (typeof n.flags < "u" && typeof n.flags != "string") {
        console.warn(`[${e}]: language configuration: expected \`${t}.flags\` to be a string.`);
        return;
      }
      try {
        return new RegExp(n.pattern, n.flags);
      } catch (i) {
        console.warn(`[${e}]: Invalid regular expression in \`${t}\`: `, i);
        return;
      }
    }
    console.warn(`[${e}]: language configuration: expected \`${t}\` to be a string or an object.`);
  }
  static _mapIndentationRules(e, t) {
    const n = this._parseRegex(e, "indentationRules.increaseIndentPattern", t.increaseIndentPattern);
    if (!n) return;
    const i = this._parseRegex(e, "indentationRules.decreaseIndentPattern", t.decreaseIndentPattern);
    if (!i) return;
    const r = {
      increaseIndentPattern: n,
      decreaseIndentPattern: i
    };
    return t.indentNextLinePattern && (r.indentNextLinePattern = this._parseRegex(e, "indentationRules.indentNextLinePattern", t.indentNextLinePattern)), t.unIndentedLinePattern && (r.unIndentedLinePattern = this._parseRegex(e, "indentationRules.unIndentedLinePattern", t.unIndentedLinePattern)), r;
  }
};
nvr = re([C(0, gc), C(1, dot), C(2, Ua), C(3, bC)], nvr);
var HBb = "vscode://schemas/language-configuration",
  WBb = {
    allowComments: !0,
    allowTrailingCommas: !0,
    default: {
      comments: {
        blockComment: ["/*", "*/"],
        lineComment: "//"
      },
      brackets: [["(", ")"], ["[", "]"], ["{", "}"]],
      autoClosingPairs: [["(", ")"], ["[", "]"], ["{", "}"]],
      surroundingPairs: [["(", ")"], ["[", "]"], ["{", "}"]]
    },
    definitions: {
      openBracket: {
        type: "string",
        description: k(5017, null)
      },
      closeBracket: {
        type: "string",
        description: k(5018, null)
      },
      bracketPair: {
        type: "array",
        items: [{
          $ref: "#/definitions/openBracket"
        }, {
          $ref: "#/definitions/closeBracket"
        }]
      }
    },
    properties: {
      comments: {
        default: {
          blockComment: ["/*", "*/"],
          lineComment: {
            comment: "//",
            noIndent: !1
          }
        },
        description: k(5019, null),
        type: "object",
        properties: {
          blockComment: {
            type: "array",
            description: k(5020, null),
            items: [{
              type: "string",
              description: k(5021, null)
            }, {
              type: "string",
              description: k(5022, null)
            }]
          },
          lineComment: {
            type: "object",
            description: k(5023, null),
            properties: {
              comment: {
                type: "string",
                description: k(5024, null)
              },
              noIndent: {
                type: "boolean",
                description: k(5025, null),
                default: !1
              }
            },
            required: ["comment"],
            additionalProperties: !1
          }
        }
      },
      brackets: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        markdownDescription: k(5026, null, "`colorizedBracketPairs`"),
        type: "array",
        items: {
          $ref: "#/definitions/bracketPair"
        }
      },
      colorizedBracketPairs: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        markdownDescription: k(5027, null, "`brackets`"),
        type: "array",
        items: {
          $ref: "#/definitions/bracketPair"
        }
      },
      autoClosingPairs: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        description: k(5028, null),
        type: "array",
        items: {
          oneOf: [{
            $ref: "#/definitions/bracketPair"
          }, {
            type: "object",
            properties: {
              open: {
                $ref: "#/definitions/openBracket"
              },
              close: {
                $ref: "#/definitions/closeBracket"
              },
              notIn: {
                type: "array",
                description: k(5029, null),
                items: {
                  enum: ["string", "comment"]
                }
              }
            }
          }]
        }
      },
      autoCloseBefore: {
        default: `;:.,=}])> 
	`,
        description: k(5030, null),
        type: "string"
      },
      surroundingPairs: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        description: k(5031, null),
        type: "array",
        items: {
          oneOf: [{
            $ref: "#/definitions/bracketPair"
          }, {
            type: "object",
            properties: {
              open: {
                $ref: "#/definitions/openBracket"
              },
              close: {
                $ref: "#/definitions/closeBracket"
              }
            }
          }]
        }
      },
      wordPattern: {
        default: "",
        description: k(5032, null),
        type: ["string", "object"],
        properties: {
          pattern: {
            type: "string",
            description: k(5033, null),
            default: ""
          },
          flags: {
            type: "string",
            description: k(5034, null),
            default: "g",
            pattern: "^([gimuy]+)$",
            patternErrorMessage: k(5035, null)
          }
        }
      },
      indentationRules: {
        default: {
          increaseIndentPattern: "",
          decreaseIndentPattern: ""
        },
        description: k(5036, null),
        type: "object",
        properties: {
          increaseIndentPattern: {
            type: ["string", "object"],
            description: k(5037, null),
            properties: {
              pattern: {
                type: "string",
                description: k(5038, null),
                default: ""
              },
              flags: {
                type: "string",
                description: k(5039, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: k(5040, null)
              }
            }
          },
          decreaseIndentPattern: {
            type: ["string", "object"],
            description: k(5041, null),
            properties: {
              pattern: {
                type: "string",
                description: k(5042, null),
                default: ""
              },
              flags: {
                type: "string",
                description: k(5043, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: k(5044, null)
              }
            }
          },
          indentNextLinePattern: {
            type: ["string", "object"],
            description: k(5045, null),
            properties: {
              pattern: {
                type: "string",
                description: k(5046, null),
                default: ""
              },
              flags: {
                type: "string",
                description: k(5047, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: k(5048, null)
              }
            }
          },
          unIndentedLinePattern: {
            type: ["string", "object"],
            description: k(5049, null),
            properties: {
              pattern: {
                type: "string",
                description: k(5050, null),
                default: ""
              },
              flags: {
                type: "string",
                description: k(5051, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: k(5052, null)
              }
            }
          }
        }
      },
      folding: {
        type: "object",
        description: k(5053, null),
        properties: {
          offSide: {
            type: "boolean",
            description: k(5054, null)
          },
          markers: {
            type: "object",
            description: k(5055, null),
            properties: {
              start: {
                type: "string",
                description: k(5056, null)
              },
              end: {
                type: "string",
                description: k(5057, null)
              }
            }
          }
        }
      },
      onEnterRules: {
        type: "array",
        description: k(5058, null),
        items: {
          type: "object",
          description: k(5059, null),
          required: ["beforeText", "action"],
          properties: {
            beforeText: {
              type: ["string", "object"],
              description: k(5060, null),
              properties: {
                pattern: {
                  type: "string",
                  description: k(5061, null),
                  default: ""
                },
                flags: {
                  type: "string",
                  description: k(5062, null),
                  default: "",
                  pattern: "^([gimuy]+)$",
                  patternErrorMessage: k(5063, null)
                }
              }
            },
            afterText: {
              type: ["string", "object"],
              description: k(5064, null),
              properties: {
                pattern: {
                  type: "string",
                  description: k(5065, null),
                  default: ""
                },
                flags: {
                  type: "string",
                  description: k(5066, null),
                  default: "",
                  pattern: "^([gimuy]+)$",
                  patternErrorMessage: k(5067, null)
                }
              }
            },
            previousLineText: {
              type: ["string", "object"],
              description: k(5068, null),
              properties: {
                pattern: {
                  type: "string",
                  description: k(5069, null),
                  default: ""
                },
                flags: {
                  type: "string",
                  description: k(5070, null),
                  default: "",
                  pattern: "^([gimuy]+)$",
                  patternErrorMessage: k(5071, null)
                }
              }
            },
            action: {
              type: ["string", "object"],
              description: k(5072, null),
              required: ["indent"],
              default: {
                indent: "indent"
              },
              properties: {
                indent: {
                  type: "string",
                  description: k(5073, null),
                  default: "indent",
                  enum: ["none", "indent", "indentOutdent", "outdent"],
                  markdownEnumDescriptions: [k(5074, null), k(5075, null), k(5076, null), k(5077, null)]
                },
                appendText: {
                  type: "string",
                  description: k(5078, null),
                  default: ""
                },
                removeText: {
                  type: "number",
                  description: k(5079, null),
                  default: 0
                }
              }
            }
          }
        }
      }
    }
  },
  GBb = yn.as(p2.JSONContribution);
GBb.registerSchema(HBb, WBb), I(), we(), ut(), nt(), mc(), M1(), Hp(), kg(), eG(), t_(), Ct(), Mn(), Ag(), V_(), I(), br(), Fo(), ii(), kg(), lc(), UF(), E6(), Ls(), Ir(), Qt(), eo(), V_(), Wi(), OR(), dd();
var cFp = e => {
    throw TypeError(e);
  },
  aXo = (e, t, n) => t.has(e) || cFp("Cannot " + n),
  L4 = (e, t, n) => (aXo(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
  ivr = (e, t, n) => t.has(e) ? cFp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
  cXo = (e, t, n, i) => (aXo(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n),
  rvr = (e, t, n) => (aXo(e, t, "access private method"), n),
  zQt,
  mQ,
  hot,
  KQt,
  ZHn;
function Hg(e) {
  return Object.assign(e, {
    apply: function (...n) {
      if (n.length === 0) return Reflect.construct(e, []);
      {
        const i = n.length === 1 ? [] : n[1];
        return Reflect.construct(e, i, n[0].constructor);
      }
    },
    call: function (...n) {
      if (n.length === 0) return Reflect.construct(e, []);
      {
        const [i, ...r] = n;
        return Reflect.construct(e, r, i.constructor);
      }
    }
  });
}
var svr = class {
  constructor(e) {
    ivr(this, zQt), cXo(this, zQt, e);
  }
  static from(...e) {
    let t = e;
    return new svr(function () {
      if (t) {
        for (const n of t) n && typeof n.dispose == "function" && n.dispose();
        t = void 0;
      }
    });
  }
  dispose() {
    typeof L4(this, zQt) == "function" && (L4(this, zQt).call(this), cXo(this, zQt, void 0));
  }
};
zQt = new WeakMap(), svr = re([Hg], svr);
var wT = class {
  static Min(...e) {
    if (e.length === 0) throw new TypeError();
    let t = e[0];
    for (let n = 1; n < e.length; n++) {
      const i = e[n];
      i.isBefore(t) && (t = i);
    }
    return t;
  }
  static Max(...e) {
    if (e.length === 0) throw new TypeError();
    let t = e[0];
    for (let n = 1; n < e.length; n++) {
      const i = e[n];
      i.isAfter(t) && (t = i);
    }
    return t;
  }
  static isPosition(e) {
    if (!e) return !1;
    if (e instanceof wT) return !0;
    const {
      line: t,
      character: n
    } = e;
    return typeof t == "number" && typeof n == "number";
  }
  static of(e) {
    if (e instanceof wT) return e;
    if (this.isPosition(e)) return new wT(e.line, e.character);
    throw new Error("Invalid argument, is NOT a position-like object");
  }
  get line() {
    return this._line;
  }
  get character() {
    return this._character;
  }
  constructor(e, t) {
    if (e < 0) throw C_("line must be non-negative");
    if (t < 0) throw C_("character must be non-negative");
    this._line = e, this._character = t;
  }
  isBefore(e) {
    return this._line < e._line ? !0 : e._line < this._line ? !1 : this._character < e._character;
  }
  isBeforeOrEqual(e) {
    return this._line < e._line ? !0 : e._line < this._line ? !1 : this._character <= e._character;
  }
  isAfter(e) {
    return !this.isBeforeOrEqual(e);
  }
  isAfterOrEqual(e) {
    return !this.isBefore(e);
  }
  isEqual(e) {
    return this._line === e._line && this._character === e._character;
  }
  compareTo(e) {
    return this._line < e._line ? -1 : this._line > e.line ? 1 : this._character < e._character ? -1 : this._character > e._character ? 1 : 0;
  }
  translate(e, t = 0) {
    if (e === null || t === null) throw C_();
    let n;
    return typeof e > "u" ? n = 0 : typeof e == "number" ? n = e : (n = typeof e.lineDelta == "number" ? e.lineDelta : 0, t = typeof e.characterDelta == "number" ? e.characterDelta : 0), n === 0 && t === 0 ? this : new wT(this.line + n, this.character + t);
  }
  with(e, t = this.character) {
    if (e === null || t === null) throw C_();
    let n;
    return typeof e > "u" ? n = this.line : typeof e == "number" ? n = e : (n = typeof e.line == "number" ? e.line : this.line, t = typeof e.character == "number" ? e.character : this.character), n === this.line && t === this.character ? this : new wT(n, t);
  }
  toJSON() {
    return {
      line: this.line,
      character: this.character
    };
  }
  [Symbol.for("debug.description")]() {
    return `(${this.line}:${this.character})`;
  }
};
wT = re([Hg], wT);
var YM = class {
  static isRange(e) {
    return e instanceof YM ? !0 : e ? wT.isPosition(e.start) && wT.isPosition(e.end) : !1;
  }
  static of(e) {
    if (e instanceof YM) return e;
    if (this.isRange(e)) return new YM(e.start, e.end);
    throw new Error("Invalid argument, is NOT a range-like object");
  }
  get start() {
    return this._start;
  }
  get end() {
    return this._end;
  }
  constructor(e, t, n, i) {
    let r, s;
    if (typeof e == "number" && typeof t == "number" && typeof n == "number" && typeof i == "number" ? (r = new wT(e, t), s = new wT(n, i)) : wT.isPosition(e) && wT.isPosition(t) && (r = wT.of(e), s = wT.of(t)), !r || !s) throw new Error("Invalid arguments");
    r.isBefore(s) ? (this._start = r, this._end = s) : (this._start = s, this._end = r);
  }
  contains(e) {
    return YM.isRange(e) ? this.contains(e.start) && this.contains(e.end) : wT.isPosition(e) ? !(wT.of(e).isBefore(this._start) || this._end.isBefore(e)) : !1;
  }
  isEqual(e) {
    return this._start.isEqual(e._start) && this._end.isEqual(e._end);
  }
  intersection(e) {
    const t = wT.Max(e.start, this._start),
      n = wT.Min(e.end, this._end);
    if (!t.isAfter(n)) return new YM(t, n);
  }
  union(e) {
    if (this.contains(e)) return this;
    if (e.contains(this)) return e;
    const t = wT.Min(e.start, this._start),
      n = wT.Max(e.end, this.end);
    return new YM(t, n);
  }
  get isEmpty() {
    return this._start.isEqual(this._end);
  }
  get isSingleLine() {
    return this._start.line === this._end.line;
  }
  with(e, t = this.end) {
    if (e === null || t === null) throw C_();
    let n;
    return e ? wT.isPosition(e) ? n = e : (n = e.start || this.start, t = e.end || this.end) : n = this.start, n.isEqual(this._start) && t.isEqual(this.end) ? this : new YM(n, t);
  }
  toJSON() {
    return [this.start, this.end];
  }
  [Symbol.for("debug.description")]() {
    return lFp(this);
  }
};
YM = re([Hg], YM);
var ovr = class extends YM {
  static isSelection(e) {
    return e instanceof ovr ? !0 : e ? YM.isRange(e) && wT.isPosition(e.anchor) && wT.isPosition(e.active) && typeof e.isReversed == "boolean" : !1;
  }
  get anchor() {
    return this._anchor;
  }
  get active() {
    return this._active;
  }
  constructor(e, t, n, i) {
    let r, s;
    if (typeof e == "number" && typeof t == "number" && typeof n == "number" && typeof i == "number" ? (r = new wT(e, t), s = new wT(n, i)) : wT.isPosition(e) && wT.isPosition(t) && (r = wT.of(e), s = wT.of(t)), !r || !s) throw new Error("Invalid arguments");
    super(r, s), this._anchor = r, this._active = s;
  }
  get isReversed() {
    return this._anchor === this._end;
  }
  toJSON() {
    return {
      start: this.start,
      end: this.end,
      active: this.active,
      anchor: this.anchor
    };
  }
  [Symbol.for("debug.description")]() {
    return jBb(this);
  }
};
ovr = re([Hg], ovr);
function lFp(e) {
  return e.isEmpty ? `[${e.start.line}:${e.start.character})` : `[${e.start.line}:${e.start.character} -> ${e.end.line}:${e.end.character})`;
}
function jBb(e) {
  let t = lFp(e);
  return e.isEmpty || (e.active.isEqual(e.start) ? t = `|${t}` : t = `${t}|`), t;
}
var QHn = (e => (e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF", e))(QHn || {}),
  yIe = class {
    static isTextEdit(e) {
      return e instanceof yIe ? !0 : e ? YM.isRange(e) && typeof e.newText == "string" : !1;
    }
    static replace(e, t) {
      return new yIe(e, t);
    }
    static insert(e, t) {
      return yIe.replace(new YM(e, e), t);
    }
    static delete(e) {
      return yIe.replace(e, "");
    }
    static setEndOfLine(e) {
      const t = new yIe(new YM(new wT(0, 0), new wT(0, 0)), "");
      return t.newEol = e, t;
    }
    get range() {
      return this._range;
    }
    set range(e) {
      if (e && !YM.isRange(e)) throw C_("range");
      this._range = e;
    }
    get newText() {
      return this._newText || "";
    }
    set newText(e) {
      if (e && typeof e != "string") throw C_("newText");
      this._newText = e;
    }
    get newEol() {
      return this._newEol;
    }
    set newEol(e) {
      if (e && typeof e != "number") throw C_("newEol");
      this._newEol = e;
    }
    constructor(e, t) {
      this._range = e, this._newText = t;
    }
    toJSON() {
      return {
        range: this.range,
        newText: this.newText,
        newEol: this._newEol
      };
    }
  };
yIe = re([Hg], yIe);
var nWe = class {
  static isNotebookCellEdit(e) {
    return e instanceof nWe ? !0 : e ? sWn.isNotebookRange(e) && Array.isArray(e.newCells) : !1;
  }
  static replaceCells(e, t) {
    return new nWe(e, t);
  }
  static insertCells(e, t) {
    return new nWe(new sWn(e, e), t);
  }
  static deleteCells(e) {
    return new nWe(e, []);
  }
  static updateCellMetadata(e, t) {
    const n = new nWe(new sWn(e, e), []);
    return n.newCellMetadata = t, n;
  }
  static updateNotebookMetadata(e) {
    const t = new nWe(new sWn(0, 0), []);
    return t.newNotebookMetadata = e, t;
  }
  constructor(e, t) {
    this.range = e, this.newCells = t;
  }
};
nWe = re([Hg], nWe);
var uFp = class KPr {
    static isSnippetTextEdit(t) {
      return t instanceof KPr ? !0 : t ? YM.isRange(t.range) && rOe.isSnippetString(t.snippet) : !1;
    }
    static replace(t, n) {
      return new KPr(t, n);
    }
    static insert(t, n) {
      return KPr.replace(new YM(t, t), n);
    }
    constructor(t, n) {
      this.range = t, this.snippet = n;
    }
  },
  ZIt = (e => (e[e.File = 1] = "File", e[e.Text = 2] = "Text", e[e.Cell = 3] = "Cell", e[e.CellReplace = 5] = "CellReplace", e[e.Snippet = 6] = "Snippet", e))(ZIt || {}),
  avr = class {
    constructor() {
      this._edits = [];
    }
    _allEntries() {
      return this._edits;
    }
    renameFile(e, t, n, i) {
      this._edits.push({
        _type: 1,
        from: e,
        to: t,
        options: n,
        metadata: i
      });
    }
    createFile(e, t, n) {
      this._edits.push({
        _type: 1,
        from: void 0,
        to: e,
        options: t,
        metadata: n
      });
    }
    deleteFile(e, t, n) {
      this._edits.push({
        _type: 1,
        from: e,
        to: void 0,
        options: t,
        metadata: n
      });
    }
    replaceNotebookMetadata(e, t, n) {
      this._edits.push({
        _type: 3,
        metadata: n,
        uri: e,
        edit: {
          editType: 5,
          metadata: t
        }
      });
    }
    replaceNotebookCells(e, t, n, i) {
      const r = t.start,
        s = t.end;
      (r !== s || n.length > 0) && this._edits.push({
        _type: 5,
        uri: e,
        index: r,
        count: s - r,
        cells: n,
        metadata: i
      });
    }
    replaceNotebookCellMetadata(e, t, n, i) {
      this._edits.push({
        _type: 3,
        metadata: i,
        uri: e,
        edit: {
          editType: 3,
          index: t,
          metadata: n
        }
      });
    }
    replace(e, t, n, i) {
      this._edits.push({
        _type: 2,
        uri: e,
        edit: new yIe(t, n),
        metadata: i
      });
    }
    insert(e, t, n, i) {
      this.replace(e, new YM(t, t), n, i);
    }
    delete(e, t, n) {
      this.replace(e, t, "", n);
    }
    has(e) {
      return this._edits.some(t => t._type === 2 && t.uri.toString() === e.toString());
    }
    set(e, t) {
      if (t) for (const n of t) {
        if (!n) continue;
        let i, r;
        Array.isArray(n) ? (i = n[0], r = n[1]) : i = n, nWe.isNotebookCellEdit(i) ? i.newCellMetadata ? this.replaceNotebookCellMetadata(e, i.range.start, i.newCellMetadata, r) : i.newNotebookMetadata ? this.replaceNotebookMetadata(e, i.newNotebookMetadata, r) : this.replaceNotebookCells(e, i.range, i.newCells, r) : uFp.isSnippetTextEdit(i) ? this._edits.push({
          _type: 6,
          uri: e,
          range: i.range,
          edit: i.snippet,
          metadata: r,
          keepWhitespace: i.keepWhitespace
        }) : this._edits.push({
          _type: 2,
          uri: e,
          edit: i,
          metadata: r
        });
      } else {
        for (let n = 0; n < this._edits.length; n++) {
          const i = this._edits[n];
          switch (i._type) {
            case 2:
            case 6:
            case 3:
            case 5:
              i.uri.toString() === e.toString() && (this._edits[n] = void 0);
              break;
          }
        }
        Lvn(this._edits);
      }
    }
    get(e) {
      const t = [];
      for (const n of this._edits) n._type === 2 && n.uri.toString() === e.toString() && t.push(n.edit);
      return t;
    }
    entries() {
      const e = new $c();
      for (const t of this._edits) if (t._type === 2) {
        let n = e.get(t.uri);
        n || (n = [t.uri, []], e.set(t.uri, n)), n[1].push(t.edit);
      }
      return [...e.values()];
    }
    get size() {
      return this.entries().length;
    }
    toJSON() {
      return this.entries();
    }
  };
avr = re([Hg], avr);
var rOe = class {
  constructor(e) {
    this._tabstop = 1, this.value = e || "";
  }
  static isSnippetString(e) {
    return e instanceof rOe ? !0 : e ? typeof e.value == "string" : !1;
  }
  static _escape(e) {
    return e.replace(/\$|}|\\/g, "\\$&");
  }
  appendText(e) {
    return this.value += rOe._escape(e), this;
  }
  appendTabstop(e = this._tabstop++) {
    return this.value += "$", this.value += e, this;
  }
  appendPlaceholder(e, t = this._tabstop++) {
    if (typeof e == "function") {
      const n = new rOe();
      n._tabstop = this._tabstop, e(n), this._tabstop = n._tabstop, e = n.value;
    } else e = rOe._escape(e);
    return this.value += "${", this.value += t, this.value += ":", this.value += e, this.value += "}", this;
  }
  appendChoice(e, t = this._tabstop++) {
    const n = e.map(i => i.replaceAll(/[|\\,]/g, "\\$&")).join(",");
    return this.value += "${", this.value += t, this.value += "|", this.value += n, this.value += "|}", this;
  }
  appendVariable(e, t) {
    if (typeof t == "function") {
      const n = new rOe();
      n._tabstop = this._tabstop, t(n), this._tabstop = n._tabstop, t = n.value;
    } else typeof t == "string" && (t = t.replace(/\$|}/g, "\\$&"));
    return this.value += "${", this.value += e, t && (this.value += ":", this.value += t), this.value += "}", this;
  }
};
rOe = re([Hg], rOe);