var v_a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(), this.undoRedoService = e, this.textModelService = t, this.workspaceContextService = n, this.fileService = i, this.gitContextService = r, this.terminalService = s, this.markerService = o, this.instantiationService = a, this.cursorIgnoreService = c, this.editorService = l, this.modelService = u, this.aiServerConfigService = h, this.composerDataService = p, this.configurationService = g, this.environmentService = f, this.hostService = v, this.filesToIgnore = new Set(["package-lock.json", "yarn.lock", "pnpm-lock.yaml", ".git", "node_modules", "__pycache__"]), this._onDidAddContext = this._register(new be()), this._onDidRemoveContext = this._register(new be()), this._onDidTriggerContextChange = this._register(new be()), this.onDidAddContext = this._onDidAddContext.event, this.onDidRemoveContext = this._onDidRemoveContext.event, this.onDidTriggerContextChange = this._onDidTriggerContextChange.event, this.folderSizeLimit = new Yvo({
      maxTotalBytes: 5e6,
      maxNumFiles: 250
    }), this._register(this.aiServerConfigService.onDidRefreshServerConfig(b => {
      this.folderSizeLimit = this.aiServerConfigService.cachedServerConfig.folderSizeLimit ?? this.folderSizeLimit;
    }));
  }
  async getLazyAIFileInfoService() {
    if (!this._aiFileInfoService) {
      const e = await Promise.resolve().then(() => (Var(), UXh));
      this._aiFileInfoService = this.instantiationService.invokeFunction(t => t.get(e.IAIFileInfoService));
    }
    return this._aiFileInfoService;
  }
  getUndoRedoUri(e) {
    return Ae.from({
      scheme: ft.contextObject,
      path: e
    });
  }
  getMentions(e, t, n) {
    if (Uq(t)) {
      const i = qtt(t, n);
      return (e.mentions[t]?.[i] || []).map(r => r.uuid);
    } else return (e.mentions[t] || []).map(i => i.uuid);
  }
  async getImagesFromImageSelection({
    setContext: e,
    getContext: t,
    disableImageRemoval: n
  }) {
    const i = t().selectedImages ?? [];
    return (await Promise.all(i.map(async s => {
      const o = () => {
        if (n) return;
        const a = t().selectedImages ?? [];
        this.removeContext({
          contextType: "selectedImages",
          setContext: e,
          getContext: t,
          index: a.findIndex(c => DCt("selectedImages", c, s))
        });
      };
      return this.resizeImage(s, o, 1024);
    }))).filter(Pl);
  }
  async getHumanChanges(e) {
    return (await e).filter(i => !this.cursorIgnoreService.shouldBlockUriFromReading(i.uri)).map(i => ({
      relativeWorkspacePath: this.workspaceContextService.asRelativePath(Ae.revive(i.uri)),
      renderedDiffs: i.diffs.map(r => ({
        startLineNumber: r.startLineNumber,
        endLineNumberExclusive: r.endLineNumberExclusive,
        beforeContextLines: r.beforeContextLines,
        removedLines: r.removedLines,
        addedLines: r.addedLines,
        afterContextLines: r.afterContextLines
      }))
    }));
  }
  shouldUpdateConversationSummary(e) {
    return e.latestConversationSummary === void 0 || e.latestConversationSummary.lastBubbleId !== e.fullConversationHeadersOnly.at(-1)?.bubbleId;
  }
  async resizeImage(e, t, n = 1024) {
    return z6n(e, t, this.fileService.readFile, n);
  }
  async getCodeChunksFromTerminalSelections(e) {
    try {
      return (await Promise.all(e.map(async n => {
        const i = await cdl(this.terminalService, Ae.from(n.uri));
        if (i !== void 0) return await this.getCodeChunksFromCodeSelection(i);
      }))).filter(n => n !== void 0);
    } catch (t) {
      return console.error(t), [];
    }
  }
  async getDiffDetailsFromGitDiff({
    gitDiff: e,
    gitDiffFromBranchToMain: t,
    baseRef: n,
    unifiedContextLines: i,
    ref: r
  }) {
    try {
      let s = [];
      return e && s.push(Promise.all([this.gitContextService.getGitDiff(), this.gitContextService.getUntrackedFiles()]).then(async ([o, a]) => {
        if (o === void 0 && (!a || a.length === 0)) return;
        const c = (o || []).map(u => this.fileDiffToProtoDiff(u)),
          l = await Promise.all((a || []).map(async u => {
            try {
              const h = this.workspaceContextService.resolveRelativePath(u);
              if (!this.workspaceContextService.getWorkspaceFolder(h)) return console.warn(`Security check: File ${u} is outside workspace boundaries`), this.createGenericNewFileDiff(u, "File outside workspace boundaries");
              try {
                if ((await this.fileService.resolve(h, {
                  resolveMetadata: !0
                })).isSymbolicLink) return console.warn(`Security check: File ${u} is a symbolic link`), this.createGenericNewFileDiff(u, "Symbolic link");
              } catch {
                return this.createGenericNewFileDiff(u, "Unable to resolve file");
              }
              const g = await this.fileService.stat(h),
                f = 1024 * 1024;
              if (g.size > f) return console.warn(`Performance check: File ${u} exceeds size limit (${g.size} bytes)`), this.createGenericNewFileDiff(u, `Large file (${Math.round(g.size / 1024)}KB, content not shown)`);
              const v = {
                  position: 0,
                  length: 8192
                },
                y = (await this.fileService.readFile(h, v)).value.buffer,
                w = new Uint8Array(y);
              if (this.isFileContentBinary(w)) return this.createGenericNewFileDiff(u, "Binary file");
              const x = {
                  position: 0,
                  length: f
                },
                M = (await this.fileService.readFile(h, x)).value.toString().split(`
`);
              return new E6e({
                from: "/dev/null",
                to: u,
                chunks: [new B9t({
                  content: `@@ -0,0 +1,${M.length} @@
${M.map(D => "+" + D).join(`
`)}`,
                  oldStart: 0,
                  oldLines: 0,
                  newStart: 1,
                  newLines: M.length
                })]
              });
            } catch (h) {
              return console.error(`Error processing untracked file ${u}:`, h), this.createGenericNewFileDiff(u);
            }
          }));
        return new B5({
          diffs: [...c, ...l],
          diffType: Fve.DIFF_TO_HEAD
        });
      })), t && s.push(this.gitContextService.getBranchDiff({
        baseRef: n,
        unifiedContextLines: i,
        ref: r
      }).then(o => {
        if (o !== void 0) return new B5({
          diffs: o.map(a => this.fileDiffToProtoDiff(a)),
          diffType: Fve.DIFF_FROM_BRANCH_TO_MAIN
        });
      })), await Promise.all(s).then(o => o.filter(a => a !== void 0));
    } catch (s) {
      return console.error("Error in getDiffDetailsFromGitDiff:", s), [];
    }
  }
  createGenericNewFileDiff(e, t = "New file") {
    return new E6e({
      from: "/dev/null",
      to: e,
      chunks: [new B9t({
        content: `@@ -0,0 +1,1 @@
+${t}: ${e}`,
        oldStart: 0,
        oldLines: 0,
        newStart: 1,
        newLines: 1
      })]
    });
  }
  async getCurrentBranch() {
    return await this.gitContextService.getCurrentBranch();
  }
  async getDefaultBranch() {
    return await this.gitContextService.getDefaultBranch();
  }
  async getGitUser(e) {
    return await this.gitContextService.getGitUser(e);
  }
  async getLastCommit() {
    const e = await this.gitContextService.getLastCommits(1);
    return e.length > 0 ? e[0] : void 0;
  }
  async getCommitDetailsFromPartialCommits(e) {
    try {
      return (await Promise.all(e.map(async i => this.gitContextService.getFullCommit(i.sha)))).filter(i => i !== void 0).map(i => new ELe({
        sha: i.sha,
        message: i.message,
        description: i.description,
        diff: i.diff.map(r => this.fileDiffToProtoDiff(r))
      }));
    } catch (t) {
      return console.error("Error in getCommitDetailsFromPartialCommits:", t), [];
    }
  }
  fileDiffToProtoDiff(e) {
    return new E6e({
      from: e.from,
      to: e.to,
      chunks: e.chunks.map(t => new B9t({
        content: t.content,
        lines: t.changes.map(n => n.content),
        oldStart: t.oldStart,
        oldLines: t.oldLines,
        newStart: t.newStart,
        newLines: t.newLines
      }))
    });
  }
  async getCodeChunksFromFileSelections(e, t) {
    if (!(await this.cursorIgnoreService.waitForRulesLoaded("file_selections"))) return [];
    try {
      return (await gVv(e, async i => {
        const r = Ae.revive(i.uri);
        if (this.cursorIgnoreService.shouldBlockUriFromReading(Ae.revive(r))) return;
        const s = t?.context ? this.getMentions(t.context, "fileSelections", i) : [];
        let o;
        s.length > 0 ? o = g8.MENTIONED_FILE : i.isFromAIEdited ? o = g8.AI_EDITED_FILE : i.isFromVisibleFiles ? o = g8.VISIBLE_FILE : o = g8.COMPOSER_FILE;
        let a = [];
        const c = this.modelService.getModel(r);
        if (c) a = c.getLinesContent();else try {
          a = (await this.fileService.readFile(r)).value.toString().split(`
`);
        } catch (l) {
          console.error(l);
        }
        if (a.length !== 0) return new bhe({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(r),
          startLineNumber: 1,
          lines: a,
          intent: o,
          isOnlyIncludedFromFolder: t?.isFromFolder ?? !1
        });
      }, {
        max: 16
      })).filter(i => i.status === "fulfilled").map(i => i.value).filter(Pl);
    } catch (n) {
      return console.error(n), [];
    }
  }
  getWorktreeUri(e, t) {
    return Ae.joinPath(Ae.file(t), this.workspaceContextService.asRelativePath(e));
  }
  async getCodeChunksFromCodeSelection(e) {
    if ((await this.cursorIgnoreService.waitForRulesLoaded("code_selection")) && !this.cursorIgnoreService.shouldBlockUriFromReading(Ae.revive(e.uri))) try {
      const t = e?.rawText?.split(`
`) ?? [];
      if (t.length === 0) return;
      const n = Math.min(e.range.positionLineNumber, e.range.selectionStartLineNumber),
        i = this.workspaceContextService.asRelativePath(Ae.revive(e.uri)),
        r = Ae.revive(e.uri),
        o = r.scheme === ft.terminal || r.scheme === ft.vscodeTerminal ? g8.TERMINAL_SELECTION : g8.CODE_SELECTION;
      return new bhe({
        relativeWorkspacePath: i,
        startLineNumber: n,
        lines: t,
        intent: o
      });
    } catch (t) {
      console.error(t);
      return;
    }
  }
  async getCodeChunksFromFolders(e, t) {
    const n = [],
      i = await Promise.all(e.map(r => this.getCodeChunksFromFolder(r, {
        ...t,
        foldersTooLarge: n
      })));
    return t?.handle && this.composerDataService && this.composerDataService.updateComposerDataSetStore(t.handle, r => r("relativePathsTooLarge", n)), i.flat();
  }
  async getCodeChunksFromFolder(e, t) {
    const {
        relativePath: n
      } = e,
      i = this.workspaceContextService.resolveRelativePath(KTt(n)),
      r = t?.worktreePath ? Ae.joinPath(Ae.file(t.worktreePath), n) : i,
      s = this.getGitIgnoreRules(r),
      o = this.workspaceContextService.getWorkspaceFolder(i)?.uri,
      a = o === void 0 ? [] : await this.getGitIgnoreRules(o),
      c = wNe().add(await s).add(await a),
      l = this.folderSizeLimit.maxTotalBytes,
      u = this.folderSizeLimit.maxNumFiles,
      h = [],
      {
        totalBytes: p,
        numFiles: g
      } = await this.traverseFolder(r, c, h, l, u);
    return p >= l || g >= u ? (t?.foldersTooLarge && t.foldersTooLarge.push(n), []) : await this.getCodeChunksFromFileSelections(h, {
      isFromFolder: !0
    });
  }
  async getGitIgnoreRules(e) {
    const t = Ae.joinPath(e, ".gitignore");
    try {
      return (await this.fileService.readFile(t)).value.toString().split(`
`).filter(i => i.trim() !== "" && !i.startsWith("#"));
    } catch {
      return [];
    }
  }
  async traverseFolder(e, t, n, i, r) {
    const s = await this.fileService.resolve(e, {
      resolveMetadata: !0
    });
    let o = 0;
    if (s.isDirectory && s.children) for (const a of s.children) {
      const c = Ae.joinPath(e, a.name),
        l = this.workspaceContextService.asRelativePath(c);
      if (!(t.ignores(l) || this.filesToIgnore.has(a.name))) {
        if (a.isDirectory) {
          const u = await this.getGitIgnoreRules(c);
          t.add(u);
          const {
            totalBytes: h,
            numFiles: p
          } = await this.traverseFolder(c, t, n, i - o, r);
          o += h;
        } else if (await this.isSourceFile(l)) {
          const u = a.size ?? 0;
          if (o += u, n.push({
            uri: c
          }), o >= i || n.length >= r) return {
            totalBytes: o,
            numFiles: n.length
          };
        }
        if (o >= i || n.length >= r) return {
          totalBytes: o,
          numFiles: n.length
        };
      }
    }
    return {
      totalBytes: o,
      numFiles: n.length
    };
  }
  async isSourceFile(e) {
    const t = this.workspaceContextService.resolveRelativePath(e),
      n = await this.fileService.resolve(t, {
        resolveMetadata: !0
      });
    return !n.isDirectory && !n.isSymbolicLink;
  }
  addContext(e) {
    const {
      contextType: t,
      value: n,
      setContext: i,
      mention: r,
      id: s,
      getContext: o,
      shouldAddToUndoRedoStack: a
    } = e;
    if (t === "fileSelections") {
      const c = n,
        l = Ae.revive(c.uri);
      if (this.cursorIgnoreService.shouldBlockUriFromReading(l)) return;
    }
    if (Uq(t) ? this.addListContext({
      ...e,
      value: {
        ...n,
        addedWithoutMention: r === void 0
      }
    }) : (i(t, n), r && i("mentions", t, c => [...(c?.filter(l => l.uuid !== r.uuid) || []), r])), this._onDidAddContext.fire({
      contextType: t,
      value: n,
      mention: r,
      index: Uq(t) ? o()[t].length - 1 : void 0,
      id: s
    }), s && a) {
      const c = this.getUndoRedoUri(s);
      this.undoRedoService.pushElement(new w7e("Add Context", "add-context", c, () => {
        const {
            id: l,
            shouldAddToUndoRedoStack: u,
            ...h
          } = e,
          p = o();
        let g;
        Uq(t) && (g = p[t].findIndex(f => DCt(t, f, n)), g = g === -1 ? void 0 : g), this.removeContext({
          ...h,
          index: g
        });
      }, () => {
        const {
          id: l,
          shouldAddToUndoRedoStack: u,
          ...h
        } = e;
        this.addContext({
          ...h
        });
      }));
    }
  }
  addListContext(e) {
    const {
      contextType: t,
      value: n,
      setContext: i,
      mention: r
    } = e;
    if (i(t, s => {
      const o = s || [];
      return o.some(l => DCt(t, l, n)) ? s : [...o, n];
    }), r) {
      const s = qtt(t, n);
      i("mentions", t, o => o || {}), i("mentions", t, s, o => [...(o?.filter(a => a.uuid !== r.uuid) || []), r]);
    }
  }
  removeContext(e) {
    const {
        contextType: t,
        setContext: n,
        index: i,
        id: r,
        getContext: s,
        shouldAddToUndoRedoStack: o
      } = e,
      a = s();
    let c, l;
    if (Uq(t) ? (l = a[t]?.[i], c = this.removeListContext(e)) : (l = a[t], c = a.mentions[t] || [], n(t, void 0), n("mentions", t, [])), l !== void 0 && this._onDidRemoveContext.fire({
      contextType: t,
      value: l,
      index: i,
      mention: c[0],
      id: r
    }), r && o) {
      const u = this.getUndoRedoUri(r);
      this.undoRedoService.pushElement(new w7e("Remove Context", "remove-context", u, () => {
        const {
          id: h,
          shouldAddToUndoRedoStack: p,
          ...g
        } = e;
        this.addContext({
          ...g,
          value: l
        });
      }, () => {
        const {
            id: h,
            shouldAddToUndoRedoStack: p,
            ...g
          } = e,
          f = s();
        let v;
        Uq(t) && (v = f[t].findIndex(b => DCt(t, b, l)), v = v === -1 ? void 0 : v), this.removeContext({
          ...g,
          index: v
        });
      }));
    }
    return c;
  }
  removeListContext(e) {
    const {
      contextType: t,
      index: n,
      setContext: i,
      getContext: r
    } = e;
    let s = [];
    return i(t, o => {
      if (!o) return o;
      if (n === void 0) {
        const l = o.slice(0, -1),
          u = o[o.length - 1];
        return s = this.removeListContextMention({
          ...e,
          item: u
        }), l;
      }
      const a = o.filter((l, u) => u !== n),
        c = o[n];
      return s = this.removeListContextMention({
        ...e,
        item: c
      }), a;
    }), s;
  }
  removeListContextMention(e) {
    const {
        contextType: t,
        item: n,
        setContext: i
      } = e,
      r = qtt(t, n);
    let s = [];
    return i("mentions", t, o => o || {}), i("mentions", t, r, o => {
      o !== void 0 && (s = o);
    }), s;
  }
  replaceListMentions(e, t, n) {
    e("mentions", i => ({
      ...i,
      [t]: n
    }));
  }
  removeMention(e) {
    const {
        setContext: t,
        uuid: n,
        getContext: i,
        id: r
      } = e,
      s = i();
    let o, a, c;
    for (const [l, u] of Object.entries(s.mentions)) if (Uq(l)) {
      for (const [h, p] of Object.entries(u)) if (p.findIndex(f => f.uuid === n) !== -1) {
        const f = s[l] ?? [],
          v = f.findIndex(y => qtt(l, y) === h),
          b = v === -1 ? void 0 : f[v];
        b !== void 0 && p.length === 1 && (!("addedWithoutMention" in b) || !b.addedWithoutMention) ? (o = l, a = v, c = b) : t("mentions", l, h, y => {
          const w = y?.filter(E => E.uuid !== n);
          return w && w.length > 0 ? w : void 0;
        });
        break;
      }
    } else {
      if (!Array.isArray(u)) continue;
      if (u.findIndex(p => p.uuid === n) !== -1) {
        u.length === 1 ? (o = l, c = s[l]) : t("mentions", l, p => p?.filter(g => g.uuid !== n));
        break;
      }
    }
    o && this.removeContext({
      contextType: o,
      setContext: t,
      index: a,
      id: r,
      getContext: i
    });
  }
  removeAllListContext(e) {
    const {
        contextType: t,
        setContext: n,
        getContext: i,
        id: r,
        shouldAddToUndoRedoStack: s
      } = e,
      o = i();
    if (!Uq(t)) throw new Error(`${t} is not a list context type`);
    const a = o[t] || [],
      c = o.mentions?.[t] || {};
    if (a.length === 0) return Object.keys(c).length > 0 && this.replaceListMentions(n, t, {}), [];
    const l = Object.values(c).flat();
    if (n(t, []), this.replaceListMentions(n, t, {}), r && s) {
      const u = this.getUndoRedoUri(r);
      this.undoRedoService.pushElement(new w7e("Remove All List Context", "remove-all-list-context", u, () => {
        n(t, a), this.replaceListMentions(n, t, c);
      }, () => {
        n(t, []), this.replaceListMentions(n, t, {});
      }));
    }
    return l;
  }
  addAllListContext(e) {
    const {
      contextType: t,
      values: n,
      setContext: i,
      getContext: r,
      id: s,
      shouldAddToUndoRedoStack: o
    } = e;
    if (!Uq(t)) throw new Error(`${t} is not a list context type`);
    const a = n.filter(h => {
        if (t === "fileSelections") {
          const p = h;
          return !this.cursorIgnoreService.shouldBlockUriFromReading(Ae.revive(p.uri));
        }
        return !0;
      }),
      c = r(),
      l = c[t] ?? [],
      u = c.mentions[t] ?? {};
    if (i(t, a), this.replaceListMentions(i, t, {}), a.forEach((h, p) => {
      this._onDidAddContext.fire({
        contextType: t,
        value: h,
        index: p
      });
    }), s && o) {
      const h = this.getUndoRedoUri(s);
      this.undoRedoService.pushElement(new w7e("Add All List Context", "add-all-list-context", h, () => {
        i(t, l), this.replaceListMentions(i, t, u);
      }, () => {
        i(t, a), this.replaceListMentions(i, t, {});
      }));
    }
  }
  triggerContextChange() {
    this._onDidTriggerContextChange.fire();
  }
  async getLinterErrorsForFiles(e) {
    const t = [];
    for (const n of e) {
      const r = this.markerService.read({
        resource: n
      }).filter(s => s.severity === ac.Error).map(s => new xro({
        message: s.message,
        source: s.source,
        range: new GV({
          startPosition: {
            line: nm(s.startLineNumber),
            column: nm(s.startColumn)
          },
          endPosition: {
            line: nm(s.endLineNumber),
            column: nm(s.endColumn)
          }
        }),
        relativeWorkspacePath: this.workspaceContextService.asRelativePath(n)
      }));
      if (r.length > 0) {
        const s = new mN({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(n),
          errors: r
        });
        t.push(s);
      }
    }
    return t;
  }
  isCodeChunkEqualToSelection(e, t) {
    if (e.intent !== g8.CODE_SELECTION) return !1;
    const n = Ae.revive(t.uri),
      i = this.workspaceContextService.asRelativePath(n);
    if (e.relativeWorkspacePath !== i) return !1;
    const r = e.startLineNumber,
      s = Math.min(t.range.positionLineNumber, t.range.selectionStartLineNumber);
    if (r !== s) return !1;
    const o = e.lines.length,
      a = Math.abs(t.range.positionLineNumber - t.range.selectionStartLineNumber) + 1;
    return o === a;
  }
  async getCurrentFileLocationData() {
    try {
      const t = (await this.getLazyAIFileInfoService()).getLastActiveFileEditor();
      if (!t) return;
      const n = zv(t);
      let i;
      if (n ? i = n?.activeCodeEditor : i = t.getControl(), !i) return;
      const r = await this.getFileLocationData(i);
      return r || void 0;
    } catch {
      return;
    }
  }
  async getFileLocationData(e) {
    try {
      if (!e) return;
      const t = e.getPosition();
      if (!t) return;
      const n = e.getModel();
      if (!n || !("uri" in n) || !("getLineContent" in n)) return;
      let i = n.uri;
      if (i.scheme === ft.vscodeNotebookCell) try {
        i = UFt(i);
      } catch {
        console.error("Error when converting notebook cell URI to notebook URI");
      }
      if (!(await this.cursorIgnoreService.waitForRulesLoaded("current_file")) || this.cursorIgnoreService.shouldBlockUriFromReading(i)) return;
      const r = this.workspaceContextService.asRelativePath(i),
        s = n.getLineContent(t.lineNumber);
      return new oji({
        relativeWorkspacePath: r,
        lineNumber: t.lineNumber,
        text: s
      });
    } catch (t) {
      console.error("Error in getFileLocationData:", t);
      return;
    }
  }
  isFileContentBinary(e) {
    if (e.length === 0) return !1;
    for (let t = 0; t < e.length; t++) if (e[t] === 0) return !0;
    try {
      return new TextDecoder("utf-8", {
        fatal: !0
      }).decode(e), !1;
    } catch {
      return !0;
    }
  }
  async getContextObjectFromPopulatedConversationMessage(e, t) {
    const n = zS();
    function i(r, s, o) {
      r.some(a => DCt(o, a, s)) || r.push(s);
    }
    if ((e.attachedCodeChunks ?? []).forEach(r => {
      const s = this.workspaceContextService.resolveRelativePath(r.relativeWorkspacePath);
      let o = "none";
      switch (r.summarizationStrategy) {
        case f2n.SUMMARIZED:
          o = "summarized";
          break;
        case f2n.EMBEDDED:
          o = "embeddings";
          break;
      }
      if (r.intent === g8.CODE_SELECTION) {
        const a = r.startLineNumber,
          c = r.startLineNumber + (r.lines?.length ?? 1) - 1,
          l = {
            uri: s,
            range: {
              selectionStartLineNumber: a,
              selectionStartColumn: 1,
              positionLineNumber: c,
              positionColumn: 1
            },
            text: (r.lines ?? []).join(`
`),
            summarizationStrategy: o
          };
        i(n.selections, l, "selections");
      } else if (r.intent === g8.COMPOSER_FILE || r.intent === g8.MENTIONED_FILE) {
        const a = {
          uri: s,
          summarizationStrategy: o
        };
        i(n.fileSelections, a, "fileSelections");
      }
    }), e.commits && e.commits.length > 0 && (n.selectedCommits = e.commits.map(r => ({
      sha: r.sha,
      message: r.message ?? ""
    }))), e.pullRequests && e.pullRequests.length > 0 && (n.selectedPullRequests = e.pullRequests.map(r => ({
      id: Number(r.id),
      number: Number(r.number),
      title: r.title ?? ""
    }))), e.gitDiffs && e.gitDiffs.length > 0 && (n.gitDiff = e.gitDiffs.some(r => r.diffType === Fve.DIFF_TO_HEAD), n.gitDiffFromBranchToMain = e.gitDiffs.some(r => r.diffType === Fve.DIFF_FROM_BRANCH_TO_MAIN)), n.selectedDocs = e.documentationSelections.map(r => ({
      ...r
    })), n.externalLinks = e.externalLinks.map(r => ({
      ...r
    })), n.cursorRules = e.cursorRules.filter(r => r.isFromGlob !== !0).map(r => ({
      filename: r.name + fbm
    })), n.cursorCommands = (e.cursorCommands ?? []).map(r => ({
      filename: r.name,
      content: r.content,
      parameters: r.pluginCapability ? {
        pluginCapability: r.pluginCapability
      } : void 0
    })), e.images && e.images.length > 0) {
      const r = e.images.filter(s => s.uuid && s.uuid.length > 0);
      if (r.length > 0) {
        const o = this.workspaceContextService.getWorkspace().id,
          a = await Promise.all(r.map(async c => {
            try {
              const l = c.uuid,
                u = `${l}.png`,
                h = Zr(this.environmentService.workspaceStorageHome, o, "images", u);
              if (!(await this.fileService.exists(h))) {
                if (c.data.byteLength === 0) return;
                const g = Ai.wrap(c.data),
                  f = tqh(c.data) ? (await iqh({
                    buffer: g,
                    mimeType: void 0
                  }, {
                    hostService: this.hostService
                  }, void 0)).buffer : g;
                await this.fileService.writeFile(h, f);
              }
              return {
                uuid: l,
                path: h.fsPath,
                dimension: {
                  width: c.dimension?.width ?? 0,
                  height: c.dimension?.height ?? 0
                },
                loadedAt: Date.now()
              };
            } catch (l) {
              console.error("[getContextObjectFromPopulatedConversationMessage] Error processing image:", l);
              return;
            }
          }));
        n.selectedImages = a.filter(Pl);
      }
    }
    if (t !== void 0) {
      const r = Date.now(),
        s = o => ({
          uuid: o.uuid,
          path: o.path,
          filename: o.filename,
          mimeType: o.mimeType,
          loadedAt: r
        });
      n.selectedVideos = t.selectedVideos.map(s), n.selectedDocuments = t.selectedDocuments.map(s);
    }
    return n;
  }
};
v_a = re([C(0, qP), C(1, wc), C(2, ei), C(3, Mi), C(4, Gk), C(5, Af), C(6, tT), C(7, wt), C(8, iP), C(9, hn), C(10, yc), C(11, KS), C(12, Qs), C(13, qt), C(14, rv), C(15, ec)], v_a), un(OZ, v_a, 1), I(), ro(), xo(), we(), Sn(), dn(), sd(), pr(), Vn(), em(), di(), ms(), jr(), Ks(), ea(), $i(), ep(), bd(), DN(), I(), Jt(), Hr(), ut(), Uu(), ni(), wi(), dn(), ao(), ob(), tc(), Vn(), aEe(), ep(), DN(), TBn(), I();
var u1r = "chat:";
I(), ut(), Ube(), pr(), SZ(), Vhe(), rl(), e9(), JG(), KYt(), Si(), Ar(), KKt();
var d1r = {
    UNSPECIFIED: 0,
    RUNNING: 1,
    FINISHED: 2,
    ERROR: 3,
    CREATING: 4,
    EXPIRED: 5
  },
  Gkm = 200,
  __a = class extends Ote {
    constructor(e, t, n) {
      super(u1r, {
        canAcceptInBackground: !0
      }), this.composerDataService = e, this.backgroundComposerDataService = t, this.agentLayoutService = n;
    }
    async _getPicks(e) {
      await this.composerDataService.ensureAllComposerHeadersLoaded();
      const t = this.getSearchEntries(),
        n = this.filterEntries(t, e),
        i = [],
        r = n.filter(bGS),
        s = n.filter(yGS);
      return r.length && (i.push({
        type: "separator",
        label: k(4727, null)
      }), i.push(...r.map(({
        item: o,
        highlights: a
      }) => this.createComposerPick(o, a)))), s.length && (i.push({
        type: "separator",
        label: k(4728, null)
      }), i.push(...s.map(({
        item: o,
        highlights: a
      }) => this.createBackgroundPick(o, a)))), i.length || i.push({
        label: k(4729, null),
        description: e.trim() ? k(4730, null) : k(4731, null),
        kind: "composer",
        ariaLabel: k(4732, null),
        accept: () => {}
      }), i;
    }
    getSearchEntries() {
      const e = (this.composerDataService.allComposersData.allComposers || []).filter(s => !s.isArchived).filter(s => !s.isSpec).filter(s => !s.isEphemeral).filter(s => !o7(s)),
        n = pmm(e, this.backgroundComposerDataService).map(s => {
          const o = s.lastUpdatedAt ?? s.createdAt ?? 0;
          return {
            kind: "composer",
            label: this.getComposerLabel(s),
            description: s.subtitle,
            detail: void 0,
            timestamp: o,
            composer: s
          };
        }),
        r = WCr(this.backgroundComposerDataService, this.composerDataService).filter(s => this.isBackgroundComposerActive(s)).map(s => ({
          kind: "background",
          label: this.getBackgroundLabel(s),
          description: s.branchName,
          detail: s.summary,
          timestamp: s.updatedAt ?? s.createdAt ?? 0,
          composer: s
        }));
      return [...n, ...r];
    }
    filterEntries(e, t) {
      const n = t.trim();
      if (!n) return e.sort((a, c) => c.timestamp - a.timestamp).slice(0, Gkm).map(a => ({
        item: a
      }));
      const i = Xq(n),
        r = {},
        s = {
          getItemLabel: a => a.label,
          getItemDescription: a => a.description,
          getItemPath: () => {}
        },
        o = [];
      for (const a of e) {
        const c = Bbe(a, i, !0, s, r);
        !c.score || c.score <= 0 || o.push({
          item: a,
          score: c.score,
          highlights: c.labelMatch ? {
            label: c.labelMatch
          } : void 0
        });
      }
      return o.sort((a, c) => c.score - a.score), o.slice(0, Gkm).map(({
        item: a,
        highlights: c
      }) => ({
        item: a,
        highlights: c
      }));
    }
    createComposerPick(e, t) {
      const {
        composer: n
      } = e;
      return {
        label: e.label,
        description: e.description,
        detail: e.detail,
        highlights: t,
        kind: "composer",
        ariaLabel: k(4733, null, e.label),
        accept: () => this.agentLayoutService.openComposer({
          type: "local",
          id: n.composerId
        })
      };
    }
    createBackgroundPick(e, t) {
      const {
        composer: n
      } = e;
      return {
        label: e.label,
        description: e.description,
        detail: e.detail,
        highlights: t,
        kind: "background",
        ariaLabel: k(4734, null, e.label),
        accept: () => this.agentLayoutService.openComposer({
          type: "background",
          id: n.bcId
        })
      };
    }
    getComposerLabel(e) {
      return e.name && e.name.trim().length > 0 ? e.name.trim() : e.subtitle && e.subtitle.trim().length > 0 ? e.subtitle.trim() : k(4735, null);
    }
    getBackgroundLabel(e) {
      return e.name && e.name.trim().length > 0 ? e.name.trim() : e.branchName && e.branchName.trim().length > 0 ? e.branchName.trim() : e.bcId;
    }
    isBackgroundComposerActive(e) {
      if (e.isArchived) return !1;
      const t = e.status;
      return t ? t !== d1r.EXPIRED && t !== d1r.ERROR : !0;
    }
  };
__a = re([C(0, Qs), C(1, iE), C(2, LN)], __a);
function bGS(e) {
  return e.item.kind === "composer";
}
function yGS(e) {
  return e.item.kind === "background";
}
yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: __a,
  prefix: u1r,
  placeholder: k(4736, null),
  helpEntries: [{
    description: k(4737, null)
  }]
});
var b_a = "agents mru ";
function SGS(e, t) {
  const n = t - e,
    i = Math.floor(n / 1e3);
  if (i < 60) return "Now";
  const r = Math.floor(i / 60);
  if (r < 60) return `${r}m`;
  const s = Math.floor(r / 60);
  return s < 24 ? `${s}h` : `${Math.floor(s / 24)}d`;
}