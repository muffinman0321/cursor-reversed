const t = xr(),
    [n, i] = $t(0),
    r = () => i(lt => lt + 1),
    s = new We();
  s.add(t.workspaceMetadataService.onDidChangeMetadata(lt => {
    lt.metadata.workspaceId === t.workspaceContextService.getWorkspace().id && r();
  })), s.add(t.workspaceContextService.onDidChangeWorkspaceFolders(r)), s.add(t.workspaceContextService.onDidChangeWorkbenchState(r)), s.add(t.workspaceContextService.onDidChangeWorkspaceName(r)), Rn(() => s.dispose());
  const [o] = Fb(),
    [a, c] = $t(Xr.none),
    [l, u] = $t(!1),
    h = Ffr(),
    p = He(() => {
      const lt = e.composerDataHandle ? t.composerDataService.getComposerData(e.composerDataHandle) : void 0;
      return (xl(lt?.fullConversationHeadersOnly)?.length ?? 0) === 0;
    }),
    g = He(() => {
      if (!e.composerDataHandle) return !0;
      const lt = t.composerDataService.getComposerData(e.composerDataHandle);
      return lt ? !!lt.createdFromBackgroundAgent?.bcId || !!lt.pendingBackgroundAgent : !0;
    }),
    f = He(() => e.onRunEverything !== void 0 && !g());
  let v;
  const b = vYo(),
    {
      showLargeJSXHover: y,
      hideHover: w
    } = fEt(),
    {
      showLargeJSXHover: E,
      hideHover: x,
      hoverWidget: A
    } = fEt({
      persistence: {
        hideOnHover: !1
      },
      shouldSkipCleanup: () => v !== void 0
    }),
    M = new We();
  Rn(() => {
    M.dispose();
  });
  const D = new Set(),
    L = o.registerUpdateListener(({
      editorState: lt
    }) => {
      const xe = lt.read(() => {
          const Ue = dl();
          return !kc(Ue) || Ue.isCollapsed() ? [] : Ue.getNodes().filter(mt => mt instanceof Lrt && zul(mt.typeaheadType)).map(mt => mt.getKey());
        }),
        rt = new Set();
      for (const Ue of xe) {
        const mt = o.getElementByKey(Ue);
        mt && (mt.classList.add("mention-range-selected"), rt.add(mt));
      }
      for (const Ue of D) rt.has(Ue) || Ue.classList.remove("mention-range-selected");
      D.clear();
      for (const Ue of rt) D.add(Ue);
    });
  Rn(() => {
    L();
    for (const lt of D) lt.classList.remove("mention-range-selected");
    D.clear();
  });
  const O = He(() => e.contextSessionUuid ? t.aiContextSessionService.getReactiveReadonlyContextSession(e.contextSessionUuid) : void 0),
    [F, H] = $t(!1);
  function B(lt) {
    let xe = Z.get(lt);
    return xe || Z.forEach(rt => {
      rt.storedKey === lt && (xe = rt);
    }), xe;
  }
  sn(() => {
    const lt = O();
    if (lt === void 0) return;
    const xe = lt.intents.map(rt => rt.intent.uuid);
    Z.forEach((rt, Ue) => {
      const mt = rt.__contextIntent?.uuid;
      mt && !xe.includes(mt) && o.update(() => {
        const at = B(Ue);
        at && (at.remove(), Z.delete(at.__key));
      });
    });
  }), sn(() => {
    const lt = e.mentionToAdd,
      xe = e.setMentionToAdd;
    lt && lt.type === "file" && o.update(() => {
      const rt = lt.relativePath.split("/").pop() ?? lt.relativePath,
        Ue = void 0,
        mt = new hw(rt, Ue, Xr.file, 0, {
          uri: lt.uri
        }, void 0, lt.relativePath);
      te(mt, void 0, lt.defaultCollapsed), xe?.(null);
    });
  }), sn(() => {
    const lt = e.mentionIdToDelete,
      xe = e.setMentionIdToDelete;
    lt !== null && o.update(() => {
      const rt = B(lt);
      rt && (rt.remove(), Z.delete(rt.__key)), xe(null);
    });
  }), sn(() => {
    const lt = o.getRootElement();
    if (!lt) return;
    const xe = new BW(lt, {
      onDrop: async rt => {
        const mt = rt.dataTransfer?.getData("text/plain") ?? "",
          at = SA.getInstance();
        if (at.hasData(sI.prototype)) {
          const ht = at.getData(sI.prototype);
          if (Array.isArray(ht) && ht.length > 0) {
            const Ot = ht[0].identifier.editor;
            if (Ot.typeId === bb.TypeID) {
              const Tt = Ot,
                Wt = Tt.browserId,
                Ht = Tt.getLastUrl?.() || Tt.initialUrl || "",
                Pt = Tt.getName?.(),
                Kt = Pt ? `Browser Tab: ${Pt}` : "Browser Tab",
                gt = new hw(Kt, () => (() => {
                  var st = gOp();
                  return Dn(() => Ki(st, Ft.asClassName(Oe.globe))), st;
                })(), Xr.browser, 0, void 0, void 0, void 0, void 0, {
                  browserSelection: {
                    browserId: Wt,
                    url: Ht,
                    pageTitle: Kt
                  }
                });
              at.clearData(sI.prototype), te(gt), requestAnimationFrame(() => {
                o.focus(), o.getRootElement()?.focus();
              });
              return;
            }
          }
        }
        const Je = await t.instantiationService.invokeFunction(ht => E1i(ht, rt));
        if (rt.hardCodedStopper = !0, rt.preventDefault(), Je.length === 0 && mt.length > 0) {
          o.update(() => {
            const ht = dl();
            if (kc(ht)) {
              ht.insertText(mt);
              return;
            }
            const Ot = Lx();
            Ot.append(q_(mt)), Qp().append(Ot);
          }), requestAnimationFrame(() => {
            o.focus(), o.getRootElement()?.focus();
          });
          return;
        }
        for (const ht of Je) {
          const Ot = ht.resource;
          if (!Ot) continue;
          const Tt = t.workspaceContextService.asRelativePath(Ot),
            Wt = Tt.split("/").filter(Kt => Kt !== "").pop() ?? Tt;
          if ((await t.fileService.resolve(Ot)).isDirectory) {
            const Kt = new hw(Wt, void 0, Xr.folder, 0, {
              uri: Ot
            }, void 0, Tt);
            te(Kt);
          } else {
            const Kt = Tt.split("/").pop() ?? Tt,
              gt = new hw(Kt, void 0, Xr.file, 0, {
                uri: Ot
              }, void 0, Tt);
            te(gt);
          }
        }
        requestAnimationFrame(() => {
          o.focus(), o.getRootElement()?.focus();
        });
      },
      onDragEnter: async rt => {},
      onDragLeave: rt => {},
      onDragEnd: rt => {}
    });
    M.add(xe);
  }), sn(() => {
    const lt = o.getRootElement();
    if (!lt) return;
    const xe = tt => {
        const St = tt.getAttribute("data-mention-key");
        St && (o.update(() => {
          const kt = Z.get(St);
          kt && (kt.remove(), Z.delete(St));
        }), o.focus());
      },
      rt = tt => {
        const St = tt.target;
        if (!cu(St)) return;
        const kt = St.closest(".mention"),
          bt = kt?.getAttribute("data-typeahead-type"),
          Bt = kt?.getAttribute("data-mention-name") ?? void 0,
          Xt = kt?.classList.contains("mention-clickable") ?? !1,
          tn = lt.closest(".aislash-editor-input-readonly") !== null,
          ln = lt.closest(".aislash-editor-input"),
          an = ln !== null && !ln.contains(document.activeElement),
          pn = St.closest('[data-mention-remove="true"]'),
          In = St.closest(".mention-file-wrapper") ?? St.closest(".mention-codicon-wrapper"),
          Nn = kt?.matches(":hover") ?? !1,
          Ln = (() => {
            if (!In) return !1;
            const Hi = In.getBoundingClientRect(),
              Qn = tt.clientX - Hi.left,
              Bn = tt.clientY - Hi.top;
            return Qn >= 0 && Qn <= 14 && Bn >= 0 && Bn <= Hi.height;
          })(),
          Ni = pn !== null || !an && Nn && Ln;
        if (!(tn || an && !Xt && !Ni)) {
          if (Ni) {
            kt?.hasAttribute("data-mention-key") && (tt.stopPropagation(), tt.preventDefault(), xe(kt));
            return;
          }
          if (bt && bt === Xr.link) {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi || !Bt) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = (kt ?? St).getBoundingClientRect();
            t.commandService.executeCommand("cursor.mentionLinkToolbar", {
              x: Qn.left,
              y: Qn.bottom + 2,
              link: Bt,
              onRemove: () => {
                o.update(() => {
                  const Bn = dl();
                  Bn && (Bn.insertText(Bt), Z.get(Hi)?.remove(), e.removeLink(Hi), o.focus());
                });
              }
            });
          } else if (bt && bt === Xr.mcp_attachment) {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Bn = Z.get(Hi)?.metadata?.hoverText;
            if (!Bn) return;
            mt && (mt.dispose(), mt = void 0), mt = tF().showInstantHover({
              content: {
                value: `\`\`\`json
${Bn}
\`\`\``,
                supportThemeIcons: !0,
                supportHtml: !0
              },
              target: kt ?? St,
              position: {
                hoverPosition: Al.ABOVE
              },
              appearance: {
                showPointer: !1,
                compact: !0,
                skipFadeInAnimation: !0
              }
            });
          } else if (bt && bt === Xr.file) {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = Z.get(Hi);
            if (!Qn) return;
            const Bn = cr => {
                if (!cr) return;
                const _r = cr.trim(),
                  Qr = /\((\d+)(?:\s*-\s*(\d+))?\)\s*$/.exec(_r),
                  Dr = /:(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(_r),
                  si = Qr ?? Dr;
                if (!si) return;
                const Pr = Number(si[1]),
                  Tr = si[2] ? Number(si[2]) : Pr;
                if (!(!Number.isFinite(Pr) || !Number.isFinite(Tr) || Pr <= 0 || Tr <= 0)) return {
                  startLineNumber: Math.min(Pr, Tr),
                  endLineNumber: Math.max(Pr, Tr)
                };
              },
              Ti = Qn.metadata?.selection;
            if (Ti && Ti.type === C1.File && Ti.selectionWithoutUuid?.uri) {
              const cr = Ae.revive(Ti.selectionWithoutUuid.uri),
                _r = Bn(Bt),
                Qr = _r ? q3(cr, {
                  startLineNumber: _r.startLineNumber,
                  startColumn: 1,
                  endLineNumber: _r.endLineNumber,
                  endColumn: 1
                }) : cr;
              $Ct(Qr, t, {
                openToSide: tt.altKey,
                preferNeighboringGroup: b?.location() === "editor",
                preserveFocus: !1
              });
            } else if (Ti && Ti.type === C1.CursorRule && Ti.selectionWithoutUuid?.filename) t.cursorRulesService.openRule(Ti.selectionWithoutUuid.filename);else if (Qn.storedKey) if (Qn.storedKey.startsWith("file:")) {
              const cr = Qn.storedKey.substring(5),
                _r = Ae.parse(cr),
                Qr = Bn(Bt);
              let Dr = _r;
              try {
                Dr = Qr ? q3(_r, {
                  startLineNumber: Qr.startLineNumber,
                  startColumn: 1,
                  endLineNumber: Qr.endLineNumber,
                  endColumn: 1
                }) : _r;
              } catch {
                Dr = _r;
              }
              $Ct(Dr, t, {
                openToSide: tt.altKey,
                preferNeighboringGroup: b?.location() === "editor",
                preserveFocus: !1
              });
            } else {
              const cr = e.composerDataHandle ? t.composerDataService.getComposerData(e.composerDataHandle) : void 0;
              if (cr?.context?.selections) {
                const _r = cr.context.selections.find(Qr => Qr.uuid === Qn.storedKey);
                _r && $go(_r, t, {
                  openToSide: tt.altKey,
                  preserveFocus: !1,
                  preferNeighboringGroup: b?.location() === "editor"
                });
              }
            }
          } else if (bt && bt === "cursor_command") {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = Z.get(Hi);
            if (!Qn) return;
            const Bn = Qn.metadata?.selectedOption,
              Ti = Bn?.cursorCommand?.filename ?? (Bn && typeof Bn.type == "object" && "case" in Bn.type && Bn.type.case === "cursor_command" ? Bn.type.filename : void 0);
            if (Ti) {
              if (t.analyticsService.trackEvent("cursor_command.clicked_to_file", {
                commandName: Ti,
                source: "pill"
              }), t.cursorCommandsService.getCommandMetadata(Ti)?.source === "team") {
                t.instantiationService.invokeFunction(_r => {
                  qNe(_r, {
                    kind: "manage",
                    tab: "commands",
                    scope: "default"
                  });
                });
                return;
              }
              t.cursorCommandsService.openCommand(Ti, {
                openToSide: tt.altKey,
                preferNeighboringGroup: b?.location() === "editor",
                preserveFocus: !1
              });
            }
          } else if (bt && bt === "cursor_skill") {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = Z.get(Hi);
            if (!Qn) return;
            const Bn = Qn.metadata?.selectedOption;
            Bn?.cursorRuleFilename && t.cursorRulesService.openRule(Bn.cursorRuleFilename);
          } else if (bt && bt === "subagent") {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = Z.get(Hi);
            if (!Qn) return;
            const Bn = Qn.metadata?.selectedOption;
            if (Bn && typeof Bn.type == "object" && "case" in Bn.type && Bn.type.case === "subagent") {
              const Ti = Bn.type;
              if (Ti.fullPath) {
                const cr = Ae.file(Ti.fullPath);
                t.editorService.openEditor({
                  resource: cr,
                  options: {
                    pinned: !0
                  }
                });
              }
            }
          } else if (bt && bt === Xr.pr_diff) {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = Z.get(Hi);
            if (!Qn) return;
            const Bn = Qn.metadata;
            Bn?.prUrl && t.reviewChangesService.openOrUpdateReviewChangesEditor(void 0, {
              fromPr: {
                url: Bn.prUrl
              },
              scrollToFile: Bn.filePath,
              scrollToLine: Bn.startLine,
              entrypoint: "mention"
            });
          } else if (bt && (bt === Xr.git_pr || bt === Xr.current_pr)) {
            const Hi = kt?.getAttribute("data-mention-key");
            if (!Hi) return;
            tt.stopPropagation(), tt.preventDefault();
            const Qn = Z.get(Hi);
            if (!Qn) return;
            const Ti = Qn.metadata?.selectedOption?.pr,
              cr = Ti?.url,
              _r = Ti?.number;
            if (!cr) throw new Error("[PR Click] No prUrl found, cannot open PR");
            if (_r === void 0) throw new Error("[PR Click] No PR number found, cannot open PR");
            t.reviewChangesService.openOrUpdateReviewChangesEditor(void 0, {
              fromPr: {
                url: cr,
                number: _r,
                title: Ti?.title ?? "",
                description: Ti?.description ?? "",
                headRef: Ti?.headRef,
                baseRef: Ti?.baseRef
              },
              entrypoint: "mention"
            });
          } else if (bt && bt === "ui-element") {
            const Hi = St.getAttribute("data-mention-key");
            if (!Hi) return;
            const Qn = Z.get(Hi);
            if (Qn && Qn.metadata?.uiElementData) {
              const Bn = Qn.metadata.uiElementData,
                Ti = {
                  element: Bn.element,
                  xpath: Bn.xpath,
                  textContent: Bn.textContent,
                  extra: Bn.extra
                };
              mt && (mt.dispose(), mt = void 0), x();
              const _r = St.closest(".mention") || St;
              E(_r, () => _e(aOp, {
                selection: Ti
              }), Al.ABOVE);
            }
          } else if (bt && (bt === Xr.git_diff || bt === "diffs")) {
            const Hi = St.getAttribute("data-mention-key");
            if (!Hi) return;
            const Bn = Z.get(Hi)?.metadata?.hoverText || "Diff with Main";
            mt && (mt.dispose(), mt = void 0), mt = tF().showInstantHover({
              content: Bn,
              target: kt ?? St,
              position: {
                hoverPosition: Al.ABOVE
              },
              appearance: {
                showPointer: !1,
                compact: !0,
                skipFadeInAnimation: !0
              }
            });
          } else bt && bt === Xr.playwright_mcp && (tt.stopPropagation(), tt.preventDefault(), t.commandService.executeCommand("workbench.action.openBrowserEditor"));
        }
      };
    lt.addEventListener("click", rt);
    const Ue = XOb(lt, tt => {
      lt.closest(".aislash-editor-input-readonly") === null && xe(tt);
    });
    let mt, at, Je, ht;
    const Ot = tt => cu(tt) ? tt.closest("[data-mention-key]") : null,
      Tt = (tt, St) => {
        const kt = St.getAttribute("data-mention-key");
        if (!kt) return !1;
        const bt = St.getAttribute("data-typeahead-type"),
          Bt = cu(tt.relatedTarget) ? tt.relatedTarget.closest("[data-mention-key]") : null;
        if (Bt && Bt.getAttribute("data-mention-key") === kt && Bt.getAttribute("data-typeahead-type") === bt) return !0;
        const Xt = document.elementFromPoint(tt.clientX, tt.clientY);
        if (cu(Xt)) {
          const tn = Xt.closest("[data-mention-key]");
          if (tn && tn.getAttribute("data-mention-key") === kt && tn.getAttribute("data-typeahead-type") === bt) return !0;
        }
        return !1;
      },
      Wt = (tt, St) => {
        const kt = A();
        if (!kt || !ht) return !1;
        const bt = 4;
        if (tt >= ht.left - bt && tt <= ht.right + bt && St >= ht.top - bt && St <= ht.bottom + bt) return !0;
        const Bt = "domNode" in kt ? kt.domNode : null;
        if (Bt) {
          const Xt = Bt.getBoundingClientRect(),
            tn = 8;
          if (tt >= Xt.left - tn && tt <= Xt.right + tn && St >= Xt.top - tn && St <= Xt.bottom + tn) return !0;
          const ln = ht.left + ht.width / 2,
            an = ht.top,
            pn = an - Xt.bottom;
          if (St < an && St > Xt.bottom - tn && pn > 0) {
            const In = (an - St) / pn,
              Nn = ht.width / 2 + In * (Xt.width / 2 + tn - ht.width / 2),
              Ln = ln - Nn - tn,
              Ni = ln + Nn + tn;
            if (tt >= Ln && tt <= Ni) return !0;
          }
        }
        return !1;
      },
      Ht = (tt, St) => {
        mt && (mt.dispose(), mt = void 0), mt = tF().showInstantHover({
          content: St,
          target: tt,
          position: {
            hoverPosition: Al.ABOVE
          },
          appearance: {
            showPointer: !1,
            compact: !0,
            skipFadeInAnimation: !0
          }
        });
      },
      Pt = tt => {
        const St = tt.target;
        if (!cu(St)) return;
        const bt = Ot(St) ?? St,
          Bt = bt.getAttribute("data-typeahead-type");
        if (Bt && Bt === Xr.folder) {
          const Xt = bt.getAttribute("data-mention-key"),
            tn = bt.getAttribute("data-mention-name");
          if (!Xt || !tn) return;
          const ln = e.folderSelections.find(an => an.relativePath.split("/").pop() === tn);
          ln && Ht(bt, ln.relativePath);
        } else if (Bt && (Bt === Xr.file || Bt === Xr.code)) {
          const Xt = bt.getAttribute("data-mention-key");
          if (!Xt) return;
          const tn = Z.get(Xt);
          if (tn) {
            const ln = aFb(tn, e);
            if (ln) {
              const an = t.workspaceContextService.asRelativePath(ln);
              Ht(bt, an);
            }
          }
        } else if (Bt && Bt === "ui-element") {
          const Xt = bt.getAttribute("data-mention-key");
          if (!Xt || v === Xt) return;
          const ln = St.closest(".mention") || St;
          at && clearTimeout(at), at = setTimeout(() => {
            if (v === Xt) return;
            const an = Z.get(Xt);
            if (an && an.metadata?.uiElementData) {
              const pn = an.metadata.uiElementData,
                In = {
                  element: pn.element,
                  xpath: pn.xpath,
                  textContent: pn.textContent,
                  extra: pn.extra
                };
              mt && (mt.dispose(), mt = void 0), x(), v = Xt, ht = ln.getBoundingClientRect(), E(ln, () => _e(aOp, {
                selection: In
              }), Al.ABOVE);
            }
          }, 300);
        } else if (Bt && Bt === "console-log") {
          const Xt = bt.getAttribute("data-mention-key");
          if (!Xt) return;
          const ln = bt.closest(".mention") || bt;
          at && clearTimeout(at), at = setTimeout(() => {
            const an = Z.get(Xt);
            if (an && an.metadata?.consoleLogData) {
              const pn = an.metadata.consoleLogData;
              mt && (mt.dispose(), mt = void 0), x();
              const In = tF(),
                Ln = pn.message.split(`
`).slice(0, 10).join(`
`),
                Ni = pn.message.split(`
`).length > 10;
              mt = In.showInstantHover({
                content: {
                  value: `\`\`\`
${Ln}${Ni ? `
...` : ""}
\`\`\``,
                  supportThemeIcons: !0,
                  supportHtml: !0
                },
                target: ln,
                position: {
                  hoverPosition: Al.ABOVE
                },
                appearance: {
                  showPointer: !1,
                  compact: !0,
                  skipFadeInAnimation: !0
                }
              });
            }
          }, 300);
        } else if (Bt && (Bt === Xr.git_diff || Bt === "diffs")) {
          const Xt = bt.getAttribute("data-mention-key");
          if (!Xt) return;
          const ln = Z.get(Xt)?.metadata?.hoverText || "Diff with Main";
          mt && (mt.dispose(), mt = void 0), mt = tF().showInstantHover({
            content: ln,
            target: St,
            position: {
              hoverPosition: Al.ABOVE
            },
            appearance: {
              showPointer: !1,
              compact: !0,
              skipFadeInAnimation: !0
            }
          });
        } else if (Bt && Bt === "browser-changes") {
          const Xt = bt.getAttribute("data-mention-key");
          if (!Xt || v === Xt) return;
          const ln = bt.closest(".mention") || bt;
          at && clearTimeout(at), at = setTimeout(() => {
            if (v === Xt) return;
            const an = Z.get(Xt);
            if (an?.metadata?.uiElementData) try {
              const pn = JSON.parse(an.metadata.uiElementData.extra || "{}"),
                In = {
                  changeCount: pn.changeCount || 0,
                  changes: pn.changes || []
                };
              mt && (mt.dispose(), mt = void 0), x(), v = Xt, ht = ln.getBoundingClientRect(), E(ln, () => _e(xOb, {
                data: In
              }), Al.ABOVE);
            } catch (pn) {
              console.error("Error parsing browser changes data:", pn);
            }
          }, 300);
        }
      },
      Kt = () => {
        Je && (clearTimeout(Je), Je = void 0), x(), v = void 0, ht = void 0, document.removeEventListener("mousemove", gt);
      },
      gt = tt => {
        if (Wt(tt.clientX, tt.clientY)) {
          Je && (clearTimeout(Je), Je = void 0);
          return;
        }
        Kt();
      },
      st = tt => {
        const St = tt.target;
        if (!cu(St)) return;
        const kt = St.getAttribute("data-typeahead-type");
        if (kt && (kt === Xr.folder || kt === Xr.file || kt === Xr.code || kt === Xr.git_diff)) mt && (mt.dispose(), mt = void 0);else if (kt === "ui-element" || kt === "browser-changes") {
          const bt = Ot(tt.target);
          if (bt && Tt(tt, bt)) return;
          if (at && (clearTimeout(at), at = void 0), mt && (mt.dispose(), mt = void 0), v) {
            if (ht = ((bt || St).closest(".mention") || bt || St).getBoundingClientRect(), Wt(tt.clientX, tt.clientY)) {
              document.addEventListener("mousemove", gt);
              return;
            }
            Je && clearTimeout(Je), document.addEventListener("mousemove", gt), Je = setTimeout(() => {
              Kt();
            }, 150);
            return;
          }
          v = void 0;
        } else kt === "console-log" && (at && (clearTimeout(at), at = void 0), mt && (mt.dispose(), mt = void 0));
      };
    lt.addEventListener("mouseenter", Pt, !0), lt.addEventListener("mouseleave", st, !0), Rn(() => {
      lt.removeEventListener("click", rt), Ue(), lt.removeEventListener("mouseenter", Pt, !0), lt.removeEventListener("mouseleave", st, !0), document.removeEventListener("mousemove", gt), at && clearTimeout(at), Je && clearTimeout(Je), v = void 0, ht = void 0;
    });
  });
  const G = o.registerCommand(Q1e, lt => l() === "/" ? !1 : l() && Xe().length > 0 ? a() !== Xr.none ? (c(Xr.none), ce(), ne(""), !0) : (u(!1), Be([]), e.onMentionsMenuClose?.(), !0) : !1, phe);
  Rn(() => {
    G();
  });
  const [j, q] = $t([]),
    [z, Y] = $t([]),
    Z = new Map(),
    X = o.registerMutationListener(Lrt, lt => {
      for (let [xe, rt] of lt) if (rt === "created") o.update(() => {
        const Ue = BI(xe);
        if (Ue) {
          if (Z.set(xe, Ue), Ue.metadata?.selectedOption) te(Ue.metadata.selectedOption, Ue);else if (Ue.metadata?.selection && Ue.metadata.selection.type === C1.Code) {
            const mt = Ue.metadata.selection;
            if (!(Array.isArray(e.selections) ? e.selections.some(Je => Je.uuid === Ue.storedKey) : !1)) {
              const Je = {
                ...mt.selectionWithoutUuid,
                uuid: Ue.storedKey
              };
              e.insertSelection(Je);
            }
          }
        }
      });else if (rt === "updated") o.getEditorState().read(() => {
        const Ue = BI(xe);
        Ue && Z.set(xe, Ue);
      });else if (rt === "destroyed") {
        ue(!1), c(Xr.none);
        const Ue = B(xe);
        if (Ue) {
          const mt = Ue.__contextIntent;
          if (mt) {
            const at = O();
            at !== void 0 && t.aiContextSessionService.updateContextSession(at.uuid, {
              removedIntentUuids: [mt.uuid],
              upsertedIntents: [],
              rerankEndpoint: void 0
            });
          }
        }
        Z.delete(xe), Q.delete(xe), Ue && pFb({
          fileSelections: e.fileSelections,
          selections: e.selections,
          folderSelections: e.folderSelections,
          commits: e.commits,
          pullRequests: e.pullRequests,
          diffToMainUuid: e.diffToMainUuid,
          gitDiffUuid: e.gitDiffUuid,
          imageSelections: e.imageSelections,
          links: e.linksSelections,
          currentFileKeys: j(),
          playwrightKeys: z(),
          cursorCommandIds: e.cursorCommandIds
        }, e, xe, Ue.storedKey);
      }
    });
  Rn(() => {
    X();
  });