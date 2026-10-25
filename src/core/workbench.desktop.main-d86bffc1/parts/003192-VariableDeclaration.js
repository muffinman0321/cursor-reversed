var Qje = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
    super(), this.aiServerConfigService = e, this.aiService = t, this.authenticationService = n, this.everythingProviderService = i, this.cursorIgnoreService = r, this.editorService = s, this.editorWorkerService = o, this.fileService = a, this.languageFeaturesService = c, this.languageService = l, this.logService = u, this.markerService = h, this.mcpService = p, this.modelService = g, this.nativeHostService = f, this.repositoryService = v, this.storageService = b, this.terminalExecutionServiceV2 = y, this.terminalExecutionServiceV3 = w, this.textFileService = E, this.textModelService = x, this.environmentService = A, this.workspaceContextService = M, this.experimentService = D, this.models = new BUn(100, (L, O) => {
      O.dispose();
    }), this.semaphore = new l7e(1), this.terminalSessions = new Map(), this.destructionTimer = void 0, this.sandboxFlagInitialized = !1, this._register({
      dispose: () => {
        this.models.clear();
      }
    });
  }
  keepalive() {
    this.destructionTimer !== void 0 && (clearTimeout(this.destructionTimer), this.destructionTimer = void 0), this.destructionTimer = setTimeout(() => {
      this.nativeHostService.closeWindow();
    }, _8c(this.environmentService.shadowWindowForWorkspaceId) * 60 * 1e3);
  }
  _getTerminalExecutionService() {
    return X2.env.VSCODE_TERMINAL_EXECUTION_SERVICE_VERSION === "v3" ? this.terminalExecutionServiceV3 : this.terminalExecutionServiceV2;
  }
  _initializeSandboxSupportFlag() {
    try {
      const e = this._getTerminalExecutionService().getServiceVersion(),
        t = e === "v3";
      this.logService.info(`[ShadowWorkspaceServer] _initializeSandboxSupportFlag: serviceVersion=${e}, supported=${t}`), Lv(this.storageService, "sandboxSupported", t), this.sandboxFlagInitialized = !0;
    } catch (e) {
      this.logService.warn("[ShadowWorkspaceServer] Failed to initialize sandboxSupported flag", e);
    }
  }
  addWorkspaceFoldersToPolicy(e) {
    if (e.type !== jUe.WORKSPACE_READWRITE) return e;
    const t = this.workspaceContextService.getWorkspace().folders;
    if (t.length <= 1) return e;
    const n = e.additionalReadwritePaths ?? [],
      i = t.map(o => o.uri.fsPath),
      r = [...new Set([...n, ...i])];
    return new she({
      type: e.type,
      networkAccess: e.networkAccess,
      additionalReadwritePaths: r,
      additionalReadonlyPaths: e.additionalReadonlyPaths,
      debugOutputDir: e.debugOutputDir,
      readBoundary: e.readBoundary,
      additionalReadPaths: e.additionalReadPaths
    });
  }
  enrichPolicyWithCursorIgnore(e) {
    if (!e || e.type === jUe.INSECURE_NONE) return e;
    try {
      const t = this.cursorIgnoreService.getSerializableIgnoreMapping();
      e.ignoreMapping = t;
    } catch (t) {
      this.logService.warn("[ShadowWorkspaceServer] Failed to attach cursorignore mapping to sandbox policy", t);
    }
    return e;
  }
  async createTemporaryFile(e, t) {
    let n = e,
      i = fl(e);
    for (; !(await this.fileService.exists(i)) && fl(i) !== i;) n = i, i = fl(i);
    return await this.textFileService.write(e, t.initialContent), {
      dispose: async () => {
        await this.fileService.del(e), Sl.isEqual(n, e) || (await this.fileService.del(n, {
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
  async shadowHealthCheck(e) {
    return this.keepalive(), this.sandboxFlagInitialized || this._initializeSandboxSupportFlag(), new ito();
  }
  async swSyncIndex(e) {
    if (await this.aiServerConfigService.forceRefreshServerConfig({
      requestId: zn(),
      rethrow: !0
    }).catch(t => {
      this.logService.error("Error refreshing server config", t);
    }), e.repositoryInfo === void 0) throw new Error("Repository info is required");
    for (this.repositoryService.syncIndexWithGivenRepositoryInfo({
      repositoryInfo: {
        ...e.repositoryInfo
      },
      pathEncryptionKey: e.pathEncryptionKey
    }); !this.repositoryService.isIndexedMainLocalRepository({
      indexingProgressThreshold: e.indexingProgressThreshold
    });) this.keepalive(), await new Promise(t => setTimeout(t, 1e3));
    return new rto();
  }
  async swProvideTemporaryAccessToken(e) {
    return this.authenticationService.overrideAccessToken(e.accessToken), new nto();
  }
  async swCompileRepoIncludeExcludePatterns(e) {
    if (e.repositoryInfo === void 0) throw new Error("Repository info is required");
    const t = await this.repositoryService.compileGlobFilterFromPattern({
      includePattern: e.includePattern,
      excludePattern: e.excludePattern,
      repoInfo: e.repositoryInfo,
      overridePathEncryptionKey: e.pathEncryptionKey
    });
    return new KGi({
      globFilter: t.globFilter,
      notGlobFilter: t.notGlobFilter
    });
  }
  async swTrackModel(e) {
    const t = Ae.file(e.absolutePath);
    try {
      await this.editorService.openEditor({
        resource: t,
        options: {
          ignoreError: !0,
          pinned: !1
        }
      });
      const n = await this.textModelService.createModelReference(t);
      this.models.has(n.object.textEditorModel.id) ? n.dispose() : this.models.set(n.object.textEditorModel.id, n);
    } catch {}
    return new Keo();
  }
  async swCallDiagnosticsExecutor(e) {
    const t = new N2o(this.markerService, this.workspaceContextService, this.fileService, this.modelService, this.logService),
      n = e.diagnosticsArgs ?? new vNn(),
      i = await t.execute(Vh(), n);
    return new Yeo({
      diagnosticsResult: i
    });
  }
  async getLintsForChange(e) {
    const i = new Set();
    this.textFileService.files.models.forEach(o => {
      o.textEditorModel && i.add(o.textEditorModel.id), o.isDirty() && o.revert();
    });
    let r = [];
    const s = [];
    try {
      let o = !1;
      if (r = await Promise.all(e.files.map(async h => {
        const p = this.workspaceContextService.resolveRelativePath(h.relativeWorkspacePath);
        let g;
        try {
          const b = await this.textModelService.createModelReference(p);
          s.push(b), g = b.object.textEditorModel, i.has(g.id) || (o = !0);
        } catch {
          const y = this.languageService.createByLanguageNameOrFilepathOrFirstLine(null, p, h.finalContent.split(`
`).at(0) ?? "");
          if (e.doNotUseInProdNewFilesShouldBeTemporarilyCreatedForIncreasedAccuracy) {
            const E = await this.createTemporaryFile(p, h);
            s.push(E);
          }
          const w = this.modelService.createModel(h.initialContent, y, p, !1, !0, !0);
          g = w, s.push(w), o = !0;
        }
        const f = await this.editorService.openEditor({
          resource: p,
          options: {
            pinned: !1
          }
        });
        s.push({
          dispose: async () => {
            const b = f?.input;
            if (b === void 0) return;
            const y = f?.group?.id;
            y !== void 0 && (await b.revert(y));
          }
        });
        const v = await this.editorWorkerService.computeMoreMinimalEdits(g.uri, [{
          text: h.initialContent,
          range: g.getFullModelRange()
        }]);
        return v !== void 0 && g.pushEditOperations(null, v, () => null), g.pushStackElement(), {
          file: h,
          model: g
        };
      })), o) {
        let h;
        const p = new Promise((f, v) => {
          h = f;
        });
        s.push(It.once(this.markerService.onMarkerChanged)(f => {
          h("markerChanged");
        }));
        for (const f of r) f.model.pushEditOperations(null, [{
          text: "THIS SHOULD BE A LINTER ERROR",
          range: new _t(1, 1, 1, 1)
        }], () => null);
        (await Promise.race([p, new Promise(f => {
          setTimeout(() => {
            f("timedout");
          }, 2e4);
        })])) === "timedout" && this.logService.warn("Timed out waiting for markers to show up");
        for (const f of r) {
          f.model.undo();
          const v = this.markerService.read({
            resource: f.model.uri
          });
        }
      }
      await new Promise(h => {
        setTimeout(() => {
          h(void 0);
        }, o ? 4e3 : 2e3);
      });
      const a = new Map();
      for (const h of r) {
        const p = this.markerService.read({
            resource: h.model.uri
          }),
          g = h.model.deltaDecorations([], p.map(f => ({
            range: _t.lift(f),
            options: {
              description: "Lint error"
            }
          })));
        a.set(h.model.id, p.map((f, v) => ({
          marker: f,
          decorationId: g[v]
        })));
      }
      const c = [];
      for (const h of r) {
        const p = await this.editorWorkerService.computeMoreMinimalEdits(h.model.uri, [{
          text: h.file.finalContent,
          range: h.model.getFullModelRange()
        }]);
        p !== void 0 && (h.model.pushEditOperations(null, p, () => null), c.push(h.model));
      }
      await new Promise(h => {
        setTimeout(() => {
          h(void 0);
        }, 2e3);
      });
      const l = [];
      for (const h of r) {
        const p = this.markerService.read({
            resource: h.model.uri
          }),
          g = a.get(h.model.id),
          f = p.filter(v => {
            const b = h.file.getAllLintsNotJustDeltaLintsForRangesInFinalModel?.ranges;
            if (b !== void 0) {
              for (const y of b) if (_t.lift(y).intersectRanges(v) !== null) return !0;
            }
            return g === void 0 ? !0 : !g.some(y => {
              const w = h.model.getDecorationRange(y.decorationId);
              return y.marker.message === v.message && y.marker.code === v.code && y.marker.severity === v.severity && y.marker.source === v.source && _t.lift(v).equalsRange(_t.lift(w));
            });
          });
        l.push(...f), g !== void 0 && h.model.deltaDecorations(g.map(v => v.decorationId), []);
      }
      let u;
      if (e.includeQuickFixes) {
        const h = new So(),
          p = setTimeout(() => h.cancel(), 5e3),
          g = h.token;
        u = await Promise.all(l.map(async f => {
          const v = r.find(b => Sl.isEqual(b.model.uri, f.resource))?.model;
          if (v === void 0) return this.logService.error("Could not find model for marker", f), [];
          try {
            return await this.getQuickFixes(f, v, g);
          } catch (b) {
            return this.logService.error("Error getting quick fixes for marker", f, b), [];
          }
        })), clearTimeout(p);
      }
      for (const h of c) h.undo();
      return new BGt({
        lints: l.map((h, p) => {
          const g = u?.at(p) ?? [];
          return new sto({
            message: h.message,
            severity: ac.toString(h.severity),
            relativeWorkspacePath: this.workspaceContextService.asRelativePath(h.resource),
            startLineNumberOneIndexed: h.startLineNumber,
            startColumnOneIndexed: h.startColumn,
            endLineNumberInclusiveOneIndexed: h.endLineNumber,
            endColumnOneIndexed: h.endColumn,
            quickFixes: g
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
  async swWriteTextFileWithLints(e) {
    const t = Ae.file(e.absolutePath),
      n = new We();
    try {
      const i = this.languageService.createByLanguageNameOrFilepathOrFirstLine(null, t, e.newContents.split(`
`).at(0) ?? "");
      let r;
      try {
        r = (await vV(this.textModelService.createModelReference(t), n)).object.textEditorModel;
      } catch {
        const p = await this.textFileService.create([{
          resource: t,
          value: "",
          options: {
            overwrite: !0
          }
        }]);
        r = (await vV(this.textModelService.createModelReference(t), n)).object.textEditorModel;
      }
      const s = kew(i.languageId, !0);
      if (s) {
        const h = await this.editorService.openEditor({
          resource: t,
          options: {
            pinned: !1
          }
        });
        {
          let p;
          const g = new Promise((b, y) => {
            p = b;
          });
          n.add(It.once(this.markerService.onMarkerChanged)(b => {
            p("markerChanged");
          })), r.pushEditOperations(null, [{
            text: "THIS SHOULD BE A LINTER ERROR",
            range: new _t(1, 1, 1, 1)
          }], () => null), await this.textFileService.save(t, {
            reason: 1,
            skipSaveParticipants: !1,
            force: !0,
            ignoreModifiedSince: !0
          }), (await Promise.race([g, new Promise(b => {
            setTimeout(() => {
              b("timedout");
            }, 2e4);
          })])) === "timedout" && this.logService.warn("Timed out waiting for markers to show up"), r.undo(), await this.textFileService.save(t, {
            reason: 1,
            skipSaveParticipants: !1,
            force: !0,
            ignoreModifiedSince: !0
          }), await rWm({
            uri: t,
            markerService: this.markerService,
            firstLinterErrors: {
              case: "errors",
              value: []
            }
          }).getNewLinterErrors(r);
        }
      }
      const o = this.markerService.read({
          resource: t,
          severities: ac.Error
        }).slice(0, iWm).map(QHm),
        a = rWm({
          uri: t,
          markerService: this.markerService,
          firstLinterErrors: {
            case: "errors",
            value: o
          }
        }),
        c = await this.editorWorkerService.computeMoreMinimalEdits(t, [{
          text: e.newContents,
          range: r.getFullModelRange()
        }]);
      c !== void 0 && r.pushEditOperations(null, c, () => null), await this.textFileService.save(t, {
        reason: 1,
        skipSaveParticipants: !1,
        force: !0,
        ignoreModifiedSince: !0
      });
      let l;
      s && (l = a.getNewLinterErrors(r));
      const u = await l;
      return new Xeo({
        newLinterErrors: u
      });
    } finally {
      n.dispose();
    }
  }
  async getQuickFixes(e, t, n) {
    const i = this.languageFeaturesService.codeActionProvider,
      r = await Yye(i, t, _t.lift(e), {
        type: 2,
        triggerAction: D4.QuickFix
      }, n);
    try {
      const s = [];
      for (const o of r.validActions) {
        if (o.action.disabled || o.action.kind !== lv.QuickFix.value) continue;
        const a = o.action.edit?.edits ?? [],
          c = [];
        for (const l of a) zM.is(l) && c.push(new ato({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(l.resource),
          text: l.textEdit.text,
          startLineNumberOneIndexed: l.textEdit.range.startLineNumber,
          startColumnOneIndexed: l.textEdit.range.startColumn,
          endLineNumberInclusiveOneIndexed: l.textEdit.range.endLineNumber,
          endColumnOneIndexed: l.textEdit.range.endColumn
        }));
        s.push(new oto({
          message: o.action.title,
          kind: o.action.kind,
          isPreferred: o.action.isPreferred,
          edits: c
        }));
      }
      return s;
    } finally {
      r.dispose();
    }
  }
  async swGetExplicitContext() {
    const e = await this.aiService.getExplicitContext(void 0, !0);
    return new Zeo({
      explicitContext: e
    });
  }
  async swGetEnvironmentInfo(e, t) {
    const n = await this.everythingProviderService.provider?.runCommand(Jgo.GetExtHostInfo, null, AbortSignal.any([t.signal, AbortSignal.timeout(5e3)].filter(Pl)))?.catch(o => {
        if (!Bes(o)) throw o;
      }),
      r = this.workspaceContextService.getWorkspace().folders.map(o => o.uri.toString()),
      s = (() => {
        try {
          return wew(Intl.DateTimeFormat().resolvedOptions().timeZone);
        } catch {
          return;
        }
      })();
    return new Qeo({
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
  async swGetLinterErrors(e) {
    const t = [];
    for (const n of e.absolutePaths) {
      const i = Ae.file(n),
        r = this.markerService.read({
          resource: i,
          severities: ac.Error
        });
      if (r.length > 0) {
        const s = r.slice(0, iWm).map(QHm);
        let o;
        try {
          o = (await this.aiService.getCurrentFileInfo(i))?.contents;
        } catch (a) {
          this.logService.warn("Failed to read file contents for linter errors", a), o = void 0;
        }
        t.push(new mN({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(i),
          errors: s,
          fileContents: o ?? ""
        }));
      }
    }
    return new Jeo({
      linterErrors: t
    });
  }
  async swRunTerminalCommand(e, t, n) {
    const i = "[ShadowWorkspaceServer.swRunTerminalCommand]",
      r = this._getTerminalExecutionService(),
      s = r.getServiceVersion();
    if (this.logService.info(`${i} START - serviceVersion=${s}`), e.tool !== ct.RUN_TERMINAL_COMMAND_V2 || !e.params?.value) throw this.logService.error(`${i} Invalid tool call - tool=${e.tool}, hasParams=${!!e.params?.value}`), new Error("Invalid tool call for swRunTerminalCommand");
    const o = e.params.value;
    this.logService.info(`${i} command="${o.command}", isBackground=${o.isBackground}, timeout=${o.options?.timeout}`), this.logService.info(`${i} requestedSandboxPolicy: ${JSON.stringify(o.requestedSandboxPolicy?.toJson?.() ?? o.requestedSandboxPolicy ?? null)}`);
    let a = o.requestedSandboxPolicy ? this.addWorkspaceFoldersToPolicy(o.requestedSandboxPolicy) : void 0;
    this.logService.info(`${i} after addWorkspaceFoldersToPolicy: ${JSON.stringify(a?.toJson?.() ?? a ?? null)}`), a = this.enrichPolicyWithCursorIgnore(a), this.logService.info(`${i} after enrichPolicyWithCursorIgnore (final effectivePolicy): ${JSON.stringify(a?.toJson?.() ?? a ?? null)}`);
    let c, l;
    if (o.isBackground) {
      this.logService.info(`${i} Creating new background session`);
      const w = this.experimentService.checkFeatureGate("disable_terminal_output_ui_streaming", {
          disableExposureLog: !1
        }),
        E = await r.startSession(void 0, {
          disableTerminalOutputUiStreaming: w
        });
      c = E.sessionId, l = E.terminalInstance, this.logService.info(`${i} Created background session: sessionId=${c}`);
    } else {
      const w = this.terminalSessions.get(t);
      if (w) {
        c = w, this.logService.info(`${i} Reusing existing session: sessionId=${c}`);
        const E = r.getTerminalInstance(c);
        if (!E) throw this.logService.error(`${i} Terminal instance not found for sessionId=${c}`), new Error("Terminal instance not found");
        l = E;
      } else {
        this.logService.info(`${i} No existing session for composerId=${t}, creating new session`);
        const E = await r.startSession(void 0);
        c = E.sessionId, this.terminalSessions.set(t, c), l = E.terminalInstance, this.logService.info(`${i} Created new session: sessionId=${c}`);
      }
    }
    const u = new AbortController();
    if (!o.isBackground) if (n.signal.aborted) this.logService.info(`${i} Context signal already aborted`), u.abort();else {
      const w = o.options?.timeout !== void 0 ? setTimeout(() => u.abort(), o.options.timeout) : void 0;
      n.signal.addEventListener("abort", () => {
        u.abort(), clearTimeout(w);
      }, {
        once: !0
      });
    }
    const h = {
      signal: u.signal,
      ...(o.options ?? {}),
      sandboxPolicy: a
    };
    this.logService.info(`${i} Calling executeStream with sessionId=${c}, command="${o.command}"`), this.logService.info(`${i} executeStream options: ${JSON.stringify({
      hasSignal: !!h.signal,
      timeout: h.timeout,
      sandboxPolicyType: a?.type,
      sandboxPolicyAdditionalReadwritePaths: a?.additionalReadwritePaths,
      sandboxPolicyNetworkAccess: a?.networkAccess
    })}`);
    const p = r.executeStream(c, o.command, h);
    if (this.logService.info(`${i} executeStream returned streamer`), o.isBackground) return this.logService.info(`${i} Background command - returning immediately`), (async () => {
      try {
        for await (const w of p);
        this.logService.info(`${i} Background command completed`);
      } catch (w) {
        this.logService.error(`${i} Background command error:`, w);
      }
    })(), new PR({
      tool: ct.RUN_TERMINAL_COMMAND_V2,
      result: {
        case: "runTerminalCommandV2Result",
        value: new Iq({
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
    let g = "",
      f,
      v,
      b = 0;
    for (;;) {
      const {
        value: w,
        done: E
      } = await p.next();
      if (b++, E) {
        f = w.exitCode, v = w.endedReason, this.logService.info(`${i} Stream done after ${b} iterations: exitCode=${f}, endedReason=${v}`);
        break;
      }
      g = w.content, b <= 3 && this.logService.info(`${i} Stream iteration ${b}: contentLength=${g.length}`);
    }
    const y = u.signal.aborted || v === JX.EXECUTION_ABORTED;
    return this.logService.info(`${i} Command finished: interrupted=${y}, exitCode=${f}, contentLength=${g.length}`), y && (this.logService.info(`${i} Command was interrupted - cleaning up session`), r.cancelStream(c), r.endSession(c), this.terminalSessions.delete(t)), this.logService.info(`${i} END - returning result with exitCode=${f}, outputLength=${g.length}, endedReason=${v}`), new PR({
      tool: ct.RUN_TERMINAL_COMMAND_V2,
      result: {
        case: "runTerminalCommandV2Result",
        value: new Iq({
          output: g,
          exitCodeV2: f !== void 0 ? nm(f) : void 0,
          poppedOutIntoBackground: !1,
          isRunningInBackground: !1,
          notInterrupted: !y,
          resultingWorkingDirectory: l.cwd,
          endedReason: v,
          effectiveSandboxPolicy: a
        })
      }
    });
  }
  async swCallClientSideV2Tool(e, t) {
    if (e.toolCall === void 0) throw new Error("Tool call is undefined");
    if (e.toolCall.tool === ct.UNSPECIFIED) throw new Error("Tool is unspecified");
    if (e.toolCall.tool === ct.RUN_TERMINAL_COMMAND_V2) return new zGi({
      toolResult: await this.swRunTerminalCommand(e.toolCall, e.composerId, t)
    });
    const n = `Tool ${ct[e.toolCall.tool] ?? e.toolCall.tool} is not supported in shadow workspace`,
      i = new loe({
        clientVisibleErrorMessage: n,
        modelVisibleErrorMessage: n,
        actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: n
      });
    return new zGi({
      toolResult: {
        tool: e.toolCall.tool,
        error: i
      }
    });
  }
  async swGetMcpTools(e, t) {
    const n = e.browserIntegrationPreference ? e.browserIntegrationPreference : void 0,
      i = await this.mcpService.getToolsForComposer(void 0, {
        browserIntegrationPreference: n
      });
    return new eto({
      tools: i
    });
  }
};
re([Qon], Qje.prototype, "swTrackModel", null), re([Qon], Qje.prototype, "swCallDiagnosticsExecutor", null), re([Qon], Qje.prototype, "getLintsForChange", null), re([Qon], Qje.prototype, "swWriteTextFileWithLints", null), re([Qon], Qje.prototype, "swGetLinterErrors", null), re([Qon], Qje.prototype, "swCallClientSideV2Tool", null), Qje = re([C(0, KS), C(1, ju), C(2, Xs), C(3, oH), C(4, iP), C(5, hn), C(6, ZC), C(7, Mi), C(8, sl), C(9, gc), C(10, Gn), C(11, tT), C(12, $0), C(13, yc), C(14, yd), C(15, hH), C(16, _n), C(17, $Mr), C(18, gti), C(19, tm), C(20, wc), C(21, nr), C(22, ei), C(23, zr)], Qje);
function Qon(e, t, n) {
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
var K3a = class extends Ee {
  constructor(e, t) {
    super(), this.environmentService = e, this.instantiationService = t, this.environmentService.shadowWindowForWorkspaceId && (this.server = this.instantiationService.createInstance(Qje));
  }
  getServer() {
    if (!this.environmentService.shadowWindowForWorkspaceId || !this.server) throw new Error("Shadow workspace server not allowed, because this is not a shadow window!");
    return this.server;
  }
};
K3a = re([C(0, yv), C(1, wt)], K3a), un(U9p, K3a, 1), I(), eo(), Bg(), I(), Ct(), Bg(), ES(), V_(), Qt(), we(), Sn(), Lr(), Xw(), ut(), Xa(), hi(), br(), jc(), Zp(), gn(), OC(), nt(), wi(), Ir(), Wi(), Xn(), ii(), py(), di(), I(), br(), gn(), bu(), Fo(), ii(), YE(), we(), hi(), ga(), qn(), Ui(), Zp(), Qt(), ut(), tf(), Xw(), V_(), Wi(), nt(), Xn(), Xa(), Ct(), f2(), I(), gn(), Fo(), we(), Ct(), lc(), Qt(), Bg(), Xw(), Wi(), nt(), Xn(), SC(), ul(), Ir(), ii();
var HMr = class extends Error {
    constructor(e, t) {
      super(e), this.code = t;
    }
  },
  fti = vn("IExtensionsProfileScannerService"),
  Y3a = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.extensionsLocation = e, this.fileService = t, this.userDataProfilesService = n, this.uriIdentityService = i, this.logService = r, this._onAddExtensions = this._register(new be()), this.onAddExtensions = this._onAddExtensions.event, this._onDidAddExtensions = this._register(new be()), this.onDidAddExtensions = this._onDidAddExtensions.event, this._onRemoveExtensions = this._register(new be()), this.onRemoveExtensions = this._onRemoveExtensions.event, this._onDidRemoveExtensions = this._register(new be()), this.onDidRemoveExtensions = this._onDidRemoveExtensions.event, this.resourcesAccessQueueMap = new $c();
    }
    scanProfileExtensions(e, t) {
      return this.withProfileExtensions(e, void 0, t);
    }
    async addExtensionsToProfile(e, t, n) {
      const i = [],
        r = [];
      try {
        return await this.withProfileExtensions(t, s => {
          const o = [];
          if (n) o.push(...s);else for (const a of s) e.some(([c]) => Ao(c.identifier, a.identifier) && (c.manifest.version !== a.version || c.location.toString() !== a.location.toString())) ? i.push(a) : o.push(a);
          for (const [a, c] of e) {
            const l = o.findIndex(h => Ao(h.identifier, a.identifier) && h.version === a.manifest.version && h.location.toString() === a.location.toString()),
              u = {
                identifier: a.identifier,
                version: a.manifest.version,
                location: a.location,
                metadata: c
              };
            l === -1 ? (r.push(u), o.push(u)) : o.splice(l, 1, u);
          }
          return r.length && this._onAddExtensions.fire({
            extensions: r,
            profileLocation: t
          }), i.length && this._onRemoveExtensions.fire({
            extensions: i,
            profileLocation: t
          }), o;
        }), r.length && this._onDidAddExtensions.fire({
          extensions: r,
          profileLocation: t
        }), i.length && this._onDidRemoveExtensions.fire({
          extensions: i,
          profileLocation: t
        }), r;
      } catch (s) {
        throw r.length && this._onDidAddExtensions.fire({
          extensions: r,
          error: s,
          profileLocation: t
        }), i.length && this._onDidRemoveExtensions.fire({
          extensions: i,
          error: s,
          profileLocation: t
        }), s;
      }
    }
    async updateMetadata(e, t) {
      const n = [];
      return await this.withProfileExtensions(t, i => {
        const r = [];
        for (const s of i) {
          const o = e.find(([a]) => Ao(a.identifier, s.identifier) && a.manifest.version === s.version);
          o && (s.metadata = {
            ...s.metadata,
            ...o[1]
          }, n.push(s)), r.push(s);
        }
        return r;
      }), n;
    }
    async removeExtensionsFromProfile(e, t) {
      const n = [];
      try {
        await this.withProfileExtensions(t, i => {
          const r = [];
          for (const s of i) e.some(o => Ao(s.identifier, o)) ? n.push(s) : r.push(s);
          return n.length && this._onRemoveExtensions.fire({
            extensions: n,
            profileLocation: t
          }), r;
        }), n.length && this._onDidRemoveExtensions.fire({
          extensions: n,
          profileLocation: t
        });
      } catch (i) {
        throw n.length && this._onDidRemoveExtensions.fire({
          extensions: n,
          error: i,
          profileLocation: t
        }), i;
      }
    }
    async withProfileExtensions(e, t, n) {
      return this.getResourceAccessQueue(e).queue(async () => {
        let i = [],
          r;
        try {
          const s = await this.fileService.readFile(e);
          r = JSON.parse(s.value.toString().trim() || "[]");
        } catch (s) {
          if (ZO(s) !== 1) throw s;
          if (this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) && (r = await this.migrateFromOldDefaultProfileExtensionsLocation()), !r && n?.bailOutWhenFileNotFound) throw new HMr(Wm(s), "ERROR_PROFILE_NOT_FOUND");
        }
        if (r) {
          Array.isArray(r) || this.throwInvalidConentError(e);
          let s = !1;
          for (const o of r) {
            sWm(o) || this.throwInvalidConentError(e);
            let a;
            if (ns(o.relativeLocation) && o.relativeLocation) a = this.resolveExtensionLocation(o.relativeLocation);else if (ns(o.location)) {
              this.logService.warn(`Extensions profile: Ignoring extension with invalid location: ${o.location}`);
              continue;
            } else {
              a = Ae.revive(o.location);
              const l = this.toRelativePath(a);
              l && (s = !0, o.relativeLocation = l);
            }
            dm(o.metadata?.hasPreReleaseVersion) && o.metadata?.preRelease && (s = !0, o.metadata.hasPreReleaseVersion = !0);
            const c = o.metadata?.id ?? o.identifier.uuid;
            i.push({
              identifier: c ? {
                id: o.identifier.id,
                uuid: c
              } : {
                id: o.identifier.id
              },
              location: a,
              version: o.version,
              metadata: o.metadata
            });
          }
          s && (await this.fileService.writeFile(e, Ai.fromString(JSON.stringify(r))));
        }
        if (t) {
          i = t(i);
          const s = i.map(o => ({
            identifier: o.identifier,
            version: o.version,
            location: o.location.toJSON(),
            relativeLocation: this.toRelativePath(o.location),
            metadata: o.metadata
          }));
          await this.fileService.writeFile(e, Ai.fromString(JSON.stringify(s)));
        }
        return i;
      });
    }
    throwInvalidConentError(e) {
      throw new HMr(`Invalid extensions content in ${e.toString()}`, "ERROR_INVALID_CONTENT");
    }
    toRelativePath(e) {
      return this.uriIdentityService.extUri.isEqual(this.uriIdentityService.extUri.dirname(e), this.extensionsLocation) ? this.uriIdentityService.extUri.basename(e) : void 0;
    }
    resolveExtensionLocation(e) {
      return this.uriIdentityService.extUri.joinPath(this.extensionsLocation, e);
    }
    async migrateFromOldDefaultProfileExtensionsLocation() {
      return this._migrationPromise || (this._migrationPromise = (async () => {
        const e = this.uriIdentityService.extUri.joinPath(this.userDataProfilesService.defaultProfile.location, "extensions.json"),
          t = this.uriIdentityService.extUri.joinPath(this.extensionsLocation, ".init-default-profile-extensions");
        let n;
        try {
          n = (await this.fileService.readFile(e)).value.toString();
        } catch (r) {
          if (ZO(r) === 1) return;
          throw r;
        }
        this.logService.info("Migrating extensions from old default profile location", e.toString());
        let i;
        try {
          const r = JSON.parse(n);
          Array.isArray(r) && r.every(s => sWm(s)) ? i = r : this.logService.warn("Skipping migrating from old default profile locaiton: Found invalid data", r);
        } catch (r) {
          this.logService.error(r);
        }
        if (i) try {
          await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, Ai.fromString(JSON.stringify(i)), {
            overwrite: !1
          }), this.logService.info("Migrated extensions from old default profile location to new location", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());
        } catch (r) {
          if (ZO(r) === 3) this.logService.info("Migration from old default profile location to new location is done by another window", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());else throw r;
        }
        try {
          await this.fileService.del(e);
        } catch (r) {
          ZO(r) !== 1 && this.logService.error(r);
        }
        try {
          await this.fileService.del(t);
        } catch (r) {
          ZO(r) !== 1 && this.logService.error(r);
        }
        return i;
      })()), this._migrationPromise;
    }
    getResourceAccessQueue(e) {
      let t = this.resourcesAccessQueueMap.get(e);
      return t || (t = new qre(), this.resourcesAccessQueueMap.set(e, t)), t;
    }
  };
Y3a = re([C(1, Mi), C(2, zb), C(3, xa), C(4, Gn)], Y3a);
function sWm(e) {
  return up(e) && Lo_(e.identifier) && (Cew(e.location) || ns(e.location) && e.location) && (dm(e.relativeLocation) || ns(e.relativeLocation)) && e.version && ns(e.version);
}
function Cew(e) {
  return e ? ns(e.path) && ns(e.scheme) : !1;
}
SC(), ul(), I(), Ir(), ut();
function Tew(e, t, n, i) {
  try {
    Eew(e, t, n, i);
  } catch (r) {
    e.error(r?.message ?? r);
  }
  return t;
}
function Eew(e, t, n, i) {
  const r = (s, o, a) => {
    const c = s[o];
    if (ns(c)) {
      const l = c,
        u = l.length;
      if (u > 1 && l[0] === "%" && l[u - 1] === "%") {
        const h = l.substr(1, u - 2);
        let p = n[h];
        p === void 0 && i && (p = i[h]);
        const g = typeof p == "string" ? p : p?.message,
          f = i?.[h],
          v = typeof f == "string" ? f : f?.message;
        if (!g) {
          v || e.warn(`[${t.name}]: ${k(1976, null, h)}`);
          return;
        }
        if (a && (o === "title" || o === "category") && v && v !== g) {
          const b = {
            value: g,
            original: v
          };
          s[o] = b;
        } else s[o] = g;
      }
    } else if (up(c)) for (const l in c) c.hasOwnProperty(l) && (l === "commands" ? r(c, l, !0) : r(c, l, a));else if (Array.isArray(c)) for (let l = 0; l < c.length; l++) r(c, l, a);
  };
  for (const s in t) t.hasOwnProperty(s) && r(t, s);
}
var X3a;
(e => {
  function t(n, i) {
    if (n === i) return !0;
    const r = Object.keys(n),
      s = new Set();
    for (const o of Object.keys(i)) s.add(o);
    if (r.length !== s.size) return !1;
    for (const o of r) {
      if (n[o] !== i[o]) return !1;
      s.delete(o);
    }
    return s.size === 0;
  }
  e.equals = t;
})(X3a || (X3a = {}));