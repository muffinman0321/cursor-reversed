var cTk = class extends Ee {
    constructor(e) {
      super(), this._onChange = this._register(new be()), this._currentId = null;
      const t = Ze(e, ze(".navbar"));
      this.actions = [], this.actionbar = this._register(new pm(t));
    }
    get onChange() {
      return this._onChange.event;
    }
    get currentId() {
      return this._currentId;
    }
    push(e, t, n) {
      const i = new dr(e, t, void 0, !0, () => this.update(e, !0));
      i.tooltip = n, this.actions.push(i), this.actionbar.push(i), this.actions.length === 1 && this.update(e);
    }
    clear() {
      this.actions = Oo(this.actions), this.actionbar.clear();
    }
    switch(e) {
      const t = this.actions.find(n => n.id === e);
      return t ? (t.run(), !0) : !1;
    }
    update(e, t) {
      this._currentId = e, this._onChange.fire({
        id: e,
        focus: !!t
      }), this.actions.forEach(n => n.checked = n.id === e);
    }
  },
  lTk = new Mt("showPreReleaseVersion", !1),
  uTk = class extends die {
    constructor() {
      super(...arguments), this._gallery = null;
    }
    get gallery() {
      return this._gallery;
    }
    set gallery(e) {
      this.extension && e && !Ao(this.extension.identifier, e.identifier) || (this._gallery = e, this.update());
    }
  },
  dTk = class extends uTk {
    constructor(e, t) {
      super(), this.element = Ze(e, ze("code.version", void 0, "pre-release")), this._register(t.setupManagedHover(dh("mouse"), this.element, k(6210, null))), this.render();
    }
    render() {
      this.extension?.preRelease ? Jg(this.element) : xp(this.element);
    }
  },
  Sje = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(Sje.ID, e, r, c), this.instantiationService = t, this.extensionsWorkbenchService = n, this.extensionGalleryService = i, this.notificationService = s, this.openerService = o, this.extensionRecommendationsService = a, this.extensionService = l, this.webviewService = u, this.languageService = h, this.contextMenuService = p, this.contextKeyService = g, this.hoverService = f, this._scopedContextKeyService = this._register(new on()), this.initialScrollProgress = new Map(), this.currentIdentifier = "", this.layoutParticipants = [], this.contentDisposables = this._register(new We()), this.transientDisposables = this._register(new We()), this.activeElement = null, this.extensionReadme = null, this.extensionChangelog = null, this.extensionManifest = null;
    }
    get scopedContextKeyService() {
      return this._scopedContextKeyService.value;
    }
    createEditor(e) {
      const t = Ze(e, ze(".extension-editor"));
      this._scopedContextKeyService.value = this.contextKeyService.createScoped(t), this._scopedContextKeyService.value.createKey("inExtensionEditor", !0), this.showPreReleaseVersionContextKey = lTk.bindTo(this._scopedContextKeyService.value), t.tabIndex = 0, t.style.outline = "none", t.setAttribute("role", "document");
      const n = Ze(t, ze(".header")),
        i = Ze(n, ze(".icon-container")),
        r = Ze(i, ze("img.icon", {
          draggable: !1,
          alt: ""
        })),
        s = this.instantiationService.createInstance(bQn, i, !0),
        o = Ze(n, ze(".details")),
        a = Ze(o, ze(".title")),
        c = Ze(a, ze("span.name.clickable", {
          role: "heading",
          tabIndex: 0
        }));
      this._register(this.hoverService.setupManagedHover(dh("mouse"), c, k(6211, null)));
      const l = new dTk(a, this.hoverService),
        u = Ze(a, ze("span.preview"));
      this._register(this.hoverService.setupManagedHover(dh("mouse"), u, k(6212, null))), u.textContent = k(6213, null);
      const h = Ze(a, ze("span.builtin"));
      h.textContent = k(6214, null);
      const p = Ze(o, ze(".subtitle")),
        g = [],
        f = Ze(p, ze(".subtitle-entry"));
      g.push(f);
      const v = this.instantiationService.createInstance($xr, f, !1),
        b = Ze(p, ze(".subtitle-entry"));
      g.push(b);
      const y = this.instantiationService.createInstance(Hxr, b, !1),
        w = Ze(p, ze(".subtitle-entry"));
      g.push(w);
      const E = this.instantiationService.createInstance(lsn, w, !1),
        x = Ze(p, ze(".subtitle-entry"));
      g.push(x);
      const A = this.instantiationService.createInstance(Uxr, x, !1),
        M = Ze(p, ze(".subtitle-entry"));
      g.push(M);
      const D = this.instantiationService.createInstance(QAa, M),
        L = [s, l, v, y, E, A, D],
        O = Ze(o, ze(".description")),
        F = this.instantiationService.createInstance(ZTr),
        H = [this.instantiationService.createInstance(pFe), this.instantiationService.createInstance(gFe), this.instantiationService.createInstance(XSe, !0), this.instantiationService.createInstance(iK), this.instantiationService.createInstance(rK), this.instantiationService.createInstance(sK), this.instantiationService.createInstance(vce), this.instantiationService.createInstance(oK), this.instantiationService.createInstance(Yka), this.instantiationService.createInstance(Xka), this.instantiationService.createInstance(OYn, !1), this.instantiationService.createInstance(QTr), this.instantiationService.createInstance(JTr), F, this.instantiationService.createInstance(OEm), this.instantiationService.createInstance(Jnn, "extensions.uninstall", HQ.UninstallClass, [[this.instantiationService.createInstance(hFe, !1), this.instantiationService.createInstance(HQ), this.instantiationService.createInstance(Cme, null, !0)]]), this.instantiationService.createInstance(rie), this.instantiationService.createInstance(Ej), new $ek(this.scopedContextKeyService || this.contextKeyService, this.instantiationService)],
        B = Ze(o, ze(".actions-status-container")),
        G = this._register(new pm(B, {
          actionViewItemProvider: (ee, ne) => {
            if (ee instanceof ein) return ee.createActionViewItem(ne);
            if (ee instanceof Jnn) return new NEm(ee, {
              ...ne,
              icon: !0,
              label: !0,
              menuActionsOrProvider: {
                getActions: () => ee.menuActions
              },
              menuActionClassNames: ee.menuActionClassNames
            }, this.contextMenuService);
            if (ee instanceof Ej) return new Qil(void 0, ee, {
              ...ne,
              icon: !0,
              label: !0,
              checkboxStyles: K5t
            });
          },
          focusOnlyEnabledItems: !0
        }));
      G.push(H, {
        icon: !0,
        label: !0
      }), G.setFocusable(!0), this._register(It.any(...H.map(ee => It.filter(ee.onDidChange, ne => ne.enabled !== void 0)))(() => {
        G.setFocusable(!1), G.setFocusable(!0);
      }));
      const j = [],
        q = this.instantiationService.createInstance(hxe),
        z = this._register(this.instantiationService.createInstance(nRa, Ze(B, ze(".status")), q));
      j.push(q, new class extends die {
        render() {
          B.classList.toggle("list-layout", this.extension?.state === 1);
        }
      }());
      const Y = this.instantiationService.createInstance(iRa, Ze(o, ze(".recommendation")));
      L.push(Y), this._register(It.any(z.onDidRender, Y.onDidRender)(() => {
        this.dimension && this.layout(this.dimension);
      }));
      const Z = this.instantiationService.createInstance(Hvr, [...H, ...L, ...j]);
      for (const ee of [...H, ...L, ...j, Z]) this._register(ee);
      const X = It.chain(G.onDidRun, ee => ee.map(({
        error: ne
      }) => ne).filter(ne => !!ne));
      this._register(X(this.onError, this));
      const K = Ze(t, ze(".body")),
        Q = new cTk(K),
        te = Ze(K, ze(".content"));
      te.id = zn(), this.template = {
        builtin: h,
        content: te,
        description: O,
        header: n,
        icon: r,
        iconContainer: i,
        name: c,
        navbar: Q,
        preview: u,
        actionsAndStatusContainer: B,
        extensionActionBar: G,
        set extension(ee) {
          Z.extension = ee;
          let ne;
          for (const oe of g) oe.classList.remove("last-non-empty"), oe.children.length > 0 && (ne = oe);
          ne && ne.classList.add("last-non-empty");
        },
        set gallery(ee) {
          l.gallery = ee;
        },
        set manifest(ee) {
          F.manifest = ee;
        }
      };
    }
    async setInput(e, t, n, i) {
      await super.setInput(e, t, n, i), this.updatePreReleaseVersionContext(), this.template && (await this.render(e.extension, this.template, !!t?.preserveFocus));
    }
    setOptions(e) {
      const t = this.options;
      if (super.setOptions(e), this.updatePreReleaseVersionContext(), this.input && this.template && t?.showPreReleaseVersion !== e?.showPreReleaseVersion) {
        this.render(this.input.extension, this.template, !!e?.preserveFocus);
        return;
      }
      e?.tab && this.template?.navbar.switch(e.tab);
    }
    updatePreReleaseVersionContext() {
      let e = this.options?.showPreReleaseVersion;
      dm(e) && (e = !!this.input.extension.gallery?.properties.isPreReleaseVersion), this.showPreReleaseVersionContextKey?.set(e);
    }
    async openTab(e) {
      !this.input || !this.template || this.template.navbar.switch(e) || e === "extensionPack" && this.template.navbar.switch("readme");
    }
    async getGalleryVersionToShow(e, t) {
      return e.resourceExtension || e.local?.source === "resource" || dm(t) || t === e.gallery?.properties.isPreReleaseVersion || t && !e.hasPreReleaseVersion || !t && !e.hasReleaseVersion ? null : (await this.extensionGalleryService.getExtensions([{
        ...e.identifier,
        preRelease: t,
        hasPreRelease: e.hasPreReleaseVersion
      }], ur.None))[0] || null;
    }
    async render(e, t, n) {
      this.activeElement = null, this.transientDisposables.clear();
      const i = this.transientDisposables.add(new So()).token,
        r = await this.getGalleryVersionToShow(e, this.options?.showPreReleaseVersion);
      if (i.isCancellationRequested) return;
      this.extensionReadme = new fyi(() => r ? this.extensionGalleryService.getReadme(r, i) : e.getReadme(i)), this.extensionChangelog = new fyi(() => r ? this.extensionGalleryService.getChangelog(r, i) : e.getChangelog(i)), this.extensionManifest = new fyi(() => r ? this.extensionGalleryService.getManifest(r, i) : e.getManifest(i)), t.extension = e, t.gallery = r, t.manifest = null, this.transientDisposables.add(Yt(t.icon, "error", () => t.icon.src = e.iconUrlFallback, {
        once: !0
      })), t.icon.src = e.iconUrl, t.name.textContent = e.displayName, t.name.classList.toggle("clickable", !!e.url), t.name.classList.toggle("deprecated", !!e.deprecationInfo), t.preview.style.display = e.preview ? "inherit" : "none", t.builtin.style.display = e.isBuiltin ? "inherit" : "none", t.description.textContent = e.description, e.url && this.transientDisposables.add(xxe(t.name, () => this.openerService.open(Ae.parse(e.url))));
      const s = await this.extensionManifest.get().promise;
      i.isCancellationRequested || (s && (t.manifest = s), this.renderNavbar(e, s, t, n));
    }
    renderNavbar(e, t, n, i) {
      n.content.innerText = "", n.navbar.clear(), this.currentIdentifier !== e.identifier.id && (this.initialScrollProgress.clear(), this.currentIdentifier = e.identifier.id), n.navbar.push("readme", k(6215, null), k(6216, null)), t && n.navbar.push("features", k(6217, null), k(6218, null)), e.hasChangelog() && n.navbar.push("changelog", k(6219, null), k(6220, null)), e.dependencies.length && n.navbar.push("dependencies", k(6221, null), k(6222, null)), t && t.extensionPack?.length && !this.shallRenderAsExtensionPack(t) && n.navbar.push("extensionPack", k(6223, null), k(6224, null)), this.options?.tab && n.navbar.switch(this.options.tab), n.navbar.currentId && this.onNavbarChange(e, {
        id: n.navbar.currentId,
        focus: !i
      }, n), n.navbar.onChange(r => this.onNavbarChange(e, r, n), this, this.transientDisposables);
    }
    clearInput() {
      this.contentDisposables.clear(), this.transientDisposables.clear(), super.clearInput();
    }
    focus() {
      super.focus(), this.activeElement?.focus();
    }
    showFind() {
      this.activeWebview?.showFind();
    }
    runFindAction(e) {
      this.activeWebview?.runFindAction(e);
    }
    get activeWebview() {
      if (!(!this.activeElement || !this.activeElement.runFindAction)) return this.activeElement;
    }
    onNavbarChange(e, {
      id: t,
      focus: n
    }, i) {
      if (this.contentDisposables.clear(), i.content.innerText = "", this.activeElement = null, t) {
        const r = new So();
        this.contentDisposables.add(en(() => r.dispose(!0))), this.open(t, e, i, r.token).then(s => {
          r.token.isCancellationRequested || (this.activeElement = s, n && this.focus());
        });
      }
    }
    open(e, t, n, i) {
      switch (e) {
        case "readme":
          return this.openDetails(t, n, i);
        case "features":
          return this.openFeatures(n, i);
        case "changelog":
          return this.openChangelog(t, n, i);
        case "dependencies":
          return this.openExtensionDependencies(t, n, i);
        case "extensionPack":
          return this.openExtensionPack(t, n, i);
      }
      return Promise.resolve(null);
    }
    async openMarkdown(e, t, n, i, r, s, o) {
      try {
        const a = await this.renderMarkdown(e, t, i, o);
        if (o.isCancellationRequested) return Promise.resolve(null);
        const c = this.contentDisposables.add(this.webviewService.createWebviewOverlay({
          title: s,
          options: {
            enableFindWidget: !0,
            tryRestoreScrollPosition: !0,
            disableServiceWorker: !0
          },
          contentOptions: {},
          extension: void 0
        }));
        c.initialScrollProgress = this.initialScrollProgress.get(r) || 0, c.claim(this, this.window, this.scopedContextKeyService), V_n(c.container, i), c.setAnchorElement(i), c.setHtml(a), c.claim(this, this.window, void 0), this.contentDisposables.add(c.onDidFocus(() => this._onDidFocus?.fire())), this.contentDisposables.add(c.onDidScroll(() => this.initialScrollProgress.set(r, c.initialScrollProgress)));
        let l = !1;
        return this.contentDisposables.add(en(() => {
          l = !0;
        })), this.contentDisposables.add(this.themeService.onDidColorThemeChange(async () => {
          const u = await this.renderMarkdown(e, t, i);
          l || c.setHtml(u);
        })), this.contentDisposables.add(c.onDidClickLink(u => {
          u && ((FP(u, ft.http) || FP(u, ft.https) || FP(u, ft.mailto)) && this.openerService.open(u), FP(u, ft.command) && e.type === 0 && this.openerService.open(u, {
            allowCommands: !0
          }));
        })), c;
      } catch {
        const c = Ze(i, ze("p.nocontent"));
        return c.textContent = n, c;
      }
    }
    async renderMarkdown(e, t, n, i) {
      const r = await this.loadContents(() => t, n);
      if (i?.isCancellationRequested) return "";
      const s = await rFm(r, this.extensionService, this.languageService, {
        shouldSanitize: e.type !== 0,
        token: i
      });
      return i?.isCancellationRequested ? "" : this.renderBody(s);
    }
    renderBody(e) {
      const t = zn(),
        n = qy.getColorMap(),
        i = n ? Yqn(n) : "";
      return `<!DOCTYPE html>
		<html>
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src https: data:; media-src https:; script-src 'none'; style-src 'nonce-${t}';">
				<style nonce="${t}">
					${oRa}

					/* prevent scroll-to-top button from blocking the body text */
					body {
						padding-bottom: 75px;
					}

					#scroll-to-top {
						position: fixed;
						width: 32px;
						height: 32px;
						right: 25px;
						bottom: 25px;
						background-color: var(--vscode-button-secondaryBackground);
						border-color: var(--vscode-button-border);
						border-radius: 50%;
						cursor: pointer;
						box-shadow: 1px 1px 1px rgba(0,0,0,.25);
						outline: none;
						display: flex;
						justify-content: center;
						align-items: center;
					}

					#scroll-to-top:hover {
						background-color: var(--vscode-button-secondaryHoverBackground);
						box-shadow: 2px 2px 2px rgba(0,0,0,.25);
					}

					body.vscode-high-contrast #scroll-to-top {
						border-width: 2px;
						border-style: solid;
						box-shadow: none;
					}

					#scroll-to-top span.icon::before {
						content: "";
						display: block;
						background: var(--vscode-button-secondaryForeground);
						/* Chevron up icon */
						webkit-mask-image: url('data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjIuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHN0eWxlIHR5cGU9InRleHQvY3NzIj4KCS5zdDB7ZmlsbDojRkZGRkZGO30KCS5zdDF7ZmlsbDpub25lO30KPC9zdHlsZT4KPHRpdGxlPnVwY2hldnJvbjwvdGl0bGU+CjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik04LDUuMWwtNy4zLDcuM0wwLDExLjZsOC04bDgsOGwtMC43LDAuN0w4LDUuMXoiLz4KPHJlY3QgY2xhc3M9InN0MSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ii8+Cjwvc3ZnPgo=');
						-webkit-mask-image: url('data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjIuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHN0eWxlIHR5cGU9InRleHQvY3NzIj4KCS5zdDB7ZmlsbDojRkZGRkZGO30KCS5zdDF7ZmlsbDpub25lO30KPC9zdHlsZT4KPHRpdGxlPnVwY2hldnJvbjwvdGl0bGU+CjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik04LDUuMWwtNy4zLDcuM0wwLDExLjZsOC04bDgsOGwtMC43LDAuN0w4LDUuMXoiLz4KPHJlY3QgY2xhc3M9InN0MSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ii8+Cjwvc3ZnPgo=');
						width: 16px;
						height: 16px;
					}
					${i}
				</style>
			</head>
			<body>
				<a id="scroll-to-top" role="button" aria-label="scroll to top" href="#"><span class="icon"></span></a>
				${e}
			</body>
		</html>`;
    }
    async openDetails(e, t, n) {
      const i = Ze(t.content, ze(".details")),
        r = Ze(i, ze(".readme-container")),
        s = Ze(i, ze(".additional-details-container")),
        o = () => i.classList.toggle("narrow", this.dimension && this.dimension.width < 500);
      o(), this.contentDisposables.add(en(OKe(this.layoutParticipants, {
        layout: o
      })));
      let a = null;
      const c = await this.extensionManifest.get().promise;
      return c && c.extensionPack?.length && this.shallRenderAsExtensionPack(c) ? a = await this.openExtensionPackReadme(e, c, r, n) : a = await this.openMarkdown(e, this.extensionReadme.get(), k(6225, null), r, 0, k(6226, null), n), this.renderAdditionalDetails(s, e), a;
    }
    shallRenderAsExtensionPack(e) {
      return !!e.categories?.some(t => t.toLowerCase() === "extension packs");
    }
    async openExtensionPackReadme(e, t, n, i) {
      if (i.isCancellationRequested) return Promise.resolve(null);
      const r = Ze(n, ze("div", {
        class: "extension-pack-readme"
      }));
      r.style.margin = "0 auto", r.style.maxWidth = "882px";
      const s = Ze(r, ze("div", {
        class: "extension-pack"
      }));
      t.extensionPack.length <= 3 ? r.classList.add("one-row") : t.extensionPack.length <= 6 ? r.classList.add("two-rows") : t.extensionPack.length <= 9 ? r.classList.add("three-rows") : r.classList.add("more-rows");
      const o = Ze(s, ze("div.header"));
      o.textContent = k(6227, null, t.extensionPack.length);
      const a = Ze(s, ze("div", {
        class: "extension-pack-content"
      }));
      a.setAttribute("tabindex", "0"), Ze(s, ze("div.footer"));
      const c = Ze(r, ze("div.readme-content"));
      return await Promise.all([this.renderExtensionPack(t, a, i), this.openMarkdown(e, this.extensionReadme.get(), k(6228, null), c, 0, k(6229, null), i)]), {
        focus: () => a.focus()
      };
    }
    renderAdditionalDetails(e, t) {
      const n = ze("div", {
          class: "additional-details-content",
          tabindex: "0"
        }),
        i = new JO(n, {}),
        r = () => i.scanDomNode(),
        s = OKe(this.layoutParticipants, {
          layout: r
        });
      this.contentDisposables.add(en(s)), this.contentDisposables.add(i), this.contentDisposables.add(this.instantiationService.createInstance(lRa, n, t)), Ze(e, i.getDomNode()), i.scanDomNode();
    }
    openChangelog(e, t, n) {
      return this.openMarkdown(e, this.extensionChangelog.get(), k(6230, null), t.content, 1, k(6231, null), n);
    }
    async openFeatures(e, t) {
      const n = await this.loadContents(() => this.extensionManifest.get(), e.content);
      if (t.isCancellationRequested || !n) return null;
      const i = this.contentDisposables.add(this.instantiationService.createInstance(KAa, n, this.options?.feature)),
        r = () => i.layout(e.content.clientHeight, e.content.clientWidth),
        s = OKe(this.layoutParticipants, {
          layout: r
        });
      return this.contentDisposables.add(en(s)), Ze(e.content, i.domNode), r(), i.domNode;
    }
    openExtensionDependencies(e, t, n) {
      if (n.isCancellationRequested) return Promise.resolve(null);
      if (zbi(e.dependencies)) return Ze(t.content, ze("p.nocontent")).textContent = k(6232, null), Promise.resolve(t.content);
      const i = ze("div", {
          class: "subcontent"
        }),
        r = new JO(i, {});
      Ze(t.content, r.getDomNode()), this.contentDisposables.add(r);
      const s = this.instantiationService.createInstance(sRa, new Q1k(e, null, c => c.dependencies || [], this.extensionsWorkbenchService), i, {
          listBackground: Fh
        }),
        o = () => {
          r.scanDomNode();
          const c = r.getScrollDimensions();
          s.layout(c.height);
        },
        a = OKe(this.layoutParticipants, {
          layout: o
        });
      return this.contentDisposables.add(en(a)), this.contentDisposables.add(s), r.scanDomNode(), Promise.resolve({
        focus() {
          s.domFocus();
        }
      });
    }
    async openExtensionPack(e, t, n) {
      if (n.isCancellationRequested) return Promise.resolve(null);
      const i = await this.loadContents(() => this.extensionManifest.get(), t.content);
      return n.isCancellationRequested || !i ? null : this.renderExtensionPack(i, t.content, n);
    }
    async renderExtensionPack(e, t, n) {
      var i = [];
      try {
        if (n.isCancellationRequested) return null;
        const o = oTk(i, new We()),
          a = ze("div", {
            class: "subcontent"
          }),
          c = o.add(new JO(a, {
            useShadows: !1
          }));
        Ze(t, c.getDomNode());
        const l = o.add(this.instantiationService.createInstance(rRa, a, new YOm())),
          u = await iFm(e.extensionPack, this.extensionsWorkbenchService);
        return l.setExtensions(u), c.scanDomNode(), this.contentDisposables.add(o.transferOut(c)), this.contentDisposables.add(o.transferOut(l)), this.contentDisposables.add(en(OKe(this.layoutParticipants, {
          layout: () => c.scanDomNode()
        }))), a;
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        aTk(i, r, s);
      }
    }
    loadContents(e, t) {
      t.classList.add("loading");
      const n = this.contentDisposables.add(e()),
        i = () => t.classList.remove("loading");
      return n.promise.then(i, i), n.promise;
    }
    layout(e) {
      this.dimension = e, this.layoutParticipants.forEach(t => t.layout());
    }
    onError(e) {
      Ia(e) || this.notificationService.error(e);
    }
  };
