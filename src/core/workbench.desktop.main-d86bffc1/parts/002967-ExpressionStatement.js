DXn.ID = "workbench.contrib.replWorkingCopyEditorHandler", DXn = re([C(0, wt), C(1, ome), C(2, Ua), C(3, P_)], DXn), ls(DXn.ID, DXn, ds.BlockRestore), ls(MXn.ID, MXn, ds.BlockRestore), TB.register(new Rak()), TB.register(new Dak()), Ye(class extends vt {
  constructor() {
    super({
      id: "repl.focusLastItemExecuted",
      title: De(9113, "Focus Most Recent REPL Execution"),
      category: "REPL",
      menu: {
        id: Le.CommandPalette,
        when: FRt
      },
      keybinding: [{
        primary: Js(Me.Alt | ve.End, Me.Alt | ve.End),
        weight: v7,
        when: he.or(eK, R9.negate())
      }],
      precondition: FRt
    });
  }
  async run(e, t) {
    const n = e.get(hn),
      i = n.activeEditorPane?.getControl(),
      r = e.get(Tn);
    let s;
    if (i && _ce(i)) s = i.notebookEditor;else {
      const a = FRt.getValue(r),
        c = a ? Ae.parse(a) : void 0;
      if (!c) return;
      const l = n.findEditors(c)[0];
      if (l) {
        const h = (await n.openEditor(l.editor, l.groupId))?.getControl();
        h && _ce(h) && (s = h.notebookEditor);
      }
    }
    const o = s?.getViewModel();
    if (s && o) {
      const a = o.length - 1;
      if (a >= 0) {
        const c = o.viewCells[a];
        s.focusNotebookCell(c, "container");
      }
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "repl.input.focus",
      title: De(9114, "Focus Input Editor"),
      category: "REPL",
      menu: {
        id: Le.CommandPalette,
        when: FRt
      },
      keybinding: [{
        when: he.and(eK, dv),
        weight: v7,
        primary: Me.CtrlCmd | ve.DownArrow
      }, {
        when: he.and(FRt),
        weight: 205,
        primary: Js(Me.Alt | ve.Home, Me.Alt | ve.Home)
      }]
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = t.activeEditorPane?.getControl(),
      i = e.get(Tn);
    if (n && _ce(n) && n.notebookEditor) t.activeEditorPane?.focus();else {
      const r = FRt.getValue(i),
        s = r ? Ae.parse(r) : void 0;
      if (!s) return;
      const o = t.findEditors(s)[0];
      o && (await t.openEditor({
        resource: s,
        options: {
          preserveFocus: !1
        }
      }, o.groupId));
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "repl.execute",
      title: De(9115, "Execute REPL input"),
      category: "REPL",
      keybinding: [{
        when: he.and(eK, he.equals("activeEditor", "workbench.editor.repl"), R9.negate()),
        primary: Me.CtrlCmd | ve.Enter,
        weight: v7
      }, {
        when: he.and(eK, he.equals("activeEditor", "workbench.editor.repl"), he.equals("config.interactiveWindow.executeWithShiftEnter", !0), R9.negate()),
        primary: Me.Shift | ve.Enter,
        weight: v7
      }, {
        when: he.and(eK, he.equals("activeEditor", "workbench.editor.repl"), he.equals("config.interactiveWindow.executeWithShiftEnter", !1), R9.negate()),
        primary: ve.Enter,
        weight: v7
      }],
      menu: [{
        id: Le.ReplInputExecute
      }],
      icon: Lnn,
      f1: !1,
      metadata: {
        description: "Execute the Contents of the Input Box",
        args: [{
          name: "resource",
          description: "Interactive resource Uri",
          isOptional: !0
        }]
      }
    });
  }
  async run(e, t) {
    const n = e.get(hn),
      i = e.get(wL),
      r = e.get(mot),
      s = e.get(LH);
    let o;
    if (t) {
      const a = Ae.revive(t),
        c = n.findEditors(a);
      for (const l of c) if (l.editor.typeId === WQ.ID) {
        o = (await n.openEditor(l.editor, l.groupId))?.getControl();
        break;
      }
    } else o = n.activeEditorPane?.getControl();
    _ce(o) && Nak(i, r, s, o);
  }
});
async function Nak(e, t, n, i) {
  if (i && i.notebookEditor && i.activeCodeEditor) {
    const r = i.notebookEditor.textModel,
      s = i.activeCodeEditor.getModel(),
      a = i.notebookEditor.activeKernel?.supportedLanguages[0] ?? ky;
    if (r && s) {
      const c = r.length - 1,
        l = s.getValue();
      if (S5(l)) return;
      t.replaceLast(r.uri, l), t.addToHistory(r.uri, ""), s.setValue(""), r.cells[c].resetTextBuffer(s.getTextBuffer());
      const u = i.notebookEditor.notebookOptions.getDisplayOptions().interactiveWindowCollapseCodeCells === "fromEditor" ? {
        inputCollapsed: !1,
        outputCollapsed: !1
      } : void 0;
      await e.apply([new Ype(r.uri, {
        editType: 1,
        index: c,
        count: 0,
        cells: [{
          cellKind: eu.Code,
          mime: void 0,
          language: a,
          source: l,
          outputs: [],
          metadata: {},
          collapseState: u
        }]
      })]);
      const h = {
        start: c,
        end: c + 1
      };
      i.notebookEditor.revealCellRangeInView(h), await i.notebookEditor.executeNotebookCells(i.notebookEditor.getCellsInRange({
        start: c,
        end: c + 1
      }));
      const p = n.getNotebookEditor(i.notebookEditor.getId());
      p && (p.setSelections([h]), p.setFocus(h));
    }
  }
}
TB.register(new xak()), rs.registerCommandAndKeybindingRule({
  id: "list.find.replInputFocus",
  weight: 201,
  when: he.equals("view", zR),
  primary: Me.CtrlCmd | Me.Alt | ve.KeyF,
  secondary: [ve.F3],
  handler: e => {
    RXn(e.get(Oc))?.openFind();
  }
}), I(), Cc(), ut(), ni(), wi(), _h(), dn(), Wi(), wm(), Mn(), lo(), bp(), pr(), ms(), bd(), I(), Jt(), OE(), tg(), NE(), zo(), HT(), qC(), Lr(), Si(), kg(), Hr(), zC(), we(), Ya(), Ar(), Qt(), Dv(), kd(), ya(), rr(), Ab(), ut(), Uu(), ni(), wi(), Sn(), dn(), ka(), nt(), ao(), Xn(), b$(), tc(), Id(), UA(), I(), Ya(), ut(), pr(), Ux();
var Oak = {
  id: "testing",
  order: 21,
  title: k(11183, null),
  type: "object",
  properties: {
    "testing.automaticallyOpenPeekView": {
      description: k(11184, null),
      enum: ["failureAnywhere", "failureInVisibleDocument", "never"],
      default: "never",
      enumDescriptions: [k(11185, null), k(11186, null), k(11187, null)]
    },
    "testing.showAllMessages": {
      description: k(11188, null),
      type: "boolean",
      default: !1
    },
    "testing.automaticallyOpenPeekViewDuringAutoRun": {
      description: k(11189, null),
      type: "boolean",
      default: !1
    },
    "testing.countBadge": {
      description: k(11190, null),
      enum: ["failed", "off", "passed", "skipped"],
      enumDescriptions: [k(11191, null), k(11192, null), k(11193, null), k(11194, null)],
      default: "failed"
    },
    "testing.followRunningTest": {
      description: k(11195, null),
      type: "boolean",
      default: !1
    },
    "testing.defaultGutterClickAction": {
      description: k(11196, null),
      enum: ["run", "debug", "runWithCoverage", "contextMenu"],
      enumDescriptions: [k(11197, null), k(11198, null), k(11199, null), k(11200, null)],
      default: "run"
    },
    "testing.gutterEnabled": {
      description: k(11201, null),
      type: "boolean",
      default: !0
    },
    "testing.saveBeforeTest": {
      description: k(11202, null),
      type: "boolean",
      default: !0
    },
    "testing.automaticallyOpenTestResults": {
      enum: ["neverOpen", "openOnTestStart", "openOnTestFailure", "openExplorerOnTestStart"],
      enumDescriptions: [k(11203, null), k(11204, null), k(11205, null), k(11206, null)],
      default: "openOnTestStart",
      description: k(11207, null)
    },
    "testing.alwaysRevealTestOnStateChange": {
      markdownDescription: k(11208, null, "`#testing.followRunningTest#`"),
      type: "boolean",
      default: !1
    },
    "testing.showCoverageInExplorer": {
      description: k(11209, null),
      type: "boolean",
      default: !0
    },
    "testing.displayedCoveragePercent": {
      markdownDescription: k(11210, null),
      default: "totalCoverage",
      enum: ["totalCoverage", "statement", "minimum"],
      enumDescriptions: [k(11211, null), k(11212, null), k(11213, null)]
    },
    "testing.coverageBarThresholds": {
      markdownDescription: k(11214, null),
      default: {
        red: 0,
        yellow: 60,
        green: 90
      },
      properties: {
        red: {
          type: "number",
          minimum: 0,
          maximum: 100,
          default: 0
        },
        yellow: {
          type: "number",
          minimum: 0,
          maximum: 100,
          default: 60
        },
        green: {
          type: "number",
          minimum: 0,
          maximum: 100,
          default: 90
        }
      }
    },
    "testing.coverageToolbarEnabled": {
      description: k(11215, null),
      type: "boolean",
      default: !1
    }
  }
};
yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "testing.openTesting",
  migrateFn: e => [["testing.automaticallyOpenTestResults", {
    value: e
  }]]
}, {
  key: "testing.automaticallyOpenResults",
  migrateFn: e => [["testing.automaticallyOpenTestResults", {
    value: e
  }]]
}]);
var b7 = (e, t) => e.getValue(t),
  Fak = (e, t) => Yp(e.onDidChangeConfiguration, () => b7(e, t));
