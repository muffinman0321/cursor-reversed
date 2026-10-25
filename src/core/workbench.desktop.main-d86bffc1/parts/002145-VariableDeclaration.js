var Ytp,
  Xtp,
  Ztp,
  Qtp,
  Jtp,
  _0 = W({
    "solid.js"() {
      "use strict";

      I(), Ve(), ti(), Ve(), Jt(), Nbe(), ro(), we(), kd(), Mbe(), UTe(), MN(), htl(), El(), TD(), Ih(), eSn(), Gl(), jl(), L_(), Ese(), QT(), Lp(), wi(), Sn(), dn(), ka(), yZ(), jc(), tf(), Bg(), Wi(), yu(), nt(), ao(), xu(), DI(), LZi(), W_(), sqt(), tr(), lo(), Xa(), bp(), aph(), tc(), Na(), Vn(), em(), ap(), us(), lse(), fv(), B2(), zP(), l4(), Obe(), di(), FR(), aQi(), bd(), DA(), kZ(), IBn(), _qt(), Wnt(), bqt(), wz(), OIo(), zFo(), M$e(), Var(), ea(), eh(), Lhe(), r7e(), sE(), qar(), F$e(), B0(), icr(), ktr(), f4n(), qZ(), rEe(), Tp(), sZh(), sz(), FNe(), vBo(), acr(), BTe(), OYt(), fz(), I1(), vB(), vpe(), wo(), qE(), dye(), nne(), HZ(), H2(), W2(), NC(), OEe(), ipe(), Gc(), $i(), jr(), OTt(), lcr(), tH(), Ks(), K7e(), ES(), mc(), Ul(), ZTt(), trt(), ep(), TBo(), Nd(), Vw(), Gx(), Tu(), Mp(), Xte(), pT(), rae(), M1(), Dg(), vR(), mcr(), py(), Op(), Yw(), d0(), l2e(), pH(), BN(), IBo(), e9(), Y6n(), JNe(), O0(), ycr(), JG(), uz(), f2e(), KYt(), Mit(), FKt(), Bcr(), v2e(), Ty(), hz(), vz(), c0(), pTt(), sVt(), XCt(), upe(), oae(), rl(), JKt(), irt(), EC(), FUn(), ine(), rnt(), XYt(), Wcr(), HNe(), p9(), WI(), ZG(), Lit(), one(), _$e(), j$e(), cEt(), VUn(), WR(), _5o(), pAo(), L9o(), p$e(), cE(), dnr(), gAo(), rg(), Urt(), fXt(), ho(), ho(), Ytp = e => e === "quickAccessController" || e === "symbolsQuickAccessProvider" || e === "editorQuickAccessProvider" || e === "anythingQuickAccessProvider", Xtp = void 0, Ztp = () => Xtp ??= {
        aiService: ju,
        contextMenuService: Jo,
        inlineDiffService: QD,
        diffChangeSourceRegistry: sH,
        diffDecorationVisibilityService: jhe,
        aiSettingsService: oP,
        adminSettingsService: kw,
        clipboardService: Fu,
        configurationService: qt,
        cursorAuthenticationService: Xs,
        privateInferenceEnablementService: A1,
        agentHostProviderService: hpe,
        cursorRulesService: BR,
        cursorIgnoreService: iP,
        appLayoutService: d9,
        agentLayoutService: LN,
        reviewChangesService: uye,
        browserAutomationService: CTt,
        browserViewStore: f0,
        browserScreenshotService: NUn,
        openBrowserUrlsService: Blr,
        voiceInputService: vLe,
        agentLayoutEventService: rEt,
        editorService: hn,
        editorGroupService: ys,
        dialogService: Mc,
        fileDialogService: Uf,
        progressService: Om,
        fileService: Mi,
        workspacesService: JD,
        workspaceCollectionService: oz,
        instantiationService: wt,
        aiContextSessionService: XTt,
        composerService: Hh,
        composerAgentService: S4,
        composerDataService: Qs,
        composerStorageService: sEt,
        composerTerminalService: UUn,
        composerTextModelService: lye,
        composerEventService: Qy,
        composerCheckpointService: Git,
        composerCheckpointStorageService: WCt,
        composerMessageStorageService: c7e,
        composerCodeBlockDiffStorageService: ont,
        composerFileService: pz,
        composerChatService: $R,
        composerLogService: gb,
        worktreeManagerService: Xoe,
        composerViewsService: v_,
        composerExtensibilityService: YYt,
        composerUtilsService: HR,
        composerCodeBlockService: lae,
        composerPlanService: gz,
        planStorageService: sKt,
        planEditorModeService: jUn,
        markdownEditorModeService: xrt,
        projectService: vUn,
        keybindingService: Yr,
        keybindingEditingService: vrt,
        languageService: gc,
        languageFeaturesService: sl,
        backgroundComposerDataService: iE,
        cloudAgentRepositoryService: kz,
        backgroundComposerEventService: kKt,
        cmdKService: ocr,
        workbenchEnvironmentService: nr,
        shellEnvironmentService: rrt,
        workbenchLayoutService: Vc,
        editorWorkerService: ZC,
        diffProviderFactoryService: i1i,
        cmdKService2: frt,
        cmdKStateService: hB,
        modelService: yc,
        textModelService: wc,
        openerService: zs,
        textResourceConfigurationService: Fv,
        themeService: Gr,
        workspaceContextService: ei,
        workspaceMetadataService: G2,
        commandService: Wn,
        workspaceEditingService: bae,
        structuredLogService: Yh,
        hostService: ec,
        storageService: _n,
        localModeDataImportService: PZi,
        reactiveStorageService: Co,
        repositoryService: hH,
        textFileService: tm,
        codeEditorService: ic,
        backgroundComposerService: vT,
        backgroundWorkService: Zq,
        transcriptVisibilityService: vqt,
        urlService: Hoe,
        cursorCredsService: D1,
        metricsService: yp,
        telemetryService: jh,
        extensionGalleryService: l0,
        extensionManagementService: KE,
        markerDecorationsService: e5t,
        markerService: tT,
        notificationService: pi,
        systemNotificationRendererService: P0t,
        cppService: D2,
        mcpService: $0,
        mcpConfigService: $Kt,
        mcpWellKnownDetectionService: iEe,
        mcpInstallationService: s9n,
        composerNotificationService: Qtt,
        networkAccessNotificationService: fBo,
        searchService: AZ,
        serverConfigService: KS,
        labelService: pc,
        outlineService: Tse,
        contextViewService: Mv,
        terminalConfigurationService: N8,
        statusbarService: CS,
        terminalService: Af,
        undoRedoService: qP,
        aiErrorService: oTt,
        aiFileInfoService: YTt,
        viewsService: Oc,
        viewDescriptorService: ah,
        fastContextService: o2e,
        remoteAgentService: Jd,
        hoverService: _a,
        productService: Ko,
        gitContextService: Gk,
        githubPRService: NYt,
        contextKeyService: Tn,
        environmentService: rv,
        diffingService: wUn,
        everythingProviderService: oH,
        tooltipService: EY,
        cursorPredictionService: ntt,
        importPredictionService: itt,
        lexicalReducerService: CBo,
        layoutService: kC,
        scmService: H0,
        queryBuilder: e => e.createInstance(rz),
        symbolsQuickAccessProvider: e => e.createInstance(tpe),
        editorQuickAccessProvider: e => e.createInstance(VTe),
        anythingQuickAccessProvider: e => e.createInstance(JE),
        quickAccessController: e => e.createInstance(dBn),
        recentFilesTrackerService: Xtr,
        extensionService: Ua,
        paneCompositeService: UC,
        selectedContextService: OZ,
        terminalExecutionService: Brt,
        decorationsService: _ae,
        lifecycleService: Ed,
        customEditorLabelService: iae,
        analyticsService: Yo,
        aiCodeTrackingService: Soe,
        aiCodeEventTrackingService: AUn,
        telemService: lZ,
        prettyDialogService: m0,
        pathService: ql,
        userDataProfileService: Z_,
        composerContextService: UZ,
        composerDecisionsService: NTt,
        composerEffectiveAllowlistService: e2e,
        composerModesService: PC,
        usageDataService: pye,
        unifiedSkuBillingService: _2e,
        usageLimitPolicyStatusService: U0t,
        quickInputService: Vs,
        extensionEnablementService: qk,
        knowledgeBaseService: S$e,
        backgroundComposerCachedDetailsStorageService: gcr,
        tunnelService: hL,
        cursorCommandsService: FZ,
        authenticationService: Cz,
        toolCallHumanReviewService: yz,
        modelConfigService: Jy,
        experimentService: zr,
        cloudEnvironmentTemplateService: TEe,
        experimentRefreshService: w8,
        cloudMcpOAuthLoopbackService: z7e,
        effortFirstModelPickerAssignmentService: TUn,
        updateNotificationService: xUn,
        updateService: GM,
        uiOverlayService: m1,
        cursorHooksService: U8,
        clientNumericMetricsService: fZ,
        subagentsService: sye,
        pluginsProviderService: mL,
        cloudAgentStorageService: B0t,
        artifactCacheService: H0t,
        videoAnnotationService: _tr,
        cloudEnvironmentLogService: Sar,
        asyncOperationRegistry: l$e,
        accessibilitySignalService: P0,
        canvasService: yH,
        p2pReferralStatusService: nlr
      }, Qtp = "solidjs_stack_trace_limit", Jtp = "stackTraceLimitFloor";
    }
  }),
  UN,
  wae = W({
    "useKeyboardShortcut.js"() {
      "use strict";

      I(), ti(), ho(), UN = (e, t) => {
        const n = xr(),
          [i, r] = $t(void 0),
          s = () => t?.useDefaultKeybindingEvenIfNotActive ? n.keybindingService.lookupDefaultKeybindings(e) : n.keybindingService.lookupKeybindings(e);
        return sn(() => {
          const o = s().at(0)?.getLabel() ?? void 0;
          r(o);
          const a = n.keybindingService.onDidUpdateKeybindings(() => {
            const c = s().at(0)?.getLabel() ?? void 0;
            r(c);
          });
          Rn(() => {
            a.dispose();
          });
        }), i;
      };
    }
  });
