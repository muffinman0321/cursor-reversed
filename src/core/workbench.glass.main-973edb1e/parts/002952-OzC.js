async function OzC(t, e) {
  if (t.scheme === Mt.file) return {
    kind: "ready",
    uri: t
  };
  const n = await LzC(t, e);
  if (n.kind !== "read") return n;
  const i = new Bse();
  i.update(t.toString());
  const r = st.joinPath(e.environmentService.cacheHome, uy_, i.digest(), Ta(t));
  try {
    await e.fileService.writeFile(r, n.content);
  } catch (s) {
    return {
      kind: "writeFailed",
      error: s
    };
  }
  return {
    kind: "ready",
    uri: r
  };
}
function FzC(t, e) {
  switch (e.kind) {
    case "unavailable":
      return D("glassOpenInBrowserRemoteUnavailable", "Can't open {0} in the browser because the remote machine isn't connected. Try again once it reconnects.", t);
    case "writeFailed":
      return D("glassOpenInBrowserWriteFailed", "Can't open {0} in the browser because a local copy couldn't be saved.", t);
    case "readFailed":
      switch (ly_(e.error)) {
        case Ude.FILE_NOT_FOUND:
          return D("glassOpenInBrowserNotFound", "Can't open {0} in the browser because it no longer exists.", t);
        case Ude.FILE_PERMISSION_DENIED:
          return D("glassOpenInBrowserPermissionDenied", "Can't open {0} in the browser because you don't have permission to read it.", t);
        case Ude.FILE_TOO_LARGE:
          return D("glassOpenInBrowserTooLarge", "Can't open {0} in the browser because it's too large to copy from the remote machine.", t);
        default:
          return D("glassOpenInBrowserReadFailed", "Can't open {0} in the browser because it couldn't be read from the remote machine.", t);
      }
  }
}
async function BzC(t, e) {
  const n = t.uri,
    i = e.get(Jp).getActiveAgentId(),
    r = {
      tabPersistenceService: dg(t.editorPanelWorkspace, dh),
      cursorAuthenticationService: e.get(ts),
      fileService: e.get(a_),
      environmentService: e.get(jC),
      notificationService: e.get(el),
      workspaceConnectionService: e.get(_ie),
      logService: e.get(Lc)
    },
    s = await OzC(n, r);
  if (s.kind !== "ready") {
    s.kind !== "unavailable" && r.logService.warn(`[Glass] Open in Browser failed for ${n.toString()}: ${sg(s.error)}`), r.notificationService.notify({
      severity: ii.Error,
      message: FzC(Ta(n), s)
    });
    return;
  }
  r.tabPersistenceService.createBrowserTab({
    url: s.uri.toString(),
    focusOmnibar: !1,
    ...(i ? {
      ownerAgentId: i
    } : {}),
    transient: wtc(r.cursorAuthenticationService)
  });
}
var cy_,
  uy_,
  dy_,
  hy_,
  py_ = L({
    "glass-file-tree-open-in-browser.js"() {
      "use strict";

      E(), _I(), vv(), YDe(), Cu(), xc(), Xn(), fo(), bi(), yy(), Ve(), Yi(), Rr(), Sn(), Lt(), gv(), Rs(), Wpe(), Ctc(), WO(), dx(), cy_ = new Set([Mt.file, Mt.vscodeRemote, Mt.cursorWorker]), uy_ = "HtmlBrowserSnapshots", dy_ = 15e3, hy_ = 50 * _A.MB;
    }
  });
