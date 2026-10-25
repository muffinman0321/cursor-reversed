async createStash(e, t, i) {
      let r = [...this.indexGroup.resourceStates.map(s => s.resourceUri.fsPath)],
        o = [...(i ? [] : this.workingTreeGroup.resourceStates.map(s => s.resourceUri.fsPath)), ...(t ? this.untrackedGroup.resourceStates.map(s => s.resourceUri.fsPath) : [])];
      return await this.run(A.Stash, async () => {
        await this.repository.createStash(e, t, i), this.closeDiffEditors(r, o);
      });
    }
    async popStash(e) {
      return await this.run(A.Stash, () => this.repository.popStash(e));
    }
    async dropStash(e) {
      return await this.run(A.Stash, () => this.repository.dropStash(e));
    }
    async applyStash(e) {
      return await this.run(A.Stash, () => this.repository.applyStash(e));
    }
    async showStash(e) {
      return await this.run(A.Stash, () => this.repository.showStash(e));
    }
    async getCommitTemplate() {
      return await this.run(A.GetCommitTemplate, async () => this.repository.getCommitTemplate());
    }
    async ignore(e) {
      return await this.run(A.Ignore, async () => {
        let t = `${this.repository.root}${se.sep}.gitignore`,
          i = e.map(l => Ot(this.repository.root, l.fsPath).replace(/\\|\[/g, u => u === "\\" ? "/" : `\\${u}`)).join(`
`),
          r = (await new Promise(l => nt.exists(t, l))) ? await g.workspace.openTextDocument(t) : await g.workspace.openTextDocument(g.Uri.file(t).with({
            scheme: "untitled"
          }));
        await g.window.showTextDocument(r);
        let o = new g.WorkspaceEdit(),
          s = r.lineAt(r.lineCount - 1),
          a = s.isEmptyOrWhitespace ? `${i}
` : `
${i}
`;
        o.insert(r.uri, s.range.end, a), await g.workspace.applyEdit(o), await r.save();
      });
    }
    async rebaseAbort() {
      await this.run(A.RebaseAbort, async () => await this.repository.rebaseAbort());
    }
    checkIgnore(e) {
      return this.run(A.CheckIgnore, () => this.doCheckIgnore(e));
    }
    async doCheckIgnore(e) {
      let t = e.filter(i => me(this.root, i)).filter(i => !this.isUnsupportedCheckIgnorePath(i));
      if (t.length === 0) return new Set();
      try {
        return await this.executeCheckIgnore(t);
      } catch (i) {
        let r = await this.tryRecoverCheckIgnoreWithoutStderr(t, i);
        if (r !== void 0) return r;
        if (!(i instanceof Me) || i.gitErrorCode !== T.IsInSubmodule && i.gitErrorCode !== T.IsBeyondSymbolicLink) throw i;
        let o = await this.getUnsupportedCheckIgnorePath(i);
        if (!o || t.length === 1) return o && this.markUnsupportedCheckIgnorePath(o), new Set(this.parseIgnoreCheck(i.stdout ?? ""));
        this.markUnsupportedCheckIgnorePath(o);
        let s = t.filter(a => !this.isUnsupportedCheckIgnorePath(a));
        return s.length >= t.length ? new Set(this.parseIgnoreCheck(i.stdout ?? "")) : await this.doCheckIgnore(s);
      }
    }
    async tryRecoverCheckIgnoreWithoutStderr(e, t) {
      if (!(t instanceof Me) || t.gitErrorCode || t.exitCode !== 128 || e.length <= 1 || (t.stderr ?? "").trim().length > 0) return;
      let r = new Set(this.parseIgnoreCheck(t.stdout ?? "")),
        o = !1;
      for (let s of e) if (!this.isUnsupportedCheckIgnorePath(s)) try {
        let a = await this.executeCheckIgnore([s]);
        for (let l of a) r.add(l);
        o = !0;
      } catch (a) {
        if (!(a instanceof Me)) throw a;
        if (a.gitErrorCode === T.IsInSubmodule || a.gitErrorCode === T.IsBeyondSymbolicLink) {
          let l = (await this.getUnsupportedCheckIgnorePath(a)) ?? {
            path: s,
            includeSelf: !0
          };
          this.markUnsupportedCheckIgnorePath(l);
          continue;
        }
        if (a.exitCode === 128 && !a.gitErrorCode && (a.stderr ?? "").trim().length === 0) {
          this.markUnsupportedCheckIgnorePath({
            path: s,
            includeSelf: !0
          });
          continue;
        }
        throw a;
      }
      return o ? r : void 0;
    }
    executeCheckIgnore(e) {
      return new Promise((t, i) => {
        let r = this.repository.stream(["check-ignore", "-v", "-z", "--stdin"], {
          stdio: [null, null, null]
        });
        r.stdin.end(e.join("\0"), "utf8");
        let o = u => {
            u === 1 ? t(new Set()) : u === 0 ? t(new Set(this.parseIgnoreCheck(s))) : / is in submodule /.test(l) ? i(new Me({
              stdout: s,
              stderr: l,
              exitCode: u,
              gitErrorCode: T.IsInSubmodule
            })) : /is beyond a symbolic link/.test(l) ? i(new Me({
              stdout: s,
              stderr: l,
              exitCode: u,
              gitErrorCode: T.IsBeyondSymbolicLink
            })) : i(new Me({
              stdout: s,
              stderr: l,
              exitCode: u
            }));
          },
          s = "",
          a = u => {
            s += u;
          };
        r.stdout.setEncoding("utf8"), r.stdout.on("data", a);
        let l = "";
        r.stderr.setEncoding("utf8"), r.stderr.on("data", u => l += u), r.on("error", i), r.on("exit", o);
      });
    }
    async getUnsupportedCheckIgnorePath(e) {
      let t = e.stderr ?? "",
        i = this.parseUnsupportedCheckIgnorePath(t);
      if (!i) return;
      let r = se.normalize(se.isAbsolute(i) ? i : se.join(this.root, i)),
        o = this.getContainingUnsupportedSubmodulePath(r);
      if (o) return {
        path: o,
        includeSelf: z(o, r)
      };
      let s = await this.getContainingUnsupportedSymlinkPath(r);
      return s ? {
        path: s,
        includeSelf: z(s, r)
      } : {
        path: r,
        includeSelf: !0
      };
    }
    parseUnsupportedCheckIgnorePath(e) {
      let t = [/Path '(.+)' is in submodule/i, /pathspec '(.+)' is beyond a symbolic link/i, /(?:pathspec|Path) '(.+)'/i];
      for (let i of e.split(/\r?\n/)) for (let r of t) {
        let o = r.exec(i);
        if (o?.[1]) return o[1];
      }
    }
    isUnsupportedCheckIgnorePath(e) {
      for (let [t, i] of this.unsupportedCheckIgnorePaths) if (i ? me(t, e) : !z(t, e) && me(t, e)) return !0;
      return !1;
    }
    markUnsupportedCheckIgnorePath(e) {
      let t = this.unsupportedCheckIgnorePaths.get(e.path) ?? !1;
      this.unsupportedCheckIgnorePaths.set(e.path, t || e.includeSelf);
    }
    getContainingUnsupportedSubmodulePath(e) {
      for (let t of this.submodules) {
        let i = se.join(this.root, t.path);
        if (me(i, e)) return i;
      }
    }
    async getContainingUnsupportedSymlinkPath(e) {
      let t = se.relative(this.root, e);
      if (t === "" || t.startsWith(`..${se.sep}`) || t === "..") return;
      let i = this.root;
      for (let r of t.split(se.sep).slice(0, -1)) if (i = se.join(i, r), (await new Promise(s => {
        nt.lstat(i, (a, l) => s(a ? void 0 : l));
      }))?.isSymbolicLink()) return i;
    }
    parseIgnoreCheck(e) {
      let t = [],
        i = e.split("\0");
      for (let r = 0; r < i.length; r += 4) {
        let o = i[r + 2],
          s = i[r + 3];
        o && !o.startsWith("!") && t.push(s);
      }
      return t;
    }
    async _push(e, t, i = !1, r = !1, o, s = !1) {
      try {
        await this.repository.push(e, t, i, r, o, s), ai.scm.gitPushWasRun(this.root);
      } catch (a) {
        if (!e || !t) throw a;
        let l = new Ee(this),
          u = l.state.remotes.find(d => d.name === e);
        if (!u) throw a;
        for (let d of this.pushErrorHandlerRegistry.getPushErrorHandlers()) if (await d.handlePushError(l, u, t, a)) return;
        throw a;
      }
    }
    async run(e, t = () => Promise.resolve(null), i = () => {}) {
      if (this.state !== 0) throw new Error("Repository not initialized");
      let r = null;
      this._operations.start(e), this._onRunOperation.fire(e.kind);
      try {
        let o = await Cr(ll(e.kind), () => this.retryRun(e, t));
        return e.readOnly || (await Cr("block", () => this.updateModelState(this.optimisticUpdateEnabled() ? i() : void 0))), o;
      } catch (o) {
        throw r = o, o.gitErrorCode === T.NotAGitRepository && (this.state = 1), e.readOnly || (await Cr("block", () => this.updateModelState())), o;
      } finally {
        this._operations.end(e), this._onDidRunOperation.fire({
          operation: e,
          error: r
        });
      }
    }
    async retryRun(e, t = () => Promise.resolve(null)) {
      let i = 0;
      for (;;) try {
        return i++, await t();
      } catch (r) {
        if (i <= 10 && (r.gitErrorCode === T.RepositoryIsLocked || e.retry && (r.gitErrorCode === T.CantLockRef || r.gitErrorCode === T.CantRebaseMultipleBranches))) await hl(Math.pow(i, 2) * 50);else throw r;
      }
    }
    static {
      this.KnownHugeFolderNames = ["node_modules"];
    }
    async findKnownHugeFolderPathsToIgnore() {
      let e = [];
      for (let i of ke.KnownHugeFolderNames) {
        let r = se.join(this.repository.root, i);
        (await new Promise(o => nt.exists(r, o))) && e.push(r);
      }
      let t = await this.checkIgnore(e);
      return e.filter(i => !t.has(i));
    }
    async updateModelState(e) {
      this.updateModelStateCancellationTokenSource?.cancel(), this.updateModelStateCancellationTokenSource = new g.CancellationTokenSource(), await this._updateModelState(e, this.updateModelStateCancellationTokenSource.token);
    }
    async _updateModelState(e, t) {
      try {
        let i = !1,
          r = this.indexGroup.resourceStates,
          o = this.mergeGroup.resourceStates,
          s = this.untrackedGroup.resourceStates,
          a = this.workingTreeGroup.resourceStates;
        e && this._updateResourceGroupsState(e);
        let [l, u, d, h, p, f, y, C] = await Promise.all([this.repository.getHEADRef(), this.repository.getRemotes(), this.repository.getSubmodules(), this.repository.getWorktrees(), this.getRebaseCommit(), this.isMergeInProgress(), this.isCherryPickInProgress(), this.getInputTemplate()]);
        (this.HEAD?.name !== l?.name || this.HEAD?.commit !== l?.commit || this.HEAD?.ahead !== l?.ahead || this.HEAD?.upstream !== l?.upstream) && (this.unpublishedCommits = void 0);
        try {
          JSON.stringify(l) !== JSON.stringify(this._HEAD) && (i = !0);
        } catch {}
        let S = this._HEAD;
        this._HEAD = l, S !== void 0 && S.name !== l?.name && ai.scm.gitHeadChanged(this.root);
        try {
          JSON.stringify(u) !== JSON.stringify(this._remotes) && (i = !0);
        } catch {}
        this._remotes = u ?? [];
        try {
          d.length !== this._submodules.length && (i = !0);
        } catch {}
        this._submodules = d, this._worktrees = h;
        try {
          JSON.stringify(p) !== JSON.stringify(this.rebaseCommit) && (i = !0);
        } catch {}
        this.rebaseCommit = p;
        try {
          f !== this.mergeInProgress && (i = !0);
        } catch {}
        this.mergeInProgress = f;
        try {
          C !== this._sourceControl.commitTemplate && (i = !0);
        } catch {}
        this.cherryPickInProgress = y, this._sourceControl.commitTemplate = C;
        let [k, G] = await Promise.all([this.getStatus(t), this.run(A.GetRefs, () => this.repository.getBranchAndTagRefs(t))]);
        this._refs = G, this._updateResourceGroupsState(k);
        try {
          Gr(this.indexGroup.resourceStates, r) || (i = !0), Gr(this.mergeGroup.resourceStates, o) || (i = !0), Gr(this.untrackedGroup.resourceStates, s) || (i = !0), Gr(this.workingTreeGroup.resourceStates, a) || (i = !0);
        } catch {}
        this._onDidChangeStatus.fire(), i && this._onDidActuallyChangeStatus.fire();
      } catch (i) {
        if (i instanceof g.CancellationError) return;
        throw i;
      }
    }
    _updateResourceGroupsState(e) {
      e.indexGroup && (this.indexGroup.resourceStates = e.indexGroup), e.mergeGroup && (this.mergeGroup.resourceStates = e.mergeGroup), e.untrackedGroup && (this.untrackedGroup.resourceStates = e.untrackedGroup), e.workingTreeGroup && (this.workingTreeGroup.resourceStates = e.workingTreeGroup), this._isWorktreeMigrating && e.mergeGroup && e.mergeGroup.length === 0 && (this._isWorktreeMigrating = !1), this.setCountBadge();
    }
    async getStatus(e) {
      if (e && e.isCancellationRequested) throw new g.CancellationError();
      let t = g.workspace.getConfiguration("git", g.Uri.file(this.repository.root)),
        i = t.get("untrackedChanges"),
        r = t.get("ignoreSubmodules"),
        o = t.get("statusLimit", 1e4),
        s = t.get("similarityThreshold", 50),
        a = new Date().getTime(),
        {
          status: l,
          statusLength: u,
          didHitLimit: d
        } = await this.repository.getStatus({
          limit: o,
          ignoreSubmodules: r,
          similarityThreshold: s,
          untrackedChanges: i,
          cancellationToken: e
        }),
        h = new Date().getTime() - a;
      this.isRepositoryHuge = d ? {
        limit: o
      } : !1, d && this.telemetryReporter.sendTelemetryEvent("statusLimit", {
        ignoreSubmodules: String(r)
      }, {
        limit: o,
        statusLength: u,
        totalTime: h
      }), h > 5e3 && this.telemetryReporter.sendTelemetryEvent("statusSlow", {
        ignoreSubmodules: String(r),
        didHitLimit: String(d),
        didWarnAboutLimit: String(this.didWarnAboutLimit)
      }, {
        statusLength: u,
        totalTime: h
      }), this._sourceControl.inputBox.validateInput = this._sourceControl.inputBox.validateInput;
      let p = g.workspace.getConfiguration("git"),
        f = p.get("ignoreLimitWarning") === !0,
        y = !p.get("decorations.enabled", !0);
      if (d && !f && !this.didWarnAboutLimit) {
        let I = await this.findKnownHugeFolderPathsToIgnore(),
          x = g.l10n.t('The git repository at "{0}" has too many active changes, only a subset of Git features will be enabled.', this.repository.root),
          M = {
            title: g.l10n.t("Don't Show Again")
          };
        if (I.length > 0) {
          let H = I[0],
            W = se.basename(H),
            _ = g.l10n.t('Would you like to add "{0}" to .gitignore?', W),
            $ = {
              title: g.l10n.t("Yes")
            },
            q = {
              title: g.l10n.t("No")
            };
          g.window.showWarningMessage(`${x} ${_}`, $, q, M).then(E => {
            E === $ ? this.ignore([g.Uri.file(H)]) : (E === M && p.update("ignoreLimitWarning", !0, !1), this.didWarnAboutLimit = !0);
          });
        } else {
          let H = {
            title: g.l10n.t("OK")
          };
          g.window.showWarningMessage(x, H, M).then(W => {
            W === M && p.update("ignoreLimitWarning", !0, !1), this.didWarnAboutLimit = !0;
          });
        }
      }
      let C = [],
        S = [],
        k = [],
        G = [];
      return l.forEach(I => {
        let x = g.Uri.file(se.join(this.repository.root, I.path)),
          M = I.rename ? g.Uri.file(se.join(this.repository.root, I.rename)) : void 0;
        switch (I.x + I.y) {
          case "??":
            switch (i) {
              case "mixed":
                return G.push(new Q(this.resourceCommandResolver, 2, x, m.UNTRACKED, y, void 0, this.kind));
              case "separate":
                return k.push(new Q(this.resourceCommandResolver, 3, x, m.UNTRACKED, y));
              default:
                return;
            }
          case "!!":
            switch (i) {
              case "mixed":
                return G.push(new Q(this.resourceCommandResolver, 2, x, m.IGNORED, y, void 0, this.kind));
              case "separate":
                return k.push(new Q(this.resourceCommandResolver, 3, x, m.IGNORED, y));
              default:
                return;
            }
          case "DD":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.BOTH_DELETED, y));
          case "AU":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.ADDED_BY_US, y));
          case "UD":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.DELETED_BY_THEM, y));
          case "UA":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.ADDED_BY_THEM, y));
          case "DU":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.DELETED_BY_US, y));
          case "AA":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.BOTH_ADDED, y));
          case "UU":
            return S.push(new Q(this.resourceCommandResolver, 0, x, m.BOTH_MODIFIED, y));
        }
        switch (I.x) {
          case "M":
            C.push(new Q(this.resourceCommandResolver, 1, x, m.INDEX_MODIFIED, y, void 0, this.kind));
            break;
          case "A":
            C.push(new Q(this.resourceCommandResolver, 1, x, m.INDEX_ADDED, y, void 0, this.kind));
            break;
          case "D":
            C.push(new Q(this.resourceCommandResolver, 1, x, m.INDEX_DELETED, y, void 0, this.kind));
            break;
          case "R":
            C.push(new Q(this.resourceCommandResolver, 1, x, m.INDEX_RENAMED, y, M, this.kind));
            break;
          case "C":
            C.push(new Q(this.resourceCommandResolver, 1, x, m.INDEX_COPIED, y, M, this.kind));
            break;
        }
        switch (I.y) {
          case "M":
            G.push(new Q(this.resourceCommandResolver, 2, x, m.MODIFIED, y, M, this.kind));
            break;
          case "D":
            G.push(new Q(this.resourceCommandResolver, 2, x, m.DELETED, y, M, this.kind));
            break;
          case "A":
            G.push(new Q(this.resourceCommandResolver, 2, x, m.INTENT_TO_ADD, y, M, this.kind));
            break;
          case "R":
            G.push(new Q(this.resourceCommandResolver, 2, x, m.INTENT_TO_RENAME, y, M, this.kind));
            break;
          case "T":
            G.push(new Q(this.resourceCommandResolver, 2, x, m.TYPE_CHANGED, y, M, this.kind));
            break;
        }
      }), {
        indexGroup: C,
        mergeGroup: S,
        untrackedGroup: k,
        workingTreeGroup: G
      };
    }
    setCountBadge() {
      let e = g.workspace.getConfiguration("git", g.Uri.file(this.repository.root)),
        t = e.get("countBadge"),
        i = e.get("untrackedChanges"),
        r = this.mergeGroup.resourceStates.length + this.indexGroup.resourceStates.length + this.workingTreeGroup.resourceStates.length;
      switch (t) {
        case "off":
          r = 0;
          break;
        case "tracked":
          i === "mixed" && (r -= this.workingTreeGroup.resourceStates.filter(o => o.type === m.UNTRACKED || o.type === m.IGNORED).length);
          break;
        case "all":
          i === "separate" && (r += this.untrackedGroup.resourceStates.length);
          break;
      }
      this._sourceControl.count = r;
    }
    async getRebaseCommit() {
      let e = se.join(this.repository.root, ".git", "REBASE_HEAD"),
        t = se.join(this.repository.root, ".git", "rebase-apply"),
        i = se.join(this.repository.root, ".git", "rebase-merge");
      try {
        let [r, o, s] = await Promise.all([new Promise(a => nt.exists(t, a)), new Promise(a => nt.exists(i, a)), new Promise((a, l) => nt.readFile(e, "utf8", (u, d) => u ? l(u) : a(d)))]);
        return !r && !o ? void 0 : await this.getCommit(s.trim());
      } catch {
        return;
      }
    }
    isMergeInProgress() {
      let e = se.join(this.repository.root, ".git", "MERGE_HEAD");
      return new Promise(t => nt.exists(e, t));
    }
    isCherryPickInProgress() {
      let e = se.join(this.repository.root, ".git", "CHERRY_PICK_HEAD");
      return new Promise(t => nt.exists(e, t));
    }
    async maybeAutoStash(e) {
      if (!(g.workspace.getConfiguration("git", g.Uri.file(this.root)).get("autoStash") && this.repository.git.compareGitVersionTo("2.27.0") < 0 && (this.indexGroup.resourceStates.length > 0 || this.workingTreeGroup.resourceStates.some(r => r.type !== m.UNTRACKED && r.type !== m.IGNORED)))) return await e();
      await this.repository.createStash(void 0, !0);
      try {
        return await e();
      } finally {
        await this.repository.popStash();
      }
    }
    onFileChange(e) {
      let t = me(this.dotGit.path, e.fsPath) || this.dotGit.commonPath !== void 0 && me(this.dotGit.commonPath, e.fsPath),
        i = !t && se.basename(e.fsPath) === ".gitignore";
      if (t) this.unsupportedCheckIgnorePaths.clear(), this.clearStatusIgnorePathCache();else {
        for (let s of Array.from(this.unsupportedCheckIgnorePaths.keys())) (me(e.fsPath, s) || me(s, e.fsPath)) && this.unsupportedCheckIgnorePaths.delete(s);
        i && this.clearStatusIgnorePathCache();
      }
      if (!g.workspace.getConfiguration("git").get("autorefresh")) {
        this.logger.trace("[Repository][onFileChange] Skip running git status because autorefresh setting is disabled.");
        return;
      }
      if (this.isRepositoryHuge) {
        this.logger.trace("[Repository][onFileChange] Skip running git status because repository is huge.");
        return;
      }
      if (!this.operations.isIdle()) {
        this.logger.trace("[Repository][onFileChange] Skip running git status because an operation is running.");
        return;
      }
      if (!t && !i) {
        this.eventuallyRunStatusUnlessPathIgnored(e.fsPath);
        return;
      }
      this.eventuallyUpdateWhenIdleAndWait();
    }
    eventuallyRunStatusUnlessPathIgnored(e) {
      let t = this.statusIgnorePathVerdicts.get(e) ?? (this.isUnderKnownIgnoredDir(e) ? !0 : void 0);
      if (t !== !0) {
        if (t === !1) {
          this.eventuallyUpdateWhenIdleAndWait();
          return;
        }
        if (this.pendingStatusIgnorePaths.size >= ke.MaxPendingStatusIgnorePaths) {
          this.pendingStatusIgnorePaths.clear(), this.eventuallyUpdateWhenIdleAndWait();
          return;
        }
        this.pendingStatusIgnorePaths.add(e), this.eventuallyClassifyPendingStatusIgnorePaths();
      }
    }
    eventuallyClassifyPendingStatusIgnorePaths() {
      this.classifyPendingStatusIgnorePaths();
    }
    async classifyPendingStatusIgnorePaths() {
      let e = Array.from(this.pendingStatusIgnorePaths);
      if (this.pendingStatusIgnorePaths = new Set(), e.length === 0) return;
      let t = new Set();
      for (let s of e) {
        let a = se.dirname(s);
        !z(a, this.root) && me(this.root, a) && !this.statusIgnorePathVerdicts.has(a) && !this.isUnderKnownIgnoredDir(a) && t.add(a);
      }
      let i = this.statusIgnoreCacheGeneration,
        r;
      try {
        r = await this.doCheckIgnore([...e, ...t]);
      } catch (s) {
        this.logger.warn(`[Repository][classifyPendingStatusIgnorePaths] git check-ignore failed, scheduling git status: ${s}`), this.eventuallyUpdateWhenIdleAndWait();
        return;
      }
      if (this.state === 1) return;
      if (i !== this.statusIgnoreCacheGeneration) {
        this.eventuallyUpdateWhenIdleAndWait();
        return;
      }
      for (let s of t) r.has(s) && this.ignoredStatusDirs.size < ke.MaxIgnoredStatusDirs && this.ignoredStatusDirs.add(s);
      this.statusIgnorePathVerdicts.size + e.length > ke.MaxStatusIgnorePathVerdicts && this.statusIgnorePathVerdicts.clear();
      let o = !1;
      for (let s of e) {
        let a = r.has(s) || this.isUnderKnownIgnoredDir(s);
        this.statusIgnorePathVerdicts.set(s, a), a || (o = !0);
      }
      o ? this.eventuallyUpdateWhenIdleAndWait() : this.logger.trace(`[Repository][onFileChange] Skip running git status because all ${e.length} changed path(s) are gitignored.`);
    }
    isUnderKnownIgnoredDir(e) {
      for (let t of this.ignoredStatusDirs) if (me(t, e)) return !0;
      return !1;
    }
    clearStatusIgnorePathCache() {
      this.statusIgnoreCacheGeneration++, this.statusIgnorePathVerdicts.clear(), this.ignoredStatusDirs.clear();
    }
    eventuallyUpdateWhenIdleAndWait() {
      this.updateWhenIdleAndWait();
    }
    async updateWhenIdleAndWait() {
      await this.whenIdleAndFocused(), await this.status(), await hl(5e3);
    }
    async whenIdleAndFocused() {
      for (;;) {
        if (!this.operations.isIdle()) {
          await qe(this.onDidRunOperation);
          continue;
        }
        if (!g.window.state.focused) {
          let e = V(g.window.onDidChangeWindowState, t => t.focused);
          await qe(e);
          continue;
        }
        return;
      }
    }
    get headLabel() {
      let e = this.HEAD;
      return e ? (e.name || (e.commit || "").substr(0, 8)) + (this.workingTreeGroup.resourceStates.length + this.untrackedGroup.resourceStates.length > 0 ? "*" : "") + (this.indexGroup.resourceStates.length > 0 ? "+" : "") + (this.mergeInProgress || this.rebaseCommit ? "!" : "") : "";
    }
    get syncLabel() {
      if (!this.HEAD || !this.HEAD.name || !this.HEAD.commit || !this.HEAD.upstream || !(this.HEAD.ahead || this.HEAD.behind)) return "";
      let e = this.HEAD && this.HEAD.remote || this.HEAD.upstream.remote,
        t = this.remotes.find(i => i.name === e);
      return t && t.isReadOnly ? `${this.HEAD.behind}\u2193` : `${this.HEAD.behind}\u2193 ${this.HEAD.ahead}\u2191`;
    }
    get syncTooltip() {
      if (!this.HEAD || !this.HEAD.name || !this.HEAD.commit || !this.HEAD.upstream || !(this.HEAD.ahead || this.HEAD.behind)) return g.l10n.t("Synchronize Changes");
      let e = this.HEAD && this.HEAD.remote || this.HEAD.upstream.remote,
        t = this.remotes.find(i => i.name === e);
      return t && t.isReadOnly || !this.HEAD.ahead ? g.l10n.t("Pull {0} commits from {1}/{2}", this.HEAD.behind, this.HEAD.upstream.remote, this.HEAD.upstream.name) : this.HEAD.behind ? g.l10n.t("Pull {0} and push {1} commits between {2}/{3}", this.HEAD.behind, this.HEAD.ahead, this.HEAD.upstream.remote, this.HEAD.upstream.name) : g.l10n.t("Push {0} commits to {1}/{2}", this.HEAD.ahead, this.HEAD.upstream.remote, this.HEAD.upstream.name);
    }
    updateInputBoxPlaceholder() {
      let e = this.headShortName;
      e ? this._sourceControl.inputBox.placeholder = g.l10n.t('Message ({0} to commit on "{1}")', "{0}", e) : this._sourceControl.inputBox.placeholder = g.l10n.t("Message ({0} to commit)");
    }
    updateBranchProtectionMatchers(e) {
      this.branchProtection.clear();
      for (let t of this.branchProtectionProviderRegistry.getBranchProtectionProviders(e)) for (let {
        remote: i,
        rules: r
      } of t.provideBranchProtection()) {
        let o = [];
        for (let s of r) {
          let a = s.include && s.include.length !== 0 ? (0, Pn.default)(s.include) : void 0,
            l = s.exclude && s.exclude.length !== 0 ? (0, Pn.default)(s.exclude) : void 0;
          (a || l) && o.push({
            include: a,
            exclude: l
          });
        }
        o.length !== 0 && this.branchProtection.set(i, o);
      }
      this._onDidChangeBranchProtection.fire();
    }
    optimisticUpdateEnabled() {
      return g.workspace.getConfiguration("git", g.Uri.file(this.root)).get("optimisticUpdate") === !0;
    }
    async handleTagConflict(e, t) {
      if (e = e ?? this.HEAD?.upstream?.remote, !e) throw new Error("Unable to resolve tag conflict due to missing remote.");
      let i = [];
      for (let s of t.matchAll(/^ ! \[rejected\]\s+([^\s]+)\s+->\s+([^\s]+)\s+\(would clobber existing tag\)$/gm)) s.length === 3 && i.push(s[1]);
      if (i.length === 0) throw new Error(`Unable to extract tag names from error message: ${t}`);
      let r = g.workspace.getConfiguration("git", g.Uri.file(this.repository.root));
      if (!(r.get("replaceTagsWhenPull", !1) === !0)) {
        let s = g.l10n.t("Replace Local Tag(s)"),
          a = g.l10n.t("Always Replace Local Tag(s)"),
          l = g.l10n.t("Unable to pull from remote repository due to conflicting tag(s): {0}. Would you like to resolve the conflict by replacing the local tag(s)?", i.join(", ")),
          u = await g.window.showErrorMessage(l, {
            modal: !0
          }, s, a);
        if (u !== s && u !== a) return !1;
        u === a && (await r.update("replaceTagsWhenPull", !0, !0));
      }
      return !0;
    }
    isBranchProtected(e = this.HEAD) {
      if (e?.name) {
        let t = this.branchProtection.get("");
        if (t?.length === 1 && t[0].include && t[0].include(e.name)) return !0;
        if (e.upstream?.remote) {
          let i = this.branchProtection.get(e.upstream.remote);
          if (i && i?.length !== 0) return i.some(r => {
            let o = r.include ? r.include(e.name) : !0,
              s = r.exclude ? r.exclude(e.name) : !1;
            return o && !s;
          });
        }
      }
      return !1;
    }
    async getUnpublishedCommits() {
      if (this.unpublishedCommits) return this.unpublishedCommits;
      if (!this.HEAD?.name) return this.unpublishedCommits = new Set(), this.unpublishedCommits;
      if (this.HEAD.upstream) {
        if (this.HEAD.ahead === 0) this.unpublishedCommits = new Set();else {
          let e = `${this.HEAD.upstream.remote}/${this.HEAD.upstream.name}`,
            t = this.HEAD.name,
            i = await this.repository.revList(e, t);
          this.unpublishedCommits = new Set(i);
        }
      } else if (this.historyProvider.currentHistoryItemBaseRef) {
        let e = this.historyProvider.currentHistoryItemBaseRef.id,
          t = this.HEAD.name,
          i = await this.repository.revList(e, t);
        this.unpublishedCommits = new Set(i);
      } else this.unpublishedCommits = new Set();
      return this.unpublishedCommits;
    }
    dispose() {
      this.disposables = j(this.disposables);
    }