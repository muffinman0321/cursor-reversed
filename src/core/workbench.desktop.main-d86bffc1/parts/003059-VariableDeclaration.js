var zTk = {
  id: "terminal",
  order: 100,
  title: k(2264, null),
  type: "object",
  properties: {
    "terminal.integrated.automationProfile.linux": {
      restricted: !0,
      markdownDescription: k(2265, null),
      type: ["object", "null"],
      default: null,
      anyOf: [{
        type: "null"
      }, nMa],
      defaultSnippets: [{
        body: {
          path: "${1}",
          icon: "${2}"
        }
      }]
    },
    "terminal.integrated.automationProfile.osx": {
      restricted: !0,
      markdownDescription: k(2266, null),
      type: ["object", "null"],
      default: null,
      anyOf: [{
        type: "null"
      }, nMa],
      defaultSnippets: [{
        body: {
          path: "${1}",
          icon: "${2}"
        }
      }]
    },
    "terminal.integrated.automationProfile.windows": {
      restricted: !0,
      markdownDescription: k(2267, null, "`terminal.integrated.automationShell.windows`"),
      type: ["object", "null"],
      default: null,
      anyOf: [{
        type: "null"
      }, nMa],
      defaultSnippets: [{
        body: {
          path: "${1}",
          icon: "${2}"
        }
      }]
    },
    "terminal.integrated.profiles.windows": {
      restricted: !0,
      markdownDescription: iMa(dS.Windows),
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
              description: k(2268, null),
              enum: ["PowerShell", "Git Bash"]
            },
            ...fsn
          }
        }, {
          type: "object",
          required: ["extensionIdentifier", "id", "title"],
          properties: {
            extensionIdentifier: {
              description: k(2269, null),
              type: "string"
            },
            id: {
              description: k(2270, null),
              type: "string"
            },
            title: {
              description: k(2271, null),
              type: "string"
            },
            ...fsn
          }
        }, {
          type: "null"
        }, tMa]
      }
    },
    "terminal.integrated.profiles.osx": {
      restricted: !0,
      markdownDescription: iMa(dS.Mac),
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
              description: k(2272, null),
              type: "string"
            },
            id: {
              description: k(2273, null),
              type: "string"
            },
            title: {
              description: k(2274, null),
              type: "string"
            },
            ...fsn
          }
        }, {
          type: "null"
        }, tMa]
      }
    },
    "terminal.integrated.profiles.linux": {
      restricted: !0,
      markdownDescription: iMa(dS.Linux),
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
              description: k(2275, null),
              type: "string"
            },
            id: {
              description: k(2276, null),
              type: "string"
            },
            title: {
              description: k(2277, null),
              type: "string"
            },
            ...fsn
          }
        }, {
          type: "null"
        }, tMa]
      }
    },
    "terminal.integrated.useWslProfiles": {
      description: k(2278, null),
      type: "boolean",
      default: !0
    },
    "terminal.integrated.inheritEnv": {
      scope: 1,
      description: k(2279, null),
      type: "boolean",
      default: !0
    },
    "terminal.integrated.persistentSessionScrollback": {
      scope: 1,
      markdownDescription: k(2280, null),
      type: "number",
      default: 100
    },
    "terminal.integrated.showLinkHover": {
      scope: 1,
      description: k(2281, null),
      type: "boolean",
      default: !0
    },
    "terminal.integrated.ignoreProcessNames": {
      markdownDescription: k(2282, null, "`#terminal.integrated.confirmOnKill#`"),
      type: "array",
      items: {
        type: "string",
        uniqueItems: !0
      },
      default: ["starship", "oh-my-posh", "bash", "zsh"]
    }
  }
};
function KTk() {
  yn.as(gu.Configuration).registerConfiguration(zTk), OFm();
}
var rMa;
function OFm(e, t) {
  const n = yn.as(gu.Configuration);
  let i;
  e && (i = Aip(e?.profiles, t));
  const r = rMa;
  rMa = {
    id: "terminal",
    order: 100,
    title: k(2283, null),
    type: "object",
    properties: {
      "terminal.integrated.defaultProfile.linux": {
        restricted: !0,
        markdownDescription: k(2284, null),
        type: ["string", "null"],
        default: null,
        enum: e?.os === Wl.Linux ? i?.values : void 0,
        markdownEnumDescriptions: e?.os === Wl.Linux ? i?.markdownDescriptions : void 0
      },
      "terminal.integrated.defaultProfile.osx": {
        restricted: !0,
        markdownDescription: k(2285, null),
        type: ["string", "null"],
        default: null,
        enum: e?.os === Wl.Macintosh ? i?.values : void 0,
        markdownEnumDescriptions: e?.os === Wl.Macintosh ? i?.markdownDescriptions : void 0
      },
      "terminal.integrated.defaultProfile.windows": {
        restricted: !0,
        markdownDescription: k(2286, null),
        type: ["string", "null"],
        default: null,
        enum: e?.os === Wl.Windows ? i?.values : void 0,
        markdownEnumDescriptions: e?.os === Wl.Windows ? i?.markdownDescriptions : void 0
      }
    }
  }, n.updateConfigurations({
    add: [rMa],
    remove: r ? [r] : []
  });
}
W0(), ms(), Nc(), fT(), fHe(), I(), Si(), qn(), ut(), _h(), OW(), pr(), Ux(), L$e(), fT();
var FFm = `
- ` + ["`${cwd}`: " + k(10442, null), "`${cwdFolder}`: " + k(10443, null), "`${workspaceFolder}`: " + k(10444, null), "`${workspaceFolderName}`: " + k(10445, null), "`${local}`: " + k(10446, null), "`${process}`: " + k(10447, null), "`${progress}`: " + k(10448, null), "`${separator}`: " + k(10449, null, "(` - `)"), "`${sequence}`: " + k(10450, null), "`${task}`: " + k(10451, null), "`${shellType}`: " + k(10452, null), "`${shellCommand}`: " + k(10453, null), "`${shellPromptInput}`: " + k(10454, null)].join(`
- `),
  BFm = k(10455, null);
