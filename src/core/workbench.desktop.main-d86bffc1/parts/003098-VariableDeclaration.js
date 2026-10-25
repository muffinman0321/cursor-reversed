var NMk = 250,
  DPa = "workbench.startupEditor",
  D5m = new Mt("allWalkthroughsHidden", !1),
  PPa = new Mt("inWelcome", !1),
  OMk = BBm.map((e, t) => ({
    command: e.content.command,
    description: e.description,
    icon: {
      type: "icon",
      icon: e.icon
    },
    id: e.id,
    order: t,
    title: e.title,
    when: he.deserialize(e.when) ?? he.true()
  })),
  P5m = "workbench.welcomePage.preferReducedMotion",
  UFe = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M) {
      super(UFe.ID, e, l, u), this.commandService = t, this.productService = n, this.keybindingService = i, this.gettingStartedService = r, this.configurationService = s, this.languageService = o, this.fileService = a, this.openerService = c, this.themeService = l, this.storageService = u, this.extensionService = h, this.instantiationService = p, this.notificationService = g, this.groupsService = f, this.quickInputService = b, this.workspacesService = y, this.labelService = w, this.hostService = E, this.webviewService = x, this.workspaceContextService = A, this.accessibilityService = M, this.inProgressScroll = Promise.resolve(), this.dispatchListeners = new We(), this.stepDisposables = new We(), this.detailsPageDisposables = new We(), this.mediaDisposables = new We(), this.detailsScrollbar = this._register(new on()), this.buildSlideThrottle = new LW(), this.hasScrolledToFirstCategory = !1, this.recentlyOpenedList = this._register(new on()), this.startList = this._register(new on()), this.gettingStartedList = this._register(new on()), this.showFeaturedWalkthrough = !0, this.currentMediaComponent = void 0, this.currentMediaType = void 0, this.container = ze(".gettingStartedContainer", {
        role: "document",
        tabindex: 0,
        "aria-label": k(11627, null)
      }), this.stepMediaComponent = ze(".getting-started-media"), this.stepMediaComponent.id = zn(), this.categoriesSlideDisposables = this._register(new We()), this.detailsRenderer = new EPa(this.fileService, this.notificationService, this.extensionService, this.languageService), this.contextService = this._register(v.createScoped(this.container)), PPa.bindTo(this.contextService).set(!0), this.gettingStartedCategories = this.gettingStartedService.getWalkthroughs(), this._register(this.dispatchListeners), this.buildSlideThrottle = new LW();
      const D = () => {
        if (this.gettingStartedCategories = this.gettingStartedService.getWalkthroughs(), this.currentWalkthrough) {
          const L = this.currentWalkthrough.steps.map(F => F.id),
            O = this.gettingStartedCategories.find(F => this.currentWalkthrough?.id === F.id);
          if (O) {
            const F = O.steps.map(H => H.id);
            nh(F, L) || this.buildSlideThrottle.queue(() => this.buildCategoriesSlide());
          }
        } else this.buildSlideThrottle.queue(() => this.buildCategoriesSlide());
      };
      this._register(this.gettingStartedService.onDidAddWalkthrough(D)), this._register(this.gettingStartedService.onDidRemoveWalkthrough(D)), this.recentlyOpened = this.workspacesService.getRecentlyOpened(), this._register(y.onDidChangeRecentlyOpened(() => {
        this.recentlyOpened = y.getRecentlyOpened(), D();
      })), this._register(this.gettingStartedService.onDidChangeWalkthrough(L => {
        const O = this.gettingStartedCategories.find(F => F.id === L.id);
        O && (O.title = L.title, O.description = L.description, this.container.querySelectorAll(`[x-category-title-for="${L.id}"]`).forEach(F => F.innerText = O.title), this.container.querySelectorAll(`[x-category-description-for="${L.id}"]`).forEach(F => F.innerText = O.description));
      })), this._register(this.configurationService.onDidChangeConfiguration(L => {
        L.affectsConfiguration(P5m) && this.container.classList.toggle("animatable", this.shouldAnimate());
      })), this._register(this.gettingStartedService.onDidProgressStep(L => {
        const O = this.gettingStartedCategories.find(B => B.id === L.category);
        if (!O) throw Error("Could not find category with ID: " + L.category);
        const F = O.steps.find(B => B.id === L.id);
        if (!F) throw Error("Could not find step with ID: " + L.id);
        const H = this.getWalkthroughCompletionStats(O);
        !F.done && H.stepsComplete === H.stepsTotal - 1 && this.hideCategory(O.id), F.done = L.done, O.id === this.currentWalkthrough?.id && al(this.window.document.querySelectorAll(`[data-done-step-id="${L.id}"]`)).forEach(G => {
          L.done ? (G.setAttribute("aria-checked", "true"), G.parentElement?.setAttribute("aria-checked", "true"), G.classList.remove(...Ft.asClassNameArray(IPa)), G.classList.add("complete", ...Ft.asClassNameArray(xPa)), G.setAttribute("aria-label", k(11628, null, L.title))) : (G.setAttribute("aria-checked", "false"), G.parentElement?.setAttribute("aria-checked", "false"), G.classList.remove("complete", ...Ft.asClassNameArray(xPa)), G.classList.add(...Ft.asClassNameArray(IPa)), G.setAttribute("aria-label", k(11629, null, L.title)));
        }), this.updateCategoryProgress();
      })), this._register(this.storageService.onWillSaveState(L => {
        if (L.reason !== TY.SHUTDOWN || this.workspaceContextService.getWorkspace().folders.length !== 0 || !this.editorInput || !this.currentWalkthrough || !this.editorInput.selectedCategory || !this.editorInput.selectedStep || !(this.groupsService.activeGroup.activeEditorPane instanceof UFe)) return;
        const F = {
          folder: p$.id,
          category: this.editorInput.selectedCategory,
          step: this.editorInput.selectedStep
        };
        this.storageService.store(RPa, JSON.stringify(F), 0, 1);
      }));
    }
    shouldAnimate() {
      return !(this.configurationService.getValue(P5m) || this.accessibilityService.isMotionReduced());
    }
    getWalkthroughCompletionStats(e) {
      const t = e.steps.filter(n => this.contextService.contextMatchesRules(n.when));
      return {
        stepsComplete: t.filter(n => n.done).length,
        stepsTotal: t.length
      };
    }
    async setInput(e, t, n, i) {
      this.container.classList.remove("animatable"), this.editorInput = e, await super.setInput(e, t, n, i), await this.buildCategoriesSlide(), this.shouldAnimate() && setTimeout(() => this.container.classList.add("animatable"), 0);
    }
    async makeCategoryVisibleWhenAvailable(e, t) {
      this.scrollToCategory(e, t);
    }
    registerDispatchListeners() {
      this.dispatchListeners.clear(), this.container.querySelectorAll("[x-dispatch]").forEach(e => {
        const t = e.getAttribute("x-dispatch") ?? "";
        let n, i;
        t.startsWith("openLink:https") ? [n, i] = ["openLink", t.replace("openLink:", "")] : [n, i] = t.split(":"), n && (this.dispatchListeners.add(Yt(e, "click", r => {
          r.stopPropagation(), this.runDispatchCommand(n, i);
        })), this.dispatchListeners.add(Yt(e, "keyup", r => {
          const s = new Cu(r);
          switch (r.stopPropagation(), s.keyCode) {
            case ve.Enter:
            case ve.Space:
              this.runDispatchCommand(n, i);
              return;
          }
        })));
      });
    }
    async runDispatchCommand(e, t) {
      switch (this.commandService.executeCommand("workbench.action.keepEditor"), e) {
        case "scrollPrev":
          {
            this.scrollPrev();
            break;
          }
        case "skip":
          {
            this.runSkip();
            break;
          }
        case "showMoreRecents":
          {
            this.commandService.executeCommand(qxt.ID);
            break;
          }
        case "seeAllWalkthroughs":
          {
            await this.openWalkthroughSelector();
            break;
          }
        case "openFolder":
          {
            this.contextService.contextMatchesRules(he.and(Ry.isEqualTo("workspace"))) ? this.commandService.executeCommand(Lyr.ID) : this.commandService.executeCommand(Di ? "workbench.action.files.openFileFolder" : "workbench.action.files.openFolder");
            break;
          }
        case "selectCategory":
          {
            this.scrollToCategory(t), this.gettingStartedService.markWalkthroughOpened(t);
            break;
          }
        case "selectStartEntry":
          {
            const n = BBm.find(i => i.id === t);
            if (n) this.runStepCommand(n.content.command);else throw Error("could not find start entry with id: " + t);
            break;
          }
        case "hideCategory":
          {
            this.hideCategory(t);
            break;
          }
        case "selectTask":
          {
            this.selectStep(t);
            break;
          }
        case "toggleStepCompletion":
          {
            this.toggleStepCompletion(t);
            break;
          }
        case "allDone":
          {
            this.markAllStepsComplete();
            break;
          }
        case "nextSection":
          {
            const n = this.currentWalkthrough?.next;
            n ? (this.prevWalkthrough = this.currentWalkthrough, this.scrollToCategory(n)) : console.error("Error scrolling to next section of", this.currentWalkthrough);
            break;
          }
        case "openLink":
          {
            this.openerService.open(t);
            break;
          }
        default:
          {
            console.error("Dispatch to", e, t, "not defined");
            break;
          }
      }
    }
    hideCategory(e) {
      if (!this.gettingStartedCategories.find(n => n.id === e)) throw Error("Could not find category with ID " + e);
      this.setHiddenCategories([...this.getHiddenCategories().add(e)]), this.gettingStartedList.value?.rerender();
    }
    markAllStepsComplete() {
      if (this.currentWalkthrough) this.currentWalkthrough?.steps.forEach(e => {
        e.done || this.gettingStartedService.progressStep(e.id);
      }), this.hideCategory(this.currentWalkthrough?.id), this.scrollPrev();else throw Error("No walkthrough opened");
    }
    toggleStepCompletion(e) {
      al(this.currentWalkthrough?.steps.find(n => n.id === e)).done ? this.gettingStartedService.deprogressStep(e) : this.gettingStartedService.progressStep(e);
    }
    async openWalkthroughSelector() {
      const e = await this.quickInputService.pick(this.gettingStartedCategories.filter(t => this.contextService.contextMatchesRules(t.when)).map(t => ({
        id: t.id,
        label: t.title,
        detail: t.description,
        description: t.source
      })), {
        canPickMany: !1,
        matchOnDescription: !0,
        matchOnDetail: !0,
        title: k(11630, null)
      });
      e && this.runDispatchCommand("selectCategory", e.id);
    }
    getHiddenCategories() {
      return new Set(JSON.parse(this.storageService.get(VDa, 0, "[]")));
    }
    setHiddenCategories(e) {
      this.storageService.store(VDa, JSON.stringify(e), 0, 0);
    }
    async buildMediaComponent(e, t = !1) {
      if (!this.currentWalkthrough) throw Error("no walkthrough selected");
      const n = al(this.currentWalkthrough.steps.find(i => i.id === e));
      if (!(!t && this.currentMediaComponent === e)) {
        if (this.currentMediaComponent = e, this.stepDisposables.clear(), this.stepDisposables.add({
          dispose: () => {
            this.currentMediaComponent = void 0;
          }
        }), this.currentMediaType !== n.media.type && (this.mediaDisposables.clear(), this.currentMediaType = n.media.type, this.mediaDisposables.add(en(() => {
          this.currentMediaType = void 0;
        })), Hd(this.stepMediaComponent), n.media.type === "svg" ? (this.webview = this.mediaDisposables.add(this.webviewService.createWebviewElement({
          title: void 0,
          options: {
            disableServiceWorker: !0
          },
          contentOptions: {},
          extension: void 0
        })), this.webview.mountTo(this.stepMediaComponent, this.window)) : n.media.type === "markdown" ? (this.webview = this.mediaDisposables.add(this.webviewService.createWebviewElement({
          options: {},
          contentOptions: {
            localResourceRoots: [n.media.root],
            allowScripts: !0
          },
          title: "",
          extension: void 0
        })), this.webview.mountTo(this.stepMediaComponent, this.window)) : n.media.type === "video" && (this.webview = this.mediaDisposables.add(this.webviewService.createWebviewElement({
          options: {},
          contentOptions: {
            localResourceRoots: [n.media.root],
            allowScripts: !0
          },
          title: "",
          extension: void 0
        })), this.webview.mountTo(this.stepMediaComponent, this.window))), n.media.type === "image") {
          this.stepsContent.classList.add("image"), this.stepsContent.classList.remove("markdown"), this.stepsContent.classList.remove("video");
          const i = n.media,
            r = ze("img");
          Hd(this.stepMediaComponent), this.stepMediaComponent.appendChild(r), r.setAttribute("alt", i.altText), this.updateMediaSourceForColorMode(r, i.path), this.stepDisposables.add(Yt(this.stepMediaComponent, "click", () => {
            const s = n.description.map(o => o.nodes.filter(a => typeof a != "string").map(a => a.href)).flat();
            if (s.length === 1) {
              const o = s[0];
              o.startsWith("http") && this.openerService.open(o);
            }
          })), this.stepDisposables.add(this.themeService.onDidColorThemeChange(() => this.updateMediaSourceForColorMode(r, i.path)));
        } else if (n.media.type === "svg") {
          this.stepsContent.classList.add("image"), this.stepsContent.classList.remove("markdown"), this.stepsContent.classList.remove("video");
          const i = n.media;
          this.webview.setHtml(await this.detailsRenderer.renderSVG(i.path));
          let r = !1;
          this.stepDisposables.add(en(() => {
            r = !0;
          })), this.stepDisposables.add(this.themeService.onDidColorThemeChange(async () => {
            const s = await this.detailsRenderer.renderSVG(i.path);
            r || this.webview.setHtml(s);
          })), this.stepDisposables.add(Yt(this.stepMediaComponent, "click", () => {
            const s = n.description.map(o => o.nodes.filter(a => typeof a != "string").map(a => a.href)).flat();
            if (s.length === 1) {
              const o = s[0];
              o.startsWith("http") && this.openerService.open(o);
            }
          })), this.stepDisposables.add(this.webview.onDidClickLink(s => {
            (FP(s, ft.https) || FP(s, ft.http) || FP(s, ft.command)) && this.openerService.open(s, {
              allowCommands: !0
            });
          }));
        } else if (n.media.type === "markdown") {
          this.stepsContent.classList.remove("image"), this.stepsContent.classList.add("markdown"), this.stepsContent.classList.remove("video");
          const i = n.media,
            r = await this.detailsRenderer.renderMarkdown(i.path, i.base);
          this.webview.setHtml(r);
          const s = r.match(/checked-on=\"([^'][^"]*)\"/g)?.map(l => l.slice(12, -1).replace(/&#39;/g, "'").replace(/&amp;/g, "&")),
            o = () => {
              const l = s?.filter(u => this.contextService.contextMatchesRules(he.deserialize(u)));
              l && this.webview.postMessage({
                enabledContextKeys: l
              });
            };
          if (s) {
            const l = id(s.map(h => he.deserialize(h))),
              u = new Set(l.flatMap(h => h.keys()));
            this.stepDisposables.add(this.contextService.onDidChangeContext(h => {
              h.affectsSome(u) && o();
            }));
          }
          let a = !1;
          this.stepDisposables.add(en(() => {
            a = !0;
          })), this.stepDisposables.add(this.webview.onDidClickLink(l => {
            if (FP(l, ft.https) || FP(l, ft.http) || FP(l, ft.command)) {
              const u = l.startsWith("command:toSide:");
              u && (l = l.replace("command:toSide:", "command:"), this.focusSideEditorGroup()), this.openerService.open(l, {
                allowCommands: !0,
                openToSide: u
              });
            }
          })), r.indexOf("<code>") >= 0 && this.stepDisposables.add(this.themeService.onDidColorThemeChange(async () => {
            const l = await this.detailsRenderer.renderMarkdown(i.path, i.base);
            a || (this.webview.setHtml(l), o());
          }));
          const c = new bg(50);
          this.layoutMarkdown = () => {
            c.trigger(() => {
              this.webview.postMessage({
                layoutMeNow: !0
              });
            });
          }, this.stepDisposables.add(c), this.stepDisposables.add({
            dispose: () => this.layoutMarkdown = void 0
          }), o(), this.stepDisposables.add(this.webview.onMessage(async l => {
            const u = l.message;
            if (u.startsWith("command:")) this.openerService.open(u, {
              allowCommands: !0
            });else if (u.startsWith("setTheme:")) {
              const h = u.slice(9),
                p = (await this.themeService.getColorThemes()).find(g => g.settingsId === h);
              p && this.themeService.setColorTheme(p.id, 2);
            } else console.error("Unexpected message", u);
          }));
        } else if (n.media.type === "video") {
          this.stepsContent.classList.add("video"), this.stepsContent.classList.remove("markdown"), this.stepsContent.classList.remove("image");
          const i = n.media,
            r = this.themeService.getColorTheme().type,
            s = i.path[r],
            o = i.poster ? i.poster[r] : void 0,
            a = i.altText ? i.altText : k(11631, null, n.title),
            c = await this.detailsRenderer.renderVideo(s, o, a);
          this.webview.setHtml(c);
          let l = !1;
          this.stepDisposables.add(en(() => {
            l = !0;
          })), this.stepDisposables.add(this.themeService.onDidColorThemeChange(async () => {
            const u = this.themeService.getColorTheme().type,
              h = i.path[u],
              p = i.poster ? i.poster[u] : void 0,
              g = await this.detailsRenderer.renderVideo(h, p, a);
            l || this.webview.setHtml(g);
          }));
        }
      }
    }
    async selectStepLoose(e) {
      if (e.startsWith(`${this.editorInput.selectedCategory}#`)) this.selectStep(e);else {
        const t = this.editorInput.selectedCategory + "#" + e;
        this.selectStep(t);
      }
    }
    provideScreenReaderUpdate() {
      if (this.configurationService.getValue("accessibility.verbosity.walkthrough")) {
        const e = this.keybindingService.lookupKeybinding(Nxr.id)?.getAriaLabel();
        return e ? k(11632, null, e) : k(11633, null);
      }
      return "";
    }
    async selectStep(e, t = !0) {
      if (e) {
        let n = this.container.querySelector(`[data-step-id="${e}"]`);
        if (!n) {
          if (n = this.container.querySelector("[data-step-id]"), !n) return;
          e = al(n.getAttribute("data-step-id"));
        }
        n.parentElement?.querySelectorAll(".expanded").forEach(s => {
          if (s.getAttribute("data-step-id") !== e) {
            s.classList.remove("expanded"), s.setAttribute("aria-expanded", "false");
            const o = s.querySelector(".codicon");
            o && o.removeAttribute("tabindex");
          }
        }), setTimeout(() => n.focus(), t && this.shouldAnimate() ? NMk : 0), this.editorInput.selectedStep = e, n.classList.add("expanded"), n.setAttribute("aria-expanded", "true"), this.buildMediaComponent(e, !0);
        const i = n.querySelector(".codicon");
        i && i.setAttribute("tabindex", "0"), this.gettingStartedService.progressByEvent("stepSelected:" + e);
        const r = this.currentWalkthrough?.steps?.find(s => s.id === e);
        r && n.setAttribute("aria-label", `${this.provideScreenReaderUpdate()} ${r.title}`);
      } else this.editorInput.selectedStep = void 0;
      this.detailsPageScrollbar?.scanDomNode(), this.detailsScrollbar.value?.scanDomNode();
    }
    updateMediaSourceForColorMode(e, t) {
      const n = this.themeService.getColorTheme().type,
        i = t[n].toString(!0).replace(/ /g, "%20");
      e.srcset = i.toLowerCase().endsWith(".svg") ? i : i + " 1.5x";
    }
    createEditor(e) {
      this.detailsPageScrollbar && this.detailsPageScrollbar.dispose(), this.categoriesPageScrollbar && this.categoriesPageScrollbar.dispose(), this.categoriesSlide = ze(".gettingStartedSlideCategories.gettingStartedSlide");
      const t = ze("button.prev-button.button-link", {
        "x-dispatch": "scrollPrev"
      }, ze("span.scroll-button.codicon.codicon-chevron-left"), ze("span.moreText", {}, k(11634, null)));
      this.stepsSlide = ze(".gettingStartedSlideDetails.gettingStartedSlide", {}, t), this.stepsContent = ze(".gettingStartedDetailsContent", {}), this.detailsPageScrollbar = this._register(new JO(this.stepsContent, {
        className: "full-height-scrollable",
        vertical: u1.Hidden
      })), this.categoriesPageScrollbar = this._register(new JO(this.categoriesSlide, {
        className: "full-height-scrollable categoriesScrollbar",
        vertical: u1.Hidden
      })), this.stepsSlide.appendChild(this.detailsPageScrollbar.getDomNode());
      const n = ze(".gettingStarted", {}, this.categoriesPageScrollbar.getDomNode(), this.stepsSlide);
      this.container.appendChild(n), this.categoriesPageScrollbar.scanDomNode(), this.detailsPageScrollbar.scanDomNode(), e.appendChild(this.container);
    }
    async buildCategoriesSlide() {
      this.categoriesSlideDisposables.clear();
      const e = new z3({
        icon: Oe.check,
        actionClassName: "getting-started-checkbox",
        isChecked: this.configurationService.getValue(DPa) === "welcomePage",
        title: k(11635, null),
        ...C$
      });
      e.domNode.id = "showOnStartup";
      const t = ze("label.caption", {
          for: "showOnStartup"
        }, k(11636, null)),
        n = () => {
          e.checked ? this.configurationService.updateValue(DPa, "welcomePage") : this.configurationService.updateValue(DPa, "none");
        };
      this.categoriesSlideDisposables.add(e), this.categoriesSlideDisposables.add(e.onChange(() => {
        n();
      })), this.categoriesSlideDisposables.add(Yt(t, "click", () => {
        e.checked = !e.checked, n();
      }));
      const i = ze(".header", {}, ze("h1.product-name.caption", {}, this.productService.nameLong), ze("p.subtitle.description", {}, k(11637, null))),
        r = ze(".categories-column.categories-column-left", {}),
        s = ze(".categories-column.categories-column-right", {}),
        o = this.buildStartList(),
        a = this.buildRecentlyOpenedList(),
        c = this.buildGettingStartedWalkthroughsList(),
        l = ze(".footer", {}, ze("p.showOnStartup", {}, e.domNode, t)),
        u = () => {
          c.itemCount ? (this.container.classList.remove("noWalkthroughs"), Cp(s, c.getDomElement())) : (this.container.classList.add("noWalkthroughs"), Cp(s)), setTimeout(() => this.categoriesPageScrollbar?.scanDomNode(), 50), h();
        },
        h = () => {
          this.container.classList.contains("noWalkthroughs") ? (a.setLimit(10), Cp(r, o.getDomElement()), Cp(s, a.getDomElement())) : (a.setLimit(5), Cp(r, o.getDomElement(), a.getDomElement()));
        };
      if (c.onDidChange(u), u(), Cp(this.categoriesSlide, ze(".gettingStartedCategoriesContainer", {}, i, r, s, l)), this.categoriesPageScrollbar?.scanDomNode(), this.updateCategoryProgress(), this.registerDispatchListeners(), this.editorInput.selectedCategory) {
        if (this.currentWalkthrough = this.gettingStartedCategories.find(g => g.id === this.editorInput.selectedCategory), this.currentWalkthrough) {
          this.buildCategorySlide(this.editorInput.selectedCategory, this.editorInput.selectedStep), this.setSlide("details");
          return;
        } else if (this.gettingStartedCategories = this.gettingStartedService.getWalkthroughs(), this.currentWalkthrough = this.gettingStartedCategories.find(g => g.id === this.editorInput.selectedCategory), this.currentWalkthrough) {
          this.buildCategorySlide(this.editorInput.selectedCategory, this.editorInput.selectedStep), this.setSlide("details");
          return;
        }
      }
      const p = this.gettingStartedCategories.some(g => g.steps.find(f => f.done));
      if (this.editorInput.showTelemetryNotice && this.productService.openToWelcomeMainPage) {
        const g = ze("p.telemetry-notice");
        this.buildTelemetryFooter(g), l.appendChild(g);
      } else if (!this.productService.openToWelcomeMainPage && !p && !this.hasScrolledToFirstCategory && this.showFeaturedWalkthrough) {
        const g = this.storageService.get(XSn, -1) || new Date().toUTCString();
        if (((+new Date() - +new Date(g)) / 1e3 / 60 / 60 / 24 < 1 ? "openToFirstCategory" : "index") === "openToFirstCategory") {
          const b = this.gettingStartedCategories.filter(y => !y.when || this.contextService.contextMatchesRules(y.when))[0];
          if (b) {
            this.hasScrolledToFirstCategory = !0, this.currentWalkthrough = b, this.editorInput.selectedCategory = this.currentWalkthrough?.id, this.editorInput.walkthroughPageTitle = this.currentWalkthrough.walkthroughPageTitle, this.buildCategorySlide(this.editorInput.selectedCategory, void 0), this.setSlide("details", !0);
            return;
          }
        }
      }
      this.setSlide("categories");
    }
    buildRecentlyOpenedList() {
      const e = n => {
          let i, r;
          WTe(n) ? (r = {
            folderUri: n.folderUri
          }, i = n.label || this.labelService.getWorkspaceLabel(n.folderUri, {
            verbose: 2
          })) : (i = n.label || this.labelService.getWorkspaceLabel(n.workspace, {
            verbose: 2
          }), r = {
            workspaceUri: n.workspace.configPath
          });
          const {
              name: s,
              parentPath: o
            } = UXs(i),
            a = ze("li"),
            c = ze("button.button-link");
          c.innerText = s, c.title = i, c.setAttribute("aria-label", k(11638, null, s, o)), c.addEventListener("click", u => {
            this.hostService.openWindow([r], {
              forceNewWindow: u.ctrlKey || u.metaKey,
              remoteAuthority: n.remoteAuthority || null
            }), u.preventDefault(), u.stopPropagation();
          }), a.appendChild(c);
          const l = ze("span");
          return l.classList.add("path"), l.classList.add("detail"), l.innerText = o, l.title = i, a.appendChild(l), a;
        },
        t = this.recentlyOpenedList.value = new MPa({
          title: k(11639, null),
          klass: "recently-opened",
          limit: 5,
          empty: ze(".empty-recent", {}, k(11640, null), ze("button.button-link", {
            "x-dispatch": "openFolder"
          }, k(11641, null)), k(11642, null)),
          more: ze(".more", {}, ze("button.button-link", {
            "x-dispatch": "showMoreRecents",
            title: k(11643, null, this.getKeybindingLabel(qxt.ID))
          }, k(11644, null))),
          renderElement: e,
          contextService: this.contextService
        });
      return t.onDidChange(() => this.registerDispatchListeners()), this.recentlyOpened.then(({
        workspaces: n
      }) => {
        const i = n.filter(s => !this.workspaceContextService.isCurrentWorkspace(N0t(s) ? s.workspace : s.folderUri)).map(s => ({
            ...s,
            id: N0t(s) ? s.workspace.id : s.folderUri.toString()
          })),
          r = () => {
            t.setEntries(i);
          };
        r(), t.register(this.labelService.onDidChangeFormatters(() => r()));
      }).catch(Vr), t;
    }
    buildStartList() {
      const e = n => ze("li", {}, ze("button.button-link", {
          "x-dispatch": "selectStartEntry:" + n.id,
          title: n.description + " " + this.getKeybindingLabel(n.command)
        }, this.iconWidgetFor(n), ze("span", {}, n.title))),
        t = this.startList.value = new MPa({
          title: k(11645, null),
          klass: "start-container",
          limit: 10,
          renderElement: e,
          rankElement: n => -n.order,
          contextService: this.contextService
        });
      return t.setEntries(OMk), t.onDidChange(() => this.registerDispatchListeners()), t;
    }
    buildGettingStartedWalkthroughsList() {
      const e = i => {
          const r = (i.newItems || i.newEntry) && !i.isFeatured,
            s = ze(".new-badge", {});
          i.newEntry ? Cp(s, ze(".new-category", {}, k(11646, null))) : i.newItems && Cp(s, ze(".new-items", {}, k(11647, null)));
          const o = ze(".featured-badge", {}),
            a = ze(".description-content", {});
          i.isFeatured && this.showFeaturedWalkthrough && (Cp(o, ze(".featured", {}, ze("span.featured-icon.codicon.codicon-star-full"))), Cp(a, ...bS(i.description)));
          const c = ze("h3.category-title.max-lines-3", {
            "x-category-title-for": i.id
          });
          return Cp(c, ...bS(i.title)), ze("button.getting-started-category" + (i.isFeatured && this.showFeaturedWalkthrough ? ".featured" : ""), {
            "x-dispatch": "selectCategory:" + i.id,
            title: i.description
          }, o, ze(".main-content", {}, this.iconWidgetFor(i), c, r ? s : ze(".no-badge"), ze("a.codicon.codicon-close.hide-category-button", {
            tabindex: 0,
            "x-dispatch": "hideCategory:" + i.id,
            title: k(11648, null),
            role: "button",
            "aria-label": k(11649, null)
          })), a, ze(".category-progress", {
            "x-data-category-id": i.id
          }, ze(".progress-bar-outer", {
            role: "progressbar"
          }, ze(".progress-bar-inner"))));
        },
        t = i => {
          let r = i.order;
          return i.isFeatured && (r += 7), i.newEntry && (r += 3), i.newItems && (r += 2), i.recencyBonus && (r += 4 * i.recencyBonus), this.getHiddenCategories().has(i.id) && (r = null), r;
        },
        n = this.gettingStartedList.value = new MPa({
          title: k(11650, null),
          klass: "getting-started",
          limit: 5,
          footer: ze("span.button-link.see-all-walkthroughs", {
            "x-dispatch": "seeAllWalkthroughs",
            tabindex: 0
          }, k(11651, null)),
          renderElement: e,
          rankElement: t,
          contextService: this.contextService
        });
      return n.onDidChange(() => {
        const r = this.getHiddenCategories().size || n.itemCount < this.gettingStartedCategories.filter(s => this.contextService.contextMatchesRules(s.when)).length;
        this.container.classList.toggle("someWalkthroughsHidden", !!r), this.registerDispatchListeners(), D5m.bindTo(this.contextService).set(n.itemCount === 0), this.updateCategoryProgress();
      }), n.setEntries(this.gettingStartedCategories), D5m.bindTo(this.contextService).set(n.itemCount === 0), n;
    }
    layout(e) {
      this.detailsScrollbar.value?.scanDomNode(), this.categoriesPageScrollbar?.scanDomNode(), this.detailsPageScrollbar?.scanDomNode(), this.startList.value?.layout(e), this.gettingStartedList.value?.layout(e), this.recentlyOpenedList.value?.layout(e), this.editorInput?.selectedStep && this.currentMediaType && (this.mediaDisposables.clear(), this.stepDisposables.clear(), this.buildMediaComponent(this.editorInput.selectedStep)), this.layoutMarkdown?.(), this.container.classList.toggle("height-constrained", e.height <= 600), this.container.classList.toggle("width-constrained", e.width <= 400), this.container.classList.toggle("width-semi-constrained", e.width <= 950), this.categoriesPageScrollbar?.scanDomNode(), this.detailsPageScrollbar?.scanDomNode(), this.detailsScrollbar.value?.scanDomNode();
    }
    updateCategoryProgress() {
      this.window.document.querySelectorAll(".category-progress").forEach(e => {
        const t = e.getAttribute("x-data-category-id"),
          n = this.gettingStartedCategories.find(o => o.id === t);
        if (!n) throw Error("Could not find category with ID " + t);
        const i = this.getWalkthroughCompletionStats(n),
          r = al(e.querySelector(".progress-bar-inner"));
        r.setAttribute("aria-valuemin", "0"), r.setAttribute("aria-valuenow", "" + i.stepsComplete), r.setAttribute("aria-valuemax", "" + i.stepsTotal);
        const s = i.stepsComplete / i.stepsTotal * 100;
        r.style.width = `${s}%`, e.parentElement.classList.toggle("no-progress", i.stepsComplete === 0), i.stepsTotal === i.stepsComplete ? r.title = k(11652, null, i.stepsComplete) : r.title = k(11653, null, i.stepsComplete, i.stepsTotal);
      });
    }
    async scrollToCategory(e, t) {
      this.gettingStartedCategories.some(i => i.id === e) || (this.gettingStartedCategories = this.gettingStartedService.getWalkthroughs());
      const n = this.gettingStartedCategories.find(i => i.id === e);
      if (!n) throw Error("Could not find category with ID: " + e);
      this.inProgressScroll = this.inProgressScroll.then(async () => {
        Cp(this.stepsContent), this.editorInput.selectedCategory = e, this.editorInput.selectedStep = t, this.editorInput.walkthroughPageTitle = n.walkthroughPageTitle, this.currentWalkthrough = n, this.buildCategorySlide(e, t), this.setSlide("details");
      });
    }
    iconWidgetFor(e) {
      const t = e.icon.type === "icon" ? ze(Ft.asCSSSelector(e.icon.icon)) : ze("img.category-icon", {
        src: e.icon.path
      });
      return t.classList.add("icon-widget"), t;
    }
    focusSideEditorGroup() {
      const e = this.groupsService.getPart(this.group).contentDimension;
      if (!e || e.width <= 700) return;
      if (this.groupsService.count === 1) {
        const n = this.groupsService.addGroup(this.groupsService.groups[0], 3);
        this.groupsService.activateGroup(n);
        const i = Math.floor(e.width / 2),
          r = this.groupsService.getGroups(1).find(s => s.activeEditor instanceof FB);
        this.groupsService.setSize(al(r), {
          width: i,
          height: e.height
        });
      }
      const t = this.groupsService.getGroups(1).find(n => !(n.activeEditor instanceof FB));
      t && (this.groupsService.activateGroup(t), t.focus());
    }
    runStepCommand(e) {
      const t = e.startsWith("command:"),
        n = e.startsWith("command:toSide:"),
        i = e.replace(/command:(toSide:)?/, "command:");
      if (n && this.focusSideEditorGroup(), t) {
        const r = Ae.parse(i);
        let s = [];
        try {
          s = CY(decodeURIComponent(r.query));
        } catch {
          try {
            s = CY(r.query);
          } catch {}
        }
        if (Array.isArray(s) || (s = [s]), (r.path === zxt.ID.toString() || r.path === ZJt.ID.toString()) && this.workspaceContextService.getWorkspace().folders.length === 0) {
          const o = this.currentWalkthrough?.steps.findIndex(a => a.id === this.editorInput.selectedStep);
          if (o !== void 0 && o > -1 && this.currentWalkthrough?.steps.slice(o + 1).some(a => !a.done)) {
            const a = {
              folder: p$.id,
              category: this.editorInput.selectedCategory,
              step: this.editorInput.selectedStep
            };
            this.storageService.store(RPa, JSON.stringify(a), 0, 1);
          }
        }
        this.commandService.executeCommand(r.path, ...s).then(o => {
          const a = o?.openFolder;
          if (a) {
            if (!Ae.isUri(a)) {
              console.warn("Warn: Running walkthrough command", e, "yielded non-URI `openFolder` result", a, ". It will be disregarded.");
              return;
            }
            const c = {
              folder: a.toString(),
              category: this.editorInput.selectedCategory,
              step: this.editorInput.selectedStep
            };
            this.storageService.store(RPa, JSON.stringify(c), 0, 1), this.hostService.openWindow([{
              folderUri: a
            }]);
          }
        });
      } else this.openerService.open(i, {
        allowCommands: !0
      });
      !t && (e.startsWith("https://") || e.startsWith("http://")) && this.gettingStartedService.progressByEvent("onLink:" + e);
    }
    buildMarkdownDescription(e, t) {
      for (; e.firstChild;) e.firstChild.remove();
      for (const n of t) if (n.nodes.length === 1 && typeof n.nodes[0] != "string") {
        const i = n.nodes[0],
          r = Ze(e, ze(".button-container")),
          s = new Kx(r, {
            title: i.title,
            supportIcons: !0,
            ...RI
          }),
          o = i.href.startsWith("command:"),
          a = i.href.replace(/command:(toSide:)?/, "command:");
        if (s.label = i.label, s.onDidClick(c => {
          c.stopPropagation(), c.preventDefault(), this.runStepCommand(i.href);
        }, null, this.detailsPageDisposables), o) {
          const c = this.getKeyBinding(a);
          if (c) {
            const l = ze("span.shortcut-message", {}, k(11654, null));
            e.appendChild(l);
            const u = new Cve(l, dp, {
              ...CXe
            });
            u.set(c), this.detailsPageDisposables.add(u);
          }
        }
        this.detailsPageDisposables.add(s);
      } else {
        const i = Ze(e, ze("p"));
        for (const r of n.nodes) if (typeof r == "string") {
          const s = bS(r);
          for (const o of s) typeof o == "string" ? i.appendChild(D0i(o, {
            inline: !0,
            renderCodeSegments: !0
          })) : i.appendChild(o);
        } else {
          const s = FP(r.href, ft.http) || FP(r.href, ft.https) ? {
              ...r,
              title: r.href
            } : r,
            o = this.instantiationService.createInstance(Bae, i, s, {
              opener: a => this.runStepCommand(a)
            });
          this.detailsPageDisposables.add(o);
        }
      }
      return e;
    }
    clearInput() {
      this.stepDisposables.clear(), super.clearInput();
    }
    buildCategorySlide(e, t) {
      this.extensionService.whenInstalledExtensionsRegistered().then(() => {
        this.extensionService.activateByEvent(`onWalkthrough:${e.replace(/[^#]+#/, "")}`);
      }), this.detailsPageDisposables.clear(), this.mediaDisposables.clear();
      const n = this.gettingStartedCategories.find(f => f.id === e);
      if (!n) throw Error("could not find category with ID " + e);
      const i = ze(".category-description.description.max-lines-3", {
        "x-category-description-for": n.id
      });
      this.buildMarkdownDescription(i, TAr(n.description));
      const r = ze(".getting-started-category", {}, ze(".category-description-container", {}, ze("h2.category-title.max-lines-3", {
          "x-category-title-for": n.id
        }, ...bS(n.title)), i)),
        s = ze(".step-list-container");
      this.detailsPageDisposables.add(Yt(s, "keydown", f => {
        const v = new Cu(f),
          b = () => n.steps.findIndex(y => y.id === this.editorInput.selectedStep);
        if (v.keyCode === ve.UpArrow) {
          const y = n.steps.filter((w, E) => E < b() && this.contextService.contextMatchesRules(w.when));
          y.length && this.selectStep(y[y.length - 1].id, !1);
        }
        if (v.keyCode === ve.DownArrow) {
          const y = n.steps.find((w, E) => E > b() && this.contextService.contextMatchesRules(w.when));
          y && this.selectStep(y.id, !1);
        }
      }));
      let o;
      const a = new Set(n.steps.flatMap(f => f.when.keys())),
        c = () => {
          n.steps.sort((v, b) => v.order - b.order);
          const f = n.steps.filter(v => this.contextService.contextMatchesRules(v.when));
          nh(o, f, (v, b) => v.id === b.id) || (o = f, Cp(s, ...o.map(v => {
            const b = ze(".codicon" + (v.done ? ".complete" + Ft.asCSSSelector(xPa) : Ft.asCSSSelector(IPa)), {
                "data-done-step-id": v.id,
                "x-dispatch": "toggleStepCompletion:" + v.id,
                role: "checkbox",
                "aria-checked": v.done ? "true" : "false",
                "aria-label": v.done ? k(11655, null, v.title) : k(11656, null, v.title)
              }),
              y = ze(".step-description-container", {
                "x-step-description-for": v.id
              });
            this.buildMarkdownDescription(y, v.description);
            const w = ze("h3.step-title.max-lines-3", {
              "x-step-title-for": v.id
            });
            Cp(w, ...bS(v.title));
            const E = ze(".step-container", {}, w, y);
            return v.media.type === "image" ? E.appendChild(ze(".image-description", {
              "aria-label": k(11657, null, v.media.altText)
            })) : v.media.type === "video" && E.appendChild(ze(".video-description", {
              "aria-label": k(11658, null, v.media.altText)
            })), ze("button.getting-started-step", {
              "x-dispatch": "selectTask:" + v.id,
              "data-step-id": v.id,
              "aria-expanded": "false",
              "aria-checked": v.done ? "true" : "false",
              role: "button"
            }, b, E);
          })));
        };
      c(), this.detailsPageDisposables.add(this.contextService.onDidChangeContext(f => {
        f.affectsSome(a) && this.currentWalkthrough && (c(), this.registerDispatchListeners(), this.selectStep(this.editorInput.selectedStep, !1));
      }));
      const l = this.gettingStartedCategories.find(f => f.id === n.next),
        u = ze(".getting-started-detail-container", {
          role: "list"
        }, s, ze(".done-next-container", {}, ze("button.button-link.all-done", {
          "x-dispatch": "allDone"
        }, ze("span.codicon.codicon-check-all"), k(11659, null)), ...(l ? [ze("button.button-link.next", {
          "x-dispatch": "nextSection"
        }, k(11660, null), ze("span.codicon.codicon-arrow-right"))] : [])));
      this.detailsScrollbar.value = new JO(u, {
        className: "steps-container"
      });
      const h = this.detailsScrollbar.value.getDomNode(),
        p = ze(".getting-started-footer");
      this.editorInput.showTelemetryNotice && S9n(this.configurationService) !== 0 && this.productService.enableTelemetry && this.buildTelemetryFooter(p), Cp(this.stepsContent, r, h, this.stepMediaComponent, p);
      const g = n.steps.find(f => this.contextService.contextMatchesRules(f.when) && !f.done) ?? n.steps[0];
      this.selectStep(t ?? g.id, !t), this.detailsScrollbar.value?.scanDomNode(), this.detailsPageScrollbar?.scanDomNode(), this.registerDispatchListeners();
    }
    buildTelemetryFooter(e) {
      const t = this.instantiationService.createInstance(b2, {}),
        i = `[${k(11661, null)}](https://cursor.com/privacy)`,
        s = `[${k(11662, null)}](command:settings.filterByTelemetry)`,
        o = k(11663, null, this.productService.nameShort, i, s);
      e.append(t.render({
        value: o,
        isTrusted: !0
      }).element);
    }
    getKeybindingLabel(e) {
      e = e.replace(/^command:/, "");
      const t = this.keybindingService.lookupKeybinding(e)?.getLabel();
      return t ? `(${t})` : "";
    }
    getKeyBinding(e) {
      return e = e.replace(/^command:/, ""), this.keybindingService.lookupKeybinding(e);
    }
    async scrollPrev() {
      this.inProgressScroll = this.inProgressScroll.then(async () => {
        this.prevWalkthrough && this.prevWalkthrough !== this.currentWalkthrough ? (this.currentWalkthrough = this.prevWalkthrough, this.prevWalkthrough = void 0, this.makeCategoryVisibleWhenAvailable(this.currentWalkthrough.id)) : (this.currentWalkthrough = void 0, this.editorInput.selectedCategory = void 0, this.editorInput.selectedStep = void 0, this.editorInput.showTelemetryNotice = !1, this.editorInput.walkthroughPageTitle = void 0, this.gettingStartedCategories.length !== this.gettingStartedList.value?.itemCount && this.buildCategoriesSlide(), this.selectStep(void 0), this.setSlide("categories"), this.container.focus());
      });
    }
    runSkip() {
      this.commandService.executeCommand("workbench.action.closeActiveEditor");
    }
    escape() {
      this.editorInput.selectedCategory ? this.scrollPrev() : this.runSkip();
    }
    setSlide(e, t = !1) {
      const n = al(this.container.querySelector(".gettingStarted"));
      if (e === "categories") n.classList.remove("showDetails"), n.classList.add("showCategories"), this.container.querySelector(".prev-button.button-link").style.display = "none", this.container.querySelector(".gettingStartedSlideDetails").querySelectorAll("button").forEach(i => i.disabled = !0), this.container.querySelector(".gettingStartedSlideCategories").querySelectorAll("button").forEach(i => i.disabled = !1), this.container.querySelector(".gettingStartedSlideCategories").querySelectorAll("input").forEach(i => i.disabled = !1);else {
        n.classList.add("showDetails"), n.classList.remove("showCategories");
        const i = this.container.querySelector(".prev-button.button-link");
        i.style.display = this.editorInput.showWelcome || this.prevWalkthrough ? "block" : "none";
        const r = i.querySelector(".moreText");
        r.textContent = k(t ? 11664 : 11665, null), this.container.querySelector(".gettingStartedSlideDetails").querySelectorAll("button").forEach(s => s.disabled = !1), this.container.querySelector(".gettingStartedSlideCategories").querySelectorAll("button").forEach(s => s.disabled = !0), this.container.querySelector(".gettingStartedSlideCategories").querySelectorAll("input").forEach(s => s.disabled = !0);
      }
    }
    focus() {
      super.focus();
      const e = this.container.ownerDocument.activeElement;
      let t = this.container.parentElement;
      for (; t && t !== e;) t = t.parentElement;
      t && this.container.focus();
    }
  };