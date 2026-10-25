function qna(t) {
  const e = t;
  return !!e && typeof e.getScrollPosition == "function" && typeof e.setScrollPosition == "function" && !!e.onDidChangeScroll;
}
function ayn(t, e, n) {
  for (const i of n.visibleEditorPanes) if (i.group.id === e && t.matches(i.input)) return i.getViewState();
}
function jY(t) {
  if (Pk(t)) return !1;
  const e = t;
  return st.isUri(e?.resource);
}
function sne(t) {
  if (Pk(t)) return !1;
  const e = t;
  return e?.original !== void 0 && e.modified !== void 0;
}
function lyn(t) {
  if (Pk(t)) return !1;
  const e = t;
  return !e || e.resources && !Array.isArray(e.resources) ? !1 : !!e.resources || !!e.multiDiffSource;
}
function cyn(t) {
  if (Pk(t)) return !1;
  const e = t;
  return Array.isArray(e?.resources) && e.resources.every(n => st.isUri(n));
}
function U6e(t) {
  if (Pk(t) || sne(t)) return !1;
  const e = t;
  return e?.primary !== void 0 && e.secondary !== void 0;
}
function mfh(t) {
  if (Pk(t)) return !1;
  const e = t;
  return e ? e.resource === void 0 || e.resource.scheme === Mt.untitled || e.forceUntitled === !0 : !1;
}
function RRe(t) {
  if (Pk(t)) return !1;
  const e = t;
  return st.isUri(e?.base?.resource) && st.isUri(e?.input1?.resource) && st.isUri(e?.input2?.resource) && st.isUri(e?.result?.resource);
}
function Pk(t) {
  return t instanceof Yna;
}
function Mb1(t) {
  const e = t;
  return st.isUri(e?.preferredResource);
}
function ffh(t) {
  const e = t;
  return Pk(e?.primary) && Pk(e?.secondary);
}
function zna(t) {
  const e = t;
  return Pk(e?.modified) && Pk(e?.original);
}
function gfh(t, e, n, i, r) {
  return fMr(i, [Cf({
    id: "workbench.action.openLargeFile",
    label: D(4356, null),
    run: () => {
      const s = {
        ...n,
        limits: {
          size: Number.MAX_VALUE
        }
      };
      t.openEditor(e, s);
    }
  }), Cf({
    id: "workbench.action.configureEditorLargeFileConfirmation",
    label: D(4357, null),
    run: () => r.openUserSettings({
      query: "workbench.editorLargeFileConfirmation"
    })
  })], {
    forceMessage: !0,
    forceSeverity: Wa.Warning
  });
}
function Y8t(t) {
  return Pk(t?.editor);
}
function uyn(t) {
  const e = t;
  return Y8t(t) && e?.group !== void 0;
}
function Vna(t) {
  const e = t;
  return typeof e?.groupId == "number" && Pk(e.editor);
}
function pMr(t) {
  return typeof t?.groupId == "number";
}
function vfh(t, e, n, i) {
  if (!t.isSticky(e)) return !1;
  switch (i.preventPinnedEditorClose) {
    case "keyboardAndMouse":
      return n === 2 || n === 1;
    case "mouse":
      return n === 2;
    case "keyboard":
      return n === 1;
  }
  return !1;
}
async function mMr(t, e, n) {
  return !t || !t.length ? [] : await Promise.all(t.map(async i => {
    const r = st.revive(i.fileUri);
    if (!r) {
      n.info("Cannot resolve the path because it is not valid.", i);
      return;
    }
    if (!(await e.canHandleResource(r))) {
      n.info("Cannot resolve the path because it cannot be handled", i);
      return;
    }
    let o = i.exists,
      a = i.type;
    if (typeof o != "boolean" || typeof a != "number") try {
      a = (await e.stat(r)).isDirectory ? R6.Directory : R6.Unknown, o = !0;
    } catch (c) {
      n.error(c), o = !1;
    }
    if (!o && i.openOnlyIfExists) {
      n.info("Cannot resolve the path because it does not exist", i);
      return;
    }
    if (a === R6.Directory) {
      n.info("Cannot resolve the path because it is a directory", i);
      return;
    }
    const l = {
      ...i.options,
      pinned: !0
    };
    return o ? {
      resource: r,
      options: l
    } : {
      resource: r,
      options: l,
      forceUntitled: !0
    };
  }));
}
function Mui(t) {
  const e = t;
  if (!e) return !1;
  const n = e;
  if (n.modified) return Mui(n.modified);
  const i = e;
  return !!(i.contributionsState && i.viewState && Array.isArray(i.cursorState));
}
function Dui(t) {
  return kDo(t);
}
function fMr(t, e, n) {
  const i = Vfd(t, e);
  return i.forceMessage = n?.forceMessage, i.forceSeverity = n?.forceSeverity, i.allowDialog = n?.allowDialog, i;
}
var Vv,
  lT,
  _fh,
  gMr,
  Kna,
  bfh,
  NW,
  Yna,
  one,
  Mm,
  yfh,
  vMr,
  $m,
  Sfh,
  cd = L({
    "editor.js"() {
      "use strict";

      E(), Lt(), Eo(), Sn(), Ve(), kt(), To(), fs(), Yi(), nT(), gu(), rb(), Vv = {
        EditorPane: "workbench.contributions.editors",
        EditorFactory: "workbench.contributions.editor.inputFactories"
      }, lT = {
        id: "default",
        displayName: D(4354, null),
        providerDisplayName: D(4355, null)
      }, _fh = "workbench.editor.sidebysideEditor", gMr = "workbench.editors.textDiffEditor", Kna = "workbench.editors.binaryResourceDiffEditor", bfh = class {
        constructor() {
          this.mapIdToSaveSource = new Map();
        }
        registerSource(t, e) {
          let n = this.mapIdToSaveSource.get(t);
          return n || (n = {
            source: t,
            label: e
          }, this.mapIdToSaveSource.set(t, n)), n.source;
        }
        getSourceLabel(t) {
          return this.mapIdToSaveSource.get(t)?.label ?? t;
        }
      }, NW = new bfh(), Yna = class extends at {}, one = (t => (t[t.UNKNOWN = 0] = "UNKNOWN", t[t.REPLACE = 1] = "REPLACE", t[t.MOVE = 2] = "MOVE", t[t.UNPIN = 3] = "UNPIN", t))(one || {}), Mm = (t => (t[t.PRIMARY = 1] = "PRIMARY", t[t.SECONDARY = 2] = "SECONDARY", t[t.BOTH = 3] = "BOTH", t[t.ANY = 4] = "ANY", t))(Mm || {}), yfh = class {
        getOriginalUri(t, e) {
          if (!t) return;
          if (RRe(t)) return $m.getOriginalUri(t.result, e);
          if (e?.supportSideBySide) {
            const {
              primary: i,
              secondary: r
            } = this.getSideEditors(t);
            if (i && r) {
              if (e?.supportSideBySide === 3) return {
                primary: this.getOriginalUri(i, {
                  filterByScheme: e.filterByScheme
                }),
                secondary: this.getOriginalUri(r, {
                  filterByScheme: e.filterByScheme
                })
              };
              if (e?.supportSideBySide === 4) return this.getOriginalUri(i, {
                filterByScheme: e.filterByScheme
              }) ?? this.getOriginalUri(r, {
                filterByScheme: e.filterByScheme
              });
              t = e.supportSideBySide === 1 ? i : r;
            }
          }
          if (sne(t) || lyn(t) || U6e(t) || RRe(t) || cyn(t)) return;
          const n = Mb1(t) ? t.preferredResource : t.resource;
          return !n || !e || !e.filterByScheme ? n : this.filterUri(n, e.filterByScheme);
        }
        getSideEditors(t) {
          return ffh(t) || U6e(t) ? {
            primary: t.primary,
            secondary: t.secondary
          } : zna(t) || sne(t) ? {
            primary: t.modified,
            secondary: t.original
          } : {
            primary: void 0,
            secondary: void 0
          };
        }
        getCanonicalUri(t, e) {
          if (!t) return;
          if (RRe(t)) return $m.getCanonicalUri(t.result, e);
          if (e?.supportSideBySide) {
            const {
              primary: i,
              secondary: r
            } = this.getSideEditors(t);
            if (i && r) {
              if (e?.supportSideBySide === 3) return {
                primary: this.getCanonicalUri(i, {
                  filterByScheme: e.filterByScheme
                }),
                secondary: this.getCanonicalUri(r, {
                  filterByScheme: e.filterByScheme
                })
              };
              if (e?.supportSideBySide === 4) return this.getCanonicalUri(i, {
                filterByScheme: e.filterByScheme
              }) ?? this.getCanonicalUri(r, {
                filterByScheme: e.filterByScheme
              });
              t = e.supportSideBySide === 1 ? i : r;
            }
          }
          if (sne(t) || lyn(t) || U6e(t) || RRe(t) || cyn(t)) return;
          const n = t.resource;
          return !n || !e || !e.filterByScheme ? n : this.filterUri(n, e.filterByScheme);
        }
        filterUri(t, e) {
          if (Array.isArray(e)) {
            if (e.some(n => t.scheme === n)) return t;
          } else if (e === t.scheme) return t;
        }
      }, vMr = (t => (t[t.UNKNOWN = 0] = "UNKNOWN", t[t.KEYBOARD = 1] = "KEYBOARD", t[t.MOUSE = 2] = "MOUSE", t))(vMr || {}), $m = new yfh(), Sfh = class {
        constructor() {
          this.editorSerializerConstructors = new Map(), this.editorSerializerInstances = new Map();
        }
        start(t) {
          const e = this.instantiationService ??= t.get(_n);
          for (const [n, i] of this.editorSerializerConstructors) this.createEditorSerializer(n, i, e);
          this.editorSerializerConstructors.clear();
        }
        createEditorSerializer(t, e, n) {
          const i = n.createInstance(e);
          this.editorSerializerInstances.set(t, i);
        }
        registerFileEditorFactory(t) {
          if (this.fileEditorFactory) throw new Error("Can only register one file editor factory.");
          this.fileEditorFactory = t;
        }
        getFileEditorFactory() {
          return Pd(this.fileEditorFactory);
        }
        registerEditorSerializer(t, e) {
          if (this.editorSerializerConstructors.has(t) || this.editorSerializerInstances.has(t)) throw new Error(`A editor serializer with type ID '${t}' was already registered.`);
          return this.instantiationService ? this.createEditorSerializer(t, e, this.instantiationService) : this.editorSerializerConstructors.set(t, e), On(() => {
            this.editorSerializerConstructors.delete(t), this.editorSerializerInstances.delete(t);
          });
        }
        getEditorSerializer(t) {
          return this.editorSerializerInstances.get(typeof t == "string" ? t : t.typeId);
        }
      }, Ui.add(Vv.EditorFactory, new Sfh());
    }
  });
