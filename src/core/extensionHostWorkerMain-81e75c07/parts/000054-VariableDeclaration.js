var ConfigurationResolverExpression = _ConfigurationResolverExpression,
  AbstractVariableResolverService = class {
    constructor(e, a, n, t) {
      this._contributedVariables = new Map(), this.resolvableVariables = new Set(allVariableKinds), this._context = e, this._labelService = a, this._userHomePromise = n, t && (this._envVariablesPromise = t.then(s => this.prepareEnv(s)));
    }
    prepareEnv(e) {
      if (isWindows) {
        const a = Object.create(null);
        return Object.keys(e).forEach(n => {
          a[n.toLowerCase()] = e[n];
        }), a;
      }
      return e;
    }
    async resolveWithEnvironment(e, a, n) {
      const t = ConfigurationResolverExpression.parse(n),
        s = {
          env: this.prepareEnv(e),
          userHome: void 0
        };
      for (const r of t.unresolved()) {
        const o = await this.evaluateSingleVariable(s, r, a?.uri);
        o !== void 0 && t.resolve(r, o);
      }
      return t.toObject();
    }
    async resolveAsync(e, a) {
      const n = ConfigurationResolverExpression.parse(a),
        t = {
          env: await this._envVariablesPromise,
          userHome: await this._userHomePromise
        };
      for (const s of n.unresolved()) {
        const r = await this.evaluateSingleVariable(t, s, e?.uri);
        r !== void 0 && n.resolve(s, r);
      }
      return n.toObject();
    }
    resolveWithInteractionReplace(e, a) {
      throw new Error("resolveWithInteractionReplace not implemented.");
    }
    resolveWithInteraction(e, a) {
      throw new Error("resolveWithInteraction not implemented.");
    }
    contributeVariable(e, a) {
      if (this._contributedVariables.has(e)) throw new Error("Variable " + e + " is contributed twice.");
      this.resolvableVariables.add(e), this._contributedVariables.set(e, a);
    }
    fsPath(e) {
      return this._labelService ? this._labelService.getUriLabel(e, {
        noPrefix: !0
      }) : e.fsPath;
    }
    async evaluateSingleVariable(e, a, n, t) {
      const {
          name: s,
          arg: r
        } = a,
        o = m => {
          const d = this._context.getFilePath();
          if (d) return normalizeDriveLetter(d);
          throw new VariableError(m, localize(12325, null, a.id));
        },
        i = m => {
          const d = o(m);
          if (this._context.getWorkspaceFolderPathForFile) {
            const c = this._context.getWorkspaceFolderPathForFile();
            if (c) return normalizeDriveLetter(c);
          }
          throw new VariableError(m, localize(12326, null, a.id, basename(d)));
        },
        l = m => {
          if (r) {
            const d = this._context.getFolderUri(r);
            if (d) return d;
            throw new VariableError(m, localize(12327, null, m, r));
          }
          if (n) return n;
          throw this._context.getWorkspaceFolderCount() > 1 ? new VariableError(m, localize(12328, null, m)) : new VariableError(m, localize(12329, null, m));
        };
      switch (s) {
        case "env":
          if (r) {
            if (e.env) {
              const m = e.env[isWindows ? r.toLowerCase() : r];
              if (isString(m)) return m;
            }
            return "";
          }
          throw new VariableError(VariableKind.Env, localize(12330, null, a.id));
        case "config":
          if (r) {
            const m = this._context.getConfigurationValue(n, r);
            if (isUndefinedOrNull(m)) throw new VariableError(VariableKind.Config, localize(12331, null, a.id, r));
            if (isObject(m)) throw new VariableError(VariableKind.Config, localize(12332, null, a.id, r));
            return m;
          }
          throw new VariableError(VariableKind.Config, localize(12333, null, a.id));
        case "command":
          return this.resolveFromMap(VariableKind.Command, a.id, r, t, "command");
        case "input":
          return this.resolveFromMap(VariableKind.Input, a.id, r, t, "input");
        case "extensionInstallFolder":
          if (r) {
            const m = await this._context.getExtension(r);
            if (!m) throw new VariableError(VariableKind.ExtensionInstallFolder, localize(12334, null, a.id, r));
            return this.fsPath(m.extensionLocation);
          }
          throw new VariableError(VariableKind.ExtensionInstallFolder, localize(12335, null, a.id));
        default:
          switch (s) {
            case "workspaceRoot":
            case "workspaceFolder":
              {
                const m = l(VariableKind.WorkspaceFolder);
                return m ? normalizeDriveLetter(this.fsPath(m)) : void 0;
              }
            case "cwd":
              {
                if (!n && !r) return cwd();
                const m = l(VariableKind.Cwd);
                return m ? normalizeDriveLetter(this.fsPath(m)) : void 0;
              }
            case "workspaceRootFolderName":
            case "workspaceFolderBasename":
              {
                const m = l(VariableKind.WorkspaceFolderBasename);
                return m ? normalizeDriveLetter(basename(this.fsPath(m))) : void 0;
              }
            case "userHome":
              if (e.userHome) return e.userHome;
              throw new VariableError(VariableKind.UserHome, localize(12336, null, a.id));
            case "lineNumber":
              {
                const m = this._context.getLineNumber();
                if (m) return m;
                throw new VariableError(VariableKind.LineNumber, localize(12337, null, a.id));
              }
            case "columnNumber":
              {
                const m = this._context.getColumnNumber();
                if (m) return m;
                throw new Error(localize(12338, null, a.id));
              }
            case "selectedText":
              {
                const m = this._context.getSelectedText();
                if (m) return m;
                throw new VariableError(VariableKind.SelectedText, localize(12339, null, a.id));
              }
            case "file":
              return o(VariableKind.File);
            case "fileWorkspaceFolder":
              return i(VariableKind.FileWorkspaceFolder);
            case "fileWorkspaceFolderBasename":
              return basename(i(VariableKind.FileWorkspaceFolderBasename));
            case "relativeFile":
              return n || r ? relative(this.fsPath(l(VariableKind.RelativeFile)), o(VariableKind.RelativeFile)) : o(VariableKind.RelativeFile);
            case "relativeFileDirname":
              {
                const m = dirname(o(VariableKind.RelativeFileDirname));
                if (n || r) {
                  const d = relative(this.fsPath(l(VariableKind.RelativeFileDirname)), m);
                  return d.length === 0 ? "." : d;
                }
                return m;
              }
            case "fileDirname":
              return dirname(o(VariableKind.FileDirname));
            case "fileExtname":
              return extname(o(VariableKind.FileExtname));
            case "fileBasename":
              return basename(o(VariableKind.FileBasename));
            case "fileBasenameNoExtension":
              {
                const m = basename(o(VariableKind.FileBasenameNoExtension));
                return m.slice(0, m.length - extname(m).length);
              }
            case "fileDirnameBasename":
              return basename(dirname(o(VariableKind.FileDirnameBasename)));
            case "execPath":
              {
                const m = this._context.getExecPath();
                return m || a.id;
              }
            case "execInstallFolder":
              {
                const m = this._context.getAppRoot();
                return m || a.id;
              }
            case "pathSeparator":
            case "/":
              return sep;
            default:
              try {
                return this.resolveFromMap(VariableKind.Unknown, a.id, r, t, void 0);
              } catch {
                return a.id;
              }
          }
      }
    }
    resolveFromMap(e, a, n, t, s) {
      if (n && t) {
        const r = s === void 0 ? t[n] : t[s + ":" + n];
        if (typeof r == "string") return r;
        throw new VariableError(e, localize(12340, null, a));
      }
      return a;
    }
  },
  IExtHostVariableResolverProvider = createDecorator("IExtHostVariableResolverProvider"),
  ExtHostVariableResolverService = class extends AbstractVariableResolverService {
    constructor(e, a, n, t, s, r, o) {
      function i() {
        if (n) {
          const l = n.activeEditor();
          if (l) return l.document.uri;
          const m = t.tabGroups.all.find(d => d.isActive)?.activeTab;
          if (m !== void 0) {
            if (m.input instanceof TextDiffTabInput || m.input instanceof NotebookDiffEditorTabInput) return m.input.modified;
            if (m.input instanceof TextTabInput || m.input instanceof NotebookEditorTabInput || m.input instanceof CustomEditorTabInput) return m.input.uri;
          }
        }
      }
      super({
        getFolderUri: l => {
          const m = r.folders.filter(d => d.name === l);
          if (m && m.length > 0) return m[0].uri;
        },
        getWorkspaceFolderCount: () => r.folders.length,
        getConfigurationValue: (l, m) => s.getConfiguration(void 0, l).get(m),
        getAppRoot: () => cwd(),
        getExecPath: () => env.VSCODE_EXEC_PATH,
        getFilePath: () => {
          const l = i();
          if (l) return normalize(l.fsPath);
        },
        getWorkspaceFolderPathForFile: () => {
          if (a) {
            const l = i();
            if (l) {
              const m = a.getWorkspaceFolder(l);
              if (m) return normalize(m.uri.fsPath);
            }
          }
        },
        getSelectedText: () => {
          if (n) {
            const l = n.activeEditor();
            if (l && !l.selection.isEmpty) return l.document.getText(l.selection);
          }
        },
        getLineNumber: () => {
          if (n) {
            const l = n.activeEditor();
            if (l) return String(l.selection.end.line + 1);
          }
        },
        getColumnNumber: () => {
          if (n) {
            const l = n.activeEditor();
            if (l) return String(l.selection.end.character + 1);
          }
        },
        getExtension: l => e.getExtension(l)
      }, void 0, o ? Promise.resolve(o) : void 0, Promise.resolve(env));
    }
  },
  ExtHostVariableResolverProviderService = class extends Disposable {
    constructor(e, a, n, t, s) {
      super(), this.extensionService = e, this.workspaceService = a, this.editorService = n, this.configurationService = t, this.editorTabs = s, this._resolver = new Lazy(async () => {
        const r = await this.configurationService.getConfigProvider(),
          i = {
            folders: (await this.workspaceService.getWorkspaceFolders2()) || []
          };
        return this._register(this.workspaceService.onDidChangeWorkspace(async l => {
          i.folders = (await this.workspaceService.getWorkspaceFolders2()) || [];
        })), new ExtHostVariableResolverService(this.extensionService, this.workspaceService, this.editorService, this.editorTabs, r, i, this.homeDir());
      });
    }
    getResolver() {
      return this._resolver.value;
    }
    homeDir() {}
  };
ExtHostVariableResolverProviderService = __decorate([__param(0, IExtHostExtensionService), __param(1, IExtHostWorkspace), __param(2, IExtHostDocumentsAndEditors), __param(3, IExtHostConfiguration), __param(4, IExtHostEditorTabs)], ExtHostVariableResolverProviderService);