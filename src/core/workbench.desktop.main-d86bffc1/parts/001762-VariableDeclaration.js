var fAo,
  LRh,
  eae,
  vAo,
  _Ao,
  Izt,
  aEe = W({
    "quickaccess.js"() {
      "use strict";

      I(), ut(), dn(), ao(), tc(), we(), Dv(), Gc(), $i(), fAo = "inQuickOpen", LRh = new Mt(fAo, !1, k(4016, null)), eae = he.has(fAo), vAo = "inFilesPicker", _Ao = he.and(eae, he.has(vAo)), Izt = class extends Ee {
        constructor(e, t) {
          super(), this.editorService = e, this.editorGroupsService = t, this._editorViewState = void 0, this.openedTransientEditors = new Set();
        }
        set() {
          if (this._editorViewState) return;
          const e = this.editorService.activeEditorPane;
          e && (this._editorViewState = {
            group: e.group,
            editor: e.input,
            state: OKg(e.getControl())?.saveViewState() ?? void 0
          });
        }
        async openTransientEditor(e, t) {
          e.options = {
            ...e.options,
            transient: !0
          };
          const n = await this.editorService.openEditor(e, t);
          return n?.input && n.input !== this._editorViewState?.editor && n.group.isTransient(n.input) && this.openedTransientEditors.add(n.input), n;
        }
        async restore() {
          if (this._editorViewState) {
            for (const e of this.openedTransientEditors) if (!e.isDirty()) for (const t of this.editorGroupsService.groups) t.isTransient(e) && (await t.closeEditor(e, {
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
      }, Izt = re([C(0, hn), C(1, ys)], Izt);
    }
  }),
  bAo,
  NRh = W({
    "editorNavigationQuickAccess.js"() {
      "use strict";

      I(), r$(), we(), Dv(), Ab(), RV(), us(), gS(), bAo = class {
        constructor(e) {
          this.options = e, this.rangeHighlightDecorationId = void 0;
        }
        provide(e, t, n) {
          const i = new We();
          e.canAcceptInBackground = !!this.options?.canAcceptInBackground, e.matchOnLabel = e.matchOnDescription = e.matchOnDetail = e.sortByLabel = !1;
          const r = i.add(new on());
          return r.value = this.doProvide(e, t, n), i.add(this.onDidActiveTextEditorControlChange(() => {
            r.value = void 0, r.value = this.doProvide(e, t);
          })), i;
        }
        doProvide(e, t, n) {
          const i = new We(),
            r = this.activeTextEditorControl;
          if (r && this.canProvideWithTextEditor(r)) {
            const s = {
                editor: r
              },
              o = iF(r);
            if (o) {
              let a = r.saveViewState() ?? void 0;
              i.add(o.onDidChangeCursorPosition(() => {
                a = r.saveViewState() ?? void 0;
              })), s.restoreViewState = () => {
                a && r === this.activeTextEditorControl && r.restoreViewState(a);
              }, i.add(f6(t.onCancellationRequested)(() => s.restoreViewState?.()));
            }
            i.add(en(() => this.clearDecorations(r))), i.add(this.provideWithTextEditor(s, e, t, n));
          } else i.add(this.provideWithoutTextEditor(e, t));
          return i;
        }
        canProvideWithTextEditor(e) {
          return !0;
        }
        gotoLocation({
          editor: e
        }, t) {
          e.setSelection(t.range, "code.jump"), e.revealRangeInCenter(t.range, 0), t.preserveFocus || e.focus();
          const n = e.getModel();
          n && "getLineContent" in n && _x(`${n.getLineContent(t.range.startLineNumber)}`);
        }
        getModel(e) {
          return XP(e) ? e.getModel()?.modified : e.getModel();
        }
        addDecorations(e, t) {
          e.changeDecorations(n => {
            const i = [];
            this.rangeHighlightDecorationId && (i.push(this.rangeHighlightDecorationId.overviewRulerDecorationId), i.push(this.rangeHighlightDecorationId.rangeHighlightId), this.rangeHighlightDecorationId = void 0);
            const r = [{
                range: t,
                options: {
                  description: "quick-access-range-highlight",
                  className: "rangeHighlight",
                  isWholeLine: !0
                }
              }, {
                range: t,
                options: {
                  description: "quick-access-range-highlight-overview",
                  overviewRuler: {
                    color: jS(Qos),
                    position: ME.Full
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
        clearDecorations(e) {
          const t = this.rangeHighlightDecorationId;
          t && (e.changeDecorations(n => {
            n.deltaDecorations([t.overviewRulerDecorationId, t.rangeHighlightId], []);
          }), this.rangeHighlightDecorationId = void 0);
        }
      };
    }
  }),
  ene,
  tnr,
  nnr,
  z1_ = W({
    "gotoSymbolQuickAccess.js"() {
      "use strict";

      I(), gn(), Lr(), Si(), Ar(), Ube(), we(), Ls(), rr(), Vp(), Ese(), NRh(), ut(), Ih(), HT(), ene = class extends bAo {
        constructor(e, t, n = Object.create(null)) {
          super(n), this._languageFeaturesService = e, this._outlineModelService = t, this.options = n, this.options.canAcceptInBackground = !0;
        }
        provideWithoutTextEditor(e) {
          return this.provideLabelPick(e, k(1481, null)), Ee.None;
        }
        provideWithTextEditor(e, t, n, i) {
          const r = e.editor,
            s = this.getModel(r);
          return s ? this._languageFeaturesService.documentSymbolProvider.has(s) ? this.doProvideWithEditorSymbols(e, s, t, n, i) : this.doProvideWithoutEditorSymbols(e, s, t, n) : Ee.None;
        }
        doProvideWithoutEditorSymbols(e, t, n, i) {
          const r = new We();
          return this.provideLabelPick(n, k(1482, null)), (async () => !(await this.waitForLanguageSymbolRegistry(t, r)) || i.isCancellationRequested || r.add(this.doProvideWithEditorSymbols(e, t, n, i)))(), r;
        }
        provideLabelPick(e, t) {
          e.items = [{
            label: t,
            index: 0,
            kind: 14
          }], e.ariaLabel = t;
        }
        async waitForLanguageSymbolRegistry(e, t) {
          if (this._languageFeaturesService.documentSymbolProvider.has(e)) return !0;
          const n = new $p(),
            i = t.add(this._languageFeaturesService.documentSymbolProvider.onDidChange(() => {
              this._languageFeaturesService.documentSymbolProvider.has(e) && (i.dispose(), n.complete(!0));
            }));
          return t.add(en(() => n.complete(!1))), n.p;
        }
        doProvideWithEditorSymbols(e, t, n, i, r) {
          const s = e.editor,
            o = new We();
          o.add(n.onDidAccept(u => {
            const [h] = n.selectedItems;
            h && h.range && (this.gotoLocation(e, {
              range: h.range.selection,
              keyMods: n.keyMods,
              preserveFocus: u.inBackground
            }), r?.handleAccept?.(h, u.inBackground), u.inBackground || n.hide());
          })), o.add(n.onDidTriggerItemButton(({
            item: u
          }) => {
            u && u.range && (this.gotoLocation(e, {
              range: u.range.selection,
              keyMods: n.keyMods,
              forceSideBySide: !0
            }), n.hide());
          }));
          const a = this.getDocumentSymbols(t, i),
            c = o.add(new on()),
            l = async u => {
              c?.value?.cancel(), n.busy = !1, c.value = new So(), n.busy = !0;
              try {
                const h = Xq(n.value.substr(ene.PREFIX.length).trim()),
                  p = await this.doGetSymbolPicks(a, h, void 0, c.value.token, t);
                if (i.isCancellationRequested) return;
                if (p.length > 0) {
                  if (n.items = p, u && h.original.length === 0) {
                    const g = Ure(p, f => !!(f.type !== "separator" && f.range && _t.containsPosition(f.range.decoration, u)));
                    g && (n.activeItems = [g]);
                  }
                } else h.original.length > 0 ? this.provideLabelPick(n, k(1483, null)) : this.provideLabelPick(n, k(1484, null));
              } finally {
                i.isCancellationRequested || (n.busy = !1);
              }
            };
          return o.add(n.onDidChangeValue(() => l(void 0))), l(s.getSelection()?.getPosition()), o.add(n.onDidChangeActive(() => {
            const [u] = n.activeItems;
            u && u.range && (s.revealRangeInCenter(u.range.selection, 0), this.addDecorations(s, u.range.decoration));
          })), o;
        }
        async doGetSymbolPicks(e, t, n, i, r) {
          const s = await e;
          if (i.isCancellationRequested) return [];
          const o = t.original.indexOf(ene.SCOPE_PREFIX) === 0,
            a = o ? 1 : 0;
          let c, l;
          t.values && t.values.length > 1 ? (c = YZi(t.values[0]), l = YZi(t.values.slice(1))) : c = t;
          let u;
          const h = this.options?.openSideBySideDirection?.();
          h && (u = [{
            iconClass: h === "right" ? Ft.asClassName(Oe.splitHorizontal) : Ft.asClassName(Oe.splitVertical),
            tooltip: k(h === "right" ? 1485 : 1486, null)
          }]);
          const p = [];
          for (let b = 0; b < s.length; b++) {
            const y = s[b],
              w = Q5e(y.name),
              E = `$(${XCe.toIcon(y.kind).id}) ${w}`,
              x = E.length - w.length;
            let A = y.containerName;
            n?.extraContainerLabel && (A ? A = `${n.extraContainerLabel} \u2022 ${A}` : A = n.extraContainerLabel);
            let M, D, L, O;
            if (t.original.length > a) {
              let H = !1;
              if (c !== t && ([M, D] = dqt(E, {
                ...t,
                values: void 0
              }, a, x), typeof M == "number" && (H = !0)), typeof M != "number" && ([M, D] = dqt(E, c, a, x), typeof M != "number")) continue;
              if (!H && l) {
                if (A && l.original.length > 0 && ([L, O] = dqt(A, l)), typeof L != "number") continue;
                typeof M == "number" && (M += L);
              }
            }
            const F = y.tags && y.tags.indexOf(1) >= 0;
            p.push({
              index: b,
              kind: y.kind,
              score: M,
              label: E,
              ariaLabel: Dzc(y.name, y.kind),
              description: A,
              highlights: F ? void 0 : {
                label: D,
                description: O
              },
              range: {
                selection: _t.collapseToStart(y.selectionRange),
                decoration: y.range
              },
              uri: r.uri,
              symbolName: w,
              strikethrough: F,
              buttons: u
            });
          }
          const g = p.sort((b, y) => o ? this.compareByKindAndScore(b, y) : this.compareByScore(b, y));
          let f = [];
          if (o) {
            let b = function () {
              w && typeof y == "number" && E > 0 && (w.label = GO(nnr[y] || tnr, E));
            };
            var v = b;
            let y,
              w,
              E = 0;
            for (const x of g) y !== x.kind ? (b(), y = x.kind, E = 1, w = {
              type: "separator"
            }, f.push(w)) : E++, f.push(x);
            b();
          } else g.length > 0 && (f = [{
            label: k(1487, null, p.length),
            type: "separator"
          }, ...g]);
          return f;
        }
        compareByScore(e, t) {
          if (typeof e.score != "number" && typeof t.score == "number") return 1;
          if (typeof e.score == "number" && typeof t.score != "number") return -1;
          if (typeof e.score == "number" && typeof t.score == "number") {
            if (e.score > t.score) return -1;
            if (e.score < t.score) return 1;
          }
          return e.index < t.index ? -1 : e.index > t.index ? 1 : 0;
        }
        compareByKindAndScore(e, t) {
          const n = nnr[e.kind] || tnr,
            i = nnr[t.kind] || tnr,
            r = n.localeCompare(i);
          return r === 0 ? this.compareByScore(e, t) : r;
        }
        async getDocumentSymbols(e, t) {
          const n = await this._outlineModelService.getOrCreate(e, t);
          return t.isCancellationRequested ? [] : n.asListOfDocumentSymbols();
        }
      }, ene.PREFIX = "@", ene.SCOPE_PREFIX = ":", ene.PREFIX_BY_CATEGORY = `${ene.PREFIX}${ene.SCOPE_PREFIX}`, ene = re([C(0, sl), C(1, Tse)], ene), tnr = k(1488, null), nnr = {
        5: k(1489, null),
        11: k(1490, null),
        8: k(1491, null),
        12: k(1492, null),
        4: k(1493, null),
        22: k(1494, null),
        23: k(1495, null),
        24: k(1496, null),
        10: k(1497, null),
        2: k(1498, null),
        3: k(1499, null),
        25: k(1500, null),
        1: k(1501, null),
        6: k(1502, null),
        9: k(1503, null),
        21: k(1504, null),
        14: k(1505, null),
        0: k(1506, null),
        17: k(1507, null),
        15: k(1508, null),
        16: k(1509, null),
        18: k(1510, null),
        19: k(1511, null),
        7: k(1512, null),
        13: k(1513, null)
      };
    }
  }),
  R1t,
  xzt = W({
    "outline.js"() {
      "use strict";

      I(), nt(), R1t = vn("IOutlineService");
    }
  }),
  x9n,
  lz,
  inr,
  yAo,
  SAo,
  j2,
  ORh,
  A9n,
  Azt,
  M1t,
  nye,
  Rzt,
  Ux = W({
    "configuration.js"() {
      "use strict";

      I(), ut(), _h(), pr(), di(), Sn(), we(), Ct(), Mp(), qn(), bu(), gn(), SC(), x9n = Object.freeze({
        id: "application",
        order: 100,
        title: k(4270, null),
        type: "object"
      }), lz = Object.freeze({
        id: "workbench",
        order: 7,
        title: k(4271, null),
        type: "object"
      }), inr = Object.freeze({
        id: "security",
        scope: 1,
        title: k(4272, null),
        type: "object",
        order: 7
      }), yAo = Object.freeze({
        id: "problems",
        title: k(4273, null),
        type: "object",
        order: 101
      }), SAo = Object.freeze({
        id: "window",
        order: 8,
        title: k(4274, null),
        type: "object"
      }), j2 = {
        ConfigurationMigration: "base.contributions.configuration.migration"
      }, ORh = class {
        constructor() {
          this.migrations = [], this._onDidRegisterConfigurationMigrations = new be(), this.onDidRegisterConfigurationMigration = this._onDidRegisterConfigurationMigrations.event;
        }
        registerConfigurationMigrations(e) {
          this.migrations.push(...e);
        }
      }, A9n = new ORh(), yn.add(j2.ConfigurationMigration, A9n), Azt = class extends Ee {
        constructor(e, t) {
          super(), this.configurationService = e, this.workspaceService = t, this._register(this.workspaceService.onDidChangeWorkspaceFolders(async n => {
            for (const i of n.added) await this.migrateConfigurationsForFolder(i, A9n.migrations);
          })), this.migrateConfigurations(A9n.migrations), this._register(A9n.onDidRegisterConfigurationMigration(n => this.migrateConfigurations(n)));
        }
        async migrateConfigurations(e) {
          await this.migrateConfigurationsForFolder(void 0, e);
          for (const t of this.workspaceService.getWorkspace().folders) await this.migrateConfigurationsForFolder(t, e);
        }
        async migrateConfigurationsForFolder(e, t) {
          await Promise.all([t.map(n => this.migrateConfigurationsForFolderAndOverride(n, e?.uri))]);
        }
        async migrateConfigurationsForFolderAndOverride(e, t) {
          const n = this.configurationService.inspect(e.key, {
              resource: t
            }),
            i = this.workspaceService.getWorkbenchState() === 3 ? [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5], ["workspaceFolder", 6]] : [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5]];
          for (const [r, s] of i) {
            const o = n[r];
            if (!o) continue;
            const a = [];
            if (o.value !== void 0) {
              const c = await this.runMigration(e, r, o.value, t, void 0);
              for (const l of c ?? []) a.push([l, []]);
            }
            for (const {
              identifiers: c,
              value: l
            } of o.overrides ?? []) if (l !== void 0) {
              const u = await this.runMigration(e, r, l, t, c);
              for (const h of u ?? []) a.push([h, c]);
            }
            a.length && (await Promise.allSettled(a.map(async ([[c, l], u]) => this.configurationService.updateValue(c, l.value, {
              resource: t,
              overrideIdentifiers: u
            }, s))));
          }
        }
        async runMigration(e, t, n, i, r) {
          const s = a => {
              const l = this.configurationService.inspect(a, {
                resource: i
              })[t];
              if (l) return r ? l.overrides?.find(({
                identifiers: u
              }) => Wd(u, r))?.value : l.value;
            },
            o = await e.migrateFn(n, s);
          return Array.isArray(o) ? o : [[e.key, o]];
        }
      }, Azt.ID = "workbench.contrib.configurationMigration", Azt = re([C(0, qt), C(1, ei)], Azt), M1t = class extends Ee {
        constructor(e) {
          super(), this.remoteAgentService = e, this._ready = new $p(), this.ready = this._ready.p, this.create();
        }
        async create() {
          try {
            await this.doCreate();
          } finally {
            this._ready.complete();
          }
        }
        async doCreate() {
          if (!Ho && (await this.remoteAgentService.getEnvironment())?.os !== Wl.Windows) return;
          yn.as(gu.Configuration).registerConfiguration({
            ...inr,
            properties: {
              "security.allowedUNCHosts": {
                type: "array",
                items: {
                  type: "string",
                  pattern: "^[^\\\\]+$",
                  patternErrorMessage: k(4275, null)
                },
                default: [],
                markdownDescription: k(4276, null),
                scope: 3
              },
              "security.restrictUNCAccess": {
                type: "boolean",
                default: !0,
                markdownDescription: k(4277, null),
                scope: 3
              }
            }
          });
        }
      }, M1t.ID = "workbench.contrib.dynamicWorkbenchSecurityConfiguration", M1t = re([C(0, Jd)], M1t), nye = "window.newWindowProfile", Rzt = class extends Ee {
        constructor(e, t) {
          super(), this.userDataProfilesService = e, this.configurationService = t, this.registerNewWindowProfileConfiguration(), this._register(this.userDataProfilesService.onDidChangeProfiles(n => this.registerNewWindowProfileConfiguration())), this.setNewWindowProfile(), this.checkAndResetNewWindowProfileConfig(), this._register(t.onDidChangeConfiguration(n => {
            n.source !== 7 && n.affectsConfiguration(nye) && this.setNewWindowProfile();
          })), this._register(this.userDataProfilesService.onDidChangeProfiles(() => this.checkAndResetNewWindowProfileConfig()));
        }
        registerNewWindowProfileConfiguration() {
          const e = yn.as(gu.Configuration),
            t = {
              ...SAo,
              properties: {
                [nye]: {
                  type: ["string", "null"],
                  default: null,
                  enum: [...this.userDataProfilesService.profiles.map(n => n.name), null],
                  enumItemLabels: [...this.userDataProfilesService.profiles.map(n => ""), k(4278, null)],
                  description: k(4279, null),
                  scope: 1
                }
              }
            };
          this.configurationNode ? e.updateConfigurations({
            add: [t],
            remove: [this.configurationNode]
          }) : e.registerConfiguration(t), this.configurationNode = t;
        }
        setNewWindowProfile() {
          const e = this.configurationService.getValue(nye);
          this.newWindowProfile = e ? this.userDataProfilesService.profiles.find(t => t.name === e) : void 0;
        }
        checkAndResetNewWindowProfileConfig() {
          const e = this.configurationService.getValue(nye);
          if (!e) return;
          const t = this.newWindowProfile ? this.userDataProfilesService.profiles.find(n => n.id === this.newWindowProfile.id) : void 0;
          e !== t?.name && this.configurationService.updateValue(nye, t?.name);
        }
      }, Rzt.ID = "workbench.contrib.dynamicWindowConfiguration", Rzt = re([C(0, zb), C(1, qt)], Rzt);
    }
  });
function kAo(e, t = nw) {
  if (typeof e == "string") {
    if (e === "auto") {
      if (t !== "en") {
        const n = t.split("-");
        return kAo(`${n[0]}-${(n[1] ?? n[0]).toUpperCase()}`);
      }
    } else if (snr[e]) return e;
  }
  return "en-US";
}
var Mzt,
  wAo,
  CAo,
  FRh,
  cEe,
  Dzt,
  rnr,
  TAo,
  snr,
  D1t = W({
    "speechService.js"() {
      "use strict";

      I(), ut(), dn(), nt(), qn(), Mzt = vn("speechService"), wAo = new Mt("hasSpeechProvider", !1, {
        type: "boolean",
        description: k(9728, null)
      }), CAo = new Mt("speechToTextInProgress", !1, {
        type: "boolean",
        description: k(9729, null)
      }), FRh = new Mt("textToSpeechInProgress", !1, {
        type: "boolean",
        description: k(9730, null)
      }), cEe = (e => (e[e.Started = 1] = "Started", e[e.Recognizing = 2] = "Recognizing", e[e.Recognized = 3] = "Recognized", e[e.Stopped = 4] = "Stopped", e[e.Error = 5] = "Error", e))(cEe || {}), Dzt = (e => (e[e.Started = 1] = "Started", e[e.Stopped = 2] = "Stopped", e[e.Error = 3] = "Error", e))(Dzt || {}), rnr = (e => (e[e.Recognized = 1] = "Recognized", e[e.Stopped = 2] = "Stopped", e[e.Canceled = 3] = "Canceled", e))(rnr || {}), TAo = "accessibility.voice.speechLanguage", snr = {
        "da-DK": {
          name: k(9731, null)
        },
        "de-DE": {
          name: k(9732, null)
        },
        "en-AU": {
          name: k(9733, null)
        },
        "en-CA": {
          name: k(9734, null)
        },
        "en-GB": {
          name: k(9735, null)
        },
        "en-IE": {
          name: k(9736, null)
        },
        "en-IN": {
          name: k(9737, null)
        },
        "en-NZ": {
          name: k(9738, null)
        },
        "en-US": {
          name: k(9739, null)
        },
        "es-ES": {
          name: k(9740, null)
        },
        "es-MX": {
          name: k(9741, null)
        },
        "fr-CA": {
          name: k(9742, null)
        },
        "fr-FR": {
          name: k(9743, null)
        },
        "hi-IN": {
          name: k(9744, null)
        },
        "it-IT": {
          name: k(9745, null)
        },
        "ja-JP": {
          name: k(9746, null)
        },
        "ko-KR": {
          name: k(9747, null)
        },
        "nl-NL": {
          name: k(9748, null)
        },
        "pt-PT": {
          name: k(9749, null)
        },
        "pt-BR": {
          name: k(9750, null)
        },
        "ru-RU": {
          name: k(9751, null)
        },
        "sv-SE": {
          name: k(9752, null)
        },
        "tr-TR": {
          name: k(9753, null)
        },
        "zh-CN": {
          name: k(9754, null)
        },
        "zh-HK": {
          name: k(9755, null)
        },
        "zh-TW": {
          name: k(9756, null)
        }
      };
    }
  });
function K1_() {
  const e = yn.as(gu.Configuration);
  e.registerConfiguration($Rh), e.registerConfiguration({
    ...lz,
    properties: {
      "accessibility.dimUnfocused.enabled": {
        description: k(4662, null),
        type: "boolean",
        default: !1,
        tags: ["accessibility"],
        scope: 1
      },
      "accessibility.dimUnfocused.opacity": {
        markdownDescription: k(4663, null, "`#accessibility.dimUnfocused.enabled#`"),
        type: "number",
        minimum: .2,
        maximum: 1,
        default: .75,
        tags: ["accessibility"],
        scope: 1
      },
      "accessibility.hideAccessibleView": {
        description: k(4664, null),
        type: "boolean",
        default: !1,
        tags: ["accessibility"]
      }
    }
  });
}
function EAo(e, t) {
  return e(`accessibility.signalOptions.experimental.delays.${t}`) || e("accessibility.signalOptions")?.["experimental.delays"]?.[`${t}`] || e("accessibility.signalOptions")?.delays?.[`${t}`];
}
function Y1_(e) {
  return e("accessibility.signalOptions.volume") || e("accessibility.signalOptions")?.volume || e("accessibility.signals.sounds.volume") || e("audioCues.volume");
}
function X1_(e) {
  return e("accessibility.signalOptions.debouncePositionChanges") || e("accessibility.signalOptions")?.debouncePositionChanges || e("accessibility.signals.debouncePositionChanges") || e("audioCues.debouncePositionChanges");
}