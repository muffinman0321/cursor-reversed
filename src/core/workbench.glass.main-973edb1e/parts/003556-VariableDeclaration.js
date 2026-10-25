var W3b = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this.fileService = t, this.hostService = e, this.contextService = n, this.configurationService = i, this.dialogService = r, this.workspaceEditingService = s, this.explorerService = o, this.editorService = a, this.progressService = l, this.notificationService = c, this.instantiationService = u;
  }
  async import(t, e, n) {
    const i = new Al(),
      r = this.progressService.withProgress({
        location: 10,
        delay: 800,
        cancellable: !0,
        title: D(7129, null)
      }, async () => await this.doImport(t, e, n, i.token), () => i.dispose(!0));
    return this.progressService.withProgress({
      location: PXt,
      delay: 500
    }, () => r), r;
  }
  async doImport(t, e, n, i) {
    const r = xm((await this.instantiationService.invokeFunction(l => zea(l, e))).map(l => l.resource));
    await Promise.all(r.map(l => this.fileService.activateProvider(l.scheme)));
    const s = xm(r.filter(l => this.fileService.hasProvider(l))),
      o = await this.fileService.resolveAll(s.map(l => ({
        resource: l
      })));
    if (i.isCancellationRequested) return;
    this.hostService.focus(n);
    const a = o.filter(l => l.success && l.stat?.isDirectory).map(l => ({
      uri: l.stat.resource
    }));
    if (a.length > 0 && t.isRoot) {
      let l;
      (p => {
        p[p.Copy = 1] = "Copy", p[p.Add = 2] = "Add";
      })(l || (l = {}));
      const c = [{
        label: a.length > 1 ? D(7130, null) : D(7131, null),
        run: () => 1
      }];
      let u;
      const d = this.contextService.getWorkspace().folders.map(p => p.uri.scheme);
      a.some(p => d.indexOf(p.uri.scheme) >= 0) ? (c.unshift({
        label: a.length > 1 ? D(7132, null) : D(7133, null),
        run: () => 2
      }), u = a.length > 1 ? D(7134, null) : D(7135, null, Ta(a[0].uri))) : u = a.length > 1 ? D(7136, null) : D(7137, null, Ta(a[0].uri));
      const {
        result: h
      } = await this.dialogService.prompt({
        type: ii.Info,
        message: u,
        buttons: c,
        cancelButton: !0
      });
      if (h === 2) return this.workspaceEditingService.addFolders(a);
      if (h === 1) return this.importResources(t, s, i);
    } else if (t instanceof cBe) return this.importResources(t, s, i);
  }
  async importResources(t, e, n) {
    if (e && e.length > 0) {
      const i = await this.fileService.resolve(t.resource);
      if (n.isCancellationRequested) return;
      const r = new Set(),
        s = this.fileService.hasCapability(t.resource, 1024);
      i.children && i.children.forEach(d => {
        r.add(s ? d.name : d.name.toLowerCase());
      });
      let o = 0;
      const a = xm(await x_.settled(e.map(async d => {
        if (!(await this.fileService.exists(d))) {
          o++;
          return;
        }
        if (!(r.has(s ? Ta(d) : Ta(d).toLowerCase()) && !(await this.dialogService.confirm(G3b(Ta(d)))).confirmed)) return d;
      })));
      o > 0 && this.notificationService.error(o > 1 ? D(7138, null) : D(7139, null));
      const l = a.map(d => {
          const h = Ta(d),
            p = js(t.resource, h);
          return new uB(d, p, {
            overwrite: !0,
            copy: !0
          });
        }),
        c = this.configurationService.getValue().explorer.confirmUndo;
      if (await this.explorerService.applyBulkEdit(l, {
        undoLabel: a.length === 1 ? D(7140, null, Ta(a[0])) : D(7141, null, a.length),
        progressLabel: a.length === 1 ? D(7142, null, Ta(a[0])) : D(7143, null, a.length),
        progressLocation: 10,
        confirmBeforeUndo: c === "verbose" || c === "default"
      }), this.configurationService.getValue().explorer.autoOpenDroppedFile && l.length === 1) {
        const d = this.explorerService.findClosest(l[0].newResource);
        d && !d.isDirectory && this.editorService.openEditor({
          resource: d.resource,
          options: {
            pinned: !0
          }
        });
      }
    }
  }
};
W3b = Ae([F(0, Vr), F(1, Ec), F(2, kr), F(3, fi), F(4, ud), F(5, pTe), F(6, xR), F(7, mr), F(8, HS), F(9, $r), F(10, _n)], W3b);
var Yjn = class {
  constructor(t, e, n, i, r, s) {
    this.fileService = t, this.explorerService = e, this.progressService = n, this.logService = i, this.fileDialogService = r, this.storageService = s;
  }
  download(t) {
    const e = new Al(),
      n = this.progressService.withProgress({
        location: 10,
        delay: 800,
        cancellable: ih,
        title: D(7144, null)
      }, async i => this.doDownload(t, i, e), () => e.dispose(!0));
    return this.progressService.withProgress({
      location: PXt,
      delay: 500
    }, () => n), n;
  }
  async doDownload(t, e, n) {
    for (const i of t) {
      if (n.token.isCancellationRequested) return;
      ih ? await this.doDownloadBrowser(i.resource, e, n) : await this.doDownloadNative(i, e, n);
    }
  }
  async doDownloadBrowser(t, e, n) {
    const i = await this.fileService.resolve(t, {
      resolveMetadata: !0
    });
    if (n.token.isCancellationRequested) return;
    const r = 32 * _A.MB,
      s = i.isDirectory || i.size > r,
      o = al();
    if (s && gQs.supported(o)) try {
      const a = await o.showDirectoryPicker(),
        l = {
          startTime: Date.now(),
          progressScheduler: new Xpn(c => {
            e.report(c[c.length - 1]);
          }, 1e3),
          filesTotal: i.isDirectory ? 0 : 1,
          filesDownloaded: 0,
          totalBytesDownloaded: 0,
          fileBytesDownloaded: 0
        };
      if (i.isDirectory) {
        const c = await a.getDirectoryHandle(i.name, {
          create: !0
        });
        await this.downloadFolderBrowser(i, c, l, n.token);
      } else await this.downloadFileBrowser(a, i, l, n.token);
      l.progressScheduler.dispose();
    } catch (a) {
      this.logService.warn(a), n.cancel();
    } else if (i.isFile) {
      let a;
      try {
        a = (await this.fileService.readFile(i.resource, {
          limits: {
            size: r
          }
        }, n.token)).value.buffer;
      } catch {
        a = Gp.uriToBrowserUri(i.resource);
      }
      n.token.isCancellationRequested || Xl1(a, i.name);
    }
  }
  async downloadFileBufferedBrowser(t, e, n, i) {
    const r = await this.fileService.readFileStream(t, void 0, i);
    if (i.isCancellationRequested) {
      e.close();
      return;
    }
    return new Promise((s, o) => {
      const a = r.value,
        l = new Pt();
      l.add(On(() => e.close())), l.add(aZ(i.onCancellationRequested)(() => {
        l.dispose(), o(DOe());
      })), Zet(a, {
        onData: c => {
          e.write(c.buffer), this.reportProgress(r.name, r.size, c.byteLength, n);
        },
        onError: c => {
          l.dispose(), o(c);
        },
        onEnd: () => {
          l.dispose(), s();
        }
      }, i);
    });
  }
  async downloadFileUnbufferedBrowser(t, e, n, i) {
    const r = await this.fileService.readFile(t, void 0, i);
    i.isCancellationRequested || (e.write(r.value.buffer), this.reportProgress(r.name, r.size, r.value.byteLength, n)), e.close();
  }
  async downloadFileBrowser(t, e, n, i) {
    n.filesDownloaded++, n.fileBytesDownloaded = 0, this.reportProgress(e.name, 0, 0, n);
    const s = await (await t.getFileHandle(e.name, {
      create: !0
    })).createWritable();
    return e.size > _A.MB ? this.downloadFileBufferedBrowser(e.resource, s, n, i) : this.downloadFileUnbufferedBrowser(e.resource, s, n, i);
  }
  async downloadFolderBrowser(t, e, n, i) {
    if (t.children) {
      n.filesTotal += t.children.map(r => r.isFile).length;
      for (const r of t.children) {
        if (i.isCancellationRequested) return;
        if (r.isFile) await this.downloadFileBrowser(e, r, n, i);else {
          const s = await e.getDirectoryHandle(r.name, {
              create: !0
            }),
            o = await this.fileService.resolve(r.resource, {
              resolveMetadata: !0
            });
          await this.downloadFolderBrowser(o, s, n, i);
        }
      }
    }
  }
  reportProgress(t, e, n, i) {
    i.fileBytesDownloaded += n, i.totalBytesDownloaded += n;
    const r = i.totalBytesDownloaded / ((Date.now() - i.startTime) / 1e3);
    let s;
    e < _A.MB ? i.filesTotal === 1 ? s = t : s = D(7145, null, i.filesDownloaded, i.filesTotal, _A.formatSize(r)) : s = D(7146, null, t, _A.formatSize(i.fileBytesDownloaded), _A.formatSize(e), _A.formatSize(r)), i.progressScheduler.work({
      message: s
    });
  }
  async doDownloadNative(t, e, n) {
    e.report({
      message: t.name
    });
    let i;
    const r = this.storageService.get(Yjn.LAST_USED_DOWNLOAD_PATH_STORAGE_KEY, -1);
    r ? i = js(st.file(r), t.name) : i = js(t.isDirectory ? await this.fileDialogService.defaultFolderPath(Mt.file) : await this.fileDialogService.defaultFilePath(Mt.file), t.name);
    const s = await this.fileDialogService.showSaveDialog({
      availableFileSystems: [Mt.file],
      saveLabel: D(7147, null),
      title: D(7148, null),
      defaultUri: i
    });
    s ? (this.storageService.store(Yjn.LAST_USED_DOWNLOAD_PATH_STORAGE_KEY, Dc(s).fsPath, -1, 1), await this.explorerService.applyBulkEdit([new uB(t.resource, s, {
      overwrite: !0,
      copy: !0
    })], {
      undoLabel: D(7149, null, t.name),
      progressLabel: D(7150, null, t.name),
      progressLocation: 10
    })) : n.cancel();
  }
};
Yjn.LAST_USED_DOWNLOAD_PATH_STORAGE_KEY = "workbench.explorer.downloadPath", Yjn = Ae([F(0, Vr), F(1, xR), F(2, HS), F(3, Ni), F(4, Zy), F(5, yi)], Yjn);
function G3b(t) {
  return {
    message: D(7151, null, t),
    detail: D(7152, null),
    primaryButton: D(7153, null),
    type: "warning"
  };
}
r7(), If(), sh(), ss(), ug(), Oa(), Wm(), za(), dO();
var OYc = "explorer.newFile",
  q3b = xt(7091, "New File..."),
  FYc = "explorer.newFolder",
  z3b = xt(7092, "New Folder..."),
  gbI = D(7011, null),
  vbI = D(7012, null),
  _bI = D(7013, null),
  bbI = D(7014, null),
  ybI = new pn("fileCopied", !1),
  V3b = "explorer.download",
  SbI = D(7015, null),
  K3b = "explorer.upload",
  kbI = D(7016, null),
  Y3b = "explorer.confirmDelete",
  wbI = 5e6;
