var ZtI = (t, e, n) => mC(() => Ie(QtI, {
    options: n
  }), t, e),
  ljn = "workbench.editor.cursorblame",
  iGc = class {
    constructor(t) {
      this.instantiationService = t;
    }
    canSerialize(t) {
      return t instanceof Kpt;
    }
    serialize(t) {
      if (t instanceof Kpt) return JSON.stringify({
        options: t.options
      });
    }
    deserialize(t, e) {
      try {
        const {
          options: n
        } = JSON.parse(e);
        return t.createInstance(Kpt, n);
      } catch {
        return;
      }
    }
  };
iGc = Ae([F(0, _n)], iGc);
var BIb = class err extends MA {
  constructor(e) {
    super(), this.options = e;
  }
  get typeId() {
    return err.ID;
  }
  get editorId() {
    return ljn;
  }
  get resource() {
    const e = this.options.repoRoot ? new URLSearchParams({
      repoRoot: this.options.repoRoot
    }).toString() : void 0;
    return st.from({
      scheme: Mt.cursorBlame,
      path: `commit/${this.options.commitId}`,
      query: e
    });
  }
  get capabilities() {
    return 2;
  }
  matches(e) {
    return super.matches(e) ? !0 : e instanceof err ? this.options.commitId === e.options.commitId && this.options.repoRoot === e.options.repoRoot : !(e instanceof MA) && "resource" in e && e.resource ? e.resource.scheme === Mt.cursorBlame && e.resource.path === `commit/${this.options.commitId}` && e.resource.query === this.resource.query : !1;
  }
  getName() {
    const e = this.options.displayId || this.options.commitId.substring(0, 7),
      n = this.options.subject,
      i = `${e}: ${n}`;
    return i.length <= 50 ? i : i.substring(0, 47) + "...";
  }
  getTitle(e) {
    const n = this.options.displayId || this.options.commitId.substring(0, 7),
      i = this.options.subject;
    if (e === 2) {
      const s = this.options.author ? ` by ${this.options.author}` : "";
      return `${n}: ${i}${s}`;
    }
    const r = `${n}: ${i}`;
    return r.length <= 50 ? r : r.substring(0, 47) + "...";
  }
  getIcon() {
    return yt.gitCommit;
  }
  toJSON() {
    return {
      options: this.options
    };
  }
  toUntyped() {
    return {
      resource: this.resource,
      options: {
        override: err.ID,
        pinned: !0
      }
    };
  }
  copy() {
    return new err(this.options);
  }
};
BIb.ID = "workbench.editor.cursorblame.input";
var Kpt = BIb,
  cjn = class extends xX {
    constructor(t, e, n, i, r) {
      super(cjn.ID, t, e, n), this._instantiationService = i, this._analyticsService = r, this._solidDisposable = this._register(new ei()), this._inputDisposable = this._register(new ei());
    }
    createEditor(t) {}
    async setInput(t, e, n, i) {
      await super.setInput(t, {
        ...e,
        pinned: !0
      }, n, i);
      const r = this.getContainer();
      if (!r) return;
      const s = this._currentCommitId !== t.options.commitId,
        o = this._currentRepoRoot !== t.options.repoRoot;
      (!this._solidDisposable.value || s || o) && (this._solidDisposable.clear(), r.replaceChildren(), this._currentCommitId = t.options.commitId, this._currentRepoRoot = t.options.repoRoot, this._solidDisposable.value = ZtI(r, this._instantiationService, t.options), this._analyticsService.trackEvent("cursor_blame.ai_details_opened")), this._inputDisposable.clear(), this._inputDisposable.value = t.onWillDispose(() => {
        this._solidDisposable.clear();
      });
    }
    layout(t) {}
    dispose() {
      this._solidDisposable.clear(), this._inputDisposable.clear(), super.dispose();
    }
  };
