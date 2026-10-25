function i1w(t) {
  const e = as(),
    [n] = XIt(N0r, e.configurationService, 1),
    [i] = XIt(P4o, e.configurationService, Gni),
    r = vt(() => {
      const re = i(),
        se = n();
      if (re === Gni) return {
        fontSize: `${se}em`
      };
      const oe = parseFloat(re);
      return {
        fontSize: `${Number.isNaN(oe) ? se : oe}em`
      };
    }),
    s = e1w({
      input: t.input,
      resource: t.input.resource
    }),
    o = Hp(),
    a = ja(o, lYl),
    l = re => o.set(lYl, re),
    c = ja(o, cYl),
    u = re => o.set(cYl, re),
    d = ja(o, uYl),
    h = re => o.set(uYl, re),
    p = ja(o, dYl),
    f = re => o.set(dYl, re),
    g = vt(() => s.todos().map(hgv)),
    _ = vt(() => s.phases().map(re => ({
      name: re.name,
      todos: re.todos.map(hgv)
    }))),
    b = re => e.composerDataService.getComposerDataIfLoaded(re)?.status === "generating";
  jn(() => {
    const re = t.input.resource.fsPath,
      se = e.planStorageService.onDidChangePlan(oe => {
        oe.uri.fsPath === re && u(le => le + 1);
      });
    Zn(() => se.dispose());
  });
  const y = vt(() => {
      c();
      const re = e.planStorageService.getRegistryEntrySync(t.input.resource);
      if (!re) return {};
      const se = {};
      for (const [le, ce] of Object.entries(re.builtBy)) for (const ae of ce) se[ae] === void 0 && (se[ae] = []), se[ae].push(le);
      const oe = {};
      for (const [le, ce] of Object.entries(se)) oe[le] = {
        composerIds: ce,
        isGenerating: ce.some(ae => b(ae))
      };
      return oe;
    }),
    S = vt(() => {
      c();
      const re = s.composerId();
      if (!re) return [];
      const se = e.composerDataService.allComposersData.allComposers,
        oe = e.planStorageService.getRegistryEntrySync(t.input.resource),
        le = ue => ({
          id: ue.composerId,
          name: ue.name ?? "",
          isAuthor: ue.composerId === re,
          assignedTodoCount: oe?.builtBy[ue.composerId]?.length ?? 0,
          isGenerating: b(ue.composerId)
        }),
        ce = se.find(ue => ue.composerId === re);
      if (!oe) return ce ? [le(ce)] : [];
      const ae = new Set(oe.referencedBy),
        de = se.filter(ue => ue.composerId !== re && ae.has(ue.composerId)).sort((ue, pe) => {
          const me = ue.lastUpdatedAt ?? ue.createdAt ?? 0,
            fe = pe.lastUpdatedAt ?? pe.createdAt ?? 0;
          return me - fe;
        }).map(le);
      return ce ? [le(ce), ...de] : de;
    }),
    k = () => s.hasLoadedInitialContent() && p(),
    w = re => {
      h(re), t.onScrollableReady?.(re);
    };
  let T = null,
    I = !1,
    A = !1;
  const P = re => re.replace(/\r\n/g, `
`).replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, `

`).trimEnd(),
    M = re => {
      const se = document.querySelector(".plan-todos-section");
      if (!se) return;
      const oe = se.closest(".monaco-scrollable-element");
      if (!oe) return;
      const le = oe.getBoundingClientRect(),
        ce = se.getBoundingClientRect(),
        ae = re.getCurrentScrollPosition().scrollTop,
        de = ce.top - le.top,
        ue = ae + de - 12;
      re.setScrollPositionNow({
        scrollTop: Math.max(0, ue)
      });
    };
  jn(() => {
    const re = d();
    if (!re) return;
    const se = t.input.resource;
    e.composerPlanService.consumePendingScrollToTodos(se) && setTimeout(() => M(re), 100);
  }), tu(() => {
    const re = t.input.resource,
      se = oe => {
        if (oe.detail?.uri !== re.toString()) return;
        const ce = d();
        ce && setTimeout(() => M(ce), 50);
      };
    window.addEventListener("markdownPlanEditor:scrollToTodos", se), Zn(() => {
      window.removeEventListener("markdownPlanEditor:scrollToTodos", se);
    });
  }), tu(() => {
    const se = t.delegate?.getContainer();
    if (!se) return;
    const oe = le => {
      const ae = le.detail?.element;
      if (!ae) return;
      const de = d();
      if (!de) return;
      const ue = se.querySelector(".plan-editor__scrollable .monaco-scrollable-element");
      if (!ue) return;
      const pe = ue.getBoundingClientRect(),
        me = ae.getBoundingClientRect(),
        fe = de.getCurrentScrollPosition().scrollTop,
        be = me.top - pe.top,
        ge = pe.height,
        _e = fe + be - ge / 2;
      de.setScrollPositionNow({
        scrollTop: Math.max(0, _e)
      });
    };
    se.addEventListener("markdownPlanEditor:scrollToElement", oe), Zn(() => {
      se.removeEventListener("markdownPlanEditor:scrollToElement", oe);
    });
  }), jn(() => {
    k() && requestAnimationFrame(() => {
      t.onContentReady?.();
    });
  }), tu(() => {
    ws(() => {
      t.onReloadReady && t.onReloadReady(s.reload);
    });
    const re = t.input.resource,
      se = t.delegate;
    let oe, le;
    const ce = se?.getContainer();
    if (ce) {
      const ae = () => {
        if (re) {
          const de = new CustomEvent("markdownPlanEditor:acceptPlan", {
            detail: {
              uri: re.toString()
            }
          });
          window.dispatchEvent(de);
        }
      };
      ce.addEventListener("acceptPlan", ae), oe = () => {
        ce.removeEventListener("acceptPlan", ae);
      };
    }
    if (se) {
      const ae = ue => {
        if (e.editorService.activeEditorPane !== se) return;
        const me = new tv(ue),
          fe = e.keybindingService.softDispatch(me, ue.target),
          be = ue.ctrlKey || ue.metaKey;
        if (ue.key === "Tab" && be && (!fe || fe.kind === 0)) {
          const ye = ue.shiftKey ? "workbench.action.quickOpenNextRecentlyUsedEditorInGroup" : "workbench.action.quickOpenPreviousRecentlyUsedEditorInGroup";
          ue.preventDefault(), ue.stopPropagation(), e.commandService.executeCommand(ye).catch(() => {});
          return;
        }
        if ((ue.key === "l" || ue.key === "L") && be && !ue.altKey) {
          const Ee = s.reactEditorRef()?.editor;
          if (Ee) {
            const {
              from: ye,
              to: Te
            } = Ee.state.selection;
            if (ye !== Te) {
              const Ce = Ee.state.doc.textBetween(ye, Te, " ");
              ue.preventDefault(), ue.stopPropagation(), ue.shiftKey ? $(Ce, ye, Te) : j(Ce, ye, Te);
              return;
            }
          }
        }
      };
      window.addEventListener("keydown", ae, !0), le = () => {
        window.removeEventListener("keydown", ae, !0);
      };
    }
    Zn(() => {
      oe?.(), le?.();
    });
  });
  const N = dTl(e.languageService),
    O = cgv(t.input.resource, {
      workspaceContextService: e.workspaceContextService,
      fileService: e.fileService,
      openerService: e.openerService,
      editorService: e.editorService,
      modelService: e.modelService,
      languageService: e.languageService,
      pathService: e.pathService
    }),
    U = (re, se, oe, le) => {
      if (!se) {
        e.commandService.executeCommand(QGt);
        return;
      }
      const ce = s.reactEditorRef()?.editor;
      if (!ce) return;
      const ae = hki(ce, oe, le),
        de = {
          uri: t.input.resource,
          range: {
            selectionStartLineNumber: ae.range.startLine,
            selectionStartColumn: ae.range.startColumn,
            positionLineNumber: ae.range.endLine,
            positionColumn: ae.range.endColumn
          },
          text: ae.fencedText,
          rawText: ae.selectedText
        };
      e.commandService.executeCommand(re, {
        codeSelections: [de]
      }).catch(() => {
        e.commandService.executeCommand(QGt);
      });
    },
    j = (re, se, oe) => {
      U(hot, re, se, oe);
    },
    $ = (re, se, oe) => {
      U(qki, re, se, oe);
    },
    H = re => {
      if (s.hasLoadedInitialContent()) {
        if (T !== null && re === T) {
          I = !1;
          return;
        }
        if (I) {
          I = !1, T = re;
          const se = P(s.markdownContent()),
            oe = P(re);
          if (se === oe) return;
        }
        A = !0, T = re, s.setMarkdownContent(re);
      }
    },
    W = re => {
      s.setTodos(re.map(aYl));
    },
    z = (re, se) => {
      s.setPhaseTodos(re, se.map(aYl));
    },
    K = async (re, se) => {
      await e.composerPlanService.buildSelectedTodosInNewAgent(t.input.resource, re.map(aYl));
    },
    G = (re, se) => {
      const oe = se[0];
      oe && e.composerService.openComposer(oe);
    },
    Y = re => {
      l([...re]);
    },
    Q = re => {
      e.composerService.openComposer(re);
    },
    X = () => t.input.resource.scheme !== Mt.cursorPlan ? t.input.resource : e.planStorageService.getRegistryEntrySync(t.input.resource)?.uri ?? t.input.resource,
    ee = async () => {
      try {
        const re = await e.composerService.createComposer({
          unifiedMode: "agent",
          openInNewTab: !0
        });
        if (!re?.composerId) return;
        const se = X();
        let oe = "";
        try {
          oe = (await e.planStorageService.loadPlanByUri(se)).body;
        } catch (ce) {
          console.warn("[PlanEditorView] Failed to load plan content for new agent:", ce);
        }
        if (await e.composerPlanService.registerComposerReference(t.input.resource, re.composerId), await e.composerService.openComposer(re.composerId), !oe) return;
        const le = oe.split(`
`).length;
        e.composerContextService.addContext({
          composerHandle: re.weakHandle,
          contextType: "selections",
          value: {
            uri: se,
            text: oe,
            rawText: oe,
            range: {
              selectionStartLineNumber: 1,
              selectionStartColumn: 1,
              positionLineNumber: le,
              positionColumn: 1
            }
          },
          shouldShowPreview: !1
        });
      } catch (re) {
        console.error("[PlanEditorView] Error creating referenced plan agent:", re);
      }
    };
  jn(() => {
    const re = s.markdownContent(),
      se = s.reactEditorRef();
    if (A) {
      A = !1, T = re;
      return;
    }
    se && re !== T && (I = !0, se.setMarkdown(re), T = se.getMarkdown());
  });
  const te = () => Ie(Bt, {
      get when() {
        return !s.isStreaming();
      },
      get children() {
        var re = pgv();
        return je(re, Ie(FV, {
          reactComponent: sgv,
          get reactProps() {
            return {
              todos: g(),
              isProject: s.isProject(),
              phases: s.isProject() ? _() : void 0,
              onTodosChange: W,
              onPhaseTodosChange: z,
              onBuildSelectedTodos: K,
              isEditable: !0,
              todoAssignments: y(),
              onTodoAssignmentClick: G,
              onTodoAssignmentHoverChange: Y
            };
          },
          get portalRoot() {
            return e.portalElement;
          }
        }), null), je(re, Ie(Bt, {
          get when() {
            return s.composerId();
          },
          get children() {
            return Ie(FV, {
              reactComponent: Ayw,
              get reactProps() {
                return {
                  agents: S(),
                  highlightedAgentIds: a(),
                  onAgentClick: Q,
                  onNewAgent: ee
                };
              },
              get portalRoot() {
                return e.portalElement;
              }
            });
          }
        }), null), re;
      }
    }),
    ie = re => {
      s.setReactEditorRef(re), t.onEditorReady?.(re), re && (T = re.getMarkdown(), f(!0));
    };
  return (() => {
    var re = fgv();
    return je(re, Ie(gI, {
      get class() {
        return `plan-editor__scrollable${k() ? "" : " plan-editor__scrollable--hidden"}`;
      },
      scrollingDirection: "vertical",
      onlyShowScrollbarOnHover: !0,
      childStyle: {
        minWidth: "0",
        overflowX: "hidden"
      },
      contentStyle: {
        overflow: "hidden"
      },
      setScrollableRef: w,
      get children() {
        var se = mgv();
        return je(se, Ie(FV, {
          reactComponent: Zyw,
          get reactProps() {
            return {
              initialMarkdown: s.markdownContent(),
              onMarkdownChange: H,
              editable: !0,
              isStreaming: s.isStreaming(),
              placeholder: "Start writing your plan...",
              wrapperClassName: "plan-editor__richtext",
              contentClassName: "plan-editor__richtext-content",
              onEditorReady: ie,
              onLinkClick: O,
              onAddToChat: j,
              codeBlockTokenizer: N,
              style: r()
            };
          },
          get portalRoot() {
            return e.portalElement;
          }
        }), null), je(se, te, null), se;
      }
    })), re;
  })();
}
var pgv,
  mgv,
  fgv,
  lYl,
  cYl,
  uYl,
  dYl,
  r1w = L({
    "PlanEditorView.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Rt(), Ryw(), ogv(), Fm(), _i(), iT(), ba(), Yi(), QIt(), Bg(), hMn(), Pw(), Vo(), o_(), oYl(), XD(), Vyw(), Jyw(), t1w(), pgv = Ct("<div class=plan-editor__footer>"), mgv = Ct("<div class=plan-editor__wrapper>"), fgv = Ct("<div class=plan-editor>"), lYl = ys([]), cYl = ys(0), uYl = ys(void 0), dYl = ys(!1);
    }
  }),
  ggv,
  s1w = L({
    "renderMarkdownPlanEditor.js"() {
      "use strict";

      E(), ut(), nx(), r1w(), ggv = (t, e, n, i) => {
        let r,
          s = !1,
          o,
          a,
          l = null;
        const c = f => {
            a = f;
          },
          u = f => {
            l = f;
          },
          d = f => {
            a && a.setScrollPositionNow({
              scrollTop: f.scrollTop,
              scrollLeft: f.scrollLeft
            }), f.cursor && l && l.setCursorPosition(f.cursor.from, f.cursor.to);
          },
          h = () => {
            s = !0, o && (d(o), o = void 0);
          };
        return {
          ...mC(() => Ie(i1w, {
            input: n,
            delegate: i,
            onReloadReady: f => {
              r = f;
            },
            onContentReady: h,
            onScrollableReady: c,
            onEditorReady: u
          }), t, e),
          reload: async () => {
            r && (await r());
          },
          getViewState: () => {
            if (!a) return;
            const f = a.getCurrentScrollPosition(),
              g = {
                scrollTop: f.scrollTop,
                scrollLeft: f.scrollLeft
              },
              _ = l?.getCursorPosition();
            return _ && (g.cursor = _), g;
          },
          setViewState: f => {
            s ? d(f) : o = f;
          }
        };
      };
    }
  }),
  vgv,
  GAs,
  o1w = L({
    "markdownPlanEditorFindWidget.js"() {
      "use strict";

      E(), qn(), Oa(), Vi(), wg(), f1(), nu(), _Jt(), vgv = new pn("markdownPlanEditorFindWidgetFocused", !1), GAs = class extends CRt {
        constructor(t, e, n, i, r) {
          super({
            showCommonFindToggles: !0,
            checkImeCompletionState: t.checkImeCompletionState,
            enableSash: !0,
            showResultCount: !0,
            initialWidth: 419
          }, e, n, i, r), this._delegate = t, this._findWidgetFocused = vgv.bindTo(n), this._register(t.hasFindResult(s => {
            this.updateButtons(s), this.focusFindBox();
          })), this._register(t.onDidStopFind(() => {
            this.updateButtons(!1);
          })), this._register(si(this.getFindInputDomNode(), "keydown", s => {
            (s.keyCode === Xe.Enter || s.key === "Enter") && (s.preventDefault(), s.stopPropagation(), this.find(s.shiftKey));
          }));
        }
        async _getResultCount() {
          return await this._delegate.getResultCount();
        }
        find(t) {
          const e = this.inputValue;
          e && (this._delegate.find(e, t), this.updateResultCount());
        }
        hide(t = !0) {
          super.hide(t), this._delegate.stopFind(!0), this._delegate.focus();
        }
        _onInputChanged() {
          const t = this.inputValue;
          return t ? this._delegate.updateFind(t, {
            isRegex: this._getRegexValue(),
            isCaseSensitive: this._getCaseSensitiveValue(),
            isWholeWord: this._getWholeWordValue()
          }) : this._delegate.stopFind(!1), !1;
        }
        _onFocusTrackerFocus() {
          this._findWidgetFocused.set(!0);
        }
        _onFocusTrackerBlur() {
          this._findWidgetFocused.reset();
        }
        _onFindInputFocusTrackerFocus() {}
        _onFindInputFocusTrackerBlur() {}
        findFirst() {
          const t = this.inputValue;
          t && this._delegate.find(t, !1);
        }
        getSearchString() {
          return this.inputValue;
        }
        getSearchOptions() {
          return {
            isRegex: this._getRegexValue(),
            isCaseSensitive: this._getCaseSensitiveValue(),
            isWholeWord: this._getWholeWordValue()
          };
        }
      }, GAs = Ae([F(1, XN), F(2, Dr), F(3, iv), F(4, Nl)], GAs);
    }
  });