function X3b(t, e) {
  e.message === "string" && (e = e.message), t.error(Gg(e, !1));
}
async function vQs(t, e) {
  t && (t.indexOf("/") >= 0 || t.indexOf("\\") >= 0) && (await e.refresh());
}
async function BYc(t, e, n, i, r, s, o, a = !1, l = !1) {
  let c;
  o ? c = D(La ? 7017 : 7018, null) : c = D(7019, null);
  const u = _yr(s, f => f.resource),
    d = new Set();
  for (const f of u) for (const g of e.getDirty(f.resource)) d.add(g);
  if (d.size) {
    let f;
    if (u.length > 1 ? f = D(7020, null) : u[0].isDirectory ? d.size === 1 ? f = D(7021, null, u[0].name) : f = D(7022, null, u[0].name, d.size) : f = D(7023, null, u[0].name), (await n.confirm({
      type: "warning",
      message: f,
      detail: D(7024, null),
      primaryButton: c
    })).confirmed) a = !0;else return;
  }
  if (!a) {
    const f = u.filter(g => r.isReadonly(g.resource));
    if (f.length) {
      let g;
      if (f.length > 1 ? g = D(7025, null) : f[0].isDirectory ? g = D(7026, null, u[0].name) : g = D(7027, null, u[0].name), !(await n.confirm({
        type: "warning",
        message: g,
        detail: D(7028, null),
        primaryButton: D(7029, null)
      })).confirmed) return;
    }
  }
  let h;
  const p = u.some(f => f.isDirectory) ? D(7030, null) : u.length > 1 ? D(7031, null) : D(7032, null);
  if (a || o && i.getValue(Y3b) === !1) h = {
    confirmed: !0
  };else if (o) {
    let {
      message: f,
      detail: g
    } = CbI(u);
    g += g ? `
` : "", La ? g += u.length > 1 ? D(7033, null) : D(7034, null) : g += u.length > 1 ? D(7035, null) : D(7036, null), h = await n.confirm({
      message: f,
      detail: g,
      primaryButton: c,
      checkbox: {
        label: D(7037, null)
      }
    });
  } else {
    let {
      message: f,
      detail: g
    } = TbI(u);
    g += g ? `
` : "", g += p, h = await n.confirm({
      type: "warning",
      message: f,
      detail: g,
      primaryButton: c
    });
  }
  if (h.confirmed && h.checkboxChecked === !0 && (await i.updateValue(Y3b, !1)), !!h.confirmed) try {
    const f = u.map(_ => new uB(_.resource, void 0, {
        recursive: !0,
        folder: _.isDirectory,
        ignoreIfNotExists: l,
        skipTrashBin: !o,
        maxSize: wbI
      })),
      g = {
        undoLabel: u.length > 1 ? D(7038, null, u.length) : D(7039, null, u[0].name),
        progressLabel: u.length > 1 ? D(7040, null, u.length) : D(7041, null, u[0].name)
      };
    await t.applyBulkEdit(f, g);
  } catch (f) {
    let g, _, b;
    if (o ? (g = D(La ? 7042 : 7043, null), _ = p, b = D(7044, null)) : (g = Gg(f, !1), b = D(7045, null)), (await n.confirm({
      type: "warning",
      message: g,
      detail: _,
      primaryButton: b
    })).confirmed) return o && (o = !1), a = !0, l = !0, BYc(t, e, n, i, r, s, o, a, l);
  }
}
function CbI(t) {
  return Q3b(t) ? {
    message: D(7046, null, t.length),
    detail: oat(t.map(e => e.resource))
  } : t.length > 1 ? t[0].isDirectory ? {
    message: D(7047, null, t.length),
    detail: oat(t.map(e => e.resource))
  } : {
    message: D(7048, null, t.length),
    detail: oat(t.map(e => e.resource))
  } : t[0].isDirectory && !t[0].isSymbolicLink ? {
    message: D(7049, null, t[0].name),
    detail: ""
  } : {
    message: D(7050, null, t[0].name),
    detail: ""
  };
}
function TbI(t) {
  return Q3b(t) ? {
    message: D(7051, null, t.length),
    detail: oat(t.map(e => e.resource))
  } : t.length > 1 ? t[0].isDirectory ? {
    message: D(7052, null, t.length),
    detail: oat(t.map(e => e.resource))
  } : {
    message: D(7053, null, t.length),
    detail: oat(t.map(e => e.resource))
  } : t[0].isDirectory ? {
    message: D(7054, null, t[0].name),
    detail: ""
  } : {
    message: D(7055, null, t[0].name),
    detail: ""
  };
}
function Q3b(t) {
  const e = t.find(i => i.isDirectory),
    n = t.find(i => !i.isDirectory);
  return !!e && !!n;
}
async function Z3b(t, e, n, i, r, s) {
  let o = typeof r.resource == "string" ? r.resource : _8(r.resource),
    a = js(i.resource, o);
  if (!(s === "disabled" && !(await IbI(e, n, a)))) {
    for (; !r.allowOverwrite && t.findClosest(a);) s !== "disabled" && (o = EbI(o, !!r.isDirectory, s)), a = js(i.resource, o);
    return a;
  }
}
function EbI(t, e, n) {
  if (n === "simple") {
    let d = t,
      h = "";
    e || (h = ZL(t), d = Yu(t, h));
    const p = /^(.+ copy)( \d+)?$/;
    return p.test(d) ? d.replace(p, (f, g, _) => {
      const b = _ ? parseInt(_) : 1;
      return b === 0 ? `${g}` : b < rI.MAX_SAFE_SMALL_INTEGER ? `${g} ${b + 1}` : `${g}${_} copy`;
    }) + h : `${d} copy${h}`;
  }
  const i = "[\\.\\-_]",
    r = rI.MAX_SAFE_SMALL_INTEGER,
    s = RegExp("(.*" + i + ")(\\d+)(\\..*)$");
  if (!e && t.match(s)) return t.replace(s, (d, h, p, f) => {
    const g = parseInt(p);
    return g < r ? h + String(g + 1).padStart(p.length, "0") + f : `${h}${p}.1${f}`;
  });
  const o = RegExp("(\\d+)(" + i + ".*)(\\..*)$");
  if (!e && t.match(o)) return t.replace(o, (d, h, p, f) => {
    const g = parseInt(h);
    return g < r ? String(g + 1).padStart(h.length, "0") + p + f : `${h}${p}.1${f}`;
  });
  const a = RegExp("(\\d+)(\\..*)$");
  if (!e && t.match(a)) return t.replace(a, (d, h, p) => {
    const f = parseInt(h);
    return f < r ? String(f + 1).padStart(h.length, "0") + p : `${h}.1${p}`;
  });
  const l = t.lastIndexOf(".");
  if (!e && l >= 0) return `${t.substr(0, l)}.1${t.substr(l)}`;
  const c = RegExp("(\\d+)$");
  if (!e && l === -1 && t.match(c)) return t.replace(c, (d, h) => {
    const p = parseInt(h);
    return p < r ? String(p + 1).padStart(h.length, "0") : `${h}.1`;
  });
  const u = RegExp("(.*)(\\d*)$");
  return !e && l === -1 && t.match(u) ? t.replace(u, (d, h, p) => {
    let f = parseInt(p);
    return isNaN(f) && (f = 0), f < r ? h + String(f + 1).padStart(p.length, "0") : `${h}${p}.1`;
  }) : e && t.match(/(\d+)$/) ? t.replace(/(\d+)$/, (d, ...h) => {
    const p = parseInt(h[0]);
    return p < r ? String(p + 1).padStart(h[0].length, "0") : `${h[0]}.1`;
  }) : e && t.match(/^(\d+)/) ? t.replace(/^(\d+)(.*)$/, (d, ...h) => {
    const p = parseInt(h[0]);
    return p < r ? String(p + 1).padStart(h[0].length, "0") + h[1] : `${h[0]}${h[1]}.1`;
  }) : `${t}.1`;
}
async function IbI(t, e, n) {
  if (!(await t.exists(n))) return !0;
  const {
    confirmed: r
  } = await e.confirm({
    type: ii.Warning,
    message: D(7056, null, Yu(n.path)),
    primaryButton: D(7057, null)
  });
  return r;
}
var UYc = class P_u extends ln {
  constructor() {
    super({
      id: P_u.ID,
      title: P_u.LABEL,
      f1: !0,
      category: Zi.File,
      precondition: X4,
      metadata: {
        description: xt(7094, "Opens a picker to select a file to diff with the active editor.")
      }
    });
  }
  async run(e) {
    const n = e.get(mr),
      i = e.get(zh),
      r = e.get(Pl),
      s = n.activeEditor,
      o = $m.getOriginalUri(s);
    if (o && i.canHandleResource(o)) {
      const a = await r.quickAccess.pick("", {
        itemActivation: DW.SECOND
      });
      if (a?.length === 1) {
        const l = a[0].resource;
        st.isUri(l) && i.canHandleResource(l) && n.openEditor({
          original: {
            resource: o
          },
          modified: {
            resource: l
          },
          options: {
            pinned: !0
          }
        });
      }
    }
  }
};
UYc.ID = "workbench.files.action.compareFileWith", UYc.LABEL = xt(7093, "Compare Active File With...");
var xbI = UYc,
  J3b = class qfy extends ln {
    constructor() {
      super({
        id: qfy.ID,
        title: xt(7095, "Toggle Auto Save"),
        f1: !0,
        category: Zi.File,
        metadata: {
          description: xt(7096, "Toggle the ability to save files automatically after typing")
        }
      });
    }
    run(e) {
      return e.get(gT).toggleAutoSave();
    }
  };
