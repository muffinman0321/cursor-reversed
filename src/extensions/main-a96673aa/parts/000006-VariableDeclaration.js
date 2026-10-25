var en = class {
  constructor(e, t, i, r, o) {
    this._git = e;
    this.repositoryRoot = t;
    this.repositoryRootRealPath = i;
    this.dotGit = r;
    this.logger = o;
    this._isUsingRefTable = !1;
    this._kind = this.dotGit.commonPath ? "worktree" : this.dotGit.superProjectPath ? "submodule" : "repository";
  }
  get kind() {
    return this._kind;
  }
  get git() {
    return this._git;
  }
  get root() {
    return this.repositoryRoot;
  }
  get rootRealPath() {
    return this.repositoryRootRealPath;
  }
  async exec(e, t = {}) {
    return await this.git.exec(this.repositoryRoot, e, t);
  }
  stream(e, t = {}) {
    return this.git.stream(this.repositoryRoot, e, t);
  }
  spawn(e, t = {}) {
    return this.git.spawn(e, t);
  }
  async config(e, t, i, r = null, o = {}) {
    let s = ["config", `--${e}`];
    t && s.push(`--${t}`), s.push(i), r && s.push(r);
    try {
      return (await this.exec(s, o)).stdout.trim();
    } catch (a) {
      return this.logger.warn(`[Git][config] git config failed: ${a.message}`), "";
    }
  }
  async getConfigs(e) {
    let t = ["config"];
    return e && t.push("--" + e), t.push("-l"), (await this.exec(t)).stdout.trim().split(/\r|\r\n|\n/).map(o => {
      let s = o.indexOf("=");
      return {
        key: o.substr(0, s),
        value: o.substr(s + 1)
      };
    });
  }
  async log(e) {
    let t = {},
      i = ["log", `--format=${Vo}`, "-z"];
    e?.shortStats && (i.push("--shortstat"), this._git.compareGitVersionTo("2.31") !== -1 && i.push("--diff-merges=first-parent")), e?.reverse && i.push("--reverse", "--ancestry-path"), e?.sortByAuthorDate && i.push("--author-date-order"), e?.range ? i.push(e.range) : i.push(`-n${e?.maxEntries ?? 32}`), e?.author && i.push(`--author="${e.author}"`), typeof e?.maxParents == "number" && i.push(`--max-parents=${e.maxParents}`), typeof e?.skip == "number" && i.push(`--skip=${e.skip}`), e?.refNames && (i.push("--topo-order"), i.push("--decorate=full"), t.input = e.refNames.join(`
`), i.push("--stdin")), e?.path && i.push("--", e.path);
    let r = await this.exec(i, t);
    return r.exitCode ? [] : zo(r.stdout);
  }
  async logFile(e, t) {
    let i = ["log", `--format=${Vo}`, "-z"];
    t?.maxEntries && !t?.reverse && i.push(`-n${t.maxEntries}`), t?.hash && (t?.reverse ? i.push("--reverse", "--ancestry-path", `${t.hash}..HEAD`) : i.push(t.hash)), t?.shortStats && i.push("--shortstat"), t?.sortByAuthorDate && i.push("--author-date-order"), t?.follow && i.push("--follow"), i.push("--", e.fsPath);
    try {
      let r = await this.exec(i);
      return r.exitCode ? [] : zo(r.stdout);
    } catch (r) {
      if (/does not have any commits yet/.test(r.stderr)) return [];
      throw r;
    }
  }
  async reflog(e, t) {
    let i = ["reflog", e, `--grep-reflog=${t}`],
      r = await this.exec(i);
    return r.exitCode ? [] : r.stdout.split(`
`).filter(o => !!o);
  }
  async buffer(e, t) {
    let i = Le(this.repositoryRoot, t),
      r = this.stream(["show", `${e}:${i}`]);
    if (!r.stdout) return Promise.reject("Can't open file from git");
    let {
      exitCode: o,
      stdout: s,
      stderr: a
    } = await xa(r);
    if (o) {
      let l = new Me({
        message: "Could not show object.",
        exitCode: o
      });
      return /exists on disk, but not in/.test(a) && (l.gitErrorCode = T.WrongCase), Promise.reject(l);
    }
    return s;
  }
  async getObjectDetails(e, t) {
    if (!e || e === ":1" || e === ":2" || e === ":3") {
      let a = await this.lsfiles(t);
      if (a.length === 0) throw new Me({
        message: "Path not known by git",
        gitErrorCode: T.UnknownPath
      });
      let {
          mode: l,
          object: u
        } = e !== "" ? a.find(p => p.stage === e.substring(1)) ?? a[0] : a[0],
        d = await this.exec(["cat-file", "-s", u]),
        h = parseInt(d.stdout);
      return {
        mode: l,
        object: u,
        size: h
      };
    }
    let i = await this.lstree(e, t);
    if (i.length === 0) throw new Me({
      message: "Path not known by git",
      gitErrorCode: T.UnknownPath
    });
    let {
      mode: r,
      object: o,
      size: s
    } = i[0];
    return {
      mode: r,
      object: o,
      size: parseInt(s) || 0
    };
  }
  async lstree(e, t, i) {
    let r = ["ls-tree", "-l"];
    i?.recursive && r.push("-r"), r.push(e), t && r.push("--", Le(this.repositoryRoot, t));
    let {
      stdout: o
    } = await this.exec(r);
    return Ju(o);
  }
  async lsfiles(e) {
    let t = ["ls-files", "--stage"],
      i = Le(this.repositoryRoot, e);
    i && t.push("--", i);
    let {
      stdout: r
    } = await this.exec(t);
    return Vu(r);
  }
  async getGitFilePath(e, t) {
    let i = e ? await this.lstree(e, void 0, {
        recursive: !0
      }) : await this.lsfiles(this.repositoryRoot),
      r = Le(this.repositoryRoot, t).toLowerCase(),
      o = i.find(s => s.file.toLowerCase() === r);
    if (!o) throw new Me({
      message: `Git relative path not found. Was looking for ${r} among ${JSON.stringify(i.map(({
        file: s
      }) => s), null, 2)}`
    });
    return J.join(this.repositoryRoot, o.file);
  }
  async detectObjectType(e) {
    let t = await this.stream(["show", e]),
      i = await ca(t.stdout, 4100);
    try {
      t.kill();
    } catch {}
    let r = ua(i),
      o = !0;
    if (r !== "utf16be" && r !== "utf16le") {
      for (let s = 0; s < i.length; s++) if (i.readInt8(s) === 0) {
        o = !1;
        break;
      }
    }
    if (!o) {
      let s = await Ia.fromBuffer(i);
      return s ? {
        mimetype: s.mime
      } : {
        mimetype: "application/octet-stream"
      };
    }
    return r ? {
      mimetype: "text/plain",
      encoding: r
    } : {
      mimetype: "text/plain"
    };
  }
  async apply(e, t) {
    let i = ["apply", e];
    t && i.push("-R");
    try {
      await this.exec(i);
    } catch (r) {
      throw /patch does not apply/.test(r.stderr) && (r.gitErrorCode = T.PatchDoesNotApply), r;
    }
  }
  async diff(e = !1) {
    let t = ["diff"];
    return e && t.push("--cached"), (await this.exec(t)).stdout;
  }
  async diffWithHEAD(e) {
    if (!e) return await this.diffFiles(!1);
    let t = ["diff", "--", Le(this.repositoryRoot, e)];
    return (await this.exec(t)).stdout;
  }
  async diffWith(e, t) {
    if (!t) return await this.diffFiles(!1, e);
    let i = ["diff", e, "--", Le(this.repositoryRoot, t)];
    return (await this.exec(i)).stdout;
  }
  async diffIndexWithHEAD(e) {
    if (!e) return await this.diffFiles(!0);
    let t = ["diff", "--cached", "--", Le(this.repositoryRoot, e)];
    return (await this.exec(t)).stdout;
  }
  async diffIndexWith(e, t) {
    if (!t) return await this.diffFiles(!0, e);
    let i = ["diff", "--cached", e, "--", Le(this.repositoryRoot, t)];
    return (await this.exec(i)).stdout;
  }
  async diffBlobs(e, t) {
    let i = ["diff", e, t];
    return (await this.exec(i)).stdout;
  }
  async diffBetween(e, t, i) {
    let r = `${e}...${t}`;
    if (!i) return await this.diffFiles(!1, r);
    let o = ["diff", r, "--", Le(this.repositoryRoot, i)];
    return (await this.exec(o)).stdout.trim();
  }
  async getCommitFilesStats(e) {
    let t = ["show", e, "--numstat", "--format='%H'", "-z", "--ignore-all-space"],
      i = ["show", e, "--name-status", "--format='%H'", "-z"];
    try {
      let [r, o] = await Promise.all([this.exec(t), this.exec(i)]),
        s = r.stdout.split("\0").filter(Boolean),
        a = o.stdout.split("\0").filter(Boolean);
      s.shift(), a.shift();
      let l = new Map();
      for (let u = 0; u < a.length; u++) {
        let d = a[u].trimStart(),
          h = a.at(++u)?.trimStart(),
          p = h;
        d.startsWith("R") && (p = a.at(++u)?.trimStart()), !(p === void 0 || h === void 0 || p === "" || h === "") && l.set(p, {
          from: h,
          to: p,
          additions: 0,
          deletions: 0,
          status: this.parseStatus(d[0])
        });
      }
      for (let u = 0; u < s.length; u++) {
        let d = s[u].trimStart().split("	"),
          h = parseInt(d[0], 10) || 0,
          p = parseInt(d[1], 10) || 0;
        if (d.length === 3) {
          let f = d[2],
            y = f,
            C = f;
          if (f === "") {
            let k = s[u + 1],
              G = s[u + 2];
            k && G && (y = k, C = G, u += 2);
          }
          let S = l.get(C) || l.get(y);
          S && (S.additions = h, S.deletions = p);
        } else if (d.length === 4) {
          let f = d[2],
            y = d[3],
            C = l.get(y) || l.get(f);
          C && (C.additions = h, C.deletions = p);
        }
      }
      return Array.from(l.values());
    } catch (r) {
      throw r;
    }
  }
  async batchIsIgnored(e) {
    if (e.length === 0) return [];
    let t = ["check-ignore", "-v", "--"];
    t.push(...e.map(Yo));
    let i = new Re.CancellationTokenSource(),
      r = setTimeout(() => i.cancel(), 150);
    try {
      return (await this.exec(t, {
        cancellationToken: i.token
      })).stdout.trim().split(`
`).map(a => {
        let l = a.split("	");
        return l.length > 1 ? l[1] : "";
      }).filter(Boolean);
    } catch {
      return [];
    } finally {
      clearTimeout(r);
    }
  }
  parseStatus(e) {
    switch (e) {
      case "A":
        return m.INDEX_ADDED;
      case "D":
        return m.INDEX_DELETED;
      case "M":
        return m.INDEX_MODIFIED;
      case "R":
        return m.INDEX_RENAMED;
      default:
        return m.INDEX_MODIFIED;
    }
  }
  async diffBetweenShortStat(e, t) {
    let i = ["diff", "--shortstat", `${e}...${t}`],
      r = await this.exec(i);
    return r.exitCode ? {
      files: 0,
      insertions: 0,
      deletions: 0
    } : Na(r.stdout.trim());
  }
  async diffFiles(e, t) {
    let i = ["diff", "--name-status", "-z", "--diff-filter=ADMR"];
    e && i.push("--cached"), t && i.push(t);
    let r = await this.exec(i);
    return r.exitCode ? [] : qo(this.repositoryRoot, r.stdout);
  }
  async diffTrees(e, t, i) {
    let r = ["diff-tree", "-r", "--name-status", "-z", "--diff-filter=ADMR"];
    i?.similarityThreshold && r.push(`--find-renames=${i.similarityThreshold}%`), r.push(e), t && r.push(t);
    let o = await this.exec(r);
    return o.exitCode ? [] : qo(this.repositoryRoot, o.stdout);
  }
  async getMergeBase(e, t, ...i) {
    try {
      let r = ["merge-base"];
      return i.length !== 0 && (r.push("--octopus"), r.push(...i)), r.push(e, t), (await this.exec(r)).stdout.trim();
    } catch {
      return;
    }
  }
  async hashObject(e) {
    let t = ["hash-object", "-w", "--stdin"];
    return (await this.exec(t, {
      input: e
    })).stdout.trim();
  }
  async add(e, t) {
    let i = ["add"];
    if (t && t.update ? i.push("-u") : i.push("-A"), e && e.length) for (let r of qt(e.map(o => Le(this.repositoryRoot, o)), vi)) await this.exec([...i, "--", ...r]);else await this.exec([...i, "--", "."]);
  }
  async rm(e) {
    let t = ["rm", "--"];
    !e || !e.length || (t.push(...e.map(i => Le(this.repositoryRoot, i))), await this.exec(t));
  }
  async stage(e, t) {
    let i = Le(this.repositoryRoot, e),
      r = this.stream(["hash-object", "--stdin", "-w", "--path", i], {
        stdio: [null, null, null]
      });
    r.stdin.end(t);
    let {
        exitCode: o,
        stdout: s
      } = await xa(r),
      a = s.toString("utf8");
    if (o) throw new Me({
      message: "Could not hash object.",
      exitCode: o
    });
    let l = await this.getCommit("HEAD").then(() => "HEAD", () => ""),
      u,
      d = "";
    try {
      u = (await this.getObjectDetails(l, e)).mode;
    } catch (h) {
      if (h.gitErrorCode !== T.UnknownPath) throw h;
      u = "100644", d = "--add";
    }
    await this.exec(["update-index", d, "--cacheinfo", u, a, i]);
  }
  async checkout(e, t, i = Object.create(null)) {
    let r = ["checkout", "-q"];
    i.track && r.push("--track"), i.detached && r.push("--detach"), e && r.push(e);
    try {
      if (t && t.length > 0) for (let o of qt(t.map(s => Le(this.repositoryRoot, s)), vi)) await this.exec([...r, "--", ...o]);else await this.exec(r);
    } catch (o) {
      throw /Please,? commit your changes or stash them/.test(o.stderr || "") ? (o.gitErrorCode = T.DirtyWorkTree, o.gitTreeish = e) : /You are on a branch yet to be born/.test(o.stderr || "") && (o.gitErrorCode = T.BranchNotYetBorn), o;
    }
  }
  async commit(e, t = Object.create(null)) {
    let i = ["commit", "--quiet"],
      r = {};
    e && (r.input = e, i.push("--allow-empty-message", "--file", "-")), t.verbose && i.push("--verbose"), t.all && i.push("--all"), t.amend && i.push("--amend"), t.useEditor || (e || (t.amend ? i.push("--no-edit") : (r.input = "", i.push("--file", "-"))), i.push("--allow-empty-message")), t.signoff && i.push("--signoff"), t.signCommit && i.push("-S"), t.empty && i.push("--allow-empty"), t.noVerify && i.push("--no-verify"), (t.requireUserConfig ?? !0) && i.splice(0, 0, "-c", "user.useConfigOnly=true");
    try {
      await this.exec(i, r);
    } catch (o) {
      await this.handleCommitError(o);
    }
  }
  async rebaseAbort() {
    await this.exec(["rebase", "--abort"]);
  }
  async rebaseContinue() {
    let e = ["rebase", "--continue"];
    try {
      await this.exec(e, {
        env: {
          GIT_EDITOR: "true"
        }
      });
    } catch (t) {
      await this.handleCommitError(t);
    }
  }
  async handleCommitError(e) {
    if (/not possible because you have unmerged files/.test(e.stderr || "")) throw e.gitErrorCode = T.UnmergedChanges, e;
    if (/Aborting commit due to empty commit message/.test(e.stderr || "")) throw e.gitErrorCode = T.EmptyCommitMessage, e;
    try {
      await this.exec(["config", "--get-all", "user.name"]);
    } catch (t) {
      throw t.gitErrorCode = T.NoUserNameConfigured, t;
    }
    try {
      await this.exec(["config", "--get-all", "user.email"]);
    } catch (t) {
      throw t.gitErrorCode = T.NoUserEmailConfigured, t;
    }
    throw e;
  }
  async branch(e, t, i) {
    let r = t ? ["checkout", "-q", "-b", e, "--no-track"] : ["branch", "-q", e];
    i && r.push(i), await this.exec(r);
  }
  async deleteBranch(e, t) {
    let i = ["branch", t ? "-D" : "-d", e];
    await this.exec(i);
  }
  async renameBranch(e) {
    let t = ["branch", "-m", e];
    await this.exec(t);
  }
  async move(e, t) {
    let i = ["mv", e, t];
    await this.exec(i);
  }
  async setBranchUpstream(e, t) {
    let i = ["branch", "--set-upstream-to", t, e];
    await this.exec(i);
  }
  async deleteRef(e) {
    let t = ["update-ref", "-d", e];
    await this.exec(t);
  }
  async merge(e) {
    let t = ["merge", e];
    try {
      await this.exec(t);
    } catch (i) {
      throw /^CONFLICT /m.test(i.stdout || "") && (i.gitErrorCode = T.Conflict), i;
    }
  }
  async mergeAbort() {
    await this.exec(["merge", "--abort"]);
  }
  async tag(e) {
    let t = ["tag"];
    e.message ? t = [...t, "-a", e.name, "-m", e.message] : t = [...t, e.name], e.ref && t.push(e.ref), await this.exec(t);
  }
  async deleteTag(e) {
    let t = ["tag", "-d", e];
    await this.exec(t);
  }
  async addWorktree(e) {
    let t = ["worktree", "add"];
    e.orphan && t.push("--orphan"), e.branch && t.push("-b", e.branch), t.push(e.path), e.commitish && t.push(e.commitish), await this.exec(t);
  }
  async deleteWorktree(e, t) {
    let i = ["worktree", "remove"];
    t?.force && i.push("--force"), i.push(e), await this.exec(i);
  }
  async deleteRemoteRef(e, t, i) {
    let r = ["push", e, "--delete"];
    i?.force && r.push("--force"), r.push(t), await this.exec(r);
  }
  async clean(e) {
    let t = sa(e.map(Yo), a => J.dirname(a)),
      i = Object.keys(t).map(a => t[a]),
      r = new Pt(5),
      o = [],
      s = ["clean", "-f", "-q"];
    for (let a of i) for (let l of qt(a.map(u => Le(this.repositoryRoot, u)), vi)) o.push(r.queue(() => this.exec([...s, "--", ...l])));
    await Promise.all(o);
  }
  async undo() {
    await this.exec(["clean", "-fd"]);
    try {
      await this.exec(["checkout", "--", "."]);
    } catch (e) {
      if (/did not match any file\(s\) known to git\./.test(e.stderr || "")) return;
      throw e;
    }
  }
  async reset(e, t = !1) {
    let i = ["reset", t ? "--hard" : "--soft", e];
    await this.exec(i);
  }
  async revert(e, t) {
    let i = await this.exec(["branch"]),
      r;
    i.stdout ? r = ["reset", "-q", e] : r = ["rm", "--cached", "-r"];
    try {
      if (t && t.length > 0) for (let o of qt(t.map(s => Le(this.repositoryRoot, s)), vi)) await this.exec([...r, "--", ...o]);else await this.exec([...r, "--", "."]);
    } catch (o) {
      if (/([^:]+: needs merge\n)+/m.test(o.stdout || "")) return;
      throw o;
    }
  }
  async addRemote(e, t) {
    let i = ["remote", "add", e, t];
    await this.exec(i);
  }
  async removeRemote(e) {
    let t = ["remote", "remove", e];
    await this.exec(t);
  }
  async renameRemote(e, t) {
    let i = ["remote", "rename", e, t];
    await this.exec(i);
  }
  async fetch(e = {}) {
    let t = ["fetch"],
      i = {
        cancellationToken: e.cancellationToken,
        env: {
          GIT_HTTP_USER_AGENT: this.git.userAgent
        }
      };
    e.remote ? (t.push(e.remote), e.ref && t.push(e.ref)) : e.all && t.push("--all"), e.prune && t.push("--prune"), typeof e.depth == "number" && t.push(`--depth=${e.depth}`), e.silent && (i.env.VSCODE_GIT_FETCH_SILENT = "true");
    try {
      await this.exec(t, i);
    } catch (r) {
      throw /No remote repository specified\./.test(r.stderr || "") ? r.gitErrorCode = T.NoRemoteRepositorySpecified : /Could not read from remote repository/.test(r.stderr || "") ? r.gitErrorCode = T.RemoteConnectionError : /! \[rejected\].*\(non-fast-forward\)/m.test(r.stderr || "") && (r.gitErrorCode = T.BranchFastForwardRejected), r;
    }
  }
  async fetchTags(e) {
    let t = ["fetch"],
      i = {
        env: {
          GIT_HTTP_USER_AGENT: this.git.userAgent
        }
      };
    t.push(e.remote);
    for (let r of e.tags) t.push(`refs/tags/${r}:refs/tags/${r}`);
    e.force && t.push("--force"), await this.exec(t, i);
  }
  async pull(e, t, i, r = {}) {
    let o = ["pull"];
    r.tags && o.push("--tags"), r.unshallow && o.push("--unshallow"), r.autoStash && this._git.compareGitVersionTo("2.27.0") !== -1 && o.push("--autostash"), e && o.push("-r"), t && i && (o.push(t), o.push(i));
    try {
      await this.exec(o, {
        cancellationToken: r.cancellationToken,
        env: {
          GIT_HTTP_USER_AGENT: this.git.userAgent
        }
      });
    } catch (s) {
      throw /^CONFLICT \([^)]+\): \b/m.test(s.stdout || "") ? s.gitErrorCode = T.Conflict : /Please tell me who you are\./.test(s.stderr || "") ? s.gitErrorCode = T.NoUserNameConfigured : /Could not read from remote repository/.test(s.stderr || "") ? s.gitErrorCode = T.RemoteConnectionError : /Pull(?:ing)? is not possible because you have unmerged files|Cannot pull with rebase: You have unstaged changes|Your local changes to the following files would be overwritten|Please, commit your changes before you can merge/i.test(s.stderr) ? (s.stderr = s.stderr.replace(/Cannot pull with rebase: You have unstaged changes/i, "Cannot pull with rebase, you have unstaged changes"), s.gitErrorCode = T.DirtyWorkTree) : /cannot lock ref|unable to update local ref/i.test(s.stderr || "") ? s.gitErrorCode = T.CantLockRef : /cannot rebase onto multiple branches/i.test(s.stderr || "") ? s.gitErrorCode = T.CantRebaseMultipleBranches : /! \[rejected\].*\(would clobber existing tag\)/m.test(s.stderr || "") && (s.gitErrorCode = T.TagConflict), s;
    }
  }
  async rebase(e, t = {}) {
    let i = ["rebase"];
    i.push(e);
    try {
      await this.exec(i, t);
    } catch (r) {
      throw /^CONFLICT \([^)]+\): \b/m.test(r.stdout || "") ? r.gitErrorCode = T.Conflict : /cannot rebase onto multiple branches/i.test(r.stderr || "") && (r.gitErrorCode = T.CantRebaseMultipleBranches), r;
    }
  }
  async push(e, t, i = !1, r = !1, o, s = !1) {
    let a = ["push"];
    o === rt.ForceWithLease || o === rt.ForceWithLeaseIfIncludes ? (a.push("--force-with-lease"), o === rt.ForceWithLeaseIfIncludes && this._git.compareGitVersionTo("2.30") !== -1 && a.push("--force-if-includes")) : o === rt.Force && a.push("--force"), i && a.push("-u"), r && a.push("--follow-tags"), s && a.push("--tags"), e && a.push(e), t && a.push(t);
    try {
      await this.exec(a, {
        env: {
          GIT_HTTP_USER_AGENT: this.git.userAgent
        }
      });
    } catch (l) {
      let u = Lu(l.stderr || "", o);
      throw u ? l.gitErrorCode = u : /Permission.*denied/.test(l.stderr || "") ? l.gitErrorCode = T.PermissionDenied : /Could not read from remote repository/.test(l.stderr || "") ? l.gitErrorCode = T.RemoteConnectionError : /^fatal: The current branch .* has no upstream branch/.test(l.stderr || "") && (l.gitErrorCode = T.NoUpstreamBranch), l;
    }
  }
  async cherryPick(e) {
    try {
      await this.exec(["cherry-pick", e]);
    } catch (t) {
      throw /The previous cherry-pick is now empty, possibly due to conflict resolution./.test(t.stderr ?? "") ? (await this.cherryPickAbort(), t.gitErrorCode = T.CherryPickEmpty) : t.gitErrorCode = T.CherryPickConflict, t;
    }
  }
  async cherryPickAbort() {
    await this.exec(["cherry-pick", "--abort"]);
  }
  async blame(e) {
    try {
      let t = ["blame", "--", Le(this.repositoryRoot, e)];
      return (await this.exec(t)).stdout.trim();
    } catch (t) {
      throw /^fatal: no such path/.test(t.stderr || "") && (t.gitErrorCode = T.NoPathFound), t;
    }
  }
  async blame2(e, t, i) {
    try {
      let r = ["blame", "--root", "--incremental"];
      i && r.push("-w"), t && r.push(t), r.push("--", Le(this.repositoryRoot, e));
      let o = await this.exec(r);
      return Qu(o.stdout.trim());
    } catch {
      return;
    }
  }
  async createStash(e, t, i) {
    try {
      let r = ["stash", "push"];
      t && r.push("-u"), i && r.push("-S"), e && r.push("-m", e), await this.exec(r);
    } catch (r) {
      throw /No local changes to save/.test(r.stderr || "") && (r.gitErrorCode = T.NoLocalChanges), r;
    }
  }
  async popStash(e) {
    let t = ["stash", "pop"];
    await this.popOrApplyStash(t, e);
  }
  async applyStash(e) {
    let t = ["stash", "apply"];
    await this.popOrApplyStash(t, e);
  }
  async popOrApplyStash(e, t) {
    try {
      typeof t == "number" && e.push(`stash@{${t}}`), await this.exec(e);
    } catch (i) {
      throw /No stash found/.test(i.stderr || "") ? i.gitErrorCode = T.NoStashFound : /error: Your local changes to the following files would be overwritten/.test(i.stderr || "") ? i.gitErrorCode = T.LocalChangesOverwritten : /^CONFLICT/m.test(i.stdout || "") && (i.gitErrorCode = T.StashConflict), i;
    }
  }
  async dropStash(e) {
    let t = ["stash"];
    typeof e == "number" ? (t.push("drop"), t.push(`stash@{${e}}`)) : t.push("clear");
    try {
      await this.exec(t);
    } catch (i) {
      throw /No stash found/.test(i.stderr || "") && (i.gitErrorCode = T.NoStashFound), i;
    }
  }
  async showStash(e) {
    let t = ["stash", "show", `stash@{${e}}`, "--name-status", "-z", "-u"];
    try {
      let i = await this.exec(t);
      return i.exitCode ? [] : qo(this.repositoryRoot, i.stdout.trim());
    } catch (i) {
      if (/No stash found/.test(i.stderr || "")) return;
      throw i;
    }
  }
  async getStatus(e) {
    if (e?.cancellationToken && e?.cancellationToken.isCancellationRequested) throw new Re.CancellationError();
    let t = [],
      i = {
        GIT_OPTIONAL_LOCKS: "0"
      },
      r = ["status", "-z"];
    e?.untrackedChanges === "hidden" ? r.push("-uno") : r.push("-uall"), e?.ignoreSubmodules && r.push("--ignore-submodules"), e?.similarityThreshold && e.similarityThreshold !== 50 && this._git.compareGitVersionTo("2.18.0") !== -1 && r.push(`--find-renames=${e.similarityThreshold}%`);
    let o = this.stream(r, {
        env: i
      }),
      s = new Promise((a, l) => {
        let u = new Xo(),
          d = y => {
            if (y !== 0) {
              let C = f.join("");
              return l(new Me({
                message: "Failed to execute git",
                stderr: C,
                exitCode: y,
                gitErrorCode: Ga(C),
                gitCommand: "status",
                gitArgs: r
              }));
            }
            a({
              status: u.status,
              statusLength: u.status.length,
              didHitLimit: !1
            });
          },
          h = e?.limit ?? 1e4,
          p = y => {
            u.update(y), h !== 0 && u.status.length > h && (o.removeListener("close", d), o.stdout.removeListener("data", p), o.kill(), a({
              status: u.status.slice(0, h),
              statusLength: u.status.length,
              didHitLimit: !0
            }));
          };
        o.stdout.setEncoding("utf8"), o.stdout.on("data", p);
        let f = [];
        o.stderr.setEncoding("utf8"), o.stderr.on("data", y => f.push(y)), o.on("error", wr(l)), o.on("close", d);
      });
    if (e?.cancellationToken) {
      let a = new Promise((l, u) => {
        t.push(wt(e.cancellationToken.onCancellationRequested)(() => {
          try {
            o.kill();
          } catch {}
          u(new Re.CancellationError());
        }));
      });
      s = Promise.race([s, a]);
    }
    try {
      let {
        status: a,
        statusLength: l,
        didHitLimit: u
      } = await s;
      return {
        status: a,
        statusLength: l,
        didHitLimit: u
      };
    } finally {
      j(t);
    }
  }
  async getHEADRef() {
    let e;
    try {
      if (e = await this.getHEAD(), e.name) {
        let t = e.name,
          i = await this.getBranchTipsKey(t);
        if (i !== void 0 && this._headBranch?.tipsKey === i) return this._headBranch.branch;
        if (e = await this.getBranch(t), e && e.upstream) {
          let r = e.upstream.remote !== "." ? `refs/remotes/${e.upstream.remote}/${e.upstream.name}` : `refs/heads/${e.upstream.name}`,
            o = await this.revParse(r);
          e = {
            ...e,
            upstream: {
              ...e.upstream,
              commit: o
            }
          };
        }
        this._headBranch = i !== void 0 && e && (await this.getBranchTipsKey(t)) === i ? {
          tipsKey: i,
          branch: e
        } : void 0;
      } else if (e.commit) {
        let i = (await this.getRefs({
          pattern: "refs/tags"
        })).find(r => r.commit === e.commit);
        i && (e = {
          ...e,
          name: i.name,
          type: L.Tag
        });
      }
    } catch {}
    return e;
  }
  async getHEAD() {
    if (!this._isUsingRefTable) try {
      let t = await this.getHEADFS();
      if (t.name === ".invalid") this._isUsingRefTable = !0, this.logger.warn("[Git][getHEAD] Failed to parse HEAD file: Repository is using reftable format.");else return t;
    } catch (t) {
      this.logger.warn(`[Git][getHEAD] Failed to parse HEAD file: ${t.message}`);
    }
    try {
      let t = await this.exec(["symbolic-ref", "--short", "HEAD"]);
      if (!t.stdout) throw new Error("Not in a branch");
      return {
        name: t.stdout.trim(),
        commit: void 0,
        type: L.Head
      };
    } catch {}
    let e = await this.exec(["rev-parse", "HEAD"]);
    if (!e.stdout) throw new Error("Error parsing HEAD");
    return {
      name: void 0,
      commit: e.stdout.trim(),
      type: L.Head
    };
  }
  async getHEADFS() {
    let e = await Ge.promises.readFile(J.join(this.dotGit.path, "HEAD"), "utf8"),
      t = e.match(/^ref: refs\/heads\/(?<name>.*)$/m);
    if (t?.groups?.name) return {
      name: t.groups.name,
      commit: void 0,
      type: L.Head
    };
    let i = e.match(/^(?<commit>[0-9a-f]{40})$/m);
    if (i?.groups?.commit) return {
      name: void 0,
      commit: i.groups.commit,
      type: L.Head
    };
    throw new Error(`Unable to parse HEAD file. HEAD file contents: ${e}.`);
  }
  async findTrackingBranches(e) {
    return (await this.exec(["for-each-ref", "--format", "%(refname:short)%00%(upstream:short)", "refs/heads"])).stdout.trim().split(`
`).map(i => i.trim().split("\0")).filter(([i, r]) => r === e).map(([i]) => ({
      name: i,
      type: L.Head
    }));
  }
  async getRefs(e, t) {
    if (t && t.isCancellationRequested) throw new Re.CancellationError();
    let i = ["for-each-ref"];
    if (e.count && i.push(`--count=${e.count}`), e.sort && e.sort !== "alphabetically" && i.push("--sort", `-${e.sort}`), e.includeCommitDetails) {
      let o = this._git.compareGitVersionTo("1.9.0") !== -1 ? `${Pa}%00%(upstream:track)` : Pa;
      i.push("--format", o);
    } else i.push("--format", Zo);
    if (e.pattern) {
      let o = Array.isArray(e.pattern) ? e.pattern : [e.pattern];
      for (let s of o) i.push(s.startsWith("refs/") ? s : `refs/${s}`);
    }
    e.contains && i.push("--contains", e.contains);
    let r = await this.exec(i, {
      cancellationToken: t
    });
    return Qo(r.stdout);
  }
  async getBranchAndTagRefs(e) {
    if (e && e.isCancellationRequested) throw new Re.CancellationError();
    let [t, i] = await Promise.all([this.exec(["for-each-ref", "--format", "%(refname)%00%(objectname)%00", "refs/heads", "refs/remotes"], {
      cancellationToken: e
    }), this.exec(["for-each-ref", "--format", Zo, "refs/tags"], {
      cancellationToken: e
    })]);
    return [...Qo(t.stdout), ...Qo(i.stdout)];
  }
  async getRemoteRefs(e, t) {
    if (t?.cancellationToken && t?.cancellationToken.isCancellationRequested) throw new Re.CancellationError();
    let i = ["ls-remote"];
    t?.heads && i.push("--heads"), t?.tags && i.push("--tags"), i.push(e);
    let r = await this.exec(i, {
        cancellationToken: t?.cancellationToken
      }),
      o = s => {
        let a;
        return (a = /^([0-9a-f]{40})\trefs\/heads\/([^ ]+)$/.exec(s)) ? {
          name: a[1],
          commit: a[2],
          type: L.Head
        } : (a = /^([0-9a-f]{40})\trefs\/tags\/([^ ]+)$/.exec(s)) ? {
          name: a[2],
          commit: a[1],
          type: L.Tag
        } : null;
      };
    return r.stdout.split(`
`).filter(s => !!s).map(o).filter(s => !!s);
  }
  async getStashes() {
    let e = await this.exec(["stash", "list", `--format=${Gu}`, "-z"]);
    return qu(e.stdout.trim());
  }
  async getWorktrees() {
    return await this.getWorktreesFS();
  }
  async getWorktreesFS() {
    if (!(Re.workspace.getConfiguration("git", Re.Uri.file(this.repositoryRoot)).get("detectWorktrees") === !0)) return this.logger.info("[Git][getWorktreesFS] Worktree detection is disabled, skipping worktree detection"), [];
    try {
      let i = J.join(this.dotGit.commonPath ?? this.dotGit.path, "worktrees"),
        r = await Ge.promises.readdir(i, {
          withFileTypes: !0
        }),
        o = [];
      for (let l of r) if (l.isDirectory()) try {
        let u = J.join(i, l.name),
          d = J.join(u, "HEAD"),
          h = (await Ge.promises.readFile(d, "utf8")).trim(),
          p = J.join(u, "gitdir"),
          y = (await Ge.promises.readFile(p, "utf8")).trim().replace(/[/\\]\.git(?:[/\\].*)?$/, "");
        J.isAbsolute(y) ? y = J.normalize(y) : y = J.normalize(J.join(u, y)), o.push({
          name: l.name,
          path: y,
          ref: h.replace(/^ref: /, "")
        });
      } catch (u) {
        if (/ENOENT/.test(u.message)) continue;
        throw u;
      }
      let s = new Map(),
        a = Array.from(new Set(o.map(l => l.path)));
      return await Promise.all(a.map(async l => {
        try {
          await Ge.promises.access(J.join(l, ".git"), Ge.constants.F_OK), s.set(l, 0);
        } catch {
          s.set(l, 1);
        }
      })), o.sort((l, u) => {
        let d = s.get(l.path) ?? 1,
          h = s.get(u.path) ?? 1,
          p = d - h;
        return p !== 0 ? p : l.name.localeCompare(u.name);
      }), o;
    } catch (i) {
      if (/ENOENT/.test(i.message) || /ENOTDIR/.test(i.message)) return [];
      throw i;
    }
  }
  async getRemotes() {
    let e = [];
    try {
      e.push(...(await this.getRemotesFS())), e.length === 0 && this.logger.info("[Git][getRemotes] No remotes found in the git config file");
    } catch (t) {
      this.logger.warn(`[Git][getRemotes] Error: ${t.message}`), e.push(...(await this.getRemotesGit()));
    }
    for (let t of e) t.isReadOnly = t.pushUrl === void 0 || t.pushUrl === "no_push";
    return e;
  }
  async getRemotesFS() {
    let e = await Ge.promises.readFile(J.join(this.dotGit.commonPath ?? this.dotGit.path, "config"), "utf8");
    return $u(e) ? this.getRemotesGit() : Fu(e);
  }
  async getRemotesGit() {
    let e = await this.exec(["remote", "--verbose"]);
    return Uu(e.stdout);
  }
  async getBranchTipsKey(e) {
    try {
      let t = await this.exec(["for-each-ref", "--format=%(objectname)%00%(upstream)", `refs/heads/${e}`]),
        [i, r = ""] = t.stdout.trim().split(`
`)[0].split("\0");
      if (!i) return;
      let o = r ? (await this.exec(["for-each-ref", "--format=%(objectname)", r])).stdout.trim() : "";
      return [e, i, r, o].join("\0");
    } catch {
      return;
    }
  }
  async getBranch(e) {
    if (e === "HEAD") return this.getHEAD();
    let t = ["for-each-ref"],
      i = !0;
    this._git.compareGitVersionTo("1.9.0") === -1 ? (t.push("--format=%(refname)%00%(upstream:short)%00%(objectname)"), i = !1) : this._git.compareGitVersionTo("2.16.0") === -1 ? t.push("--format=%(refname)%00%(upstream:short)%00%(objectname)%00%(upstream:track)") : t.push("--format=%(refname)%00%(upstream:short)%00%(objectname)%00%(upstream:track)%00%(upstream:remotename)%00%(upstream:remoteref)"), this.git.compareGitVersionTo("2.12") !== -1 && (Ct || _o) && t.push("--ignore-case"), /^refs\/(heads|remotes)\//i.test(e) ? t.push(e) : t.push(`refs/heads/${e}`, `refs/remotes/${e}`);
    let o = (await this.exec(t)).stdout.trim().split(`
`).map(s => {
      let [a, l, u, d, h, p] = s.trim().split("\0");
      if (a.startsWith("refs/heads/")) {
        a = a.substring(11);
        let f = l.indexOf("/"),
          y,
          C,
          S = /\[(?:ahead ([0-9]+))?[,\s]*(?:behind ([0-9]+))?]|\[gone]/.exec(d);
        return S && ([, y, C] = S), {
          type: L.Head,
          name: a,
          upstream: l !== "" && d !== "[gone]" ? {
            name: p ? p.substring(11) : l.substring(f + 1),
            remote: h || l.substring(0, f)
          } : void 0,
          commit: u || void 0,
          ahead: Number(y) || 0,
          behind: Number(C) || 0
        };
      } else if (a.startsWith("refs/remotes/")) {
        a = a.substring(13);
        let f = a.indexOf("/");
        return {
          type: L.RemoteHead,
          name: a.substring(f + 1),
          remote: a.substring(0, f),
          commit: u
        };
      } else return;
    }).filter(s => !!s);
    if (o.length) {
      let [s] = o;
      if (!i && s.upstream) try {
        let a = await this.exec(["rev-list", "--left-right", "--count", `${s.name}...${s.upstream.remote}/${s.upstream.name}`]),
          [l, u] = a.stdout.trim().split("	");
        s.ahead = Number(l) || 0, s.behind = Number(u) || 0;
      } catch {}
      return s;
    }
    return this.logger.warn(`[Git][getBranch] No such branch: ${e}`), Promise.reject(new Error(`No such branch: ${e}.`));
  }
  async getDefaultBranch(e) {
    let t = await this.exec(["symbolic-ref", "--short", `refs/remotes/${e}/HEAD`]);
    if (!t.stdout || t.stderr) throw new Error("No default branch");
    return this.getBranch(t.stdout.trim());
  }
  stripCommitMessageComments(e) {
    return e.replace(/^\s*#.*$\n?/gm, "").trim();
  }
  async getSquashMessage() {
    let e = J.join(this.repositoryRoot, ".git", "SQUASH_MSG");
    try {
      let t = await Ge.promises.readFile(e, "utf8");
      return this.stripCommitMessageComments(t);
    } catch {
      return;
    }
  }
  async getMergeMessage() {
    let e = J.join(this.repositoryRoot, ".git", "MERGE_MSG");
    try {
      let t = await Ge.promises.readFile(e, "utf8");
      return this.stripCommitMessageComments(t);
    } catch {
      return;
    }
  }
  async getCommitTemplate() {
    try {
      let e = await this.exec(["config", "--get", "commit.template"]);
      if (!e.stdout) return "";
      let t = yr.homedir(),
        i = e.stdout.trim().replace(/^~([^\/]*)\//, (o, s) => `${s ? J.join(J.dirname(t), s) : t}/`);
      J.isAbsolute(i) || (i = J.join(this.repositoryRoot, i));
      let r = await Ge.promises.readFile(i, "utf8");
      return this.stripCommitMessageComments(r);
    } catch {
      return "";
    }
  }
  async getInitialCommits() {
    return (await this.exec(["rev-list", "--max-parents=0", "HEAD"])).stdout.split(`
`).filter(t => !!t);
  }
  async getCommit(e) {
    let t = await this.exec(["show", "-s", "--decorate=full", "--shortstat", `--format=${Vo}`, "-z", e, "--"]),
      i = zo(t.stdout);
    return i.length === 0 ? Promise.reject("bad commit format") : i[0];
  }
  async revList(e, t) {
    let i = await this.exec(["rev-list", `${e}..${t}`]);
    return i.stderr ? [] : i.stdout.trim().split(`
`);
  }
  async revParse(e) {
    try {
      return (await Ge.promises.readFile(J.join(this.dotGit.path, e), "utf8")).trim();
    } catch (t) {
      this.logger.warn(`[Git][revParse] Unable to read file: ${t.message}`);
    }
    try {
      let t = await this.exec(["rev-parse", e]);
      return t.stderr ? void 0 : t.stdout.trim();
    } catch {
      return;
    }
  }
  async updateSubmodules(e) {
    let t = ["submodule", "update"];
    for (let i of qt(e.map(r => Le(this.repositoryRoot, r)), vi)) await this.exec([...t, "--", ...i]);
  }
  async getSubmodules() {
    let e = J.join(this.root, ".gitmodules");
    try {
      let t = await Ge.promises.readFile(e, "utf8");
      return Nu(t);
    } catch (t) {
      if (/ENOENT/.test(t.message)) return [];
      throw t;
    }
  }
};