function UzC(t, e) {
  const n = e ? "explorer.copyRelativePathSeparator" : "explorer.copyPathSeparator",
    i = t.getValue(n);
  return i === "/" || i === "\\" ? i : void 0;
}
async function _kc(t) {
  const e = UzC(t.configurationService, t.relative),
    n = t.labelService.getUriLabel(t.resource, {
      relative: t.relative,
      noPrefix: !0,
      separator: e
    });
  await t.clipboardService.writeText(n);
}
var my_ = L({
  "glass-file-tree-copy-path-utils.js"() {
    "use strict";

    E();
  }
});
function jzC(t) {
  return !t.isDirectory && h5s(t);
}
async function $zC(t, e) {
  const n = e.get(a_);
  for (const i of t.uris) {
    try {
      if ((await n.stat(i)).isDirectory) continue;
    } catch {
      continue;
    }
    iYg(e, i);
  }
}
async function HzC(t, e) {
  const n = e.get(el);
  await _kc({
    resource: t.uri,
    relative: !0,
    clipboardService: e.get(Sb),
    configurationService: e.get(bL),
    labelService: e.get(mPt)
  }), n.notify({
    severity: ii.Info,
    message: D("glassFileTreeCopiedRelativePath", "Copied path to clipboard"),
    id: lm.copyDiffPath
  });
}
async function WzC(t, e) {
  const n = e.get(el);
  await _kc({
    resource: t.uri,
    relative: !1,
    clipboardService: e.get(Sb),
    configurationService: e.get(bL),
    labelService: e.get(mPt)
  }), n.notify({
    severity: ii.Info,
    message: D("glassFileTreeCopiedPath", "Copied path to clipboard"),
    id: lm.copyDiffPath
  });
}
async function GzC(t, e) {
  const n = e.get(Q2t),
    i = e.get(Sb),
    r = e.get(el),
    s = ksc({
      fileUri: t.uri,
      scmService: n
    });
  s && (await i.writeText(s), r.notify({
    severity: ii.Info,
    message: D("glassFileTreeCopiedCursorComLink", "Copied URL to clipboard"),
    id: lm.copyCursorComLink
  }));
}
var qzC = L({
  "glass-file-tree-reference-actions.js"() {
    "use strict";

    E(), ntn(), Lt(), vv(), Zie(), V9i(), S1(), KO(), ytn(), xc(), dy(), my_(), qmc();
  }
});
async function zzC(t, e) {
  const n = e.get(fre),
    i = e.get(a_),
    r = e.get(el),
    s = e.get(YBe),
    o = _8(t.uri),
    a = Dc(t.uri),
    l = await n.input({
      title: D("glassFileTreeRename", "Rename"),
      value: o,
      validateInput: async d => {
        const h = d.trim();
        if (!h) return D("glassFileTreeRenameEmpty", "Name cannot be empty");
        if (h.includes("/") || h.includes("\\")) return D("glassFileTreeRenameSep", "Name cannot contain path separators");
      }
    });
  if (l === void 0) return;
  const c = l.trim();
  if (c === o) return;
  const u = js(a, c);
  try {
    if ((await i.exists(u)) && !s.extUri.isEqual(t.uri, u)) {
      r.notify({
        severity: ii.Error,
        message: D("glassFileTreeRenameExists", "A file or folder '{0}' already exists at this location.", c),
        id: lm.fileTreeAlreadyExists
      });
      return;
    }
    await LFn(e, [new uB(t.uri, u)], {
      undo: D("glassFileTreeRenameUndo", "Rename {0}", o),
      progress: D("glassFileTreeRenaming", "Renaming\u2026")
    });
  } catch (d) {
    r.error(sg(d));
    return;
  }
  try {
    await jmc(HO(i0), {
      sourceUriString: t.uri.toString(),
      targetUriString: u.toString()
    });
  } catch (d) {
    Sr(d);
  }
}
var VzC = L({
    "glass-file-tree-rename.js"() {
      "use strict";

      E(), jYe(), bi(), Rr(), Wj(), Lt(), zd(), WO(), vv(), xc(), dy(), Odt(), fPt();
    }
  }),
  fy_,
  bkc,
  gy_,
  vy_,
  _y_,
  ykc,
  by_,
  yy_,
  Sy_,
  ky_ = L({
    "glass-file-tree-context-handlers.js"() {
      "use strict";

      E(), Lt(), ny_(), qmc(), PzC(), NzC(), py_(), qzC(), VzC(), fy_ = {
        kind: "handler",
        id: "addToChat",
        label: D("glassFileTreeAddToChat", "Add to Chat"),
        run: $zC,
        visible: jzC
      }, bkc = {
        kind: "handler",
        id: "openInBrowser",
        label: D("glassFileTreeOpenInBrowser", "Open in Browser"),
        run: BzC,
        visible: ay_
      }, gy_ = {
        kind: "handler",
        id: "copyPath",
        label: D("copyPath", "Copy Path"),
        run: WzC
      }, vy_ = {
        kind: "handler",
        id: "copyRelativePath",
        label: D("glassCopyRelativePath", "Copy Relative Path"),
        run: HzC
      }, _y_ = {
        kind: "handler",
        id: "copyCursorComLink",
        label: D("glassCopyCursorComLink", "Copy cursor.com link"),
        run: GzC
      }, ykc = [{
        kind: "handler",
        id: "createFile",
        label: D("glassFileTreeCreateFileLabel", "New File"),
        run: ESC,
        visible: h5s,
        disabled: et_
      }, {
        kind: "handler",
        id: "createFolder",
        label: D("glassFileTreeCreateFolderLabel", "New Folder"),
        run: ISC,
        visible: h5s,
        disabled: et_
      }], by_ = [{
        kind: "handler",
        id: "cut",
        label: D("cut", "Cut"),
        run: IzC
      }, {
        kind: "handler",
        id: "copy",
        label: D("copy", "Copy"),
        run: xzC
      }, {
        kind: "handler",
        id: "paste",
        label: D("paste", "Paste"),
        run: AzC
      }], yy_ = {
        kind: "handler",
        id: "download",
        label: D("glassFileTreeDownload", "Download"),
        run: DzC,
        visible: MzC
      }, Sy_ = [{
        kind: "handler",
        id: "rename",
        label: D("rename", "Rename"),
        run: zzC
      }, {
        kind: "handler",
        id: "delete",
        label: D("delete", "Delete"),
        run: RzC
      }];
    }
  });
