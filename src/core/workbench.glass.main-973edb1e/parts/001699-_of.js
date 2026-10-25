function _of(t) {
  let e;
  La ? e = t.replace(/\//g, yS) : e = t.replace(/\\/g, yS);
  const n = umd(e).replace(/\s|"/g, "");
  return {
    pathNormalized: e,
    normalized: n,
    normalizedLowercase: n.toLowerCase()
  };
}
function rss(t) {
  return Array.isArray(t) ? qB(t.map(e => e.original).join(Bil)) : qB(t.original);
}
var WEi,
  Oil,
  Fil,
  GEi,
  qEi,
  sss,
  oss,
  Bil,
  vJ = L({
    "fuzzyScorer.js"() {
      "use strict";

      E(), eAn(), hF(), yy(), Gl(), Ri(), Da(), WEi = 0, Oil = [WEi, []], Fil = [void 0, []], GEi = Object.freeze({
        score: 0
      }), qEi = 1 << 18, sss = 1 << 17, oss = 65536, Bil = " ";
    }
  });
function Uil(t) {
  const n = (Wpd() ? wof : Cof) / t,
    i = Gil * t,
    r = Gil;
  return Math.floor(n + i + r);
}
var bof,
  yof,
  Vqe,
  nLk,
  nAn,
  ass,
  jil,
  lss,
  $il,
  zEi,
  Sof,
  Hil,
  css,
  VEi,
  Kqe,
  iLk,
  kof,
  Wil,
  Gil,
  wof,
  Cof,
  iAn,
  j4 = L({
    "unifiedAppLayoutContextKeys.js"() {
      "use strict";

      E(), Vi(), Ri(), bof = "cursor.agentIdeUnification.enabled", yof = new pn(bof, !0, "Compatibility context key for legacy user keybindings that checked whether agent IDE unification was enabled"), Vqe = "cursor.chatEditorGroup.enabled", nLk = new pn(Vqe, !1, "Whether chat editor group mode is enabled"), nAn = "cursor.agentIdeUnification.sidebarLocation", ass = new pn(nAn, "right", "The sidebar location for the agent ide unification"), jil = ft.equals(ass.key, "right"), lss = ft.equals(ass.key, "left"), $il = "cursor.agentIdeUnification.unifiedSidebarVisible", zEi = new pn($il, !1, "Whether the unified sidebar is visible"), Sof = ft.equals(zEi.key, !0), Hil = ft.equals(zEi.key, !1), css = "cursor.agentIdeUnification.agentsSurfaceVisible", VEi = new pn(css, !1, "Whether any agents surface is visible"), Kqe = "cursor.noTitlebarLayout.enabled", iLk = new pn(Kqe, !1, "Whether the no-titlebar layout is currently active (title bar hidden)"), kof = -35, Wil = "no-titlebar-layout", Gil = 11, wof = 60, Cof = 52, iAn = "cursor.onboarding.showing";
    }
  }),
  Uy,
  C2 = L({
    "composerViews.js"() {
      "use strict";

      E(), kt(), Uy = Qn("composerViewsService");
    }
  }),
  dVt,
  uss = L({
    "agentsContextKeys.js"() {
      "use strict";

      E(), Lt(), Vi(), (t => {
        t.agentsPaneFocused = new pn("agentsPaneFocused", !1, {
          type: "boolean",
          description: D(4751, null)
        }), t.agentNavigationMode = new pn("agentNavigationMode", !1, {
          type: "boolean",
          description: D(4752, null)
        });
      })(dVt || (dVt = {}));
    }
  });
function Tof(t) {
  return `CDP ${t}`;
}
var Eof = L({
  "cdpPort.js"() {
    "use strict";

    E(), ym();
  }
});
function Iof(t, e) {
  return e !== void 0 ? `${t} \xB7 ${Tof(e)}` : Mof;
}
function xof(t) {
  return typeof t.parentId == "number";
}
function dss(t) {
  return !!t.workspaceUri;
}
function Aof(t) {
  return !!t.folderUri;
}
function rLk(t) {
  return !!t.fileUri;
}
function sLk(t, e) {
  if (ih) return !1;
  const n = hG(t, e),
    i = t.getValue("window");
  return i?.menuStyle === "native" ? !(!vr && !n) : i?.menuStyle === "custom" ? !1 : n;
}
function oLk(t, e) {
  return ih ? !1 : vr ? !0 : sLk(t, e);
}
function Sat(t) {
  const e = t.getValue("window.menuBarVisibility");
  return e === "default" || e === "compact" && oLk(t) || vr && vw ? "classic" : e;
}
function kat(t, e) {
  return !0;
}
function hG(t, e) {
  return e || (e = hss(t)), e === "native";
}
function hss(t, e) {
  if (ih) return "custom";
  const n = t.getValue("window");
  if (n) {
    if (Rof(n, e) || vr && n.nativeFullScreen === !1) return "native";
    const s = n.titleBarStyle;
    if (s === "native" || s === "custom") return "custom";
  }
  return "custom";
}
function Rof(t, e) {
  return (e?.isMacintosh ?? vr) && e?.isGlassWindow !== !0 && t?.nativeTabs === !0;
}
function pss(t) {
  if (ih || vr || hss(t) === "native") return "native";
  const n = t.getValue("window")?.controlsStyle;
  return n === "custom" || n === "hidden" ? n : "native";
}
function mss(t, e) {
  if (ih || hG(t) || n_ && e?.isGlassWindow === !0) return !1;
  if (!vr) {
    const n = pss(t);
    if (n === "custom" || n === "hidden") return !1;
  }
  return !0;
}
function Pof(t = 0) {
  return Math.pow(1.2, t);
}
var rAn,
  Mof,
  qil,
  zil,
  fss,
  zB = L({
    "window.js"() {
      "use strict";

      E(), Ri(), Eof(), rAn = {
        WIDTH: 400,
        WIDTH_WITH_VERTICAL_PANEL: 600,
        WIDTH_GLASS: 500,
        HEIGHT: 270,
        HEIGHT_GLASS: 520
      }, Mof = "Cursor Agents", qil = 35, zil = {
        width: 1280,
        height: 800
      }, fss = {
        width: 1024,
        height: 768
      };
    }
  });
function $4(t) {
  return t === 2 || t === 3;
}
function a4e(t) {
  switch (t) {
    case 0:
      return "left";
    case 1:
      return "right";
    case 2:
      return "bottom";
    case 3:
      return "top";
    default:
      return "bottom";
  }
}
function KEi(t) {
  return Dof[t];
}
function aLk(t) {
  return t === "workbench.parts.editor" || t === "workbench.parts.statusbar" || t === "workbench.parts.titlebar";
}
function Vil(t, e, n) {
  if (!kat(t)) return !1;
  if (e.document.body.classList.contains(Wil)) return !0;
  const i = TY(e),
    r = hG(t);
  if (!lLk(t)) return !0;
  if (r) return !1;
  if (vr && vw) return !i;
  if (vw && !i || lIr() && !i) return !0;
  switch (Mse(e) ? "hidden" : Sat(t)) {
    case "classic":
      return !i || !!n;
    case "compact":
    case "hidden":
      return !1;
    case "toggle":
      return !!n;
    case "visible":
      return !0;
    default:
      return ih ? !1 : !i || !!n;
  }
}
function lLk(t) {
  if (t.getValue("window.commandCenter")) return !1;
  const e = t.getValue("workbench.activityBar.location");
  if (e === "top" || e === "bottom") return !1;
  const n = t.getValue("workbench.editor.editorActionsLocation"),
    i = t.getValue("workbench.editor.showTabs");
  return !(n === "titleBar" || n === "default" && i === "none" || t.getValue("workbench.layoutControl.enabled"));
}
var Td,
  Dof,
  Iv = L({
    "layoutService.js"() {
      "use strict";

      E(), R_(), Ns(), Ri(), kt(), ED(), zB(), j4(), Td = WI, Dof = {
        [a4e(0)]: 0,
        [a4e(1)]: 1,
        [a4e(2)]: 2,
        [a4e(3)]: 3
      };
    }
  }),
  Ppe,
  Yqe = L({
    "embeddedAuxBarEditorPartService.js"() {
      "use strict";

      E(), kt(), Ppe = Qn("embeddedAuxBarEditorPartService");
    }
  }),
  sAn,
  l4e,
  WTt,
  c4e,
  gss = L({
    "editorQuickAccess.js"() {
      "use strict";

      E(), UNk(), Lt(), Gu(), cVt(), Nd(), cd(), $o(), Ep(), Vp(), NB(), vJ(), vs(), na(), Vi(), j4(), F4(), Hl(), C2(), uss(), Iv(), Yqe(), sAn = class extends lVt {
        constructor(t, e, n, i, r) {
          super(t, {
            canAcceptInBackground: !0,
            noResultsPick: {
              label: D(3707, null),
              groupId: -1
            }
          }), this.editorGroupService = e, this.editorService = n, this.modelService = i, this.languageService = r, this.pickState = new class {
            constructor() {
              this.scorerCache = Object.create(null), this.isQuickNavigating = void 0;
            }
            reset(s) {
              s || (this.scorerCache = Object.create(null)), this.isQuickNavigating = s;
            }
          }();
        }
        provide(t, e) {
          return this.pickState.reset(!!t.quickNavigate), super.provide(t, e);
        }
        _getPicks(t) {
          const e = qB(t),
            n = this.doGetEditorPickItems().filter(r => {
              if (!e.normalized) return !0;
              const s = mV(r, e, !0, F8, this.pickState.scorerCache);
              return s.score ? (r.highlights = {
                label: s.labelMatch,
                description: s.descriptionMatch
              }, !0) : !1;
            });
          if (e.normalized) {
            const r = this.editorGroupService.getGroups(2).map(s => s.id);
            n.sort((s, o) => s.groupId !== o.groupId ? r.indexOf(s.groupId) - r.indexOf(o.groupId) : HEi(s, o, e, !0, F8, this.pickState.scorerCache));
          }
          const i = [];
          if (this.editorGroupService.count > 1) {
            let r;
            for (const s of n) {
              if (typeof r != "number" || r !== s.groupId) {
                const o = this.editorGroupService.getGroup(s.groupId);
                o && i.push({
                  type: "separator",
                  label: o.label
                }), r = s.groupId;
              }
              i.push(s);
            }
          } else i.push(...n);
          return i;
        }
        doGetEditorPickItems() {
          const t = this.doGetEditors(),
            e = new Map();
          for (const {
            groupId: n
          } of t) if (!e.has(n)) {
            const i = this.editorGroupService.getGroup(n);
            i && e.set(n, i.ariaLabel);
          }
          return t.map(({
            editor: n,
            groupId: i
          }) => {
            const r = $m.getOriginalUri(n, {
                supportSideBySide: Mm.PRIMARY
              }),
              s = n.isDirty() && !n.isSaving(),
              o = n.getDescription(),
              a = o ? `${n.getName()} ${o}` : n.getName();
            return {
              groupId: i,
              resource: r,
              label: n.getName(),
              ariaLabel: e.size > 1 ? D(s ? 3708 : 3709, null, a, e.get(i)) : s ? D(3710, null, a) : a,
              description: o,
              iconClasses: gR(this.modelService, this.languageService, r, void 0, n.getIcon()).concat(n.getLabelExtraClasses()),
              italic: !this.editorGroupService.getGroup(i)?.isPinned(n),
              buttons: [{
                iconClass: s ? "dirty-editor " + ni.asClassName(yt.closeDirty) : ni.asClassName(yt.close),
                tooltip: D(3711, null),
                alwaysVisible: s
              }],
              trigger: async () => {
                const l = this.editorGroupService.getGroup(i);
                return l && (await l.closeEditor(n, {
                  preserveFocus: !0
                }), !l.contains(n)) ? Rpe.REMOVE_ITEM : Rpe.NO_ACTION;
              },
              accept: (l, c) => this.editorGroupService.getGroup(i)?.openEditor(n, {
                preserveFocus: c.inBackground
              })
            };
          });
        }
      }, sAn = Ae([F(1, wa), F(2, mr), F(3, ld), F(4, Dh)], sAn), l4e = class extends sAn {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(l4e.PREFIX, t, e, n, i), this.contextKeyService = r, this.composerDataService = s, this.composerViewsService = o, this.layoutService = a, this.embeddedAuxBarEditorPartService = l;
        }
        doGetEditors() {
          const t = this.getTargetGroup();
          return t.getEditors(0).map(e => ({
            editor: e,
            groupId: t.id
          }));
        }
        getTargetGroup() {
          if (this.isChatEditorGroupEnabled()) {
            const t = this.getFocusedAuxiliaryBarGroup() ?? this.getFocusedComposerGroup();
            if (t) return t;
          }
          return this.editorGroupService.activeGroup;
        }
        isChatEditorGroupEnabled() {
          return this.contextKeyService.getContextKeyValue(Vqe) === !0;
        }
        getFocusedAuxiliaryBarGroup() {
          if (this.layoutService.hasFocus("workbench.parts.auxiliarybar")) return this.embeddedAuxBarEditorPartService.getFirstGroup();
        }
        getFocusedComposerGroup() {
          if (this.isComposerContextFocused()) return this.composerViewsService.getEditorGroupForComposer(this.composerDataService.selectedComposerId);
        }
        isComposerContextFocused() {
          return this.contextKeyService.getContextKeyValue(RTt.key) === !0 || this.contextKeyService.getContextKeyValue(dVt.agentsPaneFocused.key) === !0;
        }
      }, l4e.PREFIX = "edt active ", l4e = Ae([F(0, wa), F(1, mr), F(2, ld), F(3, Dh), F(4, Dr), F(5, no), F(6, Uy), F(7, Td), F(8, Ppe)], l4e), WTt = class extends sAn {
        constructor(t, e, n, i) {
          super(WTt.PREFIX, t, e, n, i);
        }
        doGetEditors() {
          const t = [];
          for (const e of this.editorGroupService.getGroups(2)) for (const n of e.getEditors(1)) t.push({
            editor: n,
            groupId: e.id
          });
          return t;
        }
      }, WTt.PREFIX = "edt ", WTt = Ae([F(0, wa), F(1, mr), F(2, ld), F(3, Dh)], WTt), c4e = class extends sAn {
        constructor(t, e, n, i) {
          super(c4e.PREFIX, t, e, n, i);
        }
        doGetEditors() {
          const t = [];
          for (const e of this.editorService.getEditors(0)) t.push(e);
          return t;
        }
      }, c4e.PREFIX = "edt mru ", c4e = Ae([F(0, wa), F(1, mr), F(2, ld), F(3, Dh)], c4e);
    }
  });
function hVt(t) {
  switch (t) {
    case 0:
      return "sidebar";
    case 1:
      return "panel";
    case 2:
      return "auxiliarybar";
  }
}
function cLk(t, e) {
  const n = t.group ?? "9_more",
    i = e.group ?? "9_more";
  return n !== i ? n.localeCompare(i) : (t.order ?? 5) - (e.order ?? 5);
}
var vss,
  _ss,
  bss,
  uC,
  Nof,
  Lof,
  KS,
  GTt,
  VB,
  oAn,
  Oof,
  dk = L({
    "views.js"() {
      "use strict";

      E(), qt(), Lt(), kt(), Ve(), hu(), To(), sp(), vs(), v_(), ba(), vss = "views", _ss = D(4522, null), bss = Xa("default-view-icon", yt.window, D(4523, null)), (t => {
        t.ViewContainersRegistry = "workbench.registry.view.containers", t.ViewsRegistry = "workbench.registry.view";
      })(uC || (uC = {})), Nof = class extends at {
        constructor() {
          super(...arguments), this.registeredViewContainerDeletions = new Map(), this.viewContainerStatuses = new Map(), this._onDidChangeViewContainerStatus = this._register(new Ze()), this.onDidChangeViewContainerStatus = this._onDidChangeViewContainerStatus.event, this._onDidRegister = this._register(new Ze()), this.onDidRegister = this._onDidRegister.event, this._onDidDeregister = this._register(new Ze()), this.onDidDeregister = this._onDidDeregister.event, this.viewContainers = new Map(), this.defaultViewContainers = [];
        }
        registerViewContainerDeletion(t, e) {
          this.registeredViewContainerDeletions.set(t, e);
        }
        hasViewContainerDeletion(t) {
          return this.registeredViewContainerDeletions.has(t);
        }
        getViewContainerDeletion(t) {
          return this.registeredViewContainerDeletions.get(t);
        }
        deregisterViewContainerDeletion(t) {
          this.registeredViewContainerDeletions.delete(t);
        }
        setViewContainerStatus(t, e) {
          const n = this.viewContainerStatuses.get(t);
          e === void 0 ? this.viewContainerStatuses.delete(t) : this.viewContainerStatuses.set(t, e), this._onDidChangeViewContainerStatus.fire({
            containerId: t,
            status: e,
            oldStatus: n
          });
        }
        getViewContainerStatus(t) {
          return this.viewContainerStatuses.get(t);
        }
        get all() {
          return [...this.viewContainers.values()].flat();
        }
        registerViewContainer(t, e, n) {
          const i = this.get(t.id);
          if (i) return i;
          const r = t;
          return r.openCommandActionDescriptor = n?.doNotRegisterOpenCommand ? void 0 : r.openCommandActionDescriptor ?? {
            id: r.id
          }, G4t(this.viewContainers, e, []).push(r), n?.isDefault && this.defaultViewContainers.push(r), this._onDidRegister.fire({
            viewContainer: r,
            viewContainerLocation: e
          }), r;
        }
        deregisterViewContainer(t) {
          for (const e of this.viewContainers.keys()) {
            const n = this.viewContainers.get(e),
              i = n?.indexOf(t);
            if (i !== -1) {
              n?.splice(i, 1), n.length === 0 && this.viewContainers.delete(e), this.viewContainerStatuses.delete(t.id), this.registeredViewContainerDeletions.delete(t.id), this._onDidDeregister.fire({
                viewContainer: t,
                viewContainerLocation: e
              });
              return;
            }
          }
        }
        get(t) {
          return this.all.filter(e => e.id === t)[0];
        }
        getViewContainers(t) {
          return [...(this.viewContainers.get(t) || [])];
        }
        getViewContainerLocation(t) {
          return [...this.viewContainers.keys()].filter(e => this.getViewContainers(e).filter(n => n?.id === t.id).length > 0)[0];
        }
        getDefaultViewContainer(t) {
          if (Sfn.isBcIdWindow && t === 0) {
            const e = this.get(WFo);
            if (e) return e;
          }
          return this.defaultViewContainers.find(e => this.getViewContainerLocation(e) === t);
        }
      }, Ui.add(uC.ViewContainersRegistry, new Nof()), Lof = class extends at {
        constructor() {
          super(...arguments), this._onViewsRegistered = this._register(new Ze()), this.onViewsRegistered = this._onViewsRegistered.event, this._onViewsDeregistered = this._register(new Ze()), this.onViewsDeregistered = this._onViewsDeregistered.event, this._onDidChangeContainer = this._register(new Ze()), this.onDidChangeContainer = this._onDidChangeContainer.event, this._onDidChangeViewWelcomeContent = this._register(new Ze()), this.onDidChangeViewWelcomeContent = this._onDidChangeViewWelcomeContent.event, this._viewContainers = [], this._views = new Map(), this._viewWelcomeContents = new Epn();
        }
        registerViews(t, e) {
          this.registerViews2([{
            views: t,
            viewContainer: e
          }]);
        }
        registerViews2(t) {
          t.forEach(({
            views: e,
            viewContainer: n
          }) => this.addViews(e, n)), this._onViewsRegistered.fire(t);
        }
        deregisterViews(t, e) {
          const n = this.removeViews(t, e);
          n.length && this._onViewsDeregistered.fire({
            views: n,
            viewContainer: e
          });
        }
        moveViews(t, e) {
          for (const n of this._views.keys()) if (n !== e) {
            const i = this.removeViews(t, n);
            i.length && (this.addViews(i, e), this._onDidChangeContainer.fire({
              views: i,
              from: n,
              to: e
            }));
          }
        }
        getViews(t) {
          return this._views.get(t) || [];
        }
        getView(t) {
          for (const e of this._viewContainers) {
            const n = (this._views.get(e) || []).filter(i => i.id === t)[0];
            if (n) return n;
          }
          return null;
        }
        getViewContainer(t) {
          for (const e of this._viewContainers) if ((this._views.get(e) || []).filter(i => i.id === t)[0]) return e;
          return null;
        }
        registerViewWelcomeContent(t, e) {
          return this._viewWelcomeContents.add(t, e), this._onDidChangeViewWelcomeContent.fire(t), On(() => {
            this._viewWelcomeContents.delete(t, e), this._onDidChangeViewWelcomeContent.fire(t);
          });
        }
        registerViewWelcomeContent2(t, e) {
          const n = new Map();
          for (const [i, r] of e) this._viewWelcomeContents.add(t, r), n.set(i, On(() => {
            this._viewWelcomeContents.delete(t, r), this._onDidChangeViewWelcomeContent.fire(t);
          }));
          return this._onDidChangeViewWelcomeContent.fire(t), n;
        }
        getViewWelcomeContent(t) {
          const e = [];
          return this._viewWelcomeContents.forEach(t, n => e.push(n)), e.sort(cLk);
        }
        addViews(t, e) {
          let n = this._views.get(e);
          n || (n = [], this._views.set(e, n), this._viewContainers.push(e));
          for (const i of t) {
            if (this.getView(i.id) !== null) throw new Error(D(4524, null, i.id));
            n.push(i);
          }
        }
        removeViews(t, e) {
          const n = this._views.get(e);
          if (!n) return [];
          const i = [],
            r = [];
          for (const s of n) t.includes(s) ? i.push(s) : r.push(s);
          return i.length && (r.length ? this._views.set(e, r) : (this._views.delete(e), this._viewContainers.splice(this._viewContainers.indexOf(e), 1))), i;
        }
      }, Ui.add(uC.ViewsRegistry, new Lof()), KS = Qn("viewDescriptorService"), GTt = (t => (t[t.Default = 0] = "Default", t[t.Expand = 1] = "Expand", t))(GTt || {}), VB = (t => (t[t.None = 0] = "None", t[t.Collapsed = 1] = "Collapsed", t[t.Expanded = 2] = "Expanded", t))(VB || {}), oAn = class {
        constructor(t, e) {
          this.resolved = !1, this._hasResolve = !1, RY(this, t), this._hasResolve = !!e, this.resolve = async n => {
            if (e && !this.resolved) {
              const i = await e(n);
              i && (this.tooltip = this.tooltip ?? i.tooltip, this.command = this.command ?? i.command);
            }
            n.isCancellationRequested || (this.resolved = !0);
          };
        }
        get hasResolve() {
          return this._hasResolve;
        }
        resetResolve() {
          this.resolved = !1;
        }
        asTreeItem() {
          return {
            handle: this.handle,
            parentHandle: this.parentHandle,
            collapsibleState: this.collapsibleState,
            label: this.label,
            description: this.description,
            icon: this.icon,
            iconDark: this.iconDark,
            themeIcon: this.themeIcon,
            resourceUri: this.resourceUri,
            tooltip: this.tooltip,
            contextValue: this.contextValue,
            command: this.command,
            children: this.children,
            accessibilityInformation: this.accessibilityInformation
          };
        }
      }, Oof = class extends Error {
        constructor(t) {
          super(D(4525, null, t)), this.name = "NoTreeViewError";
        }
        static is(t) {
          return !!t && t.name === "NoTreeViewError";
        }
      };
    }
  }),
  hk,
  ME = L({
    "composerModesServiceTypes.js"() {
      "use strict";

      E(), kt(), hk = Qn("composerModesService");
    }
  });
function uLk(t, e) {
  if (t === e) return !0;
  let n = 0,
    i = 0;
  for (const r of Uof) {
    const s = Object.prototype.hasOwnProperty.call(t, r),
      o = Object.prototype.hasOwnProperty.call(e, r);
    if (s && n++, o && i++, s !== o || s && !Object.is(t[r], e[r])) return !1;
  }
  return Object.keys(t).length === n && Object.keys(e).length === i;
}
function Fof(t) {
  return t.payload.kind === "shell" && (t.payload.reason === void 0 || t.payload.reason === "task_finished");
}
function Bof(t) {
  const e = t.trim();
  return e.length > 0 ? e : void 0;
}
function dLk(t) {
  const e = new Set();
  for (const n of t) n.kind === "subagent" && (e.add(n.id), n.subagentComposerId && e.add(n.subagentComposerId));
  return e;
}
function hLk(t) {
  throw new Error(`Unhandled background work kind: ${String(t)}`);
}