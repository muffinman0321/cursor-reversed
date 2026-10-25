var Fym = class Lri extends p0 {
  constructor(t) {
    super(), this.options = t;
  }
  get typeId() {
    return Lri.ID;
  }
  get resource() {
    return Ae.from({
      scheme: ft.cursorFileBlame,
      path: this.options.fileUri.path,
      query: this.options.revision || ""
    });
  }
  get capabilities() {
    return 2;
  }
  matches(t) {
    return super.matches(t) ? !0 : t instanceof Lri ? this.options.fileUri.toString() === t.options.fileUri.toString() && this.options.revision === t.options.revision : !(t instanceof p0) && "resource" in t && t.resource ? t.resource.scheme === ft.cursorFileBlame && t.resource.path === this.options.fileUri.path && (t.resource.query || "") === (this.options.revision || "") : !1;
  }
  getName() {
    const t = this.options.filePath.split("/").pop() || this.options.filePath;
    if (this.options.revision && this.options.revision !== "HEAD") {
      const n = this.options.revision.substring(0, 7);
      return `Blame: ${t} @ ${n}`;
    }
    return `Blame: ${t}`;
  }
  getTitle(t) {
    return t === 2 ? `Git Blame: ${this.options.filePath}` : this.getName();
  }
  getIcon() {
    return Oe.gitCommit;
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
        override: Lri.ID,
        pinned: !0
      }
    };
  }
  copy() {
    return new Lri(this.options);
  }
};
Fym.ID = "workbench.editor.cursorfileblame.input";
var fRt = Fym,
  unn = class extends jx {
    constructor(e, t, n, i, r) {
      super(unn.ID, e, t, n), this._instantiationService = i, this._analyticsService = r, this._solidDisposable = this._register(new on()), this._inputDisposable = this._register(new on());
    }
    createEditor(e) {}
    async setInput(e, t, n, i) {
      await super.setInput(e, {
        ...t,
        pinned: !0
      }, n, i);
      const r = this.getContainer();
      if (!r) return;
      const s = e.options.fileUri.toString(),
        o = e.options.revision || "",
        a = this._currentFileUri !== s,
        c = this._currentRevision !== o;
      (!this._solidDisposable.value || a || c) && (this._solidDisposable.clear(), r.replaceChildren(), this._currentFileUri = s, this._currentRevision = o, this._solidDisposable.value = qUS(r, this._instantiationService, e.options), this._analyticsService.trackEvent("cursor_blame.file_blame_opened")), this._inputDisposable.value = e.onWillDispose(() => {
        this._solidDisposable.clear();
      });
    }
    layout(e) {}
    dispose() {
      this._solidDisposable.clear(), this._inputDisposable.clear(), super.dispose();
    }
  };