function wy_(t) {
  const e = t.uri.scheme;
  return e === Mt.file || e === Mt.vscodeRemote;
}
function Cy_(t) {
  return wy_(t) && t.uris.length === 1;
}
function KzC(t) {
  if (!wy_(t)) return !1;
  const e = dg(t.activeWorkspace, Q2t);
  return $6v({
    fileUri: t.uri,
    scmService: e
  });
}
function YzC(t) {
  return Hxs(t.uri);
}
function Ty_(t, e) {
  return t.kind === "separator" ? !0 : t.kind === "nativeCommand" || t.kind === "handler" ? t.visible ? t.visible(e) : !0 : !1;
}
function cXe(t, e) {
  if (t.kind === "separator") return !1;
  try {
    return t.disabled ? t.disabled(e) : !1;
  } catch (n) {
    return Sr(n), !0;
  }
}
function Skc(t) {
  return Ay_.filter(e => Ty_(e, t));
}
function XzC(t) {
  return kkc(t).filter(e => e.kind === "separator" || !Iy_.has(e.id));
}
function kkc(t) {
  return Ey_(Ckc, t);
}
function Ey_(t, e) {
  const n = t.filter(s => Ty_(s, e)),
    i = [];
  let r = !0;
  for (const s of n) s.kind === "separator" ? !r && i.length > 0 && (i.push(s), r = !0) : (i.push(s), r = !1);
  for (; i.length && i[i.length - 1].kind === "separator";) i.pop();
  return i;
}
function wkc(t) {
  const e = [[]];
  for (const n of t) n.kind === "separator" ? e.push([]) : e[e.length - 1].push(n);
  return e.filter(n => n.length > 0);
}
async function Q9s(t, e) {
  try {
    await e(Umc(t.activeWorkspace));
  } catch (n) {
    Sr(n);
  }
}
async function QzC(t, e, n) {
  if (t.kind !== "separator" && !cXe(t, e)) {
    if (t.kind === "nativeCommand") {
      try {
        await n.executeCommand(t.commandId, e.uri);
      } catch (i) {
        Sr(i);
      }
      return;
    }
    return Q9s(e, i => t.run(e, i));
  }
}
async function mnn(t, e, n, i, r) {
  return i.setActiveAgentId(r), QzC(t, e, n);
}
var Iy_,
  xy_,
  Ckc,
  Ay_,
  uXe = L({
    "glass-file-tree-context-menu.js"() {
      "use strict";

      E(), ntn(), bi(), Yi(), V9i(), WO(), ky_(), fPt(), mJt(), Iy_ = new Set(["createFile", "createFolder"]), xy_ = [fy_, {
        kind: "separator",
        id: "sep-between-add-to-chat-and-reveal"
      }, {
        kind: "nativeCommand",
        id: "revealInOs",
        label: V5i(),
        commandId: pJt,
        visible: YzC
      }, bkc], Ckc = [...xy_, {
        kind: "separator",
        id: "sep-after-navigation"
      }, ...ykc, {
        kind: "separator",
        id: "sep-after-create"
      }, {
        ...gy_,
        visible: Cy_
      }, {
        ...vy_,
        visible: Cy_
      }, {
        ..._y_,
        visible: t => KzC(t) && t.uris.length === 1
      }, {
        kind: "separator",
        id: "sep-after-copypath"
      }, ...by_, {
        kind: "separator",
        id: "sep-after-clipboard"
      }, yy_, {
        kind: "separator",
        id: "sep-after-download"
      }, ...Sy_], Ay_ = [...ykc];
    }
  });
