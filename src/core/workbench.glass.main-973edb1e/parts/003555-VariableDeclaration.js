var zjn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.fileService = t, this.configurationService = e, this.contextService = n, this.notificationService = i, this.openerService = r, this.uriIdentityService = s, this.hostService = o, this.telemetryService = a, this.watchedWorkspaces = new od(u => this.uriIdentityService.extUri.getComparisonKey(u));
    const c = l.userHome({
      preferLocal: !0
    });
    this.cursorManagedWorktreesRoot = st.joinPath(c, ...fTt.split("/")), this.cursorManagedWorktreesExclusion = `${this.cursorManagedWorktreesRoot.fsPath}${yS}**`, this.registerListeners(), this.refresh();
  }
  registerListeners() {
    this._register(this.contextService.onDidChangeWorkspaceFolders(t => this.onDidChangeWorkspaceFolders(t))), this._register(this.contextService.onDidChangeWorkbenchState(() => this.onDidChangeWorkbenchState())), this._register(this.configurationService.onDidChangeConfiguration(t => this.onDidChangeConfiguration(t))), this._register(this.fileService.onDidWatchError(t => this.onDidWatchError(t)));
  }
  onDidChangeWorkspaceFolders(t) {
    for (const e of t.removed) this.unwatchWorkspace(e);
    for (const e of t.added) this.watchWorkspace(e);
  }
  onDidChangeWorkbenchState() {
    this.refresh();
  }
  onDidChangeConfiguration(t) {
    (t.affectsConfiguration("files.watcherExclude") || t.affectsConfiguration("files.watcherInclude")) && this.refresh();
  }
  onDidWatchError(t) {
    const e = t.toString();
    let n;
    if (e.indexOf("ENOSPC") >= 0) {
      if (n = "ENOSPC", this.isCursorManagedCloudWorkspace()) return;
      this.notificationService.prompt(ii.Warning, D(7321, null), [{
        label: D(7322, null),
        run: () => this.openerService.open(st.parse("https://go.microsoft.com/fwlink/?linkid=867693"))
      }], {
        sticky: !0,
        neverShowAgain: {
          id: "ignoreEnospcError",
          isSecondary: !0,
          scope: Vte.WORKSPACE
        }
      });
    } else e.indexOf("EUNKNOWN") >= 0 ? (n = "EUNKNOWN", this.notificationService.prompt(ii.Warning, D(7323, null), [{
      label: D(7324, null),
      run: () => this.hostService.reload()
    }], {
      sticky: !0,
      priority: $S.SILENT
    })) : e.indexOf("ETERM") >= 0 && (n = "ETERM");
  }
  isCursorManagedCloudWorkspace() {
    return this.contextService.getWorkspace().folders.some(t => v2(t.uri.authority) !== void 0);
  }
  watchWorkspace(t) {
    if (nMv(_w(this.contextService.getWorkspace()))) return;
    const e = [],
      n = this.configurationService.getValue({
        resource: t.uri
      });
    if (n.files?.watcherExclude) for (const s in n.files.watcherExclude) s && n.files.watcherExclude[s] === !0 && e.push(s);
    for (const s of this.getAdditionalWatcherExcludes(t)) e.includes(s) || e.push(s);
    const i = new od(s => this.uriIdentityService.extUri.getComparisonKey(s));
    if (i.set(t.uri, t.uri), n.files?.watcherInclude) {
      for (const s of n.files.watcherInclude) if (s) if (Aj(s)) {
        const o = st.file(s).with({
          scheme: t.uri.scheme
        });
        this.uriIdentityService.extUri.isEqualOrParent(o, t.uri) && i.set(o, o);
      } else {
        const o = t.toResource(s);
        i.set(o, o);
      }
    }
    const r = new Pt();
    for (const [, s] of i) r.add(this.fileService.watch(s, {
      recursive: !0,
      excludes: e
    }));
    this.watchedWorkspaces.set(t.uri, r);
  }
  getAdditionalWatcherExcludes(t) {
    const e = [];
    return !this.uriIdentityService.extUri.isEqualOrParent(this.cursorManagedWorktreesRoot, t.uri) || this.uriIdentityService.extUri.isEqualOrParent(t.uri, this.cursorManagedWorktreesRoot) || e.push(this.cursorManagedWorktreesExclusion), e;
  }
  unwatchWorkspace(t) {
    this.watchedWorkspaces.has(t.uri) && (Bc(this.watchedWorkspaces.get(t.uri)), this.watchedWorkspaces.delete(t.uri));
  }
  refresh() {
    this.unwatchWorkspaces();
    for (const t of this.contextService.getWorkspace().folders) this.watchWorkspace(t);
  }
  unwatchWorkspaces() {
    for (const [, t] of this.watchedWorkspaces) t.dispose();
    this.watchedWorkspaces.clear();
  }
  dispose() {
    super.dispose(), this.unwatchWorkspaces();
  }
};
zjn.ID = "workbench.contrib.workspaceWatcher", zjn = Ae([F(0, Vr), F(1, fi), F(2, kr), F(3, $r), F(4, oc), F(5, rh), F(6, Ec), F(7, Ov), F(8, yd)], zjn), E(), Lt(), fU(), Ve(), G4(), ZI();
var QYi = class extends at {
  constructor(t, e, n) {
    super(), this.activityService = t, this.workingCopyService = e, this.filesConfigurationService = n, this.badgeHandle = this._register(new ei()), this.lastKnownDirtyCount = 0, this.updateActivityBadge(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.workingCopyService.onDidChangeDirty(t => this.onWorkingCopyDidChangeDirty(t)));
  }
  onWorkingCopyDidChangeDirty(t) {
    const e = t.isDirty();
    e && !(t.capabilities & 2) && this.filesConfigurationService.hasShortAutoSaveDelay(t.resource) || (e || this.lastKnownDirtyCount > 0) && this.updateActivityBadge();
  }
  updateActivityBadge() {
    const t = this.lastKnownDirtyCount = this.workingCopyService.dirtyCount;
    t > 0 ? this.badgeHandle.value = this.activityService.showViewContainerActivity(FMe, {
      badge: new g8e(t, e => e === 1 ? D(7325, null) : D(7326, null, t))
    }) : this.badgeHandle.clear();
  }
};
QYi.ID = "workbench.contrib.dirtyFilesIndicator", QYi = Ae([F(0, Ere), F(1, i5), F(2, gT)], QYi), Fd(), rB(), sDe(), E(), Ve(), Sn(), Rr(), nDn(), fs();
var pbI = class {
    canSerialize(t) {
      return !0;
    }
    serialize(t) {
      const e = t,
        n = e.resource,
        i = e.preferredResource,
        r = {
          resourceJSON: n.toJSON(),
          preferredResourceJSON: Xc(n, i) ? void 0 : i,
          name: e.getPreferredName(),
          description: e.getPreferredDescription(),
          encoding: e.getEncoding(),
          modeId: e.getPreferredLanguageId()
        };
      return JSON.stringify(r);
    }
    deserialize(t, e) {
      return t.invokeFunction(n => {
        const i = JSON.parse(e),
          r = st.revive(i.resourceJSON),
          s = st.revive(i.preferredResourceJSON),
          o = i.name,
          a = i.description,
          l = i.encoding,
          c = i.modeId,
          u = n.get(D3t).createTextEditor({
            resource: r,
            label: o,
            description: a,
            encoding: l,
            languageId: c,
            forceFile: !0
          });
        return s && u.setPreferredResource(s), u;
      });
    }
  },
  ZYi = class extends at {
    constructor(t, e, n) {
      super(), this.textEditorService = e, this.fileService = n, this._register(t.registerHandler(this));
    }
    handles(t) {
      return t.typeId === _xt && this.fileService.canHandleResource(t.resource);
    }
    handlesSync(t) {
      return t.typeId === _xt && this.fileService.hasProvider(t.resource);
    }
    isOpen(t, e) {
      return this.handlesSync(t) ? Xc(t.resource, e.resource) : !1;
    }
    createEditor(t) {
      return this.textEditorService.createTextEditor({
        resource: t.resource,
        forceFile: !0
      });
    }
  };
