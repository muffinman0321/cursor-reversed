constructor(e, t, i, r, o) {
    this.git = e;
    this.model = t;
    this.globalState = i;
    this.logger = r;
    this.telemetryReporter = o;
    this.commandErrors = new es();
    this.disposables = Pl.map(({
      commandId: s,
      key: a,
      method: l,
      options: u
    }) => {
      let d = this.createCommand(s, a, l, u);
      return c.commands.registerCommand(s, d);
    }), this.disposables.push(c.workspace.registerTextDocumentContentProvider("git-output", this.commandErrors));
  }
  static {
    this.WORKTREE_ROOT_KEY = "worktreeRoot";
  }
  showOutput() {
    this.logger.show();
  }
  async refresh(e) {
    await e.refresh();
  }
  async rescan() {
    await this.model.rescanRepositories();
  }
  async openResource(e) {
    this.model.getRepository(e.resourceUri) && (await e.open());
  }
  async openChanges(e) {
    for (let t of [...e.workingTreeGroup.resourceStates, ...e.untrackedGroup.resourceStates]) t.type === m.DELETED || t.type === m.DELETED_BY_THEM || t.type === m.DELETED_BY_US || t.type === m.BOTH_DELETED || c.commands.executeCommand("vscode.open", t.resourceUri, {
      background: !0,
      preview: !1
    });
  }
  getActiveFileUri(e) {
    if (e) return e;
    let t = c.window.tabGroups.activeTabGroup.activeTab;
    if (t?.input instanceof c.TabInputText) return t.input.uri;
  }
  async openMergeEditor(e) {
    if (e === void 0 && c.window.tabGroups.activeTabGroup.activeTab?.input instanceof c.TabInputText && (e = c.window.tabGroups.activeTabGroup.activeTab.input.uri), !(e instanceof c.Uri)) return;
    let t = this.model.getRepository(e);
    if (!t) return;
    let i = !!t.rebaseCommit,
      r = gn(e),
      o = !1;
    try {
      let d = await c.workspace.openTextDocument(e);
      o = u(d)?.incomingChangeLabel === "Stashed changes";
    } catch (d) {
      console.error(d);
    }
    let s = {
        uri: r.ours,
        title: c.l10n.t("Current")
      },
      a = {
        uri: r.theirs,
        title: c.l10n.t("Incoming")
      };
    o && (a.title = c.l10n.t("Stashed Changes"));
    try {
      let [d, h, p] = await Promise.all([t.getCommit("HEAD"), i ? t.getCommit("REBASE_HEAD") : t.getCommit("MERGE_HEAD"), await t.diffBetween(i ? "REBASE_HEAD" : "MERGE_HEAD", "HEAD")]),
        f = p?.find(y => y.uri.fsPath === e.fsPath);
      s.detail = d.refNames.map(y => y.replace(/^HEAD ->/, "")).join(", "), s.description = "$(git-commit) " + d.hash.substring(0, 7), s.uri = Z(e, d.hash), a.detail = h.refNames.join(", "), a.description = "$(git-commit) " + h.hash.substring(0, 7), f ? a.uri = Z(f.originalUri, h.hash) : a.uri = Z(e, h.hash);
    } catch (d) {
      console.error("FAILED to read HEAD, MERGE_HEAD commits"), console.error(d);
    }
    let l = {
      base: r.base,
      input1: i ? s : a,
      input2: i ? a : s,
      output: e
    };
    await c.commands.executeCommand("_open.mergeEditor", l);
    function u(d) {
      let h = "<<<<<<<",
        p = ">>>>>>>",
        f = !1,
        y = "",
        C = "",
        S = !1;
      for (let k = 0; k < d.lineCount; k++) {
        let G = d.lineAt(k).text;
        if (!f) G.startsWith(h) && (y = G.substring(h.length).trim(), f = !0, S = !0);else if (G.startsWith(p)) {
          C = G.substring(h.length).trim(), f = !1;
          break;
        }
      }
      if (S) return {
        currentChangeLabel: y,
        incomingChangeLabel: C
      };
    }
  }
  async resolveAllConflictsInChat(e) {
    if (e = this.getActiveFileUri(e), !e) return;
    let t = this.model.getRepository(e);
    if (!t) return;
    let i = t.mergeGroup.resourceStates;
    if (!i || i.length === 0) return;
    let r = {
      repositoryUri: c.Uri.file(t.root).toString(),
      conflictedFiles: i.map(o => ({
        filePath: c.workspace.asRelativePath(o.resourceUri),
        uri: o.resourceUri.toString()
      })),
      fileCount: i.length
    };
    await c.commands.executeCommand("composer.resolveAllConflictsInChat", r);
  }
  async cloneRepository(e, t, i = {}) {
    if ((!e || typeof e != "string") && (e = await Un({
      providerLabel: o => c.l10n.t("Clone from {0}", o.name),
      urlLabel: c.l10n.t("Clone from URL")
    })), !e) {
      this.telemetryReporter.sendTelemetryEvent("clone", {
        outcome: "no_URL"
      });
      return;
    }
    e = e.trim().replace(/^git\s+clone\s+/, "");
    let r = i.displayUrl ?? e;
    if (!t) {
      let s = c.workspace.getConfiguration("git").get("defaultCloneDirectory") || Mi.homedir();
      s = s.replace(/^~/, Mi.homedir());
      let a = await c.window.showOpenDialog({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1,
        defaultUri: c.Uri.file(s),
        title: c.l10n.t("Choose a folder to clone {0} into", r),
        openLabel: c.l10n.t("Select as Repository Destination")
      });
      if (!a || a.length === 0) {
        this.telemetryReporter.sendTelemetryEvent("clone", {
          outcome: "no_directory"
        });
        return;
      }
      t = a[0].fsPath;
    }
    try {
      let o = {
          location: c.ProgressLocation.Notification,
          title: c.l10n.t('Cloning git repository "{0}"...', r),
          cancellable: !0
        },
        s = await c.window.withProgress(o, (p, f) => this.git.clone(e, {
          parentPath: t,
          progress: p,
          recursive: i.recursive,
          ref: i.ref,
          httpExtraHeader: i.httpExtraHeader
        }, f)),
        a = c.workspace.getConfiguration("git"),
        l = i.openAfterClone === !1 ? "never" : a.get("openAfterClone"),
        u;
      (C => (C[C.Open = 0] = "Open", C[C.OpenNewWindow = 1] = "OpenNewWindow", C[C.AddToWorkspace = 2] = "AddToWorkspace"))(u ||= {});
      let d;
      if (l === "always" ? d = 0 : l === "alwaysNewWindow" ? d = 1 : l === "whenNoFolderOpen" && !c.workspace.workspaceFolders && (d = 0), d === void 0 && l !== "never") {
        let p = c.l10n.t("Would you like to open the cloned repository?"),
          f = c.l10n.t("Open"),
          y = c.l10n.t("Open in New Window"),
          C = [f, y],
          S = c.l10n.t("Add to Workspace");
        c.workspace.workspaceFolders && (p = c.l10n.t("Would you like to open the cloned repository, or add it to the current workspace?"), C.push(S));
        let k = await c.window.showInformationMessage(p, {
          modal: !0
        }, ...C);
        d = k === f ? 0 : k === y ? 1 : k === S ? 2 : void 0;
      }
      this.telemetryReporter.sendTelemetryEvent("clone", {
        outcome: "success"
      }, {
        openFolder: d === 0 || d === 1 ? 1 : 0
      });
      let h = c.Uri.file(s);
      return d === 0 ? c.commands.executeCommand("vscode.openFolder", h, {
        forceReuseWindow: !0
      }) : d === 2 ? c.workspace.updateWorkspaceFolders(c.workspace.workspaceFolders.length, 0, {
        uri: h
      }) : d === 1 && c.commands.executeCommand("vscode.openFolder", h, {
        forceNewWindow: !0
      }), s;
    } catch (o) {
      if (/already exists and is not an empty directory/.test(o && o.stderr || "")) this.telemetryReporter.sendTelemetryEvent("clone", {
        outcome: "directory_not_empty"
      });else {
        if (/Cancelled/i.test(o && (o.message || o.stderr || ""))) return;
        this.telemetryReporter.sendTelemetryEvent("clone", {
          outcome: "error"
        });
      }
      throw o;
    }
  }
  getRepositoriesWithRemote(e) {
    return e.reduce((t, i) => {
      let r = i.remotes.find(o => o.name === i.HEAD?.upstream?.remote);
      return r?.pushUrl && t.push({
        repository: i,
        label: r.pushUrl
      }), t;
    }, []);
  }
  async continueInLocalClone() {
    if (this.model.repositories.length === 0) return;
    let e = this.getRepositoriesWithRemote(this.model.repositories);
    if (e.length === 0) {
      let o = this.model.repositories.length === 1 ? {
        repository: this.model.repositories[0]
      } : await c.window.showQuickPick(this.model.repositories.map(s => ({
        repository: s,
        label: s.root
      })), {
        canPickMany: !1,
        placeHolder: c.l10n.t("Choose which repository to publish")
      });
      if (!o || (await this.publish(o.repository), e = this.getRepositoriesWithRemote([o.repository]), e.length === 0)) return;
    }
    let t = e[0];
    if (e.length > 1) {
      let o = await c.window.showQuickPick(e, {
        canPickMany: !1,
        placeHolder: c.l10n.t("Choose which repository to clone")
      });
      if (o === void 0) return;
      t = o;
    }
    let i = t.label,
      r = t.repository.HEAD?.upstream?.name;
    if (i !== void 0) {
      let o = `${c.env.uriScheme}://vscode.git/clone?url=${encodeURIComponent(i)}`,
        s = c.env.uiKind === c.UIKind.Web,
        a = c.env.remoteName !== void 0;
      if (s || a) {
        if (r !== void 0 && (o += `&ref=${encodeURIComponent(r)}`), s) return c.Uri.parse(o);
        if (a) return o += "&windowId=_blank", c.Uri.parse(o);
      }
      this.clone(i, void 0, {
        ref: r
      });
    }
  }
  async clone(e, t, i) {
    return this.cloneRepository(e, t, i);
  }
  async cloneRecursive(e, t) {
    await this.cloneRepository(e, t, {
      recursive: !0
    });
  }
  async init(e = !1) {
    let t,
      i = !0;
    if (c.workspace.workspaceFolders) if (e && c.workspace.workspaceFolders.length === 1) t = c.workspace.workspaceFolders[0].uri.fsPath, i = !1;else {
      let y = c.l10n.t("Pick workspace folder to initialize git repo in"),
        C = {
          label: c.l10n.t("Choose Folder...")
        },
        S = [...c.workspace.workspaceFolders.map(G => ({
          label: G.name,
          description: G.uri.fsPath,
          folder: G
        })), C],
        k = await c.window.showQuickPick(S, {
          placeHolder: y,
          ignoreFocusOut: !0
        });
      if (k) k.folder && (t = k.folder.uri.fsPath, i = !1);else return;
    }
    if (!t) {
      let y = c.Uri.file(Mi.homedir()),
        C = c.workspace.workspaceFolders && c.workspace.workspaceFolders.length > 0 ? c.Uri.file(c.workspace.workspaceFolders[0].uri.fsPath) : y,
        S = await c.window.showOpenDialog({
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          defaultUri: C,
          openLabel: c.l10n.t("Initialize Repository")
        });
      if (!S || S.length === 0) return;
      let k = S[0];
      if (y.toString().startsWith(k.toString())) {
        let G = c.l10n.t("Initialize Repository");
        if ((await c.window.showWarningMessage(c.l10n.t('This will create a Git repository in "{0}". Are you sure you want to continue?', k.fsPath), G)) !== G) return;
      }
      t = k.fsPath, c.workspace.workspaceFolders && c.workspace.workspaceFolders.some(G => G.uri.toString() === k.toString()) && (i = !1);
    }
    let r = c.workspace.getConfiguration("git"),
      o = r.get("defaultBranchName", "main"),
      s = r.get("branchWhitespaceChar", "-");
    await this.git.init(t, {
      defaultBranch: $r(o, s)
    });
    let a = c.l10n.t("Would you like to open the initialized repository?"),
      l = c.l10n.t("Open"),
      u = c.l10n.t("Open in New Window"),
      d = [l, u];
    if (!i) {
      await this.model.openRepository(t);
      return;
    }
    let h = c.l10n.t("Add to Workspace");
    c.workspace.workspaceFolders && (a = c.l10n.t("Would you like to open the initialized repository, or add it to the current workspace?"), d.push(h));
    let p = await c.window.showInformationMessage(a, ...d),
      f = c.Uri.file(t);
    p === l ? c.commands.executeCommand("vscode.openFolder", f) : p === h ? c.workspace.updateWorkspaceFolders(c.workspace.workspaceFolders.length, 0, {
      uri: f
    }) : p === u ? c.commands.executeCommand("vscode.openFolder", f, !0) : await this.model.openRepository(t);
  }
  async openRepository(e) {
    if (!e) {
      let t = await c.window.showOpenDialog({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1,
        defaultUri: c.Uri.file(Mi.homedir()),
        openLabel: c.l10n.t("Open Repository")
      });
      if (!t || t.length === 0) return;
      e = t[0].fsPath;
    }
    await this.model.openRepository(e, !0);
  }
  async reopenClosedRepositories() {
    if (this.model.closedRepositories.length === 0) return;
    let e = [],
      t = c.l10n.t("Reopen Closed Repositories"),
      i = c.l10n.t("Pick a repository to reopen"),
      o = {
        label: c.l10n.t("All Repositories")
      },
      s = this.model.closedRepositories.sort($n).map(u => new Hi(u)),
      a = this.model.closedRepositories.length === 1 ? [...s] : [...s, {
        label: "",
        kind: c.QuickPickItemKind.Separator
      }, o],
      l = await c.window.showQuickPick(a, {
        title: t,
        placeHolder: i
      });
    if (l) {
      l === o ? e.push(...this.model.closedRepositories.values()) : e.push(l.path);
      for (let u of e) await this.model.openRepository(u, !0);
    }
  }
  async close(e, ...t) {
    let i = t.map(r => this.model.getRepository(r)).filter(Ho);
    for (let r of [e, ...i]) this.model.close(r);
  }
  async closeOtherRepositories(e, ...t) {
    let i = t.map(o => this.model.getRepository(o)).filter(Ho),
      r = [e, ...i];
    for (let o of this.model.repositories) r.includes(o) || this.model.close(o);
  }
  async openFile(e, ...t) {
    let i = e instanceof Q,
      r;
    if (e instanceof c.Uri) et(e) ? r = [c.Uri.file(He(e).path)] : e.scheme === "file" && (r = [e]);else {
      let u = e;
      u instanceof Q || (u = this.getSCMResource()), u ? r = [u, ...t].filter(d => d.type !== m.DELETED && d.type !== m.INDEX_DELETED).map(d => d.resourceUri) : c.window.activeTextEditor && (r = [c.window.activeTextEditor.document.uri]);
    }
    if (!r) return;
    let o = c.window.activeTextEditor,
      s = o?.visibleRanges,
      a = o?.document.uri,
      l = o?.selection;
    for (let u of r) {
      let d = {
        preserveFocus: i,
        preview: !1,
        viewColumn: c.ViewColumn.Active
      };
      await c.commands.executeCommand("vscode.open", u, {
        ...d,
        override: e instanceof Q && e.type === m.BOTH_MODIFIED ? !1 : void 0
      });
      let h = c.window.activeTextEditor?.document;
      if (!(h?.uri.toString() !== u.toString() || !o || !a || !l) && a.path === u.path && h) {
        d.selection = l;
        let p = await c.window.showTextDocument(h, d);
        if (s && s.length > 0) {
          let f = s[0];
          l && s.length > 1 && (f = s.find(y => y.intersection(l)) ?? f), p.revealRange(f);
        }
      }
    }
  }
  async openFile2(e, ...t) {
    this.openFile(e, ...t);
  }
  async openHEADFile(e) {
    let t,
      i = !(e instanceof Q);
    if (e instanceof Q ? t = e : e instanceof c.Uri ? t = this.getSCMResource(e) : t = this.getSCMResource(), !t) return;
    let r = t.leftUri,
      s = `${X.basename(t.resourceUri.fsPath)} (HEAD)`;
    if (!r) {
      c.window.showWarningMessage(c.l10n.t('HEAD version of "{0}" is not available.', X.basename(t.resourceUri.fsPath)));
      return;
    }
    let a = {
      preview: i
    };
    return await c.commands.executeCommand("vscode.open", r, a, s);
  }
  async openChange(e, ...t) {
    let i;
    if (e instanceof c.Uri) {
      let r = this.getSCMResource(e);
      r !== void 0 && (i = [r]);
    } else {
      let r;
      e instanceof Q ? r = e : r = this.getSCMResource(), r && (i = [...t, r]);
    }
    if (i) for (let r of i) await r.openChange();
  }
  async compareWithWorkspace(e) {
    if (!e) return;
    let t = this.model.getRepository(e.resourceUri);
    if (!t || !t.dotGit.commonPath) return;
    let i = X.dirname(t.dotGit.commonPath),
      r = X.relative(t.root, e.resourceUri.fsPath),
      o = c.Uri.file(X.join(i, r)),
      s = e.resourceUri,
      a = Z(o, "HEAD");
    await c.commands.executeCommand("_open.mergeEditor", {
      base: a,
      input1: {
        uri: o,
        title: c.l10n.t("Workspace"),
        description: X.basename(i)
      },
      input2: {
        uri: s,
        title: c.l10n.t("Worktree"),
        description: X.basename(t.root)
      },
      output: o
    });
  }
  async rename(e, t) {
    if (t = t ?? c.window.activeTextEditor?.document.uri, !t) return;
    let i = Ot(e.root, t.fsPath),
      r = await c.window.showInputBox({
        value: i,
        valueSelection: [i.length - X.basename(i).length, i.length]
      });
    r = r?.trim(), r && (await e.move(i, r), await c.commands.executeCommand("workbench.action.closeActiveEditor"), await c.commands.executeCommand("vscode.open", c.Uri.file(X.join(e.root, r)), {
      viewColumn: c.ViewColumn.Active
    }));
  }
  async stage(...e) {
    if (this.logger.debug(`[CommandCenter][stage] git.stage ${e.length} `), e = e.filter(d => !!d), e.length === 0 || e[0] && !(e[0].resourceUri instanceof c.Uri)) {
      let d = this.getSCMResource();
      if (this.logger.debug(`[CommandCenter][stage] git.stage.getSCMResource ${d ? d.resourceUri.toString() : null} `), !d) return;
      e = [d];
    }
    let t = e.filter(d => d instanceof Q),
      {
        resolved: i,
        unresolved: r,
        deletionConflicts: o
      } = await Dl(t);
    if (r.length > 0) {
      let d = r.length > 1 ? c.l10n.t("Are you sure you want to stage {0} files with merge conflicts?", r.length) : c.l10n.t("Are you sure you want to stage {0} with merge conflicts?", X.basename(r[0].resourceUri.fsPath)),
        h = c.l10n.t("Yes");
      if ((await c.window.showWarningMessage(d, {
        modal: !0
      }, h)) !== h) return;
    }
    try {
      await this.runByRepository(o.map(d => d.resourceUri), async (d, h) => {
        for (let p of h) await this._stageDeletionConflict(d, p);
      });
    } catch (d) {
      if (/Cancelled/.test(d.message)) return;
      throw d;
    }
    let s = t.filter(d => d.resourceGroupType === 2),
      a = t.filter(d => d.resourceGroupType === 3),
      l = [...s, ...a, ...i, ...r];
    if (this.logger.debug(`[CommandCenter][stage] git.stage.scmResources ${l.length} `), !l.length) return;
    let u = l.map(d => d.resourceUri);
    await this.runByRepository(u, async (d, h) => d.add(h));
  }
  async stageAll(e) {
    let i = [...e.workingTreeGroup.resourceStates, ...e.untrackedGroup.resourceStates].map(r => r.resourceUri);
    if (i.length > 0) {
      let o = c.workspace.getConfiguration("git", c.Uri.file(e.root)).get("untrackedChanges");
      await e.add(i, o === "mixed" ? void 0 : {
        update: !0
      });
    }
  }
  async _stageDeletionConflict(e, t) {
    let i = t.toString(),
      r = e.mergeGroup.resourceStates.filter(o => o.resourceUri.toString() === i)[0];
    if (r) {
      if (r.type === m.DELETED_BY_THEM) {
        let o = c.l10n.t("Keep Our Version"),
          s = c.l10n.t("Delete File"),
          a = await c.window.showInformationMessage(c.l10n.t(`File "{0}" was deleted by them and modified by us.

What would you like to do?`, X.basename(t.fsPath)), {
            modal: !0
          }, o, s);
        if (a === o) await e.add([t]);else if (a === s) await e.rm([t]);else throw new Error("Cancelled");
      } else if (r.type === m.DELETED_BY_US) {
        let o = c.l10n.t("Keep Their Version"),
          s = c.l10n.t("Delete File"),
          a = await c.window.showInformationMessage(c.l10n.t(`File "{0}" was deleted by us and modified by them.

What would you like to do?`, X.basename(t.fsPath)), {
            modal: !0
          }, o, s);
        if (a === o) await e.add([t]);else if (a === s) await e.rm([t]);else throw new Error("Cancelled");
      }
    }
  }
  async stageAllTracked(e) {
    let i = e.workingTreeGroup.resourceStates.filter(r => r.type !== m.UNTRACKED && r.type !== m.IGNORED).map(r => r.resourceUri);
    await e.add(i);
  }
  async stageAllUntracked(e) {
    let i = [...e.workingTreeGroup.resourceStates, ...e.untrackedGroup.resourceStates].filter(r => r.type === m.UNTRACKED || r.type === m.IGNORED).map(r => r.resourceUri);
    await e.add(i);
  }
  async stageAllMerge(e) {
    let t = e.mergeGroup.resourceStates.filter(a => a instanceof Q),
      {
        merge: i,
        unresolved: r,
        deletionConflicts: o
      } = await Dl(t);
    try {
      for (let a of o) await this._stageDeletionConflict(e, a.resourceUri);
    } catch (a) {
      if (/Cancelled/.test(a.message)) return;
      throw a;
    }
    if (r.length > 0) {
      let a = r.length > 1 ? c.l10n.t("Are you sure you want to stage {0} files with merge conflicts?", i.length) : c.l10n.t("Are you sure you want to stage {0} with merge conflicts?", X.basename(i[0].resourceUri.fsPath)),
        l = c.l10n.t("Yes");
      if ((await c.window.showWarningMessage(a, {
        modal: !0
      }, l)) !== l) return;
    }
    let s = t.map(a => a.resourceUri);
    s.length > 0 && (await e.add(s));
  }
  async stageChange(e, t, i) {
    if (!e) return;
    let r = c.window.visibleTextEditors.filter(s => s.document.uri.toString() === e.toString())[0];
    if (!r) return;
    await this._stageChanges(r, [t[i]]);
    let o = t[i].modifiedStartLineNumber;
    r.selections = [new c.Selection(o, 0, o, 0)];
  }
  async diffStageHunk(e) {
    e ? this.diffStageHunkOrSelection(e) : await this.stageHunkAtCursor();
  }
  async diffStageSelection(e) {
    this.diffStageHunkOrSelection(e);
  }
  async diffStageHunkOrSelection(e) {
    if (!e) return;
    let t = e.modifiedUri,
      i;
    if (!t) {
      let o = c.window.activeTextEditor;
      if (!o) return;
      i = o.document, t = i.uri;
    }
    if (t.scheme !== "file") return;
    i || (i = await c.workspace.openTextDocument(t));
    let r = e.originalWithModifiedChanges;
    await this.runByRepository(t, async (o, s) => await o.stage(s, r, i.encoding));
  }
  async stageHunkAtCursor() {
    let e = c.window.activeTextEditor;
    if (!e) return;
    let t = li(e);
    if (!t) return;
    let i = _i(t),
      r = e.document,
      o = e.selection.active,
      s = i.find(a => Ur(r, a).contains(o));
    if (!s) {
      c.window.showInformationMessage(c.l10n.t("No hunk found at cursor position."));
      return;
    }
    await this._stageChanges(e, [s]);
  }
  async stageSelectedChanges() {
    let e = c.window.activeTextEditor;
    if (!e) return;
    let t = li(e);
    if (!t) return;
    let i = _i(t);
    this.logger.trace(`[CommandCenter][stageSelectedChanges] diffInformation: ${JSON.stringify(t)}`), this.logger.trace(`[CommandCenter][stageSelectedChanges] diffInformation changes: ${JSON.stringify(i)}`);
    let r = e.document,
      o = Hn(e.selections, r),
      s = i.map(a => o.reduce((l, u) => l || Nn(r, a, u), null)).filter(a => !!a);
    if (this.logger.trace(`[CommandCenter][stageSelectedChanges] selectedChanges: ${JSON.stringify(s)}`), !s.length) {
      c.window.showInformationMessage(c.l10n.t("The selection range does not contain any changes."));
      return;
    }
    await this._stageChanges(e, s);
  }
  async stageFile(e) {
    if (e = e ?? c.window.activeTextEditor?.document.uri, !e) return;
    let t = this.model.getRepository(e);
    if (!t) return;
    let i = [...t.workingTreeGroup.resourceStates, ...t.untrackedGroup.resourceStates].filter(r => r.multiFileDiffEditorModifiedUri?.toString() === e.toString()).map(r => r.resourceUri);
    i.length !== 0 && (await t.add(i));
  }
  async acceptMerge(e) {
    let {
      activeTab: t
    } = c.window.tabGroups.activeTabGroup;
    if (!t || !(t.input instanceof c.TabInputTextMerge)) return;
    let i = t.input.result,
      r = this.model.getRepository(i);
    if (!r) {
      console.log(`FAILED to complete merge because uri ${i.toString()} doesn't belong to any repository`);
      return;
    }
    (await c.commands.executeCommand("mergeEditor.acceptMerge")).successful && (await r.add([i]), await c.commands.executeCommand("workbench.view.scm"));
  }
  async runGitMergeNoDiff3() {
    await this.runGitMerge(!1);
  }
  async runGitMergeDiff3() {
    await this.runGitMerge(!0);
  }
  async runGitMerge(e) {
    let {
      activeTab: t
    } = c.window.tabGroups.activeTabGroup;
    if (!t) return;
    let i = t.input;
    if (!(i instanceof c.TabInputTextMerge)) return;
    let r = await this.git.mergeFile({
        basePath: i.base.fsPath,
        input1Path: i.input1.fsPath,
        input2Path: i.input2.fsPath,
        diff3: e
      }),
      o = c.workspace.textDocuments.find(a => a.uri.toString() === i.result.toString());
    if (!o) return;
    let s = new c.WorkspaceEdit();
    s.replace(i.result, new c.Range(new c.Position(0, 0), new c.Position(o.lineCount, 0)), r), await c.workspace.applyEdit(s);
  }
  async _stageChanges(e, t) {
    let i = e.document,
      r = i.uri;
    if (r.scheme !== "file") return;
    let o = Z(r, "~"),
      s = await c.workspace.openTextDocument(o),
      a = Fr(s, i, t);
    await this.runByRepository(r, async (l, u) => await l.stage(u, a, i.encoding));
  }
  async revertChange(e, t, i) {
    if (!e) return;
    let r = c.window.visibleTextEditors.filter(s => s.document.uri.toString() === e.toString())[0];
    if (!r) return;
    await this._revertChanges(r, [...t.slice(0, i), ...t.slice(i + 1)]);
    let o = t[i].modifiedStartLineNumber;
    r.selections = [new c.Selection(o, 0, o, 0)];
  }
  async revertSelectedRanges() {
    let e = c.window.activeTextEditor;
    if (!e) return;
    let t = li(e);
    if (!t) return;
    let i = _i(t);
    this.logger.trace(`[CommandCenter][revertSelectedRanges] diffInformation: ${JSON.stringify(t)}`), this.logger.trace(`[CommandCenter][revertSelectedRanges] diffInformation changes: ${JSON.stringify(i)}`);
    let r = e.document,
      o = e.selections,
      s = i.filter(l => {
        let u = Ur(r, l);
        return o.every(d => !d.intersection(u));
      });
    if (s.length === i.length) {
      c.window.showInformationMessage(c.l10n.t("The selection range does not contain any changes."));
      return;
    }
    this.logger.trace(`[CommandCenter][revertSelectedRanges] selectedChanges: ${JSON.stringify(s)}`);
    let a = e.selections;
    await this._revertChanges(e, s), e.selections = a;
  }
  async _revertChanges(e, t) {
    let i = e.document,
      r = i.uri;
    if (r.scheme !== "file") return;
    let o = Z(r, "~"),
      s = await c.workspace.openTextDocument(o),
      a = e.visibleRanges,
      l = Fr(s, i, t),
      u = new c.WorkspaceEdit();
    u.replace(r, new c.Range(new c.Position(0, 0), i.lineAt(i.lineCount - 1).range.end), l), c.workspace.applyEdit(u), await i.save(), e.revealRange(a[0]);
  }
  async unstage(...e) {
    if (e = e.filter(r => !!r), e.length === 0 || e[0] && !(e[0].resourceUri instanceof c.Uri)) {
      let r = this.getSCMResource();
      if (!r) return;
      e = [r];
    }
    let t = e.filter(r => r instanceof Q && r.resourceGroupType === 1);
    if (!t.length) return;
    let i = t.map(r => r.resourceUri);
    await this.runByRepository(i, async (r, o) => r.revert(o));
  }
  async unstageAll(e) {
    await e.revert([]);
  }
  async unstageSelectedRanges() {
    let e = c.window.activeTextEditor;
    if (!e) return;
    let t = e.document,
      i = t.uri;
    if (!et(i)) return;
    let {
      ref: r
    } = He(i);
    if (r !== "") return;
    let o = this.model.getRepository(i);
    if (!o) return;
    let s = o.indexGroup.resourceStates.find(C => z(C.resourceUri.fsPath, i.fsPath));
    if (!s) return;
    let a = vl(e);
    if (!a) return;
    let l = _i(a);
    this.logger.trace(`[CommandCenter][unstageSelectedRanges] diffInformation: ${JSON.stringify(a)}`), this.logger.trace(`[CommandCenter][unstageSelectedRanges] diffInformation changes: ${JSON.stringify(l)}`);
    let u = Z(s.original, "HEAD"),
      d = await c.workspace.openTextDocument(u),
      h = Hn(e.selections, t),
      p = l.map(C => h.reduce((S, k) => S || Nn(t, C, k), null)).filter(C => !!C);
    if (!p.length) {
      c.window.showInformationMessage(c.l10n.t("The selection range does not contain any changes."));
      return;
    }
    let f = p.map(wl);
    this.logger.trace(`[CommandCenter][unstageSelectedRanges] selectedDiffs: ${JSON.stringify(p)}`), this.logger.trace(`[CommandCenter][unstageSelectedRanges] invertedDiffs: ${JSON.stringify(f)}`);
    let y = Fr(t, d, f);
    await o.stage(i, y, t.encoding);
  }
  async unstageFile(e) {
    if (e = e ?? c.window.activeTextEditor?.document.uri, !e) return;
    let t = this.model.getRepository(e);
    if (!t) return;
    let i = t.indexGroup.resourceStates.filter(r => r.multiFileDiffEditorModifiedUri?.toString() === e.toString()).map(r => r.resourceUri);
    i.length !== 0 && (await t.revert(i));
  }
  async clean(...e) {
    let t = new Set();
    if (e = e.filter(r => r === void 0 || t.has(r.resourceUri.toString()) ? !1 : (t.add(r.resourceUri.toString()), !0)), e.length === 0 || e[0] && !(e[0].resourceUri instanceof c.Uri)) {
      let r = this.getSCMResource();
      if (!r) return;
      e = [r];
    }
    let i = e.filter(r => r instanceof Q && (r.resourceGroupType === 2 || r.resourceGroupType === 3));
    i.length && (await this._cleanAll(i));
  }
  async cleanAll(e) {
    await this._cleanAll(e.workingTreeGroup.resourceStates);
  }
  async cleanAllTracked(e) {
    let t = e.workingTreeGroup.resourceStates.filter(i => i.type !== m.UNTRACKED && i.type !== m.IGNORED);
    t.length !== 0 && (await this._cleanTrackedChanges(t));
  }
  async cleanAllUntracked(e) {
    let t = [...e.workingTreeGroup.resourceStates, ...e.untrackedGroup.resourceStates].filter(i => i.type === m.UNTRACKED || i.type === m.IGNORED);
    t.length !== 0 && (await this._cleanUntrackedChanges(t));
  }
  async _cleanAll(e) {
    if (e.length === 0) return;
    let t = e.filter(r => r.type !== m.UNTRACKED && r.type !== m.IGNORED),
      i = e.filter(r => r.type === m.UNTRACKED || r.type === m.IGNORED);
    if (i.length === 0) await this._cleanTrackedChanges(e);else if (t.length === 0) await this._cleanUntrackedChanges(e);else {
      let [r, o] = this.getDiscardUntrackedChangesDialogDetails(i),
        s = t.length === 1 ? c.l10n.t(`

Are you sure you want to discard changes in '{0}'?`, X.basename(t[0].resourceUri.fsPath)) : c.l10n.t(`

Are you sure you want to discard ALL changes in {0} files?`, t.length),
        a = t.length === 1 ? c.l10n.t("Discard 1 Tracked File") : c.l10n.t("Discard All {0} Tracked Files", t.length),
        l = c.l10n.t("Discard All {0} Files", e.length),
        u = await c.window.showWarningMessage(`${r} ${o}${s}

This is IRREVERSIBLE!
Your current working set will be FOREVER LOST if you proceed.`, {
          modal: !0
        }, a, l);
      if (u === a) e = t;else if (u !== l) return;
      let d = e.map(h => h.resourceUri);
      await this.runByRepository(d, async (h, p) => h.clean(p));
    }
  }
  async _cleanTrackedChanges(e) {
    let t = e.every(a => a.type === m.DELETED),
      i = t ? e.length === 1 ? c.l10n.t("Are you sure you want to restore '{0}'?", X.basename(e[0].resourceUri.fsPath)) : c.l10n.t("Are you sure you want to restore ALL {0} files?", e.length) : e.length === 1 ? c.l10n.t("Are you sure you want to discard changes in '{0}'?", X.basename(e[0].resourceUri.fsPath)) : c.l10n.t(`Are you sure you want to discard ALL changes in {0} files?

This is IRREVERSIBLE!
Your current working set will be FOREVER LOST if you proceed.`, e.length),
      r = t ? e.length === 1 ? c.l10n.t("Restore File") : c.l10n.t("Restore All {0} Files", e.length) : e.length === 1 ? c.l10n.t("Discard File") : c.l10n.t("Discard All {0} Files", e.length);
    if ((await c.window.showWarningMessage(i, {
      modal: !0
    }, r)) !== r) return;
    let s = e.map(a => a.resourceUri);
    await this.runByRepository(s, async (a, l) => a.clean(l));
  }
  async _cleanUntrackedChanges(e) {
    let [t, i, r] = this.getDiscardUntrackedChangesDialogDetails(e);
    if ((await c.window.showWarningMessage(t, {
      detail: i,
      modal: !0
    }, r)) !== r) return;
    let s = e.map(a => a.resourceUri);
    await this.runByRepository(s, async (a, l) => a.clean(l));
  }
  getDiscardUntrackedChangesDialogDetails(e) {
    let i = c.workspace.getConfiguration("git").get("discardUntrackedChangesToTrash", !0) && !ur && !dr,
      r = i ? "" : e.length === 1 ? `

This is IRREVERSIBLE!
This file will be FOREVER LOST if you proceed.` : `

This is IRREVERSIBLE!
These files will be FOREVER LOST if you proceed.`,
      o = e.length === 1 ? c.l10n.t("Are you sure you want to DELETE the following untracked file: '{0}'?{1}", X.basename(e[0].resourceUri.fsPath), r) : c.l10n.t("Are you sure you want to DELETE the {0} untracked files?{1}", e.length, r),
      s = i ? Ct ? e.length === 1 ? "You can restore this file from the Recycle Bin." : "You can restore these files from the Recycle Bin." : e.length === 1 ? "You can restore this file from the Trash." : "You can restore these files from the Trash." : "",
      a = i ? Ct ? c.l10n.t("Move to Recycle Bin") : c.l10n.t("Move to Trash") : e.length === 1 ? c.l10n.t("Delete File") : c.l10n.t("Delete All {0} Files", e.length);
    return [o, s, a];
  }