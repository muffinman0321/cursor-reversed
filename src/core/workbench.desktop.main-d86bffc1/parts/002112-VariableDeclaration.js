var xrt,
  Ez,
  Jcr,
  cEt = W({
    "markdownEditorModeService.js"() {
      "use strict";

      I(), we(), nt(), Mn(), $i(), Gc(), Nc(), HUn(), Ycr(), Zcr(), Ct(), tJh(), xrt = vn("markdownEditorModeService"), Ez = {
        RICH: "rich",
        RAW: "raw"
      }, Jcr = class extends Ee {
        constructor(e, t, n) {
          super(), this._preferenceService = e, this._editorService = t, this._editorGroupsService = n, this._onDidModeChange = this._register(new be()), this.onDidModeChange = this._onDidModeChange.event, this._register(this._preferenceService.onDidModeChange(i => {
            i.key === FF.MARKDOWN_EDITOR && this._onDidModeChange.fire({
              uri: i.uri,
              mode: i.mode
            });
          }));
        }
        getMode(e, t) {
          return this._preferenceService.getMode(FF.MARKDOWN_EDITOR, e, {
            defaultWhenUnset: t?.defaultWhenUnset ?? nJh(e)
          });
        }
        setMode(e, t) {
          this._preferenceService.setMode(FF.MARKDOWN_EDITOR, e, t);
        }
        async switchEditorMode(e, t) {
          this.setMode(e, t);
          const n = this._editorGroupsService.activeGroup,
            i = this._editorService.activeEditor;
          if (!i) return;
          const r = t === Ez.RAW ? yS.id : WUn(e) ? b2e.EditorID : G8.EditorID;
          await this._editorService.replaceEditors([{
            editor: i,
            forceReplaceDirty: !0,
            replacement: {
              resource: e,
              options: {
                override: r
              }
            }
          }], n);
        }
      }, Jcr = re([C(0, g5o), C(1, hn), C(2, ys)], Jcr), un(xrt, Jcr, 1);
    }
  }),
  _9,
  iJh,
  GUn = W({
    "markdownPlanEditorInput.js"() {
      "use strict";

      I(), Bx(), Si(), we(), Qt(), ga(), gL(), Wi(), Fo(), Ct(), ea(), hi(), gn(), rl(), fDo(), Lit(), eo(), Gl(), _9 = class extends p0 {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this._resource = e, this._fileService = t, this._workingCopyService = n, this._analyticsService = i, this._composerDataService = r, this._composerPlanService = s, this._planStorageService = o, this._modelService = a, this._onDidChangeDirty = this._register(new be()), this._onDidChangeContent = this._register(new be()), this._onDidSave = this._register(new be()), this._onWillSave = this._register(new be()), this._disposables = this._register(new We()), this._bodyModelDisposables = this._register(new We()), this._lastReportedDirty = !1, this._bodyModel = null, this._savedBodyVersionId = 0, this._ignoreBodyModelDirtyEvents = !1, this._frontmatterIsDirty = !1, this._cachedFrontmatter = null, this._inConflictMode = !1, this.onWillSave = this._onWillSave.event, this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidChangeContent = this._onDidChangeContent.event, this.onDidSave = this._onDidSave.event, this._registerWorkingCopy(), this._loadContent(), this._autoSaveScheduler = new sc(() => {
            if (this.isDirty()) {
              if (this._inConflictMode || this._composerPlanService.isPlanBeingStreamed(this._resource)) return;
              this.save(0, {
                reason: 2
              }).catch(c => {});
            }
          }, 500), this._disposables.add(this._autoSaveScheduler);
        }
        get typeId() {
          return _9.TypeID;
        }
        get editorId() {
          return _9.EditorID;
        }
        get resource() {
          return this._resource;
        }
        getName() {
          return du(this._resource.path);
        }
        getIcon() {
          return Oe.library;
        }
        isDirty() {
          return this._isBodyDirty() || this._frontmatterIsDirty;
        }
        _isBodyDirty() {
          return this._bodyModel ? this._bodyModel.getAlternativeVersionId() !== this._savedBodyVersionId : !1;
        }
        isModified() {
          return this.isDirty();
        }
        isReadonly() {
          return !1;
        }
        isSaving() {
          return !1;
        }
        hasCapability(e) {
          return !1;
        }
        getResource() {
          return this._resource;
        }
        setContent(e) {
          if (!this._bodyModel) {
            console.warn("[MarkdownPlanEditorInput] setContent called before model created");
            return;
          }
          this._bodyModel.getValue() !== e && this._bodyModel.setValue(e);
        }
        applyExternalBodyUpdate(e) {
          if (this._bodyModel) {
            this._ignoreBodyModelDirtyEvents = !0;
            try {
              this._bodyModel.getValue() !== e && this._bodyModel.setValue(e), this._savedBodyVersionId = this._bodyModel.getAlternativeVersionId();
            } finally {
              this._ignoreBodyModelDirtyEvents = !1;
            }
            this._composerPlanService.isPlanBeingStreamed(this._resource) || this._updateDirtyState();
          }
        }
        getContent() {
          return this._bodyModel ? this._bodyModel.getValue() : "";
        }
        getBodyModel() {
          return this._bodyModel;
        }
        setFrontmatterDirty(e) {
          this._frontmatterIsDirty = e, this._updateDirtyState(), e && (this._composerPlanService.isPlanBeingStreamed(this._resource) || this._autoSaveScheduler.schedule());
        }
        isFrontmatterDirty() {
          return this._frontmatterIsDirty;
        }
        setConflictMode(e) {
          this._inConflictMode = e;
        }
        getCachedFrontmatter() {
          return this._cachedFrontmatter;
        }
        setCachedFrontmatter(e) {
          this._cachedFrontmatter = e;
        }
        _updateDirtyState() {
          const e = this.isDirty();
          e || (this._inConflictMode = !1), this._lastReportedDirty !== e && (this._lastReportedDirty = e, this._onDidChangeDirty.fire());
        }
        _setupModelListeners() {
          this.isDisposed() || !this._bodyModel || (this._bodyModelDisposables.clear(), this._bodyModelDisposables.add(this._bodyModel.onDidChangeContent(() => {
            this._onDidChangeContent.fire(), !this._ignoreBodyModelDirtyEvents && !this._composerPlanService.isPlanBeingStreamed(this._resource) && (this._updateDirtyState(), this._autoSaveScheduler.schedule());
          })));
        }
        async _loadContent() {
          try {
            const e = await this._fileService.readFile(this._resource);
            if (this.isDisposed()) return;
            let t = e.value.toString();
            const n = await this._migrateOldFormatIfNeeded(t);
            if (this.isDisposed()) return;
            n && (t = n);
            const i = m$e(t);
            let r, s;
            i ? (r = i.body, s = {
              name: i.frontmatter.name || "Untitled Plan",
              overview: i.frontmatter.overview || "",
              todos: i.frontmatter.todos || [],
              isProject: i.frontmatter.isProject,
              phases: i.frontmatter.phases
            }) : (r = t, s = {
              name: "Untitled Plan",
              overview: "",
              todos: []
            });
            const o = this._normalizeMarkdownBody(r);
            this._cachedFrontmatter = s, this._createOrUpdateBodyModel(o);
          } catch {
            if (this.isDisposed()) return;
            this._cachedFrontmatter = {
              name: "Untitled Plan",
              overview: "",
              todos: []
            }, this._createOrUpdateBodyModel("");
          }
        }
        _normalizeMarkdownBody(e) {
          return e.replace(/\r\n/g, `
`);
        }
        _createOrUpdateBodyModel(e) {
          if (this.isDisposed()) return;
          const t = this._resource.with({
            scheme: "plan-body",
            query: this._resource.toString()
          });
          let n = this._modelService.getModel(t);
          if (n) {
            this._ignoreBodyModelDirtyEvents = !0;
            try {
              n.getValue() !== e && n.setValue(e);
            } finally {
              this._ignoreBodyModelDirtyEvents = !1;
            }
          } else n = this._modelService.createModel(e, null, t, !1);
          this._bodyModel = n, this._savedBodyVersionId = n.getAlternativeVersionId(), this._frontmatterIsDirty = !1, this._setupModelListeners(), this._updateDirtyState();
        }
        async _migrateOldFormatIfNeeded(e) {
          if (e.trimStart().startsWith("---") && m$e(e)) return;
          const t = e.split(`
`);
          let n,
            i = -1;
          for (let p = 0; p < Math.min(5, t.length); p++) {
            const g = t[p].match(/<!-- ([^\s]+)(?: [^\s]+)?(?: \d+)? -->/);
            if (g) {
              n = g[1], i = p;
              break;
            }
          }
          if (!n || i === -1) return;
          console.log("[MarkdownPlanEditorInput] Migrating old plan format for composer:", n);
          let s = t.slice(i + 1).join(`
`).trim(),
            o = "Untitled Plan";
          const a = s.match(/^#\s+(.+)$/m);
          a && (o = a[1].trim());
          const c = [],
            l = s.match(/### To-dos\s*([\s\S]*?)(?=\n##|\n$|$)/);
          if (l) {
            const g = l[1].split(`
`);
            for (const f of g) {
              const v = f.match(/^- \[([ x])\] (.+)$/);
              v && c.push({
                id: zn(),
                content: v[2].trim(),
                status: v[1] === "x" ? "completed" : "pending",
                dependencies: []
              });
            }
            s = s.replace(/### To-dos\s*([\s\S]*?)(?=\n##|\n$|$)/, "").trim();
          }
          const h = g$e({
            name: o,
            overview: "",
            todos: c
          }) + `

` + s;
          try {
            await this._fileService.writeFile(this._resource, Ai.fromString(h)), console.log("[MarkdownPlanEditorInput] Migration complete, wrote new format to:", this._resource.toString()), await this._planStorageService.registerExistingPlan(this._resource, n), console.log("[MarkdownPlanEditorInput] Registered migrated plan in registry");
          } catch (p) {
            console.error("[MarkdownPlanEditorInput] Failed to migrate plan:", p);
            return;
          }
          return h;
        }
        _registerWorkingCopy() {
          const e = this,
            t = new class {
              constructor() {
                this.typeId = "markdownPlan", this.resource = e._resource, this.capabilities = 0, this.onDidChangeDirty = e._onDidChangeDirty.event, this.onDidChangeContent = e._onDidChangeContent.event, this.onDidSave = e._onDidSave.event;
              }
              get name() {
                return du(e._resource.path);
              }
              isDirty() {
                return e.isDirty();
              }
              isModified() {
                return e.isDirty();
              }
              backup(n) {
                return Promise.resolve({
                  resource: e._resource,
                  meta: {
                    content: e.getContent()
                  }
                });
              }
              save(n) {
                return e.save(0, n).then(i => !!i);
              }
              revert(n) {
                return e.revert(0, n);
              }
            }();
          this._disposables.add(this._workingCopyService.registerWorkingCopy(t));
        }
        async save(e, t) {
          if (this._autoSaveScheduler.cancel?.(), this._composerPlanService.isPlanBeingStreamed(this._resource)) return this;
          try {
            this._onWillSave.fire();
            let n = await this._composerPlanService.getRegistryEntry(this._resource);
            n || (n = await this._planStorageService.registerExistingPlan(this._resource));
            const i = await this.getComposerId(),
              r = this.getContent();
            if (await this._composerPlanService.updatePlanFileContent(this._resource, r, i ?? void 0), this._bodyModel && (this._savedBodyVersionId = this._bodyModel.getAlternativeVersionId()), this._frontmatterIsDirty = !1, this._inConflictMode = !1, this._updateDirtyState(), this._onDidSave.fire({
              reason: t?.reason
            }), i) {
              const s = this._composerDataService.getComposerDataIfLoaded(i);
              this._analyticsService.trackEvent("composer.plan_mode.plan_manually_edited", {
                mode: "rich",
                composerId: i,
                invocationID: s?.latestChatGenerationUUID
              });
            }
            return this;
          } catch (n) {
            throw console.error("Error saving markdown plan:", n), n;
          }
        }
        async getComposerId() {
          try {
            const e = await this._composerPlanService.getRegistryEntry(this._resource);
            if (e) return e.editedBy[e.editedBy.length - 1] || e.createdBy;
          } catch {}
          return null;
        }
        async revert(e, t) {
          try {
            await this._loadContent(), this._inConflictMode = !1, this._updateDirtyState();
          } catch (n) {
            throw console.error("Error reverting markdown plan:", n), n;
          }
        }
        static create(e) {
          throw new Error("Use instantiationService.createInstance(MarkdownPlanEditorInput, resource) instead");
        }
        async resolve() {
          return null;
        }
        toJSON() {
          return {
            resource: this._resource.toString()
          };
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: _9.EditorID
            }
          };
        }
        matches(e) {
          return super.matches(e) ? !0 : e instanceof _9 ? e.resource.toString() === this.resource.toString() : !1;
        }
        dispose() {
          if (this._bodyModel) {
            const e = this._bodyModel.uri;
            this._bodyModel = null, this._modelService.destroyModel(e);
          }
          this._disposables.dispose(), super.dispose();
        }
      }, _9.TypeID = "workbench.input.markdownPlan", _9.EditorID = "workbench.editor.markdownPlan", _9 = re([C(1, Mi), C(2, VM), C(3, Yo), C(4, Qs), C(5, Air), C(6, sKt), C(7, yc)], _9), iJh = class extends Ee {
        constructor() {
          super();
        }
        canSerialize(e) {
          return e instanceof _9 ? e.resource.scheme !== ft.cursorPlan : !1;
        }
        serialize(e) {
          if (e instanceof _9 && e.resource.scheme !== ft.cursorPlan) return JSON.stringify(e.toJSON());
        }
        deserialize(e, t) {
          try {
            const n = JSON.parse(t);
            if (n.resource) {
              const i = Ae.parse(n.resource);
              return e.createInstance(_9, i);
            }
          } catch (n) {
            console.error("Error deserializing MarkdownPlanEditorInput:", n);
          }
        }
      };
    }
  }),
  jUn,
  Cpe,
  elr,
  VUn = W({
    "planEditorModeService.js"() {
      "use strict";

      I(), we(), Qt(), nt(), Mn(), Wi(), Na(), $i(), Gc(), Nc(), GUn(), Ct(), jUn = vn("planEditorModeService"), Cpe = {
        RICH: "rich",
        RAW: "raw"
      }, elr = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._fileService = e, this._reactiveStorageService = t, this._editorService = n, this._editorGroupsService = i, this._onDidModeChange = this._register(new be()), this.onDidModeChange = this._onDidModeChange.event, this._cleanupStalePreferences();
        }
        get _preferences() {
          return this._reactiveStorageService.applicationUserPersistentStorage.planEditorModePreferences || {};
        }
        _setPreferences(e) {
          this._reactiveStorageService.setApplicationUserPersistentStorage("planEditorModePreferences", e);
        }
        getMode(e) {
          return this._preferences[e.toString()] ?? Cpe.RICH;
        }
        setMode(e, t) {
          const n = e.toString();
          this._preferences[n] !== t && (this._setPreferences({
            ...this._preferences,
            [n]: t
          }), this._onDidModeChange.fire({
            uri: e,
            mode: t
          }));
        }
        async switchEditorMode(e, t) {
          this.setMode(e, t);
          const n = this._editorGroupsService.activeGroup,
            i = this._editorService.activeEditor;
          if (!i) return;
          const r = t === Cpe.RAW ? yS.id : _9.EditorID;
          await this._editorService.replaceEditors([{
            editor: i,
            replacement: {
              resource: e,
              options: {
                override: r
              }
            }
          }], n);
        }
        async _cleanupStalePreferences() {
          const e = this._preferences;
          if (Object.keys(e).length === 0) return;
          const t = {};
          let n = !1;
          await Promise.all(Object.entries(e).map(async ([i, r]) => {
            try {
              const s = Ae.parse(i);
              (await this._fileService.exists(s)) ? t[i] = r : n = !0;
            } catch {
              n = !0;
            }
          })), n && this._setPreferences(t);
        }
      }, elr = re([C(0, Mi), C(1, Co), C(2, hn), C(3, ys)], elr), un(jUn, elr, 1);
    }
  }),
  f5o,
  tlr,
  nW_ = W({
    "p2p-referrals.ts"() {
      I(), f5o = "legacy_settings_sidebar", tlr = "legacy_settings_modal";
    }
  });
