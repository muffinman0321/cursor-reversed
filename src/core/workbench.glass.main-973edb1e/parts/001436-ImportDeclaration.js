import { jsx as Bst, jsxs as N1i, Fragment as fzS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gzS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as Qhe, useState as Czr, useCallback as Wwe, useRef as k6a, useEffect as Tzr, useLayoutEffect as QCn, Suspense as vzS } from "./react-runtime/react/esm-index-production.js";
import { createPortal as HOp } from "./react-runtime/react-dom/esm-index-production.js";
function _zS(t, e, n) {
  const {
    state: i
  } = t;
  if (!i.selection.empty || i.doc !== n.doc) return !1;
  const r = t.posAtCoords({
    left: e.clientX,
    top: e.clientY
  });
  if (!r) return !1;
  const s = r_.between(i.doc.resolve(n.anchor), i.doc.resolve(r.pos));
  return s.empty ? !1 : (e.preventDefault(), t.focus(), t.dispatch(i.tr.setSelection(s).setMeta("pointer", !0)), !0);
}
function bzS({
  variant: t,
  presentation: e,
  isExpanded: n,
  isDynamicIslandActive: i,
  isDynamicIslandCollapsing: r
}) {
  const s = t !== "expanded",
    o = t === "dynamic-island";
  return [H2e.root, hLp.editorLinks, Sxa.listNesting, H2e.overlayOwnedSelection, s && H2e.compact, t === "compact" && !n && H2e.collapsedTypingWidth, s && n && H2e.compactExpanded, o && !i && H2e.dynamicIslandInactive, o && !i && !r && H2e.dynamicIslandHidden, o && (i || r) && H2e.dynamicIslandVisible, o && r && H2e.dynamicIslandCollapsing, o && i && H2e.dynamicIslandActive, o && H2e.reducedMotion, e === "embedded" && qOp.embedded];
}
function yzS() {
  return {
    root: [zEh, C6a.root],
    action: C6a.action
  };
}
function SzS(t, e, n, i, r) {
  const s = {
    class: e,
    "data-editor-owns-history": "true"
  };
  r && (s["data-editor-releases-escape"] = "true");
  const o = n !== void 0 && n.trim() !== "" ? n : void 0,
    a = (t === null || !t.expanded) && o !== void 0;
  return o !== void 0 && (s["aria-label"] = o), i !== null && (s[a ? "aria-placeholder" : "aria-description"] = i), a && (s.role = "textbox", s["aria-multiline"] = "true"), t === null || !t.expanded || (s.role = "combobox", s["aria-haspopup"] = "listbox", s["aria-autocomplete"] = "list", s["aria-expanded"] = "true", s["aria-controls"] = t.listboxId, t.activeDescendantId !== void 0 && (s["aria-activedescendant"] = t.activeDescendantId)), s;
}
function kzS(t, e, n) {
  if (e === "" || Rwt.getState(t)) return null;
  const i = t.doc.firstChild;
  return i?.type.name === "paragraph" && Odi(t.doc) && t.selection.anchor <= i.nodeSize || n && mLp(t.doc) !== null ? e : null;
}
function wzS(t) {
  return t ? t.scrollWidth > t.clientWidth || t.scrollHeight > VOp : !1;
}
function CzS(t, e) {
  return !t || t.isEmpty || t.view.dom.querySelector(".is-editor-empty") ? !1 : e.hasText || e.hasLineBreak || e.hasCommands || e.hasMentions;
}
function TzS(t) {
  const e = gzS(11),
    {
      active: n,
      root: i,
      onHostElement: r
    } = t,
    {
      zIndex: s,
      portalLayerStyles: o
    } = Zj("popover", n);
  let a;
  e[0] !== s ? (a = s !== null ? {
    zIndex: s
  } : {}, e[0] = s, e[1] = a) : a = e[1];
  let l;
  e[2] !== o || e[3] !== a ? (l = {
    position: "absolute",
    ...o,
    ...a
  }, e[2] = o, e[3] = a, e[4] = l) : l = e[4];
  let c;
  e[5] !== r || e[6] !== l ? (c = Bst("div", {
    ref: r,
    "data-ui-prompt-input-link-menu-layer": "",
    style: l
  }), e[5] = r, e[6] = l, e[7] = c) : c = e[7];
  let u;
  return e[8] !== i || e[9] !== c ? (u = HOp(c, i), e[8] = i, e[9] = c, e[10] = u) : u = e[10], u;
}
function WOp({
  ariaLabel: t,
  placeholder: e = "Type a message...",
  rootStyle: n,
  focusedPlaceholder: i,
  showPlaceholderWhenOnlyMentions: r = !1,
  managedMentionUuidPrefix: s,
  leadingContent: o,
  plainText: a = !1,
  enableListEditing: l = !0,
  autoFocus: c = !1,
  disabled: u = !1,
  onFocus: d,
  onBlur: h,
  onContextMenu: p,
  onChange: f,
  onMentionsChange: g,
  onEscape: _,
  releaseUnusedEscape: b = !1,
  onFurtherArrowUp: y,
  onFurtherArrowDown: S,
  onCtrlAltArrowUp: k,
  onCtrlAltArrowDown: w,
  onOpenLink: T,
  onMentionChipAction: I,
  mentionChipPresentation: A,
  onCommandChipClick: P,
  isCommandChipClickable: M,
  onEditorReady: N,
  extensions: O,
  className: U,
  minHeight: j,
  maxHeight: $,
  onBackspaceAtStart: H,
  onModBackspaceAtStart: W,
  shouldConsumeTabForIndent: z = !1
}) {
  const {
      variant: K,
      presentation: G,
      stylexStyles: Y,
      isDynamicIslandActive: Q,
      setEditor: X,
      setHasContent: ee,
      onSubmit: te,
      submitOnCmdEnter: ie,
      onEscape: re,
      isFocused: se,
      setIsFocused: oe,
      setNeedsExpansion: le,
      isExpanded: ce,
      slashMenu: ae,
      hashMenu: de,
      mentionEditorIntegration: ue,
      isMenuOpen: pe,
      onImageDrop: me,
      editorComboboxA11y: fe,
      suggestionSlotEditorWiring: be
    } = OGe("PromptInput.Editor"),
    ge = eL(),
    _e = ge?.ownerDocument,
    Ee = Qhe(() => {
      if (!_e) return;
      const Ji = _e.defaultView?.Document.prototype.createElement ?? Document.prototype.createElement,
        gs = Ji.call(_e, "div"),
        zs = Ji.call(_e, "div");
      return gs.appendChild(zs), {
        mount: zs
      };
    }, [_e]),
    [ye, Te] = Czr(!1),
    [Ce, De] = Czr(null),
    [Re, Me] = Czr(!1),
    Fe = Wwe(() => {
      Te(!0);
    }, []),
    we = Wwe(() => {
      Te(!1);
    }, []),
    $e = o != null,
    Le = se && i ? i : e,
    qe = jo(te),
    Ue = jo(_),
    Pe = jo(re),
    Oe = jo(b),
    Je = jo(y),
    it = jo(S),
    rt = jo(k),
    Ke = jo(w),
    nt = jo(f),
    ze = jo(g),
    ct = jo(p),
    ht = jo(H),
    xe = jo(W),
    lt = jo(me),
    He = jo(ue.enabled),
    Ne = jo(ue.pluginBindings),
    tt = jo(K),
    ot = jo(le),
    gt = jo(a),
    pt = jo(z),
    mt = k6a(null),
    bt = k6a(null),
    It = jo(be),
    Et = Wwe(() => It.current?.isTrayInteractionActive() ?? !1, [It]),
    Tt = jo(Le),
    Gt = jo(r),
    jt = jo(s),
    Ft = pi("ui-prompt-input-editor__input", {
      0: {
        className: "ui-1n2onr6 ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-8jbk1e ui-193iq5w ui-1k57tk5 ui-1t137rt ui-1uczgqu ui-fc7y3v ui-1yxxptd ui-1wd3ewq ui-1hx0egp ui-17etxam ui-1i64en ui-em7eiu ui-13faqbe ui-1mzt3pk"
      },
      1: {
        className: "ui-1n2onr6 ui-193iq5w ui-1k57tk5 ui-1t137rt ui-1wd3ewq ui-1hx0egp ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-10fesj9 ui-1acoasx ui-11wthnw ui-1ja60sm ui-14ytart ui-tdohr6 ui-a4yma5 ui-126k92a ui-f12y4z ui-virisu ui-13faqbe ui-j0a0fe ui-pt22lz ui-13vxgm3"
      }
    }[(G === "embedded") << 0].className),
    Wt = Wwe(Ji => SzS(fe, Ft, t, kzS(Ji, Tt.current, Gt.current), b), [t, fe, Ft, Tt, b, Gt]),
    nn = jo(A),
    tn = jo(ie),
    gn = k6a(!1),
    Tn = Wwe((Ji, gs) => {
      if (tt.current === "expanded") return;
      const zs = CzS(mt.current, gs) && wzS(Ji),
        Jr = gn.current || zs;
      ot.current(Jr);
    }, [ot, tt]),
    In = r6a("@"),
    en = r6a("/"),
    wn = r6a("#"),
    fn = Qhe(() => [mzr.configure({
      heading: !1,
      link: !1,
      ...(a ? {
        bold: !1,
        italic: !1,
        strike: !1,
        code: !1
      } : {}),
      blockquote: !1,
      codeBlock: !1,
      horizontalRule: !1,
      bulletList: !1,
      orderedList: !1,
      listItem: !1,
      trailingNode: !1,
      paragraph: {
        HTMLAttributes: {
          class: zOp
        }
      }
    }), ...ULp({
      convertMarkers: l
    }), ...(a ? [BLp] : [])], [a, l]),
    xn = Qhe(() => BGS(), []),
    di = Wwe(() => {
      ae.setIsOpen(!1), ae.setQuery(""), ae.setPosition(null);
    }, [ae.setIsOpen, ae.setPosition, ae.setQuery]),
    Vn = Wwe(() => {
      de.setIsOpen(!1), de.setQuery(""), de.setPosition(null);
    }, [de.setIsOpen, de.setPosition, de.setQuery]),
    Ti = Qhe(() => DGS(() => {
      const Ji = It.current;
      if (Ji !== void 0) return {
        canOpen: Ji.slash.isEnabled,
        allowAt: en.allowAt,
        onStart: (gs, zs) => {
          en.onRange(zs), Ji.slash.onStart(gs, zs);
        },
        onUpdate: (gs, zs, Jr) => {
          en.onRange(zs), Ji.slash.onUpdate(gs, zs, Jr);
        },
        onExit: () => {
          en.onExit(), Ji.slash.onExit();
        },
        onKeyDown: Ji.slash.onKeyDown,
        markDismissedByEscape: en.markDismissedByEscape
      };
    }), [en.allowAt, en.markDismissedByEscape, en.onExit, en.onRange, It]),
    hi = Qhe(() => NGS(() => {
      const Ji = It.current;
      if (Ji !== void 0) return {
        canOpen: Ji.hash.isEnabled,
        allowAt: wn.allowAt,
        onStart: (gs, zs) => {
          wn.onRange(zs), Ji.hash.onStart(gs, zs);
        },
        onUpdate: (gs, zs, Jr) => {
          wn.onRange(zs), Ji.hash.onUpdate(gs, zs, Jr);
        },
        onExit: () => {
          wn.onExit(), Ji.hash.onExit();
        },
        onKeyDown: Ji.hash.onKeyDown,
        markDismissedByEscape: wn.markDismissedByEscape
      };
    }), [wn.allowAt, wn.markDismissedByEscape, wn.onExit, wn.onRange, It]),
    Ai = Qhe(() => new lk("promptInputMentionSuggestion"), []),
    Ci = Qhe(() => iqS(), []),
    un = Qhe(() => hGS(), []),
    Ln = Qhe(() => UHS({
      getManagedUuidPrefix: () => jt.current
    }), [jt]),
    Jn = Qhe(() => vGS({
      getPlaceholder: () => Gt.current ? Tt.current : null,
      getMentionChipPresentation: () => nn.current
    }), [Tt, nn, Gt]),
    Pi = Qhe(() => _Lp({
      pluginKey: Ai,
      char: "@",
      findSuggestionMatch: GGS,
      canOpen: () => He.current,
      allowAt: Ji => In.allowAt(Ji),
      onStart: Ji => {
        In.onRange(Ji.range.from), Ne.current.onSuggestionStart(Ji.query, Ji.range.from), Vn(), di();
      },
      onUpdate: (Ji, gs) => {
        In.onRange(Ji.range.from), Ne.current.onSuggestionUpdate(Ji.query, Ji.range.from, gs.queryChanged), Vn(), di();
      },
      onExit: () => {
        In.onExit(), Ne.current.onSuggestionExit();
      },
      onKeyDown: ({
        event: Ji
      }) => {
        const gs = Ne.current.handleSuggestionKeyDown(Ji, mt.current, {
          shouldConsumeTabForIndent: pt.current,
          onEscapeBeforeDismiss: () => !1
        });
        return Ji.key === "Escape" && !gs && In.markDismissedByEscape(), gs;
      }
    }, () => mt.current), [Vn, di, He, In.allowAt, In.markDismissedByEscape, In.onExit, In.onRange, Ne, Ai, pt]),
    Mi = Qhe(() => kGS({
      plainTextRef: gt,
      isMenuOpen: Et,
      shouldConsumeTabForIndent: () => pt.current,
      canSubmit: () => qe.current !== void 0,
      shouldSubmitOnModEnter: () => tn.current,
      submitFromDoc: (Ji, gs) => {
        const zs = performance.now(),
          Jr = W3p(Ji);
        Jr.submitEntry = "keyboard", Jr.submitRequestedAt = zs, gs?.forceSubmit && (Jr.forceSubmit = !0), qe.current?.(Jr);
      },
      onFurtherArrowUp: Ji => {
        const gs = Je.current;
        return !gs || !Ji.view.state.selection.empty || !KLp(Ji, "up") ? !1 : gs();
      },
      onFurtherArrowDown: Ji => {
        const gs = it.current;
        return !gs || !Ji.view.state.selection.empty || !KLp(Ji, "down") ? !1 : gs();
      },
      onCtrlAltArrowUp: () => rt.current?.() ?? !1,
      onCtrlAltArrowDown: () => Ke.current?.() ?? !1,
      onEscape: () => {
        const Ji = Ue.current;
        return Ji === void 0 ? Pe.current?.() ?? !1 : (Ji(), !0);
      },
      releaseUnusedEscape: () => Oe.current,
      canBackspaceAtStart: () => ht.current !== void 0,
      onBackspaceAtStart: () => {
        ht.current?.();
      },
      canModBackspaceAtStart: () => xe.current !== void 0 || ht.current !== void 0,
      onModBackspaceAtStart: () => {
        const Ji = xe.current;
        if (Ji) {
          Ji();
          return;
        }
        ht.current?.();
      }
    }), [Et, Ke, rt, ht, xe, Ue, Pe, Oe, it, Je, qe, gt, tn, pt]),
    $n = u0h({
      immediatelyRender: !1,
      ...(Ee ? {
        element: Ee
      } : {}),
      editable: !u,
      onBeforeCreate: ({
        editor: Ji
      }) => {
        Ji.on("destroy", () => {
          X(null, Ji), mt.current === Ji && (mt.current = null);
        });
      },
      extensions: [...fn, oqS(), iWS(), xn, Ti, hi, Ci, un, Mi, zyi.configure({
        HTMLAttributes: {
          class: "ui-prompt-input-command-chip"
        }
      }), qyi.configure({
        HTMLAttributes: {
          class: "ui-pill ui-prompt-input-mention-chip"
        },
        suggestion: Pi
      }), aNp.configure({
        placeholder: ({
          editor: Ji
        }) => Rwt.getState(Ji.state) ? "" : Tt.current,
        emptyEditorClass: "is-editor-empty",
        showOnlyWhenEditable: !1
      }), Jn, Ln, ...(O ?? [])],
      autofocus: c ? "end" : !1,
      editorProps: {
        attributes: Wt,
        handleClick: (Ji, gs, zs) => {
          if (zs.detail !== 1 || zs.shiftKey) return !1;
          const {
              state: Jr
            } = Ji,
            {
              selection: mo
            } = Jr;
          return !mo.empty && gs >= mo.from && gs <= mo.to ? (Ji.dispatch(Jr.tr.setSelection(r_.create(Jr.doc, gs))), !0) : !1;
        },
        clipboardTextSerializer: (Ji, gs) => YLp(gs.state.doc, gs.state.selection.from, gs.state.selection.to),
        transformPastedText: Ji => Ji.replace(/\n+$/, ""),
        transformPastedHTML: Ji => {
          const gs = JGS(Ji),
            zs = gs.match(/^(?:<meta[^>]*>)?\s*<p[^>]*>([\s\S]*)<\/p>\s*$/i);
          return zs ? zs[1] : gs;
        },
        transformPasted: (Ji, gs) => eqS(Ji, gs),
        handlePaste: (Ji, gs) => {
          const zs = gs.clipboardData?.files;
          if (zs && zs.length > 0) {
            const mo = Array.from(zs).filter(ml => ml.type.startsWith("image/"));
            if (mo.length > 0 && lt.current) return gs.preventDefault(), lt.current(mo), !0;
          }
          let Jr = gs.clipboardData?.getData("text/plain") || gs.clipboardData?.getData("text") || "";
          return mt.current && u6a(mt.current, Jr) ? (gs.preventDefault(), !0) : gt.current && (Jr = Jr.replace(/\r\n/g, `
`).replace(/\n+$/, ""), Jr) ? (tt.current !== "expanded" && Jr.includes(`
`) && ot.current(!0), gs.preventDefault(), gs.stopPropagation(), Jr.includes(`
`) && tOa(Ji, Jr) || (Ji.pasteText(Jr), Ji.dispatch(NGe(Ji.state.tr))), !0) : !1;
        },
        handleDOMEvents: {
          mousedown: (Ji, gs) => {
            bt.current = null;
            const {
              selection: zs
            } = Ji.state;
            return gs.shiftKey && gs.button === 0 && gs.detail === 1 && zs instanceof r_ && (bt.current = {
              doc: Ji.state.doc,
              anchor: zs.anchor
            }), !1;
          },
          click: (Ji, gs) => {
            const zs = bt.current;
            return bt.current = null, zs ? _zS(Ji, gs, zs) : !1;
          },
          contextmenu: (Ji, gs) => ct.current?.(gs) === !0
        }
      },
      onUpdate: ({
        editor: Ji
      }) => {
        const gs = Ji.state.doc;
        In.clearIfTriggerRemoved(gs), en.clearIfTriggerRemoved(gs), wn.clearIfTriggerRemoved(gs);
        const zs = GOp(gs),
          {
            hasText: Jr,
            hasLineBreak: mo,
            hasCommands: ml,
            hasMentions: Pa
          } = zs;
        if (ee(Jr || ml || Pa), tt.current !== "expanded") {
          gn.current = mo;
          const go = Ji.view?.dom;
          go ? Tn(go, zs) : ot.current(mo);
        }
        !Jr && !ml && !Pa && !mo && (gn.current = !1, ot.current(!1));
        const Or = nt.current;
        Or && Or(H3p(gs).text, EzS(gs, zs)), ze.current?.(zs.mentions);
      },
      onSelectionUpdate: ({
        editor: Ji
      }) => {
        Ji.isActive("link") && Me(!0);
      },
      onFocus: () => {
        T6a.preload().catch(() => {}), oe(!0), d?.();
      },
      onBlur: () => {
        oe(!1), h?.();
      }
    }),
    Nn = $n && !$n.isDestroyed ? $n.view.dom : void 0,
    Gn = Nn && ge?.ownerDocument === Nn.ownerDocument ? ge : Nn?.ownerDocument.body,
    Ei = Nn?.parentElement ?? void 0;
  Tzr(() => {
    $n?.setEditable(!u);
  }, [u, $n]), QCn(() => {
    !$n || $n.isDestroyed || $n.view.updateRoot();
  }, [$n]), QCn(() => {
    $n && $n.view.setProps({
      attributes: Wt
    });
  }, [$n, Wt]), QCn(() => {
    if (!$n) return;
    const Ji = zs => {
        zs.key !== "Backspace" || !zs.repeat || ht.current === void 0 && xe.current === void 0 || !vLp($n.state) || (zs.preventDefault(), zs.stopImmediatePropagation());
      },
      gs = $n.view.dom;
    return gs.addEventListener("keydown", Ji, !0), () => {
      gs.removeEventListener("keydown", Ji, !0);
    };
  }, [$n, ht, xe]), QCn(() => {
    if (!$n) return;
    const Ji = zs => {
        const Jr = Reflect.get(zs, "detail");
        if (typeof Jr != "object" || Jr === null) return;
        const mo = Reflect.get(Jr, "command");
        mo !== "undo" && mo !== "redo" || (zs.preventDefault(), mo === "undo" ? $n.commands.undo() : $n.commands.redo());
      },
      gs = $n.view.dom;
    return gs.addEventListener(w6a, Ji), () => gs.removeEventListener(w6a, Ji);
  }, [$n]), Tzr(() => {
    if (!$n) {
      mt.current = null;
      return;
    }
    return X($n), mt.current = $n, N?.($n), () => {
      X(null, $n), mt.current === $n && (mt.current = null);
    };
  }, [$n, X]), QCn(() => {
    if (!$n || K === "expanded") return;
    const Ji = $n.view?.dom;
    if (!Ji) return;
    const gs = () => {
      Tn(Ji, GOp($n.state.doc));
    };
    gs();
    const zs = new ResizeObserver(gs);
    return zs.observe(Ji), () => {
      zs.disconnect();
    };
  }, [$n, ce, Tn, K]);
  const [Pn, An] = Czr(null);
  QCn(() => {
    if (!$n || !$e) return;
    const Ji = $n.view.dom.ownerDocument.createElement("span");
    return Ji.contentEditable = "false", Ji.className = "ui-prompt-input-leading-content", An(Ji), pLp($n, Ji), () => {
      pLp($n, null), An(null);
    };
  }, [$n, $e]), $HS($n, {
    mentionChipResolve: ue.mentionChipResolve,
    onMentionChipAction: I,
    mentionChipPresentation: A
  }), R3p($n, {
    onCommandChipClick: P,
    isCommandChipClickable: M
  }), Tzr(() => {
    if ($n) return ZGS($n);
  }, [$n]), Tzr(() => {
    $n && $n.view.dispatch($n.state.tr);
  }, [$n, e, i, se, A]);
  const zn = Wwe(() => {
      if (!$n || !T) return;
      const Ji = $n.getAttributes("link").href;
      typeof Ji != "string" || Ji.length === 0 || (T(Ji), $n.commands.setTextSelection($n.state.selection.to));
    }, [$n, T]),
    kn = Wwe(() => {
      $n && $n.chain().focus().extendMarkRange("link").unsetLink().run();
    }, [$n]),
    Di = Wwe(({
      editor: Ji
    }) => {
      const gs = Ji.isActive("link"),
        zs = Ji.getAttributes("link").href;
      return gs && typeof zs == "string" && zs.length > 0;
    }, []),
    on = Qhe(() => {
      if (j === void 0 && $ === void 0) return;
      const Ji = {};
      return j !== void 0 && (Ji["--prompt-input-editor-min-height"] = typeof j == "number" ? `${j}px` : j), $ !== void 0 && (Ji["--prompt-input-editor-max-height"] = typeof $ == "number" ? `${$}px` : $), Ji;
    }, [j, $]),
    Xt = K !== "expanded",
    vn = Xt && ce,
    Hn = Xt && !ce,
    Rn = Wwe(Ji => Hn && Di(Ji), [Hn, Di]),
    Bn = Wwe(Ji => !Hn && Di(Ji), [Hn, Di]),
    Hi = Wwe(() => {
      if (!$n) return null;
      const {
        from: Ji,
        to: gs
      } = $n.state.selection;
      if (Ji !== gs) {
        const go = xUt($n.view, Ji, gs);
        return {
          getBoundingClientRect: () => go,
          contextElement: $n.view.dom
        };
      }
      const zs = $n.schema.marks.link,
        Jr = zs ? Mdi($n.state.selection.$from, zs) : null;
      if (Jr) {
        const go = xUt($n.view, Jr.from, Jr.to);
        return {
          getBoundingClientRect: () => go,
          contextElement: $n.view.dom
        };
      }
      const mo = $n.view.domAtPos(Ji),
        Pa = (mo.node.nodeType === Node.TEXT_NODE ? mo.node.parentElement : mo.node)?.closest?.(".ui-prompt-input-link") ?? null;
      if (!Pa) return null;
      const Or = Pa.getBoundingClientRect();
      return {
        getBoundingClientRect: () => Or,
        contextElement: $n.view.dom
      };
    }, [$n]),
    vi = Qhe(() => ({
      placement: "top-start",
      strategy: "fixed",
      offset: 8,
      flip: {
        padding: 8
      },
      shift: {
        crossAxis: !0,
        padding: 8
      },
      scrollTarget: Ei,
      onShow: Fe,
      onHide: we
    }), [we, Fe, Ei]),
    nr = Qhe(() => ({
      placement: "bottom-start",
      strategy: "fixed",
      offset: 8,
      flip: {
        padding: 8
      },
      shift: {
        crossAxis: !0,
        padding: 8
      },
      scrollTarget: Ei,
      onShow: Fe,
      onHide: we
    }), [we, Fe, Ei]),
    $i = yzS(),
    mi = yn($i.root),
    _r = yn($i.action),
    rs = yr({
      rootClass: "ui-prompt-input-editor",
      stylexStyles: [bzS({
        variant: K,
        presentation: G,
        isExpanded: vn,
        isDynamicIslandActive: Q,
        isDynamicIslandCollapsing: !1
      }), Y?.editor, n],
      className: U,
      style: on
    }),
    As = {
      0: {
        className: "ui-1n2onr6 ui-c8icb0 ui-9f619 ui-8jbk1e ui-agg58q ui-193iq5w ui-6ikm8r ui-1odjw0f"
      },
      1: {
        className: "ui-1n2onr6 ui-c8icb0 ui-9f619 ui-193iq5w ui-6ikm8r ui-1odjw0f ui-10fesj9 ui-1tfawu9"
      }
    }[(G === "embedded") << 0],
    Wr = N1i("div", {
      className: mi.className,
      style: mi.style,
      children: [N1i("button", {
        type: "button",
        className: _r.className,
        style: _r.style,
        onMouseDown: Ji => Ji.preventDefault(),
        onClick: zn,
        children: [Bst($t, {
          name: "link-external"
        }), Bst("span", {
          children: "Open"
        })]
      }), N1i("button", {
        type: "button",
        className: _r.className,
        style: _r.style,
        onMouseDown: Ji => Ji.preventDefault(),
        onClick: kn,
        children: [Bst($t, {
          name: "link"
        }), Bst("span", {
          children: "Unlink"
        })]
      })]
    });
  return N1i("div", {
    className: rs.className,
    "data-component": "prompt-input-editor",
    "data-variant": K,
    "data-expanded": vn || void 0,
    style: rs.style,
    children: [Bst(Joa, {
      editor: $n,
      className: pi(Nqr, As.className)
    }), Pn && $e ? HOp(N1i(fzS, {
      children: [o, " "]
    }), Pn) : null, $n && Gn ? Bst(TzS, {
      active: ye,
      root: Gn,
      onHostElement: De
    }) : null, $n && Ce && Re ? Bst(vzS, {
      fallback: null,
      children: Bst(T6a.Component, {
        editor: $n,
        appendTo: Ce,
        open: ye,
        shouldShowAbove: Rn,
        shouldShowBelow: Bn,
        aboveOptions: vi,
        belowOptions: nr,
        getReferencedVirtualElement: Hi,
        children: Wr
      }, Hn ? "above" : "below")
    }) : null]
  });
}
function GOp(t) {
  let e = 0,
    n = 0,
    i = !1,
    r = !1,
    s = !1,
    o = !1,
    a = !1,
    l = !1;
  const c = [];
  let u = 0;
  t.descendants(h => {
    switch (h.marks.length > 0 && (a = !0), h.type.name) {
      case "commandNode":
        i = !0;
        break;
      case "mentionNode":
        {
          r = !0;
          const p = xxa(h.attrs);
          p && c.push({
            ...p,
            position: u
          });
          break;
        }
      case "paragraph":
        e++;
        break;
      case "hardBreak":
        n++;
        break;
      default:
        if (h.isText) {
          const p = h.text ?? "";
          s || (s = p.trim().length > 0), o || (o = p.includes(`
`));
        } else l = !0;
        break;
    }
    u += S3p(h);
  });
  const d = e > 1 && (t.firstChild?.type.name === "paragraph" && t.firstChild.content.size === 0 || t.lastChild?.type.name === "paragraph" && t.lastChild.content.size === 0);
  return {
    paragraphCount: e,
    hardBreakCount: n,
    hasText: s,
    hasLineBreak: e > 1 || n > 0 || o,
    hasCommands: i,
    hasMentions: r,
    mentions: c,
    requiresRichTextSerialization: i || r || n > 0 || a || l || d
  };
}
function EzS(t, e) {
  if (!e.requiresRichTextSerialization) return;
  let n;
  return () => n ?? (n = G3p(t));
}
var w6a,
  qOp,
  H2e,
  zOp,
  C6a,
  VOp,
  T6a,
  KOp = L({
    "PromptInputEditor.js"() {
      "use strict";

      E(), Za(), Dy(), LWS(), Twt(), wE(), U0e(), VOa(), Goe(), d_e(), uGS(), kxa(), rv(), GFh(), B0t(), Nst(), Dst(), pGS(), _GS(), wGS(), B3p(), bLp(), LGS(), OGS(), UGS(), WLp(), $GS(), qGS(), Fqr(), nOa(), VGS(), nOp(), XLp(), R0(), joe(), gB(), rqS(), Cwt(), aqS(), Vyi(), Zu(), xd(), w6a = "cursor-editor-history-command", qOp = {
        embedded: {
          kAzted: "ui-10fesj9",
          kskxy: "ui-1tfawu9",
          $$css: !0
        }
      }, H2e = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          k9e1zc: "ui-ndickg",
          knXrfa: "ui-fjs0sp",
          kb6yIs: "ui-jq9dof",
          k9erIu: "ui-frl5lq",
          kdVZav: "ui-10byrfq",
          k1js89: "ui-1ml8s7a",
          kTbBwR: "ui-1iaxgn4",
          ky68SK: "ui-v1pbuh",
          kofikP: "ui-1d8jrk4",
          kOTOOA: "ui-37ox2r",
          keSxZK: "ui-1lwtndy",
          k62ARc: "ui-1ji2bri",
          kOuTsm: "ui-15a48l9",
          kMynaT: "ui-chvic5",
          kjcf1k: "ui-7c5v7f",
          khQ1WT: "ui-1w28vfx",
          k6Hba0: "ui-1d9lunh",
          khCsSt: "ui-txztp",
          k6k92m: "ui-u5wyia",
          kZpafW: "ui-rq0ssz",
          k2A8f1: "ui-1mj5jlf",
          kcPFwz: "ui-g1iu15",
          k3lAcU: "ui-36xbte",
          kiAx3z: "ui-1tl88i0",
          kVAaTg: "ui-1ash0rr",
          k6u5qq: "ui-5mzm0h",
          kiidwf: "ui-q0b06",
          kj4lvg: "ui-19hpeb3",
          kNTNYc: "ui-1adrue1",
          $$css: !0
        },
        compact: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k7Eaqz: "ui-euugli",
          kayTVb: "ui-14yy4lh",
          kUKtpI: "ui-oo0on2",
          khb7Dw: "ui-13iec6k",
          kLQdwP: "ui-1jbuict",
          k5stjq: "ui-dwykf6",
          koIjfZ: "ui-1eejpny",
          kRjxab: "ui-cealbe",
          k5snZI: "ui-ggdkqj",
          kmZExJ: "ui-1jo41r8",
          kuMEO4: "ui-1x4lnlc",
          kQZ5rw: "ui-sr8ihg",
          kugqUs: "ui-1ou2shc",
          kk30Ms: "ui-12nwg6u",
          $$css: !0
        },
        collapsedTypingWidth: {
          k7Eaqz: "ui-12tqqkd",
          $$css: !0
        },
        compactExpanded: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k7Eaqz: "ui-13fiaz2",
          kayTVb: "ui-gr9zt7",
          kUKtpI: "ui-16senaz",
          khb7Dw: "ui-1e0ou9i",
          kLQdwP: "ui-cbvtdb",
          k5stjq: "ui-3bwo2r",
          koIjfZ: "ui-l2oq5n",
          kRjxab: "ui-12ft6s0",
          k5snZI: "ui-6ymzhe",
          kmZExJ: "ui-7bc5a3",
          kuMEO4: "ui-uo9pux",
          kQZ5rw: "ui-1jlwod0",
          kugqUs: "ui-wdz02r",
          kk30Ms: "ui-1vwivzs",
          $$css: !0
        },
        dynamicIslandInactive: {
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-nalus7",
          ks0D6T: "ui-1m189uc",
          kZKoxP: "ui-qtp20y",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          kSiTet: "ui-g01cxk",
          kVQacm: "ui-b3r6kr",
          kfzvcC: "ui-47corl",
          k1ekBW: "ui-6o7n8i",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandHidden: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        },
        dynamicIslandVisible: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          kZKoxP: "ui-t7dq6l",
          kVQacm: "ui-1rea2x4",
          $$css: !0
        },
        dynamicIslandCollapsing: {
          kUk6DE: "ui-vx4679",
          kSiTet: "ui-g01cxk",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        dynamicIslandActive: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-67bb7w",
          $$css: !0
        },
        reducedMotion: {
          kXHXEI: "ui-4wkmsb",
          $$css: !0
        },
        overlayOwnedSelection: {
          kil9wj: "ui-y52gkq",
          kp6Lxb: "ui-1ljlovl",
          kIOZv3: "ui-9pmp3a",
          k4t0pq: "ui-hp3g48",
          $$css: !0
        }
      }, zOp = "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b", C6a = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-1e7ydrk",
          $$css: !0
        },
        action: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kZKoxP: "ui-1m1144u",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1lfpczk",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kIxVMA: "ui-xgtmh1",
          ksF3WI: "ui-1u7zyz6",
          kYm2EN: "ui-9l9jtz",
          kqGeR4: "ui-1oag19r",
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          kMwMTN: "ui-1wd3ewq",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-9lcvmn",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-1bqaal",
          $$css: !0
        }
      }, VOp = 24, T6a = $Fh(() => Promise.resolve().then(() => (mzS(), BOp)), t => t.PromptInputLinkMenus);
    }
  });
