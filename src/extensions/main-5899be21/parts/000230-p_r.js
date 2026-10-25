class p_r {
      constructor(t, r) {
        this.disposables = [], this.repoStates = new Map(), this.watchers = new Map(), this.workspaceDisposables = new Map(), this.workerClient = null, this.logger = t, this.extensionPath = r, this.init().catch(t => {
          en.error("git", "Failed to initialize GitListener", t instanceof Error ? t : void 0, {
            subkey: "git_listener_init_failed",
            workspaceFolders: o.workspace.workspaceFolders?.length ?? 0,
            errorMessage: t instanceof Error ? t.message : String(t)
          });
        });
      }
      dispose() {
        for (const t of this.disposables) try {
          t.dispose();
        } catch (t) {}
        this.disposables.splice(0, this.disposables.length), this.watchers.clear(), this.workspaceDisposables.clear(), this.repoStates.clear(), this.workerClient && (this.workerClient.dispose(), this.workerClient = null);
      }
      async init() {
        try {
          if (await o.cursor.checkFeatureGate("skip_git_telemetry_computations")) return void en.info("git", "Git telemetry computations skipped due to feature flag", {
            subkey: "git_telemetry_skipped"
          });
        } catch (t) {
          en.warn("git", "Failed to check git telemetry feature flag, proceeding with normal initialization", {
            subkey: "git_telemetry_flag_check_failed",
            errorMessage: t instanceof Error ? t.message : String(t)
          });
        }
        try {
          this.workerClient = new f_r(this.extensionPath), en.info("git", "Using git worker subprocess for filesystem operations", {
            subkey: "git_worker_enabled"
          });
        } catch (t) {
          en.warn("git", "Failed to check git worker feature flag, using inline filesystem operations", {
            subkey: "git_worker_flag_check_failed",
            errorMessage: t instanceof Error ? t.message : String(t)
          });
        }
        if (o.workspace.workspaceFolders) for (const t of o.workspace.workspaceFolders) await this.watchRepository(t.uri.fsPath);
        this.disposables.push(o.workspace.onDidChangeWorkspaceFolders(async t => {
          for (const r of t.added) await this.watchRepository(r.uri.fsPath);
          for (const r of t.removed) this.unwatchRepository(r.uri.fsPath);
        }));
      }
      async watchRepository(t) {
        const r = c_r.join(t, ".git");
        try {
          if (!(await l_r.stat(r)).isDirectory()) return;
        } catch {
          return;
        }
        const e = await this.initializeRepoState(t);
        this.repoStates.set(t, e);
        const n = [];
        this.workspaceDisposables.set(t, n);
        const s = [{
          pattern: "HEAD",
          handler: () => this.checkHeadChange(t)
        }, {
          pattern: "refs/heads/**",
          handler: m_r(() => this.checkCommitOrBranchChange(t), 500)
        }, {
          pattern: "FETCH_HEAD",
          handler: () => this.checkFetch(t)
        }, {
          pattern: "refs/remotes/**",
          handler: m_r(() => this.checkRemoteChanges(t), 500)
        }, {
          pattern: "refs/tags/**",
          handler: m_r(() => this.checkTags(t), 500)
        }, {
          pattern: "refs/stash",
          handler: () => this.checkStash(t)
        }, {
          pattern: "logs/refs/stash",
          handler: () => this.checkStash(t)
        }, {
          pattern: "MERGE_HEAD",
          handler: () => this.checkMergeStatus(t)
        }, {
          pattern: "rebase-merge",
          handler: () => this.checkRebaseStatus(t)
        }, {
          pattern: "rebase-apply",
          handler: () => this.checkRebaseStatus(t)
        }];
        for (const {
          pattern: e,
          handler: i
        } of s) {
          const s = new o.RelativePattern(r, e),
            a = o.workspace.createFileSystemWatcher(s),
            u = async () => {
              try {
                await i();
              } catch (r) {
                en.error("git", "Git event handler failed", r instanceof Error ? r : void 0, {
                  subkey: "git_event_handler_failed",
                  pattern: e,
                  workspacePath: t,
                  errorMessage: r instanceof Error ? r.message : String(r)
                });
              }
            },
            c = [a.onDidChange(u), a.onDidCreate(u), a.onDidDelete(u), a],
            l = `${t}:${e}`;
          this.watchers.set(l, a), this.disposables.push(...c), n.push(...c);
        }
        const i = Array.from(e.remoteRefs.keys()).map(t => t.split("/")[0]).filter((t, r, e) => e.indexOf(t) === r),
          a = {};
        for (const r of i) a[r] = await this.getRemoteUrl(t, r);
        e.cachedRemoteUrl = Object.values(a).find(Boolean) || null;
      }
      async initializeRepoState(t) {
        if (this.workerClient) try {
          const r = await this.workerClient.getRepoState(t);
          return {
            lastCommitHash: r.commitHash,
            currentBranch: r.currentBranch,
            defaultBranch: r.defaultBranch,
            lastFetchHead: r.fetchHead,
            lastStashHash: r.stashHash,
            branches: new Set(r.branches),
            tags: new Set(r.tags),
            remoteRefs: new Map(r.remoteRefs),
            isRebasing: !1,
            isMerging: !1,
            cachedRemoteUrl: void 0
          };
        } catch (t) {
          en.debug("git", "Worker getRepoState failed, falling back to inline", {
            subkey: "git_worker_fallback",
            errorMessage: t instanceof Error ? t.message : String(t)
          });
        }
        const [r, e, n, s, i, o, a, u] = await Promise.all([this.getCurrentCommitHash(t), this.getCurrentBranch(t), this.getDefaultBranch(t), this.getBranches(t), this.getTags(t), this.getRemoteRefs(t), this.getFetchHead(t), this.getStashHash(t)]);
        return {
          lastCommitHash: r,
          currentBranch: e,
          defaultBranch: n,
          lastFetchHead: a,
          lastStashHash: u,
          branches: new Set(s),
          tags: new Set(i),
          remoteRefs: new Map(o),
          isRebasing: !1,
          isMerging: !1,
          cachedRemoteUrl: void 0
        };
      }
      async checkHeadChange(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const [e, n] = await Promise.all([this.getCurrentCommitHash(t), this.getCurrentBranch(t)]);
        (n !== r.currentBranch || e && e !== r.lastCommitHash) && (await this.recordEvent(t, Bir.CHECKOUT, {
          commitHash: e,
          previousCommitHash: r.lastCommitHash
        }), r.lastCommitHash = e, r.currentBranch = n);
      }
      async checkCommitOrBranchChange(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const [e, n, s] = await Promise.all([this.getCurrentCommitHash(t), this.getCurrentBranch(t), this.getBranches(t)]),
          i = new Set(s);
        n === r.currentBranch && e && e !== r.lastCommitHash && (await this.recordEvent(t, Bir.COMMIT, {
          commitHash: e,
          previousCommitHash: r.lastCommitHash
        }), r.lastCommitHash = e, r.currentBranch = n), i.size === r.branches.size && s.every(t => r.branches.has(t)) || (await this.recordEvent(t, Bir.BRANCH, {
          commitHash: e
        }), r.branches = i);
      }
      async checkFetch(t) {
        const r = this.repoStates.get(t);
        if (r) try {
          const e = c_r.join(t, ".git", "FETCH_HEAD"),
            n = (await l_r.readFile(e, "utf-8")).split("\n")[0];
          if (n && n !== r.lastFetchHead) {
            const e = n.match(/of\s+(.+)$/);
            let s = null;
            s = e ? e[1] : await this.getRemoteUrl(t), await this.recordEvent(t, Bir.FETCH, {
              remoteUrl: s
            }), r.lastFetchHead = n, s && (r.cachedRemoteUrl = s);
          }
        } catch (t) {}
      }
      async checkRemoteChanges(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const e = await this.getRemoteRefs(t),
          n = new Map(e);
        let s = !1;
        for (const [t, e] of n) if (r.remoteRefs.get(t) !== e) {
          s = !0;
          break;
        }
        if (s) {
          if ((await this.getFetchHead(t)) !== r.lastFetchHead) {
            const e = await this.getRemoteUrl(t);
            await this.recordEvent(t, Bir.PULL, {
              remoteUrl: e
            }), e && (r.cachedRemoteUrl = e);
          }
          r.remoteRefs = n;
        }
      }
      async checkStash(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const e = await this.getStashHash(t);
        e !== r.lastStashHash && (await this.recordEvent(t, Bir.STASH, {
          commitHash: await this.getCurrentCommitHash(t)
        }), r.lastStashHash = e);
      }
      async checkTags(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const e = await this.getTags(t),
          n = new Set(e);
        n.size === r.tags.size && e.every(t => r.tags.has(t)) || (await this.recordEvent(t, Bir.TAG), r.tags = n);
      }
      async checkMergeStatus(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const e = await this.fileExists(c_r.join(t, ".git", "MERGE_HEAD"));
        if (e && !r.isMerging) r.isMerging = !0;else if (!e && r.isMerging) {
          r.isMerging = !1;
          const e = await this.getCurrentCommitHash(t);
          await this.recordEvent(t, Bir.MERGE, {
            commitHash: e,
            previousCommitHash: r.lastCommitHash
          }), r.lastCommitHash = e;
        }
      }
      async checkRebaseStatus(t) {
        const r = this.repoStates.get(t);
        if (!r) return;
        const e = await this.isRebasing(t);
        if (e && !r.isRebasing) r.isRebasing = !0;else if (!e && r.isRebasing) {
          r.isRebasing = !1;
          const e = await this.getCurrentCommitHash(t);
          await this.recordEvent(t, Bir.REBASE, {
            commitHash: e,
            previousCommitHash: r.lastCommitHash
          }), r.lastCommitHash = e;
        }
      }
      async recordEvent(t, r, e) {
        const n = this.repoStates.get(t),
          s = n?.currentBranch || (await this.getCurrentBranch(t)),
          i = n?.defaultBranch || (await this.getDefaultBranch(t)),
          o = e?.commitHash ?? n?.lastCommitHash ?? (await this.getCurrentCommitHash(t));
        let a;
        if (r === Bir.FETCH || r === Bir.PULL) {
          const r = e?.remoteUrl || (await this.getRemoteUrl(t));
          r && (a = this.sanitizeRemoteUrl(r));
        }
        let u = a;
        !u && n?.cachedRemoteUrl && (u = n.cachedRemoteUrl);
        const c = {
          operationType: r,
          repositoryPath: t,
          operationSuccess: !0,
          branchName: s || void 0,
          isDefaultBranch: s ? s === i : void 0,
          defaultBranchName: i || void 0,
          commitHash: o || void 0,
          previousCommitHash: e?.previousCommitHash || void 0,
          remoteUrl: u || void 0
        };
        this.logger.recordEvent({
          case: "gitEvent",
          value: c
        });
      }
      unwatchRepository(t) {
        const r = this.workspaceDisposables.get(t);
        if (r) {
          for (const e of r) try {
            e.dispose();
          } catch (r) {
            en.warn("git", "Failed to dispose git watcher", {
              subkey: "git_watcher_dispose_failed",
              workspacePath: t,
              errorMessage: r instanceof Error ? r.message : String(r)
            });
          }
          this.workspaceDisposables.delete(t);
        }
        const e = [];
        for (const [r] of this.watchers.entries()) r.startsWith(t + ":") && e.push(r);
        for (const t of e) this.watchers.delete(t);
        this.repoStates.delete(t);
      }
      async getCurrentCommitHash(t) {
        if (this.workerClient) try {
          return await this.workerClient.getCurrentCommitHash(t);
        } catch {}
        try {
          const r = c_r.join(t, ".git", "HEAD"),
            e = await l_r.readFile(r, "utf-8");
          if (e.startsWith("ref: ")) {
            const r = e.slice(5).trim(),
              n = c_r.join(t, ".git", r);
            return (await l_r.readFile(n, "utf-8")).trim();
          }
          return e.trim();
        } catch (t) {
          return null;
        }
      }
      async getCurrentBranch(t) {
        if (this.workerClient) try {
          return await this.workerClient.getCurrentBranch(t);
        } catch {}
        try {
          const r = c_r.join(t, ".git", "HEAD"),
            e = await l_r.readFile(r, "utf-8");
          if (e.startsWith("ref: ")) {
            return e.slice(5).trim().replace("refs/heads/", "");
          }
          return null;
        } catch (t) {
          return null;
        }
      }
      async getDefaultBranch(t) {
        if (this.workerClient) try {
          return await this.workerClient.getDefaultBranch(t);
        } catch {}
        try {
          const r = c_r.join(t, ".git", "refs", "remotes", "origin", "HEAD");
          try {
            const t = await l_r.readFile(r, "utf-8");
            if (t.startsWith("ref: ")) {
              return t.slice(5).trim().replace("refs/remotes/origin/", "");
            }
          } catch {}
          const e = c_r.join(t, ".git", "config"),
            n = (await l_r.readFile(e, "utf-8")).match(/\[init\]\s*\n\s*defaultBranch\s*=\s*(.+)/);
          if (n) return n[1].trim();
          const s = await this.getBranches(t);
          return s.includes("main") ? "main" : s.includes("master") ? "master" : null;
        } catch (t) {
          return null;
        }
      }
      async getBranches(t) {
        if (this.workerClient) try {
          return await this.workerClient.getBranches(t);
        } catch {}
        try {
          const r = c_r.join(t, ".git", "refs", "heads");
          return (await this.readDirRecursive(r)).map(t => t.replace(r + c_r.sep, ""));
        } catch {
          return [];
        }
      }
      async getTags(t) {
        if (this.workerClient) try {
          return await this.workerClient.getTags(t);
        } catch {}
        try {
          const r = c_r.join(t, ".git", "refs", "tags");
          return (await this.readDirRecursive(r)).map(t => t.replace(r + c_r.sep, ""));
        } catch {
          return [];
        }
      }
      async getRemoteRefs(t) {
        if (this.workerClient) try {
          return await this.workerClient.getRemoteRefs(t);
        } catch {}
        try {
          const r = c_r.join(t, ".git", "refs", "remotes"),
            e = await this.readDirRecursive(r),
            n = [];
          for (const t of e) {
            const e = await l_r.readFile(t, "utf-8"),
              s = t.replace(r + c_r.sep, "");
            n.push([s, e.trim()]);
          }
          return n;
        } catch {
          return [];
        }
      }
      async getFetchHead(t) {
        try {
          const r = c_r.join(t, ".git", "FETCH_HEAD");
          return (await l_r.readFile(r, "utf-8")).split("\n")[0];
        } catch {
          return null;
        }
      }
      async getStashHash(t) {
        try {
          const r = c_r.join(t, ".git", "refs", "stash");
          return (await l_r.readFile(r, "utf-8")).trim();
        } catch {
          return null;
        }
      }
      async isRebasing(t) {
        const r = c_r.join(t, ".git", "rebase-merge"),
          e = c_r.join(t, ".git", "rebase-apply"),
          [n, s] = await Promise.all([this.fileExists(r), this.fileExists(e)]);
        return n || s;
      }
      async fileExists(t) {
        try {
          return await l_r.stat(t), !0;
        } catch {
          return !1;
        }
      }
      async readDirRecursive(t) {
        const r = [];
        try {
          const e = await l_r.readdir(t, {
            withFileTypes: !0
          });
          for (const n of e) {
            const e = c_r.join(t, n.name);
            if (n.isDirectory()) {
              const t = await this.readDirRecursive(e);
              r.push(...t);
            } else r.push(e);
          }
        } catch {}
        return r;
      }
      async getRemoteUrl(t, r = "origin") {
        try {
          const e = c_r.join(t, ".git", "config"),
            n = await l_r.readFile(e, "utf-8"),
            s = `[remote "${r}"]`,
            i = n.indexOf(s);
          if (-1 === i) return null;
          const o = n.slice(i).match(/\s*url\s*=\s*(.+)$/m);
          return o && o[1] ? o[1].trim() : null;
        } catch (t) {
          return null;
        }
      }
      sanitizeRemoteUrl(t) {
        let r = t;
        return r = r.replace(/https:\/\/[^@]+@/, "https://"), r = r.replace(/^git@([^:]+):/, "https://$1/").replace(/\.git$/, ""), r;
      }
    }
    const h_r = /-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/y;
    class g_r extends Error {
      constructor(t, r) {
        super(t), this.kind = t, this.offset = r;
      }
    }
    class __r {
      constructor(t) {
        this.text = t, this.position = 0, 65279 === t.charCodeAt(0) && (this.position = 1);
      }
      parseDocument() {
        const t = this.parseValue(0);
        if (this.skipTrivia(), this.position < this.text.length) throw new g_r("syntax", this.position);
        return t;
      }
      skipTrivia() {
        const t = this.text;
        for (; this.position < t.length;) {
          const r = t[this.position];
          if (" " === r || "\t" === r || "\n" === r || "\r" === r) this.position++;else if ("/" === r && "/" === t[this.position + 1]) for (this.position += 2; this.position < t.length && "\n" !== t[this.position] && "\r" !== t[this.position];) this.position++;else {
            if ("/" !== r || "*" !== t[this.position + 1]) return;
            {
              const r = t.indexOf("*/", this.position + 2);
              if (-1 === r) throw new g_r("syntax", this.position);
              this.position = r + 2;
            }
          }
        }
      }
      parseValue(t) {
        this.skipTrivia();
        switch (this.text[this.position]) {
          case "{":
            return this.parseObject(t + 1);
          case "[":
            return this.parseArray(t + 1);
          case '"':
            return this.parseString();
          case "t":
            return this.parseKeyword("true", !0);
          case "f":
            return this.parseKeyword("false", !1);
          case "n":
            return this.parseKeyword("null", null);
          default:
            return this.parseNumber();
        }
      }
      parseObject(t) {
        if (t > 256) throw new g_r("too-deep", this.position);
        this.position++;
        const r = {};
        for (;;) {
          if (this.skipTrivia(), "}" === this.text[this.position]) return this.position++, r;
          if ('"' !== this.text[this.position]) throw new g_r("syntax", this.position);
          const e = this.parseString();
          if (this.skipTrivia(), ":" !== this.text[this.position]) throw new g_r("syntax", this.position);
          this.position++;
          const n = this.parseValue(t);
          Object.defineProperty(r, e, {
            value: n,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }), this.skipTrivia();
          const s = this.text[this.position];
          if ("," === s) this.position++;else if ("}" !== s) throw new g_r("syntax", this.position);
        }
      }
      parseArray(t) {
        if (t > 256) throw new g_r("too-deep", this.position);
        this.position++;
        const r = [];
        for (;;) {
          if (this.skipTrivia(), "]" === this.text[this.position]) return this.position++, r;
          r.push(this.parseValue(t)), this.skipTrivia();
          const e = this.text[this.position];
          if ("," === e) this.position++;else if ("]" !== e) throw new g_r("syntax", this.position);
        }
      }
      parseString() {
        const t = this.position;
        let r = t + 1;
        for (; r < this.text.length;) {
          const t = this.text[r];
          if ("\\" === t) r += 2;else {
            if ('"' === t) break;
            r++;
          }
        }
        if (r >= this.text.length) throw new g_r("syntax", t);
        this.position = r + 1;
        try {
          return JSON.parse(this.text.slice(t, this.position));
        } catch {
          throw new g_r("syntax", t);
        }
      }
      parseKeyword(t, r) {
        if (!this.text.startsWith(t, this.position)) throw new g_r("syntax", this.position);
        return this.position += t.length, r;
      }
      parseNumber() {
        h_r.lastIndex = this.position;
        const t = h_r.exec(this.text);
        if (null === t) throw new g_r("syntax", this.position);
        return this.position += t[0].length, Number(t[0]);
      }
    }
    function y_r(t, r) {
      switch (t) {
        case "syntax":
          return {
            ok: !1,
            error: {
              kind: t,
              offset: r,
              message: `syntax error at offset ${r}.`
            }
          };
        case "too-deep":
          return {
            ok: !1,
            error: {
              kind: t,
              offset: 0,
              message: "nesting is too deep to parse."
            }
          };
        case "not-object":
          return {
            ok: !1,
            error: {
              kind: t,
              offset: 0,
              message: "must be a JSON object."
            }
          };
      }
    }
    function w_r(t) {
      let r;
      try {
        r = new __r(t).parseDocument();
      } catch (t) {
        if (t instanceof g_r) return y_r(t.kind, t.offset);
        throw t;
      }
      return "object" != typeof r || null === r || Array.isArray(r) ? y_r("not-object", 0) : {
        ok: !0,
        value: r
      };
    }
    function J_r(t, r = !1) {
      const e = t.length;
      let n = 0,
        s = "",
        i = 0,
        o = 16,
        a = 0,
        u = 0,
        c = 0,
        l = 0,
        m = 0;
      function d(r, e) {
        let s = 0,
          i = 0;
        for (; s < r || !e;) {
          let r = t.charCodeAt(n);
          if (r >= 48 && r <= 57) i = 16 * i + r - 48;else if (r >= 65 && r <= 70) i = 16 * i + r - 65 + 10;else {
            if (!(r >= 97 && r <= 102)) break;
            i = 16 * i + r - 97 + 10;
          }
          n++, s++;
        }
        return s < r && (i = -1), i;
      }
      function f() {
        if (s = "", m = 0, i = n, u = a, l = c, n >= e) return i = e, o = 17;
        let r = t.charCodeAt(n);
        if (S_r(r)) {
          do {
            n++, s += String.fromCharCode(r), r = t.charCodeAt(n);
          } while (S_r(r));
          return o = 15;
        }
        if (B_r(r)) return n++, s += String.fromCharCode(r), 13 === r && 10 === t.charCodeAt(n) && (n++, s += "\n"), a++, c = n, o = 14;
        switch (r) {
          case 123:
            return n++, o = 1;
          case 125:
            return n++, o = 2;
          case 91:
            return n++, o = 3;
          case 93:
            return n++, o = 4;
          case 58:
            return n++, o = 6;
          case 44:
            return n++, o = 5;
          case 34:
            return n++, s = function () {
              let r = "",
                s = n;
              for (;;) {
                if (n >= e) {
                  r += t.substring(s, n), m = 2;
                  break;
                }
                const i = t.charCodeAt(n);
                if (34 === i) {
                  r += t.substring(s, n), n++;
                  break;
                }
                if (92 !== i) {
                  if (i >= 0 && i <= 31) {
                    if (B_r(i)) {
                      r += t.substring(s, n), m = 2;
                      break;
                    }
                    m = 6;
                  }
                  n++;
                } else {
                  if (r += t.substring(s, n), n++, n >= e) {
                    m = 2;
                    break;
                  }
                  switch (t.charCodeAt(n++)) {
                    case 34:
                      r += '"';
                      break;
                    case 92:
                      r += "\\";
                      break;
                    case 47:
                      r += "/";
                      break;
                    case 98:
                      r += "\b";
                      break;
                    case 102:
                      r += "\f";
                      break;
                    case 110:
                      r += "\n";
                      break;
                    case 114:
                      r += "\r";
                      break;
                    case 116:
                      r += "\t";
                      break;
                    case 117:
                      const t = d(4, !0);
                      t >= 0 ? r += String.fromCharCode(t) : m = 4;
                      break;
                    default:
                      m = 5;
                  }
                  s = n;
                }
              }
              return r;
            }(), o = 10;
          case 47:
            const u = n - 1;
            if (47 === t.charCodeAt(n + 1)) {
              for (n += 2; n < e && !B_r(t.charCodeAt(n));) n++;
              return s = t.substring(u, n), o = 12;
            }
            if (42 === t.charCodeAt(n + 1)) {
              n += 2;
              const r = e - 1;
              let i = !1;
              for (; n < r;) {
                const r = t.charCodeAt(n);
                if (42 === r && 47 === t.charCodeAt(n + 1)) {
                  n += 2, i = !0;
                  break;
                }
                n++, B_r(r) && (13 === r && 10 === t.charCodeAt(n) && n++, a++, c = n);
              }
              return i || (n++, m = 1), s = t.substring(u, n), o = 13;
            }
            return s += String.fromCharCode(r), n++, o = 16;
          case 45:
            if (s += String.fromCharCode(r), n++, n === e || !q_r(t.charCodeAt(n))) return o = 16;
          case 48:
          case 49:
          case 50:
          case 51:
          case 52:
          case 53:
          case 54:
          case 55:
          case 56:
          case 57:
            return s += function () {
              let r = n;
              if (48 === t.charCodeAt(n)) n++;else for (n++; n < t.length && q_r(t.charCodeAt(n));) n++;
              if (n < t.length && 46 === t.charCodeAt(n)) {
                if (n++, !(n < t.length && q_r(t.charCodeAt(n)))) return m = 3, t.substring(r, n);
                for (n++; n < t.length && q_r(t.charCodeAt(n));) n++;
              }
              let e = n;
              if (n < t.length && (69 === t.charCodeAt(n) || 101 === t.charCodeAt(n))) if (n++, (n < t.length && 43 === t.charCodeAt(n) || 45 === t.charCodeAt(n)) && n++, n < t.length && q_r(t.charCodeAt(n))) {
                for (n++; n < t.length && q_r(t.charCodeAt(n));) n++;
                e = n;
              } else m = 3;
              return t.substring(r, e);
            }(), o = 11;
          default:
            for (; n < e && p(r);) n++, r = t.charCodeAt(n);
            if (i !== n) {
              switch (s = t.substring(i, n), s) {
                case "true":
                  return o = 8;
                case "false":
                  return o = 9;
                case "null":
                  return o = 7;
              }
              return o = 16;
            }
            return s += String.fromCharCode(r), n++, o = 16;
        }
      }
      function p(t) {
        if (S_r(t) || B_r(t)) return !1;
        switch (t) {
          case 125:
          case 93:
          case 123:
          case 91:
          case 34:
          case 58:
          case 44:
          case 47:
            return !1;
        }
        return !0;
      }
      return {
        setPosition: function (t) {
          n = t, s = "", i = 0, o = 16, m = 0;
        },
        getPosition: () => n,
        scan: r ? function () {
          let t;
          do {
            t = f();
          } while (t >= 12 && t <= 15);
          return t;
        } : f,
        getToken: () => o,
        getTokenValue: () => s,
        getTokenOffset: () => i,
        getTokenLength: () => n - i,
        getTokenStartLine: () => u,
        getTokenStartCharacter: () => i - l,
        getTokenError: () => m
      };
    }
    function S_r(t) {
      return 32 === t || 9 === t;
    }
    function B_r(t) {
      return 10 === t || 13 === t;
    }
    function q_r(t) {
      return t >= 48 && t <= 57;
    }
    var b_r;
    !function (t) {
      t[t.lineFeed = 10] = "lineFeed", t[t.carriageReturn = 13] = "carriageReturn", t[t.space = 32] = "space", t[t._0 = 48] = "_0", t[t._1 = 49] = "_1", t[t._2 = 50] = "_2", t[t._3 = 51] = "_3", t[t._4 = 52] = "_4", t[t._5 = 53] = "_5", t[t._6 = 54] = "_6", t[t._7 = 55] = "_7", t[t._8 = 56] = "_8", t[t._9 = 57] = "_9", t[t.a = 97] = "a", t[t.b = 98] = "b", t[t.c = 99] = "c", t[t.d = 100] = "d", t[t.e = 101] = "e", t[t.f = 102] = "f", t[t.g = 103] = "g", t[t.h = 104] = "h", t[t.i = 105] = "i", t[t.j = 106] = "j", t[t.k = 107] = "k", t[t.l = 108] = "l", t[t.m = 109] = "m", t[t.n = 110] = "n", t[t.o = 111] = "o", t[t.p = 112] = "p", t[t.q = 113] = "q", t[t.r = 114] = "r", t[t.s = 115] = "s", t[t.t = 116] = "t", t[t.u = 117] = "u", t[t.v = 118] = "v", t[t.w = 119] = "w", t[t.x = 120] = "x", t[t.y = 121] = "y", t[t.z = 122] = "z", t[t.A = 65] = "A", t[t.B = 66] = "B", t[t.C = 67] = "C", t[t.D = 68] = "D", t[t.E = 69] = "E", t[t.F = 70] = "F", t[t.G = 71] = "G", t[t.H = 72] = "H", t[t.I = 73] = "I", t[t.J = 74] = "J", t[t.K = 75] = "K", t[t.L = 76] = "L", t[t.M = 77] = "M", t[t.N = 78] = "N", t[t.O = 79] = "O", t[t.P = 80] = "P", t[t.Q = 81] = "Q", t[t.R = 82] = "R", t[t.S = 83] = "S", t[t.T = 84] = "T", t[t.U = 85] = "U", t[t.V = 86] = "V", t[t.W = 87] = "W", t[t.X = 88] = "X", t[t.Y = 89] = "Y", t[t.Z = 90] = "Z", t[t.asterisk = 42] = "asterisk", t[t.backslash = 92] = "backslash", t[t.closeBrace = 125] = "closeBrace", t[t.closeBracket = 93] = "closeBracket", t[t.colon = 58] = "colon", t[t.comma = 44] = "comma", t[t.dot = 46] = "dot", t[t.doubleQuote = 34] = "doubleQuote", t[t.minus = 45] = "minus", t[t.openBrace = 123] = "openBrace", t[t.openBracket = 91] = "openBracket", t[t.plus = 43] = "plus", t[t.slash = 47] = "slash", t[t.formFeed = 12] = "formFeed", t[t.tab = 9] = "tab";
    }(b_r || (b_r = {}));
    new Array(20).fill(0).map((t, r) => " ".repeat(r));
    const v_r = 200;
    new Array(v_r).fill(0).map((t, r) => "\n" + " ".repeat(r)), new Array(v_r).fill(0).map((t, r) => "\r" + " ".repeat(r)), new Array(v_r).fill(0).map((t, r) => "\r\n" + " ".repeat(r)), new Array(v_r).fill(0).map((t, r) => "\n" + "\t".repeat(r)), new Array(v_r).fill(0).map((t, r) => "\r" + "\t".repeat(r)), new Array(v_r).fill(0).map((t, r) => "\r\n" + "\t".repeat(r));
    var k_r;
    function P_r(t, r, e = k_r.DEFAULT) {
      const n = J_r(t, !1),
        s = [];
      let i = 0;
      function o(t) {
        return t ? r => 0 === i && t(r, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => !0;
      }
      function a(t) {
        return t ? r => 0 === i && t(r, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => s.slice()) : () => !0;
      }
      function u(t) {
        return t ? () => {
          if (i > 0) i++;else {
            !1 === t(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => s.slice()) && (i = 1);
          }
        } : () => !0;
      }
      function c(t) {
        return t ? () => {
          i > 0 && i--, 0 === i && t(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter());
        } : () => !0;
      }
      const l = u(r.onObjectBegin),
        m = a(r.onObjectProperty),
        d = c(r.onObjectEnd),
        f = u(r.onArrayBegin),
        p = c(r.onArrayEnd),
        h = a(r.onLiteralValue),
        g = o(r.onSeparator),
        _ = (w = r.onComment) ? () => 0 === i && w(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => !0,
        y = o(r.onError);
      var w;
      const J = e && e.disallowComments,
        S = e && e.allowTrailingComma;
      function B() {
        for (;;) {
          const t = n.scan();
          switch (n.getTokenError()) {
            case 4:
              q(14);
              break;
            case 5:
              q(15);
              break;
            case 3:
              q(13);
              break;
            case 1:
              J || q(11);
              break;
            case 2:
              q(12);
              break;
            case 6:
              q(16);
          }
          switch (t) {
            case 12:
            case 13:
              J ? q(10) : _();
              break;
            case 16:
              q(1);
              break;
            case 15:
            case 14:
              break;
            default:
              return t;
          }
        }
      }
      function q(t, r = [], e = []) {
        if (y(t), r.length + e.length > 0) {
          let t = n.getToken();
          for (; 17 !== t;) {
            if (-1 !== r.indexOf(t)) {
              B();
              break;
            }
            if (-1 !== e.indexOf(t)) break;
            t = B();
          }
        }
      }
      function b(t) {
        const r = n.getTokenValue();
        return t ? h(r) : (m(r), s.push(r)), B(), !0;
      }
      function v() {
        switch (n.getToken()) {
          case 3:
            return function () {
              f(), B();
              let t = !0,
                r = !1;
              for (; 4 !== n.getToken() && 17 !== n.getToken();) {
                if (5 === n.getToken()) {
                  if (r || q(4, [], []), g(","), B(), 4 === n.getToken() && S) break;
                } else r && q(6, [], []);
                t ? (s.push(0), t = !1) : s[s.length - 1]++, v() || q(4, [], [4, 5]), r = !0;
              }
              return p(), t || s.pop(), 4 !== n.getToken() ? q(8, [4], []) : B(), !0;
            }();
          case 1:
            return function () {
              l(), B();
              let t = !1;
              for (; 2 !== n.getToken() && 17 !== n.getToken();) {
                if (5 === n.getToken()) {
                  if (t || q(4, [], []), g(","), B(), 2 === n.getToken() && S) break;
                } else t && q(6, [], []);
                (10 !== n.getToken() ? (q(3, [], [2, 5]), 0) : (b(!1), 6 === n.getToken() ? (g(":"), B(), v() || q(4, [], [2, 5])) : q(5, [], [2, 5]), s.pop(), 1)) || q(4, [], [2, 5]), t = !0;
              }
              return d(), 2 !== n.getToken() ? q(7, [2], []) : B(), !0;
            }();
          case 10:
            return b(!0);
          default:
            return function () {
              switch (n.getToken()) {
                case 11:
                  const t = n.getTokenValue();
                  let r = Number(t);
                  isNaN(r) && (q(2), r = 0), h(r);
                  break;
                case 7:
                  h(null);
                  break;
                case 8:
                  h(!0);
                  break;
                case 9:
                  h(!1);
                  break;
                default:
                  return !1;
              }
              return B(), !0;
            }();
        }
      }
      return B(), 17 === n.getToken() ? !!e.allowEmptyContent || (q(4, [], []), !1) : v() ? (17 !== n.getToken() && q(9, [], []), !0) : (q(4, [], []), !1);
    }
    function I_r(t) {
      switch (typeof t) {
        case "boolean":
          return "boolean";
        case "number":
          return "number";
        case "string":
          return "string";
        case "object":
          return t ? Array.isArray(t) ? "array" : "object" : "null";
        default:
          return "null";
      }
    }
    !function (t) {
      t.DEFAULT = {
        allowTrailingComma: !1
      };
    }(k_r || (k_r = {}));
    var T_r, x_r;