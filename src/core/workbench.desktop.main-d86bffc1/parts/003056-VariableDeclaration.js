var WRa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.extensionManagementServerService = e, this.contextKeyService = i, this.viewsService = r, this.extensionsWorkbenchService = s, this.extensionEnablementService = o, this.instantiationService = a, this.dialogService = c, this.commandService = l, this.productService = u;
    const h = jN.bindTo(i);
    t.isEnabled() && h.set(!0);
    const p = Oj.bindTo(i);
    this.extensionManagementServerService.localExtensionManagementServer && p.set(!0);
    const g = lK.bindTo(i);
    this.extensionManagementServerService.remoteExtensionManagementServer && g.set(!0);
    const f = Vme.bindTo(i);
    this.extensionManagementServerService.webExtensionManagementServer && f.set(!0), n.getExtensionGalleryManifest().then(v => {
      this.registerGalleryCapabilitiesContexts(v), this._register(n.onDidChangeExtensionGalleryManifest(b => this.registerGalleryCapabilitiesContexts(b)));
    }), this.registerGlobalActions(), this.registerContextMenuActions(), this.registerQuickAccessProvider();
  }
  async registerGalleryCapabilitiesContexts(e) {
    EFm.bindTo(this.contextKeyService).set(`_${e?.capabilities.extensionQuery.sorting?.map(t => t.name)?.join("_")}_UpdateDate_`), $Ra.bindTo(this.contextKeyService).set(`_${e?.capabilities.extensionQuery.filtering?.map(t => t.name)?.join("_")}_`), IFm.bindTo(this.contextKeyService).set(!!e?.capabilities?.signing?.allRepositorySigned), xFm.bindTo(this.contextKeyService).set(!!(e && bIe(e, "ExtensionDetailsViewUriTemplate")));
  }
  registerQuickAccessProvider() {
    (this.extensionManagementServerService.localExtensionManagementServer || this.extensionManagementServerService.remoteExtensionManagementServer || this.extensionManagementServerService.webExtensionManagementServer) && yn.as(aH.Quickaccess).registerQuickAccessProvider({
      ctor: hsn,
      prefix: hsn.PREFIX,
      placeholder: k(6297, null),
      helpEntries: [{
        description: k(6298, null)
      }]
    });
  }
  registerGlobalActions() {
    this._register(Fn.appendMenuItem(Le.MenubarPreferencesMenu, {
      command: {
        id: xB,
        title: k(6299, null)
      },
      group: "2_configuration",
      order: 3
    })), this._register(Fn.appendMenuItem(Le.GlobalActivity, {
      command: {
        id: xB,
        title: k(6300, null)
      },
      group: "2_configuration",
      order: 3
    })), this.registerExtensionAction({
      id: "workbench.extensions.action.focusExtensionsView",
      title: De(6350, "Focus on Extensions View"),
      category: WM,
      f1: !0,
      run: async a => {
        await a.get(mh).openSearch("");
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.installExtensions",
      title: De(6351, "Install Extensions"),
      category: WM,
      menu: {
        id: Le.CommandPalette,
        when: he.and(jN, he.or(Oj, lK, Vme))
      },
      run: async a => {
        a.get(Oc).openViewContainer(xB, !0);
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showRecommendedKeymapExtensions",
      title: De(6352, "Keymaps"),
      category: xSo,
      menu: [{
        id: Le.CommandPalette,
        when: jN
      }, {
        id: Le.EditorTitle,
        when: he.and(DB, jN),
        group: "2_keyboard_discover_actions"
      }],
      menuTitles: {
        [Le.EditorTitle.id]: k(6301, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@recommended:keymaps ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showLanguageExtensions",
      title: De(6353, "Language Extensions"),
      category: xSo,
      menu: {
        id: Le.CommandPalette,
        when: jN
      },
      run: () => this.extensionsWorkbenchService.openSearch("@recommended:languages ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.checkForUpdates",
      title: De(6354, "Check for Extension Updates"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.and(jN, he.or(Oj, lK, Vme))
      }, {
        id: Le.ViewContainerTitle,
        when: he.and(he.equals("viewContainer", xB), jN),
        group: "1_updates",
        order: 1
      }],
      run: async () => (await this.extensionsWorkbenchService.checkForUpdates(), this.extensionsWorkbenchService.outdated.length ? this.extensionsWorkbenchService.openSearch("@outdated ") : this.dialogService.info(k(6302, null)))
    });
    const e = he.equals(`config.${kIe}`, !1);
    this.registerExtensionAction({
      id: "workbench.extensions.action.enableAutoUpdate",
      title: De(6355, "Enable Auto Update for All Extensions"),
      category: WM,
      precondition: e,
      menu: [{
        id: Le.ViewContainerTitle,
        order: 5,
        group: "1_updates",
        when: he.and(he.equals("viewContainer", xB), e)
      }, {
        id: Le.CommandPalette
      }],
      run: a => a.get(mh).updateAutoUpdateForAllExtensions(!0)
    });
    const t = he.notEquals(`config.${kIe}`, !1);
    this.registerExtensionAction({
      id: "workbench.extensions.action.disableAutoUpdate",
      title: De(6356, "Disable Auto Update for All Extensions"),
      precondition: t,
      category: WM,
      menu: [{
        id: Le.ViewContainerTitle,
        order: 5,
        group: "1_updates",
        when: he.and(he.equals("viewContainer", xB), t)
      }, {
        id: Le.CommandPalette
      }],
      run: a => a.get(mh).updateAutoUpdateForAllExtensions(!1)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.updateAllExtensions",
      title: De(6357, "Update All Extensions"),
      category: WM,
      precondition: B3p,
      menu: [{
        id: Le.CommandPalette,
        when: he.and(jN, he.or(Oj, lK, Vme))
      }, {
        id: Le.ViewContainerTitle,
        when: he.and(he.equals("viewContainer", xB), he.or(he.has(`config.${kIe}`).negate(), he.equals(`config.${kIe}`, "onlyEnabledExtensions"))),
        group: "1_updates",
        order: 2
      }, {
        id: Le.ViewTitle,
        when: he.equals("view", O3p),
        group: "navigation",
        order: 1
      }],
      icon: MEm,
      run: async () => {
        await this.extensionsWorkbenchService.updateAll();
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.enableAll",
      title: De(6358, "Enable All Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK, Vme)
      }, {
        id: Le.ViewContainerTitle,
        when: he.equals("viewContainer", xB),
        group: "2_enablement",
        order: 1
      }],
      run: async () => {
        const a = this.extensionsWorkbenchService.local.filter(c => !!c.local && this.extensionEnablementService.canChangeEnablement(c.local) && !this.extensionEnablementService.isEnabled(c.local));
        a.length && (await this.extensionsWorkbenchService.setEnablement(a, 11));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.enableAllWorkspace",
      title: De(6359, "Enable All Extensions for this Workspace"),
      category: WM,
      menu: {
        id: Le.CommandPalette,
        when: he.and(Ry.notEqualsTo("empty"), he.or(Oj, lK, Vme))
      },
      run: async () => {
        const a = this.extensionsWorkbenchService.local.filter(c => !!c.local && this.extensionEnablementService.canChangeEnablement(c.local) && !this.extensionEnablementService.isEnabled(c.local));
        a.length && (await this.extensionsWorkbenchService.setEnablement(a, 12));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.disableAll",
      title: De(6360, "Disable All Installed Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK, Vme)
      }, {
        id: Le.ViewContainerTitle,
        when: he.equals("viewContainer", xB),
        group: "2_enablement",
        order: 2
      }],
      run: async () => {
        const a = this.extensionsWorkbenchService.local.filter(c => !c.isBuiltin && !!c.local && this.extensionEnablementService.isEnabled(c.local) && this.extensionEnablementService.canChangeEnablement(c.local));
        a.length && (await this.extensionsWorkbenchService.setEnablement(a, 9));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.disableAllWorkspace",
      title: De(6361, "Disable All Installed Extensions for this Workspace"),
      category: WM,
      menu: {
        id: Le.CommandPalette,
        when: he.and(Ry.notEqualsTo("empty"), he.or(Oj, lK, Vme))
      },
      run: async () => {
        const a = this.extensionsWorkbenchService.local.filter(c => !c.isBuiltin && !!c.local && this.extensionEnablementService.isEnabled(c.local) && this.extensionEnablementService.canChangeEnablement(c.local));
        a.length && (await this.extensionsWorkbenchService.setEnablement(a, 10));
      }
    }), this.registerExtensionAction({
      id: F3p,
      title: De(6362, "Install from VSIX..."),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK)
      }, {
        id: Le.ViewContainerTitle,
        when: he.and(he.equals("viewContainer", xB), he.or(Oj, lK)),
        group: "3_install",
        order: 1
      }],
      run: async a => {
        const c = a.get(Uf),
          l = a.get(Wn),
          u = await c.showOpenDialog({
            title: k(6303, null),
            filters: [{
              name: "VSIX Extensions",
              extensions: ["vsix"]
            }],
            canSelectFiles: !0,
            canSelectMany: !0,
            openLabel: ALn(k(6304, null))
          });
        u && (await l.executeCommand(WZo, u));
      }
    }), this.registerExtensionAction({
      id: WZo,
      title: k(6305, null),
      menu: [{
        id: Le.ExplorerContext,
        group: "extensions",
        when: he.and(Ru.Extension.isEqualTo(".vsix"), he.or(Oj, lK))
      }],
      run: async (a, c) => {
        const l = a.get(mh),
          u = a.get(ec),
          h = a.get(pi),
          p = Array.isArray(c) ? c : [c],
          g = await Promise.allSettled(p.map(async y => await l.install(y, {
            installGivenVersion: !0
          })));
        let f,
          v = !1,
          b = !1;
        for (const y of g) {
          if (y.status === "rejected") {
            f = new Error(y.reason);
            break;
          }
          v = v || y.value.runtimeState?.action === "reloadWindow", b = b || y.value.runtimeState?.action === "restartExtensions";
        }
        if (f) throw f;
        v ? h.prompt(_i.Info, p.length > 1 ? k(6306, null) : k(6307, null), [{
          label: k(6308, null),
          run: () => u.reload()
        }]) : b ? h.prompt(_i.Info, p.length > 1 ? k(6309, null) : k(6310, null), [{
          label: k(6311, null),
          run: () => l.updateRunningExtensions()
        }]) : h.prompt(_i.Info, p.length > 1 ? k(6312, null) : k(6313, null), []);
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.installExtensionFromLocation",
      title: De(6363, "Install Extension from Location..."),
      category: Kn.Developer,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Vme, Oj)
      }],
      run: async a => {
        const c = a.get(aP);
        if (Fl) return new Promise((l, u) => {
          const h = a.get(Vs),
            p = new We(),
            g = p.add(h.createQuickPick());
          g.title = k(6314, null), g.customButton = !0, g.customLabel = k(6315, null), g.placeholder = k(6316, null), g.ignoreFocusOut = !0, p.add(It.any(g.onDidAccept, g.onDidCustom)(async () => {
            if (g.hide(), g.value) try {
              await c.installFromLocation(Ae.parse(g.value));
            } catch (f) {
              u(f);
              return;
            }
            l();
          })), p.add(g.onDidHide(() => p.dispose())), g.show();
        });
        {
          const u = await a.get(Uf).showOpenDialog({
            canSelectFolders: !0,
            canSelectFiles: !1,
            canSelectMany: !1,
            title: k(6317, null)
          });
          u?.[0] && (await c.installFromLocation(u[0]));
        }
      }
    });
    const n = new Le("extensionsFilterSubMenu");
    Fn.appendMenuItem(jZo, {
      submenu: n,
      title: k(6318, null),
      group: "navigation",
      order: 2,
      icon: REm
    });
    const i = "extensions.filter.featured",
      r = he.and(jN, he.regex($Ra.key, new RegExp("_Featured_")));
    this.registerExtensionAction({
      id: i,
      title: De(6364, "Show Featured Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: r
      }, {
        id: n,
        when: r,
        group: "1_predefined",
        order: 1
      }],
      menuTitles: {
        [n.id]: k(6319, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@featured ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showPopularExtensions",
      title: De(6365, "Show Popular Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: jN
      }, {
        id: n,
        when: jN,
        group: "1_predefined",
        order: 2
      }],
      menuTitles: {
        [n.id]: k(6320, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@popular ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showRecommendedExtensions",
      title: De(6366, "Show Recommended Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: jN
      }, {
        id: n,
        when: jN,
        group: "1_predefined",
        order: 2
      }],
      menuTitles: {
        [n.id]: k(6321, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@recommended ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.recentlyPublishedExtensions",
      title: De(6367, "Show Recently Published Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: jN
      }, {
        id: n,
        when: jN,
        group: "1_predefined",
        order: 2
      }],
      menuTitles: {
        [n.id]: k(6322, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@recentlyPublished ")
    });
    const s = new Le("extensionsCategoryFilterSubMenu");
    Fn.appendMenuItem(n, {
      submenu: s,
      title: k(6323, null),
      when: he.and(jN, he.regex($Ra.key, new RegExp("_Category_"))),
      group: "2_categories",
      order: 1
    }), WWt.forEach((a, c) => {
      this.registerExtensionAction({
        id: `extensions.actions.searchByCategory.${a}`,
        title: a,
        menu: [{
          id: s,
          when: jN,
          order: c
        }],
        run: () => this.extensionsWorkbenchService.openSearch(`@category:"${a.toLowerCase()}"`)
      });
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.listBuiltInExtensions",
      title: De(6368, "Show Built-in Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK, Vme)
      }, {
        id: n,
        group: "3_installed",
        order: 2
      }],
      menuTitles: {
        [n.id]: k(6324, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@builtin ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.extensionUpdates",
      title: De(6369, "Show Extension Updates"),
      category: WM,
      precondition: jN,
      f1: !0,
      menu: [{
        id: n,
        group: "3_installed",
        when: jN,
        order: 1
      }],
      menuTitles: {
        [n.id]: k(6325, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@updates")
    }), this.registerExtensionAction({
      id: sxt,
      title: De(6370, "Show Extensions Unsupported By Workspace"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK)
      }, {
        id: n,
        group: "3_installed",
        order: 5,
        when: he.or(Oj, lK)
      }],
      menuTitles: {
        [n.id]: k(6326, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@workspaceUnsupported")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showEnabledExtensions",
      title: De(6371, "Show Enabled Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK, Vme)
      }, {
        id: n,
        group: "3_installed",
        order: 3
      }],
      menuTitles: {
        [n.id]: k(6327, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@enabled ")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showDisabledExtensions",
      title: De(6372, "Show Disabled Extensions"),
      category: WM,
      menu: [{
        id: Le.CommandPalette,
        when: he.or(Oj, lK, Vme)
      }, {
        id: n,
        group: "3_installed",
        order: 4
      }],
      menuTitles: {
        [n.id]: k(6328, null)
      },
      run: () => this.extensionsWorkbenchService.openSearch("@disabled ")
    });
    const o = new Le("extensionsSortSubMenu");
    Fn.appendMenuItem(n, {
      submenu: o,
      title: k(6329, null),
      when: he.and(he.or(jN, Zct)),
      group: "4_sort",
      order: 1
    }), [{
      id: "installs",
      title: k(6330, null),
      precondition: dsn.negate(),
      sortCapability: "InstallCount"
    }, {
      id: "rating",
      title: k(6331, null),
      precondition: dsn.negate(),
      sortCapability: "WeightedRating"
    }, {
      id: "name",
      title: k(6332, null),
      precondition: dsn.negate(),
      sortCapability: "Title"
    }, {
      id: "publishedDate",
      title: k(6333, null),
      precondition: dsn.negate(),
      sortCapability: "PublishedDate"
    }, {
      id: "updateDate",
      title: k(6334, null),
      precondition: he.and(cFm.negate(), dFm.negate(), dsn.negate()),
      sortCapability: "UpdateDate"
    }].map(({
      id: a,
      title: c,
      precondition: l,
      sortCapability: u
    }, h) => {
      const p = he.regex(EFm.key, new RegExp(`_${u}_`));
      this.registerExtensionAction({
        id: `extensions.sort.${a}`,
        title: c,
        precondition: he.and(l, he.regex(pFm.key, /^@feature:/).negate(), p),
        menu: [{
          id: o,
          when: he.and(he.or(jN, Zct), p),
          order: h
        }],
        toggled: aFm.isEqualTo(a),
        run: async () => {
          const g = (await this.viewsService.openViewContainer(xB, !0))?.getViewPaneContainer(),
            f = Xct.parse(g?.searchValue ?? "");
          g?.search(new Xct(f.value, a).toString()), g?.focus();
        }
      });
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.clearExtensionsSearchResults",
      title: De(6373, "Clear Extensions Search Results"),
      category: WM,
      icon: Dek,
      f1: !0,
      precondition: lFm,
      menu: {
        id: jZo,
        group: "navigation",
        order: 1
      },
      run: async a => {
        const c = a.get(Oc).getActiveViewPaneContainerWithId(xB);
        if (c) {
          const l = c;
          l.search(""), l.focus();
        }
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.refreshExtension",
      title: De(6374, "Refresh"),
      category: WM,
      icon: Pek,
      f1: !0,
      menu: {
        id: Le.ViewContainerTitle,
        when: he.equals("viewContainer", xB),
        group: "navigation",
        order: 2
      },
      run: async a => {
        const c = a.get(Oc).getActiveViewPaneContainerWithId(xB);
        c && (await c.refresh());
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.installWorkspaceRecommendedExtensions",
      title: k(6335, null),
      icon: MEm,
      menu: {
        id: Le.ViewTitle,
        when: he.equals("view", Wvr),
        group: "navigation",
        order: 1
      },
      run: async a => a.get(Oc).getActiveViewWithId(Wvr).installWorkspaceRecommendations()
    }), this.registerExtensionAction({
      id: zGe.ID,
      title: zGe.LABEL,
      icon: Nek,
      menu: [{
        id: Le.CommandPalette,
        when: Ry.notEqualsTo("empty")
      }, {
        id: Le.ViewTitle,
        when: he.equals("view", Wvr),
        group: "navigation",
        order: 2
      }],
      run: () => yce(this.instantiationService.createInstance(zGe, zGe.ID, zGe.LABEL))
    }), this.registerExtensionAction({
      id: pxe.ID,
      title: {
        value: pxe.LABEL,
        original: "Install Specific Version of Extension..."
      },
      category: WM,
      menu: {
        id: Le.CommandPalette,
        when: he.and(jN, he.or(Oj, lK, Vme))
      },
      run: () => yce(this.instantiationService.createInstance(pxe, pxe.ID, pxe.LABEL))
    });
  }
  registerContextMenuActions() {
    this.registerExtensionAction({
      id: iK.ID,
      title: iK.TITLE,
      menu: {
        id: Le.ExtensionContext,
        group: Gvr,
        order: 0,
        when: he.and(he.not("inExtensionEditor"), he.equals("extensionStatus", "installed"), he.has("extensionHasColorThemes"))
      },
      run: async (e, t) => {
        const n = e.get(mh),
          i = e.get(wt),
          r = n.local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = i.createInstance(iK);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: rK.ID,
      title: rK.TITLE,
      menu: {
        id: Le.ExtensionContext,
        group: Gvr,
        order: 0,
        when: he.and(he.not("inExtensionEditor"), he.equals("extensionStatus", "installed"), he.has("extensionHasFileIconThemes"))
      },
      run: async (e, t) => {
        const n = e.get(mh),
          i = e.get(wt),
          r = n.local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = i.createInstance(rK);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: sK.ID,
      title: sK.TITLE,
      menu: {
        id: Le.ExtensionContext,
        group: Gvr,
        order: 0,
        when: he.and(he.not("inExtensionEditor"), he.equals("extensionStatus", "installed"), he.has("extensionHasProductIconThemes"))
      },
      run: async (e, t) => {
        const n = e.get(mh),
          i = e.get(wt),
          r = n.local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = i.createInstance(sK);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showPreReleaseVersion",
      title: De(6375, "Show Pre-Release Version"),
      menu: {
        id: Le.ExtensionContext,
        group: sJt,
        order: 0,
        when: he.and(he.has("inExtensionEditor"), he.has("galleryExtensionHasPreReleaseVersion"), he.has("isPreReleaseExtensionAllowed"), he.not("showPreReleaseVersion"), he.not("isBuiltinExtension"))
      },
      run: async (e, t) => {
        const n = e.get(mh),
          i = (await n.getExtensions([{
            id: t
          }], ur.None))[0];
        n.open(i, {
          showPreReleaseVersion: !0
        });
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.showReleasedVersion",
      title: De(6376, "Show Release Version"),
      menu: {
        id: Le.ExtensionContext,
        group: sJt,
        order: 1,
        when: he.and(he.has("inExtensionEditor"), he.has("galleryExtensionHasPreReleaseVersion"), he.has("extensionHasReleaseVersion"), he.has("showPreReleaseVersion"), he.not("isBuiltinExtension"))
      },
      run: async (e, t) => {
        const n = e.get(mh),
          i = (await n.getExtensions([{
            id: t
          }], ur.None))[0];
        n.open(i, {
          showPreReleaseVersion: !1
        });
      }
    }), this.registerExtensionAction({
      id: Ej.ID,
      title: Ej.LABEL,
      category: WM,
      precondition: he.and(he.or(he.notEquals(`config.${kIe}`, "onlyEnabledExtensions"), he.equals("isExtensionEnabled", !0)), he.not("extensionDisallowInstall"), he.has("isExtensionAllowed")),
      menu: {
        id: Le.ExtensionContext,
        group: GZo,
        order: 1,
        when: he.and(he.not("inExtensionEditor"), he.equals("extensionStatus", "installed"), he.not("isBuiltinExtension"))
      },
      run: async (e, t) => {
        const n = e.get(wt),
          r = e.get(mh).local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = n.createInstance(Ej);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: dFe.ID,
      title: {
        value: dFe.LABEL,
        original: "Auto Update (Publisher)"
      },
      category: WM,
      precondition: he.equals(`config.${kIe}`, !1),
      menu: {
        id: Le.ExtensionContext,
        group: GZo,
        order: 2,
        when: he.and(he.equals("extensionStatus", "installed"), he.not("isBuiltinExtension"))
      },
      run: async (e, t) => {
        const n = e.get(wt),
          r = e.get(mh).local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = n.createInstance(dFe);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.switchToPreRlease",
      title: k(6336, null),
      category: WM,
      menu: {
        id: Le.ExtensionContext,
        group: sJt,
        order: 2,
        when: he.and(jN, he.has("galleryExtensionHasPreReleaseVersion"), he.has("isPreReleaseExtensionAllowed"), he.not("installedExtensionIsOptedToPreRelease"), he.not("inExtensionEditor"), he.equals("extensionStatus", "installed"), he.not("isBuiltinExtension"))
      },
      run: async (e, t) => {
        const n = e.get(wt),
          r = e.get(mh).local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = n.createInstance(rie);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.switchToRelease",
      title: k(6337, null),
      category: WM,
      menu: {
        id: Le.ExtensionContext,
        group: sJt,
        order: 2,
        when: he.and(jN, he.has("galleryExtensionHasPreReleaseVersion"), he.has("isExtensionAllowed"), he.has("installedExtensionIsOptedToPreRelease"), he.not("inExtensionEditor"), he.equals("extensionStatus", "installed"), he.not("isBuiltinExtension"))
      },
      run: async (e, t) => {
        const n = e.get(wt),
          r = e.get(mh).local.find(s => Ao(s.identifier, {
            id: t
          }));
        if (r) {
          const s = n.createInstance(rie);
          return s.extension = r, yce(s);
        }
      }
    }), this.registerExtensionAction({
      id: oK.ID,
      title: oK.TITLE,
      menu: {
        id: Le.ExtensionContext,
        group: sJt,
        order: 0,
        when: he.and(he.not("inExtensionEditor"), he.has("canSetLanguage"), he.has("isActiveLanguagePackExtension"))
      },
      run: async (e, t) => {
        const n = e.get(wt),
          r = (await e.get(mh).getExtensions([{
            id: t
          }], ur.None))[0],
          s = n.createInstance(oK);
        return s.extension = r, yce(s);
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.installUnsigned",
      title: k(6338, null),
      menu: {
        id: Le.ExtensionContext,
        group: "0_install",
        when: he.and(he.equals("extensionStatus", "uninstalled"), he.has("isGalleryExtension"), he.not("extensionDisallowInstall"), he.has("extensionIsUnsigned"), IFm),
        order: 1
      },
      run: async (e, t) => {
        const n = e.get(wt),
          i = this.extensionsWorkbenchService.local.filter(r => Ao(r.identifier, {
            id: t
          }))[0] || (await this.extensionsWorkbenchService.getExtensions([{
            id: t
          }], ur.None))[0];
        if (i) {
          const r = n.createInstance($Q, {
            installPreReleaseVersion: this.extensionsWorkbenchService.preferPreReleases
          });
          return r.extension = i, yce(r);
        }
      }
    }), this.registerExtensionAction({
      id: Cme.ID,
      title: Cme.LABEL,
      menu: {
        id: Le.ExtensionContext,
        group: "0_install",
        when: he.and(he.equals("extensionStatus", "uninstalled"), he.has("isGalleryExtension"), he.has("isExtensionAllowed"), he.not("extensionDisallowInstall")),
        order: 3
      },
      run: async (e, t) => {
        const n = e.get(wt),
          i = this.extensionsWorkbenchService.local.filter(r => Ao(r.identifier, {
            id: t
          }))[0] || (await this.extensionsWorkbenchService.getExtensions([{
            id: t
          }], ur.None))[0];
        if (i) return yce(n.createInstance(Cme, i, !1));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.copyExtension",
      title: De(6377, "Copy"),
      menu: {
        id: Le.ExtensionContext,
        group: "1_copy"
      },
      run: async (e, t) => {
        const n = e.get(Fu),
          i = this.extensionsWorkbenchService.local.filter(r => Ao(r.identifier, {
            id: t
          }))[0] || (await this.extensionsWorkbenchService.getExtensions([{
            id: t
          }], ur.None))[0];
        if (i) {
          const r = k(6339, null, i.displayName),
            s = k(6340, null, t),
            o = k(6341, null, i.description),
            a = k(6342, null, i.version),
            c = k(6343, null, i.publisherDisplayName),
            l = i.url ? k(6344, null, `${i.url}`) : null,
            u = `${r}
${s}
${o}
${a}
${c}${l ? `
` + l : ""}`;
          await n.writeText(u);
        }
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.copyExtensionId",
      title: De(6378, "Copy Extension ID"),
      menu: {
        id: Le.ExtensionContext,
        group: "1_copy"
      },
      run: async (e, t) => e.get(Fu).writeText(t)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.copyLink",
      title: De(6379, "Copy Link"),
      menu: {
        id: Le.ExtensionContext,
        group: "1_copy",
        when: he.and(he.has("isGalleryExtension"), xFm)
      },
      run: async (e, t, n) => {
        const i = e.get(Fu);
        n.galleryLink && (await i.writeText(n.galleryLink));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.configure",
      title: De(6380, "Settings"),
      menu: {
        id: Le.ExtensionContext,
        group: "2_configure",
        when: he.and(he.equals("extensionStatus", "installed"), he.has("extensionHasConfiguration")),
        order: 1
      },
      run: async (e, t) => e.get(sg).openSettings({
        jsonEditor: !1,
        query: `@ext:${t}`
      })
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.download",
      title: k(6345, null),
      menu: {
        id: Le.ExtensionContext,
        when: he.and(he.equals("extensionStatus", "uninstalled"), he.not("extensionDisallowInstall"), he.has("isGalleryExtension")),
        order: this.productService.quality === "stable" ? 0 : 1
      },
      run: async (e, t) => {
        e.get(mh).downloadVSIX(t, !1);
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.downloadPreRelease",
      title: k(6346, null),
      menu: {
        id: Le.ExtensionContext,
        when: he.and(he.equals("extensionStatus", "uninstalled"), he.not("extensionDisallowInstall"), he.has("isGalleryExtension"), he.has("extensionHasPreReleaseVersion")),
        order: this.productService.quality === "stable" ? 1 : 0
      },
      run: async (e, t) => {
        e.get(mh).downloadVSIX(t, !0);
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.manageAccountPreferences",
      title: De(6381, "Account Preferences"),
      menu: {
        id: Le.ExtensionContext,
        group: "2_configure",
        when: he.and(he.equals("extensionStatus", "installed"), he.has("extensionHasAccountPreferences")),
        order: 2
      },
      run: (e, t) => e.get(Wn).executeCommand("_manageAccountPreferencesForExtension", t)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.configureKeybindings",
      title: De(6382, "Keyboard Shortcuts"),
      menu: {
        id: Le.ExtensionContext,
        group: "2_configure",
        when: he.and(he.equals("extensionStatus", "installed"), he.has("extensionHasKeybindings")),
        order: 2
      },
      run: async (e, t) => e.get(sg).openGlobalKeybindingSettings(!1, {
        query: `@ext:${t}`
      })
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.toggleApplyToAllProfiles",
      title: De(6383, "Apply Extension to all Profiles"),
      toggled: he.has("isApplicationScopedExtension"),
      menu: {
        id: Le.ExtensionContext,
        group: "2_configure",
        when: he.and(he.equals("extensionStatus", "installed"), he.has("isDefaultApplicationScopedExtension").negate(), he.has("isBuiltinExtension").negate(), he.equals("isWorkspaceScopedExtension", !1)),
        order: 3
      },
      run: async (e, t, n) => {
        const i = e.get(xa),
          r = n.location ? this.extensionsWorkbenchService.installed.find(s => i.extUri.isEqual(s.local?.location, n.location)) : void 0;
        if (r) return this.extensionsWorkbenchService.toggleApplyExtensionToAllProfiles(r);
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.ignoreRecommendation",
      title: De(6384, "Ignore Recommendation"),
      menu: {
        id: Le.ExtensionContext,
        group: "3_recommendations",
        when: he.has("isExtensionRecommended"),
        order: 1
      },
      run: async (e, t) => e.get(zOe).toggleGlobalIgnoredRecommendation(t, !0)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.undoIgnoredRecommendation",
      title: De(6385, "Undo Ignored Recommendation"),
      menu: {
        id: Le.ExtensionContext,
        group: "3_recommendations",
        when: he.has("isUserIgnoredRecommendation"),
        order: 1
      },
      run: async (e, t) => e.get(zOe).toggleGlobalIgnoredRecommendation(t, !1)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.addExtensionToWorkspaceRecommendations",
      title: De(6386, "Add to Workspace Recommendations"),
      menu: {
        id: Le.ExtensionContext,
        group: "3_recommendations",
        when: he.and(Ry.notEqualsTo("empty"), he.has("isBuiltinExtension").negate(), he.has("isExtensionWorkspaceRecommended").negate(), he.has("isUserIgnoredRecommendation").negate(), he.notEquals("extensionSource", "resource")),
        order: 2
      },
      run: (e, t) => e.get(uRt).toggleRecommendation(t)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.removeExtensionFromWorkspaceRecommendations",
      title: De(6387, "Remove from Workspace Recommendations"),
      menu: {
        id: Le.ExtensionContext,
        group: "3_recommendations",
        when: he.and(Ry.notEqualsTo("empty"), he.has("isBuiltinExtension").negate(), he.has("isExtensionWorkspaceRecommended")),
        order: 2
      },
      run: (e, t) => e.get(uRt).toggleRecommendation(t)
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.addToWorkspaceRecommendations",
      title: De(6388, "Add Extension to Workspace Recommendations"),
      category: rJt,
      menu: {
        id: Le.CommandPalette,
        when: he.and(Ry.isEqualTo("workspace"), he.equals("resourceScheme", ft.extension))
      },
      async run(e) {
        const t = e.get(hn),
          n = e.get(uRt);
        if (!(t.activeEditor instanceof csn)) return;
        const i = t.activeEditor.extension.identifier.id.toLowerCase();
        (await n.getRecommendations()).includes(i) || (await n.toggleRecommendation(i));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.addToWorkspaceFolderRecommendations",
      title: De(6389, "Add Extension to Workspace Folder Recommendations"),
      category: rJt,
      menu: {
        id: Le.CommandPalette,
        when: he.and(Ry.isEqualTo("folder"), he.equals("resourceScheme", ft.extension))
      },
      run: () => this.commandService.executeCommand("workbench.extensions.action.addToWorkspaceRecommendations")
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.addToWorkspaceIgnoredRecommendations",
      title: De(6390, "Add Extension to Workspace Ignored Recommendations"),
      category: rJt,
      menu: {
        id: Le.CommandPalette,
        when: he.and(Ry.isEqualTo("workspace"), he.equals("resourceScheme", ft.extension))
      },
      async run(e) {
        const t = e.get(hn),
          n = e.get(uRt);
        if (!(t.activeEditor instanceof csn)) return;
        const i = t.activeEditor.extension.identifier.id.toLowerCase();
        (await n.getUnwantedRecommendations()).includes(i) || (await n.toggleUnwantedRecommendation(i));
      }
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.addToWorkspaceFolderIgnoredRecommendations",
      title: De(6391, "Add Extension to Workspace Folder Ignored Recommendations"),
      category: rJt,
      menu: {
        id: Le.CommandPalette,
        when: he.and(Ry.isEqualTo("folder"), he.equals("resourceScheme", ft.extension))
      },
      run: () => this.commandService.executeCommand("workbench.extensions.action.addToWorkspaceIgnoredRecommendations")
    }), this.registerExtensionAction({
      id: qGe.ID,
      title: {
        value: qGe.LABEL,
        original: "Configure Recommended Extensions (Workspace)"
      },
      category: rJt,
      menu: {
        id: Le.CommandPalette,
        when: Ry.isEqualTo("workspace")
      },
      run: () => yce(this.instantiationService.createInstance(qGe, qGe.ID, qGe.LABEL))
    }), this.registerExtensionAction({
      id: "workbench.extensions.action.manageTrustedPublishers",
      title: De(6392, "Manage Trusted Extension Publishers"),
      category: rJt,
      f1: !0,
      run: async e => {
        const t = e.get(Vs),
          n = e.get(aP),
          i = n.getTrustedPublishers(),
          r = i.map(o => ({
            id: o.publisher,
            label: o.publisherDisplayName,
            description: o.publisher,
            picked: !0
          })).sort((o, a) => o.label.localeCompare(a.label)),
          s = await t.pick(r, {
            canPickMany: !0,
            title: k(6347, null),
            placeHolder: k(6348, null)
          });
        if (s) {
          const o = [];
          for (const {
            publisher: a
          } of i) s.some(c => c.id === a) || o.push(a);
          i.filter(a => !s.some(c => c.id === a.publisher)), n.untrustPublishers(...o);
        }
      }
    });
  }
  registerExtensionAction(e) {
    const t = e.menu ? Array.isArray(e.menu) ? e.menu : [e.menu] : [];
    let n = [];
    const i = [];
    if (e.menuTitles) for (let s = 0; s < t.length; s++) {
      const o = t[s],
        a = e.menuTitles[o.id.id];
      a ? i.push({
        id: o.id,
        item: {
          ...o,
          command: {
            id: e.id,
            title: a
          }
        }
      }) : n.push(o);
    } else n = t;
    const r = new We();
    return r.add(Ye(class extends vt {
      constructor() {
        super({
          ...e,
          menu: n
        });
      }
      run(s, ...o) {
        return e.run(s, ...o);
      }
    })), i.length && r.add(Fn.appendMenuItems(i)), r;
  }
};