function kfh(t) {
  const e = t;
  return Pk(e?.editor) && Pk(e?.replacement);
}
function Xna(t) {
  const e = t;
  return !!e && typeof e.id == "number" && Array.isArray(e.editors);
}
function BHe(t) {
  return t.getValue("workbench.editor.openSideBySideDirection") === "down" ? 1 : 3;
}
var wa,
  Nd = L({
    "editorGroupsService.js"() {
      "use strict";

      E(), kt(), cd(), wa = Qn("editorGroupsService");
    }
  });
function Db1(t) {
  return typeof t == "number" || Xna(t);
}
var mr,
  hB,
  _2,
  _Mr,
  $o = L({
    "editorService.js"() {
      "use strict";

      E(), kt(), Nd(), mr = Qn("editorService"), hB = -1, _2 = -2, _Mr = -3;
    }
  });
function SS(t) {
  return JSON.parse(JSON.stringify(t));
}
function bMr(t) {
  const e = SS(t);
  return delete e.selectedDocuments, delete e.mentions?.selectedDocuments, delete e.selectedVideos, delete e.mentions?.selectedVideos, e;
}
function yMr(t) {
  const e = bMr(t);
  return (e.selectedImages?.length ?? 0) > 0 && (delete e.selectedImages, delete e.mentions?.selectedImages), e;
}
function Qna(t) {
  return st.revive(t.uri).toString();
}
function Nb1(t) {
  if (t.toLowerCase().startsWith(`${Mt.file}:`)) try {
    return st.parse(t);
  } catch {
    return;
  }
}
function X8t(t, e, n) {
  switch (t) {
    case "file":
      {
        const i = e;
        if (!i) return n;
        try {
          const r = st.revive(i.uri);
          return r.fsPath || r.path;
        } catch {
          return n;
        }
      }
    case "commit":
      if (e?.sha) {
        const i = e;
        return `Commit: ${i.sha.slice(0, 7)} "${i.message}"`;
      }
      return;
    case "pr":
      if (e?.number) {
        const i = e;
        return i.title ? `PR #${i.number}: ${i.title}` : `Pull Request #${i.number}`;
      }
      return;
    case "diff":
      return "Current changes in the repository";
    case "diffToMain":
      return "Changes from current branch to main branch";
    case "image":
      return "Image";
    case "attachedFile":
      return e?.path || n;
    case "video":
      return e?.path || n;
    case "web":
      return "Enable web search capability";
    case "folder":
      return e?.relativePath || n;
    case "terminalFile":
      return e?.uri?.path || n;
    case "terminal":
      if (e?.range) {
        const i = e;
        return `Terminal selection from line ${i.range.selectionStartLineNumber} to ${i.range.positionLineNumber}`;
      }
      return n;
    case "composer":
      return n ? `Composer: ${n}` : "Composer";
    case "cursorRules":
      return `Cursor rule: ${e || n}`;
    case "ideEditorsState":
      return "hello world";
    case "docs":
      return `Documentation: ${n || e}`;
    case "cursorCommand":
      return `Command: ${n || e}`;
    default:
      return n;
  }
}
function dyn(t) {
  if (t === void 0) return;
  const e = t.split(`
`),
    n = e.filter(s => s.trim().length > 0),
    i = Math.min(...n.map(s => s.search(/\S|$/)));
  return e.map(s => s.trim().length === 0 ? s : s.slice(i)).join(`
`);
}
async function Zna(t, e, n) {
  let i;
  try {
    i = await t.createModelReference(e);
    const r = i.object.textEditorModel;
    let s;
    n === void 0 ? s = r.getFullModelRange() : s = n;
    const o = Math.max(s.startLineNumber, 1),
      a = Math.max(s.startColumn, 1),
      l = Math.min(s.endLineNumber, r.getLineCount()),
      c = Math.min(r.getLineMaxColumn(l), s.endColumn),
      u = new zt(o, a, l, c);
    return await wfh({
      model: r,
      inBoundsSelectionRange: u
    });
  } finally {
    i?.dispose();
  }
}
async function wfh({
  model: t,
  inBoundsSelectionRange: e
}) {
  let n, i, r;
  return i = t?.getValueInRange(e), n = dyn(i), n = `\`\`\`${t?.getLanguageIdAtPosition(e.startLineNumber, e.startColumn) ?? ""}
${n ?? ""}
\`\`\``, r = t?.uri, {
    text: n,
    rawText: i,
    range: {
      selectionStartLineNumber: e.startLineNumber,
      selectionStartColumn: e.startColumn,
      positionLineNumber: e.endLineNumber,
      positionColumn: e.endColumn
    },
    uri: r
  };
}
function Jna(t, e, n) {
  if (n = n ?? !0, !t || t?.isEmpty()) return;
  let i = t;
  n && (i = i.setStartPosition(t.startLineNumber, 1));
  const r = e?.getLineMaxColumn(t.endLineNumber) ?? t.endColumn;
  return n && (i = i.setEndPosition(t.endLineNumber, r)), i;
}
async function SMr(t, e, n) {
  let i = n ?? t.getLastActiveFileEditor()?.getControl(),
    r,
    s,
    o,
    a;
  if (i) {
    let l;
    if ("activeCodeEditor" in i && (i = i.activeCodeEditor), Z1(i)) l = i.getModel() ?? void 0, e ? r = e : r = Jna(i.getSelection() ?? void 0, l);else if (Gj(i)) {
      const c = i.getModel();
      c && (l = c.modified, r = Jna(i.getSelection() ?? void 0, c.modified));
    }
    if (r === void 0) return;
    if (o = l?.getValueInRange(r), a = l?.uri, s = dyn(o), s) {
      let c = l?.getLanguageId();
      c || (c = l?.getLanguageIdAtPosition(r.startLineNumber, r.startColumn) ?? ""), s = `\`\`\`${c}
${s ?? ""}
\`\`\``;
    } else return;
  } else return;
  if (s && r && a) return {
    text: s,
    rawText: o,
    range: {
      selectionStartLineNumber: r.startLineNumber,
      selectionStartColumn: r.startColumn,
      positionLineNumber: r.endLineNumber,
      positionColumn: r.endColumn
    },
    uri: a
  };
}
async function Cfh(t, e, n) {
  let i = n ?? t.getLastActiveFileEditor()?.getControl() ?? e.getActiveCodeEditor() ?? e.getFocusedCodeEditor() ?? null;
  if (!i) return [];
  const r = [];
  let s, o;
  if (i && "activeCodeEditor" in i && (i = i.activeCodeEditor), Z1(i)) s = i.getModel() ?? void 0, o = i.getSelections() ?? void 0;else if (Gj(i)) {
    const a = i.getModel();
    a && (s = a.modified, o = i.getSelections() ?? void 0);
  }
  if (!s || !o || o.length === 0) return r;
  for (const a of o) {
    const l = Jna(a, s);
    if (!l) continue;
    let c = s.getValueInRange(l);
    const u = s.uri;
    let d = dyn(c);
    if (!d) continue;
    let h = s.getLanguageId();
    h || (h = s.getLanguageIdAtPosition(l.startLineNumber, l.startColumn) ?? ""), d = `\`\`\`${h}
${d ?? ""}
\`\`\``, r.push({
      text: d,
      rawText: c,
      range: {
        selectionStartLineNumber: l.startLineNumber,
        selectionStartColumn: l.startColumn,
        positionLineNumber: l.endLineNumber,
        positionColumn: l.endColumn
      },
      uri: u
    });
  }
  return r;
}
async function Tfh(t) {
  let e = t.text;
  const n = t.range;
  let i = t.languageId;
  const r = t.uri;
  let s = dyn(e);
  if (s) s = `\`\`\`${i}
${s ?? ""}
\`\`\``;else return;
  if (s && n) return {
    text: s,
    rawText: e,
    range: n,
    uri: r ?? nia
  };
}
async function Efh(t, e) {
  const n = await Zna(t, st.revive(e.uri));
  if (n !== void 0) return {
    ...n,
    uuid: e.uuid,
    summarizationStrategy: e.summarizationStrategy
  };
}
async function Ifh(t, e, n) {
  const i = st.parse(n.docId + "_pages");
  let r = await t.getPages({
    docIdentifier: n.docId
  });
  const s = r.pages.reduce((a, l, c) => (l !== "" && a.push({
    page: l,
    url: r.pageUrls[c]
  }), a), []);
  let o = "";
  return s.length > 0 && (o = s.map(l => `
- [${l.page}](${l.url})`).join("")), {
    name: n.name,
    uuid: n.uuid,
    text: o,
    uri: i,
    url: n.url,
    doc: e.applicationUserPersistentStorage.personalDocs.find(a => a.identifier === n.docId)
  };
}
async function xfh(t, e) {
  let n;
  e == DAe.DIFF_FROM_BRANCH_TO_MAIN ? n = await t.getDiffDetailsFromGitDiff({
    gitDiff: void 0,
    gitDiffFromBranchToMain: !0
  }) : n = await t.getDiffDetailsFromGitDiff({
    gitDiff: !0,
    gitDiffFromBranchToMain: void 0
  });
  let i = "",
    r = [];
  for (const s of n) {
    s.diffType === DAe.DIFF_FROM_BRANCH_TO_MAIN ? i = Aui : s.diffType === DAe.DIFF_TO_HEAD && (i = hMr);
    for (const o of s.diffs) r.push(o);
  }
  return {
    title: i,
    diffs: r
  };
}
async function Lb1(t, e) {
  const n = [e],
    i = await t.getCommitDetailsFromPartialCommits(n);
  let r = [];
  if (i.length === 0) return {
    title: "",
    diffs: r
  };
  const s = i[0];
  for (const o of s.diff) r.push(o);
  return {
    title: s.message,
    diffs: r
  };
}
async function Afh(t, e) {
  const n = t.getInstanceFromResource(e);
  if (!n || !n.xterm) return;
  let i = "",
    r = 0,
    s = 0;
  for (const d of n.xterm.getBufferReverseIterator()) {
    if (i.length + d.length > Mfh) break;
    i = d + (i ? `
` + i : ""), r++, r === 1 && (s = d.length);
  }
  const o = n.xterm.getBufferLength(),
    a = Math.max(1, o - r + 1),
    l = o,
    c = n.resource,
    u = c ? {
      scheme: c.scheme,
      authority: c.authority,
      path: c.path,
      query: c.query,
      fragment: c.fragment
    } : nia;
  return {
    text: `\`\`\`bash
${i}
\`\`\``,
    rawText: i,
    range: {
      selectionStartLineNumber: a,
      selectionStartColumn: 1,
      positionLineNumber: l,
      positionColumn: s
    },
    uri: u
  };
}
function Rfh(t, e) {
  if (pF(t.workbenchEnvironmentService.remoteAuthority) !== void 0 || !e) return !1;
  const n = t.composerDataService.getComposerData(e);
  return t.composerModesService.getComposerUnifiedMode(e.composerId) === "background" || n?.createdFromBackgroundAgent?.bcId !== void 0;
}
var Nui,
  eia,
  Pfh,
  tia,
  nia,
  Mfh,
  BT = L({
    "utils.js"() {
      "use strict";

      E(), qu(), mp(), Yi(), Gl(), Rr(), Sn(), A0(), Js(), dB(), kc(), $na(), ID(), UY(), $o(), Nui = (t, {
        filePathOrUri: e,
        selection: n
      }) => {
        if (!t.workbenchEnvironmentService.isGlass) return !1;
        let i = typeof e == "string" ? Nb1(e) ?? e : e,
          r = n;
        if (st.isUri(i)) {
          const a = A8t(i);
          i = a.uri, r ??= a.selection;
        }
        const s = r ? {
          startLineNumber: r.startLineNumber,
          startColumn: r.startColumn ?? 1,
          endLineNumber: r.endLineNumber ?? r.startLineNumber,
          endColumn: r.endColumn ?? r.startColumn ?? 1
        } : void 0;
        let o;
        return typeof i == "string" ? o = {
          path: i,
          selection: s
        } : o = {
          uri: i,
          selection: s
        }, o && t.commandService.executeCommand("glass.openFileInStableTab", o).catch(a => {
          console.error("Failed to open file in Glass stable tab:", a), t.notificationService.error("Failed to open file");
        }), !0;
      }, eia = async ({
        uri: t,
        originalUri: e,
        services: n,
        openToSide: i,
        fromGroup: r,
        preserveFocus: s
      }) => {
        if (!(await n.fileService.exists(t))) return;
        let a = hB;
        if (i) {
          const u = r ?? n.editorService.activeEditorPane?.group;
          if (u) {
            const d = n.editorGroupsService.findGroup({
                direction: 3
              }, u),
              h = n.editorGroupsService.findGroup({
                direction: 2
              }, u),
              p = n.editorGroupsService.findGroup({
                direction: 1
              }, u),
              g = hSt([d, h, p]);
            if (g) a = g;else {
              const _ = hSt(n.editorGroupsService.mainPart.getGroups(1).filter(b => b.id !== u.id));
              _ ? a = _ : a = _2;
            }
          } else a = _2;
        } else {
          const u = r ?? n.editorService.activeEditorPane?.group,
            d = n.editorGroupsService.mainPart.getGroups(1),
            h = u ? [u, ...d.filter(f => f.id !== u.id)] : d,
            p = hSt(h);
          p && (a = p);
        }
        let {
          selection: l,
          uri: c
        } = A8t(t);
        c.scheme === Mt.file && (c = sbt(c)), n.editorService.openEditor({
          ...(e !== void 0 ? {
            original: {
              resource: e
            },
            modified: {
              resource: c
            }
          } : {
            resource: c
          }),
          options: {
            selection: l,
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: pO.USER,
            preserveFocus: s ?? !0
          }
        }, a);
      }, Pfh = (t, e) => {
        if (e === "/" || e === "\\") {
          const n = t.workspaceContextService.getWorkspace().folders;
          if (n.length === 1) return Yu(n[0].uri.path);
        }
        return "";
      }, tia = t => ({
        ...t,
        fileSelections: t.fileSelections?.map(e => ({
          ...e,
          uri: st.revive(e.uri)
        })),
        selectedImages: t.selectedImages?.map(e => ({
          ...e,
          loadedAt: Date.now()
        }))
      }), nia = {
        authority: "",
        fragment: "",
        path: "",
        query: "",
        scheme: "terminal"
      }, Mfh = 1e4;
    }
  });
