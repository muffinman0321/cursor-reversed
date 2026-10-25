var ext,
  l_s,
  pXf,
  mXf,
  fXf,
  J4,
  IMi = L({
    "inlineDiffController.js"() {
      "use strict";

      E(), Xn(), ba(), Oa(), Ve(), Ri(), Rr(), ta(), Lt(), ds(), ur(), Vi(), kt(), Ja(), wu(), er(), zv(), jl(), zp(), Hl(), jc(), CMi(), n4e(), $o(), bs(), $B(), A0(), Fd(), lf(), wPe(), yPe(), yS0(), U4(), Hrs(), qc(), hf(), Vp(), Yve(), YIt(), xS0(), RS0(), ext = new pn("inlineDiffs.activeEditorWithDiffs", !1, {
        type: "boolean",
        description: D(1381, null)
      }), l_s = new pn("inlineDiffs.hasInlineDiffsInAnyEditor", !1, {
        type: "boolean",
        description: D(1382, null)
      }), pXf = class extends xu {
        constructor() {
          super({
            id: iXf,
            label: "View All Changes",
            alias: "View All Changes",
            precondition: ft.or(ui.editorHasPromptBar.isEqualTo(!0), ui.hasDisplayedDiff)
          });
        }
        async run(t, e, n) {
          if (p9e(t, e)) return;
          const i = t.get(gX),
            r = t.get(mr),
            s = i.getDescriptors().filter(a => a.metadata?.source === wbe);
          if (s.length === 0) return;
          const o = {
            resources: s.map(a => a.uri)
          };
          await r.openEditor(o);
        }
      }, Il(pXf), Il(class extends xu {
        constructor() {
          super({
            id: TMi,
            label: "Accept Edits",
            alias: "Accept Edits",
            precondition: ext,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.CtrlCmd | Xe.Enter,
              weight: 500
            }
          });
        }
        run(e, n, i) {
          if (p9e(e, n)) return;
          const r = e.get(ia),
            s = e.get(Ov);
          s.publicLogCapture("Accepted Diff"), s.publicLogCapture("did.edit.accepted", {
            model: ect
          }), J4.get(n)?.acceptSuggestion(i, "both");
        }
      }), Il(class extends xu {
        constructor() {
          super({
            id: Zvs,
            label: "Accept Partial Edit",
            alias: "Accept Partial Edit",
            precondition: ext,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: La ? dt.CtrlCmd | dt.Shift | Xe.KeyY : dt.CtrlCmd | Xe.KeyY,
              weight: 500
            }
          });
        }
        run(e, n, i) {
          if (p9e(e, n)) return;
          e.get(Ov).publicLogCapture("Accepted Partial Diff");
          const r = e.get(Ov),
            s = e.get(ia),
            o = e.get(yi),
            a = e.get(gX),
            l = e.get(sr);
          r.publicLogCapture("did.edit.acceptedpartial", {
            model: ect
          });
          const c = J4.get(n);
          c && (c.acceptPartialSuggestion(i, "both"), PS0(n, c, o, a, l));
        }
      }), mXf = class extends xu {
        constructor() {
          super({
            id: nXf,
            label: "Reject All Edits",
            alias: "Reject All Edits",
            precondition: ft.or(ui.editorHasPromptBar.isEqualTo(!0), ui.hasDisplayedDiff),
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.CtrlCmd | Xe.Shift | Xe.Backspace,
              weight: 500
            }
          });
        }
        run(t, e, n) {
          if (p9e(t, e)) return;
          t.get(Ov).publicLogCapture("Rejected Diff");
          const i = t.get(ia),
            r = t.get(aU);
          t.get(Ov).publicLogCapture("did.edit.rejected", {
            model: ect
          }), t.get(Xu).listCodeEditors().forEach(l => {
            J4.get(l)?.rejectSuggestion(n, "both");
            const c = r.getPromptBars();
            if (c.length === 0) return;
            const u = l.getSelection();
            let d;
            if (!u) d = c[c.length - 1].id;else {
              let h = 1 / 0;
              for (const p of c) {
                const f = l.getModel()?.getDecorationRange(p.currentRangeDecorationId);
                if (!f) continue;
                if (f.intersectRanges(u)) {
                  d = p.id;
                  break;
                }
                const g = Math.min(Math.abs(u.startLineNumber - f.startLineNumber), Math.abs(u.endLineNumber - f.endLineNumber));
                g < h && (h = g, d = p.id);
              }
            }
            t.get(sr).executeCommand(Ini, d), t.get(sr).executeCommand(C$e, d);
          });
        }
      }, Il(mXf), Il(class extends xu {
        constructor() {
          super({
            id: CMn,
            label: "Undo Edits",
            alias: "Undo Edits",
            precondition: ext,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.CtrlCmd | dt.Shift | Xe.Backspace,
              weight: 500
            }
          });
        }
        run(e, n, i) {
          if (p9e(e, n)) return;
          const r = e.get(ia),
            s = e.get(Ov),
            o = e.get(aU);
          s.publicLogCapture("Rejected Diff"), s.publicLogCapture("did.edit.rejected", {
            model: ect
          }), J4.get(n)?.rejectSuggestion(i, "both");
          const a = o.getPromptBars();
          if (a.length === 0) return;
          const l = n.getSelection();
          let c;
          if (!l) c = a[a.length - 1].id;else {
            let u = 1 / 0;
            for (const d of a) {
              const h = n.getModel()?.getDecorationRange(d.currentRangeDecorationId);
              if (!h) continue;
              if (h.intersectRanges(l)) {
                c = d.id;
                break;
              }
              const p = Math.min(Math.abs(l.startLineNumber - h.startLineNumber), Math.abs(l.endLineNumber - h.endLineNumber));
              p < u && (u = p, c = d.id);
            }
          }
          e.get(sr).executeCommand(Ini, c), e.get(sr).executeCommand(C$e, c);
        }
      }), Il(class extends xu {
        constructor() {
          super({
            id: Jvs,
            label: "Reject Partial Edit",
            alias: "Reject Partial Edit",
            precondition: ext,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.CtrlCmd | Xe.KeyN,
              weight: 500
            }
          });
        }
        run(e, n, i) {
          if (p9e(e, n)) return;
          const r = e.get(Ov),
            s = e.get(ia),
            o = e.get(yi),
            a = e.get(RO),
            l = e.get(sr);
          r.publicLogCapture("Rejected Partial Diff"), r.publicLogCapture("did.edit.rejectedpartial", {
            model: ect
          });
          const c = J4.get(n);
          c && c.rejectPartialSuggestion(i, "both");
        }
      }), fXf = class extends xu {
        constructor() {
          super({
            id: EMi,
            label: "Cancel Edits",
            alias: "Cancel Edits",
            precondition: ui.hasActivelyGeneratingDiff,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.CtrlCmd | dt.Shift | Xe.Backspace,
              weight: 600
            }
          });
        }
        run(t, e, n) {
          p9e(t, e) || (t.get(Ov).publicLogCapture("Cancelled Diff"), J4.get(e)?.cancelGeneration(n, "both"));
        }
      }, J4 = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(), this._instantiationService = e, this.languageService = n, this._inlineDiffService = r, this._diffChangeSourceRegistry = s, this.commandService = a, this._themeService = l, this.configurationService = c, this.aiService = u, this.cmdKStateService = d, this.experimentService = h, this.diffDecorationVisibilityService = p, this.displayedDiffCache = new Map(), this._editor = t, this.extUri = o.extUri, this._hasDisplayedDiff = ui.hasDisplayedDiff.bindTo(t.contextKeyService), this._hasActivelyGeneratingDiff = ui.hasActivelyGeneratingDiff.bindTo(t.contextKeyService), this._activeEditorWithDiffs = ext.bindTo(t.contextKeyService), this._hasInlineDiffsInAnyEditor = l_s.bindTo(t.contextKeyService), this._showPartialAcceptRejectWidgets = !0, this._showDiffsScheduler = this._register(new Wu(() => this.showDiffs(), 100)), this._diffUpdateScheduler = this._register(new Wu(() => {
            this.showDiffs(), this.updateContextKeys();
          }, 0));
          const f = qj.inPeekEditor.getValue(i),
            g = ui.inDiffEditor.getValue(i),
            _ = ui.isEmbeddedDiffEditor.getValue(i),
            b = g && !_,
            k = this._editor.getDomNode()?.getAttribute("data-uri")?.startsWith("output:");
          !f && !b && !k && (this._register(this._editor.onDidChangeModel(T => {
            for (const I of this.displayedDiffCache.keys()) this.removeDiff(I);
            this.displayedDiffCache.clear(), this.showDiffs(), this.updateContextKeys();
          })), this._register(this._diffChangeSourceRegistry.onDidChange(() => {
            this._diffUpdateScheduler.schedule();
          })), this._register(this.aiService.inprogressAIGenerations.event(() => {
            this.showDiffs(), this.updateContextKeys();
          })), this._register(this.diffDecorationVisibilityService.onDidChangeGlobal(() => {
            this._diffUpdateScheduler.schedule();
          })), this.showDiffs(), this.updateContextKeys(), this._register(this._editor.onDidChangeModelContent(() => {
            this._showDiffsScheduler.schedule();
          })));
        }
        static get(t) {
          return t.getContribution(J4.ID);
        }
        findClosestDiffToCursorId(t, e = "notPromptBar") {
          const n = this._editor.getPosition();
          let i = null,
            r = 1 / 0;
          const s = this._editor.getModel()?.uri,
            o = this._getDiffsForEditor(s).filter(a => e === "both" || e === "promptBar" == (this.cmdKStateService.getPromptBarByDiffId(a.id) !== void 0));
          for (const a of o) {
            const l = this.aiService.inprogressAIGenerations.value.some(h => h.generationUUID === a.metadata?.generationId);
            if (t === 1 && l || t === 2 && !l) continue;
            if (!n) {
              i = a.id;
              break;
            }
            const c = a.currentRange.startLineNumber,
              u = a.currentRange.endLineNumberExclusive,
              d = Math.min(Math.abs(n.lineNumber - c), Math.abs(n.lineNumber - u));
            d < r && (r = d, i = a.id);
          }
          return i || null;
        }
        rejectSuggestion(t, e) {
          if (!this._editor.hasModel()) return;
          const n = t?.id ?? this.findClosestDiffToCursorId(1, e);
          n && this._diffChangeSourceRegistry.reject(n);
        }
        acceptSuggestion(t, e) {
          if (!this._editor.hasModel()) return;
          const n = t?.id ?? this.findClosestDiffToCursorId(1, e);
          n && this._diffChangeSourceRegistry.accept(n);
        }
        acceptPartialSuggestion(t, e) {
          if (!this._editor.hasModel()) return;
          const n = t?.diffId ?? this.findClosestDiffToCursorId(1, e);
          if (!n) return;
          const i = t?.line ? new rr(t.line(), 1) : this._editor.getPosition();
          if (!i) return;
          const r = this._diffChangeSourceRegistry.getDescriptorById(n);
          if (!r) return;
          const s = Gxn(r.descriptor, i);
          s && this._diffChangeSourceRegistry.acceptChange(n, s);
        }
        rejectPartialSuggestion(t, e) {
          if (!this._editor.hasModel()) return;
          const n = t?.diffId ?? this.findClosestDiffToCursorId(1, e);
          if (!n) return;
          const i = t?.line ? new rr(t.line(), 1) : this._editor.getPosition();
          if (!i) return;
          const r = this.cmdKStateService.getPromptBarByDiffId(n),
            s = this._diffChangeSourceRegistry.getDescriptorById(n);
          if (!s) return;
          const o = Gxn(s.descriptor, i);
          o && this._diffChangeSourceRegistry.rejectChange(n, o) && r && (this.commandService.executeCommand(Ini, r.id), this.commandService.executeCommand(C$e, r.id));
        }
        cancelGeneration(t, e) {
          const n = t?.id ?? this.findClosestDiffToCursorId(2, e);
          n && this._diffChangeSourceRegistry.cancel(n);
        }
        shouldSuppressInlineDiffEditorActions() {
          return this.diffDecorationVisibilityService.shouldHideInlineDiffs() && !(this._editor.getIsMultiDiffEditor?.() ?? !1);
        }
        clearDisplayedDiffs() {
          for (const t of this.displayedDiffCache.keys()) this.removeDiff(t);
          this.displayedDiffCache.clear();
        }
        updateContextKeys() {
          if (this.shouldSuppressInlineDiffEditorActions()) {
            this._activeEditorWithDiffs.set(!1), this._hasInlineDiffsInAnyEditor.set(!1), this._hasActivelyGeneratingDiff.set(!1), this._hasDisplayedDiff.set(!1);
            return;
          }
          if (!this._editor.hasModel()) this._activeEditorWithDiffs.set(!1);else {
            const e = this._editor.getModel(),
              n = this._getDiffsForEditor(e.uri);
            this._activeEditorWithDiffs.set(n.length > 0);
          }
          const t = this._diffChangeSourceRegistry.getDescriptors().length > 0;
          this._hasInlineDiffsInAnyEditor.set(t);
        }
        _getDiffsForEditor(t) {
          return t ? this._diffChangeSourceRegistry.getDescriptors().filter(e => Nie(e, t)) : [];
        }
        navigateToChange(t, e) {
          if (this.shouldSuppressInlineDiffEditorActions() || !this._editor.hasModel()) return;
          const n = this._editor.getModel(),
            i = n.getLineCount(),
            r = this._getDiffsForEditor(n.uri).flatMap(l => l.changes.map(c => {
              const u = BTt(l, c),
                d = $rs(l, c, i);
              return {
                startLineNumber: u.startLineNumber,
                endLineNumber: u.endLineNumber,
                widgetLine: d
              };
            })).sort((l, c) => l.startLineNumber - c.startLineNumber);
          if (r.length === 0) return;
          let s;
          if (e !== void 0) s = e - 1;else {
            const l = this._editor.getPosition();
            if (!l) return;
            s = r.findIndex(c => l.lineNumber >= c.startLineNumber && l.lineNumber <= c.endLineNumber || l.lineNumber === c.widgetLine);
          }
          if (s === -1) {
            const l = this._editor.getPosition();
            if (!l) return;
            if (t === "next") s = r.findIndex(c => c.startLineNumber > l.lineNumber), s === -1 && r.length > 0 && (s = 0);else {
              s = -1;
              for (let c = r.length - 1; c >= 0; c--) if (r[c].endLineNumber < l.lineNumber) {
                s = c;
                break;
              }
              s === -1 && r.length > 0 && (s = r.length - 1);
            }
          } else t === "next" ? s = (s + 1) % r.length : s = (s - 1 + r.length) % r.length;
          const a = r[s].widgetLine;
          this._editor.setPosition({
            lineNumber: a,
            column: 1
          }), this._editor.revealLineInCenter(a);
        }
        async showDiffs() {
          if (!this._editor.hasModel() || this._editor.getIsAddedMultiDiffEditor?.()) return;
          if (this.shouldSuppressInlineDiffEditorActions()) {
            this.clearDisplayedDiffs(), this._hasActivelyGeneratingDiff.set(!1), this._hasDisplayedDiff.set(!1);
            return;
          }
          const t = this._editor.getModel().uri,
            e = this.aiService.inprogressAIGenerations.value,
            n = this._getDiffsForEditor(t);
          let i = !1;
          for (const s of n) {
            const a = e.some(l => l.generationUUID === s.metadata?.generationId) && !0;
            i = i || a, this.showDiff(s, a);
          }
          for (const s of this.displayedDiffCache.keys()) n.some(o => o.id === s) || this.removeDiff(s);
          i ? this._hasActivelyGeneratingDiff.set(!0) : this._hasActivelyGeneratingDiff.set(!1), n.filter(s => this.cmdKStateService.getPromptBarByDiffId(s.id) === void 0).length > 0 ? this._hasDisplayedDiff.set(!0) : this._hasDisplayedDiff.set(!1);
        }
        getZoneWidgets(t, e) {
          if (!this._editor.hasModel()) return [];
          if (!this.shouldDisplayRemovedLineZones()) {
            for (const o of e) o.dispose();
            return [];
          }
          if (t.metadata?.hideDeletionViewZones) {
            for (const o of e) o.dispose();
            return [];
          }
          if (t.metadata?.hideDecorations) {
            for (const o of e) o.dispose();
            return [];
          }
          if (this._editor.getIsMultiDiffEditor?.()) return [];
          const n = this.configurationService.getValue(Tfn) ?? Ani,
            i = this.experimentService.getDynamicConfig("inline_diff_performance_config", {
              disableExposureLog: !1
            })?.maxDecorations ?? 100;
          if (n && t.changes.length > i) {
            for (const o of e) o.dispose();
            return [];
          }
          const r = [],
            s = [];
          try {
            for (const o of t.changes) {
              if (o.removedTextLines.length === 0 || o.indentation) continue;
              let a = t.currentRange.startLineNumber + o.addedRange.startLineNumber - 1 - 1,
                l;
              a === 0 ? l = 1 : l = this._editor.getModel().getLineMaxColumn(a);
              const c = `${o.removedLinesOriginalRange.startLineNumber}-${o.removedLinesOriginalRange.endLineNumberExclusive}`,
                u = {
                  lineNumber: a,
                  column: l
                };
              let d = !1;
              for (const p of e) p.id === c && (d = !0, p.updatePosition(u), r.push(p), s.push(c));
              const h = [];
              if (t.originalLineTokens) for (const p of o.removedTextLines) {
                const f = t.originalLineTokens.find(g => g.text === p);
                h.push(f);
              }
              if (!d) {
                const p = new o_s(c, this._editor, o.removedTextLines, h, o.relativeInnerChanges, u, this.languageService, this._themeService, this.configurationService);
                p.showWidget(), r.push(p);
              }
            }
          } catch (o) {
            console.error("Error creating removed lines widgets!", o);
          }
          for (const o of e) s.includes(o.id) || o.dispose();
          return r;
        }
        setShowPartialAcceptRejectWidgets(t) {
          this._showPartialAcceptRejectWidgets = t, this._diffUpdateScheduler.schedule();
        }
        shouldDisplayRemovedLineZones() {
          return !0;
        }
        shouldRenderPartialWidgets() {
          return this._showPartialAcceptRejectWidgets;
        }
        getRemovedNumLinesInRange(t, e) {
          let n = 0;
          for (const i of this.displayedDiffCache.get(t)?.zoneWidgets ?? []) {
            const r = i.position?.lineNumber;
            r !== void 0 && r >= e.startLineNumber && r <= e.endLineNumber && (n += i.getHeightInLines());
          }
          return n;
        }
        showDiff(t, e) {
          try {
            const n = this.displayedDiffCache.get(t.id);
            let i = [];
            n && (i = n.zoneWidgets);
            let r = n?.partialWidgets ?? [];
            const s = this.getZoneWidgets(t, i),
              o = e ? [] : t.changes,
              a = this.configurationService.getValue(Tfn) ?? Ani,
              l = this.experimentService.getDynamicConfig("inline_diff_performance_config", {
                disableExposureLog: !1
              })?.maxDecorations ?? 100,
              c = a && t.changes.length > l;
            c && this._inlineDiffService.notifySuppressedDiffVisible(t.id);
            const d = this._editor.getIsMultiDiffEditor?.() ?? !1 ? !1 : t.metadata?.hideDecorations ?? !1,
              h = this.shouldRenderPartialWidgets() && !e && !c && !d;
            if (!h && r.length > 0) {
              for (const p of r) p.dispose();
              r = [];
            }
            if (h) {
              const p = this._editor.getModel();
              if (!p) return;
              const f = p.getLineCount(),
                g = new Set(o.map(b => $rs(t, b, f))),
                _ = [];
              for (const b of r) g.has(b.line()) || _.push(b);
              for (const b of _) b.dispose();
              r = r.filter(b => g.has(b.line()));
              for (const b of g) r.find(S => S.line() === b) || r.push(this._instantiationService.createInstance(Lle, t.id + "-partial" + xi(), t.id, t.metadata?.composerId, b, this._editor));
            }
            this.displayedDiffCache.set(t.id, {
              zoneWidgets: s,
              partialWidgets: r
            });
          } catch (n) {
            console.error(n);
            const i = this.displayedDiffCache.get(t.id);
            if (i) {
              for (const r of i.partialWidgets) r.dispose();
              for (const r of i.zoneWidgets) r.dispose();
            }
            this.displayedDiffCache.delete(t.id);
          }
        }
        removeDiff(t) {
          const e = this.displayedDiffCache.get(t);
          if (e) {
            for (const n of e.partialWidgets) n.dispose();
            for (const n of e.zoneWidgets) n.dispose();
            this.displayedDiffCache.delete(t);
          }
        }
        focusOnCurrentChange(t) {
          if (!this._editor.hasModel()) return;
          const e = this._editor.getModel(),
            n = e.getLineCount(),
            i = this._getDiffsForEditor(e.uri).flatMap(s => s.changes.map(o => {
              const a = BTt(s, o);
              return {
                startLineNumber: a.startLineNumber,
                endLineNumber: a.endLineNumber,
                widgetLine: $rs(s, o, n)
              };
            })).sort((s, o) => s.startLineNumber - o.startLineNumber);
          if (i.length === 0) return;
          const r = i[t - 1];
          if (r) {
            const s = r.widgetLine;
            this._editor.setPosition({
              lineNumber: s,
              column: 1
            }), this._editor.revealLineInCenter(s);
          }
        }
        dispose() {
          for (const [t, e] of this.displayedDiffCache.entries()) {
            for (const n of e.partialWidgets) n.dispose();
            for (const n of e.zoneWidgets) n.dispose();
          }
          this.displayedDiffCache.clear(), super.dispose();
        }
      }, J4.ID = "editor.contrib.inlineDiffController", J4 = Ae([F(1, _n), F(2, Dh), F(3, Dr), F(4, RO), F(5, gX), F(6, rh), F(7, sr), F(8, Ul), F(9, fi), F(10, Ql), F(11, aU), F(12, Pr), F(13, RCe)], J4), nv(J4.ID, J4, 3), Il(fXf), Il(class extends xu {
        constructor() {
          super({
            id: e_s,
            label: "Go to Next Change",
            alias: "Go to Next Change",
            precondition: ext,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.Alt | Xe.KeyJ,
              weight: 100
            }
          });
        }
        run(e, n) {
          p9e(e, n) || J4.get(n)?.navigateToChange("next");
        }
      }), Il(class extends xu {
        constructor() {
          super({
            id: t_s,
            label: "Go to Previous Change",
            alias: "Go to Previous Change",
            precondition: ext,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.Alt | Xe.KeyK,
              weight: 100
            }
          });
        }
        run(e, n) {
          p9e(e, n) || J4.get(n)?.navigateToChange("previous");
        }
      }), Il(class extends xu {
        constructor() {
          super({
            id: TMn,
            label: "Go to Previous Diff File",
            alias: "Go to Previous Diff File",
            precondition: l_s,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.Alt | Xe.KeyH,
              weight: 1100
            }
          });
        }
        async run(e, n) {
          if (p9e(e, n)) return;
          const i = e.get(mr),
            r = e.get(gX),
            s = e.get(no),
            o = hXf(i, n),
            l = r.getDescriptors().filter(b => b.metadata?.source === wbe).filter(b => !s.isWorktreeComposer(b.metadata?.composerId)).filter(b => !bPe(b.uri)).map(b => ({
              uri: b.uri,
              currentRange: b.currentRange,
              composerMetadata: b.metadata?.composerId ? {
                composerId: b.metadata.composerId
              } : void 0,
              createdAt: b.metadata?.createdAt,
              hideDecorations: b.metadata?.hideDecorations
            })).filter(b => !b.hideDecorations),
            c = n.getModel()?.uri,
            u = dXf(c, l),
            d = u ? l.filter(b => b.composerMetadata?.composerId === u) : l,
            h = a_s(d.slice());
          if (!c || h.length === 0) return;
          let p;
          const f = h.findIndex(b => Iu.isEqual(b, c));
          f === -1 ? p = h.length - 1 : (p = f - 1, p < 0 && (p = h.length - 1));
          const g = h[p];
          o !== void 0 ? await i.openEditor({
            resource: g
          }, o) : await i.openEditor({
            resource: g
          });
          const _ = i.activeTextEditorControl;
          Z1(_) && (_.focus(), J4.get(_)?.focusOnCurrentChange(1));
        }
      }), Il(class extends xu {
        constructor() {
          super({
            id: EMn,
            label: "Go to Next Diff File",
            alias: "Go to Next Diff File",
            precondition: l_s,
            kbOpts: {
              kbExpr: ui.editorTextFocus,
              primary: dt.Alt | Xe.KeyL,
              weight: 1100
            }
          });
        }
        async run(e, n) {
          if (p9e(e, n)) return;
          const i = e.get(mr),
            r = e.get(gX),
            s = e.get(no),
            o = hXf(i, n),
            l = r.getDescriptors().filter(b => b.metadata?.source === wbe).filter(b => !s.isWorktreeComposer(b.metadata?.composerId)).filter(b => !bPe(b.uri)).map(b => ({
              uri: b.uri,
              currentRange: b.currentRange,
              composerMetadata: b.metadata?.composerId ? {
                composerId: b.metadata.composerId
              } : void 0,
              createdAt: b.metadata?.createdAt,
              hideDecorations: b.metadata?.hideDecorations
            })).filter(b => !b.hideDecorations),
            c = n.getModel()?.uri,
            u = dXf(c, l),
            d = u ? l.filter(b => b.composerMetadata?.composerId === u) : l,
            h = a_s(d.slice());
          if (!c || h.length === 0) return;
          let p;
          const f = h.findIndex(b => Iu.isEqual(b, c));
          f === -1 ? p = 0 : (p = f + 1, p >= h.length && (p = 0));
          const g = h[p];
          o !== void 0 ? await i.openEditor({
            resource: g
          }, o) : await i.openEditor({
            resource: g
          });
          const _ = i.activeTextEditorControl;
          Z1(_) && (_.focus(), J4.get(_)?.focusOnCurrentChange(1));
        }
      });
    }
  }),
  MS0 = L({
    "loadingSpinner.css"() {}
  }),
  IEl,
  xMi,
  xTe,
  m9e = L({
    "loadingSpinner.js"() {
      "use strict";

      E(), ut(), ut(), ut(), MS0(), IEl = Ct("<div>"), xMi = t => (() => {
        var e = IEl();
        return Sbe(e, p1({
          get class() {
            return "cursorLoadingBackground" + (t.onInputBackground ? " cursorLoadingInputBackground" : "") + (t.speed === "slow" ? " cursorLoadingBackgroundSlow" : "") + (t.speed === "medium" ? " cursorLoadingBackgroundMedium" : "") + (t.class ? ` ${t.class}` : "");
          }
        }, () => t.extras), !1, !1), e;
      })(), xTe = t => (() => {
        var e = IEl();
        return Sbe(e, p1({
          get class() {
            return "cursorLoadingBackground cursorLoadingBackgroundSubtle" + (t.onInputBackground ? " cursorLoadingInputBackground cursorLoadingInputBackgroundSubtle" : "") + (t.onPrimaryButton ? " cursorLoadingBackgroundLight cursorLoadingBackgroundSubtleLight" : "") + (t.small ? " cursorLoadingBackgroundSmall" : "") + (t.speed === "slow" ? " cursorLoadingBackgroundSlow" : "") + (t.speed === "medium" ? " cursorLoadingBackgroundMedium" : "") + (t.class ? ` ${t.class}` : "") + " shrink-0";
          }
        }, () => t.extras), !1, !1), e;
      })();
    }
  }),
  gXf = L({
    "button.css"() {}
  });
