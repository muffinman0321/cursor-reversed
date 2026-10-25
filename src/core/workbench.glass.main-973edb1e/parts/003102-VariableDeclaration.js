var bIc,
  e3_,
  yIc,
  SIc,
  t3_ = L({
    "pr-diff-card.react.js"() {
      "use strict";

      E(), YDe(), Rt(), Sn(), vv(), Sd(), Ome(), F_(), oIc(), pD_(), HF(), p4n(), Yn(), itn(), fBn(), wOs(), fme(), a3(), vD_(), w8s(), wD_(), RD_(), MD_(), F$i(), Xg(), ekc(), FD_(), WD_(), JlT(), _Xe(), lcT(), fcT(), bIc = {
        lines: [],
        hasChanges: !1
      }, e3_ = () => {}, yIc = new Map(), SIc = gcT(function ({
        codeowners: e,
        diff: n,
        diffKey: i,
        diffListModel: r,
        diffSearch: s,
        interactionMode: o = "interactive",
        intersectionObserver: a,
        onAddSelectionToChat: l,
        onCollectSelectionMentions: c,
        onCopyPath: u,
        onSelectionActivated: d,
        onSelectionCleared: h,
        onToggleAllFilesOpen: p,
        onToggleViewed: f,
        ownerAgentId: g,
        prUrl: _,
        repoRootUri: b,
        baseSha: y,
        headSha: S,
        serviceWorkspace: k,
        viewStatus: w = "unviewed"
      }) {
        const T = X3s(),
          I = o === "readOnly",
          A = I ? k : T?.workspace,
          P = I ? g : T?.resolvedAgentReference.header.id;
        if (!A || !P) throw new Error("PrDiffCard requires an editor panel context or a read-only service workspace");
        const M = ji(A, J_),
          N = ji(A, _Ee),
          O = ji(A, a_),
          U = Qe(mce),
          j = ji(A, dh),
          $ = sIc(N),
          {
            code: H
          } = h4n(),
          [W] = bN({
            key: Uh.EDITOR_PREFERENCES,
            defaultValue: jle,
            decode: pye
          }),
          z = AD_({
            host: r,
            rowId: i,
            onToggleAllFilesOpen: p
          }),
          {
            isOpen: K
          } = z,
          G = O$i(n.status),
          Y = G ? "unified" : W.diffViewMode ?? "unified",
          Q = G ? !1 : W.diffIgnoreWhitespace ?? !1,
          X = W.diffWordWrap ?? !1,
          [ee, te] = _Ic(!n.isGenerated),
          [ie, re] = _Ic(!1),
          se = bBn(() => tIc({
            baseSha: y,
            headSha: S
          }), [y, S]),
          oe = acT({
            diff: n,
            prUrl: _,
            baseSha: y,
            headSha: S
          }),
          le = bBn(() => oe.contents ? {
            ...n,
            originalContent: oe.contents.originalContent,
            modifiedContent: oe.contents.modifiedContent,
            precomputedDiff: void 0
          } : n, [n, oe.contents]);
        YD_(() => {
          oe.contents && r.setHydratedFileContext({
            sourceDiff: n,
            originalContent: oe.contents.originalContent,
            modifiedContent: oe.contents.modifiedContent,
            contentRevisionKey: se.key
          });
        }, [se.key, n, r, oe.contents]);
        const ce = _D_({
            isRenamed: n.status === "renamed",
            toPath: n.fullPath,
            fromPath: n.renamedFromPath ?? (n.path !== n.fullPath ? n.path : void 0)
          }),
          ae = ce?.toPath ?? n.fullPath ?? n.path,
          de = ce?.toPath ?? n.path,
          ue = hD_(de),
          pe = bBn(() => r0n(de), [de]),
          me = YlT(de) === "image",
          fe = le.originalContent.length > 0 || le.modifiedContent.length > 0,
          be = K && ee,
          ge = me && K && ee && n.status !== "deleted",
          _e = bBn(() => b ? st.joinPath(b, ae) : M.resolveRelativePath(ae), [ae, b, M]),
          Ee = mcT({
            enabled: ge,
            status: n.status,
            fileUri: _e,
            path: ae,
            prUrl: _,
            headSha: S,
            fileService: O,
            pullRequestRepositoryService: U,
            localMaxBytes: Z2t
          }),
          ye = Ee.status === "ready" ? Ee.objectUrl : void 0,
          Te = Ee.status === "ready" || Ee.status === "empty",
          {
            diffResult: Ce,
            additions: De,
            deletions: Re,
            skippedDueToLineLimit: Me,
            hasComputedDiff: Fe
          } = wcT(le, {
            allowLineLimitDiffComputation: ie,
            enabled: be && fe,
            ignoreWhitespace: Q
          }),
          we = Fe ? Tkn(Ce) : !1,
          $e = n.status === "added" ? 999 : 3,
          Le = le.precomputedDiff ? uQh(le.precomputedDiff, $e) : void 0,
          qe = n.status === "renamed" && De === 0 && Re === 0 && (!fe || le.originalContent === le.modifiedContent),
          Ue = Fe && Q && fe && !qe && !Me && De === 0 && Re === 0 && le.originalContent !== le.modifiedContent,
          {
            lineTokens: Pe,
            shouldUse: Oe
          } = ycT(Ce, pe, $, be && fe && Fe && !qe && !Me),
          Je = sfe(() => {
            te(!0);
          }, []),
          it = sfe(() => {
            re(!0);
          }, []),
          rt = sfe(wn => {
            r.setCardOpen({
              filePath: i,
              open: wn,
              revealHeaderIfOutsideViewport: !wn
            });
          }, [i, r]),
          Ke = sfe(() => {
            f?.(i);
          }, [i, f]),
          nt = sfe(wn => {
            wn.stopPropagation();
          }, []),
          ze = sfe((wn, fn) => {
            l(n, wn, fn);
          }, [n, l]),
          ct = sfe((wn, fn) => c(n, wn, fn), [n, c]),
          ht = sfe((wn, fn) => {
            if (!T) return;
            const xn = c(n, wn, fn);
            T.createSideChatFromSelectionMentions(xn);
          }, [n, T, c]),
          {
            onDiffLineSelectionChange: xe,
            renderDiffSelectionActions: lt,
            renderNativeDiffSelectionActions: He,
            onDiffSelectionEnd: Ne
          } = OD_({
            workspace: A,
            selectionOwnerKey: i,
            onAddToChatFromSelection: ze,
            onAskInSideChatFromSelection: !I && T?.selectionMenuSideChatAvailable ? ht : void 0,
            onCollectMentionsFromSelection: ct,
            onSelectionActivated: d,
            onSelectionCleared: h
          }),
          tt = sfe((wn, fn) => {
            r?.reportHunkShape(i, wn.length, fn.separators);
          }, [i, r]),
          ot = sfe(() => {
            if (le.precomputedDiff) return Vkt(le.precomputedDiff);
            if (!ie && _7i({
              precomputedDiff: le.precomputedDiff,
              originalContent: le.originalContent,
              modifiedContent: le.modifiedContent
            })) return;
            const {
              originalContent: wn,
              modifiedContent: fn
            } = JD_(le.originalContent, le.modifiedContent);
            return Vkt(p2e(wn, fn, {
              computeInlineChanges: !1
            }));
          }, [le.modifiedContent, le.originalContent, le.precomputedDiff, ie]),
          gt = _e.toString(),
          pt = sfe(wn => {
            j.activateFileTab({
              uriString: gt,
              ownerAgentId: P,
              selection: CD_(wn ?? ot())
            });
          }, [gt, P, ot, j]),
          mt = sfe(wn => {
            pt(void 0);
          }, [pt]),
          bt = sfe(() => {
            pt(z.contextMenuState?.lineNumber);
          }, [z.contextMenuState?.lineNumber, pt]),
          It = sfe(() => {
            u({
              kind: ce ? "renamed" : "simple",
              path: ae,
              ...(ce ? {
                oldPath: ce.fromPath,
                newPath: ce.toPath
              } : {})
            });
          }, [u, ae, ce]),
          Et = ED_(pt),
          Tt = sfe(wn => {
            const fn = z.rootRef.current;
            if (fn) return h9a({
              cardRoot: fn,
              diffScrollRoot: z.diffScrollRootRef.current,
              lineOneBased: wn.lineIndex + 1,
              side: wn.side,
              viewMode: Y,
              lineHeightPx: H.lineHeightPx,
              original: le.originalContent,
              modified: le.modifiedContent,
              precomputedDiff: le.precomputedDiff,
              contextLines: $e,
              expandableUnchanged: le.precomputedDiff ? Tkn(le.precomputedDiff) : !0,
              revealedRanges: r.getPinnedRevealsForFile(i)
            });
          }, [H.lineHeightPx, $e, le.modifiedContent, le.originalContent, le.precomputedDiff, i, r, Y]);
        PD_({
          model: r,
          rowId: i,
          isOpen: K,
          diffScrollRootRef: z.diffScrollRootRef,
          computeContentOffsetFromCardTopPx: Tt
        });
        const Gt = bD_(n.status),
          jt = w === "viewed",
          Ft = bBn(() => bXe(X3, {
            "aria-label": jt ? "Mark file as not viewed" : "Mark file as viewed",
            checked: jt,
            onCheckedChange: Ke,
            size: "lg"
          }), [Ke, jt]),
          Wt = f !== void 0 ? _cT(vcT, {
            children: [w === "changed" ? bXe(EB, {
              pill: !0,
              size: "sm",
              variant: "warn",
              children: "Recently changed"
            }) : null, bXe(Cs, {
              content: bXe(to, {
                title: jt ? "Mark file as not viewed" : "Mark as viewed"
              }),
              openDelay: 400,
              placement: "bottom",
              sameAxisOnly: !0,
              children: bXe("span", {
                onClick: nt,
                className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
                children: Ft
              })
            })]
          }) : void 0,
          nn = Me ? "skippedDueToLineLimit" : void 0,
          tn = WEc({
            additions: De,
            deletions: Re,
            status: n.status,
            isBinary: me,
            isSubmodule: !1,
            byteSize: void 0,
            predictedPlaceholderReason: nn,
            classification: Me ? "deferred:lineLimit" : "renderable",
            ignoreWhitespace: Q,
            wordWrap: X
          });
        XD_(() => {
          r.registerFacts(i, {
            isOpen: K,
            additions: De,
            deletions: Re,
            status: n.status,
            isBinary: me,
            byteSize: void 0,
            predictedPlaceholderReason: nn,
            lineHeightPx: H.lineHeightPx,
            widthBand: f8s(z.rootRef.current?.clientWidth ?? 0),
            comparisonMode: "scoped",
            viewMode: Y,
            wordWrap: X,
            contentVersion: tn
          });
        }, [De, H.lineHeightPx, Re, n.status, i, r, Y, X, me, K, nn, tn]);
        const gn = bBn(() => me ? XlT({
          isOpen: K,
          hasPreview: ye !== void 0
        }) : kD_({
          isOpen: K,
          currentHeightPx: r.getRowHeightForId(i),
          showDiff: be,
          isGeneratedPlaceholderVisible: K && !ee,
          skippedDueToLineLimit: Me,
          hasDiffContent: fe,
          isRenameWithoutChanges: qe,
          isWhitespaceOnlyChange: Ue
        }), [i, r, ee, fe, me, K, qe, Ue, ye, be, Me]);
        XD_(() => {
          r.reportPhase(i, gn);
        }, [i, r, gn]);
        const Tn = !fe && !ie && COs(n.additions, n.deletions),
          In = yD_({
            generated: {
              visible: K && !ee && !me,
              handleLoad: Je
            },
            shouldRenderText: !me && be && fe && !qe && !Ue && !Me,
            textDiff: {
              coloredLineNumbers: !0,
              contextLines: $e,
              expandableUnchanged: we,
              fontSizePx: H.fontSizePx,
              initialRevealedRanges: r?.getPinnedRevealsForFile(i),
              gutterFontSizePx: H.gutterFontSizePx,
              intersectionObserver: a,
              language: pe,
              lineTokenizer: $,
              lineHeightPx: H.lineHeightPx,
              modified: le.modifiedContent,
              onRequestExpandUnchanged: oe.onRequestExpandUnchanged,
              onLineRows: tt,
              onRevealedRangesChange: wn => {
                r?.reportPinnedReveals(i, wn);
              },
              onSelectionChange: I ? void 0 : xe,
              onSelectionEnd: I ? void 0 : Ne,
              original: le.originalContent,
              precomputedDiff: Ce,
              precomputedLineTokens: Oe ? Pe : void 0,
              renderSelectionActions: I ? void 0 : lt,
              showLineNumbers: "partial",
              showPlusMinus: !1,
              sync: !1,
              unloadedUnchangedEdges: Le,
              unloadedUnchangedFetchState: oe.fetchState,
              viewMode: Y,
              initialVirtualizedLineCount: 0,
              virtualizationGroupSize: dIc,
              wordWrap: X
            },
            largeDiff: {
              visible: !me && be && (Me || Tn),
              hint: SD_(s.matchSummary),
              handleLoad: it
            },
            renameWithoutChangesVisible: !me && be && qe,
            whitespaceOnlyVisible: !me && be && Ue,
            unavailableVisible: QlT({
              showDiff: be,
              hasDiffContent: fe,
              isRenameWithoutChanges: qe,
              withheldLargeDiff: Tn,
              isImage: me
            })
          });
        me && K && ee && ye && In.push({
          key: "image-preview",
          kind: "content",
          children: bXe("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1ficeh5 glass-z9ne9l glass-1ht9rhz",
            children: bXe(q9s, {
              alt: ae,
              imageSrc: ye,
              inlinePreview: !0,
              path: ae
            })
          })
        }), me && K && ee && !ye && Te && In.push({
          key: "image-empty",
          kind: "empty",
          children: ZlT(n.status)
        });
        const en = {
          filePath: ae,
          className: "pr-diff-card",
          open: K,
          stickyHeader: !0,
          icon: ue,
          path: ce ? {
            kind: "renamed",
            oldPath: ce.fromPath,
            newPath: ce.toPath
          } : {
            kind: "simple",
            path: n.path
          },
          additions: n.additions,
          deletions: n.deletions,
          status: Gt,
          trailing: Wt,
          rightMeta: e && e.length > 0 ? bXe(KlT, {
            owners: e,
            prUrl: _
          }) : void 0,
          afterHeader: I ? void 0 : bXe(gD_, {
            ariaLabel: "PR Diff File Actions",
            onCopyPath: It,
            onOpenChange: z.handleContextMenuOpenChange,
            onOpenFile: bt,
            open: z.contextMenuState?.anchor ?? null
          }),
          body: In
        };
        return bXe(uIc, {
          model: en,
          onCopyPath: u,
          onDiffScrollRootChange: z.handleDiffScrollRootChange,
          onNativeSelectionChange: I ? e3_ : xe,
          onOpenChange: rt,
          onOpenPath: I ? void 0 : mt,
          renderNativeSelectionActions: I ? void 0 : He,
          onRootClick: I ? void 0 : Et,
          onRootContextMenu: I ? void 0 : z.handleDiffContextMenu,
          onRootElementChange: z.handleRootElementChange,
          onTitleClick: z.titleClickHandler,
          onTitleContextMenu: I ? void 0 : z.handleTitleContextMenu
        });
      });
    }
  });