function vXt() {
  return new Cf({
    modelName: Y$e
  });
}
function enp(e, t, n) {
  return e.read({
    resource: t
  }).filter(r => r.severity === ac.Error && _j_(r.startLineNumber, r.endLineNumber, n.startLineNumber, n.endLineNumber)).map(r => new xee({
    message: r.message,
    range: new GV({
      startPosition: {
        line: nm(r.startLineNumber),
        column: nm(r.startColumn)
      },
      endPosition: {
        line: nm(r.endLineNumber),
        column: nm(r.endColumn)
      }
    })
  }));
}
function Hlr(e, t, n) {
  return e <= n && n <= t;
}
function _j_(e, t, n, i) {
  return Hlr(e, t, n) || Hlr(e, t, i) || Hlr(n, i, e) || Hlr(n, i, t);
}
function O9o({
  req: e,
  options: t,
  previousStructuredTextsNewestFirst: n
}) {
  if (t?.structured === !0) try {
    if (n.length > 0) {
      const i = JSON.parse(n[0]);
      for (let r = 1; r < n.length; r++) {
        const s = JSON.parse(n[r]);
        i.root.children[0].children = [...s.root.children[0].children, {
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: ", ",
          type: "text",
          version: 1
        }, ...i.root.children[0].children];
      }
      return JSON.stringify(i);
    }
  } catch (i) {
    console.warn("Failed to parse structured text; defaulting to non-structured text", i);
  }
  if (e.case === "originalRequest") {
    let i = e.req,
      r = i.query;
    for (; i.originalRequest !== void 0;) i = i.originalRequest, r = i.query + ", " + r;
    return r;
  } else {
    let i = e.queryHistory,
      r = i.query?.query ?? "";
    for (; i.queryHistory !== void 0;) i = i.queryHistory, r = (i.query?.query ?? "") + ", " + r;
    return r;
  }
}
var Y$e,
  u8n = W({
    "utility.js"() {
      "use strict";

      I(), W_(), Su(), Qhe(), Y$e = "default";
    }
  }),
  tnp,
  bj_ = W({
    "inlineDiffSourceAdapter.js"() {
      "use strict";

      I(), Ct(), we(), Ui(), ya(), MN(), tnp = class extends Ee {
        constructor(e, t) {
          super(), this._inlineDiffService = e, this._diffDecorationVisibilityService = t, this.sourceId = "inlineDiffService", this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(this._inlineDiffService.inlineDiffs.event(() => {
            this._onDidChange.fire();
          })), this._register(this._diffDecorationVisibilityService.onDidChangeGlobal(() => {
            this._onDidChange.fire();
          })), this._register(this._inlineDiffService.onDidChangeParkedDiffs(() => {
            this._onDidChange.fire();
          }));
        }
        _getDiffs() {
          return this._inlineDiffService.inlineDiffs.nonReactive();
        }
        _getParked() {
          return this._inlineDiffService.getParkedDiffs().filter(e => this._inlineDiffService.getHandlerByDiffId(e.diffId) === void 0);
        }
        getDescriptors() {
          return [...this._getDiffs().map(e => this._toDescriptor(e)), ...this._getParked().map(e => this._parkedToDescriptor(e))];
        }
        getDescriptorsForUri(e) {
          return [...this._getDiffs().filter(t => Sl.isEqual(t.uri, e)).map(t => this._toDescriptor(t)), ...this._getParked().filter(t => Sl.isEqual(t.uri, e)).map(t => this._parkedToDescriptor(t))];
        }
        getDescriptorById(e) {
          const t = this._getDiffs().find(i => i.id === e);
          if (t) return this._toDescriptor(t);
          const n = this._getParked().find(i => i.diffId === e);
          return n ? this._parkedToDescriptor(n) : void 0;
        }
        canHandle(e) {
          return this._inlineDiffService.getHandlerByDiffId(e) !== void 0 || this._getParked().some(t => t.diffId === e);
        }
        _isParked(e) {
          return this._inlineDiffService.getHandlerByDiffId(e) === void 0 && this._inlineDiffService.getParkedDiffs().some(t => t.diffId === e);
        }
        accept(e, t) {
          return this._isParked(e) ? this._inlineDiffService.restoreParkedDiff(e).then(n => {
            n && this._inlineDiffService.acceptDiff(e, t);
          }) : (this._inlineDiffService.acceptDiff(e, t), Promise.resolve());
        }
        reject(e, t, n) {
          return this._isParked(e) ? this._inlineDiffService.restoreParkedDiff(e).then(i => {
            i && this._inlineDiffService.rejectDiff(e, t, n);
          }) : (this._inlineDiffService.rejectDiff(e, t, n), Promise.resolve());
        }
        acceptChange(e, t) {
          const n = this._changeToPosition(e, t);
          return n ? this._inlineDiffService.acceptPartialDiff(e, n) : !0;
        }
        rejectChange(e, t) {
          const n = this._changeToPosition(e, t);
          return n ? this._inlineDiffService.rejectPartialDiff(e, n) : !0;
        }
        cancel(e) {
          this._inlineDiffService.cancelDiff(e);
        }
        getBaselineTextLines(e) {
          const t = this._getDiffs().find(i => i.id === e);
          if (t) return t.originalTextLines;
          const n = this._getParked().find(i => i.diffId === e);
          return n ? [...n.originalTextLines] : void 0;
        }
        getRecentDiffDescriptors(e) {
          throw new Error("Not implemented");
        }
        _shouldHideDecorations(e) {
          return this._diffDecorationVisibilityService.shouldHideInlineDiffs();
        }
        _parkedToDescriptor(e) {
          const t = this._diffDecorationVisibilityService.shouldHideInlineDiffs();
          return {
            id: e.diffId,
            sourceId: this.sourceId,
            uri: e.uri,
            currentRange: {
              startLineNumber: 1,
              endLineNumberExclusive: e.originalTextLines.length + 1
            },
            changes: [],
            metadata: {
              generationId: e.generationUUID,
              composerId: e.composerId,
              toolCallId: e.toolCallId,
              hideDeletionViewZones: t,
              hideDecorations: t,
              source: Lte
            }
          };
        }
        _toDescriptor(e) {
          const t = e.activeLine !== void 0,
            n = this._shouldHideDecorations(e),
            i = n;
          return {
            id: e.id,
            sourceId: this.sourceId,
            uri: e.uri,
            currentRange: {
              startLineNumber: e.currentRange.startLineNumber,
              endLineNumberExclusive: e.currentRange.endLineNumberExclusive
            },
            changes: e.changes,
            originalLineTokens: e.originalLineTokens,
            streamingState: t ? {
              activeLine: e.activeLine,
              pendingRange: e.pendingRange ? {
                startLineNumber: e.pendingRange.startLineNumber,
                endLineNumberExclusive: e.pendingRange.endLineNumberExclusive
              } : void 0
            } : void 0,
            metadata: {
              generationId: e.generationUUID,
              composerId: e.composerMetadata?.composerId,
              toolCallId: e.composerMetadata?.toolCallId ?? e.toolCallId,
              hideDeletionViewZones: i,
              source: e.source,
              showNativeAcceptReject: e.showNativeAcceptReject,
              createdAt: e.createdAt,
              hideDecorations: n
            }
          };
        }
        _changeToPosition(e, t) {
          const n = this._getDiffs().find(r => r.id === e);
          if (!n) return;
          const i = n.currentRange.startLineNumber + t.addedRange.startLineNumber - 1;
          return new Yn(i, 1);
        }
      };
    }
  }),
  Wlr,
  yj_ = W({
    "diffChangeSourceRegistry.js"() {
      "use strict";

      I(), Ct(), we(), Ya(), Mn(), Mbe(), MN(), bj_(), UTe(), Wlr = class extends Ee {
        constructor(e, t) {
          super(), this._sources = new Map(), this._sourceDisposables = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.descriptorsObservable = Yp(this, this._onDidChange.event, () => this.getDescriptors());
          const n = new tnp(e, t),
            i = this.registerSource(n);
          this._register(n), this._register(i);
        }
        registerSource(e) {
          if (this._sources.has(e.sourceId)) throw new Error(`Source with id '${e.sourceId}' is already registered`);
          this._sources.set(e.sourceId, e);
          const t = e.onDidChange(() => {
            this._onDidChange.fire();
          });
          return this._sourceDisposables.set(e.sourceId, t), this._onDidChange.fire(), en(() => this.unregisterSource(e.sourceId));
        }
        unregisterSource(e) {
          const t = this._sourceDisposables.get(e);
          t && (t.dispose(), this._sourceDisposables.delete(e)), this._sources.delete(e) && this._onDidChange.fire();
        }
        getSources() {
          return Array.from(this._sources.values());
        }
        getSourceById(e) {
          return this._sources.get(e);
        }
        getDescriptors() {
          const e = [];
          for (const t of this._sources.values()) e.push(...t.getDescriptors());
          return e;
        }
        getDescriptorsForUri(e) {
          const t = [];
          for (const n of this._sources.values()) t.push(...n.getDescriptorsForUri(e));
          return t;
        }
        getDescriptorById(e) {
          for (const t of this._sources.values()) {
            const n = t.getDescriptorById(e);
            if (n) return {
              descriptor: n,
              source: t
            };
          }
        }
        getBaselineTextLines(e) {
          for (const t of this._sources.values()) if (t.canHandle(e) && t.getBaselineTextLines) return t.getBaselineTextLines(e);
        }
        getRecentDiffDescriptors(e) {
          const t = [];
          for (const n of this._sources.values()) t.push(...n.getRecentDiffDescriptors(e));
          return t;
        }
        accept(e, t) {
          const n = this._findSourceForId(e);
          return n ? n.accept(e, t) : Promise.resolve();
        }
        reject(e, t, n) {
          const i = this._findSourceForId(e);
          return i ? i.reject(e, t, n) : Promise.resolve();
        }
        acceptChange(e, t) {
          const n = this._findSourceForId(e);
          return n ? n.acceptChange(e, t) : !0;
        }
        rejectChange(e, t) {
          const n = this._findSourceForId(e);
          return n ? n.rejectChange(e, t) : !0;
        }
        cancel(e) {
          const t = this._findSourceForId(e);
          t && t.cancel(e);
        }
        notifyChange() {
          this._onDidChange.fire();
        }
        _findSourceForId(e) {
          for (const t of this._sources.values()) if (t.canHandle(e)) return t;
        }
        dispose() {
          for (const e of this._sourceDisposables.values()) e.dispose();
          this._sourceDisposables.clear(), this._sources.clear(), super.dispose();
        }
      }, Wlr = re([C(0, QD), C(1, jhe)], Wlr), un(sH, Wlr, 1);
    }
  });
