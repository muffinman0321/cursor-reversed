var yxb = class extends Ka {
    constructor() {
      super({
        id: Ahs,
        label: De(1330, "Jump to next inline edit"),
        precondition: Xb.inlineEditVisible,
        menuOpts: [{
          menuId: Le.InlineEditsActions,
          title: k(1319, null),
          group: "primary",
          order: 1,
          when: Xb.cursorAtInlineEdit.toNegated()
        }],
        kbOpts: {
          primary: ve.Tab,
          weight: 201,
          kbExpr: he.and(Xb.inlineEditVisible, mn.tabMovesFocus.toNegated(), Um.Visible.toNegated(), mn.hoverFocused.toNegated(), Xb.tabShouldJumpToInlineEdit)
        }
      });
    }
    async run(e, t) {
      const n = F1.get(t);
      n && n.jump();
    }
  },
  Sxb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.acceptNextInlineEditPart",
        label: De(1331, "Accept Next Inline Edit Part"),
        precondition: he.and(mn.writable, Xb.inlineEditVisible),
        kbOpts: {
          weight: 101,
          kbExpr: he.and(mn.writable, Xb.inlineEditVisible)
        }
      });
    }
    async run(e, t) {
      const n = F1.get(t);
      await n?.model.get()?.acceptNextInlineEditPart(n.editor);
    }
  },
  dPp = class nQm extends Ka {
    constructor() {
      super({
        id: nQm.ID,
        label: De(1332, "Hide Inline Suggestion"),
        precondition: he.or(Xb.inlineSuggestionVisible, Xb.inlineEditVisible),
        kbOpts: {
          weight: 190,
          primary: ve.Escape
        },
        menuOpts: [{
          menuId: Le.InlineEditsActions,
          title: k(1320, null),
          group: "primary",
          order: 3
        }]
      });
    }
    async run(t, n) {
      const i = F1.getInFocusedEditorOrParent(t);
      Gh(r => {
        i?.model.get()?.stop("explicitCancel", r);
      }), i?.editor.focus();
    }
  };
dPp.ID = Rhs;
var Rzo = dPp,
  hPp = class iQm extends Ka {
    constructor() {
      super({
        id: iQm.ID,
        label: De(1333, "Toggle Inline Suggestions Show Collapsed"),
        precondition: he.true()
      });
    }
    async run(t, n) {
      const i = t.get(qt),
        r = i.getValue("editor.inlineSuggest.edits.showCollapsed");
      i.updateValue("editor.inlineSuggest.edits.showCollapsed", !r);
    }
  };
hPp.ID = N1i;
var kxb = hPp;
rs.registerKeybindingRule({
  id: Rzo.ID,
  weight: -1,
  primary: ve.Escape,
  secondary: [Me.Shift | ve.Escape],
  when: he.and(Xb.inInlineEditsPreviewEditor)
});
var pPp = class rQm extends vt {
  constructor() {
    super({
      id: rQm.ID,
      title: k(1321, null),
      f1: !1,
      precondition: void 0,
      menu: [{
        id: Le.InlineSuggestionToolbar,
        group: "secondary",
        order: 10
      }],
      toggled: he.equals("config.editor.inlineSuggest.showToolbar", "always")
    });
  }
  async run(t) {
    const n = t.get(qt),
      r = n.getValue("editor.inlineSuggest.showToolbar") === "always" ? "onHover" : "always";
    n.updateValue("editor.inlineSuggest.showToolbar", r);
  }
};
pPp.ID = "editor.action.inlineSuggest.toggleAlwaysShowToolbar";
var wxb = pPp,
  Cxb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.dev.extractRepro",
        label: k(1322, null),
        alias: "Developer: Inline Suggest Extract Repro",
        precondition: Xb.inlineEditVisible
      });
    }
    async run(e, t) {
      const n = e.get(Fu),
        r = F1.get(t)?.model.get();
      if (!r) return;
      const s = r.extractReproSample(),
        a = ry(JSON.stringify({
          inlineCompletion: s.inlineCompletion
        }, null, 4)).map(l => "// " + l).join(`
`),
        c = `${s.documentValue}

// <json>
${a}
// </json>
`;
      return await n.writeText(c), {
        reproCase: c
      };
    }
  };
