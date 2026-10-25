var WIb = class trr extends MA {
  constructor(e) {
    super(), this.options = e;
  }
  get typeId() {
    return trr.ID;
  }
  get resource() {
    return st.from({
      scheme: Mt.cursorFileBlame,
      path: this.options.fileUri.path,
      query: this.options.revision || ""
    });
  }
  get capabilities() {
    return 2;
  }
  matches(e) {
    return super.matches(e) ? !0 : e instanceof trr ? this.options.fileUri.toString() === e.options.fileUri.toString() && this.options.revision === e.options.revision : !(e instanceof MA) && "resource" in e && e.resource ? e.resource.scheme === Mt.cursorFileBlame && e.resource.path === this.options.fileUri.path && (e.resource.query || "") === (this.options.revision || "") : !1;
  }
  getName() {
    const e = this.options.filePath.split("/").pop() || this.options.filePath;
    if (this.options.revision && this.options.revision !== "HEAD") {
      const n = this.options.revision.substring(0, 7);
      return `Blame: ${e} @ ${n}`;
    }
    return `Blame: ${e}`;
  }
  getTitle(e) {
    return e === 2 ? `Git Blame: ${this.options.filePath}` : this.getName();
  }
  getIcon() {
    return yt.gitCommit;
  }
  toJSON() {
    return {
      fileUri: this.options.fileUri.toString(),
      filePath: this.options.filePath,
      revision: this.options.revision,
      revisionMessage: this.options.revisionMessage,
      revisionAuthor: this.options.revisionAuthor,
      revisionTimestamp: this.options.revisionTimestamp
    };
  }
  toUntyped() {
    return {
      resource: this.resource,
      options: {
        override: trr.ID,
        pinned: !0
      }
    };
  }
  copy() {
    return new trr(this.options);
  }
};
WIb.ID = "workbench.editor.cursorfileblame.input";
var jsn = WIb,
  ujn = class extends xX {
    constructor(t, e, n, i, r) {
      super(ujn.ID, t, e, n), this._instantiationService = i, this._analyticsService = r, this._solidDisposable = this._register(new ei()), this._inputDisposable = this._register(new ei());
    }
    createEditor(t) {}
    async setInput(t, e, n, i) {
      await super.setInput(t, {
        ...e,
        pinned: !0
      }, n, i);
      const r = this.getContainer();
      if (!r) return;
      const s = t.options.fileUri.toString(),
        o = t.options.revision || "",
        a = this._currentFileUri !== s,
        l = this._currentRevision !== o;
      (!this._solidDisposable.value || a || l) && (this._solidDisposable.clear(), r.replaceChildren(), this._currentFileUri = s, this._currentRevision = o, this._solidDisposable.value = SnI(r, this._instantiationService, t.options), this._analyticsService.trackEvent("cursor_blame.file_blame_opened")), this._inputDisposable.value = t.onWillDispose(() => {
        this._solidDisposable.clear();
      });
    }
    layout(t) {}
    dispose() {
      this._solidDisposable.clear(), this._inputDisposable.clear(), super.dispose();
    }
  };
