var ctp,
  ltp,
  utp,
  dtp,
  htp,
  ptp,
  mtp,
  gtp,
  ftp,
  vtp,
  _tp,
  btp,
  ytp,
  Stp,
  ktp,
  wtp,
  Ctp,
  Ttp,
  Etp,
  Itp,
  xtp,
  Atp,
  Rtp,
  Mtp,
  Dtp,
  Ptp,
  Ltp,
  Ntp,
  Otp,
  T9o,
  E9o,
  Ftp,
  K$e,
  hj_ = W({
    "BrowserEditorContent.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), xy(), Rb(), ro(), zo(), Si(), we(), Ar(), eo(), v0(), ho(), Nrt(), VY(), vae(), Elr(), c9o(), SH(), GG_(), jG_(), qG_(), $ep(), CC(), zG_(), QG_(), nj_(), cj_(), Jep(), uj_(), ctp = Et('<div class="flex flex-col gap-0.5"><div class="flex items-center gap-1.5"><img alt class="w-3 h-3 rounded-xs shrink-0"><span class="text-[var(--cursor-text-primary)] text-[11px] font-medium truncate"></span></div><div class="text-[var(--cursor-text-secondary)] text-[10px] leading-[12px] truncate max-w-[280px]">'), ltp = Et("<button class=nav-button><i>"), utp = Et("<span class=url-input-ghost><span class=url-input-ghost-typed></span><span class=url-input-ghost-completion>"), dtp = Et('<div class=url-input-wrapper><input class=url-input type=text placeholder="Enter URL or search..."autocomplete=off>'), htp = Et("<div class=url-loading-bar><div class=url-loading-bar-progress>"), ptp = Et('<div class=browser-tools><button title="Select element"><i></i></button><button><i>'), mtp = Et("<div class=bookmark-drop-indicator-end>"), gtp = Et("<div class=browser-bookmarks-inner>"), ftp = Et("<div class=browser-bookmarks-bar>"), vtp = Et('<div class=browser-error-overlay><div class=browser-error-content><div class=browser-error-icon><i></i></div><div class=browser-error-title>Certificate Error</div><div class=browser-error-subtitle>The certificate for this site is not trusted</div><div class=browser-cert-info><div class=browser-cert-info-row><span class=browser-cert-info-label>Error:</span><span class=browser-cert-info-value></span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Issuer:</span><span class=browser-cert-info-value></span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Subject:</span><span class=browser-cert-info-value></span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Valid:</span><span class=browser-cert-info-value> - </span></div><div class=browser-cert-info-row><span class=browser-cert-info-label>Fingerprint:</span><span class="browser-cert-info-value browser-cert-fingerprint"></span></div></div><div class=browser-cert-warning><i></i><span>Only trust certificates from sources you recognize. Accepting untrusted certificates can compromise your security.</span></div><div class=browser-cert-actions><div class=browser-cert-remember><span>Remember for this workspace</span></div><div class=browser-cert-buttons><button class="browser-cert-button browser-cert-reject">Reject</button><button class="browser-cert-button browser-cert-trust">'), _tp = Et("<div class=browser-lock-overlay><div>"), btp = Et("<div class=browser-recording-indicator><div class=recording-dot></div><span>Recording "), ytp = Et('<div class=browser-device-emulation-indicator title="The agent set a device viewport override on this page"><i></i><span></span><button class=browser-device-emulation-reset title="Return the page to the panel size">Reset'), Stp = Et('<div><div class=browser-navbar><div class=nav-controls><button class=nav-button title="Navigate back"><i></i></button><button class=nav-button title="Navigate forward"><i></i></button><button class=nav-button title="Hard reload (clears cache)"><i></i></button></div><div class=url-input-container></div></div><div><div class=browser-frame-container>'), ktp = Et("<span class=url-placeholder>Loading..."), wtp = Et("<span class=url-raw>"), Ctp = Et("<span>"), Ttp = Et("<span class=url-placeholder>Enter URL or search..."), Etp = Et("<div class=url-display>"), Itp = Et("<span class=url-protocol>"), xtp = Et("<span class=url-domain>"), Atp = Et("<span class=url-port>"), Rtp = Et("<span class=url-path>"), Mtp = Et("<button><img alt class=bookmark-favicon><i></i><span class=bookmark-domain>"), Dtp = Et("<div class=browser-tab-container tabindex=-1>"), Ptp = VI(tj_), Ltp = VI(Ode), Ntp = `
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
`, Otp = !0, T9o = e => {
        if (!e) return null;
        try {
          return new URL(e).origin;
        } catch {
          return null;
        }
      }, E9o = e => {
        try {
          return new URL(e).host || void 0;
        } catch {
          return;
        }
      }, Ftp = "about:blank", K$e = e => e === Ftp;
    }
  }),
  Btp = {};
rc(Btp, {
  renderBrowserEditor: () => pj_
});
function pj_(e, t, n, i) {
  return IS(() => _e(dj_, {
    browserId: n,
    get initialPreserveFocus() {
      return i?.initialPreserveFocus;
    },
    get transient() {
      return i?.transient;
    }
  }), e, t);
}
var mj_ = W({
  "renderBrowserEditor.js"() {
    "use strict";

    I(), Ve(), _0(), hj_();
  }
});
function Utp(e, t) {
  let n = e.getLastUrl();
  const i = t.getView(e.browserId);
  if (i) {
    const r = i.getURL();
    r && (n = r);
  }
  return n;
}
function gj_(e) {
  return e.typeId === bb.TypeID;
}
var bb,
  mXt,
  I9o,
  x9o,
  A9o,
  $tp,
  R9o,
  Htp,
  M9o,
  Wtp,
  D9o,
  Gtp,
  jtp,
  gXt,
  Frt = W({
    "browserEditor.contribution.js"() {
      "use strict";

      I(), Si(), we(), Qt(), ut(), Uu(), ni(), wi(), jc(), Hr(), wm(), nt(), Ks(), pr(), Vn(), us(), jr(), W0(), BA(), Nc(), Bx(), j8(), ea(), Gc(), $i(), qx(), ms(), bNo(), v2e(), Id(), dn(), yJh(), ulr(), kJh(), c0(), Zp(), qUn(), QG(), zUn(), bb = class extends p0 {
        constructor(e, t, n, i, r, s, o) {
          super(), this.instantiationService = i, this.browserViewStore = r, this.dialogService = s, this.commandService = o, this.disposables = new We(), this._isBeingHidden = !1, this.closeHandler = this, this.browserId = e, this.initialUrl = t, this.transient = n ?? !1, this.subscribeToTabState();
        }
        get typeId() {
          return bb.TypeID;
        }
        get editorId() {
          return bb.EditorID;
        }
        get resource() {
          return Ae.from({
            scheme: "cursor-browser",
            path: this.browserId
          });
        }
        getName() {
          return this.pageTitle ? this.pageTitle : "Browser Tab";
        }
        getIcon() {
          return Oe.globe;
        }
        getFaviconUri() {
          return this.faviconUrl ? Ae.parse(this.faviconUrl) : void 0;
        }
        getLastUrl() {
          return this.lastUrl;
        }
        setLastUrl(e) {
          this.lastUrl = e;
        }
        showConfirm() {
          return this._isBeingHidden ? !1 : this.browserViewStore.wasHeadless(this.browserId);
        }
        async confirm(e) {
          const {
            result: t
          } = await this.dialogService.prompt({
            type: Ws.Warning,
            message: k(5243, null),
            detail: k(5244, null),
            buttons: [{
              label: k(5245, null),
              run: () => "hide"
            }, {
              label: k(5246, null),
              run: () => "close"
            }],
            cancelButton: {
              run: () => "cancel"
            }
          });
          return t === "hide" ? (this._isBeingHidden = !0, await this.commandService.executeCommand("cursor.browserView.hideTab", this.browserId), 1) : t === "close" ? 1 : 2;
        }
        subscribeToTabState() {
          const e = this.browserViewStore.getTabState(this.browserId);
          e && e.recomputeInitiallyAndOnChange(this.disposables, t => {
            this.pageTitle = t?.pageTitle, this.faviconUrl = t?.favicon, t?.url && t.url !== "about:blank" ? this.lastUrl = t.url : t && (t.url === "" || t.url === "about:blank") && (this.lastUrl = void 0), this._onDidChangeLabel.fire();
          });
        }
        resetTitle() {
          this.pageTitle = void 0, this.faviconUrl = void 0, this._onDidChangeLabel.fire();
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: bb.EditorID,
              ...(this.getLastUrl() && {
                browserInitialUrl: this.getLastUrl()
              })
            }
          };
        }
        get capabilities() {
          return 2;
        }
        matches(e) {
          return e instanceof bb ? e.browserId === this.browserId : super.matches(e);
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
        getLabelExtraClasses() {
          return ["browser-editor-tab"];
        }
      }, bb.TypeID = "workbench.input.browserEditor", bb.EditorID = "workbench.editor.browserEditor", bb = re([C(3, wt), C(4, f0), C(5, Mc), C(6, Wn)], bb), mXt = class extends jx {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(mXt.ID, e, t, n), this.instantiationService = i, this.browserViewStore = r, this.editorGroupsService = s, this.dialogService = o, this.commandService = a, this._composerLogService = c, this._render = this._register(new on()), this._groupCloseListeners = this._register(new fo());
        }
        createEditor(e) {}
        async setInput(e, t, n, i) {
          this._renderBrowserId !== e.browserId && (this._render.clear(), this._renderBrowserId = void 0), await super.setInput(e, t, n, i);
          const r = this.getContainer();
          if (r) {
            const s = e.browserId,
              o = this._currentBrowserId;
            if (o && o !== s) {
              const l = this.browserViewStore.getView(o);
              l && l.setPaneVisible(!1);
            }
            this._currentBrowserId = s;
            let a = this.browserViewStore.getView(s),
              c = !1;
            if (!a) {
              if (a = this.browserViewStore.createView(s), c = !0, await a.createBrowserView(), i.isCancellationRequested) {
                await this.browserViewStore.destroyView(s);
                return;
              }
              e.initialUrl && (e.initialUrl === "about:blank" ? a.updateTabState({
                url: ""
              }) : (a.updateTabState({
                url: e.initialUrl
              }), a.navigate(e.initialUrl))), e.subscribeToTabState();
            }
            if (this.browserViewStore.setActiveViewId(s), !this._render.value || this._renderBrowserId !== s || c) {
              this._render.clear(), this._renderBrowserId = void 0;
              const {
                renderBrowserEditor: l
              } = await Promise.resolve().then(() => (mj_(), Btp));
              if (i.isCancellationRequested || this._currentBrowserId !== s) return;
              this._render.value = l(r, this.instantiationService, s, {
                initialPreserveFocus: t?.preserveFocus,
                transient: e.transient
              }), this._renderBrowserId = s;
            }
            if (!this._groupCloseListeners.has(s)) {
              const l = this.group.onWillCloseEditor(async u => {
                let h;
                if (u.editor instanceof bb && u.editor.browserId === s ? h = u.editor : u.editor instanceof wk && (u.editor.primary instanceof bb && u.editor.primary.browserId === s ? h = u.editor.primary : u.editor.secondary instanceof bb && u.editor.secondary.browserId === s && (h = u.editor.secondary)), !!h) {
                  if (u.context === qV.MOVE) {
                    this._groupCloseListeners.deleteAndDispose(s);
                    return;
                  }
                  if (u.context === qV.REPLACE) {
                    const p = this.group.activeEditor;
                    if (p instanceof bb && p.browserId === s || p instanceof wk && (p.primary instanceof bb && p.primary.browserId === s || p.secondary instanceof bb && p.secondary.browserId === s)) return;
                  }
                  if (h._isBeingHidden) {
                    h._isBeingHidden = !1, this._groupCloseListeners.deleteAndDispose(s);
                    return;
                  }
                  try {
                    await this.browserViewStore.destroyView(s);
                  } catch (p) {
                    this._composerLogService.error("[BrowserEditorPane] Failed to destroy browser view:", p);
                  }
                  this._groupCloseListeners.deleteAndDispose(s);
                }
              });
              this._groupCloseListeners.set(s, l);
            }
            this.isVisible() && a.setPaneVisible(!0);
          }
        }
        layout(e) {}
        focus() {
          this._render.value?.focus?.();
        }
        setEditorVisible(e) {
          if (super.setEditorVisible(e), this.browserViewStore.setBrowserEditorActive(e), this._currentBrowserId) {
            if (this.browserViewStore.isHeadless(this._currentBrowserId)) return;
            const n = this.browserViewStore.getView(this._currentBrowserId);
            n && n.setPaneVisible(e), e || this.browserViewStore.hideView(this._currentBrowserId);
          }
        }
      }, mXt.ID = bb.EditorID, mXt = re([C(1, Gr), C(2, _n), C(3, wt), C(4, f0), C(5, ys), C(6, Mc), C(7, Wn), C(8, gb)], mXt), I9o = class lZm extends vt {
        constructor() {
          super({
            id: lZm.ID,
            title: De(5247, "Open Browser"),
            category: Kn.View,
            f1: !1,
            menu: [{
              id: Le.MenubarAppearanceMenu,
              group: "1_toggle_view",
              order: 4,
              when: wTt
            }]
          });
        }
        async run(t, n) {
          const i = t.get(wt),
            r = t.get(hn),
            s = t.get(f0),
            o = t.get(nr),
            a = t.get(Wn),
            c = t.get(gb),
            l = typeof n?.url == "string" ? n.url : void 0,
            u = n?.designMode === !0,
            h = n?.reuseExistingUrlTab === !0;
          let p = n?.inactive ?? !1,
            g = n?.preserveFocus ?? p;
          const f = n?.transient ?? !1;
          let v = n?.agentId;
          if (o.isGlass && n?.sourceBrowserId) {
            const E = t.get(y2e).getBrowserOwner(n.sourceBrowserId);
            v ??= E;
            const x = t.get(B8).getActiveAgentId();
            E !== void 0 && x !== void 0 && E !== x && (p = !0, g = !0);
          }
          if (SJh(l, n?.trackingId) && t.get(JYt).showUrlOpenToast(l), n?.trackingId) try {
            t.get(Yo).trackEvent("browser.editor.opened", {
              trackingId: n.trackingId,
              opener: E5o(n.trackingId)
            });
          } catch {}
          if (o.isGlass) {
            const w = !l && !g && !p;
            try {
              await a.executeCommand("glass.openBrowserTab", {
                url: l,
                preserveFocus: g,
                inactive: p,
                focusOmnibar: w,
                browserId: n?.browserId,
                transient: f,
                agentId: v,
                reveal: p ? !1 : void 0,
                designMode: u,
                ...(h ? {
                  reuseExistingUrlTab: !0
                } : {})
              });
              return;
            } catch (E) {
              c.error("[OpenBrowserEditorAction] Failed to open glass browser tab, falling back to editor:", E);
            }
          }
          const b = n?.browserId ?? V$e();
          if (p && l) {
            const w = s.createView(b);
            await w.createBrowserView(), w.updateTabState({
              url: l
            }), w.navigate(l);
          }
          const y = i.createInstance(bb, b, l, f);
          await r.openEditor(y, {
            pinned: !0,
            revealIfOpened: !g && !p,
            revealIfVisible: !g && !p,
            preserveFocus: g || p,
            inactive: p
          }, f1);
        }
      }, I9o.ID = "workbench.action.openBrowserEditor", x9o = I9o, Ye(x9o), A9o = class uZm extends vt {
        constructor() {
          super({
            id: uZm.ID,
            title: De(5248, "New Browser Tab"),
            category: Kn.View,
            f1: !0,
            precondition: wTt,
            keybinding: {
              primary: Me.CtrlCmd | ve.KeyT,
              weight: 500,
              when: Uv.isEqualTo(bb.EditorID)
            }
          });
        }
        async run(t, n) {
          const i = t.get(nr),
            r = t.get(Wn),
            s = t.get(hn),
            o = t.get(Tn),
            a = t.get(wt),
            c = t.get(ys),
            l = t.get(gb),
            h = o.getContextKeyValue("inQuickInput") ? "command_palette" : "keyboard_shortcut";
          try {
            t.get(Yo).trackEvent("browser.editor.opened", {
              trackingId: h,
              opener: E5o(h)
            });
          } catch {}
          if (i.isGlass) try {
            await r.executeCommand("glass.openBrowserTab", {
              preserveFocus: !1,
              inactive: !1,
              focusOmnibar: !0
            });
            return;
          } catch (v) {
            l.error("[NewBrowserTabAction] Failed to open glass browser tab, falling back to editor:", v);
          }
          let p = f1;
          if (n?.sourceBrowserId) for (const v of c.groups) {
            for (const b of v.editors) if (b instanceof bb && b.browserId === n.sourceBrowserId) {
              p = v;
              break;
            }
            if (p !== f1) break;
          }
          const g = V$e(),
            f = a.createInstance(bb, g, void 0, void 0);
          await s.openEditor(f, {
            pinned: !0
          }, p);
        }
      }, A9o.ID = "workbench.action.newBrowserTab", $tp = A9o, Ye($tp), R9o = class dZm extends vt {
        constructor() {
          super({
            id: dZm.ID,
            title: De(5249, "Reload Browser Tab"),
            category: Kn.View,
            f1: !0,
            precondition: wTt,
            keybinding: {
              primary: Me.CtrlCmd | ve.KeyR,
              weight: 600,
              when: Uv.isEqualTo(bb.EditorID)
            }
          });
        }
        async run(t) {
          const n = t.get(hn),
            i = t.get(Wn),
            r = n.activeEditor;
          r instanceof bb && (await i.executeCommand("cursor.browserView.reload", r.browserId));
        }
      }, R9o.ID = "workbench.action.reloadBrowserTab", Htp = R9o, Ye(Htp), M9o = class hZm extends vt {
        constructor() {
          super({
            id: hZm.ID,
            title: De(5250, "Focus Browser Location Bar"),
            category: Kn.View,
            f1: !0,
            precondition: wTt,
            keybinding: {
              primary: Me.CtrlCmd | ve.KeyL,
              weight: 600,
              when: he.and(Uv.isEqualTo(bb.EditorID), BEe.negate(), wrt.negate(), LUn.negate())
            }
          });
        }
        async run(t) {
          const n = t.get(hn),
            i = t.get(f0),
            r = n.activeEditor;
          r instanceof bb && i.requestFocusUrlBar(r.browserId);
        }
      }, M9o.ID = "workbench.action.focusBrowserLocationBar", Wtp = M9o, Ye(Wtp), D9o = class pZm extends vt {
        constructor() {
          super({
            id: pZm.ID,
            title: De(5251, "Open cursor.com in Browser"),
            category: Kn.View,
            f1: !0,
            precondition: wTt
          });
        }
        async run(t) {
          const n = t.get(Wn),
            r = t.get(zr).getDynamicConfigParam("browser_default_url_config", "defaultUrl", {
              disableExposureLog: !1
            }) ?? "https://cursor.com";
          let s = "https://cursor.com";
          try {
            new URL(r).origin === "https://cursor.com" && (s = r);
          } catch {}
          await n.executeCommand(x9o.ID, {
            url: s
          });
        }
      }, D9o.ID = "cursor.openCursorWebsite", Gtp = D9o, Ye(Gtp), xi.registerCommand("browser.splitEditorWithNewBrowserTab", async (e, t, n) => {
        const i = e.get(wt),
          r = e.get(f0);
        if (!(t instanceof bb)) return;
        const s = Utp(t, r),
          o = V$e(),
          a = i.createInstance(bb, o, s, void 0);
        await n.replaceEditors([{
          editor: t,
          replacement: i.createInstance(wk, void 0, void 0, t, a),
          forceReplaceDirty: !0
        }]);
      }), xi.registerCommand("browser.splitEditorWithNewBrowserTabToDirection", async (e, t, n, i, r) => {
        const s = e.get(wt),
          o = e.get(ys),
          a = e.get(hn),
          c = e.get(f0);
        if (!(t instanceof bb)) return;
        const l = Utp(t, c),
          u = V$e(),
          h = s.createInstance(bb, u, l, void 0);
        let p = o.findGroup({
          direction: i
        }, n);
        p || (p = o.addGroup(n, i)), await a.openEditor(h, {
          pinned: !0,
          preserveFocus: r
        }, p), r || p.focus();
      }), jtp = class {
        canSerialize(e) {
          return e instanceof bb ? !e.transient : !1;
        }
        serialize(e) {
          if (!(e instanceof bb)) return;
          const t = {
            browserId: e.browserId,
            lastUrl: e.getLastUrl()
          };
          return JSON.stringify(t);
        }
        deserialize(e, t) {
          try {
            const n = JSON.parse(t);
            return n.browserId ? e.createInstance(bb, n.browserId, n.lastUrl, void 0) : e.createInstance(bb, V$e(), void 0, void 0);
          } catch {
            return e.createInstance(bb, V$e(), void 0, void 0);
          }
        }
      }, gXt = class extends Ee {
        constructor(e, t) {
          super(), this._register(e.registerEditor("cursor-browser:/**", {
            id: bb.EditorID,
            label: "Browser",
            priority: _b.builtin
          }, {
            canSupportResource: n => n?.scheme === "cursor-browser"
          }, {
            createEditorInput: ({
              resource: n,
              options: i
            }) => {
              const r = i?.browserInitialUrl,
                s = V$e();
              return {
                editor: t.createInstance(bb, s, r, void 0),
                options: i
              };
            }
          }));
        }
      }, gXt.ID = "workbench.contrib.browserEditorResolver", gXt = re([C(0, Vx), C(1, wt)], gXt), ls(gXt.ID, gXt, ds.BlockStartup), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(mXt, bb.EditorID, "Browser"), [new uc(bb)]), yn.as(Bh.EditorFactory).registerEditorSerializer(bb.TypeID, jtp);
    }
  }),
  P9o,
  Vtp = W({
    "localServerProbeService.js"() {
      "use strict";

      I(), nt(), P9o = vn("localServerProbeService");
    }
  });
function fj_(e) {
  return e.reachable && !e.isCdpDiscoveryEndpoint && e.statusCode !== 404 && !(e.statusCode >= 300 && e.statusCode < 400) && (e.mediaType === void 0 || qtp.has(e.mediaType)) && e.looksLikeHtmlDocument;
}
var Blr,
  qtp,
  Ulr,
  L9o = W({
    "openBrowserUrlsService.js"() {
      "use strict";

      I(), Ct(), we(), Qt(), Mn(), nt(), Xn(), lo(), sd(), Vn(), qUn(), Mp(), $i(), Frt(), v2e(), Vtp(), Blr = vn("openBrowserUrlsService"), qtp = new Set(["text/html", "application/xhtml+xml"]), Ulr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this.storageService = e, this.openerService = t, this.remoteAgentService = n, this.urlOpenToastService = i, this.editorService = r, this.browserViewStore = s, this.localServerProbeService = o, this.logService = a, this._autoOpenedOrigins = new Set(), this._originsBeingProbed = new Set(), this._onDidChangeUrls = this._register(new be()), this.onDidChangeUrls = this._onDidChangeUrls.event, this.autoOpenLocalhostUrls = this._register(Rh(this.storageService, "autoOpenLocalhostUrls"));
        }
        getLatestUrl() {
          return this._latestUrl;
        }
        captureLocalListeningPorts() {
          return !this.autoOpenLocalhostUrls.get() || this.remoteAgentService.getConnection()?.remoteAuthority ? Promise.resolve({
            status: "unavailable"
          }) : this.localServerProbeService.captureLocalListeningPorts();
        }
        isEmptyOrBlankUrl(e) {
          if (!e) return !0;
          const t = e.trim().toLowerCase();
          return t === "" || t === "about:blank" || t === "cursor://blank";
        }
        async setLatestUrl(e, t) {
          const n = t?.guard,
            i = this.remoteAgentService.getConnection()?.remoteAuthority,
            r = !!i && (i.startsWith("ssh-remote+") || i.includes("@ssh-remote+"));
          let s;
          try {
            s = new URL(e).origin;
          } catch {
            s = void 0;
          }
          let o = n && !n.isValid() ? "stale" : "settled";
          if (o !== "stale" && s !== void 0 && this.autoOpenLocalhostUrls.get() && !r) {
            if (this._originsBeingProbed.has(s)) o = "probing";else if (!this._autoOpenedOrigins.has(s)) {
              this._originsBeingProbed.add(s);
              try {
                o = await this.probeAndOpen(e, s, t);
              } finally {
                this._originsBeingProbed.delete(s);
              }
            }
          }
          return o !== "stale" && this._latestUrl !== e && (this._latestUrl = e, this._onDidChangeUrls.fire(e)), o;
        }
        async probeAndOpen(e, t, n) {
          const i = n?.guard,
            r = n?.ownerAgentId,
            s = await this.localServerProbeService.probeLocalServer(t);
          if (!s.reachable) return this.logService.trace(`OpenBrowserUrlsService: Server probe failed for ${t}; skipping auto-open`), "retry";
          if (!fj_(s)) return this.logService.info(`OpenBrowserUrlsService: ${t} does not serve a web page at its root; skipping auto-open`), "settled";
          if (i && !i.isValid()) return "stale";
          if (this._autoOpenedOrigins.add(t), i && !i.isValid()) return this._autoOpenedOrigins.delete(t), "stale";
          const o = this.editorService.activeEditor;
          if (o instanceof bb) {
            const a = this.browserViewStore.getView(o.browserId);
            if (a) {
              const c = a.getURL();
              if (this.isEmptyOrBlankUrl(c)) return a.navigate(e), this.urlOpenToastService.showUrlOpenToast(e), "settled";
            }
          }
          try {
            let a = !1;
            const c = await this.openerService.open(Ae.parse(e), {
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
            return a ? (this._autoOpenedOrigins.delete(t), "retry") : (c && this.urlOpenToastService.showUrlOpenToast(e), "settled");
          } catch (a) {
            return this.logService.warn(`OpenBrowserUrlsService: Failed to open ${t}`, a), this._autoOpenedOrigins.delete(t), "retry";
          }
        }
      }, Ulr = re([C(0, _n), C(1, zs), C(2, Jd), C(3, JYt), C(4, hn), C(5, f0), C(6, P9o), C(7, Gn)], Ulr), un(Blr, Ulr, 1);
    }
  }),
  Brt,
  Urt = W({
    "terminalExecutionService.js"() {
      "use strict";

      I(), nt(), Brt = vn("terminalExecutionService");
    }
  });
function N9o() {
  let e = "abcdefghijklmnopqrstuvwxyz",
    t = "";
  for (let n = 0; n < 10; n++) t += e.charAt(Math.floor(Math.random() * e.length));
  return Ae.parse(`aichat-code-block-anysphere://${t}`);
}
function $lr(e) {
  return e.getEditorState().read(() => {
    const t = dl();
    if (!kc(t)) return !1;
    const n = t.anchor,
      i = t.focus;
    if (n.key !== i.key || n.offset !== i.offset || n.offset !== 0) return !1;
    const r = n.getNode(),
      o = Qp().getFirstChild();
    if (r === o) return !0;
    if (o && r.getParent() === o) {
      const a = r.getParent();
      if (a && a.getFirstChild() === r) return !0;
    }
    return !1;
  });
}
var ztp,
  fXt = W({
    "utils.js"() {
      "use strict";

      I(), xy(), Jt(), ro(), Qt(), ztp = () => rn.vscodeWindowId !== ua()?.vscodeWindowId;
    }
  });
function vj_(e) {
  return !sep.includes(e);
}
function IS(e, t, n, i) {
  const r = rn.document.createElement("div");
  return r.style.height = "100%", r.style.width = "100%", i?.additionalStyles && Object.assign(r.style, i.additionalStyles), n.invokeFunction(s => {
    const o = s.get(zr),
      a = Ztp(),
      c = i?.restrictToServices ?? Object.keys(a),
      l = new We(),
      u = new Set(c),
      h = new Map(),
      p = (y, w) => {
        Ytp(w) && l.add(y);
      },
      g = y => {
        if (vj_(y)) return n.invokeFunction(E => E.get(a[y]));
        const w = a[y](n);
        return p(w, y), w;
      },
      f = qXi(() => iKc(() => _e(oep.Provider, {
        get value() {
          return {
            close: i?.onClose
          };
        },
        get children() {
          return _e(WEe.Provider, {
            value: {
              get window() {
                return Ii(t);
              },
              get portalElement() {
                if (ztp()) {
                  const E = ua();
                  return HG.has(E) || HG.set(E, kSo()), HG.get(E) ?? E.document.body;
                }
                const w = Ii(t);
                return HG.get(w) ?? w.document.body;
              },
              instantiationService: n,
              [$5o]: u,
              [n8n]: h,
              [H5o]: g
            },
            get children() {
              return e();
            }
          });
        }
      }), y => {
        if (!(y instanceof DOMException && y.name === "DataCloneError")) if (y?.message === "Maximum call stack size exceeded") {
          console.error("RENDERING CALLSTACK SIZE EXCEEDED", y);
          const w = o.getDynamicConfigParam(Qtp, Jtp, {
            disableExposureLog: !0
          });
          u2(y, w > 0 ? {
            attachments: [{
              filename: "solid-render-max-callstack-stack.txt",
              data: new TextEncoder().encode(y instanceof Error ? y.stack ?? String(y) : String(y)),
              contentType: "text/plain"
            }]
          } : void 0);
        } else console.error("ERROR WHEN RENDERING SOLID COMPONENT", y), u2(y);
      }), r);
    return t.appendChild(r), {
      dispose: () => {
        f(), r.remove(), l.dispose();
      },
      focus: () => {
        r.focus();
      }
    };
  });
}
function Ktp(e, t, n) {
  e.invokeFunction(i => {
    const r = i.get(t);
    n(r);
  });
}