J3b.ID = "workbench.action.toggleAutoSave";
var eNb = J3b,
  jYc = class extends rl {
    constructor(t, e, n, i, r) {
      super(t, e), this.commandService = n, this.notificationService = i, this.workingCopyService = r, this.lastDirtyState = this.workingCopyService.hasDirty, this.enabled = this.lastDirtyState, this.registerListeners();
    }
    registerListeners() {
      this._register(this.workingCopyService.onDidChangeDirty(t => this.updateEnablement(t)));
    }
    updateEnablement(t) {
      const e = t.isDirty() || this.workingCopyService.hasDirty;
      this.lastDirtyState !== e && (this.enabled = e, this.lastDirtyState = this.enabled);
    }
    async run(t) {
      try {
        await this.doRun(t);
      } catch (e) {
        X3b(this.notificationService, e);
      }
    }
  };
jYc = Ae([F(2, sr), F(3, $r), F(4, i5)], jYc);
var tNb = class extends jYc {
  get class() {
    return "explorer-action " + ni.asClassName(yt.saveAll);
  }
  doRun(t) {
    return this.commandService.executeCommand(v6i, {}, t);
  }
};
tNb.ID = "workbench.files.action.saveAllInGroup", tNb.LABEL = D(7058, null);
var _Qs = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(yt.closeAll)), this.commandService = n;
  }
  run(t) {
    return this.commandService.executeCommand(Nbs, {}, t);
  }
};
_Qs.ID = "workbench.files.action.closeGroup", _Qs.LABEL = D(7059, null), _Qs = Ae([F(2, sr)], _Qs);
var $Yc = class M_u extends ln {
  constructor() {
    super({
      id: M_u.ID,
      title: M_u.LABEL,
      f1: !0,
      category: Zi.File,
      metadata: {
        description: xt(7098, "Moves focus to the file explorer view container.")
      }
    });
  }
  async run(e) {
    await e.get(jO).openPaneComposite(FMe, 0, !0);
  }
};
$Yc.ID = "workbench.files.action.focusFilesExplorer", $Yc.LABEL = xt(7097, "Focus on Files Explorer");
var AbI = $Yc,
  HYc = class D_u extends ln {
    constructor() {
      super({
        id: D_u.ID,
        title: D_u.LABEL,
        f1: !0,
        category: Zi.File,
        metadata: {
          description: xt(7100, "Reveals and selects the active file within the explorer view.")
        }
      });
    }
    async run(e) {
      const n = e.get(sr),
        i = e.get(mr),
        r = $m.getOriginalUri(i.activeEditor, {
          supportSideBySide: Mm.PRIMARY
        });
      r && n.executeCommand(rEs, r);
    }
  };
