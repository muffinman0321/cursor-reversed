function s1_({
  controllerKey: t,
  onSelectFile: e,
  onOpenFile: n,
  currentFilePath: i,
  ref: r,
  stylexStyles: s,
  acceptPaste: o = !1,
  browseOnly: a = !1
}) {
  const {
      workspace: l,
      resolvedAgentReference: c
    } = _f(),
    u = c.header.id,
    {
      activeWorkspace: d,
      activeWorkspaceContextService: h,
      isFallbackWorkspaceLoading: p
    } = U9s({
      editorPanelAgentId: u,
      agentWorkspace: l
    }),
    f = Np(d, oXe),
    g = Np(d, a_),
    _ = Qe(iu),
    b = Qe(Sb),
    y = Qe(Jp),
    S = Np(d, mPt),
    k = Xy_(h, S),
    w = bMt(() => YVC(k, i), [k, i]),
    T = bMt(() => XVC(S, w.workspaceRootUri ?? w.folders[0]?.uri), [S, w.folders, w.workspaceRootUri]),
    I = cNs(g),
    {
      isWorkspaceConnecting: A,
      isWorkspaceDisconnected: P
    } = OBi(l, c),
    [M, N] = sBs(null),
    [O, U] = sBs(null),
    j = rBs(void 0),
    $ = bMt(() => f?.getController(t), [f, t]),
    [H, W] = sBs();
  iBs(() => {
    if (!f) return;
    const ot = mt => {
        const bt = UVC({
          ownerAgentId: mt.ownerAgentId,
          editorPanelAgentId: u,
          uri: mt.uri,
          computeWorkspaceTreePath: It => f.computeWorkspaceTreePath(It)
        });
        bt !== void 0 && W({
          treePath: bt,
          requestId: mt.requestId
        });
      },
      gt = f.getRevealRequest();
    gt && ot(gt);
    const pt = f.onDidRequestReveal(ot);
    return () => pt.dispose();
  }, [f, u]);
  const z = H !== void 0 ? jVC(H.treePath) : void 0,
    K = H?.requestId,
    G = w.expandedPath,
    [Y, Q] = sBs(G);
  Y !== G && (Q(G), W(void 0));
  const X = rBs(G);
  iBs(() => {
    X.current !== G && (X.current = G, f?.clearRevealRequest());
  }, [G, f]), iBs(() => {
    if (!$ || z === void 0) return;
    let ot = !1;
    return (async () => (await $.preloadPath(z), !ot && $.selection.select(z)))(), () => {
      ot = !0;
    };
  }, [$, K, z]);
  const ee = vK(ot => $ ? $.subscribe(ot) : () => {}, [$]);
  mKC(ee, () => $?.version ?? 0, () => $?.version ?? 0);
  const te = !$ || $.roots === void 0 || $.roots.length === 0,
    ie = g !== void 0 && w.folders.length > 0 && w.folders.every(ot => g.hasProvider(ot.uri)),
    re = e1_({
      hasController: $ !== void 0,
      isFallbackWorkspaceLoading: p,
      isFileProviderReady: ie,
      isTreeEmpty: te,
      isWorkspaceConnecting: A,
      isWorkspaceDisconnected: P,
      workspaceFolderCount: w.folderCount
    });
  iBs(() => {
    A || !te || !ie || !f || f.refreshAll();
  }, [f, I, ie, te, A]);
  const se = vK((ot, gt) => !gt || !w.multiRootWorkspaceRootPaths.has(ot), [w.multiRootWorkspaceRootPaths]),
    oe = rBs([]),
    le = vK(ot => {
      oe.current = ot;
    }, []),
    {
      handleMoveItem: ce,
      handleExternalDrop: ae,
      setRootDropElement: de,
      showRootDropTarget: ue,
      acceptExternalDrops: pe,
      canDropIntoWorkspaceRoot: me
    } = nKC({
      activeFileTreeService: f,
      activeWorkspace: d,
      agentWorkspace: l,
      workspaceLayout: w,
      controller: $,
      glassActiveAgentService: y,
      editorPanelAgentId: u,
      selectedPathsRef: oe,
      canDragFileTreeItem: se
    }),
    fe = vK((ot, gt) => {
      const pt = oe.current;
      if (!f || pt.length <= 1 || !pt.includes(ot)) return [gt];
      const mt = [];
      for (const bt of pt) {
        const It = f.resolveUriFromPath(bt);
        It && mt.push(It);
      }
      return mt.length > 0 ? mt : [gt];
    }, [f]),
    be = vK((ot, gt) => {
      if (!f) return;
      const pt = f.resolveUriFromPath(ot);
      pt && e(pt, gt);
    }, [f, e]),
    ge = vK((ot, gt) => {
      if (!f) return;
      const pt = f.resolveUriFromPath(ot);
      pt && n(pt, gt);
    }, [f, n]),
    _e = bMt(() => {
      if (!O || !d) return;
      if (O.kind === "workspaceChrome") {
        const gt = w.defaultCreateDirectoryUri;
        return gt ? {
          uri: gt,
          uris: [gt],
          isDirectory: !0,
          activeWorkspace: d,
          editorPanelWorkspace: l
        } : void 0;
      }
      if (!f) return;
      const ot = f.resolveUriFromPath(O.path);
      if (ot) return {
        uri: ot,
        isDirectory: O.isDirectory,
        uris: fe(O.path, ot),
        activeWorkspace: d,
        editorPanelWorkspace: l
      };
    }, [O, f, d, l, w.defaultCreateDirectoryUri, fe]),
    Ee = bMt(() => {
      if (!_e || !O) return [];
      const gt = O.kind === "workspaceChrome" || O.kind === "item" && O.menuVariant === "createOnly" ? Skc(_e) : kkc(_e);
      return wkc(gt);
    }, [_e, O]),
    ye = bMt(() => {
      if (!d) return;
      const ot = w.defaultCreateDirectoryUri;
      if (ot) return {
        uri: ot,
        uris: [ot],
        isDirectory: !0,
        activeWorkspace: d,
        editorPanelWorkspace: l
      };
    }, [d, l, w.defaultCreateDirectoryUri]),
    Te = bMt(() => {
      if (!ye) return;
      const ot = Skc(ye),
        gt = new Map();
      for (const pt of ot) pt.kind === "handler" && gt.set(pt.id, pt);
      return gt;
    }, [ye]),
    Ce = Te?.get("createFile"),
    De = Te?.get("createFolder"),
    Re = !ye || !Ce || cXe(Ce, ye),
    Me = !ye || !De || cXe(De, ye),
    Fe = vK(async () => {
      const ot = ye;
      if (!ot) return;
      const gt = gKC($, f);
      if (!gt || !g) return ot;
      try {
        if (!(await g.stat(gt)).isDirectory) return ot;
      } catch {
        return ot;
      }
      return {
        ...ot,
        uri: gt,
        uris: [gt],
        isDirectory: !0
      };
    }, [g, f, $, ye]),
    we = vK(async () => {
      const ot = ye;
      if (!ot) return;
      const gt = r1_($, f);
      let pt = Xe_(gt);
      if (!pt && gt.length === 0 && (pt = w.currentFileDirectoryUri), !pt) return ot;
      if (gt.length === 1 && g) try {
        pt = _8i({
          uri: gt[0].uri,
          isDirectory: (await g.stat(gt[0].uri)).isDirectory
        });
      } catch {}
      return {
        ...ot,
        uri: pt,
        uris: [pt],
        isDirectory: !0
      };
    }, [g, f, $, ye, w.currentFileDirectoryUri]),
    $e = rBs(null),
    Le = vK(ot => {
      $e.current = ot, de(ot);
    }, [de]),
    qe = vK(ot => {
      const gt = ot.target;
      gt instanceof Element && MIr({
        element: gt,
        includeContentEditable: !0
      }) || ot.currentTarget.focus();
    }, []);
  oKC({
    treeSurfaceRef: $e,
    surfaceReady: o && !a && $ !== void 0 && w.folderCount > 0,
    acceptExternalDrops: pe,
    clipboardService: b,
    glassActiveAgentService: y,
    editorPanelAgentId: u,
    resolvePasteContext: we
  });
  const Ue = vK(ot => {
      !ot || ot.kind !== "handler" || (async () => {
        const gt = await Fe();
        !gt || cXe(ot, gt) || (await mnn(ot, gt, _, y, u));
      })();
    }, [_, u, y, Fe]),
    Pe = vK(() => {
      Re || Ue(Ce);
    }, [Ce, Re, Ue]),
    Oe = vK(() => {
      Me || Ue(De);
    }, [De, Me, Ue]),
    Je = vK(() => {
      f?.refreshAll();
    }, [f]),
    it = dKC({
      activeFileTreeService: f,
      activeWorkspace: d,
      agentWorkspace: l,
      commandService: _,
      glassActiveAgentService: y,
      editorPanelAgentId: u
    }),
    rt = bMt(() => ({
      createFile: Ce ? {
        disabled: Re,
        run: Pe
      } : void 0,
      createFolder: De ? {
        disabled: Me,
        run: Oe
      } : void 0,
      refresh: {
        disabled: !$,
        run: Je
      }
    }), [Re, Ce, Me, De, $, Pe, Oe, Je]),
    Ke = vK((ot, gt, pt, mt) => {
      if (!f || !d) return;
      const bt = f.resolveUriFromPath(gt);
      if (!bt) return;
      ot.preventDefault(), ot.stopPropagation(), j.current = {
        uri: bt,
        isDirectory: pt,
        uris: fe(gt, bt),
        activeWorkspace: d,
        editorPanelWorkspace: l
      };
      const It = mt?.variant ?? "full";
      U({
        kind: "item",
        path: gt,
        isDirectory: pt,
        menuVariant: It
      }), N({
        x: ot.clientX,
        y: ot.clientY
      });
    }, [f, d, l, fe]),
    nt = vK((ot, gt) => {
      if (a || !d) return !1;
      const pt = w.defaultCreateDirectoryUri;
      return pt ? (j.current = {
        uri: pt,
        uris: [pt],
        isDirectory: !0,
        activeWorkspace: d,
        editorPanelWorkspace: l
      }, U({
        kind: "workspaceChrome"
      }), N({
        x: ot,
        y: gt
      }), !0) : !1;
    }, [d, l, a, w.defaultCreateDirectoryUri]),
    ze = vK(ot => {
      const gt = ot.target;
      gt instanceof HTMLElement && (h$r(gt) || nt(ot.clientX, ot.clientY) && (ot.preventDefault(), ot.stopPropagation()));
    }, [nt]),
    ct = vK(ot => {
      ot || (N(null), U(null));
    }, []),
    ht = vK(ot => {
      if (ot.kind === "separator") return;
      const gt = j.current ?? _e;
      gt && (cXe(ot, gt) || (j.current = void 0, N(null), U(null), mnn(ot, gt, _, y, u)));
    }, [_e, _, y, u]),
    xe = z ?? w.expandedPath,
    lt = w.folderCount > 0,
    He = M && O?.kind === "item" ? O.path : void 0,
    Ne = j.current ?? _e,
    tt = vK(() => $ ? xe !== void 0 && $.focusPath(xe) ? !0 : $.focusFirstVisible() : !1, [$, xe]);
  return pKC(r, () => ({
    focusTree: tt,
    openWorkspaceChromeCreateMenu: nt
  }), [tt, nt]), lt ? $ ? oBs(fKC, {
    children: [oBs("div", {
      ref: Le,
      tabIndex: -1,
      "aria-label": "Files",
      "data-component": "file-tab-tree-panel-surface",
      "data-root-drop-target": ue || void 0,
      onContextMenu: a ? void 0 : ze,
      onPointerDown: qe,
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-dt5ytf",
      children: [w.title ? oBs("div", {
        "data-component": "file-tab-tree-panel-workspace-header",
        ...{
          0: {
            className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-1ghz6dp glass-13ly8rp glass-1yxiud8 glass-cnij5n glass-yab65l glass-euugli glass-1gg0w6d glass-c0mluo"
          },
          1: {
            className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-1ghz6dp glass-13ly8rp glass-1yxiud8 glass-cnij5n glass-yab65l glass-euugli glass-1gg0w6d glass-c0mluo glass-162gavy glass-1qgsegg glass-aatb59 glass-718nlf glass-1g40iwv"
          }
        }[!!ue << 0],
        children: [T7e("span", {
          title: w.title,
          className: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1e7ydrk",
          children: T7e(Jt, {
            as: "p",
            color: "tertiary",
            size: "sm",
            truncate: !0,
            children: w.title
          })
        }), Ce || De || $ ? oBs("div", {
          "data-file-tab-workspace-header-actions": "",
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-16gtfvg glass-1o2v627 glass-16zfs4m glass-19991ni glass-1g2r6go glass-wji4o3",
          children: [T7e(pji, {
            icon: "arrows-cw",
            label: D("glassFileTreeRefreshExplorerLabel", "Refresh Explorer"),
            disabled: rt.refresh.disabled,
            onClick: rt.refresh.run
          }), Ce && !a ? T7e(pji, {
            icon: "file-plus",
            label: D("glassFileTreeCreateFileLabel", "New File"),
            disabled: rt.createFile?.disabled,
            onClick: rt.createFile?.run
          }) : null, De && !a ? T7e(pji, {
            icon: "folder-plus",
            label: D("glassFileTreeCreateFolderLabel", "New Folder"),
            disabled: rt.createFolder?.disabled,
            onClick: rt.createFolder?.run
          }) : null]
        }) : null]
      }) : null, re.status === "loading" ? T7e(tBs, {}) : T7e(XHr, {
        acceptExternalDrops: pe && !a,
        activeFilePath: xe,
        altClickTogglesDirectorySiblings: !0,
        canDragItem: se,
        canDropToRoot: me && !a,
        contextMenuTargetPath: He,
        ariaLabel: "Files",
        controller: $,
        draggable: !a,
        expandedPath: xe,
        focusActiveFileOnReveal: !1,
        folderIconVariant: "folder",
        renderTrailingAction: a ? void 0 : it,
        revealRequestId: K,
        onFileClick: be,
        onFileDoubleClick: ge,
        onItemContextMenu: a ? void 0 : Ke,
        onExternalDrop: a ? void 0 : ae,
        onMoveItem: a ? void 0 : ce,
        onSelectionChange: le,
        pathSeparator: T,
        rowHeightPx: m3e.rowHeightPx,
        animateFolderToggles: m3e.animateFolderToggles,
        selectable: !0,
        stylexStyles: s ?? o1_,
        tone: "muted"
      })]
    }), T7e(Lkc, {
      context: Ne,
      onOpenChange: ct,
      onSelectEntry: ht,
      open: M,
      sections: Ee
    })]
  }) : T7e(tBs, {}) : re.status === "loading" ? T7e(tBs, {}) : T7e("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-17ak5pl glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj glass-h8yej3",
    children: "No workspace folder open"
  });
}
var _9n,
  o1_,
  a1_ = L({
    "file-tree-panel.react.js"() {
      "use strict";

      E(), Rt(), qn(), Lt(), vv(), gv(), fnn(), uNs(), FBi(), Yn(), S1(), Dp(), ytn(), uXe(), fPt(), unn(), $VC(), Xg(), zy_(), Ky_(), Okc(), Jy_(), j9s(), t1_(), iKC(), aKC(), hKC(), _9n = {
        fileTreeRoot: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          $$css: !0
        },
        fileTreeSpacer: {
          kLKAdn: "glass-f6zju3",
          kpe85a: "glass-g31tg3",
          kGO01o: "glass-cnij5n",
          kE3dHu: "glass-43mhey",
          $$css: !0
        },
        fileTreeSticky: {
          kbCHJM: "glass-6qt6f",
          kCIrl2: "glass-7zl9wm",
          $$css: !0
        },
        fileTreeEmpty: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        },
        fileTreeLoading: {
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        }
      }, o1_ = {
        root: _9n.fileTreeRoot,
        spacerContainer: _9n.fileTreeSpacer,
        stickyContainer: _9n.fileTreeSticky,
        empty: _9n.fileTreeEmpty,
        loading: _9n.fileTreeLoading
      };
    }
  });
