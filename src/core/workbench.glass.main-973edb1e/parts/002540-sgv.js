function sgv({
  todos: t,
  onTodosChange: e,
  isEditable: n = !0,
  isProject: i = !1,
  phases: r,
  onPhaseTodosChange: s,
  onBuildSelectedTodos: o,
  todoAssignments: a,
  onTodoAssignmentClick: l,
  onTodoAssignmentHoverChange: c
}) {
  const [u, d] = Byw(Oyw, void 0, Yfv),
    [h, p] = Zfv(!1),
    f = v5((Y, Q) => {
      const X = t.map(ee => ee.id === Y ? {
        ...ee,
        content: Q
      } : ee);
      e(X);
    }, [t, e]),
    g = v5(Y => {
      const Q = qfv(t, Y);
      e(Q);
    }, [t, e]),
    _ = v5(Y => (Q, X) => {
      if (!s || !r) return;
      const ee = r[Y];
      if (!ee) return;
      const te = ee.todos.map(ie => ie.id === Q ? {
        ...ie,
        content: X
      } : ie);
      s(Y, te);
    }, [s, r]),
    b = v5(Y => Q => {
      if (!s || !r) return;
      const X = r[Y];
      if (!X) return;
      const ee = qfv(X.todos, Q);
      s(Y, ee);
    }, [s, r]),
    y = v5(Y => Q => {
      s?.(Y, Q);
    }, [s]),
    S = Xfv(u, jKe),
    k = S.size > 0,
    w = v5((Y, Q, X) => {
      d(Gfv({
        todoId: Y,
        todoIndex: Q,
        phaseIndex: jKe,
        shiftKey: X,
        todos: t
      }));
    }, [t]),
    T = v5(() => {
      d(ERt(jKe));
    }, []),
    I = v5(Y => {
      const Q = zfv(t, S, Y);
      e(Q), d(ERt(jKe)), p(!1);
    }, [t, e, S]),
    A = v5(() => {
      const Y = HAs(t, S);
      e(Y), d(ERt(jKe)), p(!1);
    }, [t, e, S]),
    P = v5(Y => {
      const Q = HAs(t, new Set([Y]));
      e(Q);
    }, [t, e]),
    M = v5(async () => {
      if (!o || S.size === 0) return;
      const Y = t.filter(Q => S.has(Q.id));
      await o(Y, jKe), d(ERt(jKe));
    }, [t, o, S]),
    N = t.length === 0 || (t[t.length - 1]?.content.trim() ?? "") !== "",
    O = v5(() => {
      if (!N) return;
      const Y = nYl();
      e([...t, Y]), setTimeout(() => {
        const Q = document.querySelector(`[data-todo-id="${Y.id}"] textarea`);
        Q instanceof HTMLTextAreaElement && Q.focus();
      }, 0);
    }, [N, t, e]),
    U = !n,
    j = {
      className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1p0p6hz glass-jbqb8w"
    },
    $ = {
      className: "glass-78zum5 glass-dt5ytf"
    },
    H = {
      className: "glass-78zum5 glass-6s0dn4 glass-isnujt glass-11twubx glass-fc7y3v glass-1yxxptd glass-1xte0cv glass-o1l8bm glass-4b2ntj glass-1a02dak glass-2lprc glass-iu1vb2 glass-so031l glass-1q0q8m5 glass-1jfuf7k"
    },
    W = {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-8x9d4c"
    },
    z = {
      className: "glass-2lah0s"
    },
    K = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa"
    },
    G = {
      0: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ypdohk glass-dpxx8g"
      },
      1: {
        className: "glass-1qx5ct2 glass-1yxxptd glass-fc7y3v glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-t0e3qv"
      }
    }[!!U << 0];
  return i && r && r.length > 0 ? QT("div", {
    className: pi("ui-plan", j.className, "plan-todos-section"),
    style: j.style,
    children: r.map((Y, Q) => QT(Uyw, {
      dispatchSelection: d,
      isEditable: n,
      onBuildSelectedTodos: o,
      onContentChange: _(Q),
      onPhaseTodosChange: y(Q),
      onStatusCycle: b(Q),
      onTodoAssignmentClick: l,
      onTodoAssignmentHoverChange: c,
      phaseIndex: Q,
      phaseName: Y.name,
      selectionState: u,
      todoAssignments: a,
      todos: Y.todos
    }, Y.name || `phase-${Q}`))
  }) : QT("div", {
    className: pi("ui-plan", j.className, "plan-todos-section"),
    style: j.style,
    children: jye("div", {
      className: pi("ui-plan__todos-phase", $.className, "plan-todos-section__phase"),
      style: $.style,
      "data-phase-index": jKe,
      children: [jye("div", {
        className: pi("ui-plan__todos-phase-header", H.className, "plan-todos-section__phase-header"),
        style: H.style,
        children: [QT("span", {
          className: "plan-todos-section__phase-label",
          children: k ? `${S.size} To-do${S.size !== 1 ? "s" : ""} Selected` : `${t.length} To-do${t.length !== 1 ? "s" : ""}`
        }), jye("div", {
          className: pi("ui-plan__todos-phase-actions", W.className, "plan-todos-section__phase-actions"),
          style: W.style,
          children: [k && jye(Jfv, {
            children: [QT(co, {
              size: "sm",
              icon: "x",
              className: pi("ui-plan__todos-phase-action", z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
              style: z.style,
              onClick: T,
              "aria-label": "Clear selection"
            }), jye(mn, {
              open: h,
              onOpenChange: p,
              children: [QT(mn.Trigger, {
                children: QT(co, {
                  size: "sm",
                  icon: "gear",
                  className: pi("ui-plan__todos-phase-action", z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--icon"),
                  style: z.style,
                  "aria-label": "Update status"
                })
              }), jye(mn.Content, {
                "aria-label": "Bulk status",
                children: [QT(mn.Section, {
                  children: EOn.map(Y => QT(mn.Item, {
                    onSelect: () => I(Y),
                    leading: QT(igv, {
                      status: Y
                    }),
                    children: rYl(Y)
                  }, Y))
                }), QT(mn.Section, {
                  children: QT(mn.Item, {
                    onSelect: A,
                    leading: QT($t, {
                      name: "trash",
                      size: "sm",
                      "aria-hidden": "true"
                    }),
                    children: "Delete"
                  })
                })]
              })]
            }), o && QT(Fn, {
              size: "sm",
              variant: "secondary",
              onClick: M,
              className: pi("ui-plan__todos-phase-action", z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--build"),
              style: z.style,
              children: "Build in New Agent"
            })]
          }), QT(Fn, {
            size: "sm",
            variant: "secondary",
            onClick: O,
            disabled: !N || !n,
            className: pi("ui-plan__todos-phase-action", z.className, "plan-todos-section__phase-action plan-todos-section__phase-action--add"),
            style: z.style,
            leadingIcon: "plus",
            children: "New"
          })]
        })]
      }), QT("div", {
        className: pi("ui-plan__todos-phase-list", K.className, "plan-todos-section__phase-list"),
        style: K.style,
        children: t.length === 0 ? QT("button", {
          type: "button",
          className: pi("ui-plan__row-empty", G.className, "plan-list-row__empty"),
          style: G.style,
          onClick: O,
          disabled: !n,
          children: "Add a to-do to get started"
        }) : t.map((Y, Q) => QT(rgv, {
          todo: Y,
          todoIndex: Q,
          phaseIndex: jKe,
          isSelected: S.has(Y.id),
          isFaded: k && !S.has(Y.id),
          isEditable: n,
          todos: t,
          assignment: a?.[Y.id],
          onToggleSelection: (X, ee, te, ie) => w(X, ee, ie),
          onContentChange: f,
          onStatusCycle: g,
          onRemove: P,
          onTodosChange: e,
          onTodoAssignmentClick: l,
          onTodoAssignmentHoverChange: c
        }, Y.id))
      })]
    })
  });
}
var ogv = L({
  "plan-todos-section.react.js"() {
    "use strict";

    E(), Rt(), Wfv(), Vfv(), Lyw(), Fyw();
  }
});
function agv(t) {
  const e = /^([A-Za-z][A-Za-z0-9+.-]*):/u.exec(t);
  if (!e) return;
  const n = e[1].toLowerCase();
  if (ugv.has(n)) try {
    return st.parse(t);
  } catch {
    return;
  }
}
function WAs(t) {
  if (!(!t.startsWith("~/") && !t.startsWith("~\\"))) return t.slice(2).replace(/\\/g, "/");
}
function jyw(t) {
  return t === ".cursor/plans" || t.startsWith(".cursor/plans/");
}
function sYl(t) {
  if (!(!$pn(t, !0) || !Xet(t.charCodeAt(2)))) return ebt(t);
}
async function lgv(t, e, n) {
  try {
    let i;
    const r = WAs(t);
    if (r !== void 0) {
      const d = await n.pathService.userHome();
      i = js(d, r);
      const h = await n.fileService.exists(i);
      if (h || !jyw(r)) return {
        uri: i,
        exists: h,
        href: t
      };
      const p = js(n.pathService.userHome({
        preferLocal: !0
      }), r);
      return (await n.fileService.exists(p)) ? {
        uri: p,
        exists: !0,
        href: t
      } : {
        uri: i,
        exists: !1,
        href: t
      };
    }
    const s = agv(t);
    if (s) {
      const d = await n.fileService.exists(s);
      return {
        uri: s,
        exists: d,
        href: t
      };
    }
    const o = t.startsWith("/") ? t : sYl(t);
    if (o !== void 0) {
      i = st.file(o);
      const d = await n.fileService.exists(i);
      return {
        uri: i,
        exists: d,
        href: t
      };
    }
    const a = n.workspaceContextService.getWorkspace().folders;
    for (const d of a) {
      const h = d.toResource(t);
      if (await n.fileService.exists(h)) return {
        uri: h,
        exists: !0,
        href: t
      };
    }
    const l = st.joinPath(e, ".."),
      c = st.joinPath(l, t);
    return (await n.fileService.exists(c)) ? {
      uri: c,
      exists: !0,
      href: t
    } : a.length > 0 ? {
      uri: a[0].toResource(t),
      exists: !1,
      href: t
    } : {
      uri: c,
      exists: !1,
      href: t
    };
  } catch (i) {
    console.error("[citationLinkUtils] Failed to resolve citation path:", t, i);
    return;
  }
}
function $yw(t, e, n, i) {
  try {
    const r = WAs(t);
    if (r !== void 0) return i ? js(i, r) : void 0;
    const s = agv(t);
    if (s) return s;
    const o = t.startsWith("/") ? t : sYl(t);
    if (o !== void 0) return st.file(o);
    const a = n.getWorkspace().folders;
    if (a.length > 0) return a[0].toResource(t);
    const l = st.joinPath(e, "..");
    return st.joinPath(l, t);
  } catch (r) {
    console.error("[citationLinkUtils] Failed to resolve citation path sync:", t, r);
    return;
  }
}
async function Hyw(t, e, n) {
  const i = await lgv(t, e, n);
  if (!i) {
    console.warn("[citationLinkUtils] Could not resolve citation path, falling back to opener:", t);
    try {
      await n.openerService.open(t, {
        fromUserGesture: !0
      });
    } catch (r) {
      console.error("[citationLinkUtils] Failed to open href via opener:", t, r);
    }
    return;
  }
  if (i.exists) {
    try {
      await n.openerService.open(i.uri, {
        fromUserGesture: !0
      });
    } catch (r) {
      console.error("[citationLinkUtils] Failed to open resolved citation:", t, r);
    }
    return;
  }
  console.debug("[citationLinkUtils] Resolved path does not exist, falling back to opener:", t, i.uri.toString());
  try {
    await n.openerService.open(WAs(t) !== void 0 ? i.uri : t, {
      fromUserGesture: !0
    });
  } catch (r) {
    console.error("[citationLinkUtils] Failed to open href via opener fallback:", t, r);
  }
}
function Wyw(t) {
  if (t.endsWith("/")) return !0;
  const e = t.split("/").pop() ?? t;
  return e.includes(".") ? (e.startsWith(".") && e.indexOf(".", 1) === -1, !1) : !0;
}
function Gyw(t, e, n) {
  const i = $yw(t, e, n.workspaceContextService, n.pathService.resolvedUserHome);
  if (!i) return ["file-icon"];
  const r = Wyw(t) ? Ek.FOLDER : Ek.FILE;
  return gR(n.modelService, n.languageService, i, r);
}
function qyw(t, {
  path: e,
  startLine: n,
  endLine: i
}) {
  if (nRn(e)) return;
  const r = Dls({
    bcId: t,
    absolutePath: e
  });
  return r === void 0 || n === void 0 ? r : PZ(r, {
    startLineNumber: n,
    startColumn: 1,
    endLineNumber: i ?? n,
    endColumn: Number.MAX_SAFE_INTEGER
  });
}
function cgv(t, e) {
  return n => {
    const i = uX(n),
      r = i?.kind === "cloud" && i.file ? qyw(i.id, i.file) : void 0;
    if (r && e.fileService.hasProvider(r)) {
      e.openerService.open(r, {
        fromUserGesture: !0
      }).catch(Sr);
      return;
    }
    if (i) {
      e.openerService.open(AKt(i), {
        fromUserGesture: !0
      }).catch(Sr);
      return;
    }
    if (WAs(n) !== void 0 || sYl(n) !== void 0 || eot(n)) {
      Hyw(n, t, e).catch(s => {
        console.error("[citationLinkUtils] Error in link click handler:", s);
      });
      return;
    }
    e.openerService.open(n, {
      fromUserGesture: !0
    }).catch(s => {
      console.error("[citationLinkUtils] Error opening link:", n, s);
    });
  };
}
function zyw(t, e) {
  return n => Gyw(n, t, e);
}
var ugv,
  oYl = L({
    "citationLinkUtils.js"() {
      "use strict";

      E(), Rt(), bi(), JR(), Yi(), Rr(), Sn(), NB(), fs(), kc(), R2(), Bbe(), tKt(), ugv = new Set([Mt.file, Mt.vscodeRemote, Mt.vscodeUserData]);
    }
  }),
  Vyw = L({
    "PlanEditorView.css"() {}
  });
import { useCallback as Kyw, useEffect as Yyw, useMemo as dgv, useRef as Xyw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Qyw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Zyw({
  codeBlockTokenizer: t,
  contentClassName: e,
  editable: n,
  iconProvider: i,
  initialMarkdown: r,
  isStreaming: s,
  markdown: o,
  onAddToChat: a,
  onCitationClick: l,
  onLinkClick: c,
  onEditorReady: u,
  onMarkdownChange: d,
  placeholder: h,
  style: p,
  wrapperClassName: f
}) {
  const g = Xyw(null);
  Yyw(() => (u?.(g.current), () => {
    u?.(null);
  }), [u]);
  const _ = c ?? l,
    b = Kyw(w => {
      _?.(w);
    }, [_]),
    y = AWe(),
    S = dgv(() => [jKr({
      tokenizer: t,
      asyncDebounceMs: 120
    }), fYr(), SYr({
      resizable: !1
    }), BKr({
      onLinkClick: _ ? b : void 0,
      iconProvider: i,
      fileIconVariant: y
    }), eYr({
      onLinkClick: _ ? b : void 0
    })], [t, _, b, i, y]),
    k = dgv(() => {
      if (a) return {
        actions: [{
          key: "addToChat",
          label: "Add to Chat",
          shortcut: "\u2318L",
          onAction: ({
            selectedText: w,
            from: T,
            to: I
          }) => {
            a(w, T, I);
          }
        }]
      };
    }, [a]);
  return Qyw(_Yr, {
    className: f,
    contentClassName: e,
    editable: n,
    initialMarkdown: r,
    isStreaming: s,
    markdown: o,
    onMarkdownChange: d,
    placeholder: h,
    plugins: S,
    ref: g,
    selectionTooltip: k,
    style: p,
    variant: "document"
  });
}
var Jyw = L({
  "PlanRichTextEditor.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function e1w(t) {
  const {
      input: e,
      resource: n
    } = t,
    i = as(),
    [r, s] = Yt(null),
    [o, a] = Yt(""),
    [l, c] = Yt([]),
    [u, d] = Yt("Untitled Plan"),
    [h, p] = Yt(""),
    [f, g] = Yt(!1),
    [_, b] = Yt([]),
    [y, S] = Yt(!1),
    [k, w] = Yt(null),
    T = {
      isWriting: !1,
      lastWrittenBody: null,
      lastWrittenTodosJson: null
    };
  let I;
  const A = new fPe(),
    P = {
      todoWrite: void 0
    },
    M = vt(() => {
      const X = r();
      if (X) try {
        const ee = i.composerDataService.getHandleIfLoadedReactive(X);
        return ee && ee.data.hasLoaded ? ee : void 0;
      } catch {
        return;
      }
    }),
    N = vt(() => {
      const X = M();
      if (!X) return !1;
      const ee = i.composerDataService.getToolFormer(X);
      if (!ee) return !1;
      const te = n.toString(),
        ie = X.data.fullConversationHeadersOnly,
        re = ie.length,
        se = X.data.status;
      return ws(() => {
        for (let oe = re - 1; oe >= 0; oe--) {
          const le = ie[oe],
            ce = ee.getBubbleData(le.bubbleId);
          if (ce?.tool === St.CREATE_PLAN) {
            const ae = ce.additionalData?.planUri;
            if (ae && ae === te) return ce.status === "loading";
          }
        }
        return !1;
      });
    }),
    O = X => X.map(ee => ({
      ...ee,
      dependencies: ee.dependencies ?? []
    })),
    U = X => X.replace(/\r\n/g, `
`).replace(/([^\n])(```)/g, `$1

$2`),
    j = X => U(X).replace(/[ \t]+$/gm, ""),
    $ = X => JSON.stringify(X.map(ee => ({
      id: ee.id,
      content: ee.content,
      status: ee.status
    }))),
    H = async () => {
      const X = i.modelService.getModel(n);
      return X && (i.textFileService.files.get(n)?.isDirty() ?? !1) ? X.getValue() : (await i.fileService.readFile(n)).value.toString();
    },
    W = async () => {
      try {
        const ee = (await i.fileService.readFile(n)).value.toString(),
          te = Uze(ee);
        if (te) {
          const re = te.frontmatter;
          d(re.name || "Untitled Plan"), p(re.overview || ""), g(re.isProject ?? !1);
          const se = O(re.todos || []);
          if (c(se), re.isProject && re.phases && re.phases.length > 0) {
            const oe = re.phases.map(le => ({
              name: le.name,
              todos: O(le.todos || [])
            }));
            b(oe);
          } else b([]);
          a(U(te.body)), S(!0);
        } else {
          const re = _Ri(ee),
            se = re.frontmatter;
          d(se.name || "Untitled Plan"), p(se.overview || ""), g(se.isProject ?? !1);
          const oe = O(se.todos || []);
          c(oe), b([]), a(U(re.body)), S(!0);
        }
        const ie = await i.composerPlanService.getRegistryEntry(n);
        ie && s(ie.createdBy);
      } catch (X) {
        console.error("[usePlanEditorState] Error parsing plan:", X), S(!0);
      }
    },
    z = async () => {
      T.isWriting = !0;
      try {
        const X = l(),
          ee = f(),
          te = _(),
          ie = {
            todos: X,
            isProject: ee,
            phases: ee && te && te.length > 0 ? te.map(ce => ({
              name: ce.name,
              todos: ce.todos
            })) : void 0
          },
          re = e.getCachedFrontmatter();
        re && e.setCachedFrontmatter({
          ...re,
          ...ie
        });
        const se = r();
        let oe = await i.planStorageService.getRegistryEntry(n);
        oe || (oe = await i.planStorageService.registerExistingPlan(n, se ?? void 0));
        const le = o();
        T.lastWrittenBody = le, T.lastWrittenTodosJson = $(X), await i.planStorageService.updatePlanMetadataWithBody(n, ie, le, se ?? void 0), e.setFrontmatterDirty(!1);
      } catch (X) {
        console.error("[usePlanEditorState] Error updating todos:", X), T.lastWrittenBody = null, T.lastWrittenTodosJson = null;
      } finally {
        T.isWriting = !1;
      }
    },
    K = async () => {
      if (T.isWriting) return;
      const X = A.bump("reload");
      try {
        const ee = await H();
        if (!X.isCurrent()) return;
        const te = Uze(ee),
          ie = te ? void 0 : _Ri(ee),
          re = te ? te.body : ie?.body ?? ee,
          se = U(re),
          oe = (te ? te.frontmatter : ie?.frontmatter) ?? {
            name: "Untitled Plan",
            overview: "",
            todos: []
          },
          le = O(oe.todos || []),
          ce = $(le);
        if (T.lastWrittenBody !== null && j(se) === j(T.lastWrittenBody) && ce === T.lastWrittenTodosJson) return;
        const ae = o(),
          de = l(),
          ue = !dm(le, de, (Me, Fe) => Me.id === Fe.id && Me.content === Fe.content && Me.status === Fe.status),
          pe = oe.isProject ?? !1,
          me = oe.phases ?? [],
          fe = f(),
          be = _(),
          ge = pe !== fe,
          _e = me.length !== be.length || me.some((Me, Fe) => Me.name !== be[Fe]?.name || Me.todos?.length !== be[Fe]?.todos?.length),
          Ee = u(),
          ye = h(),
          Te = oe.name ?? "Untitled Plan",
          Ce = oe.overview ?? "";
        if (se === ae && !ue && !(Te !== Ee) && !(Ce !== ye) && !ge && !_e) return;
        if (e.isDirty() && !i.composerPlanService.isPlanBeingStreamed(n)) {
          e.setConflictMode(!0), I || (I = i.notificationService.prompt(ii.Warning, D(5360, null), [{
            label: D(5361, null),
            run: () => {
              I?.close(), I = void 0, e.setConflictMode(!1), e.save(0).catch(() => {});
            }
          }, {
            label: D(5362, null),
            run: () => {
              I?.close(), I = void 0, e.setConflictMode(!1), e.revert(0).then(() => W()).catch(() => {});
            }
          }], {
            sticky: !0,
            onCancel: () => {
              I = void 0;
            }
          }), I.onDidClose(() => {
            I = void 0;
          }));
          return;
        }
        if (ue && c(le), !e.isFrontmatterDirty()) {
          const Me = e.getCachedFrontmatter();
          Me && e.setCachedFrontmatter({
            ...Me,
            name: Te,
            overview: Ce,
            todos: le,
            isProject: pe,
            phases: pe ? me : void 0
          });
        }
        if (se !== ae && (a(se), e.applyExternalBodyUpdate(se)), Te !== u() && d(Te), Ce !== h() && p(Ce), pe !== f() && g(pe), pe) {
          const Me = me.map(Fe => ({
            name: Fe.name,
            todos: O(Fe.todos || [])
          }));
          b(Me);
        } else b([]);
      } catch (ee) {
        console.error("[usePlanEditorState] Error checking file for reload:", ee);
      }
    },
    G = X => {
      a(X), e.setContent(X);
    },
    Y = X => {
      c(X), e.setFrontmatterDirty(!0), P.todoWrite?.schedule();
    },
    Q = (X, ee) => {
      if (!f() || !_()) return;
      const te = _().slice();
      if (X >= 0 && X < te.length) {
        te[X] = {
          ...te[X],
          todos: ee
        }, b(te);
        const ie = te.flatMap(re => re.todos);
        c(ie), e.setFrontmatterDirty(!0), P.todoWrite?.schedule();
      }
    };
  return tu(() => {
    P.todoWrite = new Wu(() => {
      ws(() => {
        z();
      });
    }, 300), W();
    let X, ee;
    const te = () => {
        const de = i.modelService.getModel(n);
        de && !X && (X = de.onDidChangeContent(() => {
          T.isWriting || ws(() => {
            K();
          });
        }));
      },
      ie = () => {
        const de = e.getBodyModel();
        de && !ee && (ee = de.onDidChangeContent(() => {
          T.isWriting || ws(() => {
            const ue = de.getValue();
            ue !== o() && a(ue);
          });
        }));
      },
      re = () => {
        X && (X.dispose(), X = void 0);
      },
      se = () => {
        ee && (ee.dispose(), ee = void 0);
      };
    te(), ie();
    const oe = i.modelService.onModelAdded(de => {
        de.uri.toString() === n.toString() && te();
        const ue = e.getBodyModel();
        ue && de.uri.toString() === ue.uri.toString() && ie();
      }),
      le = i.modelService.onModelRemoved(de => {
        de.uri.toString() === n.toString() && re();
        const ue = e.getBodyModel();
        ue && de.uri.toString() === ue.uri.toString() && se();
      }),
      ce = e.onWillSave(() => {
        T.isWriting = !0, P.todoWrite?.isScheduled() && P.todoWrite.flush(), ws(() => {
          T.lastWrittenBody = o(), T.lastWrittenTodosJson = $(l());
        });
      }),
      ae = e.onDidSave(() => {
        T.isWriting = !1;
      });
    Zn(() => {
      re(), se(), oe.dispose(), le.dispose(), ce.dispose(), ae.dispose();
    });
  }), Zn(() => {
    P.todoWrite?.isScheduled() && P.todoWrite.flush(), P.todoWrite?.dispose(), A.clear(), I?.close(), I = void 0;
  }), {
    markdownContent: o,
    todos: l,
    planName: u,
    planOverview: h,
    isProject: f,
    phases: _,
    isStreaming: N,
    hasLoadedInitialContent: y,
    composerId: r,
    setMarkdownContent: G,
    setTodos: Y,
    setPhaseTodos: Q,
    reload: K,
    setReactEditorRef: w,
    reactEditorRef: k
  };
}
var t1w = L({
  "usePlanEditorState.js"() {
    "use strict";

    E(), _i(), Lu(), ho(), Xn(), Kg(), Lt(), Gs(), sMe(), Vo();
  }
});
function n1w(t) {
  switch (t) {
    case "pending":
    case "in_progress":
    case "completed":
    case "cancelled":
      return t;
    default:
      return "pending";
  }
}
function hgv(t) {
  return {
    id: t.id,
    content: t.content ?? "",
    status: n1w(t.status),
    dependencies: t.dependencies
  };
}
function aYl(t) {
  return {
    id: t.id,
    content: t.content,
    status: t.status,
    dependencies: t.dependencies ? [...t.dependencies] : []
  };
}