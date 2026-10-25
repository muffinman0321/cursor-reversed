var $pl,
  PCf,
  GPe,
  MCf,
  Hpl,
  uAi,
  _Kt = L({
    "quickaccess.js"() {
      "use strict";

      E(), Lt(), Vi(), nu(), Gu(), Ve(), A0(), Nd(), $o(), $pl = "inQuickOpen", PCf = new pn($pl, !1, D(4016, null)), GPe = ft.has($pl), MCf = "inFilesPicker", Hpl = ft.and(GPe, ft.has(MCf)), uAi = class extends at {
        constructor(t, e) {
          super(), this.editorService = t, this.editorGroupsService = e, this._editorViewState = void 0, this.openedTransientEditors = new Set();
        }
        set() {
          if (this._editorViewState) return;
          const t = this.editorService.activeEditorPane;
          t && (this._editorViewState = {
            group: t.group,
            editor: t.input,
            state: P_1(t.getControl())?.saveViewState() ?? void 0
          });
        }
        async openTransientEditor(t, e) {
          t.options = {
            ...t.options,
            transient: !0
          };
          const n = await this.editorService.openEditor(t, e);
          return n?.input && n.input !== this._editorViewState?.editor && n.group.isTransient(n.input) && this.openedTransientEditors.add(n.input), n;
        }
        async restore() {
          if (this._editorViewState) {
            for (const t of this.openedTransientEditors) if (!t.isDirty()) for (const e of this.editorGroupsService.groups) e.isTransient(t) && (await e.closeEditor(t, {
              preserveFocus: !0
            }));
            await this._editorViewState.group.openEditor(this._editorViewState.editor, {
              viewState: this._editorViewState.state,
              preserveFocus: !0
            }), this.reset();
          }
        }
        reset() {
          this._editorViewState = void 0, this.openedTransientEditors.clear();
        }
        dispose() {
          super.dispose(), this.reset();
        }
      }, uAi = Ae([F(0, mr), F(1, wa)], uAi);
    }
  }),
  Wpl,
  DCf = L({
    "editorNavigationQuickAccess.js"() {
      "use strict";

      E(), Nse(), Ve(), A0(), Jw(), doe(), jl(), gD(), Wpl = class {
        constructor(t) {
          this.options = t, this.rangeHighlightDecorationId = void 0;
        }
        provide(t, e, n) {
          const i = new Pt();
          t.canAcceptInBackground = !!this.options?.canAcceptInBackground, t.matchOnLabel = t.matchOnDescription = t.matchOnDetail = t.sortByLabel = !1;
          const r = i.add(new ei());
          return r.value = this.doProvide(t, e, n), i.add(this.onDidActiveTextEditorControlChange(() => {
            r.value = void 0, r.value = this.doProvide(t, e);
          })), i;
        }
        doProvide(t, e, n) {
          const i = new Pt(),
            r = this.activeTextEditorControl;
          if (r && this.canProvideWithTextEditor(r)) {
            const s = {
                editor: r
              },
              o = hO(r);
            if (o) {
              let a = r.saveViewState() ?? void 0;
              i.add(o.onDidChangeCursorPosition(() => {
                a = r.saveViewState() ?? void 0;
              })), s.restoreViewState = () => {
                a && r === this.activeTextEditorControl && r.restoreViewState(a);
              }, i.add(aZ(e.onCancellationRequested)(() => s.restoreViewState?.()));
            }
            i.add(On(() => this.clearDecorations(r))), i.add(this.provideWithTextEditor(s, t, e, n));
          } else i.add(this.provideWithoutTextEditor(t, e));
          return i;
        }
        canProvideWithTextEditor(t) {
          return !0;
        }
        gotoLocation({
          editor: t
        }, e) {
          t.setSelection(e.range, "code.jump"), t.revealRangeInCenter(e.range, 0), e.preserveFocus || t.focus();
          const n = t.getModel();
          n && "getLineContent" in n && nhe(`${n.getLineContent(e.range.startLineNumber)}`);
        }
        getModel(t) {
          return Gj(t) ? t.getModel()?.modified : t.getModel();
        }
        addDecorations(t, e) {
          t.changeDecorations(n => {
            const i = [];
            this.rangeHighlightDecorationId && (i.push(this.rangeHighlightDecorationId.overviewRulerDecorationId), i.push(this.rangeHighlightDecorationId.rangeHighlightId), this.rangeHighlightDecorationId = void 0);
            const r = [{
                range: e,
                options: {
                  description: "quick-access-range-highlight",
                  className: "rangeHighlight",
                  isWholeLine: !0
                }
              }, {
                range: e,
                options: {
                  description: "quick-access-range-highlight-overview",
                  overviewRuler: {
                    color: jI(AYo),
                    position: aO.Full
                  }
                }
              }],
              [s, o] = n.deltaDecorations(i, r);
            this.rangeHighlightDecorationId = {
              rangeHighlightId: s,
              overviewRulerDecorationId: o
            };
          });
        }
        clearDecorations(t) {
          const e = this.rangeHighlightDecorationId;
          e && (t.changeDecorations(n => {
            n.deltaDecorations([e.overviewRulerDecorationId, e.rangeHighlightId], []);
          }), this.rangeHighlightDecorationId = void 0);
        }
      };
    }
  }),
  Vpe,
  jcs,
  $cs,
  vXk = L({
    "gotoSymbolQuickAccess.js"() {
      "use strict";

      E(), Xn(), fo(), vs(), na(), vJ(), Ve(), Da(), Js(), Ey(), Jve(), DCf(), Lt(), Bf(), p4(), Vpe = class extends Wpl {
        constructor(t, e, n = Object.create(null)) {
          super(n), this._languageFeaturesService = t, this._outlineModelService = e, this.options = n, this.options.canAcceptInBackground = !0;
        }
        provideWithoutTextEditor(t) {
          return this.provideLabelPick(t, D(1481, null)), at.None;
        }
        provideWithTextEditor(t, e, n, i) {
          const r = t.editor,
            s = this.getModel(r);
          return s ? this._languageFeaturesService.documentSymbolProvider.has(s) ? this.doProvideWithEditorSymbols(t, s, e, n, i) : this.doProvideWithoutEditorSymbols(t, s, e, n) : at.None;
        }
        doProvideWithoutEditorSymbols(t, e, n, i) {
          const r = new Pt();
          return this.provideLabelPick(n, D(1482, null)), (async () => !(await this.waitForLanguageSymbolRegistry(e, r)) || i.isCancellationRequested || r.add(this.doProvideWithEditorSymbols(t, e, n, i)))(), r;
        }
        provideLabelPick(t, e) {
          t.items = [{
            label: e,
            index: 0,
            kind: 14
          }], t.ariaLabel = e;
        }
        async waitForLanguageSymbolRegistry(t, e) {
          if (this._languageFeaturesService.documentSymbolProvider.has(t)) return !0;
          const n = new df(),
            i = e.add(this._languageFeaturesService.documentSymbolProvider.onDidChange(() => {
              this._languageFeaturesService.documentSymbolProvider.has(t) && (i.dispose(), n.complete(!0));
            }));
          return e.add(On(() => n.complete(!1))), n.p;
        }
        doProvideWithEditorSymbols(t, e, n, i, r) {
          const s = t.editor,
            o = new Pt();
          o.add(n.onDidAccept(u => {
            const [d] = n.selectedItems;
            d && d.range && (this.gotoLocation(t, {
              range: d.range.selection,
              keyMods: n.keyMods,
              preserveFocus: u.inBackground
            }), r?.handleAccept?.(d, u.inBackground), u.inBackground || n.hide());
          })), o.add(n.onDidTriggerItemButton(({
            item: u
          }) => {
            u && u.range && (this.gotoLocation(t, {
              range: u.range.selection,
              keyMods: n.keyMods,
              forceSideBySide: !0
            }), n.hide());
          }));
          const a = this.getDocumentSymbols(e, i),
            l = o.add(new ei()),
            c = async u => {
              l?.value?.cancel(), n.busy = !1, l.value = new Al(), n.busy = !0;
              try {
                const d = qB(n.value.substr(Vpe.PREFIX.length).trim()),
                  h = await this.doGetSymbolPicks(a, d, void 0, l.value.token, e);
                if (i.isCancellationRequested) return;
                if (h.length > 0) {
                  if (n.items = h, u && d.original.length === 0) {
                    const p = rAe(h, f => !!(f.type !== "separator" && f.range && zt.containsPosition(f.range.decoration, u)));
                    p && (n.activeItems = [p]);
                  }
                } else d.original.length > 0 ? this.provideLabelPick(n, D(1483, null)) : this.provideLabelPick(n, D(1484, null));
              } finally {
                i.isCancellationRequested || (n.busy = !1);
              }
            };
          return o.add(n.onDidChangeValue(() => c(void 0))), c(s.getSelection()?.getPosition()), o.add(n.onDidChangeActive(() => {
            const [u] = n.activeItems;
            u && u.range && (s.revealRangeInCenter(u.range.selection, 0), this.addDecorations(s, u.range.decoration));
          })), o;
        }
        async doGetSymbolPicks(t, e, n, i, r) {
          const s = await t;
          if (i.isCancellationRequested) return [];
          const o = e.original.indexOf(Vpe.SCOPE_PREFIX) === 0,
            a = o ? 1 : 0;
          let l, c;
          e.values && e.values.length > 1 ? (l = rss(e.values[0]), c = rss(e.values.slice(1))) : l = e;
          let u;
          const d = this.options?.openSideBySideDirection?.();
          d && (u = [{
            iconClass: d === "right" ? ni.asClassName(yt.splitHorizontal) : ni.asClassName(yt.splitVertical),
            tooltip: D(d === "right" ? 1485 : 1486, null)
          }]);
          const h = [];
          for (let _ = 0; _ < s.length; _++) {
            const b = s[_],
              y = Yet(b.name),
              S = `$(${hHe.toIcon(b.kind).id}) ${y}`,
              k = S.length - y.length;
            let w = b.containerName;
            n?.extraContainerLabel && (w ? w = `${n.extraContainerLabel} \u2022 ${w}` : w = n.extraContainerLabel);
            let T, I, A, P;
            if (e.original.length > a) {
              let N = !1;
              if (l !== e && ([T, I] = tAn(S, {
                ...e,
                values: void 0
              }, a, k), typeof T == "number" && (N = !0)), typeof T != "number" && ([T, I] = tAn(S, l, a, k), typeof T != "number")) continue;
              if (!N && c) {
                if (w && c.original.length > 0 && ([A, P] = tAn(w, c)), typeof A != "number") continue;
                typeof T == "number" && (T += A);
              }
            }
            const M = b.tags && b.tags.indexOf(1) >= 0;
            h.push({
              index: _,
              kind: b.kind,
              score: T,
              label: S,
              ariaLabel: Gnh(b.name, b.kind),
              description: w,
              highlights: M ? void 0 : {
                label: I,
                description: P
              },
              range: {
                selection: zt.collapseToStart(b.selectionRange),
                decoration: b.range
              },
              uri: r.uri,
              symbolName: y,
              strikethrough: M,
              buttons: u
            });
          }
          const p = h.sort((_, b) => o ? this.compareByKindAndScore(_, b) : this.compareByScore(_, b));
          let f = [];
          if (o) {
            let _ = function () {
              y && typeof b == "number" && S > 0 && (y.label = gY($cs[b] || jcs, S));
            };
            var g = _;
            let b,
              y,
              S = 0;
            for (const k of p) b !== k.kind ? (_(), b = k.kind, S = 1, y = {
              type: "separator"
            }, f.push(y)) : S++, f.push(k);
            _();
          } else p.length > 0 && (f = [{
            label: D(1487, null, h.length),
            type: "separator"
          }, ...p]);
          return f;
        }
        compareByScore(t, e) {
          if (typeof t.score != "number" && typeof e.score == "number") return 1;
          if (typeof t.score == "number" && typeof e.score != "number") return -1;
          if (typeof t.score == "number" && typeof e.score == "number") {
            if (t.score > e.score) return -1;
            if (t.score < e.score) return 1;
          }
          return t.index < e.index ? -1 : t.index > e.index ? 1 : 0;
        }
        compareByKindAndScore(t, e) {
          const n = $cs[t.kind] || jcs,
            i = $cs[e.kind] || jcs,
            r = n.localeCompare(i);
          return r === 0 ? this.compareByScore(t, e) : r;
        }
        async getDocumentSymbols(t, e) {
          const n = await this._outlineModelService.getOrCreate(t, e);
          return e.isCancellationRequested ? [] : n.asListOfDocumentSymbols();
        }
      }, Vpe.PREFIX = "@", Vpe.SCOPE_PREFIX = ":", Vpe.PREFIX_BY_CATEGORY = `${Vpe.PREFIX}${Vpe.SCOPE_PREFIX}`, Vpe = Ae([F(0, Dd), F(1, P0e)], Vpe), jcs = D(1488, null), $cs = {
        5: D(1489, null),
        11: D(1490, null),
        8: D(1491, null),
        12: D(1492, null),
        4: D(1493, null),
        22: D(1494, null),
        23: D(1495, null),
        24: D(1496, null),
        10: D(1497, null),
        2: D(1498, null),
        3: D(1499, null),
        25: D(1500, null),
        1: D(1501, null),
        6: D(1502, null),
        9: D(1503, null),
        21: D(1504, null),
        14: D(1505, null),
        0: D(1506, null),
        17: D(1507, null),
        15: D(1508, null),
        16: D(1509, null),
        18: D(1510, null),
        19: D(1511, null),
        7: D(1512, null),
        13: D(1513, null)
      };
    }
  }),
  dAi,
  Hcs = L({
    "outline.js"() {
      "use strict";

      E(), kt(), dAi = Qn("IOutlineService");
    }
  }),
  hAi,
  Kpe,
  Wcs,
  Gpl,
  qpl,
  uU,
  NCf,
  pAi,
  ARn,
  bKt,
  yKt,
  RRn,
  r5 = L({
    "configuration.js"() {
      "use strict";

      E(), Lt(), Jf(), To(), wr(), ur(), Ve(), qt(), If(), Ri(), sp(), Xn(), s2(), hAi = Object.freeze({
        id: "application",
        order: 100,
        title: D(4270, null),
        type: "object"
      }), Kpe = Object.freeze({
        id: "workbench",
        order: 7,
        title: D(4271, null),
        type: "object"
      }), Wcs = Object.freeze({
        id: "security",
        scope: 1,
        title: D(4272, null),
        type: "object",
        order: 7
      }), Gpl = Object.freeze({
        id: "problems",
        title: D(4273, null),
        type: "object",
        order: 101
      }), qpl = Object.freeze({
        id: "window",
        order: 8,
        title: D(4274, null),
        type: "object"
      }), uU = {
        ConfigurationMigration: "base.contributions.configuration.migration"
      }, NCf = class {
        constructor() {
          this.migrations = [], this._onDidRegisterConfigurationMigrations = new Ze(), this.onDidRegisterConfigurationMigration = this._onDidRegisterConfigurationMigrations.event;
        }
        registerConfigurationMigrations(t) {
          this.migrations.push(...t);
        }
      }, pAi = new NCf(), Ui.add(uU.ConfigurationMigration, pAi), ARn = class extends at {
        constructor(t, e) {
          super(), this.configurationService = t, this.workspaceService = e, this._register(this.workspaceService.onDidChangeWorkspaceFolders(async n => {
            for (const i of n.added) await this.migrateConfigurationsForFolder(i, pAi.migrations);
          })), this.migrateConfigurations(pAi.migrations), this._register(pAi.onDidRegisterConfigurationMigration(n => this.migrateConfigurations(n)));
        }
        async migrateConfigurations(t) {
          await this.migrateConfigurationsForFolder(void 0, t);
          for (const e of this.workspaceService.getWorkspace().folders) await this.migrateConfigurationsForFolder(e, t);
        }
        async migrateConfigurationsForFolder(t, e) {
          await Promise.all([e.map(n => this.migrateConfigurationsForFolderAndOverride(n, t?.uri))]);
        }
        async migrateConfigurationsForFolderAndOverride(t, e) {
          const n = this.configurationService.inspect(t.key, {
              resource: e
            }),
            i = this.workspaceService.getWorkbenchState() === 3 ? [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5], ["workspaceFolder", 6]] : [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5]];
          for (const [r, s] of i) {
            const o = n[r];
            if (!o) continue;
            const a = [];
            if (o.value !== void 0) {
              const l = await this.runMigration(t, r, o.value, e, void 0);
              for (const c of l ?? []) a.push([c, []]);
            }
            for (const {
              identifiers: l,
              value: c
            } of o.overrides ?? []) if (c !== void 0) {
              const u = await this.runMigration(t, r, c, e, l);
              for (const d of u ?? []) a.push([d, l]);
            }
            a.length && (await Promise.allSettled(a.map(async ([[l, c], u]) => this.configurationService.updateValue(l, c.value, {
              resource: e,
              overrideIdentifiers: u
            }, s))));
          }
        }
        async runMigration(t, e, n, i, r) {
          const s = a => {
              const c = this.configurationService.inspect(a, {
                resource: i
              })[e];
              if (c) return r ? c.overrides?.find(({
                identifiers: u
              }) => Jh(u, r))?.value : c.value;
            },
            o = await t.migrateFn(n, s);
          return Array.isArray(o) ? o : [[t.key, o]];
        }
      }, ARn.ID = "workbench.contrib.configurationMigration", ARn = Ae([F(0, fi), F(1, kr)], ARn), bKt = class extends at {
        constructor(t) {
          super(), this.remoteAgentService = t, this._ready = new df(), this.ready = this._ready.p, this.create();
        }
        async create() {
          try {
            await this.doCreate();
          } finally {
            this._ready.complete();
          }
        }
        async doCreate() {
          if (!La && (await this.remoteAgentService.getEnvironment())?.os !== Ju.Windows) return;
          Ui.as(_p.Configuration).registerConfiguration({
            ...Wcs,
            properties: {
              "security.allowedUNCHosts": {
                type: "array",
                items: {
                  type: "string",
                  pattern: "^[^\\\\]+$",
                  patternErrorMessage: D(4275, null)
                },
                default: [],
                markdownDescription: D(4276, null),
                scope: 3
              },
              "security.restrictUNCAccess": {
                type: "boolean",
                default: !0,
                markdownDescription: D(4277, null),
                scope: 3
              }
            }
          });
        }
      }, bKt.ID = "workbench.contrib.dynamicWorkbenchSecurityConfiguration", bKt = Ae([F(0, Fh)], bKt), yKt = "window.newWindowProfile", RRn = class extends at {
        constructor(t, e) {
          super(), this.userDataProfilesService = t, this.configurationService = e, this.registerNewWindowProfileConfiguration(), this._register(this.userDataProfilesService.onDidChangeProfiles(n => this.registerNewWindowProfileConfiguration())), this.setNewWindowProfile(), this.checkAndResetNewWindowProfileConfig(), this._register(e.onDidChangeConfiguration(n => {
            n.source !== 7 && n.affectsConfiguration(yKt) && this.setNewWindowProfile();
          })), this._register(this.userDataProfilesService.onDidChangeProfiles(() => this.checkAndResetNewWindowProfileConfig()));
        }
        registerNewWindowProfileConfiguration() {
          const t = Ui.as(_p.Configuration),
            e = {
              ...qpl,
              properties: {
                [yKt]: {
                  type: ["string", "null"],
                  default: null,
                  enum: [...this.userDataProfilesService.profiles.map(n => n.name), null],
                  enumItemLabels: [...this.userDataProfilesService.profiles.map(n => ""), D(4278, null)],
                  description: D(4279, null),
                  scope: 1
                }
              }
            };
          this.configurationNode ? t.updateConfigurations({
            add: [e],
            remove: [this.configurationNode]
          }) : t.registerConfiguration(e), this.configurationNode = e;
        }
        setNewWindowProfile() {
          const t = this.configurationService.getValue(yKt);
          this.newWindowProfile = t ? this.userDataProfilesService.profiles.find(e => e.name === t) : void 0;
        }
        checkAndResetNewWindowProfileConfig() {
          const t = this.configurationService.getValue(yKt);
          if (!t) return;
          const e = this.newWindowProfile ? this.userDataProfilesService.profiles.find(n => n.id === this.newWindowProfile.id) : void 0;
          t !== e?.name && this.configurationService.updateValue(yKt, e?.name);
        }
      }, RRn.ID = "workbench.contrib.dynamicWindowConfiguration", RRn = Ae([F(0, dP), F(1, fi)], RRn);
    }
  }),
  PRn,
  LCf,
  OCf,
  _Xk,
  MRn,
  zpl,
  Vpl,
  Kpl,
  DRn = L({
    "speechService.js"() {
      "use strict";

      E(), Lt(), Vi(), kt(), Ri(), PRn = Qn("speechService"), LCf = new pn("hasSpeechProvider", !1, {
        type: "boolean",
        description: D(9728, null)
      }), OCf = new pn("speechToTextInProgress", !1, {
        type: "boolean",
        description: D(9729, null)
      }), _Xk = new pn("textToSpeechInProgress", !1, {
        type: "boolean",
        description: D(9730, null)
      }), MRn = (t => (t[t.Started = 1] = "Started", t[t.Recognizing = 2] = "Recognizing", t[t.Recognized = 3] = "Recognized", t[t.Stopped = 4] = "Stopped", t[t.Error = 5] = "Error", t))(MRn || {}), zpl = (t => (t[t.Started = 1] = "Started", t[t.Stopped = 2] = "Stopped", t[t.Error = 3] = "Error", t))(zpl || {}), Vpl = (t => (t[t.Recognized = 1] = "Recognized", t[t.Stopped = 2] = "Stopped", t[t.Canceled = 3] = "Canceled", t))(Vpl || {}), Kpl = {
        "da-DK": {
          name: D(9731, null)
        },
        "de-DE": {
          name: D(9732, null)
        },
        "en-AU": {
          name: D(9733, null)
        },
        "en-CA": {
          name: D(9734, null)
        },
        "en-GB": {
          name: D(9735, null)
        },
        "en-IE": {
          name: D(9736, null)
        },
        "en-IN": {
          name: D(9737, null)
        },
        "en-NZ": {
          name: D(9738, null)
        },
        "en-US": {
          name: D(9739, null)
        },
        "es-ES": {
          name: D(9740, null)
        },
        "es-MX": {
          name: D(9741, null)
        },
        "fr-CA": {
          name: D(9742, null)
        },
        "fr-FR": {
          name: D(9743, null)
        },
        "hi-IN": {
          name: D(9744, null)
        },
        "it-IT": {
          name: D(9745, null)
        },
        "ja-JP": {
          name: D(9746, null)
        },
        "ko-KR": {
          name: D(9747, null)
        },
        "nl-NL": {
          name: D(9748, null)
        },
        "pt-PT": {
          name: D(9749, null)
        },
        "pt-BR": {
          name: D(9750, null)
        },
        "ru-RU": {
          name: D(9751, null)
        },
        "sv-SE": {
          name: D(9752, null)
        },
        "tr-TR": {
          name: D(9753, null)
        },
        "zh-CN": {
          name: D(9754, null)
        },
        "zh-HK": {
          name: D(9755, null)
        },
        "zh-TW": {
          name: D(9756, null)
        }
      };
    }
  });
