var LGc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(), this._composerDataService = t, this._selectedContextService = e, this._cursorIgnoreService = n, this._composerEventService = i, this._reactiveStorageService = r, this._composerModesService = s, this._analyticsService = o, this._composerStorageService = a, this._cursorCommandsService = l, this._modelService = c, this._languageService = u, this._terminalService = d, this._workspaceContextService = h, this._modelConfigService = p, this._composerLogService = f, this._ignoreChangesToContext = new Set(), this._composerIdToDisposables = this._register(new ua()), this._composerIdToContextListeners = this._register(new ua()), this._composerIdListenerMode = new Map(), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => Jc(this._composerDataService.loadedComposers.ids), () => Jc(this._composerDataService.allComposersData.selectedComposerIds)],
      onChange: ({
        deps: [_, b]
      }) => {
        for (const y of _) {
          const S = b.includes(y) ? "full" : "narrow";
          if (this._composerIdListenerMode.get(y) !== S && (this._composerIdListenerMode.set(y, S), this._composerIdToContextListeners.deleteAndDispose(y), this._composerIdToContextListeners.set(y, S === "full" ? this.setupComposerListeners(y) : this.setupBackgroundComposerListener(y))), !this._composerIdToDisposables.has(y)) {
            const k = new Pt();
            k.add(this.setupUnifiedModeListener(y)), k.add(this.setupBubbleContextListener(y)), this._composerIdToDisposables.set(y, k);
          }
        }
        for (const y of this._composerIdToDisposables.keys()) _.includes(y) || (this._composerIdToDisposables.deleteAndDispose(y), this._composerIdToContextListeners.deleteAndDispose(y), this._composerIdListenerMode.delete(y));
      },
      runNowToo: !0
    }));
    const g = this._composerDataService.getComposerDataIfLoaded(this._composerDataService.selectedComposerId)?.unifiedMode;
    this._composerStorageService.update({
      unifiedMode: g
    });
  }
  setupComposerListeners(t) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const n = this._composerDataService.getComposerDataIfLoaded(t)?.context;
        return lTt.map(i => n?.[i] ?? []);
      }],
      onChange: () => {
        this._composerEventService.fireDidContextChange({
          composerId: t
        }), this._markContextChanged(t);
      }
    });
  }
  setupBubbleContextListener(t) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const e = this._composerDataService.getHandleIfLoaded(t);
        if (!e) return [];
        const n = e.data.editingBubbleId;
        if (!n) return [];
        const i = this._composerDataService.getComposerBubble(e, n)?.context;
        return i ? lTt.map(r => i[r]) : [];
      }],
      onChange: () => {
        this._composerEventService.fireDidContextChange({
          composerId: t,
          bubbleId: this._composerDataService.getComposerDataIfLoaded(t)?.editingBubbleId
        });
      }
    });
  }
  setupBackgroundComposerListener(t) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const e = this._composerDataService.getComposerDataIfLoaded(t)?.context;
        return [e?.fileSelections ?? [], e?.selections ?? []];
      }],
      onChange: () => {
        this._composerEventService.fireDidContextChange({
          composerId: t
        }), this._markContextChanged(t);
      }
    });
  }
  setupUnifiedModeListener(t) {
    return this._reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this._composerDataService.getComposerDataIfLoaded(t)?.unifiedMode],
      onChange: ({
        deps: e
      }) => {
        e[0] && (this._composerStorageService.update({
          unifiedMode: e[0]
        }), this._composerEventService.fireOnDidChangeUnifiedMode({
          composerId: t,
          unifiedMode: e[0]
        }));
      },
      runNowToo: !0
    });
  }
  _markContextChanged(t) {
    if (this._ignoreChangesToContext.has(t)) return;
    const e = this._composerDataService.getHandleIfLoaded(t);
    e && this._composerDataService.updateComposerData(e, {
      hasChangedContext: !0
    });
  }
  ignoreChangesToContext(t) {
    this._ignoreChangesToContext.add(t.data.composerId);
  }
  removeIgnoreChangesToContext(t) {
    this._ignoreChangesToContext.delete(t.data.composerId);
  }
  getContextId(t, e) {
    return e ? `${t}:${e}` : t;
  }
  addContext(t) {
    const {
      composerHandle: e,
      contextType: n,
      value: i,
      addToUndoRedo: r = !0,
      shouldShowPreview: s = !0
    } = t;
    if (!e) throw new Error("[composer] Composer handle not provided");
    const o = e.composerId;
    let {
      uuid: a
    } = t;
    const l = !!a;
    !a && this._shouldAddInlineMention(n, i) && (a = xi(), i !== null && typeof i == "object" && (i.uuid = a)), this._selectedContextService.addContext({
      contextType: n,
      value: i,
      setContext: (...d) => {
        const h = this._composerDataService.getHandleIfLoaded(o);
        if (!h) throw new Error("[composer] Composer not found");
        this._composerDataService.updateComposerDataSetStore(h, p => p("context", ...d)), this._markContextChanged(o);
      },
      getContext: () => {
        const d = this._composerDataService.getHandleIfLoaded(o),
          h = d ? this._composerDataService.getComposerData(d) : void 0;
        if (!h) throw new Error("[composer] Composer not found");
        return h.context;
      },
      id: this.getContextId(o),
      shouldAddToUndoRedoStack: r,
      mention: a ? {
        uuid: a
      } : void 0
    }), s && setTimeout(() => {
      let d;
      const h = this._composerDataService.getHandleIfLoaded(o),
        p = h ? this._composerDataService.getComposerData(h) : void 0;
      if (!p) throw new Error("[composer] Composer not found");
      rie(n) && (d = p.context[n].findIndex(f => fzt(n, f, i))), d !== -1 && this._composerEventService.fireShouldShowPreview({
        composerId: p.composerId,
        contextType: n,
        index: d
      });
    });
    const u = {
      contextType: n,
      composerId: o,
      source: a ? "at_context" : "add_context"
    };
    if (this._ignoreChangesToContext.has(o) || this._analyticsService.trackEvent("composer.context.add", u), n === "cursorCommands") {
      const d = i;
      this._trackCursorCommandAdded(d.filename, e, n);
    }
    this._addInlineMentionIfNeeded(e, n, i, l ? a : void 0);
  }
  async _trackCursorCommandAdded(t, e, n) {
    const i = await this._cursorCommandsService.getCommands(),
      r = this._composerDataService.getComposerData(e);
    if (!r) {
      this._analyticsService.trackEvent("cursor_command.added", {
        commandName: t,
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
      l = this._composerModesService.getMode(o)?.name ?? o,
      c = (r.fullConversationHeadersOnly?.length ?? 0) === 0,
      u = r.modelConfig?.modelName,
      d = u && u !== "" ? u : this._modelConfigService.getModelConfig("composer").modelName ?? "unknown",
      h = r.text?.length ?? 0;
    this._analyticsService.trackEvent("cursor_command.added", {
      commandName: t,
      totalCommandCount: i.length,
      composerId: s,
      modelName: d,
      isFirstMessage: c,
      mode: l,
      contextType: n,
      promptLength: h,
      invocationID: r?.latestChatGenerationUUID
    });
  }
  addContextToLastFocused(t) {
    const {
      composerHandle: e
    } = t;
    if (!e) throw new Error("[composer] Composer handle not provided");
    const n = this._composerDataService.getComposerData(e);
    n && (n.lastFocusedBubbleId ? this.addBubbleContext({
      composerHandle: e,
      bubbleId: n.lastFocusedBubbleId,
      contextType: t.contextType,
      value: t.value,
      uuid: t.uuid,
      addToUndoRedo: t.addToUndoRedo
    }) : this.addContext({
      composerHandle: e,
      contextType: t.contextType,
      value: t.value,
      uuid: t.uuid,
      addToUndoRedo: t.addToUndoRedo,
      shouldShowPreview: t.shouldShowPreview
    }));
  }
  addBubbleContext(t) {
    const {
        composerHandle: e,
        bubbleId: n,
        contextType: i,
        value: r,
        addToUndoRedo: s = !0
      } = t,
      o = e.composerId;
    let {
      uuid: a
    } = t;
    const l = !!a;
    !a && this._shouldAddInlineMention(i, r) && (a = xi(), r.uuid = a), this._selectedContextService.addContext({
      contextType: i,
      value: r,
      setContext: (...d) => {
        const h = this._composerDataService.getHandleIfLoaded(o);
        if (!h) throw new Error("[composer] Bubble not found");
        this._composerDataService.updateComposerDataSetStore(h, p => p("conversationMap", n, "context", ...d));
      },
      getContext: () => {
        const d = this._composerDataService.getHandleIfLoaded(o),
          h = d ? this._composerDataService.getComposerBubble(d, n) : void 0;
        if (!h || !h.context) throw new Error("[composer] Bubble not found");
        return h.context;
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
      const d = r;
      u.commandName = d.filename;
    }
    this._ignoreChangesToContext.has(o) || this._analyticsService.trackEvent("composer.context.add", u), this._addInlineMentionIfNeeded(e, i, r, l ? a : void 0, n);
  }
  removeContext(t) {
    const {
        composerHandle: e,
        contextType: n,
        index: i,
        addToUndoRedo: r = !0
      } = t,
      s = e.composerId,
      o = this._selectedContextService.removeContext({
        contextType: n,
        setContext: (...a) => {
          const l = this._composerDataService.getHandleIfLoaded(s);
          if (!l) throw new Error("[composer] Composer not found");
          this._composerDataService.updateComposerDataSetStore(l, c => c("context", ...a)), this._markContextChanged(s);
        },
        getContext: () => {
          const a = this._composerDataService.getHandleIfLoaded(s),
            l = a ? this._composerDataService.getComposerData(a) : void 0;
          if (!l) throw new Error("[composer] Composer not found");
          return l.context;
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
  removeBubbleContext(t) {
    const {
        composerHandle: e,
        bubbleId: n,
        contextType: i,
        index: r,
        addToUndoRedo: s = !0
      } = t,
      o = e.composerId,
      a = this._selectedContextService.removeContext({
        contextType: i,
        setContext: (...l) => {
          const c = this._composerDataService.getHandleIfLoaded(o);
          if (!c) throw new Error("[composer] Bubble not found");
          this._composerDataService.updateComposerDataSetStore(c, u => u("conversationMap", n, "context", ...l));
        },
        getContext: () => {
          const l = this._composerDataService.getHandleIfLoaded(o),
            c = l ? this._composerDataService.getComposerBubble(l, n) : void 0;
          if (!c || !c.context) throw new Error("[composer] Bubble not found");
          return c.context;
        },
        index: r,
        id: this.getContextId(o, n),
        shouldAddToUndoRedoStack: s
      });
    this._composerEventService.fireContextRemoved({
      composerId: o,
      bubbleId: n,
      contextType: i,
      removedMentionIds: a.map(l => l.uuid)
    });
  }
  removeAllListContext(t) {
    const {
        composerHandle: e,
        bubbleId: n,
        contextType: i,
        addToUndoRedo: r = !0
      } = t,
      s = e.composerId,
      o = this._selectedContextService.removeAllListContext({
        contextType: i,
        setContext: (...a) => {
          const l = this._composerDataService.getHandleIfLoaded(s);
          if (!l) throw new Error(n ? "[composer] Bubble not found" : "[composer] Composer not found");
          n ? this._composerDataService.updateComposerDataSetStore(l, c => c("conversationMap", n, "context", ...a)) : (this._composerDataService.updateComposerDataSetStore(l, c => c("context", ...a)), this._markContextChanged(s));
        },
        getContext: () => {
          const a = this._composerDataService.getHandleIfLoaded(s),
            l = a ? this._composerDataService.getComposerData(a) : void 0;
          if (!l) throw new Error("[composer] Composer not found");
          if (n) {
            const c = a ? this._composerDataService.getComposerBubble(a, n) : void 0;
            if (!c || !c.context) throw new Error("[composer] Bubble not found");
            return c.context;
          }
          return l.context;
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
  removeMention(t, e) {
    this._selectedContextService.removeMention({
      uuid: e,
      setContext: (...n) => {
        this._composerDataService.updateComposerDataSetStore(t, i => i("context", ...n)), this._markContextChanged(t.composerId);
      },
      getContext: () => t.data.context,
      id: this.getContextId(t.composerId),
      shouldAddToUndoRedoStack: !0
    });
  }
  removeBubbleMention(t, e, n) {
    this._selectedContextService.removeMention({
      uuid: n,
      setContext: (...i) => {
        this._composerDataService.updateComposerDataSetStore(t, r => r("conversationMap", e, "context", ...i));
      },
      getContext: () => {
        const i = this._composerDataService.getComposerBubble(t, e);
        if (!i || !i.context) throw new Error("[composer] Bubble not found");
        return i.context;
      },
      id: this.getContextId(t.composerId, e),
      shouldAddToUndoRedoStack: !0
    });
  }
  resetContext(t, e) {
    for (const n of lTt) rie(n) ? this.removeAllListContext({
      composerHandle: t,
      bubbleId: e,
      contextType: n,
      addToUndoRedo: !1
    }) : e ? this.removeBubbleContext({
      composerHandle: t,
      bubbleId: e,
      contextType: n,
      addToUndoRedo: !1
    }) : this.removeContext({
      composerHandle: t,
      contextType: n,
      addToUndoRedo: !1
    });
    e || this._composerDataService.updateComposerData(t, {
      hasChangedContext: !1
    }), this._composerLogService.info(`[composer] Reset context for composer ID: ${t.data.composerId}`);
  }
  isComposerContextUntouched(t) {
    return t.data.hasChangedContext !== !0;
  }
  removeNonPersistentContext(t) {
    this.removeAllListContext({
      composerHandle: t,
      contextType: "selectedImages",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: t,
      contextType: "selectedDocuments",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: t,
      contextType: "selectedVideos",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: t,
      contextType: "selections",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: t,
      contextType: "terminalSelections",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: t,
      contextType: "externalLinks",
      addToUndoRedo: !1
    }), this.removeAllListContext({
      composerHandle: t,
      contextType: "cursorRules",
      addToUndoRedo: !1
    });
  }
  addAllListContext(t) {
    const {
        composerHandle: e,
        bubbleId: n,
        contextType: i,
        values: r,
        addToUndoRedo: s = !0
      } = t,
      o = e.composerId;
    this._selectedContextService.addAllListContext({
      contextType: i,
      values: r,
      setContext: (...a) => {
        const l = this._composerDataService.getHandleIfLoaded(o);
        if (!l) throw new Error(n ? "[composer] Bubble not found" : "[composer] Composer not found");
        n ? this._composerDataService.updateComposerDataSetStore(l, c => c("conversationMap", n, "context", ...a)) : (this._composerDataService.updateComposerDataSetStore(l, c => c("context", ...a)), this._markContextChanged(o));
      },
      getContext: () => {
        const a = this._composerDataService.getHandleIfLoaded(o);
        if (n) {
          const c = a ? this._composerDataService.getComposerBubble(a, n) : void 0;
          if (!c || !c.context) throw new Error("[composer] Bubble not found");
          return c.context;
        }
        const l = a ? this._composerDataService.getComposerData(a) : void 0;
        if (!l) throw new Error("[composer] Composer not found");
        return l.context;
      },
      id: this.getContextId(o, n),
      shouldAddToUndoRedoStack: s
    });
  }
  _shouldAddInlineMention(t, e) {
    return !(!["fileSelections", "selections", "terminalFiles", "terminalSelections", "folderSelections", "selectedCommits", "cursorCommands", "selectedDocs", "gitDiff", "gitDiffFromBranchToMain", "selectedPullRequests"].includes(t) || e.addedWithoutMention === !0);
  }
  _addInlineMentionIfNeeded(t, e, n, i, r) {
    if (i || !this._shouldAddInlineMention(e, n)) return;
    const s = this._composerDataService.getComposerData(t);
    if (!s) return;
    let o = n !== null && typeof n == "object" ? n.uuid : void 0;
    o || (o = xi());
    const a = s.composerId;
    let l, c, u, d, h, p;
    if (e === "fileSelections") {
      const y = n,
        S = st.revive(y.uri),
        k = Yu(S.fsPath);
      l = `@${k}`, c = k, u = "file", d = o, h = {
        iconClasses: gR(this._modelService, this._languageService, S)
      };
    } else if (e === "selections") {
      const y = n,
        S = st.revive(y.uri),
        k = Yu(S.fsPath);
      if (y.range) {
        const T = y.range.selectionStartLineNumber || y.range.startLineNumber,
          I = y.range.positionLineNumber || y.range.endLineNumber;
        T === I ? (l = `@${k} (${T})`, c = `${k} (${T})`) : (l = `@${k} (${T}-${I})`, c = `${k} (${T}-${I})`);
      } else l = `@${k}`, c = k;
      u = "code", d = o, h = {
        iconClasses: gR(this._modelService, this._languageService, S)
      };
    } else if (e === "terminalFiles") {
      const y = n,
        S = st.revive(y.uri);
      let k = "Terminal";
      const w = this._terminalService.getInstanceFromResource(S);
      w && (k = w.title || "Terminal"), l = `@${k}`, c = k, u = "terminal", d = `terminal:${S.toString()}`;
    } else if (e === "terminalSelections") {
      const y = n,
        S = st.revive(y.uri);
      let k = "Terminal";
      const w = this._terminalService.getActiveInstance();
      if (w && (k = w.title || "Terminal"), y.range) {
        const T = y.range.selectionStartLineNumber || y.range.startLineNumber,
          I = y.range.positionLineNumber || y.range.endLineNumber;
        T === I ? (l = `@${k} (${T})`, c = `${k} (${T})`) : (l = `@${k} (${T}-${I})`, c = `${k} (${T}-${I})`);
      } else l = `@${k}`, c = k;
      u = "terminal_selection", d = o;
    } else if (e === "folderSelections") {
      const y = n,
        S = st.revive(y.uri),
        k = Yu(S.fsPath);
      l = `@${k}/`, c = `${k}/`, u = "folder", d = `folder:${S.toString()}`;
      const w = this._workspaceContextService.asRelativePath(S) || k;
      h = {
        selectedOption: {
          type: ro.folder,
          name: k,
          secondaryText: w
        }
      };
    } else if (e === "selectedCommits") {
      const y = n,
        S = y.sha?.substring(0, 7) || "commit";
      l = `@commit:${S}`, c = `commit:${S}`, u = "commits", d = o, h = {
        selectedOption: {
          type: ro.git_commit,
          name: S,
          secondaryText: y.message || ""
        }
      };
    } else if (e === "cursorCommands") {
      const S = n.filename || "command";
      l = `@${S}`, c = S, u = "cursor_command", d = `command:${S}`;
    } else if (e === "selectedDocs") {
      const y = n,
        S = y.title || "Documentation";
      l = `@${S}`, c = S, u = "doc", d = `doc:${y.url || o}`, h = {
        selectedOption: {
          type: ro.doc,
          name: S,
          secondaryText: y.url || ""
        }
      };
    } else if (e === "gitDiff") l = "@Git Diff", c = "Git Diff", u = "diffs", d = "gitDiff:true", h = {
      hoverText: "Git Diff",
      selectedOption: {
        type: ro.git_diff,
        name: "Git Diff"
      }
    };else if (e === "gitDiffFromBranchToMain") l = "@Branch", c = "Branch", u = "diffs", d = "gitDiffFromBranchToMain:true", h = {
      hoverText: "Diff from branch to main",
      selectedOption: {
        type: ro.git_diff,
        name: "Branch"
      }
    };else if (e === "selectedPullRequests") {
      const y = n,
        S = y.number || y.id,
        k = y.title || `PR #${S}`;
      l = `PR ${S}: ${k}`, c = `PR ${S}: ${k}`, p = `[Reference to PR#${S}: ${k}]`, u = ro.git_pr, d = o, h = {
        hoverText: k,
        selectedOption: {
          type: ro.git_pr,
          name: `PR ${S}: ${k}`,
          secondaryText: k,
          pr: y
        }
      };
    } else return;
    const f = r ? this._composerDataService.getComposerBubble(t, r)?.text || "" : s.text || "";
    let g = r ? this._composerDataService.getComposerBubble(t, r)?.richText || "" : s.richText || "";
    f && !g && (g = JSON.stringify({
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
    const _ = WFe(g, [{
        display: l,
        mentionName: c,
        typeaheadType: u,
        uuid: o,
        storedKey: d,
        metadata: h,
        text: p
      }]),
      b = f + (f && !f.endsWith(" ") ? " " : "") + l + " ";
    r ? this._composerDataService.updateComposerBubble(t, r, {
      text: b,
      richText: _
    }) : this._composerDataService.updateComposerData(t, {
      text: b,
      richText: _
    }), this._composerEventService.fireShouldForceText({
      composerId: a
    });
  }
};
LGc = Ae([F(0, no), F(1, TG), F(2, NE), F(3, Xb), F(4, ia), F(5, hk), F(6, Zr), F(7, tXt), F(8, TV), F(9, ld), F(10, Dh), F(11, uy), F(12, kr), F(13, Om), F(14, ES)], LGc), Cn(gle, LGc, 1), E(), TP(), _a(), _i(), _i(), _J(), D1(), ju(), og(), aI(), Lu(), Xn(), bi(), ba(), qt(), sp(), Ve(), Yi(), Eo(), Sn(), ds(), ur(), fs(), Un(), kt(), S_(), E(), kt();
function RrI(t) {
  return `localAgentMailboxCursor:${t}`;
}
var NAb = 336 * 60 * 6e4;
function uKi(t, e) {
  return t.expiresAtUnixMs + NAb > e;
}
var LAb = Qn("localSubscriptionMailboxMainService");
Gs(), Ja(), To(), er(), Xi(), Zw(), g_(), wr(), dk(), j1(), Wde(), rp(), Mif(), YEi(), ao(), bs(), JEs(), qn(), Ns(), qf(), sh(), r7(), YT(), FO(), Rs(), mI(), Qqe(), _L(), ID(), FHe(), jEt(), g1(), FB(), axn(), Lzt(), dvl(), Vg(), e7(), mTt(), hll(), ATt(), E(), slt(), zo(), Yi(), Sn(), fs(), D4e();
async function PrI(t) {
  const e = t.workspaceUri.scheme === Mt.file ? t.workspaceUri.fsPath : t.workspaceUri.path,
    n = st.joinPath(await t.pathService.userHome(), WCi, HCi(e)),
    i = st.joinPath(n, jml),
    r = olt({
      transcriptsDir: i,
      conversationId: t.conversationId,
      preferJsonl: !0
    }).filter(a => a.path.endsWith(".jsonl"));
  let s,
    o = !1;
  for (const a of r) try {
    return (await t.fileService.readFile(a)).value.toString();
  } catch (l) {
    if (l instanceof Error && aM(l) === 1) continue;
    o || (s = l, o = !0);
  }
  if (o) throw s;
}
ta(), ZKm(), dTi(), iS(), Tie(), MDf(), vTt(), Fze(), C2(), Bg(), LC(), E(), Su(), ju(), sxf(), Vg();
function OGc(t) {
  return t.length > 0 && NQa(t) === void 0 && t.every(e => e.type === qr.AI);
}
function MrI(t) {
  return `recovered-initial-human-v1-${t}`;
}
function DrI(t) {
  const e = {
    ...Q_(),
    bubbleId: MrI(t.composerId),
    type: qr.HUMAN,
    text: t.text,
    isDisplayOnly: !0,
    conversationState: new mg()
  };
  return delete e.createdAt, e;
}
function NrI(t) {
  if (NQa(t.existingHeaders) !== void 0) return {
    kind: "noop",
    reason: "already-has-human"
  };
  if (!OGc(t.existingHeaders)) return {
    kind: "noop",
    reason: "not-ai-only"
  };
  if (t.transcriptContent === void 0 || t.transcriptContent.length === 0) return {
    kind: "noop",
    reason: "no-transcript"
  };
  const e = rxf(t.transcriptContent);
  if (e === void 0) return {
    kind: "noop",
    reason: "no-user-prompt"
  };
  const n = DrI({
    composerId: t.composerId,
    text: e
  });
  return {
    kind: "recovered",
    headers: [_R(n), ...t.existingHeaders],
    conversationMap: {
      [n.bubbleId]: n,
      ...t.existingMap
    },
    recoveredBubbleId: n.bubbleId
  };
}
Hl(), cI();
var OAb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  FAb = t => {
    throw TypeError(t);
  },
  z2 = (t, e) => (n, i) => e(n, i, t),
  $ee = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && FAb("Object expected");
      var i, r;
      n && (i = e[OAb("asyncDispose")]), i === void 0 && (i = e[OAb("dispose")], n && (r = i)), typeof i != "function" && FAb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  Hee = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function Rre(t, e) {
  return s9t({
    parentSpanContext: t,
    name: e
  });
}
var dKi = "New Agent",
  BAb = 8,
  UAb = 32,
  jAb = 50,
  $Ab = 900 * 1e3,
  HAb = "composer_hidden_bubble_eviction";
function LrI(t) {
  const e = new Map(),
    {
      ids: n,
      byId: i
    } = t;
  for (let r = 0, s = n.length; r < s; r++) {
    const o = vhe(i[n[r]]?.activeCanvas)?.path;
    if (!o) continue;
    const a = rne(o);
    e.has(a) || e.set(a, {
      key: a,
      uri: xui(o)
    });
  }
  return [...e.values()];
}
function OrI(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => {
    const r = e[i];
    return r ? n.type === "composer" ? r.type === "composer" && n.composerId === r.composerId : r.type === "file" && n.uri === r.uri : !1;
  });
}
function FrI(t) {
  return !(mG(t) || t.isEphemeral === !0);
}
function BrI(t, e) {
  return t.hasText === !0 && e.hasText === !0 && ZCi({
    ...t,
    isShortPlainText: e.isShortPlainText
  }, e);
}
async function WAb(t, e, n, i) {
  if (i.length === 0) return new Map();
  const r = new Map(),
    s = new Set();
  for (const a of i) {
    const l = n?.[a];
    l !== void 0 && l.isPlaceholder !== !0 ? r.set(a, l) : s.add(a);
  }
  if (s.size === 0) return r;
  const o = await t.retrieveMessagesBatch(e, [...s]);
  for (const [a, l] of o) l.isPlaceholder !== !0 && r.set(a, l);
  return r;
}