unn.ID = jfa, unn = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Yo)], unn), Mpr(), UA(), _h(), I1(), B0(), kd(), Rpr(), tr(), ga(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(unn, unn.ID, "Cursor File Blame Editor"), [new uc(fRt)]), yn.as(Bh.EditorFactory).registerEditorSerializer(fRt.ID, Vfa), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Tst, Tst.ID, "Cursor Blame Editor"), [new uc(cIe)]), yn.as(Bh.EditorFactory).registerEditorSerializer(cIe.ID, r$n);
var qfa = class extends Ee {
  constructor(e, t, n) {
    super(), this._register(e.registerEditor(`${ft.cursorFileBlame}:**/**`, {
      id: jfa,
      label: "Cursor File Blame",
      priority: _b.builtin
    }, {}, {
      createEditorInput: ({
        resource: i
      }) => {
        const r = Ae.file(i.path),
          s = n.asRelativePath(r) || r.fsPath,
          o = i.query || void 0;
        return {
          editor: t.createInstance(fRt, {
            fileUri: r,
            filePath: s,
            revision: o
          })
        };
      }
    }));
  }
};
qfa = re([C(0, Vx), C(1, wt), C(2, ei)], qfa), yn.as(Mu.Workbench).registerWorkbenchContribution(qfa, 3);
var zfa = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.registerEditor(`${ft.cursorBlame}:**/**`, {
      id: Cst,
      label: "Cursor Blame",
      priority: _b.builtin
    }, {}, {
      createEditorInput: ({
        resource: n
      }) => {
        const i = n.path.replace(/^\/commit\//, ""),
          r = n.query ? new URLSearchParams(n.query).get("repoRoot") ?? void 0 : void 0;
        return {
          editor: t.createInstance(cIe, {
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
zfa = re([C(0, Vx), C(1, wt)], zfa), yn.as(Mu.Workbench).registerWorkbenchContribution(zfa, 3);
var Kfa = "cursorBlame.openFileBlame",
  zUS = class extends vt {
    constructor() {
      super({
        id: Kfa,
        title: {
          value: k(5313, null),
          original: "Open File Blame"
        },
        category: {
          value: k(5314, null),
          original: "Cursor Blame"
        },
        f1: !0
      });
    }
    async run(e, t) {
      const n = e.get(hn),
        i = e.get(wt),
        r = e.get(ei);
      let s;
      if (t && typeof t == "object" && t !== null && ("scheme" in t && "path" in t ? s = t : "fsPath" in t && (s = Ae.file(t.fsPath))), !s) {
        const c = n.activeEditor,
          l = Cd.getOriginalUri(c, {
            supportSideBySide: Qd.PRIMARY
          });
        l && (s = l);
      }
      if (!s) return;
      const o = r.asRelativePath(s) || s.fsPath,
        a = i.createInstance(fRt, {
          fileUri: s,
          filePath: o
        });
      await n.openEditor(a, {
        pinned: !0,
        override: jfa
      });
    }
  },
  KUS = "cursorBlame.openCommit",
  YUS = class extends vt {
    constructor() {
      super({
        id: KUS,
        title: {
          value: k(5315, null),
          original: "View Commit"
        },
        category: {
          value: k(5316, null),
          original: "Cursor Blame"
        },
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(Gk),
        n = e.get(Vs),
        i = e.get(wt),
        r = e.get(hn),
        s = e.get(Fu);
      let o = "";
      try {
        o = (await s.readText())?.trim() ?? "";
      } catch {}
      const a = await n.input({
        prompt: k(5317, null),
        value: o
      });
      if (!a?.trim()) return;
      const c = a.trim();
      let l = "",
        u = "",
        h,
        p;
      try {
        const f = await t.getCommitMetadataOnly(c);
        f && (l = (f.message ?? "").split(/\r?\n/)[0].trim(), u = f.description ?? "", h = f.author, p = f.date ? new Date(f.date).getTime() : void 0);
      } catch {}
      const g = i.createInstance(cIe, {
        commitId: c,
        subject: l,
        message: u,
        author: h,
        timestamp: p
      });
      await r.openEditor(g, {
        pinned: !0,
        override: Cst
      });
    }
  },
  Bym = "cursorBlame.viewCommit",
  XUS = class extends vt {
    constructor() {
      super({
        id: Bym,
        title: {
          value: k(5318, null),
          original: "View commit"
        },
        category: {
          value: k(5319, null),
          original: "Cursor Blame"
        },
        f1: !1
      });
    }
    async run(e) {
      const t = e.get(ic),
        n = e.get(Gk),
        i = e.get(wt),
        r = e.get(hn),
        s = e.get(pi),
        o = t.getFocusedCodeEditor() ?? t.getActiveCodeEditor();
      if (!o?.hasModel()) return;
      const a = o.getModel();
      if (!a) return;
      const c = a.uri;
      if (c.scheme !== "file") return;
      const l = o.getPosition();
      if (!l) return;
      const u = l.lineNumber;
      if (!n.hasGitContextProvider()) {
        s.info(k(5320, null));
        return;
      }
      const p = (await n.getGitLineBlameWithAbsolutePath(c.fsPath, u, 1))?.commits?.[0],
        g = p?.commit;
      if (!g || XHo(g)) {
        s.info(k(5321, null));
        return;
      }
      const f = (p?.message ?? "").split(/\r?\n/)[0].trim(),
        v = p?.author,
        b = p?.date ? new Date(p.date).getTime() : void 0,
        y = await n.getGitRoot(WO(c.fsPath)).catch(() => {}),
        w = i.createInstance(cIe, {
          commitId: g,
          subject: f,
          message: "",
          author: v,
          timestamp: b,
          repoRoot: y
        });
      await r.openEditor(w, {
        pinned: !0,
        override: Cst
      });
    }
  },
  n1r = "cursor_blame",
  Nzn = class extends Ee {
    constructor(e, t) {
      super();
      const n = new We();
      this._register(n);
      let i;
      const r = () => {
        i && (n.delete(i), i = void 0), !(!e.checkFeatureGate(n1r, {
          disableExposureLog: !1
        }) || !t.isCursorBlameEnabledForTeam()) && (i = new We(), i.add(Ye(zUS)), i.add(Ye(YUS)), i.add(Ye(XUS)), n.add(i));
      };
      r(), this._register(e.onDidChangeGates(s => {
        (!s.changedGates || s.changedGates.has(n1r)) && r();
      })), this._register(t.onDidChange(() => {
        r();
      }));
    }
  };
Nzn.ID = "workbench.contrib.cursorBlameCommand", Nzn = re([C(0, zr), C(1, kw)], Nzn), ls(Nzn.ID, Nzn, ds.AfterRestored);
var Ozn = class extends Ee {
  constructor(e, t) {
    super();
    const n = new We();
    this._register(n);
    let i;
    const r = () => {
      i && (n.delete(i), i = void 0), !(!e.checkFeatureGate(n1r, {
        disableExposureLog: !1
      }) || !t.isCursorBlameEnabledForTeam()) && (i = new We(), i.add(Fn.appendMenuItem(Le.ExplorerContext, {
        group: "12_cursor_blame",
        order: 1,
        command: {
          id: Kfa,
          title: k(5322, null)
        },
        when: he.and(he.not(lP.key), he.not(nQ.key))
      })), i.add(Fn.appendMenuItem(Le.EditorContext, {
        submenu: Le.EditorContextCursorBlame,
        title: k(5323, null),
        group: "12_cursor_blame",
        order: 1,
        when: he.and(mn.editorTextFocus, Ru.HasResource, Ru.IsFileSystemResource)
      })), i.add(Fn.appendMenuItem(Le.EditorContextCursorBlame, {
        group: "navigation",
        order: 1,
        command: {
          id: Kfa,
          title: k(5324, null)
        }
      })), i.add(Fn.appendMenuItem(Le.EditorContextCursorBlame, {
        group: "navigation",
        order: 2,
        command: {
          id: Bym,
          title: k(5325, null)
        }
      })), n.add(i));
    };
    r(), this._register(e.onDidChangeGates(s => {
      (!s.changedGates || s.changedGates.has(n1r)) && r();
    })), this._register(t.onDidChange(() => {
      r();
    }));
  }
};
Ozn.ID = "workbench.contrib.cursorBlameMenu", Ozn = re([C(0, zr), C(1, kw)], Ozn), ls(Ozn.ID, Ozn, ds.AfterRestored);
var Fzn = class extends Ee {
  constructor(e, t) {
    super();
    const n = e.checkFeatureGate("cursor_blame", {
        disableExposureLog: !1
      }),
      i = t.isCursorBlameEnabledForTeam(),
      r = n && i;
    yn.as(gu.Configuration).registerConfiguration({
      id: "cursorBlame",
      order: 121,
      title: k(5326, null),
      type: "object",
      properties: {
        "cursor.blame.hoverDelay": {
          type: "number",
          default: void 0,
          minimum: 0,
          maximum: 1e4,
          scope: 1,
          included: r,
          markdownDescription: k(5327, null)
        }
      }
    });
  }
};
Fzn.ID = "workbench.contrib.cursorBlameConfiguration", Fzn = re([C(0, zr), C(1, kw)], Fzn), ls(Fzn.ID, Fzn, ds.BlockStartup), I(), I(), Mn(), I(), we(), TBo();
var ZUS = class extends Ee {
  constructor() {
    super(), this.editors = new Map(), this.editorTypes = new Map(), this.reducers = new Map(), this.registerReducer({
      name: wBo.FocusTask,
      command(e, t) {
        t.focus();
      }
    });
  }
  registerEditor(e) {
    return this.editors.has(e.id) ? !1 : (this.editors.set(e.id, e), this.editorTypes.set(e.type, e.type), () => this.unregisterEditor(e.id));
  }
  registerReducer(e) {
    return this.reducers.has(e.name) ? !1 : (this.reducers.set(e.name, e), !0);
  }
  unregisterReducer(e) {
    return this.reducers.has(e.name) ? (this.reducers.delete(e.name), !0) : !1;
  }
  unregisterEditor(e) {
    this.editors.has(e) && (this.editors.delete(e), this.editorTypes.delete(e));
  }
  runCommand(e) {
    const t = this.reducers.get(e.name);
    if (!t) throw new Error(`Reducer with name ${e.name} is not registered.`);
    const n = this.editors.get(e.id);
    if (!n) throw new Error(`Editor with id ${e.id} is not registered.`);
    n.editor.update(() => {
      t.command(e.payload, n.editor);
    });
  }
};
TBo(), un(CBo, ZUS, 1), I(), pr(), Cc(), we(), hi(), ut(), wm(), nt(), W0(), ms(), Nc(), qx(), $i(), lcr(), Ks(), I(), I(), ti(), zy(), Md(), Nu(), qm(), uu(), gn(), we(), El(), wi(), dn(), Na(), di(), em(), NC(), fv(), If(), g9(), cB(), I(), ii();
function QUS() {
  return function (e, t, n) {
    const i = n.value;
    return typeof i == "function" && (n.value = function (...r) {
      const s = this.getAbortSignal();
      if (s.aborted) return Promise.reject(new Ml());
      let o;
      return new Promise((c, l) => {
        o = () => {
          l(new Ml());
        }, s.addEventListener("abort", o, {
          once: !0
        }), Promise.resolve(i.apply(this, r)).then(c, l);
      }).finally(() => {
        o && s.removeEventListener("abort", o);
      });
    }), n;
  };
}
function Yfa() {
  return function (e) {
    const t = {
      onStartSubmitChatReturnShouldStop: "start-submit-chat",
      onBeforeSubmitChat: "before-submit-chat",
      onChatStreamFinished: "chat-stream-finished",
      onAfterApply: "after-apply",
      onAcceptAllEdits: "accept-all-edits",
      onComposerDone: "composer-done"
    };
    for (const n of Object.keys(t)) {
      const i = t[n],
        r = Object.getOwnPropertyDescriptor(e.prototype, n);
      if (r && typeof r.value == "function") {
        const s = QUS()(e.prototype, n, r) || r,
          o = s.value;
        s.value = async function (...a) {
          const c = a[0];
          try {
            return await o.apply(this, a);
          } catch (l) {
            throw this.onAborted(), l;
          }
        }, Object.defineProperty(e.prototype, n, s);
      }
    }
  };
}
NFn(), vz(), rl(), fEe(), DA(), p9(), ZG(), one(), wF(), EKt(), ea(), I();
function JUS(e, t) {
  if (e !== void 0) return queueMicrotask(() => {
    t(e === "accepted");
  }), () => {};
}
SKi(), dTt(), Oit(), I();
function e8S(e, t) {
  const n = new Map(e.map(r => [r.id, r])),
    i = t.map(r => {
      const s = n.get(r.id),
        o = r.dependencies || [],
        a = s?.dependencies || [];
      return s && s.content === r.content && s.status === r.status && a.length === o.length && a.every((c, l) => c === o[l]) ? s : {
        id: r.id,
        content: r.content,
        status: r.status,
        dependencies: o
      };
    });
  return i.length === e.length && i.every((r, s) => r === e[s]) ? e : i;
}
OMo(), dKt(), lKt(), O6n(), c0();
var t8S = 15e3,
  Uym = 7,
  $ym = /^[A-Za-z0-9]{7}$/;
function n8S(e) {
  const t = e.trim(),
    n = t.indexOf("_");
  if (n < 0) return;
  const i = t.slice(n + 1);
  if (i.length < Uym) return;
  const r = i.slice(0, Uym);
  if ($ym.test(r)) return r;
}
function eIC(e) {
  return e;
}