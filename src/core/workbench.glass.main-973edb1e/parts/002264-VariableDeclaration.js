const e = as(),
    [n, i] = Yt(0),
    r = () => i(Fe => Fe + 1),
    s = new Pt();
  s.add(e.workspaceMetadataService.onDidChangeMetadata(Fe => {
    Fe.metadata.workspaceId === e.workspaceContextService.getWorkspace().id && r();
  })), s.add(e.workspaceContextService.onDidChangeWorkspaceFolders(r)), s.add(e.workspaceContextService.onDidChangeWorkbenchState(r)), s.add(e.workspaceContextService.onDidChangeWorkspaceName(r)), Zn(() => s.dispose());
  const [o] = RS(),
    [a, l] = Yt(ro.none),
    [c, u] = Yt(!1),
    d = SIl(),
    h = vt(() => {
      const Fe = t.composerDataHandle ? e.composerDataService.getComposerData(t.composerDataHandle) : void 0;
      return (Jc(Fe?.fullConversationHeadersOnly)?.length ?? 0) === 0;
    }),
    p = vt(() => {
      if (!t.composerDataHandle) return !0;
      const Fe = e.composerDataService.getComposerData(t.composerDataHandle);
      return Fe ? !!Fe.createdFromBackgroundAgent?.bcId || !!Fe.pendingBackgroundAgent : !0;
    }),
    f = vt(() => t.onRunEverything !== void 0 && !p());
  let g;
  const _ = JIl(),
    {
      showLargeJSXHover: b,
      hideHover: y
    } = tct(),
    {
      showLargeJSXHover: S,
      hideHover: k,
      hoverWidget: w
    } = tct({
      persistence: {
        hideOnHover: !1
      },
      shouldSkipCleanup: () => g !== void 0
    }),
    T = new Pt();
  Zn(() => {
    T.dispose();
  });
  const I = new Set(),
    A = o.registerUpdateListener(({
      editorState: Fe
    }) => {
      const we = Fe.read(() => {
          const Le = ku();
          return !Pc(Le) || Le.isCollapsed() ? [] : Le.getNodes().filter(qe => qe instanceof WIt && ufh(qe.typeaheadType)).map(qe => qe.getKey());
        }),
        $e = new Set();
      for (const Le of we) {
        const qe = o.getElementByKey(Le);
        qe && (qe.classList.add("mention-range-selected"), $e.add(qe));
      }
      for (const Le of I) $e.has(Le) || Le.classList.remove("mention-range-selected");
      I.clear();
      for (const Le of $e) I.add(Le);
    });
  Zn(() => {
    A();
    for (const Fe of I) Fe.classList.remove("mention-range-selected");
    I.clear();
  });
  const P = vt(() => t.contextSessionUuid ? e.aiContextSessionService.getReactiveReadonlyContextSession(t.contextSessionUuid) : void 0),
    [M, N] = Yt(!1);
  function O(Fe) {
    let we = z.get(Fe);
    return we || z.forEach($e => {
      $e.storedKey === Fe && (we = $e);
    }), we;
  }
  jn(() => {
    const Fe = P();
    if (Fe === void 0) return;
    const we = Fe.intents.map($e => $e.intent.uuid);
    z.forEach(($e, Le) => {
      const qe = $e.__contextIntent?.uuid;
      qe && !we.includes(qe) && o.update(() => {
        const Ue = O(Le);
        Ue && (Ue.remove(), z.delete(Ue.__key));
      });
    });
  }), jn(() => {
    const Fe = t.mentionToAdd,
      we = t.setMentionToAdd;
    Fe && Fe.type === "file" && o.update(() => {
      const $e = Fe.relativePath.split("/").pop() ?? Fe.relativePath,
        Le = void 0,
        qe = new aT($e, Le, ro.file, 0, {
          uri: Fe.uri
        }, void 0, Fe.relativePath);
      Q(qe, void 0, Fe.defaultCollapsed), we?.(null);
    });
  }), jn(() => {
    const Fe = t.mentionIdToDelete,
      we = t.setMentionIdToDelete;
    Fe !== null && o.update(() => {
      const $e = O(Fe);
      $e && ($e.remove(), z.delete($e.__key)), we(null);
    });
  }), jn(() => {
    const Fe = o.getRootElement();
    if (!Fe) return;
    const we = new loe(Fe, {
      onDrop: async $e => {
        const qe = $e.dataTransfer?.getData("text/plain") ?? "",
          Ue = TD.getInstance();
        if (Ue.hasData(TR.prototype)) {
          const Oe = Ue.getData(TR.prototype);
          if (Array.isArray(Oe) && Oe.length > 0) {
            const Je = Oe[0].identifier.editor;
            if (Je.typeId === AS.TypeID) {
              const it = Je,
                rt = it.browserId,
                Ke = it.getLastUrl?.() || it.initialUrl || "",
                nt = it.getName?.(),
                ze = nt ? `Browser Tab: ${nt}` : "Browser Tab",
                ct = new aT(ze, () => (() => {
                  var ht = JAl();
                  return Wn(() => Lr(ht, ni.asClassName(yt.globe))), ht;
                })(), ro.browser, 0, void 0, void 0, void 0, void 0, {
                  browserSelection: {
                    browserId: rt,
                    url: Ke,
                    pageTitle: ze
                  }
                });
              Ue.clearData(TR.prototype), Q(ct), requestAnimationFrame(() => {
                o.focus(), o.getRootElement()?.focus();
              });
              return;
            }
          }
        }
        const Pe = await e.instantiationService.invokeFunction(Oe => zea(Oe, $e));
        if ($e.hardCodedStopper = !0, $e.preventDefault(), Pe.length === 0 && qe.length > 0) {
          o.update(() => {
            const Oe = ku();
            if (Pc(Oe)) {
              Oe.insertText(qe);
              return;
            }
            const Je = TM();
            Je.append(tS(qe)), fg().append(Je);
          }), requestAnimationFrame(() => {
            o.focus(), o.getRootElement()?.focus();
          });
          return;
        }
        for (const Oe of Pe) {
          const Je = Oe.resource;
          if (!Je) continue;
          const it = e.workspaceContextService.asRelativePath(Je),
            rt = it.split("/").filter(ze => ze !== "").pop() ?? it;
          if ((await e.fileService.resolve(Je)).isDirectory) {
            const ze = new aT(rt, void 0, ro.folder, 0, {
              uri: Je
            }, void 0, it);
            Q(ze);
          } else {
            const ze = it.split("/").pop() ?? it,
              ct = new aT(ze, void 0, ro.file, 0, {
                uri: Je
              }, void 0, it);
            Q(ct);
          }
        }
        requestAnimationFrame(() => {
          o.focus(), o.getRootElement()?.focus();
        });
      },
      onDragEnter: async $e => {},
      onDragLeave: $e => {},
      onDragEnd: $e => {}
    });
    T.add(we);
  }), jn(() => {
    const Fe = o.getRootElement();
    if (!Fe) return;
    const we = xe => {
        const lt = xe.getAttribute("data-mention-key");
        lt && (o.update(() => {
          const He = z.get(lt);
          He && (He.remove(), z.delete(lt));
        }), o.focus());
      },
      $e = xe => {
        const lt = xe.target;
        if (!Vc(lt)) return;
        const He = lt.closest(".mention"),
          Ne = He?.getAttribute("data-typeahead-type"),
          tt = He?.getAttribute("data-mention-name") ?? void 0,
          ot = He?.classList.contains("mention-clickable") ?? !1,
          gt = Fe.closest(".aislash-editor-input-readonly") !== null,
          pt = Fe.closest(".aislash-editor-input"),
          mt = pt !== null && !pt.contains(document.activeElement),
          bt = lt.closest('[data-mention-remove="true"]'),
          It = lt.closest(".mention-file-wrapper") ?? lt.closest(".mention-codicon-wrapper"),
          Et = He?.matches(":hover") ?? !1,
          Tt = (() => {
            if (!It) return !1;
            const jt = It.getBoundingClientRect(),
              Ft = xe.clientX - jt.left,
              Wt = xe.clientY - jt.top;
            return Ft >= 0 && Ft <= 14 && Wt >= 0 && Wt <= jt.height;
          })(),
          Gt = bt !== null || !mt && Et && Tt;
        if (!(gt || mt && !ot && !Gt)) {
          if (Gt) {
            He?.hasAttribute("data-mention-key") && (xe.stopPropagation(), xe.preventDefault(), we(He));
            return;
          }
          if (Ne && Ne === ro.link) {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt || !tt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = (He ?? lt).getBoundingClientRect();
            e.commandService.executeCommand("cursor.mentionLinkToolbar", {
              x: Ft.left,
              y: Ft.bottom + 2,
              link: tt,
              onRemove: () => {
                o.update(() => {
                  const Wt = ku();
                  Wt && (Wt.insertText(tt), z.get(jt)?.remove(), t.removeLink(jt), o.focus());
                });
              }
            });
          } else if (Ne && Ne === ro.mcp_attachment) {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Wt = z.get(jt)?.metadata?.hoverText;
            if (!Wt) return;
            qe && (qe.dispose(), qe = void 0), qe = lB().showInstantHover({
              content: {
                value: `\`\`\`json
${Wt}
\`\`\``,
                supportThemeIcons: !0,
                supportHtml: !0
              },
              target: He ?? lt,
              position: {
                hoverPosition: $u.ABOVE
              },
              appearance: {
                showPointer: !1,
                compact: !0,
                skipFadeInAnimation: !0
              }
            });
          } else if (Ne && Ne === ro.file) {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = z.get(jt);
            if (!Ft) return;
            const Wt = tn => {
                if (!tn) return;
                const gn = tn.trim(),
                  Tn = /\((\d+)(?:\s*-\s*(\d+))?\)\s*$/.exec(gn),
                  In = /:(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(gn),
                  en = Tn ?? In;
                if (!en) return;
                const wn = Number(en[1]),
                  fn = en[2] ? Number(en[2]) : wn;
                if (!(!Number.isFinite(wn) || !Number.isFinite(fn) || wn <= 0 || fn <= 0)) return {
                  startLineNumber: Math.min(wn, fn),
                  endLineNumber: Math.max(wn, fn)
                };
              },
              nn = Ft.metadata?.selection;
            if (nn && nn.type === Hx.File && nn.selectionWithoutUuid?.uri) {
              const tn = st.revive(nn.selectionWithoutUuid.uri),
                gn = Wt(tt),
                Tn = gn ? PZ(tn, {
                  startLineNumber: gn.startLineNumber,
                  startColumn: 1,
                  endLineNumber: gn.endLineNumber,
                  endColumn: 1
                }) : tn;
              Czt(Tn, e, {
                openToSide: xe.altKey,
                preferNeighboringGroup: _?.location() === "editor",
                preserveFocus: !1
              });
            } else if (nn && nn.type === Hx.CursorRule && nn.selectionWithoutUuid?.filename) e.cursorRulesService.openRule(nn.selectionWithoutUuid.filename);else if (Ft.storedKey) if (Ft.storedKey.startsWith("file:")) {
              const tn = Ft.storedKey.substring(5),
                gn = st.parse(tn),
                Tn = Wt(tt);
              let In = gn;
              try {
                In = Tn ? PZ(gn, {
                  startLineNumber: Tn.startLineNumber,
                  startColumn: 1,
                  endLineNumber: Tn.endLineNumber,
                  endColumn: 1
                }) : gn;
              } catch {
                In = gn;
              }
              Czt(In, e, {
                openToSide: xe.altKey,
                preferNeighboringGroup: _?.location() === "editor",
                preserveFocus: !1
              });
            } else {
              const tn = t.composerDataHandle ? e.composerDataService.getComposerData(t.composerDataHandle) : void 0;
              if (tn?.context?.selections) {
                const gn = tn.context.selections.find(Tn => Tn.uuid === Ft.storedKey);
                gn && qZa(gn, e, {
                  openToSide: xe.altKey,
                  preserveFocus: !1,
                  preferNeighboringGroup: _?.location() === "editor"
                });
              }
            }
          } else if (Ne && Ne === "cursor_command") {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = z.get(jt);
            if (!Ft) return;
            const Wt = Ft.metadata?.selectedOption,
              nn = Wt?.cursorCommand?.filename ?? (Wt && typeof Wt.type == "object" && "case" in Wt.type && Wt.type.case === "cursor_command" ? Wt.type.filename : void 0);
            if (nn) {
              if (e.analyticsService.trackEvent("cursor_command.clicked_to_file", {
                commandName: nn,
                source: "pill"
              }), e.cursorCommandsService.getCommandMetadata(nn)?.source === "team") {
                e.instantiationService.invokeFunction(gn => {
                  O4e(gn, {
                    kind: "manage",
                    tab: "commands",
                    scope: "default"
                  });
                });
                return;
              }
              e.cursorCommandsService.openCommand(nn, {
                openToSide: xe.altKey,
                preferNeighboringGroup: _?.location() === "editor",
                preserveFocus: !1
              });
            }
          } else if (Ne && Ne === "cursor_skill") {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = z.get(jt);
            if (!Ft) return;
            const Wt = Ft.metadata?.selectedOption;
            Wt?.cursorRuleFilename && e.cursorRulesService.openRule(Wt.cursorRuleFilename);
          } else if (Ne && Ne === "subagent") {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = z.get(jt);
            if (!Ft) return;
            const Wt = Ft.metadata?.selectedOption;
            if (Wt && typeof Wt.type == "object" && "case" in Wt.type && Wt.type.case === "subagent") {
              const nn = Wt.type;
              if (nn.fullPath) {
                const tn = st.file(nn.fullPath);
                e.editorService.openEditor({
                  resource: tn,
                  options: {
                    pinned: !0
                  }
                });
              }
            }
          } else if (Ne && Ne === ro.pr_diff) {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = z.get(jt);
            if (!Ft) return;
            const Wt = Ft.metadata;
            Wt?.prUrl && e.reviewChangesService.openOrUpdateReviewChangesEditor(void 0, {
              fromPr: {
                url: Wt.prUrl
              },
              scrollToFile: Wt.filePath,
              scrollToLine: Wt.startLine,
              entrypoint: "mention"
            });
          } else if (Ne && (Ne === ro.git_pr || Ne === ro.current_pr)) {
            const jt = He?.getAttribute("data-mention-key");
            if (!jt) return;
            xe.stopPropagation(), xe.preventDefault();
            const Ft = z.get(jt);
            if (!Ft) return;
            const nn = Ft.metadata?.selectedOption?.pr,
              tn = nn?.url,
              gn = nn?.number;
            if (!tn) throw new Error("[PR Click] No prUrl found, cannot open PR");
            if (gn === void 0) throw new Error("[PR Click] No PR number found, cannot open PR");
            e.reviewChangesService.openOrUpdateReviewChangesEditor(void 0, {
              fromPr: {
                url: tn,
                number: gn,
                title: nn?.title ?? "",
                description: nn?.description ?? "",
                headRef: nn?.headRef,
                baseRef: nn?.baseRef
              },
              entrypoint: "mention"
            });
          } else if (Ne && Ne === "ui-element") {
            const jt = lt.getAttribute("data-mention-key");
            if (!jt) return;
            const Ft = z.get(jt);
            if (Ft && Ft.metadata?.uiElementData) {
              const Wt = Ft.metadata.uiElementData,
                nn = {
                  element: Wt.element,
                  xpath: Wt.xpath,
                  textContent: Wt.textContent,
                  extra: Wt.extra
                };
              qe && (qe.dispose(), qe = void 0), k();
              const gn = lt.closest(".mention") || lt;
              S(gn, () => Ie(zeg, {
                selection: nn
              }), $u.ABOVE);
            }
          } else if (Ne && (Ne === ro.git_diff || Ne === "diffs")) {
            const jt = lt.getAttribute("data-mention-key");
            if (!jt) return;
            const Wt = z.get(jt)?.metadata?.hoverText || "Diff with Main";
            qe && (qe.dispose(), qe = void 0), qe = lB().showInstantHover({
              content: Wt,
              target: He ?? lt,
              position: {
                hoverPosition: $u.ABOVE
              },
              appearance: {
                showPointer: !1,
                compact: !0,
                skipFadeInAnimation: !0
              }
            });
          } else Ne && Ne === ro.playwright_mcp && (xe.stopPropagation(), xe.preventDefault(), e.commandService.executeCommand("workbench.action.openBrowserEditor"));
        }
      };
    Fe.addEventListener("click", $e);
    const Le = CI0(Fe, xe => {
      Fe.closest(".aislash-editor-input-readonly") === null && we(xe);
    });
    let qe, Ue, Pe, Oe;
    const Je = xe => Vc(xe) ? xe.closest("[data-mention-key]") : null,
      it = (xe, lt) => {
        const He = lt.getAttribute("data-mention-key");
        if (!He) return !1;
        const Ne = lt.getAttribute("data-typeahead-type"),
          tt = Vc(xe.relatedTarget) ? xe.relatedTarget.closest("[data-mention-key]") : null;
        if (tt && tt.getAttribute("data-mention-key") === He && tt.getAttribute("data-typeahead-type") === Ne) return !0;
        const ot = document.elementFromPoint(xe.clientX, xe.clientY);
        if (Vc(ot)) {
          const gt = ot.closest("[data-mention-key]");
          if (gt && gt.getAttribute("data-mention-key") === He && gt.getAttribute("data-typeahead-type") === Ne) return !0;
        }
        return !1;
      },
      rt = (xe, lt) => {
        const He = w();
        if (!He || !Oe) return !1;
        const Ne = 4;
        if (xe >= Oe.left - Ne && xe <= Oe.right + Ne && lt >= Oe.top - Ne && lt <= Oe.bottom + Ne) return !0;
        const tt = "domNode" in He ? He.domNode : null;
        if (tt) {
          const ot = tt.getBoundingClientRect(),
            gt = 8;
          if (xe >= ot.left - gt && xe <= ot.right + gt && lt >= ot.top - gt && lt <= ot.bottom + gt) return !0;
          const pt = Oe.left + Oe.width / 2,
            mt = Oe.top,
            bt = mt - ot.bottom;
          if (lt < mt && lt > ot.bottom - gt && bt > 0) {
            const It = (mt - lt) / bt,
              Et = Oe.width / 2 + It * (ot.width / 2 + gt - Oe.width / 2),
              Tt = pt - Et - gt,
              Gt = pt + Et + gt;
            if (xe >= Tt && xe <= Gt) return !0;
          }
        }
        return !1;
      },
      Ke = (xe, lt) => {
        qe && (qe.dispose(), qe = void 0), qe = lB().showInstantHover({
          content: lt,
          target: xe,
          position: {
            hoverPosition: $u.ABOVE
          },
          appearance: {
            showPointer: !1,
            compact: !0,
            skipFadeInAnimation: !0
          }
        });
      },
      nt = xe => {
        const lt = xe.target;
        if (!Vc(lt)) return;
        const Ne = Je(lt) ?? lt,
          tt = Ne.getAttribute("data-typeahead-type");
        if (tt && tt === ro.folder) {
          const ot = Ne.getAttribute("data-mention-key"),
            gt = Ne.getAttribute("data-mention-name");
          if (!ot || !gt) return;
          const pt = t.folderSelections.find(mt => mt.relativePath.split("/").pop() === gt);
          pt && Ke(Ne, pt.relativePath);
        } else if (tt && (tt === ro.file || tt === ro.code)) {
          const ot = Ne.getAttribute("data-mention-key");
          if (!ot) return;
          const gt = z.get(ot);
          if (gt) {
            const pt = OI0(gt, t);
            if (pt) {
              const mt = e.workspaceContextService.asRelativePath(pt);
              Ke(Ne, mt);
            }
          }
        } else if (tt && tt === "ui-element") {
          const ot = Ne.getAttribute("data-mention-key");
          if (!ot || g === ot) return;
          const pt = lt.closest(".mention") || lt;
          Ue && clearTimeout(Ue), Ue = setTimeout(() => {
            if (g === ot) return;
            const mt = z.get(ot);
            if (mt && mt.metadata?.uiElementData) {
              const bt = mt.metadata.uiElementData,
                It = {
                  element: bt.element,
                  xpath: bt.xpath,
                  textContent: bt.textContent,
                  extra: bt.extra
                };
              qe && (qe.dispose(), qe = void 0), k(), g = ot, Oe = pt.getBoundingClientRect(), S(pt, () => Ie(zeg, {
                selection: It
              }), $u.ABOVE);
            }
          }, 300);
        } else if (tt && tt === "console-log") {
          const ot = Ne.getAttribute("data-mention-key");
          if (!ot) return;
          const pt = Ne.closest(".mention") || Ne;
          Ue && clearTimeout(Ue), Ue = setTimeout(() => {
            const mt = z.get(ot);
            if (mt && mt.metadata?.consoleLogData) {
              const bt = mt.metadata.consoleLogData;
              qe && (qe.dispose(), qe = void 0), k();
              const It = lB(),
                Tt = bt.message.split(`
`).slice(0, 10).join(`
`),
                Gt = bt.message.split(`
`).length > 10;
              qe = It.showInstantHover({
                content: {
                  value: `\`\`\`
${Tt}${Gt ? `
...` : ""}
\`\`\``,
                  supportThemeIcons: !0,
                  supportHtml: !0
                },
                target: pt,
                position: {
                  hoverPosition: $u.ABOVE
                },
                appearance: {
                  showPointer: !1,
                  compact: !0,
                  skipFadeInAnimation: !0
                }
              });
            }
          }, 300);
        } else if (tt && (tt === ro.git_diff || tt === "diffs")) {
          const ot = Ne.getAttribute("data-mention-key");
          if (!ot) return;
          const pt = z.get(ot)?.metadata?.hoverText || "Diff with Main";
          qe && (qe.dispose(), qe = void 0), qe = lB().showInstantHover({
            content: pt,
            target: lt,
            position: {
              hoverPosition: $u.ABOVE
            },
            appearance: {
              showPointer: !1,
              compact: !0,
              skipFadeInAnimation: !0
            }
          });
        } else if (tt && tt === "browser-changes") {
          const ot = Ne.getAttribute("data-mention-key");
          if (!ot || g === ot) return;
          const pt = Ne.closest(".mention") || Ne;
          Ue && clearTimeout(Ue), Ue = setTimeout(() => {
            if (g === ot) return;
            const mt = z.get(ot);
            if (mt?.metadata?.uiElementData) try {
              const bt = JSON.parse(mt.metadata.uiElementData.extra || "{}"),
                It = {
                  changeCount: bt.changeCount || 0,
                  changes: bt.changes || []
                };
              qe && (qe.dispose(), qe = void 0), k(), g = ot, Oe = pt.getBoundingClientRect(), S(pt, () => Ie(rC0, {
                data: It
              }), $u.ABOVE);
            } catch (bt) {
              console.error("Error parsing browser changes data:", bt);
            }
          }, 300);
        }
      },
      ze = () => {
        Pe && (clearTimeout(Pe), Pe = void 0), k(), g = void 0, Oe = void 0, document.removeEventListener("mousemove", ct);
      },
      ct = xe => {
        if (rt(xe.clientX, xe.clientY)) {
          Pe && (clearTimeout(Pe), Pe = void 0);
          return;
        }
        ze();
      },
      ht = xe => {
        const lt = xe.target;
        if (!Vc(lt)) return;
        const He = lt.getAttribute("data-typeahead-type");
        if (He && (He === ro.folder || He === ro.file || He === ro.code || He === ro.git_diff)) qe && (qe.dispose(), qe = void 0);else if (He === "ui-element" || He === "browser-changes") {
          const Ne = Je(xe.target);
          if (Ne && it(xe, Ne)) return;
          if (Ue && (clearTimeout(Ue), Ue = void 0), qe && (qe.dispose(), qe = void 0), g) {
            if (Oe = ((Ne || lt).closest(".mention") || Ne || lt).getBoundingClientRect(), rt(xe.clientX, xe.clientY)) {
              document.addEventListener("mousemove", ct);
              return;
            }
            Pe && clearTimeout(Pe), document.addEventListener("mousemove", ct), Pe = setTimeout(() => {
              ze();
            }, 150);
            return;
          }
          g = void 0;
        } else He === "console-log" && (Ue && (clearTimeout(Ue), Ue = void 0), qe && (qe.dispose(), qe = void 0));
      };
    Fe.addEventListener("mouseenter", nt, !0), Fe.addEventListener("mouseleave", ht, !0), Zn(() => {
      Fe.removeEventListener("click", $e), Le(), Fe.removeEventListener("mouseenter", nt, !0), Fe.removeEventListener("mouseleave", ht, !0), document.removeEventListener("mousemove", ct), Ue && clearTimeout(Ue), Pe && clearTimeout(Pe), g = void 0, Oe = void 0;
    });
  });
  const U = o.registerCommand(fqe, Fe => c() === "/" ? !1 : c() && Te().length > 0 ? a() !== ro.none ? (l(ro.none), ie(), ee(""), !0) : (u(!1), Ce([]), t.onMentionsMenuClose?.(), !0) : !1, rCe);
  Zn(() => {
    U();
  });
  const [j, $] = Yt([]),
    [H, W] = Yt([]),
    z = new Map(),
    K = o.registerMutationListener(WIt, Fe => {
      for (let [we, $e] of Fe) if ($e === "created") o.update(() => {
        const Le = wP(we);
        if (Le) {
          if (z.set(we, Le), Le.metadata?.selectedOption) Q(Le.metadata.selectedOption, Le);else if (Le.metadata?.selection && Le.metadata.selection.type === Hx.Code) {
            const qe = Le.metadata.selection;
            if (!(Array.isArray(t.selections) ? t.selections.some(Pe => Pe.uuid === Le.storedKey) : !1)) {
              const Pe = {
                ...qe.selectionWithoutUuid,
                uuid: Le.storedKey
              };
              t.insertSelection(Pe);
            }
          }
        }
      });else if ($e === "updated") o.getEditorState().read(() => {
        const Le = wP(we);
        Le && z.set(we, Le);
      });else if ($e === "destroyed") {
        se(!1), l(ro.none);
        const Le = O(we);
        if (Le) {
          const qe = Le.__contextIntent;
          if (qe) {
            const Ue = P();
            Ue !== void 0 && e.aiContextSessionService.updateContextSession(Ue.uuid, {
              removedIntentUuids: [qe.uuid],
              upsertedIntents: [],
              rerankEndpoint: void 0
            });
          }
        }
        z.delete(we), Y.delete(we), Le && $I0({
          fileSelections: t.fileSelections,
          selections: t.selections,
          folderSelections: t.folderSelections,
          commits: t.commits,
          pullRequests: t.pullRequests,
          diffToMainUuid: t.diffToMainUuid,
          gitDiffUuid: t.gitDiffUuid,
          imageSelections: t.imageSelections,
          links: t.linksSelections,
          currentFileKeys: j(),
          playwrightKeys: H(),
          cursorCommandIds: t.cursorCommandIds
        }, t, we, Le.storedKey);
      }
    });
  Zn(() => {
    K();
  });