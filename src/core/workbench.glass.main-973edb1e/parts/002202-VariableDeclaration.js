var YYf,
  XYf,
  QYf,
  ZYf,
  JYf,
  nx = L({
    "solid.js"() {
      "use strict";

      E(), ut(), _i(), ut(), qn(), Cbe(), Ns(), Ve(), lf(), yPe(), wPe(), U4(), Cuh(), Vp(), PW(), Bf(), jli(), Ep(), Pm(), mT(), Jve(), p2(), M_(), ds(), ur(), Vi(), wg(), Kae(), _d(), hb(), By(), fs(), f1(), kt(), nu(), Xf(), ED(), DEi(), oT(), sVt(), Gs(), kc(), au(), sb(), Jsf(), Gu(), Ja(), er(), jm(), zv(), jl(), d0e(), g_(), PO(), rB(), g$(), EPe(), wr(), HD(), gss(), dk(), ME(), MO(), YEi(), lAn(), pG(), wat(), vT(), nhl(), S0l(), O_(), FPn(), Ss(), jc(), Wde(), tat(), s_(), tgs(), jlt(), j1(), hgs(), ncs(), p2i(), DV(), WPe(), rp(), sqf(), Gpe(), Nze(), Ywl(), Xwl(), n4e(), FPi(), RJ(), Jy(), NA(), SMe(), Rs(), uI(), Iie(), kie(), ble(), x2(), yR(), xw(), n9e(), zPe(), Nd(), $o(), ao(), pIt(), vgs(), CF(), bs(), gze(), FA(), id(), bd(), jPn(), Clt(), Iv(), iCl(), jp(), qf(), r7(), sh(), If(), w4e(), oN(), hle(), fL(), y_(), Yy(), Sgs(), Rw(), YT(), zd(), Bh(), Hlt(), FO(), mI(), oCl(), jB(), jRi(), xS(), Lk(), Egs(), nme(), ple(), Mle(), eXt(), jEt(), sTe(), qgs(), D$(), g1(), C$(), PJ(), cI(), JEt(), axn(), Lzt(), eTe(), Zpe(), Hl(), rPn(), hIt(), iS(), JPi(), Tie(), vTt(), tMn(), Ylt(), Fze(), t7(), C2(), AF(), sMe(), Pie(), xie(), LV(), Qlt(), aMi(), OE(), mvs(), Upl(), Kvs(), flt(), gL(), qcs(), RCf(), xv(), KIt(), kMn(), Vo(), Vo(), YYf = t => t === "quickAccessController" || t === "symbolsQuickAccessProvider" || t === "editorQuickAccessProvider" || t === "anythingQuickAccessProvider", XYf = void 0, QYf = () => XYf ??= {
        aiService: Ql,
        contextMenuService: Og,
        inlineDiffService: RO,
        diffChangeSourceRegistry: gX,
        diffDecorationVisibilityService: RCe,
        aiSettingsService: LE,
        adminSettingsService: fb,
        clipboardService: Wf,
        configurationService: fi,
        cursorAuthenticationService: ts,
        privateInferenceEnablementService: zT,
        agentHostProviderService: AV,
        cursorRulesService: SR,
        cursorIgnoreService: NE,
        appLayoutService: EG,
        agentLayoutService: E$,
        reviewChangesService: rMe,
        browserAutomationService: z4e,
        browserViewStore: QS,
        browserScreenshotService: ZPi,
        openBrowserUrlsService: wMi,
        voiceInputService: oCe,
        agentLayoutEventService: UIt,
        editorService: mr,
        editorGroupService: wa,
        dialogService: ud,
        fileDialogService: Zy,
        progressService: HS,
        fileService: Vr,
        workspacesService: sN,
        workspaceCollectionService: i0,
        instantiationService: _n,
        aiContextSessionService: UPn,
        composerService: ep,
        composerAgentService: s5,
        composerDataService: no,
        composerStorageService: tXt,
        composerTerminalService: bVe,
        composerTextModelService: iMe,
        composerEventService: Xb,
        composerCheckpointService: Slt,
        composerCheckpointStorageService: Ezt,
        composerMessageStorageService: lat,
        composerCodeBlockDiffStorageService: bTt,
        composerFileService: xG,
        composerChatService: L0,
        composerLogService: ES,
        worktreeManagerService: JB,
        composerViewsService: Uy,
        composerExtensibilityService: eMn,
        composerUtilsService: FM,
        composerCodeBlockService: Gbe,
        composerPlanService: z4,
        planStorageService: qKt,
        planEditorModeService: oMi,
        markdownEditorModeService: Xlt,
        projectService: Qbe,
        keybindingService: Nl,
        keybindingEditingService: VYt,
        languageService: Dh,
        languageFeaturesService: Dd,
        backgroundComposerDataService: RA,
        cloudAgentRepositoryService: BC,
        backgroundComposerEventService: T2n,
        cmdKService: fgs,
        workbenchEnvironmentService: cs,
        shellEnvironmentService: Tlt,
        workbenchLayoutService: Td,
        editorWorkerService: CD,
        diffProviderFactoryService: S2r,
        cmdKService2: zYt,
        cmdKStateService: aU,
        modelService: ld,
        textModelService: zh,
        openerService: oc,
        textResourceConfigurationService: ew,
        themeService: Ul,
        workspaceContextService: kr,
        workspaceMetadataService: tg,
        commandService: sr,
        workspaceEditingService: pTe,
        structuredLogService: qh,
        hostService: Ec,
        storageService: yi,
        localModeDataImportService: MEi,
        reactiveStorageService: ia,
        repositoryService: bie,
        textFileService: lv,
        codeEditorService: Xu,
        backgroundComposerService: XS,
        backgroundWorkService: WD,
        transcriptVisibilityService: aAn,
        urlService: Tbe,
        cursorCredsService: Fv,
        metricsService: Mh,
        telemetryService: Ov,
        extensionGalleryService: $D,
        extensionManagementService: hL,
        markerDecorationsService: H_n,
        markerService: q3,
        notificationService: $r,
        systemNotificationRendererService: jTt,
        cppService: p$,
        mcpService: Iw,
        mcpConfigService: G2n,
        mcpWellKnownDetectionService: qCe,
        mcpInstallationService: $xi,
        composerNotificationService: pTt,
        networkAccessNotificationService: Kwl,
        searchService: WCe,
        serverConfigService: Fy,
        labelService: Kp,
        outlineService: P0e,
        contextViewService: XN,
        terminalConfigurationService: IJ,
        statusbarService: zD,
        terminalService: uy,
        undoRedoService: N8,
        aiErrorService: ZKt,
        aiFileInfoService: PIt,
        viewsService: bb,
        viewDescriptorService: KS,
        fastContextService: fVe,
        remoteAgentService: Fh,
        hoverService: iv,
        productService: _c,
        gitContextService: ob,
        githubPRService: BPn,
        contextKeyService: Dr,
        environmentService: oy,
        diffingService: LPi,
        everythingProviderService: vX,
        tooltipService: ohe,
        cursorPredictionService: FCt,
        importPredictionService: BCt,
        lexicalReducerService: nCl,
        layoutService: WI,
        scmService: OC,
        queryBuilder: t => t.createInstance(GCe),
        symbolsQuickAccessProvider: t => t.createInstance(A4e),
        editorQuickAccessProvider: t => t.createInstance(c4e),
        anythingQuickAccessProvider: t => t.createInstance(RP),
        quickAccessController: t => t.createInstance(LEi),
        recentFilesTrackerService: Lcs,
        extensionService: nd,
        paneCompositeService: jO,
        selectedContextService: TG,
        terminalExecutionService: VIt,
        decorationsService: Zbe,
        lifecycleService: Cp,
        customEditorLabelService: KCe,
        analyticsService: Zr,
        aiCodeTrackingService: sbe,
        aiCodeEventTrackingService: WPi,
        telemService: Uae,
        prettyDialogService: r0,
        pathService: yd,
        userDataProfileService: O0,
        composerContextService: gle,
        composerDecisionsService: xYt,
        composerEffectiveAllowlistService: rVe,
        composerModesService: hk,
        usageDataService: RV,
        unifiedSkuBillingService: LG,
        usageLimitPolicyStatusService: v$,
        quickInputService: Pl,
        extensionEnablementService: mU,
        knowledgeBaseService: nVe,
        backgroundComposerCachedDetailsStorageService: kgs,
        tunnelService: e5,
        cursorCommandsService: TV,
        authenticationService: Ple,
        toolCallHumanReviewService: TX,
        modelConfigService: Om,
        experimentService: Pr,
        cloudEnvironmentTemplateService: $1,
        experimentRefreshService: AO,
        cloudMcpOAuthLoopbackService: k4e,
        effortFirstModelPickerAssignmentService: BPi,
        updateNotificationService: $Pi,
        updateService: pL,
        uiOverlayService: Y_,
        cursorHooksService: PV,
        clientNumericMetricsService: SY,
        subagentsService: YPe,
        pluginsProviderService: Gx,
        cloudAgentStorageService: pVt,
        artifactCacheService: Zqe,
        videoAnnotationService: Zls,
        cloudEnvironmentLogService: Dfs,
        asyncOperationRegistry: clt,
        accessibilitySignalService: Fx,
        canvasService: a5,
        p2pReferralStatusService: cMi
      }, ZYf = "solidjs_stack_trace_limit", JYf = "stackTraceLimitFloor";
    }
  }),
  Z4,
  ITe = L({
    "useKeyboardShortcut.js"() {
      "use strict";

      E(), _i(), Vo(), Z4 = (t, e) => {
        const n = as(),
          [i, r] = Yt(void 0),
          s = () => e?.useDefaultKeybindingEvenIfNotActive ? n.keybindingService.lookupDefaultKeybindings(t) : n.keybindingService.lookupKeybindings(t);
        return jn(() => {
          const o = s().at(0)?.getLabel() ?? void 0;
          r(o);
          const a = n.keybindingService.onDidUpdateKeybindings(() => {
            const l = s().at(0)?.getLabel() ?? void 0;
            r(l);
          });
          Zn(() => {
            a.dispose();
          });
        }), i;
      };
    }
  });
