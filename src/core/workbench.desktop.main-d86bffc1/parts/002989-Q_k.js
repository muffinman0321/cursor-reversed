function Q_k({
  services: e,
  filePath: t,
  surface: n
}) {
  const i = K_k(e.workbenchCommandRegistry),
    {
      state: r,
      gate: s,
      home: o,
      identity: a,
      scan: c,
      descriptors: l,
      matched: u,
      memberPublish: h
    } = Y_k(e, t, i),
    p = r.kind === "notSkill" || !i,
    g = r.kind === "notSkill" ? r.reason : i ? "none" : "commandsUnready";
  X_k(e, n, {
    filePath: t,
    verdict: p ? "hidden" : "shown",
    reason: g,
    commandsReady: i,
    gate: s,
    home: o,
    identity: a,
    scan: c,
    descriptors: l,
    matched: u,
    memberPublish: h
  });
  const {
      clipboardService: f,
      cursorCredsService: v,
      notificationService: b,
      skillPublicationService: y
    } = e,
    {
      runningOperations: w
    } = lLm(y),
    E = r.kind === "notSkill" ? void 0 : YIr(r.skill.filePath),
    x = w.some(F => F.identity === E),
    A = KIr(() => {
      r.kind === "publishable" && y.publishSkill({
        skill: r.skill
      });
    }, [y, r]),
    M = KIr(() => {
      r.kind === "publishedByYou" && y.syncSkill({
        skill: r.skill,
        pluginId: r.pluginId
      });
    }, [y, r]),
    D = KIr(() => {
      r.kind === "publishedByYou" && y.unpublishSkill({
        skill: r.skill,
        pluginId: r.pluginId
      });
    }, [y, r]),
    L = KIr(() => {
      r.kind === "publishedByYou" && NTa({
        clipboardService: f,
        notificationService: b,
        link: LTa({
          websiteUrl: v.getWebsiteUrl(),
          pluginId: r.pluginId
        })
      });
    }, [f, v, b, r]);
  if (p) return null;
  const O = r.kind === "publishedByYou";
  return HTa(Pi, {
    children: [aK(Pi.Trigger, {
      disabled: x,
      children: aK(Sr, {
        "aria-label": O ? "Skill publishing" : "Publish skill",
        className: "skill-publish-menu__trigger",
        disabled: x,
        size: "md",
        tone: "secondary",
        variant: "outline",
        leadingIcon: "link",
        trailingIcon: "chevron-down",
        children: aK("span", {
          children: O ? "Published" : "Publish"
        })
      })
    }), aK(Pi.Content, {
      "aria-label": "Skill publishing",
      minWidth: 260,
      children: r.kind === "publishedByYou" ? HTa(L_k, {
        children: [aK(Pi.Section, {
          children: aK(Pi.Item, {
            disabled: !0,
            children: Z_k(r.lastSyncedAtMs)
          })
        }), HTa(Pi.Section, {
          children: [aK(Pi.Item, {
            leading: aK(ki, {
              name: "refresh"
            }),
            onSelect: M,
            children: "Sync"
          }), aK(Pi.Item, {
            leading: aK(ki, {
              name: "lock"
            }),
            onSelect: D,
            children: "Unpublish"
          }), aK(Pi.Item, {
            leading: aK(ki, {
              name: "copy"
            }),
            onSelect: L,
            children: "Copy link"
          })]
        })]
      }) : aK(Pi.Section, {
        children: aK(Pi.Item, {
          description: "All team members can view",
          leading: aK(ki, {
            name: "share"
          }),
          onSelect: A,
          children: "Publish"
        })
      })
    })]
  });
}
function J_k(e, {
  container: t,
  filePath: n
}) {
  hXt();
  const i = N_k(e),
    r = Ii(t),
    s = HG.get(r) ?? r.document.body,
    o = t_k.createRoot(t);
  return o.render(aK(i8, {
    root: s,
    children: aK(Q_k, {
      filePath: n,
      services: i,
      surface: "editorTitle"
    })
  })), {
    dispose: () => {
      queueMicrotask(() => o.unmount());
    }
  };
}
var uLm = "cursor.skill.publishMenu",
  ebk = he.and(Uv.isEqualTo(MEt), nI.negate(), Ru.Filename.isEqualTo("SKILL.md"), he.regex(Ru.Path.key, /[/\\]\.cursor[/\\](?:skills|plugins)[/\\]/));