HYc.ID = "workbench.files.action.showActiveFileInExplorer", HYc.LABEL = xt(7099, "Reveal Active File in Explorer View");
var RbI = HYc,
  WYc = class N_u extends ln {
    constructor() {
      super({
        id: N_u.ID,
        title: N_u.LABEL,
        f1: !0,
        category: Zi.File,
        precondition: zPn,
        metadata: {
          description: xt(7102, "Opens the active file in a new window with no folders open.")
        }
      });
    }
    async run(e) {
      const n = e.get(mr),
        i = e.get(Ec),
        r = e.get(ud),
        s = e.get(Vr),
        o = $m.getOriginalUri(n.activeEditor, {
          supportSideBySide: Mm.PRIMARY
        });
      o && (s.hasProvider(o) ? i.openWindow([{
        fileUri: o
      }], {
        forceNewWindow: !0
      }) : r.error(D(7060, null)));
    }
  };
WYc.ID = "workbench.action.files.showOpenedFileInNewWindow", WYc.LABEL = xt(7101, "Open Active File in New Empty Workspace");
var PbI = WYc;
function bQs(t, e, n, i) {
  if (n = DbI(n), !n || n.length === 0 || /^\s+$/.test(n)) return {
    content: D(7061, null),
    severity: ii.Error
  };
  if (n[0] === "/" || n[0] === "\\") return {
    content: D(7062, null),
    severity: ii.Error
  };
  const r = xm(n.split(/[\\/]/)),
    s = e.parent;
  if (n !== e.name) {
    const o = s?.getChild(n);
    if (o && o !== e) return {
      content: D(7063, null, n),
      severity: ii.Error
    };
  }
  if (r.some(o => !t.hasValidBasename(e.resource, i, o))) {
    const o = n.replace(/\*/g, "\\*");
    return {
      content: D(7064, null, MbI(o)),
      severity: ii.Error
    };
  }
  return r.some(o => /^\s|\s$/.test(o)) ? {
    content: D(7065, null),
    severity: ii.Warning
  } : null;
}
function MbI(t) {
  return t?.length > 255 ? `${t.substr(0, 255)}...` : t;
}
function DbI(t) {
  return t && (t = Yet(t, "	"), t = Ike(t, "/"), t = Ike(t, "\\"), t);
}
var GYc = class L_u extends ln {
  constructor() {
    super({
      id: L_u.ID,
      title: L_u.LABEL,
      f1: !0,
      category: Zi.File,
      metadata: {
        description: xt(7104, "Opens a new diff editor with two untitled files.")
      }
    });
  }
  async run(e) {
    await e.get(mr).openEditor({
      original: {
        resource: void 0
      },
      modified: {
        resource: void 0
      },
      options: {
        pinned: !0
      }
    });
  }
};
GYc.ID = "workbench.files.action.compareNewUntitledTextFiles", GYc.LABEL = xt(7103, "Compare New Untitled Text Files");
var NbI = GYc,
  yQs = class Aoo extends ln {
    constructor() {
      super({
        id: Aoo.ID,
        title: Aoo.LABEL,
        f1: !0,
        category: Zi.File,
        keybinding: {
          primary: Xl(wf, Xe.KeyC),
          mac: {
            primary: Xl(ag, Xe.KeyC)
          },
          weight: 200
        },
        metadata: {
          description: xt(7106, "Opens a new diff editor to compare the active file with the contents of the clipboard.")
        }
      }), this.registrationDisposal = new ei();
    }
    async run(e) {
      const n = e.get(mr),
        i = e.get(_n),
        r = e.get(zh),
        s = e.get(Vr),
        o = $m.getOriginalUri(n.activeEditor, {
          supportSideBySide: Mm.PRIMARY
        }),
        a = `clipboardCompare${Aoo.SCHEME_COUNTER++}`;
      if (o && (s.hasProvider(o) || o.scheme === Mt.untitled)) {
        if (!this.registrationDisposal.value) {
          const u = i.createInstance(qYc);
          this.registrationDisposal.value = r.registerTextModelContentProvider(a, u);
        }
        const l = Ta(o),
          c = D(7066, null, l);
        await n.openEditor({
          original: {
            resource: o.with({
              scheme: a
            })
          },
          modified: {
            resource: o
          },
          label: c,
          options: {
            pinned: !0
          }
        }).finally(() => {
          this.registrationDisposal.clear();
        });
      }
    }
    dispose() {
      this.registrationDisposal.clear();
    }
  };