import { c as Tkc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ZzC, useState as JzC, useSyncExternalStore as eVC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Tee, jsxs as dji, Fragment as tVC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nVC({
  installedExtensionIds: t,
  keybindingStyle: e
}) {
  return Ikc.filter(n => n.value === e ? !0 : t === void 0 ? n.value === "default" : Rx0(n.value, t));
}
function iVC(t) {
  const e = Tkc(11),
    {
      activeMode: n,
      onSelectMode: i
    } = t;
  let r;
  e[0] !== n ? (r = xkc.find(u => u.value === n)?.label ?? "Unified", e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== s ? (o = Tee(mn.SubMenuTrigger, {
    trailing: s,
    children: "Layout"
  }), e[2] = s, e[3] = o) : o = e[3];
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = xkc.map(rVC), e[4] = a) : a = e[4];
  let l;
  e[5] !== n || e[6] !== i ? (l = Tee(mn.SubMenuContent, {
    "aria-label": "Layout",
    maxWidth: kI,
    minWidth: GM,
    children: Tee(mn.RadioGroup, {
      "aria-label": "Layout",
      onValueChange: i,
      value: n,
      children: a
    })
  }), e[5] = n, e[6] = i, e[7] = l) : l = e[7];
  let c;
  return e[8] !== o || e[9] !== l ? (c = dji(mn.SubMenu, {
    children: [o, l]
  }), e[8] = o, e[9] = l, e[10] = c) : c = e[10], c;
}
function rVC(t) {
  return Tee(mn.RadioItem, {
    closeOnSelect: !0,
    value: t.value,
    children: t.label
  }, t.value);
}
function Ekc(t) {
  const e = Tkc(63),
    {
      currentFilePath: n,
      showEditingPreferences: i,
      showDiffViewMode: r,
      showDiffIgnoreWhitespace: s,
      showDiffWordWrap: o,
      showAutoSave: a,
      showFormatOnSave: l,
      showGitBlame: c,
      showLineNumbers: u,
      showWordWrap: d
    } = t,
    h = i === void 0 ? !0 : i,
    p = r === void 0 ? !1 : r,
    f = s === void 0 ? !1 : s,
    g = o === void 0 ? !1 : o,
    _ = a === void 0 ? !0 : a,
    b = l === void 0 ? !0 : l,
    y = c === void 0 ? !1 : c,
    S = u === void 0 ? !0 : u,
    k = d === void 0 ? !0 : d,
    {
      workspace: w
    } = _f(),
    T = Qe(gT);
  let I;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    key: Uh.EDITOR_PREFERENCES,
    defaultValue: jle,
    decode: pye
  }, e[0] = I) : I = e[0];
  const [A, P] = bN(I);
  let M;
  e: {
    if (!n) {
      M = void 0;
      break e;
    }
    try {
      let De;
      e[1] !== n ? (De = st.parse(n), e[1] = n, e[2] = De) : De = e[2], M = De;
    } catch {
      M = void 0;
    }
  }
  const N = M;
  let O;
  e[3] !== T ? (O = De => {
    const Re = T.onDidChangeAutoSaveConfiguration(De);
    return () => Re.dispose();
  }, e[3] = T, e[4] = O) : O = e[4];
  const U = O;
  let j;
  e[5] !== N || e[6] !== T ? (j = () => T.getAutoSaveMode(N).mode !== 0, e[5] = N, e[6] = T, e[7] = j) : j = e[7];
  const $ = j,
    H = eVC(U, $, $);
  let W;
  e[8] !== H || e[9] !== A.autoSaveEnabled ? (W = Eog(A.autoSaveEnabled, H), e[8] = H, e[9] = A.autoSaveEnabled, e[10] = W) : W = e[10];
  const z = W,
    K = ji(w, _Ee);
  let G;
  e: {
    if (!N) {
      G = void 0;
      break e;
    }
    let De;
    e[11] !== N || e[12] !== K ? (De = K.guessLanguageIdByFilepathOrFirstLine(N), e[11] = N, e[12] = K, e[13] = De) : De = e[13];
    const Me = De ?? void 0;
    let Fe;
    e[14] !== N || e[15] !== Me ? (Fe = {
      resource: N,
      overrideIdentifier: Me
    }, e[14] = N, e[15] = Me, e[16] = Fe) : Fe = e[16], G = Fe;
  }
  const Y = G,
    [Q, X] = Xgc(w, "editor.formatOnSave", !1, Y),
    [ee, te] = Xgc(w, "git.blame.editorDecoration.enabled", !1);
  let ie;
  e[17] !== P ? (ie = De => P(Re => ({
    ...Re,
    lineNumbersVisible: De
  })), e[17] = P, e[18] = ie) : ie = e[18];
  const re = ie;
  let se;
  e[19] !== P ? (se = De => P(Re => ({
    ...Re,
    wordWrapEnabled: De
  })), e[19] = P, e[20] = se) : se = e[20];
  const oe = se;
  let le;
  e[21] !== P ? (le = De => P(Re => ({
    ...Re,
    autoSaveEnabled: De
  })), e[21] = P, e[22] = le) : le = e[22];
  const ce = le;
  let ae;
  e[23] !== P ? (ae = De => P(Re => ({
    ...Re,
    diffViewMode: De
  })), e[23] = P, e[24] = ae) : ae = e[24];
  const de = ae;
  let ue;
  e[25] !== P ? (ue = De => P(Re => ({
    ...Re,
    diffIgnoreWhitespace: De
  })), e[25] = P, e[26] = ue) : ue = e[26];
  const pe = ue;
  let me;
  e[27] !== P ? (me = De => P(Re => ({
    ...Re,
    diffWordWrap: De
  })), e[27] = P, e[28] = me) : me = e[28];
  const fe = me,
    be = A.diffViewMode ?? "unified",
    ge = A.diffIgnoreWhitespace ?? !1,
    _e = A.diffWordWrap ?? !1,
    Ee = S || k || y || _ || b || p || f || g;
  let ye;
  e[29] !== be || e[30] !== ge || e[31] !== _e || e[32] !== z || e[33] !== Q || e[34] !== ee || e[35] !== de || e[36] !== ce || e[37] !== pe || e[38] !== fe || e[39] !== re || e[40] !== oe || e[41] !== A.lineNumbersVisible || e[42] !== A.wordWrapEnabled || e[43] !== X || e[44] !== te || e[45] !== _ || e[46] !== f || e[47] !== p || e[48] !== g || e[49] !== b || e[50] !== y || e[51] !== S || e[52] !== Ee || e[53] !== k ? (ye = Ee && dji(mn.Section, {
    children: [S && Tee(mn.SwitchItem, {
      checked: A.lineNumbersVisible,
      onChange: re,
      children: "Line Numbers"
    }), k && Tee(mn.SwitchItem, {
      checked: A.wordWrapEnabled,
      onChange: oe,
      children: "Word Wrap"
    }), y && Tee(mn.SwitchItem, {
      checked: ee,
      onChange: te,
      children: "Git Blame"
    }), _ && Tee(mn.SwitchItem, {
      checked: z,
      onChange: ce,
      children: "Auto Save"
    }), b && Tee(mn.SwitchItem, {
      checked: Q,
      onChange: X,
      children: "Format on Save"
    }), p && Tee(iVC, {
      activeMode: be,
      onSelectMode: de
    }), f && Tee(mn.SwitchItem, {
      checked: ge,
      onChange: pe,
      children: "Ignore Whitespace"
    }), g && Tee(mn.SwitchItem, {
      checked: _e,
      onChange: fe,
      children: "Word Wrap"
    })]
  }), e[29] = be, e[30] = ge, e[31] = _e, e[32] = z, e[33] = Q, e[34] = ee, e[35] = de, e[36] = ce, e[37] = pe, e[38] = fe, e[39] = re, e[40] = oe, e[41] = A.lineNumbersVisible, e[42] = A.wordWrapEnabled, e[43] = X, e[44] = te, e[45] = _, e[46] = f, e[47] = p, e[48] = g, e[49] = b, e[50] = y, e[51] = S, e[52] = Ee, e[53] = k, e[54] = ye) : ye = e[54];
  let Te;
  e[55] !== A.cursorTabEnabled || e[56] !== A.keybindings || e[57] !== P || e[58] !== h ? (Te = h && Tee(oVC, {
    cursorTabEnabled: A.cursorTabEnabled ?? !0,
    keybindingStyle: A.keybindings,
    setPrefs: P
  }), e[55] = A.cursorTabEnabled, e[56] = A.keybindings, e[57] = P, e[58] = h, e[59] = Te) : Te = e[59];
  let Ce;
  return e[60] !== ye || e[61] !== Te ? (Ce = dji(tVC, {
    children: [ye, Te]
  }), e[60] = ye, e[61] = Te, e[62] = Ce) : Ce = e[62], Ce;
}
function sVC({
  extensionManagementService: t
}) {
  const [e, n] = JzC();
  return ZzC(() => {
    let i = !1,
      r = 0,
      s = 0;
    const o = async () => {
      const c = ++r;
      try {
        const u = await t.getInstalled();
        if (i || c < s) return;
        s = c;
        const d = new Set(u.map(h => am.toKey(h.identifier.id)));
        n({
          extensionManagementService: t,
          installedExtensionIds: d
        });
      } catch {}
    };
    o();
    const a = t.onDidInstallExtensions(() => {
        o();
      }),
      l = t.onDidUninstallExtension(() => {
        o();
      });
    return () => {
      i = !0, a.dispose(), l.dispose();
    };
  }, [t]), e?.extensionManagementService === t ? e.installedExtensionIds : void 0;
}
function oVC(t) {
  const e = Tkc(24),
    {
      cursorTabEnabled: n,
      keybindingStyle: i,
      setPrefs: r
    } = t,
    s = Qe(hL),
    o = Qe(ia);
  let a;
  e[0] !== s ? (a = {
    extensionManagementService: s
  }, e[0] = s, e[1] = a) : a = e[1];
  const l = sVC(a);
  let c;
  e[2] !== r ? (c = w => r(T => ({
    ...T,
    keybindings: w
  })), e[2] = r, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== o || e[5] !== r ? (d = w => {
    r(T => ({
      ...T,
      cursorTabEnabled: w
    })), o.setApplicationUserPersistentStorage("cppEnabled", w);
  }, e[4] = o, e[5] = r, e[6] = d) : d = e[6];
  const h = d;
  let p;
  e[7] !== l || e[8] !== i ? (p = nVC({
    installedExtensionIds: l,
    keybindingStyle: i
  }), e[7] = l, e[8] = i, e[9] = p) : p = e[9];
  const f = p;
  let g;
  e[10] !== i ? (g = Ikc.find(w => w.value === i)?.label ?? "Default", e[10] = i, e[11] = g) : g = e[11];
  const _ = g,
    b = f.length > 1;
  let y;
  e[12] !== _ || e[13] !== u || e[14] !== i || e[15] !== b || e[16] !== f ? (y = b && dji(mn.SubMenu, {
    children: [Tee(mn.SubMenuTrigger, {
      trailing: _,
      children: "Keybindings"
    }), Tee(mn.SubMenuContent, {
      "aria-label": "Keybinding style",
      maxWidth: kI,
      minWidth: GM,
      children: Tee(mn.RadioGroup, {
        "aria-label": "Keybinding style",
        onValueChange: u,
        value: i,
        children: f.map(aVC)
      })
    })]
  }), e[12] = _, e[13] = u, e[14] = i, e[15] = b, e[16] = f, e[17] = y) : y = e[17];
  let S;
  e[18] !== n || e[19] !== h ? (S = Tee(mn.SwitchItem, {
    checked: n,
    onChange: h,
    children: "Cursor Tab"
  }), e[18] = n, e[19] = h, e[20] = S) : S = e[20];
  let k;
  return e[21] !== y || e[22] !== S ? (k = dji(mn.Section, {
    children: [y, S]
  }), e[21] = y, e[22] = S, e[23] = k) : k = e[23], k;
}
function aVC(t) {
  return Tee(mn.RadioItem, {
    closeOnSelect: !0,
    value: t.value,
    children: t.label
  }, t.value);
}
var Ikc,
  xkc,
  Akc = L({
    "editor-preferences-menu-items.react.js"() {
      "use strict";

      E(), YDe(), Rt(), Sn(), By(), M0(), Ja(), ZI(), Xx(), F_(), G8i(), HF(), Yn(), fme(), Xg(), Ikc = [{
        value: "default",
        label: "Default"
      }, {
        value: "vim",
        label: "Vim"
      }, {
        value: "emacs",
        label: "Emacs"
      }], xkc = [{
        value: "unified",
        label: "Unified"
      }, {
        value: "split",
        label: "Split"
      }];
    }
  });
function Rkc(t, e) {
  return t.toastKey === e.toastKey && t.workspaceId === e.workspaceId;
}
var Ry_,
  Z9s,
  Py_,
  My_ = L({
    "glass-extension-notification-buffer-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), Ry_ = 100, Z9s = gl("glassExtensionNotificationBufferService"), Py_ = class extends at {
        constructor() {
          super(...arguments), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._notifications = [];
        }
        get count() {
          return this._notifications.length;
        }
        get notifications() {
          return this._notifications;
        }
        upsert(t, e) {
          const n = this._notifications.findIndex(i => Rkc(i, e));
          if (n !== -1) {
            const i = this._notifications[n],
              r = [...this._notifications];
            r[n] = {
              toastKey: e.toastKey,
              workspaceId: e.workspaceId,
              severity: t.severity,
              message: t.message,
              sourceLabel: t.source ?? "",
              sourceId: t.sourceId ?? "",
              actions: t.actions,
              close: () => t.close(),
              timestamp: i.timestamp
            }, this._notifications = r;
          } else {
            const i = {
              toastKey: e.toastKey,
              workspaceId: e.workspaceId,
              severity: t.severity,
              message: t.message,
              sourceLabel: t.source ?? "",
              sourceId: t.sourceId ?? "",
              actions: t.actions,
              close: () => t.close(),
              timestamp: Date.now()
            };
            if (this._notifications.length >= Ry_) {
              let r = 0;
              for (let o = 1; o < this._notifications.length; o++) this._notifications[o].timestamp < this._notifications[r].timestamp && (r = o);
              const s = [...this._notifications];
              s.splice(r, 1), s.push(i), this._notifications = s;
            } else this._notifications = [...this._notifications, i];
          }
          this._onDidChange.fire();
        }
        evict(t) {
          const e = this._notifications.findIndex(i => Rkc(i, t));
          if (e === -1) return;
          const n = [...this._notifications];
          n.splice(e, 1), this._notifications = n, this._onDidChange.fire();
        }
        evictWorkspace(t) {
          const e = this._notifications.filter(n => n.workspaceId !== t);
          e.length !== this._notifications.length && (this._notifications = e, this._onDidChange.fire());
        }
        dismiss(t) {
          const e = this._notifications.findIndex(r => Rkc(r, t));
          if (e === -1) return;
          const n = this._notifications[e],
            i = [...this._notifications];
          i.splice(e, 1), this._notifications = i, this._onDidChange.fire(), n.close?.();
        }
        dismissAll() {
          const t = this._notifications;
          this._notifications = [], this._onDidChange.fire();
          for (const e of t) e.close?.();
        }
      }, Cn(Z9s, Py_, 0, 1);
    }
  });
