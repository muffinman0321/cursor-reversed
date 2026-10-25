var qKE = "vscode://schemas/icon-theme",
  zKE = {
    type: "object",
    allowComments: !0,
    allowTrailingCommas: !0,
    definitions: {
      folderExpanded: {
        type: "string",
        description: D(13119, null)
      },
      folder: {
        type: "string",
        description: D(13120, null)
      },
      file: {
        type: "string",
        description: D(13121, null)
      },
      rootFolder: {
        type: "string",
        description: D(13122, null)
      },
      rootFolderExpanded: {
        type: "string",
        description: D(13123, null)
      },
      rootFolderNames: {
        type: "object",
        description: D(13124, null),
        additionalProperties: {
          type: "string",
          description: D(13125, null)
        }
      },
      rootFolderNamesExpanded: {
        type: "object",
        description: D(13126, null),
        additionalProperties: {
          type: "string",
          description: D(13127, null)
        }
      },
      folderNames: {
        type: "object",
        description: D(13128, null),
        additionalProperties: {
          type: "string",
          description: D(13129, null)
        }
      },
      folderNamesExpanded: {
        type: "object",
        description: D(13130, null),
        additionalProperties: {
          type: "string",
          description: D(13131, null)
        }
      },
      fileExtensions: {
        type: "object",
        description: D(13132, null),
        additionalProperties: {
          type: "string",
          description: D(13133, null)
        }
      },
      fileNames: {
        type: "object",
        description: D(13134, null),
        additionalProperties: {
          type: "string",
          description: D(13135, null)
        }
      },
      languageIds: {
        type: "object",
        description: D(13136, null),
        additionalProperties: {
          type: "string",
          description: D(13137, null)
        }
      },
      associations: {
        type: "object",
        properties: {
          folderExpanded: {
            $ref: "#/definitions/folderExpanded"
          },
          folder: {
            $ref: "#/definitions/folder"
          },
          file: {
            $ref: "#/definitions/file"
          },
          folderNames: {
            $ref: "#/definitions/folderNames"
          },
          folderNamesExpanded: {
            $ref: "#/definitions/folderNamesExpanded"
          },
          rootFolder: {
            $ref: "#/definitions/rootFolder"
          },
          rootFolderExpanded: {
            $ref: "#/definitions/rootFolderExpanded"
          },
          rootFolderNames: {
            $ref: "#/definitions/rootFolderNames"
          },
          rootFolderNamesExpanded: {
            $ref: "#/definitions/rootFolderNamesExpanded"
          },
          fileExtensions: {
            $ref: "#/definitions/fileExtensions"
          },
          fileNames: {
            $ref: "#/definitions/fileNames"
          },
          languageIds: {
            $ref: "#/definitions/languageIds"
          }
        }
      }
    },
    properties: {
      fonts: {
        type: "array",
        description: D(13138, null),
        items: {
          type: "object",
          properties: {
            id: {
              type: "string",
              description: D(13139, null),
              pattern: kbn.source,
              patternErrorMessage: wci
            },
            src: {
              type: "array",
              description: D(13140, null),
              items: {
                type: "object",
                properties: {
                  path: {
                    type: "string",
                    description: D(13141, null)
                  },
                  format: {
                    type: "string",
                    description: D(13142, null),
                    enum: ["woff", "woff2", "truetype", "opentype", "embedded-opentype", "svg"]
                  }
                },
                required: ["path", "format"]
              }
            },
            weight: {
              type: "string",
              description: D(13143, null),
              pattern: p2r.source
            },
            style: {
              type: "string",
              description: D(13144, null),
              pattern: h2r.source
            },
            size: {
              type: "string",
              description: D(13145, null),
              pattern: m2r.source
            }
          },
          required: ["id", "src"]
        }
      },
      iconDefinitions: {
        type: "object",
        description: D(13146, null),
        additionalProperties: {
          type: "object",
          description: D(13147, null),
          properties: {
            iconPath: {
              type: "string",
              description: D(13148, null)
            },
            fontCharacter: {
              type: "string",
              description: D(13149, null)
            },
            fontColor: {
              type: "string",
              format: "color-hex",
              description: D(13150, null),
              pattern: $Jo.source
            },
            fontSize: {
              type: "string",
              description: D(13151, null),
              pattern: m2r.source
            },
            fontId: {
              type: "string",
              description: D(13152, null),
              pattern: kbn.source,
              patternErrorMessage: wci
            }
          }
        }
      },
      folderExpanded: {
        $ref: "#/definitions/folderExpanded"
      },
      folder: {
        $ref: "#/definitions/folder"
      },
      file: {
        $ref: "#/definitions/file"
      },
      folderNames: {
        $ref: "#/definitions/folderNames"
      },
      folderNamesExpanded: {
        $ref: "#/definitions/folderNamesExpanded"
      },
      rootFolder: {
        $ref: "#/definitions/rootFolder"
      },
      rootFolderExpanded: {
        $ref: "#/definitions/rootFolderExpanded"
      },
      rootFolderNames: {
        $ref: "#/definitions/rootFolderNames"
      },
      rootFolderNamesExpanded: {
        $ref: "#/definitions/rootFolderNamesExpanded"
      },
      fileExtensions: {
        $ref: "#/definitions/fileExtensions"
      },
      fileNames: {
        $ref: "#/definitions/fileNames"
      },
      languageIds: {
        $ref: "#/definitions/languageIds"
      },
      light: {
        $ref: "#/definitions/associations",
        description: D(13153, null)
      },
      highContrast: {
        $ref: "#/definitions/associations",
        description: D(13154, null)
      },
      hidesExplorerArrows: {
        type: "boolean",
        description: D(13155, null)
      },
      showLanguageModeIcons: {
        type: "boolean",
        description: D(13156, null)
      }
    }
  };