function Sj_() {
  return gk(F9o);
}
var _Xt,
  Glr,
  bXt,
  nnp,
  jlr,
  d8n,
  inp,
  Vlr,
  qlr,
  yXt,
  SXt,
  F9o,
  X$e = W({
    "inlineDiffTypes.js"() {
      "use strict";

      I(), ti(), _Xt = "editor.action.inlineDiffs.acceptAll", Glr = "editor.action.inlineDiffs.acceptPartialEdit", bXt = "editor.action.inlineDiffs.rejectAll", nnp = "editor.action.inlineDiffs.rejectAllAcrossAllEditors", jlr = "editor.action.inlineDiffs.rejectPartialEdit", d8n = "editor.action.inlineDiffs.cancelEdits", inp = "editor.action.inlineDiffs.viewAllChanges", Vlr = "editor.action.inlineDiffs.nextChange", qlr = "editor.action.inlineDiffs.previousChange", yXt = "editor.action.inlineDiffs.previousDiffFile", SXt = "editor.action.inlineDiffs.nextDiffFile", F9o = pR();
    }
  }),
  zlr = W({
    "inlineDiffWidget.css"() {}
  });
function kj_(e, t) {
  return e.userRemoteValue ?? e.userLocalValue ?? e.applicationValue ?? e.defaultValue ?? t;
}
function kXt(e, t, n) {
  const i = e.inspect(t);
  return kj_(i, n);
}
async function Klr(e, t, n) {
  await e.updateValue(t, n, 2);
}
function Z$e(e, t, n, i = "default") {
  const r = () => i === "user" ? kXt(t, e, n) : t.getValue(e),
    s = Ug();
  s.set(Ylr, () => r() ?? n);
  const o = $a(s, Ylr),
    a = l => {
      s.set(Ylr, l);
    };
  return sn(() => {
    a(() => r());
    const l = t.onDidChangeConfiguration(u => {
      u.affectsConfiguration(e) && a(() => r());
    });
    Rn(() => {
      l.dispose();
    });
  }), [o, l => {
    i === "user" ? Klr(t, e, l) : t.updateValue(e, l);
  }];
}
var Ylr,
  Q$e = W({
    "aiConfigHelper.js"() {
      "use strict";

      I(), Hf(), ti(), b_(), Ylr = To(void 0);
    }
  });