function Ob1(t, e) {
  return function (i, ...r) {
    const s = new URL(t);
    return s.searchParams.set("code", i.toString()), r.forEach(o => s.searchParams.append("args[]", o)), `${e} error #${i}; visit ${s} for the full message.`;
  };
}
var N1,
  Mk = L({
    "formatErrorMessage.js"() {
      E(), N1 = Ob1("https://base-ui.com/production-error", "Base UI");
    }
  });
import * as Fb1 from "./react-runtime/react/esm-index-production.js";
function pB(t, e) {
  const n = Fb1.useRef(iia);
  return n.current === iia && (n.current = t(e)), n;
}
var iia,
  $Y = L({
    "useRefWithInit.js"() {
      E(), iia = {};
    }
  });
function Ioe(t, e, n, i) {
  const r = pB(Dfh).current;
  return Ub1(r, t, e, n, i) && Nfh(r, [t, e, n, i]), r.callback;
}
function Bb1(t) {
  const e = pB(Dfh).current;
  return jb1(e, t) && Nfh(e, t), e.callback;
}
function Dfh() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function Ub1(t, e, n, i, r) {
  return t.refs[0] !== e || t.refs[1] !== n || t.refs[2] !== i || t.refs[3] !== r;
}
function jb1(t, e) {
  return t.refs.length !== e.length || t.refs.some((n, i) => n !== e[i]);
}
function Nfh(t, e) {
  if (t.refs = e, e.every(n => n == null)) {
    t.callback = null;
    return;
  }
  t.callback = n => {
    if (t.cleanup && (t.cleanup(), t.cleanup = null), n != null) {
      const i = Array(e.length).fill(null);
      for (let r = 0; r < e.length; r += 1) {
        const s = e[r];
        if (s != null) switch (typeof s) {
          case "function":
            {
              const o = s(n);
              typeof o == "function" && (i[r] = o);
              break;
            }
          case "object":
            {
              s.current = n;
              break;
            }
          default:
        }
      }
      t.cleanup = () => {
        for (let r = 0; r < e.length; r += 1) {
          const s = e[r];
          if (s != null) switch (typeof s) {
            case "function":
              {
                const o = i[r];
                typeof o == "function" ? o() : s(null);
                break;
              }
            case "object":
              {
                s.current = null;
                break;
              }
            default:
          }
        }
      };
    }
  };
}
var e_e = L({
  "useMergedRefs.js"() {
    E(), $Y();
  }
});
import * as $b1 from "./react-runtime/react/esm-index-production.js";
function ria(t) {
  return Lfh >= t;
}
var Lfh,
  sia = L({
    "reactVersion.js"() {
      E(), Lfh = parseInt($b1.version, 10);
    }
  });
