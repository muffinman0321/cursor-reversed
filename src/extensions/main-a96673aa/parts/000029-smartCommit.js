async smartCommit(e, t, i) {
    let r = c.workspace.getConfiguration("git", c.Uri.file(e.root)),
      o = r.get("promptToSaveFilesBeforeCommit");
    o === !0 ? o = "always" : o === !1 && (o = "never");
    let s = r.get("enableSmartCommit") === !0,
      a = r.get("enableCommitSigning") === !0,
      l = e.indexGroup.resourceStates.length === 0,
      u = e.workingTreeGroup.resourceStates.length === 0;
    if (!i.empty) {
      if (o !== "never") {
        let y = c.workspace.textDocuments.filter(C => !C.isUntitled && C.isDirty && me(e.root, C.uri.fsPath));
        if ((o === "staged" || e.indexGroup.resourceStates.length > 0) && (y = y.filter(C => e.indexGroup.resourceStates.some(S => z(S.resourceUri.fsPath, C.uri.fsPath)))), y.length > 0) {
          let C = y.length === 1 ? c.l10n.t(`The following file has unsaved changes which won't be included in the commit if you proceed: {0}.

Would you like to save it before committing?`, X.basename(y[0].uri.fsPath)) : c.l10n.t(`There are {0} unsaved files.

Would you like to save them before committing?`, y.length),
            S = c.l10n.t("Save All & Commit Changes"),
            k = c.l10n.t("Commit Changes"),
            G = await c.window.showWarningMessage(C, {
              modal: !0
            }, S, k);
          if (G === S) await Promise.all(y.map(I => I.save())), y = y.filter(I => e.indexGroup.resourceStates.some(x => z(x.resourceUri.fsPath, I.uri.fsPath))), await e.add(y.map(I => I.uri)), l = e.indexGroup.resourceStates.length === 0, u = e.workingTreeGroup.resourceStates.length === 0;else if (G !== k) return;
        }
      }
      if (!u && l && !s && !i.all && !i.amend) {
        if (!(r.get("suggestSmartCommit") === !0)) return;
        let C = c.l10n.t(`There are no staged changes to commit.

Would you like to stage all your changes and commit them directly?`),
          S = c.l10n.t("Yes"),
          k = c.l10n.t("Always"),
          G = c.l10n.t("Never"),
          I = await c.window.showWarningMessage(C, {
            modal: !0
          }, S, k, G);
        if (I === k) s = !0, r.update("enableSmartCommit", !0, !0);else if (I === G) {
          r.update("suggestSmartCommit", !1, !0);
          return;
        } else if (I === S) s = !0;else return;
      }
      s && !i.all && (i = {
        ...i,
        all: l
      });
    }
    i.signCommit = a, r.get("alwaysSignOff") && (i.signoff = !0), r.get("useEditorAsCommitInput") && (i.useEditor = !0, r.get("verboseCommit") && (i.verbose = !0));
    let d = r.get("smartCommitChanges");
    if ((l && u || !i.all && l || l && d === "tracked" && e.workingTreeGroup.resourceStates.every(y => y.type === m.UNTRACKED)) && !i.amend && !i.empty && !e.mergeInProgress && e.rebaseCommit === void 0) {
      let y = c.l10n.t("Create Empty Commit");
      if ((await c.window.showInformationMessage(c.l10n.t("There are no changes to commit."), y)) !== y) return;
      i.empty = !0;
    }
    if (i.noVerify) {
      if (!r.get("allowNoVerifyCommit")) {
        await c.window.showErrorMessage(c.l10n.t('Commits without verification are not allowed, please enable them with the "git.allowNoVerifyCommit" setting.'));
        return;
      }
      if (r.get("confirmNoVerifyCommit")) {
        let y = c.l10n.t(`You are about to commit your changes without verification, this skips pre-commit hooks and can be undesirable.

Are you sure to continue?`),
          C = c.l10n.t("OK"),
          S = c.l10n.t("OK, Don't Ask Again"),
          k = await c.window.showWarningMessage(y, {
            modal: !0
          }, C, S);
        if (k === S) r.update("confirmNoVerifyCommit", !1, !0);else if (k !== C) return;
      }
    }
    let h = await t();
    if (!h && !i.amend && !i.useEditor || (i.all && d === "tracked" && (i.all = "tracked"), i.all && r.get("untrackedChanges") !== "mixed" && (i.all = "tracked"), !(await Zd(e, i)))) return;
    let f = r.get("branchProtectionPrompt");
    if (e.isBranchProtected() && (f === "alwaysPrompt" || f === "alwaysCommitToNewBranch")) {
      let y = c.l10n.t("Commit to a New Branch"),
        C = y;
      if (f === "alwaysPrompt") {
        let S = c.l10n.t(`You are trying to commit to a protected branch and you might not have permission to push your commits to the remote.

How would you like to proceed?`),
          k = c.l10n.t("Commit Anyway");
        C = await c.window.showWarningMessage(S, {
          modal: !0
        }, y, k);
      }
      if (C) {
        if (C === y) {
          let S = await this.promptForBranchName(e);
          if (!S) return;
          await e.branch(S, !0);
        }
      } else return;
    }
    await e.commit(h, i);
  }
  async commitWithAnyInput(e, t) {
    let i = e.inputBox.value,
      r = c.Uri.file(e.root),
      o = c.workspace.getConfiguration("git", r),
      s = async () => {
        let a = i;
        if (!a && !o.get("useEditorAsCommitInput")) {
          if (t && t.amend && e.HEAD && e.HEAD.commit) return;
          let u = e.headShortName,
            d;
          u ? d = c.l10n.t('Message (commit on "{0}")', u) : d = c.l10n.t("Commit message"), a = await c.window.showInputBox({
            value: void 0,
            placeHolder: d,
            prompt: c.l10n.t("Please provide a commit message"),
            ignoreFocusOut: !0
          });
        }
        return a;
      };
    await this.smartCommit(e, s, t);
  }
  async commit(e, t) {
    await this.commitWithAnyInput(e, {
      postCommitCommand: t
    });
  }
  async commitAmend(e) {
    await this.commitWithAnyInput(e, {
      amend: !0
    });
  }
  async commitSigned(e) {
    await this.commitWithAnyInput(e, {
      signoff: !0
    });
  }
  async commitStaged(e) {
    await this.commitWithAnyInput(e, {
      all: !1
    });
  }
  async commitStagedSigned(e) {
    await this.commitWithAnyInput(e, {
      all: !1,
      signoff: !0
    });
  }
  async commitStagedAmend(e) {
    await this.commitWithAnyInput(e, {
      all: !1,
      amend: !0
    });
  }
  async commitAll(e) {
    await this.commitWithAnyInput(e, {
      all: !0
    });
  }
  async commitAllSigned(e) {
    await this.commitWithAnyInput(e, {
      all: !0,
      signoff: !0
    });
  }
  async commitAllAmend(e) {
    await this.commitWithAnyInput(e, {
      all: !0,
      amend: !0
    });
  }
  async commitMessageAccept(e) {
    !e && !c.window.activeTextEditor || (e ??= c.window.activeTextEditor.document.uri, this._closeEditorTab(e));
  }
  async commitMessageDiscard(e) {
    if (!e && !c.window.activeTextEditor) return;
    e ??= c.window.activeTextEditor.document.uri;
    let t = c.window.visibleTextEditors.filter(a => a.document.languageId === "git-commit" && a.document.uri.toString() === e.toString());
    if (t.length !== 1) return;
    let i = t[0],
      r = i.document;
    !(await i.edit(a => {
      let l = r.lineAt(0),
        u = r.lineAt(r.lineCount - 1);
      a.delete(new c.Range(l.range.start, u.range.end));
    })) || !(await r.save()) || this._closeEditorTab(e);
  }
  _closeEditorTab(e) {
    let t = c.window.tabGroups.all.map(i => i.tabs).flat().filter(i => i.input instanceof c.TabInputText && i.input.uri.toString() === e.toString());
    c.window.tabGroups.close(t);
  }
  async _commitEmpty(e, t) {
    let i = c.Uri.file(e.root),
      r = c.workspace.getConfiguration("git", i);
    if (r.get("confirmEmptyCommits") === !0) {
      let s = c.l10n.t("Are you sure you want to create an empty commit?"),
        a = c.l10n.t("Yes"),
        l = c.l10n.t("Yes, Don't Show Again"),
        u = await c.window.showWarningMessage(s, {
          modal: !0
        }, a, l);
      if (u === l) await r.update("confirmEmptyCommits", !1, !0);else if (u !== a) return;
    }
    await this.commitWithAnyInput(e, {
      empty: !0,
      noVerify: t
    });
  }
  async commitEmpty(e) {
    await this._commitEmpty(e);
  }
  async commitNoVerify(e) {
    await this.commitWithAnyInput(e, {
      noVerify: !0
    });
  }
  async commitStagedNoVerify(e) {
    await this.commitWithAnyInput(e, {
      all: !1,
      noVerify: !0
    });
  }
  async commitStagedSignedNoVerify(e) {
    await this.commitWithAnyInput(e, {
      all: !1,
      signoff: !0,
      noVerify: !0
    });
  }
  async commitAmendNoVerify(e) {
    await this.commitWithAnyInput(e, {
      amend: !0,
      noVerify: !0
    });
  }
  async commitSignedNoVerify(e) {
    await this.commitWithAnyInput(e, {
      signoff: !0,
      noVerify: !0
    });
  }
  async commitStagedAmendNoVerify(e) {
    await this.commitWithAnyInput(e, {
      all: !1,
      amend: !0,
      noVerify: !0
    });
  }
  async commitAllNoVerify(e) {
    await this.commitWithAnyInput(e, {
      all: !0,
      noVerify: !0
    });
  }
  async commitAllSignedNoVerify(e) {
    await this.commitWithAnyInput(e, {
      all: !0,
      signoff: !0,
      noVerify: !0
    });
  }
  async commitAllAmendNoVerify(e) {
    await this.commitWithAnyInput(e, {
      all: !0,
      amend: !0,
      noVerify: !0
    });
  }
  async commitEmptyNoVerify(e) {
    await this._commitEmpty(e, !0);
  }
  async restoreCommitTemplate(e) {
    e.inputBox.value = await e.getCommitTemplate();
  }
  async undoCommit(e) {
    let t = e.HEAD;
    if (!t || !t.commit) {
      c.window.showWarningMessage(c.l10n.t("Can't undo because HEAD doesn't point to any commit."));
      return;
    }
    let i = await e.getCommit("HEAD");
    if (i.parents.length > 1) {
      let r = c.l10n.t("Undo merge commit");
      if ((await c.window.showWarningMessage(c.l10n.t("The last commit was a merge commit. Are you sure you want to undo it?"), {
        modal: !0
      }, r)) !== r) return;
    }
    i.parents.length > 0 ? await e.reset("HEAD~") : (await e.deleteRef("HEAD"), await this.unstageAll(e)), e.inputBox.value = i.message;
  }
  async checkout(e, t) {
    return this._checkout(e, {
      treeish: t
    });
  }
  async checkout2(e, t, i) {
    let r = t?.references?.find(l => l.id === i);
    if (!r) return;
    let s = c.workspace.getConfiguration("git", c.Uri.file(e.root)).get("pullBeforeCheckout", !1) === !0;
    if (r.id.startsWith("refs/heads/") || r.id.startsWith("refs/tags/")) {
      await e.checkout(r.name, {
        pullBeforeCheckout: s
      });
      return;
    }
    let a = await e.findTrackingBranches(r.name);
    a.length > 0 ? await e.checkout(a[0].name, {
      pullBeforeCheckout: s
    }) : await e.checkoutTracking(r.name);
  }
  async checkoutDetached(e, t) {
    return this._checkout(e, {
      detached: !0,
      treeish: t
    });
  }
  async checkoutDetached2(e, t) {
    return t ? this._checkout(e, {
      detached: !0,
      treeish: t.id
    }) : !1;
  }
  async _checkout(e, t) {
    if (typeof t?.treeish == "string") return await e.checkout(t?.treeish, t), !0;
    let i = new Wr(),
      r = new Wn(),
      o = new Kn(),
      s = [],
      a = [];
    t?.detached || a.push(i, r, o);
    let l = [],
      u = c.window.createQuickPick();
    u.busy = !0, u.sortByLabel = !1, u.matchOnDetail = !1, u.placeholder = t?.detached ? c.l10n.t("Select a branch to checkout in detached mode") : c.l10n.t("Select a branch or tag to checkout"), u.show(), s.push(...(await Qd(e, t?.detached)));
    let d = () => {
      switch (!0) {
        case u.value === "":
          u.items = [...a, ...s];
          break;
        case a.length === 0:
          u.items = s;
          break;
        case s.length === 0:
          u.items = a;
          break;
        default:
          u.items = [...s, {
            label: "",
            kind: c.QuickPickItemKind.Separator
          }, ...a];
          break;
      }
    };
    d(), u.busy = !1;
    let h = await new Promise(p => {
      l.push(u.onDidHide(() => p(void 0))), l.push(u.onDidAccept(() => p(u.activeItems[0]))), l.push(u.onDidTriggerItemButton(f => {
        let y = f.button,
          C = f.item;
        y.actual && C.refName && y.actual.run(C.refRemote ? C.refName.substring(C.refRemote.length + 1) : C.refName), p(void 0);
      })), l.push(u.onDidChangeValue(() => d()));
    });
    if (j(l), u.dispose(), !h) return !1;
    if (h === i) await this._branch(e, u.value);else if (h === r) await this._branch(e, u.value, !0);else {
      if (h === o) return this._checkout(e, {
        detached: !0
      });
      {
        let p = h;
        try {
          await p.run(e, t);
        } catch (f) {
          if (f.gitErrorCode !== T.DirtyWorkTree && f.gitErrorCode !== T.WorktreeBranchAlreadyUsed) throw f;
          if (f.gitErrorCode === T.WorktreeBranchAlreadyUsed) {
            if (!e.dotGit.commonPath) return await this.handleWorktreeBranchAlreadyUsed(f), !1;
            let G = X.dirname(e.dotGit.commonPath);
            if (c.workspace.workspaceFolders && c.workspace.workspaceFolders.some(I => z(I.uri.fsPath, G))) {
              let I = this.model.getRepository(G);
              if (I && p.refName && p.refName.replace(`${p.refRemote}/`, "") === I.HEAD?.name) {
                let x = c.l10n.t('Branch "{0}" is already checked out in the current window.', p.refName);
                return await c.window.showErrorMessage(x, {
                  modal: !0
                }), !1;
              }
            }
            return await this.handleWorktreeBranchAlreadyUsed(f), !1;
          }
          let y = c.l10n.t("Stash & Checkout"),
            C = c.l10n.t("Migrate Changes"),
            S = c.l10n.t("Force Checkout"),
            k = await c.window.showWarningMessage(c.l10n.t("Your local changes would be overwritten by checkout."), {
              modal: !0
            }, y, C, S);
          k === S ? (await this.cleanAll(e), await p.run(e, t)) : (k === y || k === C) && (await this._stash(e, !0)) && (await p.run(e, t), k === C && (await this.stashPopLatest(e)));
        }
      }
    }
    return !0;
  }
  async branch(e, t) {
    await this._branch(e, void 0, !1, t?.id);
  }
  async branchFrom(e) {
    await this._branch(e, void 0, !0);
  }
  async generateRandomBranchName(e, t) {
    let r = c.workspace.getConfiguration("git").get("branchRandomName.dictionary"),
      o = [];
    for (let s of r) s.toLowerCase() === "adjectives" && o.push(yl), s.toLowerCase() === "animals" && o.push(bl), s.toLowerCase() === "colors" && o.push(Cl), s.toLowerCase() === "numbers" && o.push(Nr.generate({
      length: 3
    }));
    if (o.length === 0) return "";
    for (let s = 0; s < 5; s++) {
      let a = fl({
        dictionaries: o,
        length: o.length,
        separator: t
      });
      if ((await e.getRefs({
        pattern: `refs/heads/${a}`
      })).length === 0) return a;
    }
    return "";
  }
  async promptForBranchName(e, t, i) {
    let r = c.workspace.getConfiguration("git"),
      o = r.get("branchPrefix"),
      s = r.get("branchWhitespaceChar"),
      a = r.get("branchValidationRegex"),
      l = r.get("branchRandomName.enable", !1);
    if (t) return $r(t, s);
    let u = async () => {
        let C = l ? await this.generateRandomBranchName(e, s) : "";
        return `${o}${C}`;
      },
      d = C => C.startsWith(o) ? [o.length, C.length] : void 0,
      h = C => {
        let S = new RegExp(a),
          k = $r(C, s);
        return S.test(k) ? C === k ? void 0 : {
          message: c.l10n.t('The new branch will be "{0}"', k),
          severity: c.InputBoxValidationSeverity.Info
        } : c.l10n.t("Branch name needs to match regex: {0}", a);
      },
      p = [],
      f = c.window.createInputBox();
    f.placeholder = c.l10n.t("Branch name"), f.prompt = c.l10n.t("Please provide a new branch name"), f.buttons = l ? [{
      iconPath: new c.ThemeIcon("refresh"),
      tooltip: c.l10n.t("Regenerate Branch Name"),
      location: c.QuickInputButtonLocation.Inline
    }] : [], f.value = i ?? (await u()), f.valueSelection = d(f.value), f.validationMessage = h(f.value), f.ignoreFocusOut = !0, f.show();
    let y = await new Promise(C => {
      p.push(f.onDidHide(() => C(void 0))), p.push(f.onDidAccept(() => C(f.value))), p.push(f.onDidChangeValue(S => {
        f.validationMessage = h(S);
      })), p.push(f.onDidTriggerButton(async () => {
        f.value = await u(), f.valueSelection = d(f.value);
      }));
    });
    return j(p), f.dispose(), $r(y || "", s);
  }
  async _branch(e, t, i = !1, r) {
    r = r ?? "HEAD";
    let s = c.workspace.getConfiguration("git").get("showReferenceDetails") === !0;
    if (i) {
      let l = async () => {
          let h = await e.getRefs({
              includeCommitDetails: s
            }),
            p = new At(e, [new Ue(L.Head), new Ue(L.RemoteHead), new Ue(L.Tag)]);
          return [new qn(e), ...p.processRefs(h)];
        },
        u = c.l10n.t("Select a ref to create the branch from"),
        d = await c.window.showQuickPick(l(), {
          placeHolder: u
        });
      if (!d) return;
      d instanceof tt && d.refName && (r = d.refName);
    }
    let a = await this.promptForBranchName(e, t);
    a && (await e.branch(a, !0, r));
  }
  async pickRef(e, t) {
    let i = [],
      r = c.window.createQuickPick();
    r.placeholder = t, r.sortByLabel = !1, r.busy = !0, r.show(), r.items = await e, r.busy = !1;
    let o = await new Promise(s => {
      i.push(r.onDidHide(() => s(void 0))), i.push(r.onDidAccept(() => s(r.activeItems[0])));
    });
    return j(i), r.dispose(), o;
  }
  async deleteBranch(e, t, i) {
    await this._deleteBranch(e, void 0, t, {
      remote: !1,
      force: i
    });
  }
  async deleteBranch2(e, t, i) {
    let r = t?.references?.find(l => l.id === i);
    if (!r) return;
    if (r.id.startsWith("refs/heads/")) {
      if (r.id === e.historyProvider.currentHistoryItemRef?.id) {
        c.window.showInformationMessage(c.l10n.t("The active branch cannot be deleted."));
        return;
      }
      await this._deleteBranch(e, void 0, r.name, {
        remote: !1
      });
      return;
    }
    if (r.id === e.historyProvider.currentHistoryItemRemoteRef?.id) {
      c.window.showInformationMessage(c.l10n.t("The remote branch of the active branch cannot be deleted."));
      return;
    }
    let o = r.name.indexOf("/");
    if (o === -1) return;
    let s = r.name.substring(0, o),
      a = r.name.substring(o + 1);
    await this._deleteBranch(e, s, a, {
      remote: !0
    });
  }
  async deleteRemoteBranch(e) {
    await this._deleteBranch(e, void 0, void 0, {
      remote: !0
    });
  }
  async _deleteBranch(e, t, i, r) {
    let o,
      a = c.workspace.getConfiguration("git").get("showReferenceDetails") === !0;
    if (!r.remote && typeof i == "string") o = l => e.deleteBranch(i, l);else if (r.remote && typeof t == "string" && typeof i == "string") o = l => e.deleteRemoteRef(t, i, {
      force: l
    });else {
      let l = async () => {
          let h = r.remote ? "refs/remotes" : "refs/heads",
            p = await e.getRefs({
              pattern: h,
              includeCommitDetails: a
            }),
            f = r.remote ? [new Ue(L.RemoteHead, Li)] : [new Ue(L.Head, Li)];
          return new At(e, f, {
            skipCurrentBranch: !0,
            skipCurrentBranchRemote: !0
          }).processRefs(p);
        },
        u = r.remote ? c.l10n.t("Select a remote branch to delete") : c.l10n.t("Select a branch to delete"),
        d = await this.pickRef(l(), u);
      if (!(d instanceof Li) || !d.refName) return;
      i = d.refName, o = h => d.run(e, h);
    }
    try {
      await o(r.force);
    } catch (l) {
      if (l.gitErrorCode !== T.BranchNotFullyMerged) throw l;
      let u = c.l10n.t('The branch "{0}" is not fully merged. Delete anyway?', i),
        d = c.l10n.t("Delete Branch");
      (await c.window.showWarningMessage(u, {
        modal: !0
      }, d)) === d && (await o(!0));
    }
  }
  async renameBranch(e) {
    let t = e.HEAD && e.HEAD.name,
      i = await this.promptForBranchName(e, void 0, t);
    if (i) try {
      await e.renameBranch(i);
    } catch (r) {
      switch (r.gitErrorCode) {
        case T.InvalidBranchName:
          c.window.showErrorMessage(c.l10n.t("Invalid branch name"));
          return;
        case T.BranchAlreadyExists:
          c.window.showErrorMessage(c.l10n.t('A branch named "{0}" already exists', i));
          return;
        default:
          throw r;
      }
    }
  }
  async merge(e) {
    let i = c.workspace.getConfiguration("git").get("showReferenceDetails") === !0,
      r = async () => {
        let a = await e.getRefs({
          includeCommitDetails: i
        });
        return new At(e, [new Ue(L.Head, ci), new Ue(L.RemoteHead, ci), new Ue(L.Tag, ci)], {
          skipCurrentBranch: !0,
          skipCurrentBranchRemote: !0
        }).processRefs(a);
      },
      o = c.l10n.t("Select a branch or tag to merge from"),
      s = await this.pickRef(r(), o);
    s instanceof ci && (await s.run(e));
  }
  async abortMerge(e) {
    await e.mergeAbort();
  }
  async rebase(e) {
    let i = c.workspace.getConfiguration("git").get("showReferenceDetails") === !0,
      r = async () => {
        let a = await e.getRefs({
            includeCommitDetails: i
          }),
          u = new At(e, [new Ue(L.Head, ui), new Ue(L.RemoteHead, ui)], {
            skipCurrentBranch: !0,
            skipCurrentBranchRemote: !0
          }).processRefs(a);
        if (e.HEAD?.upstream) {
          let d = a.find(h => h.type === L.RemoteHead && h.name === `${e.HEAD.upstream.remote}/${e.HEAD.upstream.name}`);
          d && u.splice(0, 0, new zn(d));
        }
        return u;
      },
      o = c.l10n.t("Select a branch to rebase onto"),
      s = await this.pickRef(r(), o);
    s instanceof ui && (await s.run(e));
  }
  async createTag(e, t) {
    let i = await c.window.showInputBox({
      placeHolder: c.l10n.t("Tag name"),
      prompt: c.l10n.t("Please provide a tag name"),
      ignoreFocusOut: !0
    });
    if (!i) return;
    let r = await c.window.showInputBox({
        placeHolder: c.l10n.t("Message"),
        prompt: c.l10n.t("Please provide a message to annotate the tag"),
        ignoreFocusOut: !0
      }),
      o = i.replace(/^\.|\/\.|\.\.|~|\^|:|\/$|\.lock$|\.lock\/|\\|\*|\s|^\s*$|\.$/g, "-");
    await e.tag({
      name: o,
      message: r,
      ref: t?.id
    });
  }
  async deleteTag(e) {
    let i = c.workspace.getConfiguration("git").get("showReferenceDetails") === !0,
      r = async () => {
        let a = await e.getRefs({
          pattern: "refs/tags",
          includeCommitDetails: i
        });
        return a.length === 0 ? [{
          label: c.l10n.t("$(info) This repository has no tags.")
        }] : a.map(l => new Jr(l));
      },
      o = c.l10n.t("Select a tag to delete"),
      s = await this.pickRef(r(), o);
    s instanceof Jr && (await s.run(e));
  }
  async migrateWorktreeChanges(e) {
    let t = async () => {
        let d = await e.getWorktrees();
        return d.length === 0 ? [{
          label: c.l10n.t("$(info) This repository has no worktrees.")
        }] : d.map(h => new Fi(h));
      },
      i = c.l10n.t("Select a worktree to migrate changes from"),
      r = await this.pickRef(t(), i);
    if (!r || !(r instanceof Fi)) return;
    let o = this.model.getRepository(r.worktree.path);
    if (!o) return;
    if (o.indexGroup.resourceStates.length === 0 && o.workingTreeGroup.resourceStates.length === 0 && o.untrackedGroup.resourceStates.length === 0) {
      await c.window.showInformationMessage(c.l10n.t("There are no changes in the selected worktree to migrate."));
      return;
    }
    let s = [...o.indexGroup.resourceStates, ...o.workingTreeGroup.resourceStates, ...o.untrackedGroup.resourceStates].map(d => X.relative(o.root, d.resourceUri.fsPath)),
      a = [...e.workingTreeGroup.resourceStates, ...e.untrackedGroup.resourceStates].map(d => X.relative(e.root, d.resourceUri.fsPath)),
      l = s.filter(d => a.includes(d));
    if (l.length > 0) {
      let d = l.join(`
 `),
        h = c.l10n.t(`Your local changes to the following files would be overwritten by merge:
 {0}

Please stage, commit, or stash your changes in the repository before migrating changes.`, d);
      await c.window.showErrorMessage(h, {
        modal: !0
      });
      return;
    }
    await o.createStash(void 0, !0);
    let u = await o.getStashes();
    try {
      await e.applyStash(u[0].index), o.dropStash(u[0].index);
    } catch (d) {
      if (d.gitErrorCode !== T.StashConflict) throw await o.popStash(), d;
      e.isWorktreeMigrating = !0;
      let h = c.l10n.t("There are merge conflicts from migrating changes. Please resolve them before committing."),
        p = c.l10n.t("Show Changes");
      (await c.window.showWarningMessage(h, p)) === p && (await c.commands.executeCommand("workbench.view.scm")), o.dropStash(u[0].index);
    }
  }
  async openWorktreeMergeEditor(e) {
    let t = gn(e),
      i = {
        uri: t.ours,
        title: c.l10n.t("Workspace")
      },
      r = {
        uri: t.theirs,
        title: c.l10n.t("Worktree")
      };
    await c.commands.executeCommand("_open.mergeEditor", {
      base: t.base,
      input1: i,
      input2: r,
      output: e
    });
  }
  async createWorktree(e) {
    if (e = this.model.getRepository(e), e || this.model.repositories.length === 1 && (e = this.model.repositories[0]), !e) {
      let t = this.model.repositories.filter(i => i.kind === "repository" || i.kind === "submodule");
      t.length === 1 && (e = t[0]);
    }
    e || (e = await this.model.pickRepository()), e && (await this._createWorktree(e));
  }
  async _createWorktree(e) {
    let t = c.workspace.getConfiguration("git"),
      i = t.get("branchPrefix"),
      r = t.get("showReferenceDetails") === !0,
      o = new Wr(),
      s = async () => {
        let H = await e.getRefs({
            includeCommitDetails: r
          }),
          _ = new At(e, [new Ue(L.Head), new Ue(L.RemoteHead), new Ue(L.Tag)]).processRefs(H);
        return [o, {
          label: "",
          kind: c.QuickPickItemKind.Separator
        }, ..._];
      },
      a = c.l10n.t("Select a branch or tag to create the new worktree from"),
      l = await this.pickRef(s(), a);
    if (!l) return;
    let u,
      d,
      h = !1;
    if (l === o) {
      if (u = await this.promptForBranchName(e), !u) return;
      e.HEAD?.commit ? d = "HEAD" : (h = !0, d = void 0);
    } else {
      if (!(l instanceof tt) || !l.refName) return;
      if (l.refName === e.HEAD?.name) {
        let H = c.l10n.t('Branch "{0}" is already checked out in the current repository.', l.refName),
          W = c.l10n.t("Create New Branch");
        if ((await c.window.showWarningMessage(H, {
          modal: !0
        }, W)) === W) {
          if (u = await this.promptForBranchName(e), !u) return;
          e.HEAD?.commit ? d = "HEAD" : (h = !0, d = void 0);
        } else return;
      } else {
        let H = e.worktrees.find(W => W.ref === l.refId);
        if (H) {
          let W = c.l10n.t('Branch "{0}" is already checked out in the worktree at "{1}".', l.refName, H.path);
          await this.handleWorktreeConflict(H.path, W);
          return;
        }
        d = l.refName;
      }
    }
    let p = u ?? d ?? "orphan",
      f = p.startsWith(i) ? p.substring(i.length).replace(/\//g, "-") : p.replace(/\//g, "-"),
      y = async () => {
        let H = this.globalState.get(`${v.WORKTREE_ROOT_KEY}:${e.root}`),
          W = H ? c.Uri.file(H) : c.Uri.file(X.dirname(e.root)),
          _ = await c.window.showOpenDialog({
            defaultUri: W,
            canSelectFiles: !1,
            canSelectFolders: !0,
            canSelectMany: !1,
            openLabel: c.l10n.t("Select as Worktree Destination")
          });
        if (!(!_ || _.length === 0)) return X.join(_[0].fsPath, f);
      },
      C = H => !H || !f ? void 0 : [H.length - f.length, H.length],
      S = H => e.worktrees.find(_ => z(X.normalize(_.path), X.normalize(H))) ? {
        message: c.l10n.t('A worktree already exists at "{0}".', H),
        severity: c.InputBoxValidationSeverity.Warning
      } : void 0,
      k = this.globalState.get(`${v.WORKTREE_ROOT_KEY}:${e.root}`),
      G = k ? X.join(k, f) : X.join(X.dirname(e.root), `${X.basename(e.root)}.worktrees`, f),
      I = [],
      x = c.window.createInputBox();
    I.push(x), x.placeholder = c.l10n.t("Worktree path"), x.prompt = c.l10n.t("Please provide a worktree path"), x.value = G, x.valueSelection = C(x.value), x.validationMessage = S(x.value), x.ignoreFocusOut = !0, x.buttons = [{
      iconPath: new c.ThemeIcon("folder"),
      tooltip: c.l10n.t("Select Worktree Destination"),
      location: c.QuickInputButtonLocation.Inline
    }], x.show();
    let M = await new Promise(H => {
      I.push(x.onDidHide(() => H(void 0))), I.push(x.onDidAccept(() => H(x.value))), I.push(x.onDidChangeValue(W => {
        x.validationMessage = S(W);
      })), I.push(x.onDidTriggerButton(async () => {
        x.value = (await y()) ?? "", x.valueSelection = C(x.value);
      }));
    });
    if (j(I), !!M) try {
      await e.addWorktree({
        path: M,
        branch: u,
        commitish: d,
        orphan: h
      });
      let H = X.dirname(M);
      H !== k && this.globalState.update(`${v.WORKTREE_ROOT_KEY}:${e.root}`, H);
    } catch (H) {
      if (H.gitErrorCode === T.WorktreeAlreadyExists) await this.handleWorktreeAlreadyExists(H);else if (H.gitErrorCode === T.WorktreeBranchAlreadyUsed) await this.handleWorktreeBranchAlreadyUsed(H);else throw H;
      return;
    }
  }
  async handleWorktreeBranchAlreadyUsed(e) {
    let t = e.stderr.match(/fatal: '([^']+)' is already used by worktree at '([^']+)'/);
    if (!t) return;
    let [, i, r] = t,
      o = c.l10n.t('Branch "{0}" is already checked out in the worktree at "{1}".', i, r);
    await this.handleWorktreeConflict(r, o);
  }
  async handleWorktreeAlreadyExists(e) {
    let t = e.stderr.match(/fatal: '([^']+)'/);
    if (!t) return;
    let [, i] = t,
      r = c.l10n.t('A worktree already exists at "{0}".', i);
    await this.handleWorktreeConflict(i, r);
  }
  async handleWorktreeConflict(e, t) {
    await this.model.openRepository(e, !0);
    let i = this.model.getRepository(e);
    if (!i) return;
    let r = c.l10n.t("Open Worktree in Current Window"),
      o = c.l10n.t("Open Worktree in New Window"),
      s = await c.window.showWarningMessage(t, {
        modal: !0
      }, r, o);
    s === r ? await this.openWorktreeInCurrentWindow(i) : s === o && (await this.openWorktreeInNewWindow(i));
  }
  async deleteWorktree(e) {
    if (!e.dotGit.commonPath) return;
    let t = this.model.getRepository(X.dirname(e.dotGit.commonPath));
    if (!t) {
      await c.window.showErrorMessage(c.l10n.t("You cannot delete the worktree you are currently in. Please switch to the main repository first."), {
        modal: !0
      });
      return;
    }
    try {
      await t.deleteWorktree(e.root);
    } catch (i) {
      if (i.gitErrorCode === T.WorktreeContainsChanges) {
        let r = c.l10n.t("Force Delete"),
          o = c.l10n.t("The worktree contains modified or untracked files. Do you want to force delete?");
        (await c.window.showWarningMessage(o, {
          modal: !0
        }, r)) === r ? await t.deleteWorktree(e.root, {
          force: !0
        }) : await this.model.openRepository(e.root);
        return;
      }
      throw i;
    }
  }
  async deleteWorktreeFromPalette(e) {
    let t = async () => {
        let o = await e.getWorktrees();
        return o.length === 0 ? [{
          label: c.l10n.t("$(info) This repository has no worktrees.")
        }] : o.map(s => new zr(s));
      },
      i = c.l10n.t("Select a worktree to delete"),
      r = await this.pickRef(t(), i);
    r instanceof zr && (await r.run(e));
  }
  async openWorktreeInCurrentWindow(e) {
    if (!e) return;
    let t = c.Uri.file(e.root);
    await c.commands.executeCommand("vscode.openFolder", t, {
      forceReuseWindow: !0
    });
  }
  async openWorktreeInNewWindow(e) {
    if (!e) return;
    let t = c.Uri.file(e.root);
    await c.commands.executeCommand("vscode.openFolder", t, {
      forceNewWindow: !0
    });
  }
  async deleteTag2(e, t, i) {
    let r = t?.references?.find(o => o.id === i);
    r && (await e.deleteTag(r.name));
  }
  async deleteRemoteTag(e) {
    let t = e.remotes.filter(a => a.pushUrl !== void 0).map(a => new Gi(e, a));
    if (t.length === 0) {
      c.window.showErrorMessage(c.l10n.t("Your repository has no remotes configured to push to."));
      return;
    }
    let i = t[0].remoteName;
    if (t.length > 1) {
      let a = c.l10n.t("Select a remote to delete a tag from"),
        l = await c.window.showQuickPick(t, {
          placeHolder: a
        });
      if (!l) return;
      i = l.remoteName;
    }
    let r = async () => {
        let a = await e.getRemoteRefs(i, {
            tags: !0
          }),
          l = new Set(),
          u = [];
        for (let d of a) {
          let h = (d.name ?? "").replace(/\^{}$/, "");
          l.has(h) || (u.push({
            ...d,
            name: h
          }), l.add(h));
        }
        return u.length === 0 ? [{
          label: c.l10n.t('$(info) Remote "{0}" has no tags.', i)
        }] : u.map(d => new Vr(d));
      },
      o = c.l10n.t("Select a remote tag to delete"),
      s = await c.window.showQuickPick(r(), {
        placeHolder: o
      });
    s instanceof Vr && (await s.run(e, i));
  }
  async fetch(e) {
    if (e.remotes.length === 0) {
      c.window.showWarningMessage(c.l10n.t("This repository has no remotes configured to fetch from."));
      return;
    }
    if (e.remotes.length === 1) {
      await e.fetchDefault();
      return;
    }
    let t = e.remotes.map(o => new Gi(e, o));
    if (e.HEAD?.upstream?.remote) {
      let o = t.findIndex(s => s.remoteName === e.HEAD.upstream.remote);
      o !== -1 && t.splice(0, 0, ...t.splice(o, 1));
    }
    let i = c.window.createQuickPick();
    i.placeholder = c.l10n.t("Select a remote to fetch"), i.canSelectMany = !1, i.items = [...t, {
      label: "",
      kind: c.QuickPickItemKind.Separator
    }, new Qn(e)], i.show();
    let r = await new Promise(o => {
      i.onDidAccept(() => o(i.activeItems[0])), i.onDidHide(() => o(void 0));
    });
    i.hide(), r && (await r.run());
  }
  async fetchPrune(e) {
    if (e.remotes.length === 0) {
      c.window.showWarningMessage(c.l10n.t("This repository has no remotes configured to fetch from."));
      return;
    }
    await e.fetchPrune();
  }
  async fetchAll(e) {
    if (e.remotes.length === 0) {
      c.window.showWarningMessage(c.l10n.t("This repository has no remotes configured to fetch from."));
      return;
    }
    await e.fetchAll();
  }
  async fetchRef(e, t) {
    if (t = t ?? e?.historyProvider.currentHistoryItemRemoteRef?.id, !e || !t) return;
    let i = await e.getBranch(t);
    await e.fetch({
      remote: i.remote,
      ref: i.name
    });
  }
  async pullFrom(e) {
    let t = e.remotes;
    if (t.length === 0) {
      c.window.showWarningMessage(c.l10n.t("Your repository has no remotes configured to pull from."));
      return;
    }
    let i = t[0].name;
    if (t.length > 1) {
      let l = t.filter(h => h.fetchUrl !== void 0).map(h => ({
          label: h.name,
          description: h.fetchUrl
        })),
        u = c.l10n.t("Pick a remote to pull the branch from"),
        d = await c.window.showQuickPick(l, {
          placeHolder: u
        });
      if (!d) return;
      i = d.label;
    }
    let r = async () => (await e.getRefs({
        pattern: `refs/remotes/${i}/`
      })).map(u => new tt(u)),
      o = c.l10n.t("Pick a branch to pull from"),
      s = await this.pickRef(r(), o);
    if (!s || !s.refName) return;
    let a = i.length;
    await e.pullFrom(!1, i, s.refName.slice(a + 1));
  }
  async pull(e) {
    if (e.remotes.length === 0) {
      c.window.showWarningMessage(c.l10n.t("Your repository has no remotes configured to pull from."));
      return;
    }
    await e.pull(e.HEAD);
  }
  async pullRebase(e) {
    if (e.remotes.length === 0) {
      c.window.showWarningMessage(c.l10n.t("Your repository has no remotes configured to pull from."));
      return;
    }
    await e.pullWithRebase(e.HEAD);
  }
  async pullRef(e, t) {
    if (t = t ?? e?.historyProvider.currentHistoryItemRemoteRef?.id, !e || !t) return;
    let i = await e.getBranch(t);
    await e.pullFrom(!1, i.remote, i.name);
  }