I(), Jt(), kg(), we(), Ya(), rr(), El(), Eve(), U1i(), P5(), ut(), Hp(), nt(), lo(), ap(), VHi();
var Txb = class {
    constructor(e, t, n) {
      this.owner = e, this.range = t, this.controller = n;
    }
    isValidForHoverAnchor(e) {
      return e.type === 1 && this.range.startColumn <= e.range.startColumn && this.range.endColumn >= e.range.endColumn;
    }
  },
  Mzo = class {
    constructor(e, t, n, i, r, s) {
      this._editor = e, this._languageService = t, this._openerService = n, this.accessibilityService = i, this._instantiationService = r, this._telemetryService = s, this.hoverOrdinal = 4;
    }
    suggestHoverAnchor(e) {
      const t = F1.get(this._editor);
      if (!t) return null;
      const n = e.target;
      if (n.type === 8) {
        const i = n.detail;
        if (t.shouldShowHoverAtViewZone(i.viewZoneId)) return new Q5t(1e3, this, _t.fromPositions(this._editor.getModel().validatePosition(i.positionBefore || i.position)), e.event.posx, e.event.posy, !1);
      }
      if (n.type === 7 && t.shouldShowHoverAt(n.range)) return new Q5t(1e3, this, n.range, e.event.posx, e.event.posy, !1);
      if (n.type === 6 && n.detail.mightBeForeignElement && t.shouldShowHoverAt(n.range)) return new Q5t(1e3, this, n.range, e.event.posx, e.event.posy, !1);
      if (n.type === 9 && n.element) {
        const i = Oet.getWarningWidgetContext(n.element);
        if (i && t.shouldShowHoverAt(i.range)) return new Q5t(1e3, this, i.range, e.event.posx, e.event.posy, !1);
      }
      return null;
    }
    computeSync(e, t) {
      if (this._editor.getOption(64).showToolbar !== "onHover") return [];
      const n = F1.get(this._editor);
      return n && n.shouldShowHoverAt(e.range) ? [new Txb(this, e.range, n)] : [];
    }
    renderHoverParts(e, t) {
      const n = new We(),
        i = t[0];
      this.accessibilityService.isScreenReaderOptimized() && !this._editor.getOption(8) && n.add(this.renderScreenReaderText(e, i));
      const r = i.controller.model.get(),
        s = document.createElement("div");
      e.fragment.appendChild(s), n.add(aw((a, c) => {
        const l = c.add(this._instantiationService.createInstance(Oue.hot.read(a), this._editor, !1, Nw(null), r.selectedInlineCompletionIndex, r.inlineCompletionsCount, r.activeCommands, r.warning, () => {
          e.onContentsChanged();
        }));
        s.replaceChildren(l.getDomNode());
      })), r.triggerExplicitly();
      const o = {
        hoverPart: i,
        hoverElement: s,
        dispose() {
          n.dispose();
        }
      };
      return new AXe([o]);
    }
    getAccessibleContent(e) {
      return k(1346, null);
    }
    renderScreenReaderText(e, t) {
      const n = new We(),
        i = ze,
        r = i("div.hover-row.markdown-hover"),
        s = Ze(r, i("div.hover-contents", {
          "aria-live": "assertive"
        })),
        o = new b2({
          editor: this._editor
        }, this._languageService, this._openerService),
        a = c => {
          const l = k(1347, null),
            u = n.add(o.render(new Lc().appendText(l).appendCodeblock("text", c), {
              asyncRenderCallback: () => {
                s.className = "hover-contents code-hover-contents", e.onContentsChanged();
              }
            }));
          s.replaceChildren(u.element);
        };
      return n.add(Kc(c => {
        const l = t.controller.model.read(c)?.primaryGhostText.read(c);
        if (l) {
          const u = this._editor.getModel().getLineContent(l.lineNumber);
          a(l.renderForScreenReader(u));
        } else Cp(s);
      })), e.fragment.appendChild(r), n;
    }
  };
Mzo = re([C(1, gc), C(2, zs), C(3, Cm), C(4, wt), C(5, jh)], Mzo), I(), Ct(), kd(), dn(), we(), tG(), tkn(), ut();
var Exb = class {
    constructor() {
      this.type = "view", this.priority = 95, this.name = "inline-completions", this.when = he.or(Xb.inlineSuggestionVisible, Xb.inlineEditVisible);
    }
    getProvider(e) {
      const t = e.get(ic),
        n = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
      if (!n) return;
      const i = F1.get(n)?.model.get();
      if (i?.state.get()) return new Ixb(n, i);
    }
  },
  Ixb = class extends Ee {
    constructor(e, t) {
      super(), this._editor = e, this._model = t, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this.id = "inlineCompletions", this.verbositySettingKey = "accessibility.verbosity.inlineCompletions", this.options = {
        language: this._editor.getModel()?.getLanguageId() ?? void 0,
        type: "view"
      };
    }
    provideContent() {
      const e = this._model.state.get();
      if (!e) throw new Error("Inline completion is visible but state is not available");
      if (e.kind === "ghostText") {
        const t = this._model.textModel.getLineContent(e.primaryGhostText.lineNumber),
          n = e.primaryGhostText.renderForScreenReader(t);
        if (!n) throw new Error("Inline completion is visible but ghost text is not available");
        return t + n;
      } else {
        const t = new svt(this._model.textModel),
          n = jDp.fromTextEdit(new wee(e.edits), t);
        return k(1353, null) + `
` + n.humanReadablePatch(t.getLines());
      }
    }
    provideNextContent() {
      this._model.next().then(() => this._onDidChangeContent.fire());
    }
    providePreviousContent() {
      this._model.previous().then(() => this._onDidChangeContent.fire());
    }
    onClose() {
      this._model.stop(), this._editor.focus();
    }
  };
