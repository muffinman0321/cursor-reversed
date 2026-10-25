var VA = class extends at {
  constructor(t, e, n, i, r, s) {
    if (super(), this._languageService = e, this._languageConfigurationService = n, this._languageFeaturesService = i, this._uriIdentService = r, this._metricsService = s, this._registrations = this._register(new ua()), this._pasteEditProviders = new Map(), this._documentOnDropEditProviders = new Map(), this._proxy = this._wrapProxy(t.getProxy(kb.ExtHostLanguageFeatures)), this._languageService) {
      const o = () => {
        const a = [];
        for (const l of e.getRegisteredLanguageIds()) {
          const c = this._languageConfigurationService.getLanguageConfiguration(l).getWordDefinition();
          a.push({
            languageId: l,
            regexSource: c.source,
            regexFlags: c.flags
          });
        }
        this._proxy.$setWordDefinitions(a);
      };
      this._register(this._languageConfigurationService.onDidChange(a => {
        if (!a.languageId) o();else {
          const l = this._languageConfigurationService.getLanguageConfiguration(a.languageId).getWordDefinition();
          this._proxy.$setWordDefinitions([{
            languageId: a.languageId,
            regexSource: l.source,
            regexFlags: l.flags
          }]);
        }
      })), o();
    }
  }
  $unregister(t) {
    this._registrations.deleteAndDispose(t);
  }
  _wrapProxy(t) {
    return new Proxy(t, {
      get: (e, n) => {
        const i = e[n];
        return typeof i != "function" ? i : (...r) => {
          const s = performance.now(),
            o = i.apply(e, r),
            a = String(n),
            l = () => {
              this._metricsService.increment({
                stat: "languageFeatures.count",
                tags: {
                  method: a
                }
              }), this._metricsService.distribution({
                stat: "languageFeatures.duration",
                value: performance.now() - s,
                tags: {
                  method: a
                }
              });
            };
          return o instanceof Promise ? o.finally(l) : (l(), o);
        };
      }
    });
  }
  static _reviveLocationDto(t) {
    return t && (Array.isArray(t) ? (t.forEach(e => VA._reviveLocationDto(e)), t) : (t.uri = st.revive(t.uri), t));
  }
  static _reviveLocationLinkDto(t) {
    return t && (Array.isArray(t) ? (t.forEach(e => VA._reviveLocationLinkDto(e)), t) : (t.uri = st.revive(t.uri), t));
  }
  static _reviveWorkspaceSymbolDto(t) {
    return t && (Array.isArray(t) ? (t.forEach(VA._reviveWorkspaceSymbolDto), t) : (t.location = VA._reviveLocationDto(t.location), t));
  }
  static _reviveCodeActionDto(t, e) {
    return t?.forEach(n => Ept(n.edit, e)), t;
  }
  static _reviveLinkDTO(t) {
    return t.url && typeof t.url != "string" && (t.url = st.revive(t.url)), t;
  }
  static _reviveCallHierarchyItemDto(t) {
    return t && (t.uri = st.revive(t.uri)), t;
  }
  static _reviveTypeHierarchyItemDto(t) {
    return t && (t.uri = st.revive(t.uri)), t;
  }
  $registerDocumentSymbolProvider(t, e, n) {
    this._registrations.set(t, this._languageFeaturesService.documentSymbolProvider.register(e, {
      displayName: n,
      provideDocumentSymbols: (i, r) => this._proxy.$provideDocumentSymbols(t, i.uri, r)
    }));
  }
  $registerCodeLensSupport(t, e, n) {
    const i = {
      provideCodeLenses: async (r, s) => {
        const o = await this._proxy.$provideCodeLenses(t, r.uri, s);
        if (o) return {
          lenses: o.lenses,
          dispose: () => o.cacheId && this._proxy.$releaseCodeLenses(t, o.cacheId)
        };
      },
      resolveCodeLens: async (r, s, o) => {
        const a = await this._proxy.$resolveCodeLens(t, s, o);
        if (a) return {
          ...a,
          range: r.validateRange(a.range)
        };
      }
    };
    if (typeof n == "number") {
      const r = new Ze();
      this._registrations.set(n, r), i.onDidChange = r.event;
    }
    this._registrations.set(t, this._languageFeaturesService.codeLensProvider.register(e, i));
  }
  $emitCodeLensEvent(t, e) {
    const n = this._registrations.get(t);
    n instanceof Ze && n.fire(e);
  }
  $registerDefinitionSupport(t, e) {
    this._registrations.set(t, this._languageFeaturesService.definitionProvider.register(e, {
      provideDefinition: (n, i, r) => this._proxy.$provideDefinition(t, n.uri, i, r).then(VA._reviveLocationLinkDto)
    }));
  }
  $registerDeclarationSupport(t, e) {
    this._registrations.set(t, this._languageFeaturesService.declarationProvider.register(e, {
      provideDeclaration: (n, i, r) => this._proxy.$provideDeclaration(t, n.uri, i, r).then(VA._reviveLocationLinkDto)
    }));
  }
  $registerImplementationSupport(t, e) {
    this._registrations.set(t, this._languageFeaturesService.implementationProvider.register(e, {
      provideImplementation: (n, i, r) => this._proxy.$provideImplementation(t, n.uri, i, r).then(VA._reviveLocationLinkDto)
    }));
  }
  $registerTypeDefinitionSupport(t, e) {
    this._registrations.set(t, this._languageFeaturesService.typeDefinitionProvider.register(e, {
      provideTypeDefinition: (n, i, r) => this._proxy.$provideTypeDefinition(t, n.uri, i, r).then(VA._reviveLocationLinkDto)
    }));
  }
  $registerHoverProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.hoverProvider.register(e, {
      provideHover: async (n, i, r, s) => {
        const o = {
          verbosityRequest: s?.verbosityRequest ? {
            verbosityDelta: s.verbosityRequest.verbosityDelta,
            previousHover: {
              id: s.verbosityRequest.previousHover.id
            }
          } : void 0
        };
        return await this._proxy.$provideHover(t, n.uri, i, o, r);
      }
    }));
  }
  $registerEvaluatableExpressionProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.evaluatableExpressionProvider.register(e, {
      provideEvaluatableExpression: (n, i, r) => this._proxy.$provideEvaluatableExpression(t, n.uri, i, r)
    }));
  }
  $registerInlineValuesProvider(t, e, n) {
    const i = {
      provideInlineValues: (r, s, o, a) => this._proxy.$provideInlineValues(t, r.uri, s, o, a)
    };
    if (typeof n == "number") {
      const r = new Ze();
      this._registrations.set(n, r), i.onDidChangeInlineValues = r.event;
    }
    this._registrations.set(t, this._languageFeaturesService.inlineValuesProvider.register(e, i));
  }
  $emitInlineValuesEvent(t, e) {
    const n = this._registrations.get(t);
    n instanceof Ze && n.fire(e);
  }
  $registerDocumentHighlightProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.documentHighlightProvider.register(e, {
      provideDocumentHighlights: (n, i, r) => this._proxy.$provideDocumentHighlights(t, n.uri, i, r)
    }));
  }
  $registerMultiDocumentHighlightProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.multiDocumentHighlightProvider.register(e, {
      selector: e,
      provideMultiDocumentHighlights: (n, i, r, s) => this._proxy.$provideMultiDocumentHighlights(t, n.uri, i, r.map(o => o.uri), s).then(o => {
        if (o == null) return;
        const a = new od();
        return o?.forEach(l => {
          const c = st.revive(l.uri);
          a.has(c) ? a.get(c).push(...l.highlights) : a.set(c, l.highlights);
        }), a;
      })
    }));
  }
  $registerLinkedEditingRangeProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.linkedEditingRangeProvider.register(e, {
      provideLinkedEditingRanges: async (n, i, r) => {
        const s = await this._proxy.$provideLinkedEditingRanges(t, n.uri, i, r);
        if (s) return {
          ranges: s.ranges,
          wordPattern: s.wordPattern ? VA._reviveRegExp(s.wordPattern) : void 0
        };
      }
    }));
  }
  $registerReferenceSupport(t, e) {
    this._registrations.set(t, this._languageFeaturesService.referenceProvider.register(e, {
      provideReferences: (n, i, r, s) => this._proxy.$provideReferences(t, n.uri, i, r, s).then(VA._reviveLocationDto)
    }));
  }
  $registerCodeActionSupport(t, e, n, i, r, s) {
    const o = {
      provideCodeActions: async (a, l, c, u) => {
        const d = await this._proxy.$provideCodeActions(t, a.uri, l, c, u);
        if (d) return {
          actions: VA._reviveCodeActionDto(d.actions, this._uriIdentService),
          dispose: () => {
            typeof d.cacheId == "number" && this._proxy.$releaseCodeActions(t, d.cacheId);
          }
        };
      },
      providedCodeActionKinds: n.providedKinds,
      documentation: n.documentation,
      displayName: i,
      extensionId: r
    };
    s && (o.resolveCodeAction = async (a, l) => {
      const c = await this._proxy.$resolveCodeAction(t, a.cacheId, l);
      return c.edit && (a.edit = Ept(c.edit, this._uriIdentService)), c.command && (a.command = c.command), a;
    }), this._registrations.set(t, this._languageFeaturesService.codeActionProvider.register(e, o));
  }
  $registerPasteEditProvider(t, e, n) {
    const i = new $7c(t, this._proxy, n, this._uriIdentService);
    this._pasteEditProviders.set(t, i), this._registrations.set(t, bS(this._languageFeaturesService.documentPasteEditProvider.register(e, i), On(() => this._pasteEditProviders.delete(t))));
  }
  $resolvePasteFileData(t, e, n) {
    const i = this._pasteEditProviders.get(t);
    if (!i) throw new Error("Could not find provider");
    return i.resolveFileData(e, n);
  }
  $registerDocumentFormattingSupport(t, e, n, i) {
    this._registrations.set(t, this._languageFeaturesService.documentFormattingEditProvider.register(e, {
      extensionId: n,
      displayName: i,
      provideDocumentFormattingEdits: (r, s, o) => this._proxy.$provideDocumentFormattingEdits(t, r.uri, s, o)
    }));
  }
  $registerRangeFormattingSupport(t, e, n, i, r) {
    this._registrations.set(t, this._languageFeaturesService.documentRangeFormattingEditProvider.register(e, {
      extensionId: n,
      displayName: i,
      provideDocumentRangeFormattingEdits: (s, o, a, l) => this._proxy.$provideDocumentRangeFormattingEdits(t, s.uri, o, a, l),
      provideDocumentRangesFormattingEdits: r ? (s, o, a, l) => this._proxy.$provideDocumentRangesFormattingEdits(t, s.uri, o, a, l) : void 0
    }));
  }
  $registerOnTypeFormattingSupport(t, e, n, i) {
    this._registrations.set(t, this._languageFeaturesService.onTypeFormattingEditProvider.register(e, {
      extensionId: i,
      autoFormatTriggerCharacters: n,
      provideOnTypeFormattingEdits: (r, s, o, a, l) => this._proxy.$provideOnTypeFormattingEdits(t, r.uri, s, o, a, l)
    }));
  }
  $registerNavigateTypeSupport(t, e, n) {
    let i;
    const r = {
      extensionID: e,
      provideWorkspaceSymbols: async (s, o) => {
        const a = await this._proxy.$provideWorkspaceSymbols(t, s, o);
        return i !== void 0 && this._proxy.$releaseWorkspaceSymbols(t, i), i = a.cacheId, VA._reviveWorkspaceSymbolDto(a.symbols);
      }
    };
    n && (r.resolveWorkspaceSymbol = async (s, o) => {
      const a = await this._proxy.$resolveWorkspaceSymbol(t, s, o);
      return a && VA._reviveWorkspaceSymbolDto(a);
    }), this._registrations.set(t, Fcs.register(r));
  }
  $registerRenameSupport(t, e, n) {
    this._registrations.set(t, this._languageFeaturesService.renameProvider.register(e, {
      provideRenameEdits: (i, r, s, o) => this._proxy.$provideRenameEdits(t, i.uri, r, s, o).then(a => Ept(a, this._uriIdentService)),
      resolveRenameLocation: n ? (i, r, s) => this._proxy.$resolveRenameLocation(t, i.uri, r, s) : void 0
    }));
  }
  $registerNewSymbolNamesProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.newSymbolNamesProvider.register(e, {
      supportsAutomaticNewSymbolNamesTriggerKind: this._proxy.$supportsAutomaticNewSymbolNamesTriggerKind(t),
      provideNewSymbolNames: (n, i, r, s) => this._proxy.$provideNewSymbolNames(t, n.uri, i, r, s)
    }));
  }
  $registerDocumentSemanticTokensProvider(t, e, n, i) {
    let r;
    if (typeof i == "number") {
      const s = new Ze();
      this._registrations.set(i, s), r = s.event;
    }
    this._registrations.set(t, this._languageFeaturesService.documentSemanticTokensProvider.register(e, new Y0E(this._proxy, t, n, r)));
  }
  $emitDocumentSemanticTokensEvent(t) {
    const e = this._registrations.get(t);
    e instanceof Ze && e.fire(void 0);
  }
  $registerDocumentRangeSemanticTokensProvider(t, e, n) {
    this._registrations.set(t, this._languageFeaturesService.documentRangeSemanticTokensProvider.register(e, new X0E(this._proxy, t, n)));
  }
  static _inflateSuggestDto(t, e, n) {
    const i = e.a,
      r = e.o,
      s = e.n,
      o = e.k;
    let a;
    return r && (a = {
      $ident: s,
      id: r,
      title: "",
      arguments: s ? [s] : e.p
    }), {
      label: i,
      extensionId: n,
      kind: e.b ?? K_.Property,
      tags: e.m,
      detail: e.c,
      documentation: e.d,
      sortText: e.e,
      filterText: e.f,
      preselect: e.g,
      insertText: e.h ?? (typeof i == "string" ? i : i.label),
      range: e.j ?? t,
      insertTextRules: e.i,
      commitCharacters: o ? Array.from(o) : void 0,
      additionalTextEdits: e.l,
      command: a,
      _id: e.x
    };
  }
  $registerCompletionsProvider(t, e, n, i, r) {
    const s = {
      triggerCharacters: n,
      _debugDisplayName: `${r.value}(${n.join("")})`,
      provideCompletionItems: async (o, a, l, c) => {
        const u = await this._proxy.$provideCompletionItems(t, o.uri, a, l, c);
        return u && {
          suggestions: u.b.map(d => VA._inflateSuggestDto(u.a, d, r)),
          incomplete: u.c || !1,
          duration: u.d,
          dispose: () => {
            typeof u.x == "number" && this._proxy.$releaseCompletionItems(t, u.x);
          }
        };
      }
    };
    i && (s.resolveCompletionItem = (o, a) => this._proxy.$resolveCompletionItem(t, o._id, a).then(l => {
      if (!l) return o;
      const c = VA._inflateSuggestDto(o.range, l, r);
      return RY(o, c, !0);
    })), this._registrations.set(t, this._languageFeaturesService.completionProvider.register(e, s));
  }
  $registerInlineCompletionsSupport(t, e, n, i, r, s, o) {
    const a = {
      provideInlineCompletions: async (l, c, u, d) => this._proxy.$provideInlineCompletions(t, l.uri, c, u, d),
      provideInlineEditsForRange: async (l, c, u, d) => this._proxy.$provideInlineEditsForRange(t, l.uri, c, u, d),
      handleItemDidShow: async (l, c, u) => {
        n && (await this._proxy.$handleInlineCompletionDidShow(t, l.pid, c.idx, u));
      },
      handlePartialAccept: async (l, c, u, d) => {
        n && (await this._proxy.$handleInlineCompletionPartialAccept(t, l.pid, c.idx, u, d));
      },
      freeInlineCompletions: l => {
        this._proxy.$freeInlineCompletionsList(t, l.pid);
      },
      handleRejection: async (l, c) => {
        n && (await this._proxy.$handleInlineCompletionRejection(t, l.pid, c.idx));
      },
      groupId: i,
      yieldsToGroupIds: r,
      debounceDelayMs: o,
      displayName: s,
      toString() {
        return `InlineCompletionsProvider(${i})`;
      }
    };
    this._registrations.set(t, this._languageFeaturesService.inlineCompletionsProvider.register(e, a));
  }
  $registerInlineEditProvider(t, e, n, i) {
    const r = {
      displayName: i,
      provideInlineEdit: async (s, o, a) => this._proxy.$provideInlineEdit(t, s.uri, o, a),
      freeInlineEdit: s => {
        this._proxy.$freeInlineEdit(t, s.pid);
      }
    };
    this._registrations.set(t, this._languageFeaturesService.inlineEditProvider.register(e, r));
  }
  $registerSignatureHelpProvider(t, e, n) {
    this._registrations.set(t, this._languageFeaturesService.signatureHelpProvider.register(e, {
      signatureHelpTriggerCharacters: n.triggerCharacters,
      signatureHelpRetriggerCharacters: n.retriggerCharacters,
      provideSignatureHelp: async (i, r, s, o) => {
        const a = await this._proxy.$provideSignatureHelp(t, i.uri, r, o, s);
        if (a) return {
          value: a,
          dispose: () => {
            this._proxy.$releaseSignatureHelp(t, a.id);
          }
        };
      }
    }));
  }
  $registerInlayHintsProvider(t, e, n, i, r) {
    const s = {
      displayName: r,
      provideInlayHints: async (o, a, l) => {
        const c = await this._proxy.$provideInlayHints(t, o.uri, a, l);
        if (c) return {
          hints: _Y(c.hints),
          dispose: () => {
            c.cacheId && this._proxy.$releaseInlayHints(t, c.cacheId);
          }
        };
      }
    };
    if (n && (s.resolveInlayHint = async (o, a) => {
      const l = o;
      if (!l.cacheId) return o;
      const c = await this._proxy.$resolveInlayHint(t, l.cacheId, a);
      if (a.isCancellationRequested) throw new Mc();
      return c ? {
        ...o,
        tooltip: c.tooltip,
        label: _Y(c.label),
        textEdits: c.textEdits
      } : o;
    }), typeof i == "number") {
      const o = new Ze();
      this._registrations.set(i, o), s.onDidChangeInlayHints = o.event;
    }
    this._registrations.set(t, this._languageFeaturesService.inlayHintsProvider.register(e, s));
  }
  $emitInlayHintsEvent(t) {
    const e = this._registrations.get(t);
    e instanceof Ze && e.fire(void 0);
  }
  $registerDocumentLinkProvider(t, e, n) {
    const i = {
      provideLinks: (r, s) => this._proxy.$provideDocumentLinks(t, r.uri, s).then(o => {
        if (o) return {
          links: o.links.map(VA._reviveLinkDTO),
          dispose: () => {
            typeof o.cacheId == "number" && this._proxy.$releaseDocumentLinks(t, o.cacheId);
          }
        };
      })
    };
    n && (i.resolveLink = (r, s) => {
      const o = r;
      return o.cacheId ? this._proxy.$resolveDocumentLink(t, o.cacheId, s).then(a => a && VA._reviveLinkDTO(a)) : r;
    }), this._registrations.set(t, this._languageFeaturesService.linkProvider.register(e, i));
  }
  $registerDocumentColorProvider(t, e) {
    const n = this._proxy;
    this._registrations.set(t, this._languageFeaturesService.colorProvider.register(e, {
      provideDocumentColors: (i, r) => n.$provideDocumentColors(t, i.uri, r).then(s => s.map(o => {
        const [a, l, c, u] = o.color;
        return {
          color: {
            red: a,
            green: l,
            blue: c,
            alpha: u
          },
          range: o.range
        };
      })),
      provideColorPresentations: (i, r, s) => n.$provideColorPresentations(t, i.uri, {
        color: [r.color.red, r.color.green, r.color.blue, r.color.alpha],
        range: r.range
      }, s)
    }));
  }
  $registerFoldingRangeProvider(t, e, n, i) {
    const r = {
      id: n.value,
      provideFoldingRanges: (s, o, a) => this._proxy.$provideFoldingRanges(t, s.uri, o, a)
    };
    if (typeof i == "number") {
      const s = new Ze();
      this._registrations.set(i, s), r.onDidChange = s.event;
    }
    this._registrations.set(t, this._languageFeaturesService.foldingRangeProvider.register(e, r));
  }
  $emitFoldingRangeEvent(t, e) {
    const n = this._registrations.get(t);
    n instanceof Ze && n.fire(e);
  }
  $registerSelectionRangeProvider(t, e) {
    this._registrations.set(t, this._languageFeaturesService.selectionRangeProvider.register(e, {
      provideSelectionRanges: (n, i, r) => this._proxy.$provideSelectionRanges(t, n.uri, i, r)
    }));
  }
  $registerCallHierarchyProvider(t, e) {
    this._registrations.set(t, _zi.register(e, {
      prepareCallHierarchy: async (n, i, r) => {
        const s = await this._proxy.$prepareCallHierarchy(t, n.uri, i, r);
        if (!(!s || s.length === 0)) return {
          dispose: () => {
            for (const o of s) this._proxy.$releaseCallHierarchy(t, o._sessionId);
          },
          roots: s.map(VA._reviveCallHierarchyItemDto)
        };
      },
      provideOutgoingCalls: async (n, i) => {
        const r = await this._proxy.$provideCallHierarchyOutgoingCalls(t, n._sessionId, n._itemId, i);
        return r && (r.forEach(s => {
          s.to = VA._reviveCallHierarchyItemDto(s.to);
        }), r);
      },
      provideIncomingCalls: async (n, i) => {
        const r = await this._proxy.$provideCallHierarchyIncomingCalls(t, n._sessionId, n._itemId, i);
        return r && (r.forEach(s => {
          s.from = VA._reviveCallHierarchyItemDto(s.from);
        }), r);
      }
    }));
  }
  static _reviveRegExp(t) {
    return new RegExp(t.pattern, t.flags);
  }
  static _reviveIndentationRule(t) {
    return {
      decreaseIndentPattern: VA._reviveRegExp(t.decreaseIndentPattern),
      increaseIndentPattern: VA._reviveRegExp(t.increaseIndentPattern),
      indentNextLinePattern: t.indentNextLinePattern ? VA._reviveRegExp(t.indentNextLinePattern) : void 0,
      unIndentedLinePattern: t.unIndentedLinePattern ? VA._reviveRegExp(t.unIndentedLinePattern) : void 0
    };
  }
  static _reviveOnEnterRule(t) {
    return {
      beforeText: VA._reviveRegExp(t.beforeText),
      afterText: t.afterText ? VA._reviveRegExp(t.afterText) : void 0,
      previousLineText: t.previousLineText ? VA._reviveRegExp(t.previousLineText) : void 0,
      action: t.action
    };
  }
  static _reviveOnEnterRules(t) {
    return t.map(VA._reviveOnEnterRule);
  }
  $setLanguageConfiguration(t, e, n) {
    const i = {
      comments: n.comments,
      brackets: n.brackets,
      wordPattern: n.wordPattern ? VA._reviveRegExp(n.wordPattern) : void 0,
      indentationRules: n.indentationRules ? VA._reviveIndentationRule(n.indentationRules) : void 0,
      onEnterRules: n.onEnterRules ? VA._reviveOnEnterRules(n.onEnterRules) : void 0,
      autoClosingPairs: void 0,
      surroundingPairs: void 0,
      __electricCharacterSupport: void 0
    };
    n.autoClosingPairs ? i.autoClosingPairs = n.autoClosingPairs : n.__characterPairSupport && (i.autoClosingPairs = n.__characterPairSupport.autoClosingPairs), n.__electricCharacterSupport && n.__electricCharacterSupport.docComment && (i.__electricCharacterSupport = {
      docComment: {
        open: n.__electricCharacterSupport.docComment.open,
        close: n.__electricCharacterSupport.docComment.close
      }
    }), this._languageService.isRegisteredLanguageId(e) && this._registrations.set(t, this._languageConfigurationService.register(e, i, 100));
  }
  $registerTypeHierarchyProvider(t, e) {
    this._registrations.set(t, yzi.register(e, {
      prepareTypeHierarchy: async (n, i, r) => {
        const s = await this._proxy.$prepareTypeHierarchy(t, n.uri, i, r);
        if (s) return {
          dispose: () => {
            for (const o of s) this._proxy.$releaseTypeHierarchy(t, o._sessionId);
          },
          roots: s.map(VA._reviveTypeHierarchyItemDto)
        };
      },
      provideSupertypes: async (n, i) => {
        const r = await this._proxy.$provideTypeHierarchySupertypes(t, n._sessionId, n._itemId, i);
        return r && r.map(VA._reviveTypeHierarchyItemDto);
      },
      provideSubtypes: async (n, i) => {
        const r = await this._proxy.$provideTypeHierarchySubtypes(t, n._sessionId, n._itemId, i);
        return r && r.map(VA._reviveTypeHierarchyItemDto);
      }
    }));
  }
  $registerDocumentOnDropEditProvider(t, e, n) {
    const i = new H7c(t, this._proxy, n, this._uriIdentService);
    this._documentOnDropEditProviders.set(t, i), this._registrations.set(t, bS(this._languageFeaturesService.documentDropEditProvider.register(e, i), On(() => this._documentOnDropEditProviders.delete(t))));
  }
  async $resolveDocumentOnDropFileData(t, e, n) {
    const i = this._documentOnDropEditProviders.get(t);
    if (!i) throw new Error("Could not find provider");
    return i.resolveDocumentOnDropFileData(e, n);
  }
};
VA = Ae([Uv(hg.MainThreadLanguageFeatures), F(1, Dh), F(2, yA), F(3, Dd), F(4, rh), F(5, Mh)], VA);
var $7c = class {
  constructor(t, e, n, i) {
    this._handle = t, this._proxy = e, this._uriIdentService = i, this.dataTransfers = new B7c(), this.copyMimeTypes = n.copyMimeTypes ?? [], this.pasteMimeTypes = n.pasteMimeTypes ?? [], this.providedPasteEditKinds = n.providedPasteEditKinds?.map(r => new PC(r)) ?? [], n.supportsCopy && (this.prepareDocumentPaste = async (r, s, o, a) => {
      const l = await pUn.fromList(o);
      if (a.isCancellationRequested) return;
      const c = await this._proxy.$prepareDocumentPaste(t, r.uri, s, l, a);
      if (!c) return;
      const u = new Mbn();
      for (const [d, h] of c.items) u.replace(d, zci(h.asString, h.id));
      return u;
    }), n.supportsPaste && (this.provideDocumentPasteEdits = async (r, s, o, a, l) => {
      const c = this.dataTransfers.add(o);
      try {
        const u = await pUn.fromList(o);
        if (l.isCancellationRequested) return;
        const d = await this._proxy.$providePasteEdits(this._handle, c.id, r.uri, s, u, {
          only: a.only?.value,
          triggerKind: a.triggerKind
        }, l);
        return d ? {
          edits: d.map(h => ({
            ...h,
            kind: h.kind ? new PC(h.kind.value) : new PC(""),
            yieldTo: h.yieldTo?.map(p => ({
              kind: new PC(p)
            })),
            additionalEdit: h.additionalEdit ? Ept(h.additionalEdit, this._uriIdentService, p => this.resolveFileData(c.id, p)) : void 0
          })),
          dispose: () => {
            const h = d[0]?._cacheId?.[0];
            typeof h == "number" && this._proxy.$releasePasteEdits(this._handle, h);
          }
        } : void 0;
      } finally {
        c.dispose();
      }
    }), n.supportsResolve && (this.resolveDocumentPasteEdit = async (r, s) => {
      const o = await this._proxy.$resolvePasteEdit(this._handle, r._cacheId, s);
      return typeof o.insertText < "u" && (r.insertText = o.insertText), o.additionalEdit && (r.additionalEdit = Ept(o.additionalEdit, this._uriIdentService)), r;
    });
  }
  resolveFileData(t, e) {
    return this.dataTransfers.resolveFileData(t, e);
  }
};
$7c = Ae([F(3, rh)], $7c);
var H7c = class {
  constructor(t, e, n, i) {
    this._handle = t, this._proxy = e, this._uriIdentService = i, this.dataTransfers = new B7c(), this.dropMimeTypes = n?.dropMimeTypes ?? ["*/*"], this.providedDropEditKinds = n?.providedDropKinds?.map(r => new PC(r)), n?.supportsResolve && (this.resolveDocumentDropEdit = async (r, s) => {
      const o = await this._proxy.$resolvePasteEdit(this._handle, r._cacheId, s);
      return o.additionalEdit && (r.additionalEdit = Ept(o.additionalEdit, this._uriIdentService)), r;
    });
  }
  async provideDocumentDropEdits(t, e, n, i) {
    const r = this.dataTransfers.add(n);
    try {
      const s = await pUn.fromList(n);
      if (i.isCancellationRequested) return;
      const o = await this._proxy.$provideDocumentOnDropEdits(this._handle, r.id, t.uri, e, s, i);
      return o ? {
        edits: o.map(a => ({
          ...a,
          yieldTo: a.yieldTo?.map(l => ({
            kind: new PC(l)
          })),
          kind: a.kind ? new PC(a.kind) : void 0,
          additionalEdit: Ept(a.additionalEdit, this._uriIdentService, l => this.resolveDocumentOnDropFileData(r.id, l))
        })),
        dispose: () => {
          const a = o[0]?._cacheId?.[0];
          typeof a == "number" && this._proxy.$releaseDocumentOnDropEdits(this._handle, a);
        }
      } : void 0;
    } finally {
      r.dispose();
    }
  }
  resolveDocumentOnDropFileData(t, e) {
    return this.dataTransfers.resolveFileData(t, e);
  }
};
H7c = Ae([F(3, rh)], H7c);
var Y0E = class {
    constructor(t, e, n, i) {
      this._proxy = t, this._handle = e, this._legend = n, this.onDidChange = i;
    }
    releaseDocumentSemanticTokens(t) {
      t && this._proxy.$releaseDocumentSemanticTokens(this._handle, parseInt(t, 10));
    }
    getLegend() {
      return this._legend;
    }
    async provideDocumentSemanticTokens(t, e, n) {
      const i = e ? parseInt(e, 10) : 0,
        r = await this._proxy.$provideDocumentSemanticTokens(this._handle, t.uri, i, n);
      if (!r || n.isCancellationRequested) return null;
      const s = YXf(r);
      return s.type === "full" ? {
        resultId: String(s.id),
        data: s.data
      } : {
        resultId: String(s.id),
        edits: s.deltas
      };
    }
  },
  X0E = class {
    constructor(t, e, n) {
      this._proxy = t, this._handle = e, this._legend = n;
    }
    getLegend() {
      return this._legend;
    }
    async provideDocumentRangeSemanticTokens(t, e, n) {
      const i = await this._proxy.$provideDocumentRangeSemanticTokens(this._handle, t.uri, e, n);
      if (!i || n.isCancellationRequested) return null;
      const r = YXf(i);
      if (r.type === "full") return {
        resultId: String(r.id),
        data: r.data
      };
      throw new Error("Unexpected");
    }
  };