import { c as CcT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as kIc, useRef as TcT } from "./react-runtime/react/esm-index-production.js";
import { jsx as n3_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EcT(t) {
  const e = CcT(32),
    {
      snapshot: n,
      onQueryChange: i,
      onNext: r,
      onPrev: s,
      onClose: o,
      focusRequestId: a
    } = t,
    l = a === void 0 ? 0 : a,
    c = Qe(fC),
    u = Op(VJg),
    d = Op(KJg),
    h = Op(zJg),
    p = TcT(null);
  let f, g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    const z = H1(() => {
      p.current?.focus(), p.current?.select();
    }, void 0, window);
    return () => z.dispose();
  }, g = [], e[0] = f, e[1] = g) : (f = e[0], g = e[1]), kIc(f, g);
  let _, b;
  e[2] !== l ? (_ = () => {
    if (l === 0) return;
    const z = H1(() => {
      p.current?.focus(), p.current?.select();
    }, void 0, window);
    return () => z.dispose();
  }, b = [l], e[2] = l, e[3] = _, e[4] = b) : (_ = e[3], b = e[4]), kIc(_, b);
  let y;
  e[5] !== c ? (y = () => {
    c.setContext(MX.key, !0);
  }, e[5] = c, e[6] = y) : y = e[6];
  const S = y;
  let k;
  e[7] !== c ? (k = () => {
    c.deleteContext(MX.key);
  }, e[7] = c, e[8] = k) : k = e[8];
  const w = k;
  let T, I;
  e[9] !== c ? (T = () => () => {
    c.deleteContext(MX.key);
  }, I = [c], e[9] = c, e[10] = T, e[11] = I) : (T = e[10], I = e[11]), kIc(T, I);
  let A;
  e[12] !== o || e[13] !== r || e[14] !== s ? (A = z => {
    if (z.key === "Escape") {
      z.preventDefault(), o();
      return;
    }
    if (z.key === "Enter") {
      z.preventDefault(), z.shiftKey ? s() : r();
      return;
    }
    const K = vr ? z.metaKey : z.ctrlKey;
    if (K && z.key === "f") {
      z.preventDefault(), p.current?.select();
      return;
    }
    K && z.key.toLowerCase() === "g" && (z.preventDefault(), z.stopPropagation(), z.shiftKey ? s() : r());
  }, e[12] = o, e[13] = r, e[14] = s, e[15] = A) : A = e[15];
  const P = A,
    M = n.query.trim(),
    N = n.matches.length,
    O = n.currentMatchIndex + 1;
  let U = "";
  M.length > 0 && (n.isSearching ? U = "Searching\u2026" : N === 0 ? U = "0 of 0" : U = `${O} of ${N}`);
  const j = U || void 0,
    $ = N === 0;
  let H;
  e[16] !== h || e[17] !== P || e[18] !== u || e[19] !== o || e[20] !== r || e[21] !== s || e[22] !== i || e[23] !== d || e[24] !== n.query || e[25] !== j || e[26] !== $ ? (H = n3_(TWt, {
    inputRef: p,
    query: n.query,
    onQueryChange: i,
    onKeyDown: P,
    matchCountLabel: j,
    onPrevious: s,
    onNext: r,
    onClose: o,
    navigationDisabled: $,
    previousShortcut: d,
    nextShortcut: u,
    closeShortcut: h,
    placeholder: "Find in diff\u2026",
    variant: "unfilled",
    size: "lg"
  }), e[16] = h, e[17] = P, e[18] = u, e[19] = o, e[20] = r, e[21] = s, e[22] = i, e[23] = d, e[24] = n.query, e[25] = j, e[26] = $, e[27] = H) : H = e[27];
  let W;
  return e[28] !== w || e[29] !== S || e[30] !== H ? (W = n3_("div", {
    "data-component": "diff-tab-find-bar",
    onBlur: w,
    onFocus: S,
    className: "glass-2lah0s glass-9f619 glass-h8yej3 glass-193iq5w glass-so031l glass-1q0q8m5 glass-17fyfba",
    children: H
  }), e[28] = w, e[29] = S, e[30] = H, e[31] = W) : W = e[31], W;
}
var IcT = L({
  "diff-find-bar.react.js"() {
    "use strict";

    E(), Rt(), CR(), Ri(), Av(), Bm(), Uk(), Yn(), ax();
  }
});
function xcT(t) {
  const e = WSc(t),
    n = t.count - 1,
    i = n - 1;
  return n <= 0 || !e.includes(i) || e.includes(n) ? e : [...e, n];
}
var AcT = L({
  "diff-list-range-extractor.js"() {
    "use strict";

    E(), XSc();
  }
});
function i3_(t, e) {
  return t.getBoundingClientRect().top - e.getBoundingClientRect().top;
}
function RcT(t, e) {
  if (!e) return;
  const n = t.getBoundingClientRect().top,
    i = Array.from(e.children).find(c => {
      const u = c.getBoundingClientRect();
      return u.top <= n && n < u.bottom;
    });
  if (!i) return;
  const r = i.querySelectorAll(r3_);
  let s = 0,
    o = r.length;
  for (; s < o;) {
    const c = s + o >> 1;
    r[c].getBoundingClientRect().bottom <= n ? s = c + 1 : o = c;
  }
  let a = r[s];
  if (!a || a.getClientRects().length === 0) return;
  const l = r[s + 1];
  return a.getBoundingClientRect().top < n && l && l.getBoundingClientRect().top < n + t.clientHeight / 2 && (a = l), {
    row: i,
    line: a,
    offsetInRowPx: i3_(a, i),
    widthPx: t.clientWidth,
    rewrapping: !1
  };
}
var r3_,
  s3_,
  PcT = L({
    "diff-list-rewrap-anchor.js"() {
      "use strict";

      E(), qn(), Ve(), r3_ = ".ui-default-diff__line", s3_ = class extends at {
        constructor(t, e) {
          super(), this._viewport = t, this._getRows = e, this._register(si(t, "scroll", () => this._onScroll(), {
            passive: !0
          }));
          const n = () => this._repick();
          this._register(si(t, "pointerdown", n, {
            capture: !0,
            passive: !0
          })), this._register(si(t, "keydown", n, {
            capture: !0
          }));
        }
        noteCompensatingScroll() {
          this._compensatedScrollTop = this._viewport.scrollTop;
        }
        takeRewrapShiftPx(t) {
          const e = this._anchor;
          if (!e || e.row !== t) return 0;
          if (!t.contains(e.line) || e.line.getClientRects().length === 0) return this._anchor = void 0, 0;
          e.rewrapping ||= this._viewport.clientWidth !== e.widthPx;
          const n = i3_(e.line, t),
            i = n - e.offsetInRowPx;
          return e.offsetInRowPx = n, e.rewrapping ? i : 0;
        }
        _onScroll() {
          const t = this._compensatedScrollTop !== void 0 && Math.abs(this._viewport.scrollTop - this._compensatedScrollTop) < 1;
          this._compensatedScrollTop = void 0, t || this._repick();
        }
        _repick() {
          this._anchor = RcT(this._viewport, this._getRows());
        }
      };
    }
  });
