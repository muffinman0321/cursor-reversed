var rRt = Ema,
  KFS = class {
    constructor(e, t) {
      this.fileService = e, this.languageService = t;
    }
    load(e) {
      return e.location ? this.loadIconThemeDocument(e.location).then(t => {
        const n = this.processIconThemeDocument(e.id, e.location, t);
        return e.styleSheetContent = n.content, e.hasFileIcons = n.hasFileIcons, e.hasFolderIcons = n.hasFolderIcons, e.hidesExplorerArrows = n.hidesExplorerArrows, e.isLoaded = !0, e.styleSheetContent;
      }) : Promise.resolve(e.styleSheetContent);
    }
    loadIconThemeDocument(e) {
      return this.fileService.readExtensionResource(e).then(t => {
        const n = [],
          i = jk(t, n);
        return n.length > 0 ? Promise.reject(new Error(k(13061, null, n.map(r => XIt(r.error)).join(", ")))) : HTe(i) !== "object" ? Promise.reject(new Error(k(13062, null))) : Promise.resolve(i);
      });
    }
    processIconThemeDocument(e, t, n) {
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
        a = fl(t);
      function c(v) {
        return Zr(a, v);
      }
      function l(v, b) {
        function y(w, E) {
          if (E) {
            let x = s[E];
            x || (x = s[E] = new fve()), x.push(w);
          }
        }
        if (v) {
          let w = Rv`.show-file-icons`;
          b && (w = Rv`${b} ${w}`);
          const E = Rv`.monaco-tl-twistie.collapsible:not(.collapsed) + .monaco-tl-contents`;
          v.folder && (y(Rv`${w} .folder-icon::before`, v.folder), i.hasFolderIcons = !0), v.folderExpanded && (y(Rv`${w} ${E} .folder-icon::before`, v.folderExpanded), i.hasFolderIcons = !0);
          const x = v.rootFolder || v.folder,
            A = v.rootFolderExpanded || v.folderExpanded;
          x && (y(Rv`${w} .rootfolder-icon::before`, x), i.hasFolderIcons = !0), A && (y(Rv`${w} ${E} .rootfolder-icon::before`, A), i.hasFolderIcons = !0), v.file && (y(Rv`${w} .file-icon::before`, v.file), i.hasFileIcons = !0);
          const M = v.folderNames;
          if (M) for (const G in M) {
            const j = new fve(),
              q = T0r(G.toLowerCase(), j);
            j.push(Rv`.${VOe(q)}-name-folder-icon`), y(Rv`${w} ${j.join("")}.folder-icon::before`, M[G]), i.hasFolderIcons = !0;
          }
          const D = v.folderNamesExpanded;
          if (D) for (const G in D) {
            const j = new fve(),
              q = T0r(G.toLowerCase(), j);
            j.push(Rv`.${VOe(q)}-name-folder-icon`), y(Rv`${w} ${E} ${j.join("")}.folder-icon::before`, D[G]), i.hasFolderIcons = !0;
          }
          const L = v.rootFolderNames;
          if (L) for (const G in L) {
            const j = G.toLowerCase();
            y(Rv`${w} .${VOe(j)}-root-name-folder-icon.rootfolder-icon::before`, L[G]), i.hasFolderIcons = !0;
          }
          const O = v.rootFolderNamesExpanded;
          if (O) for (const G in O) {
            const j = G.toLowerCase();
            y(Rv`${w} ${E} .${VOe(j)}-root-name-folder-icon.rootfolder-icon::before`, O[G]), i.hasFolderIcons = !0;
          }
          const F = v.languageIds;
          if (F) {
            !F.jsonc && F.json && (F.jsonc = F.json);
            for (const G in F) y(Rv`${w} .${VOe(G)}-lang-file-icon.file-icon::before`, F[G]), i.hasFileIcons = !0, r = !0, o[G] = !0;
          }
          const H = v.fileExtensions;
          if (H) for (const G in H) {
            const j = new fve(),
              z = T0r(G.toLowerCase(), j).split(".");
            if (z.length) {
              for (let Y = 0; Y < z.length; Y++) j.push(Rv`.${VOe(z.slice(Y).join("."))}-ext-file-icon`);
              j.push(Rv`.ext-file-icon`);
            }
            y(Rv`${w} ${j.join("")}.file-icon::before`, H[G]), i.hasFileIcons = !0, r = !0;
          }
          const B = v.fileNames;
          if (B) for (const G in B) {
            const j = new fve(),
              q = T0r(G.toLowerCase(), j);
            j.push(Rv`.${VOe(q)}-name-file-icon`), j.push(Rv`.name-file-icon`);
            const z = q.split(".");
            if (z.length) {
              for (let Y = 1; Y < z.length; Y++) j.push(Rv`.${VOe(z.slice(Y).join("."))}-ext-file-icon`);
              j.push(Rv`.ext-file-icon`);
            }
            y(Rv`${w} ${j.join("")}.file-icon::before`, B[G]), i.hasFileIcons = !0, r = !0;
          }
        }
      }
      if (l(n), l(n.light, Rv`.vs`), l(n.highContrast, Rv`.hc-black`), l(n.highContrast, Rv`.hc-light`), !i.hasFileIcons && !i.hasFolderIcons) return i;
      const u = n.showLanguageModeIcons === !0 || r && n.showLanguageModeIcons !== !1,
        h = new fve(),
        p = n.fonts,
        g = new Map();
      if (Array.isArray(p)) {
        const v = this.tryNormalizeFontSize(p[0].size) || "150%";
        p.forEach(b => {
          const y = new fve();
          y.push(...b.src.map(E => Rv`${PE(c(E.path))} format(${y$(E.format)})`)), h.push(Rv`@font-face { src: ${y.join(", ")}; font-family: ${y$(b.id)}; font-weight: ${l0i(b.weight)}; font-style: ${l0i(b.style)}; font-display: block; }`);
          const w = this.tryNormalizeFontSize(b.size);
          w !== void 0 && w !== v && g.set(b.id, w);
        }), h.push(Rv`.show-file-icons .file-icon::before, .show-file-icons .folder-icon::before, .show-file-icons .rootfolder-icon::before { font-family: ${y$(p[0].id)}; font-size: ${KQc(v)}; }`);
      }
      const f = y$("\\2001");
      for (const v in s) {
        const b = s[v],
          y = n.iconDefinitions[v];
        if (y) {
          if (y.iconPath) h.push(Rv`${b.join(", ")} { content: ${f}; background-image: ${PE(c(y.iconPath))}; }`);else if (y.fontCharacter || y.fontColor) {
            const w = new fve();
            y.fontColor && y.fontColor.match(fds) && w.push(Rv`color: ${QVg(y.fontColor)};`), y.fontCharacter && w.push(Rv`content: ${y$(y.fontCharacter)};`);
            const E = y.fontSize ?? (y.fontId ? g.get(y.fontId) : void 0);
            E && E.match(Q0i) && w.push(Rv`font-size: ${KQc(E)};`), y.fontId && w.push(Rv`font-family: ${y$(y.fontId)};`), u && w.push(Rv`background-image: unset;`), h.push(Rv`${b.join(", ")} { ${w.join(" ")} }`);
          }
        }
      }
      if (u) {
        for (const v of this.languageService.getRegisteredLanguageIds()) if (!o[v]) {
          const b = this.languageService.getIcon(v);
          if (b) {
            const y = Rv`.show-file-icons .${VOe(v)}-lang-file-icon.file-icon::before`;
            h.push(Rv`${y} { content: ${f}; background-image: ${PE(b.dark)}; }`), h.push(Rv`.vs ${y} { content: ${f}; background-image: ${PE(b.light)}; }`);
          }
        }
      }
      return i.content = h.join(`
`), i;
    }
    tryNormalizeFontSize(e) {
      if (!e) return;
      const t = 13;
      if (e.endsWith("px")) {
        const n = parseInt(e, 10);
        if (!isNaN(n)) return Math.round(n / t * 100) + "%";
      }
      return e;
    }
  };