function bXk() {
  const t = Ui.as(_p.Configuration);
  t.registerConfiguration(BCf), t.registerConfiguration({
    ...Kpe,
    properties: {
      "accessibility.dimUnfocused.enabled": {
        description: D(4662, null),
        type: "boolean",
        default: !1,
        tags: ["accessibility"],
        scope: 1
      },
      "accessibility.dimUnfocused.opacity": {
        markdownDescription: D(4663, null, "`#accessibility.dimUnfocused.enabled#`"),
        type: "number",
        minimum: .2,
        maximum: 1,
        default: .75,
        tags: ["accessibility"],
        scope: 1
      },
      "accessibility.hideAccessibleView": {
        description: D(4664, null),
        type: "boolean",
        default: !1,
        tags: ["accessibility"]
      }
    }
  });
}
function Ypl(t, e) {
  return t(`accessibility.signalOptions.experimental.delays.${e}`) || t("accessibility.signalOptions")?.["experimental.delays"]?.[`${e}`] || t("accessibility.signalOptions")?.delays?.[`${e}`];
}
function yXk(t) {
  return t("accessibility.signalOptions.volume") || t("accessibility.signalOptions")?.volume || t("accessibility.signals.sounds.volume") || t("audioCues.volume");
}
function SXk(t) {
  return t("accessibility.signalOptions.debouncePositionChanges") || t("accessibility.signalOptions")?.debouncePositionChanges || t("accessibility.signals.debouncePositionChanges") || t("audioCues.debouncePositionChanges");
}