ZYi.ID = "workbench.contrib.fileEditorWorkingCopyEditorHandler", ZYi = Ae([F(0, Hpt), F(1, D3t), F(2, Vr)], ZYi), b4(), ur(), E(), Lt(), uP(), Eo(), sh(), gu(), fU(), y_(), cd(), pxt(), fs(), wr(), er(), mT(), kt(), jl(), $o(), Nd(), dB(), zp(), sDe(), r7(), ur(), jM(), bd(), ZI(), E(), qn(), xz(), Lt(), ss(), Vi(), kt(), ug(), fU(), LMv();
var $3b = "cursor.skill.publishMenu",
  mbI = ft.and(X4.isEqualTo(cDi), BA.negate(), Ih.Filename.isEqualTo("SKILL.md"), ft.regex(Ih.Path.key, /[/\\]\.cursor[/\\](?:skills|plugins)[/\\]/));
Ht(class extends ln {
  constructor() {
    super({
      id: $3b,
      title: xt(5402, "Skill Publishing"),
      menu: {
        id: Nt.EditorTitle,
        group: "navigation",
        order: -1,
        when: mbI
      }
    });
  }
  run() {}
});
var NYc = class extends Hj {
  constructor(t, e, n, i) {
    super(void 0, t, n), this.resource = e, this.instantiationService = i;
  }
  render(t) {
    this.element = t, ay(t);
    const e = t.appendChild(wi(".skill-publish-menu-action-item"));
    this._register(R5w(this.instantiationService, {
      container: e,
      filePath: this.resource?.fsPath
    }));
  }
};
NYc = Ae([F(3, _n)], NYc);
var Vjn = class extends T0b {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    super(Vjn.ID, t, i, s, o, l, a, c, e), this.paneCompositeService = n, this.contextService = r, this.textFileService = u, this.explorerService = d, this.uriIdentityService = h, this.pathService = p, this.configurationService = f, this.preferencesService = g, this.hostService = _, this.filesConfigurationService = b, this._register(this.fileService.onDidFilesChange(y => this.onDidFilesChange(y))), this._register(this.fileService.onDidRunOperation(y => this.onDidRunOperation(y)));
  }
  onDidFilesChange(t) {
    for (const e of t.rawDeleted) this.clearEditorViewState(e);
  }
  onDidRunOperation(t) {
    t.operation === 2 && t.target && this.moveEditorViewState(t.resource, t.target.resource, this.uriIdentityService.extUri);
  }
  getTitle() {
    return this.input ? this.input.getName() : D(6942, null);
  }
  get input() {
    return this._input;
  }
  getActionViewItem(t, e) {
    return t.id === $3b ? this.instantiationService.createInstance(NYc, t, this.input?.resource, e) : super.getActionViewItem(t, e);
  }
  async setInput(t, e, n, i) {
    ad("code/willSetInputToTextFileEditor"), await super.setInput(t, e, n, i);
    try {
      const r = await t.resolve(e);
      if (i.isCancellationRequested) return;
      if (r instanceof lVi) return this.openAsBinary(t, e);
      const s = r,
        o = Pd(this.editorControl);
      if (o.setModel(s.textEditorModel), !Mui(e?.viewState)) {
        const a = this.loadEditorViewState(t, n);
        a && (e?.selection && (a.cursorState = []), o.restoreViewState(a));
      }
      e && PVe(e, o, 1), o.updateOptions(this.getReadonlyConfiguration(s.isReadonly())), o.handleInitialized && o.handleInitialized();
    } catch (r) {
      await this.handleSetInputError(r, t, e);
    }
    ad("code/didSetInputToTextFileEditor");
  }
  async handleSetInputError(t, e, n) {
    if (t.textFileOperationResult === 0) return this.openAsBinary(e, n);
    if (t.fileOperationResult === 0) {
      const i = [];
      throw i.push(Cf({
        id: "workbench.files.action.openFolder",
        label: D(6943, null),
        run: async () => this.hostService.openWindow([{
          folderUri: e.resource
        }], {
          forceNewWindow: !0
        })
      })), this.contextService.isInsideWorkspace(e.preferredResource) && i.push(Cf({
        id: "workbench.files.action.reveal",
        label: D(6944, null),
        run: async () => (await this.paneCompositeService.openPaneComposite(FMe, 0, !0), this.explorerService.select(e.preferredResource, !0))
      })), fMr(D(6945, null), i, {
        forceMessage: !0
      });
    }
    if (t.fileOperationResult === 7) {
      let i;
      throw t instanceof I9t ? i = D(6946, null, _A.formatSize(t.size)) : i = D(6947, null), gfh(this.group, e, n, i, this.preferencesService);
    }
    throw t.fileOperationResult === 1 && !this.filesConfigurationService.isReadonly(e.preferredResource) && (await this.pathService.hasValidBasename(e.preferredResource)) ? fMr(new vA(D(6948, null), 1), [Cf({
      id: "workbench.files.action.createMissingFile",
      label: D(6949, null),
      run: async () => (await this.textFileService.create([{
        resource: e.preferredResource
      }]), this.editorService.openEditor({
        resource: e.preferredResource,
        options: {
          pinned: !0
        }
      }))
    })], {
      allowDialog: !0
    }) : t;
  }
  openAsBinary(t, e) {
    const n = this.configurationService.getValue("workbench.editor.defaultBinaryEditor"),
      i = {
        ...e,
        activation: MZ.PRESERVE
      };
    n && n !== "" && n !== lT.id ? this.doOpenAsBinaryInDifferentEditor(this.group, n, t, i) : this.doOpenAsBinaryInSameEditor(this.group, n, t, i);
  }
  doOpenAsBinaryInDifferentEditor(t, e, n, i) {
    this.editorService.replaceEditors([{
      editor: n,
      replacement: {
        resource: n.resource,
        options: {
          ...i,
          override: e
        }
      }
    }], t);
  }
  doOpenAsBinaryInSameEditor(t, e, n, i) {
    e === lT.id ? (n.setForceOpenAsText(), n.setPreferredLanguageId(Tbs), i = {
      ...i,
      forceReload: !0
    }) : n.setForceOpenAsBinary(), t.openEditor(n, i);
  }
  clearInput() {
    super.clearInput(), this.editorControl?.setModel(null);
  }
  createEditorControl(t, e) {
    ad("code/willCreateTextFileEditorControl"), super.createEditorControl(t, e), ad("code/didCreateTextFileEditorControl");
  }
  tracksEditorViewState(t) {
    return t instanceof M8e;
  }
  tracksDisposedEditorViewState() {
    return !0;
  }
};
Vjn.ID = cDi, Vjn = Ae([F(1, Vr), F(2, jO), F(3, _n), F(4, kr), F(5, yi), F(6, ew), F(7, mr), F(8, Ul), F(9, wa), F(10, lv), F(11, xR), F(12, rh), F(13, yd), F(14, fi), F(15, xy), F(16, Ec), F(17, gT)], Vjn);
var JYi = class {
  constructor(t) {
    t.registerFormatter({
      scheme: Mt.file,
      formatting: {
        label: "${authority}${path}",
        separator: yS,
        tildify: !La,
        normalizeDriveLetter: La,
        authorityPrefix: yS + yS,
        workspaceSuffix: ""
      }
    });
  }
};
JYi.ID = "workbench.contrib.fileUriLabel", JYi = Ae([F(0, Kp)], JYi), Cn(xR, XYi, 1), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Vjn, Vjn.ID, D(7157, null)), [new qp(M8e)]), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(qjn, qjn.ID, D(7158, null)), [new qp(M8e)]), Ui.as(Vv.EditorFactory).registerFileEditorFactory({
  typeId: DXt,
  createFileEditor: (t, e, n, i, r, s, o, a) => a.createInstance(M8e, t, e, n, i, r, s, o),
  isFileEditor: t => t instanceof M8e
}), Ui.as(Vv.EditorFactory).registerEditorSerializer(DXt, pbI), Wo(ZYi.ID, ZYi, Ho.BlockRestore), Wo(VYi.ID, VYi, Ho.BlockStartup), Wo(KYi.ID, KYi, Ho.BlockStartup), Wo(JYi.ID, JYi, Ho.BlockStartup), Wo(zjn.ID, zjn, Ho.AfterRestored, {
  disableInGlass: !0
}), Wo(QYi.ID, QYi, Ho.BlockStartup);
var LYc = Ui.as(_p.Configuration),
  fbI = vw ? {
    type: "string",
    scope: 1,
    enum: [bY.OFF, bY.ON_EXIT, bY.ON_EXIT_AND_WINDOW_CLOSE],
    default: bY.ON_EXIT,
    markdownEnumDescriptions: [D(7159, null), D(7160, null), D(7161, null)],
    markdownDescription: D(7162, null, bY.ON_EXIT, bY.ON_EXIT_AND_WINDOW_CLOSE)
  } : {
    type: "string",
    scope: 1,
    enum: [bY.OFF, bY.ON_EXIT_AND_WINDOW_CLOSE],
    default: bY.ON_EXIT_AND_WINDOW_CLOSE,
    markdownEnumDescriptions: [D(7163, null), D(7164, null)],
    markdownDescription: D(7165, null, bY.ON_EXIT, bY.ON_EXIT_AND_WINDOW_CLOSE)
  };
