async function Le(e, t, i) {
      for (const e of [t.sourceRoot, t.destinationRoot]) if (!(0, m.isAbsolute)(e)) throw new ke(t.sourceRoot, e);
      const r = await Ae(t.sourceRoot),
        n = r.length,
        o = [],
        a = [];
      return await (0, ve.up)(r, async r => {
        if (!0 === i.isCancelled?.()) return;
        const s = await async function (e, t, i) {
          const r = i.split("/"),
            n = (0, m.join)(t.destinationRoot, ...r);
          for (let i = 1; i < r.length; i++) {
            const n = (0, m.join)(t.destinationRoot, ...r.slice(0, i));
            if (await De((0, m.join)(n, "SKILL.md"))) return e.logWarning(`${t.label}: destination path is inside an existing skill`, {
              code: "destination-exists"
            }), {
              status: "failed",
              reason: "destination-exists"
            };
          }
          const o = await De((0, m.join)(n, "SKILL.md")),
            a = (0, m.join)(t.sourceRoot, ...r);
          try {
            const r = await Ee(e, {
              sourceDir: a,
              destinationDir: n,
              relativePath: i,
              sourceMissingReason: t.sourceMissingReason,
              confirmDurable: t.confirmDurable,
              label: t.label
            }, {
              sourceSkillFilePath: (0, m.join)(a, "SKILL.md"),
              clearExistingDestination: o ? Ne({
                deps: e,
                destinationDir: n,
                label: t.label
              }) : void 0
            });
            return r.confirmed ? {
              status: "copied"
            } : {
              status: "failed",
              reason: r.reason
            };
          } catch (i) {
            return e.logWarning(`${t.label}: copy threw`, {
              code: Se(i)
            }), {
              status: "failed",
              reason: "copy-failed"
            };
          }
        }(e, t, r);
        switch (s.status) {
          case "copied":
            o.push(r);
            break;
          case "failed":
            a.push({
              relativePath: r,
              reason: s.reason
            });
        }
        i.onProgress?.({
          total: n,
          done: o.length
        });
      }, {
        max: 4
      }), {
        complete: o.length === n,
        copied: o,
        failed: a
      };
    }
    async function Ue(e, t) {
      for (const e of [t.sourceRoot, t.destinationRoot]) if (!(0, m.isAbsolute)(e)) throw new ke(t.sourceRoot, e);
      const i = t.relativePaths.map(e => {
          const i = e.split("/"),
            r = (0, m.join)(t.sourceRoot, ...i);
          if (void 0 === Pe(r, t.sourceRoot)) throw new ke(r, t.sourceRoot);
          return i;
        }),
        r = await (0, ve.up)(i, async i => await xe(e, {
          sourceDir: (0, m.join)(t.sourceRoot, ...i),
          destinationDir: (0, m.join)(t.destinationRoot, ...i),
          sourceMissingReason: t.sourceMissingReason,
          label: t.label
        }, (0, m.join)(t.sourceRoot, ...i, "SKILL.md")), {
          max: 4
        }),
        n = [];
      let o = 0;
      for (const e of r) {
        const t = "fulfilled" === e.status ? e.value.filesMove : void 0;
        void 0 !== t ? n.push(t) : o++;
      }
      return {
        moves: n,
        failedCount: o
      };
    }
    const Oe = "cursor.skillStore.reportMigrationProgress",
      $e = "cursor.skillStore.isMigrationCancelled",
      He = Object.freeze({
        complete: !1,
        doneCount: 0,
        total: 0,
        failed: Object.freeze([Object.freeze({
          reason: "store-unavailable"
        })])
      }),
      qe = "Move skill to store",
      Ge = "Move skill out of store";
    function Ve() {
      const [e] = we.dw.targetDirs();
      return e;
    }
    function We() {
      const e = Ve();
      if (void 0 !== e) return {
        deleteDirectoryToTrash: me,
        requestScopedSync: we.C,
        saveDirtyDocumentsUnder: ne,
        confirmStoreOverwrite: async () => !1,
        userHomeDirectory: (0, g.homedir)(),
        agentStoreSkillsDir: e,
        logWarning: (e, t) => {
          A.warn((0, r.q6)(), e, {
            code: t.code
          });
        }
      };
    }
    let Ke;
    async function ze(e) {
      const t = Ke;
      if (void 0 !== t) return await t;
      const i = async function (e) {
        const t = We();
        if (void 0 === t) return He;
        const i = e(t);
        let r = !1;
        const o = () => {
          (async () => {
            try {
              r = !0 === (await n.commands.executeCommand($e));
            } catch {}
          })();
        };
        o();
        let a = 0;
        const s = await Le(t, i, {
            isCancelled: () => r,
            onProgress: e => {
              a = e.total, o(), n.commands.executeCommand(Oe, {
                done: e.done,
                total: e.total
              }).then(void 0, () => {});
            }
          }),
          l = s.copied.length;
        if (!s.complete) return {
          complete: !1,
          doneCount: l,
          total: Math.max(a, l + s.failed.length),
          failed: s.failed.map(e => ({
            reason: e.reason
          }))
        };
        return {
          complete: !0,
          doneCount: l,
          total: Math.max(a, l),
          migratedRelativePaths: [...s.copied].sort()
        };
      }(e);
      Ke = i;
      try {
        return await i;
      } finally {
        Ke === i && (Ke = void 0);
      }
    }
    function Je(e) {
      return {
        sourceRoot: be(e.userHomeDirectory),
        destinationRoot: e.agentStoreSkillsDir,
        confirmDurable: async t => "synced-path" === (await e.requestScopedSync(t)) ? void 0 : "not-synced",
        sourceMissingReason: "source-missing",
        label: qe
      };
    }
    function Be(e) {
      return {
        sourceRoot: e.agentStoreSkillsDir,
        destinationRoot: be(e.userHomeDirectory),
        confirmDurable: async () => {},
        sourceMissingReason: "nothing-to-move",
        label: Ge
      };
    }
    function Xe(e, t) {
      if (void 0 === t || !Array.isArray(t.relativePaths) || t.relativePaths.some(e => "string" != typeof e || "" === e.trim())) throw new Error(`${e} requires relativePaths, a list of non-empty strings`);
    }
    function Ze(e) {
      e.subscriptions.push(n.commands.registerCommand("cursor.skillStore.copySkillsToStore", async () => await ze(Je)), n.commands.registerCommand("cursor.skillStore.copySkillsFromStore", async () => await ze(Be)), n.commands.registerCommand("cursor.skillStore.confirmStoreSkillsSynced", async () => await async function () {
        const e = Ve();
        if (void 0 === e) return {
          confirmed: !1,
          reason: "store-unavailable"
        };
        const t = await Ce(e),
          i = await (0, we.C)(t);
        return "synced-path" === i || 0 === t.length && "synced" === i ? {
          confirmed: !0
        } : {
          confirmed: !1,
          reason: i
        };
      }()), n.commands.registerCommand("cursor.skillStore.trashMigratedHomeSkills", async e => (Xe("trashMigratedHomeSkills", e), await async function (e) {
        const t = We();
        return void 0 === t ? {
          moves: [],
          failedCount: e.relativePaths.length
        } : await Ue(t, {
          sourceRoot: be(t.userHomeDirectory),
          destinationRoot: t.agentStoreSkillsDir,
          relativePaths: e.relativePaths,
          sourceMissingReason: "source-missing",
          label: qe
        });
      }(e))), n.commands.registerCommand("cursor.skillStore.trashMigratedStoreSkills", async e => (Xe("trashMigratedStoreSkills", e), await async function (e) {
        const t = We();
        return void 0 === t ? {
          moves: [],
          failedCount: e.relativePaths.length
        } : await Ue(t, {
          sourceRoot: t.agentStoreSkillsDir,
          destinationRoot: be(t.userHomeDirectory),
          relativePaths: e.relativePaths,
          sourceMissingReason: "nothing-to-move",
          label: Ge
        });
      }(e))));
    }
    const Ye = "cursor.skillStore.confirmOverwrite",
      Qe = {
        confirmed: !1,
        deleted: !1,
        storeUnavailable: !0
      };
    function et(e) {
      const [t] = we.dw.get();
      if (void 0 !== t) return {
        deleteDirectoryToTrash: me,
        requestScopedSync: we.C,
        saveDirtyDocumentsUnder: ne,
        confirmStoreOverwrite: async t => await async function (e, t) {
          try {
            return !0 === (await n.commands.executeCommand(Ye, {
              kind: e,
              collision: t
            }));
          } catch (e) {
            return A.warn((0, r.q6)(), "Skill store move: overwrite prompt failed", {
              error: String(e)
            }), !1;
          }
        }(e, t),
        userHomeDirectory: (0, g.homedir)(),
        agentStoreSkillsDir: t,
        logWarning: (e, t) => {
          A.warn((0, r.q6)(), e, {
            code: t.code
          });
        }
      };
    }
    async function tt(e, t) {
      const i = et(e);
      if (void 0 === i) return Qe;
      const r = "moveToStore" === e ? Fe : _e;
      try {
        return await r(i, {
          skillFilePath: t.skillFilePath
        });
      } catch (e) {
        if (e instanceof ke) return {
          confirmed: !1,
          deleted: !1,
          guardViolation: !0
        };
        throw e;
      }
    }
    function it(e, t) {
      if (void 0 === t || "string" != typeof t.skillFilePath || "" === t.skillFilePath.trim()) throw new Error(`${e} requires a non-empty skillFilePath`);
    }
    function rt(e) {
      e.subscriptions.push(n.commands.registerCommand("cursor.skillStore.moveSkillToStore", async e => (it("moveSkillToStore", e), await tt("moveToStore", e))), n.commands.registerCommand("cursor.skillStore.moveSkillOutOfStore", async e => (it("moveSkillOutOfStore", e), await tt("moveOutOfStore", e))));
    }
    async function nt(e, t) {
      let i;
      try {
        i = await ae(e.pluginsService, t.pluginId);
      } catch (e) {
        return ot(`Could not read the installed plugins: ${st(e)}`, t);
      }
      if (void 0 === i) return ot("The published plugin is not installed locally, so its skill files cannot be restored.", t);
      const r = function (e) {
        const t = e.skills.map(e => (0, m.dirname)(e.path)).filter(e => "" !== e && "." !== e && ".." !== e).map(t => (0, m.join)(e.installPath, t));
        return [...new Set(t)];
      }(i);
      if (0 === r.length) return ot("The published plugin has no skill folder to restore.", t);
      const n = (0, m.join)(i.installPath, "skills"),
        o = (0, m.join)(e.userHomeDirectory, ".cursor", "skills");
      try {
        return {
          restored: !0,
          skillPaths: await (0, x.V3H)({
            skillDirs: r,
            pluginSkillsRoot: n,
            skillsRoot: o
          }),
          filesMove: {
            previousDir: n,
            nextDir: o
          }
        };
      } catch (e) {
        return ot(st(e), t);
      }
    }
    function ot(e, t) {
      return A.warn((0, r.q6)(), "Unpublish skill: restore failed", {
        pluginId: t.pluginId,
        error: e
      }), {
        restored: !1,
        skillPaths: [],
        error: e
      };
    }
    function at(e, t) {
      return A.warn((0, r.q6)(), "Unpublish skill: cache removal skipped", {
        pluginId: t.pluginId,
        error: e
      }), {
        removed: !1
      };
    }
    function st(e) {
      return e instanceof Error ? e.message : String(e);
    }
    function lt(e) {
      const t = e;
      if (void 0 === t || "string" != typeof t.pluginId || "" === t.pluginId.trim()) throw new Error("unpublishSkill commands require a non-empty pluginId");
      return {
        pluginId: t.pluginId
      };
    }
    function ct(e, t) {
      e.subscriptions.push(n.commands.registerCommand("cursor.unpublishSkill.restoreLocalSkill", async e => {
        const i = lt(e);
        let r;
        try {
          r = await t;
        } catch {
          return {
            restored: !1,
            skillPaths: [],
            error: "The plugin subsystem is unavailable, so the skill files cannot be restored."
          };
        }
        return nt(r, i);
      }), n.commands.registerCommand("cursor.unpublishSkill.removePluginCache", async e => {
        const i = lt(e);
        let r;
        try {
          r = await t;
        } catch {
          return {
            removed: !1
          };
        }
        return async function (e, t) {
          let i;
          try {
            const r = await ae(e.pluginsService, t.pluginId);
            i = void 0 === r ? void 0 : oe(r);
          } catch (e) {
            return at(st(e), t);
          }
          const r = i?.marketplace;
          if (void 0 === i || void 0 === r) return at("plugin is no longer loaded from a marketplace", t);
          try {
            return await e.cacheManager.removeAllVersions({
              marketplaceSlug: r,
              pluginId: i.name
            }), await e.pluginsService.reload(), {
              removed: !0
            };
          } catch (e) {
            return at(st(e), t);
          }
        }(r, i);
      }));
    }