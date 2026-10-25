var Hrt,
  Jlr,
  pnp,
  mnp,
  gnp,
  z2,
  h8n = W({
    "inlineDiffController.js"() {
      "use strict";

      I(), gn(), xo(), Hr(), we(), qn(), Ui(), eo(), ut(), wi(), Sn(), dn(), nt(), Na(), sd(), Vn(), ap(), us(), ul(), rl(), eh(), u8n(), BTe(), $i(), Ks(), dB(), Dv(), Cc(), kd(), UTe(), Mbe(), yj_(), MN(), IZi(), ya(), wd(), El(), UU(), X$e(), xj_(), Rj_(), Hrt = new Mt("inlineDiffs.activeEditorWithDiffs", !1, {
        type: "boolean",
        description: k(1381, null)
      }), Jlr = new Mt("inlineDiffs.hasInlineDiffsInAnyEditor", !1, {
        type: "boolean",
        description: k(1382, null)
      }), pnp = class extends Ka {
        constructor() {
          super({
            id: inp,
            label: "View All Changes",
            alias: "View All Changes",
            precondition: he.or(mn.editorHasPromptBar.isEqualTo(!0), mn.hasDisplayedDiff)
          });
        }
        async run(e, t, n) {
          if (VEe(e, t)) return;
          const i = e.get(sH),
            r = e.get(hn),
            s = i.getDescriptors().filter(a => a.metadata?.source === Lte);
          if (s.length === 0) return;
          const o = {
            resources: s.map(a => a.uri)
          };
          await r.openEditor(o);
        }
      }, vo(pnp), vo(class extends Ka {
        constructor() {
          super({
            id: _Xt,
            label: "Accept Edits",
            alias: "Accept Edits",
            precondition: Hrt,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.CtrlCmd | ve.Enter,
              weight: 500
            }
          });
        }
        run(t, n, i) {
          if (VEe(t, n)) return;
          const r = t.get(Co),
            s = t.get(jh);
          s.publicLogCapture("Accepted Diff"), s.publicLogCapture("did.edit.accepted", {
            model: Y$e
          }), z2.get(n)?.acceptSuggestion(i, "both");
        }
      }), vo(class extends Ka {
        constructor() {
          super({
            id: Glr,
            label: "Accept Partial Edit",
            alias: "Accept Partial Edit",
            precondition: Hrt,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Ho ? Me.CtrlCmd | Me.Shift | ve.KeyY : Me.CtrlCmd | ve.KeyY,
              weight: 500
            }
          });
        }
        run(t, n, i) {
          if (VEe(t, n)) return;
          t.get(jh).publicLogCapture("Accepted Partial Diff");
          const r = t.get(jh),
            s = t.get(Co),
            o = t.get(_n),
            a = t.get(sH),
            c = t.get(Wn);
          r.publicLogCapture("did.edit.acceptedpartial", {
            model: Y$e
          });
          const l = z2.get(n);
          l && (l.acceptPartialSuggestion(i, "both"), Mj_(n, l, o, a, c));
        }
      }), mnp = class extends Ka {
        constructor() {
          super({
            id: nnp,
            label: "Reject All Edits",
            alias: "Reject All Edits",
            precondition: he.or(mn.editorHasPromptBar.isEqualTo(!0), mn.hasDisplayedDiff),
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.CtrlCmd | ve.Shift | ve.Backspace,
              weight: 500
            }
          });
        }
        run(e, t, n) {
          if (VEe(e, t)) return;
          e.get(jh).publicLogCapture("Rejected Diff");
          const i = e.get(Co),
            r = e.get(hB);
          e.get(jh).publicLogCapture("did.edit.rejected", {
            model: Y$e
          }), e.get(ic).listCodeEditors().forEach(c => {
            z2.get(c)?.rejectSuggestion(n, "both");
            const l = r.getPromptBars();
            if (l.length === 0) return;
            const u = c.getSelection();
            let h;
            if (!u) h = l[l.length - 1].id;else {
              let p = 1 / 0;
              for (const g of l) {
                const f = c.getModel()?.getDecorationRange(g.currentRangeDecorationId);
                if (!f) continue;
                if (f.intersectRanges(u)) {
                  h = g.id;
                  break;
                }
                const v = Math.min(Math.abs(u.startLineNumber - f.startLineNumber), Math.abs(u.endLineNumber - f.endLineNumber));
                v < p && (p = v, h = g.id);
              }
            }
            e.get(Wn).executeCommand(k_n, h), e.get(Wn).executeCommand(cMe, h);
          });
        }
      }, vo(mnp), vo(class extends Ka {
        constructor() {
          super({
            id: bXt,
            label: "Undo Edits",
            alias: "Undo Edits",
            precondition: Hrt,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.CtrlCmd | Me.Shift | ve.Backspace,
              weight: 500
            }
          });
        }
        run(t, n, i) {
          if (VEe(t, n)) return;
          const r = t.get(Co),
            s = t.get(jh),
            o = t.get(hB);
          s.publicLogCapture("Rejected Diff"), s.publicLogCapture("did.edit.rejected", {
            model: Y$e
          }), z2.get(n)?.rejectSuggestion(i, "both");
          const a = o.getPromptBars();
          if (a.length === 0) return;
          const c = n.getSelection();
          let l;
          if (!c) l = a[a.length - 1].id;else {
            let u = 1 / 0;
            for (const h of a) {
              const p = n.getModel()?.getDecorationRange(h.currentRangeDecorationId);
              if (!p) continue;
              if (p.intersectRanges(c)) {
                l = h.id;
                break;
              }
              const g = Math.min(Math.abs(c.startLineNumber - p.startLineNumber), Math.abs(c.endLineNumber - p.endLineNumber));
              g < u && (u = g, l = h.id);
            }
          }
          t.get(Wn).executeCommand(k_n, l), t.get(Wn).executeCommand(cMe, l);
        }
      }), vo(class extends Ka {
        constructor() {
          super({
            id: jlr,
            label: "Reject Partial Edit",
            alias: "Reject Partial Edit",
            precondition: Hrt,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.CtrlCmd | ve.KeyN,
              weight: 500
            }
          });
        }
        run(t, n, i) {
          if (VEe(t, n)) return;
          const r = t.get(jh),
            s = t.get(Co),
            o = t.get(_n),
            a = t.get(QD),
            c = t.get(Wn);
          r.publicLogCapture("Rejected Partial Diff"), r.publicLogCapture("did.edit.rejectedpartial", {
            model: Y$e
          });
          const l = z2.get(n);
          l && l.rejectPartialSuggestion(i, "both");
        }
      }), gnp = class extends Ka {
        constructor() {
          super({
            id: d8n,
            label: "Cancel Edits",
            alias: "Cancel Edits",
            precondition: mn.hasActivelyGeneratingDiff,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.CtrlCmd | Me.Shift | ve.Backspace,
              weight: 600
            }
          });
        }
        run(e, t, n) {
          VEe(e, t) || (e.get(jh).publicLogCapture("Cancelled Diff"), z2.get(t)?.cancelGeneration(n, "both"));
        }
      }, z2 = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(), this._instantiationService = t, this.languageService = n, this._inlineDiffService = r, this._diffChangeSourceRegistry = s, this.commandService = a, this._themeService = c, this.configurationService = l, this.aiService = u, this.cmdKStateService = h, this.experimentService = p, this.diffDecorationVisibilityService = g, this.displayedDiffCache = new Map(), this._editor = e, this.extUri = o.extUri, this._hasDisplayedDiff = mn.hasDisplayedDiff.bindTo(e.contextKeyService), this._hasActivelyGeneratingDiff = mn.hasActivelyGeneratingDiff.bindTo(e.contextKeyService), this._activeEditorWithDiffs = Hrt.bindTo(e.contextKeyService), this._hasInlineDiffsInAnyEditor = Jlr.bindTo(e.contextKeyService), this._showPartialAcceptRejectWidgets = !0, this._showDiffsScheduler = this._register(new sc(() => this.showDiffs(), 100)), this._diffUpdateScheduler = this._register(new sc(() => {
            this.showDiffs(), this.updateContextKeys();
          }, 0));
          const f = rF.inPeekEditor.getValue(i),
            v = mn.inDiffEditor.getValue(i),
            b = mn.isEmbeddedDiffEditor.getValue(i),
            y = v && !b,
            x = this._editor.getDomNode()?.getAttribute("data-uri")?.startsWith("output:");
          !f && !y && !x && (this._register(this._editor.onDidChangeModel(M => {
            for (const D of this.displayedDiffCache.keys()) this.removeDiff(D);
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
        static get(e) {
          return e.getContribution(z2.ID);
        }
        findClosestDiffToCursorId(e, t = "notPromptBar") {
          const n = this._editor.getPosition();
          let i = null,
            r = 1 / 0;
          const s = this._editor.getModel()?.uri,
            o = this._getDiffsForEditor(s).filter(a => t === "both" || t === "promptBar" == (this.cmdKStateService.getPromptBarByDiffId(a.id) !== void 0));
          for (const a of o) {
            const c = this.aiService.inprogressAIGenerations.value.some(p => p.generationUUID === a.metadata?.generationId);
            if (e === 1 && c || e === 2 && !c) continue;
            if (!n) {
              i = a.id;
              break;
            }
            const l = a.currentRange.startLineNumber,
              u = a.currentRange.endLineNumberExclusive,
              h = Math.min(Math.abs(n.lineNumber - l), Math.abs(n.lineNumber - u));
            h < r && (r = h, i = a.id);
          }
          return i || null;
        }
        rejectSuggestion(e, t) {
          if (!this._editor.hasModel()) return;
          const n = e?.id ?? this.findClosestDiffToCursorId(1, t);
          n && this._diffChangeSourceRegistry.reject(n);
        }
        acceptSuggestion(e, t) {
          if (!this._editor.hasModel()) return;
          const n = e?.id ?? this.findClosestDiffToCursorId(1, t);
          n && this._diffChangeSourceRegistry.accept(n);
        }
        acceptPartialSuggestion(e, t) {
          if (!this._editor.hasModel()) return;
          const n = e?.diffId ?? this.findClosestDiffToCursorId(1, t);
          if (!n) return;
          const i = e?.line ? new Yn(e.line(), 1) : this._editor.getPosition();
          if (!i) return;
          const r = this._diffChangeSourceRegistry.getDescriptorById(n);
          if (!r) return;
          const s = eqt(r.descriptor, i);
          s && this._diffChangeSourceRegistry.acceptChange(n, s);
        }
        rejectPartialSuggestion(e, t) {
          if (!this._editor.hasModel()) return;
          const n = e?.diffId ?? this.findClosestDiffToCursorId(1, t);
          if (!n) return;
          const i = e?.line ? new Yn(e.line(), 1) : this._editor.getPosition();
          if (!i) return;
          const r = this.cmdKStateService.getPromptBarByDiffId(n),
            s = this._diffChangeSourceRegistry.getDescriptorById(n);
          if (!s) return;
          const o = eqt(s.descriptor, i);
          o && this._diffChangeSourceRegistry.rejectChange(n, o) && r && (this.commandService.executeCommand(k_n, r.id), this.commandService.executeCommand(cMe, r.id));
        }
        cancelGeneration(e, t) {
          const n = e?.id ?? this.findClosestDiffToCursorId(2, t);
          n && this._diffChangeSourceRegistry.cancel(n);
        }
        shouldSuppressInlineDiffEditorActions() {
          return this.diffDecorationVisibilityService.shouldHideInlineDiffs() && !(this._editor.getIsMultiDiffEditor?.() ?? !1);
        }
        clearDisplayedDiffs() {
          for (const e of this.displayedDiffCache.keys()) this.removeDiff(e);
          this.displayedDiffCache.clear();
        }
        updateContextKeys() {
          if (this.shouldSuppressInlineDiffEditorActions()) {
            this._activeEditorWithDiffs.set(!1), this._hasInlineDiffsInAnyEditor.set(!1), this._hasActivelyGeneratingDiff.set(!1), this._hasDisplayedDiff.set(!1);
            return;
          }
          if (!this._editor.hasModel()) this._activeEditorWithDiffs.set(!1);else {
            const t = this._editor.getModel(),
              n = this._getDiffsForEditor(t.uri);
            this._activeEditorWithDiffs.set(n.length > 0);
          }
          const e = this._diffChangeSourceRegistry.getDescriptors().length > 0;
          this._hasInlineDiffsInAnyEditor.set(e);
        }
        _getDiffsForEditor(e) {
          return e ? this._diffChangeSourceRegistry.getDescriptors().filter(t => xz(t, e)) : [];
        }
        navigateToChange(e, t) {
          if (this.shouldSuppressInlineDiffEditorActions() || !this._editor.hasModel()) return;
          const n = this._editor.getModel(),
            i = n.getLineCount(),
            r = this._getDiffsForEditor(n.uri).flatMap(c => c.changes.map(l => {
              const u = Rnt(c, l),
                h = EZi(c, l, i);
              return {
                startLineNumber: u.startLineNumber,
                endLineNumber: u.endLineNumber,
                widgetLine: h
              };
            })).sort((c, l) => c.startLineNumber - l.startLineNumber);
          if (r.length === 0) return;
          let s;
          if (t !== void 0) s = t - 1;else {
            const c = this._editor.getPosition();
            if (!c) return;
            s = r.findIndex(l => c.lineNumber >= l.startLineNumber && c.lineNumber <= l.endLineNumber || c.lineNumber === l.widgetLine);
          }
          if (s === -1) {
            const c = this._editor.getPosition();
            if (!c) return;
            if (e === "next") s = r.findIndex(l => l.startLineNumber > c.lineNumber), s === -1 && r.length > 0 && (s = 0);else {
              s = -1;
              for (let l = r.length - 1; l >= 0; l--) if (r[l].endLineNumber < c.lineNumber) {
                s = l;
                break;
              }
              s === -1 && r.length > 0 && (s = r.length - 1);
            }
          } else e === "next" ? s = (s + 1) % r.length : s = (s - 1 + r.length) % r.length;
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
          const e = this._editor.getModel().uri,
            t = this.aiService.inprogressAIGenerations.value,
            n = this._getDiffsForEditor(e);
          let i = !1;
          for (const s of n) {
            const a = t.some(c => c.generationUUID === s.metadata?.generationId) && !0;
            i = i || a, this.showDiff(s, a);
          }
          for (const s of this.displayedDiffCache.keys()) n.some(o => o.id === s) || this.removeDiff(s);
          i ? this._hasActivelyGeneratingDiff.set(!0) : this._hasActivelyGeneratingDiff.set(!1), n.filter(s => this.cmdKStateService.getPromptBarByDiffId(s.id) === void 0).length > 0 ? this._hasDisplayedDiff.set(!0) : this._hasDisplayedDiff.set(!1);
        }
        getZoneWidgets(e, t) {
          if (!this._editor.hasModel()) return [];
          if (!this.shouldDisplayRemovedLineZones()) {
            for (const o of t) o.dispose();
            return [];
          }
          if (e.metadata?.hideDeletionViewZones) {
            for (const o of t) o.dispose();
            return [];
          }
          if (e.metadata?.hideDecorations) {
            for (const o of t) o.dispose();
            return [];
          }
          if (this._editor.getIsMultiDiffEditor?.()) return [];
          const n = this.configurationService.getValue(o3t) ?? C_n,
            i = this.experimentService.getDynamicConfig("inline_diff_performance_config", {
              disableExposureLog: !1
            })?.maxDecorations ?? 100;
          if (n && e.changes.length > i) {
            for (const o of t) o.dispose();
            return [];
          }
          const r = [],
            s = [];
          try {
            for (const o of e.changes) {
              if (o.removedTextLines.length === 0 || o.indentation) continue;
              let a = e.currentRange.startLineNumber + o.addedRange.startLineNumber - 1 - 1,
                c;
              a === 0 ? c = 1 : c = this._editor.getModel().getLineMaxColumn(a);
              const l = `${o.removedLinesOriginalRange.startLineNumber}-${o.removedLinesOriginalRange.endLineNumberExclusive}`,
                u = {
                  lineNumber: a,
                  column: c
                };
              let h = !1;
              for (const g of t) g.id === l && (h = !0, g.updatePosition(u), r.push(g), s.push(l));
              const p = [];
              if (e.originalLineTokens) for (const g of o.removedTextLines) {
                const f = e.originalLineTokens.find(v => v.text === g);
                p.push(f);
              }
              if (!h) {
                const g = new Zlr(l, this._editor, o.removedTextLines, p, o.relativeInnerChanges, u, this.languageService, this._themeService, this.configurationService);
                g.showWidget(), r.push(g);
              }
            }
          } catch (o) {
            console.error("Error creating removed lines widgets!", o);
          }
          for (const o of t) s.includes(o.id) || o.dispose();
          return r;
        }
        setShowPartialAcceptRejectWidgets(e) {
          this._showPartialAcceptRejectWidgets = e, this._diffUpdateScheduler.schedule();
        }
        shouldDisplayRemovedLineZones() {
          return !0;
        }
        shouldRenderPartialWidgets() {
          return this._showPartialAcceptRejectWidgets;
        }
        getRemovedNumLinesInRange(e, t) {
          let n = 0;
          for (const i of this.displayedDiffCache.get(e)?.zoneWidgets ?? []) {
            const r = i.position?.lineNumber;
            r !== void 0 && r >= t.startLineNumber && r <= t.endLineNumber && (n += i.getHeightInLines());
          }
          return n;
        }
        showDiff(e, t) {
          try {
            const n = this.displayedDiffCache.get(e.id);
            let i = [];
            n && (i = n.zoneWidgets);
            let r = n?.partialWidgets ?? [];
            const s = this.getZoneWidgets(e, i),
              o = t ? [] : e.changes,
              a = this.configurationService.getValue(o3t) ?? C_n,
              c = this.experimentService.getDynamicConfig("inline_diff_performance_config", {
                disableExposureLog: !1
              })?.maxDecorations ?? 100,
              l = a && e.changes.length > c;
            l && this._inlineDiffService.notifySuppressedDiffVisible(e.id);
            const h = this._editor.getIsMultiDiffEditor?.() ?? !1 ? !1 : e.metadata?.hideDecorations ?? !1,
              p = this.shouldRenderPartialWidgets() && !t && !l && !h;
            if (!p && r.length > 0) {
              for (const g of r) g.dispose();
              r = [];
            }
            if (p) {
              const g = this._editor.getModel();
              if (!g) return;
              const f = g.getLineCount(),
                v = new Set(o.map(y => EZi(e, y, f))),
                b = [];
              for (const y of r) v.has(y.line()) || b.push(y);
              for (const y of b) y.dispose();
              r = r.filter(y => v.has(y.line()));
              for (const y of v) r.find(E => E.line() === y) || r.push(this._instantiationService.createInstance(tQ, e.id + "-partial" + zn(), e.id, e.metadata?.composerId, y, this._editor));
            }
            this.displayedDiffCache.set(e.id, {
              zoneWidgets: s,
              partialWidgets: r
            });
          } catch (n) {
            console.error(n);
            const i = this.displayedDiffCache.get(e.id);
            if (i) {
              for (const r of i.partialWidgets) r.dispose();
              for (const r of i.zoneWidgets) r.dispose();
            }
            this.displayedDiffCache.delete(e.id);
          }
        }
        removeDiff(e) {
          const t = this.displayedDiffCache.get(e);
          if (t) {
            for (const n of t.partialWidgets) n.dispose();
            for (const n of t.zoneWidgets) n.dispose();
            this.displayedDiffCache.delete(e);
          }
        }
        focusOnCurrentChange(e) {
          if (!this._editor.hasModel()) return;
          const t = this._editor.getModel(),
            n = t.getLineCount(),
            i = this._getDiffsForEditor(t.uri).flatMap(s => s.changes.map(o => {
              const a = Rnt(s, o);
              return {
                startLineNumber: a.startLineNumber,
                endLineNumber: a.endLineNumber,
                widgetLine: EZi(s, o, n)
              };
            })).sort((s, o) => s.startLineNumber - o.startLineNumber);
          if (i.length === 0) return;
          const r = i[e - 1];
          if (r) {
            const s = r.widgetLine;
            this._editor.setPosition({
              lineNumber: s,
              column: 1
            }), this._editor.revealLineInCenter(s);
          }
        }
        dispose() {
          for (const [e, t] of this.displayedDiffCache.entries()) {
            for (const n of t.partialWidgets) n.dispose();
            for (const n of t.zoneWidgets) n.dispose();
          }
          this.displayedDiffCache.clear(), super.dispose();
        }
      }, z2.ID = "editor.contrib.inlineDiffController", z2 = re([C(1, wt), C(2, gc), C(3, Tn), C(4, QD), C(5, sH), C(6, xa), C(7, Wn), C(8, Gr), C(9, qt), C(10, ju), C(11, hB), C(12, zr), C(13, jhe)], z2), vp(z2.ID, z2, 3), vo(gnp), vo(class extends Ka {
        constructor() {
          super({
            id: Vlr,
            label: "Go to Next Change",
            alias: "Go to Next Change",
            precondition: Hrt,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.Alt | ve.KeyJ,
              weight: 100
            }
          });
        }
        run(t, n) {
          VEe(t, n) || z2.get(n)?.navigateToChange("next");
        }
      }), vo(class extends Ka {
        constructor() {
          super({
            id: qlr,
            label: "Go to Previous Change",
            alias: "Go to Previous Change",
            precondition: Hrt,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.Alt | ve.KeyK,
              weight: 100
            }
          });
        }
        run(t, n) {
          VEe(t, n) || z2.get(n)?.navigateToChange("previous");
        }
      }), vo(class extends Ka {
        constructor() {
          super({
            id: yXt,
            label: "Go to Previous Diff File",
            alias: "Go to Previous Diff File",
            precondition: Jlr,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.Alt | ve.KeyH,
              weight: 1100
            }
          });
        }
        async run(t, n) {
          if (VEe(t, n)) return;
          const i = t.get(hn),
            r = t.get(sH),
            s = t.get(Qs),
            o = hnp(i, n),
            c = r.getDescriptors().filter(y => y.metadata?.source === Lte).filter(y => !s.isWorktreeComposer(y.metadata?.composerId)).filter(y => !QLe(y.uri)).map(y => ({
              uri: y.uri,
              currentRange: y.currentRange,
              composerMetadata: y.metadata?.composerId ? {
                composerId: y.metadata.composerId
              } : void 0,
              createdAt: y.metadata?.createdAt,
              hideDecorations: y.metadata?.hideDecorations
            })).filter(y => !y.hideDecorations),
            l = n.getModel()?.uri,
            u = dnp(l, c),
            h = u ? c.filter(y => y.composerMetadata?.composerId === u) : c,
            p = Qlr(h.slice());
          if (!l || p.length === 0) return;
          let g;
          const f = p.findIndex(y => Sl.isEqual(y, l));
          f === -1 ? g = p.length - 1 : (g = f - 1, g < 0 && (g = p.length - 1));
          const v = p[g];
          o !== void 0 ? await i.openEditor({
            resource: v
          }, o) : await i.openEditor({
            resource: v
          });
          const b = i.activeTextEditorControl;
          Wp(b) && (b.focus(), z2.get(b)?.focusOnCurrentChange(1));
        }
      }), vo(class extends Ka {
        constructor() {
          super({
            id: SXt,
            label: "Go to Next Diff File",
            alias: "Go to Next Diff File",
            precondition: Jlr,
            kbOpts: {
              kbExpr: mn.editorTextFocus,
              primary: Me.Alt | ve.KeyL,
              weight: 1100
            }
          });
        }
        async run(t, n) {
          if (VEe(t, n)) return;
          const i = t.get(hn),
            r = t.get(sH),
            s = t.get(Qs),
            o = hnp(i, n),
            c = r.getDescriptors().filter(y => y.metadata?.source === Lte).filter(y => !s.isWorktreeComposer(y.metadata?.composerId)).filter(y => !QLe(y.uri)).map(y => ({
              uri: y.uri,
              currentRange: y.currentRange,
              composerMetadata: y.metadata?.composerId ? {
                composerId: y.metadata.composerId
              } : void 0,
              createdAt: y.metadata?.createdAt,
              hideDecorations: y.metadata?.hideDecorations
            })).filter(y => !y.hideDecorations),
            l = n.getModel()?.uri,
            u = dnp(l, c),
            h = u ? c.filter(y => y.composerMetadata?.composerId === u) : c,
            p = Qlr(h.slice());
          if (!l || p.length === 0) return;
          let g;
          const f = p.findIndex(y => Sl.isEqual(y, l));
          f === -1 ? g = 0 : (g = f + 1, g >= p.length && (g = 0));
          const v = p[g];
          o !== void 0 ? await i.openEditor({
            resource: v
          }, o) : await i.openEditor({
            resource: v
          });
          const b = i.activeTextEditorControl;
          Wp(b) && (b.focus(), z2.get(b)?.focusOnCurrentChange(1));
        }
      });
    }
  }),
  Dj_ = W({
    "loadingSpinner.css"() {}
  }),
  Y9o,
  eur,
  Mye,
  S2e = W({
    "loadingSpinner.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Dj_(), Y9o = Et("<div>"), eur = e => (() => {
        var t = Y9o();
        return Boe(t, Fk({
          get class() {
            return "cursorLoadingBackground" + (e.onInputBackground ? " cursorLoadingInputBackground" : "") + (e.speed === "slow" ? " cursorLoadingBackgroundSlow" : "") + (e.speed === "medium" ? " cursorLoadingBackgroundMedium" : "") + (e.class ? ` ${e.class}` : "");
          }
        }, () => e.extras), !1, !1), t;
      })(), Mye = e => (() => {
        var t = Y9o();
        return Boe(t, Fk({
          get class() {
            return "cursorLoadingBackground cursorLoadingBackgroundSubtle" + (e.onInputBackground ? " cursorLoadingInputBackground cursorLoadingInputBackgroundSubtle" : "") + (e.onPrimaryButton ? " cursorLoadingBackgroundLight cursorLoadingBackgroundSubtleLight" : "") + (e.small ? " cursorLoadingBackgroundSmall" : "") + (e.speed === "slow" ? " cursorLoadingBackgroundSlow" : "") + (e.speed === "medium" ? " cursorLoadingBackgroundMedium" : "") + (e.class ? ` ${e.class}` : "") + " shrink-0";
          }
        }, () => e.extras), !1, !1), t;
      })();
    }
  }),
  fnp = W({
    "button.css"() {}
  });