function SB(e) {
  const t = typeof e == "number" ? {
      delay: e
    } : e,
    n = t?.delay,
    [i, r] = $t(void 0),
    s = xr(),
    o = tF();
  let a;
  const c = (u, h) => {
      a !== void 0 && clearTimeout(a);
      const p = () => {
          const f = s.workbenchEnvironmentService.isGlass && u.container === void 0 ? {
              ...u,
              container: s.portalElement
            } : u,
            v = o.showInstantHover(f);
          v && r(v), a = void 0;
        },
        g = h ?? n;
      g && g > 0 ? a = setTimeout(p, g) : p();
    },
    l = () => {
      a !== void 0 && clearTimeout(a), i() && (i()?.dispose(), o.hideHover()), r(void 0);
    };
  return Rn(() => {
    t?.shouldSkipCleanup?.() || l();
  }), {
    showHover: c,
    hideHover: l,
    hoverWidget: i
  };
}
var kB = W({
    "useVSHoverTooltip.js"() {
      "use strict";

      I(), ti(), BU(), ho();
    }
  }),
  eQ,
  Cae = W({
    "useComposerHoverTooltip.js"() {
      "use strict";

      I(), Rb(), kB(), eQ = (e = {}) => {
        const {
            showHover: t,
            hideHover: n
          } = SB(e.delay),
          i = e.additionalClasses ?? ["chat-hover-tooltip"];
        return {
          showHover: (s, o, a = e.position ?? Al.ABOVE, c) => {
            t({
              content: o,
              target: s.currentTarget,
              appearance: {
                showPointer: !e.noPointer,
                compact: !0
              },
              position: {
                hoverPosition: a
              },
              container: e.useContainer ? s.currentTarget : void 0,
              additionalClasses: c?.additionalClasses ?? i,
              ...c
            });
          },
          hideHover: n
        };
      };
    }
  });