BFm += FFm;
var UFm = k(10456, null);
UFm += FFm;
var $Fm = Di ? 12 : 14,
  sMa = {
    id: "terminal",
    order: 100,
    title: k(10457, null),
    type: "object",
    properties: {
      "terminal.integrated.sendKeybindingsToShell": {
        markdownDescription: k(10458, null, "`#terminal.integrated.commandsToSkipShell#`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.tabs.defaultColor": {
        description: k(10459, null),
        ...LFm,
        scope: 5
      },
      "terminal.integrated.tabs.defaultIcon": {
        description: k(10460, null),
        ...NFm,
        default: Oe.terminal.id,
        scope: 5
      },
      "terminal.integrated.tabs.enabled": {
        description: k(10461, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.tabs.enableAnimation": {
        description: k(10462, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.tabs.hideCondition": {
        description: k(10463, null),
        type: "string",
        enum: ["never", "singleTerminal", "singleGroup"],
        enumDescriptions: [k(10464, null), k(10465, null), k(10466, null)],
        default: "singleTerminal"
      },
      "terminal.integrated.tabs.showActiveTerminal": {
        description: k(10467, null),
        type: "string",
        enum: ["always", "singleTerminal", "singleTerminalOrNarrow", "never"],
        enumDescriptions: [k(10468, null), k(10469, null), k(10470, null), k(10471, null)],
        default: "singleTerminalOrNarrow"
      },
      "terminal.integrated.tabs.showActions": {
        description: k(10472, null),
        type: "string",
        enum: ["always", "singleTerminal", "singleTerminalOrNarrow", "never"],
        enumDescriptions: [k(10473, null), k(10474, null), k(10475, null), k(10476, null)],
        default: "singleTerminalOrNarrow"
      },
      "terminal.integrated.tabs.location": {
        type: "string",
        enum: ["left", "right"],
        enumDescriptions: [k(10477, null), k(10478, null)],
        default: "right",
        description: k(10479, null)
      },
      "terminal.integrated.defaultLocation": {
        type: "string",
        enum: ["editor", "view"],
        enumDescriptions: [k(10480, null), k(10481, null)],
        default: "view",
        description: k(10482, null)
      },
      "terminal.integrated.tabs.focusMode": {
        type: "string",
        enum: ["singleClick", "doubleClick"],
        enumDescriptions: [k(10483, null), k(10484, null)],
        default: "doubleClick",
        description: k(10485, null)
      },
      "terminal.integrated.macOptionIsMeta": {
        description: k(10486, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.macOptionClickForcesSelection": {
        description: k(10487, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.altClickMovesCursor": {
        markdownDescription: k(10488, null, "`#editor.multiCursorModifier#`", "`'alt'`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.copyOnSelection": {
        description: k(10489, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.enableMultiLinePasteWarning": {
        markdownDescription: k(10490, null),
        type: "string",
        enum: ["auto", "always", "never"],
        markdownEnumDescriptions: [k(10491, null), k(10492, null), k(10493, null)],
        default: "auto"
      },
      "terminal.integrated.drawBoldTextInBrightColors": {
        description: k(10494, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.fontFamily": {
        markdownDescription: k(10495, null, "`#editor.fontFamily#`"),
        type: "string"
      },
      "terminal.integrated.fontLigatures.enabled": {
        markdownDescription: k(10496, null, "`#terminal.integrated.fontFamily#`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.fontLigatures.featureSettings": {
        markdownDescription: k(10497, null) + `

- ` + ['`"calt" off, "ss03"`', '`"liga" on`', '`"calt" off, "dlig" on`'].join(`
- `),
        type: "string",
        default: '"calt" on'
      },
      "terminal.integrated.fontLigatures.fallbackLigatures": {
        markdownDescription: k(10498, null, "`#terminal.integrated.gpuAcceleration#`", "`#terminal.integrated.fontFamily#`"),
        type: "array",
        items: [{
          type: "string"
        }],
        default: ["<--", "<---", "<<-", "<-", "->", "->>", "-->", "--->", "<==", "<===", "<<=", "<=", "=>", "=>>", "==>", "===>", ">=", ">>=", "<->", "<-->", "<--->", "<---->", "<=>", "<==>", "<===>", "<====>", "::", ":::", "<~~", "</", "</>", "/>", "~~>", "==", "!=", "/=", "~=", "<>", "===", "!==", "!===", "<:", ":=", "*=", "*+", "<*", "<*>", "*>", "<|", "<|>", "|>", "+*", "=*", "=:", ":>", "/*", "*/", "+++", "<!--", "<!---"]
      },
      "terminal.integrated.fontSize": {
        description: k(10499, null),
        type: "number",
        default: $Fm,
        minimum: 6,
        maximum: 100
      },
      "terminal.integrated.letterSpacing": {
        description: k(10500, null),
        type: "number",
        default: oBo
      },
      "terminal.integrated.lineHeight": {
        description: k(10501, null),
        type: "number",
        default: aBo
      },
      "terminal.integrated.minimumContrastRatio": {
        markdownDescription: k(10502, null),
        type: "number",
        default: 4.5,
        tags: ["accessibility"]
      },
      "terminal.integrated.tabStopWidth": {
        markdownDescription: k(10503, null),
        type: "number",
        minimum: 1,
        default: 8
      },
      "terminal.integrated.fastScrollSensitivity": {
        markdownDescription: k(10504, null),
        type: "number",
        default: 5
      },
      "terminal.integrated.mouseWheelScrollSensitivity": {
        markdownDescription: k(10505, null),
        type: "number",
        default: 1
      },
      "terminal.integrated.bellDuration": {
        markdownDescription: k(10506, null),
        type: "number",
        default: 1e3
      },
      "terminal.integrated.fontWeight": {
        anyOf: [{
          type: "number",
          minimum: War,
          maximum: Gar,
          errorMessage: k(10507, null)
        }, {
          type: "string",
          pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
        }, {
          enum: cBo
        }],
        description: k(10508, null),
        default: "normal"
      },
      "terminal.integrated.fontWeightBold": {
        anyOf: [{
          type: "number",
          minimum: War,
          maximum: Gar,
          errorMessage: k(10509, null)
        }, {
          type: "string",
          pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
        }, {
          enum: cBo
        }],
        description: k(10510, null),
        default: "bold"
      },
      "terminal.integrated.cursorBlinking": {
        description: k(10511, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.textBlinking": {
        description: k(10512, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.cursorStyle": {
        description: k(10513, null),
        enum: ["block", "line", "underline"],
        default: "block"
      },
      "terminal.integrated.cursorStyleInactive": {
        description: k(10514, null),
        enum: ["outline", "block", "line", "underline", "none"],
        default: "outline"
      },
      "terminal.integrated.cursorWidth": {
        markdownDescription: k(10515, null, "`#terminal.integrated.cursorStyle#`", "`line`"),
        type: "number",
        default: 1
      },
      "terminal.integrated.scrollback": {
        description: k(10516, null),
        type: "number",
        default: 1e3
      },
      "terminal.integrated.detectLocale": {
        markdownDescription: k(10517, null),
        type: "string",
        enum: ["auto", "off", "on"],
        markdownEnumDescriptions: [k(10518, null), k(10519, null), k(10520, null)],
        default: "auto"
      },
      "terminal.integrated.gpuAcceleration": {
        type: "string",
        enum: ["auto", "on", "off"],
        markdownEnumDescriptions: [k(10521, null), k(10522, null), k(10523, null)],
        default: "auto",
        description: k(10524, null)
      },
      "terminal.integrated.tabs.separator": {
        type: "string",
        default: " - ",
        markdownDescription: k(10525, null, "`#terminal.integrated.tabs.title#`", "`#terminal.integrated.tabs.description#`")
      },
      "terminal.integrated.tabs.title": {
        type: "string",
        default: "${process}",
        markdownDescription: BFm
      },
      "terminal.integrated.tabs.description": {
        type: "string",
        default: "${task}${separator}${local}${separator}${cwdFolder}",
        markdownDescription: UFm
      },
      "terminal.integrated.rightClickBehavior": {
        type: "string",
        enum: ["default", "copyPaste", "paste", "selectWord", "nothing"],
        enumDescriptions: [k(10526, null), k(10527, null), k(10528, null), k(10529, null), k(10530, null)],
        default: Di ? "selectWord" : Ho ? "copyPaste" : "default",
        description: k(10531, null)
      },
      "terminal.integrated.middleClickBehavior": {
        type: "string",
        enum: ["default", "paste"],
        enumDescriptions: [k(10532, null), k(10533, null)],
        default: "default",
        description: k(10534, null)
      },
      "terminal.integrated.cwd": {
        restricted: !0,
        description: k(10535, null),
        type: "string",
        default: void 0,
        scope: 5
      },
      "terminal.integrated.confirmOnExit": {
        description: k(10536, null),
        type: "string",
        enum: ["never", "always", "hasChildProcesses"],
        enumDescriptions: [k(10537, null), k(10538, null), k(10539, null)],
        default: "never"
      },
      "terminal.integrated.confirmOnKill": {
        description: k(10540, null),
        type: "string",
        enum: ["never", "editor", "panel", "always"],
        enumDescriptions: [k(10541, null), k(10542, null), k(10543, null), k(10544, null)],
        default: "editor"
      },
      "terminal.integrated.enableBell": {
        markdownDeprecationMessage: k(10545, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.enableVisualBell": {
        description: k(10546, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.commandsToSkipShell": {
        markdownDescription: k(10547, null, lBo.sort().map(e => `- ${e}`).join(`
`), `[${k(10548, null)}](command:workbench.action.openRawDefaultSettings '${k(10549, null)}')`),
        type: "array",
        items: {
          type: "string"
        },
        default: []
      },
      "terminal.integrated.allowChords": {
        markdownDescription: k(10550, null, "`#terminal.integrated.commandsToSkipShell#`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.allowMnemonics": {
        markdownDescription: k(10551, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.env.osx": {
        restricted: !0,
        markdownDescription: k(10552, null),
        type: "object",
        additionalProperties: {
          type: ["string", "null"]
        },
        default: {}
      },
      "terminal.integrated.env.linux": {
        restricted: !0,
        markdownDescription: k(10553, null),
        type: "object",
        additionalProperties: {
          type: ["string", "null"]
        },
        default: {}
      },
      "terminal.integrated.env.windows": {
        restricted: !0,
        markdownDescription: k(10554, null),
        type: "object",
        additionalProperties: {
          type: ["string", "null"]
        },
        default: {}
      },
      "terminal.integrated.environmentChangesIndicator": {
        markdownDescription: k(10555, null),
        type: "string",
        enum: ["off", "on", "warnonly"],
        enumDescriptions: [k(10556, null), k(10557, null), k(10558, null)],
        default: "warnonly"
      },
      "terminal.integrated.environmentChangesRelaunch": {
        markdownDescription: k(10559, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.showExitAlert": {
        description: k(10560, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.windowsUseConptyDll": {
        markdownDescription: k(10561, null),
        type: "boolean",
        tags: ["preview"],
        default: !1
      },
      "terminal.integrated.splitCwd": {
        description: k(10562, null),
        type: "string",
        enum: ["workspaceRoot", "initial", "inherited"],
        enumDescriptions: [k(10563, null), k(10564, null), k(10565, null)],
        default: "inherited"
      },
      "terminal.integrated.windowsEnableConpty": {
        description: k(10566, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.wordSeparators": {
        markdownDescription: k(10567, null),
        type: "string",
        default: " ()[]{}',\"`\u2500\u2018\u2019\u201C\u201D|"
      },
      "terminal.integrated.enableFileLinks": {
        description: k(10568, null),
        type: "string",
        enum: ["off", "on", "notRemote"],
        enumDescriptions: [k(10569, null), k(10570, null), k(10571, null)],
        default: "on"
      },
      "terminal.integrated.allowedLinkSchemes": {
        description: k(10572, null),
        type: "array",
        items: {
          type: "string"
        },
        default: ["file", "http", "https", "mailto", "vscode", "vscode-insiders"]
      },
      "terminal.integrated.unicodeVersion": {
        type: "string",
        enum: ["6", "11"],
        enumDescriptions: [k(10573, null), k(10574, null)],
        default: "11",
        description: k(10575, null)
      },
      "terminal.integrated.enablePersistentSessions": {
        description: k(10576, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.persistentSessionReviveProcess": {
        markdownDescription: k(10577, null),
        type: "string",
        enum: ["onExit", "onExitAndWindowClose", "never"],
        markdownEnumDescriptions: [k(10578, null), k(10579, null), k(10580, null)],
        default: "onExit"
      },
      "terminal.integrated.hideOnStartup": {
        description: k(10581, null),
        type: "string",
        enum: ["never", "whenEmpty", "always"],
        markdownEnumDescriptions: [k(10582, null), k(10583, null), k(10584, null)],
        default: "never"
      },
      "terminal.integrated.hideOnLastClosed": {
        description: k(10585, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.customGlyphs": {
        markdownDescription: k(10586, null, ["- Box Drawing (U+2500-U+257F)", "- Block Elements (U+2580-U+259F)", "- Braille Patterns (U+2800-U+28FF)", "- Powerline Symbols (U+E0A0-U+E0D4, Private Use Area)", "- Progress Indicators (U+EE00-U+EE0B, Private Use Area)", "- Git Branch Symbols (U+F5D0-U+F60D, Private Use Area)", "- Symbols for Legacy Computing (U+1FB00-U+1FBFF)"].join(`
`), "`#terminal.integrated.gpuAcceleration#`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.rescaleOverlappingGlyphs": {
        markdownDescription: k(10587, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.enableKittyKeyboardProtocol": {
        restricted: !0,
        markdownDescription: k(10588, null),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.enableWin32InputMode": {
        restricted: !0,
        markdownDescription: k(10589, null),
        type: "boolean",
        default: !1,
        tags: ["experimental"]
      },
      "terminal.integrated.shellIntegration.enabled": {
        restricted: !0,
        markdownDescription: k(10590, null, "`#terminal.integrated.shellIntegration.decorationsEnabled#`", "`#editor.accessibilitySupport#`"),
        type: "boolean",
        default: !0
      },
      "terminal.integrated.shellIntegration.decorationsEnabled": {
        restricted: !0,
        markdownDescription: k(10591, null),
        type: "string",
        enum: ["both", "gutter", "overviewRuler", "never"],
        enumDescriptions: [k(10592, null), k(10593, null), k(10594, null), k(10595, null)],
        default: "both"
      },
      "terminal.integrated.shellIntegration.environmentReporting": {
        markdownDescription: k(10596, null, `\`#${PYt.SuggestEnabled}#\``),
        type: "boolean",
        default: sw.quality !== "stable"
      },
      "terminal.integrated.smoothScrolling": {
        markdownDescription: k(10597, null),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.ignoreBracketedPasteMode": {
        markdownDescription: k(10598, null, "`\\x1b[200~`", "`\\x1b[201~`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.enableImages": {
        restricted: !0,
        markdownDescription: k(10599, null, "`#terminal.integrated.gpuAcceleration#`", "`#terminal.integrated.windowsUseConptyDll#`"),
        type: "boolean",
        default: !1
      },
      "terminal.integrated.focusAfterRun": {
        markdownDescription: k(10600, null),
        enum: ["terminal", "accessible-buffer", "none"],
        default: "none",
        tags: ["accessibility"],
        markdownEnumDescriptions: [k(10601, null), k(10602, null), k(10603, null)]
      },
      ...RXh
    }
  };
async function YTk(e) {
  yn.as(gu.Configuration).registerConfiguration(sMa);
  const n = await e();
  sMa.properties && (sMa.properties["terminal.integrated.fontFamily"].defaultSnippets = n);
}
yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "terminal.integrated.enableBell",
  migrateFn: (e, t) => {
    const n = [];
    let i = t("accessibility.signals.terminalBell")?.announcement ?? t("accessibility.alert.terminalBell");
    return i !== void 0 && typeof i != "string" && (i = i ? "auto" : "off"), n.push(["accessibility.signals.terminalBell", {
      value: {
        sound: e ? "on" : "off",
        announcement: i
      }
    }]), n.push(["terminal.integrated.enableBell", {
      value: void 0
    }]), n.push(["terminal.integrated.enableVisualBell", {
      value: e
    }]), n;
  }
}]), Mpe(), I(), gn(), Ct(), f2(), Sx(), qn(), sR(), wi(), Sn(), nt(), OR(), Vn(), Tw(), di(), I(), Ct(), we(), hi(), ut(), L$e();
var HFm = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._ptyHostController = e, this._logService = t, this._workspaceContextService = s, this._isPtyHostUnresponsive = !1, this._onPtyHostConnected = this._register(new be()), this.onPtyHostConnected = this._onPtyHostConnected.event, this._onPtyHostRestart = this._register(new be()), this.onPtyHostRestart = this._onPtyHostRestart.event, this._onPtyHostUnresponsive = this._register(new be()), this.onPtyHostUnresponsive = this._onPtyHostUnresponsive.event, this._onPtyHostResponsive = this._register(new be()), this.onPtyHostResponsive = this._onPtyHostResponsive.event;
    let o,
      a,
      c = !1;
    this._register(this._ptyHostController.onPtyHostExit(() => {
      this._logService.error("The terminal's pty host process exited, the connection to all terminal processes was lost");
    })), this._register(this.onPtyHostConnected(() => c = !0)), this._register(this._ptyHostController.onPtyHostStart(() => {
      this._logService.debug("The terminal's pty host process is starting"), c && (this._logService.trace("IPtyHostController#onPtyHostRestart"), this._onPtyHostRestart.fire()), a?.dispose(), this._isPtyHostUnresponsive = !1;
    })), this._register(this._ptyHostController.onPtyHostUnresponsive(() => {
      a?.dispose(), o || (o = {
        name: k(10196, null),
        text: `$(debug-disconnect) ${k(10197, null)}`,
        tooltip: k(10198, null),
        ariaLabel: k(10199, null),
        command: Har.DeveloperRestartPtyHost,
        kind: "warning"
      }), a = r.addEntry(o, "ptyHostStatus", 0), this._isPtyHostUnresponsive = !0, this._onPtyHostUnresponsive.fire();
    })), this._register(this._ptyHostController.onPtyHostResponsive(() => {
      this._isPtyHostUnresponsive && (this._logService.info("The pty host became responsive again"), a?.dispose(), this._isPtyHostUnresponsive = !1, this._onPtyHostResponsive.fire());
    })), this._register(this._ptyHostController.onPtyHostRequestResolveVariables(async l => {
      if (l.workspaceId !== this._workspaceContextService.getWorkspace().id) return;
      const u = n.getLastActiveWorkspaceRoot(ft.file),
        h = u ? this._workspaceContextService.getWorkspaceFolder(u) ?? void 0 : void 0,
        p = l.originalText.map(f => i.resolveAsync(h, f)),
        g = await Promise.all(p);
      this._ptyHostController.acceptPtyHostResolvedVariables(l.requestId, g);
    }));
  }
  get isResponsive() {
    return !this._isPtyHostUnresponsive;
  }
  restartPtyHost() {
    this._ptyHostController.restartPtyHost();
  }
  _deserializeTerminalState(e) {
    if (e === void 0) return;
    const t = JSON.parse(e);
    if (!("version" in t) || !("state" in t) || !Array.isArray(t.state)) {
      this._logService.warn("Could not revive serialized processes, wrong format", t);
      return;
    }
    const n = t;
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
I(), gn(), Tw(), I(), Ct(), we(), Sx(), Qt();
var WFm = class extends Ee {
  constructor(e, t) {
    super(), this.id = e, this.shouldPersist = t, this._properties = {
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
    }, this._inReplay = !1, this._onProcessData = this._register(new be()), this.onProcessData = this._onProcessData.event, this._onProcessReplayComplete = this._register(new be()), this.onProcessReplayComplete = this._onProcessReplayComplete.event, this._onProcessReady = this._register(new be()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new be()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new be()), this.onProcessExit = this._onProcessExit.event, this._onRestoreCommands = this._register(new be()), this.onRestoreCommands = this._onRestoreCommands.event;
  }
  async getInitialCwd() {
    return this._properties.initialCwd;
  }
  async getCwd() {
    return this._properties.cwd || this._properties.initialCwd;
  }
  handleData(e) {
    this._onProcessData.fire(e);
  }
  handleExit(e) {
    this._onProcessExit.fire(e);
  }
  handleReady(e) {
    this._onProcessReady.fire(e);
  }
  handleDidChangeProperty({
    type: e,
    value: t
  }) {
    switch (e) {
      case "cwd":
        this._properties.cwd = t;
        break;
      case "initialCwd":
        this._properties.initialCwd = t;
        break;
      case "resolvedShellLaunchConfig":
        t.cwd && typeof t.cwd != "string" && (t.cwd = Ae.revive(t.cwd));
    }
    this._onDidChangeProperty.fire({
      type: e,
      value: t
    });
  }
  async handleReplay(e) {
    Vl(`code/terminal/willHandleReplay/${this.id}`);
    try {
      this._inReplay = !0;
      for (const t of e.events) {
        (t.cols !== 0 || t.rows !== 0) && this._onDidChangeProperty.fire({
          type: "overrideDimensions",
          value: {
            cols: t.cols,
            rows: t.rows,
            forceExactSize: !0
          }
        });
        const n = {
          data: t.data,
          trackCommit: !0
        };
        this._onProcessData.fire(n), await n.writePromise;
      }
    } finally {
      this._inReplay = !1;
    }
    e.commands && this._onRestoreCommands.fire(e.commands), this._onDidChangeProperty.fire({
      type: "overrideDimensions",
      value: void 0
    }), Vl(`code/terminal/didHandleReplay/${this.id}`), this._onProcessReplayComplete.fire();
  }
};
Mp();
var Qxr = class extends WFm {
  constructor(e, t, n, i, r) {
    super(e, t), this._remoteTerminalChannel = n, this._remoteAgentService = i, this._logService = r, this._startBarrier = new L3();
  }
  async start() {
    if (!(await this._remoteAgentService.getEnvironment())) throw new Error("Could not fetch remote environment");
    this._logService.trace("Spawning remote agent process", {
      terminalId: this.id
    });
    const t = await this._remoteTerminalChannel.start(this.id);
    return t && "message" in t || this._startBarrier.open(), t;
  }
  async detach(e) {
    return await this._startBarrier.wait(), this._remoteTerminalChannel.detachFromProcess(this.id, e);
  }
  shutdown(e) {
    this._startBarrier.wait().then(t => {
      this._remoteTerminalChannel.shutdown(this.id, e);
    });
  }
  input(e) {
    this._inReplay || this._startBarrier.wait().then(t => {
      this._remoteTerminalChannel.input(this.id, e);
    });
  }
  sendSignal(e) {
    this._inReplay || this._startBarrier.wait().then(t => {
      this._remoteTerminalChannel.sendSignal(this.id, e);
    });
  }
  processBinary(e) {
    return this._remoteTerminalChannel.processBinary(this.id, e);
  }
  resize(e, t) {
    this._inReplay || this._lastDimensions.cols === e && this._lastDimensions.rows === t || this._startBarrier.wait().then(n => {
      this._lastDimensions.cols = e, this._lastDimensions.rows = t, this._remoteTerminalChannel.resize(this.id, e, t);
    });
  }
  async clearBuffer() {
    await this._remoteTerminalChannel.clearBuffer(this.id);
  }
  freePortKillProcess(e) {
    if (!this._remoteTerminalChannel.freePortKillProcess) throw new Error("freePortKillProcess does not exist on the local pty service");
    return this._remoteTerminalChannel.freePortKillProcess(e);
  }
  acknowledgeDataEvent(e) {
    this._inReplay || this._startBarrier.wait().then(t => {
      this._remoteTerminalChannel.acknowledgeDataEvent(this.id, e);
    });
  }
  async setUnicodeVersion(e) {
    return this._remoteTerminalChannel.setUnicodeVersion(this.id, e);
  }
  async refreshProperty(e) {
    return this._remoteTerminalChannel.refreshProperty(this.id, e);
  }
  async updateProperty(e, t) {
    return this._remoteTerminalChannel.updateProperty(this.id, e, t);
  }
  handleOrphanQuestion() {
    this._remoteTerminalChannel.orphanQuestionReply(this.id);
  }
};
Qxr = re([C(3, Jd), C(4, FN)], Qxr), rg(), fT(), tj(), L8(), Mp(), M1();
var IQn = class {
  constructor(e, t) {
    const n = e.getConnection();
    n?.remoteAuthority && t.getBackend(n.remoteAuthority);
  }
};
IQn.ID = "remoteTerminalBackend", IQn = re([C(0, Jd), C(1, dz)], IQn);