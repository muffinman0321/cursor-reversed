var fva = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(), this._composerDataService = e, this._selectedContextService = t, this._cursorIgnoreService = n, this._composerEventService = i, this._reactiveStorageService = r, this._composerModesService = s, this._analyticsService = o, this._composerStorageService = a, this._cursorCommandsService = c, this._modelService = l, this._languageService = u, this._terminalService = h, this._workspaceContextService = p, this._modelConfigService = g, this._composerLogService = f, this._ignoreChangesToContext = new Set(), this._composerIdToDisposables = this._register(new fo()), this._composerIdToContextListeners = this._register(new fo()), this._composerIdListenerMode = new Map(), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => xl(this._composerDataService.loadedComposers.ids), () => xl(this._composerDataService.allComposersData.selectedComposerIds)],
      onChange: ({
        deps: [b, y]
      }) => {
        for (const w of b) {
          const E = y.includes(w) ? "full" : "narrow";
          if (this._composerIdListenerMode.get(w) !== E && (this._composerIdListenerMode.set(w, E), this._composerIdToContextListeners.deleteAndDispose(w), this._composerIdToContextListeners.set(w, E === "full" ? this.setupComposerListeners(w) : this.setupBackgroundComposerListener(w))), !this._composerIdToDisposables.has(w)) {
            const x = new We();
            x.add(this.setupUnifiedModeListener(w)), x.add(this.setupBubbleContextListener(w)), this._composerIdToDisposables.set(w, x);
          }
        }
        for (const w of this._composerIdToDisposables.keys()) b.includes(w) || (this._composerIdToDisposables.deleteAndDispose(w), this._composerIdToContextListeners.deleteAndDispose(w), this._composerIdListenerMode.delete(w));
      },
      runNowToo: !0
    }));
    const v = this._composerDataService.getComposerDataIfLoaded(this._composerDataService.selectedComposerId)?.unifiedMode;
    this._composerStorageService.update({
      unifiedMode: v
    });
  }
  setupComposerListeners(e) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const n = this._composerDataService.getComposerDataIfLoaded(e)?.context;
        return ztt.map(i => n?.[i] ?? []);
      }],
      onChange: () => {
        this._composerEventService.fireDidContextChange({
          composerId: e
        }), this._markContextChanged(e);
      }
    });
  }
  setupBubbleContextListener(e) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const t = this._composerDataService.getHandleIfLoaded(e);
        if (!t) return [];
        const n = t.data.editingBubbleId;
        if (!n) return [];
        const i = this._composerDataService.getComposerBubble(t, n)?.context;
        return i ? ztt.map(r => i[r]) : [];
      }],
      onChange: () => {
        this._composerEventService.fireDidContextChange({
          composerId: e,
          bubbleId: this._composerDataService.getComposerDataIfLoaded(e)?.editingBubbleId
        });
      }
    });
  }
  setupBackgroundComposerListener(e) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const t = this._composerDataService.getComposerDataIfLoaded(e)?.context;
        return [t?.fileSelections ?? [], t?.selections ?? []];
      }],
      onChange: () => {
        this._composerEventService.fireDidContextChange({
          composerId: e
        }), this._markContextChanged(e);
      }
    });
  }
  setupUnifiedModeListener(e) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this._composerDataService.getComposerDataIfLoaded(e)?.unifiedMode],
      onChange: ({
        deps: t
      }) => {
        t[0] && (this._composerStorageService.update({
          unifiedMode: t[0]
        }), this._composerEventService.fireOnDidChangeUnifiedMode({
          composerId: e,
          unifiedMode: t[0]
        }));
      },
      runNowToo: !0
    });
  }
  _markContextChanged(e) {
    if (this._ignoreChangesToContext.has(e)) return;
    const t = this._composerDataService.getHandleIfLoaded(e);
    t && this._composerDataService.updateComposerData(t, {
      hasChangedContext: !0
    });
  }
  ignoreChangesToContext(e) {
    this._ignoreChangesToContext.add(e.data.composerId);
  }
  removeIgnoreChangesToContext(e) {
    this._ignoreChangesToContext.delete(e.data.composerId);
  }
  getContextId(e, t) {
    return t ? `${e}:${t}` : e;
  }
  addContext(e) {
    const {
      composerHandle: t,
      contextType: n,
      value: i,
      addToUndoRedo: r = !0,
      shouldShowPreview: s = !0
    } = e;
    if (!t) throw new Error("[composer] Composer handle not provided");
    const o = t.composerId;
    let {
      uuid: a
    } = e;
    const c = !!a;
    !a && this._shouldAddInlineMention(n, i) && (a = zn(), i !== null && typeof i == "object" && (i.uuid = a)), this._selectedContextService.addContext({
      contextType: n,
      value: i,
      setContext: (...h) => {
        const p = this._composerDataService.getHandleIfLoaded(o);
        if (!p) throw new Error("[composer] Composer not found");
        this._composerDataService.updateComposerDataSetStore(p, g => g("context", ...h)), this._markContextChanged(o);
      },
      getContext: () => {
        const h = this._composerDataService.getHandleIfLoaded(o),
          p = h ? this._composerDataService.getComposerData(h) : void 0;
        if (!p) throw new Error("[composer] Composer not found");
        return p.context;
      },
      id: this.getContextId(o),
      shouldAddToUndoRedoStack: r,
      mention: a ? {
        uuid: a
      } : void 0
    }), s && setTimeout(() => {
      let h;
      const p = this._composerDataService.getHandleIfLoaded(o),
        g = p ? this._composerDataService.getComposerData(p) : void 0;
      if (!g) throw new Error("[composer] Composer not found");
      Uq(n) && (h = g.context[n].findIndex(f => DCt(n, f, i))), h !== -1 && this._composerEventService.fireShouldShowPreview({
        composerId: g.composerId,
        contextType: n,
        index: h
      });
    });
    const u = {
      contextType: n,
      composerId: o,
      source: a ? "at_context" : "add_context"
    };
    if (this._ignoreChangesToContext.has(o) || this._analyticsService.trackEvent("composer.context.add", u), n === "cursorCommands") {
      const h = i;
      this._trackCursorCommandAdded(h.filename, t, n);
    }
    this._addInlineMentionIfNeeded(t, n, i, c ? a : void 0);
  }
  async _trackCursorCommandAdded(e, t, n) {
    const i = await this._cursorCommandsService.getCommands(),
      r = this._composerDataService.getComposerData(t);
    if (!r) {
      this._analyticsService.trackEvent("cursor_command.added", {
        commandName: e,
        totalCommandCount: i.length,
        composerId: "unknown",
        modelName: "unknown",
        isFirstMessage: !0,
        mode: "unknown",
        contextType: n,
        promptLength: 0,
        invocationID: void 0
      });
      return;
    }
    const s = r.composerId,
      o = this._composerModesService.getComposerUnifiedMode(s),
      c = this._composerModesService.getMode(o)?.name ?? o,
      l = (r.fullConversationHeadersOnly?.length ?? 0) === 0,
      u = r.modelConfig?.modelName,
      h = u && u !== "" ? u : this._modelConfigService.getModelConfig("composer").modelName ?? "unknown",
      p = r.text?.length ?? 0;
    this._analyticsService.trackEvent("cursor_command.added", {
      commandName: e,
      totalCommandCount: i.length,
      composerId: s,
      modelName: h,
      isFirstMessage: l,
      mode: c,
      contextType: n,
      promptLength: p,
      invocationID: r?.latestChatGenerationUUID
    });
  }
  addContextToLastFocused(e) {
    const {
      composerHandle: t
    } = e;
    if (!t) throw new Error("[composer] Composer handle not provided");
    const n = this._composerDataService.getComposerData(t);
    n && (n.lastFocusedBubbleId ? this.addBubbleContext({
      composerHandle: t,
      bubbleId: n.lastFocusedBubbleId,
      contextType: e.contextType,
      value: e.value,
      uuid: e.uuid,
      addToUndoRedo: e.addToUndoRedo
    }) : this.addContext({
      composerHandle: t,
      contextType: e.contextType,
      value: e.value,
      uuid: e.uuid,
      addToUndoRedo: e.addToUndoRedo,
      shouldShowPreview: e.shouldShowPreview
    }));
  }
  addBubbleContext(e) {
    const {
        composerHandle: t,
        bubbleId: n,
        contextType: i,
        value: r,
        addToUndoRedo: s = !0
      } = e,
      o = t.composerId;
    let {
      uuid: a
    } = e;
    const c = !!a;
    !a && this._shouldAddInlineMention(i, r) && (a = zn(), r.uuid = a), this._selectedContextService.addContext({
      contextType: i,
      value: r,
      setContext: (...h) => {
        const p = this._composerDataService.getHandleIfLoaded(o);
        if (!p) throw new Error("[composer] Bubble not found");
        this._composerDataService.updateComposerDataSetStore(p, g => g("conversationMap", n, "context", ...h));
      },
      getContext: () => {
        const h = this._composerDataService.getHandleIfLoaded(o),
          p = h ? this._composerDataService.getComposerBubble(h, n) : void 0;
        if (!p || !p.context) throw new Error("[composer] Bubble not found");
        return p.context;
      },
      id: this.getContextId(o, n),
      shouldAddToUndoRedoStack: s,
      mention: a ? {
        uuid: a
      } : void 0
    });
    const u = {
      contextType: i,
      source: a ? "at_context" : "add_context",
      composerId: o
    };
    if (i === "cursorCommands" && r && typeof r == "object" && "filename" in r) {
      const h = r;
      u.commandName = h.filename;
    }
    this._ignoreChangesToContext.has(o) || this._analyticsService.trackEvent("composer.context.add", u), this._addInlineMentionIfNeeded(t, i, r, c ? a : void 0, n);
  }
  removeContext(e) {
    const {
        composerHandle: t,
        contextType: n,
        index: i,
        addToUndoRedo: r = !0
      } = e,
      s = t.composerId,
      o = this._selectedContextService.removeContext({
        contextType: n,
        setContext: (...a) => {
          const c = this._composerDataService.getHandleIfLoaded(s);
          if (!c) throw new Error("[composer] Composer not found");
          this._composerDataService.updateComposerDataSetStore(c, l => l("context", ...a)), this._markContextChanged(s);
        },
        getContext: () => {
          const a = this._composerDataService.getHandleIfLoaded(s),
            c = a ? this._composerDataService.getComposerData(a) : void 0;
          if (!c) throw new Error("[composer] Composer not found");
          return c.context;
        },
        index: i,
        id: this.getContextId(s),
        shouldAddToUndoRedoStack: r
      });
    this._composerEventService.fireContextRemoved({
      composerId: s,
      contextType: n,
      removedMentionIds: o.map(a => a.uuid)
    });
  }
  removeBubbleContext(e) {
    const {
        composerHandle: t,
        bubbleId: n,
        contextType: i,
        index: r,
        addToUndoRedo: s = !0
      } = e,
      o = t.composerId,
      a = this._selectedContextService.removeContext({
        contextType: i,
        setContext: (...c) => {
          const l = this._composerDataService.getHandleIfLoaded(o);
          if (!l) throw new Error("[composer] Bubble not found");
          this._composerDataService.updateComposerDataSetStore(l, u => u("conversationMap", n, "context", ...c));
        },
        getContext: () => {
          const c = this._composerDataService.getHandleIfLoaded(o),
            l = c ? this._composerDataService.getComposerBubble(c, n) : void 0;
          if (!l || !l.context) throw new Error("[composer] Bubble not found");
          return l.context;
        },
        index: r,
        id: this.getContextId(o, n),
        shouldAddToUndoRedoStack: s
      });
    this._composerEventService.fireContextRemoved({
      composerId: o,
      bubbleId: n,
      contextType: i,
      removedMentionIds: a.map(c => c.uuid)
    });
  }
  removeAllListContext(e) {
    const {
        composerHandle: t,
        bubbleId: n,
        contextType: i,
        addToUndoRedo: r = !0
      } = e,
      s = t.composerId,
      o = this._selectedContextService.removeAllListContext({
        contextType: i,
        setContext: (...a) => {
          const c = this._composerDataService.getHandleIfLoaded(s);
          if (!c) throw new Error(n ? "[composer] Bubble not found" : "[composer] Composer not found");
          n ? this._composerDataService.updateComposerDataSetStore(c, l => l("conversationMap", n, "context", ...a)) : (this._composerDataService.updateComposerDataSetStore(c, l => l("context", ...a)), this._markContextChanged(s));
        },
        getContext: () => {
          const a = this._composerDataService.getHandleIfLoaded(s),
            c = a ? this._composerDataService.getComposerData(a) : void 0;
          if (!c) throw new Error("[composer] Composer not found");
          if (n) {
            const l = a ? this._composerDataService.getComposerBubble(a, n) : void 0;
            if (!l || !l.context) throw new Error("[composer] Bubble not found");
            return l.context;
          }
          return c.context;
        },
        id: this.getContextId(s, n),
        shouldAddToUndoRedoStack: r
      });
    this._composerEventService.fireContextRemoved({
      composerId: s,
      contextType: i,
      removedMentionIds: o.map(a => a.uuid)
    });
  }
  removeMention(e, t) {
    this._selectedContextService.removeMention({
      uuid: t,
      setContext: (...n) => {
        this._composerDataService.updateComposerDataSetStore(e, i => i("context", ...n)), this._markContextChanged(e.composerId);
      },
      getContext: () => e.data.context,
      id: this.getContextId(e.composerId),
      shouldAddToUndoRedoStack: !0
    });
  }
  removeBubbleMention(e, t, n) {
    this._selectedContextService.removeMention({
      uuid: n,
      setContext: (...i) => {
        this._composerDataService.updateComposerDataSetStore(e, r => r("conversationMap", t, "context", ...i));
      },
      getContext: () => {
        const i = this._composerDataService.getComposerBubble(e, t);
        if (!i || !i.context) throw new Error("[composer] Bubble not found");
        return i.context;
      },
      id: this.getContextId(e.composerId, t),
      shouldAddToUndoRedoStack: !0
    });
  }
  resetContext(e, t) {
    for (const n of ztt) Uq(n) ? this.removeAllListContext({
      composerHandle: e,
      bubbleId: t,
      contextType: n,
      addToUndoRedo: !1
    }) : t ? this.removeBubbleContext({
      composerHandle: e,
      bubbleId: t,
      contextType: n,
      addToUndoRedo: !1
    }) : this.removeContext({
      composerHandle: e,
      contextType: n,
      addToUndoRedo: !1
    });
    t || this._composerDataService.updateComposerData(e, {
      hasChangedContext: !1
    }), this._composerLogService.info(`[composer] Reset context for composer ID: ${e.data.composerId}`);
  }
  isComposerContextUntouched(e) {
    return e.data.hasChangedContext !== !0;
  }
  removeNonPersistentContext(e) {
    this.removeAllListContext({
      composerHandle: e,
      contextType: "selectedImages",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: e,
      contextType: "selectedDocuments",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: e,
      contextType: "selectedVideos",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: e,
      contextType: "selections",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: e,
      contextType: "terminalSelections",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: e,
      contextType: "externalLinks",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: e,
      contextType: "cursorRules",
      addToUndoRedo: !1
    });
  }
  addAllListContext(e) {
    const {
        composerHandle: t,
        bubbleId: n,
        contextType: i,
        values: r,
        addToUndoRedo: s = !0
      } = e,
      o = t.composerId;
    this._selectedContextService.addAllListContext({
      contextType: i,
      values: r,
      setContext: (...a) => {
        const c = this._composerDataService.getHandleIfLoaded(o);
        if (!c) throw new Error(n ? "[composer] Bubble not found" : "[composer] Composer not found");
        n ? this._composerDataService.updateComposerDataSetStore(c, l => l("conversationMap", n, "context", ...a)) : (this._composerDataService.updateComposerDataSetStore(c, l => l("context", ...a)), this._markContextChanged(o));
      },
      getContext: () => {
        const a = this._composerDataService.getHandleIfLoaded(o);
        if (n) {
          const l = a ? this._composerDataService.getComposerBubble(a, n) : void 0;
          if (!l || !l.context) throw new Error("[composer] Bubble not found");
          return l.context;
        }
        const c = a ? this._composerDataService.getComposerData(a) : void 0;
        if (!c) throw new Error("[composer] Composer not found");
        return c.context;
      },
      id: this.getContextId(o, n),
      shouldAddToUndoRedoStack: s
    });
  }
  _shouldAddInlineMention(e, t) {
    return !(!["fileSelections", "selections", "terminalFiles", "terminalSelections", "folderSelections", "selectedCommits", "cursorCommands", "selectedDocs", "gitDiff", "gitDiffFromBranchToMain", "selectedPullRequests"].includes(e) || t.addedWithoutMention === !0);
  }
  _addInlineMentionIfNeeded(e, t, n, i, r) {
    if (i || !this._shouldAddInlineMention(t, n)) return;
    const s = this._composerDataService.getComposerData(e);
    if (!s) return;
    let o = n !== null && typeof n == "object" ? n.uuid : void 0;
    o || (o = zn());
    const a = s.composerId;
    let c, l, u, h, p, g;
    if (t === "fileSelections") {
      const w = n,
        E = Ae.revive(w.uri),
        x = du(E.fsPath);
      c = `@${x}`, l = x, u = "file", h = o, p = {
        iconClasses: w1(this._modelService, this._languageService, E)
      };
    } else if (t === "selections") {
      const w = n,
        E = Ae.revive(w.uri),
        x = du(E.fsPath);
      if (w.range) {
        const M = w.range.selectionStartLineNumber || w.range.startLineNumber,
          D = w.range.positionLineNumber || w.range.endLineNumber;
        M === D ? (c = `@${x} (${M})`, l = `${x} (${M})`) : (c = `@${x} (${M}-${D})`, l = `${x} (${M}-${D})`);
      } else c = `@${x}`, l = x;
      u = "code", h = o, p = {
        iconClasses: w1(this._modelService, this._languageService, E)
      };
    } else if (t === "terminalFiles") {
      const w = n,
        E = Ae.revive(w.uri);
      let x = "Terminal";
      const A = this._terminalService.getInstanceFromResource(E);
      A && (x = A.title || "Terminal"), c = `@${x}`, l = x, u = "terminal", h = `terminal:${E.toString()}`;
    } else if (t === "terminalSelections") {
      const w = n,
        E = Ae.revive(w.uri);
      let x = "Terminal";
      const A = this._terminalService.getActiveInstance();
      if (A && (x = A.title || "Terminal"), w.range) {
        const M = w.range.selectionStartLineNumber || w.range.startLineNumber,
          D = w.range.positionLineNumber || w.range.endLineNumber;
        M === D ? (c = `@${x} (${M})`, l = `${x} (${M})`) : (c = `@${x} (${M}-${D})`, l = `${x} (${M}-${D})`);
      } else c = `@${x}`, l = x;
      u = "terminal_selection", h = o;
    } else if (t === "folderSelections") {
      const w = n,
        E = Ae.revive(w.uri),
        x = du(E.fsPath);
      c = `@${x}/`, l = `${x}/`, u = "folder", h = `folder:${E.toString()}`;
      const A = this._workspaceContextService.asRelativePath(E) || x;
      p = {
        selectedOption: {
          type: Xr.folder,
          name: x,
          secondaryText: A
        }
      };
    } else if (t === "selectedCommits") {
      const w = n,
        E = w.sha?.substring(0, 7) || "commit";
      c = `@commit:${E}`, l = `commit:${E}`, u = "commits", h = o, p = {
        selectedOption: {
          type: Xr.git_commit,
          name: E,
          secondaryText: w.message || ""
        }
      };
    } else if (t === "cursorCommands") {
      const E = n.filename || "command";
      c = `@${E}`, l = E, u = "cursor_command", h = `command:${E}`;
    } else if (t === "selectedDocs") {
      const w = n,
        E = w.title || "Documentation";
      c = `@${E}`, l = E, u = "doc", h = `doc:${w.url || o}`, p = {
        selectedOption: {
          type: Xr.doc,
          name: E,
          secondaryText: w.url || ""
        }
      };
    } else if (t === "gitDiff") c = "@Git Diff", l = "Git Diff", u = "diffs", h = "gitDiff:true", p = {
      hoverText: "Git Diff",
      selectedOption: {
        type: Xr.git_diff,
        name: "Git Diff"
      }
    };else if (t === "gitDiffFromBranchToMain") c = "@Branch", l = "Branch", u = "diffs", h = "gitDiffFromBranchToMain:true", p = {
      hoverText: "Diff from branch to main",
      selectedOption: {
        type: Xr.git_diff,
        name: "Branch"
      }
    };else if (t === "selectedPullRequests") {
      const w = n,
        E = w.number || w.id,
        x = w.title || `PR #${E}`;
      c = `PR ${E}: ${x}`, l = `PR ${E}: ${x}`, g = `[Reference to PR#${E}: ${x}]`, u = Xr.git_pr, h = o, p = {
        hoverText: x,
        selectedOption: {
          type: Xr.git_pr,
          name: `PR ${E}: ${x}`,
          secondaryText: x,
          pr: w
        }
      };
    } else return;
    const f = r ? this._composerDataService.getComposerBubble(e, r)?.text || "" : s.text || "";
    let v = r ? this._composerDataService.getComposerBubble(e, r)?.richText || "" : s.richText || "";
    f && !v && (v = JSON.stringify({
      root: {
        type: "root",
        version: 1,
        children: [{
          type: "paragraph",
          version: 1,
          format: "",
          indent: 0,
          direction: "ltr",
          children: [{
            type: "text",
            version: 1,
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: f
          }]
        }],
        format: "",
        indent: 0,
        direction: "ltr"
      }
    }));
    const b = ETe(v, [{
        display: c,
        mentionName: l,
        typeaheadType: u,
        uuid: o,
        storedKey: h,
        metadata: p,
        text: g
      }]),
      y = f + (f && !f.endsWith(" ") ? " " : "") + c + " ";
    r ? this._composerDataService.updateComposerBubble(e, r, {
      text: y,
      richText: b
    }) : this._composerDataService.updateComposerData(e, {
      text: y,
      richText: b
    }), this._composerEventService.fireShouldForceText({
      composerId: a
    });
  }
};
fva = re([C(0, Qs), C(1, OZ), C(2, iP), C(3, Qy), C(4, Co), C(5, PC), C(6, Yo), C(7, sEt), C(8, FZ), C(9, yc), C(10, gc), C(11, Af), C(12, ei), C(13, Jy), C(14, gb)], fva), un(UZ, fva, 1), I(), YD(), Sc(), ti(), ti(), Bte(), zy(), Nu(), qm(), $I(), uu(), gn(), ii(), xo(), Ct(), bu(), we(), hi(), Ir(), Qt(), wi(), Sn(), Wi(), Mn(), nt(), Kw(), I(), nt();
function J8S(e) {
  return `localAgentMailboxCursor:${e}`;
}
var tIC = 336 * 60 * 6e4,
  e7S = vn("localSubscriptionMailboxMainService");
