function y1E(t) {
  const e = as(),
    [n, i] = Yt(),
    r = Tre(t.id, "generating"),
    s = jrn(t.id, "inputBoxDelegate"),
    o = Tre(t.id, "editorId"),
    a = Tre(t.id, "diffId");
  jn(() => {
    const Rn = o();
    i(Rn ? e.codeEditorService.listCodeEditors().find(Bn => Bn.getId() === Rn) : void 0);
  });
  const l = Rn => {
      s()?.focus(Rn);
    },
    c = () => {
      l();
    },
    u = () => {
      const Rn = e.cmdKStateService.getPromptBar(t.id);
      if (Rn === void 0) return;
      const Bn = d();
      return e.inlineDiffService.getPromptBarCurrentRange(Rn, n()?.getModel());
    },
    [d, h] = Yt([]);
  tu(() => {
    h([...e.diffChangeSourceRegistry.getDescriptors()]);
    const Rn = e.diffChangeSourceRegistry.onDidChange(() => {
      h([...e.diffChangeSourceRegistry.getDescriptors()]);
    });
    Zn(() => Rn.dispose());
  });
  const p = () => {
      const Rn = u();
      return Rn ? Rn.startLineNumber < Rn.endLineNumberExclusive - 1 : !0;
    },
    f = vt(() => {
      const Rn = d(),
        Bn = a();
      return Rn.find(Hi => Hi.id === Bn);
    });
  let g = {
    ...Rxt(),
    namespace: "prompt-input" + t.id,
    onError: Rn => {
      console.error(Rn);
    }
  };
  const [_, b] = Yt(!1);
  jn(() => {
    _() ? (ht(null), lt(null), t.onFocusChange(!0)) : t.onFocusChange(!1);
  });
  const S = e.cmdKStateService.getPromptBar(t.id)?.data.initText || "",
    [k, w] = Yt(S),
    [T, I] = Yt(S),
    [A, P] = Yt(!1),
    [M, N] = Yt("edit_selection"),
    O = Tre(t.id, "contextSessionUuid"),
    U = Tre(t.id, "uri"),
    j = Tre(t.id, "queryHistory"),
    $ = Tre(t.id, "inlineChatHistory");
  jn(() => {
    const Hi = f()?.currentRange ?? u();
    Hi !== void 0 && e.aiContextSessionService.updateContextSession(O(), {
      input: {
        case: "cmd-k",
        fileUri: U(),
        query: T(),
        replaceRange: Hi,
        queryHistory: j()?.current,
        chatHistory: $()?.current
      },
      removedIntentUuids: [],
      upsertedIntents: [],
      rerankEndpoint: vi => e.cmdKService.rerankCmdK(vi)
    });
  });
  const H = () => {
    e.commandService.executeCommand("editor.action.resizePromptBar");
  };
  Zn(() => {
    if (!t.id) return;
    const Rn = e.cmdKStateService.getPromptBar(t.id);
    Rn && Rn?.data.initText !== k() && e.cmdKStateService.updateDataInitText(t.id, k() ?? "");
  });
  const W = Rn => {
      e.cmdKStateService.appendDataSelection(t.id, Rn);
    },
    z = Rn => {
      e.cmdKStateService.removeDataSelection(t.id, Rn);
    },
    K = Rn => {
      e.cmdKStateService.appendDataLink(t.id, Rn);
    },
    G = Rn => {
      e.cmdKStateService.removeDataLink(t.id, Rn);
    },
    Y = Rn => {
      async function Bn() {
        const Hi = await Efh(e.textModelService, Rn);
        Hi && e.cmdKStateService.appendDataSelection(t.id, Hi);
      }
      Bn();
    },
    Q = Rn => {
      e.cmdKStateService.removeDataSelection(t.id, Rn);
    },
    X = Rn => {
      e.cmdKStateService.appendDataCommit(t.id, Rn);
    },
    ee = Rn => {
      e.cmdKStateService.removeDataCommit(t.id, Rn);
    },
    te = Rn => {
      e.cmdKStateService.appendDataDoc(t.id, Rn);
    },
    ie = Rn => {
      e.cmdKStateService.removeDataDoc(t.id, Rn);
    },
    re = Rn => {
      e.cmdKStateService.setDataImage(t.id, {
        ...Rn,
        uuid: Rn.uuid ?? xi()
      });
    },
    se = () => {
      e.cmdKStateService.setDataImage(t.id, void 0);
    },
    oe = () => {
      Me()?.abort(), Fe(void 0), de(!1), l();
    },
    le = () => {
      const Rn = a();
      Rn && e.diffChangeSourceRegistry.accept(Rn);
    },
    ce = Rn => {
      const Bn = a();
      Bn && e.diffChangeSourceRegistry.reject(Bn), Rn?.removeFollowupToo && e.cmdKService2.removeFollowup(t.id);
    },
    ae = () => {
      l(), e.commandService.executeCommand(w0r, t.id);
    };
  tu(() => {
    try {
      e.tooltipService.registerEvent("editor.cmdk.show");
    } catch {}
    l();
  });
  const de = Rn => {
    e.cmdKStateService.updatePromptBar(t.id, "generating", Rn);
  };
  jn(() => {
    H(), setTimeout(() => {
      H();
    }, 10);
  });
  const [ue, pe] = Yt(!1),
    me = () => {
      const Rn = f()?.currentRange;
      if (Rn !== void 0) return new _u(Rn.startLineNumber, 1, Rn.endLineNumberExclusive, 1);
    },
    fe = Rn => Rn === void 0 ? [] : eXf(e.markerService, U(), Rn);
  let be;
  const ge = Tre(t.id, "originalRequest"),
    _e = vt(() => ge() || j()),
    Ee = jrn(t.id, "selections"),
    ye = () => T().length === 0 && (Ee()?.length ?? 0) === 0,
    [Te, Ce] = Yt(void 0),
    De = xC(e.aiService.inprogressAIGenerations),
    Re = vt(() => De().find(Rn => Rn.generationUUID === Te())),
    [Me, Fe] = Yt(void 0);
  function we() {
    kn(!0), setTimeout(() => kn(!1), 350);
  }
  const $e = Tre(t.id, "fixingErrorCounter"),
    Le = Tre(t.id, "preloadedRequest"),
    qe = jrn(t.id, "selectedLinks"),
    Ue = jrn(t.id, "images"),
    Pe = jrn(t.id, "selectedDocs"),
    Oe = jrn(t.id, "selectedCommits"),
    Je = Tre(t.id, "cellId"),
    it = async ({
      fixSubmit: Rn,
      fastMode: Bn,
      chatMode: Hi
    }) => {
      const vi = Date.now();
      if (r()) return;
      e.tooltipService.registerEvent("editor.cmdk.submit");
      const nr = ect;
      try {
        e.analyticsService.trackEvent("editor.cmdk.submit", {
          chatMode: Hi ?? !1,
          promptLengthChars: T().length,
          promptBarID: t.id,
          model: nr ?? null
        });
      } catch {}
      const $i = !0;
      if (be?.dispose(), ye()) return;
      let mi = Hi;
      if (!Hi) {
        const Jr = M();
        if (Jr === "send_to_chat") {
          e.commandService.executeCommand(fEn, t.id);
          return;
        } else Jr === "quick_question" && (mi = !0);
      }
      const _r = me(),
        rs = fe(_r),
        As = _r === void 0 ? "" : e.modelService.getModel(U())?.getValueInRange(_r);
      try {
        if (e.cmdKStateService.updatePromptBar(t.id, "preventFollowupFromBeingAdded", !0), oe(), r()) return;
        if (Rn !== !0) jt(void 0);else {
          const Jr = ($e() ?? 0) + 1;
          jt(`Attempting fix (${Jr}/${f4o})...`);
        }
      } finally {
        e.cmdKStateService.updatePromptBar(t.id, "preventFollowupFromBeingAdded", !1);
      }
      de(!0), pe(!1);
      const Wr = !1,
        {
          abortController: Ji,
          generationUUID: gs,
          promise: zs
        } = e.cmdKService2.submitEditWithSelection({
          options: {
            fastMode: Bn,
            chatMode: mi ?? !1,
            useContextSession: $i,
            preloadedRequest: Le(),
            originalRequest: ge()?.current,
            contextSessionUuid: O(),
            queryHistory: j()?.current,
            fileUri: U(),
            diffRange: f()?.currentRange,
            rejectCurrentDiff: () => {
              ce({
                removeFollowupToo: !1
              });
            },
            useReranker: Wr
          },
          promptBarId: t.id,
          query: T(),
          selectedLinks: qe() ?? [],
          structuredQuery: k() ?? T(),
          lineRange: u() ?? {
            startLineNumber: 1,
            endLineNumberExclusive: 1
          },
          images: Ue() ?? [],
          codeBlocks: Ee() ?? [],
          docs: Pe() ?? [],
          startTime: vi,
          focusEditor: () => {
            l();
          },
          doneCallback: async () => {
            try {
              be?.dispose(), w(""), I(""), P(!0);
              const Jr = a();
              if (Jr) {
                const Or = d().find(go => go.id === Jr);
                (!Or || !Or.changes || Or.changes.length === 0) && we();
              }
              const mo = Date.now();
              let ml = !1;
              const Pa = () => {
                if (ml === !0) return;
                const Or = $e() ?? 0;
                Rn === !0 && Or + 1 < f4o && (e.cmdKStateService.updatePromptBar(t.id, "fixingErrorCounter", Or + 1), ml = !0, it({
                  fixSubmit: !0
                }));
              };
              be = e.markerService.onMarkerChanged(() => {
                fe(me()).length > 0 && (pe(!0), Rn === !0 && jt("Not fully fixed"), Date.now() - mo < 1e3 && Pa());
              }), Rn === !0 && setTimeout(() => {
                fe(me()).length > 0 ? (Pa(), jt("Not fully fixed")) : ml === !1 && jt("Fixed");
              }, 1e3);
            } finally {
              de(!1);
            }
          },
          cancelGenerationWithNoChangesCallback: () => {
            de(!1), l();
          },
          rejectCallback: () => {
            _e() || oe();
          },
          spoofedSelection: Rn === !0 || _e() ? As : void 0,
          spoofedDiagnostics: Rn === !0 || _e() ? rs : void 0,
          spoofedCellId: Je(),
          rerun: () => {
            it({
              fixSubmit: !1
            });
          }
        });
      Ce(gs), Fe(Ji), await zs;
    },
    rt = Rn => {
      e.commandService.executeCommand(w0r, t.id, Rn);
    },
    Ke = vt(() => ["ctx-definitions", "ctx-chat-history", "ctx-code", "ctx-files", "code", "docs"]),
    nt = vt(() => {
      const Rn = {
          "ctx-definitions": !1,
          "ctx-chat-history": !1,
          "ctx-code": !1,
          "ctx-files": !1,
          code: !1,
          docs: !1
        },
        Bn = O();
      if (Bn === void 0) return Rn;
      const Hi = e.aiContextSessionService.getReactiveReadonlyContextSession(Bn);
      if (!Hi) return Rn;
      let vi = !1,
        nr = !1,
        $i = !1,
        mi = !1;
      for (const _r of Hi.intents) _r.intent.type === rO.USER_ADDED && (_r.intent.intent.case === "cmdKDefinitions" ? vi = !0 : _r.intent.intent.case === "chatHistory" ? nr = !0 : _r.intent.intent.case === "codeSelection" ? $i = !0 : _r.intent.intent.case === "file" && (mi = !0));
      return {
        "ctx-chat-history": nr,
        "ctx-definitions": vi,
        "ctx-code": $i,
        "ctx-files": mi,
        code: !!(Ee()?.length ?? 0),
        docs: !!(Pe()?.length ?? 0)
      };
    }),
    ze = vt(() => Ke().filter(Rn => nt()[Rn])),
    [ct, ht] = Yt(null),
    [xe, lt] = Yt(null),
    He = Rn => {
      if (!ct() || xe() || _() || xn()) return;
      const Bn = Rn.ctrlKey || Rn.metaKey;
      if (i3t(Rn, "Escape")) {
        Rn.stopImmediatePropagation(), Rn.preventDefault(), ht(null), lt(null), l();
        return;
      }
      if (i3t(Rn, "ArrowDown")) {
        Rn.stopImmediatePropagation(), Rn.preventDefault(), tt()();
        return;
      }
      if (i3t(Rn, "ArrowUp")) {
        Rn.stopImmediatePropagation(), Rn.preventDefault(), Ne()();
        return;
      }
      Rn.key, Rn.key;
    },
    Ne = vt(() => {
      const Rn = t.lexicalEditor(),
        Bn = ze(),
        Hi = ct();
      return () => {
        if (xn() || xe()) return !1;
        const vi = Rn?.getRootElement(),
          nr = Rn ? Yvs(Rn) : !1;
        if (!Bn.length) return !1;
        if (Hi) {
          const $i = Bn.indexOf(Hi);
          if ($i === -1) return !1;
          const mi = $i - 1;
          if (mi < 0) return !0;
          ht(Bn[mi]);
        } else {
          if (!_() || !vi) return !1;
          if (!nr) return !0;
          ht(Bn[Bn.length - 1]), Rn?.blur();
        }
        return !0;
      };
    }),
    tt = vt(() => () => {
      if (xn() || xe()) return !1;
      const Rn = ze();
      if (!Rn.length) return !1;
      const Bn = ct();
      if (!Bn) return !1;
      const Hi = Rn.indexOf(Bn);
      if (Hi === -1) return !1;
      const vi = Hi + 1;
      return vi >= Rn.length ? (Pn()(), !1) : (ht(Rn[vi]), !0);
    }),
    ot = Rn => Rn.altKey,
    gt = Rn => {
      const Bn = n(),
        Hi = Bn?.getModel(),
        vi = e.cmdKStateService.getPromptBar(t.id);
      if (vi && Bn && Hi && !vi.diffId) {
        const nr = e.inlineDiffService.getPromptBarCurrentRange(vi, Hi);
        return nr && (Hi.changeDecorations($i => {
          const mi = Hi.getLineCount(),
            _r = Math.max(1, nr.startLineNumber),
            As = (Wr => Math.min(mi, Math.max(_r, Wr)))(nr.endLineNumberExclusive + Rn - 1);
          return $i.changeDecoration(vi.currentRangeDecorationId, {
            endColumn: Hi.getLineMaxColumn(As),
            endLineNumber: As,
            startColumn: Hi.getLineMinColumn(nr.startLineNumber),
            startLineNumber: nr.startLineNumber
          }), !0;
        }), e.commandService.executeCommand(k0r, n)), !0;
      }
      return !1;
    },
    pt = Rn => r() ? (oe(), Rn && typeof Rn.stopPropagation == "function" && Rn.stopPropagation(), !0) : a() && f() && f().changes.length > 0 ? _e() && T().length > 0 ? !1 : (ce({
      removeFollowupToo: !0
    }), Rn && typeof Rn.stopPropagation == "function" && Rn.stopPropagation(), !0) : !1,
    mt = Z4(fEn, {
      useDefaultKeybindingEvenIfNotActive: !0
    }),
    bt = vt(() => Bpb(mt()));
  jn(() => {
    const Rn = bt(),
      Bn = M();
    !Rn.some(vi => vi.id === Bn) && Rn.length > 0 && N(Rn[0].id);
  });
  const It = [{
    command: Xja,
    callback: Rn => {
      const Bn = M(),
        Hi = bt(),
        nr = (Hi.findIndex(mi => mi.id === Bn) + 1) % Hi.length,
        $i = Hi[nr].id;
      return N($i), Rn.preventDefault(), Rn.stopPropagation(), !0;
    }
  }, {
    command: RCt,
    callback: Rn => a() && r() !== !0 && f() && f().changes.length > 0 ? (le(), n()?.focus(), !0) : ye() ? !1 : (Rn.stopPropagation(), !0)
  }, {
    command: mqe,
    callback: Rn => !ye() || Rn.metaKey ? !1 : Rn.altKey && M() !== "quick_question" ? (N("quick_question"), Rn.stopPropagation(), Rn.preventDefault(), !0) : !Rn.altKey && M() !== "edit_selection" ? (N("edit_selection"), Rn.stopPropagation(), Rn.preventDefault(), !0) : !1
  }, {
    command: Qja,
    callback: Rn => pt(Rn)
  }, {
    command: ECt,
    callback: Rn => pt(Rn)
  }, {
    command: Aot,
    callback: Rn => Upb(e.editorService) && !r() && f() ? (jpb(e.editorService), Rn.stopPropagation(), !0) : !1
  }, {
    command: Zja,
    callback: () => (Mi(!1), !0)
  }, {
    command: Iot,
    callback: Rn => ot(Rn) && gt(Rn.shiftKey ? -3 : -1) ? (Rn.preventDefault(), !0) : Ne()()
  }, {
    command: xot,
    callback: Rn => ot(Rn) && gt(Rn.shiftKey ? 3 : 1) ? (Rn.preventDefault(), !0) : tt()()
  }];
  jn(() => {
    ze().length === 0 && ct() !== null && ht(null);
  });
  const [Et, Tt] = Yt(0),
    [Gt, jt] = Yt(void 0),
    Ft = Tre(t.id, "indentColumn"),
    Wt = () => {
      const Rn = n();
      if (Rn === void 0) return;
      const Bn = u();
      if (Bn === void 0) return;
      const Hi = Rn.getVisibleRanges();
      let vi = !1;
      for (const nr of Hi) if (Bn.startLineNumber >= nr.startLineNumber && Bn.startLineNumber <= nr.endLineNumber) {
        vi = !0;
        break;
      }
      if (vi) return Rn.getOffsetForColumn(Bn.startLineNumber, Ft() ?? 1);
    },
    nn = () => {
      const Rn = n();
      if (Rn === void 0) return 0;
      const Bn = Rn.getLayoutInfo();
      return Bn.minimap.renderMinimap === 0 || Bn.minimap.minimapWidth > 0 && Bn.minimap.minimapLeft === 0, Bn.verticalScrollbarWidth;
    },
    [tn, gn] = Yt(0),
    Tn = vt(() => (tn(), Wt())),
    [In, en] = Yt(Tn() ?? 0),
    [wn, fn] = Yt(nn());
  jn(() => {
    const Rn = In();
    e.cmdKStateService.updatePromptBar(t.id, "anchoredLeftOffset", Rn);
  }), tu(() => {
    const Rn = n();
    if (Rn) {
      const Bn = sn.defer(Rn.onDidScrollChange)(() => {
          gn(tn() + 1);
          const nr = Tn();
          nr !== void 0 && en(nr);
        }),
        Hi = sn.defer(Rn.onDidChangeModelDecorations)(() => {
          gn(tn() + 1);
          const nr = Tn();
          nr !== void 0 && en(nr);
        }),
        vi = sn.defer(Rn.onDidLayoutChange)(() => {
          fn(nn());
        });
      Zn(() => {
        Bn.dispose(), Hi.dispose(), vi.dispose();
      });
    }
  });
  const [xn, di] = Yt(!1),
    Vn = Tre(t.id, "forceRerenderInputBox"),
    Ti = Tre(t.id, "chatResponse"),
    hi = jrn(t.id, "delegate"),
    Ai = Ie(Bt, {
      get when() {
        return Vn();
      },
      keyed: !0,
      children: Rn => Ie(cRl, p1(ait, {
        get composerDataHandle() {
          return e.composerDataService.selectedComposerHandle;
        },
        readonly: !1,
        supportsGit: !1,
        supportsLink: !0,
        get shouldAutoParseLink() {
          return e.reactiveStorageService.applicationUserPersistentStorage.shouldAutoParseCmdKLinks;
        },
        useArrowsForHistory: !0,
        source: "editor.cmdk",
        onMentionsMenuOpen: () => di(!0),
        onMentionsMenuClose: () => di(!1),
        get placeholder() {
          return Kr(() => !!(_e() || Ti()))() ? "Add a follow-up" : YbE[M()];
        },
        insertLink: K,
        removeLink: G,
        get linksSelections() {
          return qe() ?? [];
        },
        get delegate() {
          return hi();
        },
        get inputBoxDelegate() {
          return s();
        },
        insertSelection: W,
        get selections() {
          return Ee() ?? [];
        },
        editorConfig: () => g,
        removeSelection: z,
        addImage: re,
        removeImage: se,
        insertFileSelection: Y,
        fileSelections: [],
        removeFileSelection: Q,
        insertDocs: te,
        get selectedDocs() {
          return Pe() ?? [];
        },
        removeDocs: ie,
        insertCommit: X,
        removeCommit: ee,
        get commits() {
          return Oe() ?? [];
        },
        get extraPlugins() {
          return [Ie(uRl, {
            get text() {
              return T();
            },
            get richText() {
              return k() ?? "";
            },
            get force() {
              return A();
            },
            setForce: P
          })];
        },
        get setEditor() {
          return t.setEditor;
        },
        setText: Bn => {
          I(Bn), e.aiService.setLastDraftMessage(Bn), e.fastContextService.computeEmbeddingsChunks(t.id, Bn);
        },
        setRichText: Bn => {
          w(Bn), e.cmdKStateService.updateDataInitText(t.id, Bn);
        },
        onEscape: () => {
          e.reactiveStorageService.applicationUserPersistentStorage.cmdKEscapeFocusesEditorOnDiff ? r() || a() ? e.editorService.activeEditorPane?.focus() : rt(!1) : rt(!0);
        },
        onSubmit: Bn => {
          it({
            fixSubmit: !1,
            fastMode: !1,
            chatMode: Bn.altKey
          });
        },
        setIsFocused: Bn => {
          b(Bn);
        },
        externalHistoryBundle: {
          runExternalUndo: () => {
            const Bn = e.cmdKStateService.getPromptBar(t.id);
            Bn !== void 0 && e.undoRedoService.undo(Bn.uri);
          },
          runExternalRedo: () => {
            const Bn = e.cmdKStateService.getPromptBar(t.id);
            Bn !== void 0 && e.undoRedoService.redo(Bn.uri);
          },
          addToExternalUndoStack: Bn => {
            const Hi = e.cmdKStateService.getPromptBar(t.id);
            Hi !== void 0 && e.undoRedoService.pushElement(new bat("Lexical Operation", "lexical-op", Hi.uri, () => {
              e.commandService.executeCommand(a4o, {
                historyState: Bn.historyState,
                promptBarId: t.id
              });
            }, () => {
              e.commandService.executeCommand(l4o, {
                historyState: Bn.historyState,
                promptBarId: t.id
              });
            }));
          }
        },
        extraCommandListeners: It,
        get contextSessionUuid() {
          return O();
        },
        setContentHeight: Tt
      }))
    }),
    [Ci, un] = Yt(0),
    [Ln, Jn] = Yt(0);
  jn(Rn => (Rn !== Ln() && H(), Ln()));
  const [Pi, Mi] = Yt(!1),
    $n = () => Mi(!Pi());
  let Nn, Gn;
  tu(() => {
    const Rn = new ResizeObserver(Bn => {
      for (const Hi of Bn) {
        const {
          width: vi,
          height: nr
        } = Hi.contentRect;
        un(vi), Jn(nr);
      }
    });
    Nn && Rn.observe(Nn), Zn(() => {
      Rn.disconnect();
    });
  }), jn(() => {
    Gn && t.delegate.registerBigContainer(Gn);
  });
  const Ei = dRl(e.themeService);
  jn(() => {
    Promise.all((Pe()?.filter(Rn => Rn) ?? []).map(Rn => Ifh(e.aiService, e.reactiveStorageService, Rn).then(Bn => Bn ? NIl(Bn, e) : null)));
  });
  const Pn = vt(() => () => {
    lt(null), l(() => {
      setTimeout(() => {
        const Rn = s()?.getRef();
        if (Rn) {
          const Bn = e.window.document.createRange();
          Bn.setStart(Rn, 0), Bn.setEnd(Rn, 0), e.window.getSelection()?.removeAllRanges(), e.window.getSelection()?.addRange(Bn);
        }
      }, 1);
    }), ht(null);
  });
  let An;
  jn(() => {
    ct() && An?.focus();
  }), jn(() => {
    const Rn = In();
    e.cmdKStateService.updatePromptBar(t.id, "anchoredLeftOffset", Rn);
  });
  const [zn, kn] = Yt(!1),
    Di = vt(() => `prompt-bar-dropdown-${t.id}`),
    on = vt(() => `prompt-bar-model-dropdown-${t.id}`),
    Xt = Tre(t.id, "statusUpdate"),
    vn = Tre(t.id, "errorDetails");
  jn(() => {
    const Rn = e.cmdKService2.onDidTriggerModelToggle(() => {
      const Bn = e.window.document.getElementById(on());
      Bn && Bn.click();
    });
    Zn(() => Rn.dispose());
  });
  const Hn = Tre(t.id, "previousStructuredTextsNewestFirst");
  return (() => {
    var Rn = v1E(),
      Bn = Rn.firstChild,
      Hi = Bn.firstChild,
      vi = Hi.nextSibling,
      nr = vi.firstChild,
      $i = nr.nextSibling,
      mi = $i.firstChild,
      _r = mi.firstChild,
      rs = _r.firstChild,
      As = rs.nextSibling,
      Wr = mi.nextSibling;
    Rn.style.setProperty("display", "flex"), Rn.style.setProperty("flex-direction", "column"), Rn.style.setProperty("gap", "4px"), Bn.addEventListener("blur", () => {
      b(!1);
    }), Bn.addEventListener("focus", () => {
      b(!0);
    }), Bn.addEventListener("keydown", Jr => {
      const mo = n()?.getModel()?.uri;
      mo && (mo.scheme === "vscode-notebook-cell" || mo.scheme === "ipynb" || mo.path.toLowerCase().endsWith(".ipynb")) && (Jr.keyCode === 9 && Jr.ctrlKey || Jr.keyCode === 17 && vr || Jr.metaKey && Jr.keyCode === 220 || Jr.metaKey && Jr.keyCode === 222 || Jr.metaKey && Jr.keyCode === 75 || Jr.stopPropagation());
    });
    var Ji = Gn;
    typeof Ji == "function" ? td(Ji, Bn) : Gn = Bn, Bn.style.setProperty("padding-top", "6px"), Bn.style.setProperty("box-sizing", "border-box"), Bn.style.setProperty("outline", "none"), Bn.style.setProperty("flex-direction", "row"), Bn.style.setProperty("display", "flex"), Bn.style.setProperty("z-index", "100"), Bn.style.setProperty("width", "100%"), je(Bn, Ie(Bt, {
      get when() {
        return Pi();
      },
      get children() {
        return Ie(JbE, {
          get contextSessionUuid() {
            return O();
          },
          get contentHeight() {
            return Et();
          },
          get leftOffset() {
            return In();
          },
          get containerHeight() {
            return Ln();
          }
        });
      }
    }), Hi);
    var gs = Nn;
    typeof gs == "function" ? td(gs, vi) : Nn = vi, vi.style.setProperty("z-index", "1000001"), vi.style.setProperty("position", "relative"), vi.style.setProperty("max-width", "500px"), vi.style.setProperty("width", "500px"), vi.style.setProperty("min-width", "450px"), vi.style.setProperty("margin-left", "2px"), vi.style.setProperty("font-size", "12px"), vi.style.setProperty("line-height", "1.5em"), vi.style.setProperty("background-color", "var(--vscode-editor-background)"), vi.style.setProperty("color", "var(--vscode-foreground)"), vi.style.setProperty("border-radius", "6px"), vi.style.setProperty("box-sizing", "border-box"), vi.style.setProperty("overflow-y", "auto"), vi.style.setProperty("overflow-x", "hidden"), vi.style.setProperty("box-shadow", "0 4px 8px var(--vscode-inlineChat-shadow)"), je(vi, Ie(Bt, {
      get when() {
        return Kr(() => Gt() !== void 0)() && Gt()?.trim() !== "";
      },
      get children() {
        var Jr = r3t();
        return Jr.style.setProperty("padding", "0px 4px 2px 0.5rem"), Jr.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), Jr.style.setProperty("text-transform", "uppercase"), Jr.style.setProperty("font-size", "10px"), je(Jr, Gt), Jr;
      }
    }), nr), nr.addEventListener("keydown", He), nr.addEventListener("blur", () => {
      ht(null), lt(null);
    });
    var zs = An;
    return typeof zs == "function" ? td(zs, nr) : An = nr, nr.style.setProperty("display", "flex"), nr.style.setProperty("flex-direction", "column"), nr.style.setProperty("margin-top", "0.5rem"), nr.style.setProperty("margin-bottom", "0.25rem"), nr.style.setProperty("gap", "0.25rem"), je(nr, Ie(Bt, {
      get when() {
        return Kr(() => (Ue()?.length ?? 0) > 0)() && Ue();
      },
      children: Jr => Ie(Nu, {
        get each() {
          return Jr();
        },
        children: mo => Ie(LJf, {
          image: mo,
          removeImage: () => se(),
          get style() {
            return {
              border: "1px solid " + Ei(),
              "border-radius": "4px",
              margin: "0px 0.5rem",
              "margin-bottom": "0"
            };
          }
        })
      })
    }), null), je(nr, Ie(Bt, {
      get when() {
        return O();
      },
      get fallback() {
        return (() => {
          var Jr = r3t();
          return Jr.style.setProperty("height", "4px"), Jr;
        })();
      },
      children: Jr => Ie(c1E, {
        style: {
          padding: "0px 0.5rem 2px 0.5rem"
        },
        get contextSessionUuid() {
          return Jr();
        },
        get focusedSection() {
          return ct();
        },
        get runningSection() {
          return xe();
        },
        setRunningSection: lt,
        stopFocusedSection: Pn,
        containerRef: Nn
      })
    }), null), je(nr, Ie(Bt, {
      get when() {
        return Kr(() => !!Ee())() && (Ee()?.length ?? 0) > 0;
      },
      get children() {
        return Ie(Y8n, {
          class: "prompt-bar-selection-container",
          get each() {
            return Ee()?.filter(Jr => Jr) ?? [];
          },
          get isFocused() {
            return ct() === "code";
          },
          get isRunning() {
            return xe() === "code";
          },
          startRunning: () => lt("code"),
          stopRunning: () => lt(null),
          get stopFocused() {
            return Pn();
          },
          containerRef: Nn,
          get show() {
            return (Ee()?.filter(Jr => Jr).length ?? 0) > 0;
          },
          type: "code",
          renderItemBorders: !0,
          collapseOthersOnAdd: !0,
          boxPropsFunc: (Jr, mo) => KbE(Jr, mo, e, z, {
            alwaysShowToolbar: !0
          }),
          title: "Code selections",
          children: Jr => Ie(CIl, {
            selection: Jr,
            style: {
              background: "var(--vscode-editor-background)"
            }
          })
        });
      }
    }), null), je(nr, Ie(Bt, {
      get when() {
        return (Pe()?.length ?? 0) > 0;
      },
      get children() {
        return Ie(Y8n, {
          class: "prompt-bar-selection-container",
          get isFocused() {
            return ct() === "docs";
          },
          get isRunning() {
            return xe() === "docs";
          },
          startRunning: () => lt("docs"),
          stopRunning: () => lt(null),
          get stopFocused() {
            return Pn();
          },
          get show() {
            return (Pe() ?? []).length > 0;
          },
          containerRef: Nn,
          get each() {
            return Pe()?.filter(Jr => Jr) ?? [];
          },
          title: "Docs",
          type: "doc",
          renderItemBorders: !0,
          collapseOthersOnAdd: !0,
          boxPropsFunc: Jr => {
            const mo = e.reactiveStorageService.applicationUserPersistentStorage.personalDocs.find(ml => ml.identifier === Jr.docId);
            return {
              title: Jr.name,
              subTitle: mo && (mo.lastUploadedAt || mo.createdAt) ? `Indexed ${qyE(mo?.lastUploadedAt || mo?.createdAt || "")}` : void 0,
              icon: ni.asClassName(yt.book),
              onTitleClick() {
                e.commandService.executeCommand(hP, "indexing");
              },
              alwaysShowToolbar: !0,
              onRemove() {
                Jr.uuid && ie(Jr.uuid);
              }
            };
          },
          children: Jr => {
            if (Jr != null) return (() => {
              var mo = r3t();
              return mo.style.setProperty("position", "relative"), je(mo, Ie(PJf, {
                selection: Jr
              })), mo;
            })();
          }
        });
      }
    }), null), je(vi, Ie(Bt, {
      get when() {
        return _e();
      },
      children: Jr => (() => {
        var mo = _1E(),
          ml = mo.firstChild,
          Pa = ml.firstChild,
          Or = Pa.firstChild,
          go = Or.firstChild,
          $s = Pa.nextSibling,
          ha = ml.nextSibling;
        return mo.style.setProperty("display", "flex"), mo.style.setProperty("flex-direction", "column"), ml.style.setProperty("display", "flex"), Pa.style.setProperty("opacity", "0.5"), Pa.style.setProperty("flex", "1"), Or.style.setProperty("display", "flex"), Or.style.setProperty("align-items", "center"), Or.style.setProperty("justify-content", "space-between"), Or.style.setProperty("padding", "0px 4px 0px 8px"), go.addEventListener("click", Jo => {
          c(), Jo.stopPropagation();
        }), go.style.setProperty("max-width", "290px"), go.style.setProperty("white-space", "nowrap"), go.style.setProperty("word-wrap", "break-word"), go.style.setProperty("flex", "1"), go.style.setProperty("overflow", "hidden"), go.style.setProperty("text-overflow", "ellipsis"), je(go, () => mEl({
          req: ge() !== void 0 ? {
            case: "originalRequest",
            req: ge().current
          } : {
            case: "cmdKQueryHistory",
            queryHistory: j().current
          },
          previousStructuredTextsNewestFirst: Hn() ?? []
        })), je(Or, Ie(Bt, {
          get when() {
            return Kr(() => !!f())() && f().changes.length > 0;
          },
          get children() {
            var Jo = r3t();
            return Jo.style.setProperty("display", "flex"), Jo.style.setProperty("align-self", "center"), Jo.style.setProperty("align-items", "center"), Jo.style.setProperty("margin-left", "8px"), Jo.style.setProperty("gap", "4px"), je(Jo, () => {
              const Ol = as();
              return [Ie(WyE, {
                get id() {
                  return t.id;
                },
                rejectCurrentDiff: () => ce({
                  removeFollowupToo: !0
                }),
                vsContext: Ol
              }), Ie(HyE, {
                get id() {
                  return t.id;
                },
                acceptCurrentDiff: le,
                vsContext: Ol
              })];
            }), Jo;
          }
        }), null), $s.style.setProperty("margin-right", "4px"), je($s, Ie(Jpb, {
          onClick: () => rt(!0)
        })), ha.style.setProperty("height", "0.5px"), ha.style.setProperty("width", "calc(100% + 8px)"), ha.style.setProperty("margin-left", "-4px"), ha.style.setProperty("margin-right", "-4px"), ha.style.setProperty("margin-bottom", "0.5rem"), ha.style.setProperty("margin-top", "0.3rem"), Wn(Jo => (Jo = _() ? "var(--vscode-commandCenter-activeBorder)" : "var(--vscode-commandCenter-inactiveBorder)") != null ? ha.style.setProperty("background-color", Jo) : ha.style.removeProperty("background-color")), mo;
      })()
    }), $i), je(vi, Ie(Bt, {
      get when() {
        return Kr(() => !r())() && Ti();
      },
      children: Jr => [(() => {
        var mo = b1E(),
          ml = mo.firstChild;
        return je(mo, Ie(Bt, {
          get when() {
            return $();
          },
          children: Pa => (() => {
            var Or = r3t();
            return Or.style.setProperty("padding", "0.5rem 0.5rem"), Or.style.setProperty("padding-top", "0rem"), Or.style.setProperty("white-space", "pre-wrap"), Or.style.setProperty("word-wrap", "break-word"), Or.style.setProperty("font-style", "italic"), Or.style.setProperty("color", "var(--vscode-editor-foreground)"), je(Or, () => Pa().current.userMessage), Or;
          })()
        }), ml), ml.style.setProperty("padding", "0 0.5rem"), ml.style.setProperty("white-space", "normal"), je(ml, Ie(imb, {
          get rawText() {
            return Jr();
          },
          get finished() {
            return !r();
          }
        })), Wn(Pa => {
          var Or = {
              ...(T().length > 0 ? {
                opacity: "0.5"
              } : {})
            },
            go = _e() ? "0rem" : "0.5rem";
          return Pa.e = Ka(mo, Or, Pa.e), go !== Pa.t && ((Pa.t = go) != null ? ml.style.setProperty("padding-bottom", go) : ml.style.removeProperty("padding-bottom")), Pa;
        }, {
          e: void 0,
          t: void 0
        }), mo;
      })(), (() => {
        var mo = r3t();
        return mo.style.setProperty("background-color", "var(--vscode-input-foreground)"), mo.style.setProperty("height", "0.5px"), mo.style.setProperty("width", "calc(100% + 8px)"), mo.style.setProperty("margin-left", "-4px"), mo.style.setProperty("margin-right", "-4px"), mo.style.setProperty("opacity", "0.3"), mo.style.setProperty("margin-bottom", "0.5rem"), mo.style.setProperty("margin-top", "0.3rem"), mo;
      })()]
    }), $i), $i.style.setProperty("display", "flex"), $i.style.setProperty("flex-direction", "column"), mi.style.setProperty("flex-grow", "1"), _r.style.setProperty("display", "flex"), _r.style.setProperty("align-items", "center"), _r.style.setProperty("width", "100%"), rs.style.setProperty("flex", "1"), je(rs, Ai), As.style.setProperty("margin-right", "4px"), As.style.setProperty("align-self", "start"), je(As, Ie(Bt, {
      get when() {
        return !_e();
      },
      get children() {
        return Ie(Jpb, {
          onClick: () => rt(!0)
        });
      }
    })), je($i, Ie(Bt, {
      get when() {
        return Kr(() => !!r())() && Ti();
      },
      children: Jr => (() => {
        var mo = r3t();
        return mo.style.setProperty("padding", "0 0.5rem"), mo.style.setProperty("padding-top", "0.5rem"), mo.style.setProperty("white-space", "normal"), je(mo, Ie(imb, {
          get rawText() {
            return Jr();
          },
          get finished() {
            return !r();
          }
        })), mo;
      })()
    }), Wr), Wr.style.setProperty("flex-shrink", "0"), Wr.style.setProperty("padding-top", "2px"), je(Wr, Ie($yE, {
      get id() {
        return t.id;
      },
      get generating() {
        return r() ?? !1;
      },
      onModelToggleClose: () => {
        l();
      },
      onOverwriteModelSelect: void 0,
      fastModeEnabled: !1,
      get statusUpdateMessages() {
        return Xt() ?? [];
      },
      onSubmit: it,
      onFixErrors: () => {
        e.cmdKStateService.updatePromptBar(t.id, "fixingErrorCounter", 0), it({
          fixSubmit: !0
        });
      },
      rejectCurrentDiff: () => ce({
        removeFollowupToo: !0
      }),
      removePromptBar: ae,
      acceptCurrentDiff: le,
      cancelCurrentDiff: oe,
      get isEdit() {
        return p();
      },
      get plainText() {
        return T();
      },
      get containerWidth() {
        return Ci();
      },
      get isFocused() {
        return _();
      },
      readonly: !1,
      get areErrorsVisible() {
        return ue();
      },
      get queueGeneration() {
        return Re();
      },
      toggleContextSummaryVisible: $n,
      buttonHint: `${vr ? "\u2318\u2325/" : "Ctrl+Alt+/"} open menu`,
      get selectedDropdownOption() {
        return M();
      },
      setSelectedDropdownOption: N,
      get uniqueDropdownId() {
        return Di();
      },
      get uniqueModelDropdownId() {
        return on();
      }
    })), je(vi, Ie(Bt, {
      get when() {
        return vn();
      },
      children: Jr => (() => {
        var mo = r3t();
        return mo.style.setProperty("padding-bottom", "16px"), je(mo, Ie(Cct, {
          get generationUUID() {
            return Jr().generationUUID;
          },
          get error() {
            return Jr().error;
          },
          get message() {
            return Jr().message;
          },
          get rerun() {
            return Jr().rerun;
          }
        })), mo;
      })()
    }), null), Wn(Jr => {
      var mo = `${In()}px`,
        ml = !!zn(),
        Pa = _e() ? "4px 4px 0px 4px" : "8px 4px 0px 4px",
        Or = `${2 + wn()}px`,
        go = "1px solid " + (_() ? "var(--vscode-commandCenter-activeBorder)" : "var(--vscode-commandCenter-inactiveBorder)");
      return mo !== Jr.e && ((Jr.e = mo) != null ? Hi.style.setProperty("width", mo) : Hi.style.removeProperty("width")), ml !== Jr.t && vi.classList.toggle("shake", Jr.t = ml), Pa !== Jr.a && ((Jr.a = Pa) != null ? vi.style.setProperty("padding", Pa) : vi.style.removeProperty("padding")), Or !== Jr.o && ((Jr.o = Or) != null ? vi.style.setProperty("margin-right", Or) : vi.style.removeProperty("margin-right")), go !== Jr.i && ((Jr.i = go) != null ? vi.style.setProperty("border", go) : vi.style.removeProperty("border")), Jr;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), Rn;
  })();
}