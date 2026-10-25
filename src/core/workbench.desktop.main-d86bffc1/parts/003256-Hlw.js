function Hlw() {
  const e = xr(),
    [t, n] = $t(void 0),
    [i, r] = $t(""),
    [s, o] = $t(!1),
    [a, c] = $t(!1),
    [l, u] = $t(null),
    [h, p] = $t(null),
    [g, f] = $t(void 0),
    [v, b] = $t(!0);
  let y;
  const w = F => {
      y && clearTimeout(y), y = setTimeout(() => {
        u(null);
      }, F);
    },
    E = async () => {
      try {
        const F = await e.cursorAuthenticationService.dashboardClient(),
          H = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
          B = await F.getHardLimit({
            teamId: H?.at(0)
          });
        B.noUsageBasedAllowed ? (n("no-usage-based"), r("$0")) : B.hardLimit >= tVn ? (n(B.hardLimit), r("Unlimited")) : (n(B.hardLimit), r("$" + (B.hardLimit?.toString() || "")));
      } catch (F) {
        console.error("Error fetching hard limit:", F);
      }
    },
    x = async (F, H) => {
      const B = F.trim(),
        G = B.startsWith("$") ? B.substring(1) : B,
        j = G === "0" ? "no-usage-based" : parseInt(G);
      if (typeof j == "number" && isNaN(j)) {
        p("Please enter a valid number"), o(!1), c(!1);
        return;
      }
      H ? o(!0) : c(!0), p(null);
      try {
        const q = await e.cursorAuthenticationService.dashboardClient(),
          z = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        await q.setHardLimit({
          teamId: z?.at(0),
          hardLimit: j === "no-usage-based" ? void 0 : j,
          noUsageBasedAllowed: j === "no-usage-based",
          preserveHardLimitPerUser: !0
        }), await E(), await M(), H ? o(!1) : c(!1), u(!0), w(1e3);
      } catch (q) {
        H ? u(!1) : c(!1);
        let z = q instanceof Error ? q.message : String(q);
        if (q instanceof Wo) {
          const Y = sP(q);
          Y?.details && (z = `${Y.details.title} ${Y.details.detail}`);
        }
        p(z);
      }
    },
    A = () => {
      const F = t();
      x(F === "no-usage-based" ? "$50" : "$0");
    },
    M = async () => {
      try {
        const F = await e.cursorAuthenticationService.dashboardClient(),
          H = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
          B = await F.getUsageBasedPremiumRequests({
            teamId: H?.at(0)
          });
        f(B.usageBasedPremiumRequests);
      } catch {
        f(void 0);
      }
    },
    D = async () => {
      p(null);
      try {
        const F = await e.cursorAuthenticationService.dashboardClient(),
          H = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        await F.setUsageBasedPremiumRequests({
          teamId: H?.at(0),
          usageBasedPremiumRequests: !g()
        }), await M();
      } catch (F) {
        let H = F instanceof Error ? F.message : String(F);
        if (F instanceof Wo) {
          const B = sP(F);
          B?.details && (H = `${B.details.title} ${B.details.detail}`);
        }
        p(H);
      }
    };
  il(async () => {
    try {
      await Promise.all([E(), M()]);
    } finally {
      b(!1);
    }
  });
  const L = () => t() === "no-usage-based" || s() || a() ? .5 : 1,
    O = () => t() === "no-usage-based" || s() || a();
  return (() => {
    var F = fan();
    return F.style.setProperty("display", "flex"), F.style.setProperty("flex-direction", "column"), F.style.setProperty("gap", "1rem"), F.style.setProperty("padding", "1rem 0px"), Fe(F, _e(Dt, {
      get when() {
        return !v();
      },
      get fallback() {
        return (() => {
          var H = fan();
          return H.style.setProperty("display", "flex"), H.style.setProperty("align-items", "center"), H.style.setProperty("justify-content", "center"), H.style.setProperty("height", "100px"), Fe(H, _e(eur, {
            onInputBackground: !0
          })), H;
        })();
      },
      get children() {
        return [_e(fVm, {
          title: "Enable usage-based pricing",
          get value() {
            return typeof t() == "number";
          },
          onToggle: A,
          get isLoading() {
            return a();
          }
        }), _e(Dt, {
          get when() {
            return Wr(() => typeof t() == "number")() && g() !== void 0;
          },
          get children() {
            return _e(fVm, {
              title: "Enable usage-based pricing for premium models",
              get value() {
                return g() ?? !1;
              },
              onToggle: D,
              get isLoading() {
                return a();
              }
            });
          }
        }), (() => {
          var H = Mlw(),
            B = H.firstChild,
            G = B.nextSibling,
            j = G.firstChild;
          return H.style.setProperty("display", "flex"), H.style.setProperty("flex-direction", "column"), H.style.setProperty("gap", "4px"), B.style.setProperty("font-size", "12px"), B.style.setProperty("color", "var(--vscode-input-foreground)"), G.style.setProperty("display", "flex"), G.style.setProperty("align-items", "center"), G.style.setProperty("gap", "4px"), G.style.setProperty("width", "100%"), j.addEventListener("keydown", q => {
            q.key === "Enter" && (i() === "" && r("$0"), x(i()));
          }), j.addEventListener("blur", () => {
            i() === "" && r("$0"), i() !== "$" + (t()?.toString() || "0") && x(i());
          }), j.addEventListener("input", q => {
            const z = q.target.value;
            z === "" ? r("") : z.startsWith("$") ? r(z) : r("$" + z);
          }), j.style.setProperty("color", "var(--vscode-input-foreground)"), j.style.setProperty("background-color", "var(--vscode-input-background)"), j.style.setProperty("border", "1px solid var(--vscode-input-border)"), j.style.setProperty("border-radius", "2px"), j.style.setProperty("font-size", "12px"), j.style.setProperty("padding", "4px"), j.style.setProperty("box-sizing", "border-box"), j.style.setProperty("height", "22px"), j.style.setProperty("outline", "none"), j.style.setProperty("flex", "1"), Fe(G, _e(S0, {
            get title() {
              return Wr(() => !!s())() ? "Saving..." : l() ? "Saved \u2713" : "Save";
            },
            onClick: () => {
              t() === "no-usage-based" || s() || l() !== null || x(i(), !0);
            },
            style: {
              "font-size": "12px",
              padding: "2px 6px",
              height: "22px",
              "box-sizing": "border-box"
            }
          }), null), Fe(H, _e(Dt, {
            get when() {
              return h();
            },
            get children() {
              var q = Rlw();
              return q.style.setProperty("color", "var(--vscode-errorForeground)"), q.style.setProperty("font-size", "12px"), Fe(q, h), q;
            }
          }), null), Dn(q => {
            var z = L(),
              Y = O();
            return z !== q.e && ((q.e = z) != null ? H.style.setProperty("opacity", z) : H.style.removeProperty("opacity")), Y !== q.t && (j.disabled = q.t = Y), q;
          }, {
            e: void 0,
            t: void 0
          }), Dn(() => j.value = i()), H;
        })(), (() => {
          var H = Dlw(),
            B = H.firstChild,
            G = B.nextSibling;
          return H.style.setProperty("font-size", "12px"), G.addEventListener("click", () => {
            try {
              let j = Ae.parse(e.cursorCredsService.getSettingsUrl());
              e.openerService.open(j, {
                fromUserGesture: !0
              });
            } catch (j) {
              console.error("error", j);
            }
          }), G.style.setProperty("display", "inline"), G.style.setProperty("color", "var(--vscode-textLink-foreground)"), G.style.setProperty("cursor", "pointer"), Dn(j => (j = L()) != null ? H.style.setProperty("opacity", j) : H.style.removeProperty("opacity")), H;
        })()];
      }
    })), F;
  })();
}
function Wlw() {
  const e = xr(),
    t = Bk(e.uiOverlayService.usageBasedPricingModal),
    n = () => {
      e.uiOverlayService.closeUsageBasedPricingModal();
    };
  return _e(Dt, {
    get when() {
      return t();
    },
    children: i => _e(VIe, {
      closeModal: n,
      backOpacity: .2,
      xOpacity: .5,
      disableClickOff: !1,
      center: !0,
      disableX: !0,
      extras: {
        style: {
          width: "300px",
          padding: "20px"
        }
      },
      get children() {
        return [(() => {
          var r = Plw(),
            s = r.firstChild,
            o = s.firstChild,
            a = o.nextSibling;
          return r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "column"), r.style.setProperty("gap", "8px"), s.style.setProperty("font-size", "16px"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("justify-content", "space-between"), s.style.setProperty("cursor", "default"), o.style.setProperty("font-weight", "500"), a.addEventListener("click", n), a.style.setProperty("cursor", "pointer"), a.style.setProperty("font-size", "14px"), Dn(() => Ki(a, `${Ft.asClassName(Oe.x)} clickable`)), r;
        })(), _e(Dt, {
          get when() {
            const r = i();
            return r !== "justshow" && r;
          },
          children: r => _e($lw, {
            get details() {
              return r();
            }
          })
        }), _e(Hlw, {})];
      }
    })
  });
}
var Glw = () => {
  const e = xr();
  let t;
  const n = e.workbenchEnvironmentService.isGlass === !0,
    i = Bk(e.uiOverlayService.inviteModal);
  return _e(Dt, {
    get when() {
      return !n && i();
    },
    get children() {
      return [(() => {
        var r = Llw();
        return r.addEventListener("click", s => {
          e.uiOverlayService.closeInviteModal(), s.stopPropagation();
        }), r.style.setProperty("z-index", "1000003"), r;
      })(), (() => {
        var r = Nlw(),
          s = t;
        return typeof s == "function" ? ou(s, r) : t = r, r.style.setProperty("position", "absolute"), r.style.setProperty("z-index", "1000004"), r.style.setProperty("top", "50%"), r.style.setProperty("left", "50%"), r.style.setProperty("transform", "translate(-50%, -50%)"), r.style.setProperty("border-radius", "5px"), r.style.setProperty("font-size", "12px"), r.style.setProperty("background-color", "var(--vscode-sideBar-background)"), r.style.setProperty("border", "1px solid var(--vscode-commandCenter-inactiveBorder)"), r.style.setProperty("color", "var(--vscode-foreground)"), r.style.setProperty("box-shadow", "0 0 8px 2px var(--vscode-widget-shadow)"), r.style.setProperty("overflow", "hidden"), r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "column"), Fe(r, _e(Kcw, {
          setShowInvite: o => {
            o ? e.uiOverlayService.showInviteModal() : e.uiOverlayService.closeInviteModal();
          }
        })), r;
      })()];
    }
  });
};
function jlw() {
  const e = xr(),
    t = () => {
      e.cppService.setShowingCppUpsell(!1);
    },
    n = He(() => !1),
    i = () => {
      n() ? e.cursorAuthenticationService.pay("pro", !0) : e.cursorAuthenticationService.pay("pro");
    },
    r = Bk(e.cppService.showingCppUpsell);
  return _e(Dt, {
    get when() {
      return r();
    },
    get children() {
      var s = Olw(),
        o = s.firstChild,
        a = o.firstChild,
        c = a.firstChild,
        l = c.nextSibling,
        u = l.firstChild,
        h = u.nextSibling,
        p = h.nextSibling,
        g = p.firstChild,
        f = g.firstChild,
        v = g.nextSibling,
        b = v.firstChild,
        y = b.firstChild,
        w = p.nextSibling;
      return s.addEventListener("click", E => {
        E.stopPropagation();
      }), s.style.setProperty("background-color", "rgba(0, 0, 0, 0.5)"), o.addEventListener("click", E => {
        E.stopPropagation();
      }), o.style.setProperty("padding", "32px 24px 12px 24px"), c.addEventListener("click", () => {
        t();
      }), u.style.setProperty("font-size", "18px"), u.style.setProperty("margin-bottom", "24px"), u.style.setProperty("color", "var(--vscode-foreground)"), h.style.setProperty("font-size", "14px"), h.style.setProperty("line-height", "1.5"), p.style.setProperty("display", "flex"), p.style.setProperty("grid-template-columns", "1fr 1fr"), p.style.setProperty("margin-top", "48px"), p.style.setProperty("justify-content", "right"), p.style.setProperty("align-items", "center"), p.style.setProperty("gap", "12px"), g.style.setProperty("display", "flex"), g.style.setProperty("justify-content", "center"), f.addEventListener("click", () => {
        t();
      }), f.style.setProperty("background-color", "transparent"), f.style.setProperty("border", "none"), f.style.setProperty("cursor", "pointer"), f.style.setProperty("color", "var(--vscode-foreground)"), v.style.setProperty("display", "flex"), v.style.setProperty("justify-content", "center"), b.addEventListener("click", i), b.style.setProperty("background-color", "var(--vscode-button-background)"), b.style.setProperty("border", "none"), b.style.setProperty("border-radius", "5px"), b.style.setProperty("color", "var(--vscode-button-foreground)"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("padding", "10px 20px"), b.style.setProperty("gap", "7px"), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), y.style.setProperty("color", "var(--vscode-button-foreground)"), w.style.setProperty("font-size", "12px"), w.style.setProperty("opacity", "0.5"), Dn(E => {
        var x = ["error__dismiss", Ft.asClassName(Oe.x)].join(" "),
          A = Ft.asClassName(Oe.rocket);
        return x !== E.e && Ki(c, E.e = x), A !== E.t && Ki(y, E.t = A), E;
      }, {
        e: void 0,
        t: void 0
      }), s;
    }
  });
}
var Vlw = () => [_e(Flw, {}), _e(Blw, {}), _e(jlw, {}), _e(Ulw, {}), _e(Wlw, {}), _e(tlw, {}), _e(olw, {}), _e(dlw, {}), _e(Clw, {}), _e(Glw, {}), _e(Slw, {}), _e(vlw, {}), _e(blw, {}), _e(qcw, {})];
function qlw({
  container: e,
  instantiationService: t,
  mainProcessService: n
}) {
  return IS(() => _e(Vlw, {
    mainProcessService: n
  }), e, t);
}
I(), nt(), we(), Mn(), ES(), Bg(), di(), Wi(), Vn(), gn(), Xn(), ap(), RA(), eh();
var vVm = vn("vscodeProfileService"),
  p9a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.instantiationService = e, this.extensionEnablementService = t, this.extensionManagementService = n, this.workspaceContextService = i, this.aiService = r, this.environmentService = s, this.fileService = o, this.storageService = a, this.logService = c, this.telemetryService = l, this.extensionManifestPropertiesService = u, this.lastWorkspaceExtensions = new Set(), this.lastGeneralExtensions = new Set(), this.updateDelayer = this._register(new bg(5e3)), this.startTracking(), setTimeout(() => this.onExtensionsChanged(), 1e4);
    }
    startTracking() {
      this._register(this.extensionManagementService.onDidInstallExtensions(() => {
        this.onExtensionsChanged();
      })), this._register(this.extensionManagementService.onDidUninstallExtension(() => {
        this.onExtensionsChanged();
      })), this._register(this.extensionEnablementService.onEnablementChanged(() => {
        this.onExtensionsChanged();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        this.onWorkspaceChanged();
      }));
    }
    onExtensionsChanged() {
      this.updateDelayer.trigger(() => this.doUpdateProfile());
    }
    onWorkspaceChanged() {
      this.updateDelayer.trigger(() => this.doUpdateProfile());
    }
    async doUpdateProfile() {
      if (!this.environmentService.remoteAuthority) try {
        const t = (await this.extensionManagementService.getInstalled()).filter(h => this.extensionEnablementService.isEnabled(h) && !h.isBuiltin),
          n = t.filter(h => this.extensionManifestPropertiesService.canExecuteOnWorkspace(h.manifest) && !this.extensionManifestPropertiesService.prefersExecuteOnUI(h.manifest)).map(h => h.identifier.id),
          i = t.map(h => h.identifier.id),
          r = new Set(n),
          s = new Set(i),
          o = !this.areExtensionSetsEqual(this.lastWorkspaceExtensions, r),
          a = !this.areExtensionSetsEqual(this.lastGeneralExtensions, s);
        if (!o && !a) return;
        this.lastWorkspaceExtensions = r, this.lastGeneralExtensions = s;
        const c = this.telemetryService.machineId,
          l = new yro({
            machineId: c,
            workspaceExtensions: n,
            extensions: i
          });
        await (await this.aiService.aiClient()).updateVscodeProfile(l);
      } catch (e) {
        this.logService.error("Failed to update VSCode profile:", e);
      }
    }
    areExtensionSetsEqual(e, t) {
      if (e.size !== t.size) return !1;
      for (const n of e) if (!t.has(n)) return !1;
      return !0;
    }
  };