function VKE() {
  Ui.as(w8.JSONContribution).registerSchema(qKE, zKE);
}
Ve(), E(), Lt(), Gl(), Rr(), PM(), DF(), g3i(), v_(), EZ(), NB();
var Q$c = class xft {
  constructor(e, n, i) {
    this.id = e, this.label = n, this.settingsId = i, this.isLoaded = !1, this.hasFileIcons = !1, this.hasFolderIcons = !1, this.hidesExplorerArrows = !1;
  }
  ensureLoaded(e) {
    return this.isLoaded ? Promise.resolve(this.styleSheetContent) : this.load(e);
  }
  reload(e) {
    return this.load(e);
  }
  load(e) {
    return e.load(this);
  }
  static fromExtensionTheme(e, n, i) {
    const r = i.extensionId + "-" + e.id,
      s = e.label || Yu(e.path),
      o = e.id,
      a = new xft(r, s, o);
    return a.description = e.description, a.location = n, a.extensionData = i, a.watch = e._watch, a.isLoaded = !1, a;
  }
  static get noIconTheme() {
    let e = xft._noIconTheme;
    return e || (e = xft._noIconTheme = new xft("", "", null), e.hasFileIcons = !1, e.hasFolderIcons = !1, e.hidesExplorerArrows = !1, e.isLoaded = !0, e.extensionData = void 0, e.watch = !1), e;
  }
  static createUnloadedTheme(e) {
    const n = new xft(e, "", "__" + e);
    return n.isLoaded = !1, n.hasFileIcons = !1, n.hasFolderIcons = !1, n.hidesExplorerArrows = !1, n.extensionData = void 0, n.watch = !1, n;
  }
  static fromStorageData(e) {
    const n = e.get(xft.STORAGE_KEY, 0);
    if (n) try {
      const i = JSON.parse(n),
        r = new xft("", "", null);
      for (const s in i) switch (s) {
        case "id":
        case "label":
        case "description":
        case "settingsId":
        case "styleSheetContent":
        case "hasFileIcons":
        case "hidesExplorerArrows":
        case "hasFolderIcons":
        case "watch":
          r[s] = i[s];
          break;
        case "location":
          break;
        case "extensionData":
          r.extensionData = fTe.fromJSONObject(i.extensionData);
          break;
      }
      return r;
    } catch {
      return;
    }
  }
  toStorage(e) {
    const n = JSON.stringify({
      id: this.id,
      label: this.label,
      description: this.description,
      settingsId: this.settingsId,
      styleSheetContent: this.styleSheetContent,
      hasFileIcons: this.hasFileIcons,
      hasFolderIcons: this.hasFolderIcons,
      hidesExplorerArrows: this.hidesExplorerArrows,
      extensionData: fTe.toJSONObject(this.extensionData),
      watch: this.watch
    });
    e.store(xft.STORAGE_KEY, n, 0, 1);
  }
};
Q$c.STORAGE_KEY = "iconThemeData", Q$c._noIconTheme = null;
var Tsn = Q$c,
  KKE = class {
    constructor(t, e) {
      this.fileService = t, this.languageService = e;
    }
    load(t) {
      return t.location ? this.loadIconThemeDocument(t.location).then(e => {
        const n = this.processIconThemeDocument(t.id, t.location, e);
        return t.styleSheetContent = n.content, t.hasFileIcons = n.hasFileIcons, t.hasFolderIcons = n.hasFolderIcons, t.hidesExplorerArrows = n.hidesExplorerArrows, t.isLoaded = !0, t.styleSheetContent;
      }) : Promise.resolve(t.styleSheetContent);
    }
    loadIconThemeDocument(t) {
      return this.fileService.readExtensionResource(t).then(e => {
        const n = [],
          i = VT(e, n);
        return n.length > 0 ? Promise.reject(new Error(D(13061, null, n.map(r => JXt(r.error)).join(", ")))) : o4e(i) !== "object" ? Promise.reject(new Error(D(13062, null))) : Promise.resolve(i);
      });
    }
    processIconThemeDocument(t, e, n) {
      const i = {
        content: "",
        hasFileIcons: !1,
        hasFolderIcons: !1,
        hidesExplorerArrows: !!n.hidesExplorerArrows
      };
      let r = !1;
      if (!n.iconDefinitions) return i;
      const s = {},
        o = {},
        a = Dc(e);
      function l(g) {
        return js(a, g);
      }
      function c(g, _) {
        function b(y, S) {
          if (S) {
            let k = s[S];
            k || (k = s[S] = new hRe()), k.push(y);
          }
        }
        if (g) {
          let y = Iy`.show-file-icons`;
          _ && (y = Iy`${_} ${y}`);
          const S = Iy`.monaco-tl-twistie.collapsible:not(.collapsed) + .monaco-tl-contents`;
          g.folder && (b(Iy`${y} .folder-icon::before`, g.folder), i.hasFolderIcons = !0), g.folderExpanded && (b(Iy`${y} ${S} .folder-icon::before`, g.folderExpanded), i.hasFolderIcons = !0);
          const k = g.rootFolder || g.folder,
            w = g.rootFolderExpanded || g.folderExpanded;
          k && (b(Iy`${y} .rootfolder-icon::before`, k), i.hasFolderIcons = !0), w && (b(Iy`${y} ${S} .rootfolder-icon::before`, w), i.hasFolderIcons = !0), g.file && (b(Iy`${y} .file-icon::before`, g.file), i.hasFileIcons = !0);
          const T = g.folderNames;
          if (T) for (const U in T) {
            const j = new hRe(),
              $ = wYs(U.toLowerCase(), j);
            j.push(Iy`.${fQe($)}-name-folder-icon`), b(Iy`${y} ${j.join("")}.folder-icon::before`, T[U]), i.hasFolderIcons = !0;
          }
          const I = g.folderNamesExpanded;
          if (I) for (const U in I) {
            const j = new hRe(),
              $ = wYs(U.toLowerCase(), j);
            j.push(Iy`.${fQe($)}-name-folder-icon`), b(Iy`${y} ${S} ${j.join("")}.folder-icon::before`, I[U]), i.hasFolderIcons = !0;
          }
          const A = g.rootFolderNames;
          if (A) for (const U in A) {
            const j = U.toLowerCase();
            b(Iy`${y} .${fQe(j)}-root-name-folder-icon.rootfolder-icon::before`, A[U]), i.hasFolderIcons = !0;
          }
          const P = g.rootFolderNamesExpanded;
          if (P) for (const U in P) {
            const j = U.toLowerCase();
            b(Iy`${y} ${S} .${fQe(j)}-root-name-folder-icon.rootfolder-icon::before`, P[U]), i.hasFolderIcons = !0;
          }
          const M = g.languageIds;
          if (M) {
            !M.jsonc && M.json && (M.jsonc = M.json);
            for (const U in M) b(Iy`${y} .${fQe(U)}-lang-file-icon.file-icon::before`, M[U]), i.hasFileIcons = !0, r = !0, o[U] = !0;
          }
          const N = g.fileExtensions;
          if (N) for (const U in N) {
            const j = new hRe(),
              H = wYs(U.toLowerCase(), j).split(".");
            if (H.length) {
              for (let W = 0; W < H.length; W++) j.push(Iy`.${fQe(H.slice(W).join("."))}-ext-file-icon`);
              j.push(Iy`.ext-file-icon`);
            }
            b(Iy`${y} ${j.join("")}.file-icon::before`, N[U]), i.hasFileIcons = !0, r = !0;
          }
          const O = g.fileNames;
          if (O) for (const U in O) {
            const j = new hRe(),
              $ = wYs(U.toLowerCase(), j);
            j.push(Iy`.${fQe($)}-name-file-icon`), j.push(Iy`.name-file-icon`);
            const H = $.split(".");
            if (H.length) {
              for (let W = 1; W < H.length; W++) j.push(Iy`.${fQe(H.slice(W).join("."))}-ext-file-icon`);
              j.push(Iy`.ext-file-icon`);
            }
            b(Iy`${y} ${j.join("")}.file-icon::before`, O[U]), i.hasFileIcons = !0, r = !0;
          }
        }
      }
      if (c(n), c(n.light, Iy`.vs`), c(n.highContrast, Iy`.hc-black`), c(n.highContrast, Iy`.hc-light`), !i.hasFileIcons && !i.hasFolderIcons) return i;
      const u = n.showLanguageModeIcons === !0 || r && n.showLanguageModeIcons !== !1,
        d = new hRe(),
        h = n.fonts,
        p = new Map();
      if (Array.isArray(h)) {
        const g = this.tryNormalizeFontSize(h[0].size) || "150%";
        h.forEach(_ => {
          const b = new hRe();
          b.push(..._.src.map(S => Iy`${Iz(l(S.path))} format(${NY(S.format)})`)), d.push(Iy`@font-face { src: ${b.join(", ")}; font-family: ${NY(_.id)}; font-weight: ${ERr(_.weight)}; font-style: ${ERr(_.style)}; font-display: block; }`);
          const y = this.tryNormalizeFontSize(_.size);
          y !== void 0 && y !== g && p.set(_.id, y);
        }), d.push(Iy`.show-file-icons .file-icon::before, .show-file-icons .folder-icon::before, .show-file-icons .rootfolder-icon::before { font-family: ${NY(h[0].id)}; font-size: ${Yah(g)}; }`);
      }
      const f = NY("\\2001");
      for (const g in s) {
        const _ = s[g],
          b = n.iconDefinitions[g];
        if (b) {
          if (b.iconPath) d.push(Iy`${_.join(", ")} { content: ${f}; background-image: ${Iz(l(b.iconPath))}; }`);else if (b.fontCharacter || b.fontColor) {
            const y = new hRe();
            b.fontColor && b.fontColor.match($Jo) && y.push(Iy`color: ${rf1(b.fontColor)};`), b.fontCharacter && y.push(Iy`content: ${NY(b.fontCharacter)};`);
            const S = b.fontSize ?? (b.fontId ? p.get(b.fontId) : void 0);
            S && S.match(m2r) && y.push(Iy`font-size: ${Yah(S)};`), b.fontId && y.push(Iy`font-family: ${NY(b.fontId)};`), u && y.push(Iy`background-image: unset;`), d.push(Iy`${_.join(", ")} { ${y.join(" ")} }`);
          }
        }
      }
      if (u) {
        for (const g of this.languageService.getRegisteredLanguageIds()) if (!o[g]) {
          const _ = this.languageService.getIcon(g);
          if (_) {
            const b = Iy`.show-file-icons .${fQe(g)}-lang-file-icon.file-icon::before`;
            d.push(Iy`${b} { content: ${f}; background-image: ${Iz(_.dark)}; }`), d.push(Iy`.vs ${b} { content: ${f}; background-image: ${Iz(_.light)}; }`);
          }
        }
      }
      return i.content = d.join(`
`), i;
    }
    tryNormalizeFontSize(t) {
      if (!t) return;
      const e = 13;
      if (t.endsWith("px")) {
        const n = parseInt(t, 10);
        if (!isNaN(n)) return Math.round(n / e * 100) + "%";
      }
      return t;
    }
  };