import { Children as IzS, isValidElement as xzS } from "./react-runtime/react/esm-index-production.js";
function YOp(t) {
  return null;
}
function AzS(t) {
  const e = [];
  let n = null;
  for (const i of IzS.toArray(t)) {
    if (!RzS(i)) {
      e.push(i);
      continue;
    }
    if (n !== null) throw new Error("PromptInput accepts one PromptInput.Header");
    n = i;
  }
  return {
    header: n,
    rest: e
  };
}
function RzS(t) {
  return xzS(t) && t.type === YOp;
}
var PzS = L({
  "PromptInputHeader.js"() {
    "use strict";

    E();
  }
});
import { jsx as E6a, jsxs as MzS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DzS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as XOp, useEffect as QOp } from "./react-runtime/react/esm-index-production.js";
function NzS({
  visible: t,
  footer: e,
  overlay: n
}) {
  return {
    root: [ZOp, W2e.root],
    trigger: [W2e.trigger, t && W2e.triggerVisible, t && e && W2e.footerTriggerVisible, t && n && W2e.overlayTriggerVisible],
    tray: [W2e.tray, t ? W2e.trayVisible : W2e.trayHidden, n && W2e.overlayTray, n && (e ? W2e.overlayFooterTray : W2e.overlayHeaderTray)]
  };
}
function I6a(t) {
  const e = DzS(41),
    {
      visible: n,
      trigger: i,
      children: r,
      placement: s,
      overlay: o,
      motion: a,
      stackPriority: l,
      stackOrder: c,
      style: u,
      onTrayOverflow: d
    } = t,
    h = s === void 0 ? "header" : s,
    p = o === void 0 ? !1 : o,
    f = a === void 0 ? "default" : a,
    g = XOp(null),
    _ = XOp(null);
  let b;
  e[0] !== d || e[1] !== p || e[2] !== n ? (b = () => {
    if (!d) return;
    if (!n || p) {
      d(0);
      return;
    }
    const K = _.current?.offsetHeight ?? 0,
      G = g.current?.offsetHeight ?? 0,
      Y = Math.max(0, K - G);
    d(Y > 0 ? Y + JOp : 0);
  }, e[0] = d, e[1] = p, e[2] = n, e[3] = b) : b = e[3];
  const y = b;
  let S, k;
  e[4] !== y || e[5] !== d ? (S = () => {
    if (y(), !d || !_.current) return;
    const K = new ResizeObserver(() => y());
    return K.observe(_.current), g.current && K.observe(g.current), () => K.disconnect();
  }, k = [d, y], e[4] = y, e[5] = d, e[6] = S, e[7] = k) : (S = e[6], k = e[7]), QOp(S, k);
  let w, T;
  e[8] !== d ? (w = () => () => {
    d?.(0);
  }, T = [d], e[8] = d, e[9] = w, e[10] = T) : (w = e[9], T = e[10]), QOp(w, T);
  let I, A, P;
  if (e[11] !== p || e[12] !== h || e[13] !== c || e[14] !== l || e[15] !== u || e[16] !== n) {
    const K = {
        ...u,
        ...(l !== void 0 ? {
          zIndex: l
        } : {}),
        ...(c !== void 0 ? {
          order: c
        } : {})
      },
      G = NzS({
        visible: n,
        footer: h === "footer",
        overlay: p
      });
    I = yr({
      rootClass: "ui-prompt-input-header-tray",
      stylexStyles: G.root,
      className: pi(p && "ui-prompt-input-header-tray--overlay", h === "footer" && "ui-prompt-input-header-tray--footer"),
      style: K
    }), P = yr({
      rootClass: "ui-prompt-input-header-tray__trigger",
      stylexStyles: G.trigger
    }), A = yr({
      rootClass: "ui-prompt-input-header-tray__tray",
      stylexStyles: G.tray
    }), e[11] = p, e[12] = h, e[13] = c, e[14] = l, e[15] = u, e[16] = n, e[17] = I, e[18] = A, e[19] = P;
  } else I = e[17], A = e[18], P = e[19];
  const M = A,
    N = n ? "true" : "false";
  let O;
  e[20] !== N || e[21] !== i || e[22] !== P.className || e[23] !== P.style ? (O = E6a("div", {
    ref: g,
    className: P.className,
    style: P.style,
    "data-visible": N,
    children: i
  }), e[20] = N, e[21] = i, e[22] = P.className, e[23] = P.style, e[24] = O) : O = e[24];
  const U = !n,
    j = !n,
    $ = n ? "true" : "false";
  let H;
  e[25] !== r || e[26] !== f ? (H = E6a(gi.MotionBoundary, {
    motion: f,
    children: r
  }), e[25] = r, e[26] = f, e[27] = H) : H = e[27];
  let W;
  e[28] !== U || e[29] !== j || e[30] !== $ || e[31] !== H || e[32] !== M.className || e[33] !== M.style ? (W = E6a("div", {
    ref: _,
    "aria-hidden": U,
    className: M.className,
    inert: j,
    style: M.style,
    "data-visible": $,
    children: H
  }), e[28] = U, e[29] = j, e[30] = $, e[31] = H, e[32] = M.className, e[33] = M.style, e[34] = W) : W = e[34];
  let z;
  return e[35] !== f || e[36] !== I.className || e[37] !== I.style || e[38] !== O || e[39] !== W ? (z = MzS("div", {
    className: I.className,
    "data-component": "prompt-input-header-tray",
    "data-tray-motion": f,
    style: I.style,
    children: [O, W]
  }), e[35] = f, e[36] = I.className, e[37] = I.style, e[38] = O, e[39] = W, e[40] = z) : z = e[40], z;
}