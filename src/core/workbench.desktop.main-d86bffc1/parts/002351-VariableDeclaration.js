var kne = class {
  constructor(e, t, n, i, r) {
    this._markerNavigationService = t, this._contextKeyService = n, this._editorService = i, this._instantiationService = r, this._sessionDispoables = new We(), this._editor = e, this._widgetVisible = bPp.bindTo(this._contextKeyService);
  }
  static get(e) {
    return e.getContribution(kne.ID);
  }
  dispose() {
    this._cleanUp(), this._sessionDispoables.dispose();
  }
  _cleanUp() {
    this._widgetVisible.reset(), this._sessionDispoables.clear(), this._widget = void 0, this._model = void 0;
  }
  _getOrCreateModel(e) {
    if (this._model && this._model.matches(e)) return this._model;
    let t = !1;
    return this._model && (t = !0, this._cleanUp()), this._model = this._markerNavigationService.getMarkerList(e), t && this._model.move(!0, this._editor.getModel(), this._editor.getPosition()), this._widget = this._instantiationService.createInstance(NIt, this._editor), this._widget.onDidClose(() => this.close(), this, this._sessionDispoables), this._widgetVisible.set(!0), this._sessionDispoables.add(this._model), this._sessionDispoables.add(this._widget), this._sessionDispoables.add(this._editor.onDidChangeCursorPosition(n => {
      (!this._model?.selected || !_t.containsPosition(this._model?.selected.marker, n.position)) && this._model?.resetIndex();
    })), this._sessionDispoables.add(this._model.onDidChange(() => {
      if (!this._widget || !this._widget.position || !this._model) return;
      const n = this._model.find(this._editor.getModel().uri, this._widget.position);
      n ? this._widget.updateMarker(n.marker) : this._widget.showStale();
    })), this._sessionDispoables.add(this._widget.onDidSelectRelatedInformation(n => {
      this._editorService.openCodeEditor({
        resource: n.resource,
        options: {
          pinned: !0,
          revealIfOpened: !0,
          selection: _t.lift(n).collapseToStart()
        }
      }, this._editor), this.close(!1);
    })), this._sessionDispoables.add(this._editor.onDidChangeModel(() => this._cleanUp())), this._model;
  }
  close(e = !0) {
    this._cleanUp(), e && this._editor.focus();
  }
  showAtMarker(e) {
    if (!this._editor.hasModel()) return;
    const t = this._editor.getModel(),
      n = this._getOrCreateModel(t.uri);
    n.resetIndex(), n.move(!0, t, new Yn(e.startLineNumber, e.startColumn), !0), n.selected && this._widget.showAtMarker(n.selected.marker, n.selected.index, n.selected.total);
  }
  async showMarkerAtCursorIfExists() {
    if (!this._editor.hasModel()) return;
    const t = this._getOrCreateModel(this._editor.getModel().uri).find(this._editor.getModel().uri, this._editor.getPosition());
    t && this._widget.showAtMarker(t.marker, t.index, t.total, !0);
  }
  async navigate(e, t) {
    if (!this._editor.hasModel()) return;
    const n = this._editor.getModel(),
      i = this._getOrCreateModel(t ? void 0 : n.uri);
    if (i.move(e, n, this._editor.getPosition()), !!i.selected) if (i.selected.marker.resource.toString() !== n.uri.toString()) {
      this._cleanUp();
      const r = await this._editorService.openCodeEditor({
        resource: i.selected.marker.resource,
        options: {
          pinned: !1,
          revealIfOpened: !0,
          selectionRevealType: 2,
          selection: i.selected.marker
        }
      }, this._editor);
      r && (kne.get(r)?.close(), kne.get(r)?.navigate(e, t));
    } else this._widget.showAtMarker(i.selected.marker, i.selected.index, i.selected.total);
  }
};
kne.ID = "editor.contrib.markerController", kne = re([C(1, Pzo), C(2, Tn), C(3, ic), C(4, wt)], kne);
var IHn = class extends Ka {
    constructor(e, t, n, i = !1) {
      super(n), this._next = e, this._multiFile = t, this._thisMarker = i;
    }
    async run(e, t) {
      t.hasModel() && (this._thisMarker ? await kne.get(t)?.showMarkerAtCursorIfExists() : await kne.get(t)?.navigate(this._next, this._multiFile));
    }
  },
  Fzo = class $Pr extends IHn {
    constructor() {
      super(!0, !1, {
        id: $Pr.ID,
        label: $Pr.LABEL,
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Me.Alt | ve.F8,
          weight: 100
        },
        menuOpts: {
          menuId: NIt.TitleMenu,
          title: $Pr.LABEL.value,
          icon: Fi("marker-navigation-next", Oe.arrowDown, k(1153, null)),
          group: "navigation",
          order: 1
        }
      });
    }
  };
