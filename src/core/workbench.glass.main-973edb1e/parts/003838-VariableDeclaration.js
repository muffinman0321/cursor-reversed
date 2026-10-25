var cft = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I) {
    super(), this.aiServerConfigService = t, this.aiService = e, this.authenticationService = n, this.everythingProviderService = i, this.cursorIgnoreService = r, this.editorService = s, this.editorWorkerService = o, this.fileService = a, this.languageFeaturesService = l, this.languageService = c, this.logService = u, this.markerService = d, this.mcpService = h, this.modelService = p, this.nativeHostService = f, this.repositoryService = g, this.storageService = _, this.terminalExecutionServiceV2 = b, this.terminalExecutionServiceV3 = y, this.textFileService = S, this.textModelService = k, this.environmentService = w, this.workspaceContextService = T, this.experimentService = I, this.models = new eMi(100, (A, P) => {
      P.dispose();
    }), this.semaphore = new cat(1), this.terminalSessions = new Map(), this.destructionTimer = void 0, this.sandboxFlagInitialized = !1, this._register({
      dispose: () => {
        this.models.clear();
      }
    });
  }
  keepalive() {
    this.destructionTimer !== void 0 && (clearTimeout(this.destructionTimer), this.destructionTimer = void 0), this.destructionTimer = setTimeout(() => {
      this.nativeHostService.closeWindow();
    }, PTd(this.environmentService.shadowWindowForWorkspaceId) * 60 * 1e3);
  }
  _getTerminalExecutionService() {
    return YF.env.VSCODE_TERMINAL_EXECUTION_SERVICE_VERSION === "v3" ? this.terminalExecutionServiceV3 : this.terminalExecutionServiceV2;
  }
  _initializeSandboxSupportFlag() {
    try {
      const t = this._getTerminalExecutionService().getServiceVersion(),
        e = t === "v3";
      this.logService.info(`[ShadowWorkspaceServer] _initializeSandboxSupportFlag: serviceVersion=${t}, supported=${e}`), gg(this.storageService, "sandboxSupported", e), this.sandboxFlagInitialized = !0;
    } catch (t) {
      this.logService.warn("[ShadowWorkspaceServer] Failed to initialize sandboxSupported flag", t);
    }
  }
  addWorkspaceFoldersToPolicy(t) {
    if (t.type !== wtt.WORKSPACE_READWRITE) return t;
    const e = this.workspaceContextService.getWorkspace().folders;
    if (e.length <= 1) return t;
    const n = t.additionalReadwritePaths ?? [],
      i = e.map(o => o.uri.fsPath),
      r = [...new Set([...n, ...i])];
    return new Wke({
      type: t.type,
      networkAccess: t.networkAccess,
      additionalReadwritePaths: r,
      additionalReadonlyPaths: t.additionalReadonlyPaths,
      debugOutputDir: t.debugOutputDir,
      readBoundary: t.readBoundary,
      additionalReadPaths: t.additionalReadPaths
    });
  }
  enrichPolicyWithCursorIgnore(t) {
    if (!t || t.type === wtt.INSECURE_NONE) return t;
    try {
      const e = this.cursorIgnoreService.getSerializableIgnoreMapping();
      t.ignoreMapping = e;
    } catch (e) {
      this.logService.warn("[ShadowWorkspaceServer] Failed to attach cursorignore mapping to sandbox policy", e);
    }
    return t;
  }
  async createTemporaryFile(t, e) {
    let n = t,
      i = Dc(t);
    for (; !(await this.fileService.exists(i)) && Dc(i) !== i;) n = i, i = Dc(i);
    return await this.textFileService.write(t, e.initialContent), {
      dispose: async () => {
        await this.fileService.del(t), Iu.isEqual(n, t) || (await this.fileService.del(n, {
          recursive: !0
        }));
      }
    };
  }
  async acquire() {
    if (this.keepalive(), this.semaphore.getCount() > 10) throw new Error("Too many waiting calls; rejecting for back pressure.");
    return await this.semaphore.acquire(), {
      dispose: () => {
        this.semaphore.release();
      }
    };
  }
  async shadowHealthCheck(t) {
    return this.keepalive(), this.sandboxFlagInitialized || this._initializeSandboxSupportFlag(), new CHo();
  }
  async swSyncIndex(t) {
    if (await this.aiServerConfigService.forceRefreshServerConfig({
      requestId: xi(),
      rethrow: !0
    }).catch(e => {
      this.logService.error("Error refreshing server config", e);
    }), t.repositoryInfo === void 0) throw new Error("Repository info is required");
    for (this.repositoryService.syncIndexWithGivenRepositoryInfo({
      repositoryInfo: {
        ...t.repositoryInfo
      },
      pathEncryptionKey: t.pathEncryptionKey
    }); !this.repositoryService.isIndexedMainLocalRepository({
      indexingProgressThreshold: t.indexingProgressThreshold
    });) this.keepalive(), await new Promise(e => setTimeout(e, 1e3));
    return new THo();
  }
  async swProvideTemporaryAccessToken(t) {
    return this.authenticationService.overrideAccessToken(t.accessToken), new wHo();
  }
  async swCompileRepoIncludeExcludePatterns(t) {
    if (t.repositoryInfo === void 0) throw new Error("Repository info is required");
    const e = await this.repositoryService.compileGlobFilterFromPattern({
      includePattern: t.includePattern,
      excludePattern: t.excludePattern,
      repoInfo: t.repositoryInfo,
      overridePathEncryptionKey: t.pathEncryptionKey
    });
    return new XTr({
      globFilter: e.globFilter,
      notGlobFilter: e.notGlobFilter
    });
  }
  async swTrackModel(t) {
    const e = st.file(t.absolutePath);
    try {
      await this.editorService.openEditor({
        resource: e,
        options: {
          ignoreError: !0,
          pinned: !1
        }
      });
      const n = await this.textModelService.createModelReference(e);
      this.models.has(n.object.textEditorModel.id) ? n.dispose() : this.models.set(n.object.textEditorModel.id, n);
    } catch {}
    return new fHo();
  }
  async swCallDiagnosticsExecutor(t) {
    const e = new z1l(this.markerService, this.workspaceContextService, this.fileService, this.modelService, this.logService),
      n = t.diagnosticsArgs ?? new usi(),
      i = await e.execute(Yp(), n);
    return new gHo({
      diagnosticsResult: i
    });
  }
  async getLintsForChange(t) {
    const i = new Set();
    this.textFileService.files.models.forEach(o => {
      o.textEditorModel && i.add(o.textEditorModel.id), o.isDirty() && o.revert();
    });
    let r = [];
    const s = [];
    try {
      let o = !1;
      if (r = await Promise.all(t.files.map(async d => {
        const h = this.workspaceContextService.resolveRelativePath(d.relativeWorkspacePath);
        let p;
        try {
          const _ = await this.textModelService.createModelReference(h);
          s.push(_), p = _.object.textEditorModel, i.has(p.id) || (o = !0);
        } catch {
          const b = this.languageService.createByLanguageNameOrFilepathOrFirstLine(null, h, d.finalContent.split(`
`).at(0) ?? "");
          if (t.doNotUseInProdNewFilesShouldBeTemporarilyCreatedForIncreasedAccuracy) {
            const S = await this.createTemporaryFile(h, d);
            s.push(S);
          }
          const y = this.modelService.createModel(d.initialContent, b, h, !1, !0, !0);
          p = y, s.push(y), o = !0;
        }
        const f = await this.editorService.openEditor({
          resource: h,
          options: {
            pinned: !1
          }
        });
        s.push({
          dispose: async () => {
            const _ = f?.input;
            if (_ === void 0) return;
            const b = f?.group?.id;
            b !== void 0 && (await _.revert(b));
          }
        });
        const g = await this.editorWorkerService.computeMoreMinimalEdits(p.uri, [{
          text: d.initialContent,
          range: p.getFullModelRange()
        }]);
        return g !== void 0 && p.pushEditOperations(null, g, () => null), p.pushStackElement(), {
          file: d,
          model: p
        };
      })), o) {
        let d;
        const h = new Promise((f, g) => {
          d = f;
        });
        s.push(sn.once(this.markerService.onMarkerChanged)(f => {
          d("markerChanged");
        }));
        for (const f of r) f.model.pushEditOperations(null, [{
          text: "THIS SHOULD BE A LINTER ERROR",
          range: new zt(1, 1, 1, 1)
        }], () => null);
        (await Promise.race([h, new Promise(f => {
          setTimeout(() => {
            f("timedout");
          }, 2e4);
        })])) === "timedout" && this.logService.warn("Timed out waiting for markers to show up");
        for (const f of r) {
          f.model.undo();
          const g = this.markerService.read({
            resource: f.model.uri
          });
        }
      }
      await new Promise(d => {
        setTimeout(() => {
          d(void 0);
        }, o ? 4e3 : 2e3);
      });
      const a = new Map();
      for (const d of r) {
        const h = this.markerService.read({
            resource: d.model.uri
          }),
          p = d.model.deltaDecorations([], h.map(f => ({
            range: zt.lift(f),
            options: {
              description: "Lint error"
            }
          })));
        a.set(d.model.id, h.map((f, g) => ({
          marker: f,
          decorationId: p[g]
        })));
      }
      const l = [];
      for (const d of r) {
        const h = await this.editorWorkerService.computeMoreMinimalEdits(d.model.uri, [{
          text: d.file.finalContent,
          range: d.model.getFullModelRange()
        }]);
        h !== void 0 && (d.model.pushEditOperations(null, h, () => null), l.push(d.model));
      }
      await new Promise(d => {
        setTimeout(() => {
          d(void 0);
        }, 2e3);
      });
      const c = [];
      for (const d of r) {
        const h = this.markerService.read({
            resource: d.model.uri
          }),
          p = a.get(d.model.id),
          f = h.filter(g => {
            const _ = d.file.getAllLintsNotJustDeltaLintsForRangesInFinalModel?.ranges;
            if (_ !== void 0) {
              for (const b of _) if (zt.lift(b).intersectRanges(g) !== null) return !0;
            }
            return p === void 0 ? !0 : !p.some(b => {
              const y = d.model.getDecorationRange(b.decorationId);
              return b.marker.message === g.message && b.marker.code === g.code && b.marker.severity === g.severity && b.marker.source === g.source && zt.lift(g).equalsRange(zt.lift(y));
            });
          });
        c.push(...f), p !== void 0 && d.model.deltaDecorations(p.map(g => g.decorationId), []);
      }
      let u;
      if (t.includeQuickFixes) {
        const d = new Al(),
          h = setTimeout(() => d.cancel(), 5e3),
          p = d.token;
        u = await Promise.all(c.map(async f => {
          const g = r.find(_ => Iu.isEqual(_.model.uri, f.resource))?.model;
          if (g === void 0) return this.logService.error("Could not find model for marker", f), [];
          try {
            return await this.getQuickFixes(f, g, p);
          } catch (_) {
            return this.logService.error("Error getting quick fixes for marker", f, _), [];
          }
        })), clearTimeout(h);
      }
      for (const d of l) d.undo();
      return new ivn({
        lints: c.map((d, h) => {
          const p = u?.at(h) ?? [];
          return new EHo({
            message: d.message,
            severity: Qu.toString(d.severity),
            relativeWorkspacePath: this.workspaceContextService.asRelativePath(d.resource),
            startLineNumberOneIndexed: d.startLineNumber,
            startColumnOneIndexed: d.startColumn,
            endLineNumberInclusiveOneIndexed: d.endLineNumber,
            endColumnOneIndexed: d.endColumn,
            quickFixes: p
          });
        })
      });
    } finally {
      for (const o of [...s].reverse()) try {
        await o.dispose();
      } catch (a) {
        this.logService.error("Error disposing disposable. Continuing.", a);
      }
    }
  }
  async swWriteTextFileWithLints(t) {
    const e = st.file(t.absolutePath),
      n = new Pt();
    try {
      const i = this.languageService.createByLanguageNameOrFilepathOrFirstLine(null, e, t.newContents.split(`
`).at(0) ?? "");
      let r;
      try {
        r = (await sve(this.textModelService.createModelReference(e), n)).object.textEditorModel;
      } catch {
        const h = await this.textFileService.create([{
          resource: e,
          value: "",
          options: {
            overwrite: !0
          }
        }]);
        r = (await sve(this.textModelService.createModelReference(e), n)).object.textEditorModel;
      }
      const s = r8x(i.languageId, !0);
      if (s) {
        const d = await this.editorService.openEditor({
          resource: e,
          options: {
            pinned: !1
          }
        });
        {
          let h;
          const p = new Promise((_, b) => {
            h = _;
          });
          n.add(sn.once(this.markerService.onMarkerChanged)(_ => {
            h("markerChanged");
          })), r.pushEditOperations(null, [{
            text: "THIS SHOULD BE A LINTER ERROR",
            range: new zt(1, 1, 1, 1)
          }], () => null), await this.textFileService.save(e, {
            reason: 1,
            skipSaveParticipants: !1,
            force: !0,
            ignoreModifiedSince: !0
          }), (await Promise.race([p, new Promise(_ => {
            setTimeout(() => {
              _("timedout");
            }, 2e4);
          })])) === "timedout" && this.logService.warn("Timed out waiting for markers to show up"), r.undo(), await this.textFileService.save(e, {
            reason: 1,
            skipSaveParticipants: !1,
            force: !0,
            ignoreModifiedSince: !0
          }), await ziy({
            uri: e,
            markerService: this.markerService,
            firstLinterErrors: {
              case: "errors",
              value: []
            }
          }).getNewLinterErrors(r);
        }
      }
      const o = this.markerService.read({
          resource: e,
          severities: Qu.Error
        }).slice(0, qiy).map(vty),
        a = ziy({
          uri: e,
          markerService: this.markerService,
          firstLinterErrors: {
            case: "errors",
            value: o
          }
        }),
        l = await this.editorWorkerService.computeMoreMinimalEdits(e, [{
          text: t.newContents,
          range: r.getFullModelRange()
        }]);
      l !== void 0 && r.pushEditOperations(null, l, () => null), await this.textFileService.save(e, {
        reason: 1,
        skipSaveParticipants: !1,
        force: !0,
        ignoreModifiedSince: !0
      });
      let c;
      s && (c = a.getNewLinterErrors(r));
      const u = await c;
      return new vHo({
        newLinterErrors: u
      });
    } finally {
      n.dispose();
    }
  }
  async getQuickFixes(t, e, n) {
    const i = this.languageFeaturesService.codeActionProvider,
      r = await KXe(i, e, zt.lift(t), {
        type: 2,
        triggerAction: Bee.QuickFix
      }, n);
    try {
      const s = [];
      for (const o of r.validActions) {
        if (o.action.disabled || o.action.kind !== dS.QuickFix.value) continue;
        const a = o.action.edit?.edits ?? [],
          l = [];
        for (const c of a) bRe.is(c) && l.push(new xHo({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(c.resource),
          text: c.textEdit.text,
          startLineNumberOneIndexed: c.textEdit.range.startLineNumber,
          startColumnOneIndexed: c.textEdit.range.startColumn,
          endLineNumberInclusiveOneIndexed: c.textEdit.range.endLineNumber,
          endColumnOneIndexed: c.textEdit.range.endColumn
        }));
        s.push(new IHo({
          message: o.action.title,
          kind: o.action.kind,
          isPreferred: o.action.isPreferred,
          edits: l
        }));
      }
      return s;
    } finally {
      r.dispose();
    }
  }
  async swGetExplicitContext() {
    const t = await this.aiService.getExplicitContext(void 0, !0);
    return new _Ho({
      explicitContext: t
    });
  }
  async swGetEnvironmentInfo(t, e) {
    const n = await this.everythingProviderService.provider?.runCommand(nJa.GetExtHostInfo, null, AbortSignal.any([e.signal, AbortSignal.timeout(5e3)].filter(Ym)))?.catch(o => {
        if (!IPo(o)) throw o;
      }),
      r = this.workspaceContextService.getWorkspace().folders.map(o => o.uri.toString()),
      s = (() => {
        try {
          return s8x(Intl.DateTimeFormat().resolvedOptions().timeZone);
        } catch {
          return;
        }
      })();
    return new bHo({
      environmentInfo: {
        exthostPlatform: n?.platform,
        exthostArch: n?.arch,
        exthostRelease: n?.release,
        exthostShell: n?.shell,
        localTimestamp: new Date().toISOString(),
        localTimezone: s,
        workspaceUris: r,
        homeDirectory: n?.userHomeDir
      }
    });
  }
  async swGetLinterErrors(t) {
    const e = [];
    for (const n of t.absolutePaths) {
      const i = st.file(n),
        r = this.markerService.read({
          resource: i,
          severities: Qu.Error
        });
      if (r.length > 0) {
        const s = r.slice(0, qiy).map(vty);
        let o;
        try {
          o = (await this.aiService.getCurrentFileInfo(i))?.contents;
        } catch (a) {
          this.logService.warn("Failed to read file contents for linter errors", a), o = void 0;
        }
        e.push(new rF({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(i),
          errors: s,
          fileContents: o ?? ""
        }));
      }
    }
    return new yHo({
      linterErrors: e
    });
  }
  async swRunTerminalCommand(t, e, n) {
    const i = "[ShadowWorkspaceServer.swRunTerminalCommand]",
      r = this._getTerminalExecutionService(),
      s = r.getServiceVersion();
    if (this.logService.info(`${i} START - serviceVersion=${s}`), t.tool !== St.RUN_TERMINAL_COMMAND_V2 || !t.params?.value) throw this.logService.error(`${i} Invalid tool call - tool=${t.tool}, hasParams=${!!t.params?.value}`), new Error("Invalid tool call for swRunTerminalCommand");
    const o = t.params.value;
    this.logService.info(`${i} command="${o.command}", isBackground=${o.isBackground}, timeout=${o.options?.timeout}`), this.logService.info(`${i} requestedSandboxPolicy: ${JSON.stringify(o.requestedSandboxPolicy?.toJson?.() ?? o.requestedSandboxPolicy ?? null)}`);
    let a = o.requestedSandboxPolicy ? this.addWorkspaceFoldersToPolicy(o.requestedSandboxPolicy) : void 0;
    this.logService.info(`${i} after addWorkspaceFoldersToPolicy: ${JSON.stringify(a?.toJson?.() ?? a ?? null)}`), a = this.enrichPolicyWithCursorIgnore(a), this.logService.info(`${i} after enrichPolicyWithCursorIgnore (final effectivePolicy): ${JSON.stringify(a?.toJson?.() ?? a ?? null)}`);
    let l, c;
    if (o.isBackground) {
      this.logService.info(`${i} Creating new background session`);
      const y = this.experimentService.checkFeatureGate("disable_terminal_output_ui_streaming", {
          disableExposureLog: !1
        }),
        S = await r.startSession(void 0, {
          disableTerminalOutputUiStreaming: y
        });
      l = S.sessionId, c = S.terminalInstance, this.logService.info(`${i} Created background session: sessionId=${l}`);
    } else {
      const y = this.terminalSessions.get(e);
      if (y) {
        l = y, this.logService.info(`${i} Reusing existing session: sessionId=${l}`);
        const S = r.getTerminalInstance(l);
        if (!S) throw this.logService.error(`${i} Terminal instance not found for sessionId=${l}`), new Error("Terminal instance not found");
        c = S;
      } else {
        this.logService.info(`${i} No existing session for composerId=${e}, creating new session`);
        const S = await r.startSession(void 0);
        l = S.sessionId, this.terminalSessions.set(e, l), c = S.terminalInstance, this.logService.info(`${i} Created new session: sessionId=${l}`);
      }
    }
    const u = new AbortController();
    if (!o.isBackground) if (n.signal.aborted) this.logService.info(`${i} Context signal already aborted`), u.abort();else {
      const y = o.options?.timeout !== void 0 ? setTimeout(() => u.abort(), o.options.timeout) : void 0;
      n.signal.addEventListener("abort", () => {
        u.abort(), clearTimeout(y);
      }, {
        once: !0
      });
    }
    const d = {
      signal: u.signal,
      ...(o.options ?? {}),
      sandboxPolicy: a
    };
    this.logService.info(`${i} Calling executeStream with sessionId=${l}, command="${o.command}"`), this.logService.info(`${i} executeStream options: ${JSON.stringify({
      hasSignal: !!d.signal,
      timeout: d.timeout,
      sandboxPolicyType: a?.type,
      sandboxPolicyAdditionalReadwritePaths: a?.additionalReadwritePaths,
      sandboxPolicyNetworkAccess: a?.networkAccess
    })}`);
    const h = r.executeStream(l, o.command, d);
    if (this.logService.info(`${i} executeStream returned streamer`), o.isBackground) return this.logService.info(`${i} Background command - returning immediately`), (async () => {
      try {
        for await (const y of h);
        this.logService.info(`${i} Background command completed`);
      } catch (y) {
        this.logService.error(`${i} Background command error:`, y);
      }
    })(), new O3({
      tool: St.RUN_TERMINAL_COMMAND_V2,
      result: {
        case: "runTerminalCommandV2Result",
        value: new Nte({
          output: "",
          exitCodeV2: void 0,
          poppedOutIntoBackground: !0,
          isRunningInBackground: !0,
          notInterrupted: !0,
          resultingWorkingDirectory: void 0,
          endedReason: void 0,
          effectiveSandboxPolicy: a
        })
      }
    });
    this.logService.info(`${i} Non-background command - collecting output`);
    let p = "",
      f,
      g,
      _ = 0;
    for (;;) {
      const {
        value: y,
        done: S
      } = await h.next();
      if (_++, S) {
        f = y.exitCode, g = y.endedReason, this.logService.info(`${i} Stream done after ${_} iterations: exitCode=${f}, endedReason=${g}`);
        break;
      }
      p = y.content, _ <= 3 && this.logService.info(`${i} Stream iteration ${_}: contentLength=${p.length}`);
    }
    const b = u.signal.aborted || g === Kse.EXECUTION_ABORTED;
    return this.logService.info(`${i} Command finished: interrupted=${b}, exitCode=${f}, contentLength=${p.length}`), b && (this.logService.info(`${i} Command was interrupted - cleaning up session`), r.cancelStream(l), r.endSession(l), this.terminalSessions.delete(e)), this.logService.info(`${i} END - returning result with exitCode=${f}, outputLength=${p.length}, endedReason=${g}`), new O3({
      tool: St.RUN_TERMINAL_COMMAND_V2,
      result: {
        case: "runTerminalCommandV2Result",
        value: new Nte({
          output: p,
          exitCodeV2: f !== void 0 ? vg(f) : void 0,
          poppedOutIntoBackground: !1,
          isRunningInBackground: !1,
          notInterrupted: !b,
          resultingWorkingDirectory: c.cwd,
          endedReason: g,
          effectiveSandboxPolicy: a
        })
      }
    });
  }
  async swCallClientSideV2Tool(t, e) {
    if (t.toolCall === void 0) throw new Error("Tool call is undefined");
    if (t.toolCall.tool === St.UNSPECIFIED) throw new Error("Tool is unspecified");
    if (t.toolCall.tool === St.RUN_TERMINAL_COMMAND_V2) return new YTr({
      toolResult: await this.swRunTerminalCommand(t.toolCall, t.composerId, e)
    });
    const n = `Tool ${St[t.toolCall.tool] ?? t.toolCall.tool} is not supported in shadow workspace`,
      i = new yve({
        clientVisibleErrorMessage: n,
        modelVisibleErrorMessage: n,
        actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: n
      });
    return new YTr({
      toolResult: {
        tool: t.toolCall.tool,
        error: i
      }
    });
  }
  async swGetMcpTools(t, e) {
    const n = t.browserIntegrationPreference ? t.browserIntegrationPreference : void 0,
      i = await this.mcpService.getToolsForComposer(void 0, {
        browserIntegrationPreference: n
      });
    return new SHo({
      tools: i
    });
  }
};
Ae([WWn], cft.prototype, "swTrackModel", null), Ae([WWn], cft.prototype, "swCallDiagnosticsExecutor", null), Ae([WWn], cft.prototype, "getLintsForChange", null), Ae([WWn], cft.prototype, "swWriteTextFileWithLints", null), Ae([WWn], cft.prototype, "swGetLinterErrors", null), Ae([WWn], cft.prototype, "swCallClientSideV2Tool", null), cft = Ae([F(0, Fy), F(1, Ql), F(2, ts), F(3, vX), F(4, NE), F(5, mr), F(6, CD), F(7, Vr), F(8, Dd), F(9, Dh), F(10, Ni), F(11, q3), F(12, Iw), F(13, ld), F(14, Ah), F(15, bie), F(16, yi), F(17, qio), F(18, zer), F(19, lv), F(20, zh), F(21, cs), F(22, kr), F(23, Pr)], cft);
function WWn(t, e, n) {
  const i = n.value;
  return n.value = async function (...r) {
    const s = await this.acquire();
    try {
      return await i.apply(this, r);
    } finally {
      s.dispose();
    }
  }, n;
}
var Uhu = class extends at {
  constructor(t, e) {
    super(), this.environmentService = t, this.instantiationService = e, this.environmentService.shadowWindowForWorkspaceId && (this.server = this.instantiationService.createInstance(cft));
  }
  getServer() {
    if (!this.environmentService.shadowWindowForWorkspaceId || !this.server) throw new Error("Shadow workspace server not allowed, because this is not a shadow window!");
    return this.server;
  }
};
Uhu = Ae([F(0, wb), F(1, _n)], Uhu), Cn(L_b, Uhu, 1), E(), ta(), By(), E(), qt(), By(), FA(), M0(), Sn(), Ve(), ur(), fo(), n5(), Lt(), au(), Yi(), ho(), _d(), rb(), Xn(), qx(), NTe(), kt(), ds(), Eo(), fs(), Xi(), bi(), Rw(), wr(), N8i(), er(), zp(), s2(), Rk(), E(), vs(), Lt(), Ip(), v_();
var o8x = Xa("extensions-verified-publisher", yt.verifiedFilled, D(12661, null)),
  rd2 = bn("extensionIcon.verifiedForeground", P7t, D(12662, null), !1);
vs();
var zio = "extensions.trustedPublishers";
function a8x(t) {
  return t.type === "gallery";
}