function fEt(e, t) {
  const {
      showHover: n,
      hideHover: i,
      hoverWidget: r
    } = SB({
      delay: e?.delay ?? 0,
      shouldSkipCleanup: e?.shouldSkipCleanup
    }),
    s = xr(),
    o = Ug(),
    a = $a(o, B9o),
    c = v => {
      o.set(B9o, v);
    };
  let l = [];
  const u = () => {
      for (const v of l) v.dispose();
      l.length = 0;
    },
    h = (v, b, y = Al.LEFT, w, E) => {
      c(w);
      const x = document.createElement("div");
      x.style.width = "fit-content", l.push(IS(b, x, s.instantiationService));
      const A = v instanceof HTMLElement ? v : v.currentTarget;
      if (!A) return;
      const M = A.closest(".mentions-menu") ?? void 0,
        {
          additionalClasses: D,
          ...L
        } = e ?? {};
      n({
        target: A,
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0,
          ...t
        },
        content: x,
        position: {
          hoverPosition: y
        },
        container: M ?? L.container,
        persistence: {
          hideOnHover: !1,
          ...L.persistence
        },
        additionalClasses: ["composer-thinking-hover-tooltip", ...(D || [])],
        ...L
      }, E);
    },
    p = (v, b, y = Al.LEFT, w, E) => {
      c(w);
      const x = document.createElement("div");
      x.style.width = "fit-content", l.push(IS(b, x, s.instantiationService));
      const {
        additionalClasses: A,
        ...M
      } = e ?? {};
      n({
        target: v,
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0,
          ...t
        },
        content: x,
        position: {
          hoverPosition: y
        },
        container: M.container,
        persistence: {
          hideOnHover: !1,
          ...M.persistence
        },
        additionalClasses: ["composer-thinking-hover-tooltip", ...(A || [])],
        ...M
      }, E);
    },
    g = (v, b, y = Al.LEFT, w, E) => {
      c(w);
      const x = v instanceof HTMLElement ? v : v.currentTarget;
      if (!x) return;
      const A = x.closest(".mentions-menu") ?? void 0,
        {
          additionalClasses: M,
          ...D
        } = e ?? {};
      n({
        target: x,
        appearance: {
          compact: !1,
          showPointer: !0,
          skipFadeInAnimation: !0,
          ...t
        },
        content: b,
        position: {
          hoverPosition: y
        },
        container: A ?? D.container,
        persistence: {
          hideOnHover: !1,
          ...D.persistence
        },
        additionalClasses: ["composer-thinking-hover-tooltip", ...(M || [])],
        ...D
      }, E);
    },
    f = v => {
      (!v || v === a()) && (i(), c(void 0), u());
    };
  return Rn(() => {
    e?.shouldSkipCleanup?.() || u();
  }), {
    showLargeHover: g,
    hideHover: f,
    currentHoverModel: a,
    showLargeJSXHover: h,
    showLargeJSXHoverAtTarget: p,
    hoverWidget: r
  };
}
var B9o,
  wXt = W({
    "useLargeHoverTooltip.js"() {
      "use strict";

      I(), Hf(), ti(), Rb(), _0(), b_(), kB(), B9o = To(void 0);
    }
  }),
  wj_ = W({
    "iconButton.css"() {}
  });