function hYl() {
  return {
    query: "",
    ranges: [],
    currentIndex: -1
  };
}
function _gv() {
  return typeof CSS < "u" && CSS.highlights !== void 0;
}
function a1w(t, e, n) {
  if (!e) return [];
  const i = [],
    r = n.isCaseSensitive ? e : e.toLowerCase(),
    s = document.createTreeWalker(t, NodeFilter.SHOW_TEXT, null);
  let o;
  for (; o = s.nextNode();) {
    const a = n.isCaseSensitive ? o.textContent || "" : (o.textContent || "").toLowerCase();
    let l = 0,
      c;
    for (; (c = a.indexOf(r, l)) !== -1;) {
      const u = document.createRange();
      u.setStart(o, c), u.setEnd(o, c + e.length), i.push(u), l = c + 1;
    }
  }
  return i;
}
function bgv(t) {
  if (!_gv()) return;
  const {
    ranges: e,
    currentIndex: n
  } = t;
  if (CSS.highlights.delete("plan-find-all"), CSS.highlights.delete("plan-find-current"), e.length === 0) return;
  const i = e.filter((r, s) => s !== n);
  if (i.length > 0) {
    const r = new Highlight(...i);
    CSS.highlights.set("plan-find-all", r);
  }
  if (n >= 0 && n < e.length) {
    const r = new Highlight(e[n]);
    CSS.highlights.set("plan-find-current", r);
  }
}
function l1w() {
  _gv() && (CSS.highlights.delete("plan-find-all"), CSS.highlights.delete("plan-find-current"));
}
function c1w(t) {
  const {
    ranges: e,
    currentIndex: n
  } = t;
  if (n < 0 || n >= e.length) return;
  const r = e[n].startContainer,
    s = r.nodeType === Node.TEXT_NODE ? r.parentElement : r;
  if (!s) return;
  const o = new CustomEvent("markdownPlanEditor:scrollToElement", {
    detail: {
      element: s
    },
    bubbles: !0
  });
  s.dispatchEvent(o);
}
function u1w(t, e) {
  const {
    ranges: n,
    currentIndex: i
  } = t;
  return n.length === 0 ? -1 : e ? i <= 0 ? n.length - 1 : i - 1 : i >= n.length - 1 ? 0 : i + 1;
}
var d1w = L({
    "cssHighlightSearch.js"() {
      "use strict";

      E();
    }
  }),
  qAs,
  h1w = L({
    "planEditorFindController.js"() {
      "use strict";

      E(), Ve(), qt(), Vi(), wg(), f1(), nu(), o1w(), d1w(), qAs = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._options = t, this._contextViewService = e, this._contextKeyService = n, this._hoverService = i, this._keybindingService = r, this._hasFindResultEmitter = this._register(new Ze()), this._onDidStopFindEmitter = this._register(new Ze()), this.hasFindResult = this._hasFindResultEmitter.event, this.onDidStopFind = this._onDidStopFindEmitter.event, this.checkImeCompletionState = !0, this._v2SearchState = hYl();
        }
        mount(t) {
          this._findWidget = this._register(new GAs(this, this._contextViewService, this._contextKeyService, this._hoverService, this._keybindingService));
          const e = document.createElement("div");
          e.className = "markdown-plan-editor-find-widget";
          const n = t.querySelector(".plan-editor");
          (n ?? t).appendChild(e), e.appendChild(this._findWidget.getDomNode());
          const i = (n ?? t).clientWidth || 0;
          this._findWidget.layout(i);
        }
        reveal() {
          if (!this._findWidget) return;
          this._findWidget.reveal();
          const t = this._options.getContainer(),
            n = (t?.querySelector(".plan-editor") ?? t)?.clientWidth || 0;
          this._findWidget.layout(n);
        }
        layout(t) {
          this._findWidget?.layout(t);
        }
        getWidget() {
          return this._findWidget;
        }
        find(t, e) {
          this._navigateV2Match(e);
        }
        updateFind(t, e) {
          const n = this._searchV2Editor(t, {
            isCaseSensitive: e.isCaseSensitive
          });
          this._hasFindResultEmitter.fire(n > 0);
        }
        stopFind(t) {
          this._clearV2SearchHighlights(), this._onDidStopFindEmitter.fire();
        }
        focus() {}
        async getResultCount() {
          const {
            ranges: t,
            currentIndex: e
          } = this._v2SearchState;
          return {
            resultCount: t.length,
            resultIndex: e >= 0 ? e : 0
          };
        }
        _searchV2Editor(t, e) {
          if (this._clearV2SearchHighlights(), !t) return this._v2SearchState = hYl(), 0;
          const n = this._options.getContainer();
          if (!n) return 0;
          const i = n.querySelector(".plan-editor .tiptap, .plan-editor .ProseMirror");
          if (!i) return 0;
          const r = a1w(i, t, e);
          return this._v2SearchState = {
            query: t,
            ranges: r,
            currentIndex: r.length > 0 ? 0 : -1
          }, bgv(this._v2SearchState), r.length > 0 && this._scrollToV2Match(0), r.length;
        }
        _scrollToV2Match(t) {
          t < 0 || t >= this._v2SearchState.ranges.length || (this._v2SearchState.currentIndex = t, bgv(this._v2SearchState), c1w(this._v2SearchState));
        }
        _navigateV2Match(t) {
          if (this._v2SearchState.ranges.length === 0) return;
          const e = u1w(this._v2SearchState, t);
          this._scrollToV2Match(e);
        }
        _clearV2SearchHighlights() {
          l1w(), this._v2SearchState = hYl();
        }
        dispose() {
          this._clearV2SearchHighlights(), super.dispose();
        }
      }, qAs = Ae([F(1, XN), F(2, Dr), F(3, iv), F(4, Nl)], qAs);
    }
  }),
  p1w = L({
    "markdownPlanEditorFindWidget.css"() {}
  }),
  Dme,
  ygv = L({
    "markdownPlanEditor.js"() {
      "use strict";

      E(), RXt(), jl(), sMi(), er(), kt(), cd(), Nd(), s1w(), Ve(), Yi(), aMi(), Vi(), VAs(), Hl(), AF(), fs(), $o(), h1w(), mT(), p1w(), Dme = class extends AVe {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(Dme.ID, t, Dme.VIEW_STATE_PREFERENCE_KEY, i, n, d, e, c, u), this.contextKeyService = r, this.planEditorModeService = s, this.composerDataService = o, this.composerPlanService = a, this.fileService = l, this.planChangeListener = this._register(new ei()), this.fileWatcher = this._register(new ei()), this.globalMarkdownPlanEditorActiveContextKey = Vut.bindTo(this.contextKeyService);
        }
        get scopedContextKeyService() {
          return this._scopedContextKeyService;
        }
        computeEditorViewState(t) {
          if (!this.markdownPlanRendering) return;
          const e = this.markdownPlanRendering.getViewState?.();
          if (e) return e;
        }
        tracksEditorViewState(t) {
          return t instanceof N$;
        }
        tracksDisposedEditorViewState() {
          return !0;
        }
        toEditorViewStateResource(t) {
          return t.resource;
        }
        createEditor(t) {
          this._scopedContextKeyService = this.contextKeyService.createScoped(t), this.markdownPlanEditorActiveContextKey = Vut.bindTo(this._scopedContextKeyService);
        }
        async setInput(t, e, n, i) {
          if (this.planEditorModeService.getMode(t.resource) === TTe.RAW) {
            const l = e?.override;
            if (l === N$.EditorID || l === Dme.ID) this.planEditorModeService.setMode(t.resource, TTe.RICH);else {
              await this.editorService.openEditor({
                resource: t.resource,
                options: {
                  ...e,
                  override: lT.id
                }
              });
              return;
            }
          }
          if (!(await this.fileService.exists(t.resource))) {
            console.log("[MarkdownPlanEditor] File does not exist, attempting redirect resolution for:", t.resource.toString());
            try {
              const l = await this.composerPlanService.resolveCurrentUri(t.resource);
              if (l.toString() !== t.resource.toString()) {
                console.log("[MarkdownPlanEditor] Redirecting to resolved URI:", l.toString());
                const c = this.editorService.findEditors(l);
                if (c.length > 0) {
                  console.log("[MarkdownPlanEditor] Resolved URI already open, focusing existing editor");
                  const d = c[0];
                  await this.group.closeEditor(t), await this.editorService.openEditor(d.editor, {
                    preserveFocus: e?.preserveFocus
                  }, d.groupId);
                  return;
                }
                const u = this.instantiationService.createInstance(N$, l);
                await this.group.replaceEditors([{
                  editor: t,
                  replacement: u,
                  options: {
                    ...e,
                    preserveFocus: e?.preserveFocus
                  }
                }]);
                return;
              }
            } catch (l) {
              console.warn("[MarkdownPlanEditor] Failed to resolve redirect:", l);
            }
          }
          const o = this.loadEditorViewState(t, n);
          await super.setInput(t, e, n, i), this.markdownPlanRendering && this.markdownPlanRendering.dispose();
          const a = this.getContainer();
          a && (a.tabIndex = 0, a.setAttribute("role", "document"), a.style.outline = "none", this.markdownPlanRendering = ggv(a, this.instantiationService, t, this), this.setupPlanChangeListener(t), this.setupFileWatcher(t.resource), this.setupFindWidget(a), this.markdownPlanEditorActiveContextKey?.set(!0), this.globalMarkdownPlanEditorActiveContextKey?.set(!0), o && this.markdownPlanRendering.setViewState && this.markdownPlanRendering.setViewState(o));
        }
        clearInput() {
          super.clearInput(), this.markdownPlanRendering?.dispose(), this.markdownPlanRendering = void 0, this.cleanupPlanChangeListener(), this.cleanupFileWatcher(), this.cleanupFindWidget(), this.markdownPlanEditorActiveContextKey?.set(!1), this.globalMarkdownPlanEditorActiveContextKey?.set(!1);
        }
        setupFileWatcher(t) {
          this.cleanupFileWatcher(), this.fileWatcher.value = this.fileService.onDidFilesChange(async e => {
            e.contains(t) && this.markdownPlanRendering?.reload && (await this.markdownPlanRendering.reload());
          });
        }
        cleanupFileWatcher() {
          this.fileWatcher.clear();
        }
        layout(t) {
          this.findController?.layout(t.width);
        }
        focus() {
          super.focus();
          const t = this.getContainer();
          t && t.focus();
        }
        setEditorVisible(t) {
          super.setEditorVisible(t), this.markdownPlanEditorActiveContextKey?.set(t), this.globalMarkdownPlanEditorActiveContextKey?.set(t);
        }
        setupPlanChangeListener(t) {
          if (t.resource.scheme !== Mt.cursorPlan) return;
          const e = this.composerPlanService.onDidPlanUpdate(async n => {
            n.uri.toString() === t.resource.toString() && (await t.save(this.group.id));
          });
          this.planChangeListener.value = e;
        }
        cleanupPlanChangeListener() {
          this.planChangeListener.clear();
        }
        setupFindWidget(t) {
          this.findController?.dispose(), this.findController = this.instantiationService.createInstance(qAs, {
            getContainer: () => this.getContainer()
          }), this.findController.mount(t);
        }
        cleanupFindWidget() {
          this.findController?.dispose(), this.findController = void 0;
        }
        revealFindWidget() {
          this.findController?.reveal();
        }
        getFindWidget() {
          return this.findController?.getWidget();
        }
        dispose() {
          this.markdownPlanRendering?.dispose(), this.markdownPlanRendering = void 0, this.cleanupPlanChangeListener(), this.cleanupFileWatcher(), this.cleanupFindWidget(), this.markdownPlanEditorActiveContextKey?.set(!1), this.globalMarkdownPlanEditorActiveContextKey?.set(!1), super.dispose();
        }
      }, Dme.ID = "markdownPlanEditor", Dme.VIEW_STATE_PREFERENCE_KEY = "markdownPlanEditorViewState", Dme = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, Dr), F(5, oMi), F(6, no), F(7, z4), F(8, Vr), F(9, mr), F(10, wa), F(11, ew)], Dme);
    }
  });
