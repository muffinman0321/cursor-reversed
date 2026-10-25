var R4e,
  q4,
  mAi,
  Xpl,
  Qpl,
  FCf,
  TJ,
  kXk,
  wXk,
  Zpl,
  Jpl,
  dle,
  eml,
  LM,
  k$,
  w$,
  P4e,
  BCf,
  UCf,
  NRn,
  xze = L({
    "accessibilityConfiguration.js"() {
      "use strict";

      E(), Lt(), Jf(), To(), Vi(), r5(), p2(), DRn(), Ve(), qt(), Eo(), R4e = new pn("accessibilityHelpIsShown", !1, !0), q4 = new pn("accessibleViewIsShown", !1, !0), mAi = new pn("accessibleViewSupportsNavigation", !1, !0), Xpl = new pn("accessibleViewVerbosityEnabled", !1, !0), Qpl = new pn("accessibleViewGoToSymbolSupported", !1, !0), FCf = new pn("accessibleViewOnLastLine", !1, !0), TJ = new pn("accessibleViewCurrentProviderId", void 0, void 0), kXk = new pn("accessibleViewInCodeBlock", void 0, void 0), wXk = new pn("accessibleViewContainsCodeBlocks", void 0, void 0), Zpl = new pn("accessibleViewHasUnassignedKeybindings", void 0, void 0), Jpl = new pn("accessibleViewHasAssignedKeybindings", void 0, void 0), dle = {
        type: "boolean",
        default: !0,
        tags: ["accessibility"]
      }, eml = Object.freeze({
        id: "accessibility",
        title: D(4526, null),
        type: "object"
      }), LM = {
        type: "string",
        enum: ["auto", "on", "off"],
        default: "auto",
        enumDescriptions: [D(4527, null), D(4528, null), D(4529, null)],
        tags: ["accessibility"]
      }, k$ = {
        type: "object",
        tags: ["accessibility"],
        additionalProperties: !1,
        default: {
          sound: "auto",
          announcement: "auto"
        }
      }, w$ = {
        type: "string",
        enum: ["auto", "off"],
        default: "auto",
        enumDescriptions: [D(4530, null), D(4531, null)],
        tags: ["accessibility"]
      }, P4e = {
        type: "object",
        tags: ["accessibility"],
        additionalProperties: !1,
        default: {
          sound: "auto"
        }
      }, BCf = {
        ...eml,
        scope: 5,
        properties: {
          "accessibility.verbosity.terminal": {
            description: D(4532, null),
            ...dle
          },
          "accessibility.verbosity.diffEditor": {
            description: D(4533, null),
            ...dle
          },
          "accessibility.verbosity.inlineCompletions": {
            description: D(4534, null),
            ...dle
          },
          "accessibility.verbosity.keybindingsEditor": {
            description: D(4535, null),
            ...dle
          },
          "accessibility.verbosity.notebook": {
            description: D(4536, null),
            ...dle
          },
          "accessibility.verbosity.hover": {
            description: D(4537, null),
            ...dle
          },
          "accessibility.verbosity.notification": {
            description: D(4538, null),
            ...dle
          },
          "accessibility.verbosity.emptyEditorHint": {
            description: D(4539, null),
            ...dle
          },
          "accessibility.verbosity.replEditor": {
            description: D(4540, null),
            ...dle
          },
          "accessibility.verbosity.comments": {
            description: D(4541, null),
            ...dle
          },
          "accessibility.verbosity.diffEditorActive": {
            description: D(4542, null),
            ...dle
          },
          "accessibility.verbosity.debug": {
            description: D(4543, null),
            ...dle
          },
          "accessibility.verbosity.walkthrough": {
            description: D(4544, null),
            ...dle
          },
          "accessibility.accessibleView.closeOnKeyPress": {
            markdownDescription: D(4545, null),
            type: "boolean",
            default: !0
          },
          "accessibility.verbosity.sourceControl": {
            description: D(4546, null),
            ...dle
          },
          "accessibility.verbosity.find": {
            description: D(4547, null),
            ...dle
          },
          "accessibility.signalOptions.volume": {
            description: D(4548, null),
            type: "number",
            minimum: 0,
            maximum: 100,
            default: 70,
            tags: ["accessibility"]
          },
          "accessibility.signalOptions.debouncePositionChanges": {
            description: D(4549, null),
            type: "boolean",
            default: !1,
            tags: ["accessibility"]
          },
          "accessibility.signalOptions.experimental.delays.general": {
            type: "object",
            description: "Delays for all signals besides error and warning at position",
            additionalProperties: !1,
            properties: {
              announcement: {
                description: D(4550, null),
                type: "number",
                minimum: 0,
                default: 3e3
              },
              sound: {
                description: D(4551, null),
                type: "number",
                minimum: 0,
                default: 400
              }
            },
            tags: ["accessibility"]
          },
          "accessibility.signalOptions.experimental.delays.warningAtPosition": {
            type: "object",
            additionalProperties: !1,
            properties: {
              announcement: {
                description: D(4552, null),
                type: "number",
                minimum: 0,
                default: 3e3
              },
              sound: {
                description: D(4553, null),
                type: "number",
                minimum: 0,
                default: 1e3
              }
            },
            tags: ["accessibility"]
          },
          "accessibility.signalOptions.experimental.delays.errorAtPosition": {
            type: "object",
            additionalProperties: !1,
            properties: {
              announcement: {
                description: D(4554, null),
                type: "number",
                minimum: 0,
                default: 3e3
              },
              sound: {
                description: D(4555, null),
                type: "number",
                minimum: 0,
                default: 1e3
              }
            },
            tags: ["accessibility"]
          },
          "accessibility.signals.lineHasBreakpoint": {
            ...k$,
            description: D(4556, null),
            properties: {
              sound: {
                description: D(4557, null),
                ...LM
              },
              announcement: {
                description: D(4558, null),
                ...w$
              }
            }
          },
          "accessibility.signals.lineHasInlineSuggestion": {
            ...P4e,
            description: D(4559, null),
            properties: {
              sound: {
                description: D(4560, null),
                ...LM,
                default: "off"
              }
            }
          },
          "accessibility.signals.lineHasError": {
            ...k$,
            description: D(4561, null),
            properties: {
              sound: {
                description: D(4562, null),
                ...LM
              },
              announcement: {
                description: D(4563, null),
                ...w$,
                default: "off"
              }
            }
          },
          "accessibility.signals.lineHasFoldedArea": {
            ...k$,
            description: D(4564, null),
            properties: {
              sound: {
                description: D(4565, null),
                ...LM,
                default: "off"
              },
              announcement: {
                description: D(4566, null),
                ...w$
              }
            }
          },
          "accessibility.signals.lineHasWarning": {
            ...k$,
            description: D(4567, null),
            properties: {
              sound: {
                description: D(4568, null),
                ...LM
              },
              announcement: {
                description: D(4569, null),
                ...w$,
                default: "off"
              }
            }
          },
          "accessibility.signals.positionHasError": {
            ...k$,
            description: D(4570, null),
            properties: {
              sound: {
                description: D(4571, null),
                ...LM
              },
              announcement: {
                description: D(4572, null),
                ...w$,
                default: "on"
              }
            }
          },
          "accessibility.signals.positionHasWarning": {
            ...k$,
            description: D(4573, null),
            properties: {
              sound: {
                description: D(4574, null),
                ...LM
              },
              announcement: {
                description: D(4575, null),
                ...w$,
                default: "on"
              }
            }
          },
          "accessibility.signals.onDebugBreak": {
            ...k$,
            description: D(4576, null),
            properties: {
              sound: {
                description: D(4577, null),
                ...LM
              },
              announcement: {
                description: D(4578, null),
                ...w$
              }
            }
          },
          "accessibility.signals.noInlayHints": {
            ...k$,
            description: D(4579, null),
            properties: {
              sound: {
                description: D(4580, null),
                ...LM
              },
              announcement: {
                description: D(4581, null),
                ...w$
              }
            }
          },
          "accessibility.signals.taskCompleted": {
            ...k$,
            description: D(4582, null),
            properties: {
              sound: {
                description: D(4583, null),
                ...LM
              },
              announcement: {
                description: D(4584, null),
                ...w$
              }
            }
          },
          "accessibility.signals.taskFailed": {
            ...k$,
            description: D(4585, null),
            properties: {
              sound: {
                description: D(4586, null),
                ...LM
              },
              announcement: {
                description: D(4587, null),
                ...w$
              }
            }
          },
          "accessibility.signals.terminalCommandFailed": {
            ...k$,
            description: D(4588, null),
            properties: {
              sound: {
                description: D(4589, null),
                ...LM
              },
              announcement: {
                description: D(4590, null),
                ...w$
              }
            }
          },
          "accessibility.signals.terminalCommandSucceeded": {
            ...k$,
            description: D(4591, null),
            properties: {
              sound: {
                description: D(4592, null),
                ...LM
              },
              announcement: {
                description: D(4593, null),
                ...w$
              }
            }
          },
          "accessibility.signals.terminalQuickFix": {
            ...k$,
            description: D(4594, null),
            properties: {
              sound: {
                description: D(4595, null),
                ...LM
              },
              announcement: {
                description: D(4596, null),
                ...w$
              }
            }
          },
          "accessibility.signals.terminalBell": {
            ...k$,
            description: D(4597, null),
            properties: {
              sound: {
                description: D(4598, null),
                ...LM
              },
              announcement: {
                description: D(4599, null),
                ...w$
              }
            }
          },
          "accessibility.signals.diffLineInserted": {
            ...P4e,
            description: D(4600, null),
            properties: {
              sound: {
                description: D(4601, null),
                ...LM
              }
            }
          },
          "accessibility.signals.diffLineModified": {
            ...P4e,
            description: D(4602, null),
            properties: {
              sound: {
                description: D(4603, null),
                ...LM
              }
            }
          },
          "accessibility.signals.diffLineDeleted": {
            ...P4e,
            description: D(4604, null),
            properties: {
              sound: {
                description: D(4605, null),
                ...LM
              }
            }
          },
          "accessibility.signals.chatEditModifiedFile": {
            ...P4e,
            description: D(4606, null),
            properties: {
              sound: {
                description: D(4607, null),
                ...LM
              }
            }
          },
          "accessibility.signals.notebookCellCompleted": {
            ...k$,
            description: D(4608, null),
            properties: {
              sound: {
                description: D(4609, null),
                ...LM
              },
              announcement: {
                description: D(4610, null),
                ...w$
              }
            }
          },
          "accessibility.signals.notebookCellFailed": {
            ...k$,
            description: D(4611, null),
            properties: {
              sound: {
                description: D(4612, null),
                ...LM
              },
              announcement: {
                description: D(4613, null),
                ...w$
              }
            }
          },
          "accessibility.signals.progress": {
            ...k$,
            description: D(4614, null),
            properties: {
              sound: {
                description: D(4615, null),
                ...LM
              },
              announcement: {
                description: D(4616, null),
                ...w$
              }
            }
          },
          "accessibility.signals.chatRequestSent": {
            ...k$,
            description: D(4617, null),
            properties: {
              sound: {
                description: D(4618, null),
                ...LM
              },
              announcement: {
                description: D(4619, null),
                ...w$
              }
            }
          },
          "accessibility.signals.chatResponseReceived": {
            ...P4e,
            description: D(4620, null),
            properties: {
              sound: {
                description: D(4621, null),
                ...LM
              }
            }
          },
          "accessibility.signals.codeActionTriggered": {
            ...P4e,
            description: D(4622, null),
            properties: {
              sound: {
                description: D(4623, null),
                ...LM
              }
            }
          },
          "accessibility.signals.codeActionApplied": {
            ...P4e,
            description: D(4624, null),
            properties: {
              sound: {
                description: D(4625, null),
                ...LM
              }
            }
          },
          "accessibility.signals.voiceRecordingStarted": {
            ...P4e,
            description: D(4626, null),
            properties: {
              sound: {
                description: D(4627, null),
                ...LM
              }
            },
            default: {
              sound: "on"
            }
          },
          "accessibility.signals.voiceRecordingStopped": {
            ...P4e,
            description: D(4628, null),
            properties: {
              sound: {
                description: D(4629, null),
                ...LM,
                default: "off"
              }
            }
          },
          "accessibility.signals.clear": {
            ...k$,
            description: D(4630, null),
            properties: {
              sound: {
                description: D(4631, null),
                ...LM
              },
              announcement: {
                description: D(4632, null),
                ...w$
              }
            }
          },
          "accessibility.signals.editsUndone": {
            ...k$,
            description: D(4633, null),
            properties: {
              sound: {
                description: D(4634, null),
                ...LM
              },
              announcement: {
                description: D(4635, null),
                ...w$
              }
            }
          },
          "accessibility.signals.editsKept": {
            ...k$,
            description: D(4636, null),
            properties: {
              sound: {
                description: D(4637, null),
                ...LM
              },
              announcement: {
                description: D(4638, null),
                ...w$
              }
            }
          },
          "accessibility.signals.save": {
            type: "object",
            tags: ["accessibility"],
            additionalProperties: !1,
            markdownDescription: D(4639, null),
            properties: {
              sound: {
                description: D(4640, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [D(4641, null), D(4642, null), D(4643, null)]
              },
              announcement: {
                description: D(4644, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [D(4645, null), D(4646, null), D(4647, null)]
              }
            },
            default: {
              sound: "never",
              announcement: "never"
            }
          },
          "accessibility.signals.format": {
            type: "object",
            tags: ["accessibility"],
            additionalProperties: !1,
            markdownDescription: D(4648, null),
            properties: {
              sound: {
                description: D(4649, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [D(4650, null), D(4651, null), D(4652, null)]
              },
              announcement: {
                description: D(4653, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [D(4654, null), D(4655, null), D(4656, null)]
              }
            },
            default: {
              sound: "never",
              announcement: "never"
            }
          },
          "accessibility.underlineLinks": {
            type: "boolean",
            description: D(4657, null),
            default: !1
          },
          "accessibility.debugWatchVariableAnnouncements": {
            type: "boolean",
            description: D(4658, null),
            default: !0
          },
          "accessibility.replEditor.readLastExecutionOutput": {
            type: "boolean",
            description: D(4659, null),
            default: !0
          },
          "accessibility.replEditor.autoFocusReplExecution": {
            type: "string",
            enum: ["none", "input", "lastExecution"],
            default: "input",
            description: D(4660, null)
          },
          "accessibility.windowTitleOptimized": {
            type: "boolean",
            default: !0,
            markdownDescription: D(4661, null, "`#window.title#`", "`activeEditorState`")
          }
        }
      }, UCf = 1200, NRn = class extends at {
        constructor(t) {
          super(), this.speechService = t, this._register(sn.runAndSubscribe(t.onDidChangeHasSpeechProvider, () => this.updateConfiguration()));
        }
        updateConfiguration() {
          if (!this.speechService.hasSpeechProvider) return;
          const t = this.getLanguages(),
            e = Object.keys(t).sort((i, r) => t[i].name.localeCompare(t[r].name));
          Ui.as(_p.Configuration).registerConfiguration({
            ...eml,
            properties: {
              "accessibility.voice.speechTimeout": {
                markdownDescription: D(4665, null),
                type: "number",
                default: UCf,
                minimum: 0,
                tags: ["accessibility"]
              },
              "accessibility.voice.ignoreCodeBlocks": {
                markdownDescription: D(4666, null),
                type: "boolean",
                default: !1,
                tags: ["accessibility"]
              },
              "accessibility.voice.speechLanguage": {
                markdownDescription: D(4667, null),
                type: "string",
                enum: e,
                default: "auto",
                tags: ["accessibility"],
                enumDescriptions: e.map(i => t[i].name),
                enumItemLabels: e.map(i => t[i].name)
              },
              "accessibility.voice.autoSynthesize": {
                type: "string",
                enum: ["on", "off"],
                enumDescriptions: [D(4668, null), D(4669, null)],
                markdownDescription: D(4670, null),
                default: "off",
                tags: ["accessibility"]
              }
            }
          });
        }
        getLanguages() {
          return {
            auto: {
              name: D(4671, null)
            },
            ...Kpl
          };
        }
      }, NRn.ID = "workbench.contrib.dynamicSpeechAccessibilityConfiguration", NRn = Ae([F(0, PRn)], NRn), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "audioCues.volume",
        migrateFn: (t, e) => [["accessibility.signalOptions.volume", {
          value: t
        }], ["audioCues.volume", {
          value: void 0
        }]]
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "audioCues.debouncePositionChanges",
        migrateFn: t => [["accessibility.signalOptions.debouncePositionChanges", {
          value: t
        }], ["audioCues.debouncePositionChanges", {
          value: void 0
        }]]
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signalOptions",
        migrateFn: (t, e) => {
          const n = Ypl(e, "general"),
            i = Ypl(e, "errorAtPosition"),
            r = Ypl(e, "warningAtPosition"),
            s = yXk(e),
            o = SXk(e),
            a = [];
          return s && a.push(["accessibility.signalOptions.volume", {
            value: s
          }]), n && a.push(["accessibility.signalOptions.experimental.delays.general", {
            value: n
          }]), i && a.push(["accessibility.signalOptions.experimental.delays.errorAtPosition", {
            value: i
          }]), r && a.push(["accessibility.signalOptions.experimental.delays.warningAtPosition", {
            value: r
          }]), o && a.push(["accessibility.signalOptions.debouncePositionChanges", {
            value: o
          }]), a.push(["accessibility.signalOptions", {
            value: void 0
          }]), a;
        }
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signals.sounds.volume",
        migrateFn: t => [["accessibility.signalOptions.volume", {
          value: t
        }], ["accessibility.signals.sounds.volume", {
          value: void 0
        }]]
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signals.debouncePositionChanges",
        migrateFn: t => [["accessibility.signalOptions.debouncePositionChanges", {
          value: t
        }], ["accessibility.signals.debouncePositionChanges", {
          value: void 0
        }]]
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.voice.autoSynthesize",
        migrateFn: t => {
          let e;
          if (t === !0) e = "on";else if (t === !1) e = "off";else return [];
          return [["accessibility.voice.autoSynthesize", {
            value: e
          }]];
        }
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signals.chatResponsePending",
        migrateFn: (t, e) => [["accessibility.signals.progress", {
          value: t
        }], ["accessibility.signals.chatResponsePending", {
          value: void 0
        }]]
      }]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations(Nb.allAccessibilitySignals.map(t => t.legacySoundSettingsKey ? {
        key: t.legacySoundSettingsKey,
        migrateFn: (e, n) => {
          const i = [],
            r = t.legacyAnnouncementSettingsKey;
          let s;
          return r && (s = n(r) ?? void 0, s !== void 0 && typeof s != "string" && (s = s ? "auto" : "off")), i.push([`${t.legacySoundSettingsKey}`, {
            value: void 0
          }]), i.push([`${t.settingsKey}`, {
            value: s !== void 0 ? {
              announcement: s,
              sound: e
            } : {
              sound: e
            }
          }]), i;
        }
      } : void 0).filter(Ym)), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations(Nb.allAccessibilitySignals.filter(t => !!t.legacyAnnouncementSettingsKey && !!t.legacySoundSettingsKey).map(t => ({
        key: t.legacyAnnouncementSettingsKey,
        migrateFn: (e, n) => {
          const i = [],
            r = n(t.settingsKey)?.sound || n(t.legacySoundSettingsKey);
          return e !== void 0 && typeof e != "string" && (e = e ? "auto" : "off"), i.push([`${t.settingsKey}`, {
            value: e !== void 0 ? {
              announcement: e,
              sound: r
            } : {
              sound: r
            }
          }]), i.push([`${t.legacyAnnouncementSettingsKey}`, {
            value: void 0
          }]), i.push([`${t.legacySoundSettingsKey}`, {
            value: void 0
          }]), i;
        }
      })));
    }
  }),
  VCe,
  tml,
  nml,
  jCf = L({
    "gotoSymbolQuickAccess.js"() {
      "use strict";

      E(), Lt(), Gu(), $o(), To(), qqe(), vXk(), ur(), Ve(), Xn(), fo(), ss(), Oa(), vJ(), hF(), bi(), Hcs(), A0(), Nd(), Jve(), Bf(), Vi(), xze(), pRe(), VCe = class extends Vpe {
        constructor(t, e, n, i, r, s) {
          super(i, s, {
            openSideBySideDirection: () => this.configuration.openSideBySideDirection
          }), this.editorService = t, this.editorGroupService = e, this.configurationService = n, this.outlineService = r, this.onDidActiveTextEditorControlChange = this.editorService.onDidActiveEditorChange;
        }
        get configuration() {
          const t = this.configurationService.getValue().workbench?.editor;
          return {
            openEditorPinned: !t?.enablePreviewFromQuickOpen || !t?.enablePreview,
            openSideBySideDirection: t?.openSideBySideDirection
          };
        }
        get activeTextEditorControl() {
          if (!Vbn(this.editorService.activeEditorPane?.getControl())) return this.editorService.activeTextEditorControl;
        }
        gotoLocation(t, e) {
          if ((e.keyMods.alt || this.configuration.openEditorPinned && e.keyMods.ctrlCmd || e.forceSideBySide) && this.editorService.activeEditor) {
            t.restoreViewState?.();
            const n = {
              selection: e.range,
              pinned: e.keyMods.ctrlCmd || this.configuration.openEditorPinned,
              preserveFocus: e.preserveFocus
            };
            this.editorGroupService.sideGroup.openEditor(this.editorService.activeEditor, n);
          } else super.gotoLocation(t, e);
        }
        async getSymbolPicks(t, e, n, i, r) {
          return !(await Promise.race([this.waitForLanguageSymbolRegistry(t, i), pd(VCe.SYMBOL_PICKS_TIMEOUT)])) || r.isCancellationRequested ? [] : this.doGetSymbolPicks(this.getDocumentSymbols(t, r), qB(e), n, r, t);
        }
        provideWithoutTextEditor(t) {
          return this.canPickWithOutlineService() ? this.doGetOutlinePicks(t) : super.provideWithoutTextEditor(t);
        }
        canPickWithOutlineService() {
          return this.editorService.activeEditorPane ? this.outlineService.canCreateOutline(this.editorService.activeEditorPane) : !1;
        }
        doGetOutlinePicks(t) {
          const e = this.editorService.activeEditorPane;
          if (!e) return at.None;
          const n = new Al(),
            i = new Pt();
          return i.add(On(() => n.dispose(!0))), t.busy = !0, this.outlineService.createOutline(e, 4, n.token).then(r => {
            if (!r) return;
            if (n.token.isCancellationRequested) {
              r.dispose();
              return;
            }
            i.add(r);
            const s = r.captureViewState();
            i.add(On(() => {
              t.selectedItems.length === 0 && s.dispose();
            }));
            const o = r.config.quickPickDataSource.getQuickPickElements(),
              a = o.map((u, d) => ({
                kind: 0,
                index: d,
                score: 0,
                label: u.label,
                description: u.description,
                ariaLabel: u.ariaLabel,
                iconClasses: u.iconClasses
              }));
            i.add(t.onDidAccept(() => {
              t.hide();
              const [u] = t.selectedItems;
              u && o[u.index] && r.reveal(o[u.index].element, {}, !1, !1);
            }));
            const l = () => {
              const u = a.filter(d => {
                if (t.value === "@") return d.score = 0, d.highlights = void 0, !0;
                const h = t.value.substring(Vpe.PREFIX.length).trim(),
                  p = ubn(d.label),
                  f = jnt(h, h.toLowerCase(), 0, p.text, p.text.toLowerCase(), 0, {
                    firstMatchCanBeWeak: !0,
                    boostFullMatch: !0
                  });
                return f ? (d.score = f[1], d.highlights = {
                  label: BRr(h, p) ?? void 0
                }, !0) : !1;
              });
              if (u.length === 0) {
                const d = D(4986, null);
                t.items = [{
                  label: d,
                  index: -1,
                  kind: 14
                }], t.ariaLabel = d;
              } else t.items = u;
            };
            l(), i.add(t.onDidChangeValue(l));
            const c = new ei();
            i.add(c), i.add(t.onDidChangeActive(() => {
              const [u] = t.activeItems;
              u && o[u.index] ? c.value = r.preview(o[u.index].element) : c.clear();
            }));
          }).catch(r => {
            Sr(r), t.hide();
          }).finally(() => {
            t.busy = !1;
          }), i;
        }
      }, VCe.SYMBOL_PICKS_TIMEOUT = 8e3, VCe = Ae([F(0, mr), F(1, wa), F(2, fi), F(3, Dd), F(4, dAi), F(5, P0e)], VCe), tml = class Pdy extends ln {
        constructor() {
          super({
            id: Pdy.ID,
            title: {
              ...xt(4991, "Go to Symbol in Editor..."),
              mnemonicTitle: D(4987, null)
            },
            f1: !0,
            keybinding: {
              when: ft.and(q4.negate(), R4e.negate()),
              weight: 200,
              primary: dt.CtrlCmd | dt.Shift | Xe.KeyO
            },
            menu: [{
              id: Nt.MenubarGoMenu,
              group: "4_symbol_nav",
              order: 1
            }]
          });
        }
        run(e) {
          e.get(Pl).quickAccess.show(VCe.PREFIX, {
            itemActivation: DW.NONE
          });
        }
      }, tml.ID = "workbench.action.gotoSymbol", nml = tml, Ht(nml), Ui.as(r4e.Quickaccess).registerQuickAccessProvider({
        ctor: VCe,
        prefix: Vpe.PREFIX,
        contextKey: "inFileSymbolsPicker",
        placeholder: D(4988, null),
        helpEntries: [{
          description: D(4989, null),
          prefix: Vpe.PREFIX,
          commandId: nml.ID,
          commandCenterOrder: 40
        }, {
          description: D(4990, null),
          prefix: Vpe.PREFIX_BY_CATEGORY
        }]
      });
    }
  }),
  qPe,
  KCe,
  zPe = L({
    "customEditorLabelService.js"() {
      "use strict";

      E(), qt(), WB(), Ve(), Gl(), Rr(), ur(), Un(), kt(), wr(), hu(), qPe = class extends at {
        constructor(t, e) {
          super(), this.configurationService = t, this.workspaceContextService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.patterns = [], this.enabled = !0, this.cache = new upd(1e3), this._templateRegexValidation = /[a-zA-Z0-9]/, this._parsedTemplateExpression = /\$\{(dirname|filename|extname|extname\((?<extnameN>[-+]?\d+)\)|dirname\((?<dirnameN>[-+]?\d+)\))\}/g, this._filenameCaptureExpression = /(?<filename>^\.*[^.]*)/, this.storeEnablementState(), this.storeCustomPatterns(), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(t => {
            if (t.affectsConfiguration(qPe.SETTING_ID_ENABLED)) {
              const e = this.enabled;
              this.storeEnablementState(), e !== this.enabled && this.patterns.length > 0 && this._onDidChange.fire();
            } else t.affectsConfiguration(qPe.SETTING_ID_PATTERNS) && (this.cache.clear(), this.storeCustomPatterns(), this._onDidChange.fire());
          }));
        }
        storeEnablementState() {
          this.enabled = this.configurationService.getValue(qPe.SETTING_ID_ENABLED);
        }
        storeCustomPatterns() {
          this.patterns = [];
          const t = this.configurationService.getValue(qPe.SETTING_ID_PATTERNS);
          for (const e in t) {
            const n = t[e];
            if (!this._templateRegexValidation.test(n)) continue;
            const i = Aj(e),
              r = ACe(e);
            this.patterns.push({
              pattern: e,
              template: n,
              isAbsolutePath: i,
              parsedPattern: r
            });
          }
          this.patterns.sort((e, n) => this.patternWeight(n.pattern) - this.patternWeight(e.pattern));
        }
        patternWeight(t) {
          let e = 0;
          for (const n of t.split("/")) n === "**" ? e += 1 : n === "*" ? e += 10 : n.includes("*") || n.includes("?") ? e += 50 : n !== "" && (e += 100);
          return e;
        }
        getName(t) {
          if (!this.enabled || this.patterns.length === 0) return;
          const e = t.toString(),
            n = this.cache.get(e);
          if (n !== void 0) return n ?? void 0;
          const i = this.applyPatterns(t);
          return this.cache.set(e, i ?? null), i;
        }
        applyPatterns(t) {
          const e = this.workspaceContextService.getWorkspaceFolder(t);
          let n;
          for (const i of this.patterns) {
            let r;
            if (e && !i.isAbsolutePath ? (n || (n = hD(Dc(e.uri), t) ?? t.path), r = n) : r = t.path, i.parsedPattern(r)) return this.applyTemplate(i.template, t, r);
          }
        }
        applyTemplate(t, e, n) {
          let i;
          return t.replace(this._parsedTemplateExpression, (r, s, ...o) => {
            i = i ?? Y4t(e.path);
            const {
              dirnameN: a = "0",
              extnameN: l = "0"
            } = o.pop();
            if (s === "filename") {
              const {
                filename: c
              } = this._filenameCaptureExpression.exec(i.base)?.groups ?? {};
              if (c) return c;
            } else if (s === "extname") {
              const c = this.getExtnames(i.base);
              if (c) return c;
            } else if (s.startsWith("extname")) {
              const c = parseInt(l),
                u = this.getNthExtname(i.base, c);
              if (u) return u;
            } else if (s.startsWith("dirname")) {
              const c = parseInt(a),
                u = this.getNthDirname(m4(n), c);
              if (u) return u;
            }
            return r;
          });
        }
        removeLeadingDot(t) {
          let e = t;
          for (; e.startsWith(".");) e = e.slice(1);
          return e;
        }
        getNthDirname(t, e) {
          t = t.startsWith("/") ? t.slice(1) : t;
          const n = t.split("/");
          return this.getNthFragment(n, e);
        }
        getExtnames(t) {
          return this.removeLeadingDot(t).split(".").slice(1).join(".");
        }
        getNthExtname(t, e) {
          const n = this.removeLeadingDot(t).split(".");
          return n.shift(), this.getNthFragment(n, e);
        }
        getNthFragment(t, e) {
          const n = t.length;
          let i;
          e < 0 ? i = Math.abs(e) - 1 : i = n - e - 1;
          const r = t[i];
          if (!(r === void 0 || r === "")) return r;
        }
      }, qPe.SETTING_ID_PATTERNS = "workbench.editor.customLabels.patterns", qPe.SETTING_ID_ENABLED = "workbench.editor.customLabels.enabled", qPe = Ae([F(0, fi), F(1, kr)], qPe), KCe = Qn("ICustomEditorLabelService"), Cn(KCe, qPe, 1);
    }
  }),
  iml,
  CXk = L({
    "anythingQuickAccessConfig.js"() {
      "use strict";

      E(), iml = {
        HIGH_SCORING_THRESHOLD: 100,
        HIGH_SCORING_CAP_ITEMS: 6
      };
    }
  }),
  $Cf = {};