function wMn() {
  return new Ff({
    modelName: ect
  });
}
function eXf(t, e, n) {
  return t.read({
    resource: e
  }).filter(r => r.severity === Qu.Error && _S0(r.startLineNumber, r.endLineNumber, n.startLineNumber, n.endLineNumber)).map(r => new qde({
    message: r.message,
    range: new Pte({
      startPosition: {
        line: vg(r.startLineNumber),
        column: vg(r.startColumn)
      },
      endPosition: {
        line: vg(r.endLineNumber),
        column: vg(r.endColumn)
      }
    })
  }));
}
function Xvs(t, e, n) {
  return t <= n && n <= e;
}
function _S0(t, e, n, i) {
  return Xvs(t, e, n) || Xvs(t, e, i) || Xvs(n, i, t) || Xvs(n, i, e);
}
function mEl({
  req: t,
  options: e,
  previousStructuredTextsNewestFirst: n
}) {
  if (e?.structured === !0) try {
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
  if (t.case === "originalRequest") {
    let i = t.req,
      r = i.query;
    for (; i.originalRequest !== void 0;) i = i.originalRequest, r = i.query + ", " + r;
    return r;
  } else {
    let i = t.queryHistory,
      r = i.query?.query ?? "";
    for (; i.queryHistory !== void 0;) i = i.queryHistory, r = (i.query?.query ?? "") + ", " + r;
    return r;
  }
}
var ect,
  CMi = L({
    "utility.js"() {
      "use strict";

      E(), oT(), qu(), $Ce(), ect = "default";
    }
  }),
  tXf,
  bS0 = L({
    "inlineDiffSourceAdapter.js"() {
      "use strict";

      E(), qt(), Ve(), Rr(), qc(), U4(), tXf = class extends at {
        constructor(t, e) {
          super(), this._inlineDiffService = t, this._diffDecorationVisibilityService = e, this.sourceId = "inlineDiffService", this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(this._inlineDiffService.inlineDiffs.event(() => {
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
          return this._inlineDiffService.getParkedDiffs().filter(t => this._inlineDiffService.getHandlerByDiffId(t.diffId) === void 0);
        }
        getDescriptors() {
          return [...this._getDiffs().map(t => this._toDescriptor(t)), ...this._getParked().map(t => this._parkedToDescriptor(t))];
        }
        getDescriptorsForUri(t) {
          return [...this._getDiffs().filter(e => Iu.isEqual(e.uri, t)).map(e => this._toDescriptor(e)), ...this._getParked().filter(e => Iu.isEqual(e.uri, t)).map(e => this._parkedToDescriptor(e))];
        }
        getDescriptorById(t) {
          const e = this._getDiffs().find(i => i.id === t);
          if (e) return this._toDescriptor(e);
          const n = this._getParked().find(i => i.diffId === t);
          return n ? this._parkedToDescriptor(n) : void 0;
        }
        canHandle(t) {
          return this._inlineDiffService.getHandlerByDiffId(t) !== void 0 || this._getParked().some(e => e.diffId === t);
        }
        _isParked(t) {
          return this._inlineDiffService.getHandlerByDiffId(t) === void 0 && this._inlineDiffService.getParkedDiffs().some(e => e.diffId === t);
        }
        accept(t, e) {
          return this._isParked(t) ? this._inlineDiffService.restoreParkedDiff(t).then(n => {
            n && this._inlineDiffService.acceptDiff(t, e);
          }) : (this._inlineDiffService.acceptDiff(t, e), Promise.resolve());
        }
        reject(t, e, n) {
          return this._isParked(t) ? this._inlineDiffService.restoreParkedDiff(t).then(i => {
            i && this._inlineDiffService.rejectDiff(t, e, n);
          }) : (this._inlineDiffService.rejectDiff(t, e, n), Promise.resolve());
        }
        acceptChange(t, e) {
          const n = this._changeToPosition(t, e);
          return n ? this._inlineDiffService.acceptPartialDiff(t, n) : !0;
        }
        rejectChange(t, e) {
          const n = this._changeToPosition(t, e);
          return n ? this._inlineDiffService.rejectPartialDiff(t, n) : !0;
        }
        cancel(t) {
          this._inlineDiffService.cancelDiff(t);
        }
        getBaselineTextLines(t) {
          const e = this._getDiffs().find(i => i.id === t);
          if (e) return e.originalTextLines;
          const n = this._getParked().find(i => i.diffId === t);
          return n ? [...n.originalTextLines] : void 0;
        }
        getRecentDiffDescriptors(t) {
          throw new Error("Not implemented");
        }
        _shouldHideDecorations(t) {
          return this._diffDecorationVisibilityService.shouldHideInlineDiffs();
        }
        _parkedToDescriptor(t) {
          const e = this._diffDecorationVisibilityService.shouldHideInlineDiffs();
          return {
            id: t.diffId,
            sourceId: this.sourceId,
            uri: t.uri,
            currentRange: {
              startLineNumber: 1,
              endLineNumberExclusive: t.originalTextLines.length + 1
            },
            changes: [],
            metadata: {
              generationId: t.generationUUID,
              composerId: t.composerId,
              toolCallId: t.toolCallId,
              hideDeletionViewZones: e,
              hideDecorations: e,
              source: wbe
            }
          };
        }
        _toDescriptor(t) {
          const e = t.activeLine !== void 0,
            n = this._shouldHideDecorations(t),
            i = n;
          return {
            id: t.id,
            sourceId: this.sourceId,
            uri: t.uri,
            currentRange: {
              startLineNumber: t.currentRange.startLineNumber,
              endLineNumberExclusive: t.currentRange.endLineNumberExclusive
            },
            changes: t.changes,
            originalLineTokens: t.originalLineTokens,
            streamingState: e ? {
              activeLine: t.activeLine,
              pendingRange: t.pendingRange ? {
                startLineNumber: t.pendingRange.startLineNumber,
                endLineNumberExclusive: t.pendingRange.endLineNumberExclusive
              } : void 0
            } : void 0,
            metadata: {
              generationId: t.generationUUID,
              composerId: t.composerMetadata?.composerId,
              toolCallId: t.composerMetadata?.toolCallId ?? t.toolCallId,
              hideDeletionViewZones: i,
              source: t.source,
              showNativeAcceptReject: t.showNativeAcceptReject,
              createdAt: t.createdAt,
              hideDecorations: n
            }
          };
        }
        _changeToPosition(t, e) {
          const n = this._getDiffs().find(r => r.id === t);
          if (!n) return;
          const i = n.currentRange.startLineNumber + e.addedRange.startLineNumber - 1;
          return new rr(i, 1);
        }
      };
    }
  }),
  Qvs,
  yS0 = L({
    "diffChangeSourceRegistry.js"() {
      "use strict";

      E(), qt(), Ve(), Qc(), Un(), yPe(), U4(), bS0(), wPe(), Qvs = class extends at {
        constructor(t, e) {
          super(), this._sources = new Map(), this._sourceDisposables = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.descriptorsObservable = qv(this, this._onDidChange.event, () => this.getDescriptors());
          const n = new tXf(t, e),
            i = this.registerSource(n);
          this._register(n), this._register(i);
        }
        registerSource(t) {
          if (this._sources.has(t.sourceId)) throw new Error(`Source with id '${t.sourceId}' is already registered`);
          this._sources.set(t.sourceId, t);
          const e = t.onDidChange(() => {
            this._onDidChange.fire();
          });
          return this._sourceDisposables.set(t.sourceId, e), this._onDidChange.fire(), On(() => this.unregisterSource(t.sourceId));
        }
        unregisterSource(t) {
          const e = this._sourceDisposables.get(t);
          e && (e.dispose(), this._sourceDisposables.delete(t)), this._sources.delete(t) && this._onDidChange.fire();
        }
        getSources() {
          return Array.from(this._sources.values());
        }
        getSourceById(t) {
          return this._sources.get(t);
        }
        getDescriptors() {
          const t = [];
          for (const e of this._sources.values()) t.push(...e.getDescriptors());
          return t;
        }
        getDescriptorsForUri(t) {
          const e = [];
          for (const n of this._sources.values()) e.push(...n.getDescriptorsForUri(t));
          return e;
        }
        getDescriptorById(t) {
          for (const e of this._sources.values()) {
            const n = e.getDescriptorById(t);
            if (n) return {
              descriptor: n,
              source: e
            };
          }
        }
        getBaselineTextLines(t) {
          for (const e of this._sources.values()) if (e.canHandle(t) && e.getBaselineTextLines) return e.getBaselineTextLines(t);
        }
        getRecentDiffDescriptors(t) {
          const e = [];
          for (const n of this._sources.values()) e.push(...n.getRecentDiffDescriptors(t));
          return e;
        }
        accept(t, e) {
          const n = this._findSourceForId(t);
          return n ? n.accept(t, e) : Promise.resolve();
        }
        reject(t, e, n) {
          const i = this._findSourceForId(t);
          return i ? i.reject(t, e, n) : Promise.resolve();
        }
        acceptChange(t, e) {
          const n = this._findSourceForId(t);
          return n ? n.acceptChange(t, e) : !0;
        }
        rejectChange(t, e) {
          const n = this._findSourceForId(t);
          return n ? n.rejectChange(t, e) : !0;
        }
        cancel(t) {
          const e = this._findSourceForId(t);
          e && e.cancel(t);
        }
        notifyChange() {
          this._onDidChange.fire();
        }
        _findSourceForId(t) {
          for (const e of this._sources.values()) if (e.canHandle(t)) return e;
        }
        dispose() {
          for (const t of this._sourceDisposables.values()) t.dispose();
          this._sourceDisposables.clear(), this._sources.clear(), super.dispose();
        }
      }, Qvs = Ae([F(0, RO), F(1, RCe)], Qvs), Cn(gX, Qvs, 1);
    }
  });
function SS0() {
  return DT(fEl);
}
var TMi,
  Zvs,
  CMn,
  nXf,
  Jvs,
  EMi,
  iXf,
  e_s,
  t_s,
  TMn,
  EMn,
  fEl,
  YIt = L({
    "inlineDiffTypes.js"() {
      "use strict";

      E(), _i(), TMi = "editor.action.inlineDiffs.acceptAll", Zvs = "editor.action.inlineDiffs.acceptPartialEdit", CMn = "editor.action.inlineDiffs.rejectAll", nXf = "editor.action.inlineDiffs.rejectAllAcrossAllEditors", Jvs = "editor.action.inlineDiffs.rejectPartialEdit", EMi = "editor.action.inlineDiffs.cancelEdits", iXf = "editor.action.inlineDiffs.viewAllChanges", e_s = "editor.action.inlineDiffs.nextChange", t_s = "editor.action.inlineDiffs.previousChange", TMn = "editor.action.inlineDiffs.previousDiffFile", EMn = "editor.action.inlineDiffs.nextDiffFile", fEl = L3();
    }
  }),
  n_s = L({
    "inlineDiffWidget.css"() {}
  });
function kS0(t, e) {
  return t.userRemoteValue ?? t.userLocalValue ?? t.applicationValue ?? t.defaultValue ?? e;
}
function IMn(t, e, n) {
  const i = t.inspect(e);
  return kS0(i, n);
}
async function i_s(t, e, n) {
  await t.updateValue(e, n, 2);
}
function XIt(t, e, n, i = "default") {
  const r = () => i === "user" ? IMn(e, t, n) : e.getValue(t),
    s = Hp();
  s.set(r_s, () => r() ?? n);
  const o = ja(s, r_s),
    a = c => {
      s.set(r_s, c);
    };
  return jn(() => {
    a(() => r());
    const c = e.onDidChangeConfiguration(u => {
      u.affectsConfiguration(t) && a(() => r());
    });
    Zn(() => {
      c.dispose();
    });
  }), [o, c => {
    i === "user" ? i_s(e, t, c) : e.updateValue(t, c);
  }];
}
var r_s,
  QIt = L({
    "aiConfigHelper.js"() {
      "use strict";

      E(), Fm(), _i(), o_(), r_s = ys(void 0);
    }
  });
function OF(t) {
  const e = typeof t == "number" ? {
      delay: t
    } : t,
    n = e?.delay,
    [i, r] = Yt(void 0),
    s = as(),
    o = lB();
  let a;
  const l = (u, d) => {
      a !== void 0 && clearTimeout(a);
      const h = () => {
          const f = s.workbenchEnvironmentService.isGlass && u.container === void 0 ? {
              ...u,
              container: s.portalElement
            } : u,
            g = o.showInstantHover(f);
          g && r(g), a = void 0;
        },
        p = d ?? n;
      p && p > 0 ? a = setTimeout(h, p) : h();
    },
    c = () => {
      a !== void 0 && clearTimeout(a), i() && (i()?.dispose(), o.hideHover()), r(void 0);
    };
  return Zn(() => {
    e?.shouldSkipCleanup?.() || c();
  }), {
    showHover: l,
    hideHover: c,
    hoverWidget: i
  };
}
var FF = L({
    "useVSHoverTooltip.js"() {
      "use strict";

      E(), _i(), RW(), Vo();
    }
  }),
  Nle,
  rye = L({
    "useComposerHoverTooltip.js"() {
      "use strict";

      E(), x0(), FF(), Nle = (t = {}) => {
        const {
            showHover: e,
            hideHover: n
          } = OF(t.delay),
          i = t.additionalClasses ?? ["chat-hover-tooltip"];
        return {
          showHover: (s, o, a = t.position ?? $u.ABOVE, l) => {
            e({
              content: o,
              target: s.currentTarget,
              appearance: {
                showPointer: !t.noPointer,
                compact: !0
              },
              position: {
                hoverPosition: a
              },
              container: t.useContainer ? s.currentTarget : void 0,
              additionalClasses: l?.additionalClasses ?? i,
              ...l
            });
          },
          hideHover: n
        };
      };
    }
  });
function tct(t, e) {
  const {
      showHover: n,
      hideHover: i,
      hoverWidget: r
    } = OF({
      delay: t?.delay ?? 0,
      shouldSkipCleanup: t?.shouldSkipCleanup
    }),
    s = as(),
    o = Hp(),
    a = ja(o, gEl),
    l = g => {
      o.set(gEl, g);
    };
  let c = [];
  const u = () => {
      for (const g of c) g.dispose();
      c.length = 0;
    },
    d = (g, _, b = $u.LEFT, y, S) => {
      l(y);
      const k = document.createElement("div");
      k.style.width = "fit-content", c.push(mC(_, k, s.instantiationService));
      const w = g instanceof HTMLElement ? g : g.currentTarget;
      if (!w) return;
      const T = w.closest(".mentions-menu") ?? void 0,
        {
          additionalClasses: I,
          ...A
        } = t ?? {};
      n({
        target: w,
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0,
          ...e
        },
        content: k,
        position: {
          hoverPosition: b
        },
        container: T ?? A.container,
        persistence: {
          hideOnHover: !1,
          ...A.persistence
        },
        additionalClasses: ["composer-thinking-hover-tooltip", ...(I || [])],
        ...A
      }, S);
    },
    h = (g, _, b = $u.LEFT, y, S) => {
      l(y);
      const k = document.createElement("div");
      k.style.width = "fit-content", c.push(mC(_, k, s.instantiationService));
      const {
        additionalClasses: w,
        ...T
      } = t ?? {};
      n({
        target: g,
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0,
          ...e
        },
        content: k,
        position: {
          hoverPosition: b
        },
        container: T.container,
        persistence: {
          hideOnHover: !1,
          ...T.persistence
        },
        additionalClasses: ["composer-thinking-hover-tooltip", ...(w || [])],
        ...T
      }, S);
    },
    p = (g, _, b = $u.LEFT, y, S) => {
      l(y);
      const k = g instanceof HTMLElement ? g : g.currentTarget;
      if (!k) return;
      const w = k.closest(".mentions-menu") ?? void 0,
        {
          additionalClasses: T,
          ...I
        } = t ?? {};
      n({
        target: k,
        appearance: {
          compact: !1,
          showPointer: !0,
          skipFadeInAnimation: !0,
          ...e
        },
        content: _,
        position: {
          hoverPosition: b
        },
        container: w ?? I.container,
        persistence: {
          hideOnHover: !1,
          ...I.persistence
        },
        additionalClasses: ["composer-thinking-hover-tooltip", ...(T || [])],
        ...I
      }, S);
    },
    f = g => {
      (!g || g === a()) && (i(), l(void 0), u());
    };
  return Zn(() => {
    t?.shouldSkipCleanup?.() || u();
  }), {
    showLargeHover: p,
    hideHover: f,
    currentHoverModel: a,
    showLargeJSXHover: d,
    showLargeJSXHoverAtTarget: h,
    hoverWidget: r
  };
}
var gEl,
  ZIt = L({
    "useLargeHoverTooltip.js"() {
      "use strict";

      E(), Fm(), _i(), x0(), nx(), o_(), FF(), gEl = ys(void 0);
    }
  }),
  wS0 = L({
    "iconButton.css"() {}
  });
function Z_(t) {
  const {
      showHover: e,
      hideHover: n
    } = Nle({
      delay: t.nonReactiveHintTextDelay ?? 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    {
      showLargeJSXHover: i,
      hideHover: r
    } = tct({
      delay: t.nonReactiveHintTextDelay ?? 300,
      additionalClasses: ["custom-large-hover-tooltip"],
      appearance: {
        showPointer: !1,
        compact: !0
      }
    }),
    s = vt(() => t.hintText);
  let o = 0;
  return (() => {
    var a = rXf();
    return a.addEventListener("mouseleave", l => {
      t.onMouseLeave?.(l) || s() && (n(), r());
    }), a.addEventListener("mouseenter", l => {
      if (t.onMouseEnter?.(l) || Date.now() < o) return;
      const u = s();
      u && (typeof u == "string" ? e(l, u) : i(l, () => u));
    }), a.addEventListener("click", l => {
      t.disabled || t.isLoading || t.onClick?.(l);
    }), a.addEventListener("mousedown", l => {
      t.disabled || t.isLoading || (n(), r(), o = Date.now() + 500, t.onMouseDown?.(l));
    }), je(a, (() => {
      var l = Kr(() => !!t.cursorIcon);
      return () => l() ? Ie(vEl, {
        "aria-hidden": !0,
        get name() {
          return t.cursorIcon;
        },
        get size() {
          return t.cursorIconSize ?? "lg";
        },
        get variant() {
          return t.cursorIconVariant ?? "outline";
        }
      }) : [(() => {
        var c = sXf();
        return Wn(() => Lr(c, [`${ni.asClassName(t.codicon)} ${t.iconClass?.includes("!text-[") ? "" : "!text-[16px]"} ${t.iconClass}`, t.vsCodeStyled ? "!text-[16px] !w-4 !h-4 flex items-center justify-center !text-[var(--vscode-quickInput-foreground)] !opacity-100" : ""].join(" "))), c;
      })(), Kr(() => t.children)];
    })()), Wn(l => {
      var c = ["anysphere-icon-button bg-[transparent] border-none text-[var(--cursor-text-primary)] flex w-4 items-center justify-center", t.class, t.vsCodeStyled ? "!opacity-100 shrink-0 hover:bg-[var(--vscode-toolbar-hoverBackground)] rounded-[5px] !transition-none" : ""].join(" "),
        u = !t.isLoading && t.outlined ? "true" : void 0,
        d = t.variant,
        h = t.isLoading ? "true" : void 0,
        p = t.dataMode,
        f = t.dataStopButton ? "true" : void 0,
        g = {
          ...t.style,
          width: `${t.size ?? 20}px`,
          height: `${t.size ?? 20}px`
        },
        _ = t.disabled ? "true" : void 0;
      return c !== l.e && Lr(a, l.e = c), u !== l.t && So(a, "data-outlined", l.t = u), d !== l.a && So(a, "data-variant", l.a = d), h !== l.o && So(a, "data-loading", l.o = h), p !== l.i && So(a, "data-mode", l.i = p), f !== l.n && So(a, "data-stop-button", l.n = f), l.s = Ka(a, g, l.s), _ !== l.h && So(a, "data-disabled", l.h = _), l;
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
var rXf,
  sXf,
  vEl,
  BF = L({
    "iconButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), na(), Pw(), rye(), ZIt(), wS0(), rXf = Ct("<div>"), sXf = Ct("<span>"), vEl = tx($t);
    }
  });
function JIt(t, e) {
  const [n, i] = Yt(e ?? {
    width: 0,
    height: 0
  });
  return jn(() => {
    const r = t();
    if (!r) return;
    const s = al(),
      o = new s.ResizeObserver(a => {
        for (const l of a) {
          const {
            width: c,
            height: u
          } = l.contentRect;
          i({
            width: c,
            height: u
          });
        }
      });
    o.observe(r), Zn(() => o.disconnect());
  }), n;
}
var hXt = L({
  "useMeasureWidthHeight.js"() {
    "use strict";

    E(), _i(), qn();
  }
});
function CS0(t, e, n, i) {
  return mC(() => Ie(uXf, {
    thisX: e,
    isOnEditorEnd: i
  }), t, n);
}