function T0r(e, t) {
  const n = e.lastIndexOf("/");
  if (n >= 0) {
    const i = e.substring(0, n);
    return t.push(Rv`.${VOe(i)}-name-dir-icon`), e.substring(n + 1);
  }
  return e;
}
function VOe(e) {
  return e = zWt(e), Vft(e, !0);
}
cw(), $Z(), Wi(), Ui(), hi(), I(), ut(), pr(), F3(), oc();
var bvm = ["comment", "comment.block", "comment.block.documentation", "comment.line", "constant", "constant.character", "constant.character.escape", "constant.numeric", "constant.numeric.integer", "constant.numeric.float", "constant.numeric.hex", "constant.numeric.octal", "constant.other", "constant.regexp", "constant.rgb-value", "emphasis", "entity", "entity.name", "entity.name.class", "entity.name.function", "entity.name.method", "entity.name.section", "entity.name.selector", "entity.name.tag", "entity.name.type", "entity.other", "entity.other.attribute-name", "entity.other.inherited-class", "invalid", "invalid.deprecated", "invalid.illegal", "keyword", "keyword.control", "keyword.operator", "keyword.operator.new", "keyword.operator.assignment", "keyword.operator.arithmetic", "keyword.operator.logical", "keyword.other", "markup", "markup.bold", "markup.changed", "markup.deleted", "markup.heading", "markup.inline.raw", "markup.inserted", "markup.italic", "markup.list", "markup.list.numbered", "markup.list.unnumbered", "markup.other", "markup.quote", "markup.raw", "markup.underline", "markup.underline.link", "meta", "meta.block", "meta.cast", "meta.class", "meta.function", "meta.function-call", "meta.preprocessor", "meta.return-type", "meta.selector", "meta.tag", "meta.type.annotation", "meta.type", "punctuation.definition.string.begin", "punctuation.definition.string.end", "punctuation.separator", "punctuation.separator.continuation", "punctuation.terminator", "storage", "storage.modifier", "storage.type", "string", "string.interpolated", "string.other", "string.quoted", "string.quoted.double", "string.quoted.other", "string.quoted.single", "string.quoted.triple", "string.regexp", "string.unquoted", "strong", "support", "support.class", "support.constant", "support.function", "support.other", "support.type", "support.type.property-name", "support.variable", "variable", "variable.language", "variable.name", "variable.other", "variable.other.readwrite", "variable.parameter"],
  E0r = "vscode://schemas/textmate-colors",
  YFS = `${E0r}#/definitions/colorGroup`,
  XFS = {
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
        description: k(13106, null),
        properties: {
          foreground: {
            type: "string",
            description: k(13107, null),
            format: "color-hex",
            default: "#ff0000"
          },
          background: {
            type: "string",
            deprecationMessage: k(13108, null)
          },
          fontStyle: {
            type: "string",
            description: k(13109, null),
            pattern: "^(\\s*\\b(italic|bold|underline|strikethrough))*\\s*$",
            patternErrorMessage: k(13110, null),
            defaultSnippets: [{
              label: k(13111, null),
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
          description: k(13112, null)
        },
        scope: {
          description: k(13113, null),
          anyOf: [{
            enum: bvm
          }, {
            type: "string"
          }, {
            type: "array",
            items: {
              enum: bvm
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
  yvm = "vscode://schemas/color-theme",
  ZFS = {
    type: "object",
    allowComments: !0,
    allowTrailingCommas: !0,
    properties: {
      colors: {
        description: k(13114, null),
        $ref: Y3t,
        additionalProperties: !1
      },
      tokenColors: {
        anyOf: [{
          type: "string",
          description: k(13115, null)
        }, {
          description: k(13116, null),
          $ref: E0r
        }]
      },
      semanticHighlighting: {
        type: "boolean",
        description: k(13117, null)
      },
      semanticTokenColors: {
        type: "object",
        description: k(13118, null),
        $ref: tvr
      }
    }
  };
function QFS() {
  const e = yn.as(p2.JSONContribution);
  e.registerSchema(yvm, ZFS), e.registerSchema(E0r, XFS);
}
Mn(), voe(), ep(), I(), ut(), Ir(), Ui(), w4(), Ct(), we(), kg(), pr(), wm(), yC();
function JFS() {
  return Iw.registerExtensionPoint({
    extensionPoint: "themes",
    jsonSchema: {
      description: k(13213, null),
      type: "array",
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            label: "${1:label}",
            id: "${2:id}",
            uiTheme: lN.VS_DARK,
            path: "./themes/${3:id}.tmTheme."
          }
        }],
        properties: {
          id: {
            description: k(13214, null),
            type: "string"
          },
          label: {
            description: k(13215, null),
            type: "string"
          },
          uiTheme: {
            description: k(13216, null),
            enum: [lN.VS, lN.VS_DARK, lN.HC_BLACK, lN.HC_LIGHT]
          },
          path: {
            description: k(13217, null),
            type: "string"
          }
        },
        required: ["path", "uiTheme"]
      }
    }
  });
}
function e3S() {
  return Iw.registerExtensionPoint({
    extensionPoint: "iconThemes",
    jsonSchema: {
      description: k(13218, null),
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
            description: k(13219, null),
            type: "string"
          },
          label: {
            description: k(13220, null),
            type: "string"
          },
          path: {
            description: k(13221, null),
            type: "string"
          }
        },
        required: ["path", "id"]
      }
    }
  });
}
function t3S() {
  return Iw.registerExtensionPoint({
    extensionPoint: "productIconThemes",
    jsonSchema: {
      description: k(13222, null),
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
            description: k(13223, null),
            type: "string"
          },
          label: {
            description: k(13224, null),
            type: "string"
          },
          path: {
            description: k(13225, null),
            type: "string"
          }
        },
        required: ["path", "id"]
      }
    }
  });
}
var n3S = class extends Ee {
  constructor() {
    super(...arguments), this.type = "markdown";
  }
  shouldRender(e) {
    return !!e.contributes?.themes || !!e.contributes?.iconThemes || !!e.contributes?.productIconThemes;
  }
  render(e) {
    const t = new Lc();
    if (e.contributes?.themes) {
      t.appendMarkdown(`### ${k(13226, null)}

`);
      for (const n of e.contributes.themes) t.appendMarkdown(`- ${n.label}
`);
    }
    if (e.contributes?.iconThemes) {
      t.appendMarkdown(`### ${k(13227, null)}

`);
      for (const n of e.contributes.iconThemes) t.appendMarkdown(`- ${n.label}
`);
    }
    if (e.contributes?.productIconThemes) {
      t.appendMarkdown(`### ${k(13228, null)}

`);
      for (const n of e.contributes.productIconThemes) t.appendMarkdown(`- ${n.label}
`);
    }
    return {
      data: t,
      dispose: () => {}
    };
  }
};
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "themes",
  label: k(13229, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(n3S)
});
var Ima = class extends Ee {
  constructor(e, t, n = !1, i = void 0) {
    super(), this.themesExtPoint = e, this.create = t, this.idRequired = n, this.builtInTheme = i, this.themesExtPointHandlerDisposable = this._register(new on()), this.onDidChangeEmitter = this._register(new be()), this.onDidChange = this.onDidChangeEmitter.event, this.extensionThemes = [], this.initialize();
  }
  dispose() {
    this.themesExtPointHandlerDisposable.clear(), super.dispose();
  }
  initialize() {
    this.themesExtPointHandlerDisposable.value = this.themesExtPoint.setHandler((e, t) => {
      const n = {},
        i = [];
      for (const s of this.extensionThemes) n[s.id] = s;
      this.extensionThemes.length = 0;
      for (const s of e) {
        const o = Eye.fromName(s.description.publisher, s.description.name, s.description.isBuiltin);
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
  onThemes(e, t, n, i = [], r) {
    return Array.isArray(n) ? (n.forEach(s => {
      if (!s.path || !ns(s.path)) {
        r?.error(k(13231, null, this.themesExtPoint.name, String(s.path)));
        return;
      }
      if (this.idRequired && (!s.id || !ns(s.id))) {
        r?.error(k(13232, null, this.themesExtPoint.name, String(s.id)));
        return;
      }
      const o = Zr(t, s.path);
      P3(o, t) || r?.warn(k(13233, null, this.themesExtPoint.name, o.path, t.path));
      const a = this.create(s, o, e);
      i.push(a);
    }), i) : (r?.error(k(13230, null, this.themesExtPoint.name)), i);
  }
  findThemeById(e) {
    if (this.builtInTheme && this.builtInTheme.id === e) return this.builtInTheme;
    const t = this.getThemes();
    for (const n of t) if (n.id === e) return n;
  }
  findThemeBySettingsId(e, t) {
    if (this.builtInTheme && this.builtInTheme.settingsId === e) return this.builtInTheme;
    const n = this.getThemes();
    let i;
    for (const r of n) {
      if (r.settingsId === e) return r;
      r.settingsId === t && (i = r);
    }
    return i;
  }
  findThemeByExtensionLocation(e) {
    return e ? this.getThemes().filter(t => t.location && P3(t.location, e)) : [];
  }
  getThemes() {
    return this.extensionThemes;
  }
  getMarketplaceThemes(e, t, n) {
    const i = e?.contributes?.[this.themesExtPoint.name];
    return Array.isArray(i) ? this.onThemes(n, t, i) : [];
  }
};
I(), ut(), Ir(), pr(), _h(), oc(), w4(), Ux(), qn(), yC(), I();
var Svm = !1;
we(), ii(), Wi(), YE(), Ui();
var jtn = yn.as(gu.Configuration),
  sRt = [],
  oRt = [],
  aRt = [];
function HSe(e) {
  return `\`#${e}#\``;
}
var jat = "colorThemeConfiguration",
  i3S = {
    type: "string",
    markdownDescription: k(13177, null, HSe(Fp.DETECT_COLOR_SCHEME)),
    default: Fl ? q2.COLOR_THEME_LIGHT : q2.COLOR_THEME_DARK,
    tags: [jat],
    enum: sRt,
    enumDescriptions: aRt,
    enumItemLabels: oRt,
    errorMessage: k(13178, null)
  },
  r3S = {
    type: "string",
    markdownDescription: k(13179, null, HSe(Fp.DETECT_COLOR_SCHEME)),
    default: q2.COLOR_THEME_DARK,
    tags: [jat],
    enum: sRt,
    enumDescriptions: aRt,
    enumItemLabels: oRt,
    errorMessage: k(13180, null)
  },
  s3S = {
    type: "string",
    markdownDescription: k(13181, null, HSe(Fp.DETECT_COLOR_SCHEME)),
    default: q2.COLOR_THEME_LIGHT,
    tags: [jat],
    enum: sRt,
    enumDescriptions: aRt,
    enumItemLabels: oRt,
    errorMessage: k(13182, null)
  },
  o3S = {
    type: "string",
    markdownDescription: k(13183, null, HSe(Fp.DETECT_HC)),
    default: q2.COLOR_THEME_HC_DARK,
    tags: [jat],
    enum: sRt,
    enumDescriptions: aRt,
    enumItemLabels: oRt,
    errorMessage: k(13184, null)
  },
  a3S = {
    type: "string",
    markdownDescription: k(13185, null, HSe(Fp.DETECT_HC)),
    default: q2.COLOR_THEME_HC_LIGHT,
    tags: [jat],
    enum: sRt,
    enumDescriptions: aRt,
    enumItemLabels: oRt,
    errorMessage: k(13186, null)
  },
  c3S = {
    type: "boolean",
    markdownDescription: k(13187, null, HSe(Fp.PREFERRED_DARK_THEME), HSe(Fp.PREFERRED_LIGHT_THEME)),
    default: Svm,
    tags: [jat]
  },
  kvm = {
    type: "object",
    description: k(13188, null),
    allOf: [{
      $ref: Y3t
    }],
    default: {},
    defaultSnippets: [{
      body: {}
    }]
  },
  I0r = {
    type: ["string", "null"],
    default: q2.FILE_ICON_THEME,
    description: k(13189, null),
    enum: [null],
    enumItemLabels: [k(13190, null)],
    enumDescriptions: [k(13191, null)],
    errorMessage: k(13192, null)
  },
  x0r = {
    type: ["string", "null"],
    default: q2.PRODUCT_ICON_THEME,
    description: k(13193, null),
    enum: [q2.PRODUCT_ICON_THEME],
    enumItemLabels: [k(13194, null)],
    enumDescriptions: [k(13195, null)],
    errorMessage: k(13196, null)
  },
  l3S = {
    type: "boolean",
    default: !0,
    markdownDescription: k(13197, null, HSe(Fp.PREFERRED_HC_DARK_THEME), HSe(Fp.PREFERRED_HC_LIGHT_THEME)),
    scope: 1,
    tags: [jat]
  },
  A0r = {
    id: "workbench",
    order: 7.1,
    type: "object",
    properties: {
      [Fp.COLOR_THEME]: i3S,
      [Fp.PREFERRED_DARK_THEME]: r3S,
      [Fp.PREFERRED_LIGHT_THEME]: s3S,
      [Fp.PREFERRED_HC_DARK_THEME]: o3S,
      [Fp.PREFERRED_HC_LIGHT_THEME]: a3S,
      [Fp.FILE_ICON_THEME]: I0r,
      [Fp.COLOR_CUSTOMIZATIONS]: kvm,
      [Fp.PRODUCT_ICON_THEME]: x0r
    }
  };
jtn.registerConfiguration(A0r);
var u3S = {
  id: "window",
  order: 8.1,
  type: "object",
  properties: {
    [Fp.DETECT_HC]: l3S,
    [Fp.DETECT_COLOR_SCHEME]: c3S
  }
};
jtn.registerConfiguration(u3S);
function cRt(e) {
  return {
    description: e,
    $ref: YFS
  };
}
var xma = "^\\[[^\\]]*(\\]\\s*\\[[^\\]]*)*\\]$",
  wvm = {
    type: "object",
    properties: {
      comments: cRt(k(13198, null)),
      strings: cRt(k(13199, null)),
      keywords: cRt(k(13200, null)),
      numbers: cRt(k(13201, null)),
      types: cRt(k(13202, null)),
      functions: cRt(k(13203, null)),
      variables: cRt(k(13204, null)),
      textMateRules: {
        description: k(13205, null),
        $ref: E0r
      },
      semanticHighlighting: {
        description: k(13206, null),
        deprecationMessage: k(13207, null),
        markdownDeprecationMessage: k(13208, null, HSe("editor.semanticTokenColorCustomizations")),
        type: "boolean"
      }
    },
    additionalProperties: !1
  },
  Cvm = {
    description: k(13209, null),
    default: {},
    allOf: [{
      ...wvm,
      patternProperties: {
        "^\\[": {}
      }
    }]
  },
  Ama = {
    type: "object",
    properties: {
      enabled: {
        type: "boolean",
        description: k(13210, null),
        suggestSortText: "0_enabled"
      },
      rules: {
        $ref: tvr,
        description: k(13211, null),
        suggestSortText: "0_rules"
      }
    },
    additionalProperties: !1
  },
  Tvm = {
    description: k(13212, null),
    default: {},
    allOf: [{
      ...Ama,
      patternProperties: {
        "^\\[": {}
      }
    }]
  },
  Evm = {
    id: "editor",
    order: 7.2,
    type: "object",
    properties: {
      [Fp.TOKEN_COLOR_CUSTOMIZATIONS]: Cvm,
      [Fp.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS]: Tvm
    }
  };
jtn.registerConfiguration(Evm);
var d3S = e => {
    if (typeof e != "string") return [];
    const t = ABo(e);
    return t === e ? [] : {
      value: t
    };
  },
  h3S = e => {
    if (!up(e)) return [];
    let t;
    for (const [n, i] of RBo) {
      const r = `[${n}]`;
      if (!Object.prototype.hasOwnProperty.call(e, r)) continue;
      t ??= {
        ...e
      };
      const s = `[${i}]`;
      t[s] ??= t[r], delete t[r];
    }
    return t ? {
      value: t
    } : [];
  };
yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([...[Fp.COLOR_THEME, Fp.PREFERRED_DARK_THEME, Fp.PREFERRED_LIGHT_THEME, Fp.PREFERRED_HC_DARK_THEME, Fp.PREFERRED_HC_LIGHT_THEME].map(e => ({
  key: e,
  migrateFn: d3S
})), ...[Fp.COLOR_CUSTOMIZATIONS, Fp.TOKEN_COLOR_CUSTOMIZATIONS, Fp.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS].map(e => ({
  key: e,
  migrateFn: h3S
}))]);
function Ivm(e) {
  return `workbench.lightHighContrastSlotUpgradeRan:${e.toString()}`;
}
async function p3S(e, t, n) {
  const i = Ivm(n);
  if (t.getBoolean(i, -1, !1)) return;
  const r = e.inspect(Fp.PREFERRED_HC_LIGHT_THEME),
    s = [[r.userLocalValue, 3], [r.userRemoteValue, 4]];
  for (const [o, a] of s) {
    if (typeof o != "string") continue;
    const c = AZh(o);
    c !== o && (await e.updateValue(Fp.PREFERRED_HC_LIGHT_THEME, c, a));
  }
  t.store(i, !0, -1, 1);
}
async function xvm(e, t, n, i, r) {
  const s = Ivm(r);
  if (t.getBoolean(s, -1, !1) || !i.currentProfile.isDefault && e.getValue(Gz)?.includes(Fp.PREFERRED_HC_LIGHT_THEME)) return;
  let o;
  try {
    const a = await n.readFile(r);
    o = jk(a.value.toString())?.[Fp.PREFERRED_HC_LIGHT_THEME];
  } catch (a) {
    if (ZO(a) !== 1) throw a;
  }
  if (xc(i.currentProfile.settingsResource, r)) {
    if (typeof o == "string") {
      const a = AZh(o);
      a !== o && (await e.updateValue(Fp.PREFERRED_HC_LIGHT_THEME, a, 3));
    }
    t.store(s, !0, -1, 1);
  }
}
function m3S(e, t, n, i, r) {
  const s = new We(),
    o = i.currentProfile.settingsResource;
  return r.then(() => {
    const a = i.currentProfile.settingsResource;
    return xc(a, o) ? p3S(e, t, a) : xvm(e, t, n, i, a);
  }).finally(() => {
    s.isDisposed || s.add(i.onDidChangeCurrentProfile(a => {
      xvm(e, t, n, i, a.profile.settingsResource).catch(Vr);
    }));
  }).catch(Vr), s;
}
function Rma(e) {
  e.sort((o, a) => o.label.localeCompare(a.label)), sRt.splice(0, sRt.length, ...e.map(o => o.settingsId)), aRt.splice(0, aRt.length, ...e.map(o => o.description || "")), oRt.splice(0, oRt.length, ...e.map(o => o.label || ""));
  const t = {
      properties: {}
    },
    n = {
      properties: {}
    },
    i = {
      properties: {}
    },
    r = {
      $ref: Y3t,
      additionalProperties: !1
    },
    s = {
      properties: wvm.properties,
      additionalProperties: !1
    };
  for (const o of e) {
    const a = `[${o.settingsId}]`;
    t.properties[a] = r, n.properties[a] = s, i.properties[a] = Ama;
  }
  t.patternProperties = {
    [xma]: r
  }, n.patternProperties = {
    [xma]: s
  }, i.patternProperties = {
    [xma]: Ama
  }, kvm.allOf[1] = t, Cvm.allOf[1] = n, Tvm.allOf[1] = i, jtn.notifyConfigurationSchemaUpdated(A0r, Evm);
}
function Avm(e) {
  I0r.enum.splice(1, Number.MAX_VALUE, ...e.map(t => t.settingsId)), I0r.enumItemLabels.splice(1, Number.MAX_VALUE, ...e.map(t => t.label)), I0r.enumDescriptions.splice(1, Number.MAX_VALUE, ...e.map(t => t.description || "")), jtn.notifyConfigurationSchemaUpdated(A0r);
}
function Rvm(e) {
  x0r.enum.splice(1, Number.MAX_VALUE, ...e.map(t => t.settingsId)), x0r.enumItemLabels.splice(1, Number.MAX_VALUE, ...e.map(t => t.label)), x0r.enumDescriptions.splice(1, Number.MAX_VALUE, ...e.map(t => t.description || "")), jtn.notifyConfigurationSchemaUpdated(A0r);
}
var g3S = {
    [ef.DARK]: Fp.PREFERRED_DARK_THEME,
    [ef.LIGHT]: Fp.PREFERRED_LIGHT_THEME,
    [ef.HIGH_CONTRAST_DARK]: Fp.PREFERRED_HC_DARK_THEME,
    [ef.HIGH_CONTRAST_LIGHT]: Fp.PREFERRED_HC_LIGHT_THEME
  },
  f3S = class {
    constructor(e, t) {
      this.configurationService = e, this.hostColorService = t;
    }
    get colorTheme() {
      const e = this.configurationService.getValue(this.getColorThemeSettingId());
      return typeof e == "string" ? ABo(e) : e;
    }
    get fileIconTheme() {
      return this.configurationService.getValue(Fp.FILE_ICON_THEME);
    }
    get productIconTheme() {
      return this.configurationService.getValue(Fp.PRODUCT_ICON_THEME);
    }
    get colorCustomizations() {
      return this.configurationService.getValue(Fp.COLOR_CUSTOMIZATIONS) || {};
    }
    get tokenColorCustomizations() {
      return this.configurationService.getValue(Fp.TOKEN_COLOR_CUSTOMIZATIONS) || {};
    }
    get semanticTokenColorCustomizations() {
      return this.configurationService.getValue(Fp.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS);
    }
    getPreferredColorScheme() {
      if (this.configurationService.getValue(Fp.DETECT_HC) && this.hostColorService.highContrast) return this.hostColorService.dark ? ef.HIGH_CONTRAST_DARK : ef.HIGH_CONTRAST_LIGHT;
      if (this.configurationService.getValue(Fp.DETECT_COLOR_SCHEME)) return this.hostColorService.dark ? ef.DARK : ef.LIGHT;
    }
    isDetectingColorScheme() {
      return this.configurationService.getValue(Fp.DETECT_COLOR_SCHEME);
    }
    getColorThemeSettingId() {
      const e = this.getPreferredColorScheme();
      return e ? g3S[e] : Fp.COLOR_THEME;
    }
    async setColorTheme(e, t) {
      return await this.writeConfiguration(this.getColorThemeSettingId(), e.settingsId, t), e;
    }
    async setFileIconTheme(e, t) {
      return await this.writeConfiguration(Fp.FILE_ICON_THEME, e.settingsId, t), e;
    }
    async setProductIconTheme(e, t) {
      return await this.writeConfiguration(Fp.PRODUCT_ICON_THEME, e.settingsId, t), e;
    }
    isDefaultColorTheme() {
      const e = this.configurationService.inspect(this.getColorThemeSettingId());
      return e && e.default?.value === e.value;
    }
    findAutoConfigurationTarget(e) {
      const t = this.configurationService.inspect(e);
      if (dm(t.workspaceFolderValue)) {
        if (dm(t.workspaceValue)) {
          if (!dm(t.userRemote)) return 4;
        } else return 5;
      } else return 6;
      return 2;
    }
    async writeConfiguration(e, t, n) {
      if (n === void 0 || n === "preview") return;
      const i = this.configurationService.inspect(e);
      if (n === "auto") return this.configurationService.updateValue(e, t);
      if (n === 2) {
        if (t === i.userValue) return Promise.resolve(void 0);
        if (t === i.defaultValue) {
          if (dm(i.userValue)) return Promise.resolve(void 0);
          t = void 0;
        }
      } else if ((n === 5 || n === 6 || n === 4) && t === i.value) return Promise.resolve(void 0);
      return this.configurationService.updateValue(e, t, n);
    }
  };
I(), ut(), ga(), Ui(), YE(), w4(), Ir(), hh(), Ar();
var Xqn = "",
  Mma = class fVe {
    constructor(t, n, i) {
      this.iconThemeDocument = {
        iconDefinitions: new Map()
      }, this.id = t, this.label = n, this.settingsId = i, this.isLoaded = !1;
    }
    getIcon(t) {
      return b3S(t, this.iconThemeDocument);
    }
    ensureLoaded(t, n) {
      return this.isLoaded ? Promise.resolve(this.styleSheetContent) : this.load(t, n);
    }
    reload(t, n) {
      return this.load(t, n);
    }
    async load(t, n) {
      const i = this.location;
      if (!i) return Promise.resolve(this.styleSheetContent);
      const r = [];
      return this.iconThemeDocument = await v3S(t, i, r), this.isLoaded = !0, r.length && n.error(k(13063, null, i.toString(), r.join(`
`))), this.styleSheetContent;
    }
    static fromExtensionTheme(t, n, i) {
      const r = i.extensionId + "-" + t.id,
        s = t.label || du(t.path),
        o = t.id,
        a = new fVe(r, s, o);
      return a.description = t.description, a.location = n, a.extensionData = i, a.watch = t._watch, a.isLoaded = !1, a;
    }
    static createUnloadedTheme(t) {
      const n = new fVe(t, "", "__" + t);
      return n.isLoaded = !1, n.extensionData = void 0, n.watch = !1, n;
    }
    static get defaultTheme() {
      let t = fVe._defaultProductIconTheme;
      return t || (t = fVe._defaultProductIconTheme = new fVe(Xqn, k(13064, null), q2.PRODUCT_ICON_THEME), t.isLoaded = !0, t.extensionData = void 0, t.watch = !1), t;
    }
    static fromStorageData(t) {
      const n = t.get(fVe.STORAGE_KEY, 0);
      if (n) try {
        const i = JSON.parse(n),
          r = new fVe("", "", "");
        for (const a in i) switch (a) {
          case "id":
          case "label":
          case "description":
          case "settingsId":
          case "styleSheetContent":
          case "watch":
            r[a] = i[a];
            break;
          case "location":
            break;
          case "extensionData":
            r.extensionData = Eye.fromJSONObject(i.extensionData);
            break;
        }
        const {
          iconDefinitions: s,
          iconFontDefinitions: o
        } = i;
        if (Array.isArray(s) && up(o)) {
          const a = new Map();
          for (const c of s) {
            const {
              id: l,
              fontCharacter: u,
              fontId: h
            } = c;
            if (ns(l) && ns(u)) if (ns(h)) {
              const p = Y0i.fromJSONObject(o[h]);
              p && a.set(l, {
                fontCharacter: u,
                font: {
                  id: h,
                  definition: p
                }
              });
            } else a.set(l, {
              fontCharacter: u
            });
          }
          r.iconThemeDocument = {
            iconDefinitions: a
          };
        }
        return r;
      } catch {
        return;
      }
    }
    toStorage(t) {
      const n = [],
        i = {};
      for (const s of this.iconThemeDocument.iconDefinitions.entries()) {
        const o = s[1].font;
        n.push({
          id: s[0],
          fontCharacter: s[1].fontCharacter,
          fontId: o?.id
        }), o && i[o.id] === void 0 && (i[o.id] = Y0i.toJSONObject(o.definition));
      }
      const r = JSON.stringify({
        id: this.id,
        label: this.label,
        description: this.description,
        settingsId: this.settingsId,
        styleSheetContent: this.styleSheetContent,
        watch: this.watch,
        extensionData: Eye.toJSONObject(this.extensionData),
        iconDefinitions: n,
        iconFontDefinitions: i
      });
      t.store(fVe.STORAGE_KEY, r, 0, 1);
    }
  };
Mma.STORAGE_KEY = "productIconThemeData", Mma._defaultProductIconTheme = null;
var lRt = Mma;
function v3S(e, t, n) {
  return e.readExtensionResource(t).then(i => {
    const r = [],
      s = jk(i, r);
    if (r.length > 0) return Promise.reject(new Error(k(13065, null, r.map(u => XIt(u.error)).join(", "))));
    if (HTe(s) !== "object") return Promise.reject(new Error(k(13066, null)));
    if (!s.iconDefinitions || !Array.isArray(s.fonts) || !s.fonts.length) return Promise.reject(new Error(k(13067, null)));
    const o = fl(t),
      a = new Map();
    for (const u of s.fonts) {
      const h = u.id;
      if (ns(h) && h.match(F5t)) {
        let p;
        ns(u.weight) && u.weight.match(Z0i) ? p = u.weight : n.push(k(13068, null, u.id));
        let g;
        ns(u.style) && u.style.match(X0i) ? g = u.style : n.push(k(13069, null, u.id));
        const f = [];
        if (Array.isArray(u.src)) for (const v of u.src) if (ns(v.path) && ns(v.format) && v.format.match(Kel)) {
          const b = Zr(o, v.path);
          f.push({
            location: b,
            format: v.format
          });
        } else n.push(k(13070, null, u.id));
        f.length ? a.set(h, {
          weight: p,
          style: g,
          src: f
        }) : n.push(k(13071, null, u.id));
      } else n.push(k(13072, null, u.id));
    }
    const c = new Map(),
      l = s.fonts[0].id;
    for (const u in s.iconDefinitions) {
      const h = s.iconDefinitions[u];
      if (ns(h.fontCharacter)) {
        const p = h.fontId ?? l,
          g = a.get(p);
        if (g) {
          const f = {
            id: `pi-${p}`,
            definition: g
          };
          c.set(u, {
            fontCharacter: h.fontCharacter,
            font: f
          });
        } else n.push(k(13073, null, u));
      } else n.push(k(13074, null, u));
    }
    return {
      iconDefinitions: c
    };
  });
}
var _3S = u0e();