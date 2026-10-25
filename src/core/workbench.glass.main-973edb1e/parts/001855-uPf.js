function uPf(t, e) {
  return {
    name: e.name !== void 0 && e.name.length > 0 ? e.name : t.name,
    overview: e.overview !== void 0 && e.overview.length > 0 ? e.overview : t.overview,
    todos: e.todos !== void 0 && e.todos.length > 0 ? e.todos : t.todos,
    body: e.body !== void 0 && e.body.length > 0 ? e.body : t.body,
    isProject: e.isProject ?? t.isProject,
    phases: e.phases ?? t.phases
  };
}
function _Ri(t) {
  const e = t.split(`
`);
  let n = 0;
  for (let l = 0; l < Math.min(5, e.length); l++) if (e[l].match(/<!-- ([^\s]+)(?: ([^\s]+))? -->/)) {
    n = l + 1;
    break;
  }
  const i = [];
  let r = !1,
    s = -1,
    o = e.length;
  for (let l = n; l < e.length; l++) {
    if (e[l].trim() === "### To-dos") {
      r = !0, s = l;
      continue;
    }
    if (r) {
      const c = e[l].match(/^- \[([ x])\] (.+)$/);
      if (c) i.push({
        id: xi(),
        content: c[2],
        status: c[1] === "x" ? "completed" : "pending",
        dependencies: []
      });else if (e[l].trim() && !e[l].match(/^- \[([ x])\]/)) {
        o = l;
        break;
      }
    }
  }
  let a;
  if (s >= 0) {
    const l = e.slice(n, s).join(`
`).trim(),
      c = o < e.length ? e.slice(o).join(`
`).trim() : "";
    a = [l, c].filter(Boolean).join(`

`);
  } else a = e.slice(n).join(`
`).trim();
  return {
    frontmatter: {
      name: "",
      overview: "",
      todos: i
    },
    body: a
  };
}
function dPf(t) {
  const e = t.match(gvl);
  return e ? t.slice(e[0].length).replace(/^[\r\n]+/, "") : t;
}
function Hn0(t) {
  return t.replace(/^(\s*(?:content|name|overview):\s*)([^"'\[\{|\n][^\n]*)$/gm, (e, n, i) => {
    if (i.includes(": ") || i.includes(" #") || i.trim() !== i) {
      const s = i.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      return `${n}"${s}"`;
    }
    return e;
  });
}
function Uze(t, e) {
  const n = t.match(gvl);
  if (!n) return null;
  const i = n[1],
    r = dPf(t),
    s = o => {
      const a = cKt.load(o, {});
      if (!a || typeof a != "object") return {
        frontmatter: {
          name: "",
          overview: "",
          todos: [],
          isProject: !1
        },
        body: r
      };
      const l = (a.todos || []).map(d => ({
          id: d.id || xi(),
          content: d.content || "",
          status: d.status || "pending",
          dependencies: d.dependencies || []
        })),
        c = a.phases ? a.phases.map(d => ({
          name: d.name || "",
          todos: (d.todos || []).map(h => ({
            id: h.id || xi(),
            content: h.content || "",
            status: h.status || "pending",
            dependencies: h.dependencies || []
          }))
        })) : void 0;
      return {
        frontmatter: {
          name: a.name || "",
          overview: a.overview || "",
          todos: l,
          isProject: a.isProject ?? !1,
          phases: c && c.length > 0 ? c : void 0
        },
        body: r
      };
    };
  try {
    const o = s(i);
    if (o) return o;
  } catch {
    try {
      const o = Hn0(i),
        a = s(o);
      if (a) return e?.info("[PlanStorageService] YAML frontmatter parsed after sanitization"), a;
    } catch (o) {
      return e?.error("[PlanStorageService] Failed to parse YAML frontmatter even after sanitization:", o), null;
    }
  }
  return null;
}
function jze(t) {
  const e = t.todos.map(s => {
      const o = {
        id: s.id,
        content: s.content,
        status: s.status
      };
      return s.dependencies && s.dependencies.length > 0 && (o.dependencies = s.dependencies), o;
    }),
    n = t.phases?.map(s => ({
      name: s.name,
      todos: s.todos.map(o => {
        const a = {
          id: o.id,
          content: o.content,
          status: o.status
        };
        return o.dependencies && o.dependencies.length > 0 && (a.dependencies = o.dependencies), a;
      })
    })),
    i = {
      name: t.name,
      overview: t.overview,
      todos: e,
      isProject: t.isProject ?? !1
    };
  return t.isProject && n && n.length > 0 && (i.phases = n), `---
${cKt.dump(i, {
    indent: 2,
    lineWidth: -1,
    quotingType: '"',
    forceQuotes: !1
  })}---`;
}
var qKt,
  vle,
  gvl,
  s2n,
  sMe = L({
    "planStorageService.js"() {
      "use strict";

      E(), Un(), fvl(), Sn(), fs(), cve(), za(), er(), wr(), sh(), ao(), $o(), Rr(), qt(), Ve(), Xn(), Yi(), ta(), upl(), Pm(), y_(), cI(), qKt = vRi, vle = (t => (t.PENDING = "pending", t.IN_PROGRESS = "in_progress", t.COMPLETE = "complete", t))(vle || {}), gvl = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/, s2n = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this.fileService = t, this.storageService = e, this.workspaceContextService = n, this.pathService = i, this.environmentService = r, this.editorService = s, this.textModelService = o, this.textFileService = a, this._composerLogService = l, this._onDidChangePlan = this._register(new Ze()), this.onDidChangePlan = this._onDidChangePlan.event, this.registryKey = "composer.planRegistry", this.registry = new Map(), this.registryLoaded = !1, this.redirectsKey = "composer.planRedirects", this.redirects = new Map(), this.migrationKey = "composer.planMigrationToHomeDirCompleted", this.composerToPlans = new Map(), this.registrySaveScheduler = this._register(new Wu(() => this.doSaveRegistry(), s2n.REGISTRY_SAVE_DELAY_MS)), this._register(this.storageService.onWillSaveState(() => this.registrySaveScheduler.flush())), this.loadRegistry().then(() => {
            this.migrateFromUserDataDir(), this.initializeWatchers();
          });
        }
        async initializeWatchers() {
          const t = await this.getUserPlansDir();
          this._store.isDisposed || this.fileService.isDisposed || (this._register(this.fileService.watch(t)), this._register(this.fileService.onDidFilesChange(e => {
            for (const {
              planId: n,
              uri: i
            } of this.plansAffectedBy(e)) this._onDidChangePlan.fire({
              planId: n,
              uri: i
            });
          })));
        }
        getPlanUriTree() {
          if (!this.planUriTree) {
            const t = dz.forUris(e => !this.fileService.hasCapability(e, 1024));
            for (const {
              uri: e,
              id: n
            } of this.registry.values()) t.set(e, n);
            this.planUriTree = t;
          }
          return this.planUriTree;
        }
        plansAffectedBy(t) {
          if (this.registry.size === 0) return [];
          const e = this.getPlanUriTree(),
            n = new Set(),
            i = s => {
              for (const o of s) {
                const a = e.get(o);
                a !== void 0 && n.add(a);
              }
            };
          i(t.rawAdded), i(t.rawUpdated), i(t.rawDeleted);
          for (const s of t.rawDeleted) {
            const o = e.findSuperstr(s);
            if (o) for (const [, a] of o) n.add(a);
          }
          const r = [];
          for (const s of n) {
            const o = this.registry.get(s);
            o && r.push({
              planId: s,
              uri: o.uri
            });
          }
          return r;
        }
        async loadRegistry() {
          if (!this.registryLoaded) {
            try {
              const t = this.storageService.get(this.registryKey, 0, "{}"),
                e = JSON.parse(t);
              for (const [n, i] of Object.entries(e)) {
                let r = {};
                if (i.builtBy) if (Array.isArray(i.builtBy)) for (const s of i.builtBy) r[s] = [];else r = i.builtBy;
                this.registry.set(n, {
                  ...i,
                  uri: st.revive(i.uri),
                  editedBy: i.editedBy || [],
                  referencedBy: i.referencedBy || [],
                  builtBy: r
                });
              }
            } catch (t) {
              this._composerLogService.error("[PlanStorageService] Failed to load registry:", t);
            }
            try {
              const t = this.storageService.get(this.redirectsKey, 0, "{}"),
                e = JSON.parse(t);
              this.redirects = new Map(Object.entries(e));
            } catch (t) {
              this._composerLogService.error("[PlanStorageService] Failed to load redirects:", t);
            }
            this.registryLoaded = !0, this.planUriTree = void 0, this.rebuildInvertedIndex();
          }
        }
        saveRegistry() {
          this.planUriTree = void 0, this.registrySaveScheduler.isScheduled() || this.registrySaveScheduler.schedule();
        }
        doSaveRegistry() {
          const t = {};
          for (const [n, i] of this.registry.entries()) t[n] = i;
          this.storageService.store(this.registryKey, JSON.stringify(t), 0, 0);
          const e = Object.fromEntries(this.redirects);
          this.storageService.store(this.redirectsKey, JSON.stringify(e), 0, 0);
        }
        dispose() {
          this.registrySaveScheduler.flush(), super.dispose();
        }
        async migrateFromUserDataDir() {
          if (!this.storageService.getBoolean(this.migrationKey, 0, !1)) try {
            const e = js(this.environmentService.userRoamingDataHome, "plans"),
              n = await this.getUserPlansDir();
            if (!(await this.fileService.exists(e))) {
              this.storageService.store(this.migrationKey, !0, 0, 0);
              return;
            }
            await this.fileService.createFolder(n);
            const r = await this.fileService.resolve(e);
            if (!r.children) {
              this.storageService.store(this.migrationKey, !0, 0, 0);
              return;
            }
            this._composerLogService.info(`[PlanStorageService] Migrating ${r.children.length} plan files from user data dir to ~/.cursor/plans`);
            const s = [];
            for (const o of r.children) {
              if (!o.isFile || !o.name.endsWith(".plan.md")) continue;
              const a = o.resource,
                l = js(n, o.name);
              try {
                if (await this.fileService.exists(l)) {
                  this._composerLogService.info(`[PlanStorageService] Plan file already exists at new location, skipping: ${o.name}`), s.push({
                    oldUri: a,
                    newUri: l
                  }), await this.fileService.del(a);
                  continue;
                }
                const u = await this.fileService.readFile(a);
                await this.fileService.writeFile(l, u.value);
                for (const [d, h] of this.registry.entries()) if (Iu.isEqual(h.uri, a)) {
                  h.uri = l, this.planUriTree = void 0, this._composerLogService.info(`[PlanStorageService] Updated registry entry for plan: ${d}`);
                  break;
                }
                s.push({
                  oldUri: a,
                  newUri: l
                }), await this.fileService.del(a), this._composerLogService.info(`[PlanStorageService] Migrated plan file: ${o.name}`);
              } catch (c) {
                this._composerLogService.error(`[PlanStorageService] Failed to migrate plan file ${o.name}:`, c);
              }
            }
            this.saveRegistry(), await this.replaceEditorsForMigratedPlans(s);
            try {
              const o = await this.fileService.resolve(e);
              (!o.children || o.children.length === 0) && (await this.fileService.del(e), this._composerLogService.info("[PlanStorageService] Removed empty old plans directory"));
            } catch {}
            this.registrySaveScheduler.flush(), this.storageService.store(this.migrationKey, !0, 0, 0), this._composerLogService.info("[PlanStorageService] Plan migration completed successfully");
          } catch (e) {
            this._composerLogService.error("[PlanStorageService] Failed to migrate plans:", e);
          }
        }
        async replaceEditorsForMigratedPlans(t) {
          if (t.length === 0) return;
          const e = new Map();
          for (const {
            oldUri: n,
            newUri: i
          } of t) {
            const r = this.editorService.findEditors(n);
            if (r.length !== 0) for (const {
              groupId: s,
              editor: o
            } of r) {
              const a = e.get(s) ?? [];
              a.push({
                editor: o,
                replacement: {
                  resource: i,
                  options: {
                    preserveFocus: !0
                  }
                }
              }), e.set(s, a);
            }
          }
          for (const [n, i] of e) try {
            await this.editorService.replaceEditors(i.map(r => ({
              editor: r.editor,
              replacement: r.replacement
            })), n), this._composerLogService.info(`[PlanStorageService] Replaced ${i.length} editor(s) in group ${n}`);
          } catch (r) {
            this._composerLogService.error(`[PlanStorageService] Failed to replace editors in group ${n}:`, r);
          }
        }
        recordRedirect(t, e) {
          if (t !== e) {
            this.redirects.set(t, e);
            for (const [n, i] of this.redirects.entries()) i === t && this.redirects.set(n, e);
          }
        }
        resolveRedirects(t) {
          let e = t,
            n = 0;
          const i = 10;
          for (; this.redirects.has(e) && n < i;) e = this.redirects.get(e), n++;
          return e;
        }
        async getUserPlansDir() {
          const t = await this.pathService.userHome();
          return js(t, ".cursor", "plans");
        }
        getWorkspacePlansDir() {
          const t = this.workspaceContextService.getWorkspace();
          if (t.folders.length) return js(t.folders[0].uri, ".cursor", "plans");
        }
        async writePlanFileWithFallback(t, e) {
          const n = await this.getUserPlansDir();
          try {
            try {
              await this.fileService.createFolder(n);
            } catch (o) {
              if (this.isPermissionError(o)) throw o;
            }
            const s = js(n, t);
            return await this.fileService.writeFile(s, Ar.fromString(e)), s;
          } catch (s) {
            if (!this.isPermissionError(s)) throw s;
            this._composerLogService.warn("[PlanStorageService] Permission denied writing to user plans directory, falling back to workspace .cursor/plans:", s);
          }
          const i = this.getWorkspacePlansDir();
          if (!i) throw new Error("Cannot write plan file: permission denied for user home directory and no workspace folder is available");
          try {
            await this.fileService.createFolder(i);
          } catch {}
          const r = js(i, t);
          return await this.fileService.writeFile(r, Ar.fromString(e)), r;
        }
        isPermissionError(t) {
          return t instanceof Error ? yAe(t) === sk.NoPermissions : !1;
        }
        sanitizeFileName(t) {
          return t.toLowerCase().replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "").slice(0, 100);
        }
        async createPlanForComposer(t) {
          await this.loadRegistry();
          const e = xi().slice(0, 8),
            i = `${this.sanitizeFileName(t.name)}_${e}`,
            r = `${i}.plan.md`,
            s = this.getVirtualUri(i),
            o = {
              name: t.name,
              overview: t.overview,
              todos: t.todos,
              isProject: t.isProject,
              phases: t.phases
            },
            a = jze(o) + `

` + t.body,
            l = await this.writePlanFileWithFallback(r, a),
            c = Date.now(),
            u = {
              id: i,
              name: t.name,
              uri: l,
              createdBy: t.composerId,
              editedBy: [t.composerId],
              referencedBy: [t.composerId],
              builtBy: {},
              lastUpdatedAt: c,
              createdAt: c
            };
          return this.registry.set(i, u), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: i,
            uri: l
          }), {
            planId: i,
            fileUri: l,
            virtualUri: s
          };
        }
        async loadPlanByUri(t) {
          if (t.scheme === Mt.cursorPlan) {
            const s = await this.resolveVirtualUri(t);
            if (!s) throw new Error(`Plan not found for virtual URI: ${t.toString()}`);
            t = s.uri;
          }
          let e = t;
          try {
            if (!(await this.fileService.exists(t))) {
              const o = await this.getRegistryEntry(t);
              o && (e = o.uri);
            }
          } catch {
            const s = await this.getRegistryEntry(t);
            s && (e = s.uri);
          }
          const i = (await this.fileService.readFile(e)).value.toString(),
            r = Uze(i, this._composerLogService);
          return r ? {
            metadata: r.frontmatter,
            body: r.body
          } : this.parseLegacyFormat(i);
        }
        parseLegacyFormat(t) {
          const e = _Ri(t);
          return {
            metadata: e.frontmatter,
            body: e.body
          };
        }
        async loadPlanById(t) {
          await this.loadRegistry();
          const e = this.resolveRedirects(t),
            n = this.registry.get(e);
          if (n) return this.loadPlanByUri(n.uri);
        }
        async updatePlanContent(t, e, n) {
          await this.loadRegistry();
          const i = await this.getRegistryEntry(t);
          if (!i) throw new Error(`Plan not found: ${t}`);
          const r = await this.loadPlanByUri(i.uri),
            s = jze(r.metadata) + `

` + e,
            o = await this.textModelService.createModelReference(i.uri);
          try {
            o.object.textEditorModel.setValue(s), await this.textFileService.save(i.uri, {
              force: !0
            });
          } finally {
            o.dispose();
          }
          i.lastUpdatedAt = Date.now(), n && !i.editedBy.includes(n) && i.editedBy.push(n), this.registry.set(i.id, i), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: i.id,
            uri: i.uri
          });
        }
        async updatePlanMetadata(t, e, n) {
          await this.loadRegistry();
          const i = await this.getRegistryEntry(t);
          if (!i) throw new Error(`Plan not found: ${t}`);
          const r = await this.loadPlanByUri(i.uri),
            s = {
              name: e.name ?? r.metadata.name,
              overview: e.overview ?? r.metadata.overview,
              todos: e.todos ?? r.metadata.todos,
              isProject: e.isProject ?? r.metadata.isProject ?? !1,
              phases: e.phases ?? r.metadata.phases
            },
            o = jze(s) + `

` + r.body,
            a = await this.textModelService.createModelReference(i.uri);
          try {
            a.object.textEditorModel.setValue(o), await this.textFileService.save(i.uri, {
              force: !0
            });
          } finally {
            a.dispose();
          }
          s.name !== i.name && (i.name = s.name), i.lastUpdatedAt = Date.now(), n && !i.editedBy.includes(n) && i.editedBy.push(n), this.registry.set(i.id, i), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: i.id,
            uri: i.uri
          });
        }
        async updatePlanMetadataWithBody(t, e, n, i) {
          await this.loadRegistry();
          const r = await this.getRegistryEntry(t);
          if (!r) throw new Error(`Plan not found: ${t}`);
          const s = await this.loadPlanByUri(r.uri),
            o = {
              name: e.name ?? s.metadata.name,
              overview: e.overview ?? s.metadata.overview,
              todos: e.todos ?? s.metadata.todos,
              isProject: e.isProject ?? s.metadata.isProject ?? !1,
              phases: e.phases ?? s.metadata.phases
            },
            a = jze(o) + `

` + n,
            l = await this.textModelService.createModelReference(r.uri);
          try {
            l.object.textEditorModel.setValue(a), await this.textFileService.save(r.uri, {
              force: !0
            });
          } finally {
            l.dispose();
          }
          o.name !== r.name && (r.name = o.name), r.lastUpdatedAt = Date.now(), i && !r.editedBy.includes(i) && r.editedBy.push(i), this.registry.set(r.id, r), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: r.id,
            uri: r.uri
          });
        }
        async movePlanToWorkspace(t, e) {
          await this.loadRegistry();
          const n = await this.getRegistryEntry(t);
          if (!n) throw new Error(`Plan not found: ${t}`);
          const i = js(e, ".cursor", "plans");
          try {
            await this.fileService.createFolder(i);
          } catch {}
          const r = `${n.id}.plan.md`,
            s = js(i, r);
          return await this.fileService.move(n.uri, s, !0), n.uri = s, this.planUriTree = void 0, n.lastUpdatedAt = Date.now(), this.registry.set(n.id, n), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: n.id,
            uri: s
          }), s;
        }
        async getRegistryEntry(t) {
          if (await this.loadRegistry(), typeof t == "string") {
            const n = this.resolveRedirects(t);
            return this.registry.get(n);
          }
          if (t.scheme === Mt.cursorPlan) return this.resolveVirtualUri(t);
          for (const n of this.registry.values()) if (n.uri.fsPath === t.fsPath) return n;
          const e = this.extractPlanIdFromUri(t);
          if (e) {
            const n = this.resolveRedirects(e),
              i = this.registry.get(n);
            if (i) return i;
          }
        }
        extractPlanIdFromUri(t) {
          const n = t.path.match(/\/([^/]+)\.plan\.md$/);
          return n ? n[1] : void 0;
        }
        getVirtualUri(t) {
          return st.from({
            scheme: Mt.cursorPlan,
            authority: "plan",
            path: `/${t}.plan.md`
          });
        }
        async resolveVirtualUri(t) {
          await this.loadRegistry();
          const e = t.path.match(/\/([^/]+)\.plan\.md$/);
          if (e) {
            const i = e[1],
              r = this.resolveRedirects(i);
            return this.registry.get(r);
          }
          const n = t.authority;
          if (n && n !== "plan") {
            for (const i of this.registry.values()) if (i.createdBy === n) return i;
          }
        }
        async registerExistingPlan(t, e) {
          await this.loadRegistry();
          const n = await this.getRegistryEntry(t);
          if (n) {
            let l = !1;
            return e && n.createdBy.length === 0 && (n.createdBy = e, l = !0), e && !n.editedBy.includes(e) && (n.editedBy.push(e), l = !0), e && !n.referencedBy.includes(e) && (n.referencedBy.push(e), l = !0), l && (n.lastUpdatedAt = Date.now(), this.saveRegistry(), this._onDidChangePlan.fire({
              planId: n.id,
              uri: n.uri
            })), n;
          }
          const i = await this.loadPlanByUri(t),
            r = t.path.split("/").pop() || "";
          let s;
          if (r.endsWith(".plan.md")) s = r.slice(0, -8);else {
            const l = xi().slice(0, 8);
            s = `${this.sanitizeFileName(i.metadata.name || "plan")}_${l}`;
          }
          const o = Date.now(),
            a = {
              id: s,
              name: i.metadata.name || "Untitled Plan",
              uri: t,
              createdBy: e ?? "",
              editedBy: e ? [e] : [],
              referencedBy: e ? [e] : [],
              builtBy: {},
              lastUpdatedAt: o,
              createdAt: o
            };
          return this.registry.set(s, a), this.saveRegistry(), this._composerLogService.info("[PlanStorageService] Registered existing plan:", s, "for composer:", e ?? "(manual)"), a;
        }
        async importPlanFileForComposer(t, e, n) {
          const i = await this.writePlanFileWithFallback(e, n);
          return this.registerExistingPlan(i, t);
        }
        async getPlanForComposer(t) {
          await this.loadRegistry();
          let e;
          for (const n of this.registry.values()) n.createdBy === t && n.referencedBy.includes(t) && (!e || n.lastUpdatedAt > e.lastUpdatedAt) && (e = n);
          if (!e) for (const n of this.registry.values()) t in n.builtBy && n.referencedBy.includes(t) && (!e || n.lastUpdatedAt > e.lastUpdatedAt) && (e = n);
          return e;
        }
        async getPlanEntriesReferencedByComposer(t) {
          await this.loadRegistry();
          const e = [];
          for (const n of this.registry.values()) n.referencedBy.includes(t) && e.push(n);
          return e;
        }
        async adoptPlan(t, e) {
          await this.loadRegistry();
          const n = await this.getRegistryEntry(t);
          if (n) return n.createdBy = e, n.lastUpdatedAt = Date.now(), n.editedBy.includes(e) || n.editedBy.push(e), n.referencedBy.includes(e) || n.referencedBy.push(e), this.registry.set(n.id, n), this.saveRegistry(), n;
        }
        async registerBuild(t, e, n) {
          await this.loadRegistry();
          const i = await this.getRegistryEntry(t);
          if (!i) throw new Error(`Plan not found: ${t}`);
          const r = i.builtBy[e];
          (!r || JSON.stringify(r) !== JSON.stringify(n)) && (i.builtBy[e] = n, i.lastUpdatedAt = Date.now(), this.registry.set(i.id, i), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: i.id,
            uri: i.uri
          }));
        }
        async unregisterBuild(t, e) {
          await this.loadRegistry();
          const n = await this.getRegistryEntry(t);
          !n || !(e in n.builtBy) || (delete n.builtBy[e], n.lastUpdatedAt = Date.now(), this.registry.set(n.id, n), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: n.id,
            uri: n.uri
          }));
        }
        getPlanStatus(t, e) {
          return Object.keys(t.builtBy).length === 0 ? "pending" : e.some(i => i.status === "pending" || i.status === "in_progress") ? "in_progress" : "complete";
        }
        getRegistryEntrySync(t) {
          if (!this.registryLoaded) return;
          if (typeof t == "string") {
            const n = this.resolveRedirects(t);
            return this.registry.get(n);
          }
          if (t.scheme === Mt.cursorPlan) {
            const n = t.path.match(/\/([^/]+)\.plan\.md$/);
            if (n) {
              const i = n[1],
                r = this.resolveRedirects(i);
              return this.registry.get(r);
            }
          }
          for (const n of this.registry.values()) if (n.uri.fsPath === t.fsPath) return n;
          const e = this.extractPlanIdFromUri(t);
          if (e) {
            const n = this.resolveRedirects(e),
              i = this.registry.get(n);
            if (i) return i;
          }
        }
        async getPlanEntriesBuiltBy(t) {
          await this.loadRegistry();
          const e = [];
          for (const n of this.registry.values()) t in n.builtBy && e.push({
            planId: n.id,
            uri: n.uri
          });
          return e;
        }
        rebuildInvertedIndex() {
          this.composerToPlans.clear();
          for (const t of this.registry.values()) for (const e of t.referencedBy) this.composerToPlans.has(e) || this.composerToPlans.set(e, new Set()), this.composerToPlans.get(e).add(t.id);
        }
        async updateComposerReferences(t, e) {
          const n = new Set();
          for (const s of e) {
            const o = st.parse(s),
              a = this.getRegistryEntrySync(o);
            a && n.add(a.id);
          }
          const i = this.composerToPlans.get(t) ?? new Set(),
            r = [];
          for (const s of i) if (!n.has(s)) {
            const o = this.registry.get(s);
            o && (o.referencedBy = o.referencedBy.filter(a => a !== t), r.push(o));
          }
          for (const s of n) {
            const o = this.registry.get(s);
            o && !o.referencedBy.includes(t) && (o.referencedBy.push(t), r.push(o));
          }
          if (n.size > 0 ? this.composerToPlans.set(t, n) : this.composerToPlans.delete(t), r.length > 0) {
            this.saveRegistry();
            for (const s of r) this._onDidChangePlan.fire({
              planId: s.id,
              uri: s.uri
            });
          }
        }
        async dereferencePlansCreatedByComposer(t, e) {
          if (await this.loadRegistry(), e.length === 0) return [];
          const n = new Set(e.map(a => a.fsPath)),
            i = [],
            r = new Set(),
            s = this.composerToPlans.get(t);
          let o = !1;
          for (const a of this.registry.values()) if (a.createdBy === t && n.has(a.uri.fsPath) && a.referencedBy.includes(t)) if (i.push({
            planId: a.id,
            uri: a.uri
          }), a.referencedBy = a.referencedBy.filter(l => l !== t), s?.delete(a.id), o = !0, a.referencedBy.length === 0) {
            this.registry.delete(a.id), r.add(a.id);
            for (const [l, c] of this.redirects.entries()) (l === a.id || c === a.id) && r.add(l);
            for (const l of this.composerToPlans.values()) l.delete(a.id);
          } else this.registry.set(a.id, a);
          s && s.size === 0 && this.composerToPlans.delete(t);
          for (const [a, l] of this.composerToPlans.entries()) l.size === 0 && this.composerToPlans.delete(a);
          for (const a of r) this.redirects.delete(a);
          (o || r.size > 0) && this.saveRegistry();
          for (const a of i) this._onDidChangePlan.fire({
            planId: a.planId,
            uri: a.uri
          });
          return i;
        }
        async updatePlanFull(t, e, n) {
          await this.loadRegistry();
          const i = await this.getRegistryEntry(t);
          if (!i) throw new Error(`Plan not found: ${t}`);
          const r = await this.loadPlanByUri(i.uri),
            s = {
              name: r.metadata.name,
              overview: r.metadata.overview,
              todos: r.metadata.todos,
              body: r.body,
              isProject: r.metadata.isProject,
              phases: r.metadata.phases
            },
            o = uPf(s, e),
            a = o.name !== s.name,
            l = {
              name: o.name,
              overview: o.overview,
              todos: o.todos,
              isProject: o.isProject,
              phases: o.phases
            };
          let c = i.uri,
            u = i.id;
          if (a && e.name) {
            const p = i.id.lastIndexOf("_"),
              f = p !== -1 ? i.id.slice(p + 1) : xi().slice(0, 8);
            u = `${this.sanitizeFileName(e.name)}_${f}`;
            const _ = `${u}.plan.md`,
              b = i.uri.path,
              y = b.lastIndexOf("/"),
              S = y !== -1 ? b.slice(0, y) : "";
            c = i.uri.with({
              path: `${S}/${_}`
            });
          }
          const d = jze(l) + `

` + o.body,
            h = await this.textModelService.createModelReference(c);
          try {
            h.object.textEditorModel.setValue(d), await this.textFileService.save(c, {
              force: !0
            });
          } finally {
            h.dispose();
          }
          if (a && c.toString() !== i.uri.toString()) {
            const p = i.id;
            try {
              await this.fileService.del(i.uri);
            } catch (f) {
              this._composerLogService.warn("[PlanStorageService] Failed to delete old plan file:", f);
            }
            this.registry.delete(i.id), i.id = u, i.uri = c, this.planUriTree = void 0, this.recordRedirect(p, u);
          }
          i.name = l.name, i.lastUpdatedAt = Date.now(), i.editedBy.includes(n) || i.editedBy.push(n), this.registry.set(i.id, i), this.saveRegistry(), this._onDidChangePlan.fire({
            planId: i.id,
            uri: i.uri
          });
        }
        async updatePlanModelDirty(t, e, n) {
          await this.loadRegistry();
          const i = await this.textModelService.createModelReference(t),
            r = i.object.textEditorModel;
          let s;
          const o = r.getValue();
          if (o.trim() === "") s = {
            name: "",
            overview: "",
            todos: [],
            body: "",
            isProject: !1,
            phases: void 0
          };else {
            const d = Uze(o, this._composerLogService);
            if (d) s = {
              name: d.frontmatter.name ?? "",
              overview: d.frontmatter.overview ?? "",
              todos: d.frontmatter.todos ?? [],
              body: d.body,
              isProject: d.frontmatter.isProject ?? !1,
              phases: d.frontmatter.phases
            };else {
              const h = _Ri(o);
              s = {
                name: h.frontmatter.name ?? "",
                overview: h.frontmatter.overview ?? "",
                todos: h.frontmatter.todos ?? [],
                body: h.body,
                isProject: !1,
                phases: void 0
              };
            }
          }
          const a = uPf(s, e),
            l = {
              name: a.name,
              overview: a.overview,
              todos: a.todos,
              isProject: a.isProject,
              phases: a.phases
            },
            c = jze(l) + `

` + a.body;
          r.setValue(c);
          const u = await this.getRegistryEntry(t);
          return u && (u.name = a.name, u.lastUpdatedAt = Date.now(), u.editedBy.includes(n) || u.editedBy.push(n), this.registry.set(u.id, u), this.saveRegistry()), i;
        }
        async savePlanModel(t) {
          await this.textFileService.save(t, {
            force: !0
          });
          const e = await this.getRegistryEntry(t);
          e && this._onDidChangePlan.fire({
            planId: e.id,
            uri: e.uri
          });
        }
        async resolveCurrentUri(t) {
          const e = await this.getRegistryEntry(t);
          return e ? e.uri : t;
        }
      }, s2n.REGISTRY_SAVE_DELAY_MS = 1e3, s2n = Ae([F(0, Vr), F(1, yi), F(2, kr), F(3, yd), F(4, cs), F(5, mr), F(6, zh), F(7, lv), F(8, ES)], s2n), Cn(qKt, s2n, 1);
    }
  }),
  o2n,
  vds = L({
    "composerPlanServiceTypes.js"() {
      "use strict";

      E(), kt(), o2n = Qn("composerPlanService");
    }
  }),
  vvl = {};
fa(vvl, {
  IComposerUtilsService: () => FM
});
var FM,
  t7 = L({
    "composerUtilsServiceTypes.js"() {
      "use strict";

      E(), kt(), FM = Qn("composerUtilsService");
    }
  });
function PQA(t) {
  return t;
}
function MQA(t) {
  return t;
}