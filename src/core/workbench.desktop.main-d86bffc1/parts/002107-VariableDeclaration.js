var Ry,
  eEt,
  u2e,
  bpe,
  HYt,
  kcr,
  d2e,
  yrt,
  PBo,
  MUn,
  _T,
  nI,
  LBo,
  OZh,
  WYt,
  wcr,
  NBo,
  DUn,
  FEe,
  FZh,
  Ccr,
  OBo,
  FBo,
  Srt,
  Tcr,
  Uv,
  krt,
  Ecr,
  sj,
  une,
  BBo,
  GYt,
  BZh,
  UZh,
  Iye,
  oj,
  $Zh,
  tEt,
  UBo,
  $Bo,
  jYt,
  $$e,
  H$e,
  HZh,
  Tz,
  Icr,
  WZh,
  HBo,
  ype,
  nEt,
  xye,
  BEe,
  GZh,
  iEt,
  VYt,
  WBo,
  PUn,
  Spe,
  xcr,
  h2e,
  jZh,
  LUn,
  W$e,
  VZh,
  wrt,
  Crt,
  p2e,
  Trt,
  qYt,
  bT,
  qZh,
  Ru,
  Id = W({
    "contextkeys.js"() {
      "use strict";

      I(), we(), hi(), Ui(), El(), Gl(), ut(), dn(), Wi(), Nc(), Ry = new Mt("workbenchState", void 0, {
        type: "string",
        description: k(4280, null)
      }), eEt = new Mt("workspaceFolderCount", 0, k(4281, null)), u2e = new Mt("openFolderWorkspaceSupport", !0, !0), bpe = new Mt("enterMultiRootWorkspaceSupport", !0, !0), HYt = new Mt("emptyWorkspaceSupport", !0, !0), kcr = new Mt("dirtyWorkingCopies", !1, k(4282, null)), d2e = new Mt("remoteName", "", k(4283, null)), yrt = new Mt("virtualWorkspace", "", k(4284, null)), PBo = new Mt("temporaryWorkspace", !1, k(4285, null)), MUn = new Mt("isFullscreen", !1, k(4286, null)), _T = new Mt("isAuxiliaryWindowFocusedContext", !1, k(4287, null)), nI = new Mt("isGlass", !1, k(4288, null)), LBo = new Mt("hasWebFileSystemAccess", !1, !0), OZh = new Mt("embedderIdentifier", void 0, k(4289, null)), WYt = new Mt("activeEditorIsDirty", !1, k(4290, null)), wcr = new Mt("activeEditorIsNotPreview", !1, k(4291, null)), NBo = new Mt("activeEditorIsFirstInGroup", !1, k(4292, null)), DUn = new Mt("activeEditorIsLastInGroup", !1, k(4293, null)), FEe = new Mt("activeEditorIsPinned", !1, k(4294, null)), FZh = new Mt("activeEditorIsReadonly", !1, k(4295, null)), Ccr = new Mt("activeCompareEditorCanSwap", !1, k(4296, null)), OBo = new Mt("activeEditorCanToggleReadonly", !0, k(4297, null)), FBo = new Mt("activeEditorCanRevert", !1, k(4298, null)), Srt = new Mt("activeEditorCanSplitInGroup", !0), Tcr = new Mt("activeEditorIsReviewChanges", !1, k(4299, null)), Uv = new Mt("activeEditor", null, {
        type: "string",
        description: k(4300, null)
      }), krt = new Mt("activeEditorAvailableEditorIds", "", k(4301, null)), Ecr = new Mt("textCompareEditorVisible", !1, k(4302, null)), sj = new Mt("textCompareEditorActive", !1, k(4303, null)), une = new Mt("sideBySideEditorActive", !1, k(4304, null)), BBo = new Mt("groupEditorsCount", 0, k(4305, null)), GYt = new Mt("activeEditorGroupEmpty", !1, k(4306, null)), BZh = new Mt("activeEditorGroupIndex", 0, k(4307, null)), UZh = new Mt("activeEditorGroupLast", !1, k(4308, null)), Iye = new Mt("activeEditorGroupLocked", !1, k(4309, null)), oj = new Mt("multipleEditorGroups", !1, k(4310, null)), $Zh = oj.toNegated(), tEt = new Mt("multipleEditorsSelectedInGroup", !1, k(4311, null)), UBo = new Mt("twoEditorsSelectedInGroup", !1, k(4312, null)), $Bo = new Mt("SelectedEditorsInGroupFileOrUntitledResourceContextKey", !0, k(4313, null)), jYt = new Mt("editorPartMultipleEditorGroups", !1, k(4314, null)), $$e = new Mt("editorPartMaximizedEditorGroup", !1, k(4315, null)), H$e = new Mt("isAuxiliaryEditorPart", !1, k(4316, null)), HZh = new Mt("editorIsOpen", !1, k(4317, null)), Tz = new Mt("inZenMode", !1, k(4318, null)), Icr = new Mt("isCenteredLayout", !1, k(4319, null)), WZh = new Mt("splitEditorsVertically", !1, k(4320, null)), HBo = new Mt("mainEditorAreaVisible", !0, k(4321, null)), ype = new Mt("agentChatMaximized", !1, k(4322, null)), nEt = new Mt("editorTabsVisible", !0, k(4323, null)), xye = new Mt("sideBarVisible", !1, k(4324, null)), BEe = new Mt("sideBarFocus", !1, k(4325, null)), GZh = new Mt("activeViewlet", "", k(4326, null)), iEt = new Mt("statusBarFocused", !1, k(4327, null)), VYt = new Mt("titleBarStyle", "custom", k(4328, null)), WBo = new Mt("titleBarVisible", !1, k(4329, null)), PUn = new Mt("bannerFocused", !1, k(4330, null)), Spe = new Mt("notificationFocus", !0, k(4331, null)), xcr = new Mt("notificationCenterVisible", !1, k(4332, null)), h2e = new Mt("notificationToastsVisible", !1, k(4333, null)), jZh = new Mt("activeAuxiliary", "", k(4334, null)), LUn = new Mt("auxiliaryBarFocus", !1, k(4335, null)), W$e = new Mt("auxiliaryBarVisible", !1, k(4336, null)), VZh = new Mt("activePanel", "", k(4337, null)), wrt = new Mt("panelFocus", !1, k(4338, null)), Crt = new Mt("panelPosition", "bottom", k(4339, null)), p2e = new Mt("panelAlignment", "center", k(4340, null)), Trt = new Mt("panelVisible", !1, k(4341, null)), qYt = new Mt("panelMaximized", !1, k(4342, null)), bT = new Mt("focusedView", "", k(4343, null)), qZh = new Mt("documentBodyFocused", !1, k(4344, null)), Ru = class {
        constructor(e, t, n, i) {
          this._contextKeyService = e, this._fileService = t, this._languageService = n, this._modelService = i, this._disposables = new We(), this._schemeKey = Ru.Scheme.bindTo(this._contextKeyService), this._filenameKey = Ru.Filename.bindTo(this._contextKeyService), this._dirnameKey = Ru.Dirname.bindTo(this._contextKeyService), this._pathKey = Ru.Path.bindTo(this._contextKeyService), this._langIdKey = Ru.LangId.bindTo(this._contextKeyService), this._resourceKey = Ru.Resource.bindTo(this._contextKeyService), this._extensionKey = Ru.Extension.bindTo(this._contextKeyService), this._hasResource = Ru.HasResource.bindTo(this._contextKeyService), this._isFileSystemResource = Ru.IsFileSystemResource.bindTo(this._contextKeyService), this._disposables.add(t.onDidChangeFileSystemProviderRegistrations(() => {
            const r = this.get();
            this._isFileSystemResource.set(!!(r && t.hasProvider(r)));
          })), this._disposables.add(i.onModelAdded(r => {
            xc(r.uri, this.get()) && this._setLangId();
          })), this._disposables.add(i.onModelLanguageChanged(r => {
            xc(r.model.uri, this.get()) && this._setLangId();
          }));
        }
        dispose() {
          this._disposables.dispose();
        }
        _setLangId() {
          const e = this.get();
          if (!e) {
            this._langIdKey.set(null);
            return;
          }
          const t = this._modelService.getModel(e)?.getLanguageId() ?? this._languageService.guessLanguageIdByFilepathOrFirstLine(e);
          this._langIdKey.set(t);
        }
        set(e) {
          e = e ?? void 0, !xc(this._value, e) && (this._value = e, this._contextKeyService.bufferChangeEvents(() => {
            this._resourceKey.set(e ? e.toString() : null), this._schemeKey.set(e ? e.scheme : null), this._filenameKey.set(e ? _o(e) : null), this._dirnameKey.set(e ? this.uriToPath(fl(e)) : null), this._pathKey.set(e ? this.uriToPath(e) : null), this._setLangId(), this._extensionKey.set(e ? o1(e) : null), this._hasResource.set(!!e), this._isFileSystemResource.set(e ? this._fileService.hasProvider(e) : !1);
          }));
        }
        uriToPath(e) {
          return e.scheme === ft.file ? e.fsPath : e.path;
        }
        reset() {
          this._value = void 0, this._contextKeyService.bufferChangeEvents(() => {
            this._resourceKey.reset(), this._schemeKey.reset(), this._filenameKey.reset(), this._dirnameKey.reset(), this._pathKey.reset(), this._langIdKey.reset(), this._extensionKey.reset(), this._hasResource.reset(), this._isFileSystemResource.reset();
          });
        }
        get() {
          return this._value;
        }
      }, Ru.Scheme = new Mt("resourceScheme", void 0, {
        type: "string",
        description: k(4345, null)
      }), Ru.Filename = new Mt("resourceFilename", void 0, {
        type: "string",
        description: k(4346, null)
      }), Ru.Dirname = new Mt("resourceDirname", void 0, {
        type: "string",
        description: k(4347, null)
      }), Ru.Path = new Mt("resourcePath", void 0, {
        type: "string",
        description: k(4348, null)
      }), Ru.LangId = new Mt("resourceLangId", void 0, {
        type: "string",
        description: k(4349, null)
      }), Ru.Resource = new Mt("resource", void 0, {
        type: "URI",
        description: k(4350, null)
      }), Ru.Extension = new Mt("resourceExtname", void 0, {
        type: "string",
        description: k(4351, null)
      }), Ru.HasResource = new Mt("resourceSet", void 0, {
        type: "boolean",
        description: k(4352, null)
      }), Ru.IsFileSystemResource = new Mt("isFileSystemResource", void 0, {
        type: "boolean",
        description: k(4353, null)
      }), Ru = re([C(0, Tn), C(1, Mi), C(2, gc), C(3, yc)], Ru);
    }
  });
