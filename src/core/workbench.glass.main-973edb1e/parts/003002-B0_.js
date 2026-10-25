function B0_(t) {
  const e = E7e(171),
    {
      documentState: n,
      appState: i,
      groupId: r,
      includeDockedSidebar: s,
      includeHeader: o,
      isActiveTab: a,
      noFileContent: l,
      panel: c,
      tabId: u
    } = t,
    d = o === void 0 ? !0 : o,
    h = Lwc(null),
    [p, f] = L9n(!1),
    g = Lwc(null),
    [_, b] = L9n(!1),
    {
      editorHandle: y
    } = n;
  let S;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (S = () => {
    f(!0), h.current?.focusAndSelect();
  }, e[0] = S) : S = e[0];
  const k = S;
  let w;
  e[1] !== a ? (w = {
    enabled: a
  }, e[1] = a, e[2] = w) : w = e[2], du("fileGoToLineRequested", k, w);
  let T;
  e[3] !== c.showMarkdownPreview ? (T = () => {
    c.showMarkdownPreview && (b(!0), g.current?.focusAndSelect());
  }, e[3] = c.showMarkdownPreview, e[4] = T) : T = e[4];
  const I = T;
  let A;
  e[5] !== a ? (A = {
    enabled: a
  }, e[5] = a, e[6] = A) : A = e[6], du("markdownPreviewFindRequested", I, A);
  const [P, M] = L9n(a);
  P !== a && (M(a), a || (f(!1), b(!1)));
  const [N, O] = L9n(n.filePath),
    [U, j] = L9n(n.currentEditorType);
  (N !== n.filePath || U !== n.currentEditorType) && (O(n.filePath), j(n.currentEditorType), (!n.filePath || n.currentEditorType !== "code") && f(!1), b(!1));
  let $;
  e[7] !== y ? ($ = () => {
    f(!1), y.focus();
  }, e[7] = y, e[8] = $) : $ = e[8];
  const H = $,
    W = c.showMarkdownPreview,
    [z, K] = L9n(W);
  z !== W && (K(W), W || b(!1));
  let G;
  e[9] !== y ? (G = () => {
    b(!1), y.focus();
  }, e[9] = y, e[10] = G) : G = e[10];
  const Y = G;
  let Q;
  e[11] !== y ? (Q = bt => {
    const It = y.getEditorControl(),
      Et = It ? hO(It) : void 0,
      Tt = Et?.getModel();
    if (!Et || !Tt) return !1;
    const Gt = bQC(bt, Tt.getLineCount()),
      jt = Math.min(Et.getPosition()?.column ?? 1, Tt.getLineMaxColumn(Gt));
    return Et.setPosition({
      lineNumber: Gt,
      column: jt
    }), Et.revealLineInCenter(Gt, 0), y.focus(), requestAnimationFrame(() => y.focus()), !0;
  }, e[11] = y, e[12] = Q) : Q = e[12];
  const X = Q,
    {
      markdownOverlay: ee,
      mermaidPreview: te,
      csvTable: ie,
      svgPreview: re,
      texPreview: se
    } = n,
    {
      largeFileGate: oe
    } = n.editorSnapshot,
    {
      containerRef: le
    } = y,
    {
      hostRef: ce
    } = ee;
  let ae;
  e[13] !== n.filePath ? (ae = hJt(n.filePath), e[13] = n.filePath, e[14] = ae) : ae = e[14];
  const de = ae;
  let ue;
  e[15] !== n.editorHandle ? (ue = () => {
    n.editorHandle.overrideLargeFileGate();
  }, e[15] = n.editorHandle, e[16] = ue) : ue = e[16];
  const pe = ue,
    me = s ? "file-tab-main" : void 0;
  let fe;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
    0: {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j"
    },
    1: {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr"
    }
  }, e[17] = fe) : fe = e[17];
  const be = fe[!!s << 0],
    ge = !n.filePath || void 0;
  let _e;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (_e = {
    0: {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-1n2onr6 glass-jbqb8w"
    },
    1: {
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-1n2onr6 glass-jbqb8w glass-1s85apg"
    }
  }, e[18] = _e) : _e = e[18];
  const Ee = _e[!n.filePath << 0];
  let ye;
  e[19] !== W || e[20] !== Y || e[21] !== a || e[22] !== _ || e[23] !== ee.editor ? (ye = a && _ && W && w1(JYC, {
    editor: ee.editor,
    onClose: Y,
    ref: g
  }), e[19] = W, e[20] = Y, e[21] = a, e[22] = _, e[23] = ee.editor, e[24] = ye) : ye = e[24];
  let Te;
  e[25] !== n.currentEditorType || e[26] !== n.filePath || e[27] !== p || e[28] !== H || e[29] !== X || e[30] !== a ? (Te = a && p && n.filePath && n.currentEditorType === "code" && w1(kzC, {
    onClose: H,
    onGoToLine: X,
    ref: h
  }), e[25] = n.currentEditorType, e[26] = n.filePath, e[27] = p, e[28] = H, e[29] = X, e[30] = a, e[31] = Te) : Te = e[31];
  let Ce;
  e[32] !== n.displayPath || e[33] !== n.editorSnapshot.imageDataUrl || e[34] !== n.filePath || e[35] !== de || e[36] !== a || e[37] !== c.showImagePreview ? (Ce = c.showImagePreview && n.editorSnapshot.imageDataUrl && w1("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: w1(q9s, {
      alt: n.displayPath ?? "",
      expandable: !0,
      imageSrc: n.editorSnapshot.imageDataUrl,
      isActive: a,
      path: n.filePath,
      resource: de
    })
  }), e[32] = n.displayPath, e[33] = n.editorSnapshot.imageDataUrl, e[34] = n.filePath, e[35] = de, e[36] = a, e[37] = c.showImagePreview, e[38] = Ce) : Ce = e[38];
  let De;
  e[39] !== n.editorSnapshot.videoDataUrl || e[40] !== a || e[41] !== c.showVideoPreview ? (De = c.showVideoPreview && n.editorSnapshot.videoDataUrl && w1("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: w1(Xb_, {
      isActive: a,
      videoSrc: n.editorSnapshot.videoDataUrl
    })
  }), e[39] = n.editorSnapshot.videoDataUrl, e[40] = a, e[41] = c.showVideoPreview, e[42] = De) : De = e[42];
  let Re;
  e[43] !== n.editorSnapshot.audioDataUrl || e[44] !== a || e[45] !== c.showAudioPreview ? (Re = c.showAudioPreview && n.editorSnapshot.audioDataUrl && w1("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: w1(iqC, {
      audioSrc: n.editorSnapshot.audioDataUrl,
      isActive: a
    })
  }), e[43] = n.editorSnapshot.audioDataUrl, e[44] = a, e[45] = c.showAudioPreview, e[46] = Re) : Re = e[46];
  let Me;
  e[47] !== n.editorHandle || e[48] !== n.editorSnapshot.pdfBytesGeneration || e[49] !== a || e[50] !== c.showPdfPreview ? (Me = c.showPdfPreview && n.editorSnapshot.pdfBytesGeneration !== void 0 && w1("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: w1(aQC, {
      fallback: w1(e6, {
        ariaLabel: "Loading PDF"
      }),
      children: w1(H0_, {
        getPdfBytes: () => n.editorHandle.getPdfBytes(),
        isActive: a,
        pdfBytesGeneration: n.editorSnapshot.pdfBytesGeneration
      })
    })
  }), e[47] = n.editorHandle, e[48] = n.editorSnapshot.pdfBytesGeneration, e[49] = a, e[50] = c.showPdfPreview, e[51] = Me) : Me = e[51];
  let Fe;
  e[52] !== n.displayPath || e[53] !== n.filePath || e[54] !== de || e[55] !== a || e[56] !== c.showSvgPreview || e[57] !== re ? (Fe = c.showSvgPreview && re.preview.status === "ready" && w1("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: w1(q9s, {
      alt: n.displayPath ?? "",
      expandable: !0,
      imageSrc: re.preview.dataUrl,
      isActive: a,
      path: n.filePath,
      resource: de,
      vector: !0
    })
  }), e[52] = n.displayPath, e[53] = n.filePath, e[54] = de, e[55] = a, e[56] = c.showSvgPreview, e[57] = re, e[58] = Fe) : Fe = e[58];
  let we;
  e[59] !== c.showSvgPreview || e[60] !== re ? (we = c.showSvgPreview && re.preview.status === "loading" && w1(e6, {
    ariaLabel: "Loading SVG"
  }), e[59] = c.showSvgPreview, e[60] = re, e[61] = we) : we = e[61];
  let $e;
  e[62] !== i || e[63] !== n.filePath || e[64] !== c.showSvgPreview || e[65] !== re ? ($e = c.showSvgPreview && re.preview.status === "unavailable" && w1(qji, {
    appState: i,
    filePath: n.filePath,
    text: W0_
  }), e[62] = i, e[63] = n.filePath, e[64] = c.showSvgPreview, e[65] = re, e[66] = $e) : $e = e[66];
  let Le;
  e[67] !== le || e[68] !== c.showMonaco ? (Le = c.showMonaco && w1("div", {
    "data-component": "file-tab-editor-container",
    ref: le,
    tabIndex: -1,
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-ysyzu8 glass-1a2a7pz"
  }), e[67] = le, e[68] = c.showMonaco, e[69] = Le) : Le = e[69];
  let qe;
  e[70] !== n.filePath || e[71] !== ce || e[72] !== c.showMarkdownPreview ? (qe = c.showMarkdownPreview && n.filePath && w1("div", {
    "data-component": "file-tab-markdown-preview",
    "data-file-path": n.filePath,
    ref: ce,
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-h8yej3 glass-b3r6kr glass-78zum5 glass-dt5ytf"
  }), e[70] = n.filePath, e[71] = ce, e[72] = c.showMarkdownPreview, e[73] = qe) : qe = e[73];
  const Ue = a && c.showMarkdownPreview && !!n.filePath;
  let Pe;
  e[74] !== n.filePath || e[75] !== ee.hostElement || e[76] !== Ue ? (Pe = w1(zb_, {
    contentKey: n.filePath,
    enabled: Ue,
    hostElement: ee.hostElement
  }), e[74] = n.filePath, e[75] = ee.hostElement, e[76] = Ue, e[77] = Pe) : Pe = e[77];
  let Oe;
  e[78] !== r || e[79] !== a || e[80] !== ee.hostElement || e[81] !== c.showMarkdownPreview || e[82] !== u ? (Oe = a && c.showMarkdownPreview && ee.hostElement ? w1(uXC, {
    groupId: r,
    previewElement: ee.hostElement,
    tabId: u
  }) : null, e[78] = r, e[79] = a, e[80] = ee.hostElement, e[81] = c.showMarkdownPreview, e[82] = u, e[83] = Oe) : Oe = e[83];
  let Je;
  e[84] !== n.filePath || e[85] !== te || e[86] !== c.showMermaidPreview ? (Je = c.showMermaidPreview && te.preview.status === "ready" && w1("div", {
    "data-file-path": n.filePath,
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-h8yej3 glass-b3r6kr glass-78zum5 glass-dt5ytf",
    children: w1(oPv, {
      content: te.preview.content,
      onViewSource: () => te.onHeaderModeChange("raw")
    })
  }), e[84] = n.filePath, e[85] = te, e[86] = c.showMermaidPreview, e[87] = Je) : Je = e[87];
  let it;
  e[88] !== te || e[89] !== c.showMermaidPreview ? (it = c.showMermaidPreview && te.preview.status === "loading" && w1(e6, {
    ariaLabel: "Loading Mermaid preview"
  }), e[88] = te, e[89] = c.showMermaidPreview, e[90] = it) : it = e[90];
  let rt;
  e[91] !== n.filePath || e[92] !== c.showTexPreview || e[93] !== se ? (rt = c.showTexPreview && se.preview.status === "ready" && se.preview.markdown.trim().length > 0 && w1("div", {
    "data-file-path": n.filePath,
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-h8yej3 glass-b3r6kr glass-78zum5 glass-dt5ytf",
    children: w1(mzC, {
      filePath: n.filePath,
      markdown: se.preview.markdown
    })
  }), e[91] = n.filePath, e[92] = c.showTexPreview, e[93] = se, e[94] = rt) : rt = e[94];
  let Ke;
  e[95] !== i || e[96] !== n.filePath || e[97] !== c.showTexPreview || e[98] !== se ? (Ke = c.showTexPreview && se.preview.status === "ready" && se.preview.markdown.trim().length === 0 && w1(qji, {
    appState: i,
    filePath: n.filePath,
    text: G0_
  }), e[95] = i, e[96] = n.filePath, e[97] = c.showTexPreview, e[98] = se, e[99] = Ke) : Ke = e[99];
  let nt;
  e[100] !== i || e[101] !== n.filePath || e[102] !== c.showTexPreview || e[103] !== se ? (nt = c.showTexPreview && se.preview.status === "unavailable" && w1(qji, {
    appState: i,
    filePath: n.filePath,
    text: q0_
  }), e[100] = i, e[101] = n.filePath, e[102] = c.showTexPreview, e[103] = se, e[104] = nt) : nt = e[104];
  let ze;
  e[105] !== c.showTexPreview || e[106] !== se ? (ze = c.showTexPreview && se.preview.status === "loading" && w1(e6, {
    ariaLabel: "Loading TeX preview"
  }), e[105] = c.showTexPreview, e[106] = se, e[107] = ze) : ze = e[107];
  let ct;
  e[108] !== ie || e[109] !== n.editorHandle || e[110] !== c.showCsvTable ? (ct = c.showCsvTable && ie.delimiter && w1(wqC, {
    delimiter: ie.delimiter,
    editorHandle: n.editorHandle
  }), e[108] = ie, e[109] = n.editorHandle, e[110] = c.showCsvTable, e[111] = ct) : ct = e[111];
  let ht;
  e[112] !== c.showLoadingPlaceholder ? (ht = c.showLoadingPlaceholder && w1(e6, {
    ariaLabel: "Loading file"
  }), e[112] = c.showLoadingPlaceholder, e[113] = ht) : ht = e[113];
  let xe;
  e[114] !== i || e[115] !== n.editorSnapshot.error || e[116] !== n.filePath || e[117] !== c.showFileError ? (xe = c.showFileError && n.editorSnapshot.error && w1(qji, {
    appState: i,
    filePath: n.filePath,
    text: n.editorSnapshot.error
  }), e[114] = i, e[115] = n.editorSnapshot.error, e[116] = n.filePath, e[117] = c.showFileError, e[118] = xe) : xe = e[118];
  let lt;
  e[119] !== n.filePath || e[120] !== pe || e[121] !== oe || e[122] !== c.showLargeFileGate ? (lt = c.showLargeFileGate && oe && w1(kQC, {
    filePath: n.filePath,
    gate: oe,
    onLoadFile: pe
  }), e[119] = n.filePath, e[120] = pe, e[121] = oe, e[122] = c.showLargeFileGate, e[123] = lt) : lt = e[123];
  let He;
  e[124] !== ge || e[125] !== Ee || e[126] !== ye || e[127] !== Te || e[128] !== Ce || e[129] !== De || e[130] !== Re || e[131] !== Me || e[132] !== Fe || e[133] !== we || e[134] !== $e || e[135] !== Le || e[136] !== qe || e[137] !== Pe || e[138] !== Oe || e[139] !== Je || e[140] !== it || e[141] !== rt || e[142] !== Ke || e[143] !== nt || e[144] !== ze || e[145] !== ct || e[146] !== ht || e[147] !== xe || e[148] !== lt ? (He = vXe("div", {
    "data-hidden": ge,
    ...Ee,
    children: [ye, Te, Ce, De, Re, Me, Fe, we, $e, Le, qe, Pe, Oe, Je, it, rt, Ke, nt, ze, ct, ht, xe, lt]
  }), e[124] = ge, e[125] = Ee, e[126] = ye, e[127] = Te, e[128] = Ce, e[129] = De, e[130] = Re, e[131] = Me, e[132] = Fe, e[133] = we, e[134] = $e, e[135] = Le, e[136] = qe, e[137] = Pe, e[138] = Oe, e[139] = Je, e[140] = it, e[141] = rt, e[142] = Ke, e[143] = nt, e[144] = ze, e[145] = ct, e[146] = ht, e[147] = xe, e[148] = lt, e[149] = He) : He = e[149];
  let Ne;
  e[150] !== i || e[151] !== n.filePath || e[152] !== l ? (Ne = !n.filePath && (l ?? w1(qji, {
    appState: i,
    startPage: !0
  })), e[150] = i, e[151] = n.filePath, e[152] = l, e[153] = Ne) : Ne = e[153];
  let tt;
  e[154] !== me || e[155] !== be || e[156] !== He || e[157] !== Ne ? (tt = vXe("div", {
    "data-component": me,
    ...be,
    children: [He, Ne]
  }), e[154] = me, e[155] = be, e[156] = He, e[157] = Ne, e[158] = tt) : tt = e[158];
  const ot = tt;
  let gt;
  e[159] !== i || e[160] !== n || e[161] !== d || e[162] !== c ? (gt = d && w1(U0_, {
    appState: i,
    documentState: n,
    panel: c
  }), e[159] = i, e[160] = n, e[161] = d, e[162] = c, e[163] = gt) : gt = e[163];
  let pt;
  e[164] !== i || e[165] !== s || e[166] !== ot ? (pt = s ? vXe("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: [i.isSidebarExpanded ? w1(vBs, {
      state: i
    }) : null, ot]
  }) : ot, e[164] = i, e[165] = s, e[166] = ot, e[167] = pt) : pt = e[167];
  let mt;
  return e[168] !== gt || e[169] !== pt ? (mt = vXe("div", {
    "data-component": "file-tab-content",
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
    children: [gt, pt]
  }), e[168] = gt, e[169] = pt, e[170] = mt) : mt = e[170], mt;
}
function yQC() {
  const t = E7e(4),
    e = Qe(Pr);
  let n;
  t[0] !== e ? (n = () => e.checkFeatureGate("glass_peaky_file_trees", {
    disableExposureLog: !1
  }), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = s => {
    const o = e.onDidChangeGates(a => {
      (!a.changedGates || a.changedGates.has("glass_peaky_file_trees")) && s();
    });
    return () => o.dispose();
  }, t[2] = e, t[3] = r) : r = t[3], AMt(r, i, i);
}
function U0_(t) {
  const e = E7e(27),
    {
      appState: n,
      documentState: i,
      panel: r
    } = t,
    s = _7("debugGlassNavEntries") ?? !1,
    o = gQC(i),
    a = i.editorSnapshot.largeFileGate !== void 0;
  let l;
  e[0] !== i.editorHandle || e[1] !== i.editorSnapshot.currentFilePath || e[2] !== i.editorSnapshot.isLoading || e[3] !== i.filePath || e[4] !== i.navigationAgentId || e[5] !== i.selection || e[6] !== i.tabId || e[7] !== r.showMonaco || e[8] !== a ? (l = {
    tabId: i.tabId,
    filePath: i.filePath,
    initialSelection: i.selection,
    editorHandle: i.editorHandle,
    editorCurrentFilePath: i.editorSnapshot.currentFilePath,
    isLoading: i.editorSnapshot.isLoading,
    isGated: a,
    isMonacoMounted: r.showMonaco,
    agentId: i.navigationAgentId
  }, e[0] = i.editorHandle, e[1] = i.editorSnapshot.currentFilePath, e[2] = i.editorSnapshot.isLoading, e[3] = i.filePath, e[4] = i.navigationAgentId, e[5] = i.selection, e[6] = i.tabId, e[7] = r.showMonaco, e[8] = a, e[9] = l) : l = e[9];
  const c = _QC(l),
    u = n.isMachineUnreachable || n.isMachineForbidden || n.isPrivateWorker,
    d = !u && c.canNavigateBack,
    h = !u && c.canNavigateForward;
  let p;
  e[10] !== c.onNavigateBack || e[11] !== c.onNavigateForward || e[12] !== d || e[13] !== h ? (p = {
    canNavigateBack: d,
    canNavigateForward: h,
    onNavigateBack: c.onNavigateBack,
    onNavigateForward: c.onNavigateForward
  }, e[10] = c.onNavigateBack, e[11] = c.onNavigateForward, e[12] = d, e[13] = h, e[14] = p) : p = e[14];
  let f;
  e[15] !== n || e[16] !== i || e[17] !== u || e[18] !== p || e[19] !== o ? (f = w1(j0_, {
    appState: n,
    browseOnly: !1,
    disabled: u,
    documentState: i,
    isSidebarExpanded: n.isSidebarExpanded,
    navigation: p,
    workspaceLspToggleProps: o
  }), e[15] = n, e[16] = i, e[17] = u, e[18] = p, e[19] = o, e[20] = f) : f = e[20];
  let g;
  e[21] !== c.debugSnapshot || e[22] !== s ? (g = s && w1(iXC, {
    snapshot: c.debugSnapshot
  }), e[21] = c.debugSnapshot, e[22] = s, e[23] = g) : g = e[23];
  let _;
  return e[24] !== f || e[25] !== g ? (_ = vXe(Owc, {
    children: [f, g]
  }), e[24] = f, e[25] = g, e[26] = _) : _ = e[26], _;
}
function j0_(t) {
  const e = E7e(50),
    {
      appState: n,
      browseOnly: i,
      disabled: r,
      documentState: s,
      isSidebarExpanded: o,
      navigation: a,
      workspaceLspToggleProps: l
    } = t,
    c = yQC(),
    {
      markdownOverlay: u,
      mermaidPreview: d,
      csvTable: h,
      svgPreview: p,
      texPreview: f
    } = s,
    {
      editorHandle: g
    } = s;
  let _;
  e[0] !== g ? (_ = async () => {
    await g.save();
  }, e[0] = g, e[1] = _) : _ = e[1];
  const b = _,
    y = a?.canNavigateBack ?? !1,
    S = a?.canNavigateForward ?? !1,
    k = s.filePath ?? "",
    w = d.showModeSwitcher ? d.headerMode : u.headerMode,
    T = a?.onNavigateBack ?? jwc,
    I = a?.onNavigateForward ?? jwc;
  let A;
  e[2] !== h ? (A = O => {
    h.onHeaderModeChange(O);
  }, e[2] = h, e[3] = A) : A = e[3];
  let P;
  e[4] !== u || e[5] !== d ? (P = O => {
    d.showModeSwitcher ? d.onHeaderModeChange(O) : u.onHeaderModeChange(O);
  }, e[4] = u, e[5] = d, e[6] = P) : P = e[6];
  const M = u.showModeSwitcher || d.showModeSwitcher;
  let N;
  return e[7] !== n.fileTreeControllerKey || e[8] !== n.handleFileTreeMenuOpenChange || e[9] !== n.handleOpenFile || e[10] !== n.handlePreviewFile || e[11] !== n.handleSidebarIconClick || e[12] !== n.isFileTreeMenuOpen || e[13] !== n.menuFileTreeRef || e[14] !== n.sidebarFileTreeRef || e[15] !== n.sidebarMode || e[16] !== i || e[17] !== h.headerMode || e[18] !== h.showModeSwitcher || e[19] !== r || e[20] !== s.clipboardService || e[21] !== s.currentEditorType || e[22] !== s.displayPath || e[23] !== s.editorSnapshot || e[24] !== s.handleToggleEditorType || e[25] !== s.remoteFileUrl || e[26] !== s.scmService || e[27] !== s.shouldOfferCursorOriginLink || e[28] !== s.showDiffViewToggle || e[29] !== g || e[30] !== c || e[31] !== o || e[32] !== b || e[33] !== p.mode || e[34] !== p.onModeChange || e[35] !== p.showModeSwitcher || e[36] !== M || e[37] !== y || e[38] !== S || e[39] !== k || e[40] !== w || e[41] !== T || e[42] !== I || e[43] !== A || e[44] !== P || e[45] !== f.mode || e[46] !== f.onModeChange || e[47] !== f.showModeSwitcher || e[48] !== l ? (N = w1(CKC, {
    browseOnly: i,
    canNavigateBack: y,
    canNavigateForward: S,
    clipboardService: s.clipboardService,
    currentFilePath: k,
    disabled: r,
    displayPath: s.displayPath,
    editorHandle: g,
    editorSnapshot: s.editorSnapshot,
    editorType: s.currentEditorType,
    fileIsDirty: s.editorSnapshot.isDirty,
    fileTreeControllerKey: n.fileTreeControllerKey,
    glassCsvTableMode: h.headerMode,
    glassMarkdownMode: w,
    glassPeakyFileTreesEnabled: c,
    handleNavigateBack: T,
    handleNavigateForward: I,
    isFileTreeMenuOpen: n.isFileTreeMenuOpen,
    isSidebarExpanded: o,
    menuFileTreeRef: n.menuFileTreeRef,
    onFileTreeMenuOpenChange: n.handleFileTreeMenuOpenChange,
    onGlassCsvTableModeChange: A,
    onGlassMarkdownModeChange: P,
    onOpenFile: n.handleOpenFile,
    onSelectFile: n.handlePreviewFile,
    onSidebarIconClick: n.handleSidebarIconClick,
    onSvgViewModeChange: p.onModeChange,
    onTexViewModeChange: f.onModeChange,
    onToggleEditorType: s.handleToggleEditorType,
    performSave: b,
    remoteFileUrl: s.remoteFileUrl,
    scmService: s.scmService,
    shouldOfferCursorOriginLink: s.shouldOfferCursorOriginLink,
    showCsvTableModeSwitcher: h.showModeSwitcher,
    showDiffViewToggle: s.showDiffViewToggle,
    showMarkdownModeSwitcher: M,
    showSvgModeSwitcher: p.showModeSwitcher,
    showTexModeSwitcher: f.showModeSwitcher,
    sidebarFileTreeRef: n.sidebarFileTreeRef,
    sidebarMode: n.sidebarMode,
    svgViewMode: p.mode,
    texViewMode: f.mode,
    ...l
  }), e[7] = n.fileTreeControllerKey, e[8] = n.handleFileTreeMenuOpenChange, e[9] = n.handleOpenFile, e[10] = n.handlePreviewFile, e[11] = n.handleSidebarIconClick, e[12] = n.isFileTreeMenuOpen, e[13] = n.menuFileTreeRef, e[14] = n.sidebarFileTreeRef, e[15] = n.sidebarMode, e[16] = i, e[17] = h.headerMode, e[18] = h.showModeSwitcher, e[19] = r, e[20] = s.clipboardService, e[21] = s.currentEditorType, e[22] = s.displayPath, e[23] = s.editorSnapshot, e[24] = s.handleToggleEditorType, e[25] = s.remoteFileUrl, e[26] = s.scmService, e[27] = s.shouldOfferCursorOriginLink, e[28] = s.showDiffViewToggle, e[29] = g, e[30] = c, e[31] = o, e[32] = b, e[33] = p.mode, e[34] = p.onModeChange, e[35] = p.showModeSwitcher, e[36] = M, e[37] = y, e[38] = S, e[39] = k, e[40] = w, e[41] = T, e[42] = I, e[43] = A, e[44] = P, e[45] = f.mode, e[46] = f.onModeChange, e[47] = f.showModeSwitcher, e[48] = l, e[49] = N) : N = e[49], N;
}
function SQC(t) {
  const e = E7e(25),
    {
      workspace: n
    } = _f();
  ji(n, dh);
  const i = o$(),
    r = WYC(i.manager, i.groupId),
    s = r?.state,
    o = r?.headerSlotElement ?? null,
    a = F0_(t),
    {
      markdownOverlay: l,
      mermaidPreview: c,
      csvTable: u,
      svgPreview: d,
      texPreview: h
    } = a;
  let p;
  e[0] !== u || e[1] !== a.editorSnapshot || e[2] !== a.filePath || e[3] !== a.isPreviewHostUnavailable || e[4] !== l || e[5] !== c || e[6] !== d || e[7] !== h ? (p = {
    filePath: a.filePath,
    editorSnapshot: a.editorSnapshot,
    isPreviewHostUnavailable: a.isPreviewHostUnavailable,
    markdownOverlay: l,
    mermaidPreview: c,
    csvTable: u,
    svgPreview: d,
    texPreview: h
  }, e[0] = u, e[1] = a.editorSnapshot, e[2] = a.filePath, e[3] = a.isPreviewHostUnavailable, e[4] = l, e[5] = c, e[6] = d, e[7] = h, e[8] = p) : p = e[8];
  const f = f__(p);
  vQC(a.filePath, a.currentEditorType, a.editorSnapshot, i.isActive);
  const {
    groupId: g,
    isActive: _,
    tabId: b
  } = i;
  if (!s) return null;
  let y;
  e[9] !== a || e[10] !== o || e[11] !== _ || e[12] !== f || e[13] !== s ? (y = _ && o ? cQC(w1(U0_, {
    appState: s,
    documentState: a,
    panel: f
  }), o) : null, e[9] = a, e[10] = o, e[11] = _, e[12] = f, e[13] = s, e[14] = y) : y = e[14];
  const S = y;
  let k;
  e[15] !== a || e[16] !== g || e[17] !== _ || e[18] !== f || e[19] !== s || e[20] !== b ? (k = w1(B0_, {
    appState: s,
    documentState: a,
    groupId: g,
    includeDockedSidebar: !1,
    includeHeader: !1,
    isActiveTab: _,
    panel: f,
    tabId: b
  }), e[15] = a, e[16] = g, e[17] = _, e[18] = f, e[19] = s, e[20] = b, e[21] = k) : k = e[21];
  let w;
  return e[22] !== S || e[23] !== k ? (w = vXe(Owc, {
    children: [S, k]
  }), e[22] = S, e[23] = k, e[24] = w) : w = e[24], w;
}
function $0_(t) {
  const e = E7e(72),
    {
      file: n,
      treeUriString: i,
      showTree: r,
      controllerKey: s,
      emptyStateText: o,
      onShowFile: a,
      onFileDeleted: l,
      onModePicked: c
    } = t,
    {
      workspace: u
    } = _f(),
    d = ji(u, p3e),
    h = ji(u, oXe),
    {
      groupId: p,
      isActive: f,
      tabId: g
    } = o$(),
    _ = n?.uriString,
    b = n?.selection;
  let y;
  e[0] !== _ || e[1] !== b ? (y = {
    filePath: _,
    selection: b
  }, e[0] = _, e[1] = b, e[2] = y) : y = e[2];
  const S = n?.requestId;
  let k;
  e[3] !== l || e[4] !== S ? (k = {
    requestId: S,
    onFileDeleted: l
  }, e[3] = l, e[4] = S, e[5] = k) : k = e[5];
  const w = F0_(y, k),
    {
      markdownOverlay: T,
      mermaidPreview: I,
      csvTable: A,
      svgPreview: P,
      texPreview: M
    } = w,
    N = n?.headerUriString ?? w.filePath,
    O = n?.requestId;
  let U;
  e[6] !== w.filePath || e[7] !== h || e[8] !== N ? (U = N === w.filePath ? {} : {
    filePath: N,
    displayPath: h.computeDisplayPath(N)
  }, e[6] = w.filePath, e[7] = h, e[8] = N, e[9] = U) : U = e[9];
  let j;
  e[10] !== T || e[11] !== c || e[12] !== O ? (j = _e => {
    T.onHeaderModeChange(_e), O !== void 0 && c(O);
  }, e[10] = T, e[11] = c, e[12] = O, e[13] = j) : j = e[13];
  let $;
  e[14] !== T || e[15] !== j ? ($ = {
    ...T,
    onHeaderModeChange: j
  }, e[14] = T, e[15] = j, e[16] = $) : $ = e[16];
  let H;
  e[17] !== w || e[18] !== U || e[19] !== $ ? (H = {
    ...w,
    ...U,
    markdownOverlay: $
  }, e[17] = w, e[18] = U, e[19] = $, e[20] = H) : H = e[20];
  const W = H;
  let z;
  e[21] !== A || e[22] !== w.editorSnapshot || e[23] !== w.filePath || e[24] !== w.isPreviewHostUnavailable || e[25] !== T || e[26] !== I || e[27] !== P || e[28] !== M ? (z = {
    filePath: w.filePath,
    editorSnapshot: w.editorSnapshot,
    isPreviewHostUnavailable: w.isPreviewHostUnavailable,
    markdownOverlay: T,
    mermaidPreview: I,
    csvTable: A,
    svgPreview: P,
    texPreview: M
  }, e[21] = A, e[22] = w.editorSnapshot, e[23] = w.filePath, e[24] = w.isPreviewHostUnavailable, e[25] = T, e[26] = I, e[27] = P, e[28] = M, e[29] = z) : z = e[29];
  const K = f__(z);
  let G;
  e[30] !== a ? (G = _e => a(_e), e[30] = a, e[31] = G) : G = e[31];
  const Y = G;
  let Q;
  e[32] !== a ? (Q = (_e, Ee) => {
    a(st.parse(_e), Ee);
  }, e[32] = a, e[33] = Q) : Q = e[33];
  const X = Q,
    ee = n === void 0 ? void 0 : i;
  let te;
  e[34] !== s || e[35] !== X || e[36] !== Y || e[37] !== ee ? (te = {
    controllerKey: s,
    currentFilePath: ee,
    onOpenFile: Y,
    onOpenSearchMatch: X,
    onPreviewFile: Y
  }, e[34] = s, e[35] = X, e[36] = Y, e[37] = ee, e[38] = te) : te = e[38];
  const ie = j1_(te);
  let re, se;
  e[39] !== s || e[40] !== d || e[41] !== h || e[42] !== g ? (re = () => () => {
    d.releaseHandle(g), h.releaseController(s);
  }, se = [s, d, h, g], e[39] = s, e[40] = d, e[41] = h, e[42] = g, e[43] = re, e[44] = se) : (re = e[43], se = e[44]), kht(re, se);
  const oe = r && ie.isSidebarExpanded,
    le = ie.bodyElementRef;
  let ce;
  e[45] !== le ? (ce = _e => le(_e), e[45] = le, e[46] = ce) : ce = e[46];
  const ae = ce,
    de = !r;
  let ue;
  e[47] !== ie || e[48] !== W || e[49] !== oe || e[50] !== de ? (ue = w1(j0_, {
    appState: ie,
    browseOnly: !0,
    disabled: de,
    documentState: W,
    isSidebarExpanded: oe,
    navigation: void 0,
    workspaceLspToggleProps: void 0
  }), e[47] = ie, e[48] = W, e[49] = oe, e[50] = de, e[51] = ue) : ue = e[51];
  let pe;
  e[52] !== o ? (pe = w1(yp, {
    body: o
  }), e[52] = o, e[53] = pe) : pe = e[53];
  let me;
  e[54] !== ie || e[55] !== w || e[56] !== p || e[57] !== f || e[58] !== K || e[59] !== pe || e[60] !== g ? (me = w1("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: w1(B0_, {
      appState: ie,
      documentState: w,
      groupId: p,
      includeDockedSidebar: !1,
      includeHeader: !1,
      isActiveTab: f,
      noFileContent: pe,
      panel: K,
      tabId: g
    })
  }), e[54] = ie, e[55] = w, e[56] = p, e[57] = f, e[58] = K, e[59] = pe, e[60] = g, e[61] = me) : me = e[61];
  let fe;
  e[62] !== ie || e[63] !== oe ? (fe = oe ? w1(vBs, {
    browseOnly: !0,
    state: ie
  }) : null, e[62] = ie, e[63] = oe, e[64] = fe) : fe = e[64];
  let be;
  e[65] !== ae || e[66] !== me || e[67] !== fe ? (be = vXe("div", {
    ref: ae,
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: [me, fe]
  }), e[65] = ae, e[66] = me, e[67] = fe, e[68] = be) : be = e[68];
  let ge;
  return e[69] !== ue || e[70] !== be ? (ge = vXe("div", {
    "data-component": "embedded-file-viewer",
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
    children: [ue, be]
  }), e[69] = ue, e[70] = be, e[71] = ge) : ge = e[71], ge;
}
function qji(t) {
  const e = E7e(24),
    {
      appState: n
    } = t,
    i = t.startPage ? void 0 : t.filePath,
    {
      workspace: r,
      resolvedAgentReference: s
    } = _f(),
    o = ji(r, iu),
    a = ji(r, dh);
  let l;
  e[0] !== s.header.id || e[1] !== a ? (l = () => {
    a.createUntitledFileTab({
      ownerAgentId: s.header.id
    });
  }, e[0] = s.header.id, e[1] = a, e[2] = l) : l = e[2];
  const c = l,
    {
      retry: u
    } = gYe(r),
    {
      reconnectWorkspace: d
    } = OBi(r, s);
  let h;
  e[3] !== d || e[4] !== u ? (h = () => {
    u(), d({
      userInitiated: !0
    });
  }, e[3] = d, e[4] = u, e[5] = h) : h = e[5];
  const p = h,
    f = i !== void 0 && Uzl(i);
  let g;
  e[6] !== o || e[7] !== i ? (g = () => {
    const y = hJt(i);
    y && o.executeCommand(pJt, y);
  }, e[6] = o, e[7] = i, e[8] = g) : g = e[8];
  const _ = g;
  if (n.isMachineUnreachable) {
    let y;
    return e[9] !== p ? (y = w1(yp, {
      body: "The agent's machine may not be running. Send a message to restart.",
      cta: {
        label: "Retry",
        onClick: p
      }
    }), e[9] = p, e[10] = y) : y = e[10], y;
  }
  if (n.isMachineForbidden) {
    let y;
    return e[11] === Symbol.for("react.memo_cache_sentinel") ? (y = w1(yp, {
      body: "You are not authorized to access this agent's files."
    }), e[11] = y) : y = e[11], y;
  }
  if (t.startPage) {
    const S = n.sidebarMode === "files" && n.isSidebarExpanded ? void 0 : n.handleOpenFilesSidebar;
    let k;
    return e[12] !== n.handleOpenFile || e[13] !== c || e[14] !== S ? (k = w1(ZGC, {
      onBrowseFiles: S,
      onNewFile: c,
      onOpenFile: n.handleOpenFile
    }), e[12] = n.handleOpenFile, e[13] = c, e[14] = S, e[15] = k) : k = e[15], k;
  }
  if (f) {
    const y = t.text;
    let S;
    e[16] === Symbol.for("react.memo_cache_sentinel") ? (S = V5i(), e[16] = S) : S = e[16];
    let k;
    e[17] !== _ ? (k = {
      label: S,
      onClick: _
    }, e[17] = _, e[18] = k) : k = e[18];
    let w;
    return e[19] !== t.text || e[20] !== k ? (w = w1(yp, {
      body: y,
      cta: k
    }), e[19] = t.text, e[20] = k, e[21] = w) : w = e[21], w;
  }
  let b;
  return e[22] !== t.text ? (b = w1(yp, {
    body: t.text
  }), e[22] = t.text, e[23] = b) : b = e[23], b;
}
function kQC(t) {
  const e = E7e(22),
    {
      filePath: n,
      gate: i,
      onLoadFile: r
    } = t,
    {
      workspace: s
    } = _f(),
    o = ji(s, iu);
  let a;
  e[0] !== n ? (a = n !== void 0 && Uzl(n), e[0] = n, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== o || e[3] !== n ? (c = () => {
    const k = hJt(n);
    k && o.executeCommand(pJt, k);
  }, e[2] = o, e[3] = n, e[4] = c) : c = e[4];
  const u = c;
  let d;
  if (e[5] !== i.isMarkdown || e[6] !== i.sizeBytes) {
    const k = EKC(i.sizeBytes);
    d = i.isMarkdown ? D("glass.fileTab.largeFileGate.markdownMessage", "Markdown preview paused ({0})", k) : D("glass.fileTab.largeFileGate.codeMessage", "File is large ({0})", k), e[5] = i.isMarkdown, e[6] = i.sizeBytes, e[7] = d;
  } else d = e[7];
  const h = d;
  let p;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.fileTab.largeFileGate.loadFile", "Load file"), e[8] = p) : p = e[8];
  const f = p;
  let g;
  e[9] !== h ? (g = w1(yp.Header, {
    children: w1(yp.Description, {
      children: h
    })
  }), e[9] = h, e[10] = g) : g = e[10];
  let _;
  e[11] !== r ? (_ = w1(Fn, {
    onClick: r,
    variant: "outline",
    children: f
  }), e[11] = r, e[12] = _) : _ = e[12];
  let b;
  e[13] !== u || e[14] !== l ? (b = l && w1(Fn, {
    onClick: u,
    variant: "outline",
    children: V5i()
  }), e[13] = u, e[14] = l, e[15] = b) : b = e[15];
  let y;
  e[16] !== _ || e[17] !== b ? (y = w1(yp.Content, {
    children: vXe(Owc, {
      children: [_, b]
    })
  }), e[16] = _, e[17] = b, e[18] = y) : y = e[18];
  let S;
  return e[19] !== g || e[20] !== y ? (S = vXe(yp.Root, {
    children: [g, y]
  }), e[19] = g, e[20] = y, e[21] = S) : S = e[21], S;
}
var H0_,
  Fwc,
  Bwc,
  Uwc,
  W0_,
  G0_,
  q0_,
  jwc,
  z0_ = L({
    "file-tab-content.react.js"() {
      "use strict";

      E(), ntn(), Rt(), Yi(), Rr(), Sn(), A0(), Lt(), vv(), Sd(), V9i(), aPv(), bs(), k1(), CWC(), uee(), MWC(), FWC(), GWC(), JWC(), _GC(), kd(), FBi(), Yn(), S1(), Dp(), mMt(), P2t(), unn(), mJt(), C1e(), L9s(), USc(), B9s(), a3(), l_(), Xg(), gce(), Tdt(), jGC(), HGC(), JGC(), sqC(), CqC(), ekc(), Kb_(), fzC(), Qb_(), TzC(), TKC(), xKC(), C9v(), RKC(), H1_(), eXC(), rXC(), _XC(), H0_ = oQC(() => Promise.resolve().then(() => (sQC(), D0_)).then(t => ({
        default: t.GlassPdfPreview
      }))), Fwc = 1, Bwc = 2, Uwc = 4, W0_ = "Unable to render this SVG. Switch to Source to view the markup.", G0_ = "Nothing to preview in this TeX file. Switch to Source to view the markup.", q0_ = "Unable to render this TeX file. Switch to Source to view the markup.", jwc = () => {};
    }
  }),
  wQC = L({
    "gallery.css"() {}
  });
function CQC(t = Cnn) {
  return Object.values(t).flat();
}
function $wc(t, e = Cnn) {
  return CQC(e).includes(t);
}
function TQC(t = Cnn) {
  return t.components?.[0] ?? "Agent Tabs";
}
function V0_(t) {
  return t.replace(/\s/g, "").replace(/\[/g, "").replace(/\]/g, "");
}
function EQC(t, e) {
  const n = e.toLowerCase();
  return n ? Object.fromEntries(Object.entries(t).map(([i, r]) => [i, r.filter(s => s.toLowerCase().includes(n))]).filter(([, i]) => i.length > 0)) : t;
}
var K0_,
  Y0_,
  X0_,
  Cnn,
  Q0_ = L({
    "galleryCatalog.js"() {
      "use strict";

      E(), K0_ = "galleryComponentSidebarWidthPercent", Y0_ = "galleryComponentSidebarCollapsed", X0_ = "galleryActiveSection", Cnn = {
        components: ["Agent Tabs", "Buttons", "Badges", "Checkboxes", "Composer Usage Limit Bar", "Cursor Semantic Color System", "Dropdowns", "Loading Indicators", "Info Ring", "Keybinding Recorder", "Menus", "Model Name Display", "Plan Build Message", "Pretty Dialog", "Pretty Dialog (Glass)", "Scrollable Div", "Markdown", "Simple Code Render", "Conversation Density Preview", "Hover", "Tooltips", "Chat Errors", "General Errors", "Switch", "Hidden States", "Composer Warning Popup", "Status Indicator", "System Notifications", "Spinning Loader", "Project tab lists"],
        playgrounds: ["Browser Tools", "Color Tokens", "Icon Gallery", "Notifications", "Controlled Terminal", "Ian Dev", "Cursor Tab UI", "Background Composer Components", "Branch Pull Requests", "File Checked In Status"],
        experiments: ["Mention Demo", "Scrollable AI Input Box", "Everything Search", "Outline Model Playground", "Cursor Disk KV", "Test Bidi", "Cursor InProductEducation", "Ian Background Composer", "Cloud Agent Artifacts", "Cloud Agent Artifacts Markdown Renderer", "Hello World", "Model Picker React", "React Transcript", "Webview Devtools", "Worker Interval", "React Portal Demo"],
        wip: ["Composer", "Anyrun Setup UI"],
        debug: ["getUnrepeatedFileNames Test", "Scrollable Div Stable Scroll", "Composer Data Handle", "Reactive Storage Devtool", "Diff Source Registry Debug", "Inline Diff Service Debug"]
      };
    }
  });
import { jsx as IQC } from "./react-runtime/react/esm-jsx-runtime-production.js";