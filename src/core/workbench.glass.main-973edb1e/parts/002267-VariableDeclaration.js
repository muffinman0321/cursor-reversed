var _sg,
  bsg,
  Rxt,
  cRl,
  ysg,
  Ssg,
  ksg,
  wsg,
  Csg,
  Tsg,
  Esg,
  Isg,
  xsg,
  Pxt = L({
    "aiInput2.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qn(), iT(), gu(), gE(), D_s(), J00(), UA(), Vo(), rw0(), GIt(), osg(), SZf(), mQf(), JZf(), D0(), Yi(), Rr(), Sn(), ta(), NB(), Fae(), Ble(), wu(), Hm(), BDi(), BT(), Iys(), $Xt(), kMn(), WI0(), ex0(), UY(), _sg = Ct("<div><div class=aislash-editor-placeholder>"), bsg = Ct("<div><div class=aislash-editor-grid>"), Rxt = () => ({
        onError(e) {
          throw e;
        },
        nodes: [WIt, WXt]
      }), cRl = t => {
        const e = "var(--ai-input-editor-padding, 0 0.5rem)";
        function n() {
          return (() => {
            var f = _sg(),
              g = f.firstChild;
            return f.style.setProperty("grid-area", "1 / 2 / 1 / 2"), je(g, () => t.placeholder), Wn(_ => Ka(g, {
              position: "relative",
              top: 0,
              left: "-100%",
              padding: e,
              "pointer-events": "none",
              "user-select": "none",
              "line-height": "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))",
              "font-size": "var(--conversation-text-font-size)",
              color: "var(--vscode-input-placeholderForeground)",
              opacity: .5,
              ...t.placeholderStyle
            }, _)), f;
          })();
        }
        const i = as(),
          [r] = c7(i.storageService, "chatSubmitOnCmdEnter"),
          s = vt(() => t.source === "chat" && r() === !0);
        function o() {}
        const a = vt(() => {
            const g = i.editorService.editors.map(_ => _.resource).map(_ => _?.fsPath ?? "");
            return new Set(g);
          }),
          l = () => Ie(JEl, {
            class: "aislash-editor-input",
            get style() {
              return {
                resize: "none",
                "grid-area": "1 / 1 / 1 / 1",
                overflow: "hidden",
                "line-height": "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))",
                "font-family": "inherit",
                "font-size": "var(--conversation-text-font-size)",
                color: "var(--vscode-input-foreground)",
                "background-color": "transparent",
                display: "block",
                outline: "none",
                "scrollbar-width": "none",
                "box-sizing": "border-box",
                border: "none",
                "word-wrap": "break-word",
                "word-break": "break-word",
                padding: e,
                ...t.style
              };
            },
            get readonlyButSelectable() {
              return t.readonlyButSelectable;
            },
            get turnOffCmdZ() {
              return t.externalHistoryBundle !== void 0;
            },
            spellCheck: !1,
            autoCapitalize: "off"
          }),
          [c, u] = Yt(!1),
          [d, h] = Yt(null),
          p = vt(() => [{
            command: ACt,
            callback: f => {
              const g = new tv(f),
                _ = i.keybindingService.softDispatch(g, g.target, !0);
              if (_.kind === 2 && _.commandId === "editor.action.selectAll") {
                f.preventDefault(), f.stopPropagation();
                const b = d();
                return b && b.update(() => {
                  const y = ku();
                  if (Pc(y)) {
                    pQf(y);
                    const S = y.anchor.getNode();
                    if (Au(S) && S.isToken()) {
                      const k = fg();
                      y.anchor.set(k.getKey(), 0, "element");
                    }
                  }
                }), !0;
              }
              return !1;
            },
            priority: vR
          }]);
        return (() => {
          var f = bsg(),
            g = f.firstChild;
          return td(_ => {
            t.setContainerRef?.(_);
          }, f), f.addEventListener("click", _ => {
            t.inputBoxDelegate && _.target === _.currentTarget && t.inputBoxDelegate.focus();
          }), g.style.setProperty("display", "grid"), g.style.setProperty("position", "relative"), g.style.setProperty("grid-template-rows", "1"), g.style.setProperty("grid-template-columns", "1fr 1fr"), g.style.setProperty("width", "200%"), je(g, Ie(ZEl, {
            get initialConfig() {
              return t.editorConfig();
            },
            get children() {
              return [Kr(() => t.extraPlugins), Ie(nx0, {}), Ie(CZf, {
                get contentEditable() {
                  return l();
                },
                get placeholder() {
                  return Ie(n, {});
                },
                errorBoundary: iIl
              }), Ie(Bt, {
                get when() {
                  return t.externalHistoryBundle !== void 0;
                },
                get fallback() {
                  return Ie(eJf, {});
                },
                get children() {
                  return Ie(Ssg, p1(() => t.externalHistoryBundle));
                }
              }), Ie(Bt, {
                get when() {
                  return t.atMentionsDisabled !== !0;
                },
                get children() {
                  return Ie(HI0, p1(t, {
                    get mentionIdToDelete() {
                      return t.mentionIdToDelete;
                    },
                    get setMentionIdToDelete() {
                      return t.setMentionIdToDelete;
                    },
                    get mentionToAdd() {
                      return t.mentionToAdd;
                    },
                    get setMentionToAdd() {
                      return t.setMentionToAdd;
                    },
                    get insertSelection() {
                      return t.insertSelection;
                    },
                    get selections() {
                      return t.selections;
                    },
                    get removeSelection() {
                      return t.removeSelection;
                    },
                    insertImage: _ => {
                      if (t.insertImage !== void 0) return t.insertImage(_);
                      if (t.addImage === void 0) return;
                      const b = new Image();
                      b.src = Gp.uriToBrowserUri(st.from(_.uri)).toString(), t.addImage({
                        uuid: _.uuid ?? xi(),
                        path: st.from(_.uri).fsPath,
                        dimension: {
                          width: b.naturalWidth,
                          height: b.naturalHeight
                        },
                        loadedAt: Date.now()
                      });
                    },
                    get removeImage() {
                      return t.removeImage;
                    },
                    get imageSelections() {
                      return t.imageSelections;
                    },
                    get insertLink() {
                      return t.insertLink;
                    },
                    get removeLink() {
                      return t.removeLink;
                    },
                    get insertFileSelection() {
                      return t.insertFileSelection;
                    },
                    get fileSelections() {
                      return t.fileSelections;
                    },
                    get removeFileSelection() {
                      return t.removeFileSelection;
                    },
                    supportsFiles: !0,
                    get insertCommit() {
                      return t.insertCommit;
                    },
                    get commits() {
                      return t.commits;
                    },
                    get removeCommit() {
                      return t.removeCommit;
                    },
                    get insertDocs() {
                      return t.insertDocs;
                    },
                    get removeDocs() {
                      return t.removeDocs;
                    },
                    get removeCurrentFile() {
                      return t.removeCurrentFile ?? (() => {});
                    },
                    get addCurrentFile() {
                      return t.addCurrentFile ?? (() => {});
                    },
                    get recentFiles() {
                      return a();
                    },
                    get contextSessionUuid() {
                      return t.contextSessionUuid;
                    },
                    showErrorMessage: o,
                    get source() {
                      return t.source;
                    },
                    onMentionsMenuOpen: () => {
                      t.onMentionsMenuOpen?.(), u(!0);
                    },
                    onMentionsMenuClose: () => {
                      t.onMentionsMenuClose?.(), u(!1);
                    },
                    get onReset() {
                      return t.onReset;
                    },
                    get onManualSummarize() {
                      return t.onManualSummarize;
                    },
                    get onBugbot() {
                      return t.onBugbot;
                    },
                    get onOpenBrowser() {
                      return t.onOpenBrowser;
                    },
                    get onPluginAdd() {
                      return t.onPluginAdd;
                    },
                    get onPluginRemove() {
                      return t.onPluginRemove;
                    }
                  }));
                }
              }), Ie(rx0, {
                setIsFocused: _ => {
                  _ ? t.onFocus?.() : t.onBlur?.(), t.setIsFocused?.(_);
                },
                get delegate() {
                  return t.delegate;
                }
              }), Ie(ZI0, {
                get addImage() {
                  return t.addImage ?? (() => {});
                },
                get addVideo() {
                  return t.addVideo;
                }
              }), Ie(JI0, {
                get addImage() {
                  return t.addImage ?? (() => {});
                },
                get addDocument() {
                  return t.addDocument;
                },
                get addVideo() {
                  return t.addVideo;
                }
              }), Ie(wsg, {
                handleSubmit: _ => t.onSubmit(_),
                isMentionsMenuOpen: c,
                get submitOnCmdEnter() {
                  return s();
                }
              }), Ie(Csg, {}), Ie(Tsg, {
                get supportsLink() {
                  return (t.shouldAutoParseLink === void 0 ? !0 : t.shouldAutoParseLink) && t.supportsLink;
                },
                get supportsFolder() {
                  return t.supportsFilesAndFolders ?? !1;
                },
                get addFile() {
                  return t.insertFileSelection;
                },
                get addFolder() {
                  return t.insertFolderSelection;
                },
                get addCode() {
                  return t.insertSelection;
                },
                get insertSelection() {
                  return t.insertSelection;
                },
                get insertLink() {
                  return t.insertLink;
                },
                get removeLink() {
                  return t.removeLink;
                },
                get insertTerminalSelection() {
                  return t.insertTerminalSelection;
                },
                get insertGitDiff() {
                  return t.insertGitDiff;
                },
                get insertDiffToMain() {
                  return t.insertDiffToMain;
                },
                isMentionsMenuOpen: c,
                get source() {
                  return t.source;
                },
                get disableSelectionCopyPaste() {
                  return t.disableSelectionCopyPaste;
                },
                get composerDataHandle() {
                  return t.composerDataHandle;
                }
              }), Ie(Esg, {
                setIsTyping: () => t.setIsTyping,
                get setText() {
                  return t.setText;
                },
                get setRichText() {
                  return t.setRichText;
                },
                get initText() {
                  return t.initText;
                },
                onEscape: _ => {
                  t.onEscape?.(_);
                },
                get setContentHeight() {
                  return t.setContentHeight;
                },
                get shouldFilterGhostText() {
                  return t.shouldFilterGhostText;
                }
              }), Ie(Isg, {
                get delegate() {
                  return t.delegate;
                },
                get onSubmit() {
                  return t.onSubmit;
                },
                get initText() {
                  return t.initText;
                },
                get inputBoxDelegate() {
                  return t.inputBoxDelegate;
                }
              }), Ie(ix0, {
                removeSelection: () => t.removeSelection,
                get selections() {
                  return t.selections;
                },
                onTryDeleteContext: () => t.onTryDeleteContext,
                get ignoreTextForLastSelectionRemoval() {
                  return t.ignoreTextForLastSelectionRemoval;
                },
                get text() {
                  return t.text;
                }
              }), Ie(tx0, {
                get commandListeners() {
                  return [...p(), ...(t.extraCommandListeners ?? [])];
                }
              }), Kr(() => Kr(() => !!t.useArrowsForHistory)() && Ie(ksg, {
                get setText() {
                  return t.setText;
                }
              })), Ie(ysg, {
                setEditor: _ => {
                  h(_), t.setEditor?.(_);
                },
                get readonly() {
                  return t.readonly ?? !1;
                }
              }), Ie(xsg, {})];
            }
          })), Wn(_ => Ka(f, {
            width: "100%",
            overflow: "hidden",
            ...t.containerStyle
          }, _)), f;
        })();
      }, ysg = t => {
        const [e] = RS();
        return jn(() => {
          t.setEditor && (t.setEditor(e), e.setEditable(!(t.readonly ?? !1)));
        }), jn(() => {
          t.readonly && e.setEditable(!1);
        }), null;
      }, Ssg = t => {
        const [e] = RS();
        return Z00(e, () => t.externalHistoryState, 100, t.runExternalUndo, t.runExternalRedo, t.addToExternalUndoStack), null;
      }, ksg = t => {
        const [e] = RS(),
          n = as(),
          [i, r] = Yt(-1),
          [s, o] = Yt([]),
          [a, l] = Yt("");
        jn(() => {
          a().trim() === "" ? o([a(), ...n.aiService.getPreviousPrompts()]) : o(n.aiService.getPreviousPrompts());
        });
        const c = e.registerCommand(Iot, () => {
            const d = e.getRootElement();
            return d !== null && aRl(d) && (i() === s().length - 1 || (i() === -1 && l(d.innerText), r(h => h + 1))), !1;
          }, vR),
          u = e.registerCommand(xot, () => {
            const d = e.getRootElement();
            return d !== null && lRl(d) && i() !== -1 && r(i() - 1), !1;
          }, vR);
        return jn(() => {
          const d = s().length - 1 - i();
          s().length > 0 && d >= 0 && d < s().length && (t.setText && t.setText(s()[d]), e.update(() => {
            const h = fg(),
              p = TM(),
              f = tS(s()[d]);
            p.append(f);
            for (const g of h.getChildren()) g.remove();
            h.append(p), h.selectEnd();
          }));
        }), Zn(() => {
          c(), u();
        }), null;
      }, wsg = t => {
        const [e] = RS(),
          n = e.registerCommand(mqe, i => i.repeat ? !0 : t.isMentionsMenuOpen() || t.submitOnCmdEnter || i.shiftKey && !i.altKey || t.handleSubmit(i) === "do-not-stop-propagation" ? !1 : (i.preventDefault(), !0), dqe);
        return Zn(() => {
          n();
        }), null;
      }, Csg = () => {
        const [t] = RS(),
          e = t.registerCommand(mqe, n => !n.shiftKey || n.altKey ? !1 : (n.preventDefault(), t.update(() => {
            const i = ku();
            if (!Pc(i)) return;
            const r = i.anchor,
              s = r.getNode();
            if (i.isCollapsed() && Au(s) && s.isToken() && r.offset === s.getTextContentSize()) {
              const o = s.getParent();
              if (Kc(o) && !o.isInline()) {
                const a = TM(),
                  l = tS("");
                a.append(l), o.insertAfter(a), l.select(0, 0);
                return;
              }
            }
            i.insertParagraph();
          }), !0), rCe);
        return Zn(() => {
          e();
        }), null;
      }, Tsg = t => {
        const [e] = RS(),
          n = as();
        let i = !1;
        const r = tp(n.storageService, "copyPasteMentions");
        function s(g) {
          const _ = g.selectionStartLineNumber,
            b = g.positionLineNumber;
          return _ === b ? `${_}` : `${_}-${b}`;
        }
        function o(g) {
          const _ = st.from(g.uri),
            b = Ta(_);
          return `${b && b.trim().length > 0 ? b : "code block"} (${s(g.range)})`;
        }
        function a(g, _) {
          return `${_ ?? "Terminal"} (${s(g.range)})`;
        }
        function l(g, _, b, y) {
          const S = xi();
          return g.uuid = S, e.update(() => {
            const k = ku();
            if (Pc(k)) {
              const w = {
                  type: Hx.Code,
                  selectionWithoutUuid: {
                    ...g,
                    uuid: void 0
                  }
                },
                T = d9e(_, void 0, void 0, b, w, S, void 0, void 0, y),
                I = tS(" ");
              k.insertNodes([T, I]), I.select();
            }
          }), S;
        }
        const c = g => {
            t.source === "chat" && n.tooltipService.registerEvent("chat.paste");
            let _ = g.clipboardData?.getData("Text");
            const b = O => O.trim().includes(" ") ? !1 : URL.parse(O)?.hostname.includes(".") === !0,
              y = O => {
                const j = /https:\/\/[^\s<>"{}|\\^`]+/gi.exec(O);
                if (j) {
                  const $ = j[0];
                  if (b($)) return $;
                }
              },
              S = () => {
                if (_ && _.length < 1e4) {
                  const O = y(_);
                  O && n.mcpWellKnownDetectionService.checkUrlAndSuggestInstallation(O, t.composerDataHandle?.data.composerId);
                }
              },
              k = Array.from(g.clipboardData?.types ?? []),
              w = g.clipboardData?.getData("text/html") ?? "",
              T = k.includes("application/x-lexical-editor"),
              I = w.includes("data-lexical-mention"),
              A = n.uiOverlayService.lastCopyData,
              P = eRl({
                lastCopyData: A,
                pastedText: _,
                disableSelectionCopyPaste: t.disableSelectionCopyPaste
              }),
              M = _ && _.includes(`
`);
            if (!i && M && !T && !I && !P) {
              g.preventDefault();
              const O = _.split(/\r?\n/);
              return e.update(() => {
                const U = ku();
                if (Pc(U)) {
                  U.insertText(O[0]);
                  for (let j = 1; j < O.length; j++) U.insertParagraph(), O[j] && U.insertText(O[j]);
                }
              }), S(), !0;
            }
            if (!i && (T || I)) {
              if (T) {
                const O = g.clipboardData?.getData("application/x-lexical-editor");
                if (O) {
                  g.preventDefault();
                  try {
                    const U = JSON.parse(O);
                    return Array.isArray(U.nodes) && e.update(() => {
                      const j = ku();
                      if (!j) return;
                      const $ = _Zf(U.nodes);
                      Pc(j) && $.length > 0 && lIl(e, $, j);
                    }), !0;
                  } catch {}
                }
              }
              return !1;
            }
            if (!i && P && A) {
              g.preventDefault();
              const O = t.insertTerminalSelection,
                U = t.insertSelection,
                j = () => {
                  e.update(() => {
                    const $ = ku();
                    Pc($) && _ && $.insertText(_);
                  });
                };
              return Tfh(A).then(async $ => {
                if ($) {
                  const H = $.text.trim(),
                    W = $.uri ? st.revive($.uri) : void 0;
                  if (H.startsWith("```bash") && O !== void 0 && W?.scheme === Mt.vscodeTerminal && W) {
                    const K = await n.terminalService.getTerminalFilePathFromResource(W);
                    let G;
                    if ($.range) {
                      const Y = $.range.selectionStartLineNumber + P9e,
                        Q = $.range.positionLineNumber + P9e;
                      Y === Q ? G = `${K}:${Y}` : G = `${K}:${Y}-${Q}`;
                    } else G = K;
                    l($, a($, n.terminalService.activeInstance?.title), ro.terminal_selection, G), O($);
                  } else l($, o($), ro.file), U($);
                } else j();
              }).catch(() => {
                j();
              }), !0;
            }
            if (i && _) return g.preventDefault(), e.update(() => {
              const O = ku();
              Pc(O) && O.insertText(_);
            }), S(), !0;
            if (_ !== void 0 && _.includes("@")) {
              for (let O = 0; O < _.length; O++) {
                const U = _.charAt(O);
                if (U === "@") {
                  const j = _.slice(O),
                    $ = ku();
                  if ($ === null) return !1;
                  const W = r.get().slice().reverse().find(z => j.startsWith(z.displayName));
                  if (W) {
                    const z = W.displayName.replace(/^@/, "");
                    if (W.selection.type === Hx.Code) {
                      const K = d9e(z, void 0, void 0, ro.code, W.selection);
                      $.insertNodes([K]), t.addCode({
                        ...W.selection.selectionWithoutUuid,
                        uuid: K.storedKey
                      }), O += W.displayName.length - 1;
                    } else if (W.selection.type === Hx.File) {
                      const K = d9e(z, void 0, void 0, ro.file, W.selection),
                        G = W.selection.selectionWithoutUuid;
                      if (G.uri) {
                        const Y = st.from(G.uri),
                          Q = gR(n.modelService, n.languageService, Y);
                        K.metadata && (K.metadata.iconClasses = Q);
                      }
                      $.insertNodes([K]), t.addFile({
                        ...W.selection.selectionWithoutUuid,
                        uuid: K.storedKey
                      }), O += W.displayName.length - 1;
                    } else if (W.selection.type === Hx.Folder) {
                      if (t.supportsFolder) {
                        const K = d9e(z, void 0, void 0, ro.folder, W.selection),
                          G = W.selection.selectionWithoutUuid;
                        if (G.relativePath) {
                          const Y = G.relativePath,
                            Q = n.workspaceContextService.getWorkspaceFolder(st.file(Y))?.uri ?? st.file(Y),
                            X = gR(n.modelService, n.languageService, Q);
                          K.metadata && (K.metadata.iconClasses = X);
                        }
                        $.insertNodes([K]), t.addFolder({
                          ...W.selection.selectionWithoutUuid,
                          uuid: K.storedKey
                        }), O += W.displayName.length - 1;
                      } else O += W.displayName.length;
                    } else if (W.selection.type === Hx.GitDiff) {
                      const K = d9e(z, void 0, void 0, ro.git_diff, W.selection);
                      switch ($.insertNodes([K]), W.selection.diff) {
                        case kpe.TO_HEAD:
                          t.insertGitDiff();
                          break;
                        case kpe.TO_MAIN_FROM_BRANCH:
                          t.insertDiffToMain();
                          break;
                      }
                      O += W.displayName.length - 1;
                    } else QL(W.selection);
                  } else $.insertText("@");
                } else {
                  const j = ku();
                  if (j === null) return !1;
                  j.insertText(U);
                }
              }
              return g.preventDefault(), g.stopPropagation(), !0;
            }
            const N = Array.from(g.clipboardData?.items || []).find(O => O.kind === "file");
            if (N) {
              g.preventDefault();
              const O = N.getAsFile();
              if (O) {
                const U = O.name;
                return e.update(() => {
                  const j = ku();
                  j !== null && j.insertText(U);
                }), !0;
              }
            } else if (t.supportsLink && !t.isMentionsMenuOpen() && _ !== void 0 && _.length < 2e3 && b(_)) return g.preventDefault(), e.update(() => {
              if (!_) return;
              const O = d9e(_, void 0, void 0, ro.link),
                U = tS(" "),
                j = ku();
              j !== null && (j.insertNodes([O, U]), U.select(), t.insertLink({
                url: _,
                uuid: O.storedKey
              }));
            }), n.mcpWellKnownDetectionService.checkUrlAndSuggestInstallation(_, t.composerDataHandle?.data.composerId), !0;
            return S(), !1;
          },
          u = e.registerCommand(TCt, g => c(g), dqe),
          d = e.registerCommand(Yja, g => (g.metaKey || g.ctrlKey) && g.shiftKey ? (g.preventDefault(), e.getRootElement() && (i = !0, n.window.document.execCommand("paste"), setTimeout(() => {
            i = !1;
          }, 100)), !0) : !1, dqe),
          h = g => (_, b) => {
            if (!(_ instanceof ClipboardEvent)) return g;
            const y = _.clipboardData;
            if (!y) return !1;
            let S = "",
              k = null,
              w = null,
              T = !1,
              I = !1;
            const A = new Map();
            if (e.getEditorState().read(() => {
              const P = N => {
                  if (HIt(N)) {
                    const O = N.metadata?.selection;
                    if (xnm(O)) {
                      const U = "@" + N.getTextContent().replace(/^@/, "");
                      A.set(U, O);
                    }
                  } else Kc(N) && N.getChildren().forEach(P);
                },
                M = ku();
              M && (T = !0, I = Pc(M), M.getNodes().forEach(N => {
                P(N);
              }), k = aIl(e), w = mZf(e), S = M.getTextContent());
            }), !T) return !1;
            if (_.preventDefault(), k !== null && y.setData("text/html", k), w !== null && y.setData("application/x-lexical-editor", w), y.setData("text/plain", S), A.size > 0) {
              const P = Date.now();
              r.set([...r.get().filter(M => !A.has(M.displayName) && M.lastUsedAtUnixMs > P - Mnm), ...Array.from(A, ([M, N]) => ({
                displayName: M,
                selection: N,
                lastUsedAtUnixMs: P
              }))], void 0);
            }
            return g && I && e.update(() => {
              const P = ku();
              Pc(P) && P.removeText();
            }), !0;
          },
          p = e.registerCommand(yqt, h(!1), dqe),
          f = e.registerCommand(Sqt, h(!0), dqe);
        return Zn(() => {
          u(), d(), p(), f(), r.dispose();
        }), null;
      }, Esg = t => {
        const [e] = RS(),
          [n, i] = Yt(!1);
        let r;
        const s = () => {
            if (t.setRichText === void 0) return;
            let l;
            if (t.shouldFilterGhostText) {
              const c = e.getEditorState().toJSON(),
                u = d => {
                  if (d === null || typeof d != "object") return d;
                  if (Array.isArray(d)) return d.map(u).filter(f => f !== null);
                  if (d.type === "composer-ghost-text") return null;
                  const p = {};
                  for (const [f, g] of Object.entries(d)) {
                    const _ = u(g);
                    _ !== null && (p[f] = _);
                  }
                  return p;
                };
              l = JSON.stringify(u(c));
            } else l = JSON.stringify(e.getEditorState());
            l !== r && (r = l, t.setRichText(l));
          },
          o = e.registerTextContentListener(l => {
            const c = ws(() => t.setIsTyping());
            if (c && c(l !== ""), t.setText !== void 0) {
              let d = l;
              t.shouldFilterGhostText && (d = e.getEditorState().read(() => {
                const h = fg(),
                  p = _ => {
                    if (Au(_)) return _.getType() === "composer-ghost-text" ? "" : _.getTextContent();
                    if (iU(_)) return `
`;
                    if (Kc(_)) {
                      let b = "";
                      const y = _.getChildren();
                      for (const S of y) b += p(S);
                      return b;
                    }
                    return "";
                  },
                  f = h.getChildren(),
                  g = [];
                for (const _ of f) g.push(p(_));
                return g.join(`
`);
              })), t.setText?.(d), n() || i(!0);
            }
            s();
            const u = e.getRootElement();
            t.setContentHeight && u && t.setContentHeight(u.getBoundingClientRect().height);
          }),
          a = e.registerUpdateListener(({
            dirtyElements: l,
            dirtyLeaves: c
          }) => {
            (l.size > 0 || c.size > 0) && s();
          });
        return jn(() => {
          const l = t.setContentHeight;
          n() && setTimeout(() => {
            const c = e.getRootElement();
            l && c && l(c.getBoundingClientRect().height);
          });
        }), Zn(() => {
          o(), a();
        }), jn(() => {
          const l = e.registerCommand(fqe, c => t.onEscape ? (t.onEscape(c), !0) : !1, rCe);
          Zn(() => {
            l();
          });
        }), null;
      }, Isg = t => {
        const [e] = RS(),
          n = t.delegate?.getRichText() || t.initText || "",
          [i, r] = Yt(n),
          [s, o] = Yt(null);
        let a;
        const l = e.registerTextContentListener(p => {
            const f = e.getEditorState(),
              g = JSON.stringify(f);
            r(g), t.delegate?.setText(p, g);
          }),
          c = p => {
            if (p !== "") {
              if (p.startsWith("{")) try {
                e.setEditorState(e.parseEditorState(p));
                return;
              } catch (f) {
                console.error(f);
              }
              u(p);
            }
          },
          u = p => {
            e.update(() => {
              const f = fg();
              if (!f.getChildren().every(S => S instanceof Pot ? S.getTextContent() === "" : !1)) return;
              if (p.startsWith("{")) try {
                e.setEditorState(e.parseEditorState(p));
                return;
              } catch (S) {
                console.error(S);
              }
              const b = TM(),
                y = tS(p);
              b.append(y);
              for (const S of f.getChildren()) S.remove();
              f.append(b), f.selectEnd();
            });
          };
        n.trim() !== "" && c(n);
        let d;
        if (jn(() => {
          d?.(), t.delegate && (d = t.delegate.onSubmit(() => {
            const p = new KeyboardEvent("submit");
            t.onSubmit(p);
          }), Zn(d));
        }), t.delegate) {
          const p = t.delegate.onTextChange((g, _) => {
            (_ ?? g) !== i() && u(_ ?? g);
          });
          Zn(p);
          const f = t.delegate.onClear(g => {
            if (g?.dontStealFocus === !0) {
              const _ = e.parseEditorState('{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}');
              e.setEditorState(_);
              return;
            }
            e.update(() => {
              const _ = fg(),
                b = TM();
              for (const y of _.getChildren()) y.remove();
              _.append(b), _.selectEnd();
            });
          });
          Zn(f);
        }
        const h = () => {
          t.delegate?.notifyFocus();
        };
        return tu(() => {
          const p = e.getRootElement();
          o(p), p.addEventListener("focusin", h);
        }), jn(() => {
          const p = t.inputBoxDelegate,
            f = s();
          f && p !== a && (a?.detachTextAreaElement(f), a = p, p?.registerTextAreaElement(f, e));
        }), Zn(() => {
          const p = s();
          p && p.removeEventListener("focusin", h), a?.detachTextAreaElement(p ?? void 0), a = void 0, l();
        }), null;
      }, xsg = () => {
        const [t] = RS(),
          e = as(),
          n = t.registerRootListener((r, s) => {
            s !== null && s.removeEventListener("contextmenu", i), r !== null && r.addEventListener("contextmenu", i);
          }),
          i = r => {
            r.preventDefault(), r.stopPropagation();
            const s = e.contextMenuService,
              o = [new rl("undo", "Undo", void 0, !0, () => {
                t.dispatchCommand(ICt, void 0);
              }), new rl("redo", "Redo", void 0, !0, () => {
                t.dispatchCommand(xCt, void 0);
              }), new Qh(), new rl("cut", "Cut", void 0, !0, () => {
                e.window.document.execCommand("cut");
              }), new rl("copy", "Copy", void 0, !0, () => {
                e.window.document.execCommand("copy");
              }), new rl("paste", "Paste", void 0, !0, async () => {
                const a = await e.clipboardService.readText(),
                  l = new ClipboardEvent("paste", {
                    clipboardData: new DataTransfer(),
                    bubbles: !0,
                    cancelable: !0
                  });
                l.clipboardData && a && l.clipboardData.setData("text/plain", a), t.dispatchCommand(TCt, l);
              }), new Qh(), new rl("selectAll", "Select All", void 0, !0, () => {
                t.update(() => {
                  const a = ku();
                  if (Pc(a)) {
                    pQf(a);
                    const l = a.anchor.getNode();
                    if (Au(l) && l.isToken()) {
                      const c = fg();
                      a.anchor.set(c.getKey(), 0, "element");
                    }
                  }
                });
              })];
            s.showContextMenu({
              getAnchor: () => ({
                x: r.clientX,
                y: r.clientY
              }),
              getActions: () => o,
              getKeyBinding: a => {
                const c = {
                  undo: "undo",
                  redo: "redo",
                  cut: "editor.action.clipboardCutAction",
                  copy: "editor.action.clipboardCopyAction",
                  paste: "editor.action.clipboardPasteAction",
                  selectAll: "editor.action.selectAll"
                }[a.id];
                return c ? e.keybindingService.lookupKeybinding(c) : void 0;
              }
            });
          };
        return Zn(() => {
          n();
        }), null;
      };
    }
  }),
  Asg = L({
    "FullInputBox.css"() {}
  });
function sx0(t) {
  return dX(t) ?? t;
}