tr(), Na(), pr(), Vn(), Xn(), Lk(), fv(), di(), bd(), B0(), Lhe(), Tp(), Uuh(), IBn(), jr(), Ks(), Jt(), ro(), Vw(), Tu(), Gx(), Op(), pH(), wo(), BN(), oNe(), S2(), QXe(), Mit(), Ty(), cB(), sVt(), XCt(), uDo(), If(), h9(), ent(), j0o(), PVt(), I(), B1t(), Il(), hi(), Qt(), Wi(), pEe();
async function t7S(e) {
  const t = e.workspaceUri.scheme === ft.file ? e.workspaceUri.fsPath : e.workspaceUri.path,
    n = Ae.joinPath(await e.pathService.userHome(), fFn, Lzi(t)),
    i = Ae.joinPath(n, dRo),
    r = r$e({
      transcriptsDir: i,
      conversationId: e.conversationId,
      preferJsonl: !0
    }).filter(a => a.path.endsWith(".jsonl"));
  let s,
    o = !1;
  for (const a of r) try {
    return (await e.fileService.readFile(a)).value.toString();
  } catch (c) {
    if (c instanceof Error && ZO(c) === 1) continue;
    o || (s = c, o = !0);
  }
  if (o) throw s;
}
eo(), SQd(), ggo(), EC(), ine(), s5h(), rnt(), HNe(), WI(), Tg(), CC(), I(), Md(), Nu(), uLh(), If();
function vva(e) {
  return e.length > 0 && Emo(e) === void 0 && e.every(t => t.type === kr.AI);
}
function n7S(e) {
  return `recovered-initial-human-v1-${e}`;
}
function i7S(e) {
  const t = {
    ...Ef(),
    bubbleId: n7S(e.composerId),
    type: kr.HUMAN,
    text: e.text,
    isDisplayOnly: !0,
    conversationState: new ig()
  };
  return delete t.createdAt, t;
}
function r7S(e) {
  if (Emo(e.existingHeaders) !== void 0) return {
    kind: "noop",
    reason: "already-has-human"
  };
  if (!vva(e.existingHeaders)) return {
    kind: "noop",
    reason: "not-ai-only"
  };
  if (e.transcriptContent === void 0 || e.transcriptContent.length === 0) return {
    kind: "noop",
    reason: "no-transcript"
  };
  const t = lLh(e.transcriptContent);
  if (t === void 0) return {
    kind: "noop",
    reason: "no-user-prompt"
  };
  const n = i7S({
    composerId: e.composerId,
    text: t
  });
  return {
    kind: "recovered",
    headers: [jE(n), ...e.existingHeaders],
    conversationMap: {
      [n.bubbleId]: n,
      ...e.existingMap
    },
    recoveredBubbleId: n.bubbleId
  };
}
rl(), c0();
var rSm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  sSm = e => {
    throw TypeError(e);
  },
  lI = (e, t) => (n, i) => t(n, i, e),
  kj = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && sSm("Object expected");
      var i, r;
      n && (i = t[rSm("asyncDispose")]), i === void 0 && (i = t[rSm("dispose")], n && (r = i)), typeof i != "function" && sSm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  wj = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function Zz(e, t) {
  return zFt({
    parentSpanContext: e,
    name: t
  });
}
var $zn = "New Agent",
  oSm = 8,
  aSm = 32,
  cSm = 50,
  lSm = 900 * 1e3,
  uSm = "composer_hidden_bubble_eviction";