import { c as McT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as DcT, useRef as wIc } from "./react-runtime/react/esm-index-production.js";
function NcT(t) {
  let e = EIc.get(t);
  if (!e) {
    const n = t.defaultView?.CSSStyleSheet;
    if (!n) return;
    e = new n(), e.replaceSync(l3_), EIc.set(t, e);
  }
  t.adoptedStyleSheets.includes(e) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, e]);
}
function LcT() {
  return typeof CSS < "u" && CSS.highlights !== void 0;
}
function OcT(t) {
  return t.nodeType === Node.TEXT_NODE;
}
function CIc(t, e, n) {
  if (n <= 0) return;
  const i = e + n,
    r = [],
    s = document.createTreeWalker(t, NodeFilter.SHOW_TEXT, null);
  for (;;) {
    const h = s.nextNode();
    if (!h) break;
    OcT(h) && r.push(h);
  }
  let o = 0,
    a,
    l = 0,
    c,
    u = 0;
  for (const h of r) {
    const p = h.length,
      f = o,
      g = o + p;
    if (a === void 0 && g > e && (a = h, l = Math.max(0, e - f)), g >= i) {
      c = h, u = Math.min(p, i - f);
      break;
    }
    o = g;
  }
  if (!a || !c) return;
  const d = document.createRange();
  return d.setStart(a, l), d.setEnd(c, u), d;
}
function TIc(t) {
  return t.querySelector(".ui-default-diff__line-content") ?? t;
}
function o3_(t, e) {
  const n = e.lineIndex + 1;
  for (const r of t.querySelectorAll(".ui-default-diff__line")) if (_Bn(r, e.side) === n) return CIc(TIc(r), e.startCol, e.length);
  const i = t.querySelectorAll(".ui-default-diff__split-pane");
  if (i.length > 0) {
    const r = e.side === "original" ? i[0] : i[i.length - 1];
    for (const s of r?.querySelectorAll(".ui-default-diff__split-cell") ?? []) if (_Bn(s, e.side) === n) return CIc(TIc(s), e.startCol, e.length);
    return;
  }
  for (const r of t.querySelectorAll(".ui-default-diff__split-row")) {
    const s = r.querySelectorAll(".ui-default-diff__split-cell"),
      o = e.side === "original" ? s[0] : s[s.length - 1];
    if (!(!o || _Bn(o, e.side) !== n)) return CIc(TIc(o), e.startCol, e.length);
  }
}
function a3_(t, e) {
  const n = `[data-file-path="${CSS.escape(e)}"]`;
  return t.matches(n) ? t : t.querySelector(n);
}
function FcT(t, e) {
  const n = [];
  for (const i of e) {
    const r = a3_(t, i.filePath);
    if (!r) continue;
    const s = o3_(r, i);
    s && n.push(s);
  }
  return n;
}
function BcT(t, e) {
  return t.startContainer === e.startContainer && t.startOffset === e.startOffset && t.endContainer === e.endContainer && t.endOffset === e.endOffset;
}
function UcT(t) {
  const e = McT(7),
    {
      containerRef: n,
      searchQuery: i,
      matches: r,
      currentMatchIndex: s,
      isOpen: o
    } = t,
    a = wIc(null),
    l = wIc(null),
    c = wIc(null);
  let u, d;
  e[0] !== n || e[1] !== s || e[2] !== o || e[3] !== r || e[4] !== i ? (u = () => {
    if (!LcT()) return;
    const h = i.toLowerCase().trim();
    if (!o || !h || r.length === 0) {
      CSS.highlights.delete(yBn), CSS.highlights.delete(SBn), l.current = null, c.current = null;
      return;
    }
    const p = n.current;
    if (!p) return;
    NcT(p.ownerDocument);
    const f = s >= 0 && s < r.length ? r[s] : void 0,
      g = () => {
        CSS.highlights.delete(yBn), CSS.highlights.delete(SBn);
        const S = FcT(p, r);
        if (S.length === 0) return;
        let k;
        if (f) {
          const I = a3_(p, f.filePath);
          I && (k = o3_(I, f));
        }
        const w = k,
          T = w ? S.filter(I => !BcT(I, w)) : S;
        if (T.length > 0) {
          const I = new Highlight(...T);
          I.priority = 1, CSS.highlights.set(yBn, I), l.current = I;
        }
        if (k) {
          const I = new Highlight(k);
          I.priority = 2, CSS.highlights.set(SBn, I), c.current = I;
        }
      };
    g();
    const _ = new ei(),
      b = () => {
        _.value === void 0 && (_.value = H1(() => {
          _.clear(), g();
        }));
      },
      y = new MutationObserver(() => {
        b();
      });
    return y.observe(p, {
      childList: !0,
      subtree: !0
    }), a.current = y, () => {
      y.disconnect(), _.dispose(), a.current = null, CSS.highlights.delete(yBn), CSS.highlights.delete(SBn), l.current = null, c.current = null;
    };
  }, d = [n, s, o, r, i], e[0] = n, e[1] = s, e[2] = o, e[3] = r, e[4] = i, e[5] = u, e[6] = d) : (u = e[5], d = e[6]), DcT(u, d);
}
var yBn,
  SBn,
  l3_,
  EIc,
  jcT = L({
    "use-diff-card-search-highlight.react.js"() {
      "use strict";

      E(), CR(), Ve(), F$i(), yBn = "diff-search-all", SBn = "diff-search-current", l3_ = `
:root::highlight(${yBn}) {
  background-color: var(--cursor-bg-search-match);
}
:root::highlight(${SBn}) {
  background-color: var(--cursor-bg-search-match-current);
}
`, EIc = new WeakMap();
    }
  });