function m1w() {
  Ht(class extends ln {
    constructor() {
      super({
        id: Sgv,
        title: xt(5348, "Toggle Editor Mode"),
        category: xt(5349, "Markdown Plan Editor"),
        precondition: Egv,
        keybinding: {
          weight: 600,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyV
        },
        f1: !0
      });
    }
    async run(e) {
      const n = e.get(mr),
        i = e.get(oMi),
        r = n.activeEditor?.resource;
      if (!r) return;
      const o = i.getMode(r) === TTe.RICH ? TTe.RAW : TTe.RICH;
      await i.switchEditorMode(r, o);
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: zAs,
        title: xt(5350, "Build Plan"),
        category: xt(5351, "Markdown Plan Editor"),
        precondition: ft.has(Vut.key),
        keybinding: {
          weight: 600,
          primary: dt.CtrlCmd | Xe.Enter
        },
        f1: !0
      });
    }
    async run(e) {
      if (al().document.activeElement?.classList.contains("plan-todo-edit-textarea")) return;
      const s = e.get(mr).activeEditorPane;
      if (s instanceof Dme && s.input instanceof N$) {
        const a = s.getContainer();
        if (a) {
          const l = new CustomEvent("acceptPlan");
          a.dispatchEvent(l);
        }
      }
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: kgv,
        title: xt(5352, "Find"),
        category: xt(5353, "Markdown Plan Editor"),
        precondition: ft.has(Vut.key),
        keybinding: {
          weight: 600,
          primary: dt.CtrlCmd | Xe.KeyF
        },
        f1: !0
      });
    }
    async run(e) {
      const i = e.get(mr).activeEditorPane;
      i instanceof Dme && i.revealFindWidget();
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: wgv,
        title: xt(5354, "Find Next"),
        category: xt(5355, "Markdown Plan Editor"),
        precondition: ft.has(Vut.key),
        keybinding: {
          weight: 600,
          primary: Xe.F3,
          secondary: [dt.CtrlCmd | Xe.KeyG]
        },
        f1: !0
      });
    }
    async run(e) {
      const i = e.get(mr).activeEditorPane;
      if (i instanceof Dme) {
        const r = i.getFindWidget();
        r && r.find(!1);
      }
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: Cgv,
        title: xt(5356, "Find Previous"),
        category: xt(5357, "Markdown Plan Editor"),
        precondition: ft.has(Vut.key),
        keybinding: {
          weight: 600,
          primary: dt.Shift | Xe.F3,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyG]
        },
        f1: !0
      });
    }
    async run(e) {
      const i = e.get(mr).activeEditorPane;
      if (i instanceof Dme) {
        const r = i.getFindWidget();
        r && r.find(!0);
      }
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: Tgv,
        title: xt(5358, "Close Find Widget"),
        category: xt(5359, "Markdown Plan Editor"),
        precondition: ft.has(Vut.key),
        keybinding: {
          weight: 600,
          primary: Xe.Escape
        },
        f1: !1
      });
    }
    async run(e) {
      const i = e.get(mr).activeEditorPane;
      if (i instanceof Dme) {
        const r = i.getFindWidget();
        r && r.isVisible() && r.hide();
      }
    }
  });
}
var Vut,
  Sgv,
  zAs,
  kgv,
  wgv,
  Cgv,
  Tgv,
  Egv,
  VAs = L({
    "markdownPlanEditorActions.js"() {
      "use strict";

      E(), ss(), Oa(), Vi(), $o(), ygv(), sMi(), aMi(), Lt(), qn(), ug(), Vut = new pn("markdownPlanEditorActive", !1), Sgv = "planEditor.toggleMode", zAs = "planEditor.acceptPlan", kgv = "planEditor.actions.find", wgv = "planEditor.findNext", Cgv = "planEditor.findPrevious", Tgv = "planEditor.closeFindWidget", Egv = ft.and(ft.or(ft.has(Vut.key), ft.and(Ih.LangId.isEqualTo("markdown"), ft.regex(Ih.Path.key, /\.plan\.md$/i))));
    }
  });
