function Lfw(t) {
  const e = as();
  let n,
    i,
    r = null,
    s = null,
    o = !1;
  const a = new Pt(),
    l = new ei(),
    c = new ei(),
    u = () => {
      const ye = t.resource.goToFileUri || t.resource.modifiedUri || t.resource.originalUri;
      return ye ? (Exn(e.workspaceContextService, ye) ?? ye.path).replace(/^\//, "").replace(/\/$/, "") : "Unknown";
    },
    d = () => {
      if (t.defaultCollapsed !== void 0) return t.defaultCollapsed;
      const ye = u();
      return kjf(ye);
    },
    [h, p] = Yt(500),
    [f, g] = Yt(!1),
    [_, b] = Yt(d()),
    [y, S] = Yt(!1),
    [k, w] = Yt(!1),
    [T, I] = Yt(!1),
    [A, P] = Yt(!1),
    [M, N] = Yt(!1),
    {
      showHover: O,
      hideHover: U
    } = OF(300),
    j = jMn();
  jn(() => {
    t.resource.status === "deleted" && b(!0);
  });
  const {
      linesAdded: $,
      linesRemoved: H
    } = Qhv(() => [t.resource]),
    W = vt(() => dfw(t.resource.comments.get())),
    z = vt(() => {
      const ye = $(),
        Te = H();
      if (ye === 0 && Te === 0) return !1;
      const Ce = t.resource.status;
      return Ce === "modified" || Ce === "renamed" ? !1 : Ce === "added" || Ce === "deleted" ? !0 : ye > 0 && Te === 0 || ye === 0 && Te > 0;
    }),
    K = vt(() => z() ? qse.Unified : t.diffViewMode),
    G = vt(() => {
      if (t.resource.status !== "renamed") return !1;
      const ye = t.resource.originalContents,
        Te = t.resource.modifiedContents;
      return ye !== void 0 && Te !== void 0 ? ye === Te : !1;
    }),
    Y = vt(() => G()),
    Q = vt(() => {
      if (t.resource.status !== "renamed" || !t.resource.originalUri) return;
      const ye = t.resource.originalUri;
      return (Exn(e.workspaceContextService, ye) ?? ye.path).replace(/^\//, "").replace(/\/$/, "");
    }),
    X = {
      expand: () => b(!1),
      collapse: () => b(!0),
      isCollapsed: () => _(),
      getTopForLineNumber: ye => r ? r.getModifiedEditor().getTopForLineNumber(ye) : s ? s.getTopForLineNumber(ye) : 0,
      getScrollTop: () => r ? r.getModifiedEditor().getScrollTop() : s ? s.getScrollTop() : 0
    };
  jn(() => {
    t.ref && t.ref(X);
  });
  const {
      isDirty: ee
    } = xfw(() => t.resource.modifiedUri || t.resource.originalUri),
    te = Pfw(() => t.resource.modifiedUri || t.resource.originalUri),
    ie = xC(e.inlineDiffService.inlineDiffs),
    re = vt(() => t.skipComposerContext ? !1 : Rfh(e, e.composerDataService.selectedComposerHandle)),
    se = vt(() => t.resource.status ? t.resource.status : !t.resource.originalUri && t.resource.modifiedUri ? "added" : t.resource.originalUri && !t.resource.modifiedUri ? "deleted" : "modified");
  let oe = [],
    le;
  const ce = () => u(),
    ae = () => {
      const ye = t.resource.goToFileUri || t.resource.modifiedUri || t.resource.originalUri;
      if (!ye) return "";
      let Te = ye;
      if (ye.scheme === "git" && ye.query) try {
        const Ce = JSON.parse(ye.query);
        typeof Ce.path == "string" && (Te = st.file(Ce.path));
      } catch {}
      try {
        return e.labelService.getUriLabel(Te, {
          relative: !1
        });
      } catch {
        return (Te.path || "").replace(/\/$/, "");
      }
    },
    de = async ye => {
      ye.stopPropagation(), e.analyticsService.trackEvent("agent_layout.undo_clicked");
      try {
        const Te = t.resource.goToFileUri || t.resource.modifiedUri || t.resource.originalUri;
        if (!Te) return;
        const Ce = e.diffChangeSourceRegistry.getDescriptorsForUri(Te);
        for (const De of Ce) await e.diffChangeSourceRegistry.reject(De.id, {
          close: !0
        });
        await e.textFileService.save(Te, {
          skipSaveParticipants: !0
        });
      } catch {}
    },
    ue = async ye => {
      ye.stopPropagation(), e.analyticsService.trackEvent("agent_layout.keep_clicked");
      const Te = e.composerDataService.selectedComposerId,
        Ce = e.composerDataService.selectedComposerHandle;
      if (Ce && e.composerDataService.getComposerData(Ce)?.gitWorktree?.worktreePath) {
        await e.composerService.applyWorktreeToCurrentBranch(Te);
        return;
      }
      try {
        const De = t.resource.goToFileUri || t.resource.modifiedUri || t.resource.originalUri;
        if (!De) return;
        const Re = e.diffChangeSourceRegistry.getDescriptorsForUri(De);
        for (const Me of Re) await e.diffChangeSourceRegistry.accept(Me.id);
        await e.textFileService.save(De, {
          skipSaveParticipants: !0
        });
      } catch {}
    },
    pe = () => {
      if (!o) {
        o = !0, (r || s) && t.onDiffEditorUnmount?.(t.resource), le && (clearTimeout(le), le = void 0), a.clear(), l.clear(), c.clear();
        for (const ye of oe) try {
          ye.dispose();
        } catch {}
        if (oe = [], r) {
          const ye = t.diffWidgets.indexOf(r);
          ye > -1 && t.diffWidgets.splice(ye, 1);
          const Te = r;
          r = null;
          try {
            Te.setModel(null);
          } catch {}
          try {
            Te.dispose();
          } catch {}
          o = !1;
        } else if (s) {
          const ye = s;
          s = null;
          try {
            ye.setModel(null);
          } catch {}
          try {
            ye.dispose();
          } catch {}
          o = !1;
        } else o = !1;
      }
    },
    me = async () => {
      if ((r || s) && pe(), Y()) {
        w(!0), g(!0);
        return;
      }
      if (!n) return;
      w(!0);
      const ye = document.createElement("div");
      for (ye.style.height = "100%", ye.style.width = "100%"; n.firstChild;) n.removeChild(n.firstChild);
      n.appendChild(ye);
      const Te = t.readonly ? [] : wW.getEditorContributions().filter($e => $e.id !== txt.ID && $e.id !== "editor.contrib.findController"),
        Ce = e.configurationService.getValue("editor.fontFamily") || "monospace",
        De = e.configurationService.getValue("editor.fontSize"),
        Re = e.configurationService.getValue("editor.lineNumbers") || "on",
        Me = t.onReadonlyClick,
        Fe = t.resource,
        we = ($e, Le) => {
          try {
            if (re()) return;
            const qe = $e.getPosition();
            if (!qe) return;
            const Ue = $e.getScrolledVisiblePosition(qe);
            if (!Ue) return;
            const Pe = $e.getDomNode();
            if (!Pe) return;
            const Oe = Pe.getBoundingClientRect(),
              Je = Oe.left + Ue.left,
              it = Oe.top + Ue.top,
              rt = qe.column,
              Ke = new rl("readonlyClick", "Edit in File", void 0, !0, async () => {
                Me?.(Fe, Le, rt);
              });
            e.contextMenuService.showContextMenu({
              getAnchor: () => ({
                x: Je,
                y: it
              }),
              getActions: () => [Ke],
              autoSelectFirstItem: !0
            });
          } catch {}
        };
      if (se() === "added") {
        const $e = e.instantiationService.createInstance(k4, ye, {
          lineNumbers: Re === "off" ? "off" : "on",
          stickyScroll: {
            enabled: !1
          },
          glyphMargin: t.showGlyphMargin ?? !1,
          minimap: {
            enabled: !1
          },
          scrollBeyondLastLine: !1,
          hover: {
            enabled: !0
          },
          automaticLayout: !0,
          fontFamily: Ce,
          fontSize: De,
          readOnly: t.readonly || !1,
          scrollbar: {
            vertical: "hidden",
            horizontal: "auto",
            ignoreHorizontalScrollbarInContentHeight: !0,
            alwaysConsumeMouseWheel: !1
          },
          commentOnLineNumbers: !1
        }, {
          isSimpleWidget: !1,
          contributions: Te,
          isAddedMultiDiffEditor: !0
        });
        s = $e;
        try {
          if (t.resource.modifiedUri) {
            const Le = await t.resource.modifiedModel;
            if (!Lhv(s, $e, o)) return;
            const qe = Le.object.textEditorModel;
            if ($e.setModel(qe), p($e.getContentHeight()), g(!0), t.onDiffEditorMount?.(t.resource, $e, void 0), t.showOnlyCommentAreas && W() && W().length > 0) {
              const Oe = qe.getLineCount(),
                Je = dAs(W(), Oe);
              Je.length > 0 && $e.setHiddenAreas(Je, "discussions-view");
            }
            t.registerSingleEditor?.(t.resource.modifiedUri?.toString(), $e);
            const Ue = $e.onDidContentSizeChange(() => {
              p($e.getContentHeight());
            });
            if (oe.push(Ue), t.readonly && t.onReadonlyClick) {
              const Oe = t.onReadonlyClick,
                Je = t.resource,
                it = (nt, ze, ct) => {
                  if (re()) return;
                  const ht = new rl("readonlyClick", "Edit in File", void 0, !0, async () => {
                    Oe?.(Je, ze, ct);
                  });
                  e.contextMenuService.showContextMenu({
                    getAnchor: () => ({
                      x: nt.posx,
                      y: nt.posy
                    }),
                    getActions: () => [ht],
                    autoSelectFirstItem: !0
                  });
                },
                rt = $e.onContextMenu(nt => {
                  nt.event.preventDefault(), nt.event.stopPropagation();
                  const ze = nt.target.position;
                  if (!ze) return;
                  const ct = ze.lineNumber,
                    ht = ze.column;
                  it(nt.event, ct, ht);
                });
              oe.push(rt);
              const Ke = $e.onKeyDown(nt => {
                if (nt.browserEvent.key === "Enter" && (nt.browserEvent.metaKey || nt.browserEvent.ctrlKey)) {
                  nt.browserEvent.preventDefault(), nt.browserEvent.stopPropagation();
                  return;
                }
                const ze = nt.browserEvent.key && nt.browserEvent.key.length === 1 && !nt.browserEvent.ctrlKey && !nt.browserEvent.metaKey && !nt.browserEvent.altKey,
                  ct = nt.browserEvent.key === "Backspace" || nt.browserEvent.key === "Delete";
                if (ze || ct) {
                  const ht = $e.getPosition();
                  ht && (nt.browserEvent.preventDefault(), nt.browserEvent.stopPropagation(), we($e, ht.lineNumber));
                }
              });
              oe.push(Ke);
            }
            if (t.onReadonlyClick) {
              const Oe = $e.onMouseDown(Je => {
                if (!Je.event.metaKey && !Je.event.ctrlKey) return;
                const it = Je.target.position;
                it && (Je.event.preventDefault(), Je.event.stopPropagation(), Me?.(Fe, it.lineNumber, it.column));
              });
              oe.push(Oe);
            }
            const Pe = t.resource.lineCommentHandler;
            if (Pe) {
              const Oe = t.resource,
                Je = (() => {
                  const nt = Oe.goToFileUri || Oe.modifiedUri || Oe.originalUri;
                  return nt ? (Exn(e.workspaceContextService, nt) ?? nt.path).replace(/^\//, "") : "";
                })();
              let it = null;
              const rt = $e.onMouseDown(nt => {
                if (it = null, nt.target.type === 3) {
                  const ze = nt.target.range;
                  ze && nt.event.leftButton && (it = {
                    lineNumber: ze.startLineNumber
                  }, nt.event.preventDefault(), nt.event.stopPropagation());
                }
              });
              oe.push(rt);
              const Ke = $e.onMouseUp(nt => {
                if (!it) return;
                const ze = it.lineNumber;
                it = null;
                const ct = nt.target.range;
                if (!ct) return;
                const ht = ct.startLineNumber,
                  xe = Math.min(ze, ht),
                  lt = Math.max(ze, ht);
                Pe($e, Je, xe, lt);
              });
              oe.push(Ke);
            }
          }
        } catch {}
        return;
      }
      if (se() === "deleted") {
        const $e = e.instantiationService.createInstance(k4, ye, {
          lineNumbers: Re === "off" ? "off" : "on",
          stickyScroll: {
            enabled: !1
          },
          glyphMargin: t.showGlyphMargin ?? !1,
          readOnly: !0,
          minimap: {
            enabled: !1
          },
          scrollBeyondLastLine: !1,
          hover: {
            enabled: !0
          },
          automaticLayout: !0,
          fontFamily: Ce,
          fontSize: De,
          scrollbar: {
            vertical: "hidden",
            horizontal: "auto",
            ignoreHorizontalScrollbarInContentHeight: !0,
            alwaysConsumeMouseWheel: !1
          },
          commentOnLineNumbers: !1
        }, {
          isSimpleWidget: !1,
          contributions: Te,
          isDeletedMultiDiffEditor: !0
        });
        s = $e;
        try {
          if (t.resource.originalUri) {
            const Le = await t.resource.originalModel;
            if (!Lhv(s, $e, o)) return;
            const qe = Le.object.textEditorModel;
            $e.setModel(qe), p($e.getContentHeight()), g(!0), t.onDiffEditorMount?.(t.resource, $e, void 0), t.registerSingleEditor?.(t.resource.originalUri?.toString(), $e);
            const Ue = $e.onDidContentSizeChange(() => {
              p($e.getContentHeight());
            });
            oe.push(Ue);
          }
        } catch {}
        return;
      }
      r = e.instantiationService.createInstance(RZ, ye, {
        lineNumbers: Re === "off" ? "off" : "on",
        compactMode: !1,
        stickyScroll: {
          enabled: !1
        },
        diffAlgorithm: "legacy",
        isInEmbeddedEditor: !0,
        hideUnchangedRegions: {
          enabled: !0,
          contextLineCount: 5
        },
        glyphMargin: t.showGlyphMargin ?? !1,
        renderSideBySide: K() === qse.Split,
        useInlineViewWhenSpaceIsLimited: !1,
        minimap: {
          enabled: !1
        },
        scrollBeyondLastLine: !1,
        hover: {
          enabled: !0
        },
        readOnly: t.readonly || !1,
        overflowWidgetsDomNode: t.overflowAnchorEl,
        scrollbar: {
          vertical: "hidden",
          horizontal: "auto",
          ignoreHorizontalScrollbarInContentHeight: !0,
          alwaysConsumeMouseWheel: !1
        },
        selectOnLineNumbers: !0,
        commentOnLineNumbers: !0,
        guides: {
          indentation: !1,
          bracketPairs: !1,
          bracketPairsHorizontal: !1,
          highlightActiveBracketPair: !1,
          highlightActiveIndentation: !1
        },
        automaticLayout: !0,
        renderOverviewRuler: !1,
        renderIndicators: !1,
        renderMarginRevertIcon: !1,
        renderGutterMenu: !1,
        fontFamily: Ce,
        fontSize: De
      }, {
        originalEditor: {
          isSimpleWidget: !0,
          contributions: Te,
          hideLineNumbers: K() !== qse.Split || Re === "off"
        },
        modifiedEditor: {
          isSimpleWidget: !1,
          contributions: Te,
          isMultiDiffEditor: !0
        }
      }), t.addDiffWidget(r);
      try {
        if (!r || o) return;
        const $e = await t.resource.originalModel,
          Le = await t.resource.modifiedModel;
        if (!$e && !Le) r.setModel(null);else {
          let ht = null;
          (!$e || !Le) && (ht = e.modelService.createModel("", null, void 0, !1, !0, !0), oe.push({
            dispose: () => {
              try {
                ht?.dispose();
              } catch {}
            }
          })), r.setModel({
            original: $e?.object.textEditorModel || ht,
            modified: Le?.object.textEditorModel || ht
          });
        }
        if ($e && $e.object.textEditorModel?.getValueLength() === 0 && g(!0), r && $e && t.resource.modifiedUri && !t.resource.skipInlineDiffSync) {
          const ht = $e?.object.textEditorModel,
            xe = t.resource.modifiedUri.toString(),
            lt = (It, Et) => (It.length > 0 && It[It.length - 1] === "" ? Array.from(It).slice(0, -1) : Array.from(It)).join(Et),
            He = async (It, Et, Tt) => {
              if (!r || o || !$e) return;
              const Gt = ht.getEOL(),
                jt = lt(Tt, Gt),
                Ft = {
                  startLineNumber: It,
                  startColumn: 1,
                  endLineNumber: Et,
                  endColumn: Et <= ht.getLineCount() ? ht.getLineMaxColumn(Et) : 1
                };
              ht.pushEditOperations([], [{
                range: Ft,
                text: jt
              }], () => null);
            },
            Ne = (It, Et) => {
              const Tt = Math.min(It.length, Et.length);
              let Gt = -1,
                jt = -1;
              for (let Ft = 0; Ft < Tt; Ft++) if (It[Ft] !== Et[Ft]) {
                Gt = Ft;
                break;
              }
              for (let Ft = 0; Ft < Tt; Ft++) {
                const Wt = It.length - 1 - Ft,
                  nn = Et.length - 1 - Ft;
                if (Wt >= 0 && nn >= 0 && It[Wt] !== Et[nn]) {
                  jt = Math.max(Wt, nn);
                  break;
                }
              }
              return It.length !== Et.length && (Gt === -1 && (Gt = Tt), jt = Math.max(It.length - 1, Et.length - 1)), Gt !== -1 ? {
                firstDiff: Gt,
                lastDiff: jt
              } : null;
            },
            tt = () => {
              if (!$e) return [];
              const It = [],
                Et = ht.getLineCount();
              for (let Tt = 1; Tt <= Et; Tt++) It.push(ht.getLineContent(Tt));
              return It;
            },
            ot = It => {
              if (!$e || It.length === 0) return null;
              const Et = ht.getLineCount();
              for (let Tt = 1; Tt <= Et - It.length + 1; Tt++) if (It.every((jt, Ft) => ht.getLineContent(Tt + Ft) === jt)) return Tt;
              return null;
            },
            gt = async (It, Et) => {
              if (!(!r || o || !$e)) try {
                if (Et) {
                  await He(Et.startLineNumber, Et.endLineNumber, Et.newLines);
                  return;
                }
                const Tt = tt(),
                  Gt = Ne(Tt, It);
                if (Gt) {
                  const {
                      firstDiff: jt,
                      lastDiff: Ft
                    } = Gt,
                    Wt = Array.from(It).slice(jt, Ft + 1);
                  await He(jt + 1, Math.min(Ft + 1, ht.getLineCount()), Wt);
                }
              } catch {}
            };
          try {
            const Et = e.inlineDiffService.inlineDiffs.nonReactive().find(Tt => Tt.uri.toString() === xe);
            Et && (await gt(Et.originalTextLines));
          } catch {}
          const pt = e.inlineDiffService.onDidAcceptPartialDiff(async It => {
            if (It.inlineDiff.uri.toString() !== xe || !r || o) return;
            const {
              accepted: Et,
              rejected: Tt
            } = It.change;
            if (Tt.length > 0 && $e) {
              const Gt = ot(Tt);
              if (Gt !== null) {
                await gt(It.inlineDiff.originalTextLines, {
                  startLineNumber: Gt,
                  endLineNumber: Gt + Tt.length - 1,
                  newLines: Et
                });
                return;
              }
            }
            await gt(It.inlineDiff.originalTextLines);
          });
          oe.push(pt);
          const mt = e.inlineDiffService.onDidRejectPartialDiff(It => {
            It.inlineDiff.uri.toString();
          });
          oe.push(mt);
          const bt = e.inlineDiffService.inlineDiffs.event(async () => {
            if (!(!r || o || !$e)) try {
              const Et = e.inlineDiffService.inlineDiffs.nonReactive().find(Tt => Tt.uri.toString() === xe);
              Et && (await gt(Et.originalTextLines));
            } catch {}
          });
          oe.push(bt);
        }
        if (r && r.waitForDiff && (await r.waitForDiff()), !r || o) return;
        if (T() ? r.showAllUnchangedRegions() : r.collapseAllUnchangedRegions(), r.revealFirstDiff(), t.showOnlyCommentAreas && W() && W().length > 0) {
          r.showAllUnchangedRegions();
          const ht = r.getModifiedEditor(),
            xe = ht.getModel();
          if (xe) {
            const lt = xe.getLineCount(),
              He = dAs(W(), lt);
            He.length > 0 && ht.setHiddenAreas(He, "discussions-view");
          }
          ht.revealLineInCenter(W()[0]);
        }
        if (!r || o) return;
        const qe = r.getModifiedEditor(),
          Ue = () => {
            if (!r || o) return;
            const ht = qe.getContentHeight();
            typeof ht == "number" && ht > 0 && p(ht);
          };
        Ue();
        const Pe = qe.onDidContentSizeChange(() => Ue());
        oe.push(Pe);
        const Oe = qe.onDidChangeModelContent(async () => {
          !r || o || (le && clearTimeout(le), le = setTimeout(async () => {
            if (!(!r || o)) try {
              if (await r.waitForDiff(), !r || o) return;
              !(qe.hasTextFocus() || r.getOriginalEditor().hasTextFocus()) && !T() && r.collapseAllUnchangedRegions(), Ue();
            } catch {}
          }, 500));
        });
        if (oe.push(Oe), !r || o) return;
        const Je = r.getOriginalEditor(),
          it = () => {
            try {
              if (!r || o) {
                S(!1);
                return;
              }
              const ht = qe.hasTextFocus() || Je.hasTextFocus();
              S(!!ht);
            } catch {
              S(!1);
            }
          };
        it();
        const rt = qe.onDidFocusEditorText(() => S(!0)),
          Ke = qe.onDidBlurEditorText(() => it()),
          nt = Je.onDidFocusEditorText(() => S(!0)),
          ze = Je.onDidBlurEditorText(() => it());
        if (oe.push(rt, Ke, nt, ze), t.readonly && t.onReadonlyClick && r && !o) {
          const ht = r.getModifiedEditor(),
            xe = r.getOriginalEditor(),
            lt = t.onReadonlyClick,
            He = t.resource,
            Ne = (mt, bt, It) => {
              if (re()) return;
              const Et = new rl("readonlyClick", "Edit in File", void 0, !0, async () => {
                lt?.(He, bt, It);
              });
              e.contextMenuService.showContextMenu({
                getAnchor: () => ({
                  x: mt.posx,
                  y: mt.posy
                }),
                getActions: () => [Et],
                autoSelectFirstItem: !0
              });
            },
            tt = ht.onContextMenu(mt => {
              mt.event.preventDefault(), mt.event.stopPropagation();
              const bt = mt.target.position;
              if (!bt) return;
              const It = bt.lineNumber,
                Et = bt.column;
              Ne(mt.event, It, Et);
            });
          oe.push(tt);
          const ot = xe.onContextMenu(mt => {
            mt.event.preventDefault(), mt.event.stopPropagation();
            const bt = mt.target.position;
            if (!bt) return;
            const It = bt.lineNumber,
              Et = bt.column;
            Ne(mt.event, It, Et);
          });
          oe.push(ot);
          const gt = ht.onKeyDown(mt => {
            if (mt.browserEvent.key === "Enter" && (mt.browserEvent.metaKey || mt.browserEvent.ctrlKey)) {
              mt.browserEvent.preventDefault(), mt.browserEvent.stopPropagation();
              return;
            }
            const bt = mt.browserEvent.key && mt.browserEvent.key.length === 1 && !mt.browserEvent.ctrlKey && !mt.browserEvent.metaKey && !mt.browserEvent.altKey,
              It = mt.browserEvent.key === "Backspace" || mt.browserEvent.key === "Delete";
            if (bt || It) {
              const Et = ht.getPosition();
              Et && (mt.browserEvent.preventDefault(), mt.browserEvent.stopPropagation(), we(ht, Et.lineNumber));
            }
          });
          oe.push(gt);
          const pt = xe.onKeyDown(mt => {
            if (mt.browserEvent.key === "Enter" && (mt.browserEvent.metaKey || mt.browserEvent.ctrlKey)) {
              mt.browserEvent.preventDefault(), mt.browserEvent.stopPropagation();
              return;
            }
            const bt = mt.browserEvent.key && mt.browserEvent.key.length === 1 && !mt.browserEvent.ctrlKey && !mt.browserEvent.metaKey && !mt.browserEvent.altKey,
              It = mt.browserEvent.key === "Backspace" || mt.browserEvent.key === "Delete";
            if (bt || It) {
              const Et = xe.getPosition();
              Et && (mt.browserEvent.preventDefault(), mt.browserEvent.stopPropagation(), we(xe, Et.lineNumber));
            }
          });
          oe.push(pt);
        }
        if (t.onReadonlyClick && r && !o) {
          const ht = r.getModifiedEditor(),
            xe = r.getOriginalEditor(),
            lt = ht.onMouseDown(Ne => {
              if (!Ne.event.metaKey && !Ne.event.ctrlKey) return;
              const tt = Ne.target.position;
              tt && (Ne.event.preventDefault(), Ne.event.stopPropagation(), Me?.(Fe, tt.lineNumber, tt.column));
            });
          oe.push(lt);
          const He = xe.onMouseDown(Ne => {
            if (!Ne.event.metaKey && !Ne.event.ctrlKey) return;
            const tt = Ne.target.position;
            tt && (Ne.event.preventDefault(), Ne.event.stopPropagation(), Me?.(Fe, tt.lineNumber, tt.column));
          });
          oe.push(He);
        }
        const ct = t.resource.lineCommentHandler;
        if (ct && r && !o) {
          const ht = r.getModifiedEditor(),
            xe = t.resource,
            lt = (() => {
              const ot = xe.goToFileUri || xe.modifiedUri || xe.originalUri;
              return ot ? (Exn(e.workspaceContextService, ot) ?? ot.path).replace(/^\//, "") : "";
            })();
          let He = null;
          const Ne = ht.onMouseDown(ot => {
            if (He = null, ot.target.type === 3) {
              const gt = ot.target.range;
              gt && ot.event.leftButton && (He = {
                lineNumber: gt.startLineNumber
              }, ot.event.preventDefault(), ot.event.stopPropagation());
            }
          });
          oe.push(Ne);
          const tt = ht.onMouseUp(ot => {
            if (!He) return;
            const gt = He.lineNumber;
            He = null;
            const pt = ot.target.range;
            if (!pt) return;
            const mt = pt.startLineNumber,
              bt = Math.min(gt, mt),
              It = Math.max(gt, mt);
            ct(ht, lt, bt, It);
          });
          oe.push(tt);
        }
        r && !o ? (r.layout(), g(!0), a.add(H1(() => {
          if (r && !o) {
            r.layout();
            const ht = r.getModifiedEditor();
            t.onDiffEditorMount?.(t.resource, ht, r);
          }
        }))) : g(!0);
      } catch {}
    };
  Zn(() => {
    pe(), l.dispose(), c.dispose(), a.dispose();
  });
  let fe;
  const be = () => `${t.resource.originalUri?.toString() || "null"}_${t.resource.modifiedUri?.toString() || "null"}`;
  jn(() => {
    const ye = be();
    if (fe === ye) return;
    fe = ye;
    const Te = t.getIsVisible ? t.getIsVisible() : !0;
    !_() && Te && (!k() && t.getIsVisible !== void 0 ? (l.clear(), c.clear(), l.value = H1(() => {
      o || (c.value = H1(() => {
        if (o) return;
        (t.getIsVisible ? t.getIsVisible() : !0) && me();
      }));
    })) : me());
  }), jn(() => {
    const ye = _(),
      Te = t.getIsVisible ? t.getIsVisible() : !0;
    !ye && Te && !r && !s && fe !== void 0 ? me() : !Te && (r || s) && !k() ? pe() : ye && Te && g(!0);
  }), tu(() => {
    if (t.onIntersectionObserve && i && (i.setAttribute("data-resource-key", e.reviewChangesService.getResourceKey(t.resource, t.diffViewMode)), t.onIntersectionObserve(i)), !i) return;
    const ye = async Te => {
      if (!r && !s) return;
      let Ce = !1;
      if (s ? Ce = s.hasTextFocus() : r && (Ce = r.getModifiedEditor().hasTextFocus() || r.getOriginalEditor().hasTextFocus()), !Ce) return;
      const De = new tv(Te),
        Re = e.keybindingService.softDispatch(De, De.target, !0);
      if (!(Re.kind !== 2 || Re.commandId !== "workbench.action.files.save")) {
        Te.preventDefault();
        try {
          const Me = t.resource.modifiedUri || t.resource.goToFileUri;
          if (!Me) return;
          await e.textFileService.save(Me, {
            skipSaveParticipants: !0
          });
        } catch {}
      }
    };
    window.addEventListener("keydown", ye, !0), Zn(() => {
      window.removeEventListener("keydown", ye, !0);
    });
  });
  const ge = async ye => {
      ye.stopPropagation(), _() && b(!1), I(Te => !Te);
      try {
        if (s) {
          if (t.showOnlyCommentAreas && W() && W().length > 0) {
            const Te = s.getModel();
            if (Te) if (T()) s.setHiddenAreas([], "discussions-view");else {
              const Ce = Te.getLineCount(),
                De = dAs(W(), Ce);
              s.setHiddenAreas(De, "discussions-view");
            }
          }
          return;
        }
        if (r && !o) {
          const Te = r.getModifiedEditor(),
            Ce = t.showOnlyCommentAreas && W() && W().length > 0;
          if (T()) r.showAllUnchangedRegions(), Te.setHiddenAreas([], "discussions-view");else if (Ce) {
            r.showAllUnchangedRegions();
            const De = Te.getModel();
            if (De && W()) {
              const Re = De.getLineCount(),
                Me = dAs(W(), Re);
              Te.setHiddenAreas(Me, "discussions-view");
            }
          } else r.collapseAllUnchangedRegions();
        }
      } catch {}
    },
    _e = async ye => {
      if (re()) return;
      const Te = t.resource.goToFileUri || t.resource.modifiedUri || t.resource.originalUri;
      if (Te) {
        let Ce = 1;
        if (s) Ce = 1;else if (r && !_() && !o) try {
          if (await r.waitForDiff(), !r || o) Ce = 1;else {
            const Re = r.getLineChanges();
            if (Re && Re.length > 0) {
              const Me = Re[0];
              Me.modifiedStartLineNumber > 0 && (Ce = Me.modifiedStartLineNumber);
            }
          }
        } catch {
          Ce = 1;
        }
        const De = ye.altKey === !0;
        e.editorService.openEditor({
          resource: Te,
          options: {
            pinned: !0,
            selection: {
              startLineNumber: Ce,
              startColumn: 1
            }
          }
        }, De ? _2 : void 0);
      }
    },
    Ee = async ye => {
      ye?.preventDefault(), ye?.stopPropagation();
      try {
        const Te = await Dfw(t.resource, e.fileService);
        if (!Te || Te.diffText.trim().length === 0) {
          e.notificationService.warn("No diff content available to mention.");
          return;
        }
        const Ce = ye?.metaKey || ye?.ctrlKey;
        let De = Ce ? void 0 : e.composerDataService.selectedComposerId,
          Re = Ce ? void 0 : e.composerDataService.selectedComposerHandle;
        if (!De) {
          const $e = await e.composerService.createComposer({
            partialState: {
              unifiedMode: "agent"
            },
            openInNewTab: !1
          });
          if (De = $e?.composerId, Re = $e?.weakHandle, !De) {
            e.notificationService.error("Failed to create a new chat.");
            return;
          }
          await e.composerService.openComposer(De, {
            view: "pane"
          });
        }
        const Me = e.workspaceContextService.asRelativePath(Te.uri) ?? Te.uri.path ?? Te.uri.toString(),
          Fe = {
            prUrl: "",
            filePath: Me,
            startLine: Te.startLine,
            endLine: Te.endLine,
            diffContent: Te.diffText
          },
          we = cYg({
            filePath: Me,
            labelName: Me.split("/").at(-1) ?? Me,
            startLine: Te.startLine,
            endLine: Te.endLine,
            diffText: Te.diffText,
            payload: {
              case: "gitPRDiffSelection",
              prUrl: "",
              filePath: Me,
              startLine: Te.startLine,
              endLine: Te.endLine,
              diffContent: Te.diffText
            }
          });
        Re && CBe({
          composerEventService: e.composerEventService,
          cursorIgnoreService: e.cursorIgnoreService,
          composerHandle: Re
        }, [we]), e.composerContextService.addContext({
          composerHandle: Re,
          contextType: "gitPRDiffSelections",
          value: Fe,
          shouldShowPreview: !0
        }), e.composerService.handleOpenComposer(De, {
          focusMainInputBox: !0
        });
      } catch {
        e.notificationService.error("Failed to attach diff mention. Check logs for details.");
      }
    };
  return (() => {
    var ye = cpv(),
      Te = ye.firstChild,
      Ce = Te.firstChild,
      De = Ce.firstChild,
      Re = De.firstChild,
      Me = Re.firstChild,
      Fe = Me.firstChild,
      we = Me.nextSibling,
      $e = De.nextSibling;
    return ye.addEventListener("mouseleave", () => N(!1)), ye.addEventListener("mouseenter", () => N(!0)), td(Le => i = Le, ye), Ce.addEventListener("mouseleave", () => P(!1)), Ce.addEventListener("mouseenter", () => P(!0)), De.addEventListener("click", _e), je(De, Ie(Bt, {
      get when() {
        return A();
      },
      get fallback() {
        return [Ie(Bt, {
          get when() {
            return j();
          },
          get children() {
            var Le = upv();
            return je(Le, Ie(AMe, {
              get fileName() {
                return ce();
              },
              get workspaceContextService() {
                return e.workspaceContextService;
              },
              get modelService() {
                return e.modelService;
              },
              get languageService() {
                return e.languageService;
              },
              innerClass: "app-layout-multi-diff-icon-override"
            })), Le;
          }
        }), Ie(Bt, {
          get when() {
            return !j();
          },
          get children() {
            var Le = QVl(),
              qe = Le.firstChild,
              Ue = qe.firstChild;
            return Le.addEventListener("mouseleave", () => U()), Le.addEventListener("mouseenter", Pe => {
              O({
                target: Pe.currentTarget,
                content: _() ? "Expand" : "Collapse",
                appearance: {
                  compact: !0,
                  showPointer: !0,
                  skipFadeInAnimation: !0
                },
                position: {
                  hoverPosition: $u.BELOW
                }
              });
            }), Le.addEventListener("click", Pe => {
              Pe.stopPropagation(), Pe.preventDefault(), (Pe.altKey || Pe.metaKey) && t.parentRef ? _() ? t.parentRef.expandAll() : t.parentRef.collapseAll() : b(!_());
            }), Le.style.setProperty("cursor", "pointer"), Ue.style.setProperty("font-size", "18px"), Ue.style.setProperty("color", "var(--cursor-icon-secondary)"), Wn(Pe => {
              var Oe = ni.asClassName(yt.chevronRight),
                Je = _() ? void 0 : "rotate(90deg)";
              return Oe !== Pe.e && Lr(Ue, Pe.e = Oe), Je !== Pe.t && ((Pe.t = Je) != null ? Ue.style.setProperty("transform", Je) : Ue.style.removeProperty("transform")), Pe;
            }, {
              e: void 0,
              t: void 0
            }), Le;
          }
        })];
      },
      get children() {
        var Le = QVl(),
          qe = Le.firstChild,
          Ue = qe.firstChild;
        return Le.addEventListener("mouseleave", () => U()), Le.addEventListener("mouseenter", Pe => {
          O({
            target: Pe.currentTarget,
            content: _() ? "Expand" : "Collapse",
            appearance: {
              compact: !0,
              showPointer: !0,
              skipFadeInAnimation: !0
            },
            position: {
              hoverPosition: $u.BELOW
            }
          });
        }), Le.addEventListener("click", Pe => {
          Pe.stopPropagation(), Pe.preventDefault(), (Pe.altKey || Pe.metaKey) && t.parentRef ? _() ? t.parentRef.expandAll() : t.parentRef.collapseAll() : b(!_());
        }), Le.style.setProperty("cursor", "pointer"), Ue.style.setProperty("font-size", "18px"), Ue.style.setProperty("color", "var(--cursor-icon-secondary)"), Wn(Pe => {
          var Oe = ni.asClassName(yt.chevronRight),
            Je = _() ? void 0 : "rotate(90deg)";
          return Oe !== Pe.e && Lr(Ue, Pe.e = Oe), Je !== Pe.t && ((Pe.t = Je) != null ? Ue.style.setProperty("transform", Je) : Ue.style.removeProperty("transform")), Pe;
        }, {
          e: void 0,
          t: void 0
        }), Le;
      }
    }), Re), Me.addEventListener("click", _e), Fe.addEventListener("mouseleave", () => U()), Fe.addEventListener("mouseenter", Le => {
      re() || O({
        target: Le.currentTarget,
        content: ae(),
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: $u.BELOW
        }
      });
    }), Fe.style.setProperty("display", "flex"), Fe.style.setProperty("max-width", "100%"), Fe.style.setProperty("overflow", "hidden"), je(Fe, () => {
      const Le = ce(),
        qe = Math.max(Le.lastIndexOf("/"), Le.lastIndexOf("\\")),
        Ue = qe >= 0 ? Le.slice(0, qe) : "",
        Pe = qe >= 0 ? Le.slice(qe + 1) : Le;
      return [(() => {
        var Oe = dpv();
        return je(Oe, Pe), Oe;
      })(), Ie(Bt, {
        when: Ue,
        get children() {
          var Oe = hpv(),
            Je = Oe.firstChild,
            it = Je.firstChild;
          return Oe.style.setProperty("margin-left", "4px"), Oe.style.setProperty("direction", "rtl"), Oe.style.setProperty("text-align", "left"), Je.style.setProperty("direction", "ltr"), Je.style.setProperty("unicode-bidi", "embed"), je(Je, Ue, it), Oe;
        }
      })];
    }), je(we, Ie(Bt, {
      get when() {
        return t.resource.status === "added";
      },
      get children() {
        return tpv();
      }
    }), null), je(we, Ie(Bt, {
      get when() {
        return t.resource.status === "deleted";
      },
      get children() {
        return npv();
      }
    }), null), je(we, Ie(Bt, {
      get when() {
        return $() > 0;
      },
      get children() {
        var Le = ipv(),
          qe = Le.firstChild;
        return je(Le, $, null), Le;
      }
    }), null), je(we, Ie(Bt, {
      get when() {
        return H() > 0 && t.resource.status !== "added";
      },
      get children() {
        var Le = rpv(),
          qe = Le.firstChild;
        return je(Le, H, null), Le;
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return ee();
      },
      get children() {
        var Le = spv();
        return Le.style.setProperty("width", "16px"), Le.style.setProperty("height", "16px"), Le.style.setProperty("display", "flex"), Le.style.setProperty("justify-content", "center"), Le.style.setProperty("align-items", "center"), Le.style.setProperty("flex-shrink", "0"), Le.style.setProperty("margin-right", "8px"), je(Le, Ie(Efw, {})), Le;
      }
    }), null), je($e, Ie(Z_, {
      get codicon() {
        return yt.chatRounded;
      },
      hintText: "Add to Chat",
      onClick: Le => {
        Ee(Le);
      },
      iconClass: "!text-[13px]",
      style: {
        transform: "translate(-2px, 0px)"
      }
    }), null), je($e, Ie(Z_, {
      get codicon() {
        return yt.expander;
      },
      get hintText() {
        return T() ? "Show diff only" : "Show entire file";
      },
      onClick: ge,
      iconClass: "!text-[14px]"
    }), null), je($e, Ie(Bt, {
      get when() {
        return t.showUndo;
      },
      get children() {
        return Ie(Z_, {
          style: {
            height: "16px"
          },
          get codicon() {
            return yt.xTwo;
          },
          onClick: de,
          hintText: "Undo changes in this file",
          iconClass: "!text-[16px]"
        });
      }
    }), null), je($e, Ie(Bt, {
      get when() {
        return t.showKeep;
      },
      get children() {
        return Ie(Z_, {
          style: {
            height: "16px"
          },
          get codicon() {
            return yt.checkTwo;
          },
          onClick: ue,
          hintText: "Keep changes in this file",
          iconClass: "!text-[9px]"
        });
      }
    }), null), je(ye, Ie(Bt, {
      get when() {
        return !Y();
      },
      get children() {
        var Le = opv(),
          qe = Le.firstChild;
        return Le.style.setProperty("border-bottom-left-radius", "6px"), Le.style.setProperty("border-bottom-right-radius", "6px"), Le.style.setProperty("border", "1px solid var(--vscode-panel-border)"), Le.style.setProperty("border-top", "none"), Le.style.setProperty("overflow", "hidden"), td(Ue => n = Ue, qe), qe.style.setProperty("width", "100%"), qe.style.setProperty("box-sizing", "border-box"), Wn(Ue => {
          var Pe = _() || !f() ? "none" : "block",
            Oe = f() ? "block" : "none",
            Je = `${h()}px`;
          return Pe !== Ue.e && ((Ue.e = Pe) != null ? Le.style.setProperty("display", Pe) : Le.style.removeProperty("display")), Oe !== Ue.t && ((Ue.t = Oe) != null ? qe.style.setProperty("display", Oe) : qe.style.removeProperty("display")), Je !== Ue.a && ((Ue.a = Je) != null ? qe.style.setProperty("height", Je) : qe.style.removeProperty("height")), Ue;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Le;
      }
    }), null), je(ye, Ie(Bt, {
      get when() {
        return Kr(() => !!G())() && !_();
      },
      get children() {
        var Le = lpv(),
          qe = Le.firstChild;
        return Le.style.setProperty("border-bottom-left-radius", "6px"), Le.style.setProperty("border-bottom-right-radius", "6px"), Le.style.setProperty("border", "1px solid var(--vscode-panel-border)"), Le.style.setProperty("border-top", "none"), Le.style.setProperty("padding", "12px 16px"), Le.style.setProperty("font-size", "12px"), Le.style.setProperty("color", "var(--vscode-descriptionForeground)"), Le.style.setProperty("background-color", "var(--vscode-editor-background)"), je(Le, Ie(Bt, {
          get when() {
            return Q();
          },
          get children() {
            return [" ", "from", " ", (() => {
              var Ue = apv();
              return Ue.style.setProperty("font-family", "var(--monaco-monospace-font)"), Ue.style.setProperty("opacity", "0.8"), je(Ue, Q), Ue;
            })()];
          }
        }), null), Le;
      }
    }), null), Wn(Le => {
      var qe = `app-layout-multi-diff-item ${y() ? "isFocused" : ""} ${se() === "added" ? "is-added-file" : ""} ${se() === "deleted" ? "is-deleted-file" : ""}`,
        Ue = t.resource.modifiedUri?.toString() || t.resource.originalUri?.toString(),
        Pe = {
          "min-height": f() ? void 0 : "20px",
          height: "auto",
          overflow: f() ? "visible" : "hidden",
          ...t.style
        },
        Oe = !!_(),
        Je = !!_(),
        it = !!M(),
        rt = !!(t.showKeep || t.showUndo),
        Ke = !t.showKeep && !t.showUndo;
      return qe !== Le.e && Lr(ye, Le.e = qe), Ue !== Le.t && So(ye, "review-changes-resource-uri", Le.t = Ue), Le.a = Ka(ye, Pe, Le.a), Oe !== Le.o && Te.classList.toggle("is-collapsed", Le.o = Oe), Je !== Le.i && Ce.classList.toggle("is-collapsed", Le.i = Je), it !== Le.n && $e.classList.toggle("is-visible", Le.n = it), rt !== Le.s && $e.classList.toggle("has-review-actions", Le.s = rt), Ke !== Le.h && $e.classList.toggle("no-review-actions", Le.h = Ke), Le;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0
    }), ye;
  })();
}