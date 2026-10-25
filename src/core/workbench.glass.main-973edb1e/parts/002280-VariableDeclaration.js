var ODn,
  F1s,
  B1s,
  U1s,
  _2l,
  b2l,
  Lag,
  y2l,
  S2l,
  Oag,
  XA0,
  QA0,
  Vxt,
  nQt = L({
    "quickDiff.js"() {
      "use strict";

      E(), Lt(), kt(), pb(), Ip(), ODn = Qn("quickDiff"), F1s = bn("editorGutter.modifiedBackground", {
        dark: "#1B81A8",
        light: "#2090D3",
        hcDark: "#1B81A8",
        hcLight: "#2090D3"
      }, D(9333, null)), B1s = bn("editorGutter.addedBackground", {
        dark: "#487E02",
        light: "#48985D",
        hcDark: "#487E02",
        hcLight: "#48985D"
      }, D(9334, null)), U1s = bn("editorGutter.deletedBackground", L7t, D(9335, null)), _2l = bn("minimapGutter.modifiedBackground", F1s, D(9336, null)), b2l = bn("minimapGutter.addedBackground", B1s, D(9337, null)), Lag = bn("minimapGutter.deletedBackground", U1s, D(9338, null)), y2l = bn("editorOverviewRuler.modifiedForeground", lu(F1s, .6), D(9339, null)), S2l = bn("editorOverviewRuler.addedForeground", lu(B1s, .6), D(9340, null)), Oag = bn("editorOverviewRuler.deletedForeground", lu(U1s, .6), D(9341, null)), XA0 = bn("editorGutter.itemGlyphForeground", {
        dark: bD,
        light: bD,
        hcDark: hs.black,
        hcLight: hs.white
      }, D(9342, null)), QA0 = bn("editorGutter.itemBackground", {
        dark: IZd(h_n, Jk),
        light: M8(IZd(h_n, Jk), .05),
        hcDark: hs.white,
        hcLight: hs.black
      }, D(9343, null)), Vxt = (t => (t[t.Modify = 0] = "Modify", t[t.Add = 1] = "Add", t[t.Delete = 2] = "Delete", t))(Vxt || {});
    }
  }),
  Mct,
  Fag,
  j1s,
  $1s,
  H1s,
  FDn = L({
    "quickDiffModel.js"() {
      "use strict";

      E(), hu(), kt(), y_(), Ve(), PW(), zp(), Pm(), Jw(), nQt(), Xn(), gL(), ho(), bi(), PT(), E2r(), _Re(), ur(), sb(), qt(), Mct = Qn("IQuickDiffModelService"), Fag = {
        algorithm: "legacy",
        maxComputationTimeMs: 1e3
      }, j1s = class extends Rpn {
        constructor(t) {
          super(), this._instantiationService = t;
        }
        createReferencedObject(t, e, n) {
          return this._instantiationService.createInstance(H1s, e, n);
        }
        destroyReferencedObject(t, e) {
          e.dispose();
        }
      }, j1s = Ae([F(0, _n)], j1s), $1s = class {
        constructor(t, e, n) {
          this.instantiationService = t, this.textFileService = e, this.uriIdentityService = n, this._references = this.instantiationService.createInstance(j1s);
        }
        createQuickDiffModelReference(t, e = Fag) {
          const n = this.textFileService.files.get(t);
          if (n?.isResolved()) return t = this.uriIdentityService.asCanonicalUri(t).with({
            query: JSON.stringify(e)
          }), this._references.acquire(t.toString(), n, e);
        }
      }, $1s = Ae([F(0, _n), F(1, lv), F(2, rh)], $1s), H1s = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.options = e, this.scmService = n, this.quickDiffService = i, this.editorWorkerService = r, this.configurationService = s, this.textModelResolverService = o, this.progressService = a, this._originalEditorModels = new od(), this._originalEditorModelsDisposables = this._register(new Pt()), this._disposed = !1, this._quickDiffs = [], this._diffDelayer = new lW(200), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._changes = [], this._quickDiffChanges = new Map(), this._repositoryDisposables = new ua(), this._model = t, this._register(t.textEditorModel.onDidChangeContent(() => this.triggerDiff())), this._register(sn.filter(s.onDidChangeConfiguration, l => l.affectsConfiguration("scm.diffDecorationsIgnoreTrimWhitespace") || l.affectsConfiguration("diffEditor.ignoreTrimWhitespace"))(this.triggerDiff, this)), this._register(n.onDidAddRepository(this.onDidAddRepository, this));
          for (const l of n.repositories) this.onDidAddRepository(l);
          this._register(this._model.onDidChangeEncoding(() => {
            this._diffDelayer.cancel(), this._quickDiffs = [], this._originalEditorModels.clear(), this._quickDiffsPromise = void 0, this.setChanges([], new Map()), this.triggerDiff();
          })), this._register(this.quickDiffService.onDidChangeQuickDiffProviders(() => this.triggerDiff())), this.triggerDiff();
        }
        get originalTextModels() {
          return ip.map(this._originalEditorModels.values(), t => t.textEditorModel);
        }
        get changes() {
          return this._changes;
        }
        get quickDiffChanges() {
          return this._quickDiffChanges;
        }
        get quickDiffs() {
          return this._quickDiffs;
        }
        getQuickDiffResults() {
          return this._quickDiffs.map(t => {
            const e = this.changes.filter(n => n.label === t.label);
            return {
              label: t.label,
              original: t.originalResource,
              modified: this._model.resource,
              changes: e.map(n => n.change),
              changes2: e.map(n => n.change2)
            };
          });
        }
        getDiffEditorModel(t) {
          const e = this._originalEditorModels.get(t);
          return e ? {
            modified: this._model.textEditorModel,
            original: e.textEditorModel
          } : void 0;
        }
        onDidAddRepository(t) {
          const e = new Pt();
          e.add(t.provider.onDidChangeResources(this.triggerDiff, this));
          const n = sn.filter(this.scmService.onDidRemoveRepository, i => i === t);
          e.add(n(() => this._repositoryDisposables.deleteAndDispose(t))), this._repositoryDisposables.set(t, e), this.triggerDiff();
        }
        triggerDiff() {
          this._diffDelayer && this._diffDelayer.trigger(async () => {
            const t = await this.diff(),
              e = Array.from(this._originalEditorModels.values());
            !t || this._disposed || this._model.isDisposed() || e.some(n => n.isDisposed()) || this.setChanges(t.changes, t.mapChanges);
          }).catch(t => Sr(t));
        }
        setChanges(t, e) {
          const n = DPo(this.changes, t, (i, r) => Nag(i.change, r.change));
          this._changes = t, this._quickDiffChanges = e, this._onDidChange.fire({
            changes: t,
            diff: n
          });
        }
        diff() {
          return this.progressService.withProgress({
            location: 3,
            delay: 250
          }, async () => {
            if (this._disposed || this._model.isDisposed()) return null;
            const t = await this.getQuickDiffsPromise();
            if (this._disposed || this._model.isDisposed() || t.length === 0) return Promise.resolve({
              changes: [],
              mapChanges: new Map()
            });
            const e = t.filter(a => this.editorWorkerService.canComputeDirtyDiff(a.originalResource, this._model.resource));
            if (e.length === 0) return Promise.resolve({
              changes: [],
              mapChanges: new Map()
            });
            const n = this.configurationService.getValue("scm.diffDecorationsIgnoreTrimWhitespace"),
              i = n === "inherit" ? this.configurationService.getValue("diffEditor.ignoreTrimWhitespace") : n !== "false",
              r = [];
            for (const a of e) {
              const l = await this._diff(a.originalResource, this._model.resource, i);
              if (l.changes && l.changes2 && l.changes.length === l.changes2.length) for (let c = 0; c < l.changes.length; c++) r.push({
                label: a.label,
                original: a.originalResource,
                modified: this._model.resource,
                change: l.changes[c],
                change2: l.changes2[c]
              });
            }
            const s = r.sort((a, l) => Nag(a.change, l.change)),
              o = new Map();
            for (let a = 0; a < s.length; a++) {
              const l = s[a].label;
              o.has(l) || o.set(l, []), o.get(l).push(a);
            }
            return {
              changes: s,
              mapChanges: o
            };
          });
        }
        async _diff(t, e, n) {
          const i = this.options.maxComputationTimeMs ?? Number.MAX_SAFE_INTEGER,
            r = await this.editorWorkerService.computeDiff(t, e, {
              computeMoves: !1,
              ignoreTrimWhitespace: n,
              maxComputationTimeMs: i
            }, this.options.algorithm);
          return {
            changes: r ? Adh(xci.fromDiffResult(r)) : null,
            changes2: r?.changes ?? null
          };
        }
        getQuickDiffsPromise() {
          return this._quickDiffsPromise ? this._quickDiffsPromise : (this._quickDiffsPromise = this.getOriginalResource().then(async t => this._disposed ? [] : t.length === 0 ? (this._quickDiffs = [], this._originalEditorModels.clear(), []) : dm(this._quickDiffs, t, (e, n) => e.originalResource.toString() === n.originalResource.toString() && e.label === n.label) ? t : (this._quickDiffs = t, this._originalEditorModels.clear(), this._originalEditorModelsDisposables.clear(), (await Promise.all(t.map(async e => {
            try {
              const n = await this.textModelResolverService.createModelReference(e.originalResource);
              if (this._originalEditorModelsDisposables.isDisposed) return n.dispose(), [];
              if (this._originalEditorModels.set(e.originalResource, n.object), Wxn(n.object)) {
                const i = this._model.getEncoding();
                i && n.object.setEncoding(i, 1);
              }
              return this._originalEditorModelsDisposables.add(n), this._originalEditorModelsDisposables.add(n.object.textEditorModel.onDidChangeContent(() => this.triggerDiff())), e;
            } catch {
              return [];
            }
          }))).flat())), this._quickDiffsPromise.finally(() => {
            this._quickDiffsPromise = void 0;
          }));
        }
        async getOriginalResource() {
          if (this._disposed) return Promise.resolve([]);
          const t = this._model.resource,
            e = this._model.textEditorModel ? cHe(this._model.textEditorModel) : void 0;
          return this.quickDiffService.getQuickDiffs(t, this._model.getLanguageId(), e);
        }
        findNextClosestChange(t, e = !0, n) {
          let i;
          !n && e && (i = this.quickDiffs.find(o => o.isSCM)?.label);
          const r = new Set(this.quickDiffs.filter(o => o.visible).map(o => o.label)),
            s = [];
          for (let o = 0; o < this.changes.length; o++) {
            if (n && this.changes[o].label !== n || !r.has(this.changes[o].label)) continue;
            const a = this.changes[o],
              l = s.length;
            if (e) {
              if (v2l(a.change) >= t) if (i && a.label !== i) s.push(o);else return o;
            } else if (a.change.modifiedStartLineNumber > t) return o;
            if (s.length > 0 && s.length === l) return s[0];
          }
          return s.length > 0 ? s[0] : 0;
        }
        findPreviousClosestChange(t, e = !0, n) {
          const i = new Set(this.quickDiffs.filter(r => r.visible).map(r => r.label));
          for (let r = this.changes.length - 1; r >= 0; r--) {
            if (n && this.changes[r].label !== n || !i.has(this.changes[r].label)) continue;
            const s = this.changes[r].change;
            if (e) {
              if (s.modifiedStartLineNumber <= t) return r;
            } else if (v2l(s) < t) return r;
          }
          return this.changes.length - 1;
        }
        dispose() {
          this._disposed = !0, this._quickDiffs = [], this._diffDelayer.cancel(), this._originalEditorModels.clear(), this._repositoryDisposables.dispose(), super.dispose();
        }
      }, H1s = Ae([F(2, OC), F(3, ODn), F(4, CD), F(5, fi), F(6, zh), F(7, HS)], H1s);
    }
  }),
  k2l,
  Bag = L({
    "icons.contribution.js"() {
      "use strict";

      E(), vs(), Lt(), v_(), k2l = Xa("multi-diff-editor-label-icon", yt.diffMultiple, D(7857, null));
    }
  }),
  k3i,
  BDn,
  Uag,
  w3i = L({
    "multiDiffSourceResolverService.js"() {
      "use strict";

      E(), bi(), Ve(), kt(), k3i = Qn("multiDiffSourceResolverService"), BDn = class {
        constructor(t, e, n, i, r, s, o) {
          if (this.originalUri = t, this.modifiedUri = e, this.goToFileUri = n, this.contextKeys = i, this.status = r, this.originalContents = s, this.modifiedContents = o, !t && !e) throw new Ph("Invalid arguments");
        }
        getKey() {
          return JSON.stringify([this.modifiedUri?.toString(), this.originalUri?.toString()]);
        }
      }, Uag = class {
        constructor() {
          this._resolvers = new Set();
        }
        registerResolver(t) {
          if (this._resolvers.has(t)) throw new Ph("Duplicate resolver");
          return this._resolvers.add(t), On(() => this._resolvers.delete(t));
        }
        resolve(t) {
          for (const e of this._resolvers) if (e.canHandleUri(t)) return e.resolveDiffSource(t);
          return Promise.resolve(void 0);
        }
      };
    }
  }),
  w2l,
  ZA0,
  O$,
  C2l,
  C3i,
  T2l,
  T3i,
  E2l,
  jag,
  E3i,
  $ag,
  JA0,
  eR0,
  tR0,
  F$ = L({
    "extensions.js"() {
      "use strict";

      E(), kt(), Ve(), n5(), Vi(), ss(), Lt(), w2l = "workbench.view.extensions", ZA0 = xt(6834, "Extensions"), O$ = Qn("extensionsWorkbenchService"), C2l = Qn("extensionMonitorWorkbenchService"), C3i = "extensions.autoUpdate", T2l = "extensions.autoCheckUpdates", T3i = "extensions.autoRestart", E2l = class extends at {
        constructor(t, e) {
          super(), this.containers = t, this._register(e.onChange(this.update, this));
        }
        set extension(t) {
          this.containers.forEach(e => e.extension = t);
        }
        update(t) {
          for (const e of this.containers) t && e.extension ? Yc(e.extension.identifier, t.identifier) && (e.extension.server && t.server && e.extension.server !== t.server ? e.updateWhenCounterExtensionChanges && e.update() : e.extension = t) : e.update();
        }
      }, E2l = Ae([F(1, O$)], E2l), jag = "workbench.extensions.action.listWorkspaceUnsupportedExtensions", E3i = "workbench.extensions.action.installRecommendedExtension", $ag = new pn("hasOutdatedExtensions", !1), JA0 = new pn("hasGallery", !1), eR0 = new pn("extensionResultListFocused ", !0), tR0 = new Nt("extensionsSearchActionsMenu");
    }
  }),
  Hag,
  I2l,
  Wag,
  Gag,
  B9e,
  I3i = L({
    "taskDefinitionRegistry.js"() {
      "use strict";

      E(), Lt(), Eo(), sp(), d5(), Vi(), qt(), Hag = {
        type: "object",
        additionalProperties: !1,
        properties: {
          type: {
            type: "string",
            description: D(10172, null)
          },
          required: {
            type: "array",
            items: {
              type: "string"
            }
          },
          properties: {
            type: "object",
            description: D(10173, null),
            additionalProperties: {
              $ref: "http://json-schema.org/draft-07/schema#"
            }
          },
          when: {
            type: "string",
            markdownDescription: D(10174, null),
            default: ""
          }
        }
      }, (t => {
        function e(n, i, r) {
          if (!n) return;
          const s = Zo(n.type) ? n.type : void 0;
          if (!s || s.length === 0) {
            r.error(D(10175, null));
            return;
          }
          const o = [];
          if (Array.isArray(n.required)) for (const a of n.required) Zo(a) && o.push(a);
          return {
            extensionId: i.value,
            taskType: s,
            required: o,
            properties: n.properties ? Zh(n.properties) : {},
            when: n.when ? ft.deserialize(n.when) : void 0
          };
        }
        t.from = e;
      })(I2l || (I2l = {})), Wag = vI.registerExtensionPoint({
        extensionPoint: "taskDefinitions",
        activationEventsGenerator: (t, e) => {
          for (const n of t) n.type && e.push(`onTaskType:${n.type}`);
        },
        jsonSchema: {
          description: D(10176, null),
          type: "array",
          items: Hag
        }
      }), Gag = class {
        constructor() {
          this._onDefinitionsChanged = new Ze(), this.onDefinitionsChanged = this._onDefinitionsChanged.event, this.taskTypes = Object.create(null), this.readyPromise = new Promise((t, e) => {
            Wag.setHandler((n, i) => {
              this._schema = void 0;
              try {
                for (const r of i.removed) {
                  const s = r.value;
                  for (const o of s) this.taskTypes && o.type && this.taskTypes[o.type] && delete this.taskTypes[o.type];
                }
                for (const r of i.added) {
                  const s = r.value;
                  for (const o of s) {
                    const a = I2l.from(o, r.description.identifier, r.collector);
                    a && (this.taskTypes[a.taskType] = a);
                  }
                }
                (i.removed.length > 0 || i.added.length > 0) && this._onDefinitionsChanged.fire();
              } catch {}
              t(void 0);
            });
          });
        }
        onReady() {
          return this.readyPromise;
        }
        get(t) {
          return this.taskTypes[t];
        }
        all() {
          return Object.keys(this.taskTypes).map(t => this.taskTypes[t]);
        }
        getJsonSchema() {
          if (this._schema === void 0) {
            const t = [];
            for (const e of this.all()) {
              const n = {
                type: "object",
                additionalProperties: !1
              };
              e.required.length > 0 && (n.required = e.required.slice(0)), e.properties !== void 0 ? n.properties = Zh(e.properties) : n.properties = Object.create(null), n.properties.type = {
                type: "string",
                enum: [e.taskType]
              }, t.push(n);
            }
            this._schema = {
              oneOf: t
            };
          }
          return this._schema;
        }
      }, B9e = new Gag();
    }
  }),
  zVe,
  x3i,
  W1s,
  Wle,
  Dct,
  Nct,
  A3i,
  zMe,
  Lct,
  LTe,
  G1s,
  h5,
  VVe,
  GO,
  iw,
  UDn,
  Kxt,
  q1s,
  R3i,
  sx,
  LX,
  B$,
  OTe,
  U$,
  vye,
  qag,
  Kx,
  $A,
  P3i,
  Oct,
  x2l,
  A2l,
  U9e = L({
    "tasks.js"() {
      "use strict";

      E(), Lt(), Eo(), Rr(), sp(), Vi(), I3i(), vs(), v_(), zVe = "settings", x3i = new pn("taskRunning", !1, D(10177, null)), W1s = new pn("taskTerminalActive", !1, D(10178, null)), Wle = xt(10181, "Tasks"), Dct = (t => (t[t.Escape = 1] = "Escape", t[t.Strong = 2] = "Strong", t[t.Weak = 3] = "Weak", t))(Dct || {}), Nct = "$customized", (t => {
        function e(n) {
          if (!n) return 2;
          switch (n.toLowerCase()) {
            case "escape":
              return 1;
            case "strong":
              return 2;
            case "weak":
              return 3;
            default:
              return 2;
          }
        }
        t.from = e;
      })(Dct || (Dct = {})), (t => {
        t.defaults = {
          cwd: "${workspaceFolder}"
        };
      })(A3i || (A3i = {})), zMe = (t => (t[t.Always = 1] = "Always", t[t.Silent = 2] = "Silent", t[t.Never = 3] = "Never", t))(zMe || {}), (t => {
        function e(n) {
          switch (n.toLowerCase()) {
            case "always":
              return 1;
            case "silent":
              return 2;
            case "never":
              return 3;
            default:
              return 1;
          }
        }
        t.fromString = e;
      })(zMe || (zMe = {})), Lct = (t => (t[t.Never = 1] = "Never", t[t.OnProblem = 2] = "OnProblem", t[t.Always = 3] = "Always", t))(Lct || {}), (t => {
        function e(n) {
          switch (n.toLowerCase()) {
            case "always":
              return 3;
            case "never":
              return 1;
            case "onproblem":
              return 2;
            default:
              return 2;
          }
        }
        t.fromString = e;
      })(Lct || (Lct = {})), LTe = (t => (t[t.Shared = 1] = "Shared", t[t.Dedicated = 2] = "Dedicated", t[t.New = 3] = "New", t))(LTe || {}), (t => {
        function e(n) {
          switch (n.toLowerCase()) {
            case "shared":
              return 1;
            case "dedicated":
              return 2;
            case "new":
              return 3;
            default:
              return 1;
          }
        }
        t.fromString = e;
      })(LTe || (LTe = {})), (t => {
        t.defaults = {
          echo: !0,
          reveal: 1,
          revealProblems: 1,
          focus: !1,
          panel: 1,
          showReuseMessage: !0,
          clear: !1
        };
      })(G1s || (G1s = {})), h5 = (t => (t[t.Shell = 1] = "Shell", t[t.Process = 2] = "Process", t[t.CustomExecution = 3] = "CustomExecution", t))(h5 || {}), (t => {
        function e(i) {
          switch (i.toLowerCase()) {
            case "shell":
              return 1;
            case "process":
              return 2;
            case "customExecution":
              return 3;
            default:
              return 2;
          }
        }
        t.fromString = e;
        function n(i) {
          switch (i) {
            case 1:
              return "shell";
            case 2:
              return "process";
            case 3:
              return "customExecution";
            default:
              return "process";
          }
        }
        t.toString = n;
      })(h5 || (h5 = {})), (t => {
        function e(n) {
          return Zo(n) ? n : n.value;
        }
        t.value = e;
      })(VVe || (VVe = {})), (t => {
        t.Clean = {
          _id: "clean",
          isDefault: !1
        }, t.Build = {
          _id: "build",
          isDefault: !1
        }, t.Rebuild = {
          _id: "rebuild",
          isDefault: !1
        }, t.Test = {
          _id: "test",
          isDefault: !1
        };
        function e(i) {
          return i === t.Clean._id || i === t.Build._id || i === t.Rebuild._id || i === t.Test._id;
        }
        t.is = e;
        function n(i) {
          if (i !== void 0) return Zo(i) ? e(i) ? {
            _id: i,
            isDefault: !1
          } : void 0 : i;
        }
        t.from = n;
      })(GO || (GO = {})), (t => {
        t.Workspace = "workspace", t.Extension = "extension", t.InMemory = "inMemory", t.WorkspaceFile = "workspaceFile", t.User = "user";
        function e(n) {
          switch (n) {
            case t.User:
              return 2;
            case t.WorkspaceFile:
              return 5;
            default:
              return 6;
          }
        }
        t.toConfigurationTarget = e;
      })(iw || (iw = {})), UDn = (t => (t.parallel = "parallel", t.sequence = "sequence", t))(UDn || {}), Kxt = (t => (t[t.default = 1] = "default", t[t.folderOpen = 2] = "folderOpen", t))(Kxt || {}), (t => {
        t.defaults = {
          reevaluateOnRerun: !0,
          runOn: 1,
          instanceLimit: 1
        };
      })(q1s || (q1s = {})), R3i = class {
        constructor(t, e, n, i, r, s) {
          this._label = "", this._id = t, e && (this._label = e), n && (this.type = n), this.runOptions = i, this.configurationProperties = r, this._source = s;
        }
        getDefinition(t) {}
        getMapKey() {
          return this._id;
        }
        getKey() {}
        getCommonTaskId() {
          const t = {
            folder: this.getFolderId(),
            id: this._id
          };
          return JSON.stringify(t);
        }
        clone() {
          return this.fromObject(Object.assign({}, this));
        }
        getWorkspaceFolder() {}
        getWorkspaceFileName() {}
        getTelemetryKind() {
          return "unknown";
        }
        matches(t, e = !1) {
          if (t === void 0) return !1;
          if (Zo(t)) return t === this._label || t === this.configurationProperties.identifier || e && t === this._id;
          const n = this.getDefinition(!0);
          return n !== void 0 && n._key === t._key;
        }
        getQualifiedLabel() {
          const t = this.getWorkspaceFolder();
          return t ? `${this._label} (${t.name})` : this._label;
        }
        getTaskExecution() {
          return {
            id: this._id,
            task: this
          };
        }
        addTaskLoadMessages(t) {
          this._taskLoadMessages === void 0 && (this._taskLoadMessages = []), t && (this._taskLoadMessages = this._taskLoadMessages.concat(t));
        }
        get taskLoadMessages() {
          return this._taskLoadMessages;
        }
      }, sx = class Mso extends R3i {
        constructor(e, n, i, r, s, o, a, l) {
          super(e, i, void 0, a, l, n), this.command = {}, this._source = n, this.hasDefinedMatchers = o, s && (this.command = s);
        }
        clone() {
          return new Mso(this._id, this._source, this._label, this.type, this.command, this.hasDefinedMatchers, this.runOptions, this.configurationProperties);
        }
        customizes() {
          if (this._source && this._source.customizes) return this._source.customizes;
        }
        getDefinition(e = !1) {
          if (e && this._source.customizes !== void 0) return this._source.customizes;
          {
            let n;
            switch (this.command ? this.command.runtime : void 0) {
              case 1:
                n = "shell";
                break;
              case 2:
                n = "process";
                break;
              case 3:
                n = "customExecution";
                break;
              case void 0:
                n = "$composite";
                break;
              default:
                throw new Error("Unexpected task runtime");
            }
            return {
              type: n,
              _key: this._id,
              id: this._id
            };
          }
        }
        static is(e) {
          return e instanceof Mso;
        }
        getMapKey() {
          const e = this._source.config.workspaceFolder;
          return e ? `${e.uri.toString()}|${this._id}|${this.instance}` : `${this._id}|${this.instance}`;
        }
        getFolderId() {
          return this._source.kind === iw.User ? zVe : this._source.config.workspaceFolder?.uri.toString();
        }
        getCommonTaskId() {
          return this._source.customizes ? super.getCommonTaskId() : this.getKey() ?? super.getCommonTaskId();
        }
        getKey() {
          const e = this.getFolderId();
          if (!e) return;
          let n = this.configurationProperties.identifier;
          return this._source.kind !== iw.Workspace && (n += this._source.kind), JSON.stringify({
            type: Nct,
            folder: e,
            id: n
          });
        }
        getWorkspaceFolder() {
          return this._source.config.workspaceFolder;
        }
        getWorkspaceFileName() {
          return this._source.config.workspace && this._source.config.workspace.configuration ? Ta(this._source.config.workspace.configuration) : void 0;
        }
        getTelemetryKind() {
          return this._source.customizes ? "workspace>extension" : "workspace";
        }
        fromObject(e) {
          return new Mso(e._id, e._source, e._label, e.type, e.command, e.hasDefinedMatchers, e.runOptions, e.configurationProperties);
        }
      }, LX = class Zdy extends R3i {
        constructor(e, n, i, r, s, o, a) {
          super(e, i, r, o, a, n), this._source = n, this.configures = s;
        }
        static is(e) {
          return e instanceof Zdy;
        }
        fromObject(e) {
          return e;
        }
        getDefinition() {
          return this.configures;
        }
        getWorkspaceFileName() {
          return this._source.config.workspace && this._source.config.workspace.configuration ? Ta(this._source.config.workspace.configuration) : void 0;
        }
        getWorkspaceFolder() {
          return this._source.config.workspaceFolder;
        }
        getFolderId() {
          return this._source.kind === iw.User ? zVe : this._source.config.workspaceFolder?.uri.toString();
        }
        getKey() {
          const e = this.getFolderId();
          if (!e) return;
          let n = this.configurationProperties.identifier;
          return this._source.kind !== iw.Workspace && (n += this._source.kind), JSON.stringify({
            type: Nct,
            folder: e,
            id: n
          });
        }
      }, B$ = class Dso extends R3i {
        constructor(e, n, i, r, s, o, a, l, c) {
          super(e, i, r, l, c, n), this.defines = s, this.hasDefinedMatchers = a, this.command = o, this.icon = c.icon, this.hide = c.hide;
        }
        clone() {
          return new Dso(this._id, this._source, this._label, this.type, this.defines, this.command, this.hasDefinedMatchers, this.runOptions, this.configurationProperties);
        }
        getDefinition() {
          return this.defines;
        }
        static is(e) {
          return e instanceof Dso;
        }
        getMapKey() {
          const e = this._source.workspaceFolder;
          return e ? `${this._source.scope.toString()}|${e.uri.toString()}|${this._id}|${this.instance}` : `${this._source.scope.toString()}|${this._id}|${this.instance}`;
        }
        getFolderId() {
          if (this._source.scope === 3 && this._source.workspaceFolder) return this._source.workspaceFolder.uri.toString();
        }
        getKey() {
          const e = {
            type: "contributed",
            scope: this._source.scope,
            id: this._id
          };
          return e.folder = this.getFolderId(), JSON.stringify(e);
        }
        getWorkspaceFolder() {
          return this._source.workspaceFolder;
        }
        getTelemetryKind() {
          return "extension";
        }
        fromObject(e) {
          return new Dso(e._id, e._source, e._label, e.type, e.defines, e.command, e.hasDefinedMatchers, e.runOptions, e.configurationProperties);
        }
      }, OTe = class Nso extends R3i {
        constructor(e, n, i, r, s, o) {
          super(e, i, r, s, o, n), this._source = n;
        }
        clone() {
          return new Nso(this._id, this._source, this._label, this.type, this.runOptions, this.configurationProperties);
        }
        static is(e) {
          return e instanceof Nso;
        }
        getTelemetryKind() {
          return "composite";
        }
        getMapKey() {
          return `${this._id}|${this.instance}`;
        }
        getFolderId() {}
        fromObject(e) {
          return new Nso(e._id, e._source, e._label, e.type, e.runOptions, e.configurationProperties);
        }
      }, U$ = (t => (t[t.Process = 1] = "Process", t[t.Terminal = 2] = "Terminal", t))(U$ || {}), (t => {
        t._default = 2;
      })(U$ || (U$ = {})), vye = (t => (t[t.V0_1_0 = 1] = "V0_1_0", t[t.V2_0_0 = 2] = "V2_0_0", t))(vye || {}), qag = class {
        constructor(t) {
          this._order = new Map();
          for (let e = 0; e < t.length; e++) this._order.set(t[e].uri.toString(), e);
        }
        compare(t, e) {
          const n = t.getWorkspaceFolder(),
            i = e.getWorkspaceFolder();
          if (n && i) {
            let r = this._order.get(n.uri.toString());
            r = r === void 0 ? 0 : r + 1;
            let s = this._order.get(i.uri.toString());
            return s = s === void 0 ? 0 : s + 1, r === s ? t._label.localeCompare(e._label) : r - s;
          } else return !n && i ? -1 : n && !i ? 1 : 0;
        }
      }, Kx = (t => (t.Changed = "changed", t.ProcessStarted = "processStarted", t.ProcessEnded = "processEnded", t.Terminated = "terminated", t.Start = "start", t.AcquiredInput = "acquiredInput", t.DependsOnStarted = "dependsOnStarted", t.Active = "active", t.Inactive = "inactive", t.End = "end", t.ProblemMatcherStarted = "problemMatcherStarted", t.ProblemMatcherEnded = "problemMatcherEnded", t.ProblemMatcherFoundErrors = "problemMatcherFoundErrors", t))(Kx || {}), (t => {
        function e(l) {
          return {
            taskId: l._id,
            taskName: l.configurationProperties.name,
            runType: l.configurationProperties.isBackground ? "background" : "singleRun",
            group: l.configurationProperties.group,
            __task: l
          };
        }
        function n(l, c, u) {
          return {
            ...e(l),
            kind: "start",
            terminalId: c,
            resolvedVariables: u
          };
        }
        t.start = n;
        function i(l, c, u) {
          return {
            ...e(l),
            kind: "processStarted",
            terminalId: c,
            processId: u
          };
        }
        t.processStarted = i;
        function r(l, c, u) {
          return {
            ...e(l),
            kind: "processEnded",
            terminalId: c,
            exitCode: u
          };
        }
        t.processEnded = r;
        function s(l, c, u) {
          return {
            ...e(l),
            kind: "terminated",
            exitReason: u,
            terminalId: c
          };
        }
        t.terminated = s;
        function o(l, c, u) {
          return {
            ...e(c),
            kind: l,
            terminalId: u
          };
        }
        t.general = o;
        function a() {
          return {
            kind: "changed"
          };
        }
        t.changed = a;
      })($A || ($A = {})), (t => {
        function e(i) {
          const r = Object.keys(i).sort();
          let s = "";
          for (const o of r) {
            let a = i[o];
            a instanceof Object ? a = e(a) : typeof a == "string" && (a = a.replace(/,/g, ",,")), s += o + "," + a + ",";
          }
          return s;
        }
        function n(i) {
          const s = {
            _key: e(i),
            type: i.taskType
          };
          return Object.assign(s, i), s;
        }
        t.create = n;
      })(P3i || (P3i = {})), (t => {
        function e(n, i) {
          const r = B9e.get(n.type);
          if (r === void 0) {
            const l = Zh(n);
            return delete l._key, P3i.create(l);
          }
          const s = Object.create(null);
          s.type = r.taskType;
          const o = new Set();
          r.required.forEach(l => o.add(l));
          const a = r.properties;
          for (const l of Object.keys(a)) {
            const c = n[l];
            if (c != null) s[l] = c;else if (o.has(l)) {
              const u = a[l];
              if (u.default !== void 0) s[l] = Zh(u.default);else switch (u.type) {
                case "boolean":
                  s[l] = !1;
                  break;
                case "number":
                case "integer":
                  s[l] = 0;
                  break;
                case "string":
                  s[l] = "";
                  break;
                default:
                  i.error(D(10179, null, JSON.stringify(n, void 0, 0), l));
                  return;
              }
            }
          }
          return P3i.create(s);
        }
        t.createTaskIdentifier = e;
      })(Oct || (Oct = {})), x2l = Xa("rerun-task", yt.refresh, D(10180, null)), A2l = "workbench.action.tasks.rerunForActiveTerminal";
    }
  }),
  R2l,
  jDn,
  P2l,
  M3i,
  M2l,
  UF,
  j9e,
  $9e = L({
    "taskService.js"() {
      "use strict";

      E(), Lt(), kt(), Vi(), R2l = new pn("customExecutionSupported", !1, D(10182, null)), jDn = new pn("shellExecutionSupported", !1, D(10183, null)), P2l = new pn("taskCommandsRegistered", !1, D(10184, null)), M3i = new pn("processExecutionSupported", !1, D(10185, null)), M2l = new pn("serverlessWebContext", !1, D(10186, null)), UF = ft.or(ft.and(jDn, M3i), R2l), j9e = Qn("taskService");
    }
  });
function Fct(t) {
  for (const e of zag) if (t === e) return !0;
  return !1;
}
function nR0(t) {
  const e = t.getValue(Bct);
  return Fct(e) ? e : "stable";
}
function z1s(t = Qw) {
  return t.honorManagedReleaseTrackOverride === !0;
}
function iR0(t, e = Qw) {
  if (!z1s(e)) return;
  const n = t.getValue(Uct);
  return Fct(n) ? n : void 0;
}
function V1s(t, e = Qw) {
  return iR0(t, e) ?? nR0(t);
}
function rR0(t) {
  switch (t) {
    case "stable":
      return "Default";
    case "prerelease":
      return "Early Access";
    case "dev":
      return "Nightly";
    case "dogfood":
      return "Dogfood";
    case "candidate":
      return "Candidate";
    default:
      return t;
  }
}