import * as Hb1 from "./react-runtime/react/esm-index-production.js";
function Ofh(t) {
  if (!Hb1.isValidElement(t)) return null;
  const e = t,
    n = e.props;
  return (ria(19) ? n?.ref : e.ref) ?? null;
}
var Wb1 = L({
  "getReactElementRef.js"() {
    E(), sia();
  }
});
function oia(t, e) {
  if (t && !e) return t;
  if (!t && e) return e;
  if (t || e) return {
    ...t,
    ...e
  };
}
var Ffh = L({
  "mergeObjects.js"() {
    E();
  }
});
function Bfh(t, e) {
  return function (...i) {
    if (process.env.NODE_ENV !== "production") {
      const r = i.join(" "),
        s = e ? `${e}: ${r}` : r,
        o = `${t}:${s}`;
      aia.has(o) || (aia.add(o), t === "warn" ? console.warn(s) : console.error(s));
    }
  };
}
var aia,
  Ufh = L({
    "createLogOnce.js"() {
      E(), process.env.NODE_ENV !== "production" && (aia = new Set());
    }
  }),
  Q8t,
  hyn = L({
    "warn.js"() {
      E(), Ufh(), Q8t = Bfh("warn", "Base UI");
    }
  });
function eC() {}
var Dz,
  SA,
  kE = L({
    "empty.js"() {
      E(), Dz = Object.freeze([]), SA = Object.freeze({});
    }
  });