LYc.registerConfiguration({
  id: "files",
  order: 9,
  title: D(7166, null),
  type: "object",
  properties: {
    [G3o]: {
      type: "object",
      markdownDescription: D(7167, null),
      default: {
        "**/.git": !0,
        "**/.svn": !0,
        "**/.hg": !0,
        "**/.DS_Store": !0,
        "**/Thumbs.db": !0,
        ...(ih ? {
          "**/*.crswap": !0
        } : void 0)
      },
      scope: 5,
      additionalProperties: {
        anyOf: [{
          type: "boolean",
          enum: [!0, !1],
          enumDescriptions: [D(7168, null), D(7169, null)],
          description: D(7170, null)
        }, {
          type: "object",
          properties: {
            when: {
              type: "string",
              pattern: "\\w*\\$\\(basename\\)\\w*",
              default: "$(basename).ext",
              markdownDescription: D(7171, null)
            }
          }
        }]
      }
    },
    [Tmn]: {
      type: "object",
      markdownDescription: D(7172, null),
      additionalProperties: {
        type: "string"
      }
    },
    "files.encoding": {
      type: "string",
      enum: Object.keys(jJ),
      default: "utf8",
      description: D(7173, null),
      scope: 6,
      enumDescriptions: Object.keys(jJ).map(t => jJ[t].labelLong),
      enumItemLabels: Object.keys(jJ).map(t => jJ[t].labelLong)
    },
    "files.autoGuessEncoding": {
      type: "boolean",
      default: !1,
      markdownDescription: D(7174, null, "`#files.encoding#`"),
      scope: 6
    },
    "files.candidateGuessEncodings": {
      type: "array",
      items: {
        type: "string",
        enum: Object.keys(pDi),
        enumDescriptions: Object.keys(pDi).map(t => pDi[t].labelLong)
      },
      default: [],
      markdownDescription: D(7175, null, "`#files.encoding#`"),
      scope: 6
    },
    "files.eol": {
      type: "string",
      enum: [`
`, `\r
`, "auto"],
      enumDescriptions: [D(7176, null), D(7177, null), D(7178, null)],
      default: "auto",
      description: D(7179, null),
      scope: 6
    },
    "files.enableTrash": {
      type: "boolean",
      default: !0,
      description: D(7180, null)
    },
    "files.trimTrailingWhitespace": {
      type: "boolean",
      default: !1,
      description: D(7181, null),
      scope: 6
    },
    "files.trimTrailingWhitespaceInRegexAndStrings": {
      type: "boolean",
      default: !0,
      description: D(7182, null),
      scope: 6
    },
    "files.insertFinalNewline": {
      type: "boolean",
      default: !1,
      description: D(7183, null),
      scope: 6
    },
    "files.trimFinalNewlines": {
      type: "boolean",
      default: !1,
      description: D(7184, null),
      scope: 6
    },
    "files.autoSave": {
      type: "string",
      enum: [S8.OFF, S8.AFTER_DELAY, S8.ON_FOCUS_CHANGE, S8.ON_WINDOW_CHANGE],
      markdownEnumDescriptions: [D(7185, null), D(7186, null), D(7187, null), D(7188, null)],
      default: ih ? S8.AFTER_DELAY : S8.OFF,
      markdownDescription: D(7189, null, S8.OFF, S8.AFTER_DELAY, S8.ON_FOCUS_CHANGE, S8.ON_WINDOW_CHANGE, S8.AFTER_DELAY),
      scope: 6
    },
    "files.autoSaveDelay": {
      type: "number",
      default: 1e3,
      minimum: 0,
      markdownDescription: D(7190, null, S8.AFTER_DELAY),
      scope: 6
    },
    "files.autoSaveWorkspaceFilesOnly": {
      type: "boolean",
      default: !1,
      markdownDescription: D(7191, null, "`#files.autoSave#`"),
      scope: 6
    },
    "files.autoSaveWhenNoErrors": {
      type: "boolean",
      default: !1,
      markdownDescription: D(7192, null, "`#files.autoSave#`"),
      scope: 6
    },
    "files.watcherExclude": {
      type: "object",
      patternProperties: {
        ".*": {
          type: "boolean"
        }
      },
      default: {
        ".git/objects/**": !0,
        ".git/subtree-cache/**": !0,
        ".hg/store/**": !0,
        "*/.git/objects/**": !0,
        "*/.git/subtree-cache/**": !0,
        "*/.hg/store/**": !0
      },
      markdownDescription: D(7193, null),
      scope: 5
    },
    "files.watcherInclude": {
      type: "array",
      items: {
        type: "string"
      },
      default: [],
      description: D(7194, null),
      scope: 5
    },
    "files.hotExit": fbI,
    "files.defaultLanguage": {
      type: "string",
      markdownDescription: D(7195, null)
    },
    [q3o]: {
      type: "object",
      patternProperties: {
        ".*": {
          type: "boolean"
        }
      },
      default: {},
      markdownDescription: D(7196, null),
      scope: 5
    },
    [z3o]: {
      type: "object",
      patternProperties: {
        ".*": {
          type: "boolean"
        }
      },
      default: {},
      markdownDescription: D(7197, null),
      scope: 5
    },
    [m_d]: {
      type: "boolean",
      markdownDescription: D(7198, null),
      default: !1
    },
    "files.restoreUndoStack": {
      type: "boolean",
      description: D(7199, null),
      default: !0
    },
    "files.saveConflictResolution": {
      type: "string",
      enum: ["askUser", "overwriteFileOnDisk"],
      enumDescriptions: [D(7200, null), D(7201, null)],
      description: D(7202, null),
      default: "askUser",
      scope: 6
    },
    "files.dialog.defaultPath": {
      type: "string",
      pattern: "^((\\/|\\\\\\\\|[a-zA-Z]:\\\\).*)?$",
      patternErrorMessage: D(7203, null),
      description: D(7204, null),
      scope: 2
    },
    "files.simpleDialog.enable": {
      type: "boolean",
      description: D(7205, null),
      default: !1
    },
    "files.participants.timeout": {
      type: "number",
      default: 6e4,
      markdownDescription: D(7206, null)
    }
  }
}), LYc.registerConfiguration({
  ...c8e,
  properties: {
    "editor.formatOnSave": {
      type: "boolean",
      markdownDescription: D(7207, null, "`#files.autoSave#`"),
      scope: 6
    },
    "editor.formatOnSaveMode": {
      type: "string",
      default: "file",
      enum: ["file", "modifications", "modificationsIfAvailable"],
      enumDescriptions: [D(7208, null), D(7209, null), D(7210, null)],
      markdownDescription: D(7211, null),
      scope: 6
    }
  }
}), LYc.registerConfiguration({
  id: "explorer",
  order: 10,
  title: D(7212, null),
  type: "object",
  properties: {
    "explorer.openEditors.visible": {
      type: "number",
      description: D(7213, null),
      default: 9,
      minimum: 1
    },
    "explorer.openEditors.minVisible": {
      type: "number",
      description: D(7214, null),
      default: 0,
      minimum: 0
    },
    "explorer.openEditors.sortOrder": {
      type: "string",
      enum: ["editorOrder", "alphabetical", "fullPath"],
      description: D(7215, null),
      enumDescriptions: [D(7216, null), D(7217, null), D(7218, null)],
      default: "editorOrder"
    },
    "explorer.autoReveal": {
      type: ["boolean", "string"],
      enum: [!0, !1, "focusNoScroll"],
      default: !0,
      enumDescriptions: [D(7219, null), D(7220, null), D(7221, null)],
      description: D(7222, null)
    },
    "explorer.autoRevealExclude": {
      type: "object",
      markdownDescription: D(7223, null),
      default: {
        "**/node_modules": !0,
        "**/bower_components": !0
      },
      additionalProperties: {
        anyOf: [{
          type: "boolean",
          description: D(7224, null)
        }, {
          type: "object",
          properties: {
            when: {
              type: "string",
              pattern: "\\w*\\$\\(basename\\)\\w*",
              default: "$(basename).ext",
              description: D(7225, null)
            }
          }
        }]
      }
    },
    "explorer.enableDragAndDrop": {
      type: "boolean",
      description: D(7226, null),
      default: !0
    },
    "explorer.confirmDragAndDrop": {
      type: "boolean",
      description: D(7227, null),
      default: !0
    },
    "explorer.confirmPasteNative": {
      type: "boolean",
      description: D(7228, null),
      default: !0
    },
    "explorer.confirmDelete": {
      type: "boolean",
      description: D(7229, null),
      default: !0
    },
    "explorer.enableUndo": {
      type: "boolean",
      description: D(7230, null),
      default: !0
    },
    "explorer.confirmUndo": {
      type: "string",
      enum: ["verbose", "default", "light"],
      description: D(7231, null),
      default: "default",
      enumDescriptions: [D(7232, null), D(7233, null), D(7234, null)]
    },
    "explorer.expandSingleFolderWorkspaces": {
      type: "boolean",
      description: D(7235, null),
      default: !0
    },
    "explorer.sortOrder": {
      type: "string",
      enum: ["default", "mixed", "filesFirst", "type", "modified", "foldersNestsFiles"],
      default: "default",
      enumDescriptions: [D(7236, null), D(7237, null), D(7238, null), D(7239, null), D(7240, null), D(7241, null)],
      markdownDescription: D(7242, null)
    },
    "explorer.sortOrderLexicographicOptions": {
      type: "string",
      enum: ["default", "upper", "lower", "unicode"],
      default: "default",
      enumDescriptions: [D(7243, null), D(7244, null), D(7245, null), D(7246, null)],
      description: D(7247, null)
    },
    "explorer.sortOrderReverse": {
      type: "boolean",
      description: D(7248, null),
      default: !1
    },
    "explorer.decorations.colors": {
      type: "boolean",
      description: D(7249, null),
      default: !0
    },
    "explorer.decorations.badges": {
      type: "boolean",
      description: D(7250, null),
      default: !0
    },
    "explorer.incrementalNaming": {
      type: "string",
      enum: ["simple", "smart", "disabled"],
      enumDescriptions: [D(7251, null), D(7252, null), D(7253, null)],
      description: D(7254, null),
      default: "simple"
    },
    "explorer.autoOpenDroppedFile": {
      type: "boolean",
      description: D(7255, null),
      default: !0
    },
    "explorer.compactFolders": {
      type: "boolean",
      description: D(7256, null),
      default: !0
    },
    "explorer.copyRelativePathSeparator": {
      type: "string",
      enum: ["/", "\\", "auto"],
      enumDescriptions: [D(7257, null), D(7258, null), D(7259, null)],
      description: D(7260, null),
      default: "auto"
    },
    "explorer.copyPathSeparator": {
      type: "string",
      enum: ["/", "\\", "auto"],
      enumDescriptions: [D(7261, null), D(7262, null), D(7263, null)],
      description: D(7264, null),
      default: "auto"
    },
    "explorer.excludeGitIgnore": {
      type: "boolean",
      markdownDescription: D(7265, null, "`#files.exclude#`"),
      default: !1,
      scope: 5
    },
    "explorer.fileNesting.enabled": {
      type: "boolean",
      scope: 5,
      markdownDescription: D(7266, null),
      default: !1
    },
    "explorer.fileNesting.expand": {
      type: "boolean",
      markdownDescription: D(7267, null, "`#explorer.fileNesting.enabled#`"),
      default: !0
    },
    "explorer.fileNesting.patterns": {
      type: "object",
      scope: 5,
      markdownDescription: D(7268, null, "`#explorer.fileNesting.enabled#`"),
      patternProperties: {
        "^[^*]*\\*?[^*]*$": {
          markdownDescription: D(7269, null),
          type: "string",
          pattern: "^([^,*]*\\*?[^,*]*)(, ?[^,*]*\\*?[^,*]*)*$"
        }
      },
      additionalProperties: !1,
      default: {
        "*.ts": "${capture}.js",
        "*.js": "${capture}.js.map, ${capture}.min.js, ${capture}.d.ts",
        "*.jsx": "${capture}.js",
        "*.tsx": "${capture}.ts",
        "tsconfig.json": "tsconfig.*.json",
        "package.json": "package-lock.json, yarn.lock, pnpm-lock.yaml, bun.lockb, bun.lock"
      }
    }
  }
}), $vn.addImplementation(110, "explorer", t => {
  const e = t.get(N8),
    n = t.get(xR),
    r = t.get(fi).getValue().explorer.enableUndo;
  return n.hasViewFocus() && e.canUndo(YYi) && r ? (e.undo(YYi), !0) : !1;
}), Hvn.addImplementation(110, "explorer", t => {
  const e = t.get(N8),
    n = t.get(xR),
    r = t.get(fi).getValue().explorer.enableUndo;
  return n.hasViewFocus() && e.canRedo(YYi) && r ? (e.redo(YYi), !0) : !1;
}), rHe.registerLanguage({
  id: Tbs,
  aliases: ["Binary"],
  mimetypes: ["text/x-code-binary"]
}), E(), Lt(), ds(), US(), g2(), kc(), To(), dk(), $o(), fU(), _ut(), sDe(), Ui.as(uC.ViewContainersRegistry).registerViewContainer({
  id: FMe,
  title: xt(7270, "Explorer"),
  ctorDescriptor: new qp(Bpt, [FMe, {
    mergeViewWithContainerWhenSingleView: !0
  }]),
  storageId: "workbench.explorer.views.state"
}, 0, {
  isDefault: !0,
  doNotRegisterOpenCommand: !0
}), us.registerCommand({
  id: rEs,
  handler: async (t, e) => {
    const n = bNn(e, t.get(mr), t.get(pp));
    n && (await t.get(oc).open(n));
  }
}), us.registerCommandAlias("workbench.action.files.saveAll", aEs), us.registerCommand("workbench.files.action.refreshFilesExplorer", () => {}), E(), Lt(), E(), Lt(), Ri(), Gl(), Rr(), Sn(), nT(), gu(), Ve(), fU(), fs(), cd(), Gu(), kt(), bd(), _ut(), Pm(), ur(), M_(), Vp(), Ep(), ds(), Vi(), Yi(), _d(), Gs(), $o(), Sz(), $J(), ho(), Ows(), bi(), qn(), ZI(), G4(), Xn(), Hle(), vs(), na(), YT(), Da(), zp(), Wj(), sDe(), E(), Lt(), fo(), _d(), fs(), Gs(), sb(), sDe(), fU(), $o(), Xn(), za(), Rr(), Wj(), Ows(), Sn(), bd(), wr(), dO(), Hlt(), Ri(), qn(), Xi(), Yi(), FOe(), Ve(), Nse(), ho(), bi(), ur(), E();
var gQs;
(t => {
  function e(s) {
    return typeof s?.showDirectoryPicker == "function";
  }
  t.supported = e;
  function n(s) {
    const o = s;
    return o ? typeof o.kind == "string" && typeof o.queryPermission == "function" && typeof o.requestPermission == "function" : !1;
  }
  t.isFileSystemHandle = n;
  function i(s) {
    return s.kind === "file";
  }
  t.isFileSystemFileHandle = i;
  function r(s) {
    return s.kind === "directory";
  }
  t.isFileSystemDirectoryHandle = r;
})(gQs || (gQs = {}));
var H3b;
(t => {
  function e(n) {
    return typeof n?.FileSystemObserver == "function";
  }
  t.supported = e;
})(H3b || (H3b = {})), kt(), er();
var Kjn = class {
  constructor(t, e, n, i, r) {
    this.progressService = t, this.dialogService = e, this.explorerService = n, this.editorService = i, this.fileService = r;
  }
  upload(t, e) {
    const n = new Al(),
      i = this.progressService.withProgress({
        location: 10,
        delay: 800,
        cancellable: !0,
        title: D(7124, null)
      }, async r => this.doUpload(t, this.toTransfer(e), r, n.token), () => n.dispose(!0));
    return this.progressService.withProgress({
      location: PXt,
      delay: 500
    }, () => i), i;
  }
  toTransfer(t) {
    if (ql1(t)) return t.dataTransfer;
    const e = {
      items: []
    };
    for (const n of t) e.items.push({
      webkitGetAsEntry: () => ({
        name: n.name,
        isDirectory: !1,
        isFile: !0,
        createReader: () => {
          throw new Error("Unsupported for files");
        },
        file: i => i(n)
      })
    });
    return e;
  }
  async doUpload(t, e, n, i) {
    const r = e.items,
      s = [];
    for (const u of r) s.push(u.webkitGetAsEntry());
    const o = [],
      a = {
        startTime: Date.now(),
        progressScheduler: new Xpn(u => {
          n.report(u[u.length - 1]);
        }, 1e3),
        filesTotal: s.length,
        filesUploaded: 0,
        totalBytesUploaded: 0
      },
      l = new Rx(Kjn.MAX_PARALLEL_UPLOADS);
    await x_.settled(s.map(u => l.queue(async () => {
      if (i.isCancellationRequested) return;
      if (t && u.name && t.getChild(u.name)) {
        const {
          confirmed: h
        } = await this.dialogService.confirm(G3b(u.name));
        if (!h || (await this.explorerService.applyBulkEdit([new uB(js(t.resource, u.name), void 0, {
          recursive: !0,
          folder: t.getChild(u.name)?.isDirectory
        })], {
          undoLabel: D(7125, null, u.name),
          progressLabel: D(7126, null, u.name)
        }), i.isCancellationRequested)) return;
      }
      const d = await this.doUploadEntry(u, t.resource, t, n, a, i);
      d && o.push(d);
    }))), a.progressScheduler.dispose();
    const c = o[0];
    !i.isCancellationRequested && c?.isFile && (await this.editorService.openEditor({
      resource: c.resource,
      options: {
        pinned: !0
      }
    }));
  }
  async doUploadEntry(t, e, n, i, r, s) {
    if (s.isCancellationRequested || !t.name || !t.isFile && !t.isDirectory) return;
    let o = 0;
    const a = (c, u) => {
      o += u, r.totalBytesUploaded += u;
      const d = r.totalBytesUploaded / ((Date.now() - r.startTime) / 1e3);
      let h;
      c < _A.MB ? r.filesTotal === 1 ? h = `${t.name}` : h = D(7127, null, r.filesUploaded, r.filesTotal, _A.formatSize(d)) : h = D(7128, null, t.name, _A.formatSize(o), _A.formatSize(c), _A.formatSize(d)), r.progressScheduler.work({
        message: h
      });
    };
    r.filesUploaded++, a(0, 0);
    const l = js(e, t.name);
    if (t.isFile) {
      const c = await new Promise((u, d) => t.file(u, d));
      return s.isCancellationRequested ? void 0 : (typeof c.stream == "function" && c.size > _A.MB ? await this.doUploadFileBuffered(l, c, a, s) : await this.doUploadFileUnbuffered(l, c, a), {
        isFile: !0,
        resource: l
      });
    } else {
      if (await this.fileService.createFolder(l), s.isCancellationRequested) return;
      const c = t.createReader(),
        u = [];
      let d = !1;
      do {
        const _ = await new Promise((b, y) => c.readEntries(b, y));
        _.length > 0 ? u.push(..._) : d = !0;
      } while (!d && !s.isCancellationRequested);
      r.filesTotal += u.length;
      const h = n && n.getChild(t.name) || void 0,
        p = [],
        f = [];
      for (const _ of u) _.isFile ? p.push(_) : _.isDirectory && f.push(_);
      const g = new Rx(Kjn.MAX_PARALLEL_UPLOADS);
      await x_.settled(p.map(_ => g.queue(() => this.doUploadEntry(_, l, h, i, r, s))));
      for (const _ of f) await this.doUploadEntry(_, l, h, i, r, s);
      return {
        isFile: !1,
        resource: l
      };
    }
  }
  async doUploadFileBuffered(t, e, n, i) {
    const r = jMo({
        highWaterMark: 10
      }),
      s = this.fileService.writeFile(t, r);
    try {
      const o = e.stream().getReader();
      let a = await o.read();
      for (; !a.done && !i.isCancellationRequested;) {
        const l = Ar.wrap(a.value);
        if (await r.write(l), i.isCancellationRequested) break;
        n(e.size, l.byteLength), a = await o.read();
      }
      r.end(void 0);
    } catch (o) {
      r.error(o), r.end();
    }
    i.isCancellationRequested || (await s);
  }
  doUploadFileUnbuffered(t, e, n) {
    return new Promise((i, r) => {
      const s = new FileReader();
      s.onload = async o => {
        try {
          if (o.target?.result instanceof ArrayBuffer) {
            const a = Ar.wrap(new Uint8Array(o.target.result));
            await this.fileService.writeFile(t, a), n(e.size, a.byteLength);
          } else throw new Error("Could not read from dropped file.");
          i();
        } catch (a) {
          r(a);
        }
      }, s.readAsArrayBuffer(e);
    });
  }
};
Kjn.MAX_PARALLEL_UPLOADS = 20, Kjn = Ae([F(0, HS), F(1, ud), F(2, xR), F(3, mr), F(4, Vr)], Kjn);