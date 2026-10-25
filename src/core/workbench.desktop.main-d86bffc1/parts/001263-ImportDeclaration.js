import { jsx as MUe, jsxs as yMn, Fragment as BRv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as URv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as ote, useState as S4i, useCallback as Qde, useRef as HUs, useEffect as k4i, useLayoutEffect as U$t, Suspense as $Rv } from "./react-runtime/react/esm-index-production.js";
import { createPortal as h0u } from "./react-runtime/react-dom/esm-index-production.js";
function HRv(e, t, n) {
  const {
    state: i
  } = e;
  if (!i.selection.empty || i.doc !== n.doc) return !1;
  const r = e.posAtCoords({
    left: t.clientX,
    top: t.clientY
  });
  if (!r) return !1;
  const s = Vg.between(i.doc.resolve(n.anchor), i.doc.resolve(r.pos));
  return s.empty ? !1 : (t.preventDefault(), e.focus(), e.dispatch(i.tr.setSelection(s).setMeta("pointer", !0)), !0);
}
function WRv({
  variant: e,
  presentation: t,
  isExpanded: n,
  isDynamicIslandActive: i,
  isDynamicIslandCollapsing: r
}) {
  const s = e !== "expanded",
    o = e === "dynamic-island";
  return [Y_e.root, Bwu.editorLinks, OFs.listNesting, Y_e.overlayOwnedSelection, s && Y_e.compact, e === "compact" && !n && Y_e.collapsedTypingWidth, s && n && Y_e.compactExpanded, o && !i && Y_e.dynamicIslandInactive, o && !i && !r && Y_e.dynamicIslandHidden, o && (i || r) && Y_e.dynamicIslandVisible, o && r && Y_e.dynamicIslandCollapsing, o && i && Y_e.dynamicIslandActive, o && Y_e.reducedMotion, t === "embedded" && m0u.embedded];
}
function GRv() {
  return {
    root: [uCl, GUs.root],
    action: GUs.action
  };
}
function jRv(e, t, n, i, r) {
  const s = {
    class: t,
    "data-editor-owns-history": "true"
  };
  r && (s["data-editor-releases-escape"] = "true");
  const o = n !== void 0 && n.trim() !== "" ? n : void 0,
    a = (e === null || !e.expanded) && o !== void 0;
  return o !== void 0 && (s["aria-label"] = o), i !== null && (s[a ? "aria-placeholder" : "aria-description"] = i), a && (s.role = "textbox", s["aria-multiline"] = "true"), e === null || !e.expanded || (s.role = "combobox", s["aria-haspopup"] = "listbox", s["aria-autocomplete"] = "list", s["aria-expanded"] = "true", s["aria-controls"] = e.listboxId, e.activeDescendantId !== void 0 && (s["aria-activedescendant"] = e.activeDescendantId)), s;
}
function VRv(e, t, n) {
  if (t === "" || KJe.getState(e)) return null;
  const i = e.doc.firstChild;
  return i?.type.name === "paragraph" && c0n(e.doc) && e.selection.anchor <= i.nodeSize || n && $wu(e.doc) !== null ? t : null;
}
function qRv(e) {
  return e ? e.scrollWidth > e.clientWidth || e.scrollHeight > f0u : !1;
}
function zRv(e, t) {
  return !e || e.isEmpty || e.view.dom.querySelector(".is-editor-empty") ? !1 : t.hasText || t.hasLineBreak || t.hasCommands || t.hasMentions;
}
function KRv(e) {
  const t = URv(11),
    {
      active: n,
      root: i,
      onHostElement: r
    } = e,
    {
      zIndex: s,
      portalLayerStyles: o
    } = Uee("popover", n);
  let a;
  t[0] !== s ? (a = s !== null ? {
    zIndex: s
  } : {}, t[0] = s, t[1] = a) : a = t[1];
  let c;
  t[2] !== o || t[3] !== a ? (c = {
    position: "absolute",
    ...o,
    ...a
  }, t[2] = o, t[3] = a, t[4] = c) : c = t[4];
  let l;
  t[5] !== r || t[6] !== c ? (l = MUe("div", {
    ref: r,
    "data-ui-prompt-input-link-menu-layer": "",
    style: c
  }), t[5] = r, t[6] = c, t[7] = l) : l = t[7];
  let u;
  return t[8] !== i || t[9] !== l ? (u = h0u(l, i), t[8] = i, t[9] = l, t[10] = u) : u = t[10], u;
}
function YRv({
  ariaLabel: e,
  placeholder: t = "Type a message...",
  rootStyle: n,
  focusedPlaceholder: i,
  showPlaceholderWhenOnlyMentions: r = !1,
  managedMentionUuidPrefix: s,
  leadingContent: o,
  plainText: a = !1,
  enableListEditing: c = !0,
  autoFocus: l = !1,
  disabled: u = !1,
  onFocus: h,
  onBlur: p,
  onContextMenu: g,
  onChange: f,
  onMentionsChange: v,
  onEscape: b,
  releaseUnusedEscape: y = !1,
  onFurtherArrowUp: w,
  onFurtherArrowDown: E,
  onCtrlAltArrowUp: x,
  onCtrlAltArrowDown: A,
  onOpenLink: M,
  onMentionChipAction: D,
  mentionChipPresentation: L,
  onCommandChipClick: O,
  isCommandChipClickable: F,
  onEditorReady: H,
  extensions: B,
  className: G,
  minHeight: j,
  maxHeight: q,
  onBackspaceAtStart: z,
  onModBackspaceAtStart: Y,
  shouldConsumeTabForIndent: Z = !1
}) {
  const {
      variant: X,
      presentation: K,
      stylexStyles: Q,
      isDynamicIslandActive: te,
      setEditor: ee,
      setHasContent: ne,
      onSubmit: oe,
      submitOnCmdEnter: ce,
      onEscape: le,
      isFocused: ue,
      setIsFocused: de,
      setNeedsExpansion: pe,
      isExpanded: fe,
      slashMenu: me,
      hashMenu: Ce,
      mentionEditorIntegration: ye,
      isMenuOpen: ke,
      onImageDrop: Re,
      editorComboboxA11y: Ne,
      suggestionSlotEditorWiring: Ke
    } = IUe("PromptInput.Editor"),
    qe = U6(),
    je = qe?.ownerDocument,
    it = ote(() => {
      if (!je) return;
      const na = je.defaultView?.Document.prototype.createElement ?? Document.prototype.createElement,
        Zc = na.call(je, "div"),
        pl = na.call(je, "div");
      return Zc.appendChild(pl), {
        mount: pl
      };
    }, [je]),
    [Ge, Xe] = S4i(!1),
    [Be, dt] = S4i(null),
    [et, Qe] = S4i(!1),
    lt = Qde(() => {
      Xe(!0);
    }, []),
    xe = Qde(() => {
      Xe(!1);
    }, []),
    rt = o != null,
    Ue = ue && i ? i : t,
    mt = pu(oe),
    at = pu(b),
    Je = pu(le),
    ht = pu(y),
    Ot = pu(w),
    Tt = pu(E),
    Wt = pu(x),
    Ht = pu(A),
    Pt = pu(f),
    Kt = pu(v),
    gt = pu(g),
    st = pu(z),
    tt = pu(Y),
    St = pu(Re),
    kt = pu(ye.enabled),
    bt = pu(ye.pluginBindings),
    Bt = pu(X),
    Xt = pu(pe),
    tn = pu(a),
    ln = pu(Z),
    an = HUs(null),
    pn = HUs(null),
    In = pu(Ke),
    Nn = Qde(() => In.current?.isTrayInteractionActive() ?? !1, [In]),
    Ln = pu(Ue),
    Ni = pu(r),
    Hi = pu(s),
    Qn = ri("ui-prompt-input-editor__input", {
      0: {
        className: "ui-1n2onr6 ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-8jbk1e ui-193iq5w ui-1k57tk5 ui-1t137rt ui-1uczgqu ui-fc7y3v ui-1yxxptd ui-1wd3ewq ui-1hx0egp ui-17etxam ui-1i64en ui-em7eiu ui-13faqbe ui-1mzt3pk"
      },
      1: {
        className: "ui-1n2onr6 ui-193iq5w ui-1k57tk5 ui-1t137rt ui-1wd3ewq ui-1hx0egp ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-10fesj9 ui-1acoasx ui-11wthnw ui-1ja60sm ui-14ytart ui-tdohr6 ui-a4yma5 ui-126k92a ui-f12y4z ui-virisu ui-13faqbe ui-j0a0fe ui-pt22lz ui-13vxgm3"
      }
    }[(K === "embedded") << 0].className),
    Bn = Qde(na => jRv(Ne, Qn, e, VRv(na, Ln.current, Ni.current), y), [e, Ne, Qn, Ln, y, Ni]),
    Ti = pu(L),
    cr = pu(ce),
    _r = HUs(!1),
    Qr = Qde((na, Zc) => {
      if (Bt.current === "expanded") return;
      const pl = zRv(an.current, Zc) && qRv(na),
        ia = _r.current || pl;
      Xt.current(ia);
    }, [Xt, Bt]),
    Dr = TUs("@"),
    si = TUs("/"),
    Pr = TUs("#"),
    Tr = ote(() => [mUs.configure({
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
          class: g0u
        }
      }
    }), ...sAv({
      convertMarkers: c
    }), ...(a ? [uCu] : [])], [a, c]),
    wr = ote(() => iAv(), []),
    gs = Qde(() => {
      me.setIsOpen(!1), me.setQuery(""), me.setPosition(null);
    }, [me.setIsOpen, me.setPosition, me.setQuery]),
    Er = Qde(() => {
      Ce.setIsOpen(!1), Ce.setQuery(""), Ce.setPosition(null);
    }, [Ce.setIsOpen, Ce.setPosition, Ce.setQuery]),
    so = ote(() => Qxv(() => {
      const na = In.current;
      if (na !== void 0) return {
        canOpen: na.slash.isEnabled,
        allowAt: si.allowAt,
        onStart: (Zc, pl) => {
          si.onRange(pl), na.slash.onStart(Zc, pl);
        },
        onUpdate: (Zc, pl, ia) => {
          si.onRange(pl), na.slash.onUpdate(Zc, pl, ia);
        },
        onExit: () => {
          si.onExit(), na.slash.onExit();
        },
        onKeyDown: na.slash.onKeyDown,
        markDismissedByEscape: si.markDismissedByEscape
      };
    }), [si.allowAt, si.markDismissedByEscape, si.onExit, si.onRange, In]),
    ss = ote(() => Jxv(() => {
      const na = In.current;
      if (na !== void 0) return {
        canOpen: na.hash.isEnabled,
        allowAt: Pr.allowAt,
        onStart: (Zc, pl) => {
          Pr.onRange(pl), na.hash.onStart(Zc, pl);
        },
        onUpdate: (Zc, pl, ia) => {
          Pr.onRange(pl), na.hash.onUpdate(Zc, pl, ia);
        },
        onExit: () => {
          Pr.onExit(), na.hash.onExit();
        },
        onKeyDown: na.hash.onKeyDown,
        markDismissedByEscape: Pr.markDismissedByEscape
      };
    }), [Pr.allowAt, Pr.markDismissedByEscape, Pr.onExit, Pr.onRange, In]),
    ra = ote(() => new Xy("promptInputMentionSuggestion"), []),
    Vo = ote(() => EAv(), []),
    li = ote(() => Mxv(), []),
    gr = ote(() => QEv({
      getManagedUuidPrefix: () => Hi.current
    }), [Hi]),
    es = ote(() => Oxv({
      getPlaceholder: () => Ni.current ? Ln.current : null,
      getMentionChipPresentation: () => Ti.current
    }), [Ln, Ti, Ni]),
    Ra = ote(() => jwu({
      pluginKey: ra,
      char: "@",
      findSuggestionMatch: dAv,
      canOpen: () => kt.current,
      allowAt: na => Dr.allowAt(na),
      onStart: na => {
        Dr.onRange(na.range.from), bt.current.onSuggestionStart(na.query, na.range.from), Er(), gs();
      },
      onUpdate: (na, Zc) => {
        Dr.onRange(na.range.from), bt.current.onSuggestionUpdate(na.query, na.range.from, Zc.queryChanged), Er(), gs();
      },
      onExit: () => {
        Dr.onExit(), bt.current.onSuggestionExit();
      },
      onKeyDown: ({
        event: na
      }) => {
        const Zc = bt.current.handleSuggestionKeyDown(na, an.current, {
          shouldConsumeTabForIndent: ln.current,
          onEscapeBeforeDismiss: () => !1
        });
        return na.key === "Escape" && !Zc && Dr.markDismissedByEscape(), Zc;
      }
    }, () => an.current), [Er, gs, kt, Dr.allowAt, Dr.markDismissedByEscape, Dr.onExit, Dr.onRange, bt, ra, ln]),
    _c = ote(() => Hxv({
      plainTextRef: tn,
      isMenuOpen: Nn,
      shouldConsumeTabForIndent: () => ln.current,
      canSubmit: () => mt.current !== void 0,
      shouldSubmitOnModEnter: () => cr.current,
      submitFromDoc: (na, Zc) => {
        const pl = performance.now(),
          ia = vku(na);
        ia.submitEntry = "keyboard", ia.submitRequestedAt = pl, Zc?.forceSubmit && (ia.forceSubmit = !0), mt.current?.(ia);
      },
      onFurtherArrowUp: na => {
        const Zc = Ot.current;
        return !Zc || !na.view.state.selection.empty || !_Cu(na, "up") ? !1 : Zc();
      },
      onFurtherArrowDown: na => {
        const Zc = Tt.current;
        return !Zc || !na.view.state.selection.empty || !_Cu(na, "down") ? !1 : Zc();
      },
      onCtrlAltArrowUp: () => Wt.current?.() ?? !1,
      onCtrlAltArrowDown: () => Ht.current?.() ?? !1,
      onEscape: () => {
        const na = at.current;
        return na === void 0 ? Je.current?.() ?? !1 : (na(), !0);
      },
      releaseUnusedEscape: () => ht.current,
      canBackspaceAtStart: () => st.current !== void 0,
      onBackspaceAtStart: () => {
        st.current?.();
      },
      canModBackspaceAtStart: () => tt.current !== void 0 || st.current !== void 0,
      onModBackspaceAtStart: () => {
        const na = tt.current;
        if (na) {
          na();
          return;
        }
        st.current?.();
      }
    }), [Nn, Ht, Wt, st, tt, at, Je, ht, Tt, Ot, mt, tn, cr, ln]),
    ji = Dbl({
      immediatelyRender: !1,
      ...(it ? {
        element: it
      } : {}),
      editable: !u,
      onBeforeCreate: ({
        editor: na
      }) => {
        na.on("destroy", () => {
          ee(null, na), an.current === na && (an.current = null);
        });
      },
      extensions: [...Tr, AAv(), _Iv(), wr, so, ss, Vo, li, _c, oku.configure({
        HTMLAttributes: {
          class: "ui-prompt-input-command-chip"
        }
      }), nku.configure({
        HTMLAttributes: {
          class: "ui-pill ui-prompt-input-mention-chip"
        },
        suggestion: Ra
      }), Dku.configure({
        placeholder: ({
          editor: na
        }) => KJe.getState(na.state) ? "" : Ln.current,
        emptyEditorClass: "is-editor-empty",
        showOnlyWhenEditable: !1
      }), es, gr, ...(B ?? [])],
      autofocus: l ? "end" : !1,
      editorProps: {
        attributes: Bn,
        handleClick: (na, Zc, pl) => {
          if (pl.detail !== 1 || pl.shiftKey) return !1;
          const {
              state: ia
            } = na,
            {
              selection: Ll
            } = ia;
          return !Ll.empty && Zc >= Ll.from && Zc <= Ll.to ? (na.dispatch(ia.tr.setSelection(Vg.create(ia.doc, Zc))), !0) : !1;
        },
        clipboardTextSerializer: (na, Zc) => bCu(Zc.state.doc, Zc.state.selection.from, Zc.state.selection.to),
        transformPastedText: na => na.replace(/\n+$/, ""),
        transformPastedHTML: na => {
          const Zc = SAv(na),
            pl = Zc.match(/^(?:<meta[^>]*>)?\s*<p[^>]*>([\s\S]*)<\/p>\s*$/i);
          return pl ? pl[1] : Zc;
        },
        transformPasted: (na, Zc) => kAv(na, Zc),
        handlePaste: (na, Zc) => {
          const pl = Zc.clipboardData?.files;
          if (pl && pl.length > 0) {
            const Ll = Array.from(pl).filter(om => om.type.startsWith("image/"));
            if (Ll.length > 0 && St.current) return Zc.preventDefault(), St.current(Ll), !0;
          }
          let ia = Zc.clipboardData?.getData("text/plain") || Zc.clipboardData?.getData("text") || "";
          return an.current && wAv(an.current, ia) ? (Zc.preventDefault(), !0) : tn.current && (ia = ia.replace(/\r\n/g, `
`).replace(/\n+$/, ""), ia) ? (Bt.current !== "expanded" && ia.includes(`
`) && Xt.current(!0), Zc.preventDefault(), Zc.stopPropagation(), ia.includes(`
`) && cEv(na, ia) || (na.pasteText(ia), na.dispatch(QSt(na.state.tr))), !0) : !1;
        },
        handleDOMEvents: {
          mousedown: (na, Zc) => {
            pn.current = null;
            const {
              selection: pl
            } = na.state;
            return Zc.shiftKey && Zc.button === 0 && Zc.detail === 1 && pl instanceof Vg && (pn.current = {
              doc: na.state.doc,
              anchor: pl.anchor
            }), !1;
          },
          click: (na, Zc) => {
            const pl = pn.current;
            return pn.current = null, pl ? HRv(na, Zc, pl) : !1;
          },
          contextmenu: (na, Zc) => gt.current?.(Zc) === !0
        }
      },
      onUpdate: ({
        editor: na
      }) => {
        const Zc = na.state.doc;
        Dr.clearIfTriggerRemoved(Zc), si.clearIfTriggerRemoved(Zc), Pr.clearIfTriggerRemoved(Zc);
        const pl = p0u(Zc),
          {
            hasText: ia,
            hasLineBreak: Ll,
            hasCommands: om,
            hasMentions: am
          } = pl;
        if (ne(ia || om || am), Bt.current !== "expanded") {
          _r.current = Ll;
          const zl = na.view?.dom;
          zl ? Qr(zl, pl) : Xt.current(Ll);
        }
        !ia && !om && !am && !Ll && (_r.current = !1, Xt.current(!1));
        const Ro = Pt.current;
        Ro && Ro(fku(Zc).text, XRv(Zc, pl)), Kt.current?.(pl.mentions);
      },
      onSelectionUpdate: ({
        editor: na
      }) => {
        na.isActive("link") && Qe(!0);
      },
      onFocus: () => {
        jUs.preload().catch(() => {}), de(!0), h?.();
      },
      onBlur: () => {
        de(!1), p?.();
      }
    }),
    hr = ji && !ji.isDestroyed ? ji.view.dom : void 0,
    Gi = hr && qe?.ownerDocument === hr.ownerDocument ? qe : hr?.ownerDocument.body,
    bs = hr?.parentElement ?? void 0;
  k4i(() => {
    ji?.setEditable(!u);
  }, [u, ji]), U$t(() => {
    !ji || ji.isDestroyed || ji.view.updateRoot();
  }, [ji]), U$t(() => {
    ji && ji.view.setProps({
      attributes: Bn
    });
  }, [ji, Bn]), U$t(() => {
    if (!ji) return;
    const na = pl => {
        pl.key !== "Backspace" || !pl.repeat || st.current === void 0 && tt.current === void 0 || !Gwu(ji.state) || (pl.preventDefault(), pl.stopImmediatePropagation());
      },
      Zc = ji.view.dom;
    return Zc.addEventListener("keydown", na, !0), () => {
      Zc.removeEventListener("keydown", na, !0);
    };
  }, [ji, st, tt]), U$t(() => {
    if (!ji) return;
    const na = pl => {
        const ia = Reflect.get(pl, "detail");
        if (typeof ia != "object" || ia === null) return;
        const Ll = Reflect.get(ia, "command");
        Ll !== "undo" && Ll !== "redo" || (pl.preventDefault(), Ll === "undo" ? ji.commands.undo() : ji.commands.redo());
      },
      Zc = ji.view.dom;
    return Zc.addEventListener(WUs, na), () => Zc.removeEventListener(WUs, na);
  }, [ji]), k4i(() => {
    if (!ji) {
      an.current = null;
      return;
    }
    return ee(ji), an.current = ji, H?.(ji), () => {
      ee(null, ji), an.current === ji && (an.current = null);
    };
  }, [ji, ee]), U$t(() => {
    if (!ji || X === "expanded") return;
    const na = ji.view?.dom;
    if (!na) return;
    const Zc = () => {
      Qr(na, p0u(ji.state.doc));
    };
    Zc();
    const pl = new ResizeObserver(Zc);
    return pl.observe(na), () => {
      pl.disconnect();
    };
  }, [ji, fe, Qr, X]);
  const [qo, Fa] = S4i(null);
  U$t(() => {
    if (!ji || !rt) return;
    const na = ji.view.dom.ownerDocument.createElement("span");
    return na.contentEditable = "false", na.className = "ui-prompt-input-leading-content", Fa(na), Uwu(ji, na), () => {
      Uwu(ji, null), Fa(null);
    };
  }, [ji, rt]), eIv(ji, {
    mentionChipResolve: ye.mentionChipResolve,
    onMentionChipAction: D,
    mentionChipPresentation: L
  }), oIv(ji, {
    onCommandChipClick: O,
    isCommandChipClickable: F
  }), k4i(() => {
    if (ji) return yAv(ji);
  }, [ji]), k4i(() => {
    ji && ji.view.dispatch(ji.state.tr);
  }, [ji, t, i, ue, L]);
  const ta = Qde(() => {
      if (!ji || !M) return;
      const na = ji.getAttributes("link").href;
      typeof na != "string" || na.length === 0 || (M(na), ji.commands.setTextSelection(ji.state.selection.to));
    }, [ji, M]),
    Ss = Qde(() => {
      ji && ji.chain().focus().extendMarkRange("link").unsetLink().run();
    }, [ji]),
    la = Qde(({
      editor: na
    }) => {
      const Zc = na.isActive("link"),
        pl = na.getAttributes("link").href;
      return Zc && typeof pl == "string" && pl.length > 0;
    }, []),
    xn = ote(() => {
      if (j === void 0 && q === void 0) return;
      const na = {};
      return j !== void 0 && (na["--prompt-input-editor-min-height"] = typeof j == "number" ? `${j}px` : j), q !== void 0 && (na["--prompt-input-editor-max-height"] = typeof q == "number" ? `${q}px` : q), na;
    }, [j, q]),
    An = X !== "expanded",
    Jn = An && fe,
    or = An && !fe,
    $n = Qde(na => or && la(na), [or, la]),
    vi = Qde(na => !or && la(na), [or, la]),
    no = Qde(() => {
      if (!ji) return null;
      const {
        from: na,
        to: Zc
      } = ji.state.selection;
      if (na !== Zc) {
        const zl = u_t(ji.view, na, Zc);
        return {
          getBoundingClientRect: () => zl,
          contextElement: ji.view.dom
        };
      }
      const pl = ji.schema.marks.link,
        ia = pl ? r0n(ji.state.selection.$from, pl) : null;
      if (ia) {
        const zl = u_t(ji.view, ia.from, ia.to);
        return {
          getBoundingClientRect: () => zl,
          contextElement: ji.view.dom
        };
      }
      const Ll = ji.view.domAtPos(na),
        am = (Ll.node.nodeType === Node.TEXT_NODE ? Ll.node.parentElement : Ll.node)?.closest?.(".ui-prompt-input-link") ?? null;
      if (!am) return null;
      const Ro = am.getBoundingClientRect();
      return {
        getBoundingClientRect: () => Ro,
        contextElement: ji.view.dom
      };
    }, [ji]),
    oo = ote(() => ({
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
      scrollTarget: bs,
      onShow: lt,
      onHide: xe
    }), [xe, lt, bs]),
    jo = ote(() => ({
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
      scrollTarget: bs,
      onShow: lt,
      onHide: xe
    }), [xe, lt, bs]),
    qs = GRv(),
    Ba = Pn(qs.root),
    Fc = Pn(qs.action),
    iu = qr({
      rootClass: "ui-prompt-input-editor",
      stylexStyles: [WRv({
        variant: X,
        presentation: K,
        isExpanded: Jn,
        isDynamicIslandActive: te,
        isDynamicIslandCollapsing: !1
      }), Q?.editor, n],
      className: G,
      style: xn
    }),
    gh = {
      0: {
        className: "ui-1n2onr6 ui-c8icb0 ui-9f619 ui-8jbk1e ui-agg58q ui-193iq5w ui-6ikm8r ui-1odjw0f"
      },
      1: {
        className: "ui-1n2onr6 ui-c8icb0 ui-9f619 ui-193iq5w ui-6ikm8r ui-1odjw0f ui-10fesj9 ui-1tfawu9"
      }
    }[(K === "embedded") << 0],
    Kp = yMn("div", {
      className: Ba.className,
      style: Ba.style,
      children: [yMn("button", {
        type: "button",
        className: Fc.className,
        style: Fc.style,
        onMouseDown: na => na.preventDefault(),
        onClick: ta,
        children: [MUe(ki, {
          name: "link-external"
        }), MUe("span", {
          children: "Open"
        })]
      }), yMn("button", {
        type: "button",
        className: Fc.className,
        style: Fc.style,
        onMouseDown: na => na.preventDefault(),
        onClick: Ss,
        children: [MUe(ki, {
          name: "link"
        }), MUe("span", {
          children: "Unlink"
        })]
      })]
    });
  return yMn("div", {
    className: iu.className,
    "data-component": "prompt-input-editor",
    "data-variant": X,
    "data-expanded": Jn || void 0,
    style: iu.style,
    children: [MUe(jbs, {
      editor: ji,
      className: ri(A4s, gh.className)
    }), qo && rt ? h0u(yMn(BRv, {
      children: [o, " "]
    }), qo) : null, ji && Gi ? MUe(KRv, {
      active: Ge,
      root: Gi,
      onHostElement: dt
    }) : null, ji && Be && et ? MUe($Rv, {
      fallback: null,
      children: MUe(jUs.Component, {
        editor: ji,
        appendTo: Be,
        open: Ge,
        shouldShowAbove: $n,
        shouldShowBelow: vi,
        aboveOptions: oo,
        belowOptions: jo,
        getReferencedVirtualElement: no,
        children: Kp
      }, or ? "above" : "below")
    }) : null]
  });
}
function p0u(e) {
  let t = 0,
    n = 0,
    i = !1,
    r = !1,
    s = !1,
    o = !1,
    a = !1,
    c = !1;
  const l = [];
  let u = 0;
  e.descendants(p => {
    switch (p.marks.length > 0 && (a = !0), p.type.name) {
      case "commandNode":
        i = !0;
        break;
      case "mentionNode":
        {
          r = !0;
          const g = jFs(p.attrs);
          g && l.push({
            ...g,
            position: u
          });
          break;
        }
      case "paragraph":
        t++;
        break;
      case "hardBreak":
        n++;
        break;
      default:
        if (p.isText) {
          const g = p.text ?? "";
          s || (s = g.trim().length > 0), o || (o = g.includes(`
`));
        } else c = !0;
        break;
    }
    u += XSu(p);
  });
  const h = t > 1 && (e.firstChild?.type.name === "paragraph" && e.firstChild.content.size === 0 || e.lastChild?.type.name === "paragraph" && e.lastChild.content.size === 0);
  return {
    paragraphCount: t,
    hardBreakCount: n,
    hasText: s,
    hasLineBreak: t > 1 || n > 0 || o,
    hasCommands: i,
    hasMentions: r,
    mentions: l,
    requiresRichTextSerialization: i || r || n > 0 || a || c || h
  };
}
function XRv(e, t) {
  if (!t.requiresRichTextSerialization) return;
  let n;
  return () => n ?? (n = _ku(e));
}
var WUs,
  m0u,
  Y_e,
  g0u,
  GUs,
  f0u,
  jUs,
  ZRv = W({
    "PromptInputEditor.js"() {
      "use strict";

      I(), Ac(), D_(), exv(), HJe(), v1(), D0e(), Fwu(), lX(), h_e(), Axv(), FFs(), Tf(), vOl(), pJe(), qJe(), jJe(), Dxv(), Fxv(), Wxv(), bIv(), Vwu(), eAv(), tAv(), rAv(), oAv(), cAv(), hAv(), F6i(), lEv(), mAv(), ECu(), yCu(), fk(), $ee(), $6(), IAv(), C$t(), RAv(), N6i(), yh(), ip(), WUs = "cursor-editor-history-command", m0u = {
        embedded: {
          kAzted: "ui-10fesj9",
          kskxy: "ui-1tfawu9",
          $$css: !0
        }
      }, Y_e = {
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
      }, g0u = "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b", GUs = {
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
      }, f0u = 24, jUs = mOl(() => Promise.resolve().then(() => (FRv(), c0u)), e => e.PromptInputLinkMenus);
    }
  });