function dl(t) {
  const {
      showHover: e,
      hideHover: n
    } = Nle({
      delay: t.nonReactiveHintTextDelay ?? 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    i = vt(() => t.disabled && t.disabledHintText ? t.disabledHintText : t.hintText),
    [r, s] = Yt(void 0),
    o = JIt(r),
    [a, l] = Yt(!1),
    [c, u] = Yt(!1);
  tu(() => {
    u(!0);
  }), jn(() => {
    if (!c()) {
      l(!1);
      return;
    }
    const h = t.disabled !== !0 && t.isLoading !== !0 && (t.onClick !== void 0 || t.onMouseDown !== void 0);
    l(h);
  });
  const d = vt(() => t.showDropdownButton && (o().width > 160 || t.relativeDropdownButton));
  return (() => {
    var h = _Xf(),
      p = h.firstChild,
      f = p.firstChild;
    return h.addEventListener("keydown", g => {
      t.disabled || t.tabFocusable && !t.isLoading && (g.key === "Enter" || g.key === " ") && !g.shiftKey && (g.preventDefault(), (t.onClick ?? t.onMouseDown)?.(g));
    }), h.addEventListener("contextmenu", g => t.onContextMenu?.(g)), h.addEventListener("mouseleave", () => {
      t.onMouseLeave?.(), i() && n();
    }), h.addEventListener("mouseenter", g => {
      t.onMouseEnter?.(g), i() && e(g, i());
    }), h.addEventListener("mousedown", g => !t.isLoading && !t.disabled && t.onMouseDown?.(g)), h.addEventListener("click", g => !t.isLoading && !t.disabled && t.onClick?.(g)), td(g => {
      s(g), t.setRef?.(g);
    }, h), je(h, Ie(Bt, {
      get when() {
        return t.leftContent || t.codicon || t.isLoading || t.showLoadingSpinner;
      },
      get children() {
        var g = vXf();
        return je(g, () => t.leftContent ?? Ie(Bt, {
          get when() {
            return t.isLoading || t.showLoadingSpinner;
          },
          get fallback() {
            return (() => {
              var _ = c_s();
              return Wn(b => {
                var y = `${ni.asClassName(t.codicon)} !text-[10px] opacity-70 !overflow-visible ${t.iconClass}`,
                  S = {
                    ...t.textStyle,
                    ...t.iconStyle
                  };
                return y !== b.e && Lr(_, b.e = y), b.t = Ka(_, S, b.t), b;
              }, {
                e: void 0,
                t: void 0
              }), _;
            })();
          },
          get children() {
            return Ie(xTe, {
              get onPrimaryButton() {
                return (t.variant ?? "primary") === "primary";
              }
            });
          }
        })), Wn(_ => Ka(g, {
          width: "14px",
          ...t.iconWrapperStyle
        }, _)), g;
      }
    }), p), je(f, () => t.children), je(p, Ie(Bt, {
      get when() {
        return t.keybinding;
      },
      children: g => (() => {
        var _ = bXf();
        return je(_, g), _;
      })()
    }), null), je(h, Ie(Bt, {
      get when() {
        return t.rightCodicon;
      },
      children: g => (() => {
        var _ = c_s();
        return Wn(b => {
          var y = `${ni.asClassName(g())} !text-[12px] opacity-70 !overflow-visible ${t.rightIconClass ?? ""}`,
            S = {
              ...t.textStyle,
              ...t.iconStyle
            };
          return y !== b.e && Lr(_, b.e = y), b.t = Ka(_, S, b.t), b;
        }, {
          e: void 0,
          t: void 0
        }), _;
      })()
    }), null), je(h, Ie(Bt, {
      get when() {
        return d();
      },
      get children() {
        var g = c_s();
        return g.addEventListener("click", _ => {
          _.stopPropagation(), t.onDropdownClick?.(_);
        }), Wn(() => Lr(g, `codicon codicon-drop-down-button !text-[16px] h-[100%] box-border opacity-80 hover:opacity-100 transition-opacity duration-100 !flex items-center justify-end pr-1 ${t.relativeDropdownButton ? "ml-[-2px]" : "absolute right-1 top-1/2 -translate-y-1/2 w-[24px]"}`)), g;
      }
    }), null), Wn(g => {
      var _ = t["aria-label"],
        b = t.title,
        y = t.id,
        S = {
          "font-size": "12px",
          "line-height": "16px",
          "box-sizing": "border-box",
          "min-height": "20px",
          opacity: t.disabled ? .5 : void 0,
          position: d() ? "relative" : void 0,
          "padding-right": d() ? "0px" : void 0,
          ...t.style
        },
        k = t.tabFocusable ? 0 : void 0,
        w = t.isLoading,
        T = t.disabled,
        I = a() ? "true" : "false",
        A = ["flex flex-nowrap items-center justify-center gap-[4px] px-[6px] rounded cursor-pointer whitespace-nowrap shrink-0", t.variant === "outline" ? "anysphere-outline-button" : t.variant === "secondary" ? "anysphere-secondary-button" : t.variant === "text" ? "anysphere-text-button" : t.variant === "danger" ? "anysphere-danger-button" : t.variant === "focus-outline" ? "anysphere-focus-outline-button" : "anysphere-button", t.tabFocusable ? "tab-focusable" : "", t.isPulsing ? "anysphere-button-pulse" : "", t.class].join(" "),
        P = {
          ...t.textStyle
        };
      return _ !== g.e && So(h, "aria-label", g.e = _), b !== g.t && So(h, "title", g.t = b), y !== g.a && So(h, "id", g.a = y), g.o = Ka(h, S, g.o), k !== g.i && So(h, "tabindex", g.i = k), w !== g.n && So(h, "data-loading", g.n = w), T !== g.s && So(h, "data-disabled", g.s = T), I !== g.h && So(h, "data-click-ready", g.h = I), A !== g.r && Lr(h, g.r = A), g.d = Ka(f, P, g.d), g;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0,
      d: void 0
    }), h;
  })();
}
var vXf,
  c_s,
  _Xf,
  bXf,
  W1 = L({
    "button.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), na(), rye(), hXt(), m9e(), gXf(), vXf = Ct('<div class="flex items-center justify-center shrink-0">'), c_s = Ct("<span>"), _Xf = Ct('<div><span class="inline-flex items-baseline gap-[2px] min-w-0 overflow-hidden"><span class=truncate>'), bXf = Ct('<span class="text-[10px] opacity-50 keybinding-font-settings shrink-0">');
    }
  });
function N2(t) {
  const n = as().experimentService.getFeatureGateProperty(t);
  return xC(n);
}
function xMn(t, e) {
  const n = as(),
    i = N2(t);
  let r = !1;
  return jn(() => {
    r || !e() || (r = !0, ws(() => {
      n.experimentService.checkFeatureGate(t, {
        disableExposureLog: !1
      });
    }));
  }), i;
}
function AMn(t, e) {
  const i = as().experimentService.getExperimentParamProperty(t, e);
  return xC(i);
}
function pXt(t, e, n) {
  const i = as(),
    r = AMn(t, e);
  let s = !1;
  return jn(() => {
    s || !n() || (s = !0, ws(() => {
      i.experimentService.getExperimentParam(t, e, {
        disableExposureLog: !1
      });
    }));
  }), r;
}
function yXf(t, e) {
  const n = as(),
    i = n.instantiationService.invokeFunction(h => h.get(AO)),
    r = new Set(),
    [s, o] = Yt(0),
    a = () => {
      o(h => h + 1);
    },
    l = n.cursorAuthenticationService.onDidChangeAccessToken(a),
    c = i.onDidRefreshStatsigIdentity(a);
  Zn(() => {
    l.dispose(), c.dispose();
  });
  const u = vt(() => (s(), n.cursorAuthenticationService.getCurrentAuthId())),
    d = vt(() => {
      s();
      const h = u();
      return h !== void 0 && i.isInitializedForIdentity(h);
    });
  return jn(() => {
    const h = u();
    h === void 0 || r.has(h) || !t() || !d() || (r.add(h), ws(e));
  }), d;
}
function SXf(t, e, n) {
  const i = as(),
    r = AMn(t, e),
    s = yXf(n, () => {
      i.experimentService.getExperimentParam(t, e, {
        disableExposureLog: !1
      });
    });
  return {
    value: r,
    isIdentityReady: s
  };
}
function DS0(t, e) {
  const n = as(),
    i = N2(t),
    r = yXf(e, () => {
      n.experimentService.checkFeatureGate(t, {
        disableExposureLog: !1
      });
    });
  return {
    value: i,
    isIdentityReady: r
  };
}
function NS0(t, e, n) {
  const i = pXt(t, e, n);
  return vt(() => n() && i() === !0);
}
function xEl(t, e) {
  const i = as().experimentService.getLayerParamProperty(t, e);
  return xC(i);
}
function LS0(t, e, n) {
  const i = as(),
    r = xEl(t, e);
  let s = !1;
  return jn(() => {
    s || !n() || (s = !0, ws(() => {
      i.experimentService.getLayerParam(t, e, {
        disableExposureLog: !1
      });
    }));
  }), r;
}