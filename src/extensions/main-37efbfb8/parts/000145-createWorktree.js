async createWorktree(e, a) {
        const n = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        Ln.info(`Starting worktree creation for composer ${e}${a ? ` at ${a}` : ""}`);
        try {
          let t, s;
          await this.pruneStaleWorktrees(n);
          try {
            t = (await this.executeGitCommand(n, ["rev-parse", "HEAD"], {
              caller: "GitProvider.createWorktree.0"
            })).trim();
          } catch (e) {
            const a = e instanceof Error ? e.message : String(e);
            if (!(a.includes("unknown revision or path not in the working tree") || a.includes("ambiguous argument 'HEAD'") || a.includes("does not have any commits yet"))) throw e;
            Ln.info("Empty repository detected, creating initial empty commit to allow worktree creation"), await this.executeGitCommand(n, ["commit", "--allow-empty", "-m", "cursor: empty commit to allow worktree creation"]), t = (await this.executeGitCommand(n, ["rev-parse", "HEAD"], {
              caller: "GitProvider.createWorktree.1"
            })).trim();
          }
          const o = (aa.workspace.name ?? "default").replace(/[^a-zA-Z0-9._-]/g, "_"),
            r = Ile.join(this.worktreesRoot, o);
          a ? (s = a, await Nle.mkdir(Ile.dirname(s), {
            recursive: !0
          })) : (await Nle.mkdir(r, {
            recursive: !0
          }), s = "");
          let i = "",
            m = !1;
          const d = a ? 1 : 10;
          let l = 0;
          for (; l < d;) {
            if (!a) {
              i = lce(), s = Ile.join(r, i);
              try {
                await Nle.access(s), l++;
                continue;
              } catch {}
            }
            try {
              await this.executeGitCommand(n, ["worktree", "add", "--detach", s, t], {
                retry: !1,
                caller: "GitProvider.createWorktree"
              }), m = !0;
              break;
            } catch (e) {
              const n = e instanceof Error ? e.message : String(e),
                t = [s, Ile.basename(s), i, `'${s}'`, `"${s}"`, `'${i}'`, `"${i}"`];
              if (n.includes("already exists") && t.some(e => n.includes(e)) && !a) {
                Ln.debug(`Worktree path ${s} already exists, retrying with new ID (attempt ${l + 1}/${d})`), l++;
                continue;
              }
              throw Ln.error(`Failed to create worktree at ${s} (attempt ${l + 1}/${d})`, e), e;
            }
          }
          if (!m) throw new Error(`Failed to generate unique worktree name after ${d} attempts`);
          const p = await this.getDirtyFiles(n);
          return await this.handleDirtyFiles(n, s, p), Ln.info(`Successfully created worktree at ${s} for composer ${e}, commit: ${t}`), {
            worktreePath: s,
            commitHash: t
          };
        } catch (a) {
          throw Ln.error(`Error creating worktree for composer ${e}:`, a), a;
        }
      }
      async createWorktreeWithBranch(e) {
        const {
            branchName: a,
            worktreeFilePath: n,
            targetPath: t,
            excludeDirtyFiles: s
          } = e,
          o = n || (aa.workspace.workspaceFolders?.[0].uri.fsPath ?? ""),
          r = "createBranch" === e.mode ? ` from base: ${e.baseBranch}` : "";
        Ln.info(`Starting worktree creation with branch: ${a}${r} from cwd: ${o}`);
        try {
          await this.pruneStaleWorktrees(o);
          const n = await this.getDirtyFiles(o),
            r = t || (await this.generateUniqueWorktreePath());
          if ("checkoutBranch" === e.mode) await this.executeGitCommand(o, ["worktree", "add", r, e.branchName], {
            retry: !1,
            caller: "GitProvider.createWorktreeWithBranch"
          });else if (a) await this.executeGitCommand(o, ["worktree", "add", "-b", a, r, e.baseBranch], {
            retry: !1,
            caller: "GitProvider.createWorktreeWithBranch"
          });else {
            const a = (await this.executeGitCommandStable(o, ["rev-parse", e.baseBranch])).trim();
            await this.executeGitCommand(o, ["worktree", "add", "-d", r, a], {
              retry: !1,
              caller: "GitProvider.createWorktreeWithBranch"
            });
          }
          s || (await this.handleDirtyFiles(o, r, n));
          const i = (await this.executeGitCommandStable(r, ["rev-parse", "HEAD"], {
            caller: "GitProvider.createWorktreeWithBranch"
          })).trim();
          return Ln.info(`Successfully created worktree with branch at ${r}, branch: ${a}, commit: ${i}`), {
            worktreePath: r,
            commitHash: i,
            branchName: a
          };
        } catch (e) {
          throw Ln.error(`Error creating worktree with branch ${a}:`, e), e;
        }
      }
      async stageAllChanges(e) {
        await this.executeGitCommandStable(e, ["add", "-A"]);
      }
      async commitChanges(e, a) {
        "" !== (await this.executeGitCommandStable(e, ["status", "--porcelain"], {
          caller: "GitProvider.commitChanges"
        })).trim() ? (await this.executeGitCommandStable(e, ["commit", "-m", a]), Ln.info(`Committed changes in ${e} with message: ${a}`)) : Ln.info(`No changes to commit in ${e}`);
      }
      async pushBranch(e, a, n = "origin") {
        await this.executeGitCommandStable(e, ["push", "--set-upstream", n, a], {
          caller: "GitProvider.pushBranch"
        }), Ln.info(`Successfully pushed branch ${a} to ${n}`);
      }
      _getDiffRangeArgs(e) {
        switch (e.scope) {
          case "unstaged":
            return [];
          case "staged":
            return ["--cached"];
          case "committed":
            return [e.mergeBaseRef, e.targetRef ?? "HEAD"];
          case "ref":
            return [e.ref];
          default:
            throw new Error(`Unknown git diff scope: ${e}`);
        }
      }
      async _showGitObjectBounded(e, a, n) {
        let t;
        try {
          const s = await this.executeGitCommandStable(e, ["--no-optional-locks", "cat-file", "-s", a], {
              caller: `${n}.sizeCheck`
            }),
            o = Ece._parseCatFileSize(s);
          if (void 0 === o) return;
          t = o;
        } catch {
          return;
        }
        if (!(t > ice)) try {
          return await this.executeGitCommandStable(e, ["show", a], {
            caller: n
          });
        } catch {
          return;
        }
      }
      static _parseCatFileSize(e) {
        const a = e.trim();
        if (!/^\d+$/.test(a)) return;
        const n = Number(a);
        return Number.isFinite(n) ? n : void 0;
      }
      async getFileContentForDiffScope({
        cwd: e,
        filePath: a,
        scope: n,
        mergeBaseRef: t,
        ref: s
      }) {
        if ("working" === n) try {
          const n = Ile.join(e, a);
          return (await Nle.stat(n)).size > ice ? "" : await Nle.readFile(n, "utf8");
        } catch {
          return "";
        }
        let o;
        switch (n) {
          case "staged":
            o = "";
            break;
          case "head":
            o = s ?? "HEAD";
            break;
          case "mergeBase":
            if (!t) throw new Error("mergeBaseRef is required for mergeBase scope");
            o = t;
            break;
          default:
            throw new Error(`Unknown file content scope: ${n}`);
        }
        return (await this._showGitObjectBounded(e, o ? `${o}:${a}` : `:${a}`, "GitProvider.getFileContentForDiffScope")) ?? "";
      }
      async getDiffFilesPatch(e) {
        if (0 === e.filePaths.length) return "";
        const a = await this.executeGitCommandStable(e.cwd, ["-c", "core.quotePath=false", "-c", "diff.noprefix=false", "-c", "diff.mnemonicPrefix=false", "--no-optional-locks", "diff", "--no-ext-diff", "--no-color", ...this._getDiffRangeArgs(e), "--", ...e.filePaths], {
          caller: "GitProvider.getDiffFilesPatch"
        });
        return this.enforceDiffReplyByteLimit(a, await this.resolveDiffReplyLimitBytes());
      }
      async getStablePatchId(e) {
        return (await this.executeGitCommandStable(e.cwd, ["patch-id", "--stable"], {
          input: e.diff,
          caller: "GitProvider.getStablePatchId"
        })).trim().split(/\s+/)[0] || void 0;
      }
      async resolveGitRevision(e) {
        const a = e.verify ? ["rev-parse", "--verify", e.revision] : ["rev-parse", e.revision],
          n = `${e.cwd}\0${e.verify ? 1 : 0}\0${e.revision}`;
        return this.singleFlight(this.inFlightRevisionResolve, n, async () => (await this.executeGitCommandStable(e.cwd, a, {
          caller: "GitProvider.resolveGitRevision"
        })).trim());
      }
      async getUntrackedFilePatch(e) {
        try {
          if ((await Nle.stat(Ile.join(e.cwd, e.filePath))).size > ice) return "";
        } catch {}
        return this.executeGitCommandStable(e.cwd, ["--no-optional-locks", "diff", "--no-index", "--", "/dev/null", e.filePath], {
          caller: "GitProvider.getUntrackedFilePatch"
        }).catch(e => null != e && "object" == typeof e && "stdout" in e && "string" == typeof e.stdout ? e.stdout : "");
      }
      tryGetUnstagedPathsFromGitApiState(e) {
        if ("unstaged" !== e.scope) return;
        if (e.targets && e.targets.length > 0) return;
        const a = this.gitApi?.getRepository(aa.Uri.file(e.cwd));
        if (!a) return;
        const n = a.rootUri.fsPath;
        if ("" !== Ile.relative(n, e.cwd)) return;
        const t = aa.workspace.getConfiguration("git", aa.Uri.file(e.cwd));
        if (!1 === t.get("autorefresh")) return;
        const s = a.state,
          o = t.get("statusLimit") ?? 1e4,
          r = s.indexChanges.length + s.workingTreeChanges.length + s.untrackedChanges.length + s.mergeChanges.length;
        if (o > 0 && r >= o) return;
        const i = e => {
            if (!e) return;
            const a = Ile.relative(n, e.fsPath);
            return !a || a.startsWith("..") || Ile.isAbsolute(a) ? void 0 : a.split(Ile.sep).join("/");
          },
          m = [...s.workingTreeChanges, ...s.untrackedChanges, ...s.mergeChanges],
          d = [],
          l = [],
          p = new Set();
        for (const e of m) {
          const a = i(e.uri);
          if (void 0 === a || p.has(a)) continue;
          p.add(a);
          const n = e.status;
          n === tce ? l.push(a) : n !== sce && d.push({
            path: a,
            renamedFromPath: n === oce ? i(e.originalUri) : void 0
          });
        }
        return {
          trackedPaths: d,
          untrackedPaths: l
        };
      }
      async getDiffFileEntries(e) {
        const a = ["--no-optional-locks", "diff", ...this._getDiffRangeArgs(e)],
          n = e.targets && e.targets.length > 0 ? ["--", ...e.targets] : [];
        if (e.freshStatus) {
          const a = this.gitApi?.getRepository(aa.Uri.file(e.cwd));
          a?.status?.().catch(() => {});
        }
        const t = e.freshStatus ? void 0 : this.tryGetUnstagedPathsFromGitApiState(e),
          {
            skeletons: s,
            numstatRecords: o,
            objectNamesByPath: r
          } = function (e) {
            const a = e.split("\0"),
              n = [],
              t = new Map();
            let s = 0;
            for (; s < a.length && a[s].startsWith(":"); s++) {
              const e = a[s].slice(1).split(" "),
                o = e[4] ?? "",
                r = a.at(++s),
                i = o.startsWith("R") || o.startsWith("C") ? a.at(++s) : r;
              e.length < 5 || !r || !i || (n.push({
                path: i,
                renamedFromPath: o.startsWith("R") ? r : void 0,
                status: ble(o[0])
              }), t.set(i, e[3]));
            }
            return {
              skeletons: n,
              numstatRecords: Ale(a.slice(s).join("\0")),
              objectNamesByPath: t
            };
          }(await this.executeGitCommandStable(e.cwd, [...a, "--raw", "--numstat", "--no-abbrev", "-z", ...n], {
            caller: "GitProvider.getDiffFileEntries.rawNumstat"
          }));
        let i = Ole(s, o);
        const m = t && function (e, a) {
          if (e.length !== a.length) return !1;
          const n = new Map(e.map(e => [e.path, e]));
          return a.every(e => {
            const a = n.get(e.toPath);
            if (!a) return !1;
            const t = e.fromPath !== e.toPath ? e.fromPath : void 0;
            return a.renamedFromPath === t;
          });
        }(t.trackedPaths, o) ? t.untrackedPaths : void 0;
        "staged" === e.scope && (i = i.map(e => {
          const a = r.get(e.path);
          return void 0 !== a ? {
            ...e,
            indexObjectName: a
          } : e;
        }));
        if ("unstaged" === e.scope && "hidden" !== aa.workspace.getConfiguration("git", aa.Uri.file(e.cwd)).get("untrackedChanges")) {
          let a,
            t = !1;
          if (void 0 !== m) m.length > ace ? (Ln.warn(`getDiffFileEntries: capping ${m.length} state-derived untracked files to 10000`), a = m.slice(0, ace)) : a = m;else {
            const n = await this.getUntrackedFiles(e.cwd, e.targets);
            a = n ?? [], t = void 0 === n;
          }
          const s = new Gle(64),
            o = await Promise.all(a.map(a => s.withSemaphore(async () => this.getUntrackedDiffEntry({
              cwd: e.cwd,
              filePath: a
            }))));
          i.push(...o), 0 !== n.length || t || this.untrackedEntryCache.retainOnly(e.cwd, new Set(a));
        }
        return 0 === n.length && i.length > nce ? (Ln.warn(`getDiffFileEntries: capping ${i.length} entries to 10000`), i.slice(0, nce)) : i;
      }
      async getUntrackedDiffEntry(e) {
        const a = Ile.join(e.cwd, e.filePath),
          n = await this.untrackedEntryCache.get({
            cwd: e.cwd,
            relativePath: e.filePath,
            absolutePath: a
          });
        if (n) return n;
        const t = Date.now(),
          {
            entry: s,
            stats: o
          } = await this.readUntrackedDiffEntry({
            filePath: e.filePath,
            absolutePath: a
          });
        return o && this.untrackedEntryCache.store({
          cwd: e.cwd,
          relativePath: e.filePath,
          stats: o,
          readStartedAtMs: t,
          entry: s
        }), s;
      }
      async readUntrackedDiffEntry({
        filePath: e,
        absolutePath: a
      }) {
        let n,
          t,
          s = !1,
          o = 0,
          r = !1,
          i = !1,
          m = !1;
        try {
          const e = await Nle.open(a, "r");
          try {
            let a;
            try {
              a = await e.stat(), n = a.size;
            } catch {}
            const d = new Uint8Array(8192);
            let l = 0;
            for (; l < rce;) {
              const a = Math.min(d.length, rce - l),
                {
                  bytesRead: n
                } = await e.read(d, 0, a, l);
              if (n <= 0) {
                m = !0;
                break;
              }
              l += n;
              const t = d.subarray(0, n);
              if (!r && (s = Mle(t), s)) break;
              r = !0;
              for (let e = 0; e < t.length; e++) 10 === t[e] && (o += 1);
              if (i = 10 === t[t.length - 1], n < a) {
                m = !0;
                break;
              }
            }
            if (!s && !m && l >= rce) {
              const {
                bytesRead: a
              } = await e.read(d, 0, 1, l);
              m = a <= 0;
            }
            t = a;
          } finally {
            await e.close();
          }
        } catch {}
        return !s && r && m && !i && (o += 1), {
          entry: {
            path: e,
            status: "untracked",
            additions: s ? 0 : o,
            deletions: 0,
            isBinary: s || void 0,
            byteSize: n
          },
          stats: t
        };
      }
      async stageFiles(e) {
        if (0 === e.filePaths.length) return;
        if (!([...mce(e.filePaths, 3e4)].length > 1 || e.filePaths.length >= 48)) return void (await this.executeGitCommandStable(e.cwd, ["add", "--", ...e.filePaths], {
          caller: "GitProvider.stageFiles"
        }));
        const a = Ile.join(Cle.tmpdir(), `cursor-stage-${Ble()}.pathspec`);
        try {
          await Nle.writeFile(a, e.filePaths.join("\n"), "utf8"), await this.executeGitCommandStable(e.cwd, ["add", "--pathspec-from-file", a], {
            caller: "GitProvider.stageFiles"
          });
        } finally {
          await Nle.unlink(a).catch(() => {});
        }
      }
      async unstageFiles(e) {
        0 !== e.filePaths.length && (await this.executeGitCommandStable(e.cwd, ["restore", "--staged", "--", ...e.filePaths], {
          caller: "GitProvider.unstageFiles"
        }));
      }
      async unstageAllChanges(e) {
        await this.executeGitCommandStable(e, ["restore", "--staged", "."], {
          caller: "GitProvider.unstageAllChanges"
        });
      }
      async restoreFiles(e) {
        0 !== e.filePaths.length && (await this.executeGitCommandStable(e.cwd, ["checkout", "--", ...e.filePaths], {
          caller: "GitProvider.restoreFiles"
        }));
      }
      async restoreStagedAndWorkingFiles(e) {
        0 !== e.filePaths.length && (await this.executeGitCommandStable(e.cwd, ["restore", "--source=HEAD", "--staged", "--worktree", "--", ...e.filePaths], {
          caller: "GitProvider.restoreStagedAndWorkingFiles"
        }));
      }
      async hardReset(e) {
        await this.executeGitCommandStable(e.cwd, ["reset", "--hard", e.ref ?? "HEAD"], {
          caller: "GitProvider.hardReset"
        });
      }
      async resolveSubmoduleCommitShas(e) {
        const a = a => this.executeGitCommandStable(e.cwd, a, {
            caller: "GitProvider.resolveSubmoduleCommitShas"
          }).then(e => e.trim()),
          n = e => {
            const a = /^[0-9]+ commit ([0-9a-f]+)\t/.exec(e);
            return a?.[1];
          };
        switch (e.scope) {
          case "unstaged":
            {
              const [n, t] = await Promise.all([a(["rev-parse", `:0:${e.submodulePath}`]).catch(() => ""), a(["-C", e.submodulePath, "rev-parse", "HEAD"]).catch(() => "")]);
              return {
                oldSha: n || void 0,
                newSha: t || void 0
              };
            }
          case "staged":
            {
              const [t, s] = await Promise.all([a(["ls-tree", "HEAD", e.submodulePath]).catch(() => ""), a(["rev-parse", `:0:${e.submodulePath}`]).catch(() => "")]);
              return {
                oldSha: n(t),
                newSha: s || void 0
              };
            }
          case "committed":
            {
              if (!e.mergeBaseRef || !e.targetRef) return {
                oldSha: void 0,
                newSha: void 0
              };
              const [t, s] = await Promise.all([a(["ls-tree", e.mergeBaseRef, e.submodulePath]).catch(() => ""), a(["ls-tree", e.targetRef, e.submodulePath]).catch(() => "")]);
              return {
                oldSha: n(t),
                newSha: n(s)
              };
            }
          default:
            {
              const a = e.scope;
              throw new Error(`Unknown scope: ${a}`);
            }
        }
      }
      async getRevListCount(e) {
        try {
          const a = await this.executeGitCommandStable(e.cwd, ["rev-list", "--count", `${e.fromRef}..${e.toRef}`], {
            caller: "GitProvider.getRevListCount"
          });
          return parseInt(a.trim(), 10) || 0;
        } catch {
          return 0;
        }
      }
      async getMergedInTips(e) {
        try {
          const a = await this.executeGitCommandStable(e.cwd, ["rev-list", "--first-parent", "--merges", "--parents", "--max-count=32", `${e.sinceRef}..${e.ref}`], {
              caller: "GitProvider.getMergedInTips"
            }),
            n = [],
            t = new Set();
          for (const e of a.split("\n")) {
            const a = e.trim().split(/\s+/).filter(Boolean);
            for (let e = 2; e < a.length; e++) {
              const s = a[e];
              t.has(s) || (t.add(s), n.push(s));
            }
          }
          return n;
        } catch (a) {
          throw Ln.warn(`getMergedInTips failed for ${e.sinceRef}..${e.ref}:`, a), a;
        }
      }
      async getWorktreeInfo(e) {
        const a = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          n = (await this.executeGitCommandStable(a, ["worktree", "list", "--porcelain"], {
            caller: "GitProvider.getWorktreeInfo"
          })).split("\n");
        let t, s, o;
        for (let a = 0; a < n.length; a++) {
          const r = n[a];
          if (r.startsWith("worktree ") && (t = r.substring(9).trim(), s = void 0, o = void 0, t.includes(e) && a + 1 < n.length && n[a + 1].startsWith("HEAD "))) {
            if (s = n[a + 1].substring(5).trim(), a + 2 < n.length) {
              const e = n[a + 2];
              e.startsWith("branch refs/heads/") && (o = e.substring(18).trim());
            }
            return {
              worktreePath: t,
              commitHash: s,
              ...(void 0 !== o && {
                branchName: o
              })
            };
          }
        }
        Ln.error(`Worktree not found: ${e}`);
      }
      async removeWorktree(e, a) {
        const n = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          t = "object" == typeof a ? a : void 0;
        try {
          let a;
          if (t?.deleteBranch) {
            const s = await this.getWorktreeInfo(e);
            s?.branchName && (await this.shouldDeleteWorktreeBranch(n, s.branchName, t)) && (a = s.branchName);
          }
          await this.executeGitCommandStable(n, ["worktree", "remove", e, "--force"], {
            caller: "GitProvider.removeWorktree"
          }), a && (await this.executeGitCommandStable(n, ["branch", "-D", a], {
            caller: "GitProvider.removeWorktree.deleteBranch"
          }).catch(e => {
            Ln.warn(`Failed to delete branch ${a} after worktree removal:`, e);
          }));
        } catch (e) {
          throw Ln.error("Error removing worktree:", e), e;
        }
      }
      async shouldDeleteWorktreeBranch(e, a, n) {
        if ("main" === a || "master" === a) return !1;
        if ("always" === n.deleteBranch) return !0;
        if ("ifNoUniqueCommits" !== n.deleteBranch) return !1;
        try {
          const t = n.branchBaseRef?.trim() || (await this.getDefaultBranch({
              cwd: e,
              withoutOrigin: !0
            })),
            s = await this.executeGitCommandStable(e, ["rev-list", "--count", `${t}..${a}`], {
              caller: "GitProvider.removeWorktree.branchUniqueCommitCount"
            }),
            o = parseInt(s.trim(), 10);
          return Number.isFinite(o) && 0 === o;
        } catch (e) {
          return Ln.warn(`Skipping branch deletion for ${a}; could not determine unique commits:`, e), !1;
        }
      }
      async getCachedGitIdentity(e, a, n) {
        const t = Date.now(),
          s = `${e}\0${a}`,
          o = this.cachedGitIdentity.get(s);
        if (o && o.expiresAtMs > t) return o.value;
        try {
          const o = (await this.executeGitCommandStable(e, ["config", a], {
            caller: n
          })).trim() || void 0;
          return this.cachedGitIdentity.set(s, {
            value: o,
            expiresAtMs: t + 3e4
          }), o;
        } catch (e) {
          return void (1 === e?.exitCode && this.cachedGitIdentity.set(s, {
            value: void 0,
            expiresAtMs: t + 3e4
          }));
        }
      }
      async getGitUser(e) {
        const a = e?.trim() || aa.workspace.workspaceFolders?.[0].uri.fsPath || "";
        if (a) return this.getCachedGitIdentity(a, "user.name", "GitProvider.getGitUser");
      }
      async getGitUserEmail(e) {
        const a = e?.trim() || aa.workspace.workspaceFolders?.[0].uri.fsPath || "";
        if (a) return this.getCachedGitIdentity(a, "user.email", "GitProvider.getGitUserEmail");
      }
      async getAllBranchNames(e) {
        const a = e?.cwd?.trim() || aa.workspace.workspaceFolders?.[0]?.uri.fsPath || "";
        if (a) try {
          const n = ["for-each-ref", "--format=%(refname)"];
          "committerdate" === e?.sortBy && n.push("--sort=-committerdate"), n.push("refs/heads"), e?.includeRemotes && n.push("refs/remotes");
          let t = (await this.executeGitCommandStable(a, n, {
            caller: "GitProvider.getAllBranchNames"
          })).split("\n").map(e => function (e) {
            if (e.startsWith("refs/heads/")) return e.slice(11);
            if (e.startsWith("refs/remotes/")) {
              const a = e.slice(13);
              return a.endsWith("/HEAD") ? a.slice(0, -5) : a;
            }
            return e;
          }(e.trim())).filter(e => e && "HEAD" !== e);
          return "number" == typeof e?.count && Number.isFinite(e.count) && e.count > 0 && (t = t.slice(0, Math.floor(e.count))), t;
        } catch (e) {
          return void Ln.error("Error getting branch names:", e);
        }
      }
      async getRemoteNames(e) {
        const a = e?.cwd?.trim() || aa.workspace.workspaceFolders?.[0]?.uri.fsPath || "";
        if (a) try {
          return (await this.executeGitCommandStable(a, ["remote"], {
            caller: "GitProvider.getRemoteNames"
          })).split("\n").map(e => e.trim()).filter(e => e.length > 0);
        } catch (e) {
          return void Ln.error("Error getting remote names:", e);
        }
      }
      async createAndCheckoutBranch(e) {
        const a = e.cwd.trim(),
          n = e.branchName.trim();
        if (!a) return {
          status: "failed"
        };
        if (!n) return {
          status: "invalidName"
        };
        try {
          await this.maybeResolveVsCodeGitApiThisCall();
          const t = this.gitApi?.getRepository(aa.Uri.file(a));
          if (t) await t.createBranch(n, !0, e.startPoint);else {
            const t = ["checkout", "-q", "-b", n, "--no-track"];
            e.startPoint && t.push(e.startPoint), await this.executeGitCommand(a, t, {
              retry: !1,
              caller: "GitProvider.createAndCheckoutBranch"
            });
          }
          return {
            status: "created"
          };
        } catch (e) {
          const a = "object" == typeof e && null !== e && "gitErrorCode" in e && "string" == typeof e.gitErrorCode ? e.gitErrorCode : void 0,
            n = e instanceof Error ? e.message : String(e);
          return "BranchAlreadyExists" === a || /already exists/i.test(n) ? {
            status: "alreadyExists"
          } : "InvalidBranchName" === a || /not a valid branch name|invalid branch name/i.test(n) ? {
            status: "invalidName"
          } : "RepositoryIsLocked" === a || /another git process|index\.lock/i.test(n) ? {
            status: "repositoryLocked"
          } : "NotAGitRepository" === a || /not a git repository/i.test(n) ? {
            status: "notRepository"
          } : {
            status: "failed"
          };
        }
      }
      async getBranchDivergenceStatus(e) {
        const a = aa.workspace.workspaceFolders?.[0]?.uri.fsPath ?? "",
          n = e.cwd && e.cwd.length > 0 ? e.cwd : a,
          t = e.remoteRef?.trim(),
          s = e.ref ?? "HEAD";
        if (!n || 0 === n.length || !t || 0 === t.length) return We.unknown;
        try {
          const e = await this.executeGitCommandStable(n, ["rev-list", "--left-right", "--count", `${s}...${t}`], {
              caller: "GitProvider.getBranchDivergenceStatus"
            }),
            [a = "0", o = "0"] = e.trim().split("\t"),
            r = Number.parseInt(a, 10) || 0,
            i = Number.parseInt(o, 10) || 0;
          return 0 === r && 0 === i ? We.inSync : r > 0 && 0 === i ? We.localAhead : 0 === r && i > 0 ? We.remoteAhead : We.diverged;
        } catch (e) {
          return Ln.warn("Error determining branch divergence status", e), We.unknown;
        }
      }
      async hasUnpushedCommits(e) {
        const a = aa.workspace.workspaceFolders?.[0]?.uri.fsPath ?? "",
          n = e.cwd && e.cwd.length > 0 ? e.cwd : a,
          t = e.ref?.trim() || "HEAD",
          s = e.remoteName?.trim() || "origin";
        if (!n || 0 === n.length) return !1;
        try {
          const e = await this.resolvePushedRef({
            cwd: n,
            ref: t,
            remoteName: s
          });
          return (await this.executeGitCommandStable(n, ["rev-list", "--max-count=1", t, "--not", e ?? `--remotes=${s}`], {
            caller: "GitProvider.hasUnpushedCommits"
          })).trim().length > 0;
        } catch (e) {
          return Ln.warn("Error determining whether branch has unpushed commits", e), !1;
        }
      }
      async resolvePushedRef({
        cwd: e,
        ref: a,
        remoteName: n
      }) {
        try {
          const n = (await this.executeGitCommandStable(e, ["rev-parse", "--symbolic-full-name", `${a}@{push}`], {
            caller: "GitProvider.hasUnpushedCommits.push"
          })).trim();
          if (n.length > 0) return n;
        } catch {}
        if ("HEAD" === a) return;
        const t = `refs/remotes/${n}/${a}`;
        try {
          return await this.executeGitCommandStable(e, ["rev-parse", "--verify", "--quiet", t], {
            caller: "GitProvider.hasUnpushedCommits.sameNamedRemote"
          }), t;
        } catch {
          return;
        }
      }
      async getUntrackedFiles(e, a) {
        const n = e ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          t = `${n}\0${(a ?? []).join("\0")}`,
          s = await this.singleFlight(this.inFlightUntrackedFiles, t, async () => {
            try {
              const e = ["ls-files", "--others", "--exclude-standard"];
              a && a.length > 0 && e.push("--", ...a);
              const t = await this.executeGitCommandStable(n, e),
                s = t ? t.split("\n").filter(Boolean) : [];
              return s.length > ace ? (Ln.warn(`getUntrackedFiles: capping ${s.length} untracked files to 10000`), s.slice(0, ace)) : s;
            } catch (e) {
              return void Ln.error("Error getting untracked files:", e);
            }
          });
        return s?.slice();
      }
      async getGitStatusRaw() {
        try {
          return await this.getGitStatus("GitProvider.getGitStatusRaw");
        } catch (e) {
          return void Ln.error("Error getting git status:", e);
        }
      }
      async areFilesCheckedInToRemote(e) {
        const a = Array.isArray(e) ? e : [e],
          n = {};
        if (0 === a.length) return n;
        const t = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          s = await this.getDefaultBranch();
        try {
          const e = a.map(e => `${s}:${e}`),
            o = (await this.executeGitCommandStable(t, ["cat-file", "--batch-check=%(objectname) %(objecttype)"], {
              input: e.join("\n") + "\n",
              caller: "GitProvider.areFilesCheckedInToRemote"
            })).split("\n");
          for (let e = 0; e < a.length; e++) {
            const t = o[e];
            n[a[e]] = void 0 !== t && t.length > 0 && !t.endsWith(" missing");
          }
          return n;
        } catch (e) {
          throw Ln.error("Error checking if files are checked in to remote:", e), e;
        }
      }
      getGitContextProvider() {
        return this._gitContextProvider;
      }