function Igv(t) {
  return t.path.match(/\/([^/]+)\.plan\.md$/)?.[1];
}
function pYl({
  trackedUri: t,
  trackedPlanId: e,
  changedUri: n,
  changedPlanId: i
}) {
  const r = e ?? Igv(t),
    s = i ?? Igv(n);
  return r && s ? r === s : n.fsPath === t.fsPath;
}
var xgv = L({
  "plan-update-matcher.js"() {
    "use strict";

    E();
  }
});
function mYl(t) {
  const e = t?.data;
  return e?.isProject === !0 && qat(e.subagentInfo?.parentComposerId) ? "agent" : "multitask";
}
function KAs(t) {
  return mYl(t) === "multitask";
}
async function Agv({
  agentReference: t,
  submitEventCtx: e,
  message: n,
  simulatedMsgReason: i,
  isPlanExecution: r,
  submitMessageWithModeRollback: s = Gm0
}) {
  await s({
    agentReference: t,
    modeId: mYl(t.composerDataHandle),
    message: n,
    options: {
      simulatedMsgReason: i,
      forceSubmit: !0,
      submitEventCtx: e,
      ...(r === !0 && {
        isPlanExecution: r
      })
    }
  });
}
function _Fi({
  agentReference: t,
  analyticsService: e,
  entrypoint: n
}) {
  const i = t.composerDataHandle?.data;
  e.trackEvent("composer.multitask_mode.entry_point", {
    entrypoint: n,
    model: i?.modelConfig?.modelName ?? "unknown",
    composerId: i?.composerId,
    invocationID: i?.latestChatGenerationUUID
  });
}
async function f1w({
  agentReference: t,
  submitEventCtx: e,
  submitMessageWithModeRollback: n
}) {
  await Agv({
    agentReference: t,
    submitEventCtx: e,
    message: Pgv,
    simulatedMsgReason: Ou.MULTITASK,
    submitMessageWithModeRollback: n
  });
}
async function g1w({
  agentReference: t,
  submitEventCtx: e,
  submitMessageWithModeRollback: n
}) {
  await Agv({
    agentReference: t,
    submitEventCtx: e,
    message: fYl,
    simulatedMsgReason: Ou.BUILD_IN_PARALLEL,
    isPlanExecution: !0,
    submitMessageWithModeRollback: n
  });
}
async function Rgv({
  composerDataHandle: t,
  submitChatMaybeAbortCurrent: e,
  submitEventCtx: n
}) {
  const i = mYl(t),
    r = t.data.unifiedMode,
    s = r !== i;
  s && t.setData("unifiedMode", i);
  try {
    await e(t.data.composerId, fYl, {
      ignoreQueuing: !0,
      isPlanExecution: !0,
      simulatedMsgReason: Ou.BUILD_IN_PARALLEL,
      submitEventCtx: n
    });
  } catch (o) {
    throw s && t.setData("unifiedMode", r), o;
  }
}
var Pgv,
  fYl,
  IRt = L({
    "startMultitasking.js"() {
      "use strict";

      E(), Su(), OYt(), ZB(), Pgv = "Start multitasking", fYl = "Build";
    }
  });
import { useEffect as Mgv, useMemo as Dgv, useState as Ngv } from "./react-runtime/react/esm-index-production.js";
import { jsx as Lgv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function v1w(t, e, n, i) {
  const r = e.getComposerBubble(n, i)?.toolFormerData,
    s = r?.tool === St.CREATE_PLAN ? r.params?.plan : void 0;
  return s ? t.getPlanTitle(s) : "Plan";
}
function Ogv(t, e, n, i) {
  const r = t.getComposerBubble(e, n)?.toolFormerData;
  if (r?.tool !== St.CREATE_PLAN) return;
  const s = r,
    o = s.toolCall?.tool,
    a = i === "glass" && o?.case === "createPlanToolCall" ? o.value.result?.planUri : void 0;
  return s.additionalData?.planUri || a || void 0;
}