function bv(e) {
  const {
      showHover: t,
      hideHover: n
    } = eQ({
      delay: e.nonReactiveHintTextDelay ?? 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    {
      showLargeJSXHover: i,
      hideHover: r
    } = fEt({
      delay: e.nonReactiveHintTextDelay ?? 300,
      additionalClasses: ["custom-large-hover-tooltip"],
      appearance: {
        showPointer: !1,
        compact: !0
      }
    }),
    s = He(() => e.hintText);
  let o = 0;
  return (() => {
    var a = rnp();
    return a.addEventListener("mouseleave", c => {
      e.onMouseLeave?.(c) || s() && (n(), r());
    }), a.addEventListener("mouseenter", c => {
      if (e.onMouseEnter?.(c) || Date.now() < o) return;
      const u = s();
      u && (typeof u == "string" ? t(c, u) : i(c, () => u));
    }), a.addEventListener("click", c => {
      e.disabled || e.isLoading || e.onClick?.(c);
    }), a.addEventListener("mousedown", c => {
      e.disabled || e.isLoading || (n(), r(), o = Date.now() + 500, e.onMouseDown?.(c));
    }), Fe(a, (() => {
      var c = Wr(() => !!e.cursorIcon);
      return () => c() ? _e(U9o, {
        "aria-hidden": !0,
        get name() {
          return e.cursorIcon;
        },
        get size() {
          return e.cursorIconSize ?? "lg";
        },
        get variant() {
          return e.cursorIconVariant ?? "outline";
        }
      }) : [(() => {
        var l = snp();
        return Dn(() => Ki(l, [`${Ft.asClassName(e.codicon)} ${e.iconClass?.includes("!text-[") ? "" : "!text-[16px]"} ${e.iconClass}`, e.vsCodeStyled ? "!text-[16px] !w-4 !h-4 flex items-center justify-center !text-[var(--vscode-quickInput-foreground)] !opacity-100" : ""].join(" "))), l;
      })(), Wr(() => e.children)];
    })()), Dn(c => {
      var l = ["anysphere-icon-button bg-[transparent] border-none text-[var(--cursor-text-primary)] flex w-4 items-center justify-center", e.class, e.vsCodeStyled ? "!opacity-100 shrink-0 hover:bg-[var(--vscode-toolbar-hoverBackground)] rounded-[5px] !transition-none" : ""].join(" "),
        u = !e.isLoading && e.outlined ? "true" : void 0,
        h = e.variant,
        p = e.isLoading ? "true" : void 0,
        g = e.dataMode,
        f = e.dataStopButton ? "true" : void 0,
        v = {
          ...e.style,
          width: `${e.size ?? 20}px`,
          height: `${e.size ?? 20}px`
        },
        b = e.disabled ? "true" : void 0;
      return l !== c.e && Ki(a, c.e = l), u !== c.t && Bs(a, "data-outlined", c.t = u), h !== c.a && Bs(a, "data-variant", c.a = h), p !== c.o && Bs(a, "data-loading", c.o = p), g !== c.i && Bs(a, "data-mode", c.i = g), f !== c.n && Bs(a, "data-stop-button", c.n = f), c.s = Oa(a, v, c.s), b !== c.h && Bs(a, "data-disabled", c.h = b), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0
    }), a;
  })();
}
var rnp,
  snp,
  U9o,
  bL = W({
    "iconButton.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), Ar(), v0(), Cae(), wXt(), wj_(), rnp = Et("<div>"), snp = Et("<span>"), U9o = VI(ki);
    }
  });
function $rt(e, t) {
  const [n, i] = $t(t ?? {
    width: 0,
    height: 0
  });
  return sn(() => {
    const r = e();
    if (!r) return;
    const s = ua(),
      o = new s.ResizeObserver(a => {
        for (const c of a) {
          const {
            width: l,
            height: u
          } = c.contentRect;
          i({
            width: l,
            height: u
          });
        }
      });
    o.observe(r), Rn(() => o.disconnect());
  }), n;
}
var vEt = W({
  "useMeasureWidthHeight.js"() {
    "use strict";

    I(), ti(), Jt();
  }
});
function Cj_(e, t, n, i) {
  return IS(() => _e(unp, {
    thisX: t,
    isOnEditorEnd: i
  }), e, n);
}