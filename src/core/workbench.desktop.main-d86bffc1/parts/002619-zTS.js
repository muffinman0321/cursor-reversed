async function zTS(e, t, n) {
  const i = await nhm(e, t, n);
  if (!i) {
    console.warn("[citationLinkUtils] Could not resolve citation path, falling back to opener:", e);
    try {
      await n.openerService.open(e, {
        fromUserGesture: !0
      });
    } catch (r) {
      console.error("[citationLinkUtils] Failed to open href via opener:", e, r);
    }
    return;
  }
  if (i.exists) {
    try {
      await n.openerService.open(i.uri, {
        fromUserGesture: !0
      });
    } catch (r) {
      console.error("[citationLinkUtils] Failed to open resolved citation:", e, r);
    }
    return;
  }
  console.debug("[citationLinkUtils] Resolved path does not exist, falling back to opener:", e, i.uri.toString());
  try {
    await n.openerService.open(TCr(e) !== void 0 ? i.uri : e, {
      fromUserGesture: !0
    });
  } catch (r) {
    console.error("[citationLinkUtils] Failed to open href via opener fallback:", e, r);
  }
}
function KTS(e) {
  if (e.endsWith("/")) return !0;
  const t = e.split("/").pop() ?? e;
  return t.includes(".") ? (t.startsWith(".") && t.indexOf(".", 1) === -1, !1) : !0;
}
function YTS(e, t, n) {
  const i = qTS(e, t, n.workspaceContextService, n.pathService.resolvedUserHome);
  if (!i) return ["file-icon"];
  const r = KTS(e) ? Mg.FOLDER : Mg.FILE;
  return w1(n.modelService, n.languageService, i, r);
}
function XTS(e, {
  path: t,
  startLine: n,
  endLine: i
}) {
  if (Qqt(t)) return;
  const r = NEo({
    bcId: e,
    absolutePath: t
  });
  return r === void 0 || n === void 0 ? r : q3(r, {
    startLineNumber: n,
    startColumn: 1,
    endLineNumber: i ?? n,
    endColumn: Number.MAX_SAFE_INTEGER
  });
}
function ihm(e, t) {
  return n => {
    const i = gTe(n),
      r = i?.kind === "cloud" && i.file ? XTS(i.id, i.file) : void 0;
    if (r && t.fileService.hasProvider(r)) {
      t.openerService.open(r, {
        fromUserGesture: !0
      }).catch(Vr);
      return;
    }
    if (i) {
      t.openerService.open(j1t(i), {
        fromUserGesture: !0
      }).catch(Vr);
      return;
    }
    if (TCr(n) !== void 0 || jda(n) !== void 0 || tHt(n)) {
      zTS(n, e, t).catch(s => {
        console.error("[citationLinkUtils] Error in link click handler:", s);
      });
      return;
    }
    t.openerService.open(n, {
      fromUserGesture: !0
    }).catch(s => {
      console.error("[citationLinkUtils] Error opening link:", n, s);
    });
  };
}
function ZTS(e, t) {
  return n => YTS(n, e, t);
}
SH(), I(), mi();
import { useCallback as QTS, useEffect as JTS, useMemo as rhm, useRef as eES } from "./react-runtime/react/esm-index-production.js";
import { jsx as tES } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nES({
  codeBlockTokenizer: e,
  contentClassName: t,
  editable: n,
  iconProvider: i,
  initialMarkdown: r,
  isStreaming: s,
  markdown: o,
  onAddToChat: a,
  onCitationClick: c,
  onLinkClick: l,
  onEditorReady: u,
  onMarkdownChange: h,
  placeholder: p,
  style: g,
  wrapperClassName: f
}) {
  const v = eES(null);
  JTS(() => (u?.(v.current), () => {
    u?.(null);
  }), [u]);
  const b = l ?? c,
    y = QTS(A => {
      b?.(A);
    }, [b]),
    w = iQe(),
    E = rhm(() => [yxu({
      tokenizer: e,
      asyncDebounceMs: 120
    }), LAu(), aMu({
      resizable: !1
    }), fxu({
      onLinkClick: b ? y : void 0,
      iconProvider: i,
      fileIconVariant: w
    }), Pxu({
      onLinkClick: b ? y : void 0
    })], [e, b, y, i, w]),
    x = rhm(() => {
      if (a) return {
        actions: [{
          key: "addToChat",
          label: "Add to Chat",
          shortcut: "\u2318L",
          onAction: ({
            selectedText: A,
            from: M,
            to: D
          }) => {
            a(A, M, D);
          }
        }]
      };
    }, [a]);
  return tES(KRu, {
    className: f,
    contentClassName: t,
    editable: n,
    initialMarkdown: r,
    isStreaming: s,
    markdown: o,
    onMarkdownChange: h,
    placeholder: p,
    plugins: E,
    ref: v,
    selectionTooltip: x,
    style: g,
    variant: "document"
  });
}
I(), ti(), uu(), br(), gn(), Ov(), ut(), tr(), Lit(), ho();
function iES(e) {
  const {
      input: t,
      resource: n
    } = e,
    i = xr(),
    [r, s] = $t(null),
    [o, a] = $t(""),
    [c, l] = $t([]),
    [u, h] = $t("Untitled Plan"),
    [p, g] = $t(""),
    [f, v] = $t(!1),
    [b, y] = $t([]),
    [w, E] = $t(!1),
    [x, A] = $t(null),
    M = {
      isWriting: !1,
      lastWrittenBody: null,
      lastWrittenTodosJson: null
    };
  let D;
  const L = new RTe(),
    O = {
      todoWrite: void 0
    },
    F = He(() => {
      const ee = r();
      if (ee) try {
        const ne = i.composerDataService.getHandleIfLoadedReactive(ee);
        return ne && ne.data.hasLoaded ? ne : void 0;
      } catch {
        return;
      }
    }),
    H = He(() => {
      const ee = F();
      if (!ee) return !1;
      const ne = i.composerDataService.getToolFormer(ee);
      if (!ne) return !1;
      const oe = n.toString(),
        ce = ee.data.fullConversationHeadersOnly,
        le = ce.length,
        ue = ee.data.status;
      return yr(() => {
        for (let de = le - 1; de >= 0; de--) {
          const pe = ce[de],
            fe = ne.getBubbleData(pe.bubbleId);
          if (fe?.tool === ct.CREATE_PLAN) {
            const me = fe.additionalData?.planUri;
            if (me && me === oe) return fe.status === "loading";
          }
        }
        return !1;
      });
    }),
    B = ee => ee.map(ne => ({
      ...ne,
      dependencies: ne.dependencies ?? []
    })),
    G = ee => ee.replace(/\r\n/g, `
`).replace(/([^\n])(```)/g, `$1

$2`),
    j = ee => G(ee).replace(/[ \t]+$/gm, ""),
    q = ee => JSON.stringify(ee.map(ne => ({
      id: ne.id,
      content: ne.content,
      status: ne.status
    }))),
    z = async () => {
      const ee = i.modelService.getModel(n);
      return ee && (i.textFileService.files.get(n)?.isDirty() ?? !1) ? ee.getValue() : (await i.fileService.readFile(n)).value.toString();
    },
    Y = async () => {
      try {
        const ne = (await i.fileService.readFile(n)).value.toString(),
          oe = m$e(ne);
        if (oe) {
          const le = oe.frontmatter;
          h(le.name || "Untitled Plan"), g(le.overview || ""), v(le.isProject ?? !1);
          const ue = B(le.todos || []);
          if (l(ue), le.isProject && le.phases && le.phases.length > 0) {
            const de = le.phases.map(pe => ({
              name: pe.name,
              todos: B(pe.todos || [])
            }));
            y(de);
          } else y([]);
          a(G(oe.body)), E(!0);
        } else {
          const le = xir(ne),
            ue = le.frontmatter;
          h(ue.name || "Untitled Plan"), g(ue.overview || ""), v(ue.isProject ?? !1);
          const de = B(ue.todos || []);
          l(de), y([]), a(G(le.body)), E(!0);
        }
        const ce = await i.composerPlanService.getRegistryEntry(n);
        ce && s(ce.createdBy);
      } catch (ee) {
        console.error("[usePlanEditorState] Error parsing plan:", ee), E(!0);
      }
    },
    Z = async () => {
      M.isWriting = !0;
      try {
        const ee = c(),
          ne = f(),
          oe = b(),
          ce = {
            todos: ee,
            isProject: ne,
            phases: ne && oe && oe.length > 0 ? oe.map(fe => ({
              name: fe.name,
              todos: fe.todos
            })) : void 0
          },
          le = t.getCachedFrontmatter();
        le && t.setCachedFrontmatter({
          ...le,
          ...ce
        });
        const ue = r();
        let de = await i.planStorageService.getRegistryEntry(n);
        de || (de = await i.planStorageService.registerExistingPlan(n, ue ?? void 0));
        const pe = o();
        M.lastWrittenBody = pe, M.lastWrittenTodosJson = q(ee), await i.planStorageService.updatePlanMetadataWithBody(n, ce, pe, ue ?? void 0), t.setFrontmatterDirty(!1);
      } catch (ee) {
        console.error("[usePlanEditorState] Error updating todos:", ee), M.lastWrittenBody = null, M.lastWrittenTodosJson = null;
      } finally {
        M.isWriting = !1;
      }
    },
    X = async () => {
      if (M.isWriting) return;
      const ee = L.bump("reload");
      try {
        const ne = await z();
        if (!ee.isCurrent()) return;
        const oe = m$e(ne),
          ce = oe ? void 0 : xir(ne),
          le = oe ? oe.body : ce?.body ?? ne,
          ue = G(le),
          de = (oe ? oe.frontmatter : ce?.frontmatter) ?? {
            name: "Untitled Plan",
            overview: "",
            todos: []
          },
          pe = B(de.todos || []),
          fe = q(pe);
        if (M.lastWrittenBody !== null && j(ue) === j(M.lastWrittenBody) && fe === M.lastWrittenTodosJson) return;
        const me = o(),
          Ce = c(),
          ye = !nh(pe, Ce, (Qe, lt) => Qe.id === lt.id && Qe.content === lt.content && Qe.status === lt.status),
          ke = de.isProject ?? !1,
          Re = de.phases ?? [],
          Ne = f(),
          Ke = b(),
          qe = ke !== Ne,
          je = Re.length !== Ke.length || Re.some((Qe, lt) => Qe.name !== Ke[lt]?.name || Qe.todos?.length !== Ke[lt]?.todos?.length),
          it = u(),
          Ge = p(),
          Xe = de.name ?? "Untitled Plan",
          Be = de.overview ?? "";
        if (ue === me && !ye && !(Xe !== it) && !(Be !== Ge) && !qe && !je) return;
        if (t.isDirty() && !i.composerPlanService.isPlanBeingStreamed(n)) {
          t.setConflictMode(!0), D || (D = i.notificationService.prompt(_i.Warning, k(5360, null), [{
            label: k(5361, null),
            run: () => {
              D?.close(), D = void 0, t.setConflictMode(!1), t.save(0).catch(() => {});
            }
          }, {
            label: k(5362, null),
            run: () => {
              D?.close(), D = void 0, t.setConflictMode(!1), t.revert(0).then(() => Y()).catch(() => {});
            }
          }], {
            sticky: !0,
            onCancel: () => {
              D = void 0;
            }
          }), D.onDidClose(() => {
            D = void 0;
          }));
          return;
        }
        if (ye && l(pe), !t.isFrontmatterDirty()) {
          const Qe = t.getCachedFrontmatter();
          Qe && t.setCachedFrontmatter({
            ...Qe,
            name: Xe,
            overview: Be,
            todos: pe,
            isProject: ke,
            phases: ke ? Re : void 0
          });
        }
        if (ue !== me && (a(ue), t.applyExternalBodyUpdate(ue)), Xe !== u() && h(Xe), Be !== p() && g(Be), ke !== f() && v(ke), ke) {
          const Qe = Re.map(lt => ({
            name: lt.name,
            todos: B(lt.todos || [])
          }));
          y(Qe);
        } else y([]);
      } catch (ne) {
        console.error("[usePlanEditorState] Error checking file for reload:", ne);
      }
    },
    K = ee => {
      a(ee), t.setContent(ee);
    },
    Q = ee => {
      l(ee), t.setFrontmatterDirty(!0), O.todoWrite?.schedule();
    },
    te = (ee, ne) => {
      if (!f() || !b()) return;
      const oe = b().slice();
      if (ee >= 0 && ee < oe.length) {
        oe[ee] = {
          ...oe[ee],
          todos: ne
        }, y(oe);
        const ce = oe.flatMap(le => le.todos);
        l(ce), t.setFrontmatterDirty(!0), O.todoWrite?.schedule();
      }
    };
  return il(() => {
    O.todoWrite = new sc(() => {
      yr(() => {
        Z();
      });
    }, 300), Y();
    let ee, ne;
    const oe = () => {
        const Ce = i.modelService.getModel(n);
        Ce && !ee && (ee = Ce.onDidChangeContent(() => {
          M.isWriting || yr(() => {
            X();
          });
        }));
      },
      ce = () => {
        const Ce = t.getBodyModel();
        Ce && !ne && (ne = Ce.onDidChangeContent(() => {
          M.isWriting || yr(() => {
            const ye = Ce.getValue();
            ye !== o() && a(ye);
          });
        }));
      },
      le = () => {
        ee && (ee.dispose(), ee = void 0);
      },
      ue = () => {
        ne && (ne.dispose(), ne = void 0);
      };
    oe(), ce();
    const de = i.modelService.onModelAdded(Ce => {
        Ce.uri.toString() === n.toString() && oe();
        const ye = t.getBodyModel();
        ye && Ce.uri.toString() === ye.uri.toString() && ce();
      }),
      pe = i.modelService.onModelRemoved(Ce => {
        Ce.uri.toString() === n.toString() && le();
        const ye = t.getBodyModel();
        ye && Ce.uri.toString() === ye.uri.toString() && ue();
      }),
      fe = t.onWillSave(() => {
        M.isWriting = !0, O.todoWrite?.isScheduled() && O.todoWrite.flush(), yr(() => {
          M.lastWrittenBody = o(), M.lastWrittenTodosJson = q(c());
        });
      }),
      me = t.onDidSave(() => {
        M.isWriting = !1;
      });
    Rn(() => {
      le(), ue(), de.dispose(), pe.dispose(), fe.dispose(), me.dispose();
    });
  }), Rn(() => {
    O.todoWrite?.isScheduled() && O.todoWrite.flush(), O.todoWrite?.dispose(), L.clear(), D?.close(), D = void 0;
  }), {
    markdownContent: o,
    todos: c,
    planName: u,
    planOverview: p,
    isProject: f,
    phases: b,
    isStreaming: H,
    hasLoadedInitialContent: w,
    composerId: r,
    setMarkdownContent: K,
    setTodos: Q,
    setPhaseTodos: te,
    reload: X,
    setReactEditorRef: A,
    reactEditorRef: x
  };
}
var rES = Et("<div class=plan-editor__footer>"),
  sES = Et("<div class=plan-editor__wrapper>"),
  oES = Et("<div class=plan-editor>");
function aES(e) {
  switch (e) {
    case "pending":
    case "in_progress":
    case "completed":
    case "cancelled":
      return e;
    default:
      return "pending";
  }
}
function shm(e) {
  return {
    id: e.id,
    content: e.content ?? "",
    status: aES(e.status),
    dependencies: e.dependencies
  };
}
function Vda(e) {
  return {
    id: e.id,
    content: e.content,
    status: e.status,
    dependencies: e.dependencies ? [...e.dependencies] : []
  };
}
var ohm = To([]),
  ahm = To(0),
  chm = To(void 0),
  lhm = To(!1);
function cES(e) {
  const t = xr(),
    [n] = Z$e(wSi, t.configurationService, 1),
    [i] = Z$e(Ois, t.configurationService, F_n),
    r = He(() => {
      const le = i(),
        ue = n();
      if (le === F_n) return {
        fontSize: `${ue}em`
      };
      const de = parseFloat(le);
      return {
        fontSize: `${Number.isNaN(de) ? ue : de}em`
      };
    }),
    s = iES({
      input: e.input,
      resource: e.input.resource
    }),
    o = Ug(),
    a = $a(o, ohm),
    c = le => o.set(ohm, le),
    l = $a(o, ahm),
    u = le => o.set(ahm, le),
    h = $a(o, chm),
    p = le => o.set(chm, le),
    g = $a(o, lhm),
    f = le => o.set(lhm, le),
    v = He(() => s.todos().map(shm)),
    b = He(() => s.phases().map(le => ({
      name: le.name,
      todos: le.todos.map(shm)
    }))),
    y = le => t.composerDataService.getComposerDataIfLoaded(le)?.status === "generating";
  sn(() => {
    const le = e.input.resource.fsPath,
      ue = t.planStorageService.onDidChangePlan(de => {
        de.uri.fsPath === le && u(pe => pe + 1);
      });
    Rn(() => ue.dispose());
  });
  const w = He(() => {
      l();
      const le = t.planStorageService.getRegistryEntrySync(e.input.resource);
      if (!le) return {};
      const ue = {};
      for (const [pe, fe] of Object.entries(le.builtBy)) for (const me of fe) ue[me] === void 0 && (ue[me] = []), ue[me].push(pe);
      const de = {};
      for (const [pe, fe] of Object.entries(ue)) de[pe] = {
        composerIds: fe,
        isGenerating: fe.some(me => y(me))
      };
      return de;
    }),
    E = He(() => {
      l();
      const le = s.composerId();
      if (!le) return [];
      const ue = t.composerDataService.allComposersData.allComposers,
        de = t.planStorageService.getRegistryEntrySync(e.input.resource),
        pe = ye => ({
          id: ye.composerId,
          name: ye.name ?? "",
          isAuthor: ye.composerId === le,
          assignedTodoCount: de?.builtBy[ye.composerId]?.length ?? 0,
          isGenerating: y(ye.composerId)
        }),
        fe = ue.find(ye => ye.composerId === le);
      if (!de) return fe ? [pe(fe)] : [];
      const me = new Set(de.referencedBy),
        Ce = ue.filter(ye => ye.composerId !== le && me.has(ye.composerId)).sort((ye, ke) => {
          const Re = ye.lastUpdatedAt ?? ye.createdAt ?? 0,
            Ne = ke.lastUpdatedAt ?? ke.createdAt ?? 0;
          return Re - Ne;
        }).map(pe);
      return fe ? [pe(fe), ...Ce] : Ce;
    }),
    x = () => s.hasLoadedInitialContent() && g(),
    A = le => {
      p(le), e.onScrollableReady?.(le);
    };
  let M = null,
    D = !1,
    L = !1;
  const O = le => le.replace(/\r\n/g, `
`).replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, `

`).trimEnd(),
    F = le => {
      const ue = document.querySelector(".plan-todos-section");
      if (!ue) return;
      const de = ue.closest(".monaco-scrollable-element");
      if (!de) return;
      const pe = de.getBoundingClientRect(),
        fe = ue.getBoundingClientRect(),
        me = le.getCurrentScrollPosition().scrollTop,
        Ce = fe.top - pe.top,
        ye = me + Ce - 12;
      le.setScrollPositionNow({
        scrollTop: Math.max(0, ye)
      });
    };
  sn(() => {
    const le = h();
    if (!le) return;
    const ue = e.input.resource;
    t.composerPlanService.consumePendingScrollToTodos(ue) && setTimeout(() => F(le), 100);
  }), il(() => {
    const le = e.input.resource,
      ue = de => {
        if (de.detail?.uri !== le.toString()) return;
        const fe = h();
        fe && setTimeout(() => F(fe), 50);
      };
    window.addEventListener("markdownPlanEditor:scrollToTodos", ue), Rn(() => {
      window.removeEventListener("markdownPlanEditor:scrollToTodos", ue);
    });
  }), il(() => {
    const ue = e.delegate?.getContainer();
    if (!ue) return;
    const de = pe => {
      const me = pe.detail?.element;
      if (!me) return;
      const Ce = h();
      if (!Ce) return;
      const ye = ue.querySelector(".plan-editor__scrollable .monaco-scrollable-element");
      if (!ye) return;
      const ke = ye.getBoundingClientRect(),
        Re = me.getBoundingClientRect(),
        Ne = Ce.getCurrentScrollPosition().scrollTop,
        Ke = Re.top - ke.top,
        qe = ke.height,
        je = Ne + Ke - qe / 2;
      Ce.setScrollPositionNow({
        scrollTop: Math.max(0, je)
      });
    };
    ue.addEventListener("markdownPlanEditor:scrollToElement", de), Rn(() => {
      ue.removeEventListener("markdownPlanEditor:scrollToElement", de);
    });
  }), sn(() => {
    x() && requestAnimationFrame(() => {
      e.onContentReady?.();
    });
  }), il(() => {
    yr(() => {
      e.onReloadReady && e.onReloadReady(s.reload);
    });
    const le = e.input.resource,
      ue = e.delegate;
    let de, pe;
    const fe = ue?.getContainer();
    if (fe) {
      const me = () => {
        if (le) {
          const Ce = new CustomEvent("markdownPlanEditor:acceptPlan", {
            detail: {
              uri: le.toString()
            }
          });
          window.dispatchEvent(Ce);
        }
      };
      fe.addEventListener("acceptPlan", me), de = () => {
        fe.removeEventListener("acceptPlan", me);
      };
    }
    if (ue) {
      const me = ye => {
        if (t.editorService.activeEditorPane !== ue) return;
        const Re = new Cu(ye),
          Ne = t.keybindingService.softDispatch(Re, ye.target),
          Ke = ye.ctrlKey || ye.metaKey;
        if (ye.key === "Tab" && Ke && (!Ne || Ne.kind === 0)) {
          const Ge = ye.shiftKey ? "workbench.action.quickOpenNextRecentlyUsedEditorInGroup" : "workbench.action.quickOpenPreviousRecentlyUsedEditorInGroup";
          ye.preventDefault(), ye.stopPropagation(), t.commandService.executeCommand(Ge).catch(() => {});
          return;
        }
        if ((ye.key === "l" || ye.key === "L") && Ke && !ye.altKey) {
          const it = s.reactEditorRef()?.editor;
          if (it) {
            const {
              from: Ge,
              to: Xe
            } = it.state.selection;
            if (Ge !== Xe) {
              const Be = it.state.doc.textBetween(Ge, Xe, " ");
              ye.preventDefault(), ye.stopPropagation(), ye.shiftKey ? q(Be, Ge, Xe) : j(Be, Ge, Xe);
              return;
            }
          }
        }
      };
      window.addEventListener("keydown", me, !0), pe = () => {
        window.removeEventListener("keydown", me, !0);
      };
    }
    Rn(() => {
      de?.(), pe?.();
    });
  });
  const H = xJh(t.languageService),
    B = ihm(e.input.resource, {
      workspaceContextService: t.workspaceContextService,
      fileService: t.fileService,
      openerService: t.openerService,
      editorService: t.editorService,
      modelService: t.modelService,
      languageService: t.languageService,
      pathService: t.pathService
    }),
    G = (le, ue, de, pe) => {
      if (!ue) {
        t.commandService.executeCommand(Kkt);
        return;
      }
      const fe = s.reactEditorRef()?.editor;
      if (!fe) return;
      const me = GAu(fe, de, pe),
        Ce = {
          uri: e.input.resource,
          range: {
            selectionStartLineNumber: me.range.startLine,
            selectionStartColumn: me.range.startColumn,
            positionLineNumber: me.range.endLine,
            positionColumn: me.range.endColumn
          },
          text: me.fencedText,
          rawText: me.selectedText
        };
      t.commandService.executeCommand(le, {
        codeSelections: [Ce]
      }).catch(() => {
        t.commandService.executeCommand(Kkt);
      });
    },
    j = (le, ue, de) => {
      G(Ret, le, ue, de);
    },
    q = (le, ue, de) => {
      G(aLn, le, ue, de);
    },
    z = le => {
      if (s.hasLoadedInitialContent()) {
        if (M !== null && le === M) {
          D = !1;
          return;
        }
        if (D) {
          D = !1, M = le;
          const ue = O(s.markdownContent()),
            de = O(le);
          if (ue === de) return;
        }
        L = !0, M = le, s.setMarkdownContent(le);
      }
    },
    Y = le => {
      s.setTodos(le.map(Vda));
    },
    Z = (le, ue) => {
      s.setPhaseTodos(le, ue.map(Vda));
    },
    X = async (le, ue) => {
      await t.composerPlanService.buildSelectedTodosInNewAgent(e.input.resource, le.map(Vda));
    },
    K = (le, ue) => {
      const de = ue[0];
      de && t.composerService.openComposer(de);
    },
    Q = le => {
      c([...le]);
    },
    te = le => {
      t.composerService.openComposer(le);
    },
    ee = () => e.input.resource.scheme !== ft.cursorPlan ? e.input.resource : t.planStorageService.getRegistryEntrySync(e.input.resource)?.uri ?? e.input.resource,
    ne = async () => {
      try {
        const le = await t.composerService.createComposer({
          unifiedMode: "agent",
          openInNewTab: !0
        });
        if (!le?.composerId) return;
        const ue = ee();
        let de = "";
        try {
          de = (await t.planStorageService.loadPlanByUri(ue)).body;
        } catch (fe) {
          console.warn("[PlanEditorView] Failed to load plan content for new agent:", fe);
        }
        if (await t.composerPlanService.registerComposerReference(e.input.resource, le.composerId), await t.composerService.openComposer(le.composerId), !de) return;
        const pe = de.split(`
`).length;
        t.composerContextService.addContext({
          composerHandle: le.weakHandle,
          contextType: "selections",
          value: {
            uri: ue,
            text: de,
            rawText: de,
            range: {
              selectionStartLineNumber: 1,
              selectionStartColumn: 1,
              positionLineNumber: pe,
              positionColumn: 1
            }
          },
          shouldShowPreview: !1
        });
      } catch (le) {
        console.error("[PlanEditorView] Error creating referenced plan agent:", le);
      }
    };
  sn(() => {
    const le = s.markdownContent(),
      ue = s.reactEditorRef();
    if (L) {
      L = !1, M = le;
      return;
    }
    ue && le !== M && (D = !0, ue.setMarkdown(le), M = ue.getMarkdown());
  });
  const oe = () => _e(Dt, {
      get when() {
        return !s.isStreaming();
      },
      get children() {
        var le = rES();
        return Fe(le, _e(aj, {
          reactComponent: GTS,
          get reactProps() {
            return {
              todos: v(),
              isProject: s.isProject(),
              phases: s.isProject() ? b() : void 0,
              onTodosChange: Y,
              onPhaseTodosChange: Z,
              onBuildSelectedTodos: X,
              isEditable: !0,
              todoAssignments: w(),
              onTodoAssignmentClick: K,
              onTodoAssignmentHoverChange: Q
            };
          },
          get portalRoot() {
            return t.portalElement;
          }
        }), null), Fe(le, _e(Dt, {
          get when() {
            return s.composerId();
          },
          get children() {
            return _e(aj, {
              reactComponent: NTS,
              get reactProps() {
                return {
                  agents: E(),
                  highlightedAgentIds: a(),
                  onAgentClick: te,
                  onNewAgent: ne
                };
              },
              get portalRoot() {
                return t.portalElement;
              }
            });
          }
        }), null), le;
      }
    }),
    ce = le => {
      s.setReactEditorRef(le), e.onEditorReady?.(le), le && (M = le.getMarkdown(), f(!0));
    };
  return (() => {
    var le = oES();
    return Fe(le, _e(V8, {
      get class() {
        return `plan-editor__scrollable${x() ? "" : " plan-editor__scrollable--hidden"}`;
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
      setScrollableRef: A,
      get children() {
        var ue = sES();
        return Fe(ue, _e(aj, {
          reactComponent: nES,
          get reactProps() {
            return {
              initialMarkdown: s.markdownContent(),
              onMarkdownChange: z,
              editable: !0,
              isStreaming: s.isStreaming(),
              placeholder: "Start writing your plan...",
              wrapperClassName: "plan-editor__richtext",
              contentClassName: "plan-editor__richtext-content",
              onEditorReady: ce,
              onLinkClick: B,
              onAddToChat: j,
              codeBlockTokenizer: H,
              style: r()
            };
          },
          get portalRoot() {
            return t.portalElement;
          }
        }), null), Fe(ue, oe, null), ue;
      }
    })), le;
  })();
}
var lES = (e, t, n, i) => {
  let r,
    s = !1,
    o,
    a,
    c = null;
  const l = f => {
      a = f;
    },
    u = f => {
      c = f;
    },
    h = f => {
      a && a.setScrollPositionNow({
        scrollTop: f.scrollTop,
        scrollLeft: f.scrollLeft
      }), f.cursor && c && c.setCursorPosition(f.cursor.from, f.cursor.to);
    },
    p = () => {
      s = !0, o && (h(o), o = void 0);
    };
  return {
    ...IS(() => _e(cES, {
      input: n,
      delegate: i,
      onReloadReady: f => {
        r = f;
      },
      onContentReady: p,
      onScrollableReady: l,
      onEditorReady: u
    }), e, t),
    reload: async () => {
      r && (await r());
    },
    getViewState: () => {
      if (!a) return;
      const f = a.getCurrentScrollPosition(),
        v = {
          scrollTop: f.scrollTop,
          scrollLeft: f.scrollLeft
        },
        b = c?.getCursorPosition();
      return b && (v.cursor = b), v;
    },
    setViewState: f => {
      s ? h(f) : o = f;
    }
  };
};
we(), hi(), VUn(), dn(), rl(), ZG(), Wi(), $i(), I(), we(), Ct(), dn(), ka(), yu(), ao(), I(), Jt(), Hr(), dn(), ka(), yu(), ao(), rIt();
var uES = new Mt("markdownPlanEditorFindWidgetFocused", !1),
  qda = class extends kst {
    constructor(e, t, n, i, r) {
      super({
        showCommonFindToggles: !0,
        checkImeCompletionState: e.checkImeCompletionState,
        enableSash: !0,
        showResultCount: !0,
        initialWidth: 419
      }, t, n, i, r), this._delegate = e, this._findWidgetFocused = uES.bindTo(n), this._register(e.hasFindResult(s => {
        this.updateButtons(s), this.focusFindBox();
      })), this._register(e.onDidStopFind(() => {
        this.updateButtons(!1);
      })), this._register(Yt(this.getFindInputDomNode(), "keydown", s => {
        (s.keyCode === ve.Enter || s.key === "Enter") && (s.preventDefault(), s.stopPropagation(), this.find(s.shiftKey));
      }));
    }
    async _getResultCount() {
      return await this._delegate.getResultCount();
    }
    find(e) {
      const t = this.inputValue;
      t && (this._delegate.find(t, e), this.updateResultCount());
    }
    hide(e = !0) {
      super.hide(e), this._delegate.stopFind(!0), this._delegate.focus();
    }
    _onInputChanged() {
      const e = this.inputValue;
      return e ? this._delegate.updateFind(e, {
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
      const e = this.inputValue;
      e && this._delegate.find(e, !1);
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
  };
qda = re([C(1, Mv), C(2, Tn), C(3, _a), C(4, Yr)], qda), I();
function zda() {
  return {
    query: "",
    ranges: [],
    currentIndex: -1
  };
}
function uhm() {
  return typeof CSS < "u" && CSS.highlights !== void 0;
}
function dES(e, t, n) {
  if (!t) return [];
  const i = [],
    r = n.isCaseSensitive ? t : t.toLowerCase(),
    s = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, null);
  let o;
  for (; o = s.nextNode();) {
    const a = n.isCaseSensitive ? o.textContent || "" : (o.textContent || "").toLowerCase();
    let c = 0,
      l;
    for (; (l = a.indexOf(r, c)) !== -1;) {
      const u = document.createRange();
      u.setStart(o, l), u.setEnd(o, l + t.length), i.push(u), c = l + 1;
    }
  }
  return i;
}
function dhm(e) {
  if (!uhm()) return;
  const {
    ranges: t,
    currentIndex: n
  } = e;
  if (CSS.highlights.delete("plan-find-all"), CSS.highlights.delete("plan-find-current"), t.length === 0) return;
  const i = t.filter((r, s) => s !== n);
  if (i.length > 0) {
    const r = new Highlight(...i);
    CSS.highlights.set("plan-find-all", r);
  }
  if (n >= 0 && n < t.length) {
    const r = new Highlight(t[n]);
    CSS.highlights.set("plan-find-current", r);
  }
}
function hES() {
  uhm() && (CSS.highlights.delete("plan-find-all"), CSS.highlights.delete("plan-find-current"));
}
function pES(e) {
  const {
    ranges: t,
    currentIndex: n
  } = e;
  if (n < 0 || n >= t.length) return;
  const r = t[n].startContainer,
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
function mES(e, t) {
  const {
    ranges: n,
    currentIndex: i
  } = e;
  return n.length === 0 ? -1 : t ? i <= 0 ? n.length - 1 : i - 1 : i >= n.length - 1 ? 0 : i + 1;
}
var Kda = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._options = e, this._contextViewService = t, this._contextKeyService = n, this._hoverService = i, this._keybindingService = r, this._hasFindResultEmitter = this._register(new be()), this._onDidStopFindEmitter = this._register(new be()), this.hasFindResult = this._hasFindResultEmitter.event, this.onDidStopFind = this._onDidStopFindEmitter.event, this.checkImeCompletionState = !0, this._v2SearchState = zda();
  }
  mount(e) {
    this._findWidget = this._register(new qda(this, this._contextViewService, this._contextKeyService, this._hoverService, this._keybindingService));
    const t = document.createElement("div");
    t.className = "markdown-plan-editor-find-widget";
    const n = e.querySelector(".plan-editor");
    (n ?? e).appendChild(t), t.appendChild(this._findWidget.getDomNode());
    const i = (n ?? e).clientWidth || 0;
    this._findWidget.layout(i);
  }
  reveal() {
    if (!this._findWidget) return;
    this._findWidget.reveal();
    const e = this._options.getContainer(),
      n = (e?.querySelector(".plan-editor") ?? e)?.clientWidth || 0;
    this._findWidget.layout(n);
  }
  layout(e) {
    this._findWidget?.layout(e);
  }
  getWidget() {
    return this._findWidget;
  }
  find(e, t) {
    this._navigateV2Match(t);
  }
  updateFind(e, t) {
    const n = this._searchV2Editor(e, {
      isCaseSensitive: t.isCaseSensitive
    });
    this._hasFindResultEmitter.fire(n > 0);
  }
  stopFind(e) {
    this._clearV2SearchHighlights(), this._onDidStopFindEmitter.fire();
  }
  focus() {}
  async getResultCount() {
    const {
      ranges: e,
      currentIndex: t
    } = this._v2SearchState;
    return {
      resultCount: e.length,
      resultIndex: t >= 0 ? t : 0
    };
  }
  _searchV2Editor(e, t) {
    if (this._clearV2SearchHighlights(), !e) return this._v2SearchState = zda(), 0;
    const n = this._options.getContainer();
    if (!n) return 0;
    const i = n.querySelector(".plan-editor .tiptap, .plan-editor .ProseMirror");
    if (!i) return 0;
    const r = dES(i, e, t);
    return this._v2SearchState = {
      query: e,
      ranges: r,
      currentIndex: r.length > 0 ? 0 : -1
    }, dhm(this._v2SearchState), r.length > 0 && this._scrollToV2Match(0), r.length;
  }
  _scrollToV2Match(e) {
    e < 0 || e >= this._v2SearchState.ranges.length || (this._v2SearchState.currentIndex = e, dhm(this._v2SearchState), pES(this._v2SearchState));
  }
  _navigateV2Match(e) {
    if (this._v2SearchState.ranges.length === 0) return;
    const t = mES(this._v2SearchState, e);
    this._scrollToV2Match(t);
  }
  _clearV2SearchHighlights() {
    hES(), this._v2SearchState = zda();
  }
  dispose() {
    this._clearV2SearchHighlights(), super.dispose();
  }
};
Kda = re([C(1, Mv), C(2, Tn), C(3, _a), C(4, Yr)], Kda), L_();