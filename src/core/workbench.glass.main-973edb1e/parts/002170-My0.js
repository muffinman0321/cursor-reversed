function My0(t) {
  return typeof t.showTabs == "boolean" && (t.showTabs = t.showTabs ? "multiple" : "single"), fVf({
    wrapTabs: new l5(pk.wrapTabs),
    scrollToSwitchTabs: new l5(pk.scrollToSwitchTabs),
    highlightModifiedTabs: new l5(pk.highlightModifiedTabs),
    tabActionCloseVisibility: new l5(pk.tabActionCloseVisibility),
    tabActionUnpinVisibility: new l5(pk.tabActionUnpinVisibility),
    alwaysShowEditorActions: new l5(pk.alwaysShowEditorActions),
    pinnedTabsOnSeparateRow: new l5(pk.pinnedTabsOnSeparateRow),
    focusRecentEditorAfterClose: new l5(pk.focusRecentEditorAfterClose),
    showIcons: new l5(pk.showIcons),
    enablePreview: new l5(pk.enablePreview),
    enablePreviewFromQuickOpen: new l5(pk.enablePreviewFromQuickOpen),
    enablePreviewFromCodeNavigation: new l5(pk.enablePreviewFromCodeNavigation),
    closeOnFileDelete: new l5(pk.closeOnFileDelete),
    closeEmptyGroups: new l5(pk.closeEmptyGroups),
    revealIfOpen: new l5(pk.revealIfOpen),
    mouseBackForwardToNavigate: new l5(pk.mouseBackForwardToNavigate),
    restoreViewState: new l5(pk.restoreViewState),
    splitOnDragAndDrop: new l5(pk.splitOnDragAndDrop),
    dragToOpenWindow: new l5(pk.dragToOpenWindow),
    centeredLayoutFixedWidth: new l5(pk.centeredLayoutFixedWidth),
    hasIcons: new l5(pk.hasIcons),
    tabSizingFixedMinWidth: new gvs(pk.tabSizingFixedMinWidth),
    tabSizingFixedMaxWidth: new gvs(pk.tabSizingFixedMaxWidth),
    showTabs: new cme(pk.showTabs, ["multiple", "single", "none"]),
    tabActionLocation: new cme(pk.tabActionLocation, ["left", "right"]),
    tabSizing: new cme(pk.tabSizing, ["fit", "shrink", "fixed"]),
    pinnedTabSizing: new cme(pk.pinnedTabSizing, ["normal", "compact", "shrink"]),
    tabHeight: new cme(pk.tabHeight, ["default", "compact"]),
    preventPinnedEditorClose: new cme(pk.preventPinnedEditorClose, ["keyboardAndMouse", "keyboard", "mouse", "never"]),
    titleScrollbarSizing: new cme(pk.titleScrollbarSizing, ["default", "large"]),
    openPositioning: new cme(pk.openPositioning, ["left", "right", "first", "last"]),
    openSideBySideDirection: new cme(pk.openSideBySideDirection, ["right", "down"]),
    labelFormat: new cme(pk.labelFormat, ["default", "short", "medium", "long"]),
    splitInGroupLayout: new cme(pk.splitInGroupLayout, ["vertical", "horizontal"]),
    splitSizing: new cme(pk.splitSizing, ["distribute", "split", "auto"]),
    doubleClickTabToToggleEditorGroupSizes: new cme(pk.doubleClickTabToToggleEditorGroupSizes, ["maximize", "expand", "off"]),
    editorActionsLocation: new cme(pk.editorActionsLocation, ["default", "titleBar", "hidden"]),
    autoLockGroups: new gVf(pk.autoLockGroups),
    limit: new rTl(pk.limit, {
      enabled: new l5(pk.limit.enabled),
      value: new gvs(pk.limit.value),
      perEditorGroup: new l5(pk.limit.perEditorGroup),
      excludeDirty: new l5(pk.limit.excludeDirty)
    }),
    decorations: new rTl(pk.decorations, {
      badges: new l5(pk.decorations.badges),
      colors: new l5(pk.decorations.colors)
    })
  }, t);
}
function _Vf(t, e, n) {
  return !e || !t.activeEditor || e.matches(t.activeEditor) ? {
    ...n,
    viewState: t.activeEditorPane?.getViewState()
  } : n || Object.create(null);
}
function vvs(t, e, n) {
  if (e.length === 0) return [];
  const i = [];
  let r;
  const s = [];
  for (const a of e) !r && t.isActive(a) ? r = a : s.push(a);
  r || (r = s.shift()), s.sort((a, l) => t.getIndexOfEditor(l) - t.getIndexOfEditor(a));
  const o = xm([r, ...s]);
  for (let a = 0; a < o.length; a++) {
    const l = o[a];
    i.push({
      editor: l,
      options: {
        pinned: !0,
        sticky: t.isSticky(l),
        inactive: a > 0,
        preserveFocus: n
      }
    });
  }
  return i;
}
var TMe,
  aXt,
  pk,
  c9e = L({
    "editor.js"() {
      "use strict";

      E(), qn(), Eo(), Ry0(), ho(), TMe = new ed(220, 70), aXt = new ed(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY), pk = {
        showTabs: "multiple",
        highlightModifiedTabs: !1,
        tabActionLocation: "right",
        tabActionCloseVisibility: !0,
        tabActionUnpinVisibility: !0,
        alwaysShowEditorActions: !1,
        tabSizing: "fit",
        tabSizingFixedMinWidth: 50,
        tabSizingFixedMaxWidth: 160,
        pinnedTabSizing: "normal",
        pinnedTabsOnSeparateRow: !1,
        tabHeight: "default",
        preventPinnedEditorClose: "keyboardAndMouse",
        titleScrollbarSizing: "default",
        focusRecentEditorAfterClose: !0,
        showIcons: !0,
        hasIcons: !0,
        enablePreview: !0,
        openPositioning: "right",
        openSideBySideDirection: "right",
        closeEmptyGroups: !0,
        labelFormat: "default",
        splitSizing: "auto",
        splitOnDragAndDrop: !0,
        dragToOpenWindow: !0,
        centeredLayoutFixedWidth: !1,
        doubleClickTabToToggleEditorGroupSizes: "expand",
        editorActionsLocation: "default",
        wrapTabs: !1,
        enablePreviewFromQuickOpen: !1,
        scrollToSwitchTabs: !1,
        enablePreviewFromCodeNavigation: !1,
        closeOnFileDelete: !1,
        mouseBackForwardToNavigate: !0,
        restoreViewState: !0,
        splitInGroupLayout: "horizontal",
        revealIfOpen: !1,
        get limit() {
          return {
            enabled: !1,
            value: 10,
            perEditorGroup: !1,
            excludeDirty: !1
          };
        },
        get decorations() {
          return {
            badges: !0,
            colors: !0
          };
        },
        get autoLockGroups() {
          return new Set();
        }
      };
    }
  }),
  sTl,
  xX,
  oTl,
  bVf,
  BJ = L({
    "editorPane.js"() {
      "use strict";

      E(), mVf(), cd(), hu(), Sn(), qt(), Eo(), c9e(), Rr(), JR(), Ve(), qn(), sTl = class Iso extends iTl {
        constructor(e, n, i, r) {
          super(e, i, r), this.group = n, this.onDidChangeSizeConstraints = sn.None, this._onDidChangeControl = this._register(new Ze()), this.onDidChangeControl = this._onDidChangeControl.event;
        }
        get minimumWidth() {
          return TMe.width;
        }
        get maximumWidth() {
          return aXt.width;
        }
        get minimumHeight() {
          return TMe.height;
        }
        get maximumHeight() {
          return aXt.height;
        }
        get input() {
          return this._input;
        }
        get options() {
          return this._options;
        }
        get window() {
          return the(this.group.windowId, !0).window;
        }
        get scopedContextKeyService() {}
        create(e) {
          super.create(e), this.createEditor(e);
        }
        async setInput(e, n, i, r) {
          this._input = e, this._options = n;
        }
        clearInput() {
          this._input = void 0, this._options = void 0;
        }
        setOptions(e) {
          this._options = e;
        }
        setVisible(e) {
          super.setVisible(e), this.setEditorVisible(e);
        }
        setEditorVisible(e) {}
        setBoundarySashes(e) {}
        getEditorMemento(e, n, i, r = 10) {
          const s = `${this.getId()}${i}`;
          let o = Iso.EDITOR_MEMENTOS.get(s);
          return o || (o = this._register(new bVf(this.getId(), i, this.getMemento(1, 1), r, e, n)), Iso.EDITOR_MEMENTOS.set(s, o)), o;
        }
        getViewState() {}
        saveState() {
          for (const [, e] of Iso.EDITOR_MEMENTOS) e.id === this.getId() && e.saveState();
          super.saveState();
        }
        dispose() {
          this._input = void 0, this._options = void 0, super.dispose();
        }
      }, sTl.EDITOR_MEMENTOS = new Map(), xX = sTl, oTl = class xso extends at {
        constructor(e, n, i, r, s, o) {
          super(), this.id = e, this.key = n, this.memento = i, this.limit = r, this.editorGroupService = s, this.configurationService = o, this.cleanedUp = !1, this.shareEditorState = !1, this.updateConfiguration(void 0), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(e => this.updateConfiguration(e)));
        }
        updateConfiguration(e) {
          (!e || e.affectsConfiguration(void 0, "workbench.editor.sharedViewState")) && (this.shareEditorState = this.configurationService.getValue(void 0, "workbench.editor.sharedViewState") === !0);
        }
        saveEditorState(e, n, i) {
          const r = this.doGetResource(n);
          if (!r || !e) return;
          const s = this.doLoad();
          let o = s.get(r.toString());
          o || (o = Object.create(null), s.set(r.toString(), o)), o[e.id] = i, this.shareEditorState && (o[xso.SHARED_EDITOR_STATE] = i), Pk(n) && this.clearEditorStateOnDispose(r, n);
        }
        loadEditorState(e, n) {
          const i = this.doGetResource(n);
          if (!i || !e) return;
          const s = this.doLoad().get(i.toString());
          if (s) {
            const o = s[e.id];
            if (o) return o;
            if (this.shareEditorState) return s[xso.SHARED_EDITOR_STATE];
          }
        }
        clearEditorState(e, n) {
          Pk(e) && this.editorDisposables?.delete(e);
          const i = this.doGetResource(e);
          if (i) {
            const r = this.doLoad();
            if (n) {
              const s = r.get(i.toString());
              s && (delete s[n.id], NOe(s) && r.delete(i.toString()));
            } else r.delete(i.toString());
          }
        }
        clearEditorStateOnDispose(e, n) {
          this.editorDisposables || (this.editorDisposables = new Map()), this.editorDisposables.has(n) || this.editorDisposables.set(n, sn.once(n.onWillDispose)(() => {
            this.clearEditorState(e), this.editorDisposables?.delete(n);
          }));
        }
        moveEditorState(e, n, i) {
          const r = this.doLoad(),
            s = [...r.keys()];
          for (const o of s) {
            const a = st.parse(o);
            if (!i.isEqualOrParent(a, e)) continue;
            let l;
            if (Xc(e, a)) l = n;else {
              const u = NMo(a.path, e.path);
              l = js(n, a.path.substr(u + e.path.length + 1));
            }
            const c = r.get(o, r$e.None);
            c && (r.delete(o), r.set(l.toString(), c));
          }
        }
        doGetResource(e) {
          return Pk(e) ? e.resource : e;
        }
        doLoad() {
          if (!this.cache) {
            this.cache = new Mv(this.limit);
            const e = this.memento[this.key];
            Array.isArray(e) && this.cache.fromJSON(e);
          }
          return this.cache;
        }
        saveState() {
          const e = this.doLoad();
          this.cleanedUp || (this.cleanUp(), this.cleanedUp = !0), this.memento[this.key] = e.toJSON();
        }
        cleanUp() {
          const e = this.doLoad(),
            n = [...e.entries()];
          for (const [i, r] of n) for (const s of Object.keys(r)) {
            const o = Number(s);
            o === xso.SHARED_EDITOR_STATE && this.shareEditorState || this.editorGroupService.getGroup(o) || (delete r[o], NOe(r) && e.delete(i));
          }
        }
      }, oTl.SHARED_EDITOR_STATE = -1, bVf = oTl;
    }
  }),
  pC,
  aTl,
  yVf,
  OV = L({
    "sideBySideEditorInput.js"() {
      "use strict";

      E(), qt(), Lt(), To(), $o(), cd(), BO(), pC = class extends MA {
        constructor(t, e, n, i, r) {
          super(), this.preferredName = t, this.preferredDescription = e, this.secondary = n, this.primary = i, this.editorService = r, this.hasIdenticalSides = this.primary.matches(this.secondary), this.registerListeners();
        }
        get typeId() {
          return pC.ID;
        }
        get capabilities() {
          let t = this.primary.capabilities;
          return t &= -33, this.secondary.hasCapability(16) && (t |= 16), this.secondary.hasCapability(8) && (t |= 8), t |= 256, t;
        }
        get resource() {
          if (this.hasIdenticalSides) return this.primary.resource;
        }
        registerListeners() {
          this._register(sn.once(sn.any(this.primary.onWillDispose, this.secondary.onWillDispose))(() => {
            this.isDisposed() || this.dispose();
          })), this._register(this.primary.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._register(this.primary.onDidChangeCapabilities(() => this._onDidChangeCapabilities.fire())), this._register(this.secondary.onDidChangeCapabilities(() => this._onDidChangeCapabilities.fire())), this._register(this.primary.onDidChangeLabel(() => this._onDidChangeLabel.fire())), this._register(this.secondary.onDidChangeLabel(() => this._onDidChangeLabel.fire()));
        }
        getName() {
          const t = this.getPreferredName();
          return t || (this.hasIdenticalSides ? this.primary.getName() : D(4359, null, this.secondary.getName(), this.primary.getName()));
        }
        getPreferredName() {
          return this.preferredName;
        }
        getDescription(t) {
          const e = this.getPreferredDescription();
          return e || (this.hasIdenticalSides ? this.primary.getDescription(t) : super.getDescription(t));
        }
        getPreferredDescription() {
          return this.preferredDescription;
        }
        getTitle(t) {
          let e;
          this.hasIdenticalSides ? e = this.primary.getTitle(t) ?? this.getName() : e = super.getTitle(t);
          const n = this.getPreferredTitle();
          return n && (e = `${n} (${e})`), e;
        }
        getPreferredTitle() {
          if (this.preferredName && this.preferredDescription) return `${this.preferredName} ${this.preferredDescription}`;
          if (this.preferredName || this.preferredDescription) return this.preferredName ?? this.preferredDescription;
        }
        getLabelExtraClasses() {
          return this.hasIdenticalSides ? this.primary.getLabelExtraClasses() : super.getLabelExtraClasses();
        }
        getAriaLabel() {
          return this.hasIdenticalSides ? this.primary.getAriaLabel() : super.getAriaLabel();
        }
        getTelemetryDescriptor() {
          return {
            ...this.primary.getTelemetryDescriptor(),
            ...super.getTelemetryDescriptor()
          };
        }
        isDirty() {
          return this.primary.isDirty();
        }
        isSaving() {
          return this.primary.isSaving();
        }
        async save(t, e) {
          const n = await this.primary.save(t, e);
          return this.saveResultToEditor(n);
        }
        async saveAs(t, e) {
          const n = await this.primary.saveAs(t, e);
          return this.saveResultToEditor(n);
        }
        saveResultToEditor(t) {
          if (!t || !this.hasIdenticalSides) return t;
          if (this.primary.matches(t)) return this;
          if (t instanceof MA) return new pC(this.preferredName, this.preferredDescription, t, t, this.editorService);
          if (!sne(t) && !lyn(t) && !U6e(t) && !RRe(t) && !cyn(t)) return {
            primary: t,
            secondary: t,
            label: this.preferredName,
            description: this.preferredDescription
          };
        }
        revert(t, e) {
          return this.primary.revert(t, e);
        }
        async rename(t, e) {
          if (!this.hasIdenticalSides) return;
          const n = await this.primary.rename(t, e);
          if (n) {
            if (Pk(n.editor)) return {
              editor: new pC(this.preferredName, this.preferredDescription, n.editor, n.editor, this.editorService),
              options: {
                ...n.options,
                viewState: ayn(this, t, this.editorService)
              }
            };
            if (jY(n.editor)) return {
              editor: {
                label: this.preferredName,
                description: this.preferredDescription,
                primary: n.editor,
                secondary: n.editor,
                options: {
                  ...n.options,
                  viewState: ayn(this, t, this.editorService)
                }
              }
            };
          }
        }
        isReadonly() {
          return this.primary.isReadonly();
        }
        toUntyped(t) {
          const e = this.primary.toUntyped(t),
            n = this.secondary.toUntyped(t);
          if (e && n && !sne(e) && !sne(n) && !lyn(e) && !lyn(n) && !U6e(e) && !U6e(n) && !RRe(e) && !RRe(n) && !cyn(e) && !cyn(n)) {
            const i = {
              label: this.preferredName,
              description: this.preferredDescription,
              primary: e,
              secondary: n
            };
            return typeof t?.preserveViewState == "number" && (i.options = {
              viewState: ayn(this, t.preserveViewState, this.editorService)
            }), i;
          }
        }
        matches(t) {
          return this === t ? !0 : zna(t) || sne(t) ? !1 : t instanceof pC ? this.primary.matches(t.primary) && this.secondary.matches(t.secondary) : U6e(t) ? this.primary.matches(t.primary) && this.secondary.matches(t.secondary) : !1;
        }
      }, pC.ID = "workbench.editorinputs.sidebysideEditorInput", pC = Ae([F(4, mr)], pC), aTl = class {
        canSerialize(t) {
          const e = t;
          if (e.primary && e.secondary) {
            const [n, i] = this.getSerializers(e.secondary.typeId, e.primary.typeId);
            return !!(n?.canSerialize(e.secondary) && i?.canSerialize(e.primary));
          }
          return !1;
        }
        serialize(t) {
          const e = t;
          if (e.primary && e.secondary) {
            const [n, i] = this.getSerializers(e.secondary.typeId, e.primary.typeId);
            if (i && n) {
              const r = i.serialize(e.primary),
                s = n.serialize(e.secondary);
              if (r && s) {
                const o = {
                  name: e.getPreferredName(),
                  description: e.getPreferredDescription(),
                  primarySerialized: r,
                  secondarySerialized: s,
                  primaryTypeId: e.primary.typeId,
                  secondaryTypeId: e.secondary.typeId
                };
                return JSON.stringify(o);
              }
            }
          }
        }
        deserialize(t, e) {
          const n = JSON.parse(e),
            [i, r] = this.getSerializers(n.secondaryTypeId, n.primaryTypeId);
          if (r && i) {
            const s = r.deserialize(t, n.primarySerialized),
              o = i.deserialize(t, n.secondarySerialized);
            if (s instanceof MA && o instanceof MA) return this.createEditorInput(t, n.name, n.description, o, s);
          }
        }
        getSerializers(t, e) {
          const n = Ui.as(Vv.EditorFactory);
          return [n.getEditorSerializer(t), n.getEditorSerializer(e)];
        }
      }, yVf = class extends aTl {
        createEditorInput(t, e, n, i, r) {
          return t.createInstance(pC, e, n, i, r);
        }
      };
    }
  });
function EMe(t) {
  switch (t) {
    case "exclusive":
      return 5;
    case "default":
      return 4;
    case "builtin":
      return 3;
    case "option":
    default:
      return 1;
  }
}
function _vs(t, e) {
  if (new Set([Mt.extension, Mt.webviewPanel, Mt.vscodeWorkspaceTrust, Mt.walkThrough, Mt.vscodeSettings, Mt.aiSettings, Mt.aiChat]).has(e.scheme)) return !1;
  const r = typeof t == "string" && t.indexOf(Cd.sep) >= 0 ? `${e.scheme}:${e.path}` : Ta(e);
  return f$(typeof t == "string" ? t.toLowerCase() : t, r.toLowerCase());
}
var NF,
  lTl,
  SVf,
  kVf,
  nw,
  LF = L({
    "editorResolverService.js"() {
      "use strict";

      E(), WB(), Yi(), Gl(), Rr(), Lt(), r5(), Jf(), kt(), To(), NF = Qn("editorResolverService"), lTl = "workbench.editorAssociations", SVf = Ui.as(_p.Configuration), kVf = {
        ...Kpe,
        properties: {
          "workbench.editorAssociations": {
            type: "object",
            markdownDescription: D(12407, null),
            additionalProperties: {
              type: "string"
            }
          }
        }
      }, SVf.registerConfiguration(kVf), nw = (t => (t.builtin = "builtin", t.option = "option", t.exclusive = "exclusive", t.default = "default", t))(nw || {});
    }
  });
function wVf(t) {
  return t;
}
var jIt = L({
  "browserIds.js"() {
    "use strict";

    E();
  }
});
function Zlt() {
  const t = xi();
  return t.replace(/-/g, "").slice(0, CVf);
}
var CVf,
  TVf = L({
    "browserTabId.js"() {
      "use strict";

      E(), ta(), jIt(), CVf = 6;
    }
  });
function cTl(t) {
  switch (t) {
    case "opener_service":
    case "open_browser_urls_service":
      return "system";
    case "mcp_tool":
      return "agent";
    case "composer_input":
    case "editor_title_plus_button":
    case "context_menu_new_tab":
    case "target_blank":
    case "keyboard_shortcut":
    case "ipc_open_url":
    case "command_palette":
      return "user";
    default:
      return t;
  }
}
function EVf(t, e, n) {
  if (n?.headless || e !== "mcp_tool" || !t) return !1;
  try {
    const i = new URL(t);
    return (i.protocol === "http:" || i.protocol === "https:") && s4e(i.hostname);
  } catch {
    return !1;
  }
}
var IVf = L({
    "browserAnalytics.js"() {
      "use strict";

      E(), PO();
    }
  }),
  FG,
  ume = L({
    "glass-panel-resource-ownership-service.js"() {
      "use strict";

      E(), kt(), FG = gl("glassPanelResourceOwnershipService");
    }
  });
import { createContext as Dy0, useMemo as Ny0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ly0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $It({
  services: t,
  children: e
}) {
  const n = Ny0(() => ({
    ...t
  }), [t]);
  return Ly0(bvs.Provider, {
    value: n,
    children: e
  });
}
var xVf,
  bvs,
  lXt = L({
    "workspace-context.react.js"() {
      "use strict";

      E(), xVf = new Proxy({}, {
        get() {
          throw new Error("useRootWorkspace must be used within a RootWorkspaceProvider");
        }
      }), bvs = Dy0(xVf);
    }
  }),
  yvs,
  uTl = L({
    "workbenchWorkspaceInstanceService.js"() {
      "use strict";

      E(), kt(), yvs = Qn("workbenchWorkspaceInstanceService");
    }
  });
function Svs(t, e) {
  if (!t) return oR;
  const n = t.trim().toLowerCase();
  if (!n) return oR;
  if (e.isRegisteredLanguageId(n)) return n;
  const i = HVf[n];
  if (i && e.isRegisteredLanguageId(i)) return i;
  const r = e.getLanguageIdByLanguageName(t);
  return r || e.guessLanguageIdByFilepathOrFirstLine(st.file(`fence.${n}`)) || oR;
}
function hMi(t, e, n) {
  _D.convertToEndOffset(e, t.length);
  const i = new _D(e, t, n.languageIdCodec).inflate(),
    r = [];
  let s = 0;
  for (let o = 0; o < i.getCount(); o++) {
    const a = i.getEndOffset(o),
      l = t.slice(s, a);
    l.length > 0 && r.push({
      content: l,
      className: i.getClassName(o) || void 0,
      col: s
    }), s = a;
  }
  return r.length > 0 ? r : [{
    content: t,
    col: 0
  }];
}
function Oy0(t, e) {
  return [...new Set(t)].filter(n => n > 0 && n <= e).sort((n, i) => n - i).slice(0, LVf);
}
function AVf(t) {
  const e = /\S/.exec(t);
  return e ? e.index + 1 : 0;
}
function Fy0(t, e) {
  let n = AVf(t[e - 1] ?? "");
  const i = [];
  let r = 0;
  const s = Math.max(0, e - 1 - FVf);
  for (let o = e - 2; n > 1 && o >= s && i.length < OVf; o--) {
    const a = t[o],
      l = AVf(a);
    if (l !== 0 && !(l >= n) && !(a.length > dMn)) {
      if (r + a.length > BVf) break;
      i.push(a), r += a.length, n = l;
    }
  }
  return i.reverse();
}
function By0(t, e) {
  if (e.length === 0) return [];
  const n = [];
  let i = e[0],
    r = i,
    s = [i];
  const o = () => {
    n.push({
      startLineNumber: i,
      endLineNumber: r,
      requestedLineNumbers: s,
      heuristicPrefixLines: Fy0(t, i)
    });
  };
  for (let a = 1; a < e.length; a++) {
    const l = e[a];
    if (l - r <= UVf) {
      r = l, s.push(l);
      continue;
    }
    o(), i = l, r = l, s = [l];
  }
  return o(), n;
}
function Uy0(t, e) {
  return t.length <= dMn && e.tokenizedLines < pMi && e.tokenizedChars + t.length <= uMn;
}
function RVf(t, e) {
  return Uy0(t, e) ? (e.tokenizedLines++, e.tokenizedChars += t.length, !0) : !1;
}
function PVf(t) {
  return t.tokenizedLines >= pMi || t.tokenizedChars >= uMn;
}
function cXt(t) {
  return t.split(cMn).map(e => [{
    content: e,
    col: 0
  }]);
}
function MVf(t) {
  let e = 0,
    n = 0;
  for (let i = 0; i < t.length; i++) {
    const r = t.charCodeAt(i);
    if (r !== 10 && r !== 13) continue;
    if (i - n > dMn) return {
      hasOverlongLine: !0,
      lastCommittableEolEnd: e
    };
    const s = r === 13 && t.charCodeAt(i + 1) === 10 ? 2 : 1,
      o = i + s;
    r === 13 && s === 1 && o === t.length || (e = o), n = o, i = o - 1;
  }
  return {
    hasOverlongLine: t.length - n > dMn,
    lastCommittableEolEnd: e
  };
}
function jy0(t, e) {
  return new WVf(t, e);
}
function $y0(t, e) {
  const n = [],
    i = {
      tokenizedLines: 0,
      tokenizedChars: 0
    };
  for (const r of By0(t, e)) {
    const s = {
      lines: [],
      emit: []
    };
    n.push(s);
    for (const a of r.heuristicPrefixLines) {
      if (!RVf(a, i)) {
        if (PVf(i)) return n;
        continue;
      }
      s.lines.push(a), s.emit.push(0);
    }
    const o = new Set(r.requestedLineNumbers);
    for (let a = r.startLineNumber; a <= r.endLineNumber; a++) {
      const l = t[a - 1];
      if (!RVf(l, i)) {
        if (PVf(i)) return n;
        continue;
      }
      s.lines.push(l), s.emit.push(o.has(a) ? a : 0);
    }
  }
  return n;
}
function kvs(t, e) {
  return async ({
    language: n,
    text: i,
    lineNumbers: r
  }) => {
    if (r.length === 0) return new Map();
    const s = i.split(/\r\n|\r|\n/),
      o = Oy0(r, s.length);
    if (o.length === 0) return new Map();
    const a = Svs(n, t),
      l = $y0(s, o),
      c = new Map(),
      u = await e?.tokenizeLines(a, l);
    if (u !== void 0) {
      const h = l.flatMap(p => p.emit.filter(f => f > 0));
      return u.forEach((p, f) => {
        const g = h[f];
        c.set(g, hMi(s[g - 1], p, t));
      }), c;
    }
    const d = HI.get(a) ?? (await HI.getOrCreate(a));
    if (!d) return c;
    for (const h of l) {
      let p = d.getInitialState();
      for (let f = 0; f < h.lines.length; f++) {
        await $Vf.yieldIfExhausted();
        const g = h.lines[f],
          _ = d.tokenizeEncoded(g, !0, p),
          b = h.emit[f];
        b > 0 && c.set(b, hMi(g, _.tokens, t)), p = _.endState;
      }
    }
    return c;
  };
}
function dTl(t) {
  const e = kvs(t),
    n = new Set();
  return bKp(i => {
    const r = Svs(i.language, t);
    return HI.get(r) || n.add(r), e(i);
  }, i => {
    const r = HI.onDidChange(s => {
      let o = !1;
      for (const a of s.changedLanguages) o = n.delete(a) || o;
      (s.changedColorMap || o) && i();
    });
    return {
      dispose: () => r.dispose()
    };
  });
}
function hTl(t, e) {
  const n = Svs(t, e);
  return n === oR || !e.isRegisteredLanguageId(n) ? void 0 : n;
}
function DVf(t, e) {
  const n = hTl(t, e);
  if (n === void 0) return null;
  const i = HI.get(n);
  return i || HI.getOrCreate(n), i;
}
function NVf(t, e, n, i) {
  if (e.length > dMn) return {
    tokens: [{
      content: e,
      col: 0
    }],
    endState: n
  };
  const r = t.tokenizeEncoded(e, !0, n);
  return {
    tokens: hMi(e, r.tokens, i),
    endState: r.endState
  };
}
function Hy0(t, e) {
  return {
    languageStatus(n) {
      const i = hTl(n, t);
      return i === void 0 ? "no-grammar" : HI.get(i) ? "loaded" : "unloaded";
    },
    async loadLanguage(n) {
      const i = hTl(n, t);
      return i === void 0 || (await HI.getOrCreate(i)) !== null;
    },
    onDidLoadLanguage(n) {
      const i = HI.onDidChange(r => {
        r.changedLanguages.length > 0 && n();
      });
      return () => i.dispose();
    },
    tokenizeSync(n, i) {
      if (n.length > uMn) return cXt(n);
      const r = DVf(i, t);
      if (!r) return cXt(n);
      try {
        const s = n.split(cMn),
          o = [];
        let a = r.getInitialState();
        for (const l of s) {
          if (o.length >= pMi) {
            o.push([{
              content: l,
              col: 0
            }]);
            continue;
          }
          const c = NVf(r, l, a, t);
          o.push(c.tokens), a = c.endState;
        }
        return o;
      } catch {
        return cXt(n);
      }
    },
    createIncrementalTokenizer(n) {
      return new GVf(t, Math.max(1, n?.maxCachedTexts ?? qVf));
    },
    lineTokenizer: kvs(t, e)
  };
}
var cMn,
  LVf,
  pMi,
  uMn,
  OVf,
  FVf,
  BVf,
  dMn,
  UVf,
  jVf,
  $Vf,
  HVf,
  WVf,
  GVf,
  qVf,
  hMn = L({
    "vscodeCodeLineTokenizer.js"() {
      "use strict";

      E(), Rt(), Kg(), Sn(), Ey(), b4(), AY(), cMn = /\r\n|\r|\n/, LVf = 512, pMi = 1500, uMn = 2e5, OVf = 200, FVf = 1e3, BVf = 5e4, dMn = 2e4, UVf = 20, jVf = 12, $Vf = new _be(jVf), HVf = {
        bash: "shellscript",
        fish: "shellscript",
        sh: "shellscript",
        shell: "shellscript",
        text: oR,
        zsh: "shellscript"
      }, WVf = class {
        constructor(t, e) {
          this.languageService = t, this.cache = e, this.committedCode = "", this.committedLines = [], this.committedState = null, this.waitingForSupport = !1;
        }
        update({
          code: t,
          language: e,
          streaming: n = !1
        }) {
          if (!this.waitingForSupport && this.lastResult !== void 0 && t === this.lastCode && e === this.language) return this.lastResult;
          (e !== this.language || !t.startsWith(this.committedCode)) && this.reset(e);
          try {
            const i = this.compute(t, e, n);
            return this.waitingForSupport || (this.lastCode = t, this.lastResult = i), i;
          } catch {
            this.reset(e);
            const i = cXt(t);
            return this.lastCode = t, this.lastResult = i, i;
          }
        }
        reset(t) {
          this.language = t, this.committedCode = "", this.committedLines = [], this.committedState = null, this.waitingForSupport = !1, this.lastCode = void 0, this.lastResult = void 0, this.ownCacheEntry = void 0;
        }
        compute(t, e, n) {
          let i = t.slice(this.committedCode.length);
          if (t.length > uMn) return cXt(t);
          let r = MVf(i);
          if (r.hasOverlongLine) return cXt(t);
          const s = Svs(e, this.languageService),
            o = HI.get(s);
          if (!o) return this.waitingForSupport = !0, HI.getOrCreate(s), cXt(t);
          if (this.waitingForSupport = !1, this.cache !== void 0 && this.committedState === null) {
            const d = this.cache.get(s, o, t) ?? this.cache.findStreamingPrefix(s, o, t);
            if (d !== void 0) {
              if (this.committedCode = d.committedCode, this.committedLines = d.lines.slice(0, d.committedLineCount), this.committedState = d.committedState?.clone() ?? null, d.code === t) return d.lines;
              i = t.slice(this.committedCode.length), r = MVf(i);
            }
          }
          let a = this.committedState ?? o.getInitialState();
          if (r.lastCommittableEolEnd > 0) {
            const d = i.slice(0, r.lastCommittableEolEnd),
              h = d.split(cMn);
            h.pop();
            for (const p of h) {
              const f = o.tokenizeEncoded(p, !0, a);
              this.committedLines.push(hMi(p, f.tokens, this.languageService)), a = f.endState;
            }
            this.committedCode += d, this.committedState = a;
          }
          const l = [...this.committedLines],
            u = t.slice(this.committedCode.length).split(cMn);
          for (let d = 0; d < u.length; d++) {
            const h = u[d],
              p = o.tokenizeEncoded(h, d < u.length - 1, a);
            l.push(hMi(h, p.tokens, this.languageService)), a = p.endState;
          }
          if (this.cache !== void 0) {
            const d = {
              languageId: s,
              tokenizationSupport: o,
              code: t,
              lines: l,
              committedCode: this.committedCode,
              committedLineCount: this.committedLines.length,
              committedState: this.committedState?.clone() ?? null
            };
            this.cache.set(d, {
              previous: this.ownCacheEntry,
              streaming: n
            }), this.ownCacheEntry = d;
          }
          return l;
        }
      }, GVf = class {
        constructor(t, e) {
          this.languageService = t, this.maxCachedTexts = e, this.texts = new Map();
        }
        tokenizeLines(t, e, n) {
          const i = new Map();
          if (n.length === 0) return i;
          const r = this.getTextState(t, e);
          this.advanceTo(t, r, Math.min(Math.max(...n), r.lines.length));
          for (const s of n) s < 1 || i.set(s, r.tokensByLine[s - 1] ?? [{
            content: r.lines[s - 1] ?? "",
            col: 0
          }]);
          return i;
        }
        tokenizedLineCount(t, e) {
          return this.texts.get(`${t}\0${e}`)?.tokensByLine.length ?? 0;
        }
        advanceTo(t, e, n) {
          if (e.tokensByLine.length >= n) return;
          const i = DVf(t, this.languageService);
          if (!i) return;
          let r = e.endState ?? i.getInitialState();
          for (; e.tokensByLine.length < n;) {
            const s = e.lines[e.tokensByLine.length];
            if (!e.exhausted && (e.tokensByLine.length >= pMi || e.tokenizedChars + s.length > uMn) && (e.exhausted = !0), e.exhausted) {
              e.tokensByLine.push([{
                content: s,
                col: 0
              }]);
              continue;
            }
            try {
              const o = NVf(i, s, r, this.languageService);
              e.tokensByLine.push(o.tokens), e.tokenizedChars += s.length, r = o.endState;
            } catch {
              e.exhausted = !0, e.tokensByLine.push([{
                content: s,
                col: 0
              }]);
            }
          }
          e.endState = r;
        }
        getTextState(t, e) {
          const n = `${t}\0${e}`,
            i = this.texts.get(n);
          if (i) return this.texts.delete(n), this.texts.set(n, i), i;
          const r = {
            lines: e.split(cMn),
            tokensByLine: [],
            endState: void 0,
            tokenizedChars: 0,
            exhausted: !1
          };
          for (this.texts.set(n, r); this.texts.size > this.maxCachedTexts;) {
            const s = this.texts.keys().next().value;
            if (s === void 0) break;
            this.texts.delete(s);
          }
          return r;
        }
      }, qVf = 8;
    }
  });
import { useCallback as Wy0, useSyncExternalStore as Gy0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as qy0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zy0(t, e) {
  const n = HI.getColorMap() ?? VVf;
  let i = mTl.get(n);
  i === void 0 && (i = new WeakMap(), mTl.set(n, i));
  let r = i.get(t);
  r === void 0 && (r = new WeakMap(), i.set(t, r));
  let s = r.get(e);
  return s === void 0 && (s = Hy0(t, e), r.set(e, s)), s;
}
function Vy0(t) {
  const e = HI.onDidChange(n => {
    n.changedColorMap && t();
  });
  return () => e.dispose();
}
function zVf(t, e = KVf) {
  const n = Wy0(() => zy0(t, e), [t, e]);
  return Gy0(Vy0, n, n);
}
function pTl({
  languageService: t,
  children: e
}) {
  const n = zVf(t);
  return qy0(sWh, {
    tokenizer: n,
    children: e
  });
}
var VVf,
  KVf,
  mTl,
  wvs = L({
    "vscodeCodeTokenizerProvider.react.js"() {
      "use strict";

      E(), Rt(), Ey(), hMn(), VVf = [], KVf = {
        tokenizeLines: async () => {}
      }, mTl = new WeakMap();
    }
  });
function YVf(t, e) {
  return pMn.set(t, e), On(() => {
    pMn.get(t) === e && pMn.delete(t);
  });
}