function zZh(e) {
  return typeof e == "string" && su.basename(jV(e)) === e && e.endsWith(w0e);
}
function M$_(e) {
  switch (e) {
    case ef.LIGHT:
      return "light";
    case ef.DARK:
      return "dark";
    case ef.HIGH_CONTRAST_DARK:
      return "hc-dark";
    case ef.HIGH_CONTRAST_LIGHT:
      return "hc-light";
    default:
      return "dark";
  }
}
function GBo(e, t) {
  const n = e.getColorTheme().getColor(t);
  if (n) return Ri.Format.CSS.formatHex(n);
}
function D$_(e) {
  const t = M$_(e.getColorTheme().type),
    n = GBo(e, "button.background"),
    i = GBo(e, "editor.background"),
    r = GBo(e, "editor.foreground");
  return {
    kind: t,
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
function Acr(e) {
  return typeof e == "number" && Number.isInteger(e) && e > 0;
}
function P$_(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return Acr(t.startLineNumber) && (t.startColumn === void 0 || Acr(t.startColumn)) && (t.endLineNumber === void 0 || Acr(t.endLineNumber)) && (t.endColumn === void 0 || Acr(t.endColumn));
}
function L$_(e) {
  return {
    startLineNumber: e.startLineNumber,
    startColumn: e.startColumn ?? 1,
    endLineNumber: e.endLineNumber ?? e.startLineNumber,
    endColumn: e.endColumn ?? e.startColumn ?? 1
  };
}
var KZh,
  YZh,
  XZh,
  jBo,
  VBo,
  qBo,
  Rcr = W({
    "canvasNavigationCommands.js"() {
      "use strict";

      I(), Sc(), Tm(), ga(), Ui(), wi(), yC(), Xn(), jr(), Tu(), UR(), rl(), JG(), Ty(), Wi(), S2(), R$_(), f2e(), w4(), di(), $i(), Gc(), WR(), tr(), lo(), iT(), dn(), Id(), Hr(), ni(), ut(), Uu(), T8(), KZh = "canvas.openAgentByConversationId", YZh = "canvas.newComposerChat", XZh = "canvas.openFileInWorkbench", jBo = "cursor.canvas.openVisibleInlinePreview", VBo = "canvas.openCloudSource", qBo = "canvas.deleteCloudSource", xi.registerCommand(Dcl, e => {
        const t = e.get(OF);
        return D$_(t);
      }), xi.registerCommand(VBo, async (e, t) => {
        if (!zZh(t)) return;
        const n = e.get(ei),
          i = e.get(ql),
          r = e.get(hn),
          s = await Vzt(n.getWorkspace(), i);
        await r.openEditor({
          resource: Zr(s, t),
          options: {
            pinned: !0
          }
        });
      }), xi.registerCommand(qBo, async (e, t) => {
        if (!zZh(t)) return;
        const n = e.get(ei),
          i = e.get(ql),
          r = e.get(Mi),
          s = await Vzt(n.getWorkspace(), i);
        await r.del(Zr(s, t), {
          recursive: !1,
          useTrash: !1
        });
      }), xi.registerCommand(KZh, async (e, t) => {
        if (typeof t != "string" || t.length === 0) return;
        if (e.get(nr).isGlass) {
          await e.get(Wn).executeCommand("glass.openAgentById", t);
          return;
        }
        const i = e.get(Qs),
          r = e.get(LN);
        if (await i.getComposerHandleById(t)) {
          await r.openComposer({
            type: "local",
            id: t
          });
          return;
        }
        await r.openComposer({
          type: "background",
          id: t
        });
      }), xi.registerCommand(YZh, async (e, t, n) => {
        const i = e.get(Gn),
          r = e.get(Mi),
          s = e.get(nr),
          o = e.get(Wn),
          a = e.get(Hh);
        if (typeof t != "string" || t.length === 0) return;
        const c = jV(t);
        if (!Vue(c)) {
          i.warn(`[canvas] newComposerChat rejected non-managed path: ${t}`);
          return;
        }
        if (!(await A$_(c, r))) {
          i.warn(`[canvas] newComposerChat rejected invalid canvas path: ${t}`);
          return;
        }
        const l = typeof n == "string" && n.trim().length > 0 ? n.trim() : void 0;
        if (s.isGlass) {
          await o.executeCommand("glass.newComposerChat", c, l);
          return;
        }
        await a.newComposerChatWithReferencedCanvas(c, l);
      }), xi.registerCommand(XZh, async (e, t, n) => {
        const i = e.get(Gn),
          r = e.get(Mi),
          s = e.get(nr),
          o = e.get(Wn),
          a = e.get(ei),
          c = e.get(hn),
          l = e.get(ys),
          u = e.get(m0),
          h = e.get(pi),
          p = e.get(yH);
        if (typeof t != "string") return;
        const g = t.trim();
        if (g.length === 0) return;
        if (n != null && !P$_(n)) {
          i.warn(`[canvas] openFile rejected invalid selection for path: ${g}`);
          return;
        }
        const f = n != null ? L$_(n) : void 0;
        if (s.isGlass) {
          await o.executeCommand("glass.openFileInStableTab", {
            path: g,
            ...(f !== void 0 ? {
              selection: f
            } : {})
          });
          return;
        }
        const v = a.resolveRelativePath(g);
        if (Vue(v.fsPath)) {
          await p.openCanvasPath(v.fsPath);
          return;
        }
        await Vgs({
          uri: f !== void 0 ? q3(v, f) : v,
          services: {
            fileService: r,
            editorService: c,
            editorGroupsService: l,
            prettyDialogService: u,
            notificationService: h,
            workspaceContextService: a
          },
          preserveFocus: !0
        });
      }), Ye(class extends vt {
        constructor() {
          super({
            id: jBo,
            title: De(4921, "Open visible inline canvas preview"),
            category: Kn.View,
            f1: !0,
            keybinding: {
              primary: Me.CtrlCmd | ve.Enter,
              weight: 601,
              when: he.and(cdh, nI.toNegated())
            }
          });
        }
        async run(t) {
          const n = bs_();
          typeof n != "string" || n.length === 0 || (await t.get(yH).openCanvasPath(n));
        }
      });
    }
  });
function N$_(e) {
  return e === "CANVAS_VISIBILITY_PRIVATE" ? "private" : e === "CANVAS_VISIBILITY_TEAM_VIEW" ? "team-view" : e === "CANVAS_VISIBILITY_PUBLIC" ? "public" : null;
}
function O$_(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function F$_(e) {
  if (!O$_(e)) return null;
  const t = N$_(e.visibility);
  return t === null || typeof e.canShareToTeam != "boolean" ? null : {
    visibility: t,
    canShareToTeam: e.canShareToTeam
  };
}
var B$_ = W({
  "cloudCanvasShare.js"() {
    "use strict";

    I();
  }
});
function U$_(e) {
  return e.length >= 2 && e[0] === 31 && e[1] === 139;
}
function zYt(e) {
  if (!(!mzi(e.storeId) || !ZOn(e.canvasId))) return {
    storeId: e.storeId,
    canvasId: e.canvasId.toLowerCase()
  };
}
function kpe(e) {
  return `${e.storeId}/${e.canvasId}`;
}
function UEe(e) {
  const t = e.indexOf("/");
  if (!(t <= 0)) return zYt({
    storeId: e.slice(0, t),
    canvasId: e.slice(t + 1)
  });
}
function Ert(e) {
  const t = tQh.exec(e.replace(/\\/g, "/"))?.[2];
  return t === void 0 ? void 0 : {
    canvasId: t.toLowerCase()
  };
}
function $$_(e) {
  const t = nQh.exec(e.replace(/\\/g, "/"))?.[1];
  return t === void 0 ? void 0 : {
    canvasId: t.toLowerCase()
  };
}
function H$_(e) {
  const t = UEe(e);
  if (t !== void 0) return {
    kind: "address",
    address: t
  };
  const n = (Ert(e) ?? $$_(e))?.canvasId;
  return n === void 0 ? void 0 : {
    kind: "canvasId",
    canvasId: n
  };
}
function zBo(e) {
  return UEe(e) !== void 0 || Ert(e) !== void 0;
}
function Mcr(e) {
  const t = UEe(e)?.canvasId ?? Ert(e)?.canvasId;
  return t === void 0 ? void 0 : `cloud-canvas-id:${t}`;
}
function ZZh(e) {
  return Ae.from({
    scheme: JZh,
    authority: e.storeId,
    path: `/${e.canvasId}`
  });
}
function W$_(e) {
  const t = ZZh(e);
  return {
    path: kpe(e),
    resource: t,
    preview: {
      kind: "bundle",
      path: kpe(e),
      resource: t
    }
  };
}
function G$_(e, t) {
  return {
    path: kpe(e),
    resource: t.sourcePath === void 0 ? ZZh(e) : Ae.file(t.sourcePath),
    preview: {
      kind: "bundle",
      path: t.bundlePath,
      resource: Ae.file(t.bundlePath)
    }
  };
}
var $Ee,
  QZh,
  JZh,
  Dcr,
  KBo,
  eQh,
  tQh,
  nQh,
  m2e = W({
    "cloudCanvas.js"() {
      "use strict";

      I(), Sc(), Il(), Ls(), Qt(), $Ee = "cloud_canvas_skill", QZh = 5e6, JZh = "cursor-cloud-canvas", Dcr = "source.canvas.tsx", KBo = "canvas.bundle.gz", eQh = "canvas.json", tQh = /(?:^|\/)([^/]+)\/files\/canvases\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/source\.canvas\.tsx$/i, nQh = new RegExp(`^${KC(`${Ise}/${Uwn}/${W9t}/`)}([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})/${KC(Dcr)}$`);
    }
  });
function j$_(e) {
  if (e === null || typeof e != "object") return {};
  const t = Reflect.get(e, "copyToClipboard");
  return typeof t == "boolean" ? {
    copyToClipboard: t
  } : {};
}
function V$_(e) {
  const t = e.get(zr),
    n = e.get(Xs),
    i = e.get(kw);
  return YBo({
    experimentService: t,
    cursorAuthenticationService: n,
    adminSettingsService: i
  });
}
function YBo({
  experimentService: e,
  cursorAuthenticationService: t,
  adminSettingsService: n
}) {
  if (Dc.localMode) return {
    valid: !1,
    reason: "Share feature is not available in local mode."
  };
  if (!e.checkFeatureGate("shared_canvases", {
    disableExposureLog: !0
  })) return {
    valid: !1,
    reason: "This feature is not available."
  };
  const i = t.membershipType();
  if (i === Ji.FREE || i === Ji.FREE_TRIAL) return {
    valid: !1,
    reason: "Share feature is only available for Pro, Business, and Enterprise users."
  };
  if (t.granularPrivacyModeRawEnum() === bl.NO_STORAGE) return {
    valid: !1,
    reason: "Share feature requires data storage. Please adjust your privacy settings to enable sharing."
  };
  const s = t.getTeamId(),
    o = n.getCached().sharedCanvasSettings;
  return s !== void 0 && o?.enabled !== !0 ? {
    valid: !1,
    reason: "Shared canvases are disabled for your team."
  } : {
    valid: !0,
    teamId: s
  };
}
function q$_(e) {
  if (!(e instanceof Error)) return;
  const t = e.message.trim();
  if (t.length === 0) return;
  const n = t.replace(/^\[[^\]]+\]\s*/, "").trim();
  if (n.length !== 0 && n !== "Canvas server provider is not registered") return n;
}
var Pcr = W({
    "shareCanvasUtils.js"() {
      "use strict";

      I(), hm(), wo(), I1(), Ks(), qp(), $I();
    }
  }),
  iQh,
  z$_ = W({
    "canvasUrlResolver.js"() {
      "use strict";

      I(), we(), dir(), iQh = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.environmentService = e, this.remoteAuthorityResolverService = t, this.tunnelService = n, this.structuredLogService = i, this.canvasTunnels = new Map();
        }
        dispose() {
          for (const {
            tunnel: e
          } of this.canvasTunnels.values()) e.dispose();
          this.canvasTunnels.clear(), super.dispose();
        }
        async disposeCanvasTunnel(e) {
          const t = this.canvasTunnels.get(e);
          this.canvasTunnels.delete(e), t && (await t.tunnel.dispose());
        }
        async getCanvasTunnel(e, t) {
          const n = t.hostname,
            i = Number(t.port),
            r = `${n}:${i}`,
            s = this.canvasTunnels.get(e);
          if (s && s.endpointKey === r) return s.tunnel;
          s && (await s.tunnel.dispose(), this.canvasTunnels.delete(e));
          const o = this.environmentService.remoteAuthority,
            a = o ? {
              getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(o)).authority
            } : void 0;
          let c = await this.tunnelService.getExistingTunnel(n, i);
          if ((!c || typeof c == "string") && (c = await this.tunnelService.openTunnel(a, n, i)), !c || typeof c == "string") throw new Error(typeof c == "string" ? c : "Canvas tunnel is unavailable");
          return this.canvasTunnels.set(e, {
            endpointKey: r,
            tunnel: c
          }), c;
        }
        async getCanvasUrl(e, t) {
          if (!this.environmentService.remoteAuthority) return t;
          const n = new URL(t);
          try {
            const i = await this.getCanvasTunnel(e, n),
              r = i.localAddress.startsWith("http") ? i.localAddress : `${n.protocol}//${i.localAddress}`;
            return this.structuredLogService && cye(this.structuredLogService, "Canvas tunnel resolved", {
              canvasId: e
            }), new URL(n.pathname + n.search, r).toString();
          } catch (i) {
            throw this.structuredLogService && FA(this.structuredLogService, "Canvas tunnel resolution failed", {
              canvasId: e,
              error: i instanceof Error ? i.message : String(i)
            }), i;
          }
        }
      };
    }
  }),
  Lcr,
  wpe,
  rQh,
  XBo = W({
    "canvasEditorInput.js"() {
      "use strict";

      I(), Ct(), Qt(), Bx(), Si(), S2(), m2e(), Lcr = class yri extends p0 {
        constructor(t, n) {
          super(), this._previewEpoch = 0, this._onDidChangePreviewEpoch = this._register(new be()), this.onDidChangePreviewEpoch = this._onDidChangePreviewEpoch.event, this.canvasPath = t, this.ownerAgentId = n?.ownerAgentId, this.sourceResource = n?.sourceResource, this.cloudCanvasAddress = n?.cloudCanvasAddress, this._cloudCanvasTitle = n?.cloudCanvasTitle, this.resource = n?.cloudCanvasAddress !== void 0 ? Ae.from({
            scheme: "cursor-canvas",
            path: `__cloud__/${kpe(n.cloudCanvasAddress)}`
          }) : Ae.from({
            scheme: "cursor-canvas",
            authority: n?.ownerAgentId,
            path: t ?? "__welcome__"
          });
        }
        get typeId() {
          return yri.TypeID;
        }
        get previewEpoch() {
          return this._previewEpoch;
        }
        bumpPreviewEpoch() {
          this._previewEpoch++, this._onDidChangePreviewEpoch.fire();
        }
        get editorId() {
          return yri.EditorID;
        }
        get cloudCanvasTitle() {
          return this._cloudCanvasTitle;
        }
        setCloudCanvasTitle(t) {
          const n = t?.trim() || void 0;
          this.cloudCanvasAddress === void 0 || this._cloudCanvasTitle === n || (this._cloudCanvasTitle = n, this._onDidChangeLabel.fire());
        }
        getName() {
          return this._cloudCanvasTitle !== void 0 ? this._cloudCanvasTitle : this.cloudCanvasAddress !== void 0 ? "Canvas" : this.canvasPath ? Mvt(this.canvasPath) : "Canvas";
        }
        getIcon() {
          return Oe.brush;
        }
        get capabilities() {
          return 2;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: yri.EditorID
            }
          };
        }
        get cloudIdentity() {
          return this.cloudCanvasAddress !== void 0 ? Mcr(kpe(this.cloudCanvasAddress)) : this.canvasPath === void 0 ? void 0 : Mcr(this.canvasPath);
        }
        matches(t) {
          if (t instanceof yri) {
            const n = this.cloudIdentity,
              i = t.cloudIdentity;
            return n !== void 0 || i !== void 0 ? n !== void 0 && n === i && t.ownerAgentId === this.ownerAgentId : t.canvasPath === this.canvasPath && t.ownerAgentId === this.ownerAgentId;
          }
          return super.matches(t);
        }
      }, Lcr.TypeID = "workbench.input.canvas", Lcr.EditorID = "workbench.editor.canvas", wpe = Lcr, rQh = class {
        canSerialize(e) {
          return e instanceof wpe;
        }
        serialize(e) {
          if (e instanceof wpe) return JSON.stringify({
            canvasPath: e.canvasPath,
            ownerAgentId: e.ownerAgentId,
            sourceResource: e.sourceResource?.toString(),
            cloudCanvasAddress: e.cloudCanvasAddress ? kpe(e.cloudCanvasAddress) : void 0,
            cloudCanvasTitle: e.cloudCanvasTitle
          });
        }
        deserialize(e, t) {
          try {
            const n = JSON.parse(t),
              i = n.cloudCanvasAddress ? UEe(n.cloudCanvasAddress) : void 0;
            return new wpe(n.canvasPath, {
              ownerAgentId: n.ownerAgentId,
              sourceResource: n.sourceResource ? Ae.parse(n.sourceResource) : void 0,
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
async function K$_(e, t) {
  try {
    let n = e.getProvider(t.scheme);
    if (n === void 0 && (await e.activateProvider(t.scheme), n = e.getProvider(t.scheme)), n === void 0) throw new Error(`No filesystem provider for ${t.scheme}`);
    const i = await n.readdir(t),
      r = await Promise.all(i.filter(([s, o]) => (o & GP.Directory) === 0 && s.endsWith(w0e)).map(async ([s]) => {
        const o = Zr(t, s);
        try {
          const a = await n.stat(o);
          return {
            name: Mvt(s),
            lastModifiedAt: a.mtime,
            file: zwn(o),
            origin: "local"
          };
        } catch {
          return;
        }
      }));
    return Ncr(r);
  } catch (n) {
    return ZO(n) === 1 ? {
      status: "ready",
      entries: []
    } : {
      status: "unavailable"
    };
  }
}
async function Y$_({
  fileService: e,
  bundleDirectory: t,
  sourceDirectory: n,
  signal: i
}) {
  try {
    i?.throwIfAborted();
    let r = e.getProvider(t.scheme);
    if (r === void 0 && (await e.activateProvider(t.scheme), i?.throwIfAborted(), r = e.getProvider(t.scheme)), r === void 0) throw new Error(`No filesystem provider for ${t.scheme}`);
    const s = await r.readdir(t);
    i?.throwIfAborted();
    const o = await Promise.all(s.filter(([a, c]) => (c & GP.Directory) === 0 && Aul(a)).map(async ([a]) => {
      i?.throwIfAborted();
      const c = Zr(t, a),
        l = Mul(a);
      if (l !== void 0) try {
        const u = await r.stat(c);
        i?.throwIfAborted();
        const h = Zr(n, l);
        return {
          name: Mvt(l),
          lastModifiedAt: u.mtime,
          file: zwn(h, {
            kind: "bundle",
            resource: c
          }),
          origin: "cloud"
        };
      } catch {
        return;
      }
    }));
    return i?.throwIfAborted(), Ncr(o);
  } catch (r) {
    return i?.throwIfAborted(), ZO(r) === 1 ? {
      status: "ready",
      entries: []
    } : {
      status: "unavailable"
    };
  }
}
function Ncr(e) {
  return {
    status: "ready",
    entries: e.filter(n => n !== void 0).sort((n, i) => i.lastModifiedAt - n.lastModifiedAt || n.name.localeCompare(i.name))
  };
}
function X$_(e) {
  try {
    const t = JSON.parse(e);
    if (t === null || typeof t != "object" || Array.isArray(t)) return {};
    const n = t,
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
async function Z$_({
  fileService: e,
  canvasesDir: t,
  signal: n
}) {
  try {
    n?.throwIfAborted();
    let i = e.getProvider(t.scheme);
    if (i === void 0 && (await e.activateProvider(t.scheme), n?.throwIfAborted(), i = e.getProvider(t.scheme)), i === void 0) throw new Error(`No filesystem provider for ${t.scheme}`);
    const r = await i.readdir(t);
    n?.throwIfAborted();
    const s = await Promise.all(r.filter(([o, a]) => (a & GP.Directory) !== 0).map(async ([o]) => {
      if (n?.throwIfAborted(), !ZOn(o)) return;
      const a = Zr(t, o),
        c = Zr(a, Dcr);
      try {
        const l = await i.stat(c);
        if ((l.type & GP.File) === 0) return;
        const u = Zr(a, KBo);
        let h = l.mtime;
        try {
          const v = await i.stat(u);
          (v.type & GP.File) !== 0 && (h = Math.max(h, v.mtime));
        } catch {}
        const p = {
            kind: "bundle",
            resource: u
          },
          g = Zr(a, eQh);
        let f;
        try {
          const v = await e.readFile(g, {
              length: aQh
            }),
            b = X$_(v.value.toString());
          f = b.title, b.updatedAt !== void 0 && (h = Math.max(h, b.updatedAt));
        } catch {}
        return {
          name: f ?? "Untitled Canvas",
          lastModifiedAt: h,
          file: zwn(c, p),
          origin: "cloud"
        };
      } catch {
        return;
      }
    }));
    return n?.throwIfAborted(), Ncr(s);
  } catch (i) {
    return n?.throwIfAborted(), ZO(i) === 1 ? {
      status: "ready",
      entries: []
    } : {
      status: "unavailable"
    };
  }
}
function Q$_(e, t) {
  if (e.status !== "ready") return t;
  if (t.status !== "ready") return e;
  const n = new Set(),
    i = new Map();
  for (const a of t.entries) {
    const c = UEe(a.file.path);
    c !== void 0 && i.set(c.canvasId, a);
  }
  let r = !1;
  const s = e.entries.map(a => {
      const c = Ert(a.file.path);
      if (c === void 0) return a;
      n.add(c.canvasId);
      const l = i.get(c.canvasId);
      return l === void 0 || l.lastModifiedAt <= a.lastModifiedAt ? a : (r = !0, {
        ...a,
        lastModifiedAt: l.lastModifiedAt
      });
    }),
    o = t.entries.filter(a => {
      const c = UEe(a.file.path);
      return c === void 0 || !n.has(c.canvasId);
    });
  return o.length === 0 && !r ? e : Ncr([...s, ...o]);
}
function sQh(e, t) {
  if (e.status !== "ready") return;
  const n = t.toLowerCase();
  for (const i of e.entries) {
    const r = UEe(i.file.path);
    if (r?.canvasId === n) return r;
  }
}
function J$_(e) {
  const t = zYt({
    storeId: e.storeId,
    canvasId: e.canvasId
  });
  if (t === void 0) return;
  const n = Date.parse(e.updatedAt);
  if (!Number.isFinite(n)) return;
  const i = e.title?.trim();
  return {
    name: i !== void 0 && i.length > 0 ? i : "Untitled Canvas",
    lastModifiedAt: n,
    file: W$_(t),
    origin: "cloud"
  };
}
function eH_(e, t) {
  return t === void 0 ? e : e.adoptedRevision === void 0 ? {
    adoptedRevision: t,
    epoch: e.epoch
  } : t > e.adoptedRevision ? {
    adoptedRevision: t,
    epoch: e.epoch + 1
  } : e;
}
function tH_(e, t) {
  if (!(t === void 0 || e.status !== "ready")) for (const n of e.entries) {
    const i = UEe(n.file.path);
    if (i !== void 0 && i.storeId === t.storeId && i.canvasId === t.canvasId || Ert(n.file.path)?.canvasId === t.canvasId) return n.lastModifiedAt;
  }
}
function nH_(e, t) {
  return e.status === "ready" || t.status === "ready" ? {
    status: "ready",
    entries: [...(e.status === "ready" ? e.entries : []), ...(t.status === "ready" ? t.entries : [])].sort((i, r) => r.lastModifiedAt - i.lastModifiedAt || i.name.localeCompare(r.name))
  } : e.status === "loading" || t.status === "loading" ? g2e : {
    status: "unavailable"
  };
}
function ZBo(e, t, n) {
  if (e.status !== t.status) return !1;
  switch (e.status) {
    case "loading":
      return !0;
    case "unavailable":
      return t.status === "unavailable";
    case "ready":
      return t.status === "ready" && e.entries.length === t.entries.length && e.entries.every((i, r) => {
        const s = t.entries[r];
        return i.name === s.name && i.lastModifiedAt === s.lastModifiedAt && i.origin === s.origin && i.file.preview.kind === s.file.preview.kind && n.extUri.isEqual(i.file.resource, s.file.resource) && n.extUri.isEqual(i.file.preview.resource, s.file.preview.resource);
      });
    default:
      return e;
  }
}
function oQh(e) {
  return "snapshot" in e ? e : {
    snapshot: e,
    shouldBackoff: !1
  };
}