p9a = re([C(0, wt), C(1, qk), C(2, KE), C(3, ei), C(4, ju), C(5, yv), C(6, Mi), C(7, _n), C(8, Gn), C(9, jh), C(10, N4)], p9a), un(vVm, p9a, 1), Sn(), mEt();
var m9a = class {
  constructor(e) {
    dG_(e);
  }
};
m9a = re([C(0, Gr)], m9a);
var g9a = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this.workspaceContextService = e, this.workbenchLayoutService = t, this.storageService = n, this.commandService = i, this.reactiveStorageService = r, this.layoutService = s, this._instantiationService = o, this.mainProcessService = a, this.modelMigrationService = c, this.vscodeProfileService = l, this.configurationService = u, mG_(this.configurationService), gG_(this.configurationService);
    let h = this.layoutService.mainContainer;
    h && qlw({
      container: h,
      instantiationService: this._instantiationService,
      mainProcessService: this.mainProcessService
    });
  }
};
g9a = re([C(0, ei), C(1, Vc), C(2, _n), C(3, Wn), C(4, Co), C(5, kC), C(6, wt), C(7, YN), C(8, N7m), C(9, vVm), C(10, qt)], g9a), ls("workbench.contrib.syntaxTheme", m9a, ds.BlockRestore), yn.as(Mu.Workbench).registerWorkbenchContribution(g9a, 3, {
  disableInGlass: !0
}), I(), Ui(), Fo(), Mn(), nt(), ni(), di(), Su(), RA(), $i(), Nc(), ya(), rr(), ga(), wo(), ap(), qn(), Xa(), xo(), eh(), Qhe(), Wi(), jr(), SC(), Ohe();
var f9a = vn("FeedbackService"),
  zlw = 3,
  Mlt = 25 * 1024 * 1024,
  Klw = 5 * 1024 * 1024,
  Ylw = "anysphere.cursor-agent-worker",
  Xlw = "cursor-agent-worker";