async function iW_(e) {
  try {
    const n = await (await e.dashboardClient()).getP2PReferralStatus(new hco());
    return rW_(n);
  } catch {
    return;
  }
}
function rW_(e) {
  return {
    isEligible: e.isEligible === !0,
    rewardLabel: sW_(e),
    urlPath: e.urlPath ?? "",
    description: e.description ?? "",
    capWindowLabel: e.capWindowLabel ?? "",
    remainingCap: e.remainingCap,
    successfulReferrals: e.successfulReferrals
  };
}
function sW_(e) {
  if (e.referrerMode !== "flat" || e.referrerCreditCents <= 0) return;
  const t = e.referrerCreditCents,
    n = t / 100,
    i = t % 100 !== 0;
  return `$${n.toFixed(i ? 2 : 0)}`;
}
function oW_(e) {
  return "Refer friends, earn up to $250";
}
var v5o = W({
    "p2pReferralStatus.js"() {
      "use strict";

      I(), $u(), nW_();
    }
  }),
  nlr,
  ilr,
  _5o = W({
    "p2pReferralStatusService.js"() {
      "use strict";

      I(), we(), Ya(), Mn(), nt(), wo(), v5o(), nlr = vn("p2pReferralStatusService"), ilr = class extends Ee {
        constructor(e) {
          super(), this._authenticationService = e, this._status = Qo("p2pReferralCtaStatus", void 0), this.status = this._status, this._fetchSeq = 0;
          const t = () => this._refresh();
          this._authenticationService.addLoginChangedListener(t), this._register({
            dispose: () => this._authenticationService.removeLoginChangedListener(t)
          }), this._refresh();
        }
        _refresh() {
          const e = ++this._fetchSeq;
          if (!this._authenticationService.isAuthenticated()) {
            this._status.set(void 0, void 0);
            return;
          }
          (async () => {
            const n = await iW_(this._authenticationService);
            this._fetchSeq === e && this._status.set(n, void 0);
          })();
        }
      }, ilr = re([C(0, Xs)], ilr), un(nlr, ilr, 1);
    }
  }),
  JYt,
  lEt,
  qUn = W({
    "urlOpenToastService.js"() {
      "use strict";

      I(), zo(), we(), nt(), Mn(), tr(), sd(), Vn(), ut(), JYt = Zu("urlOpenToastService"), lEt = class extends Ee {
        constructor(e, t) {
          super(), this._notificationService = e, this._storageService = t, this._shownOrigins = new Set();
        }
        showUrlOpenToast(e) {
          if (!this._storageService.getBoolean(lEt.NEVER_SHOW_AGAIN_ID, -1, !1)) {
            let t;
            try {
              t = new URL(e).origin;
            } catch {
              t = void 0;
            }
            if (t !== void 0 && t !== "null") {
              if (this._shownOrigins.has(t)) return;
              this._shownOrigins.add(t);
            }
          }
          this._notificationService.notify({
            severity: _i.Info,
            message: k(12224, null, e),
            actions: {
              primary: [uh({
                id: "urlOpenToast.dontOpen",
                label: k(12225, null),
                run: () => {
                  const t = Rh(this._storageService, "autoOpenLocalhostUrls");
                  t.set(!1, void 0), t.dispose();
                }
              })]
            },
            neverShowAgain: {
              id: lEt.NEVER_SHOW_AGAIN_ID,
              scope: mue.APPLICATION,
              isSecondary: !1
            }
          });
        }
      }, lEt.NEVER_SHOW_AGAIN_ID = "urlOpenToast.neverShowAgainv1", lEt = re([C(0, pi), C(1, _n)], lEt), un(JYt, lEt, 1, 1);
    }
  });
