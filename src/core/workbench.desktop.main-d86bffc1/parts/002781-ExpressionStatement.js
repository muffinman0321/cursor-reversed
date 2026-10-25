re([Zs("ReviewChangesService.getResources")], Sj.prototype, "getResources", null), re([Zs("ReviewChangesService.requestBackgroundComposerOptimizedDiffDetails")], Sj.prototype, "requestBackgroundComposerOptimizedDiffDetails", null), re([Zs("ReviewChangesService.getBackgroundComposerOptimizedDiff")], Sj.prototype, "getBackgroundComposerOptimizedDiff", null), re([Zs("ReviewChangesService.getResources_AllAgentChanges.fromBackgroundComposer")], Sj.prototype, "getResources_AllAgentChangesFromBackgroundComposerDiff", null), re([Zs("ReviewChangesService.getResources_AllAgentChanges.fromConversationState")], Sj.prototype, "getResources_AllAgentChangesFromConversationState", null), re([Zs("ReviewChangesService.getResources_AllAgentChangesFromWorktreeGitDiff")], Sj.prototype, "getResources_AllAgentChangesFromWorktreeGitDiff", null), re([Zs("ReviewChangesService.getResources_AllAgentChanges")], Sj.prototype, "getResources_AllAgentChanges", null), re([Zs("ReviewChangesService.getResources_PendingAgentChanges")], Sj.prototype, "getResources_PendingAgentChanges", null), re([Zs("ReviewChangesService.getMultiDiffItemsForPr")], Sj.prototype, "getResources_PR", null), re([Zs("ReviewChangesService.getPendingCount")], Sj.prototype, "getPendingCount", null), re([Zs("ReviewChangesService.getMultiDiffItemsForWorkspace")], Sj.prototype, "getMultiDiffItemsForWorkspace", null), re([Zs("ReviewChangesService.getMultiDiffItemsForWorkspaceFast")], Sj.prototype, "getMultiDiffItemsForWorkspaceFast", null), re([Zs("ReviewChangesService.getMultiDiffItemsForGit")], Sj.prototype, "getMultiDiffItemsForGit", null), re([Zs("ReviewChangesService.writePullRequestToDisk")], Sj.prototype, "writePullRequestToDisk", null), re([Zs("ReviewChangesService.openOrUpdateReviewChangesEditor")], Sj.prototype, "openOrUpdateReviewChangesEditor", null), Sj = re([nO(0, HR), nO(1, lae), nO(2, ont), nO(3, lye), nO(4, wt), nO(5, Qs), nO(6, ei), nO(7, Gk), nO(8, hn), nO(9, ys), nO(10, ESe), nO(11, _n), nO(12, pi), nO(13, zs), nO(14, oH), nO(15, zr), nO(16, kKt), nO(17, lZ), nO(18, ql), nO(19, Mi), nO(20, NYt), nO(21, sH), nO(22, nr), nO(23, Yh), nO(24, Gn)], Sj), un(uye, Sj, 1), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(_tn, _tn.ID, "Review Changes Editor"), [new uc(z4)]), yn.as(Bh.EditorFactory).registerEditorSerializer(z4.ID, pda);
var Hfa = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.registerEditor(`${ft.reviewChanges}:**/**`, {
      id: z4.ID,
      label: "Review Changes",
      priority: _b.builtin
    }, {}, {
      createEditorInput: ({
        resource: n
      }) => {
        const i = n.path;
        return {
          editor: t.createInstance(z4, i, void 0, void 0)
        };
      }
    }));
  }
};
Hfa = re([C(0, Vx), C(1, wt)], Hfa), yn.as(Mu.Workbench).registerWorkbenchContribution(Hfa, 3), xi.registerCommand("deeplink.prReview.open", async (e, t) => {
  await e.get(zs).open(t, {
    allowContributedOpeners: !1,
    githubLinkTelemetrySource: "deeplink_pr_review"
  });
}), I(), we(), hi(), Qt(), ut(), ni(), dn(), wm(), nt(), pr(), di(), W0(), Id(), ms(), wd(), Nc(), Lp(), qx(), $i(), Ks(), tc(), I(), Si(), we(), hi(), Qt(), nt(), Vn(), us(), BA(), ea(), Bx(), I(), Ve(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Hr(), lc(), Ui(), Ar(), Qt(), KP(), rr(), dn(), ka(), yu(), ao(), rIt(), ho(), iIt(), Mpr(), Rpr();
var CUS = Et("<span class=cursor-file-blame-revision-message>"),
  TUS = Et("<span class=cursor-file-blame-revision-author>"),
  EUS = Et("<span class=cursor-file-blame-revision-time>"),
  IUS = Et("<span class=cursor-file-blame-revision-meta>"),
  xUS = Et("<div class=cursor-file-blame-revision-info><span class=cursor-file-blame-revision-hash>"),
  AUS = Et("<div class=cursor-file-blame-loading><span>Loading blame data..."),
  RUS = Et("<div class=cursor-file-blame-error><span></span><span>"),
  MUS = Et("<div class=cursor-file-blame-main-container><div class=cursor-file-blame-column><div></div><div></div><div></div></div><div class=cursor-file-blame-editor>"),
  DUS = Et('<div class=cursor-file-blame-container><div class=cursor-file-blame-find-widget-container></div><div class=cursor-file-blame-header><div class=cursor-file-blame-header-icon><span></span></div><div class=cursor-file-blame-header-title><span class=cursor-file-blame-filename></span><span class=cursor-file-blame-filepath></span></div><div class=cursor-file-blame-header-actions><button class=cursor-file-blame-header-action title="Open original file"><span>'),
  PUS = Et("<span class=cursor-file-blame-message>"),
  LUS = Et("<div class=cursor-file-blame-row-actions><span class=cursor-file-blame-time>"),
  NUS = Et("<div>"),
  OUS = Et("<div class=cursor-file-blame-hover-line><a class=cursor-file-blame-hover-link>Open in Cursor Blame"),
  FUS = Et('<div class="cursor-file-blame-hover cursor-file-blame-hover-visible"><div class=cursor-file-blame-hover-line><span class=cursor-file-blame-hover-label>Author:</span><span class=cursor-file-blame-hover-value></span></div><div class="cursor-file-blame-hover-line cursor-file-blame-hover-message-line"><span class=cursor-file-blame-hover-label>Message:</span><span class="cursor-file-blame-hover-value cursor-file-blame-hover-message"></span></div><div class=cursor-file-blame-hover-line><span class=cursor-file-blame-hover-label>When:</span><span class=cursor-file-blame-hover-value>'),
  BUS = class extends kst {
    constructor(e, t, n, i) {
      super({
        showCommonFindToggles: !0,
        checkImeCompletionState: !0,
        showResultCount: !0,
        initialWidth: 310,
        enableSash: !1
      }, e, t, n, i), this.editorRef = null, this.scrollContainerRef = null, this.allMatches = [], this.currentMatchIndex = -1, this.lineHeightValue = 19, this.topPaddingValue = 0, this.matchDecorationIds = [], this.currentMatchDecorationIds = [];
      const r = this.getFindInputDomNode();
      r && this.onkeydown(r, s => {
        s.keyCode === ve.Enter && (this.find(s.shiftKey), s.preventDefault(), s.stopPropagation());
      });
    }
    setEditor(e, t, n, i) {
      this.editorRef = e, this.scrollContainerRef = t, this.lineHeightValue = n, this.topPaddingValue = i;
    }
    updateDecorations() {
      if (!this.editorRef || (this.matchDecorationIds = this.editorRef.deltaDecorations(this.matchDecorationIds, []), this.currentMatchDecorationIds = this.editorRef.deltaDecorations(this.currentMatchDecorationIds, []), this.allMatches.length === 0)) return;
      const e = this.allMatches.map((t, n) => ({
        range: t.range,
        options: {
          description: "file-blame-find-match",
          inlineClassName: n === this.currentMatchIndex ? "findMatch" : "findMatchHighlight",
          overviewRuler: {
            color: "rgba(246, 185, 77, 0.7)",
            position: 1
          }
        }
      }));
      this.matchDecorationIds = this.editorRef.deltaDecorations([], e);
    }
    clearDecorations() {
      this.editorRef && (this.matchDecorationIds = this.editorRef.deltaDecorations(this.matchDecorationIds, []), this.currentMatchDecorationIds = this.editorRef.deltaDecorations(this.currentMatchDecorationIds, []));
    }
    layout(e) {
      super.layout(500);
    }
    show(e) {
      super.show(e), this.updateResultCount();
    }
    hide() {
      this.clearDecorations(), super.hide();
    }
    find(e) {
      if (!this.inputValue || !this.editorRef) {
        this.allMatches = [], this.currentMatchIndex = -1, this.clearDecorations(), this.updateResultCount();
        return;
      }
      if (this.allMatches.length === 0 || this.currentMatchIndex < 0) {
        if (this.allMatches = this.findAllMatches(), this.allMatches.length === 0) {
          this.currentMatchIndex = -1, this.clearDecorations(), this.updateResultCount();
          return;
        }
        this.currentMatchIndex = e ? this.allMatches.length - 1 : 0;
      } else e ? this.currentMatchIndex = (this.currentMatchIndex - 1 + this.allMatches.length) % this.allMatches.length : this.currentMatchIndex = (this.currentMatchIndex + 1) % this.allMatches.length;
      this.updateDecorations(), this.goToMatch(this.currentMatchIndex), this.updateResultCount();
    }
    findFirst() {
      if (!this.inputValue || !this.editorRef) {
        this.allMatches = [], this.currentMatchIndex = -1, this.clearDecorations(), this.updateResultCount();
        return;
      }
      if (this.allMatches = this.findAllMatches(), this.allMatches.length === 0) {
        this.currentMatchIndex = -1, this.clearDecorations(), this.updateResultCount();
        return;
      }
      this.currentMatchIndex = 0, this.updateDecorations(), this.goToMatch(0), this.updateResultCount();
    }
    findAllMatches() {
      const e = this.inputValue;
      if (!e || !this.editorRef) return [];
      const t = this.editorRef.getModel();
      if (!t) return [];
      const n = this._getRegexValue(),
        i = this._getCaseSensitiveValue(),
        r = this._getWholeWordValue();
      try {
        return t.findMatches(e, !0, n, i, r ? null : "", !1, 1e4);
      } catch {
        return [];
      }
    }
    goToMatch(e) {
      if (e < 0 || e >= this.allMatches.length || !this.editorRef) return;
      const t = this.allMatches[e];
      if (this.editorRef.setSelection(t.range), this.scrollContainerRef) {
        const i = (t.range.startLineNumber - 1) * this.lineHeightValue + this.topPaddingValue,
          r = this.scrollContainerRef.clientHeight,
          s = i - r / 2 + this.lineHeightValue / 2;
        this.scrollContainerRef.scrollTop = Math.max(0, s);
      }
    }
    _onInputChanged() {
      return this.inputValue ? (this.allMatches = this.findAllMatches(), this.currentMatchIndex = this.allMatches.length > 0 ? 0 : -1, this.updateDecorations(), this.allMatches.length > 0 ? (this.goToMatch(0), !0) : !1) : (this.allMatches = [], this.currentMatchIndex = -1, this.clearDecorations(), !1);
    }
    _onFocusTrackerFocus() {}
    _onFocusTrackerBlur() {}
    _onFindInputFocusTrackerFocus() {}
    _onFindInputFocusTrackerBlur() {}
    focusInput() {
      this.focusFindBox();
    }
    selectAllText() {
      const e = this.getFindInputDomNode();
      if (e) {
        const t = e.querySelector("input");
        t && t.select();
      }
    }
    updateSearchString(e) {
      const t = this.getFindInputDomNode();
      if (t) {
        const n = t.querySelector("input");
        if (n) {
          n.value = e;
          const i = new Event("input", {
            bubbles: !0
          });
          n.dispatchEvent(i);
        }
      }
    }
    async _getResultCount() {
      if (this.inputValue) return this.allMatches.length === 0 && (this.allMatches = this.findAllMatches()), this.allMatches.length === 0 ? {
        resultIndex: 0,
        resultCount: 0
      } : ((this.currentMatchIndex < 0 || this.currentMatchIndex >= this.allMatches.length) && (this.currentMatchIndex = 0), {
        resultIndex: this.currentMatchIndex,
        resultCount: this.allMatches.length
      });
    }
  },
  Wfa = new ug(20);
function UUS(e, t, n) {
  return `${e.toString()}@${t || "HEAD"}:${n ? "ignore-whitespace" : "track-whitespace"}`;
}
var $US = 300 * 1e3,
  Gfa = new ug(500),
  Pym = Date.now();
function Lym(e) {
  if (!e) return "";
  const t = Date.now();
  t - Pym > 3600 * 1e3 && (Gfa.clear(), Pym = t);
  const n = Gfa.get(e);
  if (n !== void 0) return n;
  const i = t - e,
    r = Math.floor(i / (1e3 * 60 * 60 * 24));
  let s;
  if (r === 0) s = "today";else if (r === 1) s = "yesterday";else if (r < 7) s = `${r} days ago`;else if (r < 30) {
    const o = Math.floor(r / 7);
    s = `${o} week${o > 1 ? "s" : ""} ago`;
  } else if (r < 365) {
    const o = Math.floor(r / 30);
    s = `${o} month${o > 1 ? "s" : ""} ago`;
  } else {
    const o = Math.floor(r / 365);
    s = `${o} year${o > 1 ? "s" : ""} ago`;
  }
  return Gfa.set(e, s), s;
}
async function HUS(e, t, n, i) {
  try {
    if ((await i.executeGitCommand(e, ["ls-tree", n, "--", t])).trim()) return t;
  } catch {}
  try {
    const s = (await i.executeGitCommand(e, ["log", "--follow", "--format=%H", "--name-only", "--reverse", "--", t])).split(`
`);
    let o,
      a = "";
    for (let c = 0; c < s.length; c++) {
      const l = s[c].trim();
      if (l) {
        if (l.length === 40 && /^[0-9a-f]{40}$/.test(l)) a = l;else if (l && a) try {
          if (await i.executeGitCommand(e, ["merge-base", "--is-ancestor", a, n]), (await i.executeGitCommand(e, ["ls-tree", n, "--", l])).trim()) {
            o = l;
            break;
          }
        } catch {}
      }
    }
    if (o) return o;
  } catch (r) {
    console.warn("Could not determine file path at revision:", r);
  }
  return t;
}
var WUS = 4,
  GUS = 4,
  Nym = new ug(1e3);
function Oym(e) {
  if (!e || e.length < 2) return {
    baseColorIndex: 3,
    opacityIndex: 2
  };
  const t = Nym.get(e);
  if (t) return t;
  const n = parseInt(e[0], 16),
    i = isNaN(n) ? 0 : n % WUS,
    r = parseInt(e[1], 16),
    s = isNaN(r) ? 2 : r % GUS,
    o = {
      baseColorIndex: i,
      opacityIndex: s
    };
  return Nym.set(e, o), o;
}
var t1r = new ug(50);
function jUS(e, t) {
  const n = new Map();
  for (const i of e.blameInformation) {
    if (e.isRepositoryShallow && i.isShallowBoundary) continue;
    const r = i.hash,
      s = i.authorName || "Unknown",
      o = i.authorDate || 0,
      a = i.subject || "",
      c = {
        commitHash: r,
        author: s,
        authorDate: o,
        message: a
      };
    for (const l of i.ranges) for (let u = l.startLineNumber; u <= l.endLineNumber; u++) u <= t && n.set(u, c);
  }
  return n;
}
function VUS(e) {
  const t = xr();
  let n = null,
    i,
    r,
    s = !1;
  const [o, a] = $t(null),
    [c, l] = $t(null),
    [u, h] = $t(null),
    [p, g] = $t(!1),
    [f, v] = $t(0),
    [b, y] = $t(0),
    [w, E] = $t(null),
    [x, A] = $t(!0),
    [M, D] = $t(),
    [L, O] = $t(new Map()),
    [F, H] = $t(0),
    [B, G] = $t(19),
    [j, q] = $t(0),
    [z, Y] = $t(500),
    Z = He(() => e.options.revision);
  let X = [];
  const [K, Q] = $t(null),
    [te, ee] = $t(!1),
    [ne, oe] = $t(0),
    [ce, le] = $t(800),
    ue = 20,
    de = He(() => {
      const Xe = ne(),
        Be = ce(),
        dt = B(),
        et = j(),
        Qe = F();
      if (dt <= 0 || Qe === 0) return {
        start: 0,
        end: Math.min(100, Qe)
      };
      const lt = Math.max(0, Math.floor((Xe - et) / dt) - ue),
        xe = Math.ceil(Be / dt) + ue * 2,
        rt = Math.min(Qe, lt + xe);
      return {
        start: lt,
        end: rt
      };
    }),
    pe = He(() => {
      const Xe = L(),
        {
          start: Be,
          end: dt
        } = de(),
        et = [];
      let Qe = Be > 0 ? Xe.get(Be)?.commitHash : void 0;
      for (let lt = Be; lt < dt; lt++) {
        const xe = Ne(lt + 1, Xe, Qe);
        et.push({
          ...xe,
          actualIndex: lt
        }), xe.blame && (Qe = xe.blame.commitHash);
      }
      return et;
    });
  let fe, me;
  const Ce = async () => {
    await t.editorService.openEditor({
      resource: e.options.fileUri
    });
  };
  let ye;
  const ke = () => {
      const Xe = e.options.fileUri;
      if (ye && xc(ye.fileUri, Xe)) return ye.root;
      const Be = {
        fileUri: Xe,
        root: Nib(Xe, dt => t.gitContextService.getGitRoot(dt))
      };
      return ye = Be, Be.root.then(dt => {
        dt === void 0 && ye === Be && (ye = void 0);
      }), Be.root;
    },
    Re = async (Xe, Be, dt) => {
      const et = Be.split(`
`)[0] || "Loading...",
        Qe = await ke(),
        lt = t.instantiationService.createInstance(cIe, {
          commitId: Xe,
          subject: et,
          message: Be,
          author: dt,
          repoRoot: Qe
        });
      await t.editorService.openEditor(lt, {
        pinned: !0,
        override: Cst
      });
    };
  sn(() => {
    const Xe = p(),
      Be = n ? n.getContentHeight() : void 0;
    if (Xe && Be && Be > 0) Y(Be);else {
      const dt = F(),
        et = dt * B() + j();
      dt > 0 && et > 0 && Y(et);
    }
  });
  const Ne = (Xe, Be, dt) => {
      const et = Be.get(Xe),
        Qe = et ? et.commitHash === dt && dt !== void 0 : !1,
        lt = et ? Oym(et.commitHash) : {
          baseColorIndex: 3,
          opacityIndex: 2
        },
        xe = et?.message || "";
      return {
        lineNumber: Xe,
        blame: et,
        showInfo: !Qe,
        colorIndex: lt.baseColorIndex,
        opacityIndex: lt.opacityIndex,
        author: et?.author || "Unknown",
        timeAgo: et?.authorDate ? Lym(et.authorDate) : "",
        message: xe,
        truncatedMessage: xe.length > 35 ? xe.substring(0, 35) + "\u2026" : xe
      };
    },
    Ke = async () => {
      try {
        A(!0), D(void 0);
        const Xe = e.options.fileUri,
          Be = Z(),
          dt = t.configurationService.getValue("git.blame.ignoreWhitespace") === !0,
          et = UUS(Xe, Be, dt),
          Qe = Wfa.get(et);
        if (Qe && Date.now() - Qe.timestamp < $US) {
          H(Qe.lineCount), O(Qe.data), A(!1);
          return;
        }
        if (Qe && Wfa.delete(et), !(t.workspaceContextService.getWorkspaceFolder(Xe)?.uri.fsPath || "")) {
          D("Could not determine workspace folder");
          return;
        }
        t.gitContextService.hasGitContextProvider() || (await t.gitContextService.waitForGitContextProvider());
        const rt = t.textModelService;
        let Ue,
          mt = 0;
        try {
          Ue = await rt.createModelReference(Xe);
          const Tt = Ue.object.textEditorModel;
          if (!Tt) {
            D("Could not read file");
            return;
          }
          mt = Tt.getLineCount();
        } finally {
          Ue?.dispose();
        }
        if (mt === 0) {
          D("Could not read file");
          return;
        }
        H(mt);
        const at = Xe.fsPath,
          Je = `${at}:${Be || "HEAD"}:${dt ? "ignore-whitespace" : "track-whitespace"}`;
        let ht = t1r.get(Je);
        if (!ht) {
          const Tt = Be && Be !== "HEAD" ? Be : void 0;
          ht = t.gitContextService.getGitFileLineBlameWithAbsolutePath(at, Tt), t1r.set(Je, ht);
        }
        let Ot;
        try {
          Ot = await ht;
        } catch (Tt) {
          t1r.delete(Je);
          const Wt = Tt instanceof Error ? Tt.message : String(Tt);
          if (Wt.includes("no such path") || Wt.includes("does not exist")) {
            D(`File does not exist at commit ${Be?.substring(0, 7) || "unknown"}. The file may have been added after this commit or renamed.`);
            return;
          }
          if (Wt.includes("fatal:")) {
            D(`Git error: ${Wt.split("fatal:")[1]?.trim() || Wt}`);
            return;
          }
          throw Tt;
        }
        if (!Ot || !Ot.blameInformation || Ot.blameInformation.length === 0) {
          D("No blame data available for this file");
          return;
        }
        {
          const Tt = jUS(Ot, mt);
          Tt.size > 0 && (Wfa.set(et, {
            data: Tt,
            lineCount: mt,
            timestamp: Date.now()
          }), O(Tt));
        }
      } catch (Xe) {
        D(`Failed to load blame data: ${Xe}`);
      } finally {
        A(!1);
      }
    },
    qe = async () => {
      const Xe = o();
      if (!Xe || n || s) return;
      s = !0;
      const Be = e.options.fileUri,
        dt = Z();
      let et;
      try {
        if (dt && dt !== "HEAD") {
          const at = t.workspaceContextService.getWorkspaceFolder(Be),
            {
              cwd: Je,
              path: ht
            } = Oib({
              repoRoot: await ke(),
              fileUri: Be,
              workspaceFolderUri: at?.uri,
              workspaceRelativePath: t.workspaceContextService.asRelativePath(Be, !1)
            });
          if (Je && ht) {
            const Ot = await HUS(Je, ht, dt, t.gitContextService);
            try {
              const Tt = await t.gitContextService.executeGitCommand(Je, ["show", `${dt}:${Ot}`]),
                Wt = Ae.from({
                  scheme: "cursor-file-blame-revision",
                  path: Be.path,
                  query: `${dt}:${Ot}`
                }),
                Ht = await t.textModelService.createModelReference(Be),
                Pt = Ht.object.textEditorModel?.getLanguageId() || "";
              Ht.dispose(), et = t.modelService.createModel(Tt, t.languageService.createById(Pt), Wt), r = et;
            } catch (Tt) {
              console.warn("Could not load file at revision, using current:", Tt);
              const Wt = await t.textModelService.createModelReference(Be),
                Ht = Wt.object.textEditorModel;
              if (!Ht) {
                D("Could not read file"), Wt.dispose();
                return;
              }
              const Pt = Ae.from({
                scheme: "cursor-file-blame-revision",
                path: Be.path,
                query: "fallback"
              });
              et = t.modelService.createModel(Ht.getValue(), t.languageService.createById(Ht.getLanguageId()), Pt), r = et, Wt.dispose();
            }
          } else {
            i = await t.textModelService.createModelReference(Be);
            const Ot = i.object.textEditorModel;
            if (!Ot) {
              D("Could not read file"), i.dispose(), i = void 0;
              return;
            }
            et = Ot;
          }
        } else {
          i = await t.textModelService.createModelReference(Be);
          const at = i.object.textEditorModel;
          if (!at) {
            D("Could not read file"), i.dispose(), i = void 0;
            return;
          }
          et = at;
        }
        n = t.instantiationService.createInstance(Ow, Xe, {
          readOnly: !0,
          lineNumbers: "on",
          lineDecorationsWidth: 16,
          minimap: {
            enabled: !1
          },
          scrollBeyondLastLine: !1,
          automaticLayout: !0,
          folding: !1,
          glyphMargin: !1,
          scrollbar: {
            vertical: "visible",
            horizontal: "visible"
          },
          renderLineHighlight: "all",
          contextmenu: !0
        }, {
          isSimpleWidget: !1
        }), n.setModel(et), H(et.getLineCount());
        const Qe = n.getOption(68);
        G(Qe);
        const xe = n.getLayoutInfo().contentTop ?? 0;
        q(xe);
        const rt = n.getContentHeight();
        Y(rt);
        const Ue = Xe.clientWidth,
          mt = Xe.clientHeight || 600;
        n.layout({
          width: Ue,
          height: mt
        }), requestAnimationFrame(() => {
          if (!n) return;
          const at = n.getScrollWidth();
          y(at);
        }), g(!0), s = !1;
      } catch (Qe) {
        console.error("Failed to create code editor:", Qe), s = !1;
      }
    };
  sn(() => {
    o(), Rn(() => {
      n && (n.dispose(), n = null), r && (r.dispose(), r = void 0), i && (i.dispose(), i = void 0), g(!1), s = !1;
    });
  });
  const je = (Xe, Be) => {
    if (!n) return;
    const dt = L();
    if (dt.size === 0) return;
    const et = [];
    for (let Qe = Xe + 1; Qe <= Be; Qe++) {
      const lt = dt.get(Qe);
      if (!lt) continue;
      const {
        baseColorIndex: xe,
        opacityIndex: rt
      } = Oym(lt.commitHash);
      et.push({
        range: new _t(Qe, 1, Qe, 1),
        options: {
          isWholeLine: !0,
          className: `cursor-file-blame-line-${xe} cursor-file-blame-opacity-${rt}`,
          description: "cursor-file-blame-line"
        }
      });
    }
    X = n.deltaDecorations(X, et);
  };
  sn(() => {
    const {
        start: Xe,
        end: Be
      } = de(),
      dt = L(),
      et = p();
    n && dt.size > 0 && et && je(Xe, Be);
  }), sn(() => {
    o() && !n && !s && qe();
  }), sn(() => {
    const Xe = o(),
      Be = p(),
      dt = f(),
      et = b(),
      Qe = ce();
    if (!Xe || !n || !Be || Qe <= 0 || dt <= 0) return;
    const lt = Math.max(dt, et);
    n.layout({
      width: lt,
      height: Qe
    });
  }), sn(() => {
    const Xe = o();
    if (!Xe) return;
    v(Xe.clientWidth);
    const Be = new ResizeObserver(dt => {
      for (const et of dt) v(et.contentRect.width);
    });
    Be.observe(Xe), Rn(() => {
      Be.disconnect();
    });
  }), sn(() => {
    const Xe = p(),
      Be = u();
    if (!n || !Xe) return;
    let dt = !1;
    const et = n.onDidScrollChange(rt => {
        oe(rt.scrollTop), rt.scrollWidthChanged && y(rt.scrollWidth), !dt && Be && (dt = !0, Be.scrollTop = rt.scrollTop, dt = !1);
      }),
      Qe = () => {
        !dt && Be && n && (dt = !0, n.setScrollTop(Be.scrollTop), oe(Be.scrollTop), dt = !1);
      };
    Be?.addEventListener("scroll", Qe), oe(n.getScrollTop()), Be && (Be.scrollTop = n.getScrollTop());
    const lt = n.getLayoutInfo();
    le(lt.height);
    const xe = n.onDidLayoutChange(rt => {
      le(rt.height);
    });
    Rn(() => {
      et.dispose(), xe.dispose(), Be?.removeEventListener("scroll", Qe);
    });
  }), sn(() => {
    const Xe = c(),
      Be = p(),
      dt = B(),
      et = j();
    if (!Xe || !n || !Be || dt <= 0) return;
    const Qe = n.onDidChangeCursorPosition(lt => {
      const xe = lt.position.lineNumber,
        rt = L().get(xe);
      E(rt?.commitHash ?? null);
      const Ue = (xe - 1) * dt + et,
        mt = Ue + dt,
        at = Xe.scrollTop,
        Je = at + Xe.clientHeight;
      if (Ue < at || mt > Je) {
        const ht = Ue - Xe.clientHeight / 2 + dt / 2;
        Xe.scrollTop = Math.max(0, ht);
      }
    });
    Rn(() => {
      Qe.dispose();
    });
  }), sn(() => {
    const Be = t.gitContextService.onDidRunGitStatus(() => {
      t1r.clear();
    });
    Rn(() => {
      Be.dispose();
    });
  }), il(() => {
    Ke();
    const Xe = t.configurationService.onDidChangeConfiguration(Be => {
      Be.affectsConfiguration("git.blame.ignoreWhitespace") && Ke();
    });
    Rn(() => {
      Xe.dispose();
    });
  }), sn(() => {
    if (!(!me || fe)) try {
      const Xe = t.instantiationService.invokeFunction(Qe => Qe.get(Mv)),
        Be = t.instantiationService.invokeFunction(Qe => Qe.get(Tn)),
        dt = t.instantiationService.invokeFunction(Qe => Qe.get(_a)),
        et = t.instantiationService.invokeFunction(Qe => Qe.get(Yr));
      fe = new BUS(Xe, Be, dt, et), me.appendChild(fe.getDomNode()), Rn(() => {
        fe && (fe.dispose(), fe = void 0);
      });
    } catch (Xe) {
      console.error("[CursorFileBlamePane] Failed to initialize find widget:", Xe);
    }
  }), sn(() => {
    const Xe = p(),
      Be = B(),
      dt = j(),
      et = c();
    Xe && fe && n && fe.setEditor(n, et, Be, dt);
  }), sn(() => {
    const Xe = c();
    if (!Xe) return;
    const Be = dt => {
      const et = (dt.metaKey || dt.ctrlKey) && dt.key.toLowerCase() === "f",
        Qe = (dt.metaKey || dt.ctrlKey) && dt.key.toLowerCase() === "g" && !dt.shiftKey,
        lt = (dt.metaKey || dt.ctrlKey) && dt.key.toLowerCase() === "g" && dt.shiftKey;
      if (et && fe) {
        dt.preventDefault(), dt.stopPropagation();
        let xe;
        if (n) {
          const rt = n.getSelection();
          if (rt && !rt.isEmpty()) {
            const Ue = n.getModel();
            Ue && rt.startLineNumber === rt.endLineNumber && (xe = Ue.getValueInRange(rt)?.trim());
          }
        }
        fe.isVisible() ? xe ? (fe.updateSearchString(xe), setTimeout(() => fe?.selectAllText(), 0)) : setTimeout(() => {
          fe?.focusInput(), fe?.selectAllText();
        }, 0) : (fe.show(xe), setTimeout(() => {
          fe?.focusInput(), xe && fe?.selectAllText();
        }, 0));
      } else Qe && fe ? (dt.preventDefault(), dt.stopPropagation(), fe.isVisible() || (fe.show(), setTimeout(() => fe?.focusInput(), 0)), fe.find(!1)) : lt && fe && (dt.preventDefault(), dt.stopPropagation(), fe.isVisible() || (fe.show(), setTimeout(() => fe?.focusInput(), 0)), fe.find(!0));
    };
    Xe.addEventListener("keydown", Be, !0), Rn(() => {
      Xe.removeEventListener("keydown", Be, !0);
    });
  });
  const it = He(() => {
      const Xe = e.options.filePath;
      return Xe.split("/").pop() || Xe;
    }),
    Ge = He(() => {
      const Xe = K();
      if (Xe === null) return null;
      const Be = L(),
        dt = Xe > 0 ? Be.get(Xe) : void 0;
      return Ne(Xe + 1, Be, dt?.commitHash);
    });
  return (() => {
    var Xe = DUS(),
      Be = Xe.firstChild,
      dt = Be.nextSibling,
      et = dt.firstChild,
      Qe = et.firstChild,
      lt = et.nextSibling,
      xe = lt.firstChild,
      rt = xe.nextSibling,
      Ue = lt.nextSibling,
      mt = Ue.firstChild,
      at = mt.firstChild;
    return ou(Je => {
      me = Je;
    }, Be), Fe(xe, it), Fe(rt, () => e.options.filePath), mt.addEventListener("click", () => void Ce()), Fe(Xe, _e(Dt, {
      get when() {
        return Wr(() => !!Z())() && Z() !== "HEAD";
      },
      get children() {
        var Je = xUS(),
          ht = Je.firstChild;
        return Fe(ht, () => Z()?.substring(0, 7)), Fe(Je, _e(Dt, {
          get when() {
            return e.options.revisionMessage;
          },
          get children() {
            var Ot = CUS();
            return Fe(Ot, () => e.options.revisionMessage), Ot;
          }
        }), null), Fe(Je, _e(Dt, {
          get when() {
            return e.options.revisionAuthor || e.options.revisionTimestamp;
          },
          get children() {
            var Ot = IUS();
            return Fe(Ot, _e(Dt, {
              get when() {
                return e.options.revisionAuthor;
              },
              get children() {
                var Tt = TUS();
                return Fe(Tt, () => e.options.revisionAuthor), Tt;
              }
            }), null), Fe(Ot, _e(Dt, {
              get when() {
                return e.options.revisionTimestamp;
              },
              get children() {
                var Tt = EUS();
                return Fe(Tt, () => Lym(e.options.revisionTimestamp)), Tt;
              }
            }), null), Ot;
          }
        }), null), Je;
      }
    }), null), Fe(Xe, _e(Dt, {
      get when() {
        return x();
      },
      get children() {
        var Je = AUS(),
          ht = Je.firstChild;
        return Fe(Je, _e(Sst, {
          size: 24
        }), ht), Je;
      }
    }), null), Fe(Xe, _e(Dt, {
      get when() {
        return M();
      },
      get children() {
        var Je = RUS(),
          ht = Je.firstChild,
          Ot = ht.nextSibling;
        return Fe(Ot, M), Dn(() => Ki(ht, Ft.asClassName(Oe.warning))), Je;
      }
    }), null), Fe(Xe, _e(Dt, {
      get when() {
        return Wr(() => !x())() && !M();
      },
      get children() {
        var Je = MUS(),
          ht = Je.firstChild,
          Ot = ht.firstChild,
          Tt = Ot.nextSibling,
          Wt = Tt.nextSibling,
          Ht = ht.nextSibling;
        return ht.addEventListener("mouseleave", () => {
          setTimeout(() => {
            te() || Q(null);
          }, 100);
        }), ou(h, ht), Ot.style.setProperty("flex-shrink", "0"), Tt.style.setProperty("flex-shrink", "0"), Fe(ht, _e(Nm, {
          get each() {
            return pe();
          },
          children: Pt => {
            const Kt = () => {
              const gt = w();
              return gt !== null && Pt.blame?.commitHash === gt;
            };
            return (() => {
              var gt = NUS();
              return gt.addEventListener("mouseenter", () => Q(Pt.actualIndex)), Fe(gt, _e(Dt, {
                get when() {
                  return Pt.showInfo && Pt.blame;
                },
                get children() {
                  return [(() => {
                    var st = PUS();
                    return Fe(st, () => Pt.truncatedMessage), Dn(() => Bs(st, "title", Pt.message)), st;
                  })(), (() => {
                    var st = LUS(),
                      tt = st.firstChild;
                    return Fe(tt, () => Pt.timeAgo), st;
                  })()];
                }
              })), Dn(st => {
                var tt = `cursor-file-blame-row cursor-file-blame-color-${Pt.colorIndex} cursor-file-blame-opacity-${Pt.opacityIndex}${Kt() ? " cursor-file-blame-row-active" : ""}`,
                  St = `${B()}px`;
                return tt !== st.e && Ki(gt, st.e = tt), St !== st.t && ((st.t = St) != null ? gt.style.setProperty("height", St) : gt.style.removeProperty("height")), st;
              }, {
                e: void 0,
                t: void 0
              }), gt;
            })();
          }
        }), Wt), Wt.style.setProperty("flex-shrink", "0"), Fe(Je, _e(Dt, {
          get when() {
            return Ge();
          },
          children: Pt => (() => {
            var Kt = FUS(),
              gt = Kt.firstChild,
              st = gt.firstChild,
              tt = st.nextSibling,
              St = gt.nextSibling,
              kt = St.firstChild,
              bt = kt.nextSibling,
              Bt = St.nextSibling,
              Xt = Bt.firstChild,
              tn = Xt.nextSibling;
            return Kt.addEventListener("mouseleave", () => {
              ee(!1), Q(null);
            }), Kt.addEventListener("mouseenter", () => ee(!0)), Fe(tt, () => Pt().author), Fe(bt, () => Pt().message), Fe(tn, (() => {
              var ln = Wr(() => !!Pt().blame?.authorDate);
              return () => ln() ? new Date(Pt().blame.authorDate).toLocaleString() : "";
            })()), Fe(Kt, _e(Dt, {
              get when() {
                return Wr(() => !!Pt().blame)() && !XHo(Pt().blame.commitHash);
              },
              get children() {
                var ln = OUS(),
                  an = ln.firstChild;
                return an.addEventListener("click", pn => {
                  pn.preventDefault();
                  const In = Pt().blame;
                  In && Re(In.commitHash, In.message, In.author);
                }), Dn(() => Bs(an, "href", `cursorblame:commit/${Pt().blame.commitHash}`)), ln;
              }
            }), null), Dn(ln => (ln = `${j() + (K() ?? 0) * B() - ne()}px`) != null ? Kt.style.setProperty("top", ln) : Kt.style.removeProperty("top")), Kt;
          })()
        }), Ht), ou(a, Ht), Ht.style.setProperty("flex", "1"), Ht.style.setProperty("min-height", "0"), Dn(Pt => {
          var Kt = `${j()}px`,
            gt = `${de().start * B()}px`,
            st = `${Math.max(0, (F() - de().end) * B())}px`;
          return Kt !== Pt.e && ((Pt.e = Kt) != null ? Ot.style.setProperty("height", Kt) : Ot.style.removeProperty("height")), gt !== Pt.t && ((Pt.t = gt) != null ? Tt.style.setProperty("height", gt) : Tt.style.removeProperty("height")), st !== Pt.a && ((Pt.a = st) != null ? Wt.style.setProperty("height", st) : Wt.style.removeProperty("height")), Pt;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Je;
      }
    }), null), Dn(Je => {
      var ht = Ft.asClassName(Oe.gitCommit),
        Ot = Ft.asClassName(Oe.goToFile);
      return ht !== Je.e && Ki(Qe, Je.e = ht), Ot !== Je.t && Ki(at, Je.t = Ot), Je;
    }, {
      e: void 0,
      t: void 0
    }), Xe;
  })();
}
var qUS = (e, t, n) => IS(() => _e(VUS, {
    options: n
  }), e, t),
  jfa = "workbench.editor.cursorfileblame",
  Vfa = class {
    constructor(e) {
      this.instantiationService = e;
    }
    canSerialize(e) {
      return e instanceof fRt;
    }
    serialize(e) {
      if (e instanceof fRt) return JSON.stringify({
        fileUri: e.options.fileUri.toString(),
        filePath: e.options.filePath,
        revision: e.options.revision,
        revisionMessage: e.options.revisionMessage,
        revisionAuthor: e.options.revisionAuthor,
        revisionTimestamp: e.options.revisionTimestamp
      });
    }
    deserialize(e, t) {
      try {
        const {
          fileUri: n,
          filePath: i,
          revision: r,
          revisionMessage: s,
          revisionAuthor: o,
          revisionTimestamp: a
        } = JSON.parse(t);
        return e.createInstance(fRt, {
          fileUri: Ae.parse(n),
          filePath: i,
          revision: r,
          revisionMessage: s,
          revisionAuthor: o,
          revisionTimestamp: a
        });
      } catch {
        return;
      }
    }
  };
Vfa = re([C(0, wt)], Vfa);