function Gb1(t, e) {
  const n = {};
  for (const i in t) {
    const r = t[i];
    if (e?.hasOwnProperty(i)) {
      const s = e[i](r);
      s != null && Object.assign(n, s);
      continue;
    }
    r === !0 ? n[`data-${i.toLowerCase()}`] = "" : r && (n[`data-${i.toLowerCase()}`] = r.toString());
  }
  return n;
}
var qb1 = L({
  "getStateAttributesProps.js"() {
    E();
  }
});
function zb1(t, e) {
  return typeof t == "function" ? t(e) : t;
}
var Vb1 = L({
  "resolveClassName.js"() {
    E();
  }
});
function jfh(t, e) {
  return typeof t == "function" ? t(e) : t;
}
var $fh = L({
  "resolveStyle.js"() {
    E();
  }
});
function zj(t, e, n, i, r) {
  if (!n && !i && !r && !t) return kMr(e);
  let s = kMr(t);
  return e && (s = Lui(s, e)), n && (s = Lui(s, n)), i && (s = Lui(s, i)), r && (s = Lui(s, r)), s;
}
function Kb1(t) {
  if (t.length === 0) return CMr;
  if (t.length === 1) return kMr(t[0]);
  let e = kMr(t[0]);
  for (let n = 1; n < t.length; n += 1) e = Lui(e, t[n]);
  return e;
}
function kMr(t) {
  return lia(t) ? {
    ...Wfh(t, CMr)
  } : Yb1(t);
}
function Lui(t, e) {
  return lia(e) ? Wfh(e, t) : Xb1(t, e);
}
function Yb1(t) {
  const e = {
    ...t
  };
  for (const n in e) {
    const i = e[n];
    Hfh(n, i) && (e[n] = Gfh(i));
  }
  return e;
}
function Xb1(t, e) {
  if (!e) return t;
  for (const n in e) {
    const i = e[n];
    switch (n) {
      case "style":
        {
          t[n] = oia(t.style, i);
          break;
        }
      case "className":
        {
          t[n] = qfh(t.className, i);
          break;
        }
      default:
        Hfh(n, i) ? t[n] = Qb1(t[n], i) : t[n] = i;
    }
  }
  return t;
}
function Hfh(t, e) {
  const n = t.charCodeAt(0),
    i = t.charCodeAt(1),
    r = t.charCodeAt(2);
  return n === 111 && i === 110 && r >= 65 && r <= 90 && (typeof e == "function" || typeof e > "u");
}
function lia(t) {
  return typeof t == "function";
}
function Wfh(t, e) {
  return lia(t) ? t(e) : t ?? CMr;
}
function Qb1(t, e) {
  return e ? t ? (...n) => {
    const i = n[0];
    if (zfh(i)) {
      const s = i;
      wMr(s);
      const o = e(...n);
      return s.baseUIHandlerPrevented || t?.(...n), o;
    }
    const r = e(...n);
    return t?.(...n), r;
  } : Gfh(e) : t;
}
function Gfh(t) {
  return t && ((...e) => {
    const n = e[0];
    return zfh(n) && wMr(n), t(...e);
  });
}
function wMr(t) {
  return t.preventBaseUIHandler = () => {
    t.baseUIHandlerPrevented = !0;
  }, t;
}
function qfh(t, e) {
  return e ? t ? e + " " + t : e : t;
}
function zfh(t) {
  return t != null && typeof t == "object" && "nativeEvent" in t;
}
var CMr,
  xoe = L({
    "mergeProps.js"() {
      E(), Ffh(), CMr = {};
    }
  });