import { c as IIc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as c3_, useCallback as u3_, useEffect as d3_, useEffectEvent as I8s, useLayoutEffect as h3_, useMemo as $cT, useRef as B$i, useState as p3_, useSyncExternalStore as x8s } from "./react-runtime/react/esm-index-production.js";
import { jsx as Znn, Fragment as HcT, jsxs as WcT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m3_(t, e) {
  return t.end <= (e ?? 0);
}
function xIc(t, e) {
  const n = IIc(4);
  let i;
  n[0] !== t ? (i = () => {
    const l = al().getSelection();
    if (!l) return;
    const c = l.rangeCount > 0 ? l.getRangeAt(0).startContainer : void 0,
      u = t.getDiffCardSelectionTarget(c);
    u && Nki.scopeToElement(l, u.cardRoot, u.diffContentElement);
  }, n[0] = t, n[1] = i) : i = n[1];
  const r = i,
    s = e ?? !1;
  let o;
  n[2] !== s ? (o = {
    enabled: s
  }, n[2] = s, n[3] = o) : o = n[3], du("diffCardSelectAllRequested", r, o);
}
function AIc(t) {
  const e = IIc(19),
    {
      commandBridgeEnabled: n,
      focusRequestId: i,
      highlightContainerRef: r,
      model: s,
      onFindRequested: o
    } = t,
    a = n === void 0 ? !1 : n,
    l = i === void 0 ? 0 : i,
    [c, u] = p3_(0);
  let d, h;
  e[0] !== s ? (d = S => {
    const k = s.onDidChangeFind(S);
    return () => k.dispose();
  }, h = () => s.getFindSnapshot(), e[0] = s, e[1] = d, e[2] = h) : (d = e[1], h = e[2]);
  const p = x8s(d, h);
  let f;
  e[3] !== p.currentMatchIndex || e[4] !== p.isOpen || e[5] !== p.matches || e[6] !== p.query || e[7] !== r ? (f = {
    containerRef: r,
    searchQuery: p.query,
    matches: p.matches,
    currentMatchIndex: p.currentMatchIndex,
    isOpen: p.isOpen
  }, e[3] = p.currentMatchIndex, e[4] = p.isOpen, e[5] = p.matches, e[6] = p.query, e[7] = r, e[8] = f) : f = e[8], UcT(f);
  let g;
  e[9] !== s || e[10] !== o ? (g = () => {
    o?.(), s.getFindSnapshot().isOpen ? u(GcT) : s.openFind();
  }, e[9] = s, e[10] = o, e[11] = g) : g = e[11];
  const _ = g;
  let b;
  e[12] !== a ? (b = {
    enabled: a
  }, e[12] = a, e[13] = b) : b = e[13], du("diffFindRequested", _, b);
  let y;
  return e[14] !== p || e[15] !== l || e[16] !== c || e[17] !== s ? (y = p.isOpen ? Znn(EcT, {
    focusRequestId: l + c,
    onClose: s.closeFind.bind(s),
    onNext: s.nextFindMatch.bind(s),
    onPrev: s.previousFindMatch.bind(s),
    onQueryChange: s.setFindQuery.bind(s),
    snapshot: p
  }) : null, e[14] = p, e[15] = l, e[16] = c, e[17] = s, e[18] = y) : y = e[18], y;
}
function GcT(t) {
  return t + 1;
}
var f3_,
  g3_,
  v3_,
  RIc,
  _3_ = L({
    "diff-list-view.react.js"() {
      "use strict";

      E(), Rt(), XSc(), qn(), k1(), fBn(), Dht(), IcT(), AcT(), PcT(), jcT(), f3_ = 6, g3_ = (t, e) => GSc(t, n => {
        n.width > 0 && n.height > 0 && e(n);
      }), v3_ = c3_(function (e) {
        const n = IIc(13),
          {
            children: i,
            className: r,
            measureRef: s,
            model: o,
            row: a,
            topPx: l,
            virtualIndex: c
          } = e;
        let u, d;
        n[0] !== o || n[1] !== a ? (u = b => {
          const y = o.onDidChange(b),
            S = o.onDidChangeRowHeight(k => {
              k.filePath === a.id && b();
            });
          return () => {
            y.dispose(), S.dispose();
          };
        }, d = () => o.getRowHeightRecord(a), n[0] = o, n[1] = a, n[2] = u, n[3] = d) : (u = n[2], d = n[3]);
        const h = x8s(u, d),
          p = `${l}px`,
          f = h.source === "hold" ? `${h.valuePx}px` : void 0;
        let g;
        n[4] !== p || n[5] !== f ? (g = {
          position: "absolute",
          top: p,
          left: 0,
          width: "100%",
          minHeight: f
        }, n[4] = p, n[5] = f, n[6] = g) : g = n[6];
        let _;
        return n[7] !== i || n[8] !== r || n[9] !== s || n[10] !== g || n[11] !== c ? (_ = Znn("div", {
          className: r,
          "data-index": c,
          ref: s,
          style: g,
          children: i
        }), n[7] = i, n[8] = r, n[9] = s, n[10] = g, n[11] = c, n[12] = _) : _ = n[12], _;
      }), RIc = c3_(function ({
        model: e,
        className: n,
        dataComponent: i,
        findCommandBridgeEnabled: r,
        findFocusRequestId: s,
        onFindRequested: o,
        viewportClassName: a,
        itemsClassName: l,
        rowClassName: c,
        style: u,
        rootStyle: d,
        viewportStyle: h,
        contentStyle: p,
        scrollPadding: f = 0,
        onMouseMove: g,
        onScrollAreaRef: _,
        getRowMinHeight: b,
        renderRow: y
      }) {
        const S = x8s(Y => {
          const Q = e.onDidChange(Y);
          return () => Q.dispose();
        }, () => e.rows);
        x8s(Y => {
          const Q = e.onDidChangeFind(Y);
          return () => Q.dispose();
        }, () => e.getFindSnapshot()), xIc(e, r);
        const k = B$i(null),
          [w, T] = p3_(null),
          I = B$i(null),
          A = B$i(new Map()),
          P = B$i(void 0),
          M = B$i(void 0);
        h3_(() => {
          if (!w) return;
          const Y = new s3_(w, () => I.current);
          return P.current = Y, () => {
            Y.dispose(), P.current = void 0;
          };
        }, [w]);
        const N = u3_(Y => {
            if (!(Y.isScrolling || A.current.size === 0)) for (const [Q, X] of A.current) {
              A.current.delete(Q);
              const ee = S[Q];
              if (!ee || ee.id !== X.rowId) continue;
              const te = e.recordMeasurement(ee, X.rawHeightPx, X.widthBand);
              Y.resizeItem(Q, te.heightPx);
            }
          }, [e, S]),
          O = kb_({
            count: S.length,
            estimateSize: Y => {
              const Q = S[Y];
              return Q ? e.getRowHeight(Q) : mBn;
            },
            getItemKey: Y => S[Y]?.key ?? Y,
            getScrollElement: () => k.current,
            scrollToFn: (Y, Q, X) => {
              VSc(Y, Q, X), Q.adjustments !== void 0 && P.current?.noteCompensatingScroll();
            },
            observeElementRect: g3_,
            onChange: Y => {
              N(Y);
            },
            measureElement: (Y, Q, X) => {
              if (!(Y instanceof HTMLElement)) return mBn;
              const ee = Number(Y.dataset.index),
                te = S[ee];
              if (!te) return mBn;
              const ie = Q?.contentRect.height ?? Y.getBoundingClientRect().height,
                re = f8s(k.current?.clientWidth ?? Y.getBoundingClientRect().width),
                se = X.measurementsCache[ee];
              if (X.isScrolling && se && m3_(se, X.scrollOffset) && ie < se.size) return A.current.set(ee, {
                rowId: te.id,
                rawHeightPx: ie,
                widthBand: re
              }), se.size;
              A.current.delete(ee);
              const oe = e.recordMeasurement(te, ie, re).heightPx;
              e.preExtendRowForGrowth(te.id, oe);
              const le = P.current?.takeRewrapShiftPx(Y) ?? 0;
              return le !== 0 && se && (M.current = ee, X.resizeItem(ee, se.size + le), M.current = void 0), oe;
            },
            overscan: f3_,
            rangeExtractor: xcT
          });
        O.shouldAdjustScrollPositionOnItemSizeChange = (Y, Q, X) => Y.index === M.current || m3_(Y, X.scrollOffset);
        const U = I8s((Y, Q) => {
            O.scrollToIndex(Y, {
              align: Q?.align ?? "start"
            });
          }),
          j = I8s((Y, Q) => {
            const X = I.current;
            if (!X) return;
            const ee = O.getTotalSize(),
              te = O.measurementsCache[Y];
            if (!te) return;
            const ie = Q - te.size;
            ie <= 0 || te.start >= (O.scrollOffset ?? 0) || (X.style.height = `${ee + ie}px`);
          }),
          $ = I8s(() => {
            O.invalidateMeasurements();
          }),
          H = I8s((Y, Q) => {
            O.resizeItem(Y, Q);
          }),
          W = $cT(() => {
            const Y = new Map();
            return S.forEach((Q, X) => {
              Y.set(Q.id, X);
            }), Y;
          }, [S]);
        h3_(() => {
          const Y = e.bindScrollPort({
            scrollToIndex: (Q, X) => {
              U(Q, X);
            },
            preExtendForGrowth: (Q, X) => {
              j(Q, X);
            }
          });
          return () => Y.dispose();
        }, [e]), d3_(() => {
          const Y = e.onDidChange(() => {
            $();
          });
          return () => Y.dispose();
        }, [e]), d3_(() => {
          const Y = e.onDidChangeRowHeight(Q => {
            const X = W.get(Q.filePath);
            X !== void 0 && (e.preExtendRowForGrowth(Q.filePath, Q.heightPx), H(X, Q.heightPx));
          });
          return () => Y.dispose();
        }, [e, W]);
        const z = u3_(Y => {
            k.current = Y?.viewportElement ?? null, e.onViewportChanged(Y?.viewportElement ?? void 0), T(Y?.viewportElement ?? null), _?.(Y);
          }, [e, _]),
          K = O.getVirtualItems(),
          G = O.getTotalSize();
        return WcT(HcT, {
          children: [Znn(AIc, {
            commandBridgeEnabled: r,
            focusRequestId: s,
            highlightContainerRef: k,
            model: e,
            onFindRequested: o
          }), Znn(Uf, {
            className: n,
            contentStyle: p,
            "data-component": i,
            onMouseMove: g,
            ref: z,
            rootStyle: d,
            scrollPadding: f,
            style: u,
            viewportClassName: a,
            viewportStyle: h,
            children: Znn("div", {
              className: l,
              ref: I,
              style: {
                height: `${G}px`,
                boxSizing: "content-box",
                position: "relative",
                width: "100%"
              },
              children: K.map(Y => {
                const Q = S[Y.index];
                if (!Q) return null;
                const X = b?.(Q, Y.index);
                return Znn(v3_, {
                  className: c,
                  measureRef: O.measureElement,
                  model: e,
                  row: Q,
                  topPx: Y.start,
                  virtualIndex: Y.index,
                  children: Znn("div", {
                    style: X !== void 0 ? {
                      minHeight: X
                    } : void 0,
                    children: y(Q, Y.index, e.getSearchStateForRow(Q.id))
                  })
                }, Q.key);
              })
            })
          })]
        });
      });
    }
  });
import { c as qcT } from "./react-runtime/react/esm-compiler-runtime-production.js";