E(), Sn(), Vp(), Ep(), Js(), Pm(), E(), Da(), Un(), kt();
var kzi = Qn("ILanguageStatusService"),
  Q0E = class {
    constructor() {
      this._provider = new HR(), this.onDidChange = this._provider.onDidChange;
    }
    addStatus(t) {
      return this._provider.register(t.selector, t);
    }
    getLanguageStatus(t) {
      return this._provider.ordered(t).sort((e, n) => {
        let i = n.severity - e.severity;
        return i === 0 && (i = cZ(e.source, n.source)), i === 0 && (i = cZ(e.id, n.id)), i;
      });
    }
  };
Cn(kzi, Q0E, 1), Ve();
var gvb = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._languageService = e, this._modelService = n, this._resolverService = i, this._languageStatusService = r, this._status = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostLanguages), this._proxy.$acceptLanguageIds(e.getRegisteredLanguageIds()), this._register(e.onDidChange(s => {
      this._proxy.$acceptLanguageIds(e.getRegisteredLanguageIds());
    }));
  }
  async $changeLanguage(t, e) {
    if (!this._languageService.isRegisteredLanguageId(e)) return Promise.reject(new Error(`Unknown language id: ${e}`));
    const n = st.revive(t),
      i = await this._resolverService.createModelReference(n);
    try {
      i.object.textEditorModel.setLanguage(this._languageService.createById(e));
    } finally {
      i.dispose();
    }
  }
  async $tokensAtPosition(t, e) {
    const n = st.revive(t),
      i = this._modelService.getModel(n);
    if (!i) return;
    i.tokenization.tokenizeIfCheap(e.lineNumber);
    const r = i.tokenization.getLineTokens(e.lineNumber),
      s = r.findTokenIndexAtOffset(e.column - 1);
    return {
      type: r.getStandardTokenType(s),
      range: new zt(e.lineNumber, 1 + r.getStartOffset(s), e.lineNumber, 1 + r.getEndOffset(s))
    };
  }
  $setLanguageStatus(t, e) {
    this._status.set(t, this._languageStatusService.addStatus(e));
  }
  $removeLanguageStatus(t) {
    this._status.deleteAndDispose(t);
  }
};
gvb = Ae([Uv(hg.MainThreadLanguages), F(1, Dh), F(2, ld), F(3, zh), F(4, kzi)], gvb), E(), Xi(), Ve(), Sn(), ds(), hb();
var vvb = class {
  constructor(t, e) {
    this.loggerService = e, this.disposables = new Pt(), this._extHostProxy = t.getProxy(kb.ExtHostLogLevelServiceShape), this.disposables.add(e.onDidChangeLogLevel(n => {
      Yyr(n) ? this._extHostProxy.$setLogLevel(n) : this._extHostProxy.$setLogLevel(n[1], n[0]);
    })), W7c.add(this);
  }
  flushExtensionHostLogs() {
    this._extHostProxy.$flushLogs();
  }
  $log(t, e) {
    const n = this.loggerService.getLogger(st.revive(t));
    if (!n) throw new Error("Create the logger before logging");
    for (const [i, r] of e) dgd(n, i, r);
  }
  async $createLogger(t, e) {
    this.loggerService.createLogger(st.revive(t), e);
  }
  async $registerLogger(t) {
    this.loggerService.registerLogger({
      ...t,
      resource: st.revive(t.resource)
    });
  }
  async $deregisterLogger(t) {
    this.loggerService.deregisterLogger(st.revive(t));
  }
  async $setVisibility(t, e) {
    this.loggerService.setVisibility(st.revive(t), e);
  }
  $flush(t) {
    const e = this.loggerService.getLogger(st.revive(t));
    if (!e) throw new Error("Create the logger before flushing");
    e.flush();
  }
  dispose() {
    W7c.delete(this), this.disposables.dispose();
  }
};
vvb = Ae([Uv(hg.MainThreadLogger), F(1, gA)], vvb), us.registerCommand("_extensionTests.setLogLevel", function (t, e) {
  const n = t.get(gA),
    i = t.get(oy);
  if (i.isExtensionDevelopment && i.extensionTestsLocationURI) {
    const r = Wei(e);
    r !== void 0 && n.setLogLevel(r);
  }
}), us.registerCommand("_extensionTests.getLogLevel", function (t) {
  const e = t.get(Ni);
  return _Ae(e.getLevel());
});
var W7c = new Set();
us.registerCommand("_cursor.flushExtensionHostLogs", function () {
  for (const t of W7c) t.flushExtensionHostLogs();
}), E(), Lt(), gu(), _d(), Gs(), qt(), ds(), Ja(), id(), ao();
var _vb = class {
  constructor(t, e, n, i, r, s, o) {
    this._notificationService = e, this._commandService = n, this._dialogService = i, this._reactiveStorageService = s, this._environmentService = o, this.extensionsListener = r.onDidChangeExtensions(a => {
      for (const l of a.removed) this._notificationService.removeFilter(l.identifier.value);
    });
  }
  dispose() {
    this.extensionsListener.dispose();
  }
  $showMessage(t, e, n, i) {
    return n.modal ? this._showModalMessage(t, e, n.detail, i, n.useCustom) : this._showMessage(t, e, i, n);
  }
  _showMessage(t, e, n, i) {
    return new Promise(r => {
      const s = n.map(c => Cf({
        id: `_extension_message_handle_${c.handle}`,
        label: c.title,
        enabled: !0,
        run: () => (r(c.handle), Promise.resolve())
      }));
      let o;
      i.source && (o = {
        label: i.source.label,
        id: i.source.identifier.value
      }), o || (o = D(2775, null));
      const a = [];
      i.source && !this._environmentService.isGlass && a.push(Cf({
        id: i.source.identifier.value,
        label: D(2776, null),
        run: () => this._commandService.executeCommand("_extensions.manage", i.source.identifier.value)
      }));
      const l = this._notificationService.notify({
        severity: t,
        message: e,
        actions: {
          primary: s,
          secondary: a
        },
        source: o
      });
      sn.once(l.onDidClose)(() => {
        r(void 0);
      });
    });
  }
  async _showModalMessage(t, e, n, i, r) {
    const s = [];
    let o;
    for (const l of i) {
      const c = {
        label: l.title,
        run: () => l.handle
      };
      l.isCloseAffordance ? o = c : s.push(c);
    }
    o || (s.length > 0 ? o = {
      label: D(2777, null),
      run: () => {}
    } : o = {
      label: D(2778, null),
      run: () => {}
    });
    const {
      result: a
    } = await this._dialogService.prompt({
      type: t,
      message: e,
      detail: n,
      buttons: s,
      cancelButton: o,
      custom: r
    });
    return a;
  }
};
_vb = Ae([Uv(hg.MainThreadMessageService), F(1, $r), F(2, sr), F(3, ud), F(4, nd), F(5, ia), F(6, cs)], _vb), E(), qt(), Ve(), E(), za(), qt(), Ve(), Trs();
var Z0E = (t, e, n, i) => {
    const r = new Uint8Array(16);
    for (let a = 0; a < 16; a++) r[a] = Math.round(Math.random() * 256);
    const s = e2(Ar.wrap(r));
    return [`GET ${i?.doNotIncludeWsLocalhostPrefix === !0 ? "" : "ws://localhost"}${i?.path ?? t}?${e}&skipWebSocketFrames=true HTTP/1.1`, ...(i?.headers ?? []), "Connection: Upgrade", "Upgrade: websocket", `Sec-WebSocket-Key: ${s}`].join(`\r
`) + `\r
\r
`;
  },
  bvb = Ar.fromString(`\r
\r
`);
async function J0E(t, e, n, i, r) {
  t.write(Ar.fromString(Z0E(e, n, i, t.connectionOptions)));
  const s = new Pt();
  try {
    return await new Promise((o, a) => {
      let l;
      s.add(t.onData(c => {
        l ? l = Ar.concat([l, c], l.byteLength + c.byteLength) : l = c;
        const u = l.indexOf(bvb);
        if (u === -1) return;
        o(t), t.pauseData();
        const d = l.slice(u + bvb.byteLength);
        d.byteLength && r.onData.fire(d);
      })), s.add(t.onClose(c => a(c ?? new Error("socket closed")))), s.add(t.onEnd(() => a(new Error("socket ended"))));
    });
  } catch (o) {
    throw t.dispose(), o;
  } finally {
    s.dispose();
  }
}