function wYs(t, e) {
  const n = t.lastIndexOf("/");
  if (n >= 0) {
    const i = t.substring(0, n);
    return e.push(Iy`.${fQe(i)}-name-dir-icon`), t.substring(n + 1);
  }
  return t;
}
function fQe(t) {
  return t = FEn(t), p8t(t, !0);
}
B3(), _le(), fs(), Rr(), Yi(), E(), Lt(), To(), hW(), Ip(), f3i();
var NCb = ["comment", "comment.block", "comment.block.documentation", "comment.line", "constant", "constant.character", "constant.character.escape", "constant.numeric", "constant.numeric.integer", "constant.numeric.float", "constant.numeric.hex", "constant.numeric.octal", "constant.other", "constant.regexp", "constant.rgb-value", "emphasis", "entity", "entity.name", "entity.name.class", "entity.name.function", "entity.name.method", "entity.name.section", "entity.name.selector", "entity.name.tag", "entity.name.type", "entity.other", "entity.other.attribute-name", "entity.other.inherited-class", "invalid", "invalid.deprecated", "invalid.illegal", "keyword", "keyword.control", "keyword.operator", "keyword.operator.new", "keyword.operator.assignment", "keyword.operator.arithmetic", "keyword.operator.logical", "keyword.other", "markup", "markup.bold", "markup.changed", "markup.deleted", "markup.heading", "markup.inline.raw", "markup.inserted", "markup.italic", "markup.list", "markup.list.numbered", "markup.list.unnumbered", "markup.other", "markup.quote", "markup.raw", "markup.underline", "markup.underline.link", "meta", "meta.block", "meta.cast", "meta.class", "meta.function", "meta.function-call", "meta.preprocessor", "meta.return-type", "meta.selector", "meta.tag", "meta.type.annotation", "meta.type", "punctuation.definition.string.begin", "punctuation.definition.string.end", "punctuation.separator", "punctuation.separator.continuation", "punctuation.terminator", "storage", "storage.modifier", "storage.type", "string", "string.interpolated", "string.other", "string.quoted", "string.quoted.double", "string.quoted.other", "string.quoted.single", "string.quoted.triple", "string.regexp", "string.unquoted", "strong", "support", "support.class", "support.constant", "support.function", "support.other", "support.type", "support.type.property-name", "support.variable", "variable", "variable.language", "variable.name", "variable.other", "variable.other.readwrite", "variable.parameter"],
  CYs = "vscode://schemas/textmate-colors",
  YKE = `${CYs}#/definitions/colorGroup`,
  XKE = {
    type: "array",
    definitions: {
      colorGroup: {
        default: "#FF0000",
        anyOf: [{
          type: "string",
          format: "color-hex"
        }, {
          $ref: "#/definitions/settings"
        }]
      },
      settings: {
        type: "object",
        description: D(13106, null),
        properties: {
          foreground: {
            type: "string",
            description: D(13107, null),
            format: "color-hex",
            default: "#ff0000"
          },
          background: {
            type: "string",
            deprecationMessage: D(13108, null)
          },
          fontStyle: {
            type: "string",
            description: D(13109, null),
            pattern: "^(\\s*\\b(italic|bold|underline|strikethrough))*\\s*$",
            patternErrorMessage: D(13110, null),
            defaultSnippets: [{
              label: D(13111, null),
              bodyText: '""'
            }, {
              body: "italic"
            }, {
              body: "bold"
            }, {
              body: "underline"
            }, {
              body: "strikethrough"
            }, {
              body: "italic bold"
            }, {
              body: "italic underline"
            }, {
              body: "italic strikethrough"
            }, {
              body: "bold underline"
            }, {
              body: "bold strikethrough"
            }, {
              body: "underline strikethrough"
            }, {
              body: "italic bold underline"
            }, {
              body: "italic bold strikethrough"
            }, {
              body: "italic underline strikethrough"
            }, {
              body: "bold underline strikethrough"
            }, {
              body: "italic bold underline strikethrough"
            }]
          }
        },
        additionalProperties: !1,
        defaultSnippets: [{
          body: {
            foreground: "${1:#FF0000}",
            fontStyle: "${2:bold}"
          }
        }]
      }
    },
    items: {
      type: "object",
      defaultSnippets: [{
        body: {
          scope: "${1:keyword.operator}",
          settings: {
            foreground: "${2:#FF0000}"
          }
        }
      }],
      properties: {
        name: {
          type: "string",
          description: D(13112, null)
        },
        scope: {
          description: D(13113, null),
          anyOf: [{
            enum: NCb
          }, {
            type: "string"
          }, {
            type: "array",
            items: {
              enum: NCb
            }
          }, {
            type: "array",
            items: {
              type: "string"
            }
          }]
        },
        settings: {
          $ref: "#/definitions/settings"
        }
      },
      required: ["settings"],
      additionalProperties: !1
    }
  },
  LCb = "vscode://schemas/color-theme",
  QKE = {
    type: "object",
    allowComments: !0,
    allowTrailingCommas: !0,
    properties: {
      colors: {
        description: D(13114, null),
        $ref: n_n,
        additionalProperties: !1
      },
      tokenColors: {
        anyOf: [{
          type: "string",
          description: D(13115, null)
        }, {
          description: D(13116, null),
          $ref: CYs
        }]
      },
      semanticHighlighting: {
        type: "boolean",
        description: D(13117, null)
      },
      semanticTokenColors: {
        type: "object",
        description: D(13118, null),
        $ref: m3i
      }
    }
  };
