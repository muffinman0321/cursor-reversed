function fa_(e, t) {
  if (!e && !t || (!e || !e.length) && (!t || !t.length)) return 0;
  if (!t || !t.length) return -1;
  if (!e || !e.length) return 1;
  const n = e[0].start,
    r = e[e.length - 1].end - n,
    s = t[0].start,
    a = t[t.length - 1].end - s;
  return r === a ? 0 : a < r ? 1 : -1;
}
function va_(e, t, n, i) {
  const r = i.getItemLabel(e) || "",
    s = i.getItemLabel(t) || "",
    o = i.getItemDescription(e),
    a = i.getItemDescription(t),
    c = r.length + (o ? o.length : 0),
    l = s.length + (a ? a.length : 0);
  if (c !== l) return c - l;
  const u = i.getItemPath(e),
    h = i.getItemPath(t);
  return u && h && u.length !== h.length ? u.length - h.length : r !== s ? qZi(r, s, n.normalized) : o && a && o !== a ? qZi(o, a, n.normalized) : u && h && u !== h ? qZi(u, h, n.normalized) : 0;
}
function Eph(e) {
  return e.startsWith('"') && e.endsWith('"');
}
function Xq(e) {
  typeof e != "string" && (e = "");
  const t = e.toLowerCase(),
    {
      pathNormalized: n,
      normalized: i,
      normalizedLowercase: r
    } = Iph(e),
    s = n.indexOf(hS) >= 0,
    o = Eph(e);
  let a;
  const c = e.split(qSo);
  if (c.length > 1) for (const l of c) {
    const u = Eph(l),
      {
        pathNormalized: h,
        normalized: p,
        normalizedLowercase: g
      } = Iph(l);
    p && (a || (a = []), a.push({
      original: l,
      originalLowercase: l.toLowerCase(),
      pathNormalized: h,
      normalized: p,
      normalizedLowercase: g,
      expectContiguousMatch: u
    }));
  }
  return {
    original: e,
    originalLowercase: t,
    pathNormalized: n,
    normalized: i,
    normalizedLowercase: r,
    values: a,
    containsPathSeparator: s,
    expectContiguousMatch: o
  };
}
function Iph(e) {
  let t;
  Ho ? t = e.replace(/\//g, hS) : t = e.replace(/\\/g, hS);
  const n = u4c(t).replace(/\s|"/g, "");
  return {
    pathNormalized: t,
    normalized: n,
    normalizedLowercase: n.toLowerCase()
  };
}
function YZi(e) {
  return Array.isArray(e) ? Xq(e.map(t => t.original).join(qSo)) : Xq(e.original);
}
var bBn,
  jSo,
  VSo,
  yBn,
  SBn,
  XZi,
  ZZi,
  qSo,
  Ube = W({
    "fuzzyScorer.js"() {
      "use strict";

      I(), Fnt(), Ky(), t_(), ga(), qn(), Ls(), bBn = 0, jSo = [bBn, []], VSo = [void 0, []], yBn = Object.freeze({
        score: 0
      }), SBn = 1 << 18, XZi = 1 << 17, ZZi = 65536, qSo = " ";
    }
  });
function xph(e) {
  const n = (M4g() ? Lph : Nph) / e,
    i = XSo * e,
    r = XSo;
  return Math.floor(n + i + r);
}
var Aph,
  Rph,
  tNe,
  Mph,
  hqt,
  QZi,
  zSo,
  JZi,
  KSo,
  kBn,
  Dph,
  YSo,
  eQi,
  wBn,
  nNe,
  Pph,
  tQi,
  CBn,
  XSo,
  Lph,
  Nph,
  pqt,
  DN = W({
    "unifiedAppLayoutContextKeys.js"() {
      "use strict";

      I(), dn(), qn(), Aph = "cursor.agentIdeUnification.enabled", Rph = new Mt(Aph, !0, "Compatibility context key for legacy user keybindings that checked whether agent IDE unification was enabled"), tNe = "cursor.chatEditorGroup.enabled", Mph = new Mt(tNe, !1, "Whether chat editor group mode is enabled"), hqt = "cursor.agentIdeUnification.sidebarLocation", QZi = new Mt(hqt, "right", "The sidebar location for the agent ide unification"), zSo = he.equals(QZi.key, "right"), JZi = he.equals(QZi.key, "left"), KSo = "cursor.agentIdeUnification.unifiedSidebarVisible", kBn = new Mt(KSo, !1, "Whether the unified sidebar is visible"), Dph = he.equals(kBn.key, !0), YSo = he.equals(kBn.key, !1), eQi = "cursor.agentIdeUnification.agentsSurfaceVisible", wBn = new Mt(eQi, !1, "Whether any agents surface is visible"), nNe = "cursor.noTitlebarLayout.enabled", Pph = new Mt(nNe, !1, "Whether the no-titlebar layout is currently active (title bar hidden)"), tQi = -35, CBn = "no-titlebar-layout", XSo = 11, Lph = 60, Nph = 52, pqt = "cursor.onboarding.showing";
    }
  }),
  v_,
  WI = W({
    "composerViews.js"() {
      "use strict";

      I(), nt(), v_ = vn("composerViewsService");
    }
  }),
  iNe,
  TBn = W({
    "agentsContextKeys.js"() {
      "use strict";

      I(), ut(), dn(), (e => {
        e.agentsPaneFocused = new Mt("agentsPaneFocused", !1, {
          type: "boolean",
          description: k(4751, null)
        }), e.agentNavigationMode = new Mt("agentNavigationMode", !1, {
          type: "boolean",
          description: k(4752, null)
        });
      })(iNe || (iNe = {}));
    }
  });
function _a_(e) {
  return `CDP ${e}`;
}
var ba_ = W({
  "cdpPort.js"() {
    "use strict";

    I(), hm();
  }
});
function Oph(e, t) {
  return t !== void 0 ? `${e} \xB7 ${_a_(t)}` : Hph;
}
function Fph(e) {
  return typeof e.parentId == "number";
}
function nQi(e) {
  return !!e.workspaceUri;
}
function Bph(e) {
  return !!e.folderUri;
}
function ya_(e) {
  return !!e.fileUri;
}
function Uph(e, t) {
  if (Fl) return !1;
  const n = E8(e, t),
    i = e.getValue("window");
  return i?.menuStyle === "native" ? !(!Di && !n) : i?.menuStyle === "custom" ? !1 : n;
}
function Sa_(e, t) {
  return Fl ? !1 : Di ? !0 : Uph(e, t);
}
function I7e(e) {
  const t = e.getValue("window.menuBarVisibility");
  return t === "default" || t === "compact" && Sa_(e) || Di && rb ? "classic" : t;
}
function x7e(e, t) {
  return !0;
}
function E8(e, t) {
  return t || (t = iQi(e)), t === "native";
}
function iQi(e, t) {
  if (Fl) return "custom";
  const n = e.getValue("window");
  if (n) {
    if ($ph(n, t) || Di && n.nativeFullScreen === !1) return "native";
    const s = n.titleBarStyle;
    if (s === "native" || s === "custom") return "custom";
  }
  return "custom";
}
function $ph(e, t) {
  return (t?.isMacintosh ?? Di) && t?.isGlassWindow !== !0 && e?.nativeTabs === !0;
}
function rQi(e) {
  if (Fl || Di || iQi(e) === "native") return "native";
  const n = e.getValue("window")?.controlsStyle;
  return n === "custom" || n === "hidden" ? n : "native";
}
function sQi(e, t) {
  if (Fl || E8(e) || ff && t?.isGlassWindow === !0) return !1;
  if (!Di) {
    const n = rQi(e);
    if (n === "custom" || n === "hidden") return !1;
  }
  return !0;
}
function ka_(e = 0) {
  return Math.pow(1.2, e);
}
var mqt,
  Hph,
  ZSo,
  QSo,
  oQi,
  AF = W({
    "window.js"() {
      "use strict";

      I(), qn(), ba_(), mqt = {
        WIDTH: 400,
        WIDTH_WITH_VERTICAL_PANEL: 600,
        WIDTH_GLASS: 500,
        HEIGHT: 270,
        HEIGHT_GLASS: 520
      }, Hph = "Cursor Agents", ZSo = 35, QSo = {
        width: 1280,
        height: 800
      }, oQi = {
        width: 1024,
        height: 768
      };
    }
  });
function U2(e) {
  return e === 2 || e === 3;
}
function GTe(e) {
  switch (e) {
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
function EBn(e) {
  return Wph[e];
}
function wa_(e) {
  return e === "workbench.parts.editor" || e === "workbench.parts.statusbar" || e === "workbench.parts.titlebar";
}
function JSo(e, t, n) {
  if (!x7e(e)) return !1;
  if (t.document.body.classList.contains(CBn)) return !0;
  const i = yV(t),
    r = E8(e);
  if (!Ca_(e)) return !0;
  if (r) return !1;
  if (Di && rb) return !i;
  if (rb && !i || Vyi() && !i) return !0;
  switch (eee(t) ? "hidden" : I7e(e)) {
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
      return Fl ? !1 : !i || !!n;
  }
}
function Ca_(e) {
  if (e.getValue("window.commandCenter")) return !1;
  const t = e.getValue("workbench.activityBar.location");
  if (t === "top" || t === "bottom") return !1;
  const n = e.getValue("workbench.editor.editorActionsLocation"),
    i = e.getValue("workbench.editor.showTabs");
  return !(n === "titleBar" || n === "default" && i === "none" || e.getValue("workbench.layoutControl.enabled"));
}
var Vc,
  Wph,
  ep = W({
    "layoutService.js"() {
      "use strict";

      I(), e_(), ro(), qn(), nt(), DI(), AF(), DN(), Vc = kC, Wph = {
        [GTe(0)]: 0,
        [GTe(1)]: 1,
        [GTe(2)]: 2,
        [GTe(3)]: 3
      };
    }
  }),
  Fte,
  rNe = W({
    "embeddedAuxBarEditorPartService.js"() {
      "use strict";

      I(), nt(), Fte = vn("embeddedAuxBarEditorPartService");
    }
  }),
  gqt,
  jTe,
  Bnt,
  VTe,
  aQi = W({
    "editorQuickAccess.js"() {
      "use strict";

      I(), Xo_(), ut(), tc(), Vhe(), Gc(), Nc(), $i(), Gl(), El(), VD(), Ube(), Si(), Ar(), dn(), DN(), T8(), rl(), WI(), TBn(), ep(), rNe(), gqt = class extends Ote {
        constructor(e, t, n, i, r) {
          super(e, {
            canAcceptInBackground: !0,
            noResultsPick: {
              label: k(3707, null),
              groupId: -1
            }
          }), this.editorGroupService = t, this.editorService = n, this.modelService = i, this.languageService = r, this.pickState = new class {
            constructor() {
              this.scorerCache = Object.create(null), this.isQuickNavigating = void 0;
            }
            reset(s) {
              s || (this.scorerCache = Object.create(null)), this.isQuickNavigating = s;
            }
          }();
        }
        provide(e, t) {
          return this.pickState.reset(!!e.quickNavigate), super.provide(e, t);
        }
        _getPicks(e) {
          const t = Xq(e),
            n = this.doGetEditorPickItems().filter(r => {
              if (!t.normalized) return !0;
              const s = Bbe(r, t, !0, kse, this.pickState.scorerCache);
              return s.score ? (r.highlights = {
                label: s.labelMatch,
                description: s.descriptionMatch
              }, !0) : !1;
            });
          if (t.normalized) {
            const r = this.editorGroupService.getGroups(2).map(s => s.id);
            n.sort((s, o) => s.groupId !== o.groupId ? r.indexOf(s.groupId) - r.indexOf(o.groupId) : _Bn(s, o, t, !0, kse, this.pickState.scorerCache));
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
          const e = this.doGetEditors(),
            t = new Map();
          for (const {
            groupId: n
          } of e) if (!t.has(n)) {
            const i = this.editorGroupService.getGroup(n);
            i && t.set(n, i.ariaLabel);
          }
          return e.map(({
            editor: n,
            groupId: i
          }) => {
            const r = Cd.getOriginalUri(n, {
                supportSideBySide: Qd.PRIMARY
              }),
              s = n.isDirty() && !n.isSaving(),
              o = n.getDescription(),
              a = o ? `${n.getName()} ${o}` : n.getName();
            return {
              groupId: i,
              resource: r,
              label: n.getName(),
              ariaLabel: t.size > 1 ? k(s ? 3708 : 3709, null, a, t.get(i)) : s ? k(3710, null, a) : a,
              description: o,
              iconClasses: w1(this.modelService, this.languageService, r, void 0, n.getIcon()).concat(n.getLabelExtraClasses()),
              italic: !this.editorGroupService.getGroup(i)?.isPinned(n),
              buttons: [{
                iconClass: s ? "dirty-editor " + Ft.asClassName(Oe.closeDirty) : Ft.asClassName(Oe.close),
                tooltip: k(3711, null),
                alwaysVisible: s
              }],
              trigger: async () => {
                const c = this.editorGroupService.getGroup(i);
                return c && (await c.closeEditor(n, {
                  preserveFocus: !0
                }), !c.contains(n)) ? cH.REMOVE_ITEM : cH.NO_ACTION;
              },
              accept: (c, l) => this.editorGroupService.getGroup(i)?.openEditor(n, {
                preserveFocus: l.inBackground
              })
            };
          });
        }
      }, gqt = re([C(1, ys), C(2, hn), C(3, yc), C(4, gc)], gqt), jTe = class extends gqt {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(jTe.PREFIX, e, t, n, i), this.contextKeyService = r, this.composerDataService = s, this.composerViewsService = o, this.layoutService = a, this.embeddedAuxBarEditorPartService = c;
        }
        doGetEditors() {
          const e = this.getTargetGroup();
          return e.getEditors(0).map(t => ({
            editor: t,
            groupId: e.id
          }));
        }
        getTargetGroup() {
          if (this.isChatEditorGroupEnabled()) {
            const e = this.getFocusedAuxiliaryBarGroup() ?? this.getFocusedComposerGroup();
            if (e) return e;
          }
          return this.editorGroupService.activeGroup;
        }
        isChatEditorGroupEnabled() {
          return this.contextKeyService.getContextKeyValue(tNe) === !0;
        }
        getFocusedAuxiliaryBarGroup() {
          if (this.layoutService.hasFocus("workbench.parts.auxiliarybar")) return this.embeddedAuxBarEditorPartService.getFirstGroup();
        }
        getFocusedComposerGroup() {
          if (this.isComposerContextFocused()) return this.composerViewsService.getEditorGroupForComposer(this.composerDataService.selectedComposerId);
        }
        isComposerContextFocused() {
          return this.contextKeyService.getContextKeyValue(b0t.key) === !0 || this.contextKeyService.getContextKeyValue(iNe.agentsPaneFocused.key) === !0;
        }
      }, jTe.PREFIX = "edt active ", jTe = re([C(0, ys), C(1, hn), C(2, yc), C(3, gc), C(4, Tn), C(5, Qs), C(6, v_), C(7, Vc), C(8, Fte)], jTe), Bnt = class extends gqt {
        constructor(e, t, n, i) {
          super(Bnt.PREFIX, e, t, n, i);
        }
        doGetEditors() {
          const e = [];
          for (const t of this.editorGroupService.getGroups(2)) for (const n of t.getEditors(1)) e.push({
            editor: n,
            groupId: t.id
          });
          return e;
        }
      }, Bnt.PREFIX = "edt ", Bnt = re([C(0, ys), C(1, hn), C(2, yc), C(3, gc)], Bnt), VTe = class extends gqt {
        constructor(e, t, n, i) {
          super(VTe.PREFIX, e, t, n, i);
        }
        doGetEditors() {
          const e = [];
          for (const t of this.editorService.getEditors(0)) e.push(t);
          return e;
        }
      }, VTe.PREFIX = "edt mru ", VTe = re([C(0, ys), C(1, hn), C(2, yc), C(3, gc)], VTe);
    }
  });
function Unt(e) {
  switch (e) {
    case 0:
      return "sidebar";
    case 1:
      return "panel";
    case 2:
      return "auxiliarybar";
  }
}
function Ta_(e, t) {
  const n = e.group ?? "9_more",
    i = t.group ?? "9_more";
  return n !== i ? n.localeCompare(i) : (e.order ?? 5) - (t.order ?? 5);
}
var cQi,
  lQi,
  uQi,
  Am,
  eko,
  Gph,
  $be,
  jph,
  ah,
  $nt,
  RF,
  fqt,
  Vph,
  bd = W({
    "views.js"() {
      "use strict";

      I(), Ct(), ut(), nt(), we(), lc(), pr(), bu(), Si(), hh(), xo(), cQi = "views", lQi = k(4522, null), uQi = Fi("default-view-icon", Oe.window, k(4523, null)), (e => {
        e.ViewContainersRegistry = "workbench.registry.view.containers", e.ViewsRegistry = "workbench.registry.view";
      })(Am || (Am = {})), eko = [0, 1, 2], Gph = class extends Ee {
        constructor() {
          super(...arguments), this.registeredViewContainerDeletions = new Map(), this.viewContainerStatuses = new Map(), this._onDidChangeViewContainerStatus = this._register(new be()), this.onDidChangeViewContainerStatus = this._onDidChangeViewContainerStatus.event, this._onDidRegister = this._register(new be()), this.onDidRegister = this._onDidRegister.event, this._onDidDeregister = this._register(new be()), this.onDidDeregister = this._onDidDeregister.event, this.viewContainers = new Map(), this.defaultViewContainers = [];
        }
        registerViewContainerDeletion(e, t) {
          this.registeredViewContainerDeletions.set(e, t);
        }
        hasViewContainerDeletion(e) {
          return this.registeredViewContainerDeletions.has(e);
        }
        getViewContainerDeletion(e) {
          return this.registeredViewContainerDeletions.get(e);
        }
        deregisterViewContainerDeletion(e) {
          this.registeredViewContainerDeletions.delete(e);
        }
        setViewContainerStatus(e, t) {
          const n = this.viewContainerStatuses.get(e);
          t === void 0 ? this.viewContainerStatuses.delete(e) : this.viewContainerStatuses.set(e, t), this._onDidChangeViewContainerStatus.fire({
            containerId: e,
            status: t,
            oldStatus: n
          });
        }
        getViewContainerStatus(e) {
          return this.viewContainerStatuses.get(e);
        }
        get all() {
          return [...this.viewContainers.values()].flat();
        }
        registerViewContainer(e, t, n) {
          const i = this.get(e.id);
          if (i) return i;
          const r = e;
          return r.openCommandActionDescriptor = n?.doNotRegisterOpenCommand ? void 0 : r.openCommandActionDescriptor ?? {
            id: r.id
          }, qmt(this.viewContainers, t, []).push(r), n?.isDefault && this.defaultViewContainers.push(r), this._onDidRegister.fire({
            viewContainer: r,
            viewContainerLocation: t
          }), r;
        }
        deregisterViewContainer(e) {
          for (const t of this.viewContainers.keys()) {
            const n = this.viewContainers.get(t),
              i = n?.indexOf(e);
            if (i !== -1) {
              n?.splice(i, 1), n.length === 0 && this.viewContainers.delete(t), this.viewContainerStatuses.delete(e.id), this.registeredViewContainerDeletions.delete(e.id), this._onDidDeregister.fire({
                viewContainer: e,
                viewContainerLocation: t
              });
              return;
            }
          }
        }
        get(e) {
          return this.all.filter(t => t.id === e)[0];
        }
        getViewContainers(e) {
          return [...(this.viewContainers.get(e) || [])];
        }
        getViewContainerLocation(e) {
          return [...this.viewContainers.keys()].filter(t => this.getViewContainers(t).filter(n => n?.id === e.id).length > 0)[0];
        }
        getDefaultViewContainer(e) {
          if (bgt.isBcIdWindow && e === 0) {
            const t = this.get(i3t);
            if (t) return t;
          }
          return this.defaultViewContainers.find(t => this.getViewContainerLocation(t) === e);
        }
      }, yn.add(Am.ViewContainersRegistry, new Gph()), $be = (e => (e.Open = "2_open", e.Debug = "4_debug", e.SCM = "5_scm", e.More = "9_more", e))($be || {}), jph = class extends Ee {
        constructor() {
          super(...arguments), this._onViewsRegistered = this._register(new be()), this.onViewsRegistered = this._onViewsRegistered.event, this._onViewsDeregistered = this._register(new be()), this.onViewsDeregistered = this._onViewsDeregistered.event, this._onDidChangeContainer = this._register(new be()), this.onDidChangeContainer = this._onDidChangeContainer.event, this._onDidChangeViewWelcomeContent = this._register(new be()), this.onDidChangeViewWelcomeContent = this._onDidChangeViewWelcomeContent.event, this._viewContainers = [], this._views = new Map(), this._viewWelcomeContents = new _Ft();
        }
        registerViews(e, t) {
          this.registerViews2([{
            views: e,
            viewContainer: t
          }]);
        }
        registerViews2(e) {
          e.forEach(({
            views: t,
            viewContainer: n
          }) => this.addViews(t, n)), this._onViewsRegistered.fire(e);
        }
        deregisterViews(e, t) {
          const n = this.removeViews(e, t);
          n.length && this._onViewsDeregistered.fire({
            views: n,
            viewContainer: t
          });
        }
        moveViews(e, t) {
          for (const n of this._views.keys()) if (n !== t) {
            const i = this.removeViews(e, n);
            i.length && (this.addViews(i, t), this._onDidChangeContainer.fire({
              views: i,
              from: n,
              to: t
            }));
          }
        }
        getViews(e) {
          return this._views.get(e) || [];
        }
        getView(e) {
          for (const t of this._viewContainers) {
            const n = (this._views.get(t) || []).filter(i => i.id === e)[0];
            if (n) return n;
          }
          return null;
        }
        getViewContainer(e) {
          for (const t of this._viewContainers) if ((this._views.get(t) || []).filter(i => i.id === e)[0]) return t;
          return null;
        }
        registerViewWelcomeContent(e, t) {
          return this._viewWelcomeContents.add(e, t), this._onDidChangeViewWelcomeContent.fire(e), en(() => {
            this._viewWelcomeContents.delete(e, t), this._onDidChangeViewWelcomeContent.fire(e);
          });
        }
        registerViewWelcomeContent2(e, t) {
          const n = new Map();
          for (const [i, r] of t) this._viewWelcomeContents.add(e, r), n.set(i, en(() => {
            this._viewWelcomeContents.delete(e, r), this._onDidChangeViewWelcomeContent.fire(e);
          }));
          return this._onDidChangeViewWelcomeContent.fire(e), n;
        }
        getViewWelcomeContent(e) {
          const t = [];
          return this._viewWelcomeContents.forEach(e, n => t.push(n)), t.sort(Ta_);
        }
        addViews(e, t) {
          let n = this._views.get(t);
          n || (n = [], this._views.set(t, n), this._viewContainers.push(t));
          for (const i of e) {
            if (this.getView(i.id) !== null) throw new Error(k(4524, null, i.id));
            n.push(i);
          }
        }
        removeViews(e, t) {
          const n = this._views.get(t);
          if (!n) return [];
          const i = [],
            r = [];
          for (const s of n) e.includes(s) ? i.push(s) : r.push(s);
          return i.length && (r.length ? this._views.set(t, r) : (this._views.delete(t), this._viewContainers.splice(this._viewContainers.indexOf(t), 1))), i;
        }
      }, yn.add(Am.ViewsRegistry, new jph()), ah = vn("viewDescriptorService"), $nt = (e => (e[e.Default = 0] = "Default", e[e.Expand = 1] = "Expand", e))($nt || {}), RF = (e => (e[e.None = 0] = "None", e[e.Collapsed = 1] = "Collapsed", e[e.Expanded = 2] = "Expanded", e))(RF || {}), fqt = class {
        constructor(e, t) {
          this.resolved = !1, this._hasResolve = !1, $3(this, e), this._hasResolve = !!t, this.resolve = async n => {
            if (t && !this.resolved) {
              const i = await t(n);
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
      }, Vph = class extends Error {
        constructor(e) {
          super(k(4525, null, e)), this.name = "NoTreeViewError";
        }
        static is(e) {
          return !!e && e.name === "NoTreeViewError";
        }
      };
    }
  }),
  PC,
  DA = W({
    "composerModesServiceTypes.js"() {
      "use strict";

      I(), nt(), PC = vn("composerModesService");
    }
  });
function Ea_(e, t) {
  if (e === t) return !0;
  let n = 0,
    i = 0;
  for (const r of Kph) {
    const s = Object.prototype.hasOwnProperty.call(e, r),
      o = Object.prototype.hasOwnProperty.call(t, r);
    if (s && n++, o && i++, s !== o || s && !Object.is(e[r], t[r])) return !1;
  }
  return Object.keys(e).length === n && Object.keys(t).length === i;
}
function qph(e) {
  return e.payload.kind === "shell" && (e.payload.reason === void 0 || e.payload.reason === "task_finished");
}
function zph(e) {
  const t = e.trim();
  return t.length > 0 ? t : void 0;
}
function Ia_(e) {
  throw new Error(`Unhandled background work kind: ${String(e)}`);
}