I(), we(), Ya(), wi(), nt(), Vp(), Ih();
var eot = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = t, eot.isFirst && (eot.isFirst = !1, this.instantiationService.createInstance(Dzo));
  }
};
eot.ID = "editor.contrib.inlineEditsAdapter", eot.isFirst = !0, eot = re([C(1, wt)], eot);
var Dzo = class extends Ee {
  constructor(e, t) {
    super(), this._languageFeaturesService = e, this._commandService = t;
    const n = S6("didChangeSignal", this._languageFeaturesService.inlineEditProvider.onDidChange);
    this._register(aw((i, r) => {
      n.read(i), r.add(this._languageFeaturesService.inlineCompletionsProvider.register("*", {
        async provideInlineCompletions(s, o, a, c) {
          if (!a.includeInlineEdits) return;
          const l = e.inlineEditProvider.all(s),
            h = (await Promise.all(l.map(async p => {
              const g = await p.provideInlineEdit(s, {
                triggerKind: Has.Automatic,
                requestUuid: a.requestUuid
              }, c);
              if (g) return {
                result: g,
                provider: p
              };
            }))).filter(p => !!p);
          return {
            edits: h,
            items: h.map(p => ({
              range: p.result.range,
              showRange: p.result.showRange,
              insertText: p.result.text,
              command: p.result.accepted,
              shownCommand: p.result.shown,
              action: p.result.action,
              isInlineEdit: !0,
              edit: p.result
            })),
            commands: h.flatMap(p => p.result.commands ?? []),
            enableForwardStability: !0
          };
        },
        handleRejection: (s, o) => {
          o.edit.rejected && this._commandService.executeCommand(o.edit.rejected.id, ...(o.edit.rejected.arguments ?? []));
        },
        freeInlineCompletions(s) {
          for (const o of s.edits) o.provider.freeInlineEdit(o.result);
        },
        toString() {
          return "InlineEditsAdapter";
        }
      }));
    }));
  }
};
Dzo = re([C(0, sl), C(1, Wn)], Dzo), vp(eot.ID, eot, 3), vp(F1.ID, hDp(F1.hot), 3), vo(mxb), vo(gxb), Hc(new fxb()), vo(hxb), vo(pxb), vo(vxb), vo(_xb), vo(bxb), vo(kxb), vo(Rzo), vo(Sxb), vo(yxb), Ye(wxb), vo(Cxb), RXe.register(Mzo), TB.register(new Exb()), wHi(), I(), gn(), ii(), kg(), we(), wve(), Cc(), rr(), El(), jl(), pkn(), UU(), ut(), dn(), wHi(), Qkt(), Ih(), Av();
var Y2e = class {
  constructor(e, t, n, i) {
    this.textModelResolverService = t, this.languageService = n, this.languageFeaturesService = i, this.toUnhook = new We(), this.toUnhookForKeyboard = new We(), this.currentWordAtPosition = null, this.previousPromise = null, this.editor = e, this.linkDecorations = this.editor.createDecorationsCollection();
    const r = new o9t(e);
    this.toUnhook.add(r), this.toUnhook.add(r.onMouseMoveOrRelevantKeyDown(([s, o]) => {
      this.startFindDefinitionFromMouse(s, o ?? void 0);
    })), this.toUnhook.add(r.onExecute(s => {
      this.isEnabled(s) && this.gotoDefinition(s.target.position, s.hasSideBySideModifier).catch(o => {
        Vr(o);
      }).finally(() => {
        this.removeLinkDecorations();
      });
    })), this.toUnhook.add(r.onCancel(() => {
      this.removeLinkDecorations(), this.currentWordAtPosition = null;
    }));
  }
  static get(e) {
    return e.getContribution(Y2e.ID);
  }
  async startFindDefinitionFromCursor(e) {
    await this.startFindDefinition(e), this.toUnhookForKeyboard.add(this.editor.onDidChangeCursorPosition(() => {
      this.currentWordAtPosition = null, this.removeLinkDecorations(), this.toUnhookForKeyboard.clear();
    })), this.toUnhookForKeyboard.add(this.editor.onKeyDown(t => {
      t && (this.currentWordAtPosition = null, this.removeLinkDecorations(), this.toUnhookForKeyboard.clear());
    }));
  }
  startFindDefinitionFromMouse(e, t) {
    if (e.target.type === 9 && this.linkDecorations.length > 0) return;
    if (!this.editor.hasModel() || !this.isEnabled(e, t)) {
      this.currentWordAtPosition = null, this.removeLinkDecorations();
      return;
    }
    const n = e.target.position;
    this.startFindDefinition(n);
  }
  async startFindDefinition(e) {
    this.toUnhookForKeyboard.clear();
    const t = e ? this.editor.getModel()?.getWordAtPosition(e) : null;
    if (!t) {
      this.currentWordAtPosition = null, this.removeLinkDecorations();
      return;
    }
    if (this.currentWordAtPosition && this.currentWordAtPosition.startColumn === t.startColumn && this.currentWordAtPosition.endColumn === t.endColumn && this.currentWordAtPosition.word === t.word) return;
    this.currentWordAtPosition = t;
    const n = new ikn(this.editor, 15);
    this.previousPromise && (this.previousPromise.cancel(), this.previousPromise = null), this.previousPromise = Vb(s => this.findDefinition(e, s));
    let i;
    try {
      i = await this.previousPromise;
    } catch (s) {
      Vr(s);
      return;
    }
    if (!i || !i.length || !n.validate(this.editor)) {
      this.removeLinkDecorations();
      return;
    }
    const r = i[0].originSelectionRange ? _t.lift(i[0].originSelectionRange) : new _t(e.lineNumber, t.startColumn, e.lineNumber, t.endColumn);
    if (i.length > 1) {
      let s = r;
      for (const {
        originSelectionRange: o
      } of i) o && (s = _t.plusRange(s, o));
      this.addDecoration(s, new Lc().appendText(k(1215, null, i.length)));
    } else {
      const s = i[0];
      return s.uri ? this.textModelResolverService.createModelReference(s.uri).then(o => {
        if (!o.object || !o.object.textEditorModel) {
          o.dispose();
          return;
        }
        const {
            object: {
              textEditorModel: a
            }
          } = o,
          {
            startLineNumber: c
          } = s.range;
        if (c < 1 || c > a.getLineCount()) {
          o.dispose();
          return;
        }
        const l = this.getPreviewValue(a, c, s),
          u = this.languageService.guessLanguageIdByFilepathOrFirstLine(a.uri);
        this.addDecoration(r, l ? new Lc().appendCodeblock(u || "", l) : void 0), o.dispose();
      }) : void 0;
    }
  }
  getPreviewValue(e, t, n) {
    let i = n.range;
    return i.endLineNumber - i.startLineNumber >= Y2e.MAX_SOURCE_PREVIEW_LINES && (i = this.getPreviewRangeBasedOnIndentation(e, t)), i = e.validateRange(i), this.stripIndentationFromPreviewRange(e, t, i);
  }
  stripIndentationFromPreviewRange(e, t, n) {
    let r = e.getLineFirstNonWhitespaceColumn(t);
    for (let o = t + 1; o < n.endLineNumber; o++) {
      const a = e.getLineFirstNonWhitespaceColumn(o);
      r = Math.min(r, a);
    }
    return e.getValueInRange(n).replace(new RegExp(`^\\s{${r - 1}}`, "gm"), "").trim();
  }
  getPreviewRangeBasedOnIndentation(e, t) {
    const n = e.getLineFirstNonWhitespaceColumn(t),
      i = Math.min(e.getLineCount(), t + Y2e.MAX_SOURCE_PREVIEW_LINES);
    let r = t + 1;
    for (; r < i; r++) {
      const s = e.getLineFirstNonWhitespaceColumn(r);
      if (n === s) break;
    }
    return new _t(t, 1, r + 1, 1);
  }
  addDecoration(e, t) {
    const n = {
      range: e,
      options: {
        description: "goto-definition-link",
        inlineClassName: "goto-definition-link",
        hoverMessage: t
      }
    };
    this.linkDecorations.set([n]);
  }
  removeLinkDecorations() {
    this.linkDecorations.clear();
  }
  isEnabled(e, t) {
    return this.editor.hasModel() && e.isLeftClick && e.isNoneOrSingleMouseDown && e.target.type === 6 && !(e.target.detail.injectedText?.options instanceof zBt) && (e.hasTriggerModifier || (t ? t.keyCodeIsTriggerKey : !1)) && this.languageFeaturesService.definitionProvider.has(this.editor.getModel());
  }
  findDefinition(e, t) {
    const n = this.editor.getModel();
    return n ? s8e(this.languageFeaturesService.definitionProvider, n, e, !1, t) : Promise.resolve(null);
  }
  gotoDefinition(e, t) {
    return this.editor.setPosition(e), this.editor.invokeWithinContext(n => {
      const i = !t && this.editor.getOption(93) && !this.isInPeekEditor(n);
      return new IWt({
        openToSide: t,
        openInPeek: i,
        muteMessage: !0
      }, {
        title: {
          value: "",
          original: ""
        },
        id: "",
        precondition: void 0
      }).run(n);
    });
  }
  isInPeekEditor(e) {
    const t = e.get(Tn);
    return rF.inPeekEditor.getValue(t);
  }
  dispose() {
    this.toUnhook.dispose(), this.toUnhookForKeyboard.dispose();
  }
};
Y2e.ID = "editor.contrib.gotodefinitionatposition", Y2e.MAX_SOURCE_PREVIEW_LINES = 8, Y2e = re([C(1, wc), C(2, gc), C(3, sl)], Y2e), vp(Y2e.ID, Y2e, 2), I(), Si(), Hr(), we(), Cc(), kd(), ya(), rr(), wd(), I(), br(), Ct(), we(), l2(), Ls(), Qt(), rr(), Mn(), nt(), W_(), Sn(), Ui();
var mPp = class {
    constructor(e, t, n) {
      this.marker = e, this.index = t, this.total = n;
    }
  },
  efr = class {
    constructor(e, t, n) {
      this._markerService = t, this._configService = n, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._dispoables = new We(), this._markers = [], this._nextIdx = -1, Ae.isUri(e) ? this._resourceFilter = o => o.toString() === e.toString() : e && (this._resourceFilter = e);
      const i = this._configService.getValue("problems.sortOrder"),
        r = (o, a) => {
          let c = k5(o.resource.toString(), a.resource.toString());
          return c === 0 && (i === "position" ? c = _t.compareRangesUsingStarts(o, a) || ac.compare(o.severity, a.severity) : c = ac.compare(o.severity, a.severity) || _t.compareRangesUsingStarts(o, a)), c;
        },
        s = () => {
          let o = this._markerService.read({
            resource: Ae.isUri(e) ? e : void 0,
            severities: ac.Error | ac.Warning | ac.Info | ac.AI
          });
          return typeof e == "function" && (o = o.filter(a => this._resourceFilter(a.resource))), o.sort(r), nh(o, this._markers, (a, c) => a.resource.toString() === c.resource.toString() && a.startLineNumber === c.startLineNumber && a.startColumn === c.startColumn && a.endLineNumber === c.endLineNumber && a.endColumn === c.endColumn && a.severity === c.severity && a.message === c.message) ? !1 : (this._markers = o, !0);
        };
      s(), this._dispoables.add(t.onMarkerChanged(o => {
        (!this._resourceFilter || o.some(a => this._resourceFilter(a))) && s() && (this._nextIdx = -1, this._onDidChange.fire());
      }));
    }
    dispose() {
      this._dispoables.dispose(), this._onDidChange.dispose();
    }
    matches(e) {
      return !this._resourceFilter && !e ? !0 : !this._resourceFilter || !e ? !1 : this._resourceFilter(e);
    }
    get selected() {
      const e = this._markers[this._nextIdx];
      return e && new mPp(e, this._nextIdx + 1, this._markers.length);
    }
    _initIdx(e, t, n, i) {
      let r = this._markers.findIndex(s => xc(s.resource, e.uri));
      if (r < 0) r = Pvn(this._markers.length, s => k5(this._markers[s].resource.toString(), e.uri.toString())), r < 0 && (r = ~r), n ? this._nextIdx = r : this._nextIdx = (this._markers.length + r - 1) % this._markers.length;else {
        let s = !1,
          o = !1;
        for (let a = r; a < this._markers.length; a++) {
          let c = _t.lift(this._markers[a]);
          if (c.isEmpty()) {
            const l = e.getWordAtPosition(c.getStartPosition());
            l && (c = new _t(c.startLineNumber, l.startColumn, c.startLineNumber, l.endColumn));
          }
          if (t && (c.containsPosition(t) || !i && t.isBeforeOrEqual(c.getStartPosition()))) {
            this._nextIdx = a, s = !0, o = !c.containsPosition(t);
            break;
          }
          if (this._markers[a].resource.toString() !== e.uri.toString()) break;
        }
        if (s) o && !n && (this._nextIdx -= 1);else {
          if (i) return this._initIdx(e, t, n, !1);
          this._nextIdx = n ? 0 : this._markers.length - 1;
        }
      }
      this._nextIdx < 0 && (this._nextIdx = this._markers.length - 1);
    }
    resetIndex() {
      this._nextIdx = -1;
    }
    move(e, t, n, i) {
      if (this._markers.length === 0) return !1;
      const r = this._nextIdx;
      return this._nextIdx === -1 ? this._initIdx(t, n, e, i) : e ? this._nextIdx = (this._nextIdx + 1) % this._markers.length : e || (this._nextIdx = (this._nextIdx - 1 + this._markers.length) % this._markers.length), r !== this._nextIdx;
    }
    find(e, t) {
      let n = this._markers.findIndex(i => i.resource.toString() === e.toString());
      if (!(n < 0)) {
        for (; n < this._markers.length; n++) if (_t.containsPosition(this._markers[n], t)) return new mPp(this._markers[n], n + 1, this._markers.length);
      }
    }
  };
