var Xlt,
  D2,
  cvs,
  Qlt = L({
    "markdownEditorModeService.js"() {
      "use strict";

      E(), Ve(), kt(), Un(), $o(), Nd(), cd(), rMn(), ovs(), sXt(), qt(), rMi(), Xlt = Qn("markdownEditorModeService"), D2 = {
        RICH: "rich",
        RAW: "raw"
      }, cvs = class extends at {
        constructor(t, e, n) {
          super(), this._preferenceService = t, this._editorService = e, this._editorGroupsService = n, this._onDidModeChange = this._register(new Ze()), this.onDidModeChange = this._onDidModeChange.event, this._register(this._preferenceService.onDidModeChange(i => {
            i.key === KD.MARKDOWN_EDITOR && this._onDidModeChange.fire({
              uri: i.uri,
              mode: i.mode
            });
          }));
        }
        getMode(t, e) {
          return this._preferenceService.getMode(KD.MARKDOWN_EDITOR, t, {
            defaultWhenUnset: e?.defaultWhenUnset ?? lVf(t)
          });
        }
        setMode(t, e) {
          this._preferenceService.setMode(KD.MARKDOWN_EDITOR, t, e);
        }
        async switchEditorMode(t, e) {
          this.setMode(t, e);
          const n = this._editorGroupsService.activeGroup,
            i = this._editorService.activeEditor;
          if (!i) return;
          const r = e === D2.RAW ? lT.id : rXt(t) ? yVe.EditorID : OG.EditorID;
          await this._editorService.replaceEditors([{
            editor: i,
            forceReplaceDirty: !0,
            replacement: {
              resource: t,
              options: {
                override: r
              }
            }
          }], n);
        }
      }, cvs = Ae([F(0, iMi), F(1, mr), F(2, wa)], cvs), Cn(Xlt, cvs, 1);
    }
  }),
  N$,
  cVf,
  sMi = L({
    "markdownPlanEditorInput.js"() {
      "use strict";

      E(), BO(), vs(), Ve(), Sn(), Gl(), G4(), fs(), za(), qt(), Ss(), Yi(), Xn(), Hl(), vds(), sMe(), ta(), Ep(), N$ = class extends MA {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this._resource = t, this._fileService = e, this._workingCopyService = n, this._analyticsService = i, this._composerDataService = r, this._composerPlanService = s, this._planStorageService = o, this._modelService = a, this._onDidChangeDirty = this._register(new Ze()), this._onDidChangeContent = this._register(new Ze()), this._onDidSave = this._register(new Ze()), this._onWillSave = this._register(new Ze()), this._disposables = this._register(new Pt()), this._bodyModelDisposables = this._register(new Pt()), this._lastReportedDirty = !1, this._bodyModel = null, this._savedBodyVersionId = 0, this._ignoreBodyModelDirtyEvents = !1, this._frontmatterIsDirty = !1, this._cachedFrontmatter = null, this._inConflictMode = !1, this.onWillSave = this._onWillSave.event, this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidChangeContent = this._onDidChangeContent.event, this.onDidSave = this._onDidSave.event, this._registerWorkingCopy(), this._loadContent(), this._autoSaveScheduler = new Wu(() => {
            if (this.isDirty()) {
              if (this._inConflictMode || this._composerPlanService.isPlanBeingStreamed(this._resource)) return;
              this.save(0, {
                reason: 2
              }).catch(l => {});
            }
          }, 500), this._disposables.add(this._autoSaveScheduler);
        }
        get typeId() {
          return N$.TypeID;
        }
        get editorId() {
          return N$.EditorID;
        }
        get resource() {
          return this._resource;
        }
        getName() {
          return Yu(this._resource.path);
        }
        getIcon() {
          return yt.library;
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
        hasCapability(t) {
          return !1;
        }
        getResource() {
          return this._resource;
        }
        setContent(t) {
          if (!this._bodyModel) {
            console.warn("[MarkdownPlanEditorInput] setContent called before model created");
            return;
          }
          this._bodyModel.getValue() !== t && this._bodyModel.setValue(t);
        }
        applyExternalBodyUpdate(t) {
          if (this._bodyModel) {
            this._ignoreBodyModelDirtyEvents = !0;
            try {
              this._bodyModel.getValue() !== t && this._bodyModel.setValue(t), this._savedBodyVersionId = this._bodyModel.getAlternativeVersionId();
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
        setFrontmatterDirty(t) {
          this._frontmatterIsDirty = t, this._updateDirtyState(), t && (this._composerPlanService.isPlanBeingStreamed(this._resource) || this._autoSaveScheduler.schedule());
        }
        isFrontmatterDirty() {
          return this._frontmatterIsDirty;
        }
        setConflictMode(t) {
          this._inConflictMode = t;
        }
        getCachedFrontmatter() {
          return this._cachedFrontmatter;
        }
        setCachedFrontmatter(t) {
          this._cachedFrontmatter = t;
        }
        _updateDirtyState() {
          const t = this.isDirty();
          t || (this._inConflictMode = !1), this._lastReportedDirty !== t && (this._lastReportedDirty = t, this._onDidChangeDirty.fire());
        }
        _setupModelListeners() {
          this.isDisposed() || !this._bodyModel || (this._bodyModelDisposables.clear(), this._bodyModelDisposables.add(this._bodyModel.onDidChangeContent(() => {
            this._onDidChangeContent.fire(), !this._ignoreBodyModelDirtyEvents && !this._composerPlanService.isPlanBeingStreamed(this._resource) && (this._updateDirtyState(), this._autoSaveScheduler.schedule());
          })));
        }
        async _loadContent() {
          try {
            const t = await this._fileService.readFile(this._resource);
            if (this.isDisposed()) return;
            let e = t.value.toString();
            const n = await this._migrateOldFormatIfNeeded(e);
            if (this.isDisposed()) return;
            n && (e = n);
            const i = Uze(e);
            let r, s;
            i ? (r = i.body, s = {
              name: i.frontmatter.name || "Untitled Plan",
              overview: i.frontmatter.overview || "",
              todos: i.frontmatter.todos || [],
              isProject: i.frontmatter.isProject,
              phases: i.frontmatter.phases
            }) : (r = e, s = {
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
        _normalizeMarkdownBody(t) {
          return t.replace(/\r\n/g, `
`);
        }
        _createOrUpdateBodyModel(t) {
          if (this.isDisposed()) return;
          const e = this._resource.with({
            scheme: "plan-body",
            query: this._resource.toString()
          });
          let n = this._modelService.getModel(e);
          if (n) {
            this._ignoreBodyModelDirtyEvents = !0;
            try {
              n.getValue() !== t && n.setValue(t);
            } finally {
              this._ignoreBodyModelDirtyEvents = !1;
            }
          } else n = this._modelService.createModel(t, null, e, !1);
          this._bodyModel = n, this._savedBodyVersionId = n.getAlternativeVersionId(), this._frontmatterIsDirty = !1, this._setupModelListeners(), this._updateDirtyState();
        }
        async _migrateOldFormatIfNeeded(t) {
          if (t.trimStart().startsWith("---") && Uze(t)) return;
          const e = t.split(`
`);
          let n,
            i = -1;
          for (let h = 0; h < Math.min(5, e.length); h++) {
            const p = e[h].match(/<!-- ([^\s]+)(?: [^\s]+)?(?: \d+)? -->/);
            if (p) {
              n = p[1], i = h;
              break;
            }
          }
          if (!n || i === -1) return;
          console.log("[MarkdownPlanEditorInput] Migrating old plan format for composer:", n);
          let s = e.slice(i + 1).join(`
`).trim(),
            o = "Untitled Plan";
          const a = s.match(/^#\s+(.+)$/m);
          a && (o = a[1].trim());
          const l = [],
            c = s.match(/### To-dos\s*([\s\S]*?)(?=\n##|\n$|$)/);
          if (c) {
            const p = c[1].split(`
`);
            for (const f of p) {
              const g = f.match(/^- \[([ x])\] (.+)$/);
              g && l.push({
                id: xi(),
                content: g[2].trim(),
                status: g[1] === "x" ? "completed" : "pending",
                dependencies: []
              });
            }
            s = s.replace(/### To-dos\s*([\s\S]*?)(?=\n##|\n$|$)/, "").trim();
          }
          const d = jze({
            name: o,
            overview: "",
            todos: l
          }) + `

` + s;
          try {
            await this._fileService.writeFile(this._resource, Ar.fromString(d)), console.log("[MarkdownPlanEditorInput] Migration complete, wrote new format to:", this._resource.toString()), await this._planStorageService.registerExistingPlan(this._resource, n), console.log("[MarkdownPlanEditorInput] Registered migrated plan in registry");
          } catch (h) {
            console.error("[MarkdownPlanEditorInput] Failed to migrate plan:", h);
            return;
          }
          return d;
        }
        _registerWorkingCopy() {
          const t = this,
            e = new class {
              constructor() {
                this.typeId = "markdownPlan", this.resource = t._resource, this.capabilities = 0, this.onDidChangeDirty = t._onDidChangeDirty.event, this.onDidChangeContent = t._onDidChangeContent.event, this.onDidSave = t._onDidSave.event;
              }
              get name() {
                return Yu(t._resource.path);
              }
              isDirty() {
                return t.isDirty();
              }
              isModified() {
                return t.isDirty();
              }
              backup(n) {
                return Promise.resolve({
                  resource: t._resource,
                  meta: {
                    content: t.getContent()
                  }
                });
              }
              save(n) {
                return t.save(0, n).then(i => !!i);
              }
              revert(n) {
                return t.revert(0, n);
              }
            }();
          this._disposables.add(this._workingCopyService.registerWorkingCopy(e));
        }
        async save(t, e) {
          if (this._autoSaveScheduler.cancel?.(), this._composerPlanService.isPlanBeingStreamed(this._resource)) return this;
          try {
            this._onWillSave.fire();
            let n = await this._composerPlanService.getRegistryEntry(this._resource);
            n || (n = await this._planStorageService.registerExistingPlan(this._resource));
            const i = await this.getComposerId(),
              r = this.getContent();
            if (await this._composerPlanService.updatePlanFileContent(this._resource, r, i ?? void 0), this._bodyModel && (this._savedBodyVersionId = this._bodyModel.getAlternativeVersionId()), this._frontmatterIsDirty = !1, this._inConflictMode = !1, this._updateDirtyState(), this._onDidSave.fire({
              reason: e?.reason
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
            const t = await this._composerPlanService.getRegistryEntry(this._resource);
            if (t) return t.editedBy[t.editedBy.length - 1] || t.createdBy;
          } catch {}
          return null;
        }
        async revert(t, e) {
          try {
            await this._loadContent(), this._inConflictMode = !1, this._updateDirtyState();
          } catch (n) {
            throw console.error("Error reverting markdown plan:", n), n;
          }
        }
        static create(t) {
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
              override: N$.EditorID
            }
          };
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof N$ ? t.resource.toString() === this.resource.toString() : !1;
        }
        dispose() {
          if (this._bodyModel) {
            const t = this._bodyModel.uri;
            this._bodyModel = null, this._modelService.destroyModel(t);
          }
          this._disposables.dispose(), super.dispose();
        }
      }, N$.TypeID = "workbench.input.markdownPlan", N$.EditorID = "workbench.editor.markdownPlan", N$ = Ae([F(1, Vr), F(2, i5), F(3, Zr), F(4, no), F(5, o2n), F(6, qKt), F(7, ld)], N$), cVf = class extends at {
        constructor() {
          super();
        }
        canSerialize(t) {
          return t instanceof N$ ? t.resource.scheme !== Mt.cursorPlan : !1;
        }
        serialize(t) {
          if (t instanceof N$ && t.resource.scheme !== Mt.cursorPlan) return JSON.stringify(t.toJSON());
        }
        deserialize(t, e) {
          try {
            const n = JSON.parse(e);
            if (n.resource) {
              const i = st.parse(n.resource);
              return t.createInstance(N$, i);
            }
          } catch (n) {
            console.error("Error deserializing MarkdownPlanEditorInput:", n);
          }
        }
      };
    }
  }),
  oMi,
  TTe,
  uvs,
  aMi = L({
    "planEditorModeService.js"() {
      "use strict";

      E(), Ve(), Sn(), kt(), Un(), fs(), Ja(), $o(), Nd(), cd(), sMi(), qt(), oMi = Qn("planEditorModeService"), TTe = {
        RICH: "rich",
        RAW: "raw"
      }, uvs = class extends at {
        constructor(t, e, n, i) {
          super(), this._fileService = t, this._reactiveStorageService = e, this._editorService = n, this._editorGroupsService = i, this._onDidModeChange = this._register(new Ze()), this.onDidModeChange = this._onDidModeChange.event, this._cleanupStalePreferences();
        }
        get _preferences() {
          return this._reactiveStorageService.applicationUserPersistentStorage.planEditorModePreferences || {};
        }
        _setPreferences(t) {
          this._reactiveStorageService.setApplicationUserPersistentStorage("planEditorModePreferences", t);
        }
        getMode(t) {
          return this._preferences[t.toString()] ?? TTe.RICH;
        }
        setMode(t, e) {
          const n = t.toString();
          this._preferences[n] !== e && (this._setPreferences({
            ...this._preferences,
            [n]: e
          }), this._onDidModeChange.fire({
            uri: t,
            mode: e
          }));
        }
        async switchEditorMode(t, e) {
          this.setMode(t, e);
          const n = this._editorGroupsService.activeGroup,
            i = this._editorService.activeEditor;
          if (!i) return;
          const r = e === TTe.RAW ? lT.id : N$.EditorID;
          await this._editorService.replaceEditors([{
            editor: i,
            replacement: {
              resource: t,
              options: {
                override: r
              }
            }
          }], n);
        }
        async _cleanupStalePreferences() {
          const t = this._preferences;
          if (Object.keys(t).length === 0) return;
          const e = {};
          let n = !1;
          await Promise.all(Object.entries(t).map(async ([i, r]) => {
            try {
              const s = st.parse(i);
              (await this._fileService.exists(s)) ? e[i] = r : n = !0;
            } catch {
              n = !0;
            }
          })), n && this._setPreferences(e);
        }
      }, uvs = Ae([F(0, Vr), F(1, ia), F(2, mr), F(3, wa)], uvs), Cn(oMi, uvs, 1);
    }
  }),
  JCl,
  eTl,
  dvs,
  hvs,
  Ty0 = L({
    "p2p-referrals.ts"() {
      E(), JCl = "legacy_settings_sidebar", eTl = "glass_sidebar", dvs = "legacy_settings_modal", hvs = "glass_modal";
    }
  });
async function Ey0(t) {
  try {
    const n = await (await t.dashboardClient()).getP2PReferralStatus(new dGa());
    return Iy0(n);
  } catch {
    return;
  }
}
function Iy0(t) {
  return {
    isEligible: t.isEligible === !0,
    rewardLabel: xy0(t),
    urlPath: t.urlPath ?? "",
    description: t.description ?? "",
    capWindowLabel: t.capWindowLabel ?? "",
    remainingCap: t.remainingCap,
    successfulReferrals: t.successfulReferrals
  };
}
function xy0(t) {
  if (t.referrerMode !== "flat" || t.referrerCreditCents <= 0) return;
  const e = t.referrerCreditCents,
    n = e / 100,
    i = e % 100 !== 0;
  return `$${n.toFixed(i ? 2 : 0)}`;
}
function uVf(t) {
  return "Refer friends, earn up to $250";
}
var lMi = L({
    "p2pReferralStatus.js"() {
      "use strict";

      E(), Mu(), Ty0();
    }
  }),
  cMi,
  pvs,
  mvs = L({
    "p2pReferralStatusService.js"() {
      "use strict";

      E(), Ve(), Qc(), Un(), kt(), Rs(), lMi(), cMi = Qn("p2pReferralStatusService"), pvs = class extends at {
        constructor(t) {
          super(), this._authenticationService = t, this._status = Sc("p2pReferralCtaStatus", void 0), this.status = this._status, this._fetchSeq = 0;
          const e = () => this._refresh();
          this._authenticationService.addLoginChangedListener(e), this._register({
            dispose: () => this._authenticationService.removeLoginChangedListener(e)
          }), this._refresh();
        }
        _refresh() {
          const t = ++this._fetchSeq;
          if (!this._authenticationService.isAuthenticated()) {
            this._status.set(void 0, void 0);
            return;
          }
          (async () => {
            const n = await Ey0(this._authenticationService);
            this._fetchSeq === t && this._status.set(n, void 0);
          })();
        }
      }, pvs = Ae([F(0, ts)], pvs), Cn(cMi, pvs, 1);
    }
  }),
  sMn,
  oXt,
  uMi = L({
    "urlOpenToastService.js"() {
      "use strict";

      E(), gu(), Ve(), kt(), Un(), Gs(), wu(), er(), Lt(), sMn = gl("urlOpenToastService"), oXt = class extends at {
        constructor(t, e) {
          super(), this._notificationService = t, this._storageService = e, this._shownOrigins = new Set();
        }
        showUrlOpenToast(t) {
          if (!this._storageService.getBoolean(oXt.NEVER_SHOW_AGAIN_ID, -1, !1)) {
            let e;
            try {
              e = new URL(t).origin;
            } catch {
              e = void 0;
            }
            if (e !== void 0 && e !== "null") {
              if (this._shownOrigins.has(e)) return;
              this._shownOrigins.add(e);
            }
          }
          this._notificationService.notify({
            severity: ii.Info,
            message: D(12224, null, t),
            actions: {
              primary: [Cf({
                id: "urlOpenToast.dontOpen",
                label: D(12225, null),
                run: () => {
                  const e = tp(this._storageService, "autoOpenLocalhostUrls");
                  e.set(!1, void 0), e.dispose();
                }
              })]
            },
            neverShowAgain: {
              id: oXt.NEVER_SHOW_AGAIN_ID,
              scope: Vte.APPLICATION,
              isSecondary: !1
            }
          });
        }
      }, oXt.NEVER_SHOW_AGAIN_ID = "urlOpenToast.neverShowAgainv1", oXt = Ae([F(0, $r), F(1, yi)], oXt), Cn(sMn, oXt, 1, 1);
    }
  });
function Ay0(t, e) {
  const n = t.get(mr),
    i = t.get(rh),
    r = t.get(i5);
  return new Promise(s => {
    let o = [...e];
    const a = n.onDidCloseEditor(async l => {
      if (l.context === one.MOVE) return;
      let c = $m.getOriginalUri(l.editor, {
          supportSideBySide: Mm.PRIMARY
        }),
        u = $m.getOriginalUri(l.editor, {
          supportSideBySide: Mm.SECONDARY
        });
      if (l.context === one.REPLACE) {
        const d = $m.getOriginalUri(n.activeEditor, {
            supportSideBySide: Mm.PRIMARY
          }),
          h = $m.getOriginalUri(n.activeEditor, {
            supportSideBySide: Mm.SECONDARY
          });
        i.extUri.isEqual(c, d) && (c = void 0), i.extUri.isEqual(u, h) && (u = void 0);
      }
      if (o = o.filter(d => !(i.extUri.isEqual(d, c) || i.extUri.isEqual(d, u) || l.context !== one.REPLACE && (c?.scheme === Mt.untitled && i.extUri.isEqual(d, c.with({
        scheme: d.scheme
      })) || u?.scheme === Mt.untitled && i.extUri.isEqual(d, u.with({
        scheme: d.scheme
      }))))), o.length === 0) {
        const d = e.filter(h => r.isDirty(h));
        return d.length > 0 && (await x_.settled(d.map(async h => await new Promise(p => {
          if (!r.isDirty(h)) return p();
          const f = r.onDidChangeDirty(g => {
            if (!g.isDirty() && i.extUri.isEqual(h, g.resource)) return f.dispose(), p();
          });
        })))), a.dispose(), s();
      }
    });
  });
}
function tTl(t, e, n, i) {
  let r = t.getAriaLabel();
  return n && !n.isPinned(t) && (r = D(3243, null, r)), n?.isSticky(e ?? t) && (r = D(3244, null, r)), n && typeof i == "number" && i > 1 && (r = `${r}, ${n.ariaLabel}`), r;
}
var oMn,
  YD,
  dVf,
  Q4 = L({
    "editor.js"() {
      "use strict";

      E(), Lt(), cd(), To(), Ve(), Xn(), $o(), zp(), G4(), Yi(), PT(), qt(), oMn = class $ir {
        constructor(e, n, i) {
          this.ctor = e, this.typeId = n, this.name = i;
        }
        static didInstantiateEditorPane(e) {
          return $ir.instantiatedEditorPanes.has(e);
        }
        static create(e, n, i) {
          return new $ir(e, n, i);
        }
        instantiate(e, n) {
          $ir._onWillInstantiateEditorPane.fire({
            typeId: this.typeId
          });
          const i = e.createInstance(this.ctor, n);
          return $ir.instantiatedEditorPanes.add(this.typeId), i;
        }
        describes(e) {
          return e.getId() === this.typeId;
        }
      }, oMn.instantiatedEditorPanes = new Set(), oMn._onWillInstantiateEditorPane = new Ze(), oMn.onWillInstantiateEditorPane = oMn._onWillInstantiateEditorPane.event, YD = oMn, dVf = class {
        constructor() {
          this.mapEditorPanesToEditors = new Map();
        }
        registerEditorPane(t, e) {
          return this.mapEditorPanesToEditors.set(t, e), On(() => {
            this.mapEditorPanesToEditors.delete(t);
          });
        }
        getEditorPane(t) {
          const e = this.findEditorPaneDescriptors(t);
          if (e.length !== 0) return e.length === 1 ? e[0] : t.prefersEditorPane(e);
        }
        findEditorPaneDescriptors(t, e) {
          const n = [];
          for (const i of this.mapEditorPanesToEditors.keys()) {
            const r = this.mapEditorPanesToEditors.get(i) || [];
            for (const s of r) {
              const o = s.ctor;
              if (!e && t.constructor === o) {
                n.push(i);
                break;
              } else if (e && t instanceof o) {
                n.push(i);
                break;
              }
            }
          }
          return !e && n.length === 0 ? this.findEditorPaneDescriptors(t, !0) : n;
        }
        getEditorPaneByType(t) {
          return ip.find(this.mapEditorPanesToEditors.keys(), e => e.typeId === t);
        }
        getEditorPanes() {
          return Array.from(this.mapEditorPanesToEditors.keys());
        }
        getEditors() {
          const t = [];
          for (const e of this.mapEditorPanesToEditors.keys()) {
            const n = this.mapEditorPanesToEditors.get(e);
            n && t.push(...n.map(i => i.ctor));
          }
          return t;
        }
      }, Ui.add(Vv.EditorPane, new dVf());
    }
  }),
  aMn,
  lme,
  fvs,
  l9e = L({
    "memento.js"() {
      "use strict";

      E(), Eo(), bi(), aMn = class Ore {
        constructor(e, n) {
          this.storageService = n, this.id = Ore.COMMON_PREFIX + e;
        }
        getMemento(e, n) {
          switch (e) {
            case 1:
              {
                let i = Ore.workspaceMementos.get(this.storageService);
                i || (i = new Map(), Ore.workspaceMementos.set(this.storageService, i));
                let r = i.get(this.id);
                return r || (r = new fvs(this.id, e, n, this.storageService), i.set(this.id, r)), r.getMemento();
              }
            case 0:
              {
                let i = Ore.profileMementos.get(this.id);
                return i || (i = new fvs(this.id, e, n, this.storageService), Ore.profileMementos.set(this.id, i)), i.getMemento();
              }
            case -1:
              {
                let i = Ore.applicationMementos.get(this.id);
                return i || (i = new fvs(this.id, e, n, this.storageService), Ore.applicationMementos.set(this.id, i)), i.getMemento();
              }
          }
        }
        onDidChangeValue(e, n) {
          return this.storageService.onDidChangeValue(e, this.id, n);
        }
        saveMemento() {
          Ore.workspaceMementos.get(this.storageService)?.get(this.id)?.save(), Ore.profileMementos.get(this.id)?.save(), Ore.applicationMementos.get(this.id)?.save();
        }
        reloadMemento(e) {
          let n;
          switch (e) {
            case -1:
              n = Ore.applicationMementos.get(this.id);
              break;
            case 0:
              n = Ore.profileMementos.get(this.id);
              break;
            case 1:
              n = Ore.workspaceMementos.get(this.storageService)?.get(this.id);
              break;
          }
          n?.reload();
        }
        static clear(e) {
          switch (e) {
            case 1:
              Ore.workspaceMementos = new WeakMap();
              break;
            case 0:
              Ore.profileMementos.clear();
              break;
            case -1:
              Ore.applicationMementos.clear();
              break;
          }
        }
      }, aMn.applicationMementos = new Map(), aMn.profileMementos = new Map(), aMn.workspaceMementos = new WeakMap(), aMn.COMMON_PREFIX = "memento/", lme = aMn, fvs = class {
        constructor(t, e, n, i) {
          this.id = t, this.scope = e, this.target = n, this.storageService = i, this.mementoObj = this.doLoad();
        }
        doLoad() {
          try {
            return this.storageService.getObject(this.id, this.scope, {});
          } catch (t) {
            Sr(`[memento]: failed to parse contents: ${t} (id: ${this.id}, scope: ${this.scope}, contents: ${this.storageService.get(this.id, this.scope)})`);
          }
          return {};
        }
        getMemento() {
          return this.mementoObj;
        }
        reload() {
          for (const t of Object.getOwnPropertyNames(this.mementoObj)) delete this.mementoObj[t];
          Object.assign(this.mementoObj, this.doLoad());
        }
        save() {
          NOe(this.mementoObj) ? this.storageService.remove(this.id, this.scope) : this.storageService.store(this.id, this.mementoObj, this.scope, this.target);
        }
      };
    }
  }),
  dMi,
  nTl = L({
    "component.js"() {
      "use strict";

      E(), l9e(), jl(), dMi = class extends eRe {
        constructor(t, e, n) {
          super(e), this.id = t, this.memento = new lme(this.id, n), this._register(n.onWillSaveState(() => {
            this.saveState(), this.memento.saveMemento();
          }));
        }
        getId() {
          return this.id;
        }
        getMemento(t, e) {
          return this.memento.getMemento(t, e);
        }
        reloadMemento(t) {
          return this.memento.reloadMemento(t);
        }
        onDidChangeMementoValue(t, e) {
          return this.memento.onDidChangeValue(t, e);
        }
        saveState() {}
      };
    }
  }),
  iTl,
  hVf,
  pVf,
  mVf = L({
    "composite.js"() {
      "use strict";

      E(), gu(), nTl(), qt(), qn(), Ve(), Eo(), iTl = class extends dMi {
        constructor(t, e, n) {
          super(t, e, n), this._onTitleAreaUpdate = this._register(new Ze()), this.onTitleAreaUpdate = this._onTitleAreaUpdate.event, this._hasFocus = !1, this.visible = !1;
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
          const t = Pd(this.getContainer()),
            e = this._register(U3(t)),
            n = this._onDidFocus = this._register(new Ze());
          this._register(e.onDidFocus(() => {
            this._hasFocus = !0, n.fire();
          }));
          const i = this._onDidBlur = this._register(new Ze());
          return this._register(e.onDidBlur(() => {
            this._hasFocus = !1, i.fire();
          })), {
            onDidFocus: n,
            onDidBlur: i
          };
        }
        getTitle() {}
        create(t) {
          this.parent = t;
        }
        getContainer() {
          return this.parent;
        }
        setVisible(t) {
          this.visible !== !!t && (this.visible = t);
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
        getActionViewItem(t, e) {}
        getActionsContext() {
          return null;
        }
        getActionRunner() {
          return this.actionRunner || (this.actionRunner = this._register(new EY())), this.actionRunner;
        }
        updateTitleArea() {
          this._onTitleAreaUpdate.fire();
        }
        isVisible() {
          return this.visible;
        }
        getControl() {}
      }, hVf = class {
        constructor(t, e, n, i, r, s) {
          this.ctor = t, this.id = e, this.name = n, this.cssClass = i, this.order = r, this.requestedIndex = s;
        }
        instantiate(t) {
          return t.createInstance(this.ctor);
        }
      }, pVf = class extends at {
        constructor() {
          super(...arguments), this._onDidRegister = this._register(new Ze()), this.onDidRegister = this._onDidRegister.event, this._onDidDeregister = this._register(new Ze()), this.onDidDeregister = this._onDidDeregister.event, this.composites = [];
        }
        registerComposite(t) {
          this.compositeById(t.id) || (this.composites.push(t), this._onDidRegister.fire(t));
        }
        deregisterComposite(t) {
          const e = this.compositeById(t);
          e && (this.composites.splice(this.composites.indexOf(e), 1), this._onDidDeregister.fire(e));
        }
        getComposite(t) {
          return this.compositeById(t);
        }
        getComposites() {
          return this.composites.slice(0);
        }
        compositeById(t) {
          return this.composites.find(e => e.id === t);
        }
      };
    }
  });
function fVf(t, e) {
  const n = Object.create(null);
  for (const i in t) if (Object.hasOwnProperty.call(t, i)) {
    const r = t[i];
    n[i] = r.verify(e[i]);
  }
  return n;
}
var lMn,
  l5,
  gvs,
  gVf,
  cme,
  rTl,
  Ry0 = L({
    "verifier.js"() {
      "use strict";

      E(), Eo(), lMn = class {
        constructor(t) {
          this.defaultValue = t;
        }
        verify(t) {
          return this.isType(t) ? t : this.defaultValue;
        }
      }, l5 = class extends lMn {
        isType(t) {
          return typeof t == "boolean";
        }
      }, gvs = class extends lMn {
        isType(t) {
          return typeof t == "number";
        }
      }, gVf = class extends lMn {
        isType(t) {
          return t instanceof Set;
        }
      }, cme = class extends lMn {
        constructor(t, e) {
          super(t), this.allowedValues = e;
        }
        isType(t) {
          return this.allowedValues.includes(t);
        }
      }, rTl = class extends lMn {
        constructor(t, e) {
          super(t), this.verifier = e;
        }
        verify(t) {
          return this.isType(t) ? fVf(this.verifier, t) : this.defaultValue;
        }
        isType(t) {
          return Sg(t);
        }
      };
    }
  });
function Py0(t) {
  return t.affectsConfiguration("workbench.editor") || t.affectsConfiguration("workbench.iconTheme") || t.affectsConfiguration("window.density");
}
function vVf(t, e) {
  const n = {
      ...pk,
      hasIcons: e.getFileIconTheme().hasFileIcons
    },
    i = t.getValue();
  if (i?.workbench?.editor) if (Object.assign(n, i.workbench.editor), Sg(i.workbench.editor.autoLockGroups)) {
    n.autoLockGroups = pk.autoLockGroups;
    for (const [s, o] of Object.entries(i.workbench.editor.autoLockGroups)) o === !0 && n.autoLockGroups.add(s);
  } else n.autoLockGroups = pk.autoLockGroups;
  const r = t.getValue();
  return r?.window?.density?.editorTabHeight && (n.tabHeight = r.window.density.editorTabHeight), My0(n);
}