import * as Oui from "./react-runtime/react/esm-index-production.js";
import { createElement as Vfh } from "./react-runtime/react/esm-index-production.js";
function Dm(t, e, n = {}) {
  let i = e.render;
  n.enabled !== !1 && (i = ey1(i));
  const r = Zb1(e, n, i);
  if (n.enabled === !1) return null;
  const s = n.state ?? SA;
  return ty1(t, i, r, s);
}
function Zb1(t, e, n) {
  const {
      className: i,
      style: r
    } = t,
    {
      state: s = SA,
      ref: o,
      props: a,
      stateAttributesMapping: l,
      enabled: c = !0
    } = e,
    u = c ? zb1(i, s) : void 0,
    d = c ? jfh(r, s) : void 0,
    h = c ? Gb1(s, l) : SA,
    p = c && a ? Jb1(a) : void 0,
    f = c ? oia(h, p) ?? {} : SA;
  return typeof document < "u" && (c ? Array.isArray(o) ? f.ref = Bb1([f.ref, Ofh(n), ...o]) : f.ref = Ioe(f.ref, Ofh(n), o) : Ioe(null, null)), c ? (u !== void 0 && (f.className = qfh(f.className, u)), d !== void 0 && (f.style = oia(f.style, d)), f) : SA;
}
function Jb1(t) {
  return Array.isArray(t) ? Kb1(t) : zj(void 0, t);
}
function ey1(t) {
  if (t?.$$typeof !== Kfh) return t;
  const e = Oui.Children.toArray(t)[0];
  return Oui.isValidElement(e) ? e : t;
}
function ty1(t, e, n, i) {
  if (e) {
    if (typeof e == "function") return process.env.NODE_ENV !== "production" && ny1(e), e(n, i);
    const r = zj(n, e.props);
    if (r.ref = n.ref, process.env.NODE_ENV !== "production" && !Oui.isValidElement(e)) throw new Error(["Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.", "A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.", "https://base-ui.com/r/invalid-render-prop"].join(`
`));
    return Oui.cloneElement(e, r);
  }
  if (t && typeof t == "string") return iy1(t, n);
  throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: Render element or function are not defined." : N1(8));
}
function ny1(t) {
  const e = t.name;
  e.length !== 0 && Yfh.test(e) && Xfh.test(e) && Q8t(`The \`render\` prop received a function named \`${e}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function iy1(t, e) {
  return t === "button" ? Vfh("button", {
    type: "button",
    ...e,
    key: e.key
  }) : t === "img" ? Vfh("img", {
    alt: "",
    ...e,
    key: e.key
  }) : Oui.createElement(t, e);
}
var Kfh,
  Yfh,
  Xfh,
  Nm = L({
    "useRenderElement.js"() {
      E(), Mk(), e_e(), Wb1(), Ffh(), hyn(), kE(), qb1(), Vb1(), $fh(), xoe(), Kfh = Symbol.for("react.lazy"), Yfh = /^[A-Z][A-Za-z0-9$]*$/, Xfh = /[a-z]/;
    }
  });
function Z8t(t) {
  return Dm(t.defaultTagName ?? "div", t, t);
}