import { Children as QRv, isValidElement as JRv } from "./react-runtime/react/esm-index-production.js";
function v0u(e) {
  return null;
}
function eMv(e) {
  const t = [];
  let n = null;
  for (const i of QRv.toArray(e)) {
    if (!tMv(i)) {
      t.push(i);
      continue;
    }
    if (n !== null) throw new Error("PromptInput accepts one PromptInput.Header");
    n = i;
  }
  return {
    header: n,
    rest: t
  };
}
function tMv(e) {
  return JRv(e) && e.type === v0u;
}
var nMv = W({
  "PromptInputHeader.js"() {
    "use strict";

    I();
  }
});
import { jsx as VUs, jsxs as iMv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rMv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as _0u, useEffect as b0u } from "./react-runtime/react/esm-index-production.js";
function sMv({
  visible: e,
  footer: t,
  overlay: n
}) {
  return {
    root: [S0u, X_e.root],
    trigger: [X_e.trigger, e && X_e.triggerVisible, e && t && X_e.footerTriggerVisible, e && n && X_e.overlayTriggerVisible],
    tray: [X_e.tray, e ? X_e.trayVisible : X_e.trayHidden, n && X_e.overlayTray, n && (t ? X_e.overlayFooterTray : X_e.overlayHeaderTray)]
  };
}
function y0u(e) {
  const t = rMv(41),
    {
      visible: n,
      trigger: i,
      children: r,
      placement: s,
      overlay: o,
      motion: a,
      stackPriority: c,
      stackOrder: l,
      style: u,
      onTrayOverflow: h
    } = e,
    p = s === void 0 ? "header" : s,
    g = o === void 0 ? !1 : o,
    f = a === void 0 ? "default" : a,
    v = _0u(null),
    b = _0u(null);
  let y;
  t[0] !== h || t[1] !== g || t[2] !== n ? (y = () => {
    if (!h) return;
    if (!n || g) {
      h(0);
      return;
    }
    const X = b.current?.offsetHeight ?? 0,
      K = v.current?.offsetHeight ?? 0,
      Q = Math.max(0, X - K);
    h(Q > 0 ? Q + k0u : 0);
  }, t[0] = h, t[1] = g, t[2] = n, t[3] = y) : y = t[3];
  const w = y;
  let E, x;
  t[4] !== w || t[5] !== h ? (E = () => {
    if (w(), !h || !b.current) return;
    const X = new ResizeObserver(() => w());
    return X.observe(b.current), v.current && X.observe(v.current), () => X.disconnect();
  }, x = [h, w], t[4] = w, t[5] = h, t[6] = E, t[7] = x) : (E = t[6], x = t[7]), b0u(E, x);
  let A, M;
  t[8] !== h ? (A = () => () => {
    h?.(0);
  }, M = [h], t[8] = h, t[9] = A, t[10] = M) : (A = t[9], M = t[10]), b0u(A, M);
  let D, L, O;
  if (t[11] !== g || t[12] !== p || t[13] !== l || t[14] !== c || t[15] !== u || t[16] !== n) {
    const X = {
        ...u,
        ...(c !== void 0 ? {
          zIndex: c
        } : {}),
        ...(l !== void 0 ? {
          order: l
        } : {})
      },
      K = sMv({
        visible: n,
        footer: p === "footer",
        overlay: g
      });
    D = qr({
      rootClass: "ui-prompt-input-header-tray",
      stylexStyles: K.root,
      className: ri(g && "ui-prompt-input-header-tray--overlay", p === "footer" && "ui-prompt-input-header-tray--footer"),
      style: X
    }), O = qr({
      rootClass: "ui-prompt-input-header-tray__trigger",
      stylexStyles: K.trigger
    }), L = qr({
      rootClass: "ui-prompt-input-header-tray__tray",
      stylexStyles: K.tray
    }), t[11] = g, t[12] = p, t[13] = l, t[14] = c, t[15] = u, t[16] = n, t[17] = D, t[18] = L, t[19] = O;
  } else D = t[17], L = t[18], O = t[19];
  const F = L,
    H = n ? "true" : "false";
  let B;
  t[20] !== H || t[21] !== i || t[22] !== O.className || t[23] !== O.style ? (B = VUs("div", {
    ref: v,
    className: O.className,
    style: O.style,
    "data-visible": H,
    children: i
  }), t[20] = H, t[21] = i, t[22] = O.className, t[23] = O.style, t[24] = B) : B = t[24];
  const G = !n,
    j = !n,
    q = n ? "true" : "false";
  let z;
  t[25] !== r || t[26] !== f ? (z = VUs(Ah.MotionBoundary, {
    motion: f,
    children: r
  }), t[25] = r, t[26] = f, t[27] = z) : z = t[27];
  let Y;
  t[28] !== G || t[29] !== j || t[30] !== q || t[31] !== z || t[32] !== F.className || t[33] !== F.style ? (Y = VUs("div", {
    ref: b,
    "aria-hidden": G,
    className: F.className,
    inert: j,
    style: F.style,
    "data-visible": q,
    children: z
  }), t[28] = G, t[29] = j, t[30] = q, t[31] = z, t[32] = F.className, t[33] = F.style, t[34] = Y) : Y = t[34];
  let Z;
  return t[35] !== f || t[36] !== D.className || t[37] !== D.style || t[38] !== B || t[39] !== Y ? (Z = iMv("div", {
    className: D.className,
    "data-component": "prompt-input-header-tray",
    "data-tray-motion": f,
    style: D.style,
    children: [B, Y]
  }), t[35] = f, t[36] = D.className, t[37] = D.style, t[38] = B, t[39] = Y, t[40] = Z) : Z = t[40], Z;
}