function Od(e) {
  const {
      showHover: t,
      hideHover: n
    } = eQ({
      delay: e.nonReactiveHintTextDelay ?? 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    i = He(() => e.disabled && e.disabledHintText ? e.disabledHintText : e.hintText),
    [r, s] = $t(void 0),
    o = $rt(r),
    [a, c] = $t(!1),
    [l, u] = $t(!1);
  il(() => {
    u(!0);
  }), sn(() => {
    if (!l()) {
      c(!1);
      return;
    }
    const p = e.disabled !== !0 && e.isLoading !== !0 && (e.onClick !== void 0 || e.onMouseDown !== void 0);
    c(p);
  });
  const h = He(() => e.showDropdownButton && (o().width > 160 || e.relativeDropdownButton));
  return (() => {
    var p = _np(),
      g = p.firstChild,
      f = g.firstChild;
    return p.addEventListener("keydown", v => {
      e.disabled || e.tabFocusable && !e.isLoading && (v.key === "Enter" || v.key === " ") && !v.shiftKey && (v.preventDefault(), (e.onClick ?? e.onMouseDown)?.(v));
    }), p.addEventListener("contextmenu", v => e.onContextMenu?.(v)), p.addEventListener("mouseleave", () => {
      e.onMouseLeave?.(), i() && n();
    }), p.addEventListener("mouseenter", v => {
      e.onMouseEnter?.(v), i() && t(v, i());
    }), p.addEventListener("mousedown", v => !e.isLoading && !e.disabled && e.onMouseDown?.(v)), p.addEventListener("click", v => !e.isLoading && !e.disabled && e.onClick?.(v)), ou(v => {
      s(v), e.setRef?.(v);
    }, p), Fe(p, _e(Dt, {
      get when() {
        return e.leftContent || e.codicon || e.isLoading || e.showLoadingSpinner;
      },
      get children() {
        var v = vnp();
        return Fe(v, () => e.leftContent ?? _e(Dt, {
          get when() {
            return e.isLoading || e.showLoadingSpinner;
          },
          get fallback() {
            return (() => {
              var b = tur();
              return Dn(y => {
                var w = `${Ft.asClassName(e.codicon)} !text-[10px] opacity-70 !overflow-visible ${e.iconClass}`,
                  E = {
                    ...e.textStyle,
                    ...e.iconStyle
                  };
                return w !== y.e && Ki(b, y.e = w), y.t = Oa(b, E, y.t), y;
              }, {
                e: void 0,
                t: void 0
              }), b;
            })();
          },
          get children() {
            return _e(Mye, {
              get onPrimaryButton() {
                return (e.variant ?? "primary") === "primary";
              }
            });
          }
        })), Dn(b => Oa(v, {
          width: "14px",
          ...e.iconWrapperStyle
        }, b)), v;
      }
    }), g), Fe(f, () => e.children), Fe(g, _e(Dt, {
      get when() {
        return e.keybinding;
      },
      children: v => (() => {
        var b = bnp();
        return Fe(b, v), b;
      })()
    }), null), Fe(p, _e(Dt, {
      get when() {
        return e.rightCodicon;
      },
      children: v => (() => {
        var b = tur();
        return Dn(y => {
          var w = `${Ft.asClassName(v())} !text-[12px] opacity-70 !overflow-visible ${e.rightIconClass ?? ""}`,
            E = {
              ...e.textStyle,
              ...e.iconStyle
            };
          return w !== y.e && Ki(b, y.e = w), y.t = Oa(b, E, y.t), y;
        }, {
          e: void 0,
          t: void 0
        }), b;
      })()
    }), null), Fe(p, _e(Dt, {
      get when() {
        return h();
      },
      get children() {
        var v = tur();
        return v.addEventListener("click", b => {
          b.stopPropagation(), e.onDropdownClick?.(b);
        }), Dn(() => Ki(v, `codicon codicon-drop-down-button !text-[16px] h-[100%] box-border opacity-80 hover:opacity-100 transition-opacity duration-100 !flex items-center justify-end pr-1 ${e.relativeDropdownButton ? "ml-[-2px]" : "absolute right-1 top-1/2 -translate-y-1/2 w-[24px]"}`)), v;
      }
    }), null), Dn(v => {
      var b = e["aria-label"],
        y = e.title,
        w = e.id,
        E = {
          "font-size": "12px",
          "line-height": "16px",
          "box-sizing": "border-box",
          "min-height": "20px",
          opacity: e.disabled ? .5 : void 0,
          position: h() ? "relative" : void 0,
          "padding-right": h() ? "0px" : void 0,
          ...e.style
        },
        x = e.tabFocusable ? 0 : void 0,
        A = e.isLoading,
        M = e.disabled,
        D = a() ? "true" : "false",
        L = ["flex flex-nowrap items-center justify-center gap-[4px] px-[6px] rounded cursor-pointer whitespace-nowrap shrink-0", e.variant === "outline" ? "anysphere-outline-button" : e.variant === "secondary" ? "anysphere-secondary-button" : e.variant === "text" ? "anysphere-text-button" : e.variant === "danger" ? "anysphere-danger-button" : e.variant === "focus-outline" ? "anysphere-focus-outline-button" : "anysphere-button", e.tabFocusable ? "tab-focusable" : "", e.isPulsing ? "anysphere-button-pulse" : "", e.class].join(" "),
        O = {
          ...e.textStyle
        };
      return b !== v.e && Bs(p, "aria-label", v.e = b), y !== v.t && Bs(p, "title", v.t = y), w !== v.a && Bs(p, "id", v.a = w), v.o = Oa(p, E, v.o), x !== v.i && Bs(p, "tabindex", v.i = x), A !== v.n && Bs(p, "data-loading", v.n = A), M !== v.s && Bs(p, "data-disabled", v.s = M), D !== v.h && Bs(p, "data-click-ready", v.h = D), L !== v.r && Ki(p, v.r = L), v.d = Oa(f, O, v.d), v;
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
    }), p;
  })();
}
var vnp,
  tur,
  _np,
  bnp,
  Jw = W({
    "button.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Ar(), Cae(), vEt(), S2e(), fnp(), vnp = Et('<div class="flex items-center justify-center shrink-0">'), tur = Et("<span>"), _np = Et('<div><span class="inline-flex items-baseline gap-[2px] min-w-0 overflow-hidden"><span class=truncate>'), bnp = Et('<span class="text-[10px] opacity-50 keybinding-font-settings shrink-0">');
    }
  });
function iI(e) {
  const n = xr().experimentService.getFeatureGateProperty(e);
  return Bk(n);
}
function p8n(e, t) {
  const n = xr(),
    i = iI(e);
  let r = !1;
  return sn(() => {
    r || !t() || (r = !0, yr(() => {
      n.experimentService.checkFeatureGate(e, {
        disableExposureLog: !1
      });
    }));
  }), i;
}
function CXt(e, t) {
  const i = xr().experimentService.getExperimentParamProperty(e, t);
  return Bk(i);
}
function _Et(e, t, n) {
  const i = xr(),
    r = CXt(e, t);
  let s = !1;
  return sn(() => {
    s || !n() || (s = !0, yr(() => {
      i.experimentService.getExperimentParam(e, t, {
        disableExposureLog: !1
      });
    }));
  }), r;
}
function ynp(e, t) {
  const n = xr(),
    i = n.instantiationService.invokeFunction(p => p.get(w8)),
    r = new Set(),
    [s, o] = $t(0),
    a = () => {
      o(p => p + 1);
    },
    c = n.cursorAuthenticationService.onDidChangeAccessToken(a),
    l = i.onDidRefreshStatsigIdentity(a);
  Rn(() => {
    c.dispose(), l.dispose();
  });
  const u = He(() => (s(), n.cursorAuthenticationService.getCurrentAuthId())),
    h = He(() => {
      s();
      const p = u();
      return p !== void 0 && i.isInitializedForIdentity(p);
    });
  return sn(() => {
    const p = u();
    p === void 0 || r.has(p) || !e() || !h() || (r.add(p), yr(t));
  }), h;
}
function Snp(e, t, n) {
  const i = xr(),
    r = CXt(e, t),
    s = ynp(n, () => {
      i.experimentService.getExperimentParam(e, t, {
        disableExposureLog: !1
      });
    });
  return {
    value: r,
    isIdentityReady: s
  };
}
function Pj_(e, t) {
  const n = xr(),
    i = iI(e),
    r = ynp(t, () => {
      n.experimentService.checkFeatureGate(e, {
        disableExposureLog: !1
      });
    });
  return {
    value: i,
    isIdentityReady: r
  };
}
function Lj_(e, t, n) {
  const i = _Et(e, t, n);
  return He(() => n() && i() === !0);
}
function X9o(e, t) {
  const i = xr().experimentService.getLayerParamProperty(e, t);
  return Bk(i);
}
function Nj_(e, t, n) {
  const i = xr(),
    r = X9o(e, t);
  let s = !1;
  return sn(() => {
    s || !n() || (s = !0, yr(() => {
      i.experimentService.getLayerParam(e, t, {
        disableExposureLog: !1
      });
    }));
  }), r;
}