function ZKE() {
  const t = Ui.as(w8.JSONContribution);
  t.registerSchema(LCb, QKE), t.registerSchema(CYs, XKE);
}
Un(), ape(), Iv(), zxt(), E(), Lt(), Eo(), Rr(), d5(), DF(), qt(), Ve(), Rk(), To(), US(), SE();
function JKE() {
  return vI.registerExtensionPoint({
    extensionPoint: "themes",
    jsonSchema: {
      description: D(13213, null),
      type: "array",
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            label: "${1:label}",
            id: "${2:id}",
            uiTheme: UI.VS_DARK,
            path: "./themes/${3:id}.tmTheme."
          }
        }],
        properties: {
          id: {
            description: D(13214, null),
            type: "string"
          },
          label: {
            description: D(13215, null),
            type: "string"
          },
          uiTheme: {
            description: D(13216, null),
            enum: [UI.VS, UI.VS_DARK, UI.HC_BLACK, UI.HC_LIGHT]
          },
          path: {
            description: D(13217, null),
            type: "string"
          }
        },
        required: ["path", "uiTheme"]
      }
    }
  });
}
function eYE() {
  return vI.registerExtensionPoint({
    extensionPoint: "iconThemes",
    jsonSchema: {
      description: D(13218, null),
      type: "array",
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            id: "${1:id}",
            label: "${2:label}",
            path: "./fileicons/${3:id}-icon-theme.json"
          }
        }],
        properties: {
          id: {
            description: D(13219, null),
            type: "string"
          },
          label: {
            description: D(13220, null),
            type: "string"
          },
          path: {
            description: D(13221, null),
            type: "string"
          }
        },
        required: ["path", "id"]
      }
    }
  });
}
function tYE() {
  return vI.registerExtensionPoint({
    extensionPoint: "productIconThemes",
    jsonSchema: {
      description: D(13222, null),
      type: "array",
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            id: "${1:id}",
            label: "${2:label}",
            path: "./producticons/${3:id}-product-icon-theme.json"
          }
        }],
        properties: {
          id: {
            description: D(13223, null),
            type: "string"
          },
          label: {
            description: D(13224, null),
            type: "string"
          },
          path: {
            description: D(13225, null),
            type: "string"
          }
        },
        required: ["path", "id"]
      }
    }
  });
}
var nYE = class extends at {
  constructor() {
    super(...arguments), this.type = "markdown";
  }
  shouldRender(t) {
    return !!t.contributes?.themes || !!t.contributes?.iconThemes || !!t.contributes?.productIconThemes;
  }
  render(t) {
    const e = new zg();
    if (t.contributes?.themes) {
      e.appendMarkdown(`### ${D(13226, null)}

`);
      for (const n of t.contributes.themes) e.appendMarkdown(`- ${n.label}
`);
    }
    if (t.contributes?.iconThemes) {
      e.appendMarkdown(`### ${D(13227, null)}

`);
      for (const n of t.contributes.iconThemes) e.appendMarkdown(`- ${n.label}
`);
    }
    if (t.contributes?.productIconThemes) {
      e.appendMarkdown(`### ${D(13228, null)}

`);
      for (const n of t.contributes.productIconThemes) e.appendMarkdown(`- ${n.label}
`);
    }
    return {
      data: e,
      dispose: () => {}
    };
  }
};
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "themes",
  label: D(13229, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(nYE)
});
var Z$c = class extends at {
  constructor(t, e, n = !1, i = void 0) {
    super(), this.themesExtPoint = t, this.create = e, this.idRequired = n, this.builtInTheme = i, this.themesExtPointHandlerDisposable = this._register(new ei()), this.onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this.onDidChangeEmitter.event, this.extensionThemes = [], this.initialize();
  }
  dispose() {
    this.themesExtPointHandlerDisposable.clear(), super.dispose();
  }
  initialize() {
    this.themesExtPointHandlerDisposable.value = this.themesExtPoint.setHandler((t, e) => {
      const n = {},
        i = [];
      for (const s of this.extensionThemes) n[s.id] = s;
      this.extensionThemes.length = 0;
      for (const s of t) {
        const o = fTe.fromName(s.description.publisher, s.description.name, s.description.isBuiltin);
        this.onThemes(o, s.description.extensionLocation, s.value, this.extensionThemes, s.collector);
      }
      for (const s of this.extensionThemes) n[s.id] ? delete n[s.id] : i.push(s);
      const r = Object.values(n);
      this.onDidChangeEmitter.fire({
        themes: this.extensionThemes,
        added: i,
        removed: r
      });
    });
  }
  onThemes(t, e, n, i = [], r) {
    return Array.isArray(n) ? (n.forEach(s => {
      if (!s.path || !Zo(s.path)) {
        r?.error(D(13231, null, this.themesExtPoint.name, String(s.path)));
        return;
      }
      if (this.idRequired && (!s.id || !Zo(s.id))) {
        r?.error(D(13232, null, this.themesExtPoint.name, String(s.id)));
        return;
      }
      const o = js(e, s.path);
      t2(o, e) || r?.warn(D(13233, null, this.themesExtPoint.name, o.path, e.path));
      const a = this.create(s, o, t);
      i.push(a);
    }), i) : (r?.error(D(13230, null, this.themesExtPoint.name)), i);
  }
  findThemeById(t) {
    if (this.builtInTheme && this.builtInTheme.id === t) return this.builtInTheme;
    const e = this.getThemes();
    for (const n of e) if (n.id === t) return n;
  }
  findThemeBySettingsId(t, e) {
    if (this.builtInTheme && this.builtInTheme.settingsId === t) return this.builtInTheme;
    const n = this.getThemes();
    let i;
    for (const r of n) {
      if (r.settingsId === t) return r;
      r.settingsId === e && (i = r);
    }
    return i;
  }
  findThemeByExtensionLocation(t) {
    return t ? this.getThemes().filter(e => e.location && t2(e.location, t)) : [];
  }
  getThemes() {
    return this.extensionThemes;
  }
  getMarketplaceThemes(t, e, n) {
    const i = t?.contributes?.[this.themesExtPoint.name];
    return Array.isArray(i) ? this.onThemes(n, e, i) : [];
  }
};
E(), Lt(), Eo(), To(), Jf(), Ip(), f3i(), DF(), r5(), Ri(), SE(), WQl(), Ve(), bi(), fs(), PM(), Rr();
var qUn = Ui.as(_p.Configuration),
  Esn = [],
  Isn = [],
  xsn = [];
