function Z3b(e) {
  const t = xr(),
    [n, i] = $t(),
    r = Bz(e.id, "generating"),
    s = KIt(e.id, "inputBoxDelegate"),
    o = Bz(e.id, "editorId"),
    a = Bz(e.id, "diffId");
  sn(() => {
    const $n = o();
    i($n ? t.codeEditorService.listCodeEditors().find(vi => vi.getId() === $n) : void 0);
  });
  const c = $n => {
      s()?.focus($n);
    },
    l = () => {
      c();
    },
    u = () => {
      const $n = t.cmdKStateService.getPromptBar(e.id);
      if ($n === void 0) return;
      const vi = h();
      return t.inlineDiffService.getPromptBarCurrentRange($n, n()?.getModel());
    },
    [h, p] = $t([]);
  il(() => {
    p([...t.diffChangeSourceRegistry.getDescriptors()]);
    const $n = t.diffChangeSourceRegistry.onDidChange(() => {
      p([...t.diffChangeSourceRegistry.getDescriptors()]);
    });
    Rn(() => $n.dispose());
  });
  const g = () => {
      const $n = u();
      return $n ? $n.startLineNumber < $n.endLineNumberExclusive - 1 : !0;
    },
    f = He(() => {
      const $n = h(),
        vi = a();
      return $n.find(no => no.id === vi);
    });
  let v = {
    ...Kfr(),
    namespace: "prompt-input" + e.id,
    onError: $n => {
      console.error($n);
    }
  };
  const [b, y] = $t(!1);
  sn(() => {
    b() ? (st(null), St(null), e.onFocusChange(!0)) : e.onFocusChange(!1);
  });
  const E = t.cmdKStateService.getPromptBar(e.id)?.data.initText || "",
    [x, A] = $t(E),
    [M, D] = $t(E),
    [L, O] = $t(!1),
    [F, H] = $t("edit_selection"),
    B = Bz(e.id, "contextSessionUuid"),
    G = Bz(e.id, "uri"),
    j = Bz(e.id, "queryHistory"),
    q = Bz(e.id, "inlineChatHistory");
  sn(() => {
    const no = f()?.currentRange ?? u();
    no !== void 0 && t.aiContextSessionService.updateContextSession(B(), {
      input: {
        case: "cmd-k",
        fileUri: G(),
        query: M(),
        replaceRange: no,
        queryHistory: j()?.current,
        chatHistory: q()?.current
      },
      removedIntentUuids: [],
      upsertedIntents: [],
      rerankEndpoint: oo => t.cmdKService.rerankCmdK(oo)
    });
  });
  const z = () => {
    t.commandService.executeCommand("editor.action.resizePromptBar");
  };
  Rn(() => {
    if (!e.id) return;
    const $n = t.cmdKStateService.getPromptBar(e.id);
    $n && $n?.data.initText !== x() && t.cmdKStateService.updateDataInitText(e.id, x() ?? "");
  });
  const Y = $n => {
      t.cmdKStateService.appendDataSelection(e.id, $n);
    },
    Z = $n => {
      t.cmdKStateService.removeDataSelection(e.id, $n);
    },
    X = $n => {
      t.cmdKStateService.appendDataLink(e.id, $n);
    },
    K = $n => {
      t.cmdKStateService.removeDataLink(e.id, $n);
    },
    Q = $n => {
      async function vi() {
        const no = await sdl(t.textModelService, $n);
        no && t.cmdKStateService.appendDataSelection(e.id, no);
      }
      vi();
    },
    te = $n => {
      t.cmdKStateService.removeDataSelection(e.id, $n);
    },
    ee = $n => {
      t.cmdKStateService.appendDataCommit(e.id, $n);
    },
    ne = $n => {
      t.cmdKStateService.removeDataCommit(e.id, $n);
    },
    oe = $n => {
      t.cmdKStateService.appendDataDoc(e.id, $n);
    },
    ce = $n => {
      t.cmdKStateService.removeDataDoc(e.id, $n);
    },
    le = $n => {
      t.cmdKStateService.setDataImage(e.id, {
        ...$n,
        uuid: $n.uuid ?? zn()
      });
    },
    ue = () => {
      t.cmdKStateService.setDataImage(e.id, void 0);
    },
    de = () => {
      Qe()?.abort(), lt(void 0), Ce(!1), c();
    },
    pe = () => {
      const $n = a();
      $n && t.diffChangeSourceRegistry.accept($n);
    },
    fe = $n => {
      const vi = a();
      vi && t.diffChangeSourceRegistry.reject(vi), $n?.removeFollowupToo && t.cmdKService2.removeFollowup(e.id);
    },
    me = () => {
      c(), t.commandService.executeCommand(pSi, e.id);
    };
  il(() => {
    try {
      t.tooltipService.registerEvent("editor.cmdk.show");
    } catch {}
    c();
  });
  const Ce = $n => {
    t.cmdKStateService.updatePromptBar(e.id, "generating", $n);
  };
  sn(() => {
    z(), setTimeout(() => {
      z();
    }, 10);
  });
  const [ye, ke] = $t(!1),
    Re = () => {
      const $n = f()?.currentRange;
      if ($n !== void 0) return new Ja($n.startLineNumber, 1, $n.endLineNumberExclusive, 1);
    },
    Ne = $n => $n === void 0 ? [] : enp(t.markerService, G(), $n);
  let Ke;
  const qe = Bz(e.id, "originalRequest"),
    je = He(() => qe() || j()),
    it = KIt(e.id, "selections"),
    Ge = () => M().length === 0 && (it()?.length ?? 0) === 0,
    [Xe, Be] = $t(void 0),
    dt = Bk(t.aiService.inprogressAIGenerations),
    et = He(() => dt().find($n => $n.generationUUID === Xe())),
    [Qe, lt] = $t(void 0);
  function xe() {
    Ss(!0), setTimeout(() => Ss(!1), 350);
  }
  const rt = Bz(e.id, "fixingErrorCounter"),
    Ue = Bz(e.id, "preloadedRequest"),
    mt = KIt(e.id, "selectedLinks"),
    at = KIt(e.id, "images"),
    Je = KIt(e.id, "selectedDocs"),
    ht = KIt(e.id, "selectedCommits"),
    Ot = Bz(e.id, "cellId"),
    Tt = async ({
      fixSubmit: $n,
      fastMode: vi,
      chatMode: no
    }) => {
      const oo = Date.now();
      if (r()) return;
      t.tooltipService.registerEvent("editor.cmdk.submit");
      const jo = Y$e;
      try {
        t.analyticsService.trackEvent("editor.cmdk.submit", {
          chatMode: no ?? !1,
          promptLengthChars: M().length,
          promptBarID: e.id,
          model: jo ?? null
        });
      } catch {}
      const qs = !0;
      if (Ke?.dispose(), Ge()) return;
      let Ba = no;
      if (!no) {
        const ia = F();
        if (ia === "send_to_chat") {
          t.commandService.executeCommand(wWt, e.id);
          return;
        } else ia === "quick_question" && (Ba = !0);
      }
      const Fc = Re(),
        iu = Ne(Fc),
        gh = Fc === void 0 ? "" : t.modelService.getModel(G())?.getValueInRange(Fc);
      try {
        if (t.cmdKStateService.updatePromptBar(e.id, "preventFollowupFromBeingAdded", !0), de(), r()) return;
        if ($n !== !0) Hi(void 0);else {
          const ia = (rt() ?? 0) + 1;
          Hi(`Attempting fix (${ia}/${fis})...`);
        }
      } finally {
        t.cmdKStateService.updatePromptBar(e.id, "preventFollowupFromBeingAdded", !1);
      }
      Ce(!0), ke(!1);
      const Kp = !1,
        {
          abortController: na,
          generationUUID: Zc,
          promise: pl
        } = t.cmdKService2.submitEditWithSelection({
          options: {
            fastMode: vi,
            chatMode: Ba ?? !1,
            useContextSession: qs,
            preloadedRequest: Ue(),
            originalRequest: qe()?.current,
            contextSessionUuid: B(),
            queryHistory: j()?.current,
            fileUri: G(),
            diffRange: f()?.currentRange,
            rejectCurrentDiff: () => {
              fe({
                removeFollowupToo: !1
              });
            },
            useReranker: Kp
          },
          promptBarId: e.id,
          query: M(),
          selectedLinks: mt() ?? [],
          structuredQuery: x() ?? M(),
          lineRange: u() ?? {
            startLineNumber: 1,
            endLineNumberExclusive: 1
          },
          images: at() ?? [],
          codeBlocks: it() ?? [],
          docs: Je() ?? [],
          startTime: oo,
          focusEditor: () => {
            c();
          },
          doneCallback: async () => {
            try {
              Ke?.dispose(), A(""), D(""), O(!0);
              const ia = a();
              if (ia) {
                const Ro = h().find(zl => zl.id === ia);
                (!Ro || !Ro.changes || Ro.changes.length === 0) && xe();
              }
              const Ll = Date.now();
              let om = !1;
              const am = () => {
                if (om === !0) return;
                const Ro = rt() ?? 0;
                $n === !0 && Ro + 1 < fis && (t.cmdKStateService.updatePromptBar(e.id, "fixingErrorCounter", Ro + 1), om = !0, Tt({
                  fixSubmit: !0
                }));
              };
              Ke = t.markerService.onMarkerChanged(() => {
                Ne(Re()).length > 0 && (ke(!0), $n === !0 && Hi("Not fully fixed"), Date.now() - Ll < 1e3 && am());
              }), $n === !0 && setTimeout(() => {
                Ne(Re()).length > 0 ? (am(), Hi("Not fully fixed")) : om === !1 && Hi("Fixed");
              }, 1e3);
            } finally {
              Ce(!1);
            }
          },
          cancelGenerationWithNoChangesCallback: () => {
            Ce(!1), c();
          },
          rejectCallback: () => {
            je() || de();
          },
          spoofedSelection: $n === !0 || je() ? gh : void 0,
          spoofedDiagnostics: $n === !0 || je() ? iu : void 0,
          spoofedCellId: Ot(),
          rerun: () => {
            Tt({
              fixSubmit: !1
            });
          }
        });
      Be(Zc), lt(na), await pl;
    },
    Wt = $n => {
      t.commandService.executeCommand(pSi, e.id, $n);
    },
    Ht = He(() => ["ctx-definitions", "ctx-chat-history", "ctx-code", "ctx-files", "code", "docs"]),
    Pt = He(() => {
      const $n = {
          "ctx-definitions": !1,
          "ctx-chat-history": !1,
          "ctx-code": !1,
          "ctx-files": !1,
          code: !1,
          docs: !1
        },
        vi = B();
      if (vi === void 0) return $n;
      const no = t.aiContextSessionService.getReactiveReadonlyContextSession(vi);
      if (!no) return $n;
      let oo = !1,
        jo = !1,
        qs = !1,
        Ba = !1;
      for (const Fc of no.intents) Fc.intent.type === LR.USER_ADDED && (Fc.intent.intent.case === "cmdKDefinitions" ? oo = !0 : Fc.intent.intent.case === "chatHistory" ? jo = !0 : Fc.intent.intent.case === "codeSelection" ? qs = !0 : Fc.intent.intent.case === "file" && (Ba = !0));
      return {
        "ctx-chat-history": jo,
        "ctx-definitions": oo,
        "ctx-code": qs,
        "ctx-files": Ba,
        code: !!(it()?.length ?? 0),
        docs: !!(Je()?.length ?? 0)
      };
    }),
    Kt = He(() => Ht().filter($n => Pt()[$n])),
    [gt, st] = $t(null),
    [tt, St] = $t(null),
    kt = $n => {
      if (!gt() || tt() || b() || wr()) return;
      const vi = $n.ctrlKey || $n.metaKey;
      if (aot($n, "Escape")) {
        $n.stopImmediatePropagation(), $n.preventDefault(), st(null), St(null), c();
        return;
      }
      if (aot($n, "ArrowDown")) {
        $n.stopImmediatePropagation(), $n.preventDefault(), Bt()();
        return;
      }
      if (aot($n, "ArrowUp")) {
        $n.stopImmediatePropagation(), $n.preventDefault(), bt()();
        return;
      }
      $n.key, $n.key;
    },
    bt = He(() => {
      const $n = e.lexicalEditor(),
        vi = Kt(),
        no = gt();
      return () => {
        if (wr() || tt()) return !1;
        const oo = $n?.getRootElement(),
          jo = $n ? $lr($n) : !1;
        if (!vi.length) return !1;
        if (no) {
          const qs = vi.indexOf(no);
          if (qs === -1) return !1;
          const Ba = qs - 1;
          if (Ba < 0) return !0;
          st(vi[Ba]);
        } else {
          if (!b() || !oo) return !1;
          if (!jo) return !0;
          st(vi[vi.length - 1]), $n?.blur();
        }
        return !0;
      };
    }),
    Bt = He(() => () => {
      if (wr() || tt()) return !1;
      const $n = Kt();
      if (!$n.length) return !1;
      const vi = gt();
      if (!vi) return !1;
      const no = $n.indexOf(vi);
      if (no === -1) return !1;
      const oo = no + 1;
      return oo >= $n.length ? (qo()(), !1) : (st($n[oo]), !0);
    }),
    Xt = $n => $n.altKey,
    tn = $n => {
      const vi = n(),
        no = vi?.getModel(),
        oo = t.cmdKStateService.getPromptBar(e.id);
      if (oo && vi && no && !oo.diffId) {
        const jo = t.inlineDiffService.getPromptBarCurrentRange(oo, no);
        return jo && (no.changeDecorations(qs => {
          const Ba = no.getLineCount(),
            Fc = Math.max(1, jo.startLineNumber),
            gh = (Kp => Math.min(Ba, Math.max(Fc, Kp)))(jo.endLineNumberExclusive + $n - 1);
          return qs.changeDecoration(oo.currentRangeDecorationId, {
            endColumn: no.getLineMaxColumn(gh),
            endLineNumber: gh,
            startColumn: no.getLineMinColumn(jo.startLineNumber),
            startLineNumber: jo.startLineNumber
          }), !0;
        }), t.commandService.executeCommand(hSi, n)), !0;
      }
      return !1;
    },
    ln = $n => r() ? (de(), $n && typeof $n.stopPropagation == "function" && $n.stopPropagation(), !0) : a() && f() && f().changes.length > 0 ? je() && M().length > 0 ? !1 : (fe({
      removeFollowupToo: !0
    }), $n && typeof $n.stopPropagation == "function" && $n.stopPropagation(), !0) : !1,
    an = UN(wWt, {
      useDefaultKeybindingEvenIfNotActive: !0
    }),
    pn = He(() => bNp(an()));
  sn(() => {
    const $n = pn(),
      vi = F();
    !$n.some(oo => oo.id === vi) && $n.length > 0 && H($n[0].id);
  });
  const In = [{
    command: KZs,
    callback: $n => {
      const vi = F(),
        no = pn(),
        jo = (no.findIndex(Ba => Ba.id === vi) + 1) % no.length,
        qs = no[jo].id;
      return H(qs), $n.preventDefault(), $n.stopPropagation(), !0;
    }
  }, {
    command: _8e,
    callback: $n => a() && r() !== !0 && f() && f().changes.length > 0 ? (pe(), n()?.focus(), !0) : Ge() ? !1 : ($n.stopPropagation(), !0)
  }, {
    command: pLe,
    callback: $n => !Ge() || $n.metaKey ? !1 : $n.altKey && F() !== "quick_question" ? (H("quick_question"), $n.stopPropagation(), $n.preventDefault(), !0) : !$n.altKey && F() !== "edit_selection" ? (H("edit_selection"), $n.stopPropagation(), $n.preventDefault(), !0) : !1
  }, {
    command: fWi,
    callback: $n => ln($n)
  }, {
    command: zet,
    callback: $n => ln($n)
  }, {
    command: b8e,
    callback: $n => yNp(t.editorService) && !r() && f() ? (SNp(t.editorService), $n.stopPropagation(), !0) : !1
  }, {
    command: YZs,
    callback: () => (_c(!1), !0)
  }, {
    command: f8e,
    callback: $n => Xt($n) && tn($n.shiftKey ? -3 : -1) ? ($n.preventDefault(), !0) : bt()()
  }, {
    command: v8e,
    callback: $n => Xt($n) && tn($n.shiftKey ? 3 : 1) ? ($n.preventDefault(), !0) : Bt()()
  }];
  sn(() => {
    Kt().length === 0 && gt() !== null && st(null);
  });
  const [Nn, Ln] = $t(0),
    [Ni, Hi] = $t(void 0),
    Qn = Bz(e.id, "indentColumn"),
    Bn = () => {
      const $n = n();
      if ($n === void 0) return;
      const vi = u();
      if (vi === void 0) return;
      const no = $n.getVisibleRanges();
      let oo = !1;
      for (const jo of no) if (vi.startLineNumber >= jo.startLineNumber && vi.startLineNumber <= jo.endLineNumber) {
        oo = !0;
        break;
      }
      if (oo) return $n.getOffsetForColumn(vi.startLineNumber, Qn() ?? 1);
    },
    Ti = () => {
      const $n = n();
      if ($n === void 0) return 0;
      const vi = $n.getLayoutInfo();
      return vi.minimap.renderMinimap === 0 || vi.minimap.minimapWidth > 0 && vi.minimap.minimapLeft === 0, vi.verticalScrollbarWidth;
    },
    [cr, _r] = $t(0),
    Qr = He(() => (cr(), Bn())),
    [Dr, si] = $t(Qr() ?? 0),
    [Pr, Tr] = $t(Ti());
  sn(() => {
    const $n = Dr();
    t.cmdKStateService.updatePromptBar(e.id, "anchoredLeftOffset", $n);
  }), il(() => {
    const $n = n();
    if ($n) {
      const vi = It.defer($n.onDidScrollChange)(() => {
          _r(cr() + 1);
          const jo = Qr();
          jo !== void 0 && si(jo);
        }),
        no = It.defer($n.onDidChangeModelDecorations)(() => {
          _r(cr() + 1);
          const jo = Qr();
          jo !== void 0 && si(jo);
        }),
        oo = It.defer($n.onDidLayoutChange)(() => {
          Tr(Ti());
        });
      Rn(() => {
        vi.dispose(), no.dispose(), oo.dispose();
      });
    }
  });
  const [wr, gs] = $t(!1),
    Er = Bz(e.id, "forceRerenderInputBox"),
    so = Bz(e.id, "chatResponse"),
    ss = KIt(e.id, "delegate"),
    ra = _e(Dt, {
      get when() {
        return Er();
      },
      keyed: !0,
      children: $n => _e(RYo, Fk(Kwn, {
        get composerDataHandle() {
          return t.composerDataService.selectedComposerHandle;
        },
        readonly: !1,
        supportsGit: !1,
        supportsLink: !0,
        get shouldAutoParseLink() {
          return t.reactiveStorageService.applicationUserPersistentStorage.shouldAutoParseCmdKLinks;
        },
        useArrowsForHistory: !0,
        source: "editor.cmdk",
        onMentionsMenuOpen: () => gs(!0),
        onMentionsMenuClose: () => gs(!1),
        get placeholder() {
          return Wr(() => !!(je() || so()))() ? "Add a follow-up" : sPb[F()];
        },
        insertLink: X,
        removeLink: K,
        get linksSelections() {
          return mt() ?? [];
        },
        get delegate() {
          return ss();
        },
        get inputBoxDelegate() {
          return s();
        },
        insertSelection: Y,
        get selections() {
          return it() ?? [];
        },
        editorConfig: () => v,
        removeSelection: Z,
        addImage: le,
        removeImage: ue,
        insertFileSelection: Q,
        fileSelections: [],
        removeFileSelection: te,
        insertDocs: oe,
        get selectedDocs() {
          return Je() ?? [];
        },
        removeDocs: ce,
        insertCommit: ee,
        removeCommit: ne,
        get commits() {
          return ht() ?? [];
        },
        get extraPlugins() {
          return [_e(kOp, {
            get text() {
              return M();
            },
            get richText() {
              return x() ?? "";
            },
            get force() {
              return L();
            },
            setForce: O
          })];
        },
        get setEditor() {
          return e.setEditor;
        },
        setText: vi => {
          D(vi), t.aiService.setLastDraftMessage(vi), t.fastContextService.computeEmbeddingsChunks(e.id, vi);
        },
        setRichText: vi => {
          A(vi), t.cmdKStateService.updateDataInitText(e.id, vi);
        },
        onEscape: () => {
          t.reactiveStorageService.applicationUserPersistentStorage.cmdKEscapeFocusesEditorOnDiff ? r() || a() ? t.editorService.activeEditorPane?.focus() : Wt(!1) : Wt(!0);
        },
        onSubmit: vi => {
          Tt({
            fixSubmit: !1,
            fastMode: !1,
            chatMode: vi.altKey
          });
        },
        setIsFocused: vi => {
          y(vi);
        },
        externalHistoryBundle: {
          runExternalUndo: () => {
            const vi = t.cmdKStateService.getPromptBar(e.id);
            vi !== void 0 && t.undoRedoService.undo(vi.uri);
          },
          runExternalRedo: () => {
            const vi = t.cmdKStateService.getPromptBar(e.id);
            vi !== void 0 && t.undoRedoService.redo(vi.uri);
          },
          addToExternalUndoStack: vi => {
            const no = t.cmdKStateService.getPromptBar(e.id);
            no !== void 0 && t.undoRedoService.pushElement(new w7e("Lexical Operation", "lexical-op", no.uri, () => {
              t.commandService.executeCommand(cis, {
                historyState: vi.historyState,
                promptBarId: e.id
              });
            }, () => {
              t.commandService.executeCommand(lis, {
                historyState: vi.historyState,
                promptBarId: e.id
              });
            }));
          }
        },
        extraCommandListeners: In,
        get contextSessionUuid() {
          return B();
        },
        setContentHeight: Ln
      }))
    }),
    [Vo, li] = $t(0),
    [gr, es] = $t(0);
  sn($n => ($n !== gr() && z(), gr()));
  const [Ra, _c] = $t(!1),
    ji = () => _c(!Ra());
  let hr, Gi;
  il(() => {
    const $n = new ResizeObserver(vi => {
      for (const no of vi) {
        const {
          width: oo,
          height: jo
        } = no.contentRect;
        li(oo), es(jo);
      }
    });
    hr && $n.observe(hr), Rn(() => {
      $n.disconnect();
    });
  }), sn(() => {
    Gi && e.delegate.registerBigContainer(Gi);
  });
  const bs = FYo(t.themeService);
  sn(() => {
    Promise.all((Je()?.filter($n => $n) ?? []).map($n => odl(t.aiService, t.reactiveStorageService, $n).then(vi => vi ? W2p(vi, t) : null)));
  });
  const qo = He(() => () => {
    St(null), c(() => {
      setTimeout(() => {
        const $n = s()?.getRef();
        if ($n) {
          const vi = t.window.document.createRange();
          vi.setStart($n, 0), vi.setEnd($n, 0), t.window.getSelection()?.removeAllRanges(), t.window.getSelection()?.addRange(vi);
        }
      }, 1);
    }), st(null);
  });
  let Fa;
  sn(() => {
    gt() && Fa?.focus();
  }), sn(() => {
    const $n = Dr();
    t.cmdKStateService.updatePromptBar(e.id, "anchoredLeftOffset", $n);
  });
  const [ta, Ss] = $t(!1),
    la = He(() => `prompt-bar-dropdown-${e.id}`),
    xn = He(() => `prompt-bar-model-dropdown-${e.id}`),
    An = Bz(e.id, "statusUpdate"),
    Jn = Bz(e.id, "errorDetails");
  sn(() => {
    const $n = t.cmdKService2.onDidTriggerModelToggle(() => {
      const vi = t.window.document.getElementById(xn());
      vi && vi.click();
    });
    Rn(() => $n.dispose());
  });
  const or = Bz(e.id, "previousStructuredTextsNewestFirst");
  return (() => {
    var $n = K3b(),
      vi = $n.firstChild,
      no = vi.firstChild,
      oo = no.nextSibling,
      jo = oo.firstChild,
      qs = jo.nextSibling,
      Ba = qs.firstChild,
      Fc = Ba.firstChild,
      iu = Fc.firstChild,
      gh = iu.nextSibling,
      Kp = Ba.nextSibling;
    $n.style.setProperty("display", "flex"), $n.style.setProperty("flex-direction", "column"), $n.style.setProperty("gap", "4px"), vi.addEventListener("blur", () => {
      y(!1);
    }), vi.addEventListener("focus", () => {
      y(!0);
    }), vi.addEventListener("keydown", ia => {
      const Ll = n()?.getModel()?.uri;
      Ll && (Ll.scheme === "vscode-notebook-cell" || Ll.scheme === "ipynb" || Ll.path.toLowerCase().endsWith(".ipynb")) && (ia.keyCode === 9 && ia.ctrlKey || ia.keyCode === 17 && Di || ia.metaKey && ia.keyCode === 220 || ia.metaKey && ia.keyCode === 222 || ia.metaKey && ia.keyCode === 75 || ia.stopPropagation());
    });
    var na = Gi;
    typeof na == "function" ? ou(na, vi) : Gi = vi, vi.style.setProperty("padding-top", "6px"), vi.style.setProperty("box-sizing", "border-box"), vi.style.setProperty("outline", "none"), vi.style.setProperty("flex-direction", "row"), vi.style.setProperty("display", "flex"), vi.style.setProperty("z-index", "100"), vi.style.setProperty("width", "100%"), Fe(vi, _e(Dt, {
      get when() {
        return Ra();
      },
      get children() {
        return _e(lPb, {
          get contextSessionUuid() {
            return B();
          },
          get contentHeight() {
            return Nn();
          },
          get leftOffset() {
            return Dr();
          },
          get containerHeight() {
            return gr();
          }
        });
      }
    }), no);
    var Zc = hr;
    typeof Zc == "function" ? ou(Zc, oo) : hr = oo, oo.style.setProperty("z-index", "1000001"), oo.style.setProperty("position", "relative"), oo.style.setProperty("max-width", "500px"), oo.style.setProperty("width", "500px"), oo.style.setProperty("min-width", "450px"), oo.style.setProperty("margin-left", "2px"), oo.style.setProperty("font-size", "12px"), oo.style.setProperty("line-height", "1.5em"), oo.style.setProperty("background-color", "var(--vscode-editor-background)"), oo.style.setProperty("color", "var(--vscode-foreground)"), oo.style.setProperty("border-radius", "6px"), oo.style.setProperty("box-sizing", "border-box"), oo.style.setProperty("overflow-y", "auto"), oo.style.setProperty("overflow-x", "hidden"), oo.style.setProperty("box-shadow", "0 4px 8px var(--vscode-inlineChat-shadow)"), Fe(oo, _e(Dt, {
      get when() {
        return Wr(() => Ni() !== void 0)() && Ni()?.trim() !== "";
      },
      get children() {
        var ia = cot();
        return ia.style.setProperty("padding", "0px 4px 2px 0.5rem"), ia.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), ia.style.setProperty("text-transform", "uppercase"), ia.style.setProperty("font-size", "10px"), Fe(ia, Ni), ia;
      }
    }), jo), jo.addEventListener("keydown", kt), jo.addEventListener("blur", () => {
      st(null), St(null);
    });
    var pl = Fa;
    return typeof pl == "function" ? ou(pl, jo) : Fa = jo, jo.style.setProperty("display", "flex"), jo.style.setProperty("flex-direction", "column"), jo.style.setProperty("margin-top", "0.5rem"), jo.style.setProperty("margin-bottom", "0.25rem"), jo.style.setProperty("gap", "0.25rem"), Fe(jo, _e(Dt, {
      get when() {
        return Wr(() => (at()?.length ?? 0) > 0)() && at();
      },
      children: ia => _e(Nm, {
        get each() {
          return ia();
        },
        children: Ll => _e(j2p, {
          image: Ll,
          removeImage: () => ue(),
          get style() {
            return {
              border: "1px solid " + bs(),
              "border-radius": "4px",
              margin: "0px 0.5rem",
              "margin-bottom": "0"
            };
          }
        })
      })
    }), null), Fe(jo, _e(Dt, {
      get when() {
        return B();
      },
      get fallback() {
        return (() => {
          var ia = cot();
          return ia.style.setProperty("height", "4px"), ia;
        })();
      },
      children: ia => _e(LOp, {
        style: {
          padding: "0px 0.5rem 2px 0.5rem"
        },
        get contextSessionUuid() {
          return ia();
        },
        get focusedSection() {
          return gt();
        },
        get runningSection() {
          return tt();
        },
        setRunningSection: St,
        stopFocusedSection: qo,
        containerRef: hr
      })
    }), null), Fe(jo, _e(Dt, {
      get when() {
        return Wr(() => !!it())() && (it()?.length ?? 0) > 0;
      },
      get children() {
        return _e(VQt, {
          class: "prompt-bar-selection-container",
          get each() {
            return it()?.filter(ia => ia) ?? [];
          },
          get isFocused() {
            return gt() === "code";
          },
          get isRunning() {
            return tt() === "code";
          },
          startRunning: () => St("code"),
          stopRunning: () => St(null),
          get stopFocused() {
            return qo();
          },
          containerRef: hr,
          get show() {
            return (it()?.filter(ia => ia).length ?? 0) > 0;
          },
          type: "code",
          renderItemBorders: !0,
          collapseOthersOnAdd: !0,
          boxPropsFunc: (ia, Ll) => rPb(ia, Ll, t, Z, {
            alwaysShowToolbar: !0
          }),
          title: "Code selections",
          children: ia => _e(QKo, {
            selection: ia,
            style: {
              background: "var(--vscode-editor-background)"
            }
          })
        });
      }
    }), null), Fe(jo, _e(Dt, {
      get when() {
        return (Je()?.length ?? 0) > 0;
      },
      get children() {
        return _e(VQt, {
          class: "prompt-bar-selection-container",
          get isFocused() {
            return gt() === "docs";
          },
          get isRunning() {
            return tt() === "docs";
          },
          startRunning: () => St("docs"),
          stopRunning: () => St(null),
          get stopFocused() {
            return qo();
          },
          get show() {
            return (Je() ?? []).length > 0;
          },
          containerRef: hr,
          get each() {
            return Je()?.filter(ia => ia) ?? [];
          },
          title: "Docs",
          type: "doc",
          renderItemBorders: !0,
          collapseOthersOnAdd: !0,
          boxPropsFunc: ia => {
            const Ll = t.reactiveStorageService.applicationUserPersistentStorage.personalDocs.find(om => om.identifier === ia.docId);
            return {
              title: ia.name,
              subTitle: Ll && (Ll.lastUploadedAt || Ll.createdAt) ? `Indexed ${ELb(Ll?.lastUploadedAt || Ll?.createdAt || "")}` : void 0,
              icon: Ft.asClassName(Oe.book),
              onTitleClick() {
                t.commandService.executeCommand(cR, "indexing");
              },
              alwaysShowToolbar: !0,
              onRemove() {
                ia.uuid && ce(ia.uuid);
              }
            };
          },
          children: ia => {
            if (ia != null) return (() => {
              var Ll = cot();
              return Ll.style.setProperty("position", "relative"), Fe(Ll, _e(G2p, {
                selection: ia
              })), Ll;
            })();
          }
        });
      }
    }), null), Fe(oo, _e(Dt, {
      get when() {
        return je();
      },
      children: ia => (() => {
        var Ll = Y3b(),
          om = Ll.firstChild,
          am = om.firstChild,
          Ro = am.firstChild,
          zl = Ro.firstChild,
          th = am.nextSibling,
          Mh = om.nextSibling;
        return Ll.style.setProperty("display", "flex"), Ll.style.setProperty("flex-direction", "column"), om.style.setProperty("display", "flex"), am.style.setProperty("opacity", "0.5"), am.style.setProperty("flex", "1"), Ro.style.setProperty("display", "flex"), Ro.style.setProperty("align-items", "center"), Ro.style.setProperty("justify-content", "space-between"), Ro.style.setProperty("padding", "0px 4px 0px 8px"), zl.addEventListener("click", sh => {
          l(), sh.stopPropagation();
        }), zl.style.setProperty("max-width", "290px"), zl.style.setProperty("white-space", "nowrap"), zl.style.setProperty("word-wrap", "break-word"), zl.style.setProperty("flex", "1"), zl.style.setProperty("overflow", "hidden"), zl.style.setProperty("text-overflow", "ellipsis"), Fe(zl, () => O9o({
          req: qe() !== void 0 ? {
            case: "originalRequest",
            req: qe().current
          } : {
            case: "cmdKQueryHistory",
            queryHistory: j().current
          },
          previousStructuredTextsNewestFirst: or() ?? []
        })), Fe(Ro, _e(Dt, {
          get when() {
            return Wr(() => !!f())() && f().changes.length > 0;
          },
          get children() {
            var sh = cot();
            return sh.style.setProperty("display", "flex"), sh.style.setProperty("align-self", "center"), sh.style.setProperty("align-items", "center"), sh.style.setProperty("margin-left", "8px"), sh.style.setProperty("gap", "4px"), Fe(sh, () => {
              const Xv = xr();
              return [_e(bLb, {
                get id() {
                  return e.id;
                },
                rejectCurrentDiff: () => fe({
                  removeFollowupToo: !0
                }),
                vsContext: Xv
              }), _e(_Lb, {
                get id() {
                  return e.id;
                },
                acceptCurrentDiff: pe,
                vsContext: Xv
              })];
            }), sh;
          }
        }), null), th.style.setProperty("margin-right", "4px"), Fe(th, _e($Ko, {
          onClick: () => Wt(!0)
        })), Mh.style.setProperty("height", "0.5px"), Mh.style.setProperty("width", "calc(100% + 8px)"), Mh.style.setProperty("margin-left", "-4px"), Mh.style.setProperty("margin-right", "-4px"), Mh.style.setProperty("margin-bottom", "0.5rem"), Mh.style.setProperty("margin-top", "0.3rem"), Dn(sh => (sh = b() ? "var(--vscode-commandCenter-activeBorder)" : "var(--vscode-commandCenter-inactiveBorder)") != null ? Mh.style.setProperty("background-color", sh) : Mh.style.removeProperty("background-color")), Ll;
      })()
    }), qs), Fe(oo, _e(Dt, {
      get when() {
        return Wr(() => !r())() && so();
      },
      children: ia => [(() => {
        var Ll = X3b(),
          om = Ll.firstChild;
        return Fe(Ll, _e(Dt, {
          get when() {
            return q();
          },
          children: am => (() => {
            var Ro = cot();
            return Ro.style.setProperty("padding", "0.5rem 0.5rem"), Ro.style.setProperty("padding-top", "0rem"), Ro.style.setProperty("white-space", "pre-wrap"), Ro.style.setProperty("word-wrap", "break-word"), Ro.style.setProperty("font-style", "italic"), Ro.style.setProperty("color", "var(--vscode-editor-foreground)"), Fe(Ro, () => am().current.userMessage), Ro;
          })()
        }), om), om.style.setProperty("padding", "0 0.5rem"), om.style.setProperty("white-space", "normal"), Fe(om, _e(NOp, {
          get rawText() {
            return ia();
          },
          get finished() {
            return !r();
          }
        })), Dn(am => {
          var Ro = {
              ...(M().length > 0 ? {
                opacity: "0.5"
              } : {})
            },
            zl = je() ? "0rem" : "0.5rem";
          return am.e = Oa(Ll, Ro, am.e), zl !== am.t && ((am.t = zl) != null ? om.style.setProperty("padding-bottom", zl) : om.style.removeProperty("padding-bottom")), am;
        }, {
          e: void 0,
          t: void 0
        }), Ll;
      })(), (() => {
        var Ll = cot();
        return Ll.style.setProperty("background-color", "var(--vscode-input-foreground)"), Ll.style.setProperty("height", "0.5px"), Ll.style.setProperty("width", "calc(100% + 8px)"), Ll.style.setProperty("margin-left", "-4px"), Ll.style.setProperty("margin-right", "-4px"), Ll.style.setProperty("opacity", "0.3"), Ll.style.setProperty("margin-bottom", "0.5rem"), Ll.style.setProperty("margin-top", "0.3rem"), Ll;
      })()]
    }), qs), qs.style.setProperty("display", "flex"), qs.style.setProperty("flex-direction", "column"), Ba.style.setProperty("flex-grow", "1"), Fc.style.setProperty("display", "flex"), Fc.style.setProperty("align-items", "center"), Fc.style.setProperty("width", "100%"), iu.style.setProperty("flex", "1"), Fe(iu, ra), gh.style.setProperty("margin-right", "4px"), gh.style.setProperty("align-self", "start"), Fe(gh, _e(Dt, {
      get when() {
        return !je();
      },
      get children() {
        return _e($Ko, {
          onClick: () => Wt(!0)
        });
      }
    })), Fe(qs, _e(Dt, {
      get when() {
        return Wr(() => !!r())() && so();
      },
      children: ia => (() => {
        var Ll = cot();
        return Ll.style.setProperty("padding", "0 0.5rem"), Ll.style.setProperty("padding-top", "0.5rem"), Ll.style.setProperty("white-space", "normal"), Fe(Ll, _e(NOp, {
          get rawText() {
            return ia();
          },
          get finished() {
            return !r();
          }
        })), Ll;
      })()
    }), Kp), Kp.style.setProperty("flex-shrink", "0"), Kp.style.setProperty("padding-top", "2px"), Fe(Kp, _e(vLb, {
      get id() {
        return e.id;
      },
      get generating() {
        return r() ?? !1;
      },
      onModelToggleClose: () => {
        c();
      },
      onOverwriteModelSelect: void 0,
      fastModeEnabled: !1,
      get statusUpdateMessages() {
        return An() ?? [];
      },
      onSubmit: Tt,
      onFixErrors: () => {
        t.cmdKStateService.updatePromptBar(e.id, "fixingErrorCounter", 0), Tt({
          fixSubmit: !0
        });
      },
      rejectCurrentDiff: () => fe({
        removeFollowupToo: !0
      }),
      removePromptBar: me,
      acceptCurrentDiff: pe,
      cancelCurrentDiff: de,
      get isEdit() {
        return g();
      },
      get plainText() {
        return M();
      },
      get containerWidth() {
        return Vo();
      },
      get isFocused() {
        return b();
      },
      readonly: !1,
      get areErrorsVisible() {
        return ye();
      },
      get queueGeneration() {
        return et();
      },
      toggleContextSummaryVisible: ji,
      buttonHint: `${Di ? "\u2318\u2325/" : "Ctrl+Alt+/"} open menu`,
      get selectedDropdownOption() {
        return F();
      },
      setSelectedDropdownOption: H,
      get uniqueDropdownId() {
        return la();
      },
      get uniqueModelDropdownId() {
        return xn();
      }
    })), Fe(oo, _e(Dt, {
      get when() {
        return Jn();
      },
      children: ia => (() => {
        var Ll = cot();
        return Ll.style.setProperty("padding-bottom", "16px"), Fe(Ll, _e(ROp, {
          get generationUUID() {
            return ia().generationUUID;
          },
          get error() {
            return ia().error;
          },
          get message() {
            return ia().message;
          },
          get rerun() {
            return ia().rerun;
          }
        })), Ll;
      })()
    }), null), Dn(ia => {
      var Ll = `${Dr()}px`,
        om = !!ta(),
        am = je() ? "4px 4px 0px 4px" : "8px 4px 0px 4px",
        Ro = `${2 + Pr()}px`,
        zl = "1px solid " + (b() ? "var(--vscode-commandCenter-activeBorder)" : "var(--vscode-commandCenter-inactiveBorder)");
      return Ll !== ia.e && ((ia.e = Ll) != null ? no.style.setProperty("width", Ll) : no.style.removeProperty("width")), om !== ia.t && oo.classList.toggle("shake", ia.t = om), am !== ia.a && ((ia.a = am) != null ? oo.style.setProperty("padding", am) : oo.style.removeProperty("padding")), Ro !== ia.o && ((ia.o = Ro) != null ? oo.style.setProperty("margin-right", Ro) : oo.style.removeProperty("margin-right")), zl !== ia.i && ((ia.i = zl) != null ? oo.style.setProperty("border", zl) : oo.style.removeProperty("border")), ia;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), $n;
  })();
}