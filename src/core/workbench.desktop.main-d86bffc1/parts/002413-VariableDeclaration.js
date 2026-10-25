var CT = class extends Ee {
  constructor(e, t, n, i, r, s) {
    if (super(), this._languageService = t, this._languageConfigurationService = n, this._languageFeaturesService = i, this._uriIdentService = r, this._metricsService = s, this._registrations = this._register(new fo()), this._pasteEditProviders = new Map(), this._documentOnDropEditProviders = new Map(), this._proxy = this._wrapProxy(e.getProxy(og.ExtHostLanguageFeatures)), this._languageService) {
      const o = () => {
        const a = [];
        for (const c of t.getRegisteredLanguageIds()) {
          const l = this._languageConfigurationService.getLanguageConfiguration(c).getWordDefinition();
          a.push({
            languageId: c,
            regexSource: l.source,
            regexFlags: l.flags
          });
        }
        this._proxy.$setWordDefinitions(a);
      };
      this._register(this._languageConfigurationService.onDidChange(a => {
        if (!a.languageId) o();else {
          const c = this._languageConfigurationService.getLanguageConfiguration(a.languageId).getWordDefinition();
          this._proxy.$setWordDefinitions([{
            languageId: a.languageId,
            regexSource: c.source,
            regexFlags: c.flags
          }]);
        }
      })), o();
    }
  }
  $unregister(e) {
    this._registrations.deleteAndDispose(e);
  }
  _wrapProxy(e) {
    return new Proxy(e, {
      get: (t, n) => {
        const i = t[n];
        return typeof i != "function" ? i : (...r) => {
          const s = performance.now(),
            o = i.apply(t, r),
            a = String(n),
            c = () => {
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
          return o instanceof Promise ? o.finally(c) : (c(), o);
        };
      }
    });
  }
  static _reviveLocationDto(e) {
    return e && (Array.isArray(e) ? (e.forEach(t => CT._reviveLocationDto(t)), e) : (e.uri = Ae.revive(e.uri), e));
  }
  static _reviveLocationLinkDto(e) {
    return e && (Array.isArray(e) ? (e.forEach(t => CT._reviveLocationLinkDto(t)), e) : (e.uri = Ae.revive(e.uri), e));
  }
  static _reviveWorkspaceSymbolDto(e) {
    return e && (Array.isArray(e) ? (e.forEach(CT._reviveWorkspaceSymbolDto), e) : (e.location = CT._reviveLocationDto(e.location), e));
  }
  static _reviveCodeActionDto(e, t) {
    return e?.forEach(n => sWe(n.edit, t)), e;
  }
  static _reviveLinkDTO(e) {
    return e.url && typeof e.url != "string" && (e.url = Ae.revive(e.url)), e;
  }
  static _reviveCallHierarchyItemDto(e) {
    return e && (e.uri = Ae.revive(e.uri)), e;
  }
  static _reviveTypeHierarchyItemDto(e) {
    return e && (e.uri = Ae.revive(e.uri)), e;
  }
  $registerDocumentSymbolProvider(e, t, n) {
    this._registrations.set(e, this._languageFeaturesService.documentSymbolProvider.register(t, {
      displayName: n,
      provideDocumentSymbols: (i, r) => this._proxy.$provideDocumentSymbols(e, i.uri, r)
    }));
  }
  $registerCodeLensSupport(e, t, n) {
    const i = {
      provideCodeLenses: async (r, s) => {
        const o = await this._proxy.$provideCodeLenses(e, r.uri, s);
        if (o) return {
          lenses: o.lenses,
          dispose: () => o.cacheId && this._proxy.$releaseCodeLenses(e, o.cacheId)
        };
      },
      resolveCodeLens: async (r, s, o) => {
        const a = await this._proxy.$resolveCodeLens(e, s, o);
        if (a) return {
          ...a,
          range: r.validateRange(a.range)
        };
      }
    };
    if (typeof n == "number") {
      const r = new be();
      this._registrations.set(n, r), i.onDidChange = r.event;
    }
    this._registrations.set(e, this._languageFeaturesService.codeLensProvider.register(t, i));
  }
  $emitCodeLensEvent(e, t) {
    const n = this._registrations.get(e);
    n instanceof be && n.fire(t);
  }
  $registerDefinitionSupport(e, t) {
    this._registrations.set(e, this._languageFeaturesService.definitionProvider.register(t, {
      provideDefinition: (n, i, r) => this._proxy.$provideDefinition(e, n.uri, i, r).then(CT._reviveLocationLinkDto)
    }));
  }
  $registerDeclarationSupport(e, t) {
    this._registrations.set(e, this._languageFeaturesService.declarationProvider.register(t, {
      provideDeclaration: (n, i, r) => this._proxy.$provideDeclaration(e, n.uri, i, r).then(CT._reviveLocationLinkDto)
    }));
  }
  $registerImplementationSupport(e, t) {
    this._registrations.set(e, this._languageFeaturesService.implementationProvider.register(t, {
      provideImplementation: (n, i, r) => this._proxy.$provideImplementation(e, n.uri, i, r).then(CT._reviveLocationLinkDto)
    }));
  }
  $registerTypeDefinitionSupport(e, t) {
    this._registrations.set(e, this._languageFeaturesService.typeDefinitionProvider.register(t, {
      provideTypeDefinition: (n, i, r) => this._proxy.$provideTypeDefinition(e, n.uri, i, r).then(CT._reviveLocationLinkDto)
    }));
  }
  $registerHoverProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.hoverProvider.register(t, {
      provideHover: async (n, i, r, s) => {
        const o = {
          verbosityRequest: s?.verbosityRequest ? {
            verbosityDelta: s.verbosityRequest.verbosityDelta,
            previousHover: {
              id: s.verbosityRequest.previousHover.id
            }
          } : void 0
        };
        return await this._proxy.$provideHover(e, n.uri, i, o, r);
      }
    }));
  }
  $registerEvaluatableExpressionProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.evaluatableExpressionProvider.register(t, {
      provideEvaluatableExpression: (n, i, r) => this._proxy.$provideEvaluatableExpression(e, n.uri, i, r)
    }));
  }
  $registerInlineValuesProvider(e, t, n) {
    const i = {
      provideInlineValues: (r, s, o, a) => this._proxy.$provideInlineValues(e, r.uri, s, o, a)
    };
    if (typeof n == "number") {
      const r = new be();
      this._registrations.set(n, r), i.onDidChangeInlineValues = r.event;
    }
    this._registrations.set(e, this._languageFeaturesService.inlineValuesProvider.register(t, i));
  }
  $emitInlineValuesEvent(e, t) {
    const n = this._registrations.get(e);
    n instanceof be && n.fire(t);
  }
  $registerDocumentHighlightProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.documentHighlightProvider.register(t, {
      provideDocumentHighlights: (n, i, r) => this._proxy.$provideDocumentHighlights(e, n.uri, i, r)
    }));
  }
  $registerMultiDocumentHighlightProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.multiDocumentHighlightProvider.register(t, {
      selector: t,
      provideMultiDocumentHighlights: (n, i, r, s) => this._proxy.$provideMultiDocumentHighlights(e, n.uri, i, r.map(o => o.uri), s).then(o => {
        if (o == null) return;
        const a = new $c();
        return o?.forEach(c => {
          const l = Ae.revive(c.uri);
          a.has(l) ? a.get(l).push(...c.highlights) : a.set(l, c.highlights);
        }), a;
      })
    }));
  }
  $registerLinkedEditingRangeProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.linkedEditingRangeProvider.register(t, {
      provideLinkedEditingRanges: async (n, i, r) => {
        const s = await this._proxy.$provideLinkedEditingRanges(e, n.uri, i, r);
        if (s) return {
          ranges: s.ranges,
          wordPattern: s.wordPattern ? CT._reviveRegExp(s.wordPattern) : void 0
        };
      }
    }));
  }
  $registerReferenceSupport(e, t) {
    this._registrations.set(e, this._languageFeaturesService.referenceProvider.register(t, {
      provideReferences: (n, i, r, s) => this._proxy.$provideReferences(e, n.uri, i, r, s).then(CT._reviveLocationDto)
    }));
  }
  $registerCodeActionSupport(e, t, n, i, r, s) {
    const o = {
      provideCodeActions: async (a, c, l, u) => {
        const h = await this._proxy.$provideCodeActions(e, a.uri, c, l, u);
        if (h) return {
          actions: CT._reviveCodeActionDto(h.actions, this._uriIdentService),
          dispose: () => {
            typeof h.cacheId == "number" && this._proxy.$releaseCodeActions(e, h.cacheId);
          }
        };
      },
      providedCodeActionKinds: n.providedKinds,
      documentation: n.documentation,
      displayName: i,
      extensionId: r
    };
    s && (o.resolveCodeAction = async (a, c) => {
      const l = await this._proxy.$resolveCodeAction(e, a.cacheId, c);
      return l.edit && (a.edit = sWe(l.edit, this._uriIdentService)), l.command && (a.command = l.command), a;
    }), this._registrations.set(e, this._languageFeaturesService.codeActionProvider.register(t, o));
  }
  $registerPasteEditProvider(e, t, n) {
    const i = new _Qo(e, this._proxy, n, this._uriIdentService);
    this._pasteEditProviders.set(e, i), this._registrations.set(e, T_(this._languageFeaturesService.documentPasteEditProvider.register(t, i), en(() => this._pasteEditProviders.delete(e))));
  }
  $resolvePasteFileData(e, t, n) {
    const i = this._pasteEditProviders.get(e);
    if (!i) throw new Error("Could not find provider");
    return i.resolveFileData(t, n);
  }
  $registerDocumentFormattingSupport(e, t, n, i) {
    this._registrations.set(e, this._languageFeaturesService.documentFormattingEditProvider.register(t, {
      extensionId: n,
      displayName: i,
      provideDocumentFormattingEdits: (r, s, o) => this._proxy.$provideDocumentFormattingEdits(e, r.uri, s, o)
    }));
  }
  $registerRangeFormattingSupport(e, t, n, i, r) {
    this._registrations.set(e, this._languageFeaturesService.documentRangeFormattingEditProvider.register(t, {
      extensionId: n,
      displayName: i,
      provideDocumentRangeFormattingEdits: (s, o, a, c) => this._proxy.$provideDocumentRangeFormattingEdits(e, s.uri, o, a, c),
      provideDocumentRangesFormattingEdits: r ? (s, o, a, c) => this._proxy.$provideDocumentRangesFormattingEdits(e, s.uri, o, a, c) : void 0
    }));
  }
  $registerOnTypeFormattingSupport(e, t, n, i) {
    this._registrations.set(e, this._languageFeaturesService.onTypeFormattingEditProvider.register(t, {
      extensionId: i,
      autoFormatTriggerCharacters: n,
      provideOnTypeFormattingEdits: (r, s, o, a, c) => this._proxy.$provideOnTypeFormattingEdits(e, r.uri, s, o, a, c)
    }));
  }
  $registerNavigateTypeSupport(e, t, n) {
    let i;
    const r = {
      extensionID: t,
      provideWorkspaceSymbols: async (s, o) => {
        const a = await this._proxy.$provideWorkspaceSymbols(e, s, o);
        return i !== void 0 && this._proxy.$releaseWorkspaceSymbols(e, i), i = a.cacheId, CT._reviveWorkspaceSymbolDto(a.symbols);
      }
    };
    n && (r.resolveWorkspaceSymbol = async (s, o) => {
      const a = await this._proxy.$resolveWorkspaceSymbol(e, s, o);
      return a && CT._reviveWorkspaceSymbolDto(a);
    }), this._registrations.set(e, Jtr.register(r));
  }
  $registerRenameSupport(e, t, n) {
    this._registrations.set(e, this._languageFeaturesService.renameProvider.register(t, {
      provideRenameEdits: (i, r, s, o) => this._proxy.$provideRenameEdits(e, i.uri, r, s, o).then(a => sWe(a, this._uriIdentService)),
      resolveRenameLocation: n ? (i, r, s) => this._proxy.$resolveRenameLocation(e, i.uri, r, s) : void 0
    }));
  }
  $registerNewSymbolNamesProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.newSymbolNamesProvider.register(t, {
      supportsAutomaticNewSymbolNamesTriggerKind: this._proxy.$supportsAutomaticNewSymbolNamesTriggerKind(e),
      provideNewSymbolNames: (n, i, r, s) => this._proxy.$provideNewSymbolNames(e, n.uri, i, r, s)
    }));
  }
  $registerDocumentSemanticTokensProvider(e, t, n, i) {
    let r;
    if (typeof i == "number") {
      const s = new be();
      this._registrations.set(i, s), r = s.event;
    }
    this._registrations.set(e, this._languageFeaturesService.documentSemanticTokensProvider.register(t, new Q9b(this._proxy, e, n, r)));
  }
  $emitDocumentSemanticTokensEvent(e) {
    const t = this._registrations.get(e);
    t instanceof be && t.fire(void 0);
  }
  $registerDocumentRangeSemanticTokensProvider(e, t, n) {
    this._registrations.set(e, this._languageFeaturesService.documentRangeSemanticTokensProvider.register(t, new J9b(this._proxy, e, n)));
  }
  static _inflateSuggestDto(e, t, n) {
    const i = t.a,
      r = t.o,
      s = t.n,
      o = t.k;
    let a;
    return r && (a = {
      $ident: s,
      id: r,
      title: "",
      arguments: s ? [s] : t.p
    }), {
      label: i,
      extensionId: n,
      kind: t.b ?? nf.Property,
      tags: t.m,
      detail: t.c,
      documentation: t.d,
      sortText: t.e,
      filterText: t.f,
      preselect: t.g,
      insertText: t.h ?? (typeof i == "string" ? i : i.label),
      range: t.j ?? e,
      insertTextRules: t.i,
      commitCharacters: o ? Array.from(o) : void 0,
      additionalTextEdits: t.l,
      command: a,
      _id: t.x
    };
  }
  $registerCompletionsProvider(e, t, n, i, r) {
    const s = {
      triggerCharacters: n,
      _debugDisplayName: `${r.value}(${n.join("")})`,
      provideCompletionItems: async (o, a, c, l) => {
        const u = await this._proxy.$provideCompletionItems(e, o.uri, a, c, l);
        return u && {
          suggestions: u.b.map(h => CT._inflateSuggestDto(u.a, h, r)),
          incomplete: u.c || !1,
          duration: u.d,
          dispose: () => {
            typeof u.x == "number" && this._proxy.$releaseCompletionItems(e, u.x);
          }
        };
      }
    };
    i && (s.resolveCompletionItem = (o, a) => this._proxy.$resolveCompletionItem(e, o._id, a).then(c => {
      if (!c) return o;
      const l = CT._inflateSuggestDto(o.range, c, r);
      return $3(o, l, !0);
    })), this._registrations.set(e, this._languageFeaturesService.completionProvider.register(t, s));
  }
  $registerInlineCompletionsSupport(e, t, n, i, r, s, o) {
    const a = {
      provideInlineCompletions: async (c, l, u, h) => this._proxy.$provideInlineCompletions(e, c.uri, l, u, h),
      provideInlineEditsForRange: async (c, l, u, h) => this._proxy.$provideInlineEditsForRange(e, c.uri, l, u, h),
      handleItemDidShow: async (c, l, u) => {
        n && (await this._proxy.$handleInlineCompletionDidShow(e, c.pid, l.idx, u));
      },
      handlePartialAccept: async (c, l, u, h) => {
        n && (await this._proxy.$handleInlineCompletionPartialAccept(e, c.pid, l.idx, u, h));
      },
      freeInlineCompletions: c => {
        this._proxy.$freeInlineCompletionsList(e, c.pid);
      },
      handleRejection: async (c, l) => {
        n && (await this._proxy.$handleInlineCompletionRejection(e, c.pid, l.idx));
      },
      groupId: i,
      yieldsToGroupIds: r,
      debounceDelayMs: o,
      displayName: s,
      toString() {
        return `InlineCompletionsProvider(${i})`;
      }
    };
    this._registrations.set(e, this._languageFeaturesService.inlineCompletionsProvider.register(t, a));
  }
  $registerInlineEditProvider(e, t, n, i) {
    const r = {
      displayName: i,
      provideInlineEdit: async (s, o, a) => this._proxy.$provideInlineEdit(e, s.uri, o, a),
      freeInlineEdit: s => {
        this._proxy.$freeInlineEdit(e, s.pid);
      }
    };
    this._registrations.set(e, this._languageFeaturesService.inlineEditProvider.register(t, r));
  }
  $registerSignatureHelpProvider(e, t, n) {
    this._registrations.set(e, this._languageFeaturesService.signatureHelpProvider.register(t, {
      signatureHelpTriggerCharacters: n.triggerCharacters,
      signatureHelpRetriggerCharacters: n.retriggerCharacters,
      provideSignatureHelp: async (i, r, s, o) => {
        const a = await this._proxy.$provideSignatureHelp(e, i.uri, r, o, s);
        if (a) return {
          value: a,
          dispose: () => {
            this._proxy.$releaseSignatureHelp(e, a.id);
          }
        };
      }
    }));
  }
  $registerInlayHintsProvider(e, t, n, i, r) {
    const s = {
      displayName: r,
      provideInlayHints: async (o, a, c) => {
        const l = await this._proxy.$provideInlayHints(e, o.uri, a, c);
        if (l) return {
          hints: d$(l.hints),
          dispose: () => {
            l.cacheId && this._proxy.$releaseInlayHints(e, l.cacheId);
          }
        };
      }
    };
    if (n && (s.resolveInlayHint = async (o, a) => {
      const c = o;
      if (!c.cacheId) return o;
      const l = await this._proxy.$resolveInlayHint(e, c.cacheId, a);
      if (a.isCancellationRequested) throw new Ml();
      return l ? {
        ...o,
        tooltip: l.tooltip,
        label: d$(l.label),
        textEdits: l.textEdits
      } : o;
    }), typeof i == "number") {
      const o = new be();
      this._registrations.set(i, o), s.onDidChangeInlayHints = o.event;
    }
    this._registrations.set(e, this._languageFeaturesService.inlayHintsProvider.register(t, s));
  }
  $emitInlayHintsEvent(e) {
    const t = this._registrations.get(e);
    t instanceof be && t.fire(void 0);
  }
  $registerDocumentLinkProvider(e, t, n) {
    const i = {
      provideLinks: (r, s) => this._proxy.$provideDocumentLinks(e, r.uri, s).then(o => {
        if (o) return {
          links: o.links.map(CT._reviveLinkDTO),
          dispose: () => {
            typeof o.cacheId == "number" && this._proxy.$releaseDocumentLinks(e, o.cacheId);
          }
        };
      })
    };
    n && (i.resolveLink = (r, s) => {
      const o = r;
      return o.cacheId ? this._proxy.$resolveDocumentLink(e, o.cacheId, s).then(a => a && CT._reviveLinkDTO(a)) : r;
    }), this._registrations.set(e, this._languageFeaturesService.linkProvider.register(t, i));
  }
  $registerDocumentColorProvider(e, t) {
    const n = this._proxy;
    this._registrations.set(e, this._languageFeaturesService.colorProvider.register(t, {
      provideDocumentColors: (i, r) => n.$provideDocumentColors(e, i.uri, r).then(s => s.map(o => {
        const [a, c, l, u] = o.color;
        return {
          color: {
            red: a,
            green: c,
            blue: l,
            alpha: u
          },
          range: o.range
        };
      })),
      provideColorPresentations: (i, r, s) => n.$provideColorPresentations(e, i.uri, {
        color: [r.color.red, r.color.green, r.color.blue, r.color.alpha],
        range: r.range
      }, s)
    }));
  }
  $registerFoldingRangeProvider(e, t, n, i) {
    const r = {
      id: n.value,
      provideFoldingRanges: (s, o, a) => this._proxy.$provideFoldingRanges(e, s.uri, o, a)
    };
    if (typeof i == "number") {
      const s = new be();
      this._registrations.set(i, s), r.onDidChange = s.event;
    }
    this._registrations.set(e, this._languageFeaturesService.foldingRangeProvider.register(t, r));
  }
  $emitFoldingRangeEvent(e, t) {
    const n = this._registrations.get(e);
    n instanceof be && n.fire(t);
  }
  $registerSelectionRangeProvider(e, t) {
    this._registrations.set(e, this._languageFeaturesService.selectionRangeProvider.register(t, {
      provideSelectionRanges: (n, i, r) => this._proxy.$provideSelectionRanges(e, n.uri, i, r)
    }));
  }
  $registerCallHierarchyProvider(e, t) {
    this._registrations.set(e, DWn.register(t, {
      prepareCallHierarchy: async (n, i, r) => {
        const s = await this._proxy.$prepareCallHierarchy(e, n.uri, i, r);
        if (!(!s || s.length === 0)) return {
          dispose: () => {
            for (const o of s) this._proxy.$releaseCallHierarchy(e, o._sessionId);
          },
          roots: s.map(CT._reviveCallHierarchyItemDto)
        };
      },
      provideOutgoingCalls: async (n, i) => {
        const r = await this._proxy.$provideCallHierarchyOutgoingCalls(e, n._sessionId, n._itemId, i);
        return r && (r.forEach(s => {
          s.to = CT._reviveCallHierarchyItemDto(s.to);
        }), r);
      },
      provideIncomingCalls: async (n, i) => {
        const r = await this._proxy.$provideCallHierarchyIncomingCalls(e, n._sessionId, n._itemId, i);
        return r && (r.forEach(s => {
          s.from = CT._reviveCallHierarchyItemDto(s.from);
        }), r);
      }
    }));
  }
  static _reviveRegExp(e) {
    return new RegExp(e.pattern, e.flags);
  }
  static _reviveIndentationRule(e) {
    return {
      decreaseIndentPattern: CT._reviveRegExp(e.decreaseIndentPattern),
      increaseIndentPattern: CT._reviveRegExp(e.increaseIndentPattern),
      indentNextLinePattern: e.indentNextLinePattern ? CT._reviveRegExp(e.indentNextLinePattern) : void 0,
      unIndentedLinePattern: e.unIndentedLinePattern ? CT._reviveRegExp(e.unIndentedLinePattern) : void 0
    };
  }
  static _reviveOnEnterRule(e) {
    return {
      beforeText: CT._reviveRegExp(e.beforeText),
      afterText: e.afterText ? CT._reviveRegExp(e.afterText) : void 0,
      previousLineText: e.previousLineText ? CT._reviveRegExp(e.previousLineText) : void 0,
      action: e.action
    };
  }
  static _reviveOnEnterRules(e) {
    return e.map(CT._reviveOnEnterRule);
  }
  $setLanguageConfiguration(e, t, n) {
    const i = {
      comments: n.comments,
      brackets: n.brackets,
      wordPattern: n.wordPattern ? CT._reviveRegExp(n.wordPattern) : void 0,
      indentationRules: n.indentationRules ? CT._reviveIndentationRule(n.indentationRules) : void 0,
      onEnterRules: n.onEnterRules ? CT._reviveOnEnterRules(n.onEnterRules) : void 0,
      autoClosingPairs: void 0,
      surroundingPairs: void 0,
      __electricCharacterSupport: void 0
    };
    n.autoClosingPairs ? i.autoClosingPairs = n.autoClosingPairs : n.__characterPairSupport && (i.autoClosingPairs = n.__characterPairSupport.autoClosingPairs), n.__electricCharacterSupport && n.__electricCharacterSupport.docComment && (i.__electricCharacterSupport = {
      docComment: {
        open: n.__electricCharacterSupport.docComment.open,
        close: n.__electricCharacterSupport.docComment.close
      }
    }), this._languageService.isRegisteredLanguageId(t) && this._registrations.set(e, this._languageConfigurationService.register(t, i, 100));
  }
  $registerTypeHierarchyProvider(e, t) {
    this._registrations.set(e, LWn.register(t, {
      prepareTypeHierarchy: async (n, i, r) => {
        const s = await this._proxy.$prepareTypeHierarchy(e, n.uri, i, r);
        if (s) return {
          dispose: () => {
            for (const o of s) this._proxy.$releaseTypeHierarchy(e, o._sessionId);
          },
          roots: s.map(CT._reviveTypeHierarchyItemDto)
        };
      },
      provideSupertypes: async (n, i) => {
        const r = await this._proxy.$provideTypeHierarchySupertypes(e, n._sessionId, n._itemId, i);
        return r && r.map(CT._reviveTypeHierarchyItemDto);
      },
      provideSubtypes: async (n, i) => {
        const r = await this._proxy.$provideTypeHierarchySubtypes(e, n._sessionId, n._itemId, i);
        return r && r.map(CT._reviveTypeHierarchyItemDto);
      }
    }));
  }
  $registerDocumentOnDropEditProvider(e, t, n) {
    const i = new bQo(e, this._proxy, n, this._uriIdentService);
    this._documentOnDropEditProviders.set(e, i), this._registrations.set(e, T_(this._languageFeaturesService.documentDropEditProvider.register(t, i), en(() => this._documentOnDropEditProviders.delete(e))));
  }
  async $resolveDocumentOnDropFileData(e, t, n) {
    const i = this._documentOnDropEditProviders.get(e);
    if (!i) throw new Error("Could not find provider");
    return i.resolveDocumentOnDropFileData(t, n);
  }
};
CT = re([Wg(zp.MainThreadLanguageFeatures), C(1, gc), C(2, bC), C(3, sl), C(4, xa), C(5, yp)], CT);
var _Qo = class {
  constructor(e, t, n, i) {
    this._handle = e, this._proxy = t, this._uriIdentService = i, this.dataTransfers = new gQo(), this.copyMimeTypes = n.copyMimeTypes ?? [], this.pasteMimeTypes = n.pasteMimeTypes ?? [], this.providedPasteEditKinds = n.providedPasteEditKinds?.map(r => new Ck(r)) ?? [], n.supportsCopy && (this.prepareDocumentPaste = async (r, s, o, a) => {
      const c = await mJt.fromList(o);
      if (a.isCancellationRequested) return;
      const l = await this._proxy.$prepareDocumentPaste(e, r.uri, s, c, a);
      if (!l) return;
      const u = new J$n();
      for (const [h, p] of l.items) u.replace(h, Q$n(p.asString, p.id));
      return u;
    }), n.supportsPaste && (this.provideDocumentPasteEdits = async (r, s, o, a, c) => {
      const l = this.dataTransfers.add(o);
      try {
        const u = await mJt.fromList(o);
        if (c.isCancellationRequested) return;
        const h = await this._proxy.$providePasteEdits(this._handle, l.id, r.uri, s, u, {
          only: a.only?.value,
          triggerKind: a.triggerKind
        }, c);
        return h ? {
          edits: h.map(p => ({
            ...p,
            kind: p.kind ? new Ck(p.kind.value) : new Ck(""),
            yieldTo: p.yieldTo?.map(g => ({
              kind: new Ck(g)
            })),
            additionalEdit: p.additionalEdit ? sWe(p.additionalEdit, this._uriIdentService, g => this.resolveFileData(l.id, g)) : void 0
          })),
          dispose: () => {
            const p = h[0]?._cacheId?.[0];
            typeof p == "number" && this._proxy.$releasePasteEdits(this._handle, p);
          }
        } : void 0;
      } finally {
        l.dispose();
      }
    }), n.supportsResolve && (this.resolveDocumentPasteEdit = async (r, s) => {
      const o = await this._proxy.$resolvePasteEdit(this._handle, r._cacheId, s);
      return typeof o.insertText < "u" && (r.insertText = o.insertText), o.additionalEdit && (r.additionalEdit = sWe(o.additionalEdit, this._uriIdentService)), r;
    });
  }
  resolveFileData(e, t) {
    return this.dataTransfers.resolveFileData(e, t);
  }
};
_Qo = re([C(3, xa)], _Qo);
var bQo = class {
  constructor(e, t, n, i) {
    this._handle = e, this._proxy = t, this._uriIdentService = i, this.dataTransfers = new gQo(), this.dropMimeTypes = n?.dropMimeTypes ?? ["*/*"], this.providedDropEditKinds = n?.providedDropKinds?.map(r => new Ck(r)), n?.supportsResolve && (this.resolveDocumentDropEdit = async (r, s) => {
      const o = await this._proxy.$resolvePasteEdit(this._handle, r._cacheId, s);
      return o.additionalEdit && (r.additionalEdit = sWe(o.additionalEdit, this._uriIdentService)), r;
    });
  }
  async provideDocumentDropEdits(e, t, n, i) {
    const r = this.dataTransfers.add(n);
    try {
      const s = await mJt.fromList(n);
      if (i.isCancellationRequested) return;
      const o = await this._proxy.$provideDocumentOnDropEdits(this._handle, r.id, e.uri, t, s, i);
      return o ? {
        edits: o.map(a => ({
          ...a,
          yieldTo: a.yieldTo?.map(c => ({
            kind: new Ck(c)
          })),
          kind: a.kind ? new Ck(a.kind) : void 0,
          additionalEdit: sWe(a.additionalEdit, this._uriIdentService, c => this.resolveDocumentOnDropFileData(r.id, c))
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
  resolveDocumentOnDropFileData(e, t) {
    return this.dataTransfers.resolveFileData(e, t);
  }
};
bQo = re([C(3, xa)], bQo);
var Q9b = class {
    constructor(e, t, n, i) {
      this._proxy = e, this._handle = t, this._legend = n, this.onDidChange = i;
    }
    releaseDocumentSemanticTokens(e) {
      e && this._proxy.$releaseDocumentSemanticTokens(this._handle, parseInt(e, 10));
    }
    getLegend() {
      return this._legend;
    }
    async provideDocumentSemanticTokens(e, t, n) {
      const i = t ? parseInt(t, 10) : 0,
        r = await this._proxy.$provideDocumentSemanticTokens(this._handle, e.uri, i, n);
      if (!r || n.isCancellationRequested) return null;
      const s = TLp(r);
      return s.type === "full" ? {
        resultId: String(s.id),
        data: s.data
      } : {
        resultId: String(s.id),
        edits: s.deltas
      };
    }
  },
  J9b = class {
    constructor(e, t, n) {
      this._proxy = e, this._handle = t, this._legend = n;
    }
    getLegend() {
      return this._legend;
    }
    async provideDocumentRangeSemanticTokens(e, t, n) {
      const i = await this._proxy.$provideDocumentRangeSemanticTokens(this._handle, e.uri, t, n);
      if (!i || n.isCancellationRequested) return null;
      const r = TLp(i);
      if (r.type === "full") return {
        resultId: String(r.id),
        data: r.data
      };
      throw new Error("Unexpected");
    }
  };
I(), Qt(), El(), Gl(), rr(), jl(), I(), Ls(), Mn(), nt();
var gJt = vn("ILanguageStatusService"),
  e6b = class {
    constructor() {
      this._provider = new mE(), this.onDidChange = this._provider.onDidChange;
    }
    addStatus(e) {
      return this._provider.register(e.selector, e);
    }
    getLanguageStatus(e) {
      return this._provider.ordered(e).sort((t, n) => {
        let i = n.severity - t.severity;
        return i === 0 && (i = k5(t.source, n.source)), i === 0 && (i = k5(t.id, n.id)), i;
      });
    }
  };
un(gJt, e6b, 1), we();
var ZBp = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._languageService = t, this._modelService = n, this._resolverService = i, this._languageStatusService = r, this._status = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostLanguages), this._proxy.$acceptLanguageIds(t.getRegisteredLanguageIds()), this._register(t.onDidChange(s => {
      this._proxy.$acceptLanguageIds(t.getRegisteredLanguageIds());
    }));
  }
  async $changeLanguage(e, t) {
    if (!this._languageService.isRegisteredLanguageId(t)) return Promise.reject(new Error(`Unknown language id: ${t}`));
    const n = Ae.revive(e),
      i = await this._resolverService.createModelReference(n);
    try {
      i.object.textEditorModel.setLanguage(this._languageService.createById(t));
    } finally {
      i.dispose();
    }
  }
  async $tokensAtPosition(e, t) {
    const n = Ae.revive(e),
      i = this._modelService.getModel(n);
    if (!i) return;
    i.tokenization.tokenizeIfCheap(t.lineNumber);
    const r = i.tokenization.getLineTokens(t.lineNumber),
      s = r.findTokenIndexAtOffset(t.column - 1);
    return {
      type: r.getStandardTokenType(s),
      range: new _t(t.lineNumber, 1 + r.getStartOffset(s), t.lineNumber, 1 + r.getEndOffset(s))
    };
  }
  $setLanguageStatus(e, t) {
    this._status.set(e, this._languageStatusService.addStatus(t));
  }
  $removeLanguageStatus(e) {
    this._status.deleteAndDispose(e);
  }
};
ZBp = re([Wg(zp.MainThreadLanguages), C(1, gc), C(2, yc), C(3, wc), C(4, gJt)], ZBp), I(), Xn(), we(), Qt(), wi(), tf();
var QBp = class {
  constructor(e, t) {
    this.loggerService = t, this.disposables = new We(), this._extHostProxy = e.getProxy(og.ExtHostLogLevelServiceShape), this.disposables.add(t.onDidChangeLogLevel(n => {
      lki(n) ? this._extHostProxy.$setLogLevel(n) : this._extHostProxy.$setLogLevel(n[1], n[0]);
    })), yQo.add(this);
  }
  flushExtensionHostLogs() {
    this._extHostProxy.$flushLogs();
  }
  $log(e, t) {
    const n = this.loggerService.getLogger(Ae.revive(e));
    if (!n) throw new Error("Create the logger before logging");
    for (const [i, r] of t) j$c(n, i, r);
  }
  async $createLogger(e, t) {
    this.loggerService.createLogger(Ae.revive(e), t);
  }
  async $registerLogger(e) {
    this.loggerService.registerLogger({
      ...e,
      resource: Ae.revive(e.resource)
    });
  }
  async $deregisterLogger(e) {
    this.loggerService.deregisterLogger(Ae.revive(e));
  }
  async $setVisibility(e, t) {
    this.loggerService.setVisibility(Ae.revive(e), t);
  }
  $flush(e) {
    const t = this.loggerService.getLogger(Ae.revive(e));
    if (!t) throw new Error("Create the logger before flushing");
    t.flush();
  }
  dispose() {
    yQo.delete(this), this.disposables.dispose();
  }
};
QBp = re([Wg(zp.MainThreadLogger), C(1, c1)], QBp), xi.registerCommand("_extensionTests.setLogLevel", function (e, t) {
  const n = e.get(c1),
    i = e.get(rv);
  if (i.isExtensionDevelopment && i.extensionTestsLocationURI) {
    const r = Z_n(t);
    r !== void 0 && n.setLogLevel(r);
  }
}), xi.registerCommand("_extensionTests.getLogLevel", function (e) {
  const t = e.get(Gn);
  return Qfe(t.getLevel());
});
var yQo = new Set();
xi.registerCommand("_cursor.flushExtensionHostLogs", function () {
  for (const e of yQo) e.flushExtensionHostLogs();
}), I(), ut(), zo(), jc(), tr(), Ct(), wi(), Na(), mc(), jr();
var JBp = class {
  constructor(e, t, n, i, r, s, o) {
    this._notificationService = t, this._commandService = n, this._dialogService = i, this._reactiveStorageService = s, this._environmentService = o, this.extensionsListener = r.onDidChangeExtensions(a => {
      for (const c of a.removed) this._notificationService.removeFilter(c.identifier.value);
    });
  }
  dispose() {
    this.extensionsListener.dispose();
  }
  $showMessage(e, t, n, i) {
    return n.modal ? this._showModalMessage(e, t, n.detail, i, n.useCustom) : this._showMessage(e, t, i, n);
  }
  _showMessage(e, t, n, i) {
    return new Promise(r => {
      const s = n.map(l => uh({
        id: `_extension_message_handle_${l.handle}`,
        label: l.title,
        enabled: !0,
        run: () => (r(l.handle), Promise.resolve())
      }));
      let o;
      i.source && (o = {
        label: i.source.label,
        id: i.source.identifier.value
      }), o || (o = k(2775, null));
      const a = [];
      i.source && !this._environmentService.isGlass && a.push(uh({
        id: i.source.identifier.value,
        label: k(2776, null),
        run: () => this._commandService.executeCommand("_extensions.manage", i.source.identifier.value)
      }));
      const c = this._notificationService.notify({
        severity: e,
        message: t,
        actions: {
          primary: s,
          secondary: a
        },
        source: o
      });
      It.once(c.onDidClose)(() => {
        r(void 0);
      });
    });
  }
  async _showModalMessage(e, t, n, i, r) {
    const s = [];
    let o;
    for (const c of i) {
      const l = {
        label: c.title,
        run: () => c.handle
      };
      c.isCloseAffordance ? o = l : s.push(l);
    }
    o || (s.length > 0 ? o = {
      label: k(2777, null),
      run: () => {}
    } : o = {
      label: k(2778, null),
      run: () => {}
    });
    const {
      result: a
    } = await this._dialogService.prompt({
      type: e,
      message: t,
      detail: n,
      buttons: s,
      cancelButton: o,
      custom: r
    });
    return a;
  }
};
JBp = re([Wg(zp.MainThreadMessageService), C(1, pi), C(2, Wn), C(3, Mc), C(4, Ua), C(5, Co), C(6, nr)], JBp), I(), Ct(), we(), I(), Fo(), Ct(), we(), pZi();
var t6b = (e, t, n, i) => {
    const r = new Uint8Array(16);
    for (let a = 0; a < 16; a++) r[a] = Math.round(Math.random() * 256);
    const s = vx(Ai.wrap(r));
    return [`GET ${i?.doNotIncludeWsLocalhostPrefix === !0 ? "" : "ws://localhost"}${i?.path ?? e}?${t}&skipWebSocketFrames=true HTTP/1.1`, ...(i?.headers ?? []), "Connection: Upgrade", "Upgrade: websocket", `Sec-WebSocket-Key: ${s}`].join(`\r
`) + `\r
\r
`;
  },
  e5p = Ai.fromString(`\r
\r
`);
async function n6b(e, t, n, i, r) {
  e.write(Ai.fromString(t6b(t, n, i, e.connectionOptions)));
  const s = new We();
  try {
    return await new Promise((o, a) => {
      let c;
      s.add(e.onData(l => {
        c ? c = Ai.concat([c, l], c.byteLength + l.byteLength) : c = l;
        const u = c.indexOf(e5p);
        if (u === -1) return;
        o(e), e.pauseData();
        const h = c.slice(u + e5p.byteLength);
        h.byteLength && r.onData.fire(h);
      })), s.add(e.onClose(l => a(l ?? new Error("socket closed")))), s.add(e.onEnd(() => a(new Error("socket ended"))));
    });
  } catch (o) {
    throw e.dispose(), o;
  } finally {
    s.dispose();
  }
}