efr = re([C(1, tT), C(2, qt)], efr);
var Pzo = vn("IMarkerNavigationService"),
  Lzo = class {
    constructor(e, t) {
      this._markerService = e, this._configService = t, this._provider = new hA();
    }
    registerProvider(e) {
      const t = this._provider.unshift(e);
      return en(() => t());
    }
    getMarkerList(e) {
      for (const t of this._provider) {
        const n = t.getMarkerList(e);
        if (n) return n;
      }
      return new efr(e, this._markerService, this._configService);
    }
  };
Lzo = re([C(0, tT), C(1, qt)], Lzo), un(Pzo, Lzo, 1), ut(), ni(), dn(), nt(), hh(), I(), Jt(), kx(), br(), Tm(), Ct(), we(), Ui(), A5(), Ls(), rr(), El(), UU(), ut(), mm(), ni(), dn(), nt(), xu(), W_(), lo(), I(), Si(), Ar(), Zp();
var KHe;
(e => {
  function t(n) {
    switch (n) {
      case Ws.Ignore:
        return "severity-ignore " + Ft.asClassName(Oe.info);
      case Ws.Info:
        return Ft.asClassName(Oe.info);
      case Ws.Warning:
        return Ft.asClassName(Oe.warning);
      case Ws.Error:
        return Ft.asClassName(Oe.error);
      case Ws.Success:
        return Ft.asClassName(Oe.pass);
      default:
        return "";
    }
  }
  e.className = t;
})(KHe || (KHe = {})), oc(), us();
var xxb = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.relayout = i, this._openerService = r, this._labelService = s, this.languageService = o, this.instantiationService = a, this._lines = 0, this._longestLineLength = 0, this._relatedDiagnostics = new WeakMap(), this._disposables = new We(), this._editor = t;
      const c = document.createElement("div");
      c.className = "descriptioncontainer", this._messageBlock = document.createElement("div"), this._messageBlock.classList.add("message"), this._messageBlock.setAttribute("aria-live", "assertive"), this._messageBlock.setAttribute("role", "alert"), c.appendChild(this._messageBlock), this._relatedBlock = document.createElement("div"), c.appendChild(this._relatedBlock), this._disposables.add(Xp(this._relatedBlock, "click", l => {
        l.preventDefault();
        const u = this._relatedDiagnostics.get(l.target);
        u && n(u);
      })), this._scrollable = new UCi(c, {
        horizontal: u1.Auto,
        vertical: u1.Auto,
        useShadows: !1,
        horizontalScrollbarSize: 6,
        verticalScrollbarSize: 6
      }), e.appendChild(this._scrollable.getDomNode()), this._disposables.add(this._scrollable.onScroll(l => {
        c.style.left = `-${l.scrollLeft}px`, c.style.top = `-${l.scrollTop}px`;
      })), this._disposables.add(this._scrollable);
    }
    dispose() {
      this.solidDisposable?.dispose(), Oo(this._disposables);
    }
    update(e) {
      this.solidDisposable?.dispose();
      const {
        source: t,
        message: n,
        relatedInformation: i,
        code: r
      } = e;
      let s = (t?.length || 0) + 2;
      r && (typeof r == "string" ? s += r.length : s += r.value.length);
      const o = ry(n);
      this._lines = o.length, this._longestLineLength = 0;
      for (const h of o) this._longestLineLength = Math.max(h.length + s, this._longestLineLength);
      Hd(this._messageBlock), this._messageBlock.setAttribute("aria-label", this.getAriaLabel(e)), this._editor.applyFontInfo(this._messageBlock);
      let a = this._messageBlock;
      for (const h of o) a = document.createElement("div"), a.innerText = h, h === "" && (a.style.height = this._messageBlock.style.lineHeight), this._messageBlock.appendChild(a);
      if (t || r) {
        const h = document.createElement("span");
        if (h.classList.add("details"), a.appendChild(h), t) {
          const p = document.createElement("span");
          p.innerText = t, p.classList.add("source"), h.appendChild(p);
        }
        if (r) if (typeof r == "string") {
          const p = document.createElement("span");
          p.innerText = `(${r})`, p.classList.add("code"), h.appendChild(p);
        } else {
          this._codeLink = ze("a.code-link"), this._codeLink.setAttribute("href", `${r.target.toString()}`), this._codeLink.onclick = g => {
            this._openerService.open(r.target, {
              allowCommands: !0
            }), g.preventDefault(), g.stopPropagation();
          };
          const p = Ze(this._codeLink, ze("span"));
          p.innerText = r.value, h.appendChild(this._codeLink);
        }
      }
      if (Hd(this._relatedBlock), this._editor.applyFontInfo(this._relatedBlock), iy(i)) {
        const h = this._relatedBlock.appendChild(document.createElement("div"));
        h.style.paddingTop = `${Math.floor(this._editor.getOption(68) * .66)}px`, this._lines += 1;
        for (const p of i) {
          const g = document.createElement("div"),
            f = document.createElement("a");
          f.classList.add("filename"), f.innerText = `${this._labelService.getUriBasenameLabel(p.resource)}(${p.startLineNumber}, ${p.startColumn}): `, f.title = this._labelService.getUriLabel(p.resource), this._relatedDiagnostics.set(f, p);
          const v = document.createElement("span");
          v.innerText = p.message, g.appendChild(f), g.appendChild(v), this._lines += 1, h.appendChild(g);
        }
      }
      const c = this._editor.getOption(52),
        l = Math.ceil(c.typicalFullwidthCharacterWidth * this._longestLineLength * .75),
        u = c.lineHeight * this._lines;
      this._scrollable.setScrollDimensions({
        scrollWidth: l,
        scrollHeight: u
      });
    }
    layout(e, t) {
      this._scrollable.getDomNode().style.height = `${e}px`, this._scrollable.getDomNode().style.width = `${t}px`, this._scrollable.setScrollDimensions({
        width: t,
        height: e
      });
    }
    getHeightInLines() {
      return Math.min(17, this._lines);
    }
    getAriaLabel(e) {
      let t = "";
      switch (e.severity) {
        case ac.Error:
          t = k(1162, null);
          break;
        case ac.Warning:
          t = k(1163, null);
          break;
        case ac.Info:
          t = k(1164, null);
          break;
        case ac.Hint:
          t = k(1165, null);
          break;
      }
      let n = k(1166, null, t, e.startLineNumber + ":" + e.startColumn);
      const i = this._editor.getModel();
      return i && e.startLineNumber <= i.getLineCount() && e.startLineNumber >= 1 && (n = `${i.getLineContent(e.startLineNumber)}, ${n}`), n;
    }
  },
  NIt = class extends KMe {
    constructor(e, t, n, i, r, s, o, a) {
      super(e, {
        showArrow: !0,
        showFrame: !0,
        isAccessible: !0,
        frameWidth: 1
      }, r), this._themeService = t, this._openerService = n, this._menuService = i, this._contextKeyService = s, this._labelService = o, this.languageService = a, this._callOnDispose = new We(), this._onDidSelectRelatedInformation = new be(), this.onDidSelectRelatedInformation = this._onDidSelectRelatedInformation.event, this._severity = ac.Warning, this._backgroundColor = Ri.white, this._applyTheme(t.getColorTheme()), this._callOnDispose.add(t.onDidColorThemeChange(this._applyTheme.bind(this))), this.create();
    }
    _applyTheme(e) {
      this._backgroundColor = e.getColor(Dxb);
      let t = Nzo,
        n = Axb;
      this._severity === ac.Warning ? (t = tfr, n = Rxb) : this._severity === ac.Info && (t = Ozo, n = Mxb);
      const i = e.getColor(t),
        r = e.getColor(n);
      this.style({
        arrowColor: i,
        frameColor: i,
        headerBackgroundColor: r,
        primaryHeadingColor: e.getColor(PXe),
        secondaryHeadingColor: e.getColor(LXe)
      });
    }
    _applyStyles() {
      this._parentContainer && (this._parentContainer.style.backgroundColor = this._backgroundColor ? this._backgroundColor.toString() : ""), super._applyStyles();
    }
    dispose() {
      this._callOnDispose.dispose(), super.dispose();
    }
    focus() {
      this._parentContainer.focus();
    }
    _fillHead(e) {
      super._fillHead(e), this._disposables.add(this._actionbarWidget.actionRunner.onWillRun(i => this.editor.focus()));
      const t = this._menuService.getMenuActions(NIt.TitleMenu, this._contextKeyService),
        n = HY(t);
      this._actionbarWidget.push(n, {
        label: !1,
        icon: !0,
        index: 0
      });
    }
    _fillTitleIcon(e) {
      this._icon = Ze(e, ze(""));
    }
    _fillBody(e) {
      this._parentContainer = e, e.classList.add("marker-widget"), this._parentContainer.tabIndex = 0, this._parentContainer.setAttribute("role", "tooltip"), this._container = document.createElement("div"), e.appendChild(this._container), this._message = new xxb(this._container, this.editor, t => this._onDidSelectRelatedInformation.fire(t), () => this._relayout(), this._openerService, this._labelService, this.languageService, this.instantiationService), this._disposables.add(this._message);
    }
    show() {
      throw new Error("call showAtMarker");
    }
    showAtMarker(e, t, n, i = !1) {
      this._container.classList.remove("stale"), this._message.update(e), this._severity = e.severity, this._applyTheme(this._themeService.getColorTheme());
      const r = _t.lift(e),
        s = this.editor.getPosition(),
        o = s && r.containsPosition(s) ? s : r.getStartPosition();
      super.show(o, this.computeRequiredHeight());
      const a = this.editor.getModel();
      if (a) {
        const c = n > 1 ? k(1167, null, t, n) : k(1168, null, t, n);
        this.setTitle(_o(a.uri), c);
      }
      this._icon.className = `codicon ${KHe.className(ac.toSeverity(this._severity))}`, i ? this.editor.revealPositionInCenterIfOutsideViewport(o, 0) : this.editor.revealPositionNearTop(o, 0), this.editor.focus();
    }
    updateMarker(e) {
      this._container.classList.remove("stale"), this._message.update(e);
    }
    showStale() {
      this._container.classList.add("stale"), this._relayout();
    }
    _doLayoutBody(e, t) {
      super._doLayoutBody(e, t), this._heightInPixel = e, this._message.layout(e, t), this._container.style.height = `${e}px`;
    }
    _onWidth(e) {
      this._message.layout(this._heightInPixel, e);
    }
    _relayout() {
      super._relayout(this.computeRequiredHeight());
    }
    computeRequiredHeight() {
      return 3 + this._message.getHeightInLines();
    }
  };
