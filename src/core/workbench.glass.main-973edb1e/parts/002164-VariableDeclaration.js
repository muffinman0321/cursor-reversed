var Y4,
  qPn,
  DIt,
  gTe,
  zPn,
  Igs,
  XYt,
  VPn,
  uCl,
  KPi,
  FE,
  BA,
  dCl,
  Nqf,
  KPn,
  xgs,
  hCl,
  YPi,
  r9e,
  Lqf,
  Ags,
  pCl,
  mCl,
  NIt,
  Rgs,
  X4,
  LIt,
  Pgs,
  FJ,
  ame,
  fCl,
  YPn,
  Oqf,
  Fqf,
  kMe,
  Mie,
  Bqf,
  QYt,
  gCl,
  vCl,
  XPn,
  qlt,
  zlt,
  Uqf,
  Die,
  Mgs,
  jqf,
  _Cl,
  vTe,
  ZYt,
  wMe,
  gVe,
  $qf,
  hb0,
  QPn,
  bCl,
  pb0,
  _Te,
  Dgs,
  vVe,
  Hqf,
  XPi,
  Vlt,
  Wqf,
  QPi,
  OIt,
  _Ve,
  FIt,
  ZPn,
  s7,
  Gqf,
  Ih,
  ug = L({
    "contextkeys.js"() {
      "use strict";

      E(), Ve(), Yi(), Rr(), Vp(), Ep(), Lt(), Vi(), fs(), cd(), Y4 = new pn("workbenchState", void 0, {
        type: "string",
        description: D(4280, null)
      }), qPn = new pn("workspaceFolderCount", 0, D(4281, null)), DIt = new pn("openFolderWorkspaceSupport", !0, !0), gTe = new pn("enterMultiRootWorkspaceSupport", !0, !0), zPn = new pn("emptyWorkspaceSupport", !0, !0), Igs = new pn("dirtyWorkingCopies", !1, D(4282, null)), XYt = new pn("remoteName", "", D(4283, null)), VPn = new pn("virtualWorkspace", "", D(4284, null)), uCl = new pn("temporaryWorkspace", !1, D(4285, null)), KPi = new pn("isFullscreen", !1, D(4286, null)), FE = new pn("isAuxiliaryWindowFocusedContext", !1, D(4287, null)), BA = new pn("isGlass", !1, D(4288, null)), dCl = new pn("hasWebFileSystemAccess", !1, !0), Nqf = new pn("embedderIdentifier", void 0, D(4289, null)), KPn = new pn("activeEditorIsDirty", !1, D(4290, null)), xgs = new pn("activeEditorIsNotPreview", !1, D(4291, null)), hCl = new pn("activeEditorIsFirstInGroup", !1, D(4292, null)), YPi = new pn("activeEditorIsLastInGroup", !1, D(4293, null)), r9e = new pn("activeEditorIsPinned", !1, D(4294, null)), Lqf = new pn("activeEditorIsReadonly", !1, D(4295, null)), Ags = new pn("activeCompareEditorCanSwap", !1, D(4296, null)), pCl = new pn("activeEditorCanToggleReadonly", !0, D(4297, null)), mCl = new pn("activeEditorCanRevert", !1, D(4298, null)), NIt = new pn("activeEditorCanSplitInGroup", !0), Rgs = new pn("activeEditorIsReviewChanges", !1, D(4299, null)), X4 = new pn("activeEditor", null, {
        type: "string",
        description: D(4300, null)
      }), LIt = new pn("activeEditorAvailableEditorIds", "", D(4301, null)), Pgs = new pn("textCompareEditorVisible", !1, D(4302, null)), FJ = new pn("textCompareEditorActive", !1, D(4303, null)), ame = new pn("sideBySideEditorActive", !1, D(4304, null)), fCl = new pn("groupEditorsCount", 0, D(4305, null)), YPn = new pn("activeEditorGroupEmpty", !1, D(4306, null)), Oqf = new pn("activeEditorGroupIndex", 0, D(4307, null)), Fqf = new pn("activeEditorGroupLast", !1, D(4308, null)), kMe = new pn("activeEditorGroupLocked", !1, D(4309, null)), Mie = new pn("multipleEditorGroups", !1, D(4310, null)), Bqf = Mie.toNegated(), QYt = new pn("multipleEditorsSelectedInGroup", !1, D(4311, null)), gCl = new pn("twoEditorsSelectedInGroup", !1, D(4312, null)), vCl = new pn("SelectedEditorsInGroupFileOrUntitledResourceContextKey", !0, D(4313, null)), XPn = new pn("editorPartMultipleEditorGroups", !1, D(4314, null)), qlt = new pn("editorPartMaximizedEditorGroup", !1, D(4315, null)), zlt = new pn("isAuxiliaryEditorPart", !1, D(4316, null)), Uqf = new pn("editorIsOpen", !1, D(4317, null)), Die = new pn("inZenMode", !1, D(4318, null)), Mgs = new pn("isCenteredLayout", !1, D(4319, null)), jqf = new pn("splitEditorsVertically", !1, D(4320, null)), _Cl = new pn("mainEditorAreaVisible", !0, D(4321, null)), vTe = new pn("agentChatMaximized", !1, D(4322, null)), ZYt = new pn("editorTabsVisible", !0, D(4323, null)), wMe = new pn("sideBarVisible", !1, D(4324, null)), gVe = new pn("sideBarFocus", !1, D(4325, null)), $qf = new pn("activeViewlet", "", D(4326, null)), hb0 = new pn("statusBarFocused", !1, D(4327, null)), QPn = new pn("titleBarStyle", "custom", D(4328, null)), bCl = new pn("titleBarVisible", !1, D(4329, null)), pb0 = new pn("bannerFocused", !1, D(4330, null)), _Te = new pn("notificationFocus", !0, D(4331, null)), Dgs = new pn("notificationCenterVisible", !1, D(4332, null)), vVe = new pn("notificationToastsVisible", !1, D(4333, null)), Hqf = new pn("activeAuxiliary", "", D(4334, null)), XPi = new pn("auxiliaryBarFocus", !1, D(4335, null)), Vlt = new pn("auxiliaryBarVisible", !1, D(4336, null)), Wqf = new pn("activePanel", "", D(4337, null)), QPi = new pn("panelFocus", !1, D(4338, null)), OIt = new pn("panelPosition", "bottom", D(4339, null)), _Ve = new pn("panelAlignment", "center", D(4340, null)), FIt = new pn("panelVisible", !1, D(4341, null)), ZPn = new pn("panelMaximized", !1, D(4342, null)), s7 = new pn("focusedView", "", D(4343, null)), Gqf = new pn("documentBodyFocused", !1, D(4344, null)), Ih = class {
        constructor(t, e, n, i) {
          this._contextKeyService = t, this._fileService = e, this._languageService = n, this._modelService = i, this._disposables = new Pt(), this._schemeKey = Ih.Scheme.bindTo(this._contextKeyService), this._filenameKey = Ih.Filename.bindTo(this._contextKeyService), this._dirnameKey = Ih.Dirname.bindTo(this._contextKeyService), this._pathKey = Ih.Path.bindTo(this._contextKeyService), this._langIdKey = Ih.LangId.bindTo(this._contextKeyService), this._resourceKey = Ih.Resource.bindTo(this._contextKeyService), this._extensionKey = Ih.Extension.bindTo(this._contextKeyService), this._hasResource = Ih.HasResource.bindTo(this._contextKeyService), this._isFileSystemResource = Ih.IsFileSystemResource.bindTo(this._contextKeyService), this._disposables.add(e.onDidChangeFileSystemProviderRegistrations(() => {
            const r = this.get();
            this._isFileSystemResource.set(!!(r && e.hasProvider(r)));
          })), this._disposables.add(i.onModelAdded(r => {
            Xc(r.uri, this.get()) && this._setLangId();
          })), this._disposables.add(i.onModelLanguageChanged(r => {
            Xc(r.model.uri, this.get()) && this._setLangId();
          }));
        }
        dispose() {
          this._disposables.dispose();
        }
        _setLangId() {
          const t = this.get();
          if (!t) {
            this._langIdKey.set(null);
            return;
          }
          const e = this._modelService.getModel(t)?.getLanguageId() ?? this._languageService.guessLanguageIdByFilepathOrFirstLine(t);
          this._langIdKey.set(e);
        }
        set(t) {
          t = t ?? void 0, !Xc(this._value, t) && (this._value = t, this._contextKeyService.bufferChangeEvents(() => {
            this._resourceKey.set(t ? t.toString() : null), this._schemeKey.set(t ? t.scheme : null), this._filenameKey.set(t ? Ta(t) : null), this._dirnameKey.set(t ? this.uriToPath(Dc(t)) : null), this._pathKey.set(t ? this.uriToPath(t) : null), this._setLangId(), this._extensionKey.set(t ? n2(t) : null), this._hasResource.set(!!t), this._isFileSystemResource.set(t ? this._fileService.hasProvider(t) : !1);
          }));
        }
        uriToPath(t) {
          return t.scheme === Mt.file ? t.fsPath : t.path;
        }
        reset() {
          this._value = void 0, this._contextKeyService.bufferChangeEvents(() => {
            this._resourceKey.reset(), this._schemeKey.reset(), this._filenameKey.reset(), this._dirnameKey.reset(), this._pathKey.reset(), this._langIdKey.reset(), this._extensionKey.reset(), this._hasResource.reset(), this._isFileSystemResource.reset();
          });
        }
        get() {
          return this._value;
        }
      }, Ih.Scheme = new pn("resourceScheme", void 0, {
        type: "string",
        description: D(4345, null)
      }), Ih.Filename = new pn("resourceFilename", void 0, {
        type: "string",
        description: D(4346, null)
      }), Ih.Dirname = new pn("resourceDirname", void 0, {
        type: "string",
        description: D(4347, null)
      }), Ih.Path = new pn("resourcePath", void 0, {
        type: "string",
        description: D(4348, null)
      }), Ih.LangId = new pn("resourceLangId", void 0, {
        type: "string",
        description: D(4349, null)
      }), Ih.Resource = new pn("resource", void 0, {
        type: "URI",
        description: D(4350, null)
      }), Ih.Extension = new pn("resourceExtname", void 0, {
        type: "string",
        description: D(4351, null)
      }), Ih.HasResource = new pn("resourceSet", void 0, {
        type: "boolean",
        description: D(4352, null)
      }), Ih.IsFileSystemResource = new pn("isFileSystemResource", void 0, {
        type: "boolean",
        description: D(4353, null)
      }), Ih = Ae([F(0, Dr), F(1, Vr), F(2, Dh), F(3, ld)], Ih);
    }
  });
