function _nb(e) {
  const t = xr();
  let n,
    i,
    r = null,
    s = null,
    o = !1;
  const a = new We(),
    c = new on(),
    l = new on(),
    u = () => {
      const Ge = e.resource.goToFileUri || e.resource.modifiedUri || e.resource.originalUri;
      return Ge ? (LVt(t.workspaceContextService, Ge) ?? Ge.path).replace(/^\//, "").replace(/\/$/, "") : "Unknown";
    },
    h = () => {
      if (e.defaultCollapsed !== void 0) return e.defaultCollapsed;
      const Ge = u();
      return Cqh(Ge);
    },
    [p, g] = $t(500),
    [f, v] = $t(!1),
    [b, y] = $t(h()),
    [w, E] = $t(!1),
    [x, A] = $t(!1),
    [M, D] = $t(!1),
    [L, O] = $t(!1),
    [F, H] = $t(!1),
    {
      showHover: B,
      hideHover: G
    } = SB(300),
    j = SEt();
  sn(() => {
    e.resource.status === "deleted" && y(!0);
  });
  const {
      linesAdded: q,
      linesRemoved: z
    } = nbp(() => [e.resource]),
    Y = He(() => onb(e.resource.comments.get())),
    Z = He(() => {
      const Ge = q(),
        Xe = z();
      if (Ge === 0 && Xe === 0) return !1;
      const Be = e.resource.status;
      return Be === "modified" || Be === "renamed" ? !1 : Be === "added" || Be === "deleted" ? !0 : Ge > 0 && Xe === 0 || Ge === 0 && Xe > 0;
    }),
    X = He(() => Z() ? vY.Unified : e.diffViewMode),
    K = He(() => {
      if (e.resource.status !== "renamed") return !1;
      const Ge = e.resource.originalContents,
        Xe = e.resource.modifiedContents;
      return Ge !== void 0 && Xe !== void 0 ? Ge === Xe : !1;
    }),
    Q = He(() => K()),
    te = He(() => {
      if (e.resource.status !== "renamed" || !e.resource.originalUri) return;
      const Ge = e.resource.originalUri;
      return (LVt(t.workspaceContextService, Ge) ?? Ge.path).replace(/^\//, "").replace(/\/$/, "");
    }),
    ee = {
      expand: () => y(!1),
      collapse: () => y(!0),
      isCollapsed: () => b(),
      getTopForLineNumber: Ge => r ? r.getModifiedEditor().getTopForLineNumber(Ge) : s ? s.getTopForLineNumber(Ge) : 0,
      getScrollTop: () => r ? r.getModifiedEditor().getScrollTop() : s ? s.getScrollTop() : 0
    };
  sn(() => {
    e.ref && e.ref(ee);
  });
  const {
      isDirty: ne
    } = dnb(() => e.resource.modifiedUri || e.resource.originalUri),
    oe = mnb(() => e.resource.modifiedUri || e.resource.originalUri),
    ce = Bk(t.inlineDiffService.inlineDiffs),
    le = He(() => e.skipComposerContext ? !1 : ldl(t, t.composerDataService.selectedComposerHandle)),
    ue = He(() => e.resource.status ? e.resource.status : !e.resource.originalUri && e.resource.modifiedUri ? "added" : e.resource.originalUri && !e.resource.modifiedUri ? "deleted" : "modified");
  let de = [],
    pe;
  const fe = () => u(),
    me = () => {
      const Ge = e.resource.goToFileUri || e.resource.modifiedUri || e.resource.originalUri;
      if (!Ge) return "";
      let Xe = Ge;
      if (Ge.scheme === "git" && Ge.query) try {
        const Be = JSON.parse(Ge.query);
        typeof Be.path == "string" && (Xe = Ae.file(Be.path));
      } catch {}
      try {
        return t.labelService.getUriLabel(Xe, {
          relative: !1
        });
      } catch {
        return (Xe.path || "").replace(/\/$/, "");
      }
    },
    Ce = async Ge => {
      Ge.stopPropagation(), t.analyticsService.trackEvent("agent_layout.undo_clicked");
      try {
        const Xe = e.resource.goToFileUri || e.resource.modifiedUri || e.resource.originalUri;
        if (!Xe) return;
        const Be = t.diffChangeSourceRegistry.getDescriptorsForUri(Xe);
        for (const dt of Be) await t.diffChangeSourceRegistry.reject(dt.id, {
          close: !0
        });
        await t.textFileService.save(Xe, {
          skipSaveParticipants: !0
        });
      } catch {}
    },
    ye = async Ge => {
      Ge.stopPropagation(), t.analyticsService.trackEvent("agent_layout.keep_clicked");
      const Xe = t.composerDataService.selectedComposerId,
        Be = t.composerDataService.selectedComposerHandle;
      if (Be && t.composerDataService.getComposerData(Be)?.gitWorktree?.worktreePath) {
        await t.composerService.applyWorktreeToCurrentBranch(Xe);
        return;
      }
      try {
        const dt = e.resource.goToFileUri || e.resource.modifiedUri || e.resource.originalUri;
        if (!dt) return;
        const et = t.diffChangeSourceRegistry.getDescriptorsForUri(dt);
        for (const Qe of et) await t.diffChangeSourceRegistry.accept(Qe.id);
        await t.textFileService.save(dt, {
          skipSaveParticipants: !0
        });
      } catch {}
    },
    ke = () => {
      if (!o) {
        o = !0, (r || s) && e.onDiffEditorUnmount?.(e.resource), pe && (clearTimeout(pe), pe = void 0), a.clear(), c.clear(), l.clear();
        for (const Ge of de) try {
          Ge.dispose();
        } catch {}
        if (de = [], r) {
          const Ge = e.diffWidgets.indexOf(r);
          Ge > -1 && e.diffWidgets.splice(Ge, 1);
          const Xe = r;
          r = null;
          try {
            Xe.setModel(null);
          } catch {}
          try {
            Xe.dispose();
          } catch {}
          o = !1;
        } else if (s) {
          const Ge = s;
          s = null;
          try {
            Ge.setModel(null);
          } catch {}
          try {
            Ge.dispose();
          } catch {}
          o = !1;
        } else o = !1;
      }
    },
    Re = async () => {
      if ((r || s) && ke(), Q()) {
        A(!0), v(!0);
        return;
      }
      if (!n) return;
      A(!0);
      const Ge = document.createElement("div");
      for (Ge.style.height = "100%", Ge.style.width = "100%"; n.firstChild;) n.removeChild(n.firstChild);
      n.appendChild(Ge);
      const Xe = e.readonly ? [] : YC.getEditorContributions().filter(rt => rt.id !== Wrt.ID && rt.id !== "editor.contrib.findController"),
        Be = t.configurationService.getValue("editor.fontFamily") || "monospace",
        dt = t.configurationService.getValue("editor.fontSize"),
        et = t.configurationService.getValue("editor.lineNumbers") || "on",
        Qe = e.onReadonlyClick,
        lt = e.resource,
        xe = (rt, Ue) => {
          try {
            if (le()) return;
            const mt = rt.getPosition();
            if (!mt) return;
            const at = rt.getScrolledVisiblePosition(mt);
            if (!at) return;
            const Je = rt.getDomNode();
            if (!Je) return;
            const ht = Je.getBoundingClientRect(),
              Ot = ht.left + at.left,
              Tt = ht.top + at.top,
              Wt = mt.column,
              Ht = new dr("readonlyClick", "Edit in File", void 0, !0, async () => {
                Qe?.(lt, Ue, Wt);
              });
            t.contextMenuService.showContextMenu({
              getAnchor: () => ({
                x: Ot,
                y: Tt
              }),
              getActions: () => [Ht],
              autoSelectFirstItem: !0
            });
          } catch {}
        };
      if (ue() === "added") {
        const rt = t.instantiationService.createInstance(Ow, Ge, {
          lineNumbers: et === "off" ? "off" : "on",
          stickyScroll: {
            enabled: !1
          },
          glyphMargin: e.showGlyphMargin ?? !1,
          minimap: {
            enabled: !1
          },
          scrollBeyondLastLine: !1,
          hover: {
            enabled: !0
          },
          automaticLayout: !0,
          fontFamily: Be,
          fontSize: dt,
          readOnly: e.readonly || !1,
          scrollbar: {
            vertical: "hidden",
            horizontal: "auto",
            ignoreHorizontalScrollbarInContentHeight: !0,
            alwaysConsumeMouseWheel: !1
          },
          commentOnLineNumbers: !1
        }, {
          isSimpleWidget: !1,
          contributions: Xe,
          isAddedMultiDiffEditor: !0
        });
        s = rt;
        try {
          if (e.resource.modifiedUri) {
            const Ue = await e.resource.modifiedModel;
            if (!q_p(s, rt, o)) return;
            const mt = Ue.object.textEditorModel;
            if (rt.setModel(mt), g(rt.getContentHeight()), v(!0), e.onDiffEditorMount?.(e.resource, rt, void 0), e.showOnlyCommentAreas && Y() && Y().length > 0) {
              const ht = mt.getLineCount(),
                Ot = gpr(Y(), ht);
              Ot.length > 0 && rt.setHiddenAreas(Ot, "discussions-view");
            }
            e.registerSingleEditor?.(e.resource.modifiedUri?.toString(), rt);
            const at = rt.onDidContentSizeChange(() => {
              g(rt.getContentHeight());
            });
            if (de.push(at), e.readonly && e.onReadonlyClick) {
              const ht = e.onReadonlyClick,
                Ot = e.resource,
                Tt = (Pt, Kt, gt) => {
                  if (le()) return;
                  const st = new dr("readonlyClick", "Edit in File", void 0, !0, async () => {
                    ht?.(Ot, Kt, gt);
                  });
                  t.contextMenuService.showContextMenu({
                    getAnchor: () => ({
                      x: Pt.posx,
                      y: Pt.posy
                    }),
                    getActions: () => [st],
                    autoSelectFirstItem: !0
                  });
                },
                Wt = rt.onContextMenu(Pt => {
                  Pt.event.preventDefault(), Pt.event.stopPropagation();
                  const Kt = Pt.target.position;
                  if (!Kt) return;
                  const gt = Kt.lineNumber,
                    st = Kt.column;
                  Tt(Pt.event, gt, st);
                });
              de.push(Wt);
              const Ht = rt.onKeyDown(Pt => {
                if (Pt.browserEvent.key === "Enter" && (Pt.browserEvent.metaKey || Pt.browserEvent.ctrlKey)) {
                  Pt.browserEvent.preventDefault(), Pt.browserEvent.stopPropagation();
                  return;
                }
                const Kt = Pt.browserEvent.key && Pt.browserEvent.key.length === 1 && !Pt.browserEvent.ctrlKey && !Pt.browserEvent.metaKey && !Pt.browserEvent.altKey,
                  gt = Pt.browserEvent.key === "Backspace" || Pt.browserEvent.key === "Delete";
                if (Kt || gt) {
                  const st = rt.getPosition();
                  st && (Pt.browserEvent.preventDefault(), Pt.browserEvent.stopPropagation(), xe(rt, st.lineNumber));
                }
              });
              de.push(Ht);
            }
            if (e.onReadonlyClick) {
              const ht = rt.onMouseDown(Ot => {
                if (!Ot.event.metaKey && !Ot.event.ctrlKey) return;
                const Tt = Ot.target.position;
                Tt && (Ot.event.preventDefault(), Ot.event.stopPropagation(), Qe?.(lt, Tt.lineNumber, Tt.column));
              });
              de.push(ht);
            }
            const Je = e.resource.lineCommentHandler;
            if (Je) {
              const ht = e.resource,
                Ot = (() => {
                  const Pt = ht.goToFileUri || ht.modifiedUri || ht.originalUri;
                  return Pt ? (LVt(t.workspaceContextService, Pt) ?? Pt.path).replace(/^\//, "") : "";
                })();
              let Tt = null;
              const Wt = rt.onMouseDown(Pt => {
                if (Tt = null, Pt.target.type === 3) {
                  const Kt = Pt.target.range;
                  Kt && Pt.event.leftButton && (Tt = {
                    lineNumber: Kt.startLineNumber
                  }, Pt.event.preventDefault(), Pt.event.stopPropagation());
                }
              });
              de.push(Wt);
              const Ht = rt.onMouseUp(Pt => {
                if (!Tt) return;
                const Kt = Tt.lineNumber;
                Tt = null;
                const gt = Pt.target.range;
                if (!gt) return;
                const st = gt.startLineNumber,
                  tt = Math.min(Kt, st),
                  St = Math.max(Kt, st);
                Je(rt, Ot, tt, St);
              });
              de.push(Ht);
            }
          }
        } catch {}
        return;
      }
      if (ue() === "deleted") {
        const rt = t.instantiationService.createInstance(Ow, Ge, {
          lineNumbers: et === "off" ? "off" : "on",
          stickyScroll: {
            enabled: !1
          },
          glyphMargin: e.showGlyphMargin ?? !1,
          readOnly: !0,
          minimap: {
            enabled: !1
          },
          scrollBeyondLastLine: !1,
          hover: {
            enabled: !0
          },
          automaticLayout: !0,
          fontFamily: Be,
          fontSize: dt,
          scrollbar: {
            vertical: "hidden",
            horizontal: "auto",
            ignoreHorizontalScrollbarInContentHeight: !0,
            alwaysConsumeMouseWheel: !1
          },
          commentOnLineNumbers: !1
        }, {
          isSimpleWidget: !1,
          contributions: Xe,
          isDeletedMultiDiffEditor: !0
        });
        s = rt;
        try {
          if (e.resource.originalUri) {
            const Ue = await e.resource.originalModel;
            if (!q_p(s, rt, o)) return;
            const mt = Ue.object.textEditorModel;
            rt.setModel(mt), g(rt.getContentHeight()), v(!0), e.onDiffEditorMount?.(e.resource, rt, void 0), e.registerSingleEditor?.(e.resource.originalUri?.toString(), rt);
            const at = rt.onDidContentSizeChange(() => {
              g(rt.getContentHeight());
            });
            de.push(at);
          }
        } catch {}
        return;
      }
      r = t.instantiationService.createInstance(hN, Ge, {
        lineNumbers: et === "off" ? "off" : "on",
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
        glyphMargin: e.showGlyphMargin ?? !1,
        renderSideBySide: X() === vY.Split,
        useInlineViewWhenSpaceIsLimited: !1,
        minimap: {
          enabled: !1
        },
        scrollBeyondLastLine: !1,
        hover: {
          enabled: !0
        },
        readOnly: e.readonly || !1,
        overflowWidgetsDomNode: e.overflowAnchorEl,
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
        fontFamily: Be,
        fontSize: dt
      }, {
        originalEditor: {
          isSimpleWidget: !0,
          contributions: Xe,
          hideLineNumbers: X() !== vY.Split || et === "off"
        },
        modifiedEditor: {
          isSimpleWidget: !1,
          contributions: Xe,
          isMultiDiffEditor: !0
        }
      }), e.addDiffWidget(r);
      try {
        if (!r || o) return;
        const rt = await e.resource.originalModel,
          Ue = await e.resource.modifiedModel;
        if (!rt && !Ue) r.setModel(null);else {
          let st = null;
          (!rt || !Ue) && (st = t.modelService.createModel("", null, void 0, !1, !0, !0), de.push({
            dispose: () => {
              try {
                st?.dispose();
              } catch {}
            }
          })), r.setModel({
            original: rt?.object.textEditorModel || st,
            modified: Ue?.object.textEditorModel || st
          });
        }
        if (rt && rt.object.textEditorModel?.getValueLength() === 0 && v(!0), r && rt && e.resource.modifiedUri && !e.resource.skipInlineDiffSync) {
          const st = rt?.object.textEditorModel,
            tt = e.resource.modifiedUri.toString(),
            St = (In, Nn) => (In.length > 0 && In[In.length - 1] === "" ? Array.from(In).slice(0, -1) : Array.from(In)).join(Nn),
            kt = async (In, Nn, Ln) => {
              if (!r || o || !rt) return;
              const Ni = st.getEOL(),
                Hi = St(Ln, Ni),
                Qn = {
                  startLineNumber: In,
                  startColumn: 1,
                  endLineNumber: Nn,
                  endColumn: Nn <= st.getLineCount() ? st.getLineMaxColumn(Nn) : 1
                };
              st.pushEditOperations([], [{
                range: Qn,
                text: Hi
              }], () => null);
            },
            bt = (In, Nn) => {
              const Ln = Math.min(In.length, Nn.length);
              let Ni = -1,
                Hi = -1;
              for (let Qn = 0; Qn < Ln; Qn++) if (In[Qn] !== Nn[Qn]) {
                Ni = Qn;
                break;
              }
              for (let Qn = 0; Qn < Ln; Qn++) {
                const Bn = In.length - 1 - Qn,
                  Ti = Nn.length - 1 - Qn;
                if (Bn >= 0 && Ti >= 0 && In[Bn] !== Nn[Ti]) {
                  Hi = Math.max(Bn, Ti);
                  break;
                }
              }
              return In.length !== Nn.length && (Ni === -1 && (Ni = Ln), Hi = Math.max(In.length - 1, Nn.length - 1)), Ni !== -1 ? {
                firstDiff: Ni,
                lastDiff: Hi
              } : null;
            },
            Bt = () => {
              if (!rt) return [];
              const In = [],
                Nn = st.getLineCount();
              for (let Ln = 1; Ln <= Nn; Ln++) In.push(st.getLineContent(Ln));
              return In;
            },
            Xt = In => {
              if (!rt || In.length === 0) return null;
              const Nn = st.getLineCount();
              for (let Ln = 1; Ln <= Nn - In.length + 1; Ln++) if (In.every((Hi, Qn) => st.getLineContent(Ln + Qn) === Hi)) return Ln;
              return null;
            },
            tn = async (In, Nn) => {
              if (!(!r || o || !rt)) try {
                if (Nn) {
                  await kt(Nn.startLineNumber, Nn.endLineNumber, Nn.newLines);
                  return;
                }
                const Ln = Bt(),
                  Ni = bt(Ln, In);
                if (Ni) {
                  const {
                      firstDiff: Hi,
                      lastDiff: Qn
                    } = Ni,
                    Bn = Array.from(In).slice(Hi, Qn + 1);
                  await kt(Hi + 1, Math.min(Qn + 1, st.getLineCount()), Bn);
                }
              } catch {}
            };
          try {
            const Nn = t.inlineDiffService.inlineDiffs.nonReactive().find(Ln => Ln.uri.toString() === tt);
            Nn && (await tn(Nn.originalTextLines));
          } catch {}
          const ln = t.inlineDiffService.onDidAcceptPartialDiff(async In => {
            if (In.inlineDiff.uri.toString() !== tt || !r || o) return;
            const {
              accepted: Nn,
              rejected: Ln
            } = In.change;
            if (Ln.length > 0 && rt) {
              const Ni = Xt(Ln);
              if (Ni !== null) {
                await tn(In.inlineDiff.originalTextLines, {
                  startLineNumber: Ni,
                  endLineNumber: Ni + Ln.length - 1,
                  newLines: Nn
                });
                return;
              }
            }
            await tn(In.inlineDiff.originalTextLines);
          });
          de.push(ln);
          const an = t.inlineDiffService.onDidRejectPartialDiff(In => {
            In.inlineDiff.uri.toString();
          });
          de.push(an);
          const pn = t.inlineDiffService.inlineDiffs.event(async () => {
            if (!(!r || o || !rt)) try {
              const Nn = t.inlineDiffService.inlineDiffs.nonReactive().find(Ln => Ln.uri.toString() === tt);
              Nn && (await tn(Nn.originalTextLines));
            } catch {}
          });
          de.push(pn);
        }
        if (r && r.waitForDiff && (await r.waitForDiff()), !r || o) return;
        if (M() ? r.showAllUnchangedRegions() : r.collapseAllUnchangedRegions(), r.revealFirstDiff(), e.showOnlyCommentAreas && Y() && Y().length > 0) {
          r.showAllUnchangedRegions();
          const st = r.getModifiedEditor(),
            tt = st.getModel();
          if (tt) {
            const St = tt.getLineCount(),
              kt = gpr(Y(), St);
            kt.length > 0 && st.setHiddenAreas(kt, "discussions-view");
          }
          st.revealLineInCenter(Y()[0]);
        }
        if (!r || o) return;
        const mt = r.getModifiedEditor(),
          at = () => {
            if (!r || o) return;
            const st = mt.getContentHeight();
            typeof st == "number" && st > 0 && g(st);
          };
        at();
        const Je = mt.onDidContentSizeChange(() => at());
        de.push(Je);
        const ht = mt.onDidChangeModelContent(async () => {
          !r || o || (pe && clearTimeout(pe), pe = setTimeout(async () => {
            if (!(!r || o)) try {
              if (await r.waitForDiff(), !r || o) return;
              !(mt.hasTextFocus() || r.getOriginalEditor().hasTextFocus()) && !M() && r.collapseAllUnchangedRegions(), at();
            } catch {}
          }, 500));
        });
        if (de.push(ht), !r || o) return;
        const Ot = r.getOriginalEditor(),
          Tt = () => {
            try {
              if (!r || o) {
                E(!1);
                return;
              }
              const st = mt.hasTextFocus() || Ot.hasTextFocus();
              E(!!st);
            } catch {
              E(!1);
            }
          };
        Tt();
        const Wt = mt.onDidFocusEditorText(() => E(!0)),
          Ht = mt.onDidBlurEditorText(() => Tt()),
          Pt = Ot.onDidFocusEditorText(() => E(!0)),
          Kt = Ot.onDidBlurEditorText(() => Tt());
        if (de.push(Wt, Ht, Pt, Kt), e.readonly && e.onReadonlyClick && r && !o) {
          const st = r.getModifiedEditor(),
            tt = r.getOriginalEditor(),
            St = e.onReadonlyClick,
            kt = e.resource,
            bt = (an, pn, In) => {
              if (le()) return;
              const Nn = new dr("readonlyClick", "Edit in File", void 0, !0, async () => {
                St?.(kt, pn, In);
              });
              t.contextMenuService.showContextMenu({
                getAnchor: () => ({
                  x: an.posx,
                  y: an.posy
                }),
                getActions: () => [Nn],
                autoSelectFirstItem: !0
              });
            },
            Bt = st.onContextMenu(an => {
              an.event.preventDefault(), an.event.stopPropagation();
              const pn = an.target.position;
              if (!pn) return;
              const In = pn.lineNumber,
                Nn = pn.column;
              bt(an.event, In, Nn);
            });
          de.push(Bt);
          const Xt = tt.onContextMenu(an => {
            an.event.preventDefault(), an.event.stopPropagation();
            const pn = an.target.position;
            if (!pn) return;
            const In = pn.lineNumber,
              Nn = pn.column;
            bt(an.event, In, Nn);
          });
          de.push(Xt);
          const tn = st.onKeyDown(an => {
            if (an.browserEvent.key === "Enter" && (an.browserEvent.metaKey || an.browserEvent.ctrlKey)) {
              an.browserEvent.preventDefault(), an.browserEvent.stopPropagation();
              return;
            }
            const pn = an.browserEvent.key && an.browserEvent.key.length === 1 && !an.browserEvent.ctrlKey && !an.browserEvent.metaKey && !an.browserEvent.altKey,
              In = an.browserEvent.key === "Backspace" || an.browserEvent.key === "Delete";
            if (pn || In) {
              const Nn = st.getPosition();
              Nn && (an.browserEvent.preventDefault(), an.browserEvent.stopPropagation(), xe(st, Nn.lineNumber));
            }
          });
          de.push(tn);
          const ln = tt.onKeyDown(an => {
            if (an.browserEvent.key === "Enter" && (an.browserEvent.metaKey || an.browserEvent.ctrlKey)) {
              an.browserEvent.preventDefault(), an.browserEvent.stopPropagation();
              return;
            }
            const pn = an.browserEvent.key && an.browserEvent.key.length === 1 && !an.browserEvent.ctrlKey && !an.browserEvent.metaKey && !an.browserEvent.altKey,
              In = an.browserEvent.key === "Backspace" || an.browserEvent.key === "Delete";
            if (pn || In) {
              const Nn = tt.getPosition();
              Nn && (an.browserEvent.preventDefault(), an.browserEvent.stopPropagation(), xe(tt, Nn.lineNumber));
            }
          });
          de.push(ln);
        }
        if (e.onReadonlyClick && r && !o) {
          const st = r.getModifiedEditor(),
            tt = r.getOriginalEditor(),
            St = st.onMouseDown(bt => {
              if (!bt.event.metaKey && !bt.event.ctrlKey) return;
              const Bt = bt.target.position;
              Bt && (bt.event.preventDefault(), bt.event.stopPropagation(), Qe?.(lt, Bt.lineNumber, Bt.column));
            });
          de.push(St);
          const kt = tt.onMouseDown(bt => {
            if (!bt.event.metaKey && !bt.event.ctrlKey) return;
            const Bt = bt.target.position;
            Bt && (bt.event.preventDefault(), bt.event.stopPropagation(), Qe?.(lt, Bt.lineNumber, Bt.column));
          });
          de.push(kt);
        }
        const gt = e.resource.lineCommentHandler;
        if (gt && r && !o) {
          const st = r.getModifiedEditor(),
            tt = e.resource,
            St = (() => {
              const Xt = tt.goToFileUri || tt.modifiedUri || tt.originalUri;
              return Xt ? (LVt(t.workspaceContextService, Xt) ?? Xt.path).replace(/^\//, "") : "";
            })();
          let kt = null;
          const bt = st.onMouseDown(Xt => {
            if (kt = null, Xt.target.type === 3) {
              const tn = Xt.target.range;
              tn && Xt.event.leftButton && (kt = {
                lineNumber: tn.startLineNumber
              }, Xt.event.preventDefault(), Xt.event.stopPropagation());
            }
          });
          de.push(bt);
          const Bt = st.onMouseUp(Xt => {
            if (!kt) return;
            const tn = kt.lineNumber;
            kt = null;
            const ln = Xt.target.range;
            if (!ln) return;
            const an = ln.startLineNumber,
              pn = Math.min(tn, an),
              In = Math.max(tn, an);
            gt(st, St, pn, In);
          });
          de.push(Bt);
        }
        r && !o ? (r.layout(), v(!0), a.add(BF(() => {
          if (r && !o) {
            r.layout();
            const st = r.getModifiedEditor();
            e.onDiffEditorMount?.(e.resource, st, r);
          }
        }))) : v(!0);
      } catch {}
    };
  Rn(() => {
    ke(), c.dispose(), l.dispose(), a.dispose();
  });
  let Ne;
  const Ke = () => `${e.resource.originalUri?.toString() || "null"}_${e.resource.modifiedUri?.toString() || "null"}`;
  sn(() => {
    const Ge = Ke();
    if (Ne === Ge) return;
    Ne = Ge;
    const Xe = e.getIsVisible ? e.getIsVisible() : !0;
    !b() && Xe && (!x() && e.getIsVisible !== void 0 ? (c.clear(), l.clear(), c.value = BF(() => {
      o || (l.value = BF(() => {
        if (o) return;
        (e.getIsVisible ? e.getIsVisible() : !0) && Re();
      }));
    })) : Re());
  }), sn(() => {
    const Ge = b(),
      Xe = e.getIsVisible ? e.getIsVisible() : !0;
    !Ge && Xe && !r && !s && Ne !== void 0 ? Re() : !Xe && (r || s) && !x() ? ke() : Ge && Xe && v(!0);
  }), il(() => {
    if (e.onIntersectionObserve && i && (i.setAttribute("data-resource-key", t.reviewChangesService.getResourceKey(e.resource, e.diffViewMode)), e.onIntersectionObserve(i)), !i) return;
    const Ge = async Xe => {
      if (!r && !s) return;
      let Be = !1;
      if (s ? Be = s.hasTextFocus() : r && (Be = r.getModifiedEditor().hasTextFocus() || r.getOriginalEditor().hasTextFocus()), !Be) return;
      const dt = new Cu(Xe),
        et = t.keybindingService.softDispatch(dt, dt.target, !0);
      if (!(et.kind !== 2 || et.commandId !== "workbench.action.files.save")) {
        Xe.preventDefault();
        try {
          const Qe = e.resource.modifiedUri || e.resource.goToFileUri;
          if (!Qe) return;
          await t.textFileService.save(Qe, {
            skipSaveParticipants: !0
          });
        } catch {}
      }
    };
    window.addEventListener("keydown", Ge, !0), Rn(() => {
      window.removeEventListener("keydown", Ge, !0);
    });
  });
  const qe = async Ge => {
      Ge.stopPropagation(), b() && y(!1), D(Xe => !Xe);
      try {
        if (s) {
          if (e.showOnlyCommentAreas && Y() && Y().length > 0) {
            const Xe = s.getModel();
            if (Xe) if (M()) s.setHiddenAreas([], "discussions-view");else {
              const Be = Xe.getLineCount(),
                dt = gpr(Y(), Be);
              s.setHiddenAreas(dt, "discussions-view");
            }
          }
          return;
        }
        if (r && !o) {
          const Xe = r.getModifiedEditor(),
            Be = e.showOnlyCommentAreas && Y() && Y().length > 0;
          if (M()) r.showAllUnchangedRegions(), Xe.setHiddenAreas([], "discussions-view");else if (Be) {
            r.showAllUnchangedRegions();
            const dt = Xe.getModel();
            if (dt && Y()) {
              const et = dt.getLineCount(),
                Qe = gpr(Y(), et);
              Xe.setHiddenAreas(Qe, "discussions-view");
            }
          } else r.collapseAllUnchangedRegions();
        }
      } catch {}
    },
    je = async Ge => {
      if (le()) return;
      const Xe = e.resource.goToFileUri || e.resource.modifiedUri || e.resource.originalUri;
      if (Xe) {
        let Be = 1;
        if (s) Be = 1;else if (r && !b() && !o) try {
          if (await r.waitForDiff(), !r || o) Be = 1;else {
            const et = r.getLineChanges();
            if (et && et.length > 0) {
              const Qe = et[0];
              Qe.modifiedStartLineNumber > 0 && (Be = Qe.modifiedStartLineNumber);
            }
          }
        } catch {
          Be = 1;
        }
        const dt = Ge.altKey === !0;
        t.editorService.openEditor({
          resource: Xe,
          options: {
            pinned: !0,
            selection: {
              startLineNumber: Be,
              startColumn: 1
            }
          }
        }, dt ? cb : void 0);
      }
    },
    it = async Ge => {
      Ge?.preventDefault(), Ge?.stopPropagation();
      try {
        const Xe = await fnb(e.resource, t.fileService);
        if (!Xe || Xe.diffText.trim().length === 0) {
          t.notificationService.warn("No diff content available to mention.");
          return;
        }
        const Be = Ge?.metaKey || Ge?.ctrlKey;
        let dt = Be ? void 0 : t.composerDataService.selectedComposerId,
          et = Be ? void 0 : t.composerDataService.selectedComposerHandle;
        if (!dt) {
          const rt = await t.composerService.createComposer({
            partialState: {
              unifiedMode: "agent"
            },
            openInNewTab: !1
          });
          if (dt = rt?.composerId, et = rt?.weakHandle, !dt) {
            t.notificationService.error("Failed to create a new chat.");
            return;
          }
          await t.composerService.openComposer(dt, {
            view: "pane"
          });
        }
        const Qe = t.workspaceContextService.asRelativePath(Xe.uri) ?? Xe.uri.path ?? Xe.uri.toString(),
          lt = {
            prUrl: "",
            filePath: Qe,
            startLine: Xe.startLine,
            endLine: Xe.endLine,
            diffContent: Xe.diffText
          },
          xe = Ctb({
            filePath: Qe,
            labelName: Qe.split("/").at(-1) ?? Qe,
            startLine: Xe.startLine,
            endLine: Xe.endLine,
            diffText: Xe.diffText,
            payload: {
              case: "gitPRDiffSelection",
              prUrl: "",
              filePath: Qe,
              startLine: Xe.startLine,
              endLine: Xe.endLine,
              diffContent: Xe.diffText
            }
          });
        et && FZt({
          composerEventService: t.composerEventService,
          cursorIgnoreService: t.cursorIgnoreService,
          composerHandle: et
        }, [xe]), t.composerContextService.addContext({
          composerHandle: et,
          contextType: "gitPRDiffSelections",
          value: lt,
          shouldShowPreview: !0
        }), t.composerService.handleOpenComposer(dt, {
          focusMainInputBox: !0
        });
      } catch {
        t.notificationService.error("Failed to attach diff mention. Check logs for details.");
      }
    };
  return (() => {
    var Ge = mbp(),
      Xe = Ge.firstChild,
      Be = Xe.firstChild,
      dt = Be.firstChild,
      et = dt.firstChild,
      Qe = et.firstChild,
      lt = Qe.firstChild,
      xe = Qe.nextSibling,
      rt = dt.nextSibling;
    return Ge.addEventListener("mouseleave", () => H(!1)), Ge.addEventListener("mouseenter", () => H(!0)), ou(Ue => i = Ue, Ge), Be.addEventListener("mouseleave", () => O(!1)), Be.addEventListener("mouseenter", () => O(!0)), dt.addEventListener("click", je), Fe(dt, _e(Dt, {
      get when() {
        return L();
      },
      get fallback() {
        return [_e(Dt, {
          get when() {
            return j();
          },
          get children() {
            var Ue = gbp();
            return Fe(Ue, _e(Epe, {
              get fileName() {
                return fe();
              },
              get workspaceContextService() {
                return t.workspaceContextService;
              },
              get modelService() {
                return t.modelService;
              },
              get languageService() {
                return t.languageService;
              },
              innerClass: "app-layout-multi-diff-icon-override"
            })), Ue;
          }
        }), _e(Dt, {
          get when() {
            return !j();
          },
          get children() {
            var Ue = bHo(),
              mt = Ue.firstChild,
              at = mt.firstChild;
            return Ue.addEventListener("mouseleave", () => G()), Ue.addEventListener("mouseenter", Je => {
              B({
                target: Je.currentTarget,
                content: b() ? "Expand" : "Collapse",
                appearance: {
                  compact: !0,
                  showPointer: !0,
                  skipFadeInAnimation: !0
                },
                position: {
                  hoverPosition: Al.BELOW
                }
              });
            }), Ue.addEventListener("click", Je => {
              Je.stopPropagation(), Je.preventDefault(), (Je.altKey || Je.metaKey) && e.parentRef ? b() ? e.parentRef.expandAll() : e.parentRef.collapseAll() : y(!b());
            }), Ue.style.setProperty("cursor", "pointer"), at.style.setProperty("font-size", "18px"), at.style.setProperty("color", "var(--cursor-icon-secondary)"), Dn(Je => {
              var ht = Ft.asClassName(Oe.chevronRight),
                Ot = b() ? void 0 : "rotate(90deg)";
              return ht !== Je.e && Ki(at, Je.e = ht), Ot !== Je.t && ((Je.t = Ot) != null ? at.style.setProperty("transform", Ot) : at.style.removeProperty("transform")), Je;
            }, {
              e: void 0,
              t: void 0
            }), Ue;
          }
        })];
      },
      get children() {
        var Ue = bHo(),
          mt = Ue.firstChild,
          at = mt.firstChild;
        return Ue.addEventListener("mouseleave", () => G()), Ue.addEventListener("mouseenter", Je => {
          B({
            target: Je.currentTarget,
            content: b() ? "Expand" : "Collapse",
            appearance: {
              compact: !0,
              showPointer: !0,
              skipFadeInAnimation: !0
            },
            position: {
              hoverPosition: Al.BELOW
            }
          });
        }), Ue.addEventListener("click", Je => {
          Je.stopPropagation(), Je.preventDefault(), (Je.altKey || Je.metaKey) && e.parentRef ? b() ? e.parentRef.expandAll() : e.parentRef.collapseAll() : y(!b());
        }), Ue.style.setProperty("cursor", "pointer"), at.style.setProperty("font-size", "18px"), at.style.setProperty("color", "var(--cursor-icon-secondary)"), Dn(Je => {
          var ht = Ft.asClassName(Oe.chevronRight),
            Ot = b() ? void 0 : "rotate(90deg)";
          return ht !== Je.e && Ki(at, Je.e = ht), Ot !== Je.t && ((Je.t = Ot) != null ? at.style.setProperty("transform", Ot) : at.style.removeProperty("transform")), Je;
        }, {
          e: void 0,
          t: void 0
        }), Ue;
      }
    }), et), Qe.addEventListener("click", je), lt.addEventListener("mouseleave", () => G()), lt.addEventListener("mouseenter", Ue => {
      le() || B({
        target: Ue.currentTarget,
        content: me(),
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: Al.BELOW
        }
      });
    }), lt.style.setProperty("display", "flex"), lt.style.setProperty("max-width", "100%"), lt.style.setProperty("overflow", "hidden"), Fe(lt, () => {
      const Ue = fe(),
        mt = Math.max(Ue.lastIndexOf("/"), Ue.lastIndexOf("\\")),
        at = mt >= 0 ? Ue.slice(0, mt) : "",
        Je = mt >= 0 ? Ue.slice(mt + 1) : Ue;
      return [(() => {
        var ht = fbp();
        return Fe(ht, Je), ht;
      })(), _e(Dt, {
        when: at,
        get children() {
          var ht = vbp(),
            Ot = ht.firstChild,
            Tt = Ot.firstChild;
          return ht.style.setProperty("margin-left", "4px"), ht.style.setProperty("direction", "rtl"), ht.style.setProperty("text-align", "left"), Ot.style.setProperty("direction", "ltr"), Ot.style.setProperty("unicode-bidi", "embed"), Fe(Ot, at, Tt), ht;
        }
      })];
    }), Fe(xe, _e(Dt, {
      get when() {
        return e.resource.status === "added";
      },
      get children() {
        return obp();
      }
    }), null), Fe(xe, _e(Dt, {
      get when() {
        return e.resource.status === "deleted";
      },
      get children() {
        return abp();
      }
    }), null), Fe(xe, _e(Dt, {
      get when() {
        return q() > 0;
      },
      get children() {
        var Ue = cbp(),
          mt = Ue.firstChild;
        return Fe(Ue, q, null), Ue;
      }
    }), null), Fe(xe, _e(Dt, {
      get when() {
        return z() > 0 && e.resource.status !== "added";
      },
      get children() {
        var Ue = lbp(),
          mt = Ue.firstChild;
        return Fe(Ue, z, null), Ue;
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return ne();
      },
      get children() {
        var Ue = ubp();
        return Ue.style.setProperty("width", "16px"), Ue.style.setProperty("height", "16px"), Ue.style.setProperty("display", "flex"), Ue.style.setProperty("justify-content", "center"), Ue.style.setProperty("align-items", "center"), Ue.style.setProperty("flex-shrink", "0"), Ue.style.setProperty("margin-right", "8px"), Fe(Ue, _e(lnb, {})), Ue;
      }
    }), null), Fe(rt, _e(bv, {
      get codicon() {
        return Oe.chatRounded;
      },
      hintText: "Add to Chat",
      onClick: Ue => {
        it(Ue);
      },
      iconClass: "!text-[13px]",
      style: {
        transform: "translate(-2px, 0px)"
      }
    }), null), Fe(rt, _e(bv, {
      get codicon() {
        return Oe.expander;
      },
      get hintText() {
        return M() ? "Show diff only" : "Show entire file";
      },
      onClick: qe,
      iconClass: "!text-[14px]"
    }), null), Fe(rt, _e(Dt, {
      get when() {
        return e.showUndo;
      },
      get children() {
        return _e(bv, {
          style: {
            height: "16px"
          },
          get codicon() {
            return Oe.xTwo;
          },
          onClick: Ce,
          hintText: "Undo changes in this file",
          iconClass: "!text-[16px]"
        });
      }
    }), null), Fe(rt, _e(Dt, {
      get when() {
        return e.showKeep;
      },
      get children() {
        return _e(bv, {
          style: {
            height: "16px"
          },
          get codicon() {
            return Oe.checkTwo;
          },
          onClick: ye,
          hintText: "Keep changes in this file",
          iconClass: "!text-[9px]"
        });
      }
    }), null), Fe(Ge, _e(Dt, {
      get when() {
        return !Q();
      },
      get children() {
        var Ue = dbp(),
          mt = Ue.firstChild;
        return Ue.style.setProperty("border-bottom-left-radius", "6px"), Ue.style.setProperty("border-bottom-right-radius", "6px"), Ue.style.setProperty("border", "1px solid var(--vscode-panel-border)"), Ue.style.setProperty("border-top", "none"), Ue.style.setProperty("overflow", "hidden"), ou(at => n = at, mt), mt.style.setProperty("width", "100%"), mt.style.setProperty("box-sizing", "border-box"), Dn(at => {
          var Je = b() || !f() ? "none" : "block",
            ht = f() ? "block" : "none",
            Ot = `${p()}px`;
          return Je !== at.e && ((at.e = Je) != null ? Ue.style.setProperty("display", Je) : Ue.style.removeProperty("display")), ht !== at.t && ((at.t = ht) != null ? mt.style.setProperty("display", ht) : mt.style.removeProperty("display")), Ot !== at.a && ((at.a = Ot) != null ? mt.style.setProperty("height", Ot) : mt.style.removeProperty("height")), at;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Ue;
      }
    }), null), Fe(Ge, _e(Dt, {
      get when() {
        return Wr(() => !!K())() && !b();
      },
      get children() {
        var Ue = pbp(),
          mt = Ue.firstChild;
        return Ue.style.setProperty("border-bottom-left-radius", "6px"), Ue.style.setProperty("border-bottom-right-radius", "6px"), Ue.style.setProperty("border", "1px solid var(--vscode-panel-border)"), Ue.style.setProperty("border-top", "none"), Ue.style.setProperty("padding", "12px 16px"), Ue.style.setProperty("font-size", "12px"), Ue.style.setProperty("color", "var(--vscode-descriptionForeground)"), Ue.style.setProperty("background-color", "var(--vscode-editor-background)"), Fe(Ue, _e(Dt, {
          get when() {
            return te();
          },
          get children() {
            return [" ", "from", " ", (() => {
              var at = hbp();
              return at.style.setProperty("font-family", "var(--monaco-monospace-font)"), at.style.setProperty("opacity", "0.8"), Fe(at, te), at;
            })()];
          }
        }), null), Ue;
      }
    }), null), Dn(Ue => {
      var mt = `app-layout-multi-diff-item ${w() ? "isFocused" : ""} ${ue() === "added" ? "is-added-file" : ""} ${ue() === "deleted" ? "is-deleted-file" : ""}`,
        at = e.resource.modifiedUri?.toString() || e.resource.originalUri?.toString(),
        Je = {
          "min-height": f() ? void 0 : "20px",
          height: "auto",
          overflow: f() ? "visible" : "hidden",
          ...e.style
        },
        ht = !!b(),
        Ot = !!b(),
        Tt = !!F(),
        Wt = !!(e.showKeep || e.showUndo),
        Ht = !e.showKeep && !e.showUndo;
      return mt !== Ue.e && Ki(Ge, Ue.e = mt), at !== Ue.t && Bs(Ge, "review-changes-resource-uri", Ue.t = at), Ue.a = Oa(Ge, Je, Ue.a), ht !== Ue.o && Xe.classList.toggle("is-collapsed", Ue.o = ht), Ot !== Ue.i && Be.classList.toggle("is-collapsed", Ue.i = Ot), Tt !== Ue.n && rt.classList.toggle("is-visible", Ue.n = Tt), Wt !== Ue.s && rt.classList.toggle("has-review-actions", Ue.s = Wt), Ht !== Ue.h && rt.classList.toggle("no-review-actions", Ue.h = Ht), Ue;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0
    }), Ge;
  })();
}