NIt.TitleMenu = new Le("gotoErrorTitleMenu"), NIt = re([C(1, Gr), C(2, zs), C(3, hu), C(4, wt), C(5, Tn), C(6, pc), C(7, gc)], NIt);
var gPp = Tbn(sse, qWc),
  fPp = Tbn(x5, Z3t),
  vPp = Tbn(AU, Q3t),
  Nzo = Nt("editorMarkerNavigationError.background", {
    dark: gPp,
    light: gPp,
    hcDark: hc,
    hcLight: hc
  }, k(1169, null)),
  Axb = Nt("editorMarkerNavigationError.headerBackground", {
    dark: pa(Nzo, .1),
    light: pa(Nzo, .1),
    hcDark: null,
    hcLight: null
  }, k(1170, null)),
  tfr = Nt("editorMarkerNavigationWarning.background", {
    dark: fPp,
    light: fPp,
    hcDark: hc,
    hcLight: hc
  }, k(1171, null)),
  Rxb = Nt("editorMarkerNavigationWarning.headerBackground", {
    dark: pa(tfr, .1),
    light: pa(tfr, .1),
    hcDark: "#0C141F",
    hcLight: pa(tfr, .2)
  }, k(1172, null)),
  Ozo = Nt("editorMarkerNavigationInfo.background", {
    dark: vPp,
    light: vPp,
    hcDark: hc,
    hcLight: hc
  }, k(1173, null)),
  Mxb = Nt("editorMarkerNavigationInfo.headerBackground", {
    dark: pa(Ozo, .1),
    light: pa(Ozo, .1),
    hcDark: null,
    hcLight: null
  }, k(1174, null)),
  Dxb = Nt("editorMarkerNavigation.background", Fh, k(1175, null));
xo();