function qqf(t) {
  return typeof t == "string" && Cd.basename(rne(t)) === t && t.endsWith(ARe);
}
function mb0(t) {
  switch (t) {
    case Lg.LIGHT:
      return "light";
    case Lg.DARK:
      return "dark";
    case Lg.HIGH_CONTRAST_DARK:
      return "hc-dark";
    case Lg.HIGH_CONTRAST_LIGHT:
      return "hc-light";
    default:
      return "dark";
  }
}
function yCl(t, e) {
  const n = t.getColorTheme().getColor(e);
  if (n) return hs.Format.CSS.formatHex(n);
}
function fb0(t) {
  const e = mb0(t.getColorTheme().type),
    n = yCl(t, "button.background"),
    i = yCl(t, "editor.background"),
    r = yCl(t, "editor.foreground");
  return {
    kind: e,
    ...(n ? {
      primary: n
    } : {}),
    ...(i ? {
      editorBackground: i
    } : {}),
    ...(r ? {
      editorForeground: r
    } : {})
  };
}
function Ngs(t) {
  return typeof t == "number" && Number.isInteger(t) && t > 0;
}
function gb0(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  return Ngs(e.startLineNumber) && (e.startColumn === void 0 || Ngs(e.startColumn)) && (e.endLineNumber === void 0 || Ngs(e.endLineNumber)) && (e.endColumn === void 0 || Ngs(e.endColumn));
}
function vb0(t) {
  return {
    startLineNumber: t.startLineNumber,
    startColumn: t.startColumn ?? 1,
    endLineNumber: t.endLineNumber ?? t.startLineNumber,
    endColumn: t.endColumn ?? t.startColumn ?? 1
  };
}
var zqf,
  Vqf,
  Kqf,
  SCl,
  kCl,
  wCl,
  Lgs = L({
    "canvasNavigationCommands.js"() {
      "use strict";

      E(), _a(), pb(), Gl(), Rr(), ds(), SE(), Xi(), ao(), sh(), A2(), Hl(), nme(), g1(), fs(), ID(), ub0(), Mle(), DF(), wr(), $o(), Nd(), OE(), Gs(), kc(), BT(), Vi(), ug(), Oa(), ss(), Lt(), Wm(), F4(), zqf = "canvas.openAgentByConversationId", Vqf = "canvas.newComposerChat", Kqf = "canvas.openFileInWorkbench", SCl = "cursor.canvas.openVisibleInlinePreview", kCl = "canvas.openCloudSource", wCl = "canvas.deleteCloudSource", us.registerCommand(Pbd, t => {
        const e = t.get(M$);
        return fb0(e);
      }), us.registerCommand(kCl, async (t, e) => {
        if (!qqf(e)) return;
        const n = t.get(kr),
          i = t.get(yd),
          r = t.get(mr),
          s = await REt(n.getWorkspace(), i);
        await r.openEditor({
          resource: js(s, e),
          options: {
            pinned: !0
          }
        });
      }), us.registerCommand(wCl, async (t, e) => {
        if (!qqf(e)) return;
        const n = t.get(kr),
          i = t.get(yd),
          r = t.get(Vr),
          s = await REt(n.getWorkspace(), i);
        await r.del(js(s, e), {
          recursive: !1,
          useTrash: !1
        });
      }), us.registerCommand(zqf, async (t, e) => {
        if (typeof e != "string" || e.length === 0) return;
        if (t.get(cs).isGlass) {
          await t.get(sr).executeCommand("glass.openAgentById", e);
          return;
        }
        const i = t.get(no),
          r = t.get(E$);
        if (await i.getComposerHandleById(e)) {
          await r.openComposer({
            type: "local",
            id: e
          });
          return;
        }
        await r.openComposer({
          type: "background",
          id: e
        });
      }), us.registerCommand(Vqf, async (t, e, n) => {
        const i = t.get(Ni),
          r = t.get(Vr),
          s = t.get(cs),
          o = t.get(sr),
          a = t.get(ep);
        if (typeof e != "string" || e.length === 0) return;
        const l = rne(e);
        if (!M0e(l)) {
          i.warn(`[canvas] newComposerChat rejected non-managed path: ${e}`);
          return;
        }
        if (!(await cb0(l, r))) {
          i.warn(`[canvas] newComposerChat rejected invalid canvas path: ${e}`);
          return;
        }
        const c = typeof n == "string" && n.trim().length > 0 ? n.trim() : void 0;
        if (s.isGlass) {
          await o.executeCommand("glass.newComposerChat", l, c);
          return;
        }
        await a.newComposerChatWithReferencedCanvas(l, c);
      }), us.registerCommand(Kqf, async (t, e, n) => {
        const i = t.get(Ni),
          r = t.get(Vr),
          s = t.get(cs),
          o = t.get(sr),
          a = t.get(kr),
          l = t.get(mr),
          c = t.get(wa),
          u = t.get(r0),
          d = t.get($r),
          h = t.get(a5);
        if (typeof e != "string") return;
        const p = e.trim();
        if (p.length === 0) return;
        if (n != null && !gb0(n)) {
          i.warn(`[canvas] openFile rejected invalid selection for path: ${p}`);
          return;
        }
        const f = n != null ? vb0(n) : void 0;
        if (s.isGlass) {
          await o.executeCommand("glass.openFileInStableTab", {
            path: p,
            ...(f !== void 0 ? {
              selection: f
            } : {})
          });
          return;
        }
        const g = a.resolveRelativePath(p);
        if (M0e(g.fsPath)) {
          await h.openCanvasPath(g.fsPath);
          return;
        }
        await eia({
          uri: f !== void 0 ? PZ(g, f) : g,
          services: {
            fileService: r,
            editorService: l,
            editorGroupsService: c,
            prettyDialogService: u,
            notificationService: d,
            workspaceContextService: a
          },
          preserveFocus: !0
        });
      }), Ht(class extends ln {
        constructor() {
          super({
            id: SCl,
            title: xt(4921, "Open visible inline canvas preview"),
            category: Zi.View,
            f1: !0,
            keybinding: {
              primary: dt.CtrlCmd | Xe.Enter,
              weight: 601,
              when: ft.and(erf, BA.toNegated())
            }
          });
        }
        async run(e) {
          const n = o3k();
          typeof n != "string" || n.length === 0 || (await e.get(a5).openCanvasPath(n));
        }
      });
    }
  });