import { c as l1_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vKC, useLayoutEffect as _KC, useRef as gji, useState as bKC } from "./react-runtime/react/esm-index-production.js";
import { jsx as yC, jsxs as vht, Fragment as yKC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SKC(t, e) {
  const n = hJt(t);
  if (!n) return;
  const i = {
    uri: n,
    uris: [n],
    isDirectory: !1,
    activeWorkspace: e,
    editorPanelWorkspace: e
  };
  return ay_(i) ? i : void 0;
}
function kKC(t, e) {
  const n = l1_(18),
    i = gji(null),
    r = gji(null);
  let s;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (s = () => {
    i.current !== null && (window.clearTimeout(i.current), i.current = null), r.current !== null && (window.clearTimeout(r.current), r.current = null);
  }, n[0] = s) : s = n[0];
  const o = s;
  let a, l;
  n[1] === Symbol.for("react.memo_cache_sentinel") ? (a = () => () => {
    o();
  }, l = [o], n[1] = a, n[2] = l) : (a = n[1], l = n[2]), vKC(a, l);
  let c;
  n[3] !== t ? (c = k => {
    o(), t(k);
  }, n[3] = t, n[4] = c) : c = n[4];
  const u = c;
  let d;
  n[5] !== e || n[6] !== t ? (d = () => {
    e || (o(), i.current = window.setTimeout(() => {
      t(!0);
    }, u1_));
  }, n[5] = e, n[6] = t, n[7] = d) : d = n[7];
  const h = d;
  let p;
  n[8] !== t ? (p = () => {
    o(), r.current = window.setTimeout(() => {
      t(!1);
    }, Hkc);
  }, n[8] = t, n[9] = p) : p = n[9];
  const f = p;
  let g;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    o();
  }, n[10] = g) : g = n[10];
  const _ = g;
  let b;
  n[11] !== t ? (b = () => {
    o(), r.current = window.setTimeout(() => {
      t(!1);
    }, Hkc);
  }, n[11] = t, n[12] = b) : b = n[12];
  const y = b;
  let S;
  return n[13] !== u || n[14] !== y || n[15] !== h || n[16] !== f ? (S = {
    onOpenChange: u,
    onTriggerPointerEnter: h,
    onTriggerPointerLeave: f,
    onPopupPointerEnter: _,
    onPopupPointerLeave: y
  }, n[13] = u, n[14] = y, n[15] = h, n[16] = f, n[17] = S) : S = n[17], S;
}
function wKC({
  browseOnly: t,
  editorType: e
}) {
  const n = !t;
  return {
    showAutoSave: n,
    showEditingPreferences: n && e === "code",
    showFormatOnSave: n,
    showGitBlame: n && e === "code"
  };
}
function CKC(t) {
  const e = l1_(194),
    {
      browseOnly: n,
      canNavigateBack: i,
      canNavigateForward: r,
      disabled: s,
      displayPath: o,
      workspaceName: a,
      editorHandle: l,
      editorType: c,
      clipboardService: u,
      currentFilePath: d,
      isFileTreeMenuOpen: h,
      isSidebarExpanded: p,
      sidebarMode: f,
      onSidebarIconClick: g,
      glassPeakyFileTreesEnabled: _,
      menuFileTreeRef: b,
      sidebarFileTreeRef: y,
      onFileTreeMenuOpenChange: S,
      handleNavigateBack: k,
      handleNavigateForward: w,
      onSelectFile: T,
      onOpenFile: I,
      onToggleEditorType: A,
      showDiffViewToggle: P,
      remoteFileUrl: M,
      scmService: N,
      shouldOfferCursorOriginLink: O,
      fileTreeControllerKey: U,
      showLspToggle: j,
      isWorkspaceLspEnabled: $,
      isWorkspaceLspBusy: H,
      onToggleLsp: W,
      showMarkdownModeSwitcher: z,
      glassMarkdownMode: K,
      onGlassMarkdownModeChange: G,
      showSvgModeSwitcher: Y,
      svgViewMode: Q,
      onSvgViewModeChange: X,
      showTexModeSwitcher: ee,
      texViewMode: te,
      onTexViewModeChange: ie,
      showCsvTableModeSwitcher: re,
      glassCsvTableMode: se,
      onGlassCsvTableModeChange: oe,
      fileIsDirty: le,
      performSave: ce
    } = t,
    ae = n === void 0 ? !1 : n,
    de = s === void 0 ? !1 : s,
    ue = P === void 0 ? !0 : P,
    pe = j === void 0 ? !1 : j,
    me = $ === void 0 ? !1 : $,
    fe = H === void 0 ? !1 : H,
    be = z === void 0 ? !1 : z,
    ge = K === void 0 ? "rich" : K,
    _e = Y === void 0 ? !1 : Y,
    Ee = Q === void 0 ? "preview" : Q,
    ye = ee === void 0 ? !1 : ee,
    Te = te === void 0 ? "preview" : te,
    Ce = re === void 0 ? !1 : re,
    De = se === void 0 ? "table" : se,
    {
      onOpenChange: Re,
      onPopupPointerEnter: Me,
      onPopupPointerLeave: Fe,
      onTriggerPointerEnter: we,
      onTriggerPointerLeave: $e
    } = kKC(S, de),
    Le = gji(null),
    {
      workspace: qe,
      resolvedAgentReference: Ue
    } = _f(),
    Pe = ji(qe, iu),
    Oe = ji(qe, el),
    Je = Qe(Jp),
    it = Qe(oa),
    rt = Ue.header.id,
    Ke = Ue.header.name.value;
  let nt;
  e[0] !== it || e[1] !== rt || e[2] !== Ke ? (nt = Fi => {
    if (Fi === rt) {
      const dr = Ke.trim();
      return dr.length > 0 ? dr : void 0;
    }
    const Kn = it.getAgentHeader(Fi)?.name.value?.trim();
    return Kn !== void 0 && Kn.length > 0 ? Kn : void 0;
  }, e[0] = it, e[1] = rt, e[2] = Ke, e[3] = nt) : nt = e[3];
  const ze = nt,
    ct = Op(_Ln),
    ht = Op(nJg),
    xe = Op(GHl),
    lt = Op(S$l),
    He = Op(w$l),
    tt = !p && _;
  let ot;
  e: {
    let Fi;
    e[4] !== d || e[5] !== ze || e[6] !== rt ? (Fi = wVC(d, {
      selfAgentId: rt,
      resolveAgentName: ze,
      fallbackAgentLabel: "Agent"
    }), e[4] = d, e[5] = ze, e[6] = rt, e[7] = Fi) : Fi = e[7];
    const Kn = Fi;
    if (Kn !== void 0) {
      ot = Kn;
      break e;
    }
    if (!o) {
      let Gr;
      e[8] === Symbol.for("react.memo_cache_sentinel") ? (Gr = [], e[8] = Gr) : Gr = e[8], ot = Gr;
      break e;
    }
    let dr;
    if (e[9] !== o) {
      const Gr = o.split(/[\\/]/).filter(Boolean);
      dr = [];
      let es = "";
      for (const Si of Gr) es = es ? `${es}/${Si}` : Si, dr.push({
        key: es,
        label: Si
      });
      e[9] = o, e[10] = dr;
    } else dr = e[10];
    ot = dr;
  }
  const gt = ot,
    pt = gji(null);
  let mt;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (mt = {
    onlyWhenOverflowing: !0,
    skipWhenHorizontalDominates: !0,
    skipZoomKeyModifiers: !0
  }, e[11] = mt) : mt = e[11], Ozr(pt, mt);
  const bt = o ?? a ?? "",
    It = gji(bt);
  let Et, Tt;
  e[12] !== bt ? (Et = () => {
    if (It.current === bt) return;
    It.current = bt;
    const Fi = pt.current;
    Fi && (Fi.scrollLeft = 0);
  }, Tt = [bt], e[12] = bt, e[13] = Et, e[14] = Tt) : (Et = e[13], Tt = e[14]), _KC(Et, Tt);
  let Gt;
  e[15] !== ce ? (Gt = () => {
    ce();
  }, e[15] = ce, e[16] = Gt) : Gt = e[16];
  const jt = Gt;
  let Ft;
  e[17] !== l ? (Ft = () => {
    l.revert();
  }, e[17] = l, e[18] = Ft) : Ft = e[18];
  const Wt = Ft;
  let nn;
  e[19] !== u || e[20] !== o || e[21] !== Oe ? (nn = () => {
    o && u?.writeText(o)?.then(() => {
      Oe.notify({
        severity: ii.Info,
        message: "Copied path to clipboard",
        id: lm.copyDiffPath
      });
    });
  }, e[19] = u, e[20] = o, e[21] = Oe, e[22] = nn) : nn = e[22];
  const tn = nn;
  let gn;
  e[23] !== u || e[24] !== Oe || e[25] !== M ? (gn = () => {
    M && u?.writeText(M)?.then(() => {
      Oe.notify({
        severity: ii.Info,
        message: "Copied remote URL to clipboard",
        id: lm.copyRemoteUrl
      });
    });
  }, e[23] = u, e[24] = Oe, e[25] = M, e[26] = gn) : gn = e[26];
  const Tn = gn;
  let In;
  e[27] !== u || e[28] !== d || e[29] !== Oe || e[30] !== N ? (In = () => {
    let Fi;
    try {
      Fi = st.parse(d);
    } catch {
      return;
    }
    const Kn = ksc({
      fileUri: Fi,
      scmService: N
    });
    Kn && u?.writeText(Kn)?.then(() => {
      Oe.notify({
        severity: ii.Info,
        message: "Copied URL to clipboard",
        id: lm.copyCursorComLink
      });
    });
  }, e[27] = u, e[28] = d, e[29] = Oe, e[30] = N, e[31] = In) : In = e[31];
  const en = In;
  let wn;
  e[32] !== d ? (wn = Uzl(d), e[32] = d, e[33] = wn) : wn = e[33];
  const fn = wn;
  let xn;
  e[34] !== Pe || e[35] !== d ? (xn = () => {
    const Fi = hJt(d);
    Fi && Pe.executeCommand(pJt, Fi);
  }, e[34] = Pe, e[35] = d, e[36] = xn) : xn = e[36];
  const di = xn,
    [Vn, Ti] = bKC(!1);
  let hi;
  e[37] !== ae || e[38] !== d || e[39] !== Vn || e[40] !== qe ? (hi = Vn && !ae ? SKC(d, qe) : void 0, e[37] = ae, e[38] = d, e[39] = Vn, e[40] = qe, e[41] = hi) : hi = e[41];
  const Ai = hi;
  let Ci;
  e[42] !== Pe || e[43] !== Je || e[44] !== Ai || e[45] !== rt ? (Ci = () => {
    Ai && mnn(bkc, Ai, Pe, Je, rt);
  }, e[42] = Pe, e[43] = Je, e[44] = Ai, e[45] = rt, e[46] = Ci) : Ci = e[46];
  const un = Ci;
  let Ln;
  e[47] !== Re || e[48] !== T ? (Ln = Fi => {
    Re(!1), T(Fi);
  }, e[47] = Re, e[48] = T, e[49] = Ln) : Ln = e[49];
  const Jn = Ln;
  let Pi;
  e[50] !== b || e[51] !== Re || e[52] !== y ? (Pi = Fi => {
    Fi.preventDefault(), Fi.stopPropagation(), Re(!1), Fi.currentTarget instanceof HTMLElement && Fi.currentTarget.blur();
    const {
      clientX: Kn,
      clientY: dr
    } = Fi;
    b.current?.openWorkspaceChromeCreateMenu(Kn, dr) || y.current?.openWorkspaceChromeCreateMenu(Kn, dr);
  }, e[50] = b, e[51] = Re, e[52] = y, e[53] = Pi) : Pi = e[53];
  const Mi = Pi;
  let $n;
  e[54] !== Re || e[55] !== g ? ($n = () => {
    Re(!1), g("files");
  }, e[54] = Re, e[55] = g, e[56] = $n) : $n = e[56];
  const Nn = $n;
  let Gn;
  e[57] !== g ? (Gn = () => {
    g("search");
  }, e[57] = g, e[58] = Gn) : Gn = e[58];
  const Ei = Gn,
    Pn = f === "files" && p,
    An = Pn ? "layout-sidebar-right-dock" : "layout-sidebar-right-undock";
  let zn;
  e[59] !== An || e[60] !== ae || e[61] !== d || e[62] !== de || e[63] !== U || e[64] !== Mi || e[65] !== Nn || e[66] !== Jn || e[67] !== h || e[68] !== Pn || e[69] !== b || e[70] !== Re || e[71] !== I || e[72] !== Me || e[73] !== Fe || e[74] !== we || e[75] !== $e || e[76] !== tt || e[77] !== ht ? (zn = tt ? yC(Cs, {
    content: yC(to, {
      shortcut: ht,
      title: "Browse Files"
    }),
    placement: "bottom",
    children: vht(fR.Root, {
      onOpenChange: Re,
      open: h,
      children: [yC(co, {
        "aria-expanded": h || Pn,
        "aria-haspopup": "dialog",
        "aria-label": "Browse Files",
        disabled: de,
        icon: An,
        onClick: Nn,
        onContextMenu: ae ? void 0 : Mi,
        onPointerEnter: we,
        onPointerLeave: $e,
        ref: Le,
        size: "md",
        iconSize: "base"
      }), yC(fR.Popup, {
        anchor: Le,
        "aria-label": "Files",
        offset: 4,
        placement: "bottom-end",
        surfaceStyle: _ht.treePopupSurface,
        children: yC("div", {
          "data-component": "file-tab-tree-popup",
          onPointerEnter: Me,
          onPointerLeave: Fe,
          className: "glass-78zum5 glass-dt5ytf glass-h8yej3 glass-euugli glass-2lwn1j glass-5yr21d glass-b3r6kr",
          children: yC(s1_, {
            acceptPaste: h && !Pn,
            browseOnly: ae,
            controllerKey: U,
            currentFilePath: d,
            onOpenFile: I,
            onSelectFile: Jn,
            ref: b,
            stylexStyles: c1_
          })
        })
      })]
    })
  }) : yC(Cs, {
    content: yC(to, {
      shortcut: ht,
      title: "Browse Files"
    }),
    placement: "bottom",
    children: yC(co, {
      "aria-expanded": Pn,
      "aria-label": "Browse Files",
      disabled: de,
      icon: An,
      onClick: Nn,
      onContextMenu: ae ? void 0 : Mi,
      size: "md",
      iconSize: "base"
    })
  }), e[59] = An, e[60] = ae, e[61] = d, e[62] = de, e[63] = U, e[64] = Mi, e[65] = Nn, e[66] = Jn, e[67] = h, e[68] = Pn, e[69] = b, e[70] = Re, e[71] = I, e[72] = Me, e[73] = Fe, e[74] = we, e[75] = $e, e[76] = tt, e[77] = ht, e[78] = zn) : zn = e[78];
  const kn = zn;
  let Di;
  e[79] !== xe ? (Di = yC(to, {
    shortcut: xe,
    title: "Search Files"
  }), e[79] = xe, e[80] = Di) : Di = e[80];
  const on = f === "search" && p;
  let Xt;
  e[81] !== de || e[82] !== Ei || e[83] !== on ? (Xt = yC(co, {
    "aria-expanded": on,
    "aria-label": "Search Files",
    disabled: de,
    icon: "search",
    onClick: Ei,
    size: "md",
    iconSize: "base"
  }), e[81] = de, e[82] = Ei, e[83] = on, e[84] = Xt) : Xt = e[84];
  let vn;
  e[85] !== Di || e[86] !== Xt ? (vn = yC(Cs, {
    content: Di,
    placement: "bottom",
    children: Xt
  }), e[85] = Di, e[86] = Xt, e[87] = vn) : vn = e[87];
  const Hn = vn;
  let Rn;
  e[88] !== fe || e[89] !== me || e[90] !== W || e[91] !== pe ? (Rn = pe ? yC(mn.SwitchItem, {
    checked: me,
    disabled: fe || W === void 0,
    onChange: W,
    children: "LSP"
  }) : void 0, e[88] = fe, e[89] = me, e[90] = W, e[91] = pe, e[92] = Rn) : Rn = e[92];
  const Bn = Rn;
  let Hi;
  e[93] !== lt || e[94] !== ae || e[95] !== i || e[96] !== r || e[97] !== He || e[98] !== k || e[99] !== w ? (Hi = !ae && vht("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-5cdhqx glass-2lah0s",
    children: [yC(Cs, {
      content: yC(to, {
        shortcut: lt,
        title: "Back"
      }),
      placement: "bottom",
      children: yC(co, {
        "aria-label": "Back",
        disabled: !i,
        icon: "arrow-left",
        onClick: k,
        size: "md",
        iconSize: "base"
      })
    }), yC(Cs, {
      content: yC(to, {
        shortcut: He,
        title: "Forward"
      }),
      placement: "bottom",
      children: yC(co, {
        "aria-label": "Forward",
        disabled: !r,
        icon: "arrow-right",
        onClick: w,
        size: "md",
        iconSize: "base"
      })
    })]
  }), e[93] = lt, e[94] = ae, e[95] = i, e[96] = r, e[97] = He, e[98] = k, e[99] = w, e[100] = Hi) : Hi = e[100];
  const vi = o ?? a ?? "";
  let nr;
  e[101] !== vi ? (nr = yC(to, {
    title: vi
  }), e[101] = vi, e[102] = nr) : nr = e[102];
  const $i = !o && !a;
  let mi;
  e[103] !== gt || e[104] !== ae || e[105] !== d || e[106] !== I || e[107] !== a ? (mi = yC("div", {
    "data-component": "file-tab-header-path",
    "data-native-scrollbar": "none",
    ref: pt,
    className: "glass-78zum5 glass-6s0dn4 glass-kh2ocl glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-w2csxc glass-10wlt62 glass-43mhey glass-11wthnw glass-uxw1ft glass-zyj77d",
    children: yC("div", {
      className: "glass-zt5al7 glass-78zum5 glass-6s0dn4 glass-2lah0s glass-ack27t",
      children: yC(RVC, {
        browseOnly: ae,
        currentFilePath: d,
        onOpenFile: I,
        segments: gt,
        workspaceName: a
      })
    })
  }), e[103] = gt, e[104] = ae, e[105] = d, e[106] = I, e[107] = a, e[108] = mi) : mi = e[108];
  let _r;
  e[109] !== nr || e[110] !== $i || e[111] !== mi ? (_r = yC(Cs, {
    content: nr,
    disabled: $i,
    placement: "bottom",
    children: mi
  }), e[109] = nr, e[110] = $i, e[111] = mi, e[112] = _r) : _r = e[112];
  let rs;
  e[113] !== Hi || e[114] !== _r ? (rs = vht("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-5cdhqx glass-euugli glass-yab65l",
    children: [Hi, _r]
  }), e[113] = Hi, e[114] = _r, e[115] = rs) : rs = e[115];
  let As;
  e[116] !== ge || e[117] !== G || e[118] !== be ? (As = be && G && yC(eBs, {
    ariaLabel: "Markdown view",
    items: d1_,
    onChange: G,
    value: ge
  }), e[116] = ge, e[117] = G, e[118] = be, e[119] = As) : As = e[119];
  let Wr;
  e[120] !== X || e[121] !== _e || e[122] !== Ee ? (Wr = _e && X && yC(eBs, {
    ariaLabel: "SVG view",
    items: h1_,
    onChange: X,
    value: Ee
  }), e[120] = X, e[121] = _e, e[122] = Ee, e[123] = Wr) : Wr = e[123];
  let Ji;
  e[124] !== ie || e[125] !== ye || e[126] !== Te ? (Ji = ye && ie && yC(eBs, {
    ariaLabel: "LaTeX view",
    items: m1_,
    onChange: ie,
    value: Te
  }), e[124] = ie, e[125] = ye, e[126] = Te, e[127] = Ji) : Ji = e[127];
  let gs;
  e[128] !== De || e[129] !== oe || e[130] !== Ce ? (gs = Ce && oe && yC(eBs, {
    ariaLabel: "Table view",
    items: p1_,
    onChange: oe,
    value: De
  }), e[128] = De, e[129] = oe, e[130] = Ce, e[131] = gs) : gs = e[131];
  let zs;
  e[132] !== d ? (zs = yC(FVC, {
    currentFilePath: d
  }), e[132] = d, e[133] = zs) : zs = e[133];
  let Jr;
  e[134] === Symbol.for("react.memo_cache_sentinel") ? (Jr = yC(mn.Trigger, {
    children: yC(co, {
      "aria-label": "More options",
      icon: "ellipsis",
      size: "md",
      iconSize: "base"
    })
  }), e[134] = Jr) : Jr = e[134];
  let mo;
  e[135] !== ae || e[136] !== le || e[137] !== Wt || e[138] !== jt || e[139] !== ct ? (mo = !ae && vht(yKC, {
    children: [yC(mn.Item, {
      disabled: !le,
      onSelect: jt,
      trailing: ct ? yC("span", {
        className: "glass-1wm8ruf glass-19aaqeu",
        children: ct
      }) : void 0,
      children: "Save File"
    }), yC(mn.Item, {
      disabled: !le,
      onSelect: Wt,
      children: "Discard Changes"
    })]
  }), e[135] = ae, e[136] = le, e[137] = Wt, e[138] = jt, e[139] = ct, e[140] = mo) : mo = e[140];
  let ml;
  e[141] !== di || e[142] !== fn ? (ml = fn && yC(mn.Item, {
    onSelect: di,
    children: V5i()
  }), e[141] = di, e[142] = fn, e[143] = ml) : ml = e[143];
  let Pa;
  e[144] !== un || e[145] !== Ai ? (Pa = Ai && yC(mn.Item, {
    onSelect: un,
    children: "Open in Browser"
  }), e[144] = un, e[145] = Ai, e[146] = Pa) : Pa = e[146];
  const Or = !o;
  let go;
  e[147] !== tn || e[148] !== Or ? (go = yC(mn.Item, {
    disabled: Or,
    onSelect: tn,
    children: "Copy Relative Path"
  }), e[147] = tn, e[148] = Or, e[149] = go) : go = e[149];
  let $s;
  e[150] !== Tn || e[151] !== M ? ($s = M && yC(mn.Item, {
    onSelect: Tn,
    children: "Copy Remote URL"
  }), e[150] = Tn, e[151] = M, e[152] = $s) : $s = e[152];
  let ha;
  e[153] !== en || e[154] !== O ? (ha = O && yC(mn.Item, {
    onSelect: en,
    children: "Copy cursor.com link"
  }), e[153] = en, e[154] = O, e[155] = ha) : ha = e[155];
  let Jo;
  e[156] !== ml || e[157] !== Pa || e[158] !== go || e[159] !== $s || e[160] !== ha ? (Jo = vht(mn.Section, {
    children: [ml, Pa, go, $s, ha]
  }), e[156] = ml, e[157] = Pa, e[158] = go, e[159] = $s, e[160] = ha, e[161] = Jo) : Jo = e[161];
  let Ol;
  e[162] !== ae || e[163] !== c || e[164] !== A || e[165] !== ue ? (Ol = ue && !ae && yC(mn.Section, {
    children: yC(mn.SwitchItem, {
      checked: c === "diff",
      onChange: A,
      children: "Diff View"
    })
  }), e[162] = ae, e[163] = c, e[164] = A, e[165] = ue, e[166] = Ol) : Ol = e[166];
  let Zs;
  e[167] !== Bn ? (Zs = Bn && yC(mn.Section, {
    children: Bn
  }), e[167] = Bn, e[168] = Zs) : Zs = e[168];
  let io;
  e[169] !== ae || e[170] !== c ? (io = wKC({
    browseOnly: ae,
    editorType: c
  }), e[169] = ae, e[170] = c, e[171] = io) : io = e[171];
  let Yo;
  e[172] !== d || e[173] !== io ? (Yo = yC(Ekc, {
    currentFilePath: d,
    ...io
  }), e[172] = d, e[173] = io, e[174] = Yo) : Yo = e[174];
  let nc;
  e[175] !== mo || e[176] !== Jo || e[177] !== Ol || e[178] !== Zs || e[179] !== Yo ? (nc = vht(mn, {
    onOpenChange: Ti,
    children: [Jr, vht(mn.Content, {
      "aria-label": "File options",
      maxWidth: kI,
      minWidth: GM,
      children: [mo, Jo, Ol, Zs, Yo]
    })]
  }), e[175] = mo, e[176] = Jo, e[177] = Ol, e[178] = Zs, e[179] = Yo, e[180] = nc) : nc = e[180];
  let wo;
  e[181] === Symbol.for("react.memo_cache_sentinel") ? (wo = yC(SVC, {}), e[181] = wo) : wo = e[181];
  let bl;
  e[182] !== kn || e[183] !== Hn || e[184] !== As || e[185] !== Wr || e[186] !== Ji || e[187] !== gs || e[188] !== zs || e[189] !== nc ? (bl = vht("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-5cdhqx glass-2lah0s glass-16b7oty",
    children: [As, Wr, Ji, gs, zs, nc, wo, Hn, kn]
  }), e[182] = kn, e[183] = Hn, e[184] = As, e[185] = Wr, e[186] = Ji, e[187] = gs, e[188] = zs, e[189] = nc, e[190] = bl) : bl = e[190];
  let hl;
  return e[191] !== rs || e[192] !== bl ? (hl = vht("div", {
    "data-component": "file-tab-header",
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-f2gx5w glass-2lah0s glass-9f619 glass-jbqb8w glass-178xt8z glass-13fuv20 glass-1aeic0j glass-so031l glass-1q0q8m5 glass-17fyfba",
    children: [rs, bl]
  }), e[191] = rs, e[192] = bl, e[193] = hl) : hl = e[193], hl;
}