Fzo.ID = c8c, Fzo.LABEL = De(1158, "Go to Next Problem (Error, Warning, Info)");
var _Pp = Fzo,
  Bzo = class zUa extends IHn {
    constructor() {
      super(!0, !1, {
        id: zUa.ID,
        label: zUa.LABEL,
        alias: "Go to Problem at Cursor (Error, Warning, Info)",
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Me.CtrlCmd | Me.Alt | ve.F8,
          weight: 100
        }
      }, !0);
    }
  };
Bzo.ID = l8c, Bzo.LABEL = k(1154, null);
var Pxb = Bzo,
  Uzo = class HPr extends IHn {
    constructor() {
      super(!1, !1, {
        id: HPr.ID,
        label: HPr.LABEL,
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Me.Shift | Me.Alt | ve.F8,
          weight: 100
        },
        menuOpts: {
          menuId: NIt.TitleMenu,
          title: HPr.LABEL.value,
          icon: Fi("marker-navigation-previous", Oe.arrowUp, k(1155, null)),
          group: "navigation",
          order: 2
        }
      });
    }
  };
Uzo.ID = "editor.action.marker.prev", Uzo.LABEL = De(1159, "Go to Previous Problem (Error, Warning, Info)");
var Lxb = Uzo,
  Nxb = class extends IHn {
    constructor() {
      super(!0, !0, {
        id: "editor.action.marker.nextInFiles",
        label: De(1160, "Go to Next Problem in Files (Error, Warning, Info)"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: ve.F8,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarGoMenu,
          title: k(1156, null),
          group: "6_problem_nav",
          order: 1
        }
      });
    }
  },
  Oxb = class extends IHn {
    constructor() {
      super(!1, !0, {
        id: "editor.action.marker.prevInFiles",
        label: De(1161, "Go to Previous Problem in Files (Error, Warning, Info)"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Me.Shift | ve.F8,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarGoMenu,
          title: k(1157, null),
          group: "6_problem_nav",
          order: 2
        }
      });
    }
  };
vp(kne.ID, kne, 4), vo(_Pp), vo(Lxb), vo(Pxb), vo(Nxb), vo(Oxb);
var bPp = new Mt("markersNavigationVisible", !1),
  Fxb = h2.bindToContribution(kne.get);
