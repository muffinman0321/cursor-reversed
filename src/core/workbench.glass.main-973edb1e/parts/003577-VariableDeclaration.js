var SQc = class extends at {
  constructor(t, e, n) {
    super(), this._loggerService = t, this._logger = this._loggerService.createLogger(js(n.logsHome, "terminal.log"), {
      id: "terminal",
      name: D(2255, null)
    }), this._register(sn.runAndSubscribe(e.onDidChangeWorkspaceFolders, () => {
      this._workspaceId = e.getWorkspace().id.substring(0, 7);
    }));
  }
  get onDidChangeLogLevel() {
    return this._logger.onDidChangeLogLevel;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  getLevel() {
    return this._logger.getLevel();
  }
  setLevel(t) {
    this._logger.setLevel(t);
  }
  flush() {
    this._logger.flush();
  }
  trace(t, ...e) {
    this._logger.trace(this._formatMessage(t), e);
  }
  debug(t, ...e) {
    this._logger.debug(this._formatMessage(t), e);
  }
  info(t, ...e) {
    this._logger.info(this._formatMessage(t), e);
  }
  warn(t, ...e) {
    this._logger.warn(this._formatMessage(t), e);
  }
  error(t, ...e) {
    if (t instanceof Error) {
      this._logger.error(this._formatMessage(""), t, e);
      return;
    }
    this._logger.error(this._formatMessage(t), e);
  }
  _formatMessage(t) {
    return this._logger.getLevel() === af.Trace ? `[${this._workspaceId}] ${t}` : t;
  }
};
SQc = Ae([F(0, gA), F(1, kr), F(2, oy)], SQc), E(), vs(), Ri(), Lt(), Jf(), To(), dbs();
var JNb = {
    type: ["string", "null"],
    enum: ["terminal.ansiBlack", "terminal.ansiRed", "terminal.ansiGreen", "terminal.ansiYellow", "terminal.ansiBlue", "terminal.ansiMagenta", "terminal.ansiCyan", "terminal.ansiWhite"],
    default: null
  },
  eLb = {
    type: "string",
    enum: Array.from(HIr(), t => t.id),
    markdownEnumDescriptions: Array.from(HIr(), t => `$(${t.id})`)
  },
  n$n = {
    args: {
      description: D(2256, null),
      type: "array",
      items: {
        type: "string"
      }
    },
    overrideName: {
      description: D(2257, null),
      type: "boolean"
    },
    icon: {
      description: D(2258, null),
      ...eLb
    },
    color: {
      description: D(2259, null),
      ...JNb
    },
    env: {
      markdownDescription: D(2260, null),
      type: "object",
      additionalProperties: {
        type: ["string", "null"]
      },
      default: {}
    }
  },
  kQc = {
    type: "object",
    required: ["path"],
    properties: {
      path: {
        description: D(2261, null),
        type: ["string", "array"],
        items: {
          type: "string"
        }
      },
      ...n$n
    }
  },
  wQc = {
    type: "object",
    required: ["path"],
    properties: {
      path: {
        description: D(2262, null),
        type: ["string"],
        items: {
          type: "string"
        }
      },
      ...n$n
    }
  };
function CQc(t) {
  const e = t === EC.Linux ? "linux" : t === EC.Mac ? "osx" : "windows";
  return D(2263, null, Ybr(t), '```json\n"terminal.integrated.profile.' + e + '": {\n  "bash": null\n}\n```', "[", "](https://code.visualstudio.com/docs/terminal/profiles)");
}
var hSI = {
  id: "terminal",
  order: 100,
  title: D(2264, null),
  type: "object",
  properties: {
    "terminal.integrated.automationProfile.linux": {
      restricted: !0,
      markdownDescription: D(2265, null),
      type: ["object", "null"],
      default: null,
      anyOf: [{
        type: "null"
      }, wQc],
      defaultSnippets: [{
        body: {
          path: "${1}",
          icon: "${2}"
        }
      }]
    },
    "terminal.integrated.automationProfile.osx": {
      restricted: !0,
      markdownDescription: D(2266, null),
      type: ["object", "null"],
      default: null,
      anyOf: [{
        type: "null"
      }, wQc],
      defaultSnippets: [{
        body: {
          path: "${1}",
          icon: "${2}"
        }
      }]
    },
    "terminal.integrated.automationProfile.windows": {
      restricted: !0,
      markdownDescription: D(2267, null, "`terminal.integrated.automationShell.windows`"),
      type: ["object", "null"],
      default: null,
      anyOf: [{
        type: "null"
      }, wQc],
      defaultSnippets: [{
        body: {
          path: "${1}",
          icon: "${2}"
        }
      }]
    },
    "terminal.integrated.profiles.windows": {
      restricted: !0,
      markdownDescription: CQc(EC.Windows),
      type: "object",
      default: {
        PowerShell: {
          source: "PowerShell",
          icon: "terminal-powershell"
        },
        "Command Prompt": {
          path: ["${env:windir}\\Sysnative\\cmd.exe", "${env:windir}\\System32\\cmd.exe"],
          args: [],
          icon: "terminal-cmd"
        },
        "Git Bash": {
          source: "Git Bash"
        }
      },
      additionalProperties: {
        anyOf: [{
          type: "object",
          required: ["source"],
          properties: {
            source: {
              description: D(2268, null),
              enum: ["PowerShell", "Git Bash"]
            },
            ...n$n
          }
        }, {
          type: "object",
          required: ["extensionIdentifier", "id", "title"],
          properties: {
            extensionIdentifier: {
              description: D(2269, null),
              type: "string"
            },
            id: {
              description: D(2270, null),
              type: "string"
            },
            title: {
              description: D(2271, null),
              type: "string"
            },
            ...n$n
          }
        }, {
          type: "null"
        }, kQc]
      }
    },
    "terminal.integrated.profiles.osx": {
      restricted: !0,
      markdownDescription: CQc(EC.Mac),
      type: "object",
      default: {
        bash: {
          path: "bash",
          args: ["-l"],
          icon: "terminal-bash"
        },
        zsh: {
          path: "zsh",
          args: ["-l"]
        },
        fish: {
          path: "fish",
          args: ["-l"]
        },
        tmux: {
          path: "tmux",
          icon: "terminal-tmux"
        },
        pwsh: {
          path: "pwsh",
          icon: "terminal-powershell"
        }
      },
      additionalProperties: {
        anyOf: [{
          type: "object",
          required: ["extensionIdentifier", "id", "title"],
          properties: {
            extensionIdentifier: {
              description: D(2272, null),
              type: "string"
            },
            id: {
              description: D(2273, null),
              type: "string"
            },
            title: {
              description: D(2274, null),
              type: "string"
            },
            ...n$n
          }
        }, {
          type: "null"
        }, kQc]
      }
    },
    "terminal.integrated.profiles.linux": {
      restricted: !0,
      markdownDescription: CQc(EC.Linux),
      type: "object",
      default: {
        bash: {
          path: "bash",
          icon: "terminal-bash"
        },
        zsh: {
          path: "zsh"
        },
        fish: {
          path: "fish"
        },
        tmux: {
          path: "tmux",
          icon: "terminal-tmux"
        },
        pwsh: {
          path: "pwsh",
          icon: "terminal-powershell"
        }
      },
      additionalProperties: {
        anyOf: [{
          type: "object",
          required: ["extensionIdentifier", "id", "title"],
          properties: {
            extensionIdentifier: {
              description: D(2275, null),
              type: "string"
            },
            id: {
              description: D(2276, null),
              type: "string"
            },
            title: {
              description: D(2277, null),
              type: "string"
            },
            ...n$n
          }
        }, {
          type: "null"
        }, kQc]
      }
    },
    "terminal.integrated.useWslProfiles": {
      description: D(2278, null),
      type: "boolean",
      default: !0
    },
    "terminal.integrated.inheritEnv": {
      scope: 1,
      description: D(2279, null),
      type: "boolean",
      default: !0
    },
    "terminal.integrated.persistentSessionScrollback": {
      scope: 1,
      markdownDescription: D(2280, null),
      type: "number",
      default: 100
    },
    "terminal.integrated.showLinkHover": {
      scope: 1,
      description: D(2281, null),
      type: "boolean",
      default: !0
    },
    "terminal.integrated.ignoreProcessNames": {
      markdownDescription: D(2282, null, "`#terminal.integrated.confirmOnKill#`"),
      type: "array",
      items: {
        type: "string",
        uniqueItems: !0
      },
      default: ["starship", "oh-my-posh", "bash", "zsh"]
    }
  }
};
function pSI() {
  Ui.as(_p.Configuration).registerConfiguration(hSI), tLb();
}
var TQc;
function tLb(t, e) {
  const n = Ui.as(_p.Configuration);
  let i;
  t && (i = Ttg(t?.profiles, e));
  const r = TQc;
  TQc = {
    id: "terminal",
    order: 100,
    title: D(2283, null),
    type: "object",
    properties: {
      "terminal.integrated.defaultProfile.linux": {
        restricted: !0,
        markdownDescription: D(2284, null),
        type: ["string", "null"],
        default: null,
        enum: t?.os === Ju.Linux ? i?.values : void 0,
        markdownEnumDescriptions: t?.os === Ju.Linux ? i?.markdownDescriptions : void 0
      },
      "terminal.integrated.defaultProfile.osx": {
        restricted: !0,
        markdownDescription: D(2285, null),
        type: ["string", "null"],
        default: null,
        enum: t?.os === Ju.Macintosh ? i?.values : void 0,
        markdownEnumDescriptions: t?.os === Ju.Macintosh ? i?.markdownDescriptions : void 0
      },
      "terminal.integrated.defaultProfile.windows": {
        restricted: !0,
        markdownDescription: D(2286, null),
        type: ["string", "null"],
        default: null,
        enum: t?.os === Ju.Windows ? i?.values : void 0,
        markdownEnumDescriptions: t?.os === Ju.Windows ? i?.markdownDescriptions : void 0
      }
    }
  }, n.updateConfigurations({
    add: [TQc],
    remove: r ? [r] : []
  });
}
Q4(), sa(), cd(), wR(), Txt(), E(), vs(), Ri(), Lt(), Jf(), cz(), To(), r5(), Flt(), wR();
var nLb = `
- ` + ["`${cwd}`: " + D(10442, null), "`${cwdFolder}`: " + D(10443, null), "`${workspaceFolder}`: " + D(10444, null), "`${workspaceFolderName}`: " + D(10445, null), "`${local}`: " + D(10446, null), "`${process}`: " + D(10447, null), "`${progress}`: " + D(10448, null), "`${separator}`: " + D(10449, null, "(` - `)"), "`${sequence}`: " + D(10450, null), "`${task}`: " + D(10451, null), "`${shellType}`: " + D(10452, null), "`${shellCommand}`: " + D(10453, null), "`${shellPromptInput}`: " + D(10454, null)].join(`
- `),
  iLb = D(10455, null);
iLb += nLb;
var rLb = D(10456, null);
rLb += nLb;
var sLb = vr ? 12 : 14,
  EQc = {
    id: "terminal",
    order: 100,
    title: D(10457, null),
    type: "object",
    properties: {
      "terminal.integrated.sendKeybindingsToShell": {
        markdownDescription: D(10458, null, "`#terminal.integrated.commandsToSkipShell#`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.tabs.defaultColor": {
        description: D(10459, null),
        ...JNb,
        scope: 5
      },
      "terminal.integrated.tabs.defaultIcon": {
        description: D(10460, null),
        ...eLb,
        default: yt.terminal.id,
        scope: 5
      },
      "terminal.integrated.tabs.enabled": {
        description: D(10461, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.tabs.enableAnimation": {
        description: D(10462, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.tabs.hideCondition": {
        description: D(10463, null),
        type: "string",
        enum: ["never", "singleTerminal", "singleGroup"],
        enumDescriptions: [D(10464, null), D(10465, null), D(10466, null)],
        default: "singleTerminal"
      },
      "terminal.integrated.tabs.showActiveTerminal": {
        description: D(10467, null),
        type: "string",
        enum: ["always", "singleTerminal", "singleTerminalOrNarrow", "never"],
        enumDescriptions: [D(10468, null), D(10469, null), D(10470, null), D(10471, null)],
        default: "singleTerminalOrNarrow"
      },
      "terminal.integrated.tabs.showActions": {
        description: D(10472, null),
        type: "string",
        enum: ["always", "singleTerminal", "singleTerminalOrNarrow", "never"],
        enumDescriptions: [D(10473, null), D(10474, null), D(10475, null), D(10476, null)],
        default: "singleTerminalOrNarrow"
      },
      "terminal.integrated.tabs.location": {
        type: "string",
        enum: ["left", "right"],
        enumDescriptions: [D(10477, null), D(10478, null)],
        default: "right",
        description: D(10479, null)
      },
      "terminal.integrated.defaultLocation": {
        type: "string",
        enum: ["editor", "view"],
        enumDescriptions: [D(10480, null), D(10481, null)],
        default: "view",
        description: D(10482, null)
      },
      "terminal.integrated.tabs.focusMode": {
        type: "string",
        enum: ["singleClick", "doubleClick"],
        enumDescriptions: [D(10483, null), D(10484, null)],
        default: "doubleClick",
        description: D(10485, null)
      },
      "terminal.integrated.macOptionIsMeta": {
        description: D(10486, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.macOptionClickForcesSelection": {
        description: D(10487, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.altClickMovesCursor": {
        markdownDescription: D(10488, null, "`#editor.multiCursorModifier#`", "`'alt'`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.copyOnSelection": {
        description: D(10489, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.enableMultiLinePasteWarning": {
        markdownDescription: D(10490, null),
        type: "string",
        enum: ["auto", "always", "never"],
        markdownEnumDescriptions: [D(10491, null), D(10492, null), D(10493, null)],
        default: "auto"
      },
      "terminal.integrated.drawBoldTextInBrightColors": {
        description: D(10494, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.fontFamily": {
        markdownDescription: D(10495, null, "`#editor.fontFamily#`"),
        type: "string"
      },
      "terminal.integrated.fontLigatures.enabled": {
        markdownDescription: D(10496, null, "`#terminal.integrated.fontFamily#`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.fontLigatures.featureSettings": {
        markdownDescription: D(10497, null) + `

- ` + ['`"calt" off, "ss03"`', '`"liga" on`', '`"calt" off, "dlig" on`'].join(`
- `),
        type: "string",
        default: '"calt" on'
      },
      "terminal.integrated.fontLigatures.fallbackLigatures": {
        markdownDescription: D(10498, null, "`#terminal.integrated.gpuAcceleration#`", "`#terminal.integrated.fontFamily#`"),
        type: "array",
        items: [{
          type: "string"
        }],
        default: ["<--", "<---", "<<-", "<-", "->", "->>", "-->", "--->", "<==", "<===", "<<=", "<=", "=>", "=>>", "==>", "===>", ">=", ">>=", "<->", "<-->", "<--->", "<---->", "<=>", "<==>", "<===>", "<====>", "::", ":::", "<~~", "</", "</>", "/>", "~~>", "==", "!=", "/=", "~=", "<>", "===", "!==", "!===", "<:", ":=", "*=", "*+", "<*", "<*>", "*>", "<|", "<|>", "|>", "+*", "=*", "=:", ":>", "/*", "*/", "+++", "<!--", "<!---"]
      },
      "terminal.integrated.fontSize": {
        description: D(10499, null),
        type: "number",
        default: sLb,
        minimum: 6,
        maximum: 100
      },
      "terminal.integrated.letterSpacing": {
        description: D(10500, null),
        type: "number",
        default: Fwl
      },
      "terminal.integrated.lineHeight": {
        description: D(10501, null),
        type: "number",
        default: Bwl
      },
      "terminal.integrated.minimumContrastRatio": {
        markdownDescription: D(10502, null),
        type: "number",
        default: 4.5,
        tags: ["accessibility"]
      },
      "terminal.integrated.tabStopWidth": {
        markdownDescription: D(10503, null),
        type: "number",
        minimum: 1,
        default: 8
      },
      "terminal.integrated.fastScrollSensitivity": {
        markdownDescription: D(10504, null),
        type: "number",
        default: 5
      },
      "terminal.integrated.mouseWheelScrollSensitivity": {
        markdownDescription: D(10505, null),
        type: "number",
        default: 1
      },
      "terminal.integrated.bellDuration": {
        markdownDescription: D(10506, null),
        type: "number",
        default: 1e3
      },
      "terminal.integrated.fontWeight": {
        anyOf: [{
          type: "number",
          minimum: Jfs,
          maximum: egs,
          errorMessage: D(10507, null)
        }, {
          type: "string",
          pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
        }, {
          enum: Uwl
        }],
        description: D(10508, null),
        default: "normal"
      },
      "terminal.integrated.fontWeightBold": {
        anyOf: [{
          type: "number",
          minimum: Jfs,
          maximum: egs,
          errorMessage: D(10509, null)
        }, {
          type: "string",
          pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
        }, {
          enum: Uwl
        }],
        description: D(10510, null),
        default: "bold"
      },
      "terminal.integrated.cursorBlinking": {
        description: D(10511, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.textBlinking": {
        description: D(10512, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.cursorStyle": {
        description: D(10513, null),
        enum: ["block", "line", "underline"],
        default: "block"
      },
      "terminal.integrated.cursorStyleInactive": {
        description: D(10514, null),
        enum: ["outline", "block", "line", "underline", "none"],
        default: "outline"
      },
      "terminal.integrated.cursorWidth": {
        markdownDescription: D(10515, null, "`#terminal.integrated.cursorStyle#`", "`line`"),
        type: "number",
        default: 1
      },
      "terminal.integrated.scrollback": {
        description: D(10516, null),
        type: "number",
        default: 1e3
      },
      "terminal.integrated.detectLocale": {
        markdownDescription: D(10517, null),
        type: "string",
        enum: ["auto", "off", "on"],
        markdownEnumDescriptions: [D(10518, null), D(10519, null), D(10520, null)],
        default: "auto"
      },
      "terminal.integrated.gpuAcceleration": {
        type: "string",
        enum: ["auto", "on", "off"],
        markdownEnumDescriptions: [D(10521, null), D(10522, null), D(10523, null)],
        default: "auto",
        description: D(10524, null)
      },
      "terminal.integrated.tabs.separator": {
        type: "string",
        default: " - ",
        markdownDescription: D(10525, null, "`#terminal.integrated.tabs.title#`", "`#terminal.integrated.tabs.description#`")
      },
      "terminal.integrated.tabs.title": {
        type: "string",
        default: "${process}",
        markdownDescription: iLb
      },
      "terminal.integrated.tabs.description": {
        type: "string",
        default: "${task}${separator}${local}${separator}${cwdFolder}",
        markdownDescription: rLb
      },
      "terminal.integrated.rightClickBehavior": {
        type: "string",
        enum: ["default", "copyPaste", "paste", "selectWord", "nothing"],
        enumDescriptions: [D(10526, null), D(10527, null), D(10528, null), D(10529, null), D(10530, null)],
        default: vr ? "selectWord" : La ? "copyPaste" : "default",
        description: D(10531, null)
      },
      "terminal.integrated.middleClickBehavior": {
        type: "string",
        enum: ["default", "paste"],
        enumDescriptions: [D(10532, null), D(10533, null)],
        default: "default",
        description: D(10534, null)
      },
      "terminal.integrated.cwd": {
        restricted: !0,
        description: D(10535, null),
        type: "string",
        default: void 0,
        scope: 5
      },
      "terminal.integrated.confirmOnExit": {
        description: D(10536, null),
        type: "string",
        enum: ["never", "always", "hasChildProcesses"],
        enumDescriptions: [D(10537, null), D(10538, null), D(10539, null)],
        default: "never"
      },
      "terminal.integrated.confirmOnKill": {
        description: D(10540, null),
        type: "string",
        enum: ["never", "editor", "panel", "always"],
        enumDescriptions: [D(10541, null), D(10542, null), D(10543, null), D(10544, null)],
        default: "editor"
      },
      "terminal.integrated.enableBell": {
        markdownDeprecationMessage: D(10545, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.enableVisualBell": {
        description: D(10546, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.commandsToSkipShell": {
        markdownDescription: D(10547, null, jwl.sort().map(t => `- ${t}`).join(`
`), `[${D(10548, null)}](command:workbench.action.openRawDefaultSettings '${D(10549, null)}')`),
        type: "array",
        items: {
          type: "string"
        },
        default: []
      },
      "terminal.integrated.allowChords": {
        markdownDescription: D(10550, null, "`#terminal.integrated.commandsToSkipShell#`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.allowMnemonics": {
        markdownDescription: D(10551, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.env.osx": {
        restricted: !0,
        markdownDescription: D(10552, null),
        type: "object",
        additionalProperties: {
          type: ["string", "null"]
        },
        default: {}
      },
      "terminal.integrated.env.linux": {
        restricted: !0,
        markdownDescription: D(10553, null),
        type: "object",
        additionalProperties: {
          type: ["string", "null"]
        },
        default: {}
      },
      "terminal.integrated.env.windows": {
        restricted: !0,
        markdownDescription: D(10554, null),
        type: "object",
        additionalProperties: {
          type: ["string", "null"]
        },
        default: {}
      },
      "terminal.integrated.environmentChangesIndicator": {
        markdownDescription: D(10555, null),
        type: "string",
        enum: ["off", "on", "warnonly"],
        enumDescriptions: [D(10556, null), D(10557, null), D(10558, null)],
        default: "warnonly"
      },
      "terminal.integrated.environmentChangesRelaunch": {
        markdownDescription: D(10559, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.showExitAlert": {
        description: D(10560, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.windowsUseConptyDll": {
        markdownDescription: D(10561, null),
        type: "boolean",
        tags: ["preview"],
        default: !1
      },
      "terminal.integrated.splitCwd": {
        description: D(10562, null),
        type: "string",
        enum: ["workspaceRoot", "initial", "inherited"],
        enumDescriptions: [D(10563, null), D(10564, null), D(10565, null)],
        default: "inherited"
      },
      "terminal.integrated.windowsEnableConpty": {
        description: D(10566, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.wordSeparators": {
        markdownDescription: D(10567, null),
        type: "string",
        default: " ()[]{}',\"`\u2500\u2018\u2019\u201C\u201D|"
      },
      "terminal.integrated.enableFileLinks": {
        description: D(10568, null),
        type: "string",
        enum: ["off", "on", "notRemote"],
        enumDescriptions: [D(10569, null), D(10570, null), D(10571, null)],
        default: "on"
      },
      "terminal.integrated.allowedLinkSchemes": {
        description: D(10572, null),
        type: "array",
        items: {
          type: "string"
        },
        default: ["file", "http", "https", "mailto", "vscode", "vscode-insiders"]
      },
      "terminal.integrated.unicodeVersion": {
        type: "string",
        enum: ["6", "11"],
        enumDescriptions: [D(10573, null), D(10574, null)],
        default: "11",
        description: D(10575, null)
      },
      "terminal.integrated.enablePersistentSessions": {
        description: D(10576, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.persistentSessionReviveProcess": {
        markdownDescription: D(10577, null),
        type: "string",
        enum: ["onExit", "onExitAndWindowClose", "never"],
        markdownEnumDescriptions: [D(10578, null), D(10579, null), D(10580, null)],
        default: "onExit"
      },
      "terminal.integrated.hideOnStartup": {
        description: D(10581, null),
        type: "string",
        enum: ["never", "whenEmpty", "always"],
        markdownEnumDescriptions: [D(10582, null), D(10583, null), D(10584, null)],
        default: "never"
      },
      "terminal.integrated.hideOnLastClosed": {
        description: D(10585, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.customGlyphs": {
        markdownDescription: D(10586, null, ["- Box Drawing (U+2500-U+257F)", "- Block Elements (U+2580-U+259F)", "- Braille Patterns (U+2800-U+28FF)", "- Powerline Symbols (U+E0A0-U+E0D4, Private Use Area)", "- Progress Indicators (U+EE00-U+EE0B, Private Use Area)", "- Git Branch Symbols (U+F5D0-U+F60D, Private Use Area)", "- Symbols for Legacy Computing (U+1FB00-U+1FBFF)"].join(`
`), "`#terminal.integrated.gpuAcceleration#`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.rescaleOverlappingGlyphs": {
        markdownDescription: D(10587, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.enableKittyKeyboardProtocol": {
        restricted: !0,
        markdownDescription: D(10588, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.enableWin32InputMode": {
        restricted: !0,
        markdownDescription: D(10589, null),
        type: "boolean",
        default: !1,
        tags: ["experimental"]
      },
      "terminal.integrated.shellIntegration.enabled": {
        restricted: !0,
        markdownDescription: D(10590, null, "`#terminal.integrated.shellIntegration.decorationsEnabled#`", "`#editor.accessibilitySupport#`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.shellIntegration.decorationsEnabled": {
        restricted: !0,
        markdownDescription: D(10591, null),
        type: "string",
        enum: ["both", "gutter", "overviewRuler", "never"],
        enumDescriptions: [D(10592, null), D(10593, null), D(10594, null), D(10595, null)],
        default: "both"
      },
      "terminal.integrated.shellIntegration.environmentReporting": {
        markdownDescription: D(10596, null, `\`#${OPn.SuggestEnabled}#\``),
        type: "boolean",
        default: Qw.quality !== "stable"
      },
      "terminal.integrated.smoothScrolling": {
        markdownDescription: D(10597, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.ignoreBracketedPasteMode": {
        markdownDescription: D(10598, null, "`\\x1b[200~`", "`\\x1b[201~`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.enableImages": {
        restricted: !0,
        markdownDescription: D(10599, null, "`#terminal.integrated.gpuAcceleration#`", "`#terminal.integrated.windowsUseConptyDll#`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.focusAfterRun": {
        markdownDescription: D(10600, null),
        enum: ["terminal", "accessible-buffer", "none"],
        default: "none",
        tags: ["accessibility"],
        markdownEnumDescriptions: [D(10601, null), D(10602, null), D(10603, null)]
      },
      ...PGf
    }
  };
async function mSI(t) {
  Ui.as(_p.Configuration).registerConfiguration(EQc);
  const n = await t();
  EQc.properties && (EQc.properties["terminal.integrated.fontFamily"].defaultSnippets = n);
}
Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: "terminal.integrated.enableBell",
  migrateFn: (t, e) => {
    const n = [];
    let i = e("accessibility.signals.terminalBell")?.announcement ?? e("accessibility.alert.terminalBell");
    return i !== void 0 && typeof i != "string" && (i = i ? "auto" : "off"), n.push(["accessibility.signals.terminalBell", {
      value: {
        sound: t ? "on" : "off",
        announcement: i
      }
    }]), n.push(["terminal.integrated.enableBell", {
      value: void 0
    }]), n.push(["terminal.integrated.enableVisualBell", {
      value: t
    }]), n;
  }
}]), cye(), E(), Xn(), qt(), uz(), uP(), Ri(), GN(), ds(), ur(), kt(), AM(), er(), UC(), wr(), E(), qt(), Ve(), Yi(), Lt(), Flt();
var oLb = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._ptyHostController = t, this._logService = e, this._workspaceContextService = s, this._isPtyHostUnresponsive = !1, this._onPtyHostConnected = this._register(new Ze()), this.onPtyHostConnected = this._onPtyHostConnected.event, this._onPtyHostRestart = this._register(new Ze()), this.onPtyHostRestart = this._onPtyHostRestart.event, this._onPtyHostUnresponsive = this._register(new Ze()), this.onPtyHostUnresponsive = this._onPtyHostUnresponsive.event, this._onPtyHostResponsive = this._register(new Ze()), this.onPtyHostResponsive = this._onPtyHostResponsive.event;
    let o,
      a,
      l = !1;
    this._register(this._ptyHostController.onPtyHostExit(() => {
      this._logService.error("The terminal's pty host process exited, the connection to all terminal processes was lost");
    })), this._register(this.onPtyHostConnected(() => l = !0)), this._register(this._ptyHostController.onPtyHostStart(() => {
      this._logService.debug("The terminal's pty host process is starting"), l && (this._logService.trace("IPtyHostController#onPtyHostRestart"), this._onPtyHostRestart.fire()), a?.dispose(), this._isPtyHostUnresponsive = !1;
    })), this._register(this._ptyHostController.onPtyHostUnresponsive(() => {
      a?.dispose(), o || (o = {
        name: D(10196, null),
        text: `$(debug-disconnect) ${D(10197, null)}`,
        tooltip: D(10198, null),
        ariaLabel: D(10199, null),
        command: Zfs.DeveloperRestartPtyHost,
        kind: "warning"
      }), a = r.addEntry(o, "ptyHostStatus", 0), this._isPtyHostUnresponsive = !0, this._onPtyHostUnresponsive.fire();
    })), this._register(this._ptyHostController.onPtyHostResponsive(() => {
      this._isPtyHostUnresponsive && (this._logService.info("The pty host became responsive again"), a?.dispose(), this._isPtyHostUnresponsive = !1, this._onPtyHostResponsive.fire());
    })), this._register(this._ptyHostController.onPtyHostRequestResolveVariables(async c => {
      if (c.workspaceId !== this._workspaceContextService.getWorkspace().id) return;
      const u = n.getLastActiveWorkspaceRoot(Mt.file),
        d = u ? this._workspaceContextService.getWorkspaceFolder(u) ?? void 0 : void 0,
        h = c.originalText.map(f => i.resolveAsync(d, f)),
        p = await Promise.all(h);
      this._ptyHostController.acceptPtyHostResolvedVariables(c.requestId, p);
    }));
  }
  get isResponsive() {
    return !this._isPtyHostUnresponsive;
  }
  restartPtyHost() {
    this._ptyHostController.restartPtyHost();
  }
  _deserializeTerminalState(t) {
    if (t === void 0) return;
    const e = JSON.parse(t);
    if (!("version" in e) || !("state" in e) || !Array.isArray(e.state)) {
      this._logService.warn("Could not revive serialized processes, wrong format", e);
      return;
    }
    const n = e;
    if (n.version !== 1) {
      this._logService.warn(`Could not revive serialized processes, wrong version "${n.version}"`, n);
      return;
    }
    return n.state;
  }
  _getWorkspaceId() {
    return this._workspaceContextService.getWorkspace().id;
  }
};
E(), Xn(), UC(), E(), qt(), Ve(), uP(), Sn();
var aLb = class extends at {
  constructor(t, e) {
    super(), this.id = t, this.shouldPersist = e, this._properties = {
      cwd: "",
      initialCwd: "",
      fixedDimensions: {
        cols: void 0,
        rows: void 0
      },
      title: "",
      shellType: void 0,
      hasChildProcesses: !0,
      resolvedShellLaunchConfig: {},
      overrideDimensions: void 0,
      failedShellIntegrationActivation: !1,
      usedShellIntegrationInjection: void 0,
      shellIntegrationInjectionFailureReason: void 0
    }, this._lastDimensions = {
      cols: -1,
      rows: -1
    }, this._inReplay = !1, this._onProcessData = this._register(new Ze()), this.onProcessData = this._onProcessData.event, this._onProcessReplayComplete = this._register(new Ze()), this.onProcessReplayComplete = this._onProcessReplayComplete.event, this._onProcessReady = this._register(new Ze()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new Ze()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new Ze()), this.onProcessExit = this._onProcessExit.event, this._onRestoreCommands = this._register(new Ze()), this.onRestoreCommands = this._onRestoreCommands.event;
  }
  async getInitialCwd() {
    return this._properties.initialCwd;
  }
  async getCwd() {
    return this._properties.cwd || this._properties.initialCwd;
  }
  handleData(t) {
    this._onProcessData.fire(t);
  }
  handleExit(t) {
    this._onProcessExit.fire(t);
  }
  handleReady(t) {
    this._onProcessReady.fire(t);
  }
  handleDidChangeProperty({
    type: t,
    value: e
  }) {
    switch (t) {
      case "cwd":
        this._properties.cwd = e;
        break;
      case "initialCwd":
        this._properties.initialCwd = e;
        break;
      case "resolvedShellLaunchConfig":
        e.cwd && typeof e.cwd != "string" && (e.cwd = st.revive(e.cwd));
    }
    this._onDidChangeProperty.fire({
      type: t,
      value: e
    });
  }
  async handleReplay(t) {
    ad(`code/terminal/willHandleReplay/${this.id}`);
    try {
      this._inReplay = !0;
      for (const e of t.events) {
        (e.cols !== 0 || e.rows !== 0) && this._onDidChangeProperty.fire({
          type: "overrideDimensions",
          value: {
            cols: e.cols,
            rows: e.rows,
            forceExactSize: !0
          }
        });
        const n = {
          data: e.data,
          trackCommit: !0
        };
        this._onProcessData.fire(n), await n.writePromise;
      }
    } finally {
      this._inReplay = !1;
    }
    t.commands && this._onRestoreCommands.fire(t.commands), this._onDidChangeProperty.fire({
      type: "overrideDimensions",
      value: void 0
    }), ad(`code/terminal/didHandleReplay/${this.id}`), this._onProcessReplayComplete.fire();
  }
};
If();