function Q3e(t) {
  return `\`#${t}#\``;
}
var j3t = "colorThemeConfiguration",
  iYE = {
    type: "string",
    markdownDescription: D(13177, null, Q3e(yh.DETECT_COLOR_SCHEME)),
    default: ih ? fI.COLOR_THEME_LIGHT : fI.COLOR_THEME_DARK,
    tags: [j3t],
    enum: Esn,
    enumDescriptions: xsn,
    enumItemLabels: Isn,
    errorMessage: D(13178, null)
  },
  rYE = {
    type: "string",
    markdownDescription: D(13179, null, Q3e(yh.DETECT_COLOR_SCHEME)),
    default: fI.COLOR_THEME_DARK,
    tags: [j3t],
    enum: Esn,
    enumDescriptions: xsn,
    enumItemLabels: Isn,
    errorMessage: D(13180, null)
  },
  sYE = {
    type: "string",
    markdownDescription: D(13181, null, Q3e(yh.DETECT_COLOR_SCHEME)),
    default: fI.COLOR_THEME_LIGHT,
    tags: [j3t],
    enum: Esn,
    enumDescriptions: xsn,
    enumItemLabels: Isn,
    errorMessage: D(13182, null)
  },
  oYE = {
    type: "string",
    markdownDescription: D(13183, null, Q3e(yh.DETECT_HC)),
    default: fI.COLOR_THEME_HC_DARK,
    tags: [j3t],
    enum: Esn,
    enumDescriptions: xsn,
    enumItemLabels: Isn,
    errorMessage: D(13184, null)
  },
  aYE = {
    type: "string",
    markdownDescription: D(13185, null, Q3e(yh.DETECT_HC)),
    default: fI.COLOR_THEME_HC_LIGHT,
    tags: [j3t],
    enum: Esn,
    enumDescriptions: xsn,
    enumItemLabels: Isn,
    errorMessage: D(13186, null)
  },
  lYE = {
    type: "boolean",
    markdownDescription: D(13187, null, Q3e(yh.PREFERRED_DARK_THEME), Q3e(yh.PREFERRED_LIGHT_THEME)),
    default: u2s,
    tags: [j3t]
  },
  OCb = {
    type: "object",
    description: D(13188, null),
    allOf: [{
      $ref: n_n
    }],
    default: {},
    defaultSnippets: [{
      body: {}
    }]
  },
  TYs = {
    type: ["string", "null"],
    default: fI.FILE_ICON_THEME,
    description: D(13189, null),
    enum: [null],
    enumItemLabels: [D(13190, null)],
    enumDescriptions: [D(13191, null)],
    errorMessage: D(13192, null)
  },
  EYs = {
    type: ["string", "null"],
    default: fI.PRODUCT_ICON_THEME,
    description: D(13193, null),
    enum: [fI.PRODUCT_ICON_THEME],
    enumItemLabels: [D(13194, null)],
    enumDescriptions: [D(13195, null)],
    errorMessage: D(13196, null)
  },
  cYE = {
    type: "boolean",
    default: !0,
    markdownDescription: D(13197, null, Q3e(yh.PREFERRED_HC_DARK_THEME), Q3e(yh.PREFERRED_HC_LIGHT_THEME)),
    scope: 1,
    tags: [j3t]
  },
  IYs = {
    id: "workbench",
    order: 7.1,
    type: "object",
    properties: {
      [yh.COLOR_THEME]: iYE,
      [yh.PREFERRED_DARK_THEME]: rYE,
      [yh.PREFERRED_LIGHT_THEME]: sYE,
      [yh.PREFERRED_HC_DARK_THEME]: oYE,
      [yh.PREFERRED_HC_LIGHT_THEME]: aYE,
      [yh.FILE_ICON_THEME]: TYs,
      [yh.COLOR_CUSTOMIZATIONS]: OCb,
      [yh.PRODUCT_ICON_THEME]: EYs
    }
  };