function _b0(t) {
  return t === "CANVAS_VISIBILITY_PRIVATE" ? "private" : t === "CANVAS_VISIBILITY_TEAM_VIEW" ? "team-view" : t === "CANVAS_VISIBILITY_PUBLIC" ? "public" : null;
}
function bb0(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function yb0(t) {
  if (!bb0(t)) return null;
  const e = _b0(t.visibility);
  return e === null || typeof t.canShareToTeam != "boolean" ? null : {
    visibility: e,
    canShareToTeam: t.canShareToTeam
  };
}
var Sb0 = L({
  "cloudCanvasShare.js"() {
    "use strict";

    E();
  }
});
function kb0(t) {
  return t.length >= 2 && t[0] === 31 && t[1] === 139;
}
function JPn(t) {
  if (!(!Pes(t.storeId) || !kCi(t.canvasId))) return {
    storeId: t.storeId,
    canvasId: t.canvasId.toLowerCase()
  };
}
function bTe(t) {
  return `${t.storeId}/${t.canvasId}`;
}
function yTe(t) {
  const e = t.indexOf("/");
  if (!(e <= 0)) return JPn({
    storeId: t.slice(0, e),
    canvasId: t.slice(e + 1)
  });
}
function s9e(t) {
  const e = Jqf.exec(t.replace(/\\/g, "/"))?.[2];
  return e === void 0 ? void 0 : {
    canvasId: e.toLowerCase()
  };
}
function wb0(t) {
  const e = ezf.exec(t.replace(/\\/g, "/"))?.[1];
  return e === void 0 ? void 0 : {
    canvasId: e.toLowerCase()
  };
}
function Yqf(t) {
  const e = yTe(t);
  if (e !== void 0) return {
    kind: "address",
    address: e
  };
  const n = (s9e(t) ?? wb0(t))?.canvasId;
  return n === void 0 ? void 0 : {
    kind: "canvasId",
    canvasId: n
  };
}
function Ogs(t) {
  return yTe(t) !== void 0 || s9e(t) !== void 0;
}
function o9e(t) {
  const e = yTe(t)?.canvasId ?? s9e(t)?.canvasId;
  return e === void 0 ? void 0 : `cloud-canvas-id:${e}`;
}
function Xqf(t) {
  return st.from({
    scheme: Fgs,
    authority: t.storeId,
    path: `/${t.canvasId}`
  });
}
function Cb0(t) {
  const e = Xqf(t);
  return {
    path: bTe(t),
    resource: e,
    preview: {
      kind: "bundle",
      path: bTe(t),
      resource: e
    }
  };
}
function Tb0(t, e) {
  return {
    path: bTe(t),
    resource: e.sourcePath === void 0 ? Xqf(t) : st.file(e.sourcePath),
    preview: {
      kind: "bundle",
      path: e.bundlePath,
      resource: st.file(e.bundlePath)
    }
  };
}
var CMe,
  Qqf,
  Fgs,
  Bgs,
  Ugs,
  Zqf,
  Jqf,
  ezf,
  STe = L({
    "cloudCanvas.js"() {
      "use strict";

      E(), _a(), zo(), Da(), Sn(), CMe = "cloud_canvas_skill", Qqf = 5e6, Fgs = "cursor-cloud-canvas", Bgs = "source.canvas.tsx", Ugs = "canvas.bundle.gz", Zqf = "canvas.json", Jqf = /(?:^|\/)([^/]+)\/files\/canvases\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/source\.canvas\.tsx$/i, ezf = new RegExp(`^${NI(`${dve}/${dti}/${Amn}/`)}([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})/${NI(Bgs)}$`);
    }
  });
function Eb0(t) {
  if (t === null || typeof t != "object") return {};
  const e = Reflect.get(t, "copyToClipboard");
  return typeof e == "boolean" ? {
    copyToClipboard: e
  } : {};
}
function Ib0(t) {
  const e = t.get(Pr),
    n = t.get(ts),
    i = t.get(fb);
  return jgs({
    experimentService: e,
    cursorAuthenticationService: n,
    adminSettingsService: i
  });
}
function jgs({
  experimentService: t,
  cursorAuthenticationService: e,
  adminSettingsService: n
}) {
  if (Rl.localMode) return {
    valid: !1,
    reason: "Share feature is not available in local mode."
  };
  if (!t.checkFeatureGate("shared_canvases", {
    disableExposureLog: !0
  })) return {
    valid: !1,
    reason: "This feature is not available."
  };
  const i = e.membershipType();
  if (i === Ur.FREE || i === Ur.FREE_TRIAL) return {
    valid: !1,
    reason: "Share feature is only available for Pro, Business, and Enterprise users."
  };
  if (e.granularPrivacyModeRawEnum() === uu.NO_STORAGE) return {
    valid: !1,
    reason: "Share feature requires data storage. Please adjust your privacy settings to enable sharing."
  };
  const s = e.getTeamId(),
    o = n.getCached().sharedCanvasSettings;
  return s !== void 0 && o?.enabled !== !0 ? {
    valid: !1,
    reason: "Shared canvases are disabled for your team."
  } : {
    valid: !0,
    teamId: s
  };
}
function xb0(t) {
  if (!(t instanceof Error)) return;
  const e = t.message.trim();
  if (e.length === 0) return;
  const n = e.replace(/^\[[^\]]+\]\s*/, "").trim();
  if (n.length !== 0 && n !== "Canvas server provider is not registered") return n;
}
var $gs = L({
    "shareCanvasUtils.js"() {
      "use strict";

      E(), ym(), Rs(), Jy(), bs(), Hm(), aI();
    }
  }),
  tzf,
  Ab0 = L({
    "canvasUrlResolver.js"() {
      "use strict";

      E(), Ve(), eds(), tzf = class extends at {
        constructor(t, e, n, i) {
          super(), this.environmentService = t, this.remoteAuthorityResolverService = e, this.tunnelService = n, this.structuredLogService = i, this.canvasTunnels = new Map();
        }
        dispose() {
          for (const {
            tunnel: t
          } of this.canvasTunnels.values()) t.dispose();
          this.canvasTunnels.clear(), super.dispose();
        }
        async disposeCanvasTunnel(t) {
          const e = this.canvasTunnels.get(t);
          this.canvasTunnels.delete(t), e && (await e.tunnel.dispose());
        }
        async getCanvasTunnel(t, e) {
          const n = e.hostname,
            i = Number(e.port),
            r = `${n}:${i}`,
            s = this.canvasTunnels.get(t);
          if (s && s.endpointKey === r) return s.tunnel;
          s && (await s.tunnel.dispose(), this.canvasTunnels.delete(t));
          const o = this.environmentService.remoteAuthority,
            a = o ? {
              getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(o)).authority
            } : void 0;
          let l = await this.tunnelService.getExistingTunnel(n, i);
          if ((!l || typeof l == "string") && (l = await this.tunnelService.openTunnel(a, n, i)), !l || typeof l == "string") throw new Error(typeof l == "string" ? l : "Canvas tunnel is unavailable");
          return this.canvasTunnels.set(t, {
            endpointKey: r,
            tunnel: l
          }), l;
        }
        async getCanvasUrl(t, e) {
          if (!this.environmentService.remoteAuthority) return e;
          const n = new URL(e);
          try {
            const i = await this.getCanvasTunnel(t, n),
              r = i.localAddress.startsWith("http") ? i.localAddress : `${n.protocol}//${i.localAddress}`;
            return this.structuredLogService && tMe(this.structuredLogService, "Canvas tunnel resolved", {
              canvasId: t
            }), new URL(n.pathname + n.search, r).toString();
          } catch (i) {
            throw this.structuredLogService && VD(this.structuredLogService, "Canvas tunnel resolution failed", {
              canvasId: t,
              error: i instanceof Error ? i.message : String(i)
            }), i;
          }
        }
      };
    }
  }),
  Hgs,
  kTe,
  nzf,
  CCl = L({
    "canvasEditorInput.js"() {
      "use strict";

      E(), qt(), Sn(), BO(), vs(), ID(), STe(), Hgs = class jir extends MA {
        constructor(e, n) {
          super(), this._previewEpoch = 0, this._onDidChangePreviewEpoch = this._register(new Ze()), this.onDidChangePreviewEpoch = this._onDidChangePreviewEpoch.event, this.canvasPath = e, this.ownerAgentId = n?.ownerAgentId, this.sourceResource = n?.sourceResource, this.cloudCanvasAddress = n?.cloudCanvasAddress, this._cloudCanvasTitle = n?.cloudCanvasTitle, this.resource = n?.cloudCanvasAddress !== void 0 ? st.from({
            scheme: "cursor-canvas",
            path: `__cloud__/${bTe(n.cloudCanvasAddress)}`
          }) : st.from({
            scheme: "cursor-canvas",
            authority: n?.ownerAgentId,
            path: e ?? "__welcome__"
          });
        }
        get typeId() {
          return jir.TypeID;
        }
        get previewEpoch() {
          return this._previewEpoch;
        }
        bumpPreviewEpoch() {
          this._previewEpoch++, this._onDidChangePreviewEpoch.fire();
        }
        get editorId() {
          return jir.EditorID;
        }
        get cloudCanvasTitle() {
          return this._cloudCanvasTitle;
        }
        setCloudCanvasTitle(e) {
          const n = e?.trim() || void 0;
          this.cloudCanvasAddress === void 0 || this._cloudCanvasTitle === n || (this._cloudCanvasTitle = n, this._onDidChangeLabel.fire());
        }
        getName() {
          return this._cloudCanvasTitle !== void 0 ? this._cloudCanvasTitle : this.cloudCanvasAddress !== void 0 ? "Canvas" : this.canvasPath ? oit(this.canvasPath) : "Canvas";
        }
        getIcon() {
          return yt.brush;
        }
        get capabilities() {
          return 2;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: jir.EditorID
            }
          };
        }
        get cloudIdentity() {
          return this.cloudCanvasAddress !== void 0 ? o9e(bTe(this.cloudCanvasAddress)) : this.canvasPath === void 0 ? void 0 : o9e(this.canvasPath);
        }
        matches(e) {
          if (e instanceof jir) {
            const n = this.cloudIdentity,
              i = e.cloudIdentity;
            return n !== void 0 || i !== void 0 ? n !== void 0 && n === i && e.ownerAgentId === this.ownerAgentId : e.canvasPath === this.canvasPath && e.ownerAgentId === this.ownerAgentId;
          }
          return super.matches(e);
        }
      }, Hgs.TypeID = "workbench.input.canvas", Hgs.EditorID = "workbench.editor.canvas", kTe = Hgs, nzf = class {
        canSerialize(t) {
          return t instanceof kTe;
        }
        serialize(t) {
          if (t instanceof kTe) return JSON.stringify({
            canvasPath: t.canvasPath,
            ownerAgentId: t.ownerAgentId,
            sourceResource: t.sourceResource?.toString(),
            cloudCanvasAddress: t.cloudCanvasAddress ? bTe(t.cloudCanvasAddress) : void 0,
            cloudCanvasTitle: t.cloudCanvasTitle
          });
        }
        deserialize(t, e) {
          try {
            const n = JSON.parse(e),
              i = n.cloudCanvasAddress ? yTe(n.cloudCanvasAddress) : void 0;
            return new kTe(n.canvasPath, {
              ownerAgentId: n.ownerAgentId,
              sourceResource: n.sourceResource ? st.parse(n.sourceResource) : void 0,
              cloudCanvasAddress: i,
              cloudCanvasTitle: i !== void 0 ? n.cloudCanvasTitle : void 0
            });
          } catch {
            return;
          }
        }
      };
    }
  });