function s7S(e) {
  const t = new Map(),
    {
      ids: n,
      byId: i
    } = e;
  for (let r = 0, s = n.length; r < s; r++) {
    const o = jue(i[n[r]]?.activeCanvas)?.path;
    if (!o) continue;
    const a = jV(o);
    t.has(a) || t.set(a, {
      key: a,
      uri: LEi(o)
    });
  }
  return [...t.values()];
}
function o7S(e, t) {
  return e.length !== t.length ? !1 : e.every((n, i) => {
    const r = t[i];
    return r ? n.type === "composer" ? r.type === "composer" && n.composerId === r.composerId : r.type === "file" && n.uri === r.uri : !1;
  });
}
function a7S(e) {
  return !(WG(e) || e.isEphemeral === !0);
}
function c7S(e, t) {
  return e.hasText === !0 && t.hasText === !0 && wFn({
    ...e,
    isShortPlainText: t.isShortPlainText
  }, t);
}
async function dSm(e, t, n, i) {
  if (i.length === 0) return new Map();
  const r = new Map(),
    s = new Set();
  for (const a of i) {
    const c = n?.[a];
    c !== void 0 && c.isPlaceholder !== !0 ? r.set(a, c) : s.add(a);
  }
  if (s.size === 0) return r;
  const o = await e.retrieveMessagesBatch(t, [...s]);
  for (const [a, c] of o) c.isPlaceholder !== !0 && r.set(a, c);
  return r;
}