cjn.ID = ljn, cjn = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, Zr)], cjn);
var JtI = Ct("<span class=cursor-file-blame-revision-message>"),
  enI = Ct("<span class=cursor-file-blame-revision-author>"),
  tnI = Ct("<span class=cursor-file-blame-revision-time>"),
  nnI = Ct("<span class=cursor-file-blame-revision-meta>"),
  inI = Ct("<div class=cursor-file-blame-revision-info><span class=cursor-file-blame-revision-hash>"),
  rnI = Ct("<div class=cursor-file-blame-loading><span>Loading blame data..."),
  snI = Ct("<div class=cursor-file-blame-error><span></span><span>"),
  onI = Ct("<div class=cursor-file-blame-main-container><div class=cursor-file-blame-column><div></div><div></div><div></div></div><div class=cursor-file-blame-editor>"),
  anI = Ct('<div class=cursor-file-blame-container><div class=cursor-file-blame-find-widget-container></div><div class=cursor-file-blame-header><div class=cursor-file-blame-header-icon><span></span></div><div class=cursor-file-blame-header-title><span class=cursor-file-blame-filename></span><span class=cursor-file-blame-filepath></span></div><div class=cursor-file-blame-header-actions><button class=cursor-file-blame-header-action title="Open original file"><span>'),
  lnI = Ct("<span class=cursor-file-blame-message>"),
  cnI = Ct("<div class=cursor-file-blame-row-actions><span class=cursor-file-blame-time>"),
  unI = Ct("<div>"),
  dnI = Ct("<div class=cursor-file-blame-hover-line><a class=cursor-file-blame-hover-link>Open in Cursor Blame"),
  hnI = Ct('<div class="cursor-file-blame-hover cursor-file-blame-hover-visible"><div class=cursor-file-blame-hover-line><span class=cursor-file-blame-hover-label>Author:</span><span class=cursor-file-blame-hover-value></span></div><div class="cursor-file-blame-hover-line cursor-file-blame-hover-message-line"><span class=cursor-file-blame-hover-label>Message:</span><span class="cursor-file-blame-hover-value cursor-file-blame-hover-message"></span></div><div class=cursor-file-blame-hover-line><span class=cursor-file-blame-hover-label>When:</span><span class=cursor-file-blame-hover-value>'),
  pnI = class extends CRt {
    constructor(t, e, n, i) {
      super({
        showCommonFindToggles: !0,
        checkImeCompletionState: !0,
        showResultCount: !0,
        initialWidth: 310,
        enableSash: !1
      }, t, e, n, i), this.editorRef = null, this.scrollContainerRef = null, this.allMatches = [], this.currentMatchIndex = -1, this.lineHeightValue = 19, this.topPaddingValue = 0, this.matchDecorationIds = [], this.currentMatchDecorationIds = [];
      const r = this.getFindInputDomNode();
      r && this.onkeydown(r, s => {
        s.keyCode === Xe.Enter && (this.find(s.shiftKey), s.preventDefault(), s.stopPropagation());
      });
    }
    setEditor(t, e, n, i) {
      this.editorRef = t, this.scrollContainerRef = e, this.lineHeightValue = n, this.topPaddingValue = i;
    }
    updateDecorations() {
      if (!this.editorRef || (this.matchDecorationIds = this.editorRef.deltaDecorations(this.matchDecorationIds, []), this.currentMatchDecorationIds = this.editorRef.deltaDecorations(this.currentMatchDecorationIds, []), this.allMatches.length === 0)) return;
      const t = this.allMatches.map((e, n) => ({
        range: e.range,
        options: {
          description: "file-blame-find-match",
          inlineClassName: n === this.currentMatchIndex ? "findMatch" : "findMatchHighlight",
          overviewRuler: {
            color: "rgba(246, 185, 77, 0.7)",
            position: 1
          }
        }
      }));
      this.matchDecorationIds = this.editorRef.deltaDecorations([], t);
    }
    clearDecorations() {
      this.editorRef && (this.matchDecorationIds = this.editorRef.deltaDecorations(this.matchDecorationIds, []), this.currentMatchDecorationIds = this.editorRef.deltaDecorations(this.currentMatchDecorationIds, []));
    }
    layout(t) {
      super.layout(500);
    }
    show(t) {
      super.show(t), this.updateResultCount();
    }
    hide() {
      this.clearDecorations(), super.hide();
    }
    find(t) {
      if (!this.inputValue || !this.editorRef) {
        this.allMatches = [], this.currentMatchIndex = -1, this.clearDecorations(), this.updateResultCount();
        return;
      }
      if (this.allMatches.length === 0 || this.currentMatchIndex < 0) {
        if (this.allMatches = this.findAllMatches(), this.allMatches.length === 0) {
          this.currentMatchIndex = -1, this.clearDecorations(), this.updateResultCount();
          return;
        }
        this.currentMatchIndex = t ? this.allMatches.length - 1 : 0;
      } else t ? this.currentMatchIndex = (this.currentMatchIndex - 1 + this.allMatches.length) % this.allMatches.length : this.currentMatchIndex = (this.currentMatchIndex + 1) % this.allMatches.length;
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
      const t = this.inputValue;
      if (!t || !this.editorRef) return [];
      const e = this.editorRef.getModel();
      if (!e) return [];
      const n = this._getRegexValue(),
        i = this._getCaseSensitiveValue(),
        r = this._getWholeWordValue();
      try {
        return e.findMatches(t, !0, n, i, r ? null : "", !1, 1e4);
      } catch {
        return [];
      }
    }
    goToMatch(t) {
      if (t < 0 || t >= this.allMatches.length || !this.editorRef) return;
      const e = this.allMatches[t];
      if (this.editorRef.setSelection(e.range), this.scrollContainerRef) {
        const i = (e.range.startLineNumber - 1) * this.lineHeightValue + this.topPaddingValue,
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
      const t = this.getFindInputDomNode();
      if (t) {
        const e = t.querySelector("input");
        e && e.select();
      }
    }
    updateSearchString(t) {
      const e = this.getFindInputDomNode();
      if (e) {
        const n = e.querySelector("input");
        if (n) {
          n.value = t;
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
  rGc = new Mv(20);
function mnI(t, e, n) {
  return `${t.toString()}@${e || "HEAD"}:${n ? "ignore-whitespace" : "track-whitespace"}`;
}
var fnI = 300 * 1e3,
  sGc = new Mv(500),
  UIb = Date.now();
function jIb(t) {
  if (!t) return "";
  const e = Date.now();
  e - UIb > 3600 * 1e3 && (sGc.clear(), UIb = e);
  const n = sGc.get(t);
  if (n !== void 0) return n;
  const i = e - t,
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
  return sGc.set(t, s), s;
}
async function gnI(t, e, n, i) {
  try {
    if ((await i.executeGitCommand(t, ["ls-tree", n, "--", e])).trim()) return e;
  } catch {}
  try {
    const s = (await i.executeGitCommand(t, ["log", "--follow", "--format=%H", "--name-only", "--reverse", "--", e])).split(`
`);
    let o,
      a = "";
    for (let l = 0; l < s.length; l++) {
      const c = s[l].trim();
      if (c) {
        if (c.length === 40 && /^[0-9a-f]{40}$/.test(c)) a = c;else if (c && a) try {
          if (await i.executeGitCommand(t, ["merge-base", "--is-ancestor", a, n]), (await i.executeGitCommand(t, ["ls-tree", n, "--", c])).trim()) {
            o = c;
            break;
          }
        } catch {}
      }
    }
    if (o) return o;
  } catch (r) {
    console.warn("Could not determine file path at revision:", r);
  }
  return e;
}
var vnI = 4,
  _nI = 4,
  $Ib = new Mv(1e3);
function HIb(t) {
  if (!t || t.length < 2) return {
    baseColorIndex: 3,
    opacityIndex: 2
  };
  const e = $Ib.get(t);
  if (e) return e;
  const n = parseInt(t[0], 16),
    i = isNaN(n) ? 0 : n % vnI,
    r = parseInt(t[1], 16),
    s = isNaN(r) ? 2 : r % _nI,
    o = {
      baseColorIndex: i,
      opacityIndex: s
    };
  return $Ib.set(t, o), o;
}
var JYs = new Mv(50);
function bnI(t, e) {
  const n = new Map();
  for (const i of t.blameInformation) {
    if (t.isRepositoryShallow && i.isShallowBoundary) continue;
    const r = i.hash,
      s = i.authorName || "Unknown",
      o = i.authorDate || 0,
      a = i.subject || "",
      l = {
        commitHash: r,
        author: s,
        authorDate: o,
        message: a
      };
    for (const c of i.ranges) for (let u = c.startLineNumber; u <= c.endLineNumber; u++) u <= e && n.set(u, l);
  }
  return n;
}
function ynI(t) {
  const e = as();
  let n = null,
    i,
    r,
    s = !1;
  const [o, a] = Yt(null),
    [l, c] = Yt(null),
    [u, d] = Yt(null),
    [h, p] = Yt(!1),
    [f, g] = Yt(0),
    [_, b] = Yt(0),
    [y, S] = Yt(null),
    [k, w] = Yt(!0),
    [T, I] = Yt(),
    [A, P] = Yt(new Map()),
    [M, N] = Yt(0),
    [O, U] = Yt(19),
    [j, $] = Yt(0),
    [H, W] = Yt(500),
    z = vt(() => t.options.revision);
  let K = [];
  const [G, Y] = Yt(null),
    [Q, X] = Yt(!1),
    [ee, te] = Yt(0),
    [ie, re] = Yt(800),
    se = 20,
    oe = vt(() => {
      const Te = ee(),
        Ce = ie(),
        De = O(),
        Re = j(),
        Me = M();
      if (De <= 0 || Me === 0) return {
        start: 0,
        end: Math.min(100, Me)
      };
      const Fe = Math.max(0, Math.floor((Te - Re) / De) - se),
        we = Math.ceil(Ce / De) + se * 2,
        $e = Math.min(Me, Fe + we);
      return {
        start: Fe,
        end: $e
      };
    }),
    le = vt(() => {
      const Te = A(),
        {
          start: Ce,
          end: De
        } = oe(),
        Re = [];
      let Me = Ce > 0 ? Te.get(Ce)?.commitHash : void 0;
      for (let Fe = Ce; Fe < De; Fe++) {
        const we = fe(Fe + 1, Te, Me);
        Re.push({
          ...we,
          actualIndex: Fe
        }), we.blame && (Me = we.blame.commitHash);
      }
      return Re;
    });
  let ce, ae;
  const de = async () => {
    await e.editorService.openEditor({
      resource: t.options.fileUri
    });
  };
  let ue;
  const pe = () => {
      const Te = t.options.fileUri;
      if (ue && Xc(ue.fileUri, Te)) return ue.root;
      const Ce = {
        fileUri: Te,
        root: PtI(Te, De => e.gitContextService.getGitRoot(De))
      };
      return ue = Ce, Ce.root.then(De => {
        De === void 0 && ue === Ce && (ue = void 0);
      }), Ce.root;
    },
    me = async (Te, Ce, De) => {
      const Re = Ce.split(`
`)[0] || "Loading...",
        Me = await pe(),
        Fe = e.instantiationService.createInstance(Kpt, {
          commitId: Te,
          subject: Re,
          message: Ce,
          author: De,
          repoRoot: Me
        });
      await e.editorService.openEditor(Fe, {
        pinned: !0,
        override: ljn
      });
    };
  jn(() => {
    const Te = h(),
      Ce = n ? n.getContentHeight() : void 0;
    if (Te && Ce && Ce > 0) W(Ce);else {
      const De = M(),
        Re = De * O() + j();
      De > 0 && Re > 0 && W(Re);
    }
  });
  const fe = (Te, Ce, De) => {
      const Re = Ce.get(Te),
        Me = Re ? Re.commitHash === De && De !== void 0 : !1,
        Fe = Re ? HIb(Re.commitHash) : {
          baseColorIndex: 3,
          opacityIndex: 2
        },
        we = Re?.message || "";
      return {
        lineNumber: Te,
        blame: Re,
        showInfo: !Me,
        colorIndex: Fe.baseColorIndex,
        opacityIndex: Fe.opacityIndex,
        author: Re?.author || "Unknown",
        timeAgo: Re?.authorDate ? jIb(Re.authorDate) : "",
        message: we,
        truncatedMessage: we.length > 35 ? we.substring(0, 35) + "\u2026" : we
      };
    },
    be = async () => {
      try {
        w(!0), I(void 0);
        const Te = t.options.fileUri,
          Ce = z(),
          De = e.configurationService.getValue("git.blame.ignoreWhitespace") === !0,
          Re = mnI(Te, Ce, De),
          Me = rGc.get(Re);
        if (Me && Date.now() - Me.timestamp < fnI) {
          N(Me.lineCount), P(Me.data), w(!1);
          return;
        }
        if (Me && rGc.delete(Re), !(e.workspaceContextService.getWorkspaceFolder(Te)?.uri.fsPath || "")) {
          I("Could not determine workspace folder");
          return;
        }
        e.gitContextService.hasGitContextProvider() || (await e.gitContextService.waitForGitContextProvider());
        const $e = e.textModelService;
        let Le,
          qe = 0;
        try {
          Le = await $e.createModelReference(Te);
          const it = Le.object.textEditorModel;
          if (!it) {
            I("Could not read file");
            return;
          }
          qe = it.getLineCount();
        } finally {
          Le?.dispose();
        }
        if (qe === 0) {
          I("Could not read file");
          return;
        }
        N(qe);
        const Ue = Te.fsPath,
          Pe = `${Ue}:${Ce || "HEAD"}:${De ? "ignore-whitespace" : "track-whitespace"}`;
        let Oe = JYs.get(Pe);
        if (!Oe) {
          const it = Ce && Ce !== "HEAD" ? Ce : void 0;
          Oe = e.gitContextService.getGitFileLineBlameWithAbsolutePath(Ue, it), JYs.set(Pe, Oe);
        }
        let Je;
        try {
          Je = await Oe;
        } catch (it) {
          JYs.delete(Pe);
          const rt = it instanceof Error ? it.message : String(it);
          if (rt.includes("no such path") || rt.includes("does not exist")) {
            I(`File does not exist at commit ${Ce?.substring(0, 7) || "unknown"}. The file may have been added after this commit or renamed.`);
            return;
          }
          if (rt.includes("fatal:")) {
            I(`Git error: ${rt.split("fatal:")[1]?.trim() || rt}`);
            return;
          }
          throw it;
        }
        if (!Je || !Je.blameInformation || Je.blameInformation.length === 0) {
          I("No blame data available for this file");
          return;
        }
        {
          const it = bnI(Je, qe);
          it.size > 0 && (rGc.set(Re, {
            data: it,
            lineCount: qe,
            timestamp: Date.now()
          }), P(it));
        }
      } catch (Te) {
        I(`Failed to load blame data: ${Te}`);
      } finally {
        w(!1);
      }
    },
    ge = async () => {
      const Te = o();
      if (!Te || n || s) return;
      s = !0;
      const Ce = t.options.fileUri,
        De = z();
      let Re;
      try {
        if (De && De !== "HEAD") {
          const Ue = e.workspaceContextService.getWorkspaceFolder(Ce),
            {
              cwd: Pe,
              path: Oe
            } = MtI({
              repoRoot: await pe(),
              fileUri: Ce,
              workspaceFolderUri: Ue?.uri,
              workspaceRelativePath: e.workspaceContextService.asRelativePath(Ce, !1)
            });
          if (Pe && Oe) {
            const Je = await gnI(Pe, Oe, De, e.gitContextService);
            try {
              const it = await e.gitContextService.executeGitCommand(Pe, ["show", `${De}:${Je}`]),
                rt = st.from({
                  scheme: "cursor-file-blame-revision",
                  path: Ce.path,
                  query: `${De}:${Je}`
                }),
                Ke = await e.textModelService.createModelReference(Ce),
                nt = Ke.object.textEditorModel?.getLanguageId() || "";
              Ke.dispose(), Re = e.modelService.createModel(it, e.languageService.createById(nt), rt), r = Re;
            } catch (it) {
              console.warn("Could not load file at revision, using current:", it);
              const rt = await e.textModelService.createModelReference(Ce),
                Ke = rt.object.textEditorModel;
              if (!Ke) {
                I("Could not read file"), rt.dispose();
                return;
              }
              const nt = st.from({
                scheme: "cursor-file-blame-revision",
                path: Ce.path,
                query: "fallback"
              });
              Re = e.modelService.createModel(Ke.getValue(), e.languageService.createById(Ke.getLanguageId()), nt), r = Re, rt.dispose();
            }
          } else {
            i = await e.textModelService.createModelReference(Ce);
            const Je = i.object.textEditorModel;
            if (!Je) {
              I("Could not read file"), i.dispose(), i = void 0;
              return;
            }
            Re = Je;
          }
        } else {
          i = await e.textModelService.createModelReference(Ce);
          const Ue = i.object.textEditorModel;
          if (!Ue) {
            I("Could not read file"), i.dispose(), i = void 0;
            return;
          }
          Re = Ue;
        }
        n = e.instantiationService.createInstance(k4, Te, {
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
        }), n.setModel(Re), N(Re.getLineCount());
        const Me = n.getOption(68);
        U(Me);
        const we = n.getLayoutInfo().contentTop ?? 0;
        $(we);
        const $e = n.getContentHeight();
        W($e);
        const Le = Te.clientWidth,
          qe = Te.clientHeight || 600;
        n.layout({
          width: Le,
          height: qe
        }), requestAnimationFrame(() => {
          if (!n) return;
          const Ue = n.getScrollWidth();
          b(Ue);
        }), p(!0), s = !1;
      } catch (Me) {
        console.error("Failed to create code editor:", Me), s = !1;
      }
    };
  jn(() => {
    o(), Zn(() => {
      n && (n.dispose(), n = null), r && (r.dispose(), r = void 0), i && (i.dispose(), i = void 0), p(!1), s = !1;
    });
  });
  const _e = (Te, Ce) => {
    if (!n) return;
    const De = A();
    if (De.size === 0) return;
    const Re = [];
    for (let Me = Te + 1; Me <= Ce; Me++) {
      const Fe = De.get(Me);
      if (!Fe) continue;
      const {
        baseColorIndex: we,
        opacityIndex: $e
      } = HIb(Fe.commitHash);
      Re.push({
        range: new zt(Me, 1, Me, 1),
        options: {
          isWholeLine: !0,
          className: `cursor-file-blame-line-${we} cursor-file-blame-opacity-${$e}`,
          description: "cursor-file-blame-line"
        }
      });
    }
    K = n.deltaDecorations(K, Re);
  };
  jn(() => {
    const {
        start: Te,
        end: Ce
      } = oe(),
      De = A(),
      Re = h();
    n && De.size > 0 && Re && _e(Te, Ce);
  }), jn(() => {
    o() && !n && !s && ge();
  }), jn(() => {
    const Te = o(),
      Ce = h(),
      De = f(),
      Re = _(),
      Me = ie();
    if (!Te || !n || !Ce || Me <= 0 || De <= 0) return;
    const Fe = Math.max(De, Re);
    n.layout({
      width: Fe,
      height: Me
    });
  }), jn(() => {
    const Te = o();
    if (!Te) return;
    g(Te.clientWidth);
    const Ce = new ResizeObserver(De => {
      for (const Re of De) g(Re.contentRect.width);
    });
    Ce.observe(Te), Zn(() => {
      Ce.disconnect();
    });
  }), jn(() => {
    const Te = h(),
      Ce = u();
    if (!n || !Te) return;
    let De = !1;
    const Re = n.onDidScrollChange($e => {
        te($e.scrollTop), $e.scrollWidthChanged && b($e.scrollWidth), !De && Ce && (De = !0, Ce.scrollTop = $e.scrollTop, De = !1);
      }),
      Me = () => {
        !De && Ce && n && (De = !0, n.setScrollTop(Ce.scrollTop), te(Ce.scrollTop), De = !1);
      };
    Ce?.addEventListener("scroll", Me), te(n.getScrollTop()), Ce && (Ce.scrollTop = n.getScrollTop());
    const Fe = n.getLayoutInfo();
    re(Fe.height);
    const we = n.onDidLayoutChange($e => {
      re($e.height);
    });
    Zn(() => {
      Re.dispose(), we.dispose(), Ce?.removeEventListener("scroll", Me);
    });
  }), jn(() => {
    const Te = l(),
      Ce = h(),
      De = O(),
      Re = j();
    if (!Te || !n || !Ce || De <= 0) return;
    const Me = n.onDidChangeCursorPosition(Fe => {
      const we = Fe.position.lineNumber,
        $e = A().get(we);
      S($e?.commitHash ?? null);
      const Le = (we - 1) * De + Re,
        qe = Le + De,
        Ue = Te.scrollTop,
        Pe = Ue + Te.clientHeight;
      if (Le < Ue || qe > Pe) {
        const Oe = Le - Te.clientHeight / 2 + De / 2;
        Te.scrollTop = Math.max(0, Oe);
      }
    });
    Zn(() => {
      Me.dispose();
    });
  }), jn(() => {
    const Ce = e.gitContextService.onDidRunGitStatus(() => {
      JYs.clear();
    });
    Zn(() => {
      Ce.dispose();
    });
  }), tu(() => {
    be();
    const Te = e.configurationService.onDidChangeConfiguration(Ce => {
      Ce.affectsConfiguration("git.blame.ignoreWhitespace") && be();
    });
    Zn(() => {
      Te.dispose();
    });
  }), jn(() => {
    if (!(!ae || ce)) try {
      const Te = e.instantiationService.invokeFunction(Me => Me.get(XN)),
        Ce = e.instantiationService.invokeFunction(Me => Me.get(Dr)),
        De = e.instantiationService.invokeFunction(Me => Me.get(iv)),
        Re = e.instantiationService.invokeFunction(Me => Me.get(Nl));
      ce = new pnI(Te, Ce, De, Re), ae.appendChild(ce.getDomNode()), Zn(() => {
        ce && (ce.dispose(), ce = void 0);
      });
    } catch (Te) {
      console.error("[CursorFileBlamePane] Failed to initialize find widget:", Te);
    }
  }), jn(() => {
    const Te = h(),
      Ce = O(),
      De = j(),
      Re = l();
    Te && ce && n && ce.setEditor(n, Re, Ce, De);
  }), jn(() => {
    const Te = l();
    if (!Te) return;
    const Ce = De => {
      const Re = (De.metaKey || De.ctrlKey) && De.key.toLowerCase() === "f",
        Me = (De.metaKey || De.ctrlKey) && De.key.toLowerCase() === "g" && !De.shiftKey,
        Fe = (De.metaKey || De.ctrlKey) && De.key.toLowerCase() === "g" && De.shiftKey;
      if (Re && ce) {
        De.preventDefault(), De.stopPropagation();
        let we;
        if (n) {
          const $e = n.getSelection();
          if ($e && !$e.isEmpty()) {
            const Le = n.getModel();
            Le && $e.startLineNumber === $e.endLineNumber && (we = Le.getValueInRange($e)?.trim());
          }
        }
        ce.isVisible() ? we ? (ce.updateSearchString(we), setTimeout(() => ce?.selectAllText(), 0)) : setTimeout(() => {
          ce?.focusInput(), ce?.selectAllText();
        }, 0) : (ce.show(we), setTimeout(() => {
          ce?.focusInput(), we && ce?.selectAllText();
        }, 0));
      } else Me && ce ? (De.preventDefault(), De.stopPropagation(), ce.isVisible() || (ce.show(), setTimeout(() => ce?.focusInput(), 0)), ce.find(!1)) : Fe && ce && (De.preventDefault(), De.stopPropagation(), ce.isVisible() || (ce.show(), setTimeout(() => ce?.focusInput(), 0)), ce.find(!0));
    };
    Te.addEventListener("keydown", Ce, !0), Zn(() => {
      Te.removeEventListener("keydown", Ce, !0);
    });
  });
  const Ee = vt(() => {
      const Te = t.options.filePath;
      return Te.split("/").pop() || Te;
    }),
    ye = vt(() => {
      const Te = G();
      if (Te === null) return null;
      const Ce = A(),
        De = Te > 0 ? Ce.get(Te) : void 0;
      return fe(Te + 1, Ce, De?.commitHash);
    });
  return (() => {
    var Te = anI(),
      Ce = Te.firstChild,
      De = Ce.nextSibling,
      Re = De.firstChild,
      Me = Re.firstChild,
      Fe = Re.nextSibling,
      we = Fe.firstChild,
      $e = we.nextSibling,
      Le = Fe.nextSibling,
      qe = Le.firstChild,
      Ue = qe.firstChild;
    return td(Pe => {
      ae = Pe;
    }, Ce), je(we, Ee), je($e, () => t.options.filePath), qe.addEventListener("click", () => void de()), je(Te, Ie(Bt, {
      get when() {
        return Kr(() => !!z())() && z() !== "HEAD";
      },
      get children() {
        var Pe = inI(),
          Oe = Pe.firstChild;
        return je(Oe, () => z()?.substring(0, 7)), je(Pe, Ie(Bt, {
          get when() {
            return t.options.revisionMessage;
          },
          get children() {
            var Je = JtI();
            return je(Je, () => t.options.revisionMessage), Je;
          }
        }), null), je(Pe, Ie(Bt, {
          get when() {
            return t.options.revisionAuthor || t.options.revisionTimestamp;
          },
          get children() {
            var Je = nnI();
            return je(Je, Ie(Bt, {
              get when() {
                return t.options.revisionAuthor;
              },
              get children() {
                var it = enI();
                return je(it, () => t.options.revisionAuthor), it;
              }
            }), null), je(Je, Ie(Bt, {
              get when() {
                return t.options.revisionTimestamp;
              },
              get children() {
                var it = tnI();
                return je(it, () => jIb(t.options.revisionTimestamp)), it;
              }
            }), null), Je;
          }
        }), null), Pe;
      }
    }), null), je(Te, Ie(Bt, {
      get when() {
        return k();
      },
      get children() {
        var Pe = rnI(),
          Oe = Pe.firstChild;
        return je(Pe, Ie(MDe, {
          size: 24
        }), Oe), Pe;
      }
    }), null), je(Te, Ie(Bt, {
      get when() {
        return T();
      },
      get children() {
        var Pe = snI(),
          Oe = Pe.firstChild,
          Je = Oe.nextSibling;
        return je(Je, T), Wn(() => Lr(Oe, ni.asClassName(yt.warning))), Pe;
      }
    }), null), je(Te, Ie(Bt, {
      get when() {
        return Kr(() => !k())() && !T();
      },
      get children() {
        var Pe = onI(),
          Oe = Pe.firstChild,
          Je = Oe.firstChild,
          it = Je.nextSibling,
          rt = it.nextSibling,
          Ke = Oe.nextSibling;
        return Oe.addEventListener("mouseleave", () => {
          setTimeout(() => {
            Q() || Y(null);
          }, 100);
        }), td(d, Oe), Je.style.setProperty("flex-shrink", "0"), it.style.setProperty("flex-shrink", "0"), je(Oe, Ie(Nu, {
          get each() {
            return le();
          },
          children: nt => {
            const ze = () => {
              const ct = y();
              return ct !== null && nt.blame?.commitHash === ct;
            };
            return (() => {
              var ct = unI();
              return ct.addEventListener("mouseenter", () => Y(nt.actualIndex)), je(ct, Ie(Bt, {
                get when() {
                  return nt.showInfo && nt.blame;
                },
                get children() {
                  return [(() => {
                    var ht = lnI();
                    return je(ht, () => nt.truncatedMessage), Wn(() => So(ht, "title", nt.message)), ht;
                  })(), (() => {
                    var ht = cnI(),
                      xe = ht.firstChild;
                    return je(xe, () => nt.timeAgo), ht;
                  })()];
                }
              })), Wn(ht => {
                var xe = `cursor-file-blame-row cursor-file-blame-color-${nt.colorIndex} cursor-file-blame-opacity-${nt.opacityIndex}${ze() ? " cursor-file-blame-row-active" : ""}`,
                  lt = `${O()}px`;
                return xe !== ht.e && Lr(ct, ht.e = xe), lt !== ht.t && ((ht.t = lt) != null ? ct.style.setProperty("height", lt) : ct.style.removeProperty("height")), ht;
              }, {
                e: void 0,
                t: void 0
              }), ct;
            })();
          }
        }), rt), rt.style.setProperty("flex-shrink", "0"), je(Pe, Ie(Bt, {
          get when() {
            return ye();
          },
          children: nt => (() => {
            var ze = hnI(),
              ct = ze.firstChild,
              ht = ct.firstChild,
              xe = ht.nextSibling,
              lt = ct.nextSibling,
              He = lt.firstChild,
              Ne = He.nextSibling,
              tt = lt.nextSibling,
              ot = tt.firstChild,
              gt = ot.nextSibling;
            return ze.addEventListener("mouseleave", () => {
              X(!1), Y(null);
            }), ze.addEventListener("mouseenter", () => X(!0)), je(xe, () => nt().author), je(Ne, () => nt().message), je(gt, (() => {
              var pt = Kr(() => !!nt().blame?.authorDate);
              return () => pt() ? new Date(nt().blame.authorDate).toLocaleString() : "";
            })()), je(ze, Ie(Bt, {
              get when() {
                return Kr(() => !!nt().blame)() && !nGc(nt().blame.commitHash);
              },
              get children() {
                var pt = dnI(),
                  mt = pt.firstChild;
                return mt.addEventListener("click", bt => {
                  bt.preventDefault();
                  const It = nt().blame;
                  It && me(It.commitHash, It.message, It.author);
                }), Wn(() => So(mt, "href", `cursorblame:commit/${nt().blame.commitHash}`)), pt;
              }
            }), null), Wn(pt => (pt = `${j() + (G() ?? 0) * O() - ee()}px`) != null ? ze.style.setProperty("top", pt) : ze.style.removeProperty("top")), ze;
          })()
        }), Ke), td(a, Ke), Ke.style.setProperty("flex", "1"), Ke.style.setProperty("min-height", "0"), Wn(nt => {
          var ze = `${j()}px`,
            ct = `${oe().start * O()}px`,
            ht = `${Math.max(0, (M() - oe().end) * O())}px`;
          return ze !== nt.e && ((nt.e = ze) != null ? Je.style.setProperty("height", ze) : Je.style.removeProperty("height")), ct !== nt.t && ((nt.t = ct) != null ? it.style.setProperty("height", ct) : it.style.removeProperty("height")), ht !== nt.a && ((nt.a = ht) != null ? rt.style.setProperty("height", ht) : rt.style.removeProperty("height")), nt;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Pe;
      }
    }), null), Wn(Pe => {
      var Oe = ni.asClassName(yt.gitCommit),
        Je = ni.asClassName(yt.goToFile);
      return Oe !== Pe.e && Lr(Me, Pe.e = Oe), Je !== Pe.t && Lr(Ue, Pe.t = Je), Pe;
    }, {
      e: void 0,
      t: void 0
    }), Te;
  })();
}
var SnI = (t, e, n) => mC(() => Ie(ynI, {
    options: n
  }), t, e),
  oGc = "workbench.editor.cursorfileblame",
  aGc = class {
    constructor(t) {
      this.instantiationService = t;
    }
    canSerialize(t) {
      return t instanceof jsn;
    }
    serialize(t) {
      if (t instanceof jsn) return JSON.stringify({
        fileUri: t.options.fileUri.toString(),
        filePath: t.options.filePath,
        revision: t.options.revision,
        revisionMessage: t.options.revisionMessage,
        revisionAuthor: t.options.revisionAuthor,
        revisionTimestamp: t.options.revisionTimestamp
      });
    }
    deserialize(t, e) {
      try {
        const {
          fileUri: n,
          filePath: i,
          revision: r,
          revisionMessage: s,
          revisionAuthor: o,
          revisionTimestamp: a
        } = JSON.parse(e);
        return t.createInstance(jsn, {
          fileUri: st.parse(n),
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
aGc = Ae([F(0, _n)], aGc);