async function Rb0(t, e) {
  try {
    let n = t.getProvider(e.scheme);
    if (n === void 0 && (await t.activateProvider(e.scheme), n = t.getProvider(e.scheme)), n === void 0) throw new Error(`No filesystem provider for ${e.scheme}`);
    const i = await n.readdir(e),
      r = await Promise.all(i.filter(([s, o]) => (o & R6.Directory) === 0 && s.endsWith(ARe)).map(async ([s]) => {
        const o = js(e, s);
        try {
          const a = await n.stat(o);
          return {
            name: oit(s),
            lastModifiedAt: a.mtime,
            file: oyn(o),
            origin: "local"
          };
        } catch {
          return;
        }
      }));
    return Wgs(r);
  } catch (n) {
    return aM(n) === 1 ? {
      status: "ready",
      entries: []
    } : {
      status: "unavailable"
    };
  }
}
async function Pb0({
  fileService: t,
  bundleDirectory: e,
  sourceDirectory: n,
  signal: i
}) {
  try {
    i?.throwIfAborted();
    let r = t.getProvider(e.scheme);
    if (r === void 0 && (await t.activateProvider(e.scheme), i?.throwIfAborted(), r = t.getProvider(e.scheme)), r === void 0) throw new Error(`No filesystem provider for ${e.scheme}`);
    const s = await r.readdir(e);
    i?.throwIfAborted();
    const o = await Promise.all(s.filter(([a, l]) => (l & R6.Directory) === 0 && Vmh(a)).map(async ([a]) => {
      i?.throwIfAborted();
      const l = js(e, a),
        c = Ymh(a);
      if (c !== void 0) try {
        const u = await r.stat(l);
        i?.throwIfAborted();
        const d = js(n, c);
        return {
          name: oit(c),
          lastModifiedAt: u.mtime,
          file: oyn(d, {
            kind: "bundle",
            resource: l
          }),
          origin: "cloud"
        };
      } catch {
        return;
      }
    }));
    return i?.throwIfAborted(), Wgs(o);
  } catch (r) {
    return i?.throwIfAborted(), aM(r) === 1 ? {
      status: "ready",
      entries: []
    } : {
      status: "unavailable"
    };
  }
}
function Wgs(t) {
  return {
    status: "ready",
    entries: t.filter(n => n !== void 0).sort((n, i) => i.lastModifiedAt - n.lastModifiedAt || n.name.localeCompare(i.name))
  };
}
function Mb0(t) {
  try {
    const e = JSON.parse(t);
    if (e === null || typeof e != "object" || Array.isArray(e)) return {};
    const n = e,
      i = typeof n.title == "string" && n.title.trim().length > 0 ? n.title.trim() : void 0,
      r = typeof n.updatedAt == "string" ? Date.parse(n.updatedAt) : NaN;
    return {
      ...(i !== void 0 ? {
        title: i
      } : {}),
      ...(Number.isFinite(r) ? {
        updatedAt: r
      } : {})
    };
  } catch {
    return {};
  }
}
async function Db0({
  fileService: t,
  canvasesDir: e,
  signal: n
}) {
  try {
    n?.throwIfAborted();
    let i = t.getProvider(e.scheme);
    if (i === void 0 && (await t.activateProvider(e.scheme), n?.throwIfAborted(), i = t.getProvider(e.scheme)), i === void 0) throw new Error(`No filesystem provider for ${e.scheme}`);
    const r = await i.readdir(e);
    n?.throwIfAborted();
    const s = await Promise.all(r.filter(([o, a]) => (a & R6.Directory) !== 0).map(async ([o]) => {
      if (n?.throwIfAborted(), !kCi(o)) return;
      const a = js(e, o),
        l = js(a, Bgs);
      try {
        const c = await i.stat(l);
        if ((c.type & R6.File) === 0) return;
        const u = js(a, Ugs);
        let d = c.mtime;
        try {
          const g = await i.stat(u);
          (g.type & R6.File) !== 0 && (d = Math.max(d, g.mtime));
        } catch {}
        const h = {
            kind: "bundle",
            resource: u
          },
          p = js(a, Zqf);
        let f;
        try {
          const g = await t.readFile(p, {
              length: szf
            }),
            _ = Mb0(g.value.toString());
          f = _.title, _.updatedAt !== void 0 && (d = Math.max(d, _.updatedAt));
        } catch {}
        return {
          name: f ?? "Untitled Canvas",
          lastModifiedAt: d,
          file: oyn(l, h),
          origin: "cloud"
        };
      } catch {
        return;
      }
    }));
    return n?.throwIfAborted(), Wgs(s);
  } catch (i) {
    return n?.throwIfAborted(), aM(i) === 1 ? {
      status: "ready",
      entries: []
    } : {
      status: "unavailable"
    };
  }
}
function Nb0(t, e) {
  if (t.status !== "ready") return e;
  if (e.status !== "ready") return t;
  const n = new Set(),
    i = new Map();
  for (const a of e.entries) {
    const l = yTe(a.file.path);
    l !== void 0 && i.set(l.canvasId, a);
  }
  let r = !1;
  const s = t.entries.map(a => {
      const l = s9e(a.file.path);
      if (l === void 0) return a;
      n.add(l.canvasId);
      const c = i.get(l.canvasId);
      return c === void 0 || c.lastModifiedAt <= a.lastModifiedAt ? a : (r = !0, {
        ...a,
        lastModifiedAt: c.lastModifiedAt
      });
    }),
    o = e.entries.filter(a => {
      const l = yTe(a.file.path);
      return l === void 0 || !n.has(l.canvasId);
    });
  return o.length === 0 && !r ? t : Wgs([...s, ...o]);
}
function Lb0(t, e) {
  if (t.status !== "ready") return !1;
  const n = o9e(e.file.path);
  return n === void 0 ? !1 : t.entries.some(i => o9e(i.file.path) === n);
}
function izf(t, e) {
  if (t.status !== "ready") return;
  const n = e.toLowerCase();
  for (const i of t.entries) {
    const r = yTe(i.file.path);
    if (r?.canvasId === n) return r;
  }
}
function Ob0(t) {
  const e = JPn({
    storeId: t.storeId,
    canvasId: t.canvasId
  });
  if (e === void 0) return;
  const n = Date.parse(t.updatedAt);
  if (!Number.isFinite(n)) return;
  const i = t.title?.trim();
  return {
    name: i !== void 0 && i.length > 0 ? i : "Untitled Canvas",
    lastModifiedAt: n,
    file: Cb0(e),
    origin: "cloud"
  };
}
function Fb0(t, e) {
  return e === void 0 ? t : t.adoptedRevision === void 0 ? {
    adoptedRevision: e,
    epoch: t.epoch
  } : e > t.adoptedRevision ? {
    adoptedRevision: e,
    epoch: t.epoch + 1
  } : t;
}
function Bb0(t, e) {
  if (!(e === void 0 || t.status !== "ready")) for (const n of t.entries) {
    const i = yTe(n.file.path);
    if (i !== void 0 && i.storeId === e.storeId && i.canvasId === e.canvasId || s9e(n.file.path)?.canvasId === e.canvasId) return n.lastModifiedAt;
  }
}
function TCl(t, e) {
  return t.status === "ready" || e.status === "ready" ? {
    status: "ready",
    entries: [...(t.status === "ready" ? t.entries : []), ...(e.status === "ready" ? e.entries : [])].sort((i, r) => r.lastModifiedAt - i.lastModifiedAt || i.name.localeCompare(r.name))
  } : t.status === "loading" || e.status === "loading" ? a9e : {
    status: "unavailable"
  };
}
function ECl(t, e, n) {
  if (t.status !== e.status) return !1;
  switch (t.status) {
    case "loading":
      return !0;
    case "unavailable":
      return e.status === "unavailable";
    case "ready":
      return e.status === "ready" && t.entries.length === e.entries.length && t.entries.every((i, r) => {
        const s = e.entries[r];
        return i.name === s.name && i.lastModifiedAt === s.lastModifiedAt && i.origin === s.origin && i.file.preview.kind === s.file.preview.kind && n.extUri.isEqual(i.file.resource, s.file.resource) && n.extUri.isEqual(i.file.preview.resource, s.file.preview.resource);
      });
    default:
      return t;
  }
}
function rzf(t) {
  return "snapshot" in t ? t : {
    snapshot: t,
    shouldBackoff: !1
  };
}