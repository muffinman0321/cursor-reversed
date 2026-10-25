function IQk({
  commandService: e,
  isTestingUpdateButton: t,
  lifecycleService: n,
  showUpToDate: i,
  updateState: r,
  updateStateChanges: s
}) {
  const [o, a] = sHm(!1),
    c = Oxe(() => {
      a(!1);
    }, []),
    l = vQk(r, {
      isInstalling: o,
      isTestingUpdateButton: t,
      showUpToDate: i
    });
  Kmp(s, v => {
    v.type !== "ready" && v.type !== "updating" && a(!1);
  }), Qei(() => {
    if (!o) return;
    const v = n.onShutdownVeto(() => {
        c();
      }),
      b = n.onBeforeShutdownError(() => {
        c();
      });
    return () => {
      v.dispose(), b.dispose();
    };
  }, [o, n, c]);
  const u = Oxe(() => {
      e.executeCommand("update.checkForUpdate").catch(Vr);
    }, [e]),
    h = Oxe(() => {
      e.executeCommand("update.downloadUpdate").catch(Vr);
    }, [e]),
    p = Oxe(() => {
      e.executeCommand("update.installUpdate").catch(Vr);
    }, [e]),
    g = Oxe(() => {
      o || l.type !== "ready" || (a(!0), new Promise(v => {
        setTimeout(v, uQk);
      }).then(() => e.executeCommand("update.restartToUpdate", "about_dialog")).catch(v => {
        c(), Vr(v);
      }));
    }, [e, l.type, o, c]),
    f = l.action === void 0 ? void 0 : {
      check: u,
      download: h,
      apply: p,
      restart: g
    }[l.action];
  return xlt(Sr, {
    "aria-label": l.label,
    "data-component": "glass-about-dialog-update-button",
    "data-no-update-result": l.noUpdateResult || void 0,
    "data-update-state": l.type,
    disabled: l.disabled,
    onClick: f,
    size: "lg",
    variant: "secondary",
    children: [l.showProgress ? Q4(xx, {
      "aria-hidden": !0,
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }) : null, l.label]
  });
}
function uHm({
  clipboardService: e,
  copyAriaLabel: t,
  copyValue: n,
  title: i,
  children: r
}) {
  const [s, o] = sHm(!1),
    [a, c] = vAt(kQk),
    l = k(3284, null),
    u = s || a,
    h = Oxe(() => {
      e.writeText(n), c();
    }, [e, n, c]);
  return xlt("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-11twubx glass-l56j7k glass-h8yej3",
    onMouseEnter: () => o(!0),
    onMouseLeave: () => o(!1),
    children: [Q4("div", {
      "aria-hidden": !0,
      className: "glass-2lah0s glass-1a6rlst glass-16bvwqk"
    }), Q4("div", {
      className: "glass-euugli glass-1hx0egp",
      title: i,
      children: r
    }), Q4(rp, {
      "aria-label": a ? l : t,
      icon: a ? "check" : "copy",
      onClick: h,
      rootStyle: [dHm.copyButton, u && dHm.copyButtonVisible],
      size: "sm",
      tone: "tertiary",
      variant: "ghost"
    })]
  });
}
function xQk({
  clipboardService: e,
  info: t
}) {
  const n = k(3285, null, t.version);
  return Q4("div", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli glass-87ps6o glass-eaf4i8 glass-h8yej3",
    "data-component": "glass-about-dialog-body",
    children: xlt("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-1oot3zn glass-l56j7k glass-1ghz6dp glass-euugli glass-1717udv glass-2b8uid glass-h8yej3",
      children: [t.appIconSrc ? Q4("div", {
        className: "glass-gm0z5w glass-1pkpdue glass-2lah0s glass-1peatla glass-1ghz6dp glass-1717udv glass-1fu8urw",
        children: Q4("div", {
          className: "glass-1pkpdue glass-5yr21d glass-b3r6kr glass-h8yej3",
          children: Q4("img", {
            alt: "",
            "aria-hidden": !0,
            draggable: !1,
            src: t.appIconSrc,
            className: "glass-1lliihq glass-5yr21d glass-l1xv1r glass-h8yej3",
            style: {
              transform: `scale(${CQk})`
            }
          })
        })
      }) : null, xlt("div", {
        className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli glass-2b8uid glass-h8yej3",
        children: [Q4($s, {
          as: "h2",
          color: "primary",
          size: "3xl",
          weight: "bold",
          children: t.productName
        }), Q4(uHm, {
          clipboardService: e,
          copyAriaLabel: k(3286, null),
          copyValue: t.version,
          title: t.version,
          children: Q4($s, {
            as: "p",
            color: "secondary",
            size: "lg",
            children: n
          })
        }), t.date ? Q4(uHm, {
          clipboardService: e,
          copyAriaLabel: k(3287, null),
          copyValue: t.date,
          title: t.date,
          children: Q4($s, {
            as: "p",
            color: "tertiary",
            size: "sm",
            children: aMk(t.date)
          })
        }) : null]
      })]
    })
  });
}
function AQk({
  auxiliaryWindow: e,
  clipboardService: t,
  commandService: n,
  info: i,
  lifecycleService: r,
  nativeHostService: s,
  onClose: o,
  onReadyToShow: a,
  uiOverlayService: c,
  updateService: l
}) {
  const u = AMr(null),
    h = AMr(!1),
    p = AMr(0),
    g = EQk(e.window),
    f = Oxe(() => l.state, [l]),
    v = zx(l.onStateChange, f),
    [b, y, w] = vAt(dQk),
    E = AMr(v);
  Kmp(l.onStateChange, D => {
    const L = E.current;
    E.current = D, gQk({
      previous: L,
      next: D
    }) ? y() : fQk({
      previous: L,
      next: D
    }) || w();
  }), Qei(() => {
    const D = sMk();
    return () => D.dispose();
  }, []);
  const x = Mae(c.isTestingUpdateButton),
    A = Oxe(() => {
      t.writeText(i.copyText), o();
    }, [t, i.copyText, o]),
    M = Oxe(D => {
      const L = aHm(D);
      L <= 0 || L === p.current || (p.current = L, s.fitAboutWindow({
        width: e3a,
        height: L
      }).then(O => {
        O || (p.current = 0);
      }, O => {
        p.current = 0, Vr(O);
      }));
    }, [s]);
  return Qei(() => {
    const D = e.window,
      L = O => {
        if (O.key === "Escape") {
          O.preventDefault(), o();
          return;
        }
        if (O.key === "Enter" && !O.metaKey && !O.ctrlKey && !O.altKey) {
          if (cu(O.target) && O.target.closest("button")) return;
          O.preventDefault(), A();
        }
      };
    return D.addEventListener("keydown", L), () => D.removeEventListener("keydown", L);
  }, [e.window, A, o]), cQk(() => {
    const D = u.current,
      L = e.window;
    if (!D || L.closed || h.current) return;
    let O = !1;
    return (async () => {
      const F = aHm(D),
        H = await s.revealAboutWindow(F > 0 ? {
          width: e3a,
          height: F
        } : void 0);
      if (!(O || L.closed || h.current)) {
        if (!H) {
          o();
          return;
        }
        p.current = F, h.current = !0, cHm(s, L, D), a(), M(D);
      }
    })(), () => {
      O = !0;
    };
  }, [e.window, M, s, o, a]), Qei(() => {
    const D = u.current,
      L = e.window;
    if (!D || L.closed) return;
    const O = new L.ResizeObserver(() => {
      L.closed || !h.current || M(D);
    });
    return O.observe(D), () => O.disconnect();
  }, [e.window, M]), Qei(() => {
    const D = u.current,
      L = e.window;
    if (!D || L.closed) return;
    const O = new L.MutationObserver(() => {
      L.closed || !h.current || cHm(s, L, D);
    });
    for (const F of [L.document.body, e.container]) O.observe(F, {
      attributes: !0,
      attributeFilter: ["class"]
    });
    return () => O.disconnect();
  }, [e.container, e.window, s]), xlt("div", {
    ref: u,
    className: "glass-1ys0zz1 glass-19ig3qt glass-9f619 glass-1wd3ewq glass-78zum5 glass-1acoasx glass-dt5ytf glass-t7dq6l glass-b3r6kr",
    "data-component": "glass-about-dialog-window",
    "data-os-vibrancy": g || void 0,
    children: [Q4("div", {
      className: "glass-10l6tqk glass-3m8u43 glass-u96u03 glass-1n327nk glass-47corl",
      "data-component": "about-dialog-drag-region",
      style: TQk
    }), Q4("div", {
      "aria-hidden": !0,
      className: "glass-2lah0s",
      style: {
        height: oHm
      }
    }), xlt("div", {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-z3yncf glass-14x1fni glass-1rkehhm glass-13ly8rp",
      children: [Q4(xQk, {
        clipboardService: t,
        info: i
      }), xlt("div", {
        className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-2lah0s glass-1qqbgdy glass-l56j7k glass-euugli glass-h8yej3",
        children: [xlt("div", {
          className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-ehausa glass-l56j7k",
          children: [Q4(IQk, {
            commandService: n,
            isTestingUpdateButton: x,
            lifecycleService: r,
            showUpToDate: b,
            updateState: v,
            updateStateChanges: l.onStateChange
          }), Q4(Sr, {
            kbs: "\u23CE",
            onClick: A,
            size: "lg",
            variant: "primary",
            children: k(3288, null)
          })]
        }), Q4($s, {
          as: "div",
          color: "tertiary",
          size: "xs",
          className: "glass-1ghz6dp glass-euugli glass-1717udv glass-2b8uid",
          children: i.copyright
        })]
      })]
    })]
  });
}
async function RQk(e, t) {
  const {
    auxiliaryWindowService: n,
    clipboardService: i,
    updateService: r,
    commandService: s,
    lifecycleService: o,
    uiOverlayService: a,
    logService: c,
    nativeHostService: l
  } = t;
  if (await l.revealAboutWindow()) return;
  const u = Xje;
  if (u) {
    if (await l.revealAboutWindow()) return;
    lHm(u);
  }
  if (Jei) {
    const g = await Jei;
    if (g) {
      if (await l.revealAboutWindow()) return;
      lHm(g);
    }
  }
  Jei = (async () => {
    if (await l.revealAboutWindow()) return;
    const g = await n.open({
      mode: eAt.Normal,
      bounds: SQk,
      disableFullscreen: !0,
      glassVibrancy: !0,
      supplemental: !0
    });
    return Xje = g, g;
  })();
  let h;
  try {
    h = await Jei;
  } catch (g) {
    throw Xje = void 0, g;
  } finally {
    Jei = void 0;
  }
  if (!h) return;
  h.window.document.title = "", h.window.document.documentElement.style.background = "transparent", h.window.document.documentElement.style.overflow = "hidden", h.window.document.body.style.background = "transparent", h.window.document.body.style.overflow = "hidden", cu(h.contentContainer) && (h.contentContainer.style.background = "transparent", h.contentContainer.style.overflow = "hidden");
  const p = new We();
  return p.add(h), lMk(h, p), uMk(h), p.add(h.onUnload(() => {
    Xje === h && (Xje = void 0), p.dispose();
  })), p.add(o.onWillShutdown(() => {
    h.window.closed || h.window.close();
  })), new Promise(g => {
    let f = !1;
    const v = () => {
      f || (f = !0, g());
    };
    p.add({
      dispose: v
    });
    const b = () => {
      Xje === h && (Xje = void 0), h.window.closed || h.window.close(), v();
    };
    yQk({
      auxiliaryWindow: h,
      disposables: p,
      fillWindow: !1,
      render: y => Q4(i8, {
        root: y ?? h.contentContainer,
        children: Q4(AQk, {
          auxiliaryWindow: h,
          clipboardService: i,
          commandService: s,
          info: e,
          lifecycleService: o,
          nativeHostService: l,
          onClose: b,
          onReadyToShow: v,
          uiOverlayService: a,
          updateService: r
        })
      }),
      onError: y => {
        c.error("[AboutDialog] Failed to mount", y), b();
      }
    });
  });
}
var dHm = {
  copyButton: {
    kmuXW: "glass-2lah0s",
    kSiTet: "glass-g01cxk glass-25t5g8",
    $$css: !0
  },
  copyButtonVisible: {
    kSiTet: "glass-1hc1fzr",
    $$css: !0
  }
};
Nd(), vR();
var t3a = class extends nfo {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.logService = e, this.nativeHostService = t, this.productService = n, this.clipboardService = i, this.updateService = r, this.commandService = s, this.uiOverlayService = o, this.configurationService = a, this.auxiliaryWindowService = c, this.lifecycleService = l, this.aboutSurfaceInfo = u;
  }
  async prompt(e) {
    this.logService.trace("DialogService#prompt", e.message);
    const t = this.getPromptButtons(e),
      {
        response: n,
        checkboxChecked: i
      } = await this.nativeHostService.showMessageBox({
        type: this.getDialogType(e.type),
        title: e.title,
        message: e.message,
        detail: e.detail,
        buttons: t,
        cancelId: e.cancelButton ? t.length - 1 : -1,
        checkboxLabel: e.checkbox?.label,
        checkboxChecked: e.checkbox?.checked,
        targetWindowId: ua().vscodeWindowId,
        showOverHiddenWindowInWindow: e.showOverHiddenWindowInWindow
      });
    return this.getPromptResult(e, n, i);
  }
  async confirm(e) {
    this.logService.trace("DialogService#confirm", e.message);
    const t = this.getConfirmationButtons(e),
      {
        response: n,
        checkboxChecked: i
      } = await this.nativeHostService.showMessageBox({
        type: this.getDialogType(e.type) ?? "question",
        title: e.title,
        message: e.message,
        detail: e.detail,
        buttons: t,
        cancelId: t.length - 1,
        checkboxLabel: e.checkbox?.label,
        checkboxChecked: e.checkbox?.checked,
        targetWindowId: ua().vscodeWindowId,
        showOverHiddenWindowInWindow: e.showOverHiddenWindowInWindow
      });
    return {
      confirmed: n === 0,
      checkboxChecked: i
    };
  }
  input() {
    throw new Error("Unsupported");
  }
  getBuildType() {
    const e = this.productService.commit;
    if (!e) return "Dev/Debug";
    switch (e.charAt(e.length - 1)) {
      case "0":
        return "Stable";
      case "9":
        return "Nightly";
      default:
        return "Dev/Debug";
    }
  }
  getReleaseTrackLabel() {
    return R4b(X_r(this.configurationService));
  }
  withLocalModeDetail(e) {
    return Dc.localMode ? `${e}
${k(12029, null)}` : e;
  }
  async showNativeAboutMessageBox(e, t) {
    const {
      response: n
    } = await this.nativeHostService.showMessageBox({
      type: "info",
      message: e.productName,
      detail: `
${t}`,
      buttons: [k(12030, null), k(12031, null)],
      targetWindowId: ua().vscodeWindowId
    });
    n === 0 && (await this.clipboardService.writeText(e.copyText));
  }
  async about() {
    let e = this.productService.version;
    this.productService.target ? e = `${e} (${this.productService.target} setup)` : this.productService.darwinUniversalAssetId && (e = `${e} (Universal)`);
    const t = await this.nativeHostService.getOSProperties(),
      n = this.productService.commit ?? this.productService.devCommit ?? "Unknown",
      i = c => {
        const l = this.aboutSurfaceInfo.layoutLabel,
          u = this.productService.date ? `${this.productService.date}${c ? " (" + E5(new Date(this.productService.date), !0) + ")" : ""}` : "Unknown";
        return this.productService.applicationName === "cursor-alpha" ? this.withLocalModeDetail(k(12032, null, e, this.productService.vscodeVersion, n, u, l, this.getBuildType(), X2.versions.electron, X2.versions.chrome, X2.versions.node, X2.versions.v8, rHm, `${t.type} ${t.arch} ${t.release}${qvn ? " snap" : ""}`)) : this.withLocalModeDetail(k(12033, null, e, this.productService.vscodeVersion, n, u, l, this.getBuildType(), this.getReleaseTrackLabel(), X2.versions.electron, X2.versions.chrome, X2.versions.node, X2.versions.v8, rHm, `${t.type} ${t.arch} ${t.release}${qvn ? " snap" : ""}`));
      },
      r = k(12034, null),
      s = await this.nativeHostService.getApplicationIcon(),
      o = s ? `data:image/png;base64,${vx(s)}` : void 0,
      a = {
        productName: this.productService.nameLong,
        version: e,
        copyright: r,
        date: this.productService.date,
        copyText: i(!1),
        appIconSrc: o
      };
    try {
      await RQk(a, {
        auxiliaryWindowService: this.auxiliaryWindowService,
        clipboardService: this.clipboardService,
        updateService: this.updateService,
        commandService: this.commandService,
        lifecycleService: this.lifecycleService,
        uiOverlayService: this.uiOverlayService,
        logService: this.logService,
        nativeHostService: this.nativeHostService
      });
    } catch (c) {
      return this.logService.error("[About] Failed to open supplemental About window", c), this.showNativeAboutMessageBox(a, i(!0));
    }
  }
};
t3a = re([C(0, Gn), C(1, yd), C(2, Ko), C(3, Fu), C(4, GM), C(5, Wn), C(6, m1), C(7, qt), C(8, den), C(9, Ed), C(10, xMr)], t3a), we(), nt(), zC(), lo(), l4(), Nd(), vR();
var eti = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(), this.configurationService = e, this.dialogService = t, this.browserImpl = new zf(() => new Zei(n, i, r, s, o, a, p, g)), this.nativeImpl = new zf(() => new t3a(n, h, o, a, c, l, u, this.configurationService, f, v, g)), this.model = this.dialogService.model, this._register(this.model.onWillShowDialog(() => {
      this.currentDialog || this.processDialogs();
    })), this.processDialogs();
  }
  async processDialogs() {
    for (; this.model.dialogs.length;) {
      this.currentDialog = this.model.dialogs[0];
      let e;
      try {
        if (this.currentDialog.args.confirmArgs) {
          const t = this.currentDialog.args.confirmArgs;
          e = this.useCustomDialog || t?.confirmation.custom ? await this.browserImpl.value.confirm(t.confirmation) : await this.nativeImpl.value.confirm(t.confirmation);
        } else if (this.currentDialog.args.inputArgs) {
          const t = this.currentDialog.args.inputArgs;
          e = await this.browserImpl.value.input(t.input);
        } else if (this.currentDialog.args.promptArgs) {
          const t = this.currentDialog.args.promptArgs;
          e = this.useCustomDialog || t?.prompt.custom ? await this.browserImpl.value.prompt(t.prompt) : await this.nativeImpl.value.prompt(t.prompt);
        } else await this.nativeImpl.value.about();
      } catch (t) {
        e = t;
      }
      this.currentDialog.close(e), this.currentDialog = void 0;
    }
  }
  get useCustomDialog() {
    return this.configurationService.getValue("window.dialogStyle") === "custom";
  }
};
eti.ID = "workbench.contrib.dialogHandler", eti = re([C(0, qt), C(1, Mc), C(2, Gn), C(3, kC), C(4, Yr), C(5, wt), C(6, Ko), C(7, Fu), C(8, GM), C(9, Wn), C(10, m1), C(11, yd), C(12, zs), C(13, xMr), C(14, den), C(15, Ed)], eti), ls(eti.ID, eti, ds.BlockStartup, {
  disableInGlass: !0
}), I(), ut(), I(), ut(), Dg(), Nc(), Nd(), Wi(), we(), ga(), jr(), OEt(), v4o(), I(), ut(), GS(), Ct(), Qt(), we(), nt(), lc(), Wi(), gn(), ii(), I(), gn(), Lr(), Xn(), bp(), we(), l2(), ut(), tr(), ii();
var n3a = class extends Ee {
  constructor(e, t) {
    super(), this.logService = e, this.progressService = t, this.saveParticipants = new hA();
  }
  addSaveParticipant(e) {
    const t = this.saveParticipants.push(e);
    return en(() => t());
  }
  async participate(e, t, n, i) {
    const r = new So(i);
    try {
      e.textEditorModel?.pushStackElement(), n.report({
        message: k(13038, null)
      });
      let s = !1;
      if (await this.progressService.withProgress({
        priority: Cy.URGENT,
        location: 15,
        cancellable: k(13039, null),
        delay: e.isDirty() ? 5e3 : 3e3
      }, async o => {
        const a = Array.from(this.saveParticipants).sort((c, l) => {
          const u = c.ordinal ?? 0,
            h = l.ordinal ?? 0;
          return u - h;
        });
        for (const c of a) {
          if (r.token.isCancellationRequested || !e.textEditorModel) break;
          try {
            const l = c.participate(e, t, o, r.token);
            await Pk(l, r.token);
          } catch (l) {
            Ia(l) ? r.token.isCancellationRequested || (r.cancel(), s = !0) : this.logService.error(l);
          }
        }
      }, () => {
        r.cancel();
      }), e.textEditorModel?.pushStackElement(), s) throw new Ml();
    } finally {
      r.dispose();
    }
  }
  dispose() {
    this.saveParticipants.clear(), super.dispose();
  }
};
n3a = re([C(0, Gn), C(1, Om)], n3a), tr(), Ui(), Av(), jT(), ul(), Gl();
var i3a = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.instantiationService = e, this.fileService = t, this.notificationService = n, this.workingCopyFileService = i, this.uriIdentityService = r, this.modelService = s, this._onDidCreate = this._register(new be({
      leakWarningThreshold: 500
    })), this.onDidCreate = this._onDidCreate.event, this._onDidResolve = this._register(new be()), this.onDidResolve = this._onDidResolve.event, this._onDidRemove = this._register(new be()), this.onDidRemove = this._onDidRemove.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeReadonly = this._register(new be()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this._onDidChangeOrphaned = this._register(new be()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidSaveError = this._register(new be()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new be()), this.onDidRevert = this._onDidRevert.event, this._onDidChangeEncoding = this._register(new be()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this.mapResourceToModel = new $c(), this.mapResourceToModelListeners = new $c(), this.mapResourceToDisposeListener = new $c(), this.mapResourceToPendingModelResolvers = new $c(), this.modelResolveQueue = this._register(new n_n()), this.saveErrorHandler = (() => {
      const o = this.notificationService;
      return {
        onSaveError(a, c) {
          o.error(k(13037, null, c.name, Rg(a, !1)));
        }
      };
    })(), this.mapCorrelationIdToModelsToRestore = new Map(), this.saveParticipants = this._register(this.instantiationService.createInstance(n3a)), this.registerListeners();
  }
  get models() {
    return [...this.mapResourceToModel.values()];
  }
  registerListeners() {
    this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(e => this.onDidChangeFileSystemProviderCapabilities(e))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(e => this.onDidChangeFileSystemProviderRegistrations(e))), this._register(this.workingCopyFileService.onWillRunWorkingCopyFileOperation(e => this.onWillRunWorkingCopyFileOperation(e))), this._register(this.workingCopyFileService.onDidFailWorkingCopyFileOperation(e => this.onDidFailWorkingCopyFileOperation(e))), this._register(this.workingCopyFileService.onDidRunWorkingCopyFileOperation(e => this.onDidRunWorkingCopyFileOperation(e)));
  }
  onDidFilesChange(e) {
    for (const t of this.models) t.isDirty() || e.contains(t.resource, 0, 1) && this.queueModelReload(t);
  }
  onDidChangeFileSystemProviderCapabilities(e) {
    this.queueModelReloads(e.scheme);
  }
  onDidChangeFileSystemProviderRegistrations(e) {
    e.added && this.queueModelReloads(e.scheme);
  }
  queueModelReloads(e) {
    for (const t of this.models) t.isDirty() || e === t.resource.scheme && this.queueModelReload(t);
  }
  queueModelReload(e) {
    this.modelResolveQueue.queueSize(e.resource) <= 1 && this.modelResolveQueue.queueFor(e.resource, async () => {
      try {
        await this.reload(e, {
          skipLspSync: !0
        });
      } catch (n) {
        Vr(n);
      }
    });
  }
  onWillRunWorkingCopyFileOperation(e) {
    if (e.operation === 2 || e.operation === 3) {
      const t = [];
      for (const {
        source: n,
        target: i
      } of e.files) if (n) {
        if (this.uriIdentityService.extUri.isEqual(n, i)) continue;
        const r = [];
        for (const s of this.models) this.uriIdentityService.extUri.isEqualOrParent(s.resource, n) && r.push(s);
        for (const s of r) {
          const o = s.resource;
          let a;
          this.uriIdentityService.extUri.isEqual(o, n) ? a = i : a = Zr(i, o.path.substr(n.path.length + 1));
          const c = s.getLanguageId();
          t.push({
            source: o,
            target: a,
            language: c ? {
              id: c,
              explicit: s.languageChangeSource === "user"
            } : void 0,
            encoding: s.getEncoding(),
            snapshot: s.isDirty() ? s.createSnapshot() : void 0
          });
        }
      }
      this.mapCorrelationIdToModelsToRestore.set(e.correlationId, t);
    }
  }
  onDidFailWorkingCopyFileOperation(e) {
    if (e.operation === 2 || e.operation === 3) {
      const t = this.mapCorrelationIdToModelsToRestore.get(e.correlationId);
      t && (this.mapCorrelationIdToModelsToRestore.delete(e.correlationId), t.forEach(n => {
        n.snapshot && this.get(n.source)?.setDirty(!0);
      }));
    }
  }
  onDidRunWorkingCopyFileOperation(e) {
    switch (e.operation) {
      case 0:
        e.waitUntil((async () => {
          for (const {
            target: t
          } of e.files) {
            const n = this.get(t);
            n && !n.isDisposed() && (await n.revert());
          }
        })());
        break;
      case 2:
      case 3:
        e.waitUntil((async () => {
          const t = this.mapCorrelationIdToModelsToRestore.get(e.correlationId);
          t && (this.mapCorrelationIdToModelsToRestore.delete(e.correlationId), await Lm.settled(t.map(async n => {
            const i = this.uriIdentityService.asCanonicalUri(n.target),
              r = await this.resolve(i, {
                reload: {
                  async: !1
                },
                contents: n.snapshot ? Gyn(n.snapshot) : void 0,
                encoding: n.encoding
              });
            n.language?.id && n.language.id !== ky && (n.language.explicit ? r.setLanguageId(n.language.id) : r.getLanguageId() === ky && o1(i) !== Iki && r.updateTextEditorModel(void 0, n.language.id));
          })));
        })());
        break;
    }
  }
  get(e) {
    return this.mapResourceToModel.get(e);
  }
  has(e) {
    return this.mapResourceToModel.has(e);
  }
  async reload(e, {
    skipLspSync: t
  } = {}) {
    await this.joinPendingResolves(e.resource), !(e.isDirty() || e.isDisposed() || !this.has(e.resource)) && (await this.doResolve(e, {
      reload: {
        async: !1
      },
      skipLspSync: t
    }));
  }
  async resolve(e, t) {
    const n = this.joinPendingResolves(e);
    return n && (await n), this.doResolve(e, t);
  }
  async doResolve(e, t) {
    let n, i;
    Ae.isUri(e) ? (i = e, n = this.get(i)) : (i = e.resource, n = e);
    let r,
      s = !1;
    if (n) {
      if (!t || !t.skipLspSync) {
        const o = n.textEditorModel;
        o && !o.syncedWithLSP && this.modelService.syncModelWithLSP(o);
      }
      t?.contents ? r = n.resolve(t) : t?.reload ? t.reload.async ? (r = Promise.resolve(), (async () => {
        try {
          await n.resolve(t);
        } catch (o) {
          n.isDisposed() || Vr(o);
        }
      })()) : r = n.resolve(t) : r = Promise.resolve();
    } else {
      s = !0;
      const o = n = this.instantiationService.createInstance($Se, i, t ? t.encoding : void 0, t ? t.languageId : void 0);
      r = n.resolve(t), this.registerModel(o);
    }
    this.mapResourceToPendingModelResolvers.set(i, r), this.add(i, n), s && (this._onDidCreate.fire(n), n.isDirty() && this._onDidChangeDirty.fire(n));
    try {
      await r;
    } catch (o) {
      throw s && n.dispose(), o;
    } finally {
      this.mapResourceToPendingModelResolvers.delete(i);
    }
    return t?.languageId && n.setLanguageId(t.languageId), s && n.isDirty() && this._onDidChangeDirty.fire(n), n;
  }
  joinPendingResolves(e) {
    if (this.mapResourceToPendingModelResolvers.get(e)) return this.doJoinPendingResolves(e);
  }
  async doJoinPendingResolves(e) {
    let t;
    for (; this.mapResourceToPendingModelResolvers.has(e);) {
      const n = this.mapResourceToPendingModelResolvers.get(e);
      if (n === t) return;
      t = n;
      try {
        await n;
      } catch {}
    }
  }
  registerModel(e) {
    const t = new We();
    t.add(e.onDidResolve(n => this._onDidResolve.fire({
      model: e,
      reason: n
    }))), t.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire(e))), t.add(e.onDidChangeReadonly(() => this._onDidChangeReadonly.fire(e))), t.add(e.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire(e))), t.add(e.onDidSaveError(() => this._onDidSaveError.fire(e))), t.add(e.onDidSave(n => this._onDidSave.fire({
      model: e,
      ...n
    }))), t.add(e.onDidRevert(() => this._onDidRevert.fire(e))), t.add(e.onDidChangeEncoding(() => this._onDidChangeEncoding.fire(e))), this.mapResourceToModelListeners.set(e.resource, t);
  }
  add(e, t) {
    if (this.mapResourceToModel.get(e) === t) return;
    this.mapResourceToDisposeListener.get(e)?.dispose(), this.mapResourceToModel.set(e, t), this.mapResourceToDisposeListener.set(e, t.onWillDispose(() => this.remove(e)));
  }
  remove(e) {
    const t = this.mapResourceToModel.delete(e),
      n = this.mapResourceToDisposeListener.get(e);
    n && (Oo(n), this.mapResourceToDisposeListener.delete(e));
    const i = this.mapResourceToModelListeners.get(e);
    i && (Oo(i), this.mapResourceToModelListeners.delete(e)), t && this._onDidRemove.fire(e);
  }
  addSaveParticipant(e) {
    return this.saveParticipants.addSaveParticipant(e);
  }
  runSaveParticipants(e, t, n, i) {
    return this.saveParticipants.participate(e, t, n, i);
  }
  canDispose(e) {
    return e.isDisposed() || !this.mapResourceToPendingModelResolvers.has(e.resource) && !e.isDirty() ? !0 : this.doCanDispose(e);
  }
  async doCanDispose(e) {
    const t = this.joinPendingResolves(e.resource);
    return t ? (await t, this.canDispose(e)) : e.isDirty() ? (await It.toPromise(e.onDidChangeDirty), this.canDispose(e)) : !0;
  }
  dispose() {
    super.dispose(), this.mapResourceToModel.clear(), this.mapResourceToPendingModelResolvers.clear(), Oo(this.mapResourceToDisposeListener.values()), this.mapResourceToDisposeListener.clear(), Oo(this.mapResourceToModelListeners.values()), this.mapResourceToModelListeners.clear();
  }
};
i3a = re([C(0, wt), C(1, Mi), C(2, pi), C(3, RH), C(4, xa), C(5, yc)], i3a), nt(), hi(), Av(), Gl(), Ui(), jc(), Fo(), L_(), jT(), aE(), UXt(), kd(), Tu(), ul(), di(), D8n(), LCe(), El(), Xn(), Lr(), OEe(), Ct(), Si(), oc(), Sc(), Il();