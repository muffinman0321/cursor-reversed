var tae,
  fL,
  Pzt,
  onr,
  anr,
  IAo,
  c9,
  BRh,
  URh,
  cnr,
  lnr,
  NZ,
  xAo,
  $x,
  l9,
  u9,
  lEe,
  $Rh,
  HRh,
  Lzt,
  npe = W({
    "accessibilityConfiguration.js"() {
      "use strict";

      I(), ut(), _h(), pr(), dn(), Ux(), QT(), D1t(), we(), Ct(), Ir(), tae = new Mt("accessibilityHelpIsShown", !1, !0), fL = new Mt("accessibleViewIsShown", !1, !0), Pzt = new Mt("accessibleViewSupportsNavigation", !1, !0), onr = new Mt("accessibleViewVerbosityEnabled", !1, !0), anr = new Mt("accessibleViewGoToSymbolSupported", !1, !0), IAo = new Mt("accessibleViewOnLastLine", !1, !0), c9 = new Mt("accessibleViewCurrentProviderId", void 0, void 0), BRh = new Mt("accessibleViewInCodeBlock", void 0, void 0), URh = new Mt("accessibleViewContainsCodeBlocks", void 0, void 0), cnr = new Mt("accessibleViewHasUnassignedKeybindings", void 0, void 0), lnr = new Mt("accessibleViewHasAssignedKeybindings", void 0, void 0), NZ = {
        type: "boolean",
        default: !0,
        tags: ["accessibility"]
      }, xAo = Object.freeze({
        id: "accessibility",
        title: k(4526, null),
        type: "object"
      }), $x = {
        type: "string",
        enum: ["auto", "on", "off"],
        default: "auto",
        enumDescriptions: [k(4527, null), k(4528, null), k(4529, null)],
        tags: ["accessibility"]
      }, l9 = {
        type: "object",
        tags: ["accessibility"],
        additionalProperties: !1,
        default: {
          sound: "auto",
          announcement: "auto"
        }
      }, u9 = {
        type: "string",
        enum: ["auto", "off"],
        default: "auto",
        enumDescriptions: [k(4530, null), k(4531, null)],
        tags: ["accessibility"]
      }, lEe = {
        type: "object",
        tags: ["accessibility"],
        additionalProperties: !1,
        default: {
          sound: "auto"
        }
      }, $Rh = {
        ...xAo,
        scope: 5,
        properties: {
          "accessibility.verbosity.terminal": {
            description: k(4532, null),
            ...NZ
          },
          "accessibility.verbosity.diffEditor": {
            description: k(4533, null),
            ...NZ
          },
          "accessibility.verbosity.inlineCompletions": {
            description: k(4534, null),
            ...NZ
          },
          "accessibility.verbosity.keybindingsEditor": {
            description: k(4535, null),
            ...NZ
          },
          "accessibility.verbosity.notebook": {
            description: k(4536, null),
            ...NZ
          },
          "accessibility.verbosity.hover": {
            description: k(4537, null),
            ...NZ
          },
          "accessibility.verbosity.notification": {
            description: k(4538, null),
            ...NZ
          },
          "accessibility.verbosity.emptyEditorHint": {
            description: k(4539, null),
            ...NZ
          },
          "accessibility.verbosity.replEditor": {
            description: k(4540, null),
            ...NZ
          },
          "accessibility.verbosity.comments": {
            description: k(4541, null),
            ...NZ
          },
          "accessibility.verbosity.diffEditorActive": {
            description: k(4542, null),
            ...NZ
          },
          "accessibility.verbosity.debug": {
            description: k(4543, null),
            ...NZ
          },
          "accessibility.verbosity.walkthrough": {
            description: k(4544, null),
            ...NZ
          },
          "accessibility.accessibleView.closeOnKeyPress": {
            markdownDescription: k(4545, null),
            type: "boolean",
            default: !0
          },
          "accessibility.verbosity.sourceControl": {
            description: k(4546, null),
            ...NZ
          },
          "accessibility.verbosity.find": {
            description: k(4547, null),
            ...NZ
          },
          "accessibility.signalOptions.volume": {
            description: k(4548, null),
            type: "number",
            minimum: 0,
            maximum: 100,
            default: 70,
            tags: ["accessibility"]
          },
          "accessibility.signalOptions.debouncePositionChanges": {
            description: k(4549, null),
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
                description: k(4550, null),
                type: "number",
                minimum: 0,
                default: 3e3
              },
              sound: {
                description: k(4551, null),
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
                description: k(4552, null),
                type: "number",
                minimum: 0,
                default: 3e3
              },
              sound: {
                description: k(4553, null),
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
                description: k(4554, null),
                type: "number",
                minimum: 0,
                default: 3e3
              },
              sound: {
                description: k(4555, null),
                type: "number",
                minimum: 0,
                default: 1e3
              }
            },
            tags: ["accessibility"]
          },
          "accessibility.signals.lineHasBreakpoint": {
            ...l9,
            description: k(4556, null),
            properties: {
              sound: {
                description: k(4557, null),
                ...$x
              },
              announcement: {
                description: k(4558, null),
                ...u9
              }
            }
          },
          "accessibility.signals.lineHasInlineSuggestion": {
            ...lEe,
            description: k(4559, null),
            properties: {
              sound: {
                description: k(4560, null),
                ...$x,
                default: "off"
              }
            }
          },
          "accessibility.signals.lineHasError": {
            ...l9,
            description: k(4561, null),
            properties: {
              sound: {
                description: k(4562, null),
                ...$x
              },
              announcement: {
                description: k(4563, null),
                ...u9,
                default: "off"
              }
            }
          },
          "accessibility.signals.lineHasFoldedArea": {
            ...l9,
            description: k(4564, null),
            properties: {
              sound: {
                description: k(4565, null),
                ...$x,
                default: "off"
              },
              announcement: {
                description: k(4566, null),
                ...u9
              }
            }
          },
          "accessibility.signals.lineHasWarning": {
            ...l9,
            description: k(4567, null),
            properties: {
              sound: {
                description: k(4568, null),
                ...$x
              },
              announcement: {
                description: k(4569, null),
                ...u9,
                default: "off"
              }
            }
          },
          "accessibility.signals.positionHasError": {
            ...l9,
            description: k(4570, null),
            properties: {
              sound: {
                description: k(4571, null),
                ...$x
              },
              announcement: {
                description: k(4572, null),
                ...u9,
                default: "on"
              }
            }
          },
          "accessibility.signals.positionHasWarning": {
            ...l9,
            description: k(4573, null),
            properties: {
              sound: {
                description: k(4574, null),
                ...$x
              },
              announcement: {
                description: k(4575, null),
                ...u9,
                default: "on"
              }
            }
          },
          "accessibility.signals.onDebugBreak": {
            ...l9,
            description: k(4576, null),
            properties: {
              sound: {
                description: k(4577, null),
                ...$x
              },
              announcement: {
                description: k(4578, null),
                ...u9
              }
            }
          },
          "accessibility.signals.noInlayHints": {
            ...l9,
            description: k(4579, null),
            properties: {
              sound: {
                description: k(4580, null),
                ...$x
              },
              announcement: {
                description: k(4581, null),
                ...u9
              }
            }
          },
          "accessibility.signals.taskCompleted": {
            ...l9,
            description: k(4582, null),
            properties: {
              sound: {
                description: k(4583, null),
                ...$x
              },
              announcement: {
                description: k(4584, null),
                ...u9
              }
            }
          },
          "accessibility.signals.taskFailed": {
            ...l9,
            description: k(4585, null),
            properties: {
              sound: {
                description: k(4586, null),
                ...$x
              },
              announcement: {
                description: k(4587, null),
                ...u9
              }
            }
          },
          "accessibility.signals.terminalCommandFailed": {
            ...l9,
            description: k(4588, null),
            properties: {
              sound: {
                description: k(4589, null),
                ...$x
              },
              announcement: {
                description: k(4590, null),
                ...u9
              }
            }
          },
          "accessibility.signals.terminalCommandSucceeded": {
            ...l9,
            description: k(4591, null),
            properties: {
              sound: {
                description: k(4592, null),
                ...$x
              },
              announcement: {
                description: k(4593, null),
                ...u9
              }
            }
          },
          "accessibility.signals.terminalQuickFix": {
            ...l9,
            description: k(4594, null),
            properties: {
              sound: {
                description: k(4595, null),
                ...$x
              },
              announcement: {
                description: k(4596, null),
                ...u9
              }
            }
          },
          "accessibility.signals.terminalBell": {
            ...l9,
            description: k(4597, null),
            properties: {
              sound: {
                description: k(4598, null),
                ...$x
              },
              announcement: {
                description: k(4599, null),
                ...u9
              }
            }
          },
          "accessibility.signals.diffLineInserted": {
            ...lEe,
            description: k(4600, null),
            properties: {
              sound: {
                description: k(4601, null),
                ...$x
              }
            }
          },
          "accessibility.signals.diffLineModified": {
            ...lEe,
            description: k(4602, null),
            properties: {
              sound: {
                description: k(4603, null),
                ...$x
              }
            }
          },
          "accessibility.signals.diffLineDeleted": {
            ...lEe,
            description: k(4604, null),
            properties: {
              sound: {
                description: k(4605, null),
                ...$x
              }
            }
          },
          "accessibility.signals.chatEditModifiedFile": {
            ...lEe,
            description: k(4606, null),
            properties: {
              sound: {
                description: k(4607, null),
                ...$x
              }
            }
          },
          "accessibility.signals.notebookCellCompleted": {
            ...l9,
            description: k(4608, null),
            properties: {
              sound: {
                description: k(4609, null),
                ...$x
              },
              announcement: {
                description: k(4610, null),
                ...u9
              }
            }
          },
          "accessibility.signals.notebookCellFailed": {
            ...l9,
            description: k(4611, null),
            properties: {
              sound: {
                description: k(4612, null),
                ...$x
              },
              announcement: {
                description: k(4613, null),
                ...u9
              }
            }
          },
          "accessibility.signals.progress": {
            ...l9,
            description: k(4614, null),
            properties: {
              sound: {
                description: k(4615, null),
                ...$x
              },
              announcement: {
                description: k(4616, null),
                ...u9
              }
            }
          },
          "accessibility.signals.chatRequestSent": {
            ...l9,
            description: k(4617, null),
            properties: {
              sound: {
                description: k(4618, null),
                ...$x
              },
              announcement: {
                description: k(4619, null),
                ...u9
              }
            }
          },
          "accessibility.signals.chatResponseReceived": {
            ...lEe,
            description: k(4620, null),
            properties: {
              sound: {
                description: k(4621, null),
                ...$x
              }
            }
          },
          "accessibility.signals.codeActionTriggered": {
            ...lEe,
            description: k(4622, null),
            properties: {
              sound: {
                description: k(4623, null),
                ...$x
              }
            }
          },
          "accessibility.signals.codeActionApplied": {
            ...lEe,
            description: k(4624, null),
            properties: {
              sound: {
                description: k(4625, null),
                ...$x
              }
            }
          },
          "accessibility.signals.voiceRecordingStarted": {
            ...lEe,
            description: k(4626, null),
            properties: {
              sound: {
                description: k(4627, null),
                ...$x
              }
            },
            default: {
              sound: "on"
            }
          },
          "accessibility.signals.voiceRecordingStopped": {
            ...lEe,
            description: k(4628, null),
            properties: {
              sound: {
                description: k(4629, null),
                ...$x,
                default: "off"
              }
            }
          },
          "accessibility.signals.clear": {
            ...l9,
            description: k(4630, null),
            properties: {
              sound: {
                description: k(4631, null),
                ...$x
              },
              announcement: {
                description: k(4632, null),
                ...u9
              }
            }
          },
          "accessibility.signals.editsUndone": {
            ...l9,
            description: k(4633, null),
            properties: {
              sound: {
                description: k(4634, null),
                ...$x
              },
              announcement: {
                description: k(4635, null),
                ...u9
              }
            }
          },
          "accessibility.signals.editsKept": {
            ...l9,
            description: k(4636, null),
            properties: {
              sound: {
                description: k(4637, null),
                ...$x
              },
              announcement: {
                description: k(4638, null),
                ...u9
              }
            }
          },
          "accessibility.signals.save": {
            type: "object",
            tags: ["accessibility"],
            additionalProperties: !1,
            markdownDescription: k(4639, null),
            properties: {
              sound: {
                description: k(4640, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [k(4641, null), k(4642, null), k(4643, null)]
              },
              announcement: {
                description: k(4644, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [k(4645, null), k(4646, null), k(4647, null)]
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
            markdownDescription: k(4648, null),
            properties: {
              sound: {
                description: k(4649, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [k(4650, null), k(4651, null), k(4652, null)]
              },
              announcement: {
                description: k(4653, null),
                type: "string",
                enum: ["userGesture", "always", "never"],
                default: "never",
                enumDescriptions: [k(4654, null), k(4655, null), k(4656, null)]
              }
            },
            default: {
              sound: "never",
              announcement: "never"
            }
          },
          "accessibility.underlineLinks": {
            type: "boolean",
            description: k(4657, null),
            default: !1
          },
          "accessibility.debugWatchVariableAnnouncements": {
            type: "boolean",
            description: k(4658, null),
            default: !0
          },
          "accessibility.replEditor.readLastExecutionOutput": {
            type: "boolean",
            description: k(4659, null),
            default: !0
          },
          "accessibility.replEditor.autoFocusReplExecution": {
            type: "string",
            enum: ["none", "input", "lastExecution"],
            default: "input",
            description: k(4660, null)
          },
          "accessibility.windowTitleOptimized": {
            type: "boolean",
            default: !0,
            markdownDescription: k(4661, null, "`#window.title#`", "`activeEditorState`")
          }
        }
      }, HRh = 1200, Lzt = class extends Ee {
        constructor(e) {
          super(), this.speechService = e, this._register(It.runAndSubscribe(e.onDidChangeHasSpeechProvider, () => this.updateConfiguration()));
        }
        updateConfiguration() {
          if (!this.speechService.hasSpeechProvider) return;
          const e = this.getLanguages(),
            t = Object.keys(e).sort((i, r) => e[i].name.localeCompare(e[r].name));
          yn.as(gu.Configuration).registerConfiguration({
            ...xAo,
            properties: {
              "accessibility.voice.speechTimeout": {
                markdownDescription: k(4665, null),
                type: "number",
                default: HRh,
                minimum: 0,
                tags: ["accessibility"]
              },
              "accessibility.voice.ignoreCodeBlocks": {
                markdownDescription: k(4666, null),
                type: "boolean",
                default: !1,
                tags: ["accessibility"]
              },
              "accessibility.voice.speechLanguage": {
                markdownDescription: k(4667, null),
                type: "string",
                enum: t,
                default: "auto",
                tags: ["accessibility"],
                enumDescriptions: t.map(i => e[i].name),
                enumItemLabels: t.map(i => e[i].name)
              },
              "accessibility.voice.autoSynthesize": {
                type: "string",
                enum: ["on", "off"],
                enumDescriptions: [k(4668, null), k(4669, null)],
                markdownDescription: k(4670, null),
                default: "off",
                tags: ["accessibility"]
              }
            }
          });
        }
        getLanguages() {
          return {
            auto: {
              name: k(4671, null)
            },
            ...snr
          };
        }
      }, Lzt.ID = "workbench.contrib.dynamicSpeechAccessibilityConfiguration", Lzt = re([C(0, Mzt)], Lzt), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "audioCues.volume",
        migrateFn: (e, t) => [["accessibility.signalOptions.volume", {
          value: e
        }], ["audioCues.volume", {
          value: void 0
        }]]
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "audioCues.debouncePositionChanges",
        migrateFn: e => [["accessibility.signalOptions.debouncePositionChanges", {
          value: e
        }], ["audioCues.debouncePositionChanges", {
          value: void 0
        }]]
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signalOptions",
        migrateFn: (e, t) => {
          const n = EAo(t, "general"),
            i = EAo(t, "errorAtPosition"),
            r = EAo(t, "warningAtPosition"),
            s = Y1_(t),
            o = X1_(t),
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
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signals.sounds.volume",
        migrateFn: e => [["accessibility.signalOptions.volume", {
          value: e
        }], ["accessibility.signals.sounds.volume", {
          value: void 0
        }]]
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signals.debouncePositionChanges",
        migrateFn: e => [["accessibility.signalOptions.debouncePositionChanges", {
          value: e
        }], ["accessibility.signals.debouncePositionChanges", {
          value: void 0
        }]]
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.voice.autoSynthesize",
        migrateFn: e => {
          let t;
          if (e === !0) t = "on";else if (e === !1) t = "off";else return [];
          return [["accessibility.voice.autoSynthesize", {
            value: t
          }]];
        }
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
        key: "accessibility.signals.chatResponsePending",
        migrateFn: (e, t) => [["accessibility.signals.progress", {
          value: e
        }], ["accessibility.signals.chatResponsePending", {
          value: void 0
        }]]
      }]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations(Of.allAccessibilitySignals.map(e => e.legacySoundSettingsKey ? {
        key: e.legacySoundSettingsKey,
        migrateFn: (t, n) => {
          const i = [],
            r = e.legacyAnnouncementSettingsKey;
          let s;
          return r && (s = n(r) ?? void 0, s !== void 0 && typeof s != "string" && (s = s ? "auto" : "off")), i.push([`${e.legacySoundSettingsKey}`, {
            value: void 0
          }]), i.push([`${e.settingsKey}`, {
            value: s !== void 0 ? {
              announcement: s,
              sound: t
            } : {
              sound: t
            }
          }]), i;
        }
      } : void 0).filter(Pl)), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations(Of.allAccessibilitySignals.filter(e => !!e.legacyAnnouncementSettingsKey && !!e.legacySoundSettingsKey).map(e => ({
        key: e.legacyAnnouncementSettingsKey,
        migrateFn: (t, n) => {
          const i = [],
            r = n(e.settingsKey)?.sound || n(e.legacySoundSettingsKey);
          return t !== void 0 && typeof t != "string" && (t = t ? "auto" : "off"), i.push([`${e.settingsKey}`, {
            value: t !== void 0 ? {
              announcement: t,
              sound: r
            } : {
              sound: r
            }
          }]), i.push([`${e.legacyAnnouncementSettingsKey}`, {
            value: void 0
          }]), i.push([`${e.legacySoundSettingsKey}`, {
            value: void 0
          }]), i;
        }
      })));
    }
  }),
  nae,
  AAo,
  RAo,
  MAo = W({
    "gotoSymbolQuickAccess.js"() {
      "use strict";

      I(), ut(), tc(), $i(), pr(), SZ(), z1_(), Sn(), we(), gn(), Lr(), ni(), Hr(), Ube(), Ky(), ii(), xzt(), Dv(), Gc(), Ese(), Ih(), dn(), npe(), eG(), nae = class extends ene {
        constructor(e, t, n, i, r, s) {
          super(i, s, {
            openSideBySideDirection: () => this.configuration.openSideBySideDirection
          }), this.editorService = e, this.editorGroupService = t, this.configurationService = n, this.outlineService = r, this.onDidActiveTextEditorControlChange = this.editorService.onDidActiveEditorChange;
        }
        get configuration() {
          const e = this.configurationService.getValue().workbench?.editor;
          return {
            openEditorPinned: !e?.enablePreviewFromQuickOpen || !e?.enablePreview,
            openSideBySideDirection: e?.openSideBySideDirection
          };
        }
        get activeTextEditorControl() {
          if (!a9t(this.editorService.activeEditorPane?.getControl())) return this.editorService.activeTextEditorControl;
        }
        gotoLocation(e, t) {
          if ((t.keyMods.alt || this.configuration.openEditorPinned && t.keyMods.ctrlCmd || t.forceSideBySide) && this.editorService.activeEditor) {
            e.restoreViewState?.();
            const n = {
              selection: t.range,
              pinned: t.keyMods.ctrlCmd || this.configuration.openEditorPinned,
              preserveFocus: t.preserveFocus
            };
            this.editorGroupService.sideGroup.openEditor(this.editorService.activeEditor, n);
          } else super.gotoLocation(e, t);
        }
        async getSymbolPicks(e, t, n, i, r) {
          return !(await Promise.race([this.waitForLanguageSymbolRegistry(e, i), $l(nae.SYMBOL_PICKS_TIMEOUT)])) || r.isCancellationRequested ? [] : this.doGetSymbolPicks(this.getDocumentSymbols(e, r), Xq(t), n, r, e);
        }
        provideWithoutTextEditor(e) {
          return this.canPickWithOutlineService() ? this.doGetOutlinePicks(e) : super.provideWithoutTextEditor(e);
        }
        canPickWithOutlineService() {
          return this.editorService.activeEditorPane ? this.outlineService.canCreateOutline(this.editorService.activeEditorPane) : !1;
        }
        doGetOutlinePicks(e) {
          const t = this.editorService.activeEditorPane;
          if (!t) return Ee.None;
          const n = new So(),
            i = new We();
          return i.add(en(() => n.dispose(!0))), e.busy = !0, this.outlineService.createOutline(t, 4, n.token).then(r => {
            if (!r) return;
            if (n.token.isCancellationRequested) {
              r.dispose();
              return;
            }
            i.add(r);
            const s = r.captureViewState();
            i.add(en(() => {
              e.selectedItems.length === 0 && s.dispose();
            }));
            const o = r.config.quickPickDataSource.getQuickPickElements(),
              a = o.map((u, h) => ({
                kind: 0,
                index: h,
                score: 0,
                label: u.label,
                description: u.description,
                ariaLabel: u.ariaLabel,
                iconClasses: u.iconClasses
              }));
            i.add(e.onDidAccept(() => {
              e.hide();
              const [u] = e.selectedItems;
              u && o[u.index] && r.reveal(o[u.index].element, {}, !1, !1);
            }));
            const c = () => {
              const u = a.filter(h => {
                if (e.value === "@") return h.score = 0, h.highlights = void 0, !0;
                const p = e.value.substring(ene.PREFIX.length).trim(),
                  g = C5t(h.label),
                  f = l6e(p, p.toLowerCase(), 0, g.text, g.text.toLowerCase(), 0, {
                    firstMatchCanBeWeak: !0,
                    boostFullMatch: !0
                  });
                return f ? (h.score = f[1], h.highlights = {
                  label: b0i(p, g) ?? void 0
                }, !0) : !1;
              });
              if (u.length === 0) {
                const h = k(4986, null);
                e.items = [{
                  label: h,
                  index: -1,
                  kind: 14
                }], e.ariaLabel = h;
              } else e.items = u;
            };
            c(), i.add(e.onDidChangeValue(c));
            const l = new on();
            i.add(l), i.add(e.onDidChangeActive(() => {
              const [u] = e.activeItems;
              u && o[u.index] ? l.value = r.preview(o[u.index].element) : l.clear();
            }));
          }).catch(r => {
            Vr(r), e.hide();
          }).finally(() => {
            e.busy = !1;
          }), i;
        }
      }, nae.SYMBOL_PICKS_TIMEOUT = 8e3, nae = re([C(0, hn), C(1, ys), C(2, qt), C(3, sl), C(4, R1t), C(5, Tse)], nae), AAo = class iZm extends vt {
        constructor() {
          super({
            id: iZm.ID,
            title: {
              ...De(4991, "Go to Symbol in Editor..."),
              mnemonicTitle: k(4987, null)
            },
            f1: !0,
            keybinding: {
              when: he.and(fL.negate(), tae.negate()),
              weight: 200,
              primary: Me.CtrlCmd | Me.Shift | ve.KeyO
            },
            menu: [{
              id: Le.MenubarGoMenu,
              group: "4_symbol_nav",
              order: 1
            }]
          });
        }
        run(t) {
          t.get(Vs).quickAccess.show(nae.PREFIX, {
            itemActivation: rG.NONE
          });
        }
      }, AAo.ID = "workbench.action.gotoSymbol", RAo = AAo, Ye(RAo), yn.as(aH.Quickaccess).registerQuickAccessProvider({
        ctor: nae,
        prefix: ene.PREFIX,
        contextKey: "inFileSymbolsPicker",
        placeholder: k(4988, null),
        helpEntries: [{
          description: k(4989, null),
          prefix: ene.PREFIX,
          commandId: RAo.ID,
          commandCenterOrder: 40
        }, {
          description: k(4990, null),
          prefix: ene.PREFIX_BY_CATEGORY
        }]
      });
    }
  }),
  iye,
  iae,
  ipe = W({
    "customEditorLabelService.js"() {
      "use strict";

      I(), Ct(), ZD(), we(), ga(), Ui(), Sn(), Mn(), nt(), di(), lc(), iye = class extends Ee {
        constructor(e, t) {
          super(), this.configurationService = e, this.workspaceContextService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.patterns = [], this.enabled = !0, this.cache = new g6c(1e3), this._templateRegexValidation = /[a-zA-Z0-9]/, this._parsedTemplateExpression = /\$\{(dirname|filename|extname|extname\((?<extnameN>[-+]?\d+)\)|dirname\((?<dirnameN>[-+]?\d+)\))\}/g, this._filenameCaptureExpression = /(?<filename>^\.*[^.]*)/, this.storeEnablementState(), this.storeCustomPatterns(), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration(iye.SETTING_ID_ENABLED)) {
              const t = this.enabled;
              this.storeEnablementState(), t !== this.enabled && this.patterns.length > 0 && this._onDidChange.fire();
            } else e.affectsConfiguration(iye.SETTING_ID_PATTERNS) && (this.cache.clear(), this.storeCustomPatterns(), this._onDidChange.fire());
          }));
        }
        storeEnablementState() {
          this.enabled = this.configurationService.getValue(iye.SETTING_ID_ENABLED);
        }
        storeCustomPatterns() {
          this.patterns = [];
          const e = this.configurationService.getValue(iye.SETTING_ID_PATTERNS);
          for (const t in e) {
            const n = e[t];
            if (!this._templateRegexValidation.test(n)) continue;
            const i = nN(t),
              r = $oe(t);
            this.patterns.push({
              pattern: t,
              template: n,
              isAbsolutePath: i,
              parsedPattern: r
            });
          }
          this.patterns.sort((t, n) => this.patternWeight(n.pattern) - this.patternWeight(t.pattern));
        }
        patternWeight(e) {
          let t = 0;
          for (const n of e.split("/")) n === "**" ? t += 1 : n === "*" ? t += 10 : n.includes("*") || n.includes("?") ? t += 50 : n !== "" && (t += 100);
          return t;
        }
        getName(e) {
          if (!this.enabled || this.patterns.length === 0) return;
          const t = e.toString(),
            n = this.cache.get(t);
          if (n !== void 0) return n ?? void 0;
          const i = this.applyPatterns(e);
          return this.cache.set(t, i ?? null), i;
        }
        applyPatterns(e) {
          const t = this.workspaceContextService.getWorkspaceFolder(e);
          let n;
          for (const i of this.patterns) {
            let r;
            if (t && !i.isAbsolutePath ? (n || (n = VO(fl(t.uri), e) ?? e.path), r = n) : r = e.path, i.parsedPattern(r)) return this.applyTemplate(i.template, e, r);
          }
        }
        applyTemplate(e, t, n) {
          let i;
          return e.replace(this._parsedTemplateExpression, (r, s, ...o) => {
            i = i ?? Zmt(t.path);
            const {
              dirnameN: a = "0",
              extnameN: c = "0"
            } = o.pop();
            if (s === "filename") {
              const {
                filename: l
              } = this._filenameCaptureExpression.exec(i.base)?.groups ?? {};
              if (l) return l;
            } else if (s === "extname") {
              const l = this.getExtnames(i.base);
              if (l) return l;
            } else if (s.startsWith("extname")) {
              const l = parseInt(c),
                u = this.getNthExtname(i.base, l);
              if (u) return u;
            } else if (s.startsWith("dirname")) {
              const l = parseInt(a),
                u = this.getNthDirname(WO(n), l);
              if (u) return u;
            }
            return r;
          });
        }
        removeLeadingDot(e) {
          let t = e;
          for (; t.startsWith(".");) t = t.slice(1);
          return t;
        }
        getNthDirname(e, t) {
          e = e.startsWith("/") ? e.slice(1) : e;
          const n = e.split("/");
          return this.getNthFragment(n, t);
        }
        getExtnames(e) {
          return this.removeLeadingDot(e).split(".").slice(1).join(".");
        }
        getNthExtname(e, t) {
          const n = this.removeLeadingDot(e).split(".");
          return n.shift(), this.getNthFragment(n, t);
        }
        getNthFragment(e, t) {
          const n = e.length;
          let i;
          t < 0 ? i = Math.abs(t) - 1 : i = n - t - 1;
          const r = e[i];
          if (!(r === void 0 || r === "")) return r;
        }
      }, iye.SETTING_ID_PATTERNS = "workbench.editor.customLabels.patterns", iye.SETTING_ID_ENABLED = "workbench.editor.customLabels.enabled", iye = re([C(0, qt), C(1, ei)], iye), iae = vn("ICustomEditorLabelService"), un(iae, iye, 1);
    }
  }),
  DAo,
  Z1_ = W({
    "anythingQuickAccessConfig.js"() {
      "use strict";

      I(), DAo = {
        HIGH_SCORING_THRESHOLD: 100,
        HIGH_SCORING_CAP_ITEMS: 6
      };
    }
  }),
  WRh = {};