ujn.ID = oGc, ujn = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, Zr)], ujn), fU(), Jf(), Jy(), j1(), lf(), Gs(), Gl(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(ujn, ujn.ID, "Cursor File Blame Editor"), [new qp(jsn)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(jsn.ID, aGc), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(cjn, cjn.ID, "Cursor Blame Editor"), [new qp(Kpt)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(Kpt.ID, iGc);
var lGc = class extends at {
  constructor(t, e, n) {
    super(), this._register(t.registerEditor(`${Mt.cursorFileBlame}:**/**`, {
      id: oGc,
      label: "Cursor File Blame",
      priority: nw.builtin
    }, {}, {
      createEditorInput: ({
        resource: i
      }) => {
        const r = st.file(i.path),
          s = n.asRelativePath(r) || r.fsPath,
          o = i.query || void 0;
        return {
          editor: e.createInstance(jsn, {
            fileUri: r,
            filePath: s,
            revision: o
          })
        };
      }
    }));
  }
};
lGc = Ae([F(0, NF), F(1, _n), F(2, kr)], lGc), Ui.as(gf.Workbench).registerWorkbenchContribution(lGc, 3);
var cGc = class extends at {
  constructor(t, e) {
    super(), this._register(t.registerEditor(`${Mt.cursorBlame}:**/**`, {
      id: ljn,
      label: "Cursor Blame",
      priority: nw.builtin
    }, {}, {
      createEditorInput: ({
        resource: n
      }) => {
        const i = n.path.replace(/^\/commit\//, ""),
          r = n.query ? new URLSearchParams(n.query).get("repoRoot") ?? void 0 : void 0;
        return {
          editor: e.createInstance(Kpt, {
            commitId: i,
            subject: "",
            message: "",
            repoRoot: r
          })
        };
      }
    }));
  }
};
cGc = Ae([F(0, NF), F(1, _n)], cGc), Ui.as(gf.Workbench).registerWorkbenchContribution(cGc, 3);
var uGc = "cursorBlame.openFileBlame",
  knI = class extends ln {
    constructor() {
      super({
        id: uGc,
        title: {
          value: D(5313, null),
          original: "Open File Blame"
        },
        category: {
          value: D(5314, null),
          original: "Cursor Blame"
        },
        f1: !0
      });
    }
    async run(t, e) {
      const n = t.get(mr),
        i = t.get(_n),
        r = t.get(kr);
      let s;
      if (e && typeof e == "object" && e !== null && ("scheme" in e && "path" in e ? s = e : "fsPath" in e && (s = st.file(e.fsPath))), !s) {
        const l = n.activeEditor,
          c = $m.getOriginalUri(l, {
            supportSideBySide: Mm.PRIMARY
          });
        c && (s = c);
      }
      if (!s) return;
      const o = r.asRelativePath(s) || s.fsPath,
        a = i.createInstance(jsn, {
          fileUri: s,
          filePath: o
        });
      await n.openEditor(a, {
        pinned: !0,
        override: oGc
      });
    }
  },
  wnI = "cursorBlame.openCommit",
  CnI = class extends ln {
    constructor() {
      super({
        id: wnI,
        title: {
          value: D(5315, null),
          original: "View Commit"
        },
        category: {
          value: D(5316, null),
          original: "Cursor Blame"
        },
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(ob),
        n = t.get(Pl),
        i = t.get(_n),
        r = t.get(mr),
        s = t.get(Wf);
      let o = "";
      try {
        o = (await s.readText())?.trim() ?? "";
      } catch {}
      const a = await n.input({
        prompt: D(5317, null),
        value: o
      });
      if (!a?.trim()) return;
      const l = a.trim();
      let c = "",
        u = "",
        d,
        h;
      try {
        const f = await e.getCommitMetadataOnly(l);
        f && (c = (f.message ?? "").split(/\r?\n/)[0].trim(), u = f.description ?? "", d = f.author, h = f.date ? new Date(f.date).getTime() : void 0);
      } catch {}
      const p = i.createInstance(Kpt, {
        commitId: l,
        subject: c,
        message: u,
        author: d,
        timestamp: h
      });
      await r.openEditor(p, {
        pinned: !0,
        override: ljn
      });
    }
  },
  GIb = "cursorBlame.viewCommit",
  TnI = class extends ln {
    constructor() {
      super({
        id: GIb,
        title: {
          value: D(5318, null),
          original: "View commit"
        },
        category: {
          value: D(5319, null),
          original: "Cursor Blame"
        },
        f1: !1
      });
    }
    async run(t) {
      const e = t.get(Xu),
        n = t.get(ob),
        i = t.get(_n),
        r = t.get(mr),
        s = t.get($r),
        o = e.getFocusedCodeEditor() ?? e.getActiveCodeEditor();
      if (!o?.hasModel()) return;
      const a = o.getModel();
      if (!a) return;
      const l = a.uri;
      if (l.scheme !== "file") return;
      const c = o.getPosition();
      if (!c) return;
      const u = c.lineNumber;
      if (!n.hasGitContextProvider()) {
        s.info(D(5320, null));
        return;
      }
      const h = (await n.getGitLineBlameWithAbsolutePath(l.fsPath, u, 1))?.commits?.[0],
        p = h?.commit;
      if (!p || nGc(p)) {
        s.info(D(5321, null));
        return;
      }
      const f = (h?.message ?? "").split(/\r?\n/)[0].trim(),
        g = h?.author,
        _ = h?.date ? new Date(h.date).getTime() : void 0,
        b = await n.getGitRoot(m4(l.fsPath)).catch(() => {}),
        y = i.createInstance(Kpt, {
          commitId: p,
          subject: f,
          message: "",
          author: g,
          timestamp: _,
          repoRoot: b
        });
      await r.openEditor(y, {
        pinned: !0,
        override: ljn
      });
    }
  },
  eXs = "cursor_blame",
  tKi = class extends at {
    constructor(t, e) {
      super();
      const n = new Pt();
      this._register(n);
      let i;
      const r = () => {
        i && (n.delete(i), i = void 0), !(!t.checkFeatureGate(eXs, {
          disableExposureLog: !1
        }) || !e.isCursorBlameEnabledForTeam()) && (i = new Pt(), i.add(Ht(knI)), i.add(Ht(CnI)), i.add(Ht(TnI)), n.add(i));
      };
      r(), this._register(t.onDidChangeGates(s => {
        (!s.changedGates || s.changedGates.has(eXs)) && r();
      })), this._register(e.onDidChange(() => {
        r();
      }));
    }
  };
tKi.ID = "workbench.contrib.cursorBlameCommand", tKi = Ae([F(0, Pr), F(1, fb)], tKi), Wo(tKi.ID, tKi, Ho.AfterRestored);
var nKi = class extends at {
  constructor(t, e) {
    super();
    const n = new Pt();
    this._register(n);
    let i;
    const r = () => {
      i && (n.delete(i), i = void 0), !(!t.checkFeatureGate(eXs, {
        disableExposureLog: !1
      }) || !e.isCursorBlameEnabledForTeam()) && (i = new Pt(), i.add(Gi.appendMenuItem(Nt.ExplorerContext, {
        group: "12_cursor_blame",
        order: 1,
        command: {
          id: uGc,
          title: D(5322, null)
        },
        when: ft.and(ft.not(a7.key), ft.not(pme.key))
      })), i.add(Gi.appendMenuItem(Nt.EditorContext, {
        submenu: Nt.EditorContextCursorBlame,
        title: D(5323, null),
        group: "12_cursor_blame",
        order: 1,
        when: ft.and(ui.editorTextFocus, Ih.HasResource, Ih.IsFileSystemResource)
      })), i.add(Gi.appendMenuItem(Nt.EditorContextCursorBlame, {
        group: "navigation",
        order: 1,
        command: {
          id: uGc,
          title: D(5324, null)
        }
      })), i.add(Gi.appendMenuItem(Nt.EditorContextCursorBlame, {
        group: "navigation",
        order: 2,
        command: {
          id: GIb,
          title: D(5325, null)
        }
      })), n.add(i));
    };
    r(), this._register(t.onDidChangeGates(s => {
      (!s.changedGates || s.changedGates.has(eXs)) && r();
    })), this._register(e.onDidChange(() => {
      r();
    }));
  }
};
nKi.ID = "workbench.contrib.cursorBlameMenu", nKi = Ae([F(0, Pr), F(1, fb)], nKi), Wo(nKi.ID, nKi, Ho.AfterRestored);
var iKi = class extends at {
  constructor(t, e) {
    super();
    const n = t.checkFeatureGate("cursor_blame", {
        disableExposureLog: !1
      }),
      i = e.isCursorBlameEnabledForTeam(),
      r = n && i;
    Ui.as(_p.Configuration).registerConfiguration({
      id: "cursorBlame",
      order: 121,
      title: D(5326, null),
      type: "object",
      properties: {
        "cursor.blame.hoverDelay": {
          type: "number",
          default: void 0,
          minimum: 0,
          maximum: 1e4,
          scope: 1,
          included: r,
          markdownDescription: D(5327, null)
        }
      }
    });
  }
};
iKi.ID = "workbench.contrib.cursorBlameConfiguration", iKi = Ae([F(0, Pr), F(1, fb)], iKi), Wo(iKi.ID, iKi, Ho.BlockStartup), E(), E(), Un(), E(), Ve(), iCl();
var EnI = class extends at {
  constructor() {
    super(), this.editors = new Map(), this.editorTypes = new Map(), this.reducers = new Map(), this.registerReducer({
      name: tCl.FocusTask,
      command(t, e) {
        e.focus();
      }
    });
  }
  registerEditor(t) {
    return this.editors.has(t.id) ? !1 : (this.editors.set(t.id, t), this.editorTypes.set(t.type, t.type), () => this.unregisterEditor(t.id));
  }
  registerReducer(t) {
    return this.reducers.has(t.name) ? !1 : (this.reducers.set(t.name, t), !0);
  }
  unregisterReducer(t) {
    return this.reducers.has(t.name) ? (this.reducers.delete(t.name), !0) : !1;
  }
  unregisterEditor(t) {
    this.editors.has(t) && (this.editors.delete(t), this.editorTypes.delete(t));
  }
  runCommand(t) {
    const e = this.reducers.get(t.name);
    if (!e) throw new Error(`Reducer with name ${t.name} is not registered.`);
    const n = this.editors.get(t.id);
    if (!n) throw new Error(`Editor with id ${t.id} is not registered.`);
    n.editor.update(() => {
      e.command(t.payload, n.editor);
    });
  }
};
iCl(), Cn(nCl, EnI, 1), E(), To(), Fd(), Ve(), Yi(), Lt(), US(), kt(), Q4(), sa(), cd(), LF(), $o(), vgs(), bs(), E(), fZl(), E(), og(), Xn(), Sn(), FB(), Ss(), xw(), BT(), Hl(), iS(), D1();
var InI = 25;
function xnI(t, e) {
  if (t === e) return !0;
  if (!t || !e || t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
var dGc = class extends lie {
  constructor(t, e, n, i, r, s) {
    super(t, e, n), this.cursorRulesService = i, this.analyticsService = r, this.composerEventService = s, this.type = lo.CURSOR_RULES, this.name = "Cursor Rules", this.priority = 100, this.schema = {}, this.lastWrittenRules = new Map(), this.rulesRefreshSeq = 0, [this.cursorRulesData, this.setCursorRulesData] = oEk({
      main: void 0,
      bubbleData: {}
    }), this._register(this.composerEventService.onDidContextChange(({
      composerId: o,
      bubbleId: a
    }) => {
      o === this.composerId && this.onContextChanged(a);
    })), this.composerDataService.getHandleIfLoaded(this.composerId) || this._register(this.composerEventService.onDidLoadComposer(({
      composerId: o
    }) => {
      o === this.composerId && this.onContextChanged();
    })), this._register(this.cursorRulesService.onDidChangeRules(() => {
      this.refreshAllRules();
    })), this.onContextChanged();
  }
  getContextFilesForRules(t) {
    const e = this.composerId,
      n = this.composerDataService.getHandleIfLoaded(e);
    if (!n) return;
    if (t) {
      const s = this.composerDataService.getComposerBubble(n, t);
      if (!s || !s.context) return;
      const o = s.context.fileSelections?.map(a => Qna(a)) || [];
      return Array.from(new Set([...o]));
    }
    const i = n.data;
    if (!i.context) return;
    const r = i.context.fileSelections?.map(s => Qna(s)) || [];
    return Array.from(new Set([...r]));
  }
  async refreshAllRules() {
    const t = ++this.rulesRefreshSeq,
      e = new Map();
    await this.onContextChanged(void 0, e, t);
    const n = this.composerDataService.getHandleIfLoaded(this.composerId);
    if (!n) return;
    const i = this.composerDataService.getComposerData(n);
    if (!i) return;
    const r = [];
    for (const [s, o] of Object.entries(Jc(i.conversationMap))) o && o.context && r.push(s);
    for (let s = 0; s < r.length; s++) {
      if (s > 0 && s % InI === 0 && (await pd(0)), this._store.isDisposed || t !== this.rulesRefreshSeq) return;
      await this.onContextChanged(r[s], e, t);
    }
  }
  async resolveRules(t) {
    const e = await this.cursorRulesService.getRulesForFiles(t),
      n = await this.cursorRulesService.getGlobalRules();
    return this.cursorRulesService.dedupeRules(e, n);
  }
  writeRulesEntry(t, e) {
    const n = t ?? "";
    if (this.lastWrittenRules.has(n) && xnI(this.lastWrittenRules.get(n), e)) return;
    this.lastWrittenRules.set(n, e);
    const i = e ? {
      rules: e
    } : void 0;
    t ? this.setCursorRulesData("bubbleData", t, i) : this.setCursorRulesData("main", i);
  }
  async onContextChanged(t, e, n) {
    const i = this.getContextFilesForRules(t);
    if (!i) {
      this.writeRulesEntry(t, void 0);
      return;
    }
    let r;
    if (e) {
      const o = [...i].sort().join(`
`);
      r = e.get(o), r || (r = this.resolveRules(i), e.set(o, r));
    } else r = this.resolveRules(i);
    const s = await r;
    this._store.isDisposed || n !== void 0 && n !== this.rulesRefreshSeq || this.writeRulesEntry(t, s.length === 0 ? void 0 : s);
  }
  async onBeforeSubmitChat(t) {
    if (this.isEnabledForRequest() !== !0) return;
    const e = this.composerDataService.getHandleIfLoaded(this.composerId);
    if (!e) return;
    const i = this.composerDataService.getComposerBubble(e, t.humanBubbleId)?.context ?? e.data.context;
    if (!i) return;
    const r = i.fileSelections?.map(a => Qna(a)) ?? [],
      s = i.selections?.map(a => st.revive(a.uri).toString()) ?? [],
      o = Array.from(new Set([...r, ...s]));
    o.length !== 0 && this.cursorRulesService.getRulesForFiles(o).then(a => {
      for (const [l, c, u] of Wkf(a)) this.analyticsService.trackEvent("rules.attached", {
        source: "glob",
        origin: l,
        plugin: c,
        marketplace: u
      });
    }, () => {});
  }
  providedContextInformation(t) {
    const e = t ? this.cursorRulesData.bubbleData[t] : this.cursorRulesData.main;
    if (e) return {
      capability: this,
      rules: e.rules
    };
  }
};
dGc = Ae([F(2, no), F(3, SR), F(4, Zr), F(5, Xb)], dGc), dTt(lo.CURSOR_RULES, dGc), E(), FB(), hTi(), og(), p2(), ur(), ba(), QIt(), Hl(), bd(), ao(), fs(), Sn(), Rw(), qx(), Gs(), Ri(), Lt(), hRi(), ads(), MO(), C$(), cI();
var hGc = class extends lie {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(t, e, n), this.accessibilitySignalService = i, this.configurationService = r, this.hostService = s, this.workbenchEnvironmentService = o, this.fileService = a, this.userDataProfileService = l, this.workspaceTrustManagementService = c, this.notificationService = u, this.backgroundWorkService = d, this.composerAgentService = h, this._composerLogService = p, this.priority = 1, this.type = lo.CHIMES, this.name = ons[lo.CHIMES], this.schema = {}, this.copiedSoundPath = null, this.originalSoundPath = null, this.lastWarningPath = null;
  }
  isUNCPath(t) {
    return t.startsWith("\\\\") || t.startsWith("//");
  }
  validateSoundPath(t) {
    if (La && this.isUNCPath(t)) return D(5252, null);
    const e = t.toLowerCase();
    if (e.startsWith("http://") || e.startsWith("https://") || e.startsWith("ftp://") || e.startsWith("smb://")) return D(5253, null);
  }
  isCustomChimeAllowed(t) {
    if (t) return {
      allowed: !0
    };
    const e = this.configurationService.inspect(Q9t);
    return (e.workspaceValue !== void 0 || e.workspaceFolderValue !== void 0) && !this.workspaceTrustManagementService.isWorkspaceTrusted() ? {
      allowed: !1,
      reason: D(5254, null)
    } : {
      allowed: !0
    };
  }
  showPathWarning(t, e) {
    this.lastWarningPath !== t && (this.lastWarningPath = t, this.notificationService.notify({
      severity: ii.Warning,
      message: e,
      source: D(5255, null)
    }));
  }
  async playChimeSound(t) {
    try {
      const e = !!this.workbenchEnvironmentService.isGlass,
        n = e ? IMn(this.configurationService, Q9t, "") : this.configurationService.getValue(Q9t) ?? "";
      if (n && n.trim()) {
        const i = n.trim(),
          r = this.validateSoundPath(i);
        if (r) {
          this.showPathWarning(i, r), this.accessibilitySignalService.playSound(OT.done1, !0, sbn);
          return;
        }
        const {
          allowed: s,
          reason: o
        } = this.isCustomChimeAllowed(e);
        if (!s && o) {
          this.showPathWarning(i, o), this.accessibilitySignalService.playSound(OT.done1, !0, sbn);
          return;
        }
        const a = await this.getCopiedSoundPath(i);
        this.accessibilitySignalService.playCustomSound(a, !0);
      } else this.accessibilitySignalService.playSound(OT.done1, !0, sbn);
    } catch (e) {
      this._composerLogService.error(`[chimes] error playing ${t} signal`, e);
    }
  }
  async getCopiedSoundPath(t) {
    if (this.copiedSoundPath && this.originalSoundPath === t) {
      const o = st.file(this.copiedSoundPath);
      if (await this.fileService.exists(o)) return this.copiedSoundPath;
    }
    const e = this.userDataProfileService.currentProfile.globalStorageHome,
      n = st.joinPath(e, "customSounds");
    await this.fileService.createFolder(n);
    const i = t.toLowerCase().split(".").pop() || "mp3",
      r = st.joinPath(n, `custom-chime.${i}`),
      s = st.file(t);
    return await this.fileService.copy(s, r, !0), this.originalSoundPath = t, this.copiedSoundPath = r.fsPath, this.copiedSoundPath;
  }
  async onChatStreamFinished(t) {
    await this.chimeIfTurnFinished();
  }
  async chimeIfTurnFinished() {
    if ((!!this.workbenchEnvironmentService.isGlass ? IMn(this.configurationService, vtt, !1) : this.configurationService.getValue(vtt)) !== !0) return;
    const n = this.getComposerHandleIfLoaded();
    if (!n) return;
    const i = this.composerDataService.getComposerData(n);
    i !== void 0 && i.createdFromLocalScheduledTask === void 0 && k2f({
      composerHandle: n,
      composer: i,
      composerDataService: this.composerDataService,
      backgroundWorkService: this.backgroundWorkService,
      composerAgentService: this.composerAgentService
    }) === void 0 && (await this.playChimeSound("chat stream finished"));
  }
  async onAddPendingAction(t) {
    if ((!!this.workbenchEnvironmentService.isGlass ? IMn(this.configurationService, vtt, !1) : this.configurationService.getValue(vtt)) !== !0) return;
    const i = this.getComposerHandleIfLoaded();
    if (!i) return;
    const r = this.composerDataService.getComposerData(i);
    !r || r.createdFromLocalScheduledTask !== void 0 || Yt0({
      composerId: this.composerId,
      composer: r,
      selectedComposerId: this.composerDataService.selectedComposerId,
      hostHasFocus: this.hostService.hasFocus
    }) || (await this.playChimeSound("pending action"));
  }
};
hGc = Ae([F(2, no), F(3, Fx), F(4, fi), F(5, Ec), F(6, cs), F(7, Vr), F(8, O0), F(9, NM), F(10, $r), F(11, WD), F(12, s5), F(13, ES)], hGc), dTt(lo.CHIMES, hGc), E(), FB(), hTi(), og(), sVt(), Hl(), bd(), Ja(), ao(), Ss(), Lu(), Xn(), Ve(), qt(), qn(), C2(), Bg(), hRi(), ads(), MO(), C$(), S_();
var cw = class extends lie {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(t, e, n), this.systemNotificationService = i, this.hostService = r, this.reactiveStorageService = s, this.analyticsService = o, this.composerViewsService = a, this.environmentService = l, this.backgroundWorkService = c, this.composerAgentService = u, this.priority = 1, this.type = lo.NOTIFICATIONS, this.name = ons[lo.NOTIFICATIONS], this.schema = {}, this.badgeSurfaceComposerId = this.composerId, this.environmentService.isGlass || this.setupFocusListener();
  }
  static getTotalBadgeCount() {
    return Array.from(cw.badgeCounts.values()).reduce((t, e) => t + e, 0);
  }
  static hasComposerNotification(t) {
    return (cw.badgeCounts.get(t) || 0) > 0;
  }
  static clearAllBadges() {
    cw.badgeCounts.size !== 0 && (cw.badgeCounts.clear(), cw.badgeContributors.clear(), cw.clearTimers.clearAndDisposeAll(), cw.notificationTimestamps.clear(), cw.badgeChangeEmitter.fire(0));
  }
  setupFocusListener() {
    this._register(this.composerDataService.onDidChangeLastFocusedComposerId(t => {
      t === this.composerId && this.clearBadgeIfNeeded("composer_focused");
    })), this._register(this.hostService.onDidChangeFocus(async t => {
      t && this.composerDataService.selectedComposerId === this.composerId && this.composerViewsService.isShowing(this.composerId) && (await this.clearBadgeIfNeeded("window_focus_selected_composer"));
    }));
  }
  async clearBadgeForComposer(t, e) {
    cw.badgeCounts.has(e) && (await this.updateBadge(!1, e), this.analyticsService.trackEvent("systemNotification.badgeCleared", {
      composerId: e,
      trigger: t
    }), cw.notificationTimestamps.delete(e), cw.clearTimers.deleteAndDispose(e));
  }
  async clearBadgeIfNeeded(t) {
    await this.releaseBadgeContribution(t);
  }
  async releaseBadgeContribution(t) {
    const e = this.badgeSurfaceComposerId;
    if (this.composerId === e) {
      await this.clearBadgeForComposer(t, e);
      return;
    }
    const n = cw.badgeContributors.get(e);
    n && (n.delete(this.composerId), n.size === 0 && (await this.clearBadgeForComposer(t, e)));
  }
  async updateBadge(t, e = this.composerId, n = this.composerId) {
    const i = cw.badgeCounts.get(e) || 0;
    if (t) {
      let s = cw.badgeContributors.get(e);
      s || (s = new Set(), cw.badgeContributors.set(e, s)), s.add(n), i === 0 && cw.badgeCounts.set(e, 1);
    } else cw.badgeContributors.delete(e), cw.badgeCounts.delete(e);
    const r = Array.from(cw.badgeCounts.values()).reduce((s, o) => s + o, 0);
    cw.badgeChangeEmitter.fire(r), t && i === 0 && this.analyticsService.trackEvent("systemNotification.badgeIncremented", {
      composerId: e,
      total: r
    });
  }
  async scheduleAutoClear(t = this.composerId) {
    cw.notificationTimestamps.set(t, Date.now()), cw.clearTimers.set(t, $l(async () => {
      const e = cw.notificationTimestamps.get(t);
      e && Date.now() - e >= 36e5 && (this.composerDataService.selectedComposerId === t && this.composerViewsService.isShowing(t) && this.hostService.hasFocus || (await this.clearBadgeForComposer("auto_clear_timeout", t))), cw.clearTimers.deleteAndDispose(t);
    }, 36e5));
  }
  dispose() {
    const t = this.badgeSurfaceComposerId,
      e = cw.badgeContributors.get(t);
    let n = this.composerId === t;
    if (e && (e.delete(this.composerId), e.size === 0 && (n = !0)), n && cw.badgeCounts.has(t)) {
      cw.badgeContributors.delete(t), cw.badgeCounts.delete(t);
      const i = Array.from(cw.badgeCounts.values()).reduce((r, s) => r + s, 0);
      cw.badgeChangeEmitter.fire(i), cw.notificationTimestamps.delete(t), cw.clearTimers.deleteAndDispose(t);
    }
    super.dispose();
  }
  async onChatStreamFinished(t) {
    if (!(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1)) return;
    const n = this.systemNotificationService;
    if (this.hostService.hasFocus || !n.isSupported() || !n.hasPermission()) return;
    const i = this.getComposerHandleIfLoaded();
    if (!i) return;
    const r = this.composerDataService.getComposerData(i);
    if (r === void 0 || k2f({
      composerHandle: i,
      composer: r,
      composerDataService: this.composerDataService,
      backgroundWorkService: this.backgroundWorkService,
      composerAgentService: this.composerAgentService
    }) !== void 0) return;
    const s = r.name,
      o = s ? `Done \u2022 ${s}` : "Agent complete",
      a = "Open Cursor to view the agent's output.",
      l = mG(r) ? "cloud" : "local";
    n.showNotification({
      title: o,
      body: a,
      silent: !0,
      windowId: fD(al()),
      clickAction: {
        commandId: "composer.openComposerFromNotification",
        args: {
          composerId: this.composerId
        }
      }
    }).then(c => {
      c && this.analyticsService.trackEvent("systemNotification.shown", {
        source: "composer.notifications.completed",
        composerId: this.composerId,
        agentKind: l
      });
    }), this.environmentService.isGlass || (await this.updateBadge(!0), await this.scheduleAutoClear());
  }
  getPendingActionNotificationInfo() {
    const t = this.getComposerHandleIfLoaded(),
      e = t ? this.composerDataService.getComposerCapability(t, lo.TOOL_FORMER) : void 0;
    let n = "Approve pending action",
      i = "Return to Cursor to review and approve.",
      r;
    if (e) {
      const s = e.getPendingUserDecisionGroup()();
      if (s.length > 0) {
        const o = s[0];
        if (o.clientSideTool === St.RUN_TERMINAL_COMMAND_V2) {
          const a = e.getBubbleDataByToolCallId(o.toolCallId);
          if (a?.params && "command" in a.params) {
            const l = a.params.command;
            if (l) {
              const c = l.trim().slice(0, 140);
              n = "Approve terminal command", i = `Approval required to run: ${c}${l.length > 140 ? "..." : ""}`, r = "terminal";
            }
          }
        } else if (o.clientSideTool === St.EDIT_FILE || o.clientSideTool === St.EDIT_FILE_V2) {
          const a = s.length;
          if (a === 1) {
            n = "Approve file edit";
            const l = e.getBubbleDataByToolCallId(o.toolCallId)?.params;
            if (l?.relativeWorkspacePath) {
              const c = String(l.relativeWorkspacePath);
              c ? i = `Approval required to edit: ${c.split("/").pop() || c.split("\\").pop() || c}` : i = "Return to Cursor to review and approve file changes.";
            } else i = "Return to Cursor to review and approve file changes.";
          } else n = `Approve ${a} file edits`, i = `Return to Cursor to review and approve ${a} file changes.`;
          r = "edit";
        } else if (o.clientSideTool === St.DELETE_FILE) {
          n = "Approve file deletion";
          const a = e.getBubbleDataByToolCallId(o.toolCallId)?.params;
          if (a?.relativeWorkspacePath) {
            const l = String(a.relativeWorkspacePath);
            l ? i = `Approval required to delete: ${l.split("/").pop() || l.split("\\").pop() || l}` : i = "Return to Cursor to review and approve file deletion.";
          } else i = "Return to Cursor to review and approve file deletion.";
          r = "delete";
        } else if (o.clientSideTool === St.MCP) {
          n = "Approve MCP tool";
          const a = e.getBubbleDataByToolCallId(o.toolCallId)?.params;
          a?.tools?.[0]?.name ? i = `Approval required for MCP tool: ${a.tools[0].name}` : i = "Return to Cursor to review and approve the MCP tool execution.", r = "mcp";
        } else if (o.clientSideTool === St.ASK_QUESTION) {
          const a = e.getBubbleDataByToolCallId(o.toolCallId)?.params;
          let l = "";
          a && a.questions.length > 0 && a.questions[0]?.prompt && (l = a.questions[0].prompt.trim()), n = l ? `Input needed \u2022 ${l}` : "Input needed", i = "Open Cursor to answer the agent's questions.", r = "question";
        }
      }
    }
    return {
      title: n,
      body: i,
      toolType: r
    };
  }
  async onAddPendingAction(t) {
    if (this.hostService.hasFocus) return;
    const n = this.getComposerHandleIfLoaded();
    if (!n) return;
    const i = this.composerDataService.getComposerData(n);
    if (!i || !this.composerDataService.getIsBlockingUserDecision(n) || !(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1)) return;
    const o = this.systemNotificationService;
    if (!o || !o.isSupported() || !o.hasPermission()) return;
    const {
        title: a,
        body: l,
        toolType: c
      } = this.getPendingActionNotificationInfo(),
      u = Kt0(this.composerId, i),
      d = this.composerId;
    o.showNotification({
      title: a,
      body: l,
      urgency: "critical",
      silent: i.createdFromLocalScheduledTask !== void 0,
      windowId: fD(al()),
      clickAction: {
        commandId: "composer.openComposerFromNotification",
        args: {
          composerId: u
        }
      },
      actions: [{
        type: "button",
        text: "Accept"
      }, {
        type: "button",
        text: "Reject"
      }],
      actionCommands: {
        0: {
          commandId: u8a,
          args: {
            composerId: d
          }
        },
        1: {
          commandId: d8a,
          args: {
            composerId: d
          }
        }
      }
    }).then(h => {
      h && this.analyticsService.trackEvent("systemNotification.shown", {
        source: "composer.notifications.pendingAction",
        composerId: this.composerId
      }, {
        privateProperties: {
          tool: c,
          hasPreview: c === "terminal"
        }
      });
    }), this.badgeSurfaceComposerId = u, await this.updateBadge(!0, u, this.composerId), await this.scheduleAutoClear(u);
  }
};
cw.badgeCounts = new Map(), cw.badgeContributors = new Map(), cw.badgeChangeEmitter = new Ze(), cw.onDidChangeTotalBadgeCount = cw.badgeChangeEmitter.event, cw.notificationTimestamps = new Map(), cw.clearTimers = new ua(), cw = Ae([F(2, no), F(3, jTt), F(4, Ec), F(5, ia), F(6, Zr), F(7, Uy), F(8, cs), F(9, WD), F(10, s5)], cw), dTt(lo.NOTIFICATIONS, cw), E(), TP(), uie(), Ef(), Ote(), Su(), og(), ba(), Ri(), ta(), ur(), IM(), BT(), bs(), Fvl(), XKt(), C$(), _3n(), FB(), hZl(), hTi(), PJ(), Zpe(), Hl(), ZPe(), jB(), jm(), Hu(), S_(), iS(), Bie(), WIn(), aRi(), Vdl(), LC();
function rKi(t) {
  const e = t.delivery;
  if (!(e === void 0 || e.kind === "dispatching")) return e;
}
function qIb(t) {
  if (t.queueItems.length === 0) return {
    shouldDispatch: !1
  };
  if (t.composerStatus === "generating") return {
    shouldDispatch: !1
  };
  const e = kis(t.queueItems);
  return e ? t.editingQueueItemId === e.id ? {
    shouldDispatch: !1
  } : t.debugReproWaitingForUser === !0 ? {
    shouldDispatch: !1,
    heldForDebugRepro: !0
  } : {
    shouldDispatch: !0,
    item: e
  } : {
    shouldDispatch: !1
  };
}