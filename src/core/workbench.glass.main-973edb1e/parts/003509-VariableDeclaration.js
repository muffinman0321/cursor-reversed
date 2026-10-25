var Oqc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(), this.undoRedoService = t, this.textModelService = e, this.workspaceContextService = n, this.fileService = i, this.gitContextService = r, this.terminalService = s, this.markerService = o, this.instantiationService = a, this.cursorIgnoreService = l, this.editorService = c, this.modelService = u, this.aiServerConfigService = d, this.composerDataService = h, this.configurationService = p, this.environmentService = f, this.hostService = g, this.filesToIgnore = new Set(["package-lock.json", "yarn.lock", "pnpm-lock.yaml", ".git", "node_modules", "__pycache__"]), this._onDidAddContext = this._register(new Ze()), this._onDidRemoveContext = this._register(new Ze()), this._onDidTriggerContextChange = this._register(new Ze()), this.onDidAddContext = this._onDidAddContext.event, this.onDidRemoveContext = this._onDidRemoveContext.event, this.onDidTriggerContextChange = this._onDidTriggerContextChange.event, this.folderSizeLimit = new Vzo({
      maxTotalBytes: 5e6,
      maxNumFiles: 250
    }), this._register(this.aiServerConfigService.onDidRefreshServerConfig(_ => {
      this.folderSizeLimit = this.aiServerConfigService.cachedServerConfig.folderSizeLimit ?? this.folderSizeLimit;
    }));
  }
  async getLazyAIFileInfoService() {
    if (!this._aiFileInfoService) {
      const t = await Promise.resolve().then(() => (FPn(), UGf));
      this._aiFileInfoService = this.instantiationService.invokeFunction(e => e.get(t.IAIFileInfoService));
    }
    return this._aiFileInfoService;
  }
  getUndoRedoUri(t) {
    return st.from({
      scheme: Mt.contextObject,
      path: t
    });
  }
  getMentions(t, e, n) {
    if (rie(e)) {
      const i = aTt(e, n);
      return (t.mentions[e]?.[i] || []).map(r => r.uuid);
    } else return (t.mentions[e] || []).map(i => i.uuid);
  }
  async getImagesFromImageSelection({
    setContext: t,
    getContext: e,
    disableImageRemoval: n
  }) {
    const i = e().selectedImages ?? [];
    return (await Promise.all(i.map(async s => {
      const o = () => {
        if (n) return;
        const a = e().selectedImages ?? [];
        this.removeContext({
          contextType: "selectedImages",
          setContext: t,
          getContext: e,
          index: a.findIndex(l => fzt("selectedImages", l, s))
        });
      };
      return this.resizeImage(s, o, 1024);
    }))).filter(Ym);
  }
  async getHumanChanges(t) {
    return (await t).filter(i => !this.cursorIgnoreService.shouldBlockUriFromReading(i.uri)).map(i => ({
      relativeWorkspacePath: this.workspaceContextService.asRelativePath(st.revive(i.uri)),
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
  shouldUpdateConversationSummary(t) {
    return t.latestConversationSummary === void 0 || t.latestConversationSummary.lastBubbleId !== t.fullConversationHeadersOnly.at(-1)?.bubbleId;
  }
  async resizeImage(t, e, n = 1024) {
    return FRi(t, e, this.fileService.readFile, n);
  }
  async getCodeChunksFromTerminalSelections(t) {
    try {
      return (await Promise.all(t.map(async n => {
        const i = await Afh(this.terminalService, st.from(n.uri));
        if (i !== void 0) return await this.getCodeChunksFromCodeSelection(i);
      }))).filter(n => n !== void 0);
    } catch (e) {
      return console.error(e), [];
    }
  }
  async getDiffDetailsFromGitDiff({
    gitDiff: t,
    gitDiffFromBranchToMain: e,
    baseRef: n,
    unifiedContextLines: i,
    ref: r
  }) {
    try {
      let s = [];
      return t && s.push(Promise.all([this.gitContextService.getGitDiff(), this.gitContextService.getUntrackedFiles()]).then(async ([o, a]) => {
        if (o === void 0 && (!a || a.length === 0)) return;
        const l = (o || []).map(u => this.fileDiffToProtoDiff(u)),
          c = await Promise.all((a || []).map(async u => {
            try {
              const d = this.workspaceContextService.resolveRelativePath(u);
              if (!this.workspaceContextService.getWorkspaceFolder(d)) return console.warn(`Security check: File ${u} is outside workspace boundaries`), this.createGenericNewFileDiff(u, "File outside workspace boundaries");
              try {
                if ((await this.fileService.resolve(d, {
                  resolveMetadata: !0
                })).isSymbolicLink) return console.warn(`Security check: File ${u} is a symbolic link`), this.createGenericNewFileDiff(u, "Symbolic link");
              } catch {
                return this.createGenericNewFileDiff(u, "Unable to resolve file");
              }
              const p = await this.fileService.stat(d),
                f = 1024 * 1024;
              if (p.size > f) return console.warn(`Performance check: File ${u} exceeds size limit (${p.size} bytes)`), this.createGenericNewFileDiff(u, `Large file (${Math.round(p.size / 1024)}KB, content not shown)`);
              const g = {
                  position: 0,
                  length: 8192
                },
                b = (await this.fileService.readFile(d, g)).value.buffer,
                y = new Uint8Array(b);
              if (this.isFileContentBinary(y)) return this.createGenericNewFileDiff(u, "Binary file");
              const k = {
                  position: 0,
                  length: f
                },
                T = (await this.fileService.readFile(d, k)).value.toString().split(`
`);
              return new Stt({
                from: "/dev/null",
                to: u,
                chunks: [new Yfn({
                  content: `@@ -0,0 +1,${T.length} @@
${T.map(I => "+" + I).join(`
`)}`,
                  oldStart: 0,
                  oldLines: 0,
                  newStart: 1,
                  newLines: T.length
                })]
              });
            } catch (d) {
              return console.error(`Error processing untracked file ${u}:`, d), this.createGenericNewFileDiff(u);
            }
          }));
        return new Oj({
          diffs: [...l, ...c],
          diffType: DAe.DIFF_TO_HEAD
        });
      })), e && s.push(this.gitContextService.getBranchDiff({
        baseRef: n,
        unifiedContextLines: i,
        ref: r
      }).then(o => {
        if (o !== void 0) return new Oj({
          diffs: o.map(a => this.fileDiffToProtoDiff(a)),
          diffType: DAe.DIFF_FROM_BRANCH_TO_MAIN
        });
      })), await Promise.all(s).then(o => o.filter(a => a !== void 0));
    } catch (s) {
      return console.error("Error in getDiffDetailsFromGitDiff:", s), [];
    }
  }
  createGenericNewFileDiff(t, e = "New file") {
    return new Stt({
      from: "/dev/null",
      to: t,
      chunks: [new Yfn({
        content: `@@ -0,0 +1,1 @@
+${e}: ${t}`,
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
  async getGitUser(t) {
    return await this.gitContextService.getGitUser(t);
  }
  async getLastCommit() {
    const t = await this.gitContextService.getLastCommits(1);
    return t.length > 0 ? t[0] : void 0;
  }
  async getCommitDetailsFromPartialCommits(t) {
    try {
      return (await Promise.all(t.map(async i => this.gitContextService.getFullCommit(i.sha)))).filter(i => i !== void 0).map(i => new Y$e({
        sha: i.sha,
        message: i.message,
        description: i.description,
        diff: i.diff.map(r => this.fileDiffToProtoDiff(r))
      }));
    } catch (e) {
      return console.error("Error in getCommitDetailsFromPartialCommits:", e), [];
    }
  }
  fileDiffToProtoDiff(t) {
    return new Stt({
      from: t.from,
      to: t.to,
      chunks: t.chunks.map(e => new Yfn({
        content: e.content,
        lines: e.changes.map(n => n.content),
        oldStart: e.oldStart,
        oldLines: e.oldLines,
        newStart: e.newStart,
        newLines: e.newLines
      }))
    });
  }
  async getCodeChunksFromFileSelections(t, e) {
    if (!(await this.cursorIgnoreService.waitForRulesLoaded("file_selections"))) return [];
    try {
      return (await Mqm(t, async i => {
        const r = st.revive(i.uri);
        if (this.cursorIgnoreService.shouldBlockUriFromReading(st.revive(r))) return;
        const s = e?.context ? this.getMentions(e.context, "fileSelections", i) : [];
        let o;
        s.length > 0 ? o = vz.MENTIONED_FILE : i.isFromAIEdited ? o = vz.AI_EDITED_FILE : i.isFromVisibleFiles ? o = vz.VISIBLE_FILE : o = vz.COMPOSER_FILE;
        let a = [];
        const l = this.modelService.getModel(r);
        if (l) a = l.getLinesContent();else try {
          a = (await this.fileService.readFile(r)).value.toString().split(`
`);
        } catch (c) {
          console.error(c);
        }
        if (a.length !== 0) return new Yke({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(r),
          startLineNumber: 1,
          lines: a,
          intent: o,
          isOnlyIncludedFromFolder: e?.isFromFolder ?? !1
        });
      }, {
        max: 16
      })).filter(i => i.status === "fulfilled").map(i => i.value).filter(Ym);
    } catch (n) {
      return console.error(n), [];
    }
  }
  getWorktreeUri(t, e) {
    return st.joinPath(st.file(e), this.workspaceContextService.asRelativePath(t));
  }
  async getCodeChunksFromCodeSelection(t) {
    if ((await this.cursorIgnoreService.waitForRulesLoaded("code_selection")) && !this.cursorIgnoreService.shouldBlockUriFromReading(st.revive(t.uri))) try {
      const e = t?.rawText?.split(`
`) ?? [];
      if (e.length === 0) return;
      const n = Math.min(t.range.positionLineNumber, t.range.selectionStartLineNumber),
        i = this.workspaceContextService.asRelativePath(st.revive(t.uri)),
        r = st.revive(t.uri),
        o = r.scheme === Mt.terminal || r.scheme === Mt.vscodeTerminal ? vz.TERMINAL_SELECTION : vz.CODE_SELECTION;
      return new Yke({
        relativeWorkspacePath: i,
        startLineNumber: n,
        lines: e,
        intent: o
      });
    } catch (e) {
      console.error(e);
      return;
    }
  }
  async getCodeChunksFromFolders(t, e) {
    const n = [],
      i = await Promise.all(t.map(r => this.getCodeChunksFromFolder(r, {
        ...e,
        foldersTooLarge: n
      })));
    return e?.handle && this.composerDataService && this.composerDataService.updateComposerDataSetStore(e.handle, r => r("relativePathsTooLarge", n)), i.flat();
  }
  async getCodeChunksFromFolder(t, e) {
    const {
        relativePath: n
      } = t,
      i = this.workspaceContextService.resolveRelativePath(RIt(n)),
      r = e?.worktreePath ? st.joinPath(st.file(e.worktreePath), n) : i,
      s = this.getGitIgnoreRules(r),
      o = this.workspaceContextService.getWorkspaceFolder(i)?.uri,
      a = o === void 0 ? [] : await this.getGitIgnoreRules(o),
      l = yze().add(await s).add(await a),
      c = this.folderSizeLimit.maxTotalBytes,
      u = this.folderSizeLimit.maxNumFiles,
      d = [],
      {
        totalBytes: h,
        numFiles: p
      } = await this.traverseFolder(r, l, d, c, u);
    return h >= c || p >= u ? (e?.foldersTooLarge && e.foldersTooLarge.push(n), []) : await this.getCodeChunksFromFileSelections(d, {
      isFromFolder: !0
    });
  }
  async getGitIgnoreRules(t) {
    const e = st.joinPath(t, ".gitignore");
    try {
      return (await this.fileService.readFile(e)).value.toString().split(`
`).filter(i => i.trim() !== "" && !i.startsWith("#"));
    } catch {
      return [];
    }
  }
  async traverseFolder(t, e, n, i, r) {
    const s = await this.fileService.resolve(t, {
      resolveMetadata: !0
    });
    let o = 0;
    if (s.isDirectory && s.children) for (const a of s.children) {
      const l = st.joinPath(t, a.name),
        c = this.workspaceContextService.asRelativePath(l);
      if (!(e.ignores(c) || this.filesToIgnore.has(a.name))) {
        if (a.isDirectory) {
          const u = await this.getGitIgnoreRules(l);
          e.add(u);
          const {
            totalBytes: d,
            numFiles: h
          } = await this.traverseFolder(l, e, n, i - o, r);
          o += d;
        } else if (await this.isSourceFile(c)) {
          const u = a.size ?? 0;
          if (o += u, n.push({
            uri: l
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
  async isSourceFile(t) {
    const e = this.workspaceContextService.resolveRelativePath(t),
      n = await this.fileService.resolve(e, {
        resolveMetadata: !0
      });
    return !n.isDirectory && !n.isSymbolicLink;
  }
  addContext(t) {
    const {
      contextType: e,
      value: n,
      setContext: i,
      mention: r,
      id: s,
      getContext: o,
      shouldAddToUndoRedoStack: a
    } = t;
    if (e === "fileSelections") {
      const l = n,
        c = st.revive(l.uri);
      if (this.cursorIgnoreService.shouldBlockUriFromReading(c)) return;
    }
    if (rie(e) ? this.addListContext({
      ...t,
      value: {
        ...n,
        addedWithoutMention: r === void 0
      }
    }) : (i(e, n), r && i("mentions", e, l => [...(l?.filter(c => c.uuid !== r.uuid) || []), r])), this._onDidAddContext.fire({
      contextType: e,
      value: n,
      mention: r,
      index: rie(e) ? o()[e].length - 1 : void 0,
      id: s
    }), s && a) {
      const l = this.getUndoRedoUri(s);
      this.undoRedoService.pushElement(new bat("Add Context", "add-context", l, () => {
        const {
            id: c,
            shouldAddToUndoRedoStack: u,
            ...d
          } = t,
          h = o();
        let p;
        rie(e) && (p = h[e].findIndex(f => fzt(e, f, n)), p = p === -1 ? void 0 : p), this.removeContext({
          ...d,
          index: p
        });
      }, () => {
        const {
          id: c,
          shouldAddToUndoRedoStack: u,
          ...d
        } = t;
        this.addContext({
          ...d
        });
      }));
    }
  }
  addListContext(t) {
    const {
      contextType: e,
      value: n,
      setContext: i,
      mention: r
    } = t;
    if (i(e, s => {
      const o = s || [];
      return o.some(c => fzt(e, c, n)) ? s : [...o, n];
    }), r) {
      const s = aTt(e, n);
      i("mentions", e, o => o || {}), i("mentions", e, s, o => [...(o?.filter(a => a.uuid !== r.uuid) || []), r]);
    }
  }
  removeContext(t) {
    const {
        contextType: e,
        setContext: n,
        index: i,
        id: r,
        getContext: s,
        shouldAddToUndoRedoStack: o
      } = t,
      a = s();
    let l, c;
    if (rie(e) ? (c = a[e]?.[i], l = this.removeListContext(t)) : (c = a[e], l = a.mentions[e] || [], n(e, void 0), n("mentions", e, [])), c !== void 0 && this._onDidRemoveContext.fire({
      contextType: e,
      value: c,
      index: i,
      mention: l[0],
      id: r
    }), r && o) {
      const u = this.getUndoRedoUri(r);
      this.undoRedoService.pushElement(new bat("Remove Context", "remove-context", u, () => {
        const {
          id: d,
          shouldAddToUndoRedoStack: h,
          ...p
        } = t;
        this.addContext({
          ...p,
          value: c
        });
      }, () => {
        const {
            id: d,
            shouldAddToUndoRedoStack: h,
            ...p
          } = t,
          f = s();
        let g;
        rie(e) && (g = f[e].findIndex(_ => fzt(e, _, c)), g = g === -1 ? void 0 : g), this.removeContext({
          ...p,
          index: g
        });
      }));
    }
    return l;
  }
  removeListContext(t) {
    const {
      contextType: e,
      index: n,
      setContext: i,
      getContext: r
    } = t;
    let s = [];
    return i(e, o => {
      if (!o) return o;
      if (n === void 0) {
        const c = o.slice(0, -1),
          u = o[o.length - 1];
        return s = this.removeListContextMention({
          ...t,
          item: u
        }), c;
      }
      const a = o.filter((c, u) => u !== n),
        l = o[n];
      return s = this.removeListContextMention({
        ...t,
        item: l
      }), a;
    }), s;
  }
  removeListContextMention(t) {
    const {
        contextType: e,
        item: n,
        setContext: i
      } = t,
      r = aTt(e, n);
    let s = [];
    return i("mentions", e, o => o || {}), i("mentions", e, r, o => {
      o !== void 0 && (s = o);
    }), s;
  }
  replaceListMentions(t, e, n) {
    t("mentions", i => ({
      ...i,
      [e]: n
    }));
  }
  removeMention(t) {
    const {
        setContext: e,
        uuid: n,
        getContext: i,
        id: r
      } = t,
      s = i();
    let o, a, l;
    for (const [c, u] of Object.entries(s.mentions)) if (rie(c)) {
      for (const [d, h] of Object.entries(u)) if (h.findIndex(f => f.uuid === n) !== -1) {
        const f = s[c] ?? [],
          g = f.findIndex(b => aTt(c, b) === d),
          _ = g === -1 ? void 0 : f[g];
        _ !== void 0 && h.length === 1 && (!("addedWithoutMention" in _) || !_.addedWithoutMention) ? (o = c, a = g, l = _) : e("mentions", c, d, b => {
          const y = b?.filter(S => S.uuid !== n);
          return y && y.length > 0 ? y : void 0;
        });
        break;
      }
    } else {
      if (!Array.isArray(u)) continue;
      if (u.findIndex(h => h.uuid === n) !== -1) {
        u.length === 1 ? (o = c, l = s[c]) : e("mentions", c, h => h?.filter(p => p.uuid !== n));
        break;
      }
    }
    o && this.removeContext({
      contextType: o,
      setContext: e,
      index: a,
      id: r,
      getContext: i
    });
  }
  removeAllListContext(t) {
    const {
        contextType: e,
        setContext: n,
        getContext: i,
        id: r,
        shouldAddToUndoRedoStack: s
      } = t,
      o = i();
    if (!rie(e)) throw new Error(`${e} is not a list context type`);
    const a = o[e] || [],
      l = o.mentions?.[e] || {};
    if (a.length === 0) return Object.keys(l).length > 0 && this.replaceListMentions(n, e, {}), [];
    const c = Object.values(l).flat();
    if (n(e, []), this.replaceListMentions(n, e, {}), r && s) {
      const u = this.getUndoRedoUri(r);
      this.undoRedoService.pushElement(new bat("Remove All List Context", "remove-all-list-context", u, () => {
        n(e, a), this.replaceListMentions(n, e, l);
      }, () => {
        n(e, []), this.replaceListMentions(n, e, {});
      }));
    }
    return c;
  }
  addAllListContext(t) {
    const {
      contextType: e,
      values: n,
      setContext: i,
      getContext: r,
      id: s,
      shouldAddToUndoRedoStack: o
    } = t;
    if (!rie(e)) throw new Error(`${e} is not a list context type`);
    const a = n.filter(d => {
        if (e === "fileSelections") {
          const h = d;
          return !this.cursorIgnoreService.shouldBlockUriFromReading(st.revive(h.uri));
        }
        return !0;
      }),
      l = r(),
      c = l[e] ?? [],
      u = l.mentions[e] ?? {};
    if (i(e, a), this.replaceListMentions(i, e, {}), a.forEach((d, h) => {
      this._onDidAddContext.fire({
        contextType: e,
        value: d,
        index: h
      });
    }), s && o) {
      const d = this.getUndoRedoUri(s);
      this.undoRedoService.pushElement(new bat("Add All List Context", "add-all-list-context", d, () => {
        i(e, c), this.replaceListMentions(i, e, u);
      }, () => {
        i(e, a), this.replaceListMentions(i, e, {});
      }));
    }
  }
  triggerContextChange() {
    this._onDidTriggerContextChange.fire();
  }
  async getLinterErrorsForFiles(t) {
    const e = [];
    for (const n of t) {
      const r = this.markerService.read({
        resource: n
      }).filter(s => s.severity === Qu.Error).map(s => new $qo({
        message: s.message,
        source: s.source,
        range: new Pte({
          startPosition: {
            line: vg(s.startLineNumber),
            column: vg(s.startColumn)
          },
          endPosition: {
            line: vg(s.endLineNumber),
            column: vg(s.endColumn)
          }
        }),
        relativeWorkspacePath: this.workspaceContextService.asRelativePath(n)
      }));
      if (r.length > 0) {
        const s = new rF({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(n),
          errors: r
        });
        e.push(s);
      }
    }
    return e;
  }
  isCodeChunkEqualToSelection(t, e) {
    if (t.intent !== vz.CODE_SELECTION) return !1;
    const n = st.revive(e.uri),
      i = this.workspaceContextService.asRelativePath(n);
    if (t.relativeWorkspacePath !== i) return !1;
    const r = t.startLineNumber,
      s = Math.min(e.range.positionLineNumber, e.range.selectionStartLineNumber);
    if (r !== s) return !1;
    const o = t.lines.length,
      a = Math.abs(e.range.positionLineNumber - e.range.selectionStartLineNumber) + 1;
    return o === a;
  }
  async getCurrentFileLocationData() {
    try {
      const e = (await this.getLazyAIFileInfoService()).getLastActiveFileEditor();
      if (!e) return;
      const n = WYt(e);
      let i;
      if (n ? i = n?.activeCodeEditor : i = e.getControl(), !i) return;
      const r = await this.getFileLocationData(i);
      return r || void 0;
    } catch {
      return;
    }
  }
  async getFileLocationData(t) {
    try {
      if (!t) return;
      const e = t.getPosition();
      if (!e) return;
      const n = t.getModel();
      if (!n || !("uri" in n) || !("getLineContent" in n)) return;
      let i = n.uri;
      if (i.scheme === Mt.vscodeNotebookCell) try {
        i = zpn(i);
      } catch {
        console.error("Error when converting notebook cell URI to notebook URI");
      }
      if (!(await this.cursorIgnoreService.waitForRulesLoaded("current_file")) || this.cursorIgnoreService.shouldBlockUriFromReading(i)) return;
      const r = this.workspaceContextService.asRelativePath(i),
        s = n.getLineContent(e.lineNumber);
      return new lEr({
        relativeWorkspacePath: r,
        lineNumber: e.lineNumber,
        text: s
      });
    } catch (e) {
      console.error("Error in getFileLocationData:", e);
      return;
    }
  }
  isFileContentBinary(t) {
    if (t.length === 0) return !1;
    for (let e = 0; e < t.length; e++) if (t[e] === 0) return !0;
    try {
      return new TextDecoder("utf-8", {
        fatal: !0
      }).decode(t), !1;
    } catch {
      return !0;
    }
  }
  async getContextObjectFromPopulatedConversationMessage(t, e) {
    const n = Ly();
    function i(r, s, o) {
      r.some(a => fzt(o, a, s)) || r.push(s);
    }
    if ((t.attachedCodeChunks ?? []).forEach(r => {
      const s = this.workspaceContextService.resolveRelativePath(r.relativeWorkspacePath);
      let o = "none";
      switch (r.summarizationStrategy) {
        case doi.SUMMARIZED:
          o = "summarized";
          break;
        case doi.EMBEDDED:
          o = "embeddings";
          break;
      }
      if (r.intent === vz.CODE_SELECTION) {
        const a = r.startLineNumber,
          l = r.startLineNumber + (r.lines?.length ?? 1) - 1,
          c = {
            uri: s,
            range: {
              selectionStartLineNumber: a,
              selectionStartColumn: 1,
              positionLineNumber: l,
              positionColumn: 1
            },
            text: (r.lines ?? []).join(`
`),
            summarizationStrategy: o
          };
        i(n.selections, c, "selections");
      } else if (r.intent === vz.COMPOSER_FILE || r.intent === vz.MENTIONED_FILE) {
        const a = {
          uri: s,
          summarizationStrategy: o
        };
        i(n.fileSelections, a, "fileSelections");
      }
    }), t.commits && t.commits.length > 0 && (n.selectedCommits = t.commits.map(r => ({
      sha: r.sha,
      message: r.message ?? ""
    }))), t.pullRequests && t.pullRequests.length > 0 && (n.selectedPullRequests = t.pullRequests.map(r => ({
      id: Number(r.id),
      number: Number(r.number),
      title: r.title ?? ""
    }))), t.gitDiffs && t.gitDiffs.length > 0 && (n.gitDiff = t.gitDiffs.some(r => r.diffType === DAe.DIFF_TO_HEAD), n.gitDiffFromBranchToMain = t.gitDiffs.some(r => r.diffType === DAe.DIFF_FROM_BRANCH_TO_MAIN)), n.selectedDocs = t.documentationSelections.map(r => ({
      ...r
    })), n.externalLinks = t.externalLinks.map(r => ({
      ...r
    })), n.cursorRules = t.cursorRules.filter(r => r.isFromGlob !== !0).map(r => ({
      filename: r.name + xEb
    })), n.cursorCommands = (t.cursorCommands ?? []).map(r => ({
      filename: r.name,
      content: r.content,
      parameters: r.pluginCapability ? {
        pluginCapability: r.pluginCapability
      } : void 0
    })), t.images && t.images.length > 0) {
      const r = t.images.filter(s => s.uuid && s.uuid.length > 0);
      if (r.length > 0) {
        const o = this.workspaceContextService.getWorkspace().id,
          a = await Promise.all(r.map(async l => {
            try {
              const c = l.uuid,
                u = `${c}.png`,
                d = js(this.environmentService.workspaceStorageHome, o, "images", u);
              if (!(await this.fileService.exists(d))) {
                if (l.data.byteLength === 0) return;
                const p = Ar.wrap(l.data),
                  f = VUf(l.data) ? (await YUf({
                    buffer: p,
                    mimeType: void 0
                  }, {
                    hostService: this.hostService
                  }, void 0)).buffer : p;
                await this.fileService.writeFile(d, f);
              }
              return {
                uuid: c,
                path: d.fsPath,
                dimension: {
                  width: l.dimension?.width ?? 0,
                  height: l.dimension?.height ?? 0
                },
                loadedAt: Date.now()
              };
            } catch (c) {
              console.error("[getContextObjectFromPopulatedConversationMessage] Error processing image:", c);
              return;
            }
          }));
        n.selectedImages = a.filter(Ym);
      }
    }
    if (e !== void 0) {
      const r = Date.now(),
        s = o => ({
          uuid: o.uuid,
          path: o.path,
          filename: o.filename,
          mimeType: o.mimeType,
          loadedAt: r
        });
      n.selectedVideos = e.selectedVideos.map(s), n.selectedDocuments = e.selectedDocuments.map(s);
    }
    return n;
  }
};
Oqc = Ae([F(0, N8), F(1, zh), F(2, kr), F(3, Vr), F(4, ob), F(5, uy), F(6, q3), F(7, _n), F(8, NE), F(9, mr), F(10, ld), F(11, Fy), F(12, no), F(13, fi), F(14, oy), F(15, Ec)], Oqc), Cn(TG, Oqc, 1), E(), kt();
var Fqc = Qn("onboardingService");
Ss(), E(), Un(), wy(), Ja(), zv(), jc(), Pm(), Ve(), qu(), wr(), jlt(), Sn(), ta(), lf(), oT(), FPi(), Aoi(), fT(), fs(), BRi(), $Ce(), CMi(), Ywl(), n4e(), ble(), eMe(), R_l(), xw(), Rs(), uI(), sU();
var Bqc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(), this.workspaceContextService = t, this.fastContextService = e, this.aiUtilsService = n, this.telemetryService = i, this.codeEditorService = r, this.markerService = s, this.reactiveStorageService = o, this.aiContextSessionService = a, this.textModelService = l, this.fileService = c, this.aiService = u, this.cmdKStateService = d, this.cursorHooksService = h, this.cursorRulesService = p, this.cursorAuthenticationService = f, this.privateInferenceEnablementService = g, this.contextSessionUuidCounter = new Map(), this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), this._register(this.cmdKStateService.onPromptBarAdded(_ => {
      this.aiContextSessionService.getReactiveReadonlyContextSession(_.contextSessionUuid) === void 0 && this.aiContextSessionService.createContextSession({
        ...Qwl(),
        explicitUuid: _.contextSessionUuid
      });
    })), this._register(this.cmdKStateService.onPromptBarRemoved(_ => {
      this.aiContextSessionService.removeContextSession(_.contextSessionUuid);
    }));
  }
  async rerankTerminalCmdK(t) {
    if (!dL(this.privateInferenceEnablementService, "cmdk")) throw new ECe("cmdk");
    const n = await this.aiService.cmdKClient(),
      i = await this.aiService.getExplicitContext(),
      r = await (async () => new X$e({
        explicitContext: i
      }))(),
      s = new FEr({
        contextItems: t,
        legacyContext: r,
        cmdKOptions: {
          modelDetails: new Ff({
            modelName: "default"
          })
        }
      });
    return n.rerankTerminalCmdKContext(s, {
      headers: bh(xi())
    });
  }
  async rerankCmdK(t) {
    if (!dL(this.privateInferenceEnablementService, "cmdk")) throw new ECe("cmdk");
    const n = await this.aiService.cmdKClient(),
      i = !1,
      r = await this.aiService.getExplicitContext();
    r.context = r.context.trim() === "" ? "" : r.context;
    const s = await (async () => new X$e({
        explicitContext: r
      }))(),
      o = new FEr({
        contextItems: t,
        legacyContext: s,
        cmdKOptions: {
          modelDetails: wMn(),
          useReranker: i
        }
      });
    return n.rerankCmdKContext(o, {
      headers: bh(xi())
    });
  }
  async getPreparedImagesData(t, e, n = 512) {
    const i = [];
    for (const r of t) {
      const s = await FRi(r, () => e(r.uuid), o => this.fileService.readFile(o), n);
      i.push(s);
    }
    return i;
  }
  async getPreparedEditRequest({
    query: t,
    fastMode: e,
    lineRange: n,
    codeBlocks: i,
    docs: r,
    spoofedSelection: s,
    spoofedDiagnostics: o,
    spoofedCellId: a,
    originalRequest: l,
    modelUriForEdit: c,
    images: u,
    links: d,
    rules: h,
    promptBarId: p,
    generationUUID: f,
    modelName: g
  }) {
    const _ = t,
      b = this.codeEditorService.getActiveCodeEditor();
    if (!b || !b.hasModel()) throw new Error("No model found, cannot edit.");
    c || (c = b.getModel().uri);
    const y = await this.textModelService.createModelReference(c);
    try {
      const S = y.object.textEditorModel,
        k = Math.min(Math.max(n.endLineNumberExclusive - 1, n.startLineNumber), S.getLineCount()),
        w = S.getLineMaxColumn(k),
        T = new _u(n.startLineNumber, 1, k, w),
        I = o ?? eXf(this.markerService, c, T),
        A = S.getValue();
      if (this.cursorHooksService.hasHookForStep(qd.beforeReadFile)) try {
        const H = await A_l([c.fsPath], h, this.cursorRulesService);
        if ((await this.cursorHooksService.executeHookForStep(qd.beforeReadFile, {
          conversation_id: p ?? "",
          generation_id: f ?? "",
          model: g ?? "",
          content: A,
          file_path: c.fsPath,
          attachments: H
        }))?.permission === "deny") throw new sYt(c.fsPath);
      } catch (H) {
        if (H instanceof sYt) throw H;
        console.error("[cmd-k] error executing beforeReadFile hook", H);
      }
      const P = await this.aiService.getCurrentFileInfoFromRawWithScrubbingAndNotebookHandling(c, A, T, s, a),
        M = new rF({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(c),
          errors: I,
          fileContents: P?.contents
        }),
        [N, O] = e ? [[], []] : await Promise.all([this.fastContextService.getEmbeddingsFromCache(_), this.fastContextService.getNonEmbeddingChunks(_)]),
        U = i === void 0 ? [] : i.map(H => ({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(st.revive(H.uri)),
          range: {
            startPosition: {
              line: vg(H.range.selectionStartLineNumber),
              column: vg(H.range.selectionStartColumn)
            },
            endPosition: {
              line: vg(H.range.positionLineNumber),
              column: vg(H.range.positionColumn)
            }
          },
          contents: H.rawText ?? H.text,
          signatures: {
            ranges: []
          },
          detailedLines: H.rawText ? H.rawText.split(`
`).map((W, z) => ({
            text: W,
            lineNumber: vg(z + H.range.selectionStartLineNumber),
            isSignature: !1
          })) : []
        })),
        j = await this.aiService.getExplicitContext();
      return j.context = j.context.trim() === "" ? "" : j.context, {
        conversation: [],
        repositories: [],
        sessionId: "",
        fastMode: e,
        query: _,
        currentFile: P,
        workspaceRootPath: this.aiUtilsService.getWorkspaceRootPath(),
        explicitContext: j,
        linterErrors: M,
        promptCodeBlocks: U,
        codeBlocks: [...N.map(H => Adl(H)), ...O.map(H => Adl(H))],
        documentationIdentifiers: r === void 0 ? [] : r.map(H => H.docId),
        originalRequest: l,
        images: u ? await this.getPreparedImagesData(u, H => {}) : [],
        links: d ?? [],
        rules: h ?? []
      };
    } finally {
      y.dispose();
    }
  }
};
Bqc = Ae([F(0, kr), F(1, fVe), F(2, IEb), F(3, Ov), F(4, Xu), F(5, q3), F(6, ia), F(7, UPn), F(8, zh), F(9, Vr), F(10, Ql), F(11, aU), F(12, PV), F(13, SR), F(14, ts), F(15, zT)], Bqc), Cn(fgs, Bqc, 1), E(), Un(), yD(), Js(), kt(), zv(), jc(), Ss(), Pm(), U4(), yPe(), Ve(), qu(), wr(), Zxr(), Sn(), ta(), lf(), Ywl(), Fae(), ble(), Dxn(), Ja(), Wsf(), FPi(), Aoi(), Tks(), JFe(), RJ(), xw(), cC(), hle(), t7(), qt(), _W(), Clt(), Xwl(), CMi(), n4e(), eMe(), Xn(), Jy(), Rs(), uI(), sU(), R_l();
function KlI(t) {
  const e = [];
  let n = !0;
  return (async () => {
    for await (const r of t) {
      const s = {
        value: r,
        done: !1
      };
      e.forEach(o => o(s));
    }
    const i = {
      value: void 0,
      done: !0
    };
    e.forEach(r => r(i)), n = !1;
  })(), function () {
    let r = [],
      s = null;
    const o = l => {
      s ? (s(l), s = null) : r.push(l);
    };
    e.push(o);
    async function* a() {
      try {
        for (; n || r.length;) r.length ? yield r.shift().value : await new Promise(l => {
          s = c => {
            l(), c.done || r.push(c);
          };
        });
      } finally {
        const l = e.indexOf(o);
        l !== -1 && e.splice(l, 1);
      }
    }
    return {
      [Symbol.asyncIterator]() {
        return a();
      }
    };
  };
}