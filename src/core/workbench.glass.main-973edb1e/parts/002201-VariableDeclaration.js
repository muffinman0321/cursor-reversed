var cYf,
  uYf,
  dYf,
  hYf,
  pYf,
  mYf,
  fYf,
  gYf,
  vYf,
  _Yf,
  bYf,
  yYf,
  SYf,
  kYf,
  wYf,
  CYf,
  TYf,
  EYf,
  IYf,
  xYf,
  AYf,
  RYf,
  PYf,
  MYf,
  DYf,
  NYf,
  LYf,
  OYf,
  FYf,
  rEl,
  sEl,
  BYf,
  Jlt,
  hS0 = L({
    "BrowserEditorContent.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), D0(), x0(), Ns(), gu(), vs(), Ve(), na(), ta(), Pw(), Vo(), GIt(), UY(), LJ(), vMn(), jTl(), XD(), X10(), Q10(), J10(), jKf(), LC(), eS0(), $Kf(), YKf(), qvs(), SMi(), uS0(), cYf = Ct('<div class="flex flex-col gap-0.5"><div class="flex items-center gap-1.5"><img alt class="w-3 h-3 rounded-xs shrink-0"><span class="text-[var(--cursor-text-primary)] text-[11px] font-medium truncate"></span></div><div class="text-[var(--cursor-text-secondary)] text-[10px] leading-[12px] truncate max-w-[280px]">'), uYf = Ct("<button class=nav-button><i>"), dYf = Ct("<span class=url-input-ghost><span class=url-input-ghost-typed></span><span class=url-input-ghost-completion>"), hYf = Ct('<div class=url-input-wrapper><input class=url-input type=text placeholder="Enter URL or search..."autocomplete=off>'), pYf = Ct("<div class=url-loading-bar><div class=url-loading-bar-progress>"), mYf = Ct('<div class=browser-tools><button title="Select element"><i></i></button><button><i>'), fYf = Ct("<div class=bookmark-drop-indicator-end>"), gYf = Ct("<div class=browser-bookmarks-inner>"), vYf = Ct("<div class=browser-bookmarks-bar>"), _Yf = Ct('<div class=browser-error-overlay><div class=browser-error-content><div class=browser-error-icon><i></i></div><div class=browser-error-title>Certificate Error</div><div class=browser-error-subtitle>The certificate for this site is not trusted</div><div class=browser-cert-info><div class=browser-cert-info-row><span class=browser-cert-info-label>Error:</span><span class=browser-cert-info-value></span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Issuer:</span><span class=browser-cert-info-value></span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Subject:</span><span class=browser-cert-info-value></span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Valid:</span><span class=browser-cert-info-value> - </span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Fingerprint:</span><span class="browser-cert-info-value browser-cert-fingerprint"></span></div></div><div class=browser-cert-warning><i></i><span>Only trust certificates from sources you recognize. Accepting untrusted certificates can compromise your security.</span></div><div class=browser-cert-actions><div class=browser-cert-remember><span>Remember for this workspace</span></div><div class=browser-cert-buttons><button class="browser-cert-button browser-cert-reject">Reject</button><button class="browser-cert-button browser-cert-trust">'), bYf = Ct("<div class=browser-lock-overlay><div>"), yYf = Ct("<div class=browser-recording-indicator><div class=recording-dot></div><span>Recording "), SYf = Ct('<div class=browser-device-emulation-indicator title="The agent set a device viewport override on this page"><i></i><span></span><button class=browser-device-emulation-reset title="Return the page to the panel size">Reset'), kYf = Ct('<div><div class=browser-navbar><div class=nav-controls><button class=nav-button title="Navigate back"><i></i></button><button class=nav-button title="Navigate forward"><i></i></button><button class=nav-button title="Hard reload (clears cache)"><i></i></button></div><div class=url-input-container></div></div><div><div class=browser-frame-container>'), wYf = Ct("<span class=url-placeholder>Loading..."), CYf = Ct("<span class=url-raw>"), TYf = Ct("<span>"), EYf = Ct("<span class=url-placeholder>Enter URL or search..."), IYf = Ct("<div class=url-display>"), xYf = Ct("<span class=url-protocol>"), AYf = Ct("<span class=url-domain>"), RYf = Ct("<span class=url-port>"), PYf = Ct("<span class=url-path>"), MYf = Ct("<button><img alt class=bookmark-favicon><i></i><span class=bookmark-domain>"), DYf = Ct("<div class=browser-tab-container tabindex=-1>"), NYf = tx(HKf), LYf = tx(DD), OYf = `
(function() {
	if (window.__cursorAreaScreenshotInjected) return;
	if (window !== window.top) return;
	window.__cursorAreaScreenshotInjected = true;

	let isDragging = false;
	let dragStartX = null;
	let dragStartY = null;
	let dragSelectionBox = null;
	let areaDragListeners = null;

	function enableAreaSelection() {
		if (areaDragListeners) {
			return; // Already enabled, prevent duplicate listeners
		}
		const mousedownListener = (e) => {
			if (!e.isTrusted) return;
			if (e.target.getAttribute && e.target.getAttribute('data-cursor-overlay') === 'true') return;
			e.preventDefault();
			e.stopPropagation();
			isDragging = true;
			dragStartX = e.clientX;
			dragStartY = e.clientY;
			const overlays = document.querySelectorAll('[data-cursor-overlay="true"]');
			overlays.forEach(el => el.style.display = 'none');
			if (!dragSelectionBox) {
				dragSelectionBox = document.createElement('div');
				dragSelectionBox.style.cssText = 'position:fixed;background:rgba(58,150,221,0.1);border:2px dashed #3a96dd;pointer-events:none;z-index:2147483647;';
				document.body.appendChild(dragSelectionBox);
			}
			dragSelectionBox.style.left = dragStartX + 'px';
			dragSelectionBox.style.top = dragStartY + 'px';
			dragSelectionBox.style.width = '0px';
			dragSelectionBox.style.height = '0px';
		};
		const mousemoveListener = (e) => {
			if (!isDragging || !dragSelectionBox) return;
			const left = Math.min(dragStartX, e.clientX);
			const top = Math.min(dragStartY, e.clientY);
			const width = Math.abs(e.clientX - dragStartX);
			const height = Math.abs(e.clientY - dragStartY);
			dragSelectionBox.style.left = left + 'px';
			dragSelectionBox.style.top = top + 'px';
			dragSelectionBox.style.width = width + 'px';
			dragSelectionBox.style.height = height + 'px';
		};
		const mouseupListener = (e) => {
			if (!isDragging || !e.isTrusted) return;
			e.preventDefault();
			e.stopPropagation();
			const left = Math.min(dragStartX, e.clientX);
			const top = Math.min(dragStartY, e.clientY);
			const width = Math.abs(e.clientX - dragStartX);
			const height = Math.abs(e.clientY - dragStartY);
			if (width > 5 && height > 5) {
				const bounds = { x: Math.round(left), y: Math.round(top), width: Math.round(width), height: Math.round(height) };
				if (dragSelectionBox) { dragSelectionBox.remove(); dragSelectionBox = null; }
				disableAreaSelection();
				requestAnimationFrame(() => {
					requestAnimationFrame(() => {
						if (window.cursorBrowser) {
							window.cursorBrowser.send('area-screenshot-selected', { bounds: bounds });
						}
					});
				});
			} else {
				if (dragSelectionBox) { dragSelectionBox.remove(); dragSelectionBox = null; }
			}
			isDragging = false;
		};
		document.addEventListener('mousedown', mousedownListener, true);
		document.addEventListener('mousemove', mousemoveListener);
		document.addEventListener('mouseup', mouseupListener, true);
		areaDragListeners = { mousedown: mousedownListener, mousemove: mousemoveListener, mouseup: mouseupListener };
	}

	function disableAreaSelection() {
		isDragging = false;
		dragStartX = null;
		dragStartY = null;
		if (dragSelectionBox) { dragSelectionBox.remove(); dragSelectionBox = null; }
		if (areaDragListeners) {
			document.removeEventListener('mousedown', areaDragListeners.mousedown, true);
			document.removeEventListener('mousemove', areaDragListeners.mousemove);
			document.removeEventListener('mouseup', areaDragListeners.mouseup, true);
			areaDragListeners = null;
		}
	}

	function onAreaScreenshotCommand(data) {
		if (!data) return;
		if (data.type === 'start-area-screenshot') {
			enableAreaSelection();
		} else if (data.type === 'stop-area-screenshot') {
			disableAreaSelection();
		}
	}
	window.__cursorAreaScreenshotCommand = onAreaScreenshotCommand;
})();
`, FYf = !0, rEl = t => {
        if (!t) return null;
        try {
          return new URL(t).origin;
        } catch {
          return null;
        }
      }, sEl = t => {
        try {
          return new URL(t).host || void 0;
        } catch {
          return;
        }
      }, BYf = "about:blank", Jlt = t => t === BYf;
    }
  }),
  UYf = {};
fa(UYf, {
  renderBrowserEditor: () => pS0
});
function pS0(t, e, n, i) {
  return mC(() => Ie(dS0, {
    browserId: n,
    get initialPreserveFocus() {
      return i?.initialPreserveFocus;
    },
    get transient() {
      return i?.transient;
    }
  }), t, e);
}
var mS0 = L({
  "renderBrowserEditor.js"() {
    "use strict";

    E(), ut(), nx(), hS0();
  }
});
function jYf(t, e) {
  let n = t.getLastUrl();
  const i = e.getView(t.browserId);
  if (i) {
    const r = i.getURL();
    r && (n = r);
  }
  return n;
}
function fS0(t) {
  return t.typeId === AS.TypeID;
}
var AS,
  yMn,
  oEl,
  aEl,
  lEl,
  $Yf,
  cEl,
  HYf,
  uEl,
  WYf,
  dEl,
  GYf,
  qYf,
  SMn,
  zIt = L({
    "browserEditor.contribution.js"() {
      "use strict";

      E(), vs(), Ve(), Sn(), Lt(), Wm(), ss(), ds(), _d(), Oa(), US(), kt(), bs(), To(), er(), jl(), ao(), Q4(), BJ(), cd(), BO(), OV(), Ss(), Nd(), $o(), LF(), sa(), yyl(), D$(), ug(), Vi(), TVf(), jIt(), IVf(), cI(), rb(), uMi(), gv(), ume(), AS = class extends MA {
        constructor(t, e, n, i, r, s, o) {
          super(), this.instantiationService = i, this.browserViewStore = r, this.dialogService = s, this.commandService = o, this.disposables = new Pt(), this._isBeingHidden = !1, this.closeHandler = this, this.browserId = t, this.initialUrl = e, this.transient = n ?? !1, this.subscribeToTabState();
        }
        get typeId() {
          return AS.TypeID;
        }
        get editorId() {
          return AS.EditorID;
        }
        get resource() {
          return st.from({
            scheme: "cursor-browser",
            path: this.browserId
          });
        }
        getName() {
          return this.pageTitle ? this.pageTitle : "Browser Tab";
        }
        getIcon() {
          return yt.globe;
        }
        getFaviconUri() {
          return this.faviconUrl ? st.parse(this.faviconUrl) : void 0;
        }
        getLastUrl() {
          return this.lastUrl;
        }
        setLastUrl(t) {
          this.lastUrl = t;
        }
        showConfirm() {
          return this._isBeingHidden ? !1 : this.browserViewStore.wasHeadless(this.browserId);
        }
        async confirm(t) {
          const {
            result: e
          } = await this.dialogService.prompt({
            type: Wa.Warning,
            message: D(5243, null),
            detail: D(5244, null),
            buttons: [{
              label: D(5245, null),
              run: () => "hide"
            }, {
              label: D(5246, null),
              run: () => "close"
            }],
            cancelButton: {
              run: () => "cancel"
            }
          });
          return e === "hide" ? (this._isBeingHidden = !0, await this.commandService.executeCommand("cursor.browserView.hideTab", this.browserId), 1) : e === "close" ? 1 : 2;
        }
        subscribeToTabState() {
          const t = this.browserViewStore.getTabState(this.browserId);
          t && t.recomputeInitiallyAndOnChange(this.disposables, e => {
            this.pageTitle = e?.pageTitle, this.faviconUrl = e?.favicon, e?.url && e.url !== "about:blank" ? this.lastUrl = e.url : e && (e.url === "" || e.url === "about:blank") && (this.lastUrl = void 0), this._onDidChangeLabel.fire();
          });
        }
        resetTitle() {
          this.pageTitle = void 0, this.faviconUrl = void 0, this._onDidChangeLabel.fire();
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: AS.EditorID,
              ...(this.getLastUrl() && {
                browserInitialUrl: this.getLastUrl()
              })
            }
          };
        }
        get capabilities() {
          return 2;
        }
        matches(t) {
          return t instanceof AS ? t.browserId === this.browserId : super.matches(t);
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
        getLabelExtraClasses() {
          return ["browser-editor-tab"];
        }
      }, AS.TypeID = "workbench.input.browserEditor", AS.EditorID = "workbench.editor.browserEditor", AS = Ae([F(3, _n), F(4, QS), F(5, ud), F(6, sr)], AS), yMn = class extends xX {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(yMn.ID, t, e, n), this.instantiationService = i, this.browserViewStore = r, this.editorGroupsService = s, this.dialogService = o, this.commandService = a, this._composerLogService = l, this._render = this._register(new ei()), this._groupCloseListeners = this._register(new ua());
        }
        createEditor(t) {}
        async setInput(t, e, n, i) {
          this._renderBrowserId !== t.browserId && (this._render.clear(), this._renderBrowserId = void 0), await super.setInput(t, e, n, i);
          const r = this.getContainer();
          if (r) {
            const s = t.browserId,
              o = this._currentBrowserId;
            if (o && o !== s) {
              const c = this.browserViewStore.getView(o);
              c && c.setPaneVisible(!1);
            }
            this._currentBrowserId = s;
            let a = this.browserViewStore.getView(s),
              l = !1;
            if (!a) {
              if (a = this.browserViewStore.createView(s), l = !0, await a.createBrowserView(), i.isCancellationRequested) {
                await this.browserViewStore.destroyView(s);
                return;
              }
              t.initialUrl && (t.initialUrl === "about:blank" ? a.updateTabState({
                url: ""
              }) : (a.updateTabState({
                url: t.initialUrl
              }), a.navigate(t.initialUrl))), t.subscribeToTabState();
            }
            if (this.browserViewStore.setActiveViewId(s), !this._render.value || this._renderBrowserId !== s || l) {
              this._render.clear(), this._renderBrowserId = void 0;
              const {
                renderBrowserEditor: c
              } = await Promise.resolve().then(() => (mS0(), UYf));
              if (i.isCancellationRequested || this._currentBrowserId !== s) return;
              this._render.value = c(r, this.instantiationService, s, {
                initialPreserveFocus: e?.preserveFocus,
                transient: t.transient
              }), this._renderBrowserId = s;
            }
            if (!this._groupCloseListeners.has(s)) {
              const c = this.group.onWillCloseEditor(async u => {
                let d;
                if (u.editor instanceof AS && u.editor.browserId === s ? d = u.editor : u.editor instanceof pC && (u.editor.primary instanceof AS && u.editor.primary.browserId === s ? d = u.editor.primary : u.editor.secondary instanceof AS && u.editor.secondary.browserId === s && (d = u.editor.secondary)), !!d) {
                  if (u.context === one.MOVE) {
                    this._groupCloseListeners.deleteAndDispose(s);
                    return;
                  }
                  if (u.context === one.REPLACE) {
                    const h = this.group.activeEditor;
                    if (h instanceof AS && h.browserId === s || h instanceof pC && (h.primary instanceof AS && h.primary.browserId === s || h.secondary instanceof AS && h.secondary.browserId === s)) return;
                  }
                  if (d._isBeingHidden) {
                    d._isBeingHidden = !1, this._groupCloseListeners.deleteAndDispose(s);
                    return;
                  }
                  try {
                    await this.browserViewStore.destroyView(s);
                  } catch (h) {
                    this._composerLogService.error("[BrowserEditorPane] Failed to destroy browser view:", h);
                  }
                  this._groupCloseListeners.deleteAndDispose(s);
                }
              });
              this._groupCloseListeners.set(s, c);
            }
            this.isVisible() && a.setPaneVisible(!0);
          }
        }
        layout(t) {}
        focus() {
          this._render.value?.focus?.();
        }
        setEditorVisible(t) {
          if (super.setEditorVisible(t), this.browserViewStore.setBrowserEditorActive(t), this._currentBrowserId) {
            if (this.browserViewStore.isHeadless(this._currentBrowserId)) return;
            const n = this.browserViewStore.getView(this._currentBrowserId);
            n && n.setPaneVisible(t), t || this.browserViewStore.hideView(this._currentBrowserId);
          }
        }
      }, yMn.ID = AS.EditorID, yMn = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, QS), F(5, wa), F(6, ud), F(7, sr), F(8, ES)], yMn), oEl = class Bdy extends ln {
        constructor() {
          super({
            id: Bdy.ID,
            title: xt(5247, "Open Browser"),
            category: Zi.View,
            f1: !1,
            menu: [{
              id: Nt.MenubarAppearanceMenu,
              group: "1_toggle_view",
              order: 4,
              when: _Yt
            }]
          });
        }
        async run(e, n) {
          const i = e.get(_n),
            r = e.get(mr),
            s = e.get(QS),
            o = e.get(cs),
            a = e.get(sr),
            l = e.get(ES),
            c = typeof n?.url == "string" ? n.url : void 0,
            u = n?.designMode === !0,
            d = n?.reuseExistingUrlTab === !0;
          let h = n?.inactive ?? !1,
            p = n?.preserveFocus ?? h;
          const f = n?.transient ?? !1;
          let g = n?.agentId;
          if (o.isGlass && n?.sourceBrowserId) {
            const S = e.get(FG).getBrowserOwner(n.sourceBrowserId);
            g ??= S;
            const k = e.get(Jp).getActiveAgentId();
            S !== void 0 && k !== void 0 && S !== k && (h = !0, p = !0);
          }
          if (EVf(c, n?.trackingId) && e.get(sMn).showUrlOpenToast(c), n?.trackingId) try {
            e.get(Zr).trackEvent("browser.editor.opened", {
              trackingId: n.trackingId,
              opener: cTl(n.trackingId)
            });
          } catch {}
          if (o.isGlass) {
            const y = !c && !p && !h;
            try {
              await a.executeCommand("glass.openBrowserTab", {
                url: c,
                preserveFocus: p,
                inactive: h,
                focusOmnibar: y,
                browserId: n?.browserId,
                transient: f,
                agentId: g,
                reveal: h ? !1 : void 0,
                designMode: u,
                ...(d ? {
                  reuseExistingUrlTab: !0
                } : {})
              });
              return;
            } catch (S) {
              l.error("[OpenBrowserEditorAction] Failed to open glass browser tab, falling back to editor:", S);
            }
          }
          const _ = n?.browserId ?? Zlt();
          if (h && c) {
            const y = s.createView(_);
            await y.createBrowserView(), y.updateTabState({
              url: c
            }), y.navigate(c);
          }
          const b = i.createInstance(AS, _, c, f);
          await r.openEditor(b, {
            pinned: !0,
            revealIfOpened: !p && !h,
            revealIfVisible: !p && !h,
            preserveFocus: p || h,
            inactive: h
          }, hB);
        }
      }, oEl.ID = "workbench.action.openBrowserEditor", aEl = oEl, Ht(aEl), lEl = class Udy extends ln {
        constructor() {
          super({
            id: Udy.ID,
            title: xt(5248, "New Browser Tab"),
            category: Zi.View,
            f1: !0,
            precondition: _Yt,
            keybinding: {
              primary: dt.CtrlCmd | Xe.KeyT,
              weight: 500,
              when: X4.isEqualTo(AS.EditorID)
            }
          });
        }
        async run(e, n) {
          const i = e.get(cs),
            r = e.get(sr),
            s = e.get(mr),
            o = e.get(Dr),
            a = e.get(_n),
            l = e.get(wa),
            c = e.get(ES),
            d = o.getContextKeyValue("inQuickInput") ? "command_palette" : "keyboard_shortcut";
          try {
            e.get(Zr).trackEvent("browser.editor.opened", {
              trackingId: d,
              opener: cTl(d)
            });
          } catch {}
          if (i.isGlass) try {
            await r.executeCommand("glass.openBrowserTab", {
              preserveFocus: !1,
              inactive: !1,
              focusOmnibar: !0
            });
            return;
          } catch (g) {
            c.error("[NewBrowserTabAction] Failed to open glass browser tab, falling back to editor:", g);
          }
          let h = hB;
          if (n?.sourceBrowserId) for (const g of l.groups) {
            for (const _ of g.editors) if (_ instanceof AS && _.browserId === n.sourceBrowserId) {
              h = g;
              break;
            }
            if (h !== hB) break;
          }
          const p = Zlt(),
            f = a.createInstance(AS, p, void 0, void 0);
          await s.openEditor(f, {
            pinned: !0
          }, h);
        }
      }, lEl.ID = "workbench.action.newBrowserTab", $Yf = lEl, Ht($Yf), cEl = class jdy extends ln {
        constructor() {
          super({
            id: jdy.ID,
            title: xt(5249, "Reload Browser Tab"),
            category: Zi.View,
            f1: !0,
            precondition: _Yt,
            keybinding: {
              primary: dt.CtrlCmd | Xe.KeyR,
              weight: 600,
              when: X4.isEqualTo(AS.EditorID)
            }
          });
        }
        async run(e) {
          const n = e.get(mr),
            i = e.get(sr),
            r = n.activeEditor;
          r instanceof AS && (await i.executeCommand("cursor.browserView.reload", r.browserId));
        }
      }, cEl.ID = "workbench.action.reloadBrowserTab", HYf = cEl, Ht(HYf), uEl = class $dy extends ln {
        constructor() {
          super({
            id: $dy.ID,
            title: xt(5250, "Focus Browser Location Bar"),
            category: Zi.View,
            f1: !0,
            precondition: _Yt,
            keybinding: {
              primary: dt.CtrlCmd | Xe.KeyL,
              weight: 600,
              when: ft.and(X4.isEqualTo(AS.EditorID), gVe.negate(), QPi.negate(), XPi.negate())
            }
          });
        }
        async run(e) {
          const n = e.get(mr),
            i = e.get(QS),
            r = n.activeEditor;
          r instanceof AS && i.requestFocusUrlBar(r.browserId);
        }
      }, uEl.ID = "workbench.action.focusBrowserLocationBar", WYf = uEl, Ht(WYf), dEl = class Hdy extends ln {
        constructor() {
          super({
            id: Hdy.ID,
            title: xt(5251, "Open cursor.com in Browser"),
            category: Zi.View,
            f1: !0,
            precondition: _Yt
          });
        }
        async run(e) {
          const n = e.get(sr),
            r = e.get(Pr).getDynamicConfigParam("browser_default_url_config", "defaultUrl", {
              disableExposureLog: !1
            }) ?? "https://cursor.com";
          let s = "https://cursor.com";
          try {
            new URL(r).origin === "https://cursor.com" && (s = r);
          } catch {}
          await n.executeCommand(aEl.ID, {
            url: s
          });
        }
      }, dEl.ID = "cursor.openCursorWebsite", GYf = dEl, Ht(GYf), us.registerCommand("browser.splitEditorWithNewBrowserTab", async (t, e, n) => {
        const i = t.get(_n),
          r = t.get(QS);
        if (!(e instanceof AS)) return;
        const s = jYf(e, r),
          o = Zlt(),
          a = i.createInstance(AS, o, s, void 0);
        await n.replaceEditors([{
          editor: e,
          replacement: i.createInstance(pC, void 0, void 0, e, a),
          forceReplaceDirty: !0
        }]);
      }), us.registerCommand("browser.splitEditorWithNewBrowserTabToDirection", async (t, e, n, i, r) => {
        const s = t.get(_n),
          o = t.get(wa),
          a = t.get(mr),
          l = t.get(QS);
        if (!(e instanceof AS)) return;
        const c = jYf(e, l),
          u = Zlt(),
          d = s.createInstance(AS, u, c, void 0);
        let h = o.findGroup({
          direction: i
        }, n);
        h || (h = o.addGroup(n, i)), await a.openEditor(d, {
          pinned: !0,
          preserveFocus: r
        }, h), r || h.focus();
      }), qYf = class {
        canSerialize(t) {
          return t instanceof AS ? !t.transient : !1;
        }
        serialize(t) {
          if (!(t instanceof AS)) return;
          const e = {
            browserId: t.browserId,
            lastUrl: t.getLastUrl()
          };
          return JSON.stringify(e);
        }
        deserialize(t, e) {
          try {
            const n = JSON.parse(e);
            return n.browserId ? t.createInstance(AS, n.browserId, n.lastUrl, void 0) : t.createInstance(AS, Zlt(), void 0, void 0);
          } catch {
            return t.createInstance(AS, Zlt(), void 0, void 0);
          }
        }
      }, SMn = class extends at {
        constructor(t, e) {
          super(), this._register(t.registerEditor("cursor-browser:/**", {
            id: AS.EditorID,
            label: "Browser",
            priority: nw.builtin
          }, {
            canSupportResource: n => n?.scheme === "cursor-browser"
          }, {
            createEditorInput: ({
              resource: n,
              options: i
            }) => {
              const r = i?.browserInitialUrl,
                s = Zlt();
              return {
                editor: e.createInstance(AS, s, r, void 0),
                options: i
              };
            }
          }));
        }
      }, SMn.ID = "workbench.contrib.browserEditorResolver", SMn = Ae([F(0, NF), F(1, _n)], SMn), Wo(SMn.ID, SMn, Ho.BlockStartup), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(yMn, AS.EditorID, "Browser"), [new qp(AS)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(AS.TypeID, qYf);
    }
  }),
  zvs,
  hEl = L({
    "localServerProbeService.js"() {
      "use strict";

      E(), kt(), zvs = Qn("localServerProbeService");
    }
  });
function gS0(t) {
  return t.reachable && !t.isCdpDiscoveryEndpoint && t.statusCode !== 404 && !(t.statusCode >= 300 && t.statusCode < 400) && (t.mediaType === void 0 || zYf.has(t.mediaType)) && t.looksLikeHtmlDocument;
}
var wMi,
  zYf,
  Vvs,
  Kvs = L({
    "openBrowserUrlsService.js"() {
      "use strict";

      E(), qt(), Ve(), Sn(), Un(), kt(), Xi(), kc(), wu(), er(), uMi(), If(), $o(), zIt(), D$(), hEl(), wMi = Qn("openBrowserUrlsService"), zYf = new Set(["text/html", "application/xhtml+xml"]), Vvs = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.storageService = t, this.openerService = e, this.remoteAgentService = n, this.urlOpenToastService = i, this.editorService = r, this.browserViewStore = s, this.localServerProbeService = o, this.logService = a, this._autoOpenedOrigins = new Set(), this._originsBeingProbed = new Set(), this._onDidChangeUrls = this._register(new Ze()), this.onDidChangeUrls = this._onDidChangeUrls.event, this.autoOpenLocalhostUrls = this._register(tp(this.storageService, "autoOpenLocalhostUrls"));
        }
        getLatestUrl() {
          return this._latestUrl;
        }
        captureLocalListeningPorts() {
          return !this.autoOpenLocalhostUrls.get() || this.remoteAgentService.getConnection()?.remoteAuthority ? Promise.resolve({
            status: "unavailable"
          }) : this.localServerProbeService.captureLocalListeningPorts();
        }
        isEmptyOrBlankUrl(t) {
          if (!t) return !0;
          const e = t.trim().toLowerCase();
          return e === "" || e === "about:blank" || e === "cursor://blank";
        }
        async setLatestUrl(t, e) {
          const n = e?.guard,
            i = this.remoteAgentService.getConnection()?.remoteAuthority,
            r = !!i && (i.startsWith("ssh-remote+") || i.includes("@ssh-remote+"));
          let s;
          try {
            s = new URL(t).origin;
          } catch {
            s = void 0;
          }
          let o = n && !n.isValid() ? "stale" : "settled";
          if (o !== "stale" && s !== void 0 && this.autoOpenLocalhostUrls.get() && !r) {
            if (this._originsBeingProbed.has(s)) o = "probing";else if (!this._autoOpenedOrigins.has(s)) {
              this._originsBeingProbed.add(s);
              try {
                o = await this.probeAndOpen(t, s, e);
              } finally {
                this._originsBeingProbed.delete(s);
              }
            }
          }
          return o !== "stale" && this._latestUrl !== t && (this._latestUrl = t, this._onDidChangeUrls.fire(t)), o;
        }
        async probeAndOpen(t, e, n) {
          const i = n?.guard,
            r = n?.ownerAgentId,
            s = await this.localServerProbeService.probeLocalServer(e);
          if (!s.reachable) return this.logService.trace(`OpenBrowserUrlsService: Server probe failed for ${e}; skipping auto-open`), "retry";
          if (!gS0(s)) return this.logService.info(`OpenBrowserUrlsService: ${e} does not serve a web page at its root; skipping auto-open`), "settled";
          if (i && !i.isValid()) return "stale";
          if (this._autoOpenedOrigins.add(e), i && !i.isValid()) return this._autoOpenedOrigins.delete(e), "stale";
          const o = this.editorService.activeEditor;
          if (o instanceof AS) {
            const a = this.browserViewStore.getView(o.browserId);
            if (a) {
              const l = a.getURL();
              if (this.isEmptyOrBlankUrl(l)) return a.navigate(t), this.urlOpenToastService.showUrlOpenToast(t), "settled";
            }
          }
          try {
            let a = !1;
            const l = await this.openerService.open(st.parse(t), {
              fromUserGesture: !1,
              suppressLocalhostAutoOpenToast: !0,
              allowContributedOpeners: !0,
              onUnresolvedAutomaticOpenClaimed: () => {
                a = !0;
              },
              ...(r ? {
                ownerAgentId: r
              } : {})
            });
            return a ? (this._autoOpenedOrigins.delete(e), "retry") : (l && this.urlOpenToastService.showUrlOpenToast(t), "settled");
          } catch (a) {
            return this.logService.warn(`OpenBrowserUrlsService: Failed to open ${e}`, a), this._autoOpenedOrigins.delete(e), "retry";
          }
        }
      }, Vvs = Ae([F(0, yi), F(1, oc), F(2, Fh), F(3, sMn), F(4, mr), F(5, QS), F(6, zvs), F(7, Ni)], Vvs), Cn(wMi, Vvs, 1);
    }
  }),
  VIt,
  KIt = L({
    "terminalExecutionService.js"() {
      "use strict";

      E(), kt(), VIt = Qn("terminalExecutionService");
    }
  });
function pEl() {
  let t = "abcdefghijklmnopqrstuvwxyz",
    e = "";
  for (let n = 0; n < 10; n++) e += t.charAt(Math.floor(Math.random() * t.length));
  return st.parse(`aichat-code-block-anysphere://${e}`);
}
function Yvs(t) {
  return t.getEditorState().read(() => {
    const e = ku();
    if (!Pc(e)) return !1;
    const n = e.anchor,
      i = e.focus;
    if (n.key !== i.key || n.offset !== i.offset || n.offset !== 0) return !1;
    const r = n.getNode(),
      o = fg().getFirstChild();
    if (r === o) return !0;
    if (o && r.getParent() === o) {
      const a = r.getParent();
      if (a && a.getFirstChild() === r) return !0;
    }
    return !1;
  });
}
var VYf,
  kMn = L({
    "utils.js"() {
      "use strict";

      E(), D0(), qn(), Ns(), Sn(), VYf = () => Ut.vscodeWindowId !== al()?.vscodeWindowId;
    }
  });
function vS0(t) {
  return !nKf.includes(t);
}
function mC(t, e, n, i) {
  const r = Ut.document.createElement("div");
  return r.style.height = "100%", r.style.width = "100%", i?.additionalStyles && Object.assign(r.style, i.additionalStyles), n.invokeFunction(s => {
    const o = s.get(Pr),
      a = QYf(),
      l = i?.restrictToServices ?? Object.keys(a),
      c = new Pt(),
      u = new Set(l),
      d = new Map(),
      h = (b, y) => {
        YYf(y) && c.add(b);
      },
      p = b => {
        if (vS0(b)) return n.invokeFunction(S => S.get(a[b]));
        const y = a[b](n);
        return h(y, b), y;
      },
      f = rrs(() => tTd(() => Ie(iKf.Provider, {
        get value() {
          return {
            close: i?.onClose
          };
        },
        get children() {
          return Ie(u9e.Provider, {
            value: {
              get window() {
                return Qr(e);
              },
              get portalElement() {
                if (VYf()) {
                  const S = al();
                  return pV.has(S) || pV.set(S, Grs()), pV.get(S) ?? S.document.body;
                }
                const y = Qr(e);
                return pV.get(y) ?? y.document.body;
              },
              instantiationService: n,
              [yTl]: u,
              [mMi]: d,
              [STl]: p
            },
            get children() {
              return t();
            }
          });
        }
      }), b => {
        if (!(b instanceof DOMException && b.name === "DataCloneError")) if (b?.message === "Maximum call stack size exceeded") {
          console.error("RENDERING CALLSTACK SIZE EXCEEDED", b);
          const y = o.getDynamicConfigParam(ZYf, JYf, {
            disableExposureLog: !0
          });
          M3(b, y > 0 ? {
            attachments: [{
              filename: "solid-render-max-callstack-stack.txt",
              data: new TextEncoder().encode(b instanceof Error ? b.stack ?? String(b) : String(b)),
              contentType: "text/plain"
            }]
          } : void 0);
        } else console.error("ERROR WHEN RENDERING SOLID COMPONENT", b), M3(b);
      }), r);
    return e.appendChild(r), {
      dispose: () => {
        f(), r.remove(), c.dispose();
      },
      focus: () => {
        r.focus();
      }
    };
  });
}
function KYf(t, e, n) {
  t.invokeFunction(i => {
    const r = i.get(e);
    n(r);
  });
}