Sje.ID = "workbench.editor.extension", Sje = re([D9(1, wt), D9(2, mh), D9(3, l0), D9(4, Gr), D9(5, pi), D9(6, zs), D9(7, bGe), D9(8, _n), D9(9, Ua), D9(10, Hae), D9(11, gc), D9(12, Jo), D9(13, Tn), D9(14, _a)], Sje);
var lRa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.container = e, this.hoverService = n, this.openerService = i, this.userDataProfilesService = r, this.remoteAgentService = s, this.fileService = o, this.uriIdentityService = a, this.extensionsWorkbenchService = c, this.extensionGalleryManifestService = l, this.disposables = this._register(new We()), this.render(t), this._register(this.extensionsWorkbenchService.onChange(u => {
      u && Ao(u.identifier, t.identifier) && u.server === t.server && this.render(u);
    }));
  }
  render(e) {
    this.container.innerText = "", this.disposables.clear(), e.local && this.renderInstallInfo(this.container, e.local), e.gallery && this.renderMarketplaceInfo(this.container, e), this.renderCategories(this.container, e), this.renderExtensionResources(this.container, e);
  }
  renderCategories(e, t) {
    if (t.categories.length) {
      const n = Ze(e, ze(".categories-container.additional-details-element"));
      Ze(n, ze(".additional-details-title", void 0, k(6233, null)));
      const i = Ze(n, ze(".categories"));
      this.extensionGalleryManifestService.getExtensionGalleryManifest().then(r => {
        if (this.disposables.isDisposed) return;
        const s = r?.capabilities.extensionQuery.filtering?.some(({
          name: o
        }) => o === "Category");
        for (const o of t.categories) {
          const a = Ze(i, ze("span.category", {
            tabindex: "0"
          }, o));
          s && (a.classList.add("clickable"), this.disposables.add(xxe(a, () => this.extensionsWorkbenchService.openSearch(`@category:"${o}"`))));
        }
      });
    }
  }
  renderExtensionResources(e, t) {
    const n = [];
    if (t.url && n.push([k(6234, null), Ae.parse(t.url)]), t.supportUrl) try {
      n.push([k(6235, null), Ae.parse(t.supportUrl)]);
    } catch {}
    if (t.repository) try {
      n.push([k(6236, null), Ae.parse(t.repository)]);
    } catch {}
    if (t.licenseUrl) try {
      n.push([k(6237, null), Ae.parse(t.licenseUrl)]);
    } catch {}
    if (t.publisherUrl && t.publisherUrl.scheme !== "file" && n.push([t.publisherDisplayName, t.publisherUrl]), n.length || t.publisherSponsorLink) {
      const i = Ze(e, ze(".resources-container.additional-details-element"));
      Ze(i, ze(".additional-details-title", void 0, k(6238, null)));
      const r = Ze(i, ze(".resources"));
      for (const [s, o] of n) {
        const a = Ze(r, ze("a.resource", {
          tabindex: "0"
        }, s));
        this.disposables.add(xxe(a, () => this.openerService.open(o))), this.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), a, o.toString()));
      }
    }
  }
  renderInstallInfo(e, t) {
    const n = Ze(e, ze(".more-info-container.additional-details-element"));
    Ze(n, ze(".additional-details-title", void 0, k(6239, null)));
    const i = Ze(n, ze(".more-info"));
    if (Ze(i, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6240, null)), ze("code", void 0, t.identifier.id))), t.type !== 0 && Ze(i, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6241, null)), ze("code", void 0, t.manifest.version))), t.installedTimestamp && Ze(i, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6242, null)), ze("div", void 0, cRa(new Date(t.installedTimestamp))))), !t.isBuiltin && t.source !== "gallery") {
      const r = ze("div", void 0, t.source === "vsix" ? k(6243, null) : k(6244, null));
      Ze(i, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6245, null)), r)), rb && t.source === "resource" && t.location.scheme === ft.file && (r.classList.add("link"), r.title = t.location.fsPath, this.disposables.add(xxe(r, () => this.openerService.open(t.location, {
        openExternal: !0
      }))));
    }
    if (t.size) {
      const r = ze("div", void 0, zT.formatSize(t.size));
      Ze(i, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", {
        title: k(6246, null)
      }, k(6247, null)), r)), rb && t.location.scheme === ft.file && (r.classList.add("link"), r.title = t.location.fsPath, this.disposables.add(xxe(r, () => this.openerService.open(t.location, {
        openExternal: !0
      }))));
    }
    this.getCacheLocation(t).then(r => {
      this.disposables.isDisposed || !r || iph(r, this.fileService).then(s => {
        if (this.disposables.isDisposed || !s) return;
        const o = ze("div", void 0, zT.formatSize(s));
        Ze(i, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", {
          title: k(6248, null)
        }, k(6249, null)), o)), rb && t.location.scheme === ft.file && (o.classList.add("link"), o.title = r.fsPath, this.disposables.add(xxe(o, () => this.openerService.open(r.with({
          scheme: ft.file
        }), {
          openExternal: !0
        }))));
      });
    });
  }
  async getCacheLocation(e) {
    let t = this.uriIdentityService.extUri.joinPath(this.userDataProfilesService.defaultProfile.globalStorageHome, e.identifier.id.toLowerCase());
    if (e.location.scheme === ft.vscodeRemote) {
      const n = await this.remoteAgentService.getEnvironment();
      if (!n) return;
      t = this.uriIdentityService.extUri.joinPath(n.globalStorageHome, e.identifier.id.toLowerCase());
    }
    return t;
  }
  renderMarketplaceInfo(e, t) {
    const n = t.gallery,
      i = Ze(e, ze(".more-info-container.additional-details-element"));
    Ze(i, ze(".additional-details-title", void 0, k(6250, null)));
    const r = Ze(i, ze(".more-info"));
    n && (t.local || (Ze(r, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6251, null)), ze("code", void 0, t.identifier.id))), Ze(r, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6252, null)), ze("code", void 0, n.version)))), Ze(r, ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6253, null)), ze("div", void 0, cRa(new Date(n.releaseDate)))), ze(".more-info-entry", void 0, ze("div.more-info-entry-name", void 0, k(6254, null)), ze("div", void 0, cRa(new Date(n.lastUpdated))))));
  }
};
lRa = re([D9(2, _a), D9(3, zs), D9(4, zb), D9(5, Jd), D9(6, Mi), D9(7, xa), D9(8, mh), D9(9, aSe)], lRa);
var uRa = he.and(he.equals("activeEditor", Sje.ID), mn.focus.toNegated());
Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.extensioneditor.showfind",
      title: k(6255, null),
      keybinding: {
        when: uRa,
        weight: 100,
        primary: Me.CtrlCmd | ve.KeyF
      }
    });
  }
  run(t) {
    dRa(t)?.showFind();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.extensioneditor.findNext",
      title: k(6256, null),
      keybinding: {
        when: he.and(uRa, hWn),
        primary: ve.Enter,
        weight: 100
      }
    });
  }
  run(t) {
    dRa(t)?.runFindAction(!1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "editor.action.extensioneditor.findPrevious",
      title: k(6257, null),
      keybinding: {
        when: he.and(uRa, hWn),
        primary: Me.Shift | ve.Enter,
        weight: 100
      }
    });
  }
  run(t) {
    dRa(t)?.runFindAction(!0);
  }
}), yx((e, t) => {
  const n = e.getColor(ise);
  n && (t.addRule(`.monaco-workbench .extension-editor .content .details .additional-details-container .resources-container a.resource { color: ${n}; }`), t.addRule(`.monaco-workbench .extension-editor .content .feature-contributions a { color: ${n}; }`));
  const i = e.getColor(Fss);
  i && (t.addRule(`.monaco-workbench .extension-editor .content .details .additional-details-container .resources-container a.resource:hover,
			.monaco-workbench .extension-editor .content .details .additional-details-container .resources-container a.resource:active { color: ${i}; }`), t.addRule(`.monaco-workbench .extension-editor .content .feature-contributions a:hover,
			.monaco-workbench .extension-editor .content .feature-contributions a:active { color: ${i}; }`));
  const r = e.getColor(rft);
  r && t.addRule(`.monaco-workbench .extension-editor .content > .details > .additional-details-container .categories-container > .categories > .category.clickable:hover { background-color: ${r}; border-color: ${r}; }`);
  const s = e.getColor(vue);
  s && t.addRule(`.monaco-workbench .extension-editor .content > .details > .additional-details-container .categories-container > .categories > .category.clickable:hover { color: ${s}; }`);
});
function dRa(e) {
  const t = e.get(hn).activeEditorPane;
  return t instanceof Sje ? t : null;
}
I(), ut(), gn(), ii(), GS(), we(), Ct(), zo(), Jt(), nt(), mc(), ES(), bp(), Gc(), Zp(), us(), Sn(), bd(), Vn(), di(), dn(), ka(), Xn(), tr(), ep(), gS(), V_(), pr(), xu(), wm(), QS(), My(), Id(), wi(), ni(), Gx(), br(), pN(), Ui(), lo(), Qt(), Na(), xo(), ID(), mm(), jg(), Hr(), Ar(), Si(), WR(), Xa();