async function lVC(t, e) {
  await dg(t, eb).open(st.parse(e), {
    allowCommands: !0
  });
}
async function cVC(t, e, n, i) {
  try {
    await tdc(t, n, r => lVC(r, i));
  } catch (r) {
    e.error(r);
  }
}
var uVC = L({
  "glass-notification-command-link.js"() {
    "use strict";

    E(), Sn(), WO(), Bb(), rdc();
  }
});
import { c as dVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Dy_() {
  const t = dVC(3),
    e = Qe(i0),
    n = Qe(el);
  let i;
  return t[0] !== n || t[1] !== e ? (i = (r, s) => {
    cVC(e, n, r, s);
  }, t[0] = n, t[1] = e, t[2] = i) : i = t[2], i;
}
var Ny_ = L({
  "use-glass-notification-link-handler.react.js"() {
    "use strict";

    E(), zd(), uVC(), xc(), Yn();
  }
});
function hVC(t) {
  return t instanceof xQt && t.keepOpen;
}
function Ly_(t, e, n) {
  const i = e ? {
    dispose: () => e()
  } : void 0;
  Promise.resolve(t.action.run(i)).then(() => {
    t.closeOnRun && !hVC(t.action) && e && e();
  }).catch(r => {
    n.error(r);
  });
}
var Oy_ = L({
  "glass-notification-actions.js"() {
    "use strict";

    E(), AQt();
  }
});
import { c as pVC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Pkc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fy_(t) {
  const e = pVC(13),
    {
      linkedText: n,
      onOpenLink: i,
      size: r,
      color: s,
      presentation: o
    } = t,
    a = r === void 0 ? "md" : r,
    l = s === void 0 ? "primary" : s,
    c = o === void 0 ? "default" : o;
  let u;
  e[0] !== c ? (u = c === "toast-title" ? "ui-toast-title" : c === "popover-message" ? "glass-euugli glass-1mzt3pk" : void 0, e[0] = c, e[1] = u) : u = e[1];
  let d;
  if (e[2] !== n.nodes || e[3] !== i) {
    let p;
    e[5] !== i ? (p = (f, g) => typeof f == "string" ? Pkc("span", {
      children: f
    }, g) : Pkc("button", {
      className: "glass-t0psk2 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-11uy3zx glass-cbvgeq glass-1j8k97r glass-879x22 glass-jbqb8w glass-18o3ruo glass-l1v4ol glass-1ypdohk glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1i21sxh glass-ujl8zx glass-103ni3b",
      "data-component": "glass-notification-link",
      onClick: () => i(f.href),
      title: f.title ?? f.href,
      type: "button",
      children: f.label
    }, `${f.href}-${g}`), e[5] = i, e[6] = p) : p = e[6], d = n.nodes.map(p), e[2] = n.nodes, e[3] = i, e[4] = d;
  } else d = e[4];
  let h;
  return e[7] !== l || e[8] !== c || e[9] !== a || e[10] !== u || e[11] !== d ? (h = Pkc(Jt, {
    as: "span",
    className: u,
    color: l,
    "data-component": "glass-notification-linked-text",
    "data-presentation": c,
    size: a,
    weight: "regular",
    children: d
  }), e[7] = l, e[8] = c, e[9] = a, e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
var By_ = L({
  "glass-notification-linked-text.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as Mkc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as xEe, jsxs as hji } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mVC(t) {
  const e = Mkc(21),
    {
      children: n,
      notifications: i,
      notificationService: r,
      onDismiss: s,
      onDismissAll: o,
      onOpenChange: a,
      open: l
    } = t;
  let c;
  e[0] !== r ? (c = (S, k) => {
    Ly_({
      action: S,
      closeOnRun: !0
    }, k, r);
  }, e[0] = r, e[1] = c) : c = e[1];
  const u = c;
  let d;
  if (e[2] !== i) {
    d = new Map();
    for (const S of i) {
      const k = S.sourceLabel || "Extension",
        w = d.get(k);
      w ? w.push(S) : d.set(k, [S]);
    }
    e[2] = i, e[3] = d;
  } else d = e[3];
  const h = d;
  let p;
  e[4] !== n ? (p = xEe(mn.Trigger, {
    children: n
  }), e[4] = n, e[5] = p) : p = e[5];
  let f;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (f = xEe(Jt, {
    size: "sm",
    weight: "medium",
    children: "Notifications"
  }), e[6] = f) : f = e[6];
  let g;
  e[7] !== o ? (g = hji("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l",
    children: [f, xEe(Fn, {
      onClick: o,
      size: "sm",
      variant: "ghost",
      children: "Dismiss All"
    })]
  }), e[7] = o, e[8] = g) : g = e[8];
  let _;
  e[9] !== h || e[10] !== u || e[11] !== s ? (_ = [...h.entries()].map(S => {
    const [k, w] = S;
    return xEe(mn.Section, {
      title: k,
      children: w.map(T => xEe(fVC, {
        notification: T,
        onDismiss: s,
        onRunAction: u
      }, `${T.workspaceId}:${T.toastKey}`))
    }, k);
  }), e[9] = h, e[10] = u, e[11] = s, e[12] = _) : _ = e[12];
  let b;
  e[13] !== g || e[14] !== _ ? (b = xEe(mn.Content, {
    "aria-label": "Extension Notifications",
    header: g,
    maxHeight: "400px",
    maxWidth: "400px",
    minWidth: "400px",
    children: _
  }), e[13] = g, e[14] = _, e[15] = b) : b = e[15];
  let y;
  return e[16] !== a || e[17] !== l || e[18] !== p || e[19] !== b ? (y = hji(mn, {
    onOpenChange: a,
    open: l,
    children: [p, b]
  }), e[16] = a, e[17] = l, e[18] = p, e[19] = b, e[20] = y) : y = e[20], y;
}
function fVC(t) {
  const e = Mkc(34),
    {
      notification: n,
      onDismiss: i,
      onRunAction: r
    } = t;
  let s;
  e[0] !== n.actions?.primary ? (s = n.actions?.primary ?? [], e[0] = n.actions?.primary, e[1] = s) : s = e[1];
  const o = s,
    a = Dy_();
  let l;
  e[2] !== n.workspaceId || e[3] !== a ? (l = P => {
    a(n.workspaceId, P);
  }, e[2] = n.workspaceId, e[3] = a, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== n || e[6] !== i ? (u = () => {
    i(n);
  }, e[5] = n, e[6] = i, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "glass--default-marker glass-78zum5 glass-1cy8zhl glass-ehausa glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l"
  }, e[8] = h) : h = e[8];
  let p;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {},
    1: {
      className: "glass-13v7rt4"
    }
  }, e[9] = p) : p = e[9];
  const f = p[(n.severity === ii.Error) << 0],
    g = jy_[n.severity];
  let _;
  e[10] !== g ? (_ = xEe($t, {
    name: g,
    rootStyle: Uy_.severityIcon,
    size: 14
  }), e[10] = g, e[11] = _) : _ = e[11];
  let b;
  e[12] !== f || e[13] !== _ ? (b = xEe("span", {
    ...f,
    children: _
  }), e[12] = f, e[13] = _, e[14] = b) : b = e[14];
  let y;
  e[15] !== c || e[16] !== n.message.linkedText ? (y = xEe(Fy_, {
    linkedText: n.message.linkedText,
    onOpenLink: c,
    presentation: "popover-message",
    size: "sm"
  }), e[15] = c, e[16] = n.message.linkedText, e[17] = y) : y = e[17];
  let S;
  e[18] !== y || e[19] !== b ? (S = hji("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
    children: [b, y]
  }), e[18] = y, e[19] = b, e[20] = S) : S = e[20];
  let k;
  e[21] !== n.close || e[22] !== r || e[23] !== o ? (k = o.length > 0 && xEe("div", {
    className: "glass-78zum5 glass-1a02dak glass-11twubx glass-1k5org8 glass-vi90uc",
    children: o.map(P => xEe(gVC, {
      action: P,
      close: n.close,
      onRunAction: r
    }, P.id))
  }), e[21] = n.close, e[22] = r, e[23] = o, e[24] = k) : k = e[24];
  let w;
  e[25] !== S || e[26] !== k ? (w = hji("div", {
    className: "glass-78zum5 glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-137clkk",
    children: [S, k]
  }), e[25] = S, e[26] = k, e[27] = w) : w = e[27];
  let T;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    className: "glass-2lah0s glass-g01cxk glass-118v6ou"
  }, e[28] = T) : T = e[28];
  let I;
  e[29] !== d ? (I = xEe(co, {
    "aria-label": "Dismiss notification",
    className: T.className,
    icon: "close",
    onClick: d,
    size: "sm"
  }), e[29] = d, e[30] = I) : I = e[30];
  let A;
  return e[31] !== w || e[32] !== I ? (A = hji("div", {
    ...h,
    "data-notification-row": "",
    children: [w, I]
  }), e[31] = w, e[32] = I, e[33] = A) : A = e[33], A;
}
function gVC(t) {
  const e = Mkc(7),
    {
      action: n,
      close: i,
      onRunAction: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i || e[2] !== r ? (s = () => {
    r(n, i);
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3];
  const o = s;
  let a;
  return e[4] !== n.label || e[5] !== o ? (a = xEe(Fn, {
    onClick: o,
    size: "sm",
    variant: "ghost",
    children: n.label
  }), e[4] = n.label, e[5] = o, e[6] = a) : a = e[6], a;
}
var Uy_,
  jy_,
  vVC = L({
    "extension-notification-popover.react.js"() {
      "use strict";

      E(), Rt(), Ny_(), Oy_(), xc(), By_(), Uy_ = {
        severityIcon: {
          k1xSpc: "glass-3nfvp2",
          kmuXW: "glass-2lah0s",
          kMwMTN: "glass-1heor9g",
          $$css: !0
        }
      }, jy_ = {
        [ii.Error]: "error",
        [ii.Warning]: "warning",
        [ii.Info]: "info",
        [ii.Success]: "info",
        [ii.AI]: "info",
        [ii.Ignore]: "info"
      };
    }
  });
import { c as _VC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as bVC, useSyncExternalStore as $y_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as v9n, jsxs as yVC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SVC() {
  const t = _VC(32),
    {
      workspace: e
    } = _f(),
    n = Qe(Z9s),
    i = ji(e, el);
  let r;
  t[0] !== n ? (r = O => {
    const U = n.onDidChange(O);
    return () => U.dispose();
  }, t[0] = n, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== n.count ? (o = () => n.count, t[2] = n.count, t[3] = o) : o = t[3];
  const l = $y_(s, o);
  let c;
  t[4] !== n.notifications ? (c = () => n.notifications, t[4] = n.notifications, t[5] = c) : c = t[5];
  const d = $y_(s, c),
    [h, p] = bVC(!1);
  h && l === 0 && p(!1);
  let f;
  t[6] !== n ? (f = O => n.dismiss(O), t[6] = n, t[7] = f) : f = t[7];
  const g = f;
  let _;
  t[8] !== n ? (_ = () => n.dismissAll(), t[8] = n, t[9] = _) : _ = t[9];
  const b = _;
  let y;
  e: {
    let O = !1,
      U = !1;
    for (const j of d) {
      if (j.severity === ii.Error) {
        O = !0;
        break;
      }
      j.severity === ii.Warning && (U = !0);
    }
    if (O) {
      y = "error";
      break e;
    }
    if (U) {
      y = "warning";
      break e;
    }
    y = "info";
  }
  const S = y;
  if (l === 0) return null;
  const k = `${l} extension notification${l === 1 ? "" : "s"}`;
  let w;
  t[10] !== k ? (w = v9n(to, {
    title: k
  }), t[10] = k, t[11] = w) : w = t[11];
  let T;
  t[12] !== S ? (T = v9n($t, {
    "aria-hidden": !0,
    name: S,
    size: 14
  }), t[12] = S, t[13] = T) : T = t[13];
  let I;
  t[14] !== l ? (I = v9n("span", {
    className: "glass-1wm8ruf glass-13ebx5f",
    children: l
  }), t[14] = l, t[15] = I) : I = t[15];
  let A;
  t[16] !== T || t[17] !== I ? (A = yVC("span", {
    "data-component": "file-tab-ext-notif",
    className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f",
    children: [T, I]
  }), t[16] = T, t[17] = I, t[18] = A) : A = t[18];
  let P;
  t[19] !== k || t[20] !== A ? (P = v9n(Fn, {
    "aria-label": k,
    size: "md",
    variant: "ghost",
    children: A
  }), t[19] = k, t[20] = A, t[21] = P) : P = t[21];
  let M;
  t[22] !== P || t[23] !== w ? (M = v9n(Cs, {
    content: w,
    placement: "bottom",
    children: P
  }), t[22] = P, t[23] = w, t[24] = M) : M = t[24];
  let N;
  return t[25] !== g || t[26] !== b || t[27] !== h || t[28] !== i || t[29] !== d || t[30] !== M ? (N = v9n(mVC, {
    notificationService: i,
    notifications: d,
    onDismiss: g,
    onDismissAll: b,
    onOpenChange: p,
    open: h,
    children: M
  }), t[25] = g, t[26] = b, t[27] = h, t[28] = i, t[29] = d, t[30] = M, t[31] = N) : N = t[31], N;
}
var kVC = L({
  "extension-notification-indicator.react.js"() {
    "use strict";

    E(), Rt(), Yn(), My_(), xc(), Xg(), vVC();
  }
});
function Dkc(t) {
  try {
    const e = st.parse(t);
    if (e.scheme) return e.fsPath || e.path || t;
  } catch {}
  return t;
}