I(), Lr(), Ag(), we(), Ya(), Sn(), dn(), nt(), b$(), Op();
var eke = vn("testCoverageService"),
  d0a = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.viewsService = i, this.lastOpenCts = this._register(new on()), this.selected = Qo("testCoverage", void 0), this.filterToTest = Qo("filterToTest", void 0), this.showInline = Qo("inlineCoverage", !1);
      const r = JW("testing.coverageToolbarEnabled", !0, n);
      this._register(_$(yl.coverageToolbarEnabled, e, s => r.read(s))), this._register(_$(yl.inlineCoverageEnabled, e, s => this.showInline.read(s))), this._register(_$(yl.isTestCoverageOpen, e, s => !!this.selected.read(s))), this._register(_$(yl.hasPerTestCoverage, e, s => !ba.isEmpty(this.selected.read(s)?.allPerTestIDs()))), this._register(_$(yl.isCoverageFilteredToTest, e, s => !!this.filterToTest.read(s))), this._register(t.onResultsChanged(s => {
        if ("completed" in s) {
          const o = s.completed.tasks.find(a => a.coverage.get());
          o ? this.openCoverage(o, !1) : this.closeCoverage();
        } else if ("removed" in s && this.selected.get()) {
          const o = this.selected.get()?.fromTaskId;
          s.removed.some(a => a.tasks.some(c => c.id === o)) && this.closeCoverage();
        }
      }));
    }
    async openCoverage(e, t = !0) {
      this.lastOpenCts.value?.cancel();
      const n = this.lastOpenCts.value = new So(),
        i = e.coverage.get();
      i && (Gh(r => {
        this.filterToTest.set(void 0, r), this.selected.set(i, r);
      }), t && !n.token.isCancellationRequested && this.viewsService.openView("workbench.view.testCoverage", !0));
    }
    closeCoverage() {
      this.selected.set(void 0, void 0);
    }
  };