Ye(class extends vt {
  constructor() {
    super({
      id: uLm,
      title: De(5402, "Skill Publishing"),
      menu: {
        id: Le.EditorTitle,
        group: "navigation",
        order: -1,
        when: ebk
      }
    });
  }
  run() {}
});
var WTa = class extends YP {
  constructor(e, t, n, i) {
    super(void 0, e, n), this.resource = t, this.instantiationService = i;
  }
  render(e) {
    this.element = e, Hd(e);
    const t = e.appendChild(ze(".skill-publish-menu-action-item"));
    this._register(J_k(this.instantiationService, {
      container: t,
      filePath: this.resource?.fsPath
    }));
  }
};
WTa = re([C(3, wt)], WTa);
var yrn = class extends xia {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super(yrn.ID, e, i, s, o, c, a, l, t), this.paneCompositeService = n, this.contextService = r, this.textFileService = u, this.explorerService = h, this.uriIdentityService = p, this.pathService = g, this.configurationService = f, this.preferencesService = v, this.hostService = b, this.filesConfigurationService = y, this._register(this.fileService.onDidFilesChange(w => this.onDidFilesChange(w))), this._register(this.fileService.onDidRunOperation(w => this.onDidRunOperation(w)));
  }
  onDidFilesChange(e) {
    for (const t of e.rawDeleted) this.clearEditorViewState(t);
  }
  onDidRunOperation(e) {
    e.operation === 2 && e.target && this.moveEditorViewState(e.resource, e.target.resource, this.uriIdentityService.extUri);
  }
  getTitle() {
    return this.input ? this.input.getName() : k(6942, null);
  }
  get input() {
    return this._input;
  }
  getActionViewItem(e, t) {
    return e.id === uLm ? this.instantiationService.createInstance(WTa, e, this.input?.resource, t) : super.getActionViewItem(e, t);
  }
  async setInput(e, t, n, i) {
    Vl("code/willSetInputToTextFileEditor"), await super.setInput(e, t, n, i);
    try {
      const r = await e.resolve(t);
      if (i.isCancellationRequested) return;
      if (r instanceof ujn) return this.openAsBinary(e, t);
      const s = r,
        o = al(this.editorControl);
      if (o.setModel(s.textEditorModel), !Qwn(t?.viewState)) {
        const a = this.loadEditorViewState(e, n);
        a && (t?.selection && (a.cursorState = []), o.restoreViewState(a));
      }
      t && lHe(t, o, 1), o.updateOptions(this.getReadonlyConfiguration(s.isReadonly())), o.handleInitialized && o.handleInitialized();
    } catch (r) {
      await this.handleSetInputError(r, e, t);
    }
    Vl("code/didSetInputToTextFileEditor");
  }
  async handleSetInputError(e, t, n) {
    if (e.textFileOperationResult === 0) return this.openAsBinary(t, n);
    if (e.fileOperationResult === 0) {
      const i = [];
      throw i.push(uh({
        id: "workbench.files.action.openFolder",
        label: k(6943, null),
        run: async () => this.hostService.openWindow([{
          folderUri: t.resource
        }], {
          forceNewWindow: !0
        })
      })), this.contextService.isInsideWorkspace(t.preferredResource) && i.push(uh({
        id: "workbench.files.action.reveal",
        label: k(6944, null),
        run: async () => (await this.paneCompositeService.openPaneComposite(lj, 0, !0), this.explorerService.select(t.preferredResource, !0))
      })), e6t(k(6945, null), i, {
        forceMessage: !0
      });
    }
    if (e.fileOperationResult === 7) {
      let i;
      throw e instanceof cft ? i = k(6946, null, zT.formatSize(e.size)) : i = k(6947, null), Ogs(this.group, t, n, i, this.preferencesService);
    }
    throw e.fileOperationResult === 1 && !this.filesConfigurationService.isReadonly(t.preferredResource) && (await this.pathService.hasValidBasename(t.preferredResource)) ? e6t(new qT(k(6948, null), 1), [uh({
      id: "workbench.files.action.createMissingFile",
      label: k(6949, null),
      run: async () => (await this.textFileService.create([{
        resource: t.preferredResource
      }]), this.editorService.openEditor({
        resource: t.preferredResource,
        options: {
          pinned: !0
        }
      }))
    })], {
      allowDialog: !0
    }) : e;
  }
  openAsBinary(e, t) {
    const n = this.configurationService.getValue("workbench.editor.defaultBinaryEditor"),
      i = {
        ...t,
        activation: YU.PRESERVE
      };
    n && n !== "" && n !== yS.id ? this.doOpenAsBinaryInDifferentEditor(this.group, n, e, i) : this.doOpenAsBinaryInSameEditor(this.group, n, e, i);
  }
  doOpenAsBinaryInDifferentEditor(e, t, n, i) {
    this.editorService.replaceEditors([{
      editor: n,
      replacement: {
        resource: n.resource,
        options: {
          ...i,
          override: t
        }
      }
    }], e);
  }
  doOpenAsBinaryInSameEditor(e, t, n, i) {
    t === yS.id ? (n.setForceOpenAsText(), n.setPreferredLanguageId(Nur), i = {
      ...i,
      forceReload: !0
    }) : n.setForceOpenAsBinary(), e.openEditor(n, i);
  }
  clearInput() {
    super.clearInput(), this.editorControl?.setModel(null);
  }
  createEditorControl(e, t) {
    Vl("code/willCreateTextFileEditorControl"), super.createEditorControl(e, t), Vl("code/didCreateTextFileEditorControl");
  }
  tracksEditorViewState(e) {
    return e instanceof Sxe;
  }
  tracksDisposedEditorViewState() {
    return !0;
  }
};
yrn.ID = MEt, yrn = re([C(1, Mi), C(2, UC), C(3, wt), C(4, ei), C(5, _n), C(6, Fv), C(7, hn), C(8, Gr), C(9, ys), C(10, tm), C(11, tk), C(12, xa), C(13, ql), C(14, qt), C(15, sg), C(16, ec), C(17, Zw)], yrn);
var yZn = class {
  constructor(e) {
    e.registerFormatter({
      scheme: ft.file,
      formatting: {
        label: "${authority}${path}",
        separator: hS,
        tildify: !Ho,
        normalizeDriveLetter: Ho,
        authorityPrefix: hS + hS,
        workspaceSuffix: ""
      }
    });
  }
};
yZn.ID = "workbench.contrib.fileUriLabel", yZn = re([C(0, pc)], yZn), un(tk, gZn, 1), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(yrn, yrn.ID, k(7157, null)), [new uc(Sxe)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(frn, frn.ID, k(7158, null)), [new uc(Sxe)]), yn.as(Bh.EditorFactory).registerFileEditorFactory({
  typeId: DEt,
  createFileEditor: (e, t, n, i, r, s, o, a) => a.createInstance(Sxe, e, t, n, i, r, s, o),
  isFileEditor: e => e instanceof Sxe
}), yn.as(Bh.EditorFactory).registerEditorSerializer(DEt, e_k), ls(_Zn.ID, _Zn, ds.BlockRestore), ls(hZn.ID, hZn, ds.BlockStartup), ls(pZn.ID, pZn, ds.BlockStartup), ls(yZn.ID, yZn, ds.BlockStartup), ls(fZn.ID, fZn, ds.AfterRestored, {
  disableInGlass: !0
}), ls(vZn.ID, vZn, ds.BlockStartup);
var GTa = yn.as(gu.Configuration),
  tbk = rb ? {
    type: "string",
    scope: 1,
    enum: [h$.OFF, h$.ON_EXIT, h$.ON_EXIT_AND_WINDOW_CLOSE],
    default: h$.ON_EXIT,
    markdownEnumDescriptions: [k(7159, null), k(7160, null), k(7161, null)],
    markdownDescription: k(7162, null, h$.ON_EXIT, h$.ON_EXIT_AND_WINDOW_CLOSE)
  } : {
    type: "string",
    scope: 1,
    enum: [h$.OFF, h$.ON_EXIT_AND_WINDOW_CLOSE],
    default: h$.ON_EXIT_AND_WINDOW_CLOSE,
    markdownEnumDescriptions: [k(7163, null), k(7164, null)],
    markdownDescription: k(7165, null, h$.ON_EXIT, h$.ON_EXIT_AND_WINDOW_CLOSE)
  };
