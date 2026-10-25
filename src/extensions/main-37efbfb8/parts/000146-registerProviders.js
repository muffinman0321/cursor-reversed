registerProviders() {
        this._gitContextProvider = {
          getCommits: this.searchCommits.bind(this),
          getFullCommit: (e, a) => async function (e, a, n) {
            const t = n ?? e;
            let s;
            try {
              s = await kce(t, ["show", "-m", `--pretty=format:%s${Zpe}%b${Zpe}%an${Zpe}%ad${Zpe}%cI${Zpe}%P${Zpe}`, a], {
                maxBuffer: 31457280
              });
            } catch (t) {
              if ("ERR_CHILD_PROCESS_STDIO_MAXBUFFER" === t?.code) return vce(e, a, n);
              throw t;
            }
            const [o, r, i, m, d, l, p] = s.split(Zpe, 7);
            return {
              sha: a,
              message: o,
              author: i,
              date: m,
              committerDate: d,
              description: r,
              diff: pce(p),
              parents: l ? l.trim().split(" ").filter(e => e.length > 0) : []
            };
          }(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", e, a),
          getCommitMetadataOnly: (e, a) => vce(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", e, a),
          getSingleFileDiff: (e, a, n) => async function (e, a, n, t) {
            const s = t ?? e;
            try {
              return pce(await kce(s, ["show", "-m", "--format=", a, "--", n], {
                maxBuffer: 10485760
              }));
            } catch (e) {
              return console.error(`[getSingleFileDiff] Failed to get diff for ${n}:`, e), [];
            }
          }(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", e, a, n),
          getGitRoot: e => this.getGitRoot(e),
          getPullRequests: this.searchPullRequests.bind(this),
          getFullPullRequest: this.getFullPullRequest.bind(this),
          getBranchPullRequests: this.getBranchPullRequests.bind(this),
          getIssues: this.searchIssues.bind(this),
          getFullIssue: this.getFullIssue.bind(this),
          getCommitRawByCommitHash: this.getCommitRawByCommitHash.bind(this),
          getDiffRaw: this.getDiffRaw.bind(this),
          getCurrentDiff: this.getCurrentGitDiff.bind(this),
          getBranchDiff: this.getBranchDiff.bind(this),
          getMergeBase: this.getMergeBase.bind(this),
          getDiff: this.getDiff.bind(this),
          getLastCommit: this.getLastCommit.bind(this),
          getGitLineBlame: this.getGitLogForLine.bind(this),
          getGitFileBlame: this.getGitLogForFile.bind(this),
          getGitFileLineBlame: this.getGitFileLineBlame.bind(this),
          getGitUpstreamURL: this.getGitUpstreamURL.bind(this),
          getFileContentAtRef: this.getFileContentAtRef.bind(this),
          getLastCommits: this.getLastCommits.bind(this),
          getSubmodules: this.getSubmodulesNew.bind(this),
          getFilenamesInCommit: this.getFilenamesInCommit.bind(this),
          checkoutAndPull: this.checkoutAndPull.bind(this),
          checkoutAndFastForward: this.checkoutAndFastForward.bind(this),
          getUserCommits: this.getUserCommits.bind(this),
          getEarlyCommitHash: this.getEarlyCommitHash.bind(this),
          createWorktree: this.createWorktree.bind(this),
          createWorktreeWithBranch: this.createWorktreeWithBranch.bind(this),
          generateUniqueWorktreePath: this.generateUniqueWorktreePath.bind(this),
          stageAllChanges: this.stageAllChanges.bind(this),
          commitChanges: this.commitChanges.bind(this),
          pushBranch: this.pushBranch.bind(this),
          removeWorktree: this.removeWorktree.bind(this),
          getCurrentBranch: this.getCurrentBranch.bind(this),
          hasUnpushedCommits: this.hasUnpushedCommits.bind(this),
          getDefaultBranch: this.getDefaultBranch.bind(this),
          getAllBranchNames: this.getAllBranchNames.bind(this),
          getRemoteNames: this.getRemoteNames.bind(this),
          createAndCheckoutBranch: this.createAndCheckoutBranch.bind(this),
          getBranchDivergenceStatus: this.getBranchDivergenceStatus.bind(this),
          getClosestRemoteRef: this.getClosestRemoteRef.bind(this),
          getGitUser: e => this.getGitUser(e),
          getGitUserEmail: e => this.getGitUserEmail(e),
          revertFile: this.revertFile.bind(this),
          getUntrackedFiles: this.getUntrackedFiles.bind(this),
          getGitStatusRaw: this.getGitStatusRaw.bind(this),
          areFilesCheckedInToRemote: this.areFilesCheckedInToRemote.bind(this),
          gitFetch: this.gitFetch.bind(this),
          getCommitDetails: this.getCommitDetails.bind(this),
          generateAndApplyPatch: this.generateAndApplyPatch.bind(this),
          executeGitCommand: this.executeGitCommand.bind(this),
          createTempIndexFile: this.createTempIndexFile.bind(this),
          deleteTempIndexFile: this.deleteTempIndexFile.bind(this),
          getGitTelemetryAttributes: this.getGitTelemetryAttributes.bind(this),
          getGitProcessStats: async () => this.getGitProcessStats(),
          areIgnored: this.areIgnored.bind(this),
          isGithubRepo: this.isGithubRepo.bind(this),
          getFilesChangedSinceCommit: this.getFilesChangedSinceCommit.bind(this),
          getDiffFileEntries: this.getDiffFileEntries.bind(this),
          getDiffFilesPatch: this.getDiffFilesPatch.bind(this),
          resolveGitRevision: this.resolveGitRevision.bind(this),
          getUntrackedFilePatch: this.getUntrackedFilePatch.bind(this),
          getFileContentForDiffScope: this.getFileContentForDiffScope.bind(this),
          stageFiles: this.stageFiles.bind(this),
          unstageFiles: this.unstageFiles.bind(this),
          unstageAllChanges: this.unstageAllChanges.bind(this),
          restoreFiles: this.restoreFiles.bind(this),
          restoreStagedAndWorkingFiles: this.restoreStagedAndWorkingFiles.bind(this),
          hardReset: this.hardReset.bind(this),
          resolveSubmoduleCommitShas: this.resolveSubmoduleCommitShas.bind(this),
          getRevListCount: this.getRevListCount.bind(this),
          getMergedInTips: this.getMergedInTips.bind(this)
        }, this.disposables.push(aa.scm.registerGitContextProvider(this._gitContextProvider));
      }
      dispose() {
        for (const e of this.disposables) e.dispose();
        this.watchers.clear(), this.gitRootStates.clear(), this.cachedRepositoryShallowInfo.clear(), this.cachedGitRoot.clear(), this.cachedMergeBase.clear(), this.cachedGitIdentity.clear(), this.cachedCommitHash.clear(), this.untrackedEntryCache.clear(), this.inFlightMergeBase.clear(), this.inFlightDefaultBranch.clear(), this.inFlightUpstreamURL.clear(), this.inFlightGitRoot.clear(), this.inFlightUntrackedFiles.clear(), this.inFlightLastCommits.clear();
      }
      async getUserCommits(e = 25, a) {
        const n = a ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          t = performance.now();
        try {
          let a = (await this.getCachedGitIdentity(n, "user.email", "GitProvider.getUserCommits")) ?? "";
          if (a || (a = (await this.getCachedGitIdentity(n, "user.name", "GitProvider.getUserCommits")) ?? ""), !a) try {
            a = Cle.userInfo().username;
          } catch {
            a = "";
          }
          const s = ["log", `--pretty=format:%H${Zpe}%s${ece}`, "-n", `${e}`];
          a && s.push("--author", a);
          const o = await this.executeGitCommandStable(n, s);
          return Ln.info(`Get user commits took ${performance.now() - t}ms for ${e} commits`), gce(o);
        } catch (e) {
          return Ln.error("Error getting user commits:", e), [];
        }
      }
      async getClosestRemoteRef(e) {
        const a = e?.cwd ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          n = e?.remoteName ?? "origin";
        try {
          const [e, t] = await Promise.all([this.executeGitCommandStable(a, ["rev-list", "--max-count=100", "HEAD"]), this.executeGitCommandStable(a, ["rev-list", "--max-count=100", "HEAD", "--not", `--remotes=${n}/*`])]),
            s = e.split("\n").filter(Boolean),
            o = new Set(t.split("\n").filter(Boolean));
          for (const e of s) if (!o.has(e)) return e;
          Ln.warn(`No closest remote ref found in the last ${s.length} commits for remote ${n}`);
        } catch (e) {
          Ln.error("Error while computing closest remote ref", e);
        }
        if (e?.fallbackToNthMostRecentCommit) try {
          let n = (await this.executeGitCommandStable(a, ["rev-list", "--max-count=1", "--skip", (e.fallbackToNthMostRecentCommit - 1).toString(), "HEAD"])).trim();
          if (n ? Ln.info(`Using fallback commit ${n.substring(0, 7)} as the ${e.fallbackToNthMostRecentCommit}th most recent commit`) : (n = await this.executeGitCommandStable(a, ["rev-list", "--max-count=1", "--reverse", "HEAD"]).then(e => e.trim()), n && Ln.info(`Using oldest commit ${n.substring(0, 7)} as fallback (history shorter than ${e.fallbackToNthMostRecentCommit} commits)`)), n) return n;
        } catch (e) {
          Ln.error("Error while getting fallback commit", e);
        }
      }
      async gitFetch(e) {
        const {
            cwd: a,
            branch: n,
            remote: t
          } = e,
          s = t || "origin";
        let o = n || (await this.getDefaultBranch({
          cwd: a
        }));
        o.startsWith(`${s}/`) && (o = o.substring(s.length + 1)), await this.executeGitCommandStable(a, ["fetch", s, o]);
      }
      async generateAndApplyPatch(e, a, n) {
        const t = e => e.replace(/\r\n/g, "\n").replace(/\r/g, "\n"),
          s = t(e),
          o = t(a),
          r = t(n);
        if (s === o) return n;
        if (s === r) return a;
        if (o === r) return n;
        const i = Ile.join(Cle.tmpdir(), `cursor-merge-${Ble()}`);
        await Nle.mkdir(i, {
          recursive: !0
        });
        try {
          const e = Ile.join(i, "base"),
            a = Ile.join(i, "ours"),
            t = Ile.join(i, "theirs");
          await Promise.all([Nle.writeFile(e, s, "utf8"), Nle.writeFile(a, r, "utf8"), Nle.writeFile(t, o, "utf8")]);
          const m = await new Promise((n, s) => {
              const o = ["merge-file", "-p", "-L", "Current (Your changes)", "-L", "Base (Original)", "-L", "Incoming (Background Agent changes)", a, e, t];
              Rle.execFile("git", o, {
                maxBuffer: 10485760,
                env: spe({
                  command: o[0]
                })
              }, (e, a) => {
                if (e && Number(e?.code ?? 1) > 1) return void s(e);
                n({
                  stdout: a || "",
                  hasConflicts: !(!e || 1 !== e?.code)
                });
              });
            }),
            d = (e => (e.match(/\r\n/g) || []).length > (e.match(/(?<!\r)\n/g) || []).length ? "\r\n" : "\n")(n);
          let l = m.stdout;
          if ("\r\n" === d && (l = l.replace(/\n/g, "\r\n")), m.hasConflicts) {
            const e = (l.match(/^<<<<<<< /gm) || []).length;
            Ln.info(`generateAndApplyPatch: ${e} conflict(s) found, preserving markers for manual resolution`);
          }
          return l;
        } catch (e) {
          return Ln.error("Error in git merge-file:", e), a;
        } finally {
          try {
            await Nle.rm(i, {
              recursive: !0,
              force: !0
            });
          } catch {}
        }
      }
      async executeGitCommand(e, a, n) {
        const t = n?.gitDir,
          s = n?.env,
          o = !1 !== n?.retry,
          r = t ? ["--git-dir", t, ...a] : [...a],
          i = {};
        n?.caller && (i.caller = n.caller), s && (i.env = {
          ...s
        });
        const m = o ? 5 : 0;
        let d,
          l = 0;
        for (; l <= m;) try {
          return await this.executeGitCommandStable(e, r, i);
        } catch (a) {
          if (d = a, l === m) {
            const n = `"git ${r.join(" ")}"`,
              t = `Error executing git: ${"string" == typeof a?.stderr ? a.stderr : String(a?.message ?? a)}, cwd: ${e}, command: ${n}`;
            throw Ln.error(t), new Error(t);
          }
          const n = 200,
            t = 8e3,
            s = Math.min(t, n * 2 ** l),
            o = Math.floor(Math.random() * s);
          Ln.debug(`Retrying git command (attempt ${l + 1} of ${m + 1}) after ${o}ms (cap=${s}ms): git ${r.join(" ")}`), await new Promise(e => setTimeout(e, o)), l++;
        }
        throw d ?? new Error("Unknown git execution error");
      }
      async createTempIndexFile() {
        const e = Cle.tmpdir(),
          a = Math.random().toString(36).substring(2, 15);
        return Ile.join(e, `cursor-git-index-${a}`);
      }
      async deleteTempIndexFile(e) {
        try {
          await Nle.unlink(e);
        } catch (a) {
          Ln.debug(`Failed to delete temporary index file ${e}:`, a);
        }
      }
      async getGitTelemetryAttributes(e) {
        const [a, n, t, s] = await Promise.all([this.getCurrentBranch({
          cwd: e
        }), this.getCommitHash(), this.getRepoInfo(), this.getDefaultBranch({
          cwd: e
        }).catch(() => {})]);
        return {
          gitBranch: a,
          gitCommit: n,
          repoName: t?.repo ?? void 0,
          repoOwner: t?.owner ?? void 0,
          primaryBranch: s
        };
      }
      async areIgnored(e) {
        if (this.extensionIsolationEnabled) throw new Error("areIgnored invoked with extension isolation enabled");
        if (await this.maybeResolveVsCodeGitApiThisCall(), 0 === e.length) return [];
        const a = e.map(e => e instanceof aa.Uri ? e : aa.Uri.from(e)),
          n = new Map();
        for (let e = 0; e < a.length; e++) {
          const t = a[e],
            s = await this.gitApi?.openRepository(t);
          if (!s) continue;
          const o = s.rootUri.toString(),
            r = n.get(o);
          r ? (r.uris.push(t), r.indices.push(e)) : n.set(o, {
            repo: s,
            uris: [t],
            indices: [e]
          });
        }
        const t = new Array(e.length).fill(!1);
        let s = !1;
        const o = Array.from(n.values()).map(async ({
          repo: e,
          uris: a,
          indices: n
        }) => {
          const o = a.map(e => e.fsPath),
            r = await e.checkIgnore(o).catch(e => (s || (s = !0, Ln.warn("git check-ignore failed, treating files as not ignored", e)), new Set()));
          for (let e = 0; e < a.length; e++) {
            const a = o[e],
              s = n[e];
            t[s] = r.has(a);
          }
        });
        return await Promise.all(o), t;
      }