function aW_(e, t) {
  const n = e.get(hn),
    i = e.get(xa),
    r = e.get(VM);
  return new Promise(s => {
    let o = [...t];
    const a = n.onDidCloseEditor(async c => {
      if (c.context === qV.MOVE) return;
      let l = Cd.getOriginalUri(c.editor, {
          supportSideBySide: Qd.PRIMARY
        }),
        u = Cd.getOriginalUri(c.editor, {
          supportSideBySide: Qd.SECONDARY
        });
      if (c.context === qV.REPLACE) {
        const h = Cd.getOriginalUri(n.activeEditor, {
            supportSideBySide: Qd.PRIMARY
          }),
          p = Cd.getOriginalUri(n.activeEditor, {
            supportSideBySide: Qd.SECONDARY
          });
        i.extUri.isEqual(l, h) && (l = void 0), i.extUri.isEqual(u, p) && (u = void 0);
      }
      if (o = o.filter(h => !(i.extUri.isEqual(h, l) || i.extUri.isEqual(h, u) || c.context !== qV.REPLACE && (l?.scheme === ft.untitled && i.extUri.isEqual(h, l.with({
        scheme: h.scheme
      })) || u?.scheme === ft.untitled && i.extUri.isEqual(h, u.with({
        scheme: h.scheme
      }))))), o.length === 0) {
        const h = t.filter(p => r.isDirty(p));
        return h.length > 0 && (await Lm.settled(h.map(async p => await new Promise(g => {
          if (!r.isDirty(p)) return g();
          const f = r.onDidChangeDirty(v => {
            if (!v.isDirty() && i.extUri.isEqual(p, v.resource)) return f.dispose(), g();
          });
        })))), a.dispose(), s();
      }
    });
  });
}
function rlr(e, t, n, i) {
  let r = e.getAriaLabel();
  return n && !n.isPinned(e) && (r = k(3243, null, r)), n?.isSticky(t ?? e) && (r = k(3244, null, r)), n && typeof i == "number" && i > 1 && (r = `${r}, ${n.ariaLabel}`), r;
}
var eXt,
  ZS,
  rJh,
  W0 = W({
    "editor.js"() {
      "use strict";

      I(), ut(), Nc(), pr(), we(), gn(), $i(), ul(), gL(), hi(), Ag(), Ct(), eXt = class Sri {
        constructor(t, n, i) {
          this.ctor = t, this.typeId = n, this.name = i;
        }
        static didInstantiateEditorPane(t) {
          return Sri.instantiatedEditorPanes.has(t);
        }
        static create(t, n, i) {
          return new Sri(t, n, i);
        }
        instantiate(t, n) {
          Sri._onWillInstantiateEditorPane.fire({
            typeId: this.typeId
          });
          const i = t.createInstance(this.ctor, n);
          return Sri.instantiatedEditorPanes.add(this.typeId), i;
        }
        describes(t) {
          return t.getId() === this.typeId;
        }
      }, eXt.instantiatedEditorPanes = new Set(), eXt._onWillInstantiateEditorPane = new be(), eXt.onWillInstantiateEditorPane = eXt._onWillInstantiateEditorPane.event, ZS = eXt, rJh = class {
        constructor() {
          this.mapEditorPanesToEditors = new Map();
        }
        registerEditorPane(e, t) {
          return this.mapEditorPanesToEditors.set(e, t), en(() => {
            this.mapEditorPanesToEditors.delete(e);
          });
        }
        getEditorPane(e) {
          const t = this.findEditorPaneDescriptors(e);
          if (t.length !== 0) return t.length === 1 ? t[0] : e.prefersEditorPane(t);
        }
        findEditorPaneDescriptors(e, t) {
          const n = [];
          for (const i of this.mapEditorPanesToEditors.keys()) {
            const r = this.mapEditorPanesToEditors.get(i) || [];
            for (const s of r) {
              const o = s.ctor;
              if (!t && e.constructor === o) {
                n.push(i);
                break;
              } else if (t && e instanceof o) {
                n.push(i);
                break;
              }
            }
          }
          return !t && n.length === 0 ? this.findEditorPaneDescriptors(e, !0) : n;
        }
        getEditorPaneByType(e) {
          return ba.find(this.mapEditorPanesToEditors.keys(), t => t.typeId === e);
        }
        getEditorPanes() {
          return Array.from(this.mapEditorPanesToEditors.keys());
        }
        getEditors() {
          const e = [];
          for (const t of this.mapEditorPanesToEditors.keys()) {
            const n = this.mapEditorPanesToEditors.get(t);
            n && e.push(...n.map(i => i.ctor));
          }
          return e;
        }
      }, yn.add(Bh.EditorPane, new rJh());
    }
  }),
  tXt,
  b9,
  slr,
  Iz = W({
    "memento.js"() {
      "use strict";

      I(), Ir(), ii(), tXt = class _K {
        constructor(t, n) {
          this.storageService = n, this.id = _K.COMMON_PREFIX + t;
        }
        getMemento(t, n) {
          switch (t) {
            case 1:
              {
                let i = _K.workspaceMementos.get(this.storageService);
                i || (i = new Map(), _K.workspaceMementos.set(this.storageService, i));
                let r = i.get(this.id);
                return r || (r = new slr(this.id, t, n, this.storageService), i.set(this.id, r)), r.getMemento();
              }
            case 0:
              {
                let i = _K.profileMementos.get(this.id);
                return i || (i = new slr(this.id, t, n, this.storageService), _K.profileMementos.set(this.id, i)), i.getMemento();
              }
            case -1:
              {
                let i = _K.applicationMementos.get(this.id);
                return i || (i = new slr(this.id, t, n, this.storageService), _K.applicationMementos.set(this.id, i)), i.getMemento();
              }
          }
        }
        onDidChangeValue(t, n) {
          return this.storageService.onDidChangeValue(t, this.id, n);
        }
        saveMemento() {
          _K.workspaceMementos.get(this.storageService)?.get(this.id)?.save(), _K.profileMementos.get(this.id)?.save(), _K.applicationMementos.get(this.id)?.save();
        }
        reloadMemento(t) {
          let n;
          switch (t) {
            case -1:
              n = _K.applicationMementos.get(this.id);
              break;
            case 0:
              n = _K.profileMementos.get(this.id);
              break;
            case 1:
              n = _K.workspaceMementos.get(this.storageService)?.get(this.id);
              break;
          }
          n?.reload();
        }
        static clear(t) {
          switch (t) {
            case 1:
              _K.workspaceMementos = new WeakMap();
              break;
            case 0:
              _K.profileMementos.clear();
              break;
            case -1:
              _K.applicationMementos.clear();
              break;
          }
        }
      }, tXt.applicationMementos = new Map(), tXt.profileMementos = new Map(), tXt.workspaceMementos = new WeakMap(), tXt.COMMON_PREFIX = "memento/", b9 = tXt, slr = class {
        constructor(e, t, n, i) {
          this.id = e, this.scope = t, this.target = n, this.storageService = i, this.mementoObj = this.doLoad();
        }
        doLoad() {
          try {
            return this.storageService.getObject(this.id, this.scope, {});
          } catch (e) {
            Vr(`[memento]: failed to parse contents: ${e} (id: ${this.id}, scope: ${this.scope}, contents: ${this.storageService.get(this.id, this.scope)})`);
          }
          return {};
        }
        getMemento() {
          return this.mementoObj;
        }
        reload() {
          for (const e of Object.getOwnPropertyNames(this.mementoObj)) delete this.mementoObj[e];
          Object.assign(this.mementoObj, this.doLoad());
        }
        save() {
          Ofe(this.mementoObj) ? this.storageService.remove(this.id, this.scope) : this.storageService.store(this.id, this.mementoObj, this.scope, this.target);
        }
      };
    }
  }),
  nXt,
  olr = W({
    "component.js"() {
      "use strict";

      I(), Iz(), us(), nXt = class extends GW {
        constructor(e, t, n) {
          super(t), this.id = e, this.memento = new b9(this.id, n), this._register(n.onWillSaveState(() => {
            this.saveState(), this.memento.saveMemento();
          }));
        }
        getId() {
          return this.id;
        }
        getMemento(e, t) {
          return this.memento.getMemento(e, t);
        }
        reloadMemento(e) {
          return this.memento.reloadMemento(e);
        }
        onDidChangeMementoValue(e, t) {
          return this.memento.onDidChangeValue(e, t);
        }
        saveState() {}
      };
    }
  }),
  b5o,
  sJh,
  oJh,
  aJh = W({
    "composite.js"() {
      "use strict";

      I(), zo(), olr(), Ct(), Jt(), we(), Ir(), b5o = class extends nXt {
        constructor(e, t, n) {
          super(e, t, n), this._onTitleAreaUpdate = this._register(new be()), this.onTitleAreaUpdate = this._onTitleAreaUpdate.event, this._hasFocus = !1, this.visible = !1;
        }
        get onDidFocus() {
          return this._onDidFocus || (this._onDidFocus = this.registerFocusTrackEvents().onDidFocus), this._onDidFocus.event;
        }
        get onDidBlur() {
          return this._onDidBlur || (this._onDidBlur = this.registerFocusTrackEvents().onDidBlur), this._onDidBlur.event;
        }
        hasFocus() {
          return this._hasFocus;
        }
        registerFocusTrackEvents() {
          const e = al(this.getContainer()),
            t = this._register(uw(e)),
            n = this._onDidFocus = this._register(new be());
          this._register(t.onDidFocus(() => {
            this._hasFocus = !0, n.fire();
          }));
          const i = this._onDidBlur = this._register(new be());
          return this._register(t.onDidBlur(() => {
            this._hasFocus = !1, i.fire();
          })), {
            onDidFocus: n,
            onDidBlur: i
          };
        }
        getTitle() {}
        create(e) {
          this.parent = e;
        }
        getContainer() {
          return this.parent;
        }
        setVisible(e) {
          this.visible !== !!e && (this.visible = e);
        }
        focus() {}
        getMenuIds() {
          return [];
        }
        getActions() {
          return [];
        }
        getSecondaryActions() {
          return [];
        }
        getContextMenuActions() {
          return [];
        }
        getActionViewItem(e, t) {}
        getActionsContext() {
          return null;
        }
        getActionRunner() {
          return this.actionRunner || (this.actionRunner = this._register(new fA())), this.actionRunner;
        }
        updateTitleArea() {
          this._onTitleAreaUpdate.fire();
        }
        isVisible() {
          return this.visible;
        }
        getControl() {}
      }, sJh = class {
        constructor(e, t, n, i, r, s) {
          this.ctor = e, this.id = t, this.name = n, this.cssClass = i, this.order = r, this.requestedIndex = s;
        }
        instantiate(e) {
          return e.createInstance(this.ctor);
        }
      }, oJh = class extends Ee {
        constructor() {
          super(...arguments), this._onDidRegister = this._register(new be()), this.onDidRegister = this._onDidRegister.event, this._onDidDeregister = this._register(new be()), this.onDidDeregister = this._onDidDeregister.event, this.composites = [];
        }
        registerComposite(e) {
          this.compositeById(e.id) || (this.composites.push(e), this._onDidRegister.fire(e));
        }
        deregisterComposite(e) {
          const t = this.compositeById(e);
          t && (this.composites.splice(this.composites.indexOf(t), 1), this._onDidDeregister.fire(t));
        }
        getComposite(e) {
          return this.compositeById(e);
        }
        getComposites() {
          return this.composites.slice(0);
        }
        compositeById(e) {
          return this.composites.find(t => t.id === e);
        }
      };
    }
  });