yQs.ID = "workbench.files.action.compareWithClipboard", yQs.LABEL = xt(7105, "Compare Active File with Clipboard"), yQs.SCHEME_COUNTER = 0;
var LbI = yQs,
  qYc = class {
    constructor(t, e, n) {
      this.clipboardService = t, this.languageService = e, this.modelService = n;
    }
    async provideTextContent(t) {
      const e = await this.clipboardService.readText();
      return this.modelService.createModel(e, this.languageService.createByFilepathOrFirstLine(t), t);
    }
  };
qYc = Ae([F(0, Wf), F(1, Dh), F(2, ld)], qYc);
function ObI(t, e, n) {
  t.prompt(ii.Error, Gg(e, !1), [{
    label: D(7067, null),
    run: () => n()
  }]);
}
async function nNb(t, e) {
  const n = t.get(xR),
    i = t.get(Vr),
    r = t.get(fi),
    s = t.get(gT),
    o = t.get(mr),
    a = t.get(bb),
    l = t.get($r),
    c = t.get(Fh),
    u = t.get(sr),
    d = t.get(yd),
    h = !a.isViewVisible(PXt),
    p = await a.openView(PXt, !0);
  if (h && (await pd(500)), !p) {
    if (e) throw new Error("Open a folder or workspace first.");
    return u.executeCommand(MZt);
  }
  const f = n.getContext(!1),
    g = f.length > 0 ? f[0] : void 0;
  let _;
  if (g ? _ = g.isDirectory ? g : g.parent || n.roots[0] : _ = n.roots[0], _.isReadonly) throw new Error("Parent folder is readonly.");
  const b = new M4l(i, r, s, _, e);
  _.addChild(b);
  const y = async k => {
      try {
        const w = js(_.resource, k);
        k.endsWith("/") && (e = !0), await n.applyBulkEdit([new uB(void 0, w, {
          folder: e
        })], {
          undoLabel: D(7068, null, k),
          progressLabel: D(7069, null, k),
          confirmBeforeUndo: !0
        }), await vQs(k, n), e ? await n.select(w, !0) : await o.openEditor({
          resource: w,
          options: {
            pinned: !0
          }
        });
      } catch (w) {
        ObI(l, w, () => y(k));
      }
    },
    S = (await c.getEnvironment())?.os ?? Hf;
  await n.setEditable(b, {
    validationMessage: k => bQs(d, b, k, S),
    onFinish: async (k, w) => {
      _.removeChild(b), await n.setEditable(b, null), w && y(k);
    }
  });
}
us.registerCommand({
  id: OYc,
  handler: async t => {
    await nNb(t, !1);
  }
}), us.registerCommand({
  id: FYc,
  handler: async t => {
    await nNb(t, !0);
  }
});
var FbI = async t => {
    const e = t.get(xR),
      n = t.get($r),
      i = t.get(Fh),
      r = t.get(yd),
      s = t.get(fi),
      o = e.getContext(!1),
      a = o.length > 0 ? o[0] : void 0;
    if (!a) return;
    const l = (await i.getEnvironment())?.os ?? Hf;
    await e.setEditable(a, {
      validationMessage: c => bQs(r, a, c, l),
      onFinish: async (c, u) => {
        if (u) {
          const d = a.parent.resource,
            h = js(d, c);
          if (a.resource.toString() !== h.toString()) try {
            await e.applyBulkEdit([new uB(a.resource, h)], {
              confirmBeforeUndo: s.getValue().explorer.confirmUndo === "verbose",
              undoLabel: D(7070, null, a.name, c),
              progressLabel: D(7071, null, a.name, c)
            }), await vQs(c, e);
          } catch (p) {
            n.error(p);
          }
        }
        await e.setEditable(a, null);
      }
    });
  },
  BbI = async (t, e) => {
    const n = t.get(xR),
      i = t.get(Vr),
      r = t.get($r),
      s = t.get(Fh),
      o = t.get(yd),
      a = t.get(fi),
      l = t.get(bb),
      c = t.get(mr);
    await l.openView(PXt, !0);
    const u = n.getContext(!1),
      d = u.length > 0 ? u[0] : void 0;
    let h;
    if (d ? h = d.isDirectory ? d : d.parent || n.roots[0] : h = n.roots[0], h.isReadonly) {
      r.error(D(7072, null));
      return;
    }
    const f = js(h.resource, "Untitled");
    try {
      await i.writeFile(f, Ar.fromString(e)), await n.refresh(), await n.select(f, !0), await pd(150);
      const g = n.findClosest(f);
      if (g) {
        await c.openEditor({
          resource: f,
          options: {
            pinned: !0,
            preserveFocus: !0
          }
        });
        const _ = (await s.getEnvironment())?.os ?? Hf;
        await n.setEditable(g, {
          validationMessage: b => bQs(o, g, b, _),
          onFinish: async (b, y) => {
            if (y) {
              const S = g.parent.resource,
                k = js(S, b);
              if (g.resource.toString() !== k.toString()) try {
                await n.applyBulkEdit([new uB(g.resource, k)], {
                  confirmBeforeUndo: a.getValue().explorer.confirmUndo === "verbose",
                  undoLabel: D(7073, null, g.name, b),
                  progressLabel: D(7074, null, g.name, b)
                }), await vQs(b, n);
              } catch (w) {
                r.error(w);
              }
            }
            await n.setEditable(g, null);
          }
        });
      }
    } catch (g) {
      if (g.code === "EEXIST" || g.message?.includes("already exists")) {
        let _ = 1,
          b = f;
        for (;;) {
          const y = `Untitled ${_}`;
          b = js(h.resource, y);
          try {
            await i.writeFile(b, Ar.fromString(e)), await n.refresh(), await n.select(b, !0), await pd(150);
            const S = n.findClosest(b);
            if (S) {
              await c.openEditor({
                resource: b,
                options: {
                  pinned: !0,
                  preserveFocus: !0
                }
              });
              const k = (await s.getEnvironment())?.os ?? Hf;
              await n.setEditable(S, {
                validationMessage: w => bQs(o, S, w, k),
                onFinish: async (w, T) => {
                  if (T) {
                    const I = S.parent.resource,
                      A = js(I, w);
                    if (S.resource.toString() !== A.toString()) try {
                      await n.applyBulkEdit([new uB(S.resource, A)], {
                        confirmBeforeUndo: a.getValue().explorer.confirmUndo === "verbose",
                        undoLabel: D(7075, null, S.name, w),
                        progressLabel: D(7076, null, S.name, w)
                      }), await vQs(w, n);
                    } catch (P) {
                      r.error(P);
                    }
                  }
                  await n.setEditable(S, null);
                }
              });
            }
            break;
          } catch (S) {
            if (S.code === "EEXIST" || S.message?.includes("already exists")) {
              _++;
              continue;
            }
            throw S;
          }
        }
      } else r.error(Gg(g, !1));
    }
  };
