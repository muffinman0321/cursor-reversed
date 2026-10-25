var Srn = class {
  constructor(e, t, n, i, r, s) {
    this.fileService = e, this.explorerService = t, this.progressService = n, this.logService = i, this.fileDialogService = r, this.storageService = s;
  }
  download(e) {
    const t = new So(),
      n = this.progressService.withProgress({
        location: 10,
        delay: 800,
        cancellable: Fl,
        title: k(7144, null)
      }, async i => this.doDownload(e, i, t), () => t.dispose(!0));
    return this.progressService.withProgress({
      location: kH,
      delay: 500
    }, () => n), n;
  }
  async doDownload(e, t, n) {
    for (const i of e) {
      if (n.token.isCancellationRequested) return;
      Fl ? await this.doDownloadBrowser(i.resource, t, n) : await this.doDownloadNative(i, t, n);
    }
  }
  async doDownloadBrowser(e, t, n) {
    const i = await this.fileService.resolve(e, {
      resolveMetadata: !0
    });
    if (n.token.isCancellationRequested) return;
    const r = 32 * zT.MB,
      s = i.isDirectory || i.size > r,
      o = ua();
    if (s && SZn.supported(o)) try {
      const a = await o.showDirectoryPicker(),
        c = {
          startTime: Date.now(),
          progressScheduler: new GFt(l => {
            t.report(l[l.length - 1]);
          }, 1e3),
          filesTotal: i.isDirectory ? 0 : 1,
          filesDownloaded: 0,
          totalBytesDownloaded: 0,
          fileBytesDownloaded: 0
        };
      if (i.isDirectory) {
        const l = await a.getDirectoryHandle(i.name, {
          create: !0
        });
        await this.downloadFolderBrowser(i, l, c, n.token);
      } else await this.downloadFileBrowser(a, i, c, n.token);
      c.progressScheduler.dispose();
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
        a = $d.uriToBrowserUri(i.resource);
      }
      n.token.isCancellationRequested || k7g(a, i.name);
    }
  }
  async downloadFileBufferedBrowser(e, t, n, i) {
    const r = await this.fileService.readFileStream(e, void 0, i);
    if (i.isCancellationRequested) {
      t.close();
      return;
    }
    return new Promise((s, o) => {
      const a = r.value,
        c = new We();
      c.add(en(() => t.close())), c.add(f6(i.onCancellationRequested)(() => {
        c.dispose(), o(Pfe());
      })), n9e(a, {
        onData: l => {
          t.write(l.buffer), this.reportProgress(r.name, r.size, l.byteLength, n);
        },
        onError: l => {
          c.dispose(), o(l);
        },
        onEnd: () => {
          c.dispose(), s();
        }
      }, i);
    });
  }
  async downloadFileUnbufferedBrowser(e, t, n, i) {
    const r = await this.fileService.readFile(e, void 0, i);
    i.isCancellationRequested || (t.write(r.value.buffer), this.reportProgress(r.name, r.size, r.value.byteLength, n)), t.close();
  }
  async downloadFileBrowser(e, t, n, i) {
    n.filesDownloaded++, n.fileBytesDownloaded = 0, this.reportProgress(t.name, 0, 0, n);
    const s = await (await e.getFileHandle(t.name, {
      create: !0
    })).createWritable();
    return t.size > zT.MB ? this.downloadFileBufferedBrowser(t.resource, s, n, i) : this.downloadFileUnbufferedBrowser(t.resource, s, n, i);
  }
  async downloadFolderBrowser(e, t, n, i) {
    if (e.children) {
      n.filesTotal += e.children.map(r => r.isFile).length;
      for (const r of e.children) {
        if (i.isCancellationRequested) return;
        if (r.isFile) await this.downloadFileBrowser(t, r, n, i);else {
          const s = await t.getDirectoryHandle(r.name, {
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
  reportProgress(e, t, n, i) {
    i.fileBytesDownloaded += n, i.totalBytesDownloaded += n;
    const r = i.totalBytesDownloaded / ((Date.now() - i.startTime) / 1e3);
    let s;
    t < zT.MB ? i.filesTotal === 1 ? s = e : s = k(7145, null, i.filesDownloaded, i.filesTotal, zT.formatSize(r)) : s = k(7146, null, e, zT.formatSize(i.fileBytesDownloaded), zT.formatSize(t), zT.formatSize(r)), i.progressScheduler.work({
      message: s
    });
  }
  async doDownloadNative(e, t, n) {
    t.report({
      message: e.name
    });
    let i;
    const r = this.storageService.get(Srn.LAST_USED_DOWNLOAD_PATH_STORAGE_KEY, -1);
    r ? i = Zr(Ae.file(r), e.name) : i = Zr(e.isDirectory ? await this.fileDialogService.defaultFolderPath(ft.file) : await this.fileDialogService.defaultFilePath(ft.file), e.name);
    const s = await this.fileDialogService.showSaveDialog({
      availableFileSystems: [ft.file],
      saveLabel: k(7147, null),
      title: k(7148, null),
      defaultUri: i
    });
    s ? (this.storageService.store(Srn.LAST_USED_DOWNLOAD_PATH_STORAGE_KEY, fl(s).fsPath, -1, 1), await this.explorerService.applyBulkEdit([new KM(e.resource, s, {
      overwrite: !0,
      copy: !0
    })], {
      undoLabel: k(7149, null, e.name),
      progressLabel: k(7150, null, e.name),
      progressLocation: 10
    })) : n.cancel();
  }
};
Srn.LAST_USED_DOWNLOAD_PATH_STORAGE_KEY = "workbench.explorer.downloadPath", Srn = re([C(0, Mi), C(1, tk), C(2, Om), C(3, Gn), C(4, Uf), C(5, _n)], Srn);
function VTa(e) {
  return {
    message: k(7151, null, e),
    detail: k(7152, null),
    primaryButton: k(7153, null),
    type: "warning"
  };
}
function nbk(e) {
  return e.length > 1 ? {
    message: k(7154, null, e.length),
    detail: ITe(e) + `
` + k(7155, null),
    primaryButton: k(7156, null),
    type: "warning"
  } : VTa(_o(e[0]));
}
Gx(), Mp(), Tu(), ni(), Id(), Hr(), Uu(), Fo(), pN();
var kZn = "explorer.newFile",
  hLm = De(7091, "New File..."),
  JIr = "explorer.newFolder",
  pLm = De(7092, "New Folder..."),
  ibk = k(7011, null),
  rbk = k(7012, null),
  sbk = k(7013, null),
  obk = k(7014, null),
  mLm = new Mt("fileCopied", !1),
  gLm = "explorer.download",
  abk = k(7015, null),
  fLm = "explorer.upload",
  cbk = k(7016, null),
  vLm = "explorer.confirmDelete",
  lbk = 5e6;
function _Lm(e, t) {
  t.message === "string" && (t = t.message), e.error(Rg(t, !1));
}
async function exr(e, t) {
  e && (e.indexOf("/") >= 0 || e.indexOf("\\") >= 0) && (await t.refresh());
}
async function qTa(e, t, n, i, r, s, o, a = !1, c = !1) {
  let l;
  o ? l = k(Ho ? 7017 : 7018, null) : l = k(7019, null);
  const u = uns(s, f => f.resource),
    h = new Set();
  for (const f of u) for (const v of t.getDirty(f.resource)) h.add(v);
  if (h.size) {
    let f;
    if (u.length > 1 ? f = k(7020, null) : u[0].isDirectory ? h.size === 1 ? f = k(7021, null, u[0].name) : f = k(7022, null, u[0].name, h.size) : f = k(7023, null, u[0].name), (await n.confirm({
      type: "warning",
      message: f,
      detail: k(7024, null),
      primaryButton: l
    })).confirmed) a = !0;else return;
  }
  if (!a) {
    const f = u.filter(v => r.isReadonly(v.resource));
    if (f.length) {
      let v;
      if (f.length > 1 ? v = k(7025, null) : f[0].isDirectory ? v = k(7026, null, u[0].name) : v = k(7027, null, u[0].name), !(await n.confirm({
        type: "warning",
        message: v,
        detail: k(7028, null),
        primaryButton: k(7029, null)
      })).confirmed) return;
    }
  }
  let p;
  const g = u.some(f => f.isDirectory) ? k(7030, null) : u.length > 1 ? k(7031, null) : k(7032, null);
  if (a || o && i.getValue(vLm) === !1) p = {
    confirmed: !0
  };else if (o) {
    let {
      message: f,
      detail: v
    } = ubk(u);
    v += v ? `
` : "", Ho ? v += u.length > 1 ? k(7033, null) : k(7034, null) : v += u.length > 1 ? k(7035, null) : k(7036, null), p = await n.confirm({
      message: f,
      detail: v,
      primaryButton: l,
      checkbox: {
        label: k(7037, null)
      }
    });
  } else {
    let {
      message: f,
      detail: v
    } = dbk(u);
    v += v ? `
` : "", v += g, p = await n.confirm({
      type: "warning",
      message: f,
      detail: v,
      primaryButton: l
    });
  }
  if (p.confirmed && p.checkboxChecked === !0 && (await i.updateValue(vLm, !1)), !!p.confirmed) try {
    const f = u.map(b => new KM(b.resource, void 0, {
        recursive: !0,
        folder: b.isDirectory,
        ignoreIfNotExists: c,
        skipTrashBin: !o,
        maxSize: lbk
      })),
      v = {
        undoLabel: u.length > 1 ? k(7038, null, u.length) : k(7039, null, u[0].name),
        progressLabel: u.length > 1 ? k(7040, null, u.length) : k(7041, null, u[0].name)
      };
    await e.applyBulkEdit(f, v);
  } catch (f) {
    let v, b, y;
    if (o ? (v = k(Ho ? 7042 : 7043, null), b = g, y = k(7044, null)) : (v = Rg(f, !1), y = k(7045, null)), (await n.confirm({
      type: "warning",
      message: v,
      detail: b,
      primaryButton: y
    })).confirmed) return o && (o = !1), a = !0, c = !0, qTa(e, t, n, i, r, s, o, a, c);
  }
}
function ubk(e) {
  return bLm(e) ? {
    message: k(7046, null, e.length),
    detail: ITe(e.map(t => t.resource))
  } : e.length > 1 ? e[0].isDirectory ? {
    message: k(7047, null, e.length),
    detail: ITe(e.map(t => t.resource))
  } : {
    message: k(7048, null, e.length),
    detail: ITe(e.map(t => t.resource))
  } : e[0].isDirectory && !e[0].isSymbolicLink ? {
    message: k(7049, null, e[0].name),
    detail: ""
  } : {
    message: k(7050, null, e[0].name),
    detail: ""
  };
}
function dbk(e) {
  return bLm(e) ? {
    message: k(7051, null, e.length),
    detail: ITe(e.map(t => t.resource))
  } : e.length > 1 ? e[0].isDirectory ? {
    message: k(7052, null, e.length),
    detail: ITe(e.map(t => t.resource))
  } : {
    message: k(7053, null, e.length),
    detail: ITe(e.map(t => t.resource))
  } : e[0].isDirectory ? {
    message: k(7054, null, e[0].name),
    detail: ""
  } : {
    message: k(7055, null, e[0].name),
    detail: ""
  };
}
function bLm(e) {
  const t = e.find(i => i.isDirectory),
    n = e.find(i => !i.isDirectory);
  return !!t && !!n;
}
async function zTa(e, t, n, i, r, s) {
  let o = typeof r.resource == "string" ? r.resource : _D(r.resource),
    a = Zr(i.resource, o);
  if (!(s === "disabled" && !(await pbk(t, n, a)))) {
    for (; !r.allowOverwrite && e.findClosest(a);) s !== "disabled" && (o = hbk(o, !!r.isDirectory, s)), a = Zr(i.resource, o);
    return a;
  }
}
function hbk(e, t, n) {
  if (n === "simple") {
    let h = e,
      p = "";
    t || (p = fD(e), h = du(e, p));
    const g = /^(.+ copy)( \d+)?$/;
    return g.test(h) ? h.replace(g, (f, v, b) => {
      const y = b ? parseInt(b) : 1;
      return y === 0 ? `${v}` : y < Sy.MAX_SAFE_SMALL_INTEGER ? `${v} ${y + 1}` : `${v}${b} copy`;
    }) + p : `${h} copy${p}`;
  }
  const i = "[\\.\\-_]",
    r = Sy.MAX_SAFE_SMALL_INTEGER,
    s = RegExp("(.*" + i + ")(\\d+)(\\..*)$");
  if (!t && e.match(s)) return e.replace(s, (h, p, g, f) => {
    const v = parseInt(g);
    return v < r ? p + String(v + 1).padStart(g.length, "0") + f : `${p}${g}.1${f}`;
  });
  const o = RegExp("(\\d+)(" + i + ".*)(\\..*)$");
  if (!t && e.match(o)) return e.replace(o, (h, p, g, f) => {
    const v = parseInt(p);
    return v < r ? String(v + 1).padStart(p.length, "0") + g + f : `${p}${g}.1${f}`;
  });
  const a = RegExp("(\\d+)(\\..*)$");
  if (!t && e.match(a)) return e.replace(a, (h, p, g) => {
    const f = parseInt(p);
    return f < r ? String(f + 1).padStart(p.length, "0") + g : `${p}.1${g}`;
  });
  const c = e.lastIndexOf(".");
  if (!t && c >= 0) return `${e.substr(0, c)}.1${e.substr(c)}`;
  const l = RegExp("(\\d+)$");
  if (!t && c === -1 && e.match(l)) return e.replace(l, (h, p) => {
    const g = parseInt(p);
    return g < r ? String(g + 1).padStart(p.length, "0") : `${p}.1`;
  });
  const u = RegExp("(.*)(\\d*)$");
  return !t && c === -1 && e.match(u) ? e.replace(u, (h, p, g) => {
    let f = parseInt(g);
    return isNaN(f) && (f = 0), f < r ? p + String(f + 1).padStart(g.length, "0") : `${p}${g}.1`;
  }) : t && e.match(/(\d+)$/) ? e.replace(/(\d+)$/, (h, ...p) => {
    const g = parseInt(p[0]);
    return g < r ? String(g + 1).padStart(p[0].length, "0") : `${p[0]}.1`;
  }) : t && e.match(/^(\d+)/) ? e.replace(/^(\d+)(.*)$/, (h, ...p) => {
    const g = parseInt(p[0]);
    return g < r ? String(g + 1).padStart(p[0].length, "0") + p[1] : `${p[0]}${p[1]}.1`;
  }) : `${e}.1`;
}
async function pbk(e, t, n) {
  if (!(await e.exists(n))) return !0;
  const {
    confirmed: r
  } = await t.confirm({
    type: _i.Warning,
    message: k(7056, null, du(n.path)),
    primaryButton: k(7057, null)
  });
  return r;
}
var KTa = class X8a extends vt {
  constructor() {
    super({
      id: X8a.ID,
      title: X8a.LABEL,
      f1: !0,
      category: Kn.File,
      precondition: Uv,
      metadata: {
        description: De(7094, "Opens a picker to select a file to diff with the active editor.")
      }
    });
  }
  async run(t) {
    const n = t.get(hn),
      i = t.get(wc),
      r = t.get(Vs),
      s = n.activeEditor,
      o = Cd.getOriginalUri(s);
    if (o && i.canHandleResource(o)) {
      const a = await r.quickAccess.pick("", {
        itemActivation: rG.SECOND
      });
      if (a?.length === 1) {
        const c = a[0].resource;
        Ae.isUri(c) && i.canHandleResource(c) && n.openEditor({
          original: {
            resource: o
          },
          modified: {
            resource: c
          },
          options: {
            pinned: !0
          }
        });
      }
    }
  }
};
KTa.ID = "workbench.files.action.compareFileWith", KTa.LABEL = De(7093, "Compare Active File With...");
var mbk = KTa,
  yLm = class eng extends vt {
    constructor() {
      super({
        id: eng.ID,
        title: De(7095, "Toggle Auto Save"),
        f1: !0,
        category: Kn.File,
        metadata: {
          description: De(7096, "Toggle the ability to save files automatically after typing")
        }
      });
    }
    run(t) {
      return t.get(Zw).toggleAutoSave();
    }
  };
yLm.ID = "workbench.action.toggleAutoSave";
var SLm = yLm,
  YTa = class extends dr {
    constructor(e, t, n, i, r) {
      super(e, t), this.commandService = n, this.notificationService = i, this.workingCopyService = r, this.lastDirtyState = this.workingCopyService.hasDirty, this.enabled = this.lastDirtyState, this.registerListeners();
    }
    registerListeners() {
      this._register(this.workingCopyService.onDidChangeDirty(e => this.updateEnablement(e)));
    }
    updateEnablement(e) {
      const t = e.isDirty() || this.workingCopyService.hasDirty;
      this.lastDirtyState !== t && (this.enabled = t, this.lastDirtyState = this.enabled);
    }
    async run(e) {
      try {
        await this.doRun(e);
      } catch (t) {
        _Lm(this.notificationService, t);
      }
    }
  };
YTa = re([C(2, Wn), C(3, pi), C(4, VM)], YTa);
var wZn = class extends YTa {
  get class() {
    return "explorer-action " + Ft.asClassName(Oe.saveAll);
  }
  doRun(e) {
    return this.commandService.executeCommand(Kkr, {}, e);
  }
};
wZn.ID = "workbench.files.action.saveAllInGroup", wZn.LABEL = k(7058, null);
var RMt = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(Oe.closeAll)), this.commandService = n;
  }
  run(e) {
    return this.commandService.executeCommand(jur, {}, e);
  }
};
RMt.ID = "workbench.files.action.closeGroup", RMt.LABEL = k(7059, null), RMt = re([C(2, Wn)], RMt);
var XTa = class Z8a extends vt {
  constructor() {
    super({
      id: Z8a.ID,
      title: Z8a.LABEL,
      f1: !0,
      category: Kn.File,
      metadata: {
        description: De(7098, "Moves focus to the file explorer view container.")
      }
    });
  }
  async run(t) {
    await t.get(UC).openPaneComposite(lj, 0, !0);
  }
};
XTa.ID = "workbench.files.action.focusFilesExplorer", XTa.LABEL = De(7097, "Focus on Files Explorer");
var gbk = XTa,
  ZTa = class Q8a extends vt {
    constructor() {
      super({
        id: Q8a.ID,
        title: Q8a.LABEL,
        f1: !0,
        category: Kn.File,
        metadata: {
          description: De(7100, "Reveals and selects the active file within the explorer view.")
        }
      });
    }
    async run(t) {
      const n = t.get(Wn),
        i = t.get(hn),
        r = Cd.getOriginalUri(i.activeEditor, {
          supportSideBySide: Qd.PRIMARY
        });
      r && n.executeCommand(Vkr, r);
    }
  };
ZTa.ID = "workbench.files.action.showActiveFileInExplorer", ZTa.LABEL = De(7099, "Reveal Active File in Explorer View");
var fbk = ZTa,
  QTa = class J8a extends vt {
    constructor() {
      super({
        id: J8a.ID,
        title: J8a.LABEL,
        f1: !0,
        category: Kn.File,
        precondition: HYt,
        metadata: {
          description: De(7102, "Opens the active file in a new window with no folders open.")
        }
      });
    }
    async run(t) {
      const n = t.get(hn),
        i = t.get(ec),
        r = t.get(Mc),
        s = t.get(Mi),
        o = Cd.getOriginalUri(n.activeEditor, {
          supportSideBySide: Qd.PRIMARY
        });
      o && (s.hasProvider(o) ? i.openWindow([{
        fileUri: o
      }], {
        forceNewWindow: !0
      }) : r.error(k(7060, null)));
    }
  };
QTa.ID = "workbench.action.files.showOpenedFileInNewWindow", QTa.LABEL = De(7101, "Open Active File in New Empty Workspace");
var vbk = QTa;
function txr(e, t, n, i) {
  if (n = bbk(n), !n || n.length === 0 || /^\s+$/.test(n)) return {
    content: k(7061, null),
    severity: _i.Error
  };
  if (n[0] === "/" || n[0] === "\\") return {
    content: k(7062, null),
    severity: _i.Error
  };
  const r = id(n.split(/[\\/]/)),
    s = t.parent;
  if (n !== t.name) {
    const o = s?.getChild(n);
    if (o && o !== t) return {
      content: k(7063, null, n),
      severity: _i.Error
    };
  }
  if (r.some(o => !e.hasValidBasename(t.resource, i, o))) {
    const o = n.replace(/\*/g, "\\*");
    return {
      content: k(7064, null, _bk(o)),
      severity: _i.Error
    };
  }
  return r.some(o => /^\s|\s$/.test(o)) ? {
    content: k(7065, null),
    severity: _i.Warning
  } : null;
}
function _bk(e) {
  return e?.length > 255 ? `${e.substr(0, 255)}...` : e;
}
function bbk(e) {
  return e && (e = Q5e(e, "	"), e = jre(e, "/"), e = jre(e, "\\"), e);
}
var JTa = class e7a extends vt {
  constructor() {
    super({
      id: e7a.ID,
      title: e7a.LABEL,
      f1: !0,
      category: Kn.File,
      metadata: {
        description: De(7104, "Opens a new diff editor with two untitled files.")
      }
    });
  }
  async run(t) {
    await t.get(hn).openEditor({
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
JTa.ID = "workbench.files.action.compareNewUntitledTextFiles", JTa.LABEL = De(7103, "Compare New Untitled Text Files");
var ybk = JTa,
  nxr = class ULr extends vt {
    constructor() {
      super({
        id: ULr.ID,
        title: ULr.LABEL,
        f1: !0,
        category: Kn.File,
        keybinding: {
          primary: Js(Pd, ve.KeyC),
          mac: {
            primary: Js(Th, ve.KeyC)
          },
          weight: 200
        },
        metadata: {
          description: De(7106, "Opens a new diff editor to compare the active file with the contents of the clipboard.")
        }
      }), this.registrationDisposal = new on();
    }
    async run(t) {
      const n = t.get(hn),
        i = t.get(wt),
        r = t.get(wc),
        s = t.get(Mi),
        o = Cd.getOriginalUri(n.activeEditor, {
          supportSideBySide: Qd.PRIMARY
        }),
        a = `clipboardCompare${ULr.SCHEME_COUNTER++}`;
      if (o && (s.hasProvider(o) || o.scheme === ft.untitled)) {
        if (!this.registrationDisposal.value) {
          const u = i.createInstance(eEa);
          this.registrationDisposal.value = r.registerTextModelContentProvider(a, u);
        }
        const c = _o(o),
          l = k(7066, null, c);
        await n.openEditor({
          original: {
            resource: o.with({
              scheme: a
            })
          },
          modified: {
            resource: o
          },
          label: l,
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
nxr.ID = "workbench.files.action.compareWithClipboard", nxr.LABEL = De(7105, "Compare Active File with Clipboard"), nxr.SCHEME_COUNTER = 0;
var Sbk = nxr,
  eEa = class {
    constructor(e, t, n) {
      this.clipboardService = e, this.languageService = t, this.modelService = n;
    }
    async provideTextContent(e) {
      const t = await this.clipboardService.readText();
      return this.modelService.createModel(t, this.languageService.createByFilepathOrFirstLine(e), e);
    }
  };
eEa = re([C(0, Fu), C(1, gc), C(2, yc)], eEa);
function kbk(e, t, n) {
  e.prompt(_i.Error, Rg(t, !1), [{
    label: k(7067, null),
    run: () => n()
  }]);
}
async function kLm(e, t) {
  const n = e.get(tk),
    i = e.get(Mi),
    r = e.get(qt),
    s = e.get(Zw),
    o = e.get(hn),
    a = e.get(Oc),
    c = e.get(pi),
    l = e.get(Jd),
    u = e.get(Wn),
    h = e.get(ql),
    p = !a.isViewVisible(kH),
    g = await a.openView(kH, !0);
  if (p && (await $l(500)), !g) {
    if (t) throw new Error("Open a folder or workspace first.");
    return u.executeCommand(wAt);
  }
  const f = n.getContext(!1),
    v = f.length > 0 ? f[0] : void 0;
  let b;
  if (v ? b = v.isDirectory ? v : v.parent || n.roots[0] : b = n.roots[0], b.isReadonly) throw new Error("Parent folder is readonly.");
  const y = new uSr(i, r, s, b, t);
  b.addChild(y);
  const w = async x => {
      try {
        const A = Zr(b.resource, x);
        x.endsWith("/") && (t = !0), await n.applyBulkEdit([new KM(void 0, A, {
          folder: t
        })], {
          undoLabel: k(7068, null, x),
          progressLabel: k(7069, null, x),
          confirmBeforeUndo: !0
        }), await exr(x, n), t ? await n.select(A, !0) : await o.openEditor({
          resource: A,
          options: {
            pinned: !0
          }
        });
      } catch (A) {
        kbk(c, A, () => w(x));
      }
    },
    E = (await l.getEnvironment())?.os ?? dp;
  await n.setEditable(y, {
    validationMessage: x => txr(h, y, x, E),
    onFinish: async (x, A) => {
      b.removeChild(y), await n.setEditable(y, null), A && w(x);
    }
  });
}
xi.registerCommand({
  id: kZn,
  handler: async e => {
    await kLm(e, !1);
  }
}), xi.registerCommand({
  id: JIr,
  handler: async e => {
    await kLm(e, !0);
  }
});
var wbk = async e => {
    const t = e.get(tk),
      n = e.get(pi),
      i = e.get(Jd),
      r = e.get(ql),
      s = e.get(qt),
      o = t.getContext(!1),
      a = o.length > 0 ? o[0] : void 0;
    if (!a) return;
    const c = (await i.getEnvironment())?.os ?? dp;
    await t.setEditable(a, {
      validationMessage: l => txr(r, a, l, c),
      onFinish: async (l, u) => {
        if (u) {
          const h = a.parent.resource,
            p = Zr(h, l);
          if (a.resource.toString() !== p.toString()) try {
            await t.applyBulkEdit([new KM(a.resource, p)], {
              confirmBeforeUndo: s.getValue().explorer.confirmUndo === "verbose",
              undoLabel: k(7070, null, a.name, l),
              progressLabel: k(7071, null, a.name, l)
            }), await exr(l, t);
          } catch (g) {
            n.error(g);
          }
        }
        await t.setEditable(a, null);
      }
    });
  },
  Cbk = async (e, t) => {
    const n = e.get(tk),
      i = e.get(Mi),
      r = e.get(pi),
      s = e.get(Jd),
      o = e.get(ql),
      a = e.get(qt),
      c = e.get(Oc),
      l = e.get(hn);
    await c.openView(kH, !0);
    const u = n.getContext(!1),
      h = u.length > 0 ? u[0] : void 0;
    let p;
    if (h ? p = h.isDirectory ? h : h.parent || n.roots[0] : p = n.roots[0], p.isReadonly) {
      r.error(k(7072, null));
      return;
    }
    const f = Zr(p.resource, "Untitled");
    try {
      await i.writeFile(f, Ai.fromString(t)), await n.refresh(), await n.select(f, !0), await $l(150);
      const v = n.findClosest(f);
      if (v) {
        await l.openEditor({
          resource: f,
          options: {
            pinned: !0,
            preserveFocus: !0
          }
        });
        const b = (await s.getEnvironment())?.os ?? dp;
        await n.setEditable(v, {
          validationMessage: y => txr(o, v, y, b),
          onFinish: async (y, w) => {
            if (w) {
              const E = v.parent.resource,
                x = Zr(E, y);
              if (v.resource.toString() !== x.toString()) try {
                await n.applyBulkEdit([new KM(v.resource, x)], {
                  confirmBeforeUndo: a.getValue().explorer.confirmUndo === "verbose",
                  undoLabel: k(7073, null, v.name, y),
                  progressLabel: k(7074, null, v.name, y)
                }), await exr(y, n);
              } catch (A) {
                r.error(A);
              }
            }
            await n.setEditable(v, null);
          }
        });
      }
    } catch (v) {
      if (v.code === "EEXIST" || v.message?.includes("already exists")) {
        let b = 1,
          y = f;
        for (;;) {
          const w = `Untitled ${b}`;
          y = Zr(p.resource, w);
          try {
            await i.writeFile(y, Ai.fromString(t)), await n.refresh(), await n.select(y, !0), await $l(150);
            const E = n.findClosest(y);
            if (E) {
              await l.openEditor({
                resource: y,
                options: {
                  pinned: !0,
                  preserveFocus: !0
                }
              });
              const x = (await s.getEnvironment())?.os ?? dp;
              await n.setEditable(E, {
                validationMessage: A => txr(o, E, A, x),
                onFinish: async (A, M) => {
                  if (M) {
                    const D = E.parent.resource,
                      L = Zr(D, A);
                    if (E.resource.toString() !== L.toString()) try {
                      await n.applyBulkEdit([new KM(E.resource, L)], {
                        confirmBeforeUndo: a.getValue().explorer.confirmUndo === "verbose",
                        undoLabel: k(7075, null, E.name, A),
                        progressLabel: k(7076, null, E.name, A)
                      }), await exr(A, n);
                    } catch (O) {
                      r.error(O);
                    }
                  }
                  await n.setEditable(E, null);
                }
              });
            }
            break;
          } catch (E) {
            if (E.code === "EEXIST" || E.message?.includes("already exists")) {
              b++;
              continue;
            }
            throw E;
          }
        }
      } else r.error(Rg(v, !1));
    }
  };
xi.registerCommand({
  id: "explorer.createFileFromPaste",
  handler: Cbk
});
var Tbk = async e => {
    const n = e.get(tk).getContext(!0).filter(i => !i.isRoot);
    n.length && (await qTa(e.get(tk), e.get(RH), e.get(Mc), e.get(qt), e.get(Zw), n, !0));
  },
  wLm = async e => {
    const n = e.get(tk).getContext(!0).filter(i => !i.isRoot);
    n.length && (await qTa(e.get(tk), e.get(RH), e.get(Mc), e.get(qt), e.get(Zw), n, !1));
  },
  MMt = !1,
  Ebk = async e => {
    const t = e.get(tk),
      n = t.getContext(!0);
    n.length > 0 && (await t.setToCopy(n, !1), MMt = !1);
  },
  Ibk = async e => {
    const t = e.get(tk),
      n = t.getContext(!0);
    n.length > 0 && (await t.setToCopy(n, !0), MMt = !0);
  },
  xbk = async e => {
    const t = e.get(tk),
      n = e.get(pi),
      i = e.get(wt),
      r = t.getContext(!0),
      s = r.length ? r : t.roots,
      o = i.createInstance(Srn);
    try {
      await o.download(s);
    } catch (a) {
      throw n.error(a), a;
    }
  };
xi.registerCommand({
  id: gLm,
  handler: xbk
});
var Abk = async e => {
  const t = e.get(tk),
    n = e.get(pi),
    i = e.get(wt),
    r = t.getContext(!1),
    s = r.length ? r[0] : t.roots[0];
  try {
    const o = await w7g();
    o && (await i.createInstance(AMt).upload(s, o));
  } catch (o) {
    throw n.error(o), o;
  }
};
xi.registerCommand({
  id: fLm,
  handler: Abk
});
var Rbk = async (e, t) => {
  const n = e.get(Fu),
    i = e.get(tk),
    r = e.get(Mi),
    s = e.get(pi),
    o = e.get(hn),
    a = e.get(qt),
    c = e.get(xa),
    l = e.get(Mc),
    u = e.get(ec),
    h = i.getContext(!1),
    g = t && t.length > 0 && a.getValue("explorer.confirmPasteNative"),
    f = await Mbk(t, n, u);
  if (g && f.files.length >= 1) {
    const E = f.files.length > 1 ? k(7077, null, f.files.length) : k(7078, null, du(f.type === "paths" ? f.files[0].fsPath : f.files[0].name)),
      x = f.files.length > 1 ? ITe(f.files.map(M => {
        if (Ae.isUri(M)) return M.fsPath;
        if (f.type === "paths") {
          const D = Nue(M);
          if (D) return D;
        }
        return M.name;
      })) : void 0,
      A = await l.confirm({
        message: E,
        detail: x,
        checkbox: {
          label: k(7079, null)
        },
        primaryButton: k(7080, null)
      });
    if (!A.confirmed) return;
    A.checkboxChecked === !0 && (await a.updateValue("explorer.confirmPasteNative", !1));
  }
  const v = h.length ? h[0] : i.roots[0],
    b = a.getValue().explorer.incrementalNaming;
  if (i.getEditable()) return;
  try {
    let E = [];
    if (f.type === "paths") {
      const x = id(await Promise.all(f.files.map(async A => {
        if (v.resource.toString() !== A.toString() && P3(v.resource, A)) throw new Error(k(7081, null));
        const M = await r.stat(A);
        let D;
        c.extUri.isEqual(v.resource, A) ? D = v.parent : D = v.isDirectory ? v : v.parent;
        const L = await zTa(i, r, l, D, {
          resource: A,
          isDirectory: M.isDirectory,
          allowOverwrite: MMt || b === "disabled"
        }, b);
        if (L) return {
          source: A,
          target: L
        };
      })));
      if (x.length >= 1) if (MMt) {
        const A = x.map(D => new KM(D.source, D.target, {
            overwrite: b === "disabled"
          })),
          M = {
            confirmBeforeUndo: a.getValue().explorer.confirmUndo === "verbose",
            progressLabel: x.length > 1 ? k(7082, null, x.length) : k(7083, null, _D(x[0].target)),
            undoLabel: x.length > 1 ? k(7084, null, x.length) : k(7085, null, _D(x[0].target))
          };
        await i.applyBulkEdit(A, M);
      } else {
        const A = x.map(M => new KM(M.source, M.target, {
          copy: !0,
          overwrite: b === "disabled"
        }));
        await w(x.map(M => M.target), A);
      }
      E = x.map(A => A.target);
    } else {
      const x = id(await Promise.all(f.files.map(async A => {
        const M = v.isDirectory ? v : v.parent,
          D = await zTa(i, r, l, M, {
            resource: A.name,
            isDirectory: !1,
            allowOverwrite: MMt || b === "disabled"
          }, b);
        if (D) return {
          target: D,
          edit: new KM(void 0, D, {
            overwrite: b === "disabled",
            contents: (async () => Ai.wrap(new Uint8Array(await A.arrayBuffer())))()
          })
        };
      })));
      await w(x.map(A => A.target), x.map(A => A.edit)), E = x.map(A => A.target);
    }
    if (E.length) {
      const x = E[0];
      if (await i.select(x), E.length === 1) {
        const A = i.findClosest(x);
        A && !A.isDirectory && (await o.openEditor({
          resource: A.resource,
          options: {
            pinned: !0,
            preserveFocus: !0
          }
        }));
      }
    }
  } catch (E) {
    _Lm(s, new Error(k(7086, null, Wm(E))));
  } finally {
    MMt && (await i.setToCopy([], !1), MMt = !1);
  }
  async function w(E, x) {
    const A = a.getValue().explorer.confirmUndo,
      M = {
        confirmBeforeUndo: A === "default" || A === "verbose",
        progressLabel: E.length > 1 ? k(7087, null, E.length) : k(7088, null, _D(E[0])),
        undoLabel: E.length > 1 ? k(7089, null, E.length) : k(7090, null, _D(E[0]))
      };
    await i.applyBulkEdit(x, M);
  }
};
async function Mbk(e, t, n) {
  if (e && e.length > 0) {
    const i = Tnl(e);
    return i.length ? {
      type: "paths",
      files: i
    } : {
      type: "data",
      files: [...e].filter(r => !Nue(r))
    };
  } else return {
    type: "paths",
    files: uns(await t.readResources(), i => i)
  };
}
var Dbk = async e => {
    const t = e.get(hn),
      i = e.get(tk).getContext(!0);
    await t.openEditors(i.filter(r => !r.isDirectory).map(r => ({
      resource: r.resource,
      options: {
        preserveFocus: !0
      }
    })));
  },
  ixr = class extends vt {
    constructor(e, t, n) {
      super({
        id: e,
        title: t,
        f1: !0,
        category: Kn.File,
        precondition: OBo
      }), this.newReadonlyState = n;
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Zw),
        i = Cd.getOriginalUri(t.activeEditor, {
          supportSideBySide: Qd.PRIMARY
        });
      i && (await n.updateReadonly(i, this.newReadonlyState));
    }
  },
  tEa = class t7a extends ixr {
    constructor() {
      super(t7a.ID, t7a.LABEL, !0);
    }
  };
tEa.ID = "workbench.action.files.setActiveEditorReadonlyInSession", tEa.LABEL = De(7107, "Set Active Editor Read-only in Session");
var Pbk = tEa,
  nEa = class n7a extends ixr {
    constructor() {
      super(n7a.ID, n7a.LABEL, !1);
    }
  };
nEa.ID = "workbench.action.files.setActiveEditorWriteableInSession", nEa.LABEL = De(7108, "Set Active Editor Writeable in Session");
var Lbk = nEa,
  iEa = class i7a extends ixr {
    constructor() {
      super(i7a.ID, i7a.LABEL, "toggle");
    }
  };
iEa.ID = "workbench.action.files.toggleActiveEditorReadonlyInSession", iEa.LABEL = De(7109, "Toggle Active Editor Read-only in Session");
var Nbk = iEa,
  rEa = class r7a extends ixr {
    constructor() {
      super(r7a.ID, r7a.LABEL, "reset");
    }
  };
rEa.ID = "workbench.action.files.resetActiveEditorReadonlyInSession", rEa.LABEL = De(7110, "Reset Active Editor Read-only in Session");
var Obk = rEa;
Jt(), ep(), I(), Ct(), ut(), di(), oc(), we(), I(), Jt(), ZD(), m6e(), bp(), tr(), Wi(), ep(), di(), we(), Hr(), GU(), ka(), us(), Sn(), UA(), Ui(), sG(), ut(), r$(), bu(), ga(), Fnt(), pN(), nt(), BY(), hi(), gXe(), qn(), jc(), l2e(), $i(), Ky(), Ct(), xu(), Ir(), ul(), GS(), I(), ZD(), Ls();