d0a = re([C(0, Tn), C(1, XF), C(2, qt), C(3, Oc)], d0a), I(), qC(), mA(), ut(), oc(), HP();
var bFe = e => H_(e.total === 0 ? 1 : e.covered / e.total, 0, 1),
  $Am = [{
    color: `var(${zgt(tBt)})`,
    key: "red"
  }, {
    color: `var(${zgt(SGc)})`,
    key: "yellow"
  }, {
    color: `var(${zgt(wMe)})`,
    key: "green"
  }],
  Bak = (e, t) => {
    let n = $Am[0].color,
      i = e;
    for (const {
      key: r,
      color: s
    } of $Am) {
      const o = t[r] / 100;
      o && e >= o && e - o < i && (n = s, i = e - o);
    }
    return n;
  },
  Uak = 1e-7,
  PXn = (e, t = 2) => {
    const n = (e * 100).toFixed(t);
    return e < 1 - Uak && n === "100" ? `${100 - 10 ** -t}%` : `${n}%`;
  },
  $ak = (e, t) => {
    switch (t) {
      case "statement":
        return bFe(e.statement);
      case "minimum":
        {
          let n = bFe(e.statement);
          return e.branch && (n = Math.min(n, bFe(e.branch))), e.declaration && (n = Math.min(n, bFe(e.declaration))), n;
        }
      case "totalCoverage":
        return lna(e.statement, e.branch, e.declaration);
      default:
        eN(t);
    }
  };