us.registerCommand({
  id: "explorer.createFileFromPaste",
  handler: BbI
});
var UbI = async t => {
    const n = t.get(xR).getContext(!0).filter(i => !i.isRoot);
    n.length && (await BYc(t.get(xR), t.get(NX), t.get(ud), t.get(fi), t.get(gT), n, !0));
  },
  iNb = async t => {
    const n = t.get(xR).getContext(!0).filter(i => !i.isRoot);
    n.length && (await BYc(t.get(xR), t.get(NX), t.get(ud), t.get(fi), t.get(gT), n, !1));
  },
  ron = !1,
  jbI = async t => {
    const e = t.get(xR),
      n = e.getContext(!0);
    n.length > 0 && (await e.setToCopy(n, !1), ron = !1);
  },
  $bI = async t => {
    const e = t.get(xR),
      n = e.getContext(!0);
    n.length > 0 && (await e.setToCopy(n, !0), ron = !0);
  },
  HbI = async t => {
    const e = t.get(xR),
      n = t.get($r),
      i = t.get(_n),
      r = e.getContext(!0),
      s = r.length ? r : e.roots,
      o = i.createInstance(Yjn);
    try {
      await o.download(s);
    } catch (a) {
      throw n.error(a), a;
    }
  };
us.registerCommand({
  id: V3b,
  handler: HbI
});
var WbI = async t => {
  const e = t.get(xR),
    n = t.get($r),
    i = t.get(_n),
    r = e.getContext(!1),
    s = r.length ? r[0] : e.roots[0];
  try {
    const o = await Ql1();
    o && (await i.createInstance(Kjn).upload(s, o));
  } catch (o) {
    throw n.error(o), o;
  }
};
us.registerCommand({
  id: K3b,
  handler: WbI
});
var GbI = async (t, e) => {
  const n = t.get(Wf),
    i = t.get(xR),
    r = t.get(Vr),
    s = t.get($r),
    o = t.get(mr),
    a = t.get(fi),
    l = t.get(rh),
    c = t.get(ud),
    u = t.get(Ec),
    d = i.getContext(!1),
    p = e && e.length > 0 && a.getValue("explorer.confirmPasteNative"),
    f = await qbI(e, n, u);
  if (p && f.files.length >= 1) {
    const S = f.files.length > 1 ? D(7077, null, f.files.length) : D(7078, null, Yu(f.type === "paths" ? f.files[0].fsPath : f.files[0].name)),
      k = f.files.length > 1 ? oat(f.files.map(T => {
        if (st.isUri(T)) return T.fsPath;
        if (f.type === "paths") {
          const I = koe(T);
          if (I) return I;
        }
        return T.name;
      })) : void 0,
      w = await c.confirm({
        message: S,
        detail: k,
        checkbox: {
          label: D(7079, null)
        },
        primaryButton: D(7080, null)
      });
    if (!w.confirmed) return;
    w.checkboxChecked === !0 && (await a.updateValue("explorer.confirmPasteNative", !1));
  }
  const g = d.length ? d[0] : i.roots[0],
    _ = a.getValue().explorer.incrementalNaming;
  if (i.getEditable()) return;
  try {
    let S = [];
    if (f.type === "paths") {
      const k = xm(await Promise.all(f.files.map(async w => {
        if (g.resource.toString() !== w.toString() && t2(g.resource, w)) throw new Error(D(7081, null));
        const T = await r.stat(w);
        let I;
        l.extUri.isEqual(g.resource, w) ? I = g.parent : I = g.isDirectory ? g : g.parent;
        const A = await Z3b(i, r, c, I, {
          resource: w,
          isDirectory: T.isDirectory,
          allowOverwrite: ron || _ === "disabled"
        }, _);
        if (A) return {
          source: w,
          target: A
        };
      })));
      if (k.length >= 1) if (ron) {
        const w = k.map(I => new uB(I.source, I.target, {
            overwrite: _ === "disabled"
          })),
          T = {
            confirmBeforeUndo: a.getValue().explorer.confirmUndo === "verbose",
            progressLabel: k.length > 1 ? D(7082, null, k.length) : D(7083, null, _8(k[0].target)),
            undoLabel: k.length > 1 ? D(7084, null, k.length) : D(7085, null, _8(k[0].target))
          };
        await i.applyBulkEdit(w, T);
      } else {
        const w = k.map(T => new uB(T.source, T.target, {
          copy: !0,
          overwrite: _ === "disabled"
        }));
        await y(k.map(T => T.target), w);
      }
      S = k.map(w => w.target);
    } else {
      const k = xm(await Promise.all(f.files.map(async w => {
        const T = g.isDirectory ? g : g.parent,
          I = await Z3b(i, r, c, T, {
            resource: w.name,
            isDirectory: !1,
            allowOverwrite: ron || _ === "disabled"
          }, _);
        if (I) return {
          target: I,
          edit: new uB(void 0, I, {
            overwrite: _ === "disabled",
            contents: (async () => Ar.wrap(new Uint8Array(await w.arrayBuffer())))()
          })
        };
      })));
      await y(k.map(w => w.target), k.map(w => w.edit)), S = k.map(w => w.target);
    }
    if (S.length) {
      const k = S[0];
      if (await i.select(k), S.length === 1) {
        const w = i.findClosest(k);
        w && !w.isDirectory && (await o.openEditor({
          resource: w.resource,
          options: {
            pinned: !0,
            preserveFocus: !0
          }
        }));
      }
    }
  } catch (S) {
    X3b(s, new Error(D(7086, null, sg(S))));
  } finally {
    ron && (await i.setToCopy([], !1), ron = !1);
  }
  async function y(S, k) {
    const w = a.getValue().explorer.confirmUndo,
      T = {
        confirmBeforeUndo: w === "default" || w === "verbose",
        progressLabel: S.length > 1 ? D(7087, null, S.length) : D(7088, null, _8(S[0])),
        undoLabel: S.length > 1 ? D(7089, null, S.length) : D(7090, null, _8(S[0]))
      };
    await i.applyBulkEdit(k, T);
  }
};
async function qbI(t, e, n) {
  if (t && t.length > 0) {
    const i = Vea(t);
    return i.length ? {
      type: "paths",
      files: i
    } : {
      type: "data",
      files: [...t].filter(r => !koe(r))
    };
  } else return {
    type: "paths",
    files: _yr(await e.readResources(), i => i)
  };
}