qUn.registerConfiguration(IYs);
var uYE = {
  id: "window",
  order: 8.1,
  type: "object",
  properties: {
    [yh.DETECT_HC]: cYE,
    [yh.DETECT_COLOR_SCHEME]: lYE
  }
};
qUn.registerConfiguration(uYE);
function Asn(t) {
  return {
    description: t,
    $ref: YKE
  };
}
var J$c = "^\\[[^\\]]*(\\]\\s*\\[[^\\]]*)*\\]$",
  FCb = {
    type: "object",
    properties: {
      comments: Asn(D(13198, null)),
      strings: Asn(D(13199, null)),
      keywords: Asn(D(13200, null)),
      numbers: Asn(D(13201, null)),
      types: Asn(D(13202, null)),
      functions: Asn(D(13203, null)),
      variables: Asn(D(13204, null)),
      textMateRules: {
        description: D(13205, null),
        $ref: CYs
      },
      semanticHighlighting: {
        description: D(13206, null),
        deprecationMessage: D(13207, null),
        markdownDeprecationMessage: D(13208, null, Q3e("editor.semanticTokenColorCustomizations")),
        type: "boolean"
      }
    },
    additionalProperties: !1
  },
  BCb = {
    description: D(13209, null),
    default: {},
    allOf: [{
      ...FCb,
      patternProperties: {
        "^\\[": {}
      }
    }]
  },
  eHc = {
    type: "object",
    properties: {
      enabled: {
        type: "boolean",
        description: D(13210, null),
        suggestSortText: "0_enabled"
      },
      rules: {
        $ref: m3i,
        description: D(13211, null),
        suggestSortText: "0_rules"
      }
    },
    additionalProperties: !1
  },
  UCb = {
    description: D(13212, null),
    default: {},
    allOf: [{
      ...eHc,
      patternProperties: {
        "^\\[": {}
      }
    }]
  },
  jCb = {
    id: "editor",
    order: 7.2,
    type: "object",
    properties: {
      [yh.TOKEN_COLOR_CUSTOMIZATIONS]: BCb,
      [yh.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS]: UCb
    }
  };
