async _push(e, t) {
    let i = e.remotes;
    if (i.length === 0) {
      if (t.silent) return;
      let s = c.l10n.t("Add Remote");
      (await c.window.showWarningMessage(c.l10n.t("Your repository has no remotes configured to push to."), s)) === s && (await this.addRemote(e));
      return;
    }
    let r = c.workspace.getConfiguration("git", c.Uri.file(e.root)),
      o;
    if (t.forcePush) {
      if (!r.get("allowForcePush")) {
        await c.window.showErrorMessage(c.l10n.t('Force push is not allowed, please enable it with the "git.allowForcePush" setting.'));
        return;
      }
      let s = r.get("useForcePushWithLease") === !0,
        a = r.get("useForcePushIfIncludes") === !0;
      if (o = s ? a ? rt.ForceWithLeaseIfIncludes : rt.ForceWithLease : rt.Force, r.get("confirmForcePush")) {
        let l = c.l10n.t(`You are about to force push your changes, this can be destructive and could inadvertently overwrite changes made by others.

Are you sure to continue?`),
          u = c.l10n.t("OK"),
          d = c.l10n.t("OK, Don't Ask Again"),
          h = await c.window.showWarningMessage(l, {
            modal: !0
          }, u, d);
        if (h === d) r.update("confirmForcePush", !1, !0);else if (h !== u) return;
      }
    }
    if (t.pushType === 2) {
      await e.pushFollowTags(void 0, o);
      return;
    }
    if (t.pushType === 3 && (await e.pushTags(void 0, o)), !e.HEAD || !e.HEAD.name) {
      t.silent || c.window.showWarningMessage(c.l10n.t("Please check out a branch to push to a remote."));
      return;
    }
    if (t.pushType === 0) try {
      await e.push(e.HEAD, o);
    } catch (s) {
      if (s.gitErrorCode !== T.NoUpstreamBranch) throw s;
      if (t.silent) return;
      if (this.globalState.get("confirmBranchPublish", !0)) {
        let a = e.HEAD.name,
          l = c.l10n.t('The branch "{0}" has no remote branch. Would you like to publish this branch?', a),
          u = c.l10n.t("OK"),
          d = c.l10n.t("OK, Don't Ask Again"),
          h = await c.window.showWarningMessage(l, {
            modal: !0
          }, u, d);
        (h === u || h === d) && (h === d && this.globalState.update("confirmBranchPublish", !1), await this.publish(e));
      } else await this.publish(e);
    } else {
      let s = e.HEAD.name;
      if (t.pushTo?.remote) await e.pushTo(t.pushTo.remote, t.pushTo.refspec || s, t.pushTo.setUpstream, o);else {
        let a = new qr(this),
          l = [...i.filter(h => h.pushUrl !== void 0).map(h => ({
            label: h.name,
            description: h.pushUrl
          })), a],
          u = c.l10n.t('Pick a remote to publish the branch "{0}" to:', s),
          d = await c.window.showQuickPick(l, {
            placeHolder: u
          });
        if (!d) return;
        if (d === a) {
          let h = await this.addRemote(e);
          h && (await e.pushTo(h, s, void 0, o));
        } else await e.pushTo(d.label, s, void 0, o);
      }
    }
  }
  async push(e) {
    await this._push(e, {
      pushType: 0
    });
  }
  async pushForce(e) {
    await this._push(e, {
      pushType: 0,
      forcePush: !0
    });
  }
  async pushFollowTags(e) {
    await this._push(e, {
      pushType: 2
    });
  }
  async pushFollowTagsForce(e) {
    await this._push(e, {
      pushType: 2,
      forcePush: !0
    });
  }
  async pushRef(e) {
    e && (await this._push(e, {
      pushType: 0
    }));
  }
  async cherryPick(e) {
    let t = await c.window.showInputBox({
      placeHolder: c.l10n.t("Commit Hash"),
      prompt: c.l10n.t("Please provide the commit hash"),
      ignoreFocusOut: !0
    });
    t && (await e.cherryPick(t));
  }
  async cherryPick2(e, t) {
    t && (await e.cherryPick(t.id));
  }
  async cherryPickAbort(e) {
    await e.cherryPickAbort();
  }
  async pushTo(e, t, i, r) {
    await this._push(e, {
      pushType: 1,
      pushTo: {
        remote: t,
        refspec: i,
        setUpstream: r
      }
    });
  }
  async pushToForce(e, t, i, r) {
    await this._push(e, {
      pushType: 1,
      pushTo: {
        remote: t,
        refspec: i,
        setUpstream: r
      },
      forcePush: !0
    });
  }
  async pushTags(e) {
    await this._push(e, {
      pushType: 3
    });
  }
  async addRemote(e) {
    let t = await Un({
      providerLabel: o => c.l10n.t("Add remote from {0}", o.name),
      urlLabel: c.l10n.t("Add remote from URL")
    });
    if (!t) return;
    let i = await c.window.showInputBox({
        placeHolder: c.l10n.t("Remote name"),
        prompt: c.l10n.t("Please provide a remote name"),
        ignoreFocusOut: !0,
        validateInput: o => {
          if (xl(o)) {
            if (e.remotes.find(s => s.name === o)) return c.l10n.t('Remote "{0}" already exists.', o);
          } else return c.l10n.t("Remote name format invalid");
          return null;
        }
      }),
      r = xl(i || "");
    if (r) return await e.addRemote(r, t.trim()), await e.fetch({
      remote: r
    }), r;
  }
  async removeRemote(e) {
    if (e.remotes.length === 0) {
      c.window.showErrorMessage(c.l10n.t("Your repository has no remotes."));
      return;
    }
    let i = e.remotes.map(s => new Gi(e, s)),
      r = c.l10n.t("Pick a remote to remove"),
      o = await c.window.showQuickPick(i, {
        placeHolder: r
      });
    o && (await e.removeRemote(o.remoteName));
  }
  async _sync(e, t) {
    let i = e.HEAD;
    if (i) {
      if (!i.upstream) {
        this._push(e, {
          pushType: 0
        });
        return;
      }
    } else return;
    let r = i.remote || i.upstream.remote,
      o = e.remotes.find(u => u.name === r),
      s = o && o.isReadOnly,
      a = c.workspace.getConfiguration("git");
    if (!s && a.get("confirmSync") === !0) {
      let u = c.l10n.t('This action will pull and push commits from and to "{0}/{1}".', i.upstream.remote, i.upstream.name),
        d = c.l10n.t("OK"),
        h = c.l10n.t("OK, Don't Show Again"),
        p = await c.window.showWarningMessage(u, {
          modal: !0
        }, d, h);
      if (p === h) await a.update("confirmSync", !1, !0);else if (p !== d) return;
    }
    await e.sync(i, t);
  }
  async sync(e) {
    let i = c.workspace.getConfiguration("git", c.Uri.file(e.root)).get("rebaseWhenSync", !1) === !0;
    try {
      await this._sync(e, i);
    } catch (r) {
      if (/Cancelled/i.test(r && (r.message || r.stderr || ""))) return;
      throw r;
    }
  }
  async syncAll() {
    await Promise.all(this.model.repositories.map(async e => {
      let i = c.workspace.getConfiguration("git", c.Uri.file(e.root)).get("rebaseWhenSync", !1) === !0,
        r = e.HEAD;
      !r || !r.upstream || (await e.sync(r, i));
    }));
  }
  async syncRebase(e) {
    try {
      await this._sync(e, !0);
    } catch (t) {
      if (/Cancelled/i.test(t && (t.message || t.stderr || ""))) return;
      throw t;
    }
  }
  async publish(e) {
    let t = e.HEAD && e.HEAD.name || "",
      i = e.remotes;
    if (i.length === 0) {
      let l = this.model.getRemoteSourcePublishers();
      if (l.length === 0) {
        c.window.showWarningMessage(c.l10n.t("Your repository has no remotes configured to publish to."));
        return;
      }
      let u;
      if (l.length === 1) u = l[0];else {
        let d = l.map(f => ({
            label: (f.icon ? `$(${f.icon}) ` : "") + c.l10n.t("Publish to {0}", f.name),
            alwaysShow: !0,
            provider: f
          })),
          h = c.l10n.t('Pick a provider to publish the branch "{0}" to:', t),
          p = await c.window.showQuickPick(d, {
            placeHolder: h
          });
        if (!p) return;
        u = p.provider;
      }
      await u.publishRepository(new Ee(e)), this.model.firePublishEvent(e, t);
      return;
    }
    if (i.length === 1) {
      await e.pushTo(i[0].name, t, !0), this.model.firePublishEvent(e, t);
      return;
    }
    let r = new qr(this),
      o = [...e.remotes.map(l => ({
        label: l.name,
        description: l.pushUrl
      })), r],
      s = c.l10n.t('Pick a remote to publish the branch "{0}" to:', t),
      a = await c.window.showQuickPick(o, {
        placeHolder: s
      });
    if (a) if (a === r) {
      let l = await this.addRemote(e);
      l && (await e.pushTo(l, t, !0), this.model.firePublishEvent(e, t));
    } else await e.pushTo(a.label, t, !0), this.model.firePublishEvent(e, t);
  }
  async ignore(...e) {
    if (e = e.filter(i => !!i), e.length === 0 || e[0] && !(e[0].resourceUri instanceof c.Uri)) {
      let i = this.getSCMResource();
      if (!i) return;
      e = [i];
    }
    let t = e.filter(i => i instanceof Q).map(i => i.resourceUri);
    t.length && (await this.runByRepository(t, async (i, r) => i.ignore(r)));
  }
  async revealInExplorer(e) {
    e && e.resourceUri instanceof c.Uri && (await c.commands.executeCommand("revealInExplorer", e.resourceUri));
  }
  async revealFileInOS(e) {
    e && e.resourceUri instanceof c.Uri && (await c.commands.executeCommand("revealFileInOS", e.resourceUri));
  }
  async _stash(e, t = !1, i = !1) {
    let r = e.workingTreeGroup.resourceStates.length === 0 && (!t || e.untrackedGroup.resourceStates.length === 0),
      o = e.indexGroup.resourceStates.length === 0;
    if (i) {
      if (o) return c.window.showInformationMessage(c.l10n.t("There are no staged changes to stash.")), !1;
    } else if (r && o) return c.window.showInformationMessage(c.l10n.t("There are no changes to stash.")), !1;
    let s = c.workspace.getConfiguration("git", c.Uri.file(e.root)),
      a = s.get("promptToSaveFilesBeforeStash");
    if (a !== "never") {
      let u = c.workspace.textDocuments.filter(d => !d.isUntitled && d.isDirty && me(e.root, d.uri.fsPath));
      if ((a === "staged" || e.indexGroup.resourceStates.length > 0) && (u = u.filter(d => e.indexGroup.resourceStates.some(h => z(h.resourceUri.fsPath, d.uri.fsPath)))), u.length > 0) {
        let d = u.length === 1 ? c.l10n.t(`The following file has unsaved changes which won't be included in the stash if you proceed: {0}.

Would you like to save it before stashing?`, X.basename(u[0].uri.fsPath)) : c.l10n.t(`There are {0} unsaved files.

Would you like to save them before stashing?`, u.length),
          h = c.l10n.t("Save All & Stash"),
          p = c.l10n.t("Stash Anyway"),
          f = await c.window.showWarningMessage(d, {
            modal: !0
          }, h, p);
        if (f === h) await Promise.all(u.map(y => y.save()));else if (f !== p) return !1;
      }
    }
    let l;
    if (s.get("useCommitInputAsStashMessage") && (!e.sourceControl.commitTemplate || e.inputBox.value !== e.sourceControl.commitTemplate) && (l = e.inputBox.value), l = await c.window.showInputBox({
      value: l,
      prompt: c.l10n.t("Optionally provide a stash message"),
      placeHolder: c.l10n.t("Stash message")
    }), typeof l > "u") return !1;
    try {
      return await e.createStash(l, t, i), !0;
    } catch (u) {
      if (/You do not have the initial commit yet/.test(u.stderr || "")) return c.window.showInformationMessage(c.l10n.t("The repository does not have any commits. Please make an initial commit before creating a stash.")), !1;
      throw u;
    }
  }
  async stash(e) {
    return await this._stash(e);
  }
  async stashStaged(e) {
    return await this._stash(e, !1, !0);
  }
  async stashIncludeUntracked(e) {
    return await this._stash(e, !0);
  }
  async stashPop(e) {
    let t = c.l10n.t("Pick a stash to pop"),
      i = await this.pickStash(e, t);
    i && (await e.popStash(i.index));
  }
  async stashPopLatest(e) {
    if ((await e.getStashes()).length === 0) {
      c.window.showInformationMessage(c.l10n.t("There are no stashes in the repository."));
      return;
    }
    await e.popStash();
  }
  async stashPopEditor(e) {
    let t = await this.getStashFromUri(e);
    t && (await c.commands.executeCommand("workbench.action.closeActiveEditor"), await t.repository.popStash(t.stash.index));
  }
  async stashApply(e) {
    let t = c.l10n.t("Pick a stash to apply"),
      i = await this.pickStash(e, t);
    i && (await e.applyStash(i.index));
  }
  async stashApplyLatest(e) {
    if ((await e.getStashes()).length === 0) {
      c.window.showInformationMessage(c.l10n.t("There are no stashes in the repository."));
      return;
    }
    await e.applyStash();
  }
  async stashApplyEditor(e) {
    let t = await this.getStashFromUri(e);
    t && (await c.commands.executeCommand("workbench.action.closeActiveEditor"), await t.repository.applyStash(t.stash.index));
  }
  async stashDrop(e) {
    let t = c.l10n.t("Pick a stash to drop"),
      i = await this.pickStash(e, t);
    i && (await this._stashDrop(e, i));
  }
  async stashDropAll(e) {
    let t = await e.getStashes();
    if (t.length === 0) {
      c.window.showInformationMessage(c.l10n.t("There are no stashes in the repository."));
      return;
    }
    let i = c.l10n.t("Yes"),
      r = t.length === 1 ? c.l10n.t("Are you sure you want to drop ALL stashes? There is 1 stash that will be subject to pruning, and MAY BE IMPOSSIBLE TO RECOVER.") : c.l10n.t("Are you sure you want to drop ALL stashes? There are {0} stashes that will be subject to pruning, and MAY BE IMPOSSIBLE TO RECOVER.", t.length);
    (await c.window.showWarningMessage(r, {
      modal: !0
    }, i)) === i && (await e.dropStash());
  }
  async stashDropEditor(e) {
    let t = await this.getStashFromUri(e);
    t && (await this._stashDrop(t.repository, t.stash)) && (await c.commands.executeCommand("workbench.action.closeActiveEditor"));
  }
  async _stashDrop(e, t) {
    let i = c.l10n.t("Yes");
    return (await c.window.showWarningMessage(c.l10n.t("Are you sure you want to drop the stash: {0}?", t.description), {
      modal: !0
    }, i)) !== i ? !1 : (await e.dropStash(t.index), !0);
  }
  async stashView(e) {
    let t = c.l10n.t("Pick a stash to view"),
      i = await this.pickStash(e, t);
    if (!i) return;
    let r = await e.showStash(i.index);
    if (!r || r.length === 0) return;
    let o = i.parents.length > 0 ? i.parents[0] : `${i.hash}^`,
      s = i.parents.length === 3 ? i.parents[2] : void 0,
      a = [];
    if (s) {
      let h = await e.getObjectFiles(s);
      a.push(...h.map(p => X.join(e.root, p.file)));
    }
    let l = `Git Stash #${i.index}: ${i.description}`,
      u = Z(c.Uri.file(e.root), `stash@{${i.index}}`, {
        scheme: "git-stash"
      }),
      d = [];
    for (let h of r) {
      let f = !!a.find(y => z(y, h.uri.fsPath)) ? s ?? i.hash : i.hash;
      d.push(ii(h, o, f));
    }
    c.commands.executeCommand("_workbench.openMultiDiffEditor", {
      multiDiffSourceUri: u,
      title: l,
      resources: d
    });
  }
  async pickStash(e, t) {
    let i = async () => {
        let o = await e.getStashes();
        return o.length > 0 ? o.map(s => new Qr(s)) : [{
          label: c.l10n.t("$(info) This repository has no stashes.")
        }];
      },
      r = await c.window.showQuickPick(i(), {
        placeHolder: t
      });
    return r instanceof Qr ? r.stash : void 0;
  }
  async getStashFromUri(e) {
    if (!e || e.scheme !== "git-stash") return;
    let t = He(e),
      i = this.model.getRepository(t.path);
    if (!i) return;
    let o = /^stash@{(\d+)}$/.exec(t.ref);
    if (!o) return;
    let [, s] = o,
      l = (await i.getStashes()).find(u => u.index === parseInt(s));
    if (l) return {
      repository: i,
      stash: l
    };
  }
  async timelineOpenDiff(e, t, i) {
    let r = this.resolveTimelineOpenDiffCommand(e, t, {
      preserveFocus: !0,
      preview: !0,
      viewColumn: c.ViewColumn.Active
    });
    if (r !== void 0) return c.commands.executeCommand(r.command, ...(r.arguments ?? []));
  }
  resolveTimelineOpenDiffCommand(e, t, i) {
    if (t == null || !Ye.is(e)) return;
    let r = X.basename(t.fsPath),
      o;
    return (e.previousRef === "HEAD" || e.previousRef === "~") && e.ref === "" ? o = c.l10n.t("{0} (Working Tree)", r) : e.previousRef === "HEAD" && e.ref === "~" ? o = c.l10n.t("{0} (Index)", r) : o = c.l10n.t("{0} ({1}) \u2194 {0} ({2})", r, e.shortPreviousRef, e.shortRef), {
      command: "vscode.diff",
      title: c.l10n.t("Open Comparison"),
      arguments: [Z(t, e.previousRef), e.ref === "" ? t : Z(t, e.ref), o, i]
    };
  }
  async timelineViewCommit(e, t, i) {
    if (!Ye.is(e)) return;
    let r = await this._resolveTimelineOpenCommitCommand(e, t, {
      preserveFocus: !0,
      preview: !0,
      viewColumn: c.ViewColumn.Active
    });
    if (r !== void 0) return c.commands.executeCommand(r.command, ...(r.arguments ?? []));
  }
  async _resolveTimelineOpenCommitCommand(e, t, i) {
    if (t == null || !Ye.is(e)) return;
    let r = await this.model.getRepository(t.fsPath);
    if (!r) return;
    let o = await r.getCommit(e.ref),
      s = o.parents.length > 0 ? o.parents[0] : await r.getEmptyTree(),
      l = (await r.diffTrees(s, o.hash)).map(h => ii(h, s, o.hash)),
      u = `${e.shortRef} - ${ht(o.message)}`,
      d = c.Uri.from({
        scheme: "scm-history-item",
        path: `${r.root}/${s}..${o.hash}`
      });
    return {
      command: "_workbench.openMultiDiffEditor",
      title: c.l10n.t("Open Commit"),
      arguments: [{
        multiDiffSourceUri: d,
        title: u,
        resources: l
      }, i]
    };
  }
  async timelineCopyCommitId(e, t, i) {
    Ye.is(e) && c.env.clipboard.writeText(e.ref);
  }
  async timelineCopyCommitMessage(e, t, i) {
    Ye.is(e) && c.env.clipboard.writeText(e.message);
  }
  async timelineSelectForCompare(e, t, i) {
    !Ye.is(e) || !t || (this._selectedForCompare = {
      uri: t,
      item: e
    }, await c.commands.executeCommand("setContext", "git.timeline.selectedForCompare", !0));
  }
  async timelineCompareWithSelected(e, t, i) {
    if (!Ye.is(e) || !t || !this._selectedForCompare || t.toString() !== this._selectedForCompare.uri.toString()) return;
    let {
        item: r
      } = this._selectedForCompare,
      o = X.basename(t.fsPath),
      s;
    (r.previousRef === "HEAD" || r.previousRef === "~") && r.ref === "" ? s = c.l10n.t("{0} (Working Tree)", o) : r.previousRef === "HEAD" && r.ref === "~" ? s = c.l10n.t("{0} (Index)", o) : s = c.l10n.t("{0} ({1})", o, r.shortRef);
    let a;
    (e.previousRef === "HEAD" || e.previousRef === "~") && e.ref === "" ? a = c.l10n.t("{0} (Working Tree)", o) : e.previousRef === "HEAD" && e.ref === "~" ? a = c.l10n.t("{0} (Index)", o) : a = c.l10n.t("{0} ({1})", o, e.shortRef);
    let l = c.l10n.t("{0} \u2194 {1}", s, a);
    await c.commands.executeCommand("vscode.diff", r.ref === "" ? t : Z(t, r.ref), e.ref === "" ? t : Z(t, e.ref), l);
  }
  async rebaseAbort(e) {
    e.rebaseCommit ? await e.rebaseAbort() : await c.window.showInformationMessage(c.l10n.t("No rebase in progress."));
  }
  closeDiffEditors(e) {
    e.closeDiffEditors(void 0, void 0, !0);
  }
  closeUnmodifiedEditors() {
    let e = [],
      t = [];
    for (let i of this.model.repositories) t.push(...i.indexGroup.resourceStates.map(r => r.resourceUri.fsPath)), t.push(...i.workingTreeGroup.resourceStates.map(r => r.resourceUri.fsPath)), t.push(...i.untrackedGroup.resourceStates.map(r => r.resourceUri.fsPath)), t.push(...i.mergeGroup.resourceStates.map(r => r.resourceUri.fsPath));
    for (let i of c.window.tabGroups.all.map(r => r.tabs).flat()) if (!i.isDirty && (i.input instanceof c.TabInputText || i.input instanceof c.TabInputNotebook)) {
      let {
        uri: r
      } = i.input;
      t.find(o => z(o, r.fsPath)) || e.push(i);
    }
    c.window.tabGroups.close(e, !0);
  }
  async openRepositoriesInParentFolders() {
    let e = [],
      t = c.l10n.t("Open Repositories In Parent Folders"),
      i = c.l10n.t("Pick a repository to open"),
      o = {
        label: c.l10n.t("All Repositories")
      },
      s = this.model.parentRepositories.sort($n).map(u => new Hi(u)),
      a = this.model.parentRepositories.length === 1 ? [...s] : [...s, {
        label: "",
        kind: c.QuickPickItemKind.Separator
      }, o],
      l = await c.window.showQuickPick(a, {
        title: t,
        placeHolder: i
      });
    if (l) {
      l === o ? e.push(...this.model.parentRepositories) : e.push(l.path);
      for (let u of e) await this.model.openParentRepository(u);
    }
  }
  async manageUnsafeRepositories() {
    let e = [],
      t = c.window.createQuickPick();
    t.title = c.l10n.t("Manage Unsafe Repositories"), t.placeholder = c.l10n.t("Pick a repository to mark as safe and open");
    let i = c.l10n.t("All Repositories"),
      r = {
        label: i
      },
      o = this.model.unsafeRepositories.sort($n).map(a => new Hi(a));
    t.items = this.model.unsafeRepositories.length === 1 ? [...o] : [...o, {
      label: "",
      kind: c.QuickPickItemKind.Separator
    }, r], t.show();
    let s = await new Promise(a => {
      t.onDidAccept(() => a(t.activeItems[0])), t.onDidHide(() => a(void 0));
    });
    if (t.hide(), !!s) {
      s.label === i ? e.push(...this.model.unsafeRepositories) : e.push(s.path);
      for (let a of e) await this.git.addSafeDirectory(this.model.getUnsafeRepositoryPath(a)), await this.model.openRepository(a), this.model.deleteUnsafeRepository(a);
    }
  }
  async viewChanges(e) {
    await this._viewResourceGroupChanges(e, e.workingTreeGroup);
  }
  async viewStagedChanges(e) {
    await this._viewResourceGroupChanges(e, e.indexGroup);
  }
  async viewUnstagedChanges(e) {
    await this._viewResourceGroupChanges(e, e.untrackedGroup);
  }
  async _viewResourceGroupChanges(e, t) {
    if (t.resourceStates.length === 0) {
      switch (t.id) {
        case "index":
          c.window.showInformationMessage(c.l10n.t("The repository does not have any staged changes."));
          break;
        case "workingTree":
          c.window.showInformationMessage(c.l10n.t("The repository does not have any changes."));
          break;
        case "untracked":
          c.window.showInformationMessage(c.l10n.t("The repository does not have any untracked changes."));
          break;
      }
      return;
    }
    await c.commands.executeCommand("_workbench.openScmMultiDiffEditor", {
      title: `${e.sourceControl.label}: ${t.label}`,
      repositoryUri: c.Uri.file(e.root),
      resourceGroupId: t.id
    });
  }
  async copyCommitId(e, t) {
    !e || !t || c.env.clipboard.writeText(t.id);
  }
  async copyCommitMessage(e, t) {
    !e || !t || c.env.clipboard.writeText(t.message);
  }
  async viewCommit(e, t) {
    if (!e || !t) return;
    let i = c.Uri.file(e.root),
      r = await e.getCommit(t),
      o = `${kt(i, t)} - ${ht(r.message)}`,
      s = r.parents.length > 0 ? r.parents[0] : await e.getEmptyTree(),
      a = c.Uri.from({
        scheme: "scm-history-item",
        path: `${e.root}/${s}..${t}`
      }),
      u = (await e.diffTrees(s, t)).map(d => ii(d, s, t));
    await c.commands.executeCommand("_workbench.openMultiDiffEditor", {
      multiDiffSourceUri: a,
      title: o,
      resources: u
    });
  }
  async copyContentToClipboard(e) {
    typeof e == "string" && c.env.clipboard.writeText(e);
  }
  toggleBlameEditorDecoration() {
    this._toggleBlameSetting("blame.editorDecoration.enabled");
  }
  toggleBlameStatusBarItem() {
    this._toggleBlameSetting("blame.statusBarItem.enabled");
  }
  _toggleBlameSetting(e) {
    let t = c.workspace.getConfiguration("git"),
      i = t.get(e) === !0;
    t.update(e, !i, !0);
  }
  createCommand(e, t, i, r) {
    let o = (...s) => {
      let a;
      if (!r.repository) a = Promise.resolve(i.apply(this, s));else {
        let l = this.model.getRepository(s[0]),
          u;
        l ? u = Promise.resolve(l) : u = this.model.pickRepository(), a = u.then(d => d ? Promise.resolve(i.apply(this, [d, ...s.slice(1)])) : Promise.resolve());
      }
      return this.telemetryReporter.sendTelemetryEvent("git.command", {
        command: e
      }), a.catch(l => {
        let u = {
            modal: !0
          },
          d,
          h = "error",
          p = new Map(),
          f = c.l10n.t("Open Git Log"),
          y = this.logger;
        p.set(f, () => y.show());
        let C = c.l10n.t("Show Command Output");
        switch (l.stderr && p.set(C, async () => {
          let S = new Date().getTime(),
            k = c.Uri.parse(`git-output:/git-error-${S}`);
          this.commandErrors.set(k, Fo(l));
          try {
            let G = await c.workspace.openTextDocument(k);
            await c.window.showTextDocument(G);
          } finally {
            this.commandErrors.delete(k);
          }
        }), l.gitErrorCode) {
          case T.DirtyWorkTree:
            d = c.l10n.t("Please clean your repository working tree before checkout.");
            break;
          case T.PushRejected:
            d = c.l10n.t(`Can't push refs to remote. Try running "Pull" first to integrate your changes.`);
            break;
          case T.PushRejectedFileTooLarge:
            d = qd(Ha(l.stderr || ""));
            break;
          case T.ForcePushWithLeaseRejected:
          case T.ForcePushWithLeaseIfIncludesRejected:
            d = c.l10n.t(`Can't force push refs to remote. The tip of the remote-tracking branch has been updated since the last checkout. Try running "Pull" first to pull the latest changes from the remote branch first.`);
            break;
          case T.Conflict:
            d = c.l10n.t("There are merge conflicts. Please resolve them before committing your changes."), h = "warning", p.clear(), p.set(c.l10n.t("Show Changes"), () => c.commands.executeCommand("workbench.view.scm")), u.modal = !1;
            break;
          case T.StashConflict:
            d = c.l10n.t("There are merge conflicts while applying the stash. Please resolve them before committing your changes."), h = "warning", p.clear(), p.set(c.l10n.t("Show Changes"), () => c.commands.executeCommand("workbench.view.scm")), u.modal = !1;
            break;
          case T.AuthenticationFailed:
            {
              let k = /Authentication failed for '(.*)'/i.exec(l.stderr || String(l));
              d = k ? c.l10n.t(`Failed to authenticate to git remote:

{0}`, k[1]) : c.l10n.t("Failed to authenticate to git remote.");
              break;
            }
          case T.NoUserNameConfigured:
          case T.NoUserEmailConfigured:
            d = c.l10n.t('Make sure you configure your "user.name" and "user.email" in git.'), p.set(c.l10n.t("Learn More"), () => c.commands.executeCommand("vscode.open", c.Uri.parse("https://aka.ms/vscode-setup-git")));
            break;
          case T.EmptyCommitMessage:
            d = c.l10n.t("Commit operation was cancelled due to empty commit message."), p.clear(), h = "information", u.modal = !1;
            break;
          case T.CherryPickEmpty:
            d = c.l10n.t("The changes are already present in the current branch."), p.clear(), h = "information", u.modal = !1;
            break;
          case T.CherryPickConflict:
            d = c.l10n.t("There were merge conflicts while cherry picking the changes. Resolve the conflicts before committing them."), h = "warning", p.set(c.l10n.t("Show Changes"), () => c.commands.executeCommand("workbench.view.scm")), u.modal = !1;
            break;
          default:
            {
              let S = (l.stderr || l.message || String(l)).replace(/^error: /mi, "").replace(/^> husky.*$/mi, "").split(/[\r\n]/).filter(k => !!k)[0];
              d = S ? c.l10n.t("Git: {0}", S) : c.l10n.t("Git error");
              break;
            }
        }
        if (!d) {
          this.logger.error(Oe(String(l)));
          return;
        }
        d = Oe(d), this.showErrorNotification(h, d, u, p);
      });
    };
    return this[t] = o, o;
  }
  async showErrorNotification(e, t, i, r) {
    let o,
      s = Array.from(r.keys());
    switch (e) {
      case "error":
        o = await c.window.showErrorMessage(t, i, ...s);
        break;
      case "warning":
        o = await c.window.showWarningMessage(t, i, ...s);
        break;
      case "information":
        o = await c.window.showInformationMessage(t, i, ...s);
        break;
    }
    o && r.get(o)?.();
  }
  getSCMResource(e) {
    e = e || c.window.activeTextEditor && c.window.activeTextEditor.document.uri, this.logger.debug(`[CommandCenter][getSCMResource] git.getSCMResource.uri: ${e && e.toString()}`);
    for (let t of this.model.repositories.map(i => i.root)) this.logger.debug(`[CommandCenter][getSCMResource] repo root: ${t}`);
    if (e) {
      if (et(e)) {
        let {
          path: t
        } = He(e);
        e = c.Uri.file(t);
      }
      if (e.scheme === "file") {
        let t = e.toString(),
          i = this.model.getRepository(e);
        return i ? i.workingTreeGroup.resourceStates.filter(r => r.resourceUri.toString() === t)[0] || i.indexGroup.resourceStates.filter(r => r.resourceUri.toString() === t)[0] || i.mergeGroup.resourceStates.filter(r => r.resourceUri.toString() === t)[0] : void 0;
      }
    }
  }
  async runByRepository(e, t) {
    let i = e instanceof c.Uri ? [e] : e,
      r = e instanceof c.Uri,
      s = i.reduce((a, l) => {
        let u = this.model.getRepository(l);
        if (!u) return console.warn("Could not find git repository for ", l), a;
        z(l.fsPath, u.root) && (u = this.model.getRepositoryForSubmodule(l) || u);
        let d = a.filter(h => h.repository === u)[0];
        return d ? d.resources.push(l) : a.push({
          repository: u,
          resources: [l]
        }), a;
      }, []).map(({
        repository: a,
        resources: l
      }) => t(a, r ? l[0] : l));
    return Promise.all(s);
  }
  dispose() {
    this.disposables.forEach(e => e.dispose());
  }