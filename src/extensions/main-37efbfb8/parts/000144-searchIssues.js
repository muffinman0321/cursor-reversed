async searchIssues(e, a) {
        try {
          const n = await this.getOktokitClient();
          let t;
          if ("*" === a) t = `${e} is:issue`;else {
            const n = await this.resolveRepoInfo(a);
            t = `${e} repo:${n.owner}/${n.repo} is:issue`;
          }
          return (await n.search.issuesAndPullRequests({
            q: t,
            sort: "updated",
            order: "desc",
            per_page: 100
          })).data.items.map(e => ({
            number: e.number,
            id: e.id,
            title: e.title,
            url: e.html_url
          }));
        } catch (e) {
          if (e instanceof Error) {
            if (Ln.error(`Error searching issues: ${e.message}`), e.message.includes("Validation Failed")) return Ln.warn("Unable to search issues. This may be due to repository permissions or visibility settings."), [];
          } else Ln.error("Unknown error occurred while searching issues");
          return [];
        }
      }
      async fetchAllIssueComments(e, a, n) {
        const t = [];
        let s = 1;
        for (; s <= 3;) try {
          const o = await e.issues.listComments({
            owner: a.owner,
            repo: a.repo,
            issue_number: n,
            per_page: 100,
            page: s
          });
          if (0 === o.data.length) break;
          const r = o.data.map(e => ({
            id: e.id,
            body: e.body ?? "",
            author: e.user?.login,
            created_at: e.created_at,
            updated_at: e.updated_at,
            author_association: e.author_association
          }));
          if (t.push(...r), o.data.length < 100) break;
          s++;
        } catch (e) {
          Ln.error(`Error fetching comments for issue #${n}:`, e);
          break;
        }
        return t;
      }
      async fetchLastCursorBotReview(e, a, n) {
        try {
          const t = (await e.pulls.listReviews({
            owner: a.owner,
            repo: a.repo,
            pull_number: n,
            per_page: 100
          })).data.filter(e => ("cursor-com[bot]" === e.user?.login || "cursor[bot]" === e.user?.login) && e.body && "" !== e.body.trim());
          if (0 === t.length) return;
          const s = t[t.length - 1],
            o = s.submitted_at ?? new Date().toISOString();
          return {
            id: s.id,
            body: s.body ?? "",
            author: s.user?.login,
            created_at: o,
            updated_at: o,
            author_association: "CONTRIBUTOR"
          };
        } catch (e) {
          return void Ln.error(`Error fetching PR reviews for #${n}:`, e);
        }
      }
      async getFullIssue(e, a) {
        try {
          const n = await this.getOktokitClient(),
            t = await this.resolveRepoInfo(a),
            [s, o] = await Promise.all([n.issues.get({
              owner: t.owner,
              repo: t.repo,
              issue_number: e
            }), this.fetchAllIssueComments(n, t, e)]),
            r = s.data;
          return {
            id: r.id,
            number: r.number,
            title: r.title,
            body: r.body ?? "",
            state: r.state,
            url: r.html_url,
            author: r.user?.login,
            date: r.created_at,
            labels: r.labels?.map(e => "string" == typeof e ? e : e.name ?? "").filter(Boolean),
            assignees: r.assignees?.map(e => e.login).filter(Boolean),
            comments: o
          };
        } catch (e) {
          if (e instanceof Error) {
            if (Ln.error(`Error getting full issue: ${e.message}`), e.message.includes("Validation Failed")) return void Ln.warn("Unable to get issue. This may be due to repository permissions or visibility settings.");
          } else Ln.error("Unknown error occurred while getting issue");
          return;
        }
      }
      async searchCommits(e, a) {
        const n = a ? Ile.join(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", a) : aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          [t, s] = await Promise.all([hce(n, e), fce(n, e)]),
          o = new Set(),
          r = [];
        let i = 0,
          m = 0;
        for (; i < t.length || m < s.length;) i < t.length && (o.has(t[i].sha) || (r.push(t[i]), o.add(t[i].sha)), i++), m < s.length && (o.has(s[m].sha) || (r.push(s[m]), o.add(s[m].sha)), m++);
        return r;
      }
      async getCurrentGitDiff(e) {
        return pce(await this.getGitDiff(e?.cwd));
      }
      async getDiffRaw() {
        const e = await this.getGitDiff();
        return this.enforceDiffReplyByteLimit(e, await this.resolveDiffReplyLimitBytes());
      }
      async resolveDiffReplyLimitBytes() {
        try {
          const e = await aa.cursor.getDynamicConfigValue("git_diff_reply_limit_config");
          if (e) {
            if (!1 === e.enabled) return null;
            if ("number" == typeof e.max_reply_bytes && e.max_reply_bytes > 0) return e.max_reply_bytes;
          }
        } catch {}
        return 31457280;
      }
      enforceDiffReplyByteLimit(e, a) {
        if (null === a) return e;
        const n = Buffer.byteLength(e, "utf8");
        if (n > a) throw new Error(`GetDiffResponseTooLarge: ${n} bytes exceeds the ${a} byte limit`);
        return e;
      }
      isMissingGitRootError(e) {
        const a = "string" == typeof e?.stderr ? e.stderr : "",
          n = `${e instanceof Error ? e.message : String(e ?? "")}\n${a}`.toLowerCase();
        return n.includes("not a git repository (or any of the parent directories)") || n.includes("not a git repository (or any parent up to mount point") || /^fatal:\s*not a git repository$/im.test(n) || /^not a git repo$/im.test(n) || /^workspace is not a git repository$/im.test(n) || /^no git repository found$/im.test(n);
      }
      async getGitRoot(e) {
        const a = this.cachedGitRoot.get(e);
        return void 0 !== a && a.expiresAtMs > Date.now() ? a.root : this.singleFlight(this.inFlightGitRoot, e, async () => {
          try {
            const a = (await this.executeGitCommandStable(e, ["rev-parse", "--show-toplevel"])).trim();
            return a.length > 0 && dce(a, e) && this.cachedGitRoot.set(e, {
              root: a,
              expiresAtMs: Date.now() + 3e4
            }), a;
          } catch (e) {
            if (this.isMissingGitRootError(e)) return;
            const a = "string" == typeof e?.stderr ? e.stderr.trim() : "";
            if (a.length > 0) throw new Error(a);
            throw e;
          }
        });
      }
      async getDiff(e) {
        try {
          return await this.getDiffInternal(e);
        } catch (e) {
          throw e instanceof Error && (e.message = Xpe(e.message, e)), e;
        }
      }
      async getDiffInternal(e) {
        const a = e.cwd.length > 0 ? e.cwd : aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          n = (() => {
            switch (e.outputFormat) {
              case ii.NAME_STATUS:
                return ii.NAME_STATUS;
              case ii.NAME_STATUS_AND_NUMSTAT:
                return ii.NAME_STATUS_AND_NUMSTAT;
              case ii.FILE_DIFFS:
                return ii.FILE_DIFFS;
              case ii.DIFFS_WITH_BEFORE_AND_AFTER:
                return ii.DIFFS_WITH_BEFORE_AND_AFTER;
              default:
                return ii.FILE_DIFFS;
            }
          })(),
          t = [];
        if (e.submoduleRecurseDepth > 0) {
          const n = (await this.getSubmodulesNew(a)).map(e => e.relativePath),
            s = await Promise.allSettled(n.map(async n => {
              const t = Ile.join(a, n),
                s = await this.getGitRoot(t);
              if (void 0 === s || !dce(s, t)) throw new Error(`Submodule ${n} is not initialized. Please initialize it first.`);
              const o = await this.getDiff({
                ...e,
                baseRef: "HEAD",
                targetPaths: e.targetPaths.map(e => Ile.relative(n, e)),
                cwd: t,
                submoduleRecurseDepth: e.submoduleRecurseDepth - 1
              });
              return {
                relativePath: n,
                diff: o
              };
            }));
          for (let e = 0; e < s.length; e++) {
            const o = s[e];
            if ("fulfilled" === o.status) {
              const e = o.value;
              t.push(...e.diff.submoduleDiffs.map(a => ({
                relativePath: Ile.join(e.relativePath, a.relativePath),
                diff: a.diff,
                errored: !1
              }))), t.push({
                relativePath: e.relativePath,
                diff: e.diff.diff,
                errored: !1
              });
            } else t.push({
              relativePath: Ile.join(a, n[e]),
              diff: new pi(),
              errored: !0
            });
          }
        }
        const s = await (async () => {
            let n = e.baseRef.length > 0 ? e.baseRef : await this.getDefaultBranch({
              cwd: a
            });
            e.mergeBase && (n = await this.mergeBaseCached(a, n, e.ref.length > 0 ? e.ref : "HEAD"));
            const t = ["-c", "diff.autoRefreshIndex=false", "diff", "--no-color"];
            return e.includeSpaceChanges || t.push("--ignore-space-change"), void 0 !== e.unifiedContextLines && t.push(`-U${e.unifiedContextLines}`), t.push(n), e.ref.length > 0 && t.push(e.ref), e.targetPaths.length > 0 && (t.push("--"), t.push(...e.targetPaths)), this.executeGitCommandStable(a, t);
          })(),
          o = e.maxUntrackedFiles > 0 ? await (async () => {
            let n = (await this.executeGitCommandStable(a, ["ls-files", "--others", "--exclude-standard"])).split("\n").filter(e => e.trim());
            return n.length > e.maxUntrackedFiles && (n = n.slice(0, e.maxUntrackedFiles)), Promise.all(n.map(async e => {
              try {
                const n = e.trim(),
                  t = Ile.join(a, n);
                if ((await Nle.stat(t)).size > ice) return {
                  contents: "",
                  path: n,
                  omittedDueToSize: !0
                };
                return {
                  contents: await Nle.readFile(t, "utf8"),
                  path: n
                };
              } catch (e) {
                return;
              }
            })).then(e => e.filter(e => void 0 !== e));
          })() : [],
          r = e.computePatchId ? await this.getStablePatchId({
            cwd: a,
            diff: Tce(s, uce(o))
          }) : void 0,
          i = !0 === e.returnHeadSha ? (await this.executeGitCommandStable(a, ["rev-parse", "HEAD"])).trim() : void 0,
          m = !0 === e.returnHeadSha ? (await this.executeGitCommandStable(a, ["status", "--porcelain=v1", "--untracked-files=all"])).trim().length > 0 : void 0,
          d = cce(s);
        if (e.maxUntrackedFiles > 0) for (const e of o) {
          if (e.omittedDueToSize) {
            d.diffs.push(new ui({
              from: "/dev/null",
              to: e.path,
              chunks: [],
              added: 0,
              removed: 0
            }));
            continue;
          }
          const a = e.contents.split("\n"),
            n = a.length;
          d.diffs.push(new ui({
            from: "/dev/null",
            to: e.path,
            chunks: [new Ti({
              content: `@@ -0,0 +1${1 === n ? "" : "," + n} @@`,
              lines: a.map(e => "+" + e),
              oldLines: 0,
              oldStart: 0,
              newLines: n,
              newStart: 1
            })],
            added: n,
            removed: 0
          }));
        }
        if (n !== ii.FILE_DIFFS) for (const e of d.diffs) e.chunks = [];
        if (d.diffs = d.diffs.filter(e => !t.some(a => a.relativePath === e.to)), n === ii.DIFFS_WITH_BEFORE_AND_AFTER) {
          let n = e.baseRef.length > 0 ? e.baseRef : await this.getDefaultBranch({
            cwd: a
          });
          e.mergeBase && (n = await this.mergeBaseCached(a, n, e.ref.length > 0 ? e.ref : "HEAD"));
          const t = e.ref.length > 0 ? e.ref : "HEAD";
          await Promise.all(d.diffs.map(async e => {
            try {
              if ("/dev/null" !== e.from ? e.beforeFileContents = (await this._showGitObjectBounded(a, `${n}:${e.from}`, "GitProvider.getDiff.beforeContents")) ?? "" : e.beforeFileContents = "", "/dev/null" !== e.to) try {
                const n = Ile.join(a, e.to);
                if ((await Nle.stat(n)).size > ice) e.afterFileContents = "";else {
                  const a = await Nle.readFile(n, "utf8");
                  e.afterFileContents = a;
                }
              } catch (n) {
                e.afterFileContents = (await this._showGitObjectBounded(a, `${t}:${e.to}`, "GitProvider.getDiff.afterContents.fallback")) ?? "";
              } else e.afterFileContents = "";
            } catch (a) {
              Ln.error(`[ian] Error fetching file contents for ${e.to}:`, a);
            }
          }));
        }
        const l = {
            diff: d,
            submoduleDiffs: t,
            patchId: r,
            headSha: i,
            hasUncommittedChanges: m
          },
          p = e.maxResponseBytes ?? 0;
        if (p > 0) {
          const e = new mi(l).toBinary().byteLength;
          if (e > p) throw new Error(`GetDiffResponseTooLarge: ${e} bytes exceeds the ${p} byte limit`);
        }
        return l;
      }
      async mergeBaseCached(e, a, n) {
        const t = `${e}\0${a}\0${n}`,
          s = this.cachedMergeBase.get(t);
        return void 0 !== s && s.expiresAtMs > Date.now() ? s.mergeBase : this.singleFlight(this.inFlightMergeBase, t, async () => {
          const s = (await this.executeGitCommandStable(e, ["merge-base", a, n])).trim();
          return s.length > 0 && this.cachedMergeBase.set(t, {
            mergeBase: s,
            expiresAtMs: Date.now() + 3e4
          }), s;
        });
      }
      async getMergeBase(e) {
        return this.mergeBaseCached(e.cwd, e.refA, e.refB);
      }
      async getBranchDiff(e) {
        return pce(await this.getBranchDiffRaw(e));
      }
      async getLastCommit() {
        return pce(await this.getLastCommitRaw());
      }
      async getCommitRawByCommitHash(e, a = 3, n, t, s) {
        let o, r;
        s = s ?? !1;
        try {
          o = await this.withTimeout(this.getOktokitClient(), 1e3);
        } catch (e) {
          Ln.error(`Error getting Octokit client (timeout or auth issue): ${e}`);
        }
        try {
          r = await this.resolveRepoInfo(t);
        } catch (e) {
          Ln.error(`Error resolving repo info: ${e}`);
        }
        if (void 0 !== o && void 0 !== r) try {
          if (/^[0-9a-fA-F]+$/.test(e)) {
            const a = (await o.repos.getCommit({
                owner: r.owner,
                repo: r.repo,
                ref: e
              })).data.files || [],
              n = [];
            for (const e of a) e.patch && (n.push(`diff --git a/${e.filename} b/${e.filename}`), "added" === e.status ? n.push("new file mode 100644") : "removed" === e.status && n.push("deleted file mode 100644"), n.push(`--- a/${e.filename}`), n.push(`+++ b/${e.filename}`), n.push(e.patch));
            return n.join("\n");
          }
          {
            const a = (await o.repos.get({
                owner: r.owner,
                repo: r.repo
              })).data.default_branch,
              n = (await o.repos.compareCommits({
                owner: r.owner,
                repo: r.repo,
                base: a,
                head: e
              })).data.files || [],
              t = [];
            for (const e of n) e.patch && (t.push(`diff --git a/${e.filename} b/${e.filename}`), "added" === e.status ? t.push("new file mode 100644") : "removed" === e.status && t.push("deleted file mode 100644"), t.push(`--- a/${e.filename}`), t.push(`+++ b/${e.filename}`), t.push(e.patch));
            return t.join("\n");
          }
        } catch (a) {
          throw Ln.error(`Error fetching ${e} as both commit and branch from ${t}:`, a), new Error(`Error fetching ${e} from ${t}: ${a}`);
        }
        const i = n ? Ile.join(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", n) : aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        try {
          if (/^[0-9a-fA-F]+$/.test(e)) return this.executeGitCommandStable(i, ["show", "-m", "--format=", e]);
          {
            const n = await this.getDefaultBranch({
              cwd: i
            });
            try {
              return await this.executeGitCommandStable(i, ["diff", `-U${a}`, "--no-color", `${n}...${e}`]);
            } catch (t) {
              return await this.executeGitCommandStable(i, ["diff", `-U${a}`, "--no-color", `${n}...origin/${e}`]);
            }
          }
        } catch (a) {
          throw Ln.error(`Error fetching ${e} as both commit and branch:`, a), new Error(`Error fetching ${e}: ${a}`);
        }
      }
      async getFilenamesInCommit(e) {
        if ("number" != typeof e) throw new Error("commitsAgo must be a number");
        const a = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        return (await this.executeGitCommandStable(a, ["diff-tree", "--no-commit-id", "--name-only", `HEAD~${e}`, "-r"])).split("\n").filter(e => "" !== e.trim());
      }
      async getCommitDetails(e, a, n, t) {
        let s, o;
        t = t ?? !1;
        try {
          t = t || (await this.isGithubRepo()), s = await this.withTimeout(this.getOktokitClient(), 1e3);
        } catch (e) {
          Ln.error(`Error getting Octokit client (timeout or auth issue): ${e}`);
        }
        try {
          o = await this.resolveRepoInfo(n);
        } catch (e) {
          Ln.error(`Error resolving repo info: ${e}`);
        }
        if (void 0 !== s && void 0 !== o) try {
          const a = await s.repos.getCommit({
            owner: o.owner,
            repo: o.repo,
            ref: e
          });
          return {
            sha: a.data.sha,
            author: a.data.commit.author?.name || "Unknown",
            date: a.data.commit.author?.date || "Unknown",
            message: a.data.commit.message,
            url: a.data.html_url
          };
        } catch (a) {
          throw Ln.error(`Error fetching commit details for ${e} from ${n}:`, a), new Error(`Error fetching commit details for ${e} from ${n}: ${a}`);
        }
        const r = a ? Ile.join(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", a) : aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        let i;
        try {
          i = await this.executeGitCommandStable(r, ["show", "-m", "-s", `--format=%H${Zpe}%an${Zpe}%ad${Zpe}%B`, e]);
        } catch (a) {
          try {
            i = await this.executeGitCommandStable(r, ["show", "-m", "-s", `--format=%H${Zpe}%an${Zpe}%ad${Zpe}%B`, `origin/${e}`]);
          } catch (n) {
            throw Ln.error(`Error fetching commit details for ${e} and origin/${e}:`, n), new Error(`Error fetching commit details for ${e}: ${a}`);
          }
        }
        const m = i.split(Zpe),
          d = m.shift(),
          l = m.shift(),
          p = m.shift(),
          c = m.join(Zpe);
        if (d && l && p) return {
          sha: d,
          author: l,
          date: p,
          message: c,
          url: "",
          promptConnectGithub: t && void 0 === s
        };
        throw new Error("Failed to parse git show output");
      }
      async getLastCommits(e, a, n, t) {
        const s = t ?? (n ? Ile.join(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", n) : aa.workspace.workspaceFolders?.[0].uri.fsPath ?? ""),
          o = `${s}\0${e}\0${a}`,
          r = await this.singleFlight(this.inFlightLastCommits, o, async () => {
            const n = ["log", `--skip=${a}`, `--max-count=${e}`, "--format=%H%x00%an%x00%ad%x00%cI%x00%B%x00", "-m"];
            try {
              return function (e) {
                const a = e.split("\0"),
                  n = [];
                for (let e = 0; e + 5 < a.length; e += 5) {
                  const t = a[e]?.trim(),
                    s = a[e + 1]?.trim(),
                    o = a[e + 2]?.trim(),
                    r = a[e + 3]?.trim(),
                    i = a[e + 4]?.trim();
                  t && s && o && n.push({
                    sha: t,
                    author: s,
                    date: o,
                    committerDate: r,
                    message: i ?? ""
                  });
                }
                return n;
              }(await this.executeGitCommandStable(s, n));
            } catch (e) {
              return Ln.error("Error fetching commits in batch:", e), [];
            }
          });
        return r.slice();
      }
      withTimeout(e, a) {
        return Promise.race([e, new Promise((e, n) => setTimeout(() => n(new Error("Operation timed out")), a))]);
      }
      async executeGitCommandStable(e, a, n = {}) {
        if (!this.extensionIsolationEnabled && (await this.maybeResolveVsCodeGitApiThisCall(), this.gitApi)) {
          this._spawnedGitProcessCount++, this._runningGitProcessCount++;
          try {
            return (await this.gitApi.rawGit.exec(e, a, n)).stdout;
          } finally {
            this._runningGitProcessCount--;
          }
        }
        if (this.spawner || (await this.initializeGitSpawner()), !this.spawner) throw new Error(this.extensionIsolationEnabled ? "GitSpawner not initialized" : "Git not available: missing VS Code Git API and Git CLI could not be initialized");
        const {
            cancellationToken: t,
            ...s
          } = n,
          o = function (e) {
            if (!e) return;
            const a = new AbortController();
            if (e.isCancellationRequested) return a.abort(), {
              signal: a.signal,
              dispose: () => {}
            };
            const n = e.onCancellationRequested(() => a.abort());
            return {
              signal: a.signal,
              dispose: () => n.dispose()
            };
          }(t),
          r = {
            ...s,
            signal: o?.signal
          };
        this._spawnedGitProcessCount++, this._runningGitProcessCount++;
        try {
          return (await this.spawner.exec(e, a, r)).stdout;
        } finally {
          this._runningGitProcessCount--, o?.dispose();
        }
      }
      getGitProcessStats() {
        return {
          spawnedGitProcessCount: this._spawnedGitProcessCount,
          runningGitProcessCount: this._runningGitProcessCount
        };
      }
      async getSubmodulesNew(e) {
        try {
          const a = e ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
            n = await Nle.readFile(Ile.join(a, ".gitmodules"), "utf8");
          return function (e) {
            const a = e.split(/\r?\n/),
              n = [];
            let t = null;
            for (const e of a) {
              const a = e.match(/^\[submodule "(.*)"\]\r?$/);
              if (a) {
                null !== t && void 0 !== t.path && "" !== t.path && void 0 !== t.url && "" !== t.url && n.push({
                  url: t.url,
                  path: t.path,
                  branch: t.branch
                }), t = {
                  name: a[1]
                };
                continue;
              }
              if ("" === e.trim()) continue;
              if (null === t) continue;
              const s = e.match(/^\s*path\s*=\s*(.*)\r?$/);
              if (s) {
                t.path = s[1].trim();
                continue;
              }
              const o = e.match(/^\s*url\s*=\s*(.*)\r?$/);
              if (o) {
                t.url = o[1].trim();
                continue;
              }
              const r = e.match(/^\s*branch\s*=\s*(.*)\r?$/);
              r && (t.branch = r[1].trim());
            }
            return null !== t && void 0 !== t.path && "" !== t.path && void 0 !== t.url && "" !== t.url && n.push({
              url: t.url,
              path: t.path,
              branch: t.branch
            }), n;
          }(n).map(e => ({
            relativePath: e.path,
            url: e.url
          }));
        } catch (e) {
          return Ln.error("Error getting submodules:", e), [];
        }
      }
      async revertFile(e, a, n) {
        try {
          try {
            await this.executeGitCommandStable(e, ["checkout", n, "--", a]);
          } catch (t) {
            let s = !0;
            try {
              s = "" !== (await this.executeGitCommandStable(e, ["ls-tree", "-r", "--name-only", n, "--", a])).trim();
            } catch {
              s = !1;
            }
            if (s) throw t;
            {
              const n = Ile.join(e, a);
              await Nle.unlink(n).catch(() => {});
              try {
                await this.executeGitCommandStable(e, ["rm", "--cached", "-f", a]);
              } catch {}
            }
          }
          return !0;
        } catch (e) {
          return Ln.error(`Failed to revert file ${a} to ref ${n}:`, e), !1;
        }
      }
      async getDirtyFiles(e) {
        return (await this.executeGitCommandStable(e, ["status", "--porcelain", "-uall"])).split("\n").filter(e => "" !== e.trim()).map(e => {
          const a = e.substring(0, 2).trim();
          return {
            path: e.substring(3),
            status: a
          };
        });
      }
      async handleDirtyFiles(e, a, n) {
        for (const t of n) {
          const n = Ile.join(e, t.path),
            s = Ile.join(a, t.path);
          if ("D" === t.status) try {
            await Nle.unlink(s);
          } catch (e) {
            if ("ENOENT" !== e.code) throw e;
          } else if (["M", "A", "R", "C", "U", "??", "AM"].includes(t.status)) try {
            await Nle.mkdir(Ile.dirname(s), {
              recursive: !0
            }), await Nle.copyFile(n, s);
          } catch (e) {
            Ln.error(`Error copying file: ${e}`);
          } else Ln.warn(`Unexpected file status: ${t.status} for file: ${t.path}`);
        }
        try {
          await this.copyPlansDirectory(e, a);
        } catch (e) {
          const a = e instanceof Error ? e.message : String(e);
          Ln.error(`Error copying .cursor/plans directory: ${a}`);
        }
      }
      async copyPlansDirectory(e, a) {
        const n = Ile.join(".cursor", "plans"),
          t = Ile.join(e, n),
          s = Ile.join(a, n);
        let o;
        try {
          o = await Nle.stat(t);
        } catch (e) {
          const a = e instanceof Error ? e : null;
          if ("ENOENT" === a?.code) return;
          throw e;
        }
        o.isDirectory() && (await this.copyDirectoryRecursive(t, s));
      }
      async copyDirectoryRecursive(e, a) {
        await Nle.mkdir(a, {
          recursive: !0
        });
        const n = await Nle.readdir(e, {
          withFileTypes: !0
        });
        for (const t of n) {
          const n = Ile.join(e, t.name),
            s = Ile.join(a, t.name);
          t.isDirectory() ? await this.copyDirectoryRecursive(n, s) : (t.isFile() || t.isSymbolicLink()) && (await Nle.copyFile(n, s));
        }
      }
      async checkoutAndPull(e, a) {
        const n = a?.cwd ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        Ln.info(`Starting checkout and pull for branch: ${e}`);
        const t = (e => {
          let a = e.trim();
          return a.startsWith("refs/heads/") ? a = a.slice(11) : a.startsWith("heads/") ? a = a.slice(6) : a.startsWith("remotes/") && (a = a.slice(8)), a.startsWith("origin/") && (a = a.slice(7)), a;
        })(e);
        try {
          let a = !1;
          try {
            a = (await this.executeGitCommandStable(n, ["ls-remote", "--heads", "origin", t])).trim().length > 0;
          } catch (e) {
            a = !1;
          }
          a ? (await this.executeGitCommandStable(n, ["fetch", "origin", `refs/heads/${t}:refs/remotes/origin/${t}`]), Ln.info(`Fetched branch ${t} from origin`)) : Ln.info(`Remote branch origin/${t} not found; skipping fetch`);
          if ("" !== (await this.executeGitCommandStable(n, ["status", "--porcelain"])).trim()) {
            Ln.info("Detected local changes, prompting user for action");
            const a = [{
                label: "Stash Changes",
                description: "Save changes to a stash and restore them later",
                value: "stash"
              }, {
                label: "Commit Changes",
                description: "Create a checkpoint commit with your current changes",
                value: "commit"
              }, {
                label: "Cancel",
                description: "Cancel the checkout operation",
                value: "abort"
              }],
              t = await aa.window.showQuickPick(a, {
                placeHolder: "There are local changes. What would you like to do?",
                ignoreFocusOut: !0
              });
            if (!t) throw Ln.warn("User cancelled checkout operation"), new Error("Aborting checkout and pull");
            if ("stash" === t.value) Ln.info("Stashing local changes"), await this.executeGitCommandStable(n, ["stash", "--include-untracked"]);else {
              if ("commit" !== t.value) throw Ln.warn("User cancelled checkout operation"), new Error("Aborting checkout and pull");
              Ln.info("Creating checkpoint commit"), await this.executeGitCommandStable(n, ["add", "-A"]), await this.executeGitCommandStable(n, ["commit", "-m", `checkpoint before checking out ${e}`]);
            }
          }
          Ln.info(`Checking out branch: ${t}`);
          try {
            await this.executeGitCommandStable(n, ["checkout", t]);
          } catch (e) {
            let a = !1;
            try {
              await this.executeGitCommandStable(n, ["rev-parse", "--verify", t]), a = !0;
            } catch (e) {}
            if (a) throw e;
            {
              let e = !1;
              try {
                await this.executeGitCommandStable(n, ["rev-parse", "--verify", `origin/${t}`]), e = !0;
              } catch (a) {
                e = !1;
              }
              if (!e) throw new Error(`Remote branch ${t} not found on origin. Push the branch first or choose an existing remote branch.`);
              await this.executeGitCommandStable(n, ["checkout", "-b", t, `origin/${t}`]);
            }
          }
          try {
            a ? (Ln.info(`Pulling latest changes for branch: ${t}`), await this.executeGitCommandStable(n, ["pull", "origin", t])) : Ln.info(`Skipping pull; origin/${t} does not exist`);
          } catch (e) {
            Ln.info(`Pull failed on remote branch origin/${t}`);
          }
          Ln.info(`Successfully completed checkout and pull for branch: ${t}`);
        } catch (e) {
          throw e instanceof Error ? Ln.error(`Error during checkout and pull: ${e.message}`) : Ln.error("Unknown error occurred during checkout and pull"), e;
        }
      }
      async checkoutAndFastForward(e) {
        const a = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        Ln.info(`Starting checkout (single-fetch + local ff-merge) for branch: ${e}`);
        const n = (e => {
          let a = e.trim();
          return a.startsWith("refs/heads/") ? a = a.slice(11) : a.startsWith("heads/") ? a = a.slice(6) : a.startsWith("remotes/") && (a = a.slice(8)), a.startsWith("origin/") && (a = a.slice(7)), a;
        })(e);
        try {
          if ("" !== (await this.executeGitCommandStable(a, ["status", "--porcelain"])).trim()) {
            Ln.info("Detected local changes, prompting user for action");
            const n = [{
                label: "Stash Changes",
                description: "Save changes to a stash and restore them later",
                value: "stash"
              }, {
                label: "Commit Changes",
                description: "Create a checkpoint commit with your current changes",
                value: "commit"
              }, {
                label: "Cancel",
                description: "Cancel the checkout operation",
                value: "abort"
              }],
              t = await aa.window.showQuickPick(n, {
                placeHolder: "There are local changes. What would you like to do?",
                ignoreFocusOut: !0
              });
            if (!t) throw new Error("Aborting checkout");
            if ("stash" === t.value) Ln.info("Stashing local changes"), await this.executeGitCommandStable(a, ["stash", "--include-untracked"]);else {
              if ("commit" !== t.value) throw Ln.warn("User cancelled checkout operation"), new Error("Aborting checkout");
              Ln.info("Creating checkpoint commit"), await this.executeGitCommandStable(a, ["add", "-A"]), await this.executeGitCommandStable(a, ["commit", "-m", `checkpoint before checking out ${e}`]);
            }
          }
          try {
            await this.executeGitCommandStable(a, ["fetch", "origin", `refs/heads/${n}:refs/remotes/origin/${n}`, "--no-tags", "--recurse-submodules=no", "--no-write-fetch-head"]), Ln.info(`Fetched origin/${n} (refspec)`);
          } catch (e) {
            throw Ln.info(`Failed to fetch origin/${n} (refspec)`), new Error(`Failed to fetch branch from remote, may not exist: origin/${n}`);
          }
          let t = !1;
          try {
            await this.executeGitCommandStable(a, ["rev-parse", "--verify", n]), t = !0;
          } catch {}
          if (t) await this.executeGitCommandStable(a, ["checkout", n]);else {
            let e = !1;
            try {
              await this.executeGitCommandStable(a, ["rev-parse", "--verify", `origin/${n}`]), e = !0;
            } catch (a) {
              e = !1;
            }
            if (!e) throw new Error(`Remote branch not found on origin: ${n}`);
            await this.executeGitCommandStable(a, ["checkout", "-b", n, `origin/${n}`]);
          }
          try {
            await this.executeGitCommandStable(a, ["merge", "--ff-only", `origin/${n}`]);
          } catch (e) {
            throw Ln.info(`Fast-forward failed on remote branch origin/${n}`), new Error(`Fast-forward failed, local branch may be out of sync with remote branch origin/${n}`);
          }
          Ln.info(`Successfully completed checkout for branch: ${n}`);
        } catch (e) {
          throw e instanceof Error ? Ln.error(`Error during checkout: ${e.message}`) : Ln.error("Unknown error occurred during checkout"), e;
        }
      }
      async generateUniqueWorktreePath() {
        const e = (aa.workspace.name ?? "default").replace(/[^a-zA-Z0-9._-]/g, "_"),
          a = Ile.join(this.worktreesRoot, e);
        let n;
        await Nle.mkdir(a, {
          recursive: !0
        });
        let t = Ile.join(a, lce());
        let s = 0;
        for (; s < 10;) {
          n = lce(), t = Ile.join(a, n);
          try {
            await Nle.access(t), s++;
            continue;
          } catch {
            return t;
          }
        }
        throw new Error("Failed to generate unique worktree name after 10 attempts");
      }
      async pruneStaleWorktrees(e) {
        try {
          await this.executeGitCommand(e, ["worktree", "prune"], {
            retry: !1,
            caller: "GitProvider.pruneStaleWorktrees"
          }), Ln.debug("Successfully pruned stale worktree entries");
        } catch (e) {
          Ln.warn("Failed to prune stale worktrees, continuing anyway", e);
        }
      }