qUn.registerConfiguration(jCb);
var dYE = t => {
    if (typeof t != "string") return [];
    const e = GPi(t);
    return e === t ? [] : {
      value: e
    };
  },
  hYE = t => {
    if (!Sg(t)) return [];
    let e;
    for (const [n, i] of cCl) {
      const r = `[${n}]`;
      if (!Object.prototype.hasOwnProperty.call(t, r)) continue;
      e ??= {
        ...t
      };
      const s = `[${i}]`;
      e[s] ??= e[r], delete e[r];
    }
    return e ? {
      value: e
    } : [];
  };
Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([...[yh.COLOR_THEME, yh.PREFERRED_DARK_THEME, yh.PREFERRED_LIGHT_THEME, yh.PREFERRED_HC_DARK_THEME, yh.PREFERRED_HC_LIGHT_THEME].map(t => ({
  key: t,
  migrateFn: dYE
})), ...[yh.COLOR_CUSTOMIZATIONS, yh.TOKEN_COLOR_CUSTOMIZATIONS, yh.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS].map(t => ({
  key: t,
  migrateFn: hYE
}))]);
function $Cb(t) {
  return `workbench.lightHighContrastSlotUpgradeRan:${t.toString()}`;
}
async function pYE(t, e, n) {
  const i = $Cb(n);
  if (e.getBoolean(i, -1, !1)) return;
  const r = t.inspect(yh.PREFERRED_HC_LIGHT_THEME),
    s = [[r.userLocalValue, 3], [r.userRemoteValue, 4]];
  for (const [o, a] of s) {
    if (typeof o != "string") continue;
    const l = lCl(o);
    l !== o && (await t.updateValue(yh.PREFERRED_HC_LIGHT_THEME, l, a));
  }
  e.store(i, !0, -1, 1);
}
async function HCb(t, e, n, i, r) {
  const s = $Cb(r);
  if (e.getBoolean(s, -1, !1) || !i.currentProfile.isDefault && t.getValue(k8e)?.includes(yh.PREFERRED_HC_LIGHT_THEME)) return;
  let o;
  try {
    const a = await n.readFile(r);
    o = VT(a.value.toString())?.[yh.PREFERRED_HC_LIGHT_THEME];
  } catch (a) {
    if (aM(a) !== 1) throw a;
  }
  if (Xc(i.currentProfile.settingsResource, r)) {
    if (typeof o == "string") {
      const a = lCl(o);
      a !== o && (await t.updateValue(yh.PREFERRED_HC_LIGHT_THEME, a, 3));
    }
    e.store(s, !0, -1, 1);
  }
}
function mYE(t, e, n, i, r) {
  const s = new Pt(),
    o = i.currentProfile.settingsResource;
  return r.then(() => {
    const a = i.currentProfile.settingsResource;
    return Xc(a, o) ? pYE(t, e, a) : HCb(t, e, n, i, a);
  }).finally(() => {
    s.isDisposed || s.add(i.onDidChangeCurrentProfile(a => {
      HCb(t, e, n, i, a.profile.settingsResource).catch(Sr);
    }));
  }).catch(Sr), s;
}
function tHc(t) {
  t.sort((o, a) => o.label.localeCompare(a.label)), Esn.splice(0, Esn.length, ...t.map(o => o.settingsId)), xsn.splice(0, xsn.length, ...t.map(o => o.description || "")), Isn.splice(0, Isn.length, ...t.map(o => o.label || ""));
  const e = {
      properties: {}
    },
    n = {
      properties: {}
    },
    i = {
      properties: {}
    },
    r = {
      $ref: n_n,
      additionalProperties: !1
    },
    s = {
      properties: FCb.properties,
      additionalProperties: !1
    };
  for (const o of t) {
    const a = `[${o.settingsId}]`;
    e.properties[a] = r, n.properties[a] = s, i.properties[a] = eHc;
  }
  e.patternProperties = {
    [J$c]: r
  }, n.patternProperties = {
    [J$c]: s
  }, i.patternProperties = {
    [J$c]: eHc
  }, OCb.allOf[1] = e, BCb.allOf[1] = n, UCb.allOf[1] = i, qUn.notifyConfigurationSchemaUpdated(IYs, jCb);
}