GTa.registerConfiguration({
  id: "files",
  order: 9,
  title: k(7166, null),
  type: "object",
  properties: {
    [xos]: {
      type: "object",
      markdownDescription: k(7167, null),
      default: {
        "**/.git": !0,
        "**/.svn": !0,
        "**/.hg": !0,
        "**/.DS_Store": !0,
        "**/Thumbs.db": !0,
        ...(Fl ? {
          "**/*.crswap": !0
        } : void 0)
      },
      scope: 5,
      additionalProperties: {
        anyOf: [{
          type: "boolean",
          enum: [!0, !1],
          enumDescriptions: [k(7168, null), k(7169, null)],
          description: k(7170, null)
        }, {
          type: "object",
          properties: {
            when: {
              type: "string",
              pattern: "\\w*\\$\\(basename\\)\\w*",
              default: "$(basename).ext",
              markdownDescription: k(7171, null)
            }
          }
        }]
      }
    },
    [hBt]: {
      type: "object",
      markdownDescription: k(7172, null),
      additionalProperties: {
        type: "string"
      }
    },
    "files.encoding": {
      type: "string",
      enum: Object.keys(uj),
      default: "utf8",
      description: k(7173, null),
      scope: 6,
      enumDescriptions: Object.keys(uj).map(e => uj[e].labelLong),
      enumItemLabels: Object.keys(uj).map(e => uj[e].labelLong)
    },
    "files.autoGuessEncoding": {
      type: "boolean",
      default: !1,
      markdownDescription: k(7174, null, "`#files.encoding#`"),
      scope: 6
    },
    "files.candidateGuessEncodings": {
      type: "array",
      items: {
        type: "string",
        enum: Object.keys(M8n),
        enumDescriptions: Object.keys(M8n).map(e => M8n[e].labelLong)
      },
      default: [],
      markdownDescription: k(7175, null, "`#files.encoding#`"),
      scope: 6
    },
    "files.eol": {
      type: "string",
      enum: [`
`, `\r
`, "auto"],
      enumDescriptions: [k(7176, null), k(7177, null), k(7178, null)],
      default: "auto",
      description: k(7179, null),
      scope: 6
    },
    "files.enableTrash": {
      type: "boolean",
      default: !0,
      description: k(7180, null)
    },
    "files.trimTrailingWhitespace": {
      type: "boolean",
      default: !1,
      description: k(7181, null),
      scope: 6
    },
    "files.trimTrailingWhitespaceInRegexAndStrings": {
      type: "boolean",
      default: !0,
      description: k(7182, null),
      scope: 6
    },
    "files.insertFinalNewline": {
      type: "boolean",
      default: !1,
      description: k(7183, null),
      scope: 6
    },
    "files.trimFinalNewlines": {
      type: "boolean",
      default: !1,
      description: k(7184, null),
      scope: 6
    },
    "files.autoSave": {
      type: "string",
      enum: [U3.OFF, U3.AFTER_DELAY, U3.ON_FOCUS_CHANGE, U3.ON_WINDOW_CHANGE],
      markdownEnumDescriptions: [k(7185, null), k(7186, null), k(7187, null), k(7188, null)],
      default: Fl ? U3.AFTER_DELAY : U3.OFF,
      markdownDescription: k(7189, null, U3.OFF, U3.AFTER_DELAY, U3.ON_FOCUS_CHANGE, U3.ON_WINDOW_CHANGE, U3.AFTER_DELAY),
      scope: 6
    },
    "files.autoSaveDelay": {
      type: "number",
      default: 1e3,
      minimum: 0,
      markdownDescription: k(7190, null, U3.AFTER_DELAY),
      scope: 6
    },
    "files.autoSaveWorkspaceFilesOnly": {
      type: "boolean",
      default: !1,
      markdownDescription: k(7191, null, "`#files.autoSave#`"),
      scope: 6
    },
    "files.autoSaveWhenNoErrors": {
      type: "boolean",
      default: !1,
      markdownDescription: k(7192, null, "`#files.autoSave#`"),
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
      markdownDescription: k(7193, null),
      scope: 5
    },
    "files.watcherInclude": {
      type: "array",
      items: {
        type: "string"
      },
      default: [],
      description: k(7194, null),
      scope: 5
    },
    "files.hotExit": tbk,
    "files.defaultLanguage": {
      type: "string",
      markdownDescription: k(7195, null)
    },
    [Aos]: {
      type: "object",
      patternProperties: {
        ".*": {
          type: "boolean"
        }
      },
      default: {},
      markdownDescription: k(7196, null),
      scope: 5
    },
    [Ros]: {
      type: "object",
      patternProperties: {
        ".*": {
          type: "boolean"
        }
      },
      default: {},
      markdownDescription: k(7197, null),
      scope: 5
    },
    [Njc]: {
      type: "boolean",
      markdownDescription: k(7198, null),
      default: !1
    },
    "files.restoreUndoStack": {
      type: "boolean",
      description: k(7199, null),
      default: !0
    },
    "files.saveConflictResolution": {
      type: "string",
      enum: ["askUser", "overwriteFileOnDisk"],
      enumDescriptions: [k(7200, null), k(7201, null)],
      description: k(7202, null),
      default: "askUser",
      scope: 6
    },
    "files.dialog.defaultPath": {
      type: "string",
      pattern: "^((\\/|\\\\\\\\|[a-zA-Z]:\\\\).*)?$",
      patternErrorMessage: k(7203, null),
      description: k(7204, null),
      scope: 2
    },
    "files.simpleDialog.enable": {
      type: "boolean",
      description: k(7205, null),
      default: !1
    },
    "files.participants.timeout": {
      type: "number",
      default: 6e4,
      markdownDescription: k(7206, null)
    }
  }
}), GTa.registerConfiguration({
  ...lIe,
  properties: {
    "editor.formatOnSave": {
      type: "boolean",
      markdownDescription: k(7207, null, "`#files.autoSave#`"),
      scope: 6
    },
    "editor.formatOnSaveMode": {
      type: "string",
      default: "file",
      enum: ["file", "modifications", "modificationsIfAvailable"],
      enumDescriptions: [k(7208, null), k(7209, null), k(7210, null)],
      markdownDescription: k(7211, null),
      scope: 6
    }
  }
}), GTa.registerConfiguration({
  id: "explorer",
  order: 10,
  title: k(7212, null),
  type: "object",
  properties: {
    "explorer.openEditors.visible": {
      type: "number",
      description: k(7213, null),
      default: 9,
      minimum: 1
    },
    "explorer.openEditors.minVisible": {
      type: "number",
      description: k(7214, null),
      default: 0,
      minimum: 0
    },
    "explorer.openEditors.sortOrder": {
      type: "string",
      enum: ["editorOrder", "alphabetical", "fullPath"],
      description: k(7215, null),
      enumDescriptions: [k(7216, null), k(7217, null), k(7218, null)],
      default: "editorOrder"
    },
    "explorer.autoReveal": {
      type: ["boolean", "string"],
      enum: [!0, !1, "focusNoScroll"],
      default: !0,
      enumDescriptions: [k(7219, null), k(7220, null), k(7221, null)],
      description: k(7222, null)
    },
    "explorer.autoRevealExclude": {
      type: "object",
      markdownDescription: k(7223, null),
      default: {
        "**/node_modules": !0,
        "**/bower_components": !0
      },
      additionalProperties: {
        anyOf: [{
          type: "boolean",
          description: k(7224, null)
        }, {
          type: "object",
          properties: {
            when: {
              type: "string",
              pattern: "\\w*\\$\\(basename\\)\\w*",
              default: "$(basename).ext",
              description: k(7225, null)
            }
          }
        }]
      }
    },
    "explorer.enableDragAndDrop": {
      type: "boolean",
      description: k(7226, null),
      default: !0
    },
    "explorer.confirmDragAndDrop": {
      type: "boolean",
      description: k(7227, null),
      default: !0
    },
    "explorer.confirmPasteNative": {
      type: "boolean",
      description: k(7228, null),
      default: !0
    },
    "explorer.confirmDelete": {
      type: "boolean",
      description: k(7229, null),
      default: !0
    },
    "explorer.enableUndo": {
      type: "boolean",
      description: k(7230, null),
      default: !0
    },
    "explorer.confirmUndo": {
      type: "string",
      enum: ["verbose", "default", "light"],
      description: k(7231, null),
      default: "default",
      enumDescriptions: [k(7232, null), k(7233, null), k(7234, null)]
    },
    "explorer.expandSingleFolderWorkspaces": {
      type: "boolean",
      description: k(7235, null),
      default: !0
    },
    "explorer.sortOrder": {
      type: "string",
      enum: ["default", "mixed", "filesFirst", "type", "modified", "foldersNestsFiles"],
      default: "default",
      enumDescriptions: [k(7236, null), k(7237, null), k(7238, null), k(7239, null), k(7240, null), k(7241, null)],
      markdownDescription: k(7242, null)
    },
    "explorer.sortOrderLexicographicOptions": {
      type: "string",
      enum: ["default", "upper", "lower", "unicode"],
      default: "default",
      enumDescriptions: [k(7243, null), k(7244, null), k(7245, null), k(7246, null)],
      description: k(7247, null)
    },
    "explorer.sortOrderReverse": {
      type: "boolean",
      description: k(7248, null),
      default: !1
    },
    "explorer.decorations.colors": {
      type: "boolean",
      description: k(7249, null),
      default: !0
    },
    "explorer.decorations.badges": {
      type: "boolean",
      description: k(7250, null),
      default: !0
    },
    "explorer.incrementalNaming": {
      type: "string",
      enum: ["simple", "smart", "disabled"],
      enumDescriptions: [k(7251, null), k(7252, null), k(7253, null)],
      description: k(7254, null),
      default: "simple"
    },
    "explorer.autoOpenDroppedFile": {
      type: "boolean",
      description: k(7255, null),
      default: !0
    },
    "explorer.compactFolders": {
      type: "boolean",
      description: k(7256, null),
      default: !0
    },
    "explorer.copyRelativePathSeparator": {
      type: "string",
      enum: ["/", "\\", "auto"],
      enumDescriptions: [k(7257, null), k(7258, null), k(7259, null)],
      description: k(7260, null),
      default: "auto"
    },
    "explorer.copyPathSeparator": {
      type: "string",
      enum: ["/", "\\", "auto"],
      enumDescriptions: [k(7261, null), k(7262, null), k(7263, null)],
      description: k(7264, null),
      default: "auto"
    },
    "explorer.excludeGitIgnore": {
      type: "boolean",
      markdownDescription: k(7265, null, "`#files.exclude#`"),
      default: !1,
      scope: 5
    },
    "explorer.fileNesting.enabled": {
      type: "boolean",
      scope: 5,
      markdownDescription: k(7266, null),
      default: !1
    },
    "explorer.fileNesting.expand": {
      type: "boolean",
      markdownDescription: k(7267, null, "`#explorer.fileNesting.enabled#`"),
      default: !0
    },
    "explorer.fileNesting.patterns": {
      type: "object",
      scope: 5,
      markdownDescription: k(7268, null, "`#explorer.fileNesting.enabled#`"),
      patternProperties: {
        "^[^*]*\\*?[^*]*$": {
          markdownDescription: k(7269, null),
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
}), T9e.addImplementation(110, "explorer", e => {
  const t = e.get(qP),
    n = e.get(tk),
    r = e.get(qt).getValue().explorer.enableUndo;
  return n.hasViewFocus() && t.canUndo(mZn) && r ? (t.undo(mZn), !0) : !1;
}), E9e.addImplementation(110, "explorer", e => {
  const t = e.get(qP),
    n = e.get(tk),
    r = e.get(qt).getValue().explorer.enableUndo;
  return n.hasViewFocus() && t.canRedo(mZn) && r ? (t.redo(mZn), !0) : !1;
}), bMe.registerLanguage({
  id: Nur,
  aliases: ["Binary"],
  mimetypes: ["text/x-code-binary"]
}), I(), ut(), Sx(), UA(), Sn(), I(), ut(), Sx(), dw(), UA(), I(), ut(), qn(), ga(), Ui(), Qt(), GS(), zo(), we(), UA(), Wi(), Nc(), tc(), nt(), Ul(), jl(), Sn(), Lp(), El(), Gl(), wi(), dn(), hi(), jc(), tr(), $i(), aN(), x4(), br(), ii(), Jt(), aE(), gL(), gn(), Si(), Ar(), Op(), Ls(), ul(), I(), ut(), Lr(), jc(), Wi(), tr(), bp(), UA(), $i(), gn(), Fo(), Ui(), Qt(), Ul(), di(), pN(), l2e(), qn(), Jt(), Xn(), hi(), LCe(), we(), r$(), br(), ii(), Sn(), I();
var SZn;
(e => {
  function t(s) {
    return typeof s?.showDirectoryPicker == "function";
  }
  e.supported = t;
  function n(s) {
    const o = s;
    return o ? typeof o.kind == "string" && typeof o.queryPermission == "function" && typeof o.requestPermission == "function" : !1;
  }
  e.isFileSystemHandle = n;
  function i(s) {
    return s.kind === "file";
  }
  e.isFileSystemFileHandle = i;
  function r(s) {
    return s.kind === "directory";
  }
  e.isFileSystemDirectoryHandle = r;
})(SZn || (SZn = {}));
var dLm;
(e => {
  function t(n) {
    return typeof n?.FileSystemObserver == "function";
  }
  e.supported = t;
})(dLm || (dLm = {})), nt(), Vn();
var AMt = class {
  constructor(e, t, n, i, r) {
    this.progressService = e, this.dialogService = t, this.explorerService = n, this.editorService = i, this.fileService = r;
  }
  upload(e, t) {
    const n = new So(),
      i = this.progressService.withProgress({
        location: 10,
        delay: 800,
        cancellable: !0,
        title: k(7124, null)
      }, async r => this.doUpload(e, this.toTransfer(t), r, n.token), () => n.dispose(!0));
    return this.progressService.withProgress({
      location: kH,
      delay: 500
    }, () => i), i;
  }
  toTransfer(e) {
    if (v7g(e)) return e.dataTransfer;
    const t = {
      items: []
    };
    for (const n of e) t.items.push({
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
    return t;
  }
  async doUpload(e, t, n, i) {
    const r = t.items,
      s = [];
    for (const u of r) s.push(u.webkitGetAsEntry());
    const o = [],
      a = {
        startTime: Date.now(),
        progressScheduler: new GFt(u => {
          n.report(u[u.length - 1]);
        }, 1e3),
        filesTotal: s.length,
        filesUploaded: 0,
        totalBytesUploaded: 0
      },
      c = new pA(AMt.MAX_PARALLEL_UPLOADS);
    await Lm.settled(s.map(u => c.queue(async () => {
      if (i.isCancellationRequested) return;
      if (e && u.name && e.getChild(u.name)) {
        const {
          confirmed: p
        } = await this.dialogService.confirm(VTa(u.name));
        if (!p || (await this.explorerService.applyBulkEdit([new KM(Zr(e.resource, u.name), void 0, {
          recursive: !0,
          folder: e.getChild(u.name)?.isDirectory
        })], {
          undoLabel: k(7125, null, u.name),
          progressLabel: k(7126, null, u.name)
        }), i.isCancellationRequested)) return;
      }
      const h = await this.doUploadEntry(u, e.resource, e, n, a, i);
      h && o.push(h);
    }))), a.progressScheduler.dispose();
    const l = o[0];
    !i.isCancellationRequested && l?.isFile && (await this.editorService.openEditor({
      resource: l.resource,
      options: {
        pinned: !0
      }
    }));
  }
  async doUploadEntry(e, t, n, i, r, s) {
    if (s.isCancellationRequested || !e.name || !e.isFile && !e.isDirectory) return;
    let o = 0;
    const a = (l, u) => {
      o += u, r.totalBytesUploaded += u;
      const h = r.totalBytesUploaded / ((Date.now() - r.startTime) / 1e3);
      let p;
      l < zT.MB ? r.filesTotal === 1 ? p = `${e.name}` : p = k(7127, null, r.filesUploaded, r.filesTotal, zT.formatSize(h)) : p = k(7128, null, e.name, zT.formatSize(o), zT.formatSize(l), zT.formatSize(h)), r.progressScheduler.work({
        message: p
      });
    };
    r.filesUploaded++, a(0, 0);
    const c = Zr(t, e.name);
    if (e.isFile) {
      const l = await new Promise((u, h) => e.file(u, h));
      return s.isCancellationRequested ? void 0 : (typeof l.stream == "function" && l.size > zT.MB ? await this.doUploadFileBuffered(c, l, a, s) : await this.doUploadFileUnbuffered(c, l, a), {
        isFile: !0,
        resource: c
      });
    } else {
      if (await this.fileService.createFolder(c), s.isCancellationRequested) return;
      const l = e.createReader(),
        u = [];
      let h = !1;
      do {
        const b = await new Promise((y, w) => l.readEntries(y, w));
        b.length > 0 ? u.push(...b) : h = !0;
      } while (!h && !s.isCancellationRequested);
      r.filesTotal += u.length;
      const p = n && n.getChild(e.name) || void 0,
        g = [],
        f = [];
      for (const b of u) b.isFile ? g.push(b) : b.isDirectory && f.push(b);
      const v = new pA(AMt.MAX_PARALLEL_UPLOADS);
      await Lm.settled(g.map(b => v.queue(() => this.doUploadEntry(b, c, p, i, r, s))));
      for (const b of f) await this.doUploadEntry(b, c, p, i, r, s);
      return {
        isFile: !1,
        resource: c
      };
    }
  }
  async doUploadFileBuffered(e, t, n, i) {
    const r = Tyi({
        highWaterMark: 10
      }),
      s = this.fileService.writeFile(e, r);
    try {
      const o = t.stream().getReader();
      let a = await o.read();
      for (; !a.done && !i.isCancellationRequested;) {
        const c = Ai.wrap(a.value);
        if (await r.write(c), i.isCancellationRequested) break;
        n(t.size, c.byteLength), a = await o.read();
      }
      r.end(void 0);
    } catch (o) {
      r.error(o), r.end();
    }
    i.isCancellationRequested || (await s);
  }
  doUploadFileUnbuffered(e, t, n) {
    return new Promise((i, r) => {
      const s = new FileReader();
      s.onload = async o => {
        try {
          if (o.target?.result instanceof ArrayBuffer) {
            const a = Ai.wrap(new Uint8Array(o.target.result));
            await this.fileService.writeFile(e, a), n(t.size, a.byteLength);
          } else throw new Error("Could not read from dropped file.");
          i();
        } catch (a) {
          r(a);
        }
      }, s.readAsArrayBuffer(t);
    });
  }
};
AMt.MAX_PARALLEL_UPLOADS = 20, AMt = re([C(0, Om), C(1, Mc), C(2, tk), C(3, hn), C(4, Mi)], AMt);
var jTa = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this.fileService = e, this.hostService = t, this.contextService = n, this.configurationService = i, this.dialogService = r, this.workspaceEditingService = s, this.explorerService = o, this.editorService = a, this.progressService = c, this.notificationService = l, this.instantiationService = u;
  }
  async import(e, t, n) {
    const i = new So(),
      r = this.progressService.withProgress({
        location: 10,
        delay: 800,
        cancellable: !0,
        title: k(7129, null)
      }, async () => await this.doImport(e, t, n, i.token), () => i.dispose(!0));
    return this.progressService.withProgress({
      location: kH,
      delay: 500
    }, () => r), r;
  }
  async doImport(e, t, n, i) {
    const r = id((await this.instantiationService.invokeFunction(c => E1i(c, t))).map(c => c.resource));
    await Promise.all(r.map(c => this.fileService.activateProvider(c.scheme)));
    const s = id(r.filter(c => this.fileService.hasProvider(c))),
      o = await this.fileService.resolveAll(s.map(c => ({
        resource: c
      })));
    if (i.isCancellationRequested) return;
    this.hostService.focus(n);
    const a = o.filter(c => c.success && c.stat?.isDirectory).map(c => ({
      uri: c.stat.resource
    }));
    if (a.length > 0 && e.isRoot) {
      let c;
      (g => {
        g[g.Copy = 1] = "Copy", g[g.Add = 2] = "Add";
      })(c || (c = {}));
      const l = [{
        label: a.length > 1 ? k(7130, null) : k(7131, null),
        run: () => 1
      }];
      let u;
      const h = this.contextService.getWorkspace().folders.map(g => g.uri.scheme);
      a.some(g => h.indexOf(g.uri.scheme) >= 0) ? (l.unshift({
        label: a.length > 1 ? k(7132, null) : k(7133, null),
        run: () => 2
      }), u = a.length > 1 ? k(7134, null) : k(7135, null, _o(a[0].uri))) : u = a.length > 1 ? k(7136, null) : k(7137, null, _o(a[0].uri));
      const {
        result: p
      } = await this.dialogService.prompt({
        type: _i.Info,
        message: u,
        buttons: l,
        cancelButton: !0
      });
      if (p === 2) return this.workspaceEditingService.addFolders(a);
      if (p === 1) return this.importResources(e, s, i);
    } else if (e instanceof a7) return this.importResources(e, s, i);
  }
  async importResources(e, t, n) {
    if (t && t.length > 0) {
      const i = await this.fileService.resolve(e.resource);
      if (n.isCancellationRequested) return;
      const r = new Set(),
        s = this.fileService.hasCapability(e.resource, 1024);
      i.children && i.children.forEach(h => {
        r.add(s ? h.name : h.name.toLowerCase());
      });
      let o = 0;
      const a = id(await Lm.settled(t.map(async h => {
        if (!(await this.fileService.exists(h))) {
          o++;
          return;
        }
        if (!(r.has(s ? _o(h) : _o(h).toLowerCase()) && !(await this.dialogService.confirm(VTa(_o(h)))).confirmed)) return h;
      })));
      o > 0 && this.notificationService.error(o > 1 ? k(7138, null) : k(7139, null));
      const c = a.map(h => {
          const p = _o(h),
            g = Zr(e.resource, p);
          return new KM(h, g, {
            overwrite: !0,
            copy: !0
          });
        }),
        l = this.configurationService.getValue().explorer.confirmUndo;
      if (await this.explorerService.applyBulkEdit(c, {
        undoLabel: a.length === 1 ? k(7140, null, _o(a[0])) : k(7141, null, a.length),
        progressLabel: a.length === 1 ? k(7142, null, _o(a[0])) : k(7143, null, a.length),
        progressLocation: 10,
        confirmBeforeUndo: l === "verbose" || l === "default"
      }), this.configurationService.getValue().explorer.autoOpenDroppedFile && c.length === 1) {
        const h = this.explorerService.findClosest(c[0].newResource);
        h && !h.isDirectory && this.editorService.openEditor({
          resource: h.resource,
          options: {
            pinned: !0
          }
        });
      }
    }
  }
};
jTa = re([C(0, Mi), C(1, ec), C(2, ei), C(3, qt), C(4, Mc), C(5, bae), C(6, tk), C(7, hn), C(8, Om), C(9, pi), C(10, wt)], jTa);