function Zlw(e) {
  return e.replace(/(--api-key(?:=|\s+))\S+/gi, "$1[REDACTED]").replace(/((?:access_token|refresh_token|id_token|client_secret|authorization|code|password|assertion|token|secret|api[_-]?key)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, "$1[REDACTED]").replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, "$1[REDACTED]").replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[REDACTED_JWT]");
}
function gDr(e, t) {
  return (t.mtime ?? 0) - (e.mtime ?? 0) || t.name.localeCompare(e.name);
}
function Qlw(e) {
  const {
    current: t,
    history: n
  } = e;
  if (!(t === void 0 && n.length === 0)) return new Qro({
    current: t === void 0 ? void 0 : _Vm(t.serving),
    hostLost: t?.hostLost === !0,
    history: n.map(_Vm)
  });
}
function _Vm({
  identity: e,
  cause: t,
  since: n
}) {
  return new iVi({
    generation: e.generation,
    source: e.source,
    channel: e.channel,
    commit: e.commit,
    built: e.built,
    cause: t,
    sinceUnixMs: n
  });
}
var v9a = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this._workspaceContextService = e, this._editorService = t, this._cursorAuthenticationService = n, this._telemetryService = i, this.nativeHostService = r, this.productService = s, this._aiService = o, this._fileService = a, this._workbenchEnvironmentService = c, this._userDataProfilesService = l, this._agentHostModuleService = u;
  }
  reportFeedback(e) {
    return Promise.resolve();
  }
  async reportBug(e) {
    const t = Qlw(this._agentHostModuleService),
      n = await this.nativeHostService.getOSProperties(),
      i = e.logs ?? (e.includeApplicationLogs === !0 ? await this.getApplicationLogsForBugReport() : []);
    this._telemetryService.publicLogCapture("submitted.feedback");
    const r = await this._aiService.aiClient();
    let s;
    for (let o = 0; o < 3; o++) {
      try {
        await r.reportBug({
          bug: e.bug ?? "nothing",
          bugType: e.priority,
          contactEmail: e.contactEmail ?? "",
          context: {
            screenshots: e.screenshots ?? [],
            binaryScreenshots: e.binaryScreenshots ?? [],
            currentFile: this._cursorAuthenticationService.privacyMode() ? void 0 : await this.getCurrentFileInfoSyncWithoutNotebooks(),
            conversation: [],
            logs: i,
            debugInfo: void 0,
            cursorVersion: this.productService.version,
            os: `${n.type} ${n.arch} ${n.release}${qvn ? " snap" : ""}`,
            connectionErrorRaw: e.connectionErrorRaw ?? "",
            failingRequstId: e.failingRequestID ?? "",
            protoUrl: e.protoURL ?? "",
            connectErrorCode: e.connectErrorCode,
            errorDetailCode: e.errorDetailCode,
            errorDetailTitle: e.errorDetailTitle,
            errorDetailDetail: e.errorDetailDetail,
            agentHostModule: t
          }
        });
        return;
      } catch (a) {
        s = a, console.error("[AIFeedbackService] error reporting bug", {
          error: a,
          bug: e
        });
      }
      o < 2 && (await new Promise(a => setTimeout(a, 2e3)));
    }
    throw s;
  }
  async getApplicationLogsForBugReport() {
    const e = this._workbenchEnvironmentService.logsHome.with({
        scheme: this._workbenchEnvironmentService.logFile.scheme
      }),
      t = fl(e),
      n = await this.getRecentLogSessionRoots(t, e),
      i = [],
      r = {
        value: 0
      };
    await this.collectCursorAgentWorkerLogs(i, r);
    for (const s of n) {
      if (r.value >= Mlt) break;
      await this.collectLogFilesFromDirectory({
        logsRoot: t,
        directory: s,
        files: i,
        totalBytes: r
      });
    }
    return i;
  }
  async getRecentLogSessionRoots(e, t) {
    const n = [t];
    try {
      const r = ((await this._fileService.resolve(e, {
        resolveMetadata: !0
      })).children ?? []).filter(s => s.isDirectory && !xc(s.resource, t) && /^\d{8}T\d{6}$/.test(s.name)).sort(gDr).slice(0, zlw - 1).map(s => s.resource);
      n.push(...r);
    } catch {}
    return n;
  }
  async collectLogFilesFromDirectory(e) {
    let t;
    try {
      t = await this._fileService.resolve(e.directory, {
        resolveMetadata: !0
      });
    } catch {
      return;
    }
    const n = t.children ?? [],
      i = n.filter(s => s.isFile && !s.isDirectory).sort(gDr),
      r = n.filter(s => s.isDirectory).sort(gDr);
    for (const s of i) {
      if (e.totalBytes.value >= Mlt) return;
      const o = VO(e.logsRoot, s.resource) ?? s.name;
      await this.appendLogFileWithinBudget({
        resource: s.resource,
        size: s.size,
        relativeLogPath: `logs/${o}`,
        files: e.files,
        totalBytes: e.totalBytes
      });
    }
    for (const s of r) {
      if (e.totalBytes.value >= Mlt) return;
      await this.collectLogFilesFromDirectory({
        ...e,
        directory: s.resource
      });
    }
  }
  getCursorAgentWorkerGlobalStorageHome() {
    return this._userDataProfilesService.defaultProfile.globalStorageHome;
  }
  async collectCursorAgentWorkerLogs(e, t) {
    if (t.value >= Mlt) return;
    const n = Zr(this.getCursorAgentWorkerGlobalStorageHome(), Ylw);
    let i;
    try {
      i = await this._fileService.resolve(n, {
        resolveMetadata: !0
      });
    } catch {
      return;
    }
    const r = (i.children ?? []).filter(s => s.isFile && !s.isDirectory && s.name.endsWith(".log")).sort(gDr);
    for (const s of r) {
      if (t.value >= Mlt) return;
      await this.appendLogFileWithinBudget({
        resource: s.resource,
        size: s.size,
        relativeLogPath: `${Xlw}/${s.name}`,
        files: e,
        totalBytes: t,
        allowTail: !0,
        sanitizeContents: !0
      });
    }
  }
  async appendLogFileWithinBudget(e) {
    const {
      resource: t,
      size: n,
      relativeLogPath: i,
      files: r,
      totalBytes: s,
      allowTail: o,
      sanitizeContents: a
    } = e;
    if (s.value >= Mlt) return;
    const c = Mlt - s.value,
      l = Math.min(Klw, c);
    if (l <= 0) return;
    let u = n;
    if (o === !0) try {
      const p = await this._fileService.resolve(t, {
        resolveMetadata: !0
      });
      p.isDirectory || (u = p.size);
    } catch {}
    const h = u !== void 0 && u > l;
    if (!(h && o !== !0)) try {
      let p;
      if (h) {
        const v = Math.max(0, u - l),
          b = await this._fileService.readFileStream(t, {
            position: v,
            length: l
          });
        p = await b6(b.value), p.byteLength > l && (p = p.slice(p.byteLength - l));
      } else p = (await this._fileService.readFile(t, {
        limits: {
          size: l
        }
      })).value;
      if (s.value + p.byteLength > Mlt) return;
      let g = p.toString();
      a === !0 && (g = Zlw(g));
      const f = h ? `[cursor bug report: truncated to last ${p.byteLength} bytes]
${g}` : g;
      r.push(new Xro({
        relativePathToCursorFolder: i,
        contents: f
      })), s.value += p.byteLength;
    } catch {}
  }
  getWorkspaceRootPath() {
    const e = this._workspaceContextService.getWorkspace().folders;
    return e.length > 0 ? e[0].uri.path : "";
  }
  asRelativePath(e, t) {
    let n = this._workspaceContextService.getWorkspaceFolder(e);
    if (!n) {
      const s = this._workspaceContextService.getWorkspace().folders.at(0);
      s && e.scheme !== s.uri.scheme && e.path.startsWith(su.sep) && (n = this._workspaceContextService.getWorkspaceFolder(s.uri.with({
        path: e.path
      })));
    }
    if (!n) return e.fsPath;
    typeof t > "u" && (t = this._workspaceContextService.getWorkspace().folders.length > 1);
    let i = VO(n.uri, e);
    return t && n.name && (i = `${n.name}/${i}`), i ?? e.fsPath;
  }
  async getCurrentFileInfoSyncWithoutNotebooks() {
    const e = this._editorService.activeEditorPane;
    let t = Cd.getOriginalUri(e?.input),
      n = "",
      i,
      r;
    const s = e?.getControl();
    i = s?.getPosition() ?? new Yn(1, 1), r = s?.getSelection() ?? new _t(i.lineNumber, i.column, i.lineNumber, i.column);
    const o = s?.getModel();
    n = o?.getValue() ?? "";
    let a = o?.getLanguageIdAtPosition(i.lineNumber, i.column) ?? "";
    return new JC({
      relativeWorkspacePath: t ? this.asRelativePath(t) : "",
      contents: n,
      cursorPosition: new L6({
        line: nm(i.lineNumber - 1),
        column: nm(i.column - 1)
      }),
      selection: new GV({
        startPosition: new L6({
          line: nm(r.startLineNumber - 1),
          column: nm(r.startColumn - 1)
        }),
        endPosition: new L6({
          line: nm(r.endLineNumber - 1),
          column: nm(r.endColumn - 1)
        })
      }),
      languageId: a
    });
  }
};
v9a = re([C(0, ei), C(1, hn), C(2, Xs), C(3, jh), C(4, yd), C(5, Ko), C(6, ju), C(7, Mi), C(8, nr), C(9, zb), C(10, XLe)], v9a), un(f9a, v9a, 1);
var _9a = class aig extends vt {
  constructor() {
    super({
      id: aig.ID,
      title: {
        value: "Share Feedback",
        original: "Share Feedback"
      },
      f1: !1
    });
  }
  run(t, n) {
    t.get(f9a).reportFeedback(n);
  }
};
_9a.ID = "aiFeedback.action.reportFeedback", _9a.LABEL = "Give use feedback, and report issues";
var Jlw = _9a;
Ye(Jlw);
var bVm = class X7a extends vt {
  constructor() {
    super({
      id: x_n,
      title: {
        value: X7a.LABEL,
        original: X7a.LABEL
      },
      f1: !1
    });
  }
  run(t, n) {
    return t.get(f9a).reportBug(n);
  }
};
bVm.LABEL = "Report Bug";
var euw = bVm;
Ye(euw), I(), Uu(), ni(), I(), zo(), hi(), Ui(), ut(), Wi();
var eVe = class extends dr {
  constructor(e, t, n, i) {
    super(e, t), this.environmentService = n, this.nativeHostService = i;
  }
  run() {
    return this.nativeHostService.showItemInFolder(Zr(this.environmentService.logsHome, "main.log").with({
      scheme: ft.file
    }).fsPath);
  }
};
eVe.ID = "workbench.action.openLogsFolder", eVe.TITLE = De(7554, "Open Logs Folder"), eVe = re([C(2, yv), C(3, yd)], eVe);
var tVe = class extends dr {
  constructor(e, t, n, i, r) {
    super(e, t), this.environmentSerice = n, this.fileService = i, this.nativeHostService = r;
  }
  async run() {
    const e = await this.fileService.resolve(this.environmentSerice.extHostLogsPath);
    if (e.children && e.children[0]) return this.nativeHostService.showItemInFolder(e.children[0].resource.with({
      scheme: ft.file
    }).fsPath);
  }
};
tVe.ID = "workbench.action.openExtensionLogsFolder", tVe.TITLE = De(7555, "Open Extension Logs Folder"), tVe = re([C(2, yv), C(3, Mi), C(4, yd)], tVe), nt(), Ye(class extends vt {
  constructor() {
    super({
      id: eVe.ID,
      title: eVe.TITLE,
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    return e.get(wt).createInstance(eVe, eVe.ID, eVe.TITLE.value).run();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: tVe.ID,
      title: tVe.TITLE,
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    return e.get(wt).createInstance(tVe, tVe.ID, tVe.TITLE.value).run();
  }
}), I(), I(), ni(), xo(), Jt(), e_(), wi(), BN(), Na();
var b9a = class XLr extends vt {
  constructor() {
    super({
      id: XLr.ID,
      title: {
        value: XLr.LABEL,
        original: XLr.LABEL
      },
      f1: !1
    });
  }
  async run(t, n) {
    const i = t.get(Wn),
      r = t.get(Co);
    r.isWindowInWindowShown = aMe.parentWindowId !== void 0;
    const s = ua();
    n.forceZoomLevel !== void 0 && Yre(s) !== n.forceZoomLevel && i.executeCommand("workbench.action.setZoomLevel", n.forceZoomLevel), i.executeCommand(mMr);
  }
};
b9a.ID = T8c, b9a.LABEL = "Window in Window Did Show";
var tuw = b9a;
Ye(tuw);
var y9a = class ZLr extends vt {
  constructor() {
    super({
      id: ZLr.ID,
      title: {
        value: ZLr.LABEL,
        original: ZLr.LABEL
      },
      f1: !1
    });
  }
  async run(t, n) {
    const i = t.get(Co);
    i.isWindowInWindowShown = !1;
  }
};
y9a.ID = E8c, y9a.LABEL = "Window in Window Did Hide";
var nuw = y9a;
Ye(nuw);
var S9a = class QLr extends vt {
  constructor() {
    super({
      id: QLr.ID,
      title: {
        value: QLr.LABEL,
        original: QLr.LABEL
      },
      f1: !1
    });
  }
  async run(t, n) {
    const i = t.get(Wn);
    if (!t.get(vT).bcIdForThisWindow()) return;
    const s = ua(),
      o = Yre(s);
    n.forceZoomLevel !== void 0 && o !== n.forceZoomLevel && i.executeCommand("workbench.action.setZoomLevel", n.forceZoomLevel);
  }
};
S9a.ID = ois, S9a.LABEL = "Window in Window Set Zoom Level";
var iuw = S9a;
Ye(iuw), I(), we(), ms(), jr(), A_(), BN();
var k9a = class extends Ee {
  constructor(e, t) {
    super(), this.backgroundComposerService = t, yR(e.remoteAuthority) && this.backgroundComposerService.pingBackgroundComposerShownForever();
  }
};
k9a = re([C(0, nr), C(1, vT)], k9a), ls("workbench.contrib.windowInWindowReloadManager", k9a, ds.AfterRestored), I(), ut(), pr(), ms(), qn(), Bg(), tr(), Zp(), Vn(), I(), ut();
var w9a = {
  showLanguagePackExtensions: k(7538, null),
  searchMarketplace: k(7539, null),
  installAndRestartMessage: k(7540, null),
  installAndRestart: k(7541, null)
};
Lr(), Xa(), I(), we(), ut(), ni(), wm(), pr(), I(), ut(), tc(), Lr(), we(), ni();
var yVm = class cig extends vt {
  constructor() {
    super({
      id: cig.ID,
      title: De(7532, "Configure Display Language"),
      menu: {
        id: Le.CommandPalette
      },
      metadata: {
        description: De(7533, "Changes the locale of VS Code based on installed language packs. Common languages include French, Chinese, Spanish, Japanese, German, Korean, and more.")
      }
    });
  }
  async run(t) {
    const n = t.get(uWn),
      i = t.get(Vs),
      r = t.get(Xtn),
      s = t.get(mh),
      o = await n.getInstalledLanguages(),
      a = new We(),
      c = a.add(i.createQuickPick({
        useSeparators: !0
      }));
    if (c.matchOnDescription = !0, c.placeholder = k(7528, null), o?.length) {
      const h = [{
        type: "separator",
        label: k(7529, null)
      }];
      c.items = h.concat(this.withMoreInfoButton(o));
    }
    const l = new So();
    a.add(c.onDispose(() => {
      l.cancel(), a.dispose();
    }));
    const u = new Set(o?.map(h => h.id) ?? []);
    n.getAvailableLanguages().then(h => {
      const p = h.filter(g => g.id && !u.has(g.id));
      p.length && (c.items = [...c.items, {
        type: "separator",
        label: k(7530, null)
      }, ...this.withMoreInfoButton(p)]), c.busy = !1;
    }), a.add(c.onDidAccept(async () => {
      const h = c.activeItems[0];
      h && (c.hide(), await r.setLocale(h));
    })), a.add(c.onDidTriggerItemButton(async h => {
      c.hide(), h.item.extensionId && (await s.open(h.item.extensionId));
    })), c.show(), c.busy = !0;
  }
  withMoreInfoButton(t) {
    for (const n of t) n.extensionId && (n.buttons = [{
      tooltip: k(7531, null),
      iconClass: "codicon-info"
    }]);
    return t;
  }
};
yVm.ID = "workbench.action.configureLocale";
var ruw = yVm,
  C9a = class Z7a extends vt {
    constructor() {
      super({
        id: Z7a.ID,
        title: Z7a.LABEL,
        menu: {
          id: Le.CommandPalette
        }
      });
    }
    async run(t) {
      await t.get(Xtn).clearLocalePreference();
    }
  };
C9a.ID = "workbench.action.clearLocalePreference", C9a.LABEL = De(7534, "Clear Display Language Preference");