function cJh(e, t) {
  const n = Object.create(null);
  for (const i in e) if (Object.hasOwnProperty.call(e, i)) {
    const r = e[i];
    n[i] = r.verify(t[i]);
  }
  return n;
}
var iXt,
  _L,
  alr,
  lJh,
  dne,
  y5o,
  cW_ = W({
    "verifier.js"() {
      "use strict";

      I(), Ir(), iXt = class {
        constructor(e) {
          this.defaultValue = e;
        }
        verify(e) {
          return this.isType(e) ? e : this.defaultValue;
        }
      }, _L = class extends iXt {
        isType(e) {
          return typeof e == "boolean";
        }
      }, alr = class extends iXt {
        isType(e) {
          return typeof e == "number";
        }
      }, lJh = class extends iXt {
        isType(e) {
          return e instanceof Set;
        }
      }, dne = class extends iXt {
        constructor(e, t) {
          super(e), this.allowedValues = t;
        }
        isType(e) {
          return this.allowedValues.includes(e);
        }
      }, y5o = class extends iXt {
        constructor(e, t) {
          super(e), this.verifier = t;
        }
        verify(e) {
          return this.isType(e) ? cJh(this.verifier, e) : this.defaultValue;
        }
        isType(e) {
          return up(e);
        }
      };
    }
  });
function lW_(e) {
  return e.affectsConfiguration("workbench.editor") || e.affectsConfiguration("workbench.iconTheme") || e.affectsConfiguration("window.density");
}
function uJh(e, t) {
  const n = {
      ...Yb,
      hasIcons: t.getFileIconTheme().hasFileIcons
    },
    i = e.getValue();
  if (i?.workbench?.editor) if (Object.assign(n, i.workbench.editor), up(i.workbench.editor.autoLockGroups)) {
    n.autoLockGroups = Yb.autoLockGroups;
    for (const [s, o] of Object.entries(i.workbench.editor.autoLockGroups)) o === !0 && n.autoLockGroups.add(s);
  } else n.autoLockGroups = Yb.autoLockGroups;
  const r = e.getValue();
  return r?.window?.density?.editorTabHeight && (n.tabHeight = r.window.density.editorTabHeight), uW_(n);
}