function HAm(e, t, n) {
  const i = [];
  for (const r of t.idsFromRoot()) {
    const s = e.getTestById(r.toString());
    if (!s) break;
    i.push(s.label);
  }
  return i.slice(n).join(" \u203A ");
}
var uMt;
(e => {
  e.showingFilterFor = t => k(10934, null, t), e.clickToChangeFiltering = k(10935, null), e.percentCoverage = (t, n) => k(10936, null, PXn(t, n)), e.allTests = k(10937, null), e.pickShowCoverage = k(10938, null);
})(uMt || (uMt = {})), I(), Si(), ut(), hh(), us(), Ar(), I(), ut(), oc(), us();
var WAm = Nt("testing.iconFailed", {
    dark: "#f14c4c",
    light: "#f14c4c",
    hcDark: "#f14c4c",
    hcLight: "#B5200D"
  }, k(11151, null)),
  GAm = Nt("testing.iconErrored", {
    dark: "#f14c4c",
    light: "#f14c4c",
    hcDark: "#f14c4c",
    hcLight: "#B5200D"
  }, k(11152, null)),
  h0a = Nt("testing.iconPassed", {
    dark: "#73c991",
    light: "#73c991",
    hcDark: "#73c991",
    hcLight: "#007100"
  }, k(11153, null)),
  Hak = Nt("testing.runAction", h0a, k(11154, null)),
  jAm = Nt("testing.iconQueued", "#cca700", k(11155, null)),
  VAm = Nt("testing.iconUnset", "#848484", k(11156, null)),
  qAm = Nt("testing.iconSkipped", "#848484", k(11157, null)),
  Wak = Nt("testing.peekBorder", {
    dark: sse,
    light: sse,
    hcDark: hc,
    hcLight: hc
  }, k(11158, null)),
  Gak = Nt("testing.messagePeekBorder", {
    dark: AU,
    light: AU,
    hcDark: hc,
    hcLight: hc
  }, k(11159, null)),
  jak = Nt("testing.peekHeaderBackground", {
    dark: pa(sse, .1),
    light: pa(sse, .1),
    hcDark: null,
    hcLight: null
  }, k(11160, null)),
  Vak = Nt("testing.messagePeekHeaderBackground", {
    dark: pa(AU, .1),
    light: pa(AU, .1),
    hcDark: null,
    hcLight: null
  }, k(11161, null)),
  p0a = Nt("testing.coveredBackground", {
    dark: fue,
    light: fue,
    hcDark: null,
    hcLight: null
  }, k(11162, null)),
  qak = Nt("testing.coveredBorder", {
    dark: pa(p0a, .75),
    light: pa(p0a, .75),
    hcDark: hc,
    hcLight: hc
  }, k(11163, null)),
  AAC = Nt("testing.coveredGutterBackground", {
    dark: pa(fue, .6),
    light: pa(fue, .6),
    hcDark: wMe,
    hcLight: wMe
  }, k(11164, null)),
  RAC = Nt("testing.uncoveredBranchBackground", {
    dark: z3t(pa(kY, 2), Fh),
    light: z3t(pa(kY, 2), Fh),
    hcDark: null,
    hcLight: null
  }, k(11165, null)),
  WEr = Nt("testing.uncoveredBackground", {
    dark: kY,
    light: kY,
    hcDark: null,
    hcLight: null
  }, k(11166, null)),
  zak = Nt("testing.uncoveredBorder", {
    dark: pa(WEr, .75),
    light: pa(WEr, .75),
    hcDark: hc,
    hcLight: hc
  }, k(11167, null)),
  MAC = Nt("testing.uncoveredGutterBackground", {
    dark: pa(kY, 1.5),
    light: pa(kY, 1.5),
    hcDark: tBt,
    hcLight: tBt
  }, k(11168, null)),
  DAC = Nt("testing.coverCountBadgeBackground", rse, k(11169, null)),
  PAC = Nt("testing.coverCountBadgeForeground", kMe, k(11170, null)),
  zAm = Nt("testing.message.error.badgeBackground", WWc, k(11171, null));
Nt("testing.message.error.badgeBorder", zAm, k(11172, null)), Nt("testing.message.error.badgeForeground", HWc, k(11173, null)), Nt("testing.message.error.lineBackground", null, k(11174, null)), Nt("testing.message.info.decorationForeground", pa(l1, .5), k(11175, null)), Nt("testing.message.info.lineBackground", null, k(11176, null));
var Kak = {
    6: GAm,
    4: WAm,
    3: h0a,
    1: jAm,
    0: VAm,
    5: qAm
  },
  Yak = Nt("testing.iconErrored.retired", pa(GAm, .7), k(11177, null)),
  Xak = Nt("testing.iconFailed.retired", pa(WAm, .7), k(11178, null)),
  Zak = Nt("testing.iconPassed.retired", pa(h0a, .7), k(11179, null)),
  Qak = Nt("testing.iconQueued.retired", pa(jAm, .7), k(11180, null)),
  Jak = Nt("testing.iconUnset.retired", pa(VAm, .7), k(11181, null)),
  eck = Nt("testing.iconSkipped.retired", pa(qAm, .7), k(11182, null)),
  tck = {
    6: Yak,
    4: Xak,
    3: Zak,
    1: Qak,
    0: Jak,
    5: eck
  };