Hc(new Fxb({
  id: "closeMarkersNavigation",
  precondition: bPp,
  handler: e => e.close(),
  kbOpts: {
    weight: 150,
    kbExpr: mn.focus,
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape]
  }
})), I(), Fo(), Qt(), ut(), Sn(), dn(), Wi(), nt(), Xn(), tc(), di(), Cc(), o6e(), eus(), lSn(), Jt();
var Bxb = class extends Ka {
  constructor() {
    super({
      id: "editor.action.debugEditorGpuRenderer",
      label: De(1240, "Developer: Debug Editor GPU Renderer"),
      alias: "Developer: Debug Editor GPU Renderer",
      precondition: he.true()
    });
  }
  async run(e, t) {
    const n = e.get(wt),
      r = await e.get(Vs).pick([{
        label: k(1237, null),
        id: "logTextureAtlasStats"
      }, {
        label: k(1238, null),
        id: "saveTextureAtlas"
      }, {
        label: k(1239, null),
        id: "drawGlyph"
      }], {
        canPickMany: !1
      });
    if (r) switch (r.id) {
      case "logTextureAtlasStats":
        n.invokeFunction(s => {
          const o = s.get(Gn),
            a = eT.atlas;
          if (!eT.atlas) {
            o.error("No texture atlas found");
            return;
          }
          const c = a.getStats();
          o.info(["Texture atlas stats", ...c].join(`

`));
        });
        break;
      case "saveTextureAtlas":
        n.invokeFunction(async s => {
          const o = s.get(ei),
            a = s.get(Mi),
            c = o.getWorkspace().folders;
          if (c.length > 0) {
            const l = eT.atlas,
              u = [];
            for (const [h, p] of l.pages.entries()) u.push(a.writeFile(Ae.joinPath(c[0].uri, `textureAtlasPage${h}_actual.png`), Ai.wrap(new Uint8Array(await (await p.source.convertToBlob()).arrayBuffer()))), a.writeFile(Ae.joinPath(c[0].uri, `textureAtlasPage${h}_usage.png`), Ai.wrap(new Uint8Array(await (await p.getUsagePreview()).arrayBuffer()))));
            await Promise.all(u);
          }
        });
        break;
      case "drawGlyph":
        n.invokeFunction(async s => {
          const o = s.get(qt),
            a = s.get(Mi),
            c = s.get(Vs),
            u = s.get(ei).getWorkspace().folders;
          if (u.length === 0) return;
          const h = eT.atlas,
            p = o.getValue("editor.fontFamily"),
            g = o.getValue("editor.fontSize"),
            f = new f5t(g, p, ua().devicePixelRatio, eT.decorationStyleCache);
          let v = await c.input({
            prompt: "Enter a character to draw (prefix with 0x for code point))"
          });
          if (!v) return;
          const b = v.match(/0x(?<codePoint>[0-9a-f]+)/i)?.groups?.codePoint;
          b !== void 0 && (v = String.fromCodePoint(parseInt(b, 16)));
          const y = 0,
            E = h.getGlyph(f, v, y, 0, 0);
          if (!E) return;
          const x = h.pages[E.pageIndex].source.getContext("2d")?.getImageData(E.x, E.y, E.w, E.h);
          if (!x) return;
          const A = new OffscreenCanvas(x.width, x.height);
          Hft(A.getContext("2d")).putImageData(x, 0, 0);
          const D = await A.convertToBlob({
              type: "image/png"
            }),
            L = Ae.joinPath(u[0].uri, `glyph_${v}_${y}_${g}px_${p.replaceAll(/[,\\\/\.'\s]/g, "_")}.png`);
          await a.writeFile(L, Ai.wrap(new Uint8Array(await D.arrayBuffer())));
        });
        break;
    }
  }
};
vo(Bxb), $np(), I(), I(), L1i(), Hr(), Cc(), rr(), wd(), nLe(), Vp(), ut(), EHi();
var yPp = (e => (e.NoAutoFocus = "noAutoFocus", e.FocusIfVisible = "focusIfVisible", e.AutoFocusImmediately = "autoFocusImmediately", e))(yPp || {}),
  Uxb = class extends Ka {
    constructor() {
      super({
        id: Ehs,
        label: De(1251, "Show or Focus Hover"),
        metadata: {
          description: De(1252, "Show or focus the editor hover which shows documentation, references, and other content for a symbol at the current cursor position."),
          args: [{
            name: "args",
            schema: {
              type: "object",
              properties: {
                focus: {
                  description: "Controls if and when the hover should take focus upon being triggered by this action.",
                  enum: ["noAutoFocus", "focusIfVisible", "autoFocusImmediately"],
                  enumDescriptions: [k(1248, null), k(1249, null), k(1250, null)],
                  default: "focusIfVisible"
                }
              }
            }
          }]
        },
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyI),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyI)
          },
          weight: 100
        }
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      const i = FI.get(t);
      if (!i) return;
      const r = n?.focus;
      let s = "focusIfVisible";
      Object.values(yPp).includes(r) ? s = r : typeof r == "boolean" && r && (s = "autoFocusImmediately");
      const o = c => {
          const l = t.getPosition(),
            u = new _t(l.lineNumber, l.column, l.lineNumber, l.column);
          i.showContentHover(u, 1, 2, c);
        },
        a = t.getOption(2) === 2;
      i.isHoverVisible ? s !== "noAutoFocus" ? i.focus() : o(a) : o(a || s === "autoFocusImmediately");
    }
  },
  $xb = class extends Ka {
    constructor() {
      super({
        id: Bnl,
        label: De(1253, "Show Definition Preview Hover"),
        precondition: void 0,
        metadata: {
          description: De(1254, "Show the definition preview hover in the editor.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      if (!n) return;
      const i = t.getPosition();
      if (!i) return;
      const r = new _t(i.lineNumber, i.column, i.lineNumber, i.column),
        s = Y2e.get(t);
      if (!s) return;
      s.startFindDefinitionFromCursor(i).then(() => {
        n.showContentHover(r, 1, 2, !0);
      });
    }
  },
  Hxb = class extends Ka {
    constructor() {
      super({
        id: Unl,
        label: De(1255, "Hide Hover"),
        alias: "Hide Content Hover",
        precondition: void 0
      });
    }
    run(e, t) {
      FI.get(t)?.hideContentHover();
    }
  },
  Wxb = class extends Ka {
    constructor() {
      super({
        id: $nl,
        label: De(1256, "Scroll Up Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.UpArrow,
          weight: 100
        },
        metadata: {
          description: De(1257, "Scroll up the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.scrollUp();
    }
  },
  Gxb = class extends Ka {
    constructor() {
      super({
        id: Hnl,
        label: De(1258, "Scroll Down Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.DownArrow,
          weight: 100
        },
        metadata: {
          description: De(1259, "Scroll down the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.scrollDown();
    }
  },
  jxb = class extends Ka {
    constructor() {
      super({
        id: Wnl,
        label: De(1260, "Scroll Left Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.LeftArrow,
          weight: 100
        },
        metadata: {
          description: De(1261, "Scroll left the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.scrollLeft();
    }
  },
  Vxb = class extends Ka {
    constructor() {
      super({
        id: Gnl,
        label: De(1262, "Scroll Right Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.RightArrow,
          weight: 100
        },
        metadata: {
          description: De(1263, "Scroll right the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.scrollRight();
    }
  },
  qxb = class extends Ka {
    constructor() {
      super({
        id: jnl,
        label: De(1264, "Page Up Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.PageUp,
          secondary: [Me.Alt | ve.UpArrow],
          weight: 100
        },
        metadata: {
          description: De(1265, "Page up the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.pageUp();
    }
  },
  zxb = class extends Ka {
    constructor() {
      super({
        id: Vnl,
        label: De(1266, "Page Down Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.PageDown,
          secondary: [Me.Alt | ve.DownArrow],
          weight: 100
        },
        metadata: {
          description: De(1267, "Page down the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.pageDown();
    }
  },
  Kxb = class extends Ka {
    constructor() {
      super({
        id: qnl,
        label: De(1268, "Go To Top Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.Home,
          secondary: [Me.CtrlCmd | ve.UpArrow],
          weight: 100
        },
        metadata: {
          description: De(1269, "Go to the top of the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.goToTop();
    }
  },
  Yxb = class extends Ka {
    constructor() {
      super({
        id: znl,
        label: De(1270, "Go To Bottom Hover"),
        precondition: mn.hoverFocused,
        kbOpts: {
          kbExpr: mn.hoverFocused,
          primary: ve.End,
          secondary: [Me.CtrlCmd | ve.DownArrow],
          weight: 100
        },
        metadata: {
          description: De(1271, "Go to the bottom of the editor hover.")
        }
      });
    }
    run(e, t) {
      const n = FI.get(t);
      n && n.goToBottom();
    }
  },
  Xxb = class extends Ka {
    constructor() {
      super({
        id: cvt,
        label: Ynl,
        alias: "Increase Hover Verbosity Level",
        precondition: mn.hoverVisible
      });
    }
    run(e, t, n) {
      const i = FI.get(t);
      if (!i) return;
      const r = n?.index !== void 0 ? n.index : i.focusedHoverPartIndex();
      i.updateHoverVerbosityLevel(H3.Increase, r, n?.focus);
    }
  },
  Zxb = class extends Ka {
    constructor() {
      super({
        id: lvt,
        label: Znl,
        alias: "Decrease Hover Verbosity Level",
        precondition: mn.hoverVisible
      });
    }
    run(e, t, n) {
      const i = FI.get(t);
      if (!i) return;
      const r = n?.index !== void 0 ? n.index : i.focusedHoverPartIndex();
      FI.get(t)?.updateHoverVerbosityLevel(H3.Decrease, r, n?.focus);
    }
  };
Cc(), oc(), us(), Eve(), ckn(), I(), Jt(), br(), gn(), ii(), Hr(), Xre(), qn(), we(), Ui(), rr(), Ih(), eSn(), Eve(), ut(), wi(), ao(), W_(), lo(), ap(), us(), Na(), nt(), El(), Ty(), ea(), Tg(), I(), Jt(), qn();
function SPp(e, t, n, i, r, s, o, a, c, l) {
  const u = ze("button.fix-in-composer"),
    h = Ze(u, ze("span.text"));
  if (h.innerText = e, u.style.border = "none", u.style.borderRadius = "2px", u.style.cursor = "pointer", u.style.padding = "4px 8px", u.style.fontSize = "12px", u.style.display = "inline-flex", u.style.alignItems = "center", u.style.justifyContent = "center", u.style.userSelect = "none", u.style.width = "150px", t ? (u.style.backgroundColor = "var(--vscode-button-background)", u.style.color = "var(--vscode-button-foreground)") : (u.style.backgroundColor = "var(--vscode-button-secondaryBackground)", u.style.color = "var(--vscode-button-secondaryForeground)"), u.style.marginRight = "8px", u.classList.add("fix-in-composer-button-hover"), c) {
    const p = Di ? "Cmd" : "Ctrl";
    u.title = `${p}+click to fix in new chat`;
  }
  return u.onclick = p => {
    const g = !(p.ctrlKey || p.metaKey);
    r.publicLogCapture("Submitted Fix With Agent"), i.trackEvent("hover_bar.submit_fix", {
      useCurrent: g,
      mode: "edit"
    }), n.fixLinterErrorWithAI({
      errorMessage: s,
      editorUri: o,
      range: a,
      addToCurrent: g,
      editor: l
    });
  }, u;
}
Rp(), BN(), eh(), Nu(), rae();
var Qxb = Me.CtrlCmd | Me.Shift | ve.KeyE,
  mvC = XFt(Qxb, dp),
  Jxb = Me.CtrlCmd | ve.Backspace,
  gvC = XFt(Jxb, dp),
  wne = ze,
  eAb = class {
    constructor(e, t, n) {
      this.owner = e, this.range = t, this.marker = n;
    }
    isValidForHoverAnchor(e) {
      return e.type === 1 && this.range.startColumn <= e.range.startColumn && this.range.endColumn >= e.range.endColumn;
    }
  },
  kPp = {
    type: 1,
    filter: {
      include: lv.QuickFix
    },
    triggerAction: D4.QuickFixHover
  },
  $zo = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
      this._editor = e, this._markerDecorationsService = t, this._openerService = n, this._languageFeaturesService = i, this.commandService = r, this.keybindingService = s, this.themeService = o, this._telemetryService = a, this.reactiveStorageService = c, this.instantiationService = l, this.languageService = u, this.composerService = h, this.analyticsService = p, this.backgroundComposerService = g, this.aiService = f, this.selectedContextService = v, this.hoverOrdinal = 1, this.recentMarkerCodeActionsInfo = void 0;
    }
    computeSync(e, t) {
      if (!this._editor.hasModel() || e.type !== 1 && !e.supportsMarkerHover) return [];
      const n = this._editor.getModel(),
        i = e.range.startLineNumber,
        r = n.getLineMaxColumn(i),
        s = [];
      for (const o of t) {
        const a = o.range.startLineNumber === i ? o.range.startColumn : 1,
          c = o.range.endLineNumber === i ? o.range.endColumn : r,
          l = this._markerDecorationsService.getMarker(n.uri, o);
        if (!l) continue;
        const u = new _t(e.range.startLineNumber, a, e.range.startLineNumber, c);
        s.push(new eAb(this, u, l));
      }
      return s;
    }
    renderHoverParts(e, t) {
      if (!t.length) return new AXe([]);
      const n = [];
      t.forEach(s => {
        const o = this._renderMarkerHover(s, e);
        e.fragment.appendChild(o.hoverElement), n.push(o);
      });
      const i = t.length === 1 ? t[0] : t.sort((s, o) => ac.compare(s.marker.severity, o.marker.severity))[0],
        r = this._renderMarkerStatusbar(e, i);
      return new AXe(n, r);
    }
    getAccessibleContent(e) {
      return e.marker.message;
    }
    _renderMarkerHover(e, t) {
      const n = new We(),
        i = document.createElement("div"),
        r = wne("div.hover-row");
      i.appendChild(r), r.tabIndex = 0;
      const s = Ze(r, wne("div.marker.hover-contents")),
        {
          source: o,
          message: a,
          code: c,
          relatedInformation: l
        } = e.marker;
      this._editor.applyFontInfo(s);
      const u = Ze(s, wne("span"));
      u.style.whiteSpace = "pre-wrap", u.innerText = a;
      const h = wne("div.fix-buttons-container");
      i.appendChild(h);
      const p = wne("div.fix-buttons-row");
      h.appendChild(p);
      const g = this.keybindingService.lookupKeybinding(xYs);
      p.appendChild(SPp("Fix with Agent" + (g ? ` (${g.getLabel()})` : ""), !0, this.composerService, this.analyticsService, this._telemetryService, e.marker.message, e.marker.resource.toString(), e.range, !0, this._editor));
      const f = this.backgroundComposerService.bcIdForThisWindow();
      if (f) {
        const w = SPp("Fix in Cloud Agent", !1, this.composerService, this.analyticsService, this._telemetryService, e.marker.message, e.marker.resource.toString(), e.range, !1);
        w.onclick = async () => {
          const E = {
              uri: e.marker.resource
            },
            x = await this.selectedContextService.getCodeChunksFromFileSelections([E]),
            A = new Nv({
              text: `For the code present, we get this error:
\`\`\`
${e.marker.message}
\`\`\`
How can I resolve this?`,
              type: kr.HUMAN,
              attachedCodeChunks: x
            });
          try {
            const M = new NLe({
              bcId: f,
              followupMessage: A,
              synchronous: !0,
              followupSource: Rc.EDITOR
            });
            await (await this.aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(M), this.backgroundComposerService.scrollInWindowBcToBottom();
          } catch (M) {
            console.error("[hover] Failed to submit fix to Background Agent", M);
          }
        }, p.appendChild(w);
      }
      const v = wne("div.fix-buttons-hint"),
        b = Di ? "\u2318" : "Ctrl";
      if (v.textContent = `${b}+click to open in new tab`, h.appendChild(v), o || c) if (c && typeof c != "string") {
        const w = wne("span");
        if (o) {
          const M = Ze(w, wne("span"));
          M.innerText = o;
        }
        const E = Ze(w, wne("a.code-link"));
        E.setAttribute("href", c.target.toString(!0)), n.add(Yt(E, "click", M => {
          this._openerService.open(c.target, {
            allowCommands: !0
          }), M.preventDefault(), M.stopPropagation();
        }));
        const x = Ze(E, wne("span"));
        x.innerText = c.value;
        const A = Ze(s, w);
        A.style.opacity = "0.6", A.style.paddingLeft = "6px";
      } else {
        const w = Ze(s, wne("span"));
        w.style.opacity = "0.6", w.style.paddingLeft = "6px", w.innerText = o && c ? `${o}(${c})` : o || `(${c})`;
      }
      if (iy(l)) for (const {
        message: w,
        resource: E,
        startLineNumber: x,
        startColumn: A
      } of l) {
        const M = Ze(s, wne("div"));
        M.style.marginTop = "8px";
        const D = Ze(M, wne("a"));
        D.innerText = `${_o(E)}(${x}, ${A}): `, D.style.cursor = "pointer", n.add(Yt(D, "click", O => {
          if (O.stopPropagation(), O.preventDefault(), this._openerService) {
            const F = {
              selection: {
                startLineNumber: x,
                startColumn: A
              }
            };
            this._openerService.open(E, {
              fromUserGesture: !0,
              editorOptions: F
            }).catch(Vr);
          }
        }));
        const L = Ze(M, wne("span"));
        L.innerText = w, this._editor.applyFontInfo(L);
      }
      return {
        hoverPart: e,
        hoverElement: i,
        dispose: () => n.dispose()
      };
    }
    _renderMarkerStatusbar(e, t) {
      const n = new We();
      if (t.marker.severity === ac.Error || t.marker.severity === ac.Warning || t.marker.severity === ac.Info) {
        const i = kne.get(this._editor);
        i && e.statusBar.addAction({
          label: k(1281, null),
          commandId: _Pp.ID,
          run: () => {
            e.hide(), i.showAtMarker(t.marker), this._editor.focus();
          }
        });
      }
      if (!this._editor.getOption(96)) {
        const i = e.statusBar.append(wne("div"));
        this.recentMarkerCodeActionsInfo && (xXe.makeKey(this.recentMarkerCodeActionsInfo.marker) === xXe.makeKey(t.marker) ? this.recentMarkerCodeActionsInfo.hasCodeActions || (i.textContent = k(1282, null)) : this.recentMarkerCodeActionsInfo = void 0);
        const r = this.recentMarkerCodeActionsInfo && !this.recentMarkerCodeActionsInfo.hasCodeActions ? Ee.None : nl(() => i.textContent = k(1283, null), 200, n);
        i.textContent || (i.textContent = "\xA0");
        const s = this.getCodeActions(t.marker);
        n.add(en(() => s.cancel())), s.then(o => {
          if (r.dispose(), this.recentMarkerCodeActionsInfo = {
            marker: t.marker,
            hasCodeActions: o.validActions.length > 0
          }, !this.recentMarkerCodeActionsInfo.hasCodeActions) {
            o.dispose(), i.textContent = k(1284, null);
            return;
          }
          i.style.display = "none";
          let a = !1;
          n.add(en(() => {
            a || o.dispose();
          })), e.statusBar.addAction({
            label: k(1285, null),
            commandId: gqo,
            run: l => {
              a = !0;
              const u = J8.get(this._editor),
                h = Nk(l);
              e.hide(), u?.showCodeActions(kPp, o, {
                x: h.left,
                y: h.top,
                width: h.width,
                height: h.height
              });
            }
          });
          const c = o.validActions.find(l => l.action.isAI);
          c && e.statusBar.addAction({
            label: c.action.title,
            commandId: c.action.command?.id ?? "",
            run: () => {
              J8.get(this._editor)?.applyCodeAction(c, !1, !1, Xye.FromProblemsHover);
            }
          });
        }, Vr);
      }
      return n;
    }
    getCodeActions(e) {
      return Vb(t => Yye(this._languageFeaturesService.codeActionProvider, this._editor.getModel(), new _t(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn), kPp, t));
    }
  };
$zo = re([C(1, e5t), C(2, zs), C(3, sl), C(4, Wn), C(5, Yr), C(6, Gr), C(7, jh), C(8, Co), C(9, wt), C(10, gc), C(11, Hh), C(12, Yo), C(13, vT), C(14, ju), C(15, OZ)], $zo), nLe(), EXt(), EHi(), I(), ut(), wd(), nLe(), I(), nt(), we();
var t7 = vn("accessibleViewService"),
  qpe = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(), this.id = e, this.options = t, this.provideContent = n, this.onClose = i, this.verbositySettingKey = r, this.onOpen = s, this.actions = o, this.provideNextContent = a, this.providePreviousContent = c, this.onDidChangeContent = l, this.onKeyDown = u, this.getSymbols = h, this.onDidRequestClearLastProvider = p;
    }
  };
function DQt(e) {
  return e && e.id && e.options && e.provideContent && e.onClose && e.verbositySettingKey;
}
var nfr = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.id = e, this.options = t, this.provideContent = n, this.onClose = i, this.onOpen = r, this.provideNextContent = s, this.providePreviousContent = o, this.actions = a, this.onDidChangeContent = c;
  }
};
ka(), yu(), nt(), Vp(), L1i(), kd(), zo(), Ar(), Si(), Ct(), we(), ao(), ckn();
var ifr;
(e => {
  e.increaseVerbosity = k(1244, null, `<keybinding:${cvt}>`), e.decreaseVerbosity = k(1245, null, `<keybinding:${lvt}>`);
})(ifr || (ifr = {}));
var tAb = class {
    constructor() {
      this.type = "view", this.priority = 95, this.name = "hover", this.when = mn.hoverFocused;
    }
    getProvider(e) {
      const t = e.get(ic),
        n = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
      if (!n) throw new Error("No active or focused code editor");
      const i = FI.get(n);
      if (!i) return;
      const r = e.get(Yr);
      return e.get(wt).createInstance(iAb, r, n, i);
    }
  },
  nAb = class {
    constructor() {
      this.priority = 100, this.name = "hover", this.type = "help", this.when = mn.hoverVisible;
    }
    getProvider(e) {
      const t = e.get(ic),
        n = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
      if (!n) throw new Error("No active or focused code editor");
      const i = FI.get(n);
      if (i) return e.get(wt).createInstance(CPp, i);
    }
  },
  wPp = class extends Ee {
    constructor(e) {
      super(), this._hoverController = e, this.id = "hover", this.verbositySettingKey = "accessibility.verbosity.hover", this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._focusedHoverPartIndex = -1;
    }
    onOpen() {
      this._hoverController && (this._hoverController.shouldKeepOpenOnEditorMouseMoveOrLeave = !0, this._focusedHoverPartIndex = this._hoverController.focusedHoverPartIndex(), this._register(this._hoverController.onHoverContentsChanged(() => {
        this._onDidChangeContent.fire();
      })));
    }
    onClose() {
      this._hoverController && (this._focusedHoverPartIndex === -1 ? this._hoverController.focus() : this._hoverController.focusHoverPartWithIndex(this._focusedHoverPartIndex), this._focusedHoverPartIndex = -1, this._hoverController.shouldKeepOpenOnEditorMouseMoveOrLeave = !1);
    }
    provideContentAtIndex(e, t) {
      if (e !== -1) {
        const n = this._hoverController.getAccessibleWidgetContentAtIndex(e);
        if (n === void 0) return "";
        const i = [];
        return t && i.push(...this._descriptionsOfVerbosityActionsForIndex(e)), i.push(n), i.join(`
`);
      } else {
        const n = this._hoverController.getAccessibleWidgetContent();
        if (n === void 0) return "";
        const i = [];
        return i.push(n), i.join(`
`);
      }
    }
    _descriptionsOfVerbosityActionsForIndex(e) {
      const t = [],
        n = this._descriptionOfVerbosityActionForIndex(H3.Increase, e);
      n !== void 0 && t.push(n);
      const i = this._descriptionOfVerbosityActionForIndex(H3.Decrease, e);
      return i !== void 0 && t.push(i), t;
    }
    _descriptionOfVerbosityActionForIndex(e, t) {
      if (this._hoverController.doesHoverAtIndexSupportVerbosityAction(t, e)) switch (e) {
        case H3.Increase:
          return ifr.increaseVerbosity;
        case H3.Decrease:
          return ifr.decreaseVerbosity;
      }
    }
  },
  CPp = class extends wPp {
    constructor(e) {
      super(e), this.options = {
        type: "help"
      };
    }
    provideContent() {
      return this.provideContentAtIndex(this._focusedHoverPartIndex, !0);
    }
  },
  iAb = class extends wPp {
    constructor(e, t, n) {
      super(n), this._keybindingService = e, this._editor = t, this.options = {
        type: "view"
      }, this._initializeOptions(this._editor, n);
    }
    provideContent() {
      return this.provideContentAtIndex(this._focusedHoverPartIndex, !1);
    }
    get actions() {
      const e = [];
      return e.push(this._getActionFor(this._editor, H3.Increase)), e.push(this._getActionFor(this._editor, H3.Decrease)), e;
    }
    _getActionFor(e, t) {
      let n, i, r;
      switch (t) {
        case H3.Increase:
          n = cvt, i = Knl, r = Oe.add;
          break;
        case H3.Decrease:
          n = lvt, i = Xnl, r = Oe.remove;
          break;
      }
      const s = gil(this._keybindingService, t),
        o = this._hoverController.doesHoverAtIndexSupportVerbosityAction(this._focusedHoverPartIndex, t);
      return new dr(i, s, Ft.asClassName(r), o, () => {
        e.getAction(n)?.run({
          index: this._focusedHoverPartIndex,
          focus: !1
        });
      });
    }
    _initializeOptions(e, t) {
      const n = this._register(new CPp(t));
      this.options.language = e.getModel()?.getLanguageId(), this.options.customHelp = () => n.provideContentAtIndex(this._focusedHoverPartIndex, !0);
    }
  },
  rAb = class {
    constructor() {
      this.type = "view", this.priority = 90, this.name = "extension-hover";
    }
    getProvider(e) {
      const n = e.get(Mv).getContextViewElement(),
        i = n?.textContent ?? void 0,
        r = e.get(_a);
      if (!(n.classList.contains("accessible-view-container") || !i)) return new qpe("hover", {
        language: "typescript",
        type: "view"
      }, () => i, () => {
        r.showAndFocusLastHover();
      }, "accessibility.verbosity.hover");
    }
  };
vp(FI.ID, FI, 2), vp(Tae.ID, Tae, 2), vo(Uxb), vo($xb), vo(Hxb), vo(Wxb), vo(Gxb), vo(jxb), vo(Vxb), vo(qxb), vo(zxb), vo(Kxb), vo(Yxb), vo(Xxb), vo(Zxb), RXe.register(i9t), RXe.register($zo), yx((e, t) => {
  const n = e.getColor(Dbn);
  n && (t.addRule(`.monaco-editor .monaco-hover .hover-row:not(:first-child):not(:empty) { border-top: 1px solid ${n.transparent(.5)}; }`), t.addRule(`.monaco-editor .monaco-hover hr { border-top: 1px solid ${n.transparent(.5)}; }`), t.addRule(`.monaco-editor .monaco-hover hr { border-bottom: 0px solid ${n.transparent(.5)}; }`));
}), TB.register(new tAb()), TB.register(new nAb()), TB.register(new rAb()), I(), we(), Ls(), Cc(), vbn(), rr(), wd(), VT(), Gl(), I();
function Cne(e, t) {
  let n = 0;
  for (let i = 0; i < e.length; i++) e.charAt(i) === "	" ? n += t : n++;
  return n;
}
function xHn(e, t, n) {
  e = e < 0 ? 0 : e;
  let i = "";
  if (!n) {
    const r = Math.floor(e / t);
    e = e % t;
    for (let s = 0; s < r; s++) i += "	";
  }
  for (let r = 0; r < e; r++) i += " ";
  return i;
}
ut(), tc(), Tss(), I(), Ls(), vbn(), hR(), Xrs(), vf(), wss();
function TPp(e, t, n, i) {
  if (e.getLineCount() === 1 && e.getLineMaxColumn(1) === 1) return [];
  const r = t.getLanguageConfiguration(e.getLanguageId()).indentRulesSupport;
  if (!r) return [];
  const s = new Pki(e, r, t);
  for (i = Math.min(i, e.getLineCount()); n <= i && s.shouldIgnore(n);) n++;
  if (n > i - 1) return [];
  const {
      tabSize: o,
      indentSize: a,
      insertSpaces: c
    } = e.getOptions(),
    l = (v, b) => (b = b || 1, SY.shiftIndent(v, v.length + b, o, a, c)),
    u = (v, b) => (b = b || 1, SY.unshiftIndent(v, v.length + b, o, a, c)),
    h = [],
    p = e.getLineContent(n);
  let g = M0(p),
    f = g;
  s.shouldIncrease(n) ? (f = l(f), g = l(g)) : s.shouldIndentNextLine(n) && (f = l(f)), n++;
  for (let v = n; v <= i; v++) {
    if (sAb(e, v)) continue;
    const b = e.getLineContent(v),
      y = M0(b),
      w = f;
    s.shouldDecrease(v, w) && (f = u(f), g = u(g)), y !== f && h.push(Iv.replaceMove(new Ja(v, 1, v, y.length + 1), Yrs(f, a, c))), !s.shouldIgnore(v) && (s.shouldIncrease(v, w) ? (g = l(g), f = g) : s.shouldIndentNextLine(v, w) ? f = l(f) : f = g);
  }
  return h;
}
function sAb(e, t) {
  return e.tokenization.isCheapToTokenize(t) ? e.tokenization.getLineTokens(t).getStandardTokenType(0) === 2 : !1;
}
u$();