yx((e, t) => {
  const n = e.getColor(Fh);
  if (t.addRule(`
	.coverage-deco-inline.coverage-deco-hit.coverage-deco-hovered {
		background: ${e.getColor(p0a)?.transparent(1.3)};
		outline-color: ${e.getColor(qak)?.transparent(2)};
	}
	.coverage-deco-inline.coverage-deco-miss.coverage-deco-hovered {
		background: ${e.getColor(WEr)?.transparent(1.3)};
		outline-color: ${e.getColor(zak)?.transparent(2)};
	}
		`), n) {
    const i = e.getColor(WEr)?.transparent(2).makeOpaque(n),
      r = e.getColor(zAm)?.makeOpaque(n);
    t.addRule(`
			.coverage-deco-branch-miss-indicator::before {
				border-color: ${i?.transparent(1.3)};
				background-color: ${i};
			}
			.monaco-workbench .test-error-content-widget .inner{
				background: ${r};
			}
			.monaco-workbench .test-error-content-widget .inner .arrow svg {
				fill: ${r};
			}
		`);
  }
});
var GEr = Fi("test-view-icon", Oe.beaker, k(10939, null)),
  KAm = Fi("test-results-icon", Oe.checklist, k(10940, null)),
  dMt = Fi("testing-run-icon", Oe.run, k(10941, null)),
  m0a = Fi("testing-rerun-icon", Oe.debugRerun, k(10942, null)),
  Pin = Fi("testing-run-all-icon", Oe.runAll, k(10943, null)),
  jEr = Fi("testing-debug-all-icon", Oe.debugAltSmall, k(10944, null)),
  gxe = Fi("testing-debug-icon", Oe.debugAltSmall, k(10945, null)),
  YAm = Fi("testing-coverage-icon", Oe.runCoverage, k(10946, null)),
  nck = Fi("testing-coverage-all-icon", Oe.runAllCoverage, k(10947, null)),
  XAm = Fi("testing-cancel-icon", Oe.debugStop, k(10948, null)),
  g0a = Fi("testing-filter", Oe.filter, k(10949, null)),
  ick = Fi("testing-hidden", Oe.eyeClosed, k(10950, null)),
  LAC = Fi("testing-show-as-list-icon", Oe.listTree, k(10951, null)),
  NAC = Fi("testing-show-as-list-icon", Oe.listFlat, k(10952, null)),
  f0a = Fi("testing-update-profiles", Oe.gear, k(10953, null)),
  rck = Fi("testing-refresh-tests", Oe.refresh, k(10954, null)),
  v0a = Fi("testing-turn-continuous-run-on", Oe.eye, k(10955, null)),
  ZAm = Fi("testing-turn-continuous-run-off", Oe.eyeClosed, k(10956, null)),
  _0a = Fi("testing-continuous-is-on", Oe.eye, k(10957, null)),
  sck = Fi("testing-cancel-refresh-tests", Oe.stop, k(10958, null)),
  b0a = Fi("testing-coverage", Oe.coverage, k(10959, null)),
  ock = Fi("testing-was-covered", Oe.check, k(10960, null)),
  ack = Fi("testing-missing-branch", Oe.question, k(10961, null)),
  tje = new Map([[6, Fi("testing-error-icon", Oe.issues, k(10962, null))], [4, Fi("testing-failed-icon", Oe.error, k(10963, null))], [3, Fi("testing-passed-icon", Oe.pass, k(10964, null))], [1, Fi("testing-queued-icon", Oe.history, k(10965, null))], [2, B5t], [5, Fi("testing-skipped-icon", Oe.debugStepOver, k(10966, null))], [0, Fi("testing-unset-icon", Oe.circleOutline, k(10967, null))]]);
yx((e, t) => {
  for (const [n, i] of tje.entries()) {
    const r = Kak[n],
      s = tck[n];
    r && (t.addRule(`.monaco-workbench ${Ft.asCSSSelector(i)} {
			color: ${e.getColor(r)} !important;
		}`), s && t.addRule(`
			.test-explorer .computed-state.retired${Ft.asCSSSelector(i)},
			.testing-run-glyph.retired${Ft.asCSSSelector(i)}{
				color: ${e.getColor(s)} !important;
			}
		`));
  }
  t.addRule(`
		.monaco-editor .glyph-margin-widgets ${Ft.asCSSSelector(dMt)},
		.monaco-editor .glyph-margin-widgets ${Ft.asCSSSelector(Pin)},
		.monaco-editor .glyph-margin-widgets ${Ft.asCSSSelector(gxe)},
		.monaco-editor .glyph-margin-widgets ${Ft.asCSSSelector(jEr)} {
			color: ${e.getColor(Hak)};
		}
	`);
}), I(), Jt(), Ff(), kg(), zC(), we(), Ya(), Ir(), ut(), Sn(), yu(), pr();
var Lin = class extends Ee {
  constructor(e, t, n) {
    super(), this.options = e, this.configurationService = t, this.hoverService = n, this.el = new zf(() => {
      if (this.options.compact) {
        const i = _u(".test-coverage-bars.compact", [_u(".tpc@overall"), _u(".bar@tpcBar")]);
        return this.attachHover(i.tpcBar, lck), i;
      } else {
        const i = _u(".test-coverage-bars", [_u(".tpc@overall"), _u(".bar@statement"), _u(".bar@function"), _u(".bar@branch")]);
        return this.attachHover(i.statement, QAm), this.attachHover(i.function, JAm), this.attachHover(i.branch, eRm), i;
      }
    }), this.visibleStore = this._register(new We()), this.customHovers = [];
  }
  get visible() {
    return !!this._coverage;
  }
  attachHover(e, t) {
    this._register(this.hoverService.setupManagedHover(dh("element"), e, () => this._coverage && t(this._coverage)));
  }
  setCoverageInfo(e) {
    const t = this.visibleStore;
    if (!e) {
      this._coverage && (this._coverage = void 0, this.customHovers.forEach(n => n.hide()), t.clear());
      return;
    }
    if (!this._coverage) {
      const n = this.el.value.root;
      t.add(en(() => n.remove())), this.options.container.appendChild(n), t.add(this.configurationService.onDidChangeConfiguration(i => {
        this._coverage && (i.affectsConfiguration("testing.displayedCoveragePercent") || i.affectsConfiguration("testing.coverageBarThresholds")) && this.doRender(this._coverage);
      }));
    }
    this._coverage = e, this.doRender(e);
  }
  doRender(e) {
    const t = this.el.value,
      n = this.options.compact ? 0 : 2,
      i = b7(this.configurationService, "testing.coverageBarThresholds"),
      r = $ak(e, b7(this.configurationService, "testing.displayedCoveragePercent"));
    this.options.overall !== !1 ? t.overall.textContent = PXn(r, n) : t.overall.style.display = "none", "tpcBar" in t ? VEr(t.tpcBar, r, !1, i) : (VEr(t.statement, bFe(e.statement), e.statement.total === 0, i), VEr(t.function, e.declaration && bFe(e.declaration), e.declaration?.total === 0, i), VEr(t.branch, e.branch && bFe(e.branch), e.branch?.total === 0, i));
  }
};
Lin = re([C(1, qt), C(2, _a)], Lin);
var cck = 16,
  VEr = (e, t, n, i) => {
    if (t === void 0) {
      e.style.display = "none";
      return;
    }
    if (e.style.display = "block", e.style.width = `${cck}px`, e.style.setProperty("--test-bar-width", `${Math.floor(t * 16)}px`), n) {
      e.style.color = "currentColor", e.style.opacity = "0.5";
      return;
    }
    e.style.color = Bak(t, i), e.style.opacity = "1";
  },
  Nin = new Intl.NumberFormat(),
  QAm = e => k(10968, null, Nin.format(e.statement.covered), Nin.format(e.statement.total), PXn(bFe(e.statement))),
  JAm = e => e.declaration && k(10969, null, Nin.format(e.declaration.covered), Nin.format(e.declaration.total), PXn(bFe(e.declaration))),
  eRm = e => e.branch && k(10970, null, Nin.format(e.branch.covered), Nin.format(e.branch.total), PXn(bFe(e.branch))),
  lck = e => {
    const t = [QAm(e), JAm(e), eRm(e)].filter(Pl).join(`

`);
    return {
      markdown: new Lc().appendText(t),
      markdownNotSupportedFallback: t
    };
  },
  LXn = class extends Lin {
    constructor(e, t, n, i) {
      super(e, t, n), this.resource = Qo(this, void 0);
      const r = Fak(t, "testing.showCoverageInExplorer");
      this._register(Kc(async s => {
        let o;
        const a = i.selected.read(s);
        if (a && r.read(s)) {
          const c = this.resource.read(s);
          c && (o = a.getComputedForUri(c));
        }
        this.setCoverageInfo(o);
      }));
    }
    static register() {
      this.hasRegistered || (this.hasRegistered = !0, yn.as("workbench.registry.explorer.fileContributions").register({
        create(e, t) {
          return e.createInstance(LXn, {
            compact: !0,
            container: t
          });
        }
      }));
    }
    setResource(e, t) {
      this.resource.set(e, t);
    }
    setCoverageInfo(e) {
      super.setCoverageInfo(e), this.options.container?.classList.toggle("explorer-item-with-test-coverage", this.visible);
    }
  };
LXn.hasRegistered = !1, LXn = re([C(1, qt), C(2, _a), C(3, eke)], LXn);
var tRm = "coverage-deco-hit",
  nRm = "coverage-deco-miss",
  uck = k(10917, null),
  iRm = "testing.toggleInlineCoverage",
  dck = 4,
  y0a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.editor = e, this.coverage = n, this.log = r, this.displayedStore = this._register(new We()), this.hoveredStore = this._register(new We()), this.decorationIds = new Map(), this.summaryWidget = new zf(() => this._register(t.createInstance(S0a, this.editor)));
      const o = Yp(this, e.onDidChangeModel, () => e.getModel()),
        a = Yp(this, e.onDidChangeConfiguration, u => u),
        c = Os(u => {
          const h = n.selected.read(u);
          if (!h) return;
          const p = o.read(u);
          if (!p) return;
          const g = h.getUri(p.uri);
          if (g) return h.didAddCoverage.read(u), {
            file: g,
            testId: n.filterToTest.read(u)
          };
        });
      this._register(_$(yl.hasPerTestCoverage, s, u => !!c.read(u)?.file.perTestData?.size)), this._register(Kc(u => {
        const h = c.read(u);
        h ? this.apply(e.getModel(), h.file, h.testId, n.showInline.read(u)) : this.clear();
      }));
      const l = JW("testing.coverageToolbarEnabled", !0, i);
      this._register(Kc(u => {
        const h = c.read(u);
        h && l.read(u) ? this.summaryWidget.value.setCoverage(h.file, h.testId) : this.summaryWidget.rawValue?.clearCoverage();
      })), this._register(Kc(u => {
        c.read(u) && a.read(u)?.hasChanged(68) !== !1 && this.updateEditorStyles();
      })), this._register(e.onMouseMove(u => {
        const h = e.getModel();
        u.target.type === 3 && h ? this.hoverLineNumber(e.getModel()) : n.showInline.get() && u.target.type === 6 && h ? this.hoverInlineDecoration(h, u.target.position) : this.hoveredStore.clear();
      })), this._register(e.onWillChangeModel(() => {
        const u = e.getModel();
        if (!(!this.details || !u)) for (const h of u.getAllDecorations()) {
          const p = this.decorationIds.get(h.id);
          p && (p.detail.range = h.range);
        }
      }));
    }
    updateEditorStyles() {
      const e = this.editor.getOption(68),
        {
          style: t
        } = this.editor.getContainerDomNode();
      t.setProperty("--vscode-testing-coverage-lineHeight", `${e}px`);
    }
    hoverInlineDecoration(e, t) {
      const n = e.getDecorationsInRange(_t.fromPositions(t)),
        i = Gbi(n, ({
          id: r
        }) => this.decorationIds.has(r) ? {
          id: r,
          deco: this.decorationIds.get(r)
        } : void 0);
      i !== this.hoveredSubject && (this.hoveredStore.clear(), this.hoveredSubject = i, i && (e.changeDecorations(r => {
        r.changeDecorationOptions(i.id, {
          ...i.deco.options,
          className: `${i.deco.options.className} coverage-deco-hovered`
        });
      }), this.hoveredStore.add(en(() => {
        this.hoveredSubject = void 0, e.changeDecorations(r => {
          r.changeDecorationOptions(i.id, i.deco.options);
        });
      }))));
    }
    hoverLineNumber(e) {
      this.hoveredSubject === "lineNo" || !this.details || this.coverage.showInline.get() || (this.hoveredStore.clear(), this.hoveredSubject = "lineNo", e.changeDecorations(t => {
        for (const [n, i] of this.decorationIds) {
          const {
              applyHoverOptions: r,
              options: s
            } = i,
            o = {
              ...s
            };
          r(o), t.changeDecorationOptions(n, o);
        }
      }), this.hoveredStore.add(this.editor.onMouseLeave(() => {
        this.hoveredStore.clear();
      })), this.hoveredStore.add(en(() => {
        this.hoveredSubject = void 0, e.changeDecorations(t => {
          for (const [n, i] of this.decorationIds) t.changeDecorationOptions(n, i.options);
        });
      })));
    }
    async apply(e, t, n, i) {
      const r = this.details = await this.loadDetails(t, n, e);
      if (!r) return this.clear();
      this.displayedStore.clear(), e.changeDecorations(s => {
        for (const o of r.ranges) {
          const {
            metadata: {
              detail: a,
              description: c
            },
            range: l,
            primary: u
          } = o;
          if (a.type === 2) {
            const h = a.detail.branches[a.branch].count,
              p = h ? tRm : nRm,
              g = !h && l.isEmpty() && a.detail.branches.some(b => b.count),
              f = {
                showIfCollapsed: g,
                description: "coverage-gutter",
                lineNumberClassName: `coverage-deco-gutter ${p}`
              },
              v = b => {
                b.hoverMessage = c, g ? b.after = {
                  content: "\xA0".repeat(dck),
                  inlineClassName: `coverage-deco-branch-miss-indicator ${Ft.asClassName(ack)}`,
                  inlineClassNameAffectsLetterSpacing: !0,
                  cursorStops: jW.None
                } : (b.className = `coverage-deco-inline ${p}`, u && typeof h == "number" && (b.before = rRm(h)));
              };
            i && v(f), this.decorationIds.set(s.addDecoration(l, f), {
              options: f,
              applyHoverOptions: v,
              detail: o
            });
          } else if (a.type === 1) {
            const h = a.count ? tRm : nRm,
              p = {
                showIfCollapsed: !1,
                description: "coverage-inline",
                lineNumberClassName: `coverage-deco-gutter ${h}`
              },
              g = f => {
                f.className = `coverage-deco-inline ${h}`, f.hoverMessage = c, u && typeof a.count == "number" && (f.before = rRm(a.count));
              };
            i && g(p), this.decorationIds.set(s.addDecoration(l, p), {
              options: p,
              applyHoverOptions: g,
              detail: o
            });
          }
        }
      }), this.displayedStore.add(en(() => {
        e.changeDecorations(s => {
          for (const o of this.decorationIds.keys()) s.removeDecoration(o);
          this.decorationIds.clear();
        });
      }));
    }
    clear() {
      this.loadingCancellation?.cancel(), this.loadingCancellation = void 0, this.displayedStore.clear(), this.hoveredStore.clear();
    }
    async loadDetails(e, t, n) {
      const i = this.loadingCancellation = new So();
      this.displayedStore.add(this.loadingCancellation);
      try {
        const r = t ? await e.detailsForTest(t, this.loadingCancellation.token) : await e.details(this.loadingCancellation.token);
        return i.token.isCancellationRequested ? void 0 : new hck(r, n);
      } catch (r) {
        this.log.error("Error loading coverage details", r);
      }
    }
  };
y0a = re([C(1, wt), C(2, eke), C(3, qt), C(4, Gn), C(5, Tn)], y0a);
var rRm = e => {
    if (e !== 0) return {
      content: `${e > 99 ? "99+" : e}x`,
      cursorStops: jW.None,
      inlineClassName: "coverage-deco-inline-count",
      inlineClassNameAffectsLetterSpacing: !0
    };
  },
  hck = class {
    constructor(e, t) {
      this.details = e, this.ranges = [];
      const n = e.map(o => ({
        range: qEr(o.location),
        primary: !0,
        metadata: {
          detail: o,
          description: this.describe(o, t)
        }
      }));
      for (const {
        range: o,
        metadata: {
          detail: a
        }
      } of n) if (a.type === 1 && a.branches) for (let c = 0; c < a.branches.length; c++) {
        const l = {
          type: 2,
          branch: c,
          detail: a
        };
        n.push({
          range: qEr(a.branches[c].location || _t.fromPositions(o.getEndPosition())),
          primary: !0,
          metadata: {
            detail: l,
            description: this.describe(l, t)
          }
        });
      }
      n.sort((o, a) => _t.compareRangesUsingStarts(o.range, a.range) || o.metadata.detail.type - a.metadata.detail.type);
      const i = [],
        r = this.ranges = [],
        s = () => {
          const o = i.pop(),
            a = i[i.length - 1];
          a && (a.range = a.range.setStartPosition(o.range.endLineNumber, o.range.endColumn)), r.push(o);
        };
      for (const o of n) {
        const a = o.range.getStartPosition();
        for (; i[i.length - 1]?.range.containsPosition(a) === !1;) s();
        if (o.range.isEmpty()) {
          r.push(o);
          continue;
        }
        const c = i[i.length - 1];
        if (c) {
          const l = c.primary,
            u = c.range.setEndPosition(a.lineNumber, a.column);
          c.range = c.range.setStartPosition(o.range.endLineNumber, o.range.endColumn), c.primary = !1, c.range.isEmpty() && i.pop(), r.push({
            range: u,
            primary: l,
            metadata: c.metadata
          });
        }
        i.push(o);
      }
      for (; i.length;) s();
    }
    describe(e, t) {
      if (e.type === 0) return sRm(e.name, e);
      if (e.type === 1) {
        const n = aRm(t.getValueInRange(qEr(e.location)).trim() || "<empty statement>");
        if (e.branches?.length) {
          const i = e.branches.filter(r => !!r.count).length;
          return new Lc().appendMarkdown(k(10918, null, i, e.branches.length, n));
        } else return sRm(n, e);
      } else if (e.type === 2) {
        const n = aRm(t.getValueInRange(qEr(e.detail.location)).trim() || "<empty statement>"),
          {
            count: i,
            label: r
          } = e.detail.branches[e.branch],
          s = r ? oRm(r) : `#${e.branch + 1}`;
        return i ? i === !0 ? new Lc().appendMarkdown(k(10920, null, s, n)) : new Lc().appendMarkdown(k(10921, null, s, n, i)) : new Lc().appendMarkdown(k(10919, null, s, n));
      }
      eN(e);
    }
  };
function sRm(e, t) {
  return new Lc().appendMarkdown(t.count ? typeof t.count == "number" ? k(10923, null, e, t.count) : k(10924, null, e) : k(10922, null, e));
}
function qEr(e) {
  return e instanceof Yn ? _t.fromPositions(e, new Yn(e.lineNumber, 2147483647)) : e;
}
function oRm(e) {
  return "`" + e.replace(/[\n\r`]/g, "") + "`";
}
function aRm(e) {
  return e.length > 50 && (e = e.slice(0, 40) + "..."), oRm(e);
}