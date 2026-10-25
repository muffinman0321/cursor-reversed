var gFm = "fileBasedRecommendations/promptedRecommendations",
  fFm = "extensionsAssistant/recommendations",
  yTk = 1e3 * 60 * 60 * 24,
  bRa = class extends Qct {
    constructor(e, t, n, i, r, s, o, a, c) {
      if (super(), this.extensionsWorkbenchService = e, this.modelService = t, this.languageService = n, this.storageService = r, this.extensionRecommendationNotificationService = s, this.extensionIgnoredRecommendationsService = o, this.workspaceContextService = a, this.repositoryService = c, this.recommendationsByPattern = new Map(), this.fileBasedRecommendations = new Map(), this.fileBasedImportantRecommendations = new Set(), this.fileOpenRecommendations = {}, i.extensionRecommendations) for (const [l, u] of Object.entries(i.extensionRecommendations)) u.onFileOpen && (this.fileOpenRecommendations[l.toLowerCase()] = u.onFileOpen);
    }
    get recommendations() {
      const e = [];
      return [...this.fileBasedRecommendations.keys()].sort((t, n) => {
        if (this.fileBasedRecommendations.get(t).recommendedTime === this.fileBasedRecommendations.get(n).recommendedTime) {
          if (this.fileBasedImportantRecommendations.has(t)) return -1;
          if (this.fileBasedImportantRecommendations.has(n)) return 1;
        }
        return this.fileBasedRecommendations.get(t).recommendedTime > this.fileBasedRecommendations.get(n).recommendedTime ? -1 : 1;
      }).forEach(t => {
        e.push({
          extension: t,
          reason: {
            reasonId: 1,
            reasonText: k(6825, null)
          }
        });
      }), e;
    }
    get importantRecommendations() {
      return this.recommendations.filter(e => this.fileBasedImportantRecommendations.has(e.extension));
    }
    get otherRecommendations() {
      return this.recommendations.filter(e => !this.fileBasedImportantRecommendations.has(e.extension));
    }
    async doActivate() {
      if (Ofe(this.fileOpenRecommendations)) return;
      await this.extensionsWorkbenchService.whenInitialized;
      const e = this.getCachedRecommendations(),
        t = Date.now();
      Object.entries(e).forEach(([n, i]) => {
        (t - i) / yTk <= 7 && this.fileOpenRecommendations[n] && this.fileBasedRecommendations.set(n.toLowerCase(), {
          recommendedTime: i
        });
      }), this._register(this.modelService.onModelAdded(n => this.onModelAdded(n))), this.modelService.getModels().forEach(n => this.onModelAdded(n));
    }
    onModelAdded(e) {
      const t = e.uri.scheme === ft.vscodeNotebookCell ? vm.parse(e.uri)?.notebook : e.uri;
      if (!t) return;
      const n = eg([ft.untitled, ft.file, ft.vscodeRemote, ...this.workspaceContextService.getWorkspace().folders.map(i => i.uri.scheme)]);
      !t || !n.includes(t.scheme) || this.repositoryService.suppressFileExtensionRecommendations || nl(() => this.promptImportantRecommendations(t, e), 0, this._store);
    }
    promptImportantRecommendations(e, t, n) {
      if (t.isDisposed()) return;
      const i = o1(e).toLowerCase();
      n = n ?? this.recommendationsByPattern.get(i) ?? this.fileOpenRecommendations;
      const r = Object.entries(n);
      if (r.length === 0) return;
      const s = new Map(),
        o = this.extensionsWorkbenchService.local,
        a = {},
        c = {},
        l = {};
      let u = !1;
      const h = t.getLanguageId();
      for (const [p, g] of r) {
        const f = [],
          v = [],
          b = [];
        for (const y of g) {
          let w = !1,
            E = !1;
          const x = !!y.languages,
            A = !!y.contentPattern;
          if ((x || A) && f.push(y), x && y.languages.includes(h) && (w = !0), y.pathGlob) {
            const D = y.pathGlob;
            (s.get(D) ?? EF(y.pathGlob, e.with({
              fragment: ""
            }).toString())) && (E = !0), s.set(D, E);
          }
          let M = w || E;
          i && !M || (M && y.whenInstalled && (y.whenInstalled.every(D => o.some(L => Ao({
            id: D
          }, L.identifier))) || (M = !1)), M && y.whenNotInstalled && o.some(D => y.whenNotInstalled?.some(L => Ao({
            id: L
          }, D.identifier))) && (M = !1), M && A && (t.findMatches(y.contentPattern, !1, !0, !1, null, !1).length || (M = !1)), M ? (v.push(y), f.pop()) : (x || A) && (b.push(y), x && (u = !0)));
        }
        v.length && (c[p] = v), b.length && (l[p] = b), f.length && (a[p] = f);
      }
      if (i && this.recommendationsByPattern.set(i, a), Object.keys(l).length && u) {
        const p = new We();
        p.add(t.onDidChangeLanguage(() => {
          nl(() => {
            p.isDisposed || (this.promptImportantRecommendations(e, t, l), p.dispose());
          }, 0, p);
        })), p.add(t.onWillDispose(() => p.dispose()));
      }
      Object.keys(c).length && this.promptFromRecommendations(e, t, c);
    }
    promptFromRecommendations(e, t, n) {
      let i = !1;
      const r = new Set(),
        s = new Set();
      for (const [c, l] of Object.entries(n)) for (const u of l) s.add(c), u.important && (r.add(c), this.fileBasedImportantRecommendations.add(c)), u.languages && (i = !0);
      for (const c of s) {
        const l = this.fileBasedRecommendations.get(c) || {
          recommendedTime: Date.now(),
          sources: []
        };
        l.recommendedTime = Date.now(), this.fileBasedRecommendations.set(c, l);
      }
      if (this.storeCachedRecommendations(), this.extensionRecommendationNotificationService.hasToIgnoreRecommendationNotifications()) return;
      const o = t.getLanguageId(),
        a = this.languageService.getLanguageName(o);
      r.size && this.promptRecommendedExtensionForFileType(a && i && o !== ky ? k(6826, null, a) : _o(e), o, [...r]);
    }
    promptRecommendedExtensionForFileType(e, t, n) {
      if (n = this.filterIgnoredOrNotAllowed(n), n.length === 0) return !1;
      n = this.filterInstalled(n, this.extensionsWorkbenchService.local).filter(r => this.fileBasedImportantRecommendations.has(r));
      const i = t !== ky ? this.getPromptedRecommendations()[t] : void 0;
      return i && (n = n.filter(r => i.includes(r))), n.length === 0 ? !1 : (this.promptImportantExtensionsInstallNotification(n, e, t), !0);
    }
    async promptImportantExtensionsInstallNotification(e, t, n) {
      try {
        (await this.extensionRecommendationNotificationService.promptImportantExtensionsInstallNotification({
          extensions: e,
          name: t,
          source: 1
        })) === "reacted" && this.addToPromptedRecommendations(n, e);
      } catch {}
    }
    getPromptedRecommendations() {
      return JSON.parse(this.storageService.get(gFm, 0, "{}"));
    }
    addToPromptedRecommendations(e, t) {
      const n = this.getPromptedRecommendations();
      n[e] = eg([...(n[e] ?? []), ...t]), this.storageService.store(gFm, JSON.stringify(n), 0, 0);
    }
    filterIgnoredOrNotAllowed(e) {
      const t = [...this.extensionIgnoredRecommendationsService.ignoredRecommendations, ...this.extensionRecommendationNotificationService.ignoredRecommendations];
      return e.filter(n => !t.includes(n));
    }
    filterInstalled(e, t) {
      const n = t.reduce((i, r) => (r.enablementState !== 1 && i.add(r.identifier.id.toLowerCase()), i), new Set());
      return e.filter(i => !n.has(i.toLowerCase()));
    }
    getCachedRecommendations() {
      let e = JSON.parse(this.storageService.get(fFm, 0, "[]"));
      Array.isArray(e) && (e = e.reduce((n, i) => (n[i] = Date.now(), n), {}));
      const t = {};
      return Object.entries(e).forEach(([n, i]) => {
        typeof i == "number" && (t[n.toLowerCase()] = i);
      }), t;
    }
    storeCachedRecommendations() {
      const e = {};
      this.fileBasedRecommendations.forEach((t, n) => e[n] = t.recommendedTime), this.storageService.store(fFm, JSON.stringify(e), 0, 1);
    }
  };
bRa = re([C(0, mh), C(1, yc), C(2, gc), C(3, Ko), C(4, _n), C(5, qxr), C(6, zOe), C(7, ei), C(8, hH)], bRa), I(), Xa();
var yRa = class extends Qct {
  constructor(e) {
    super(), this.productService = e, this._recommendations = [];
  }
  get recommendations() {
    return this._recommendations;
  }
  async doActivate() {
    this.productService.keymapExtensionTips && (this._recommendations = this.productService.keymapExtensionTips.map(e => ({
      extension: e.toLowerCase(),
      reason: {
        reasonId: 6,
        reasonText: ""
      }
    })));
  }
};
yRa = re([C(0, Ko)], yRa), I(), Xa();
var SRa = class extends Qct {
  constructor(e) {
    super(), this.productService = e, this._recommendations = [];
  }
  get recommendations() {
    return this._recommendations;
  }
  async doActivate() {
    this.productService.languageExtensionTips && (this._recommendations = this.productService.languageExtensionTips.map(e => ({
      extension: e.toLowerCase(),
      reason: {
        reasonId: 6,
        reasonText: ""
      }
    })));
  }
};
SRa = re([C(0, Ko)], SRa), I(), Bg(), ut(), di(), Ct();
var kRa = class extends Qct {
  constructor(e, t) {
    super(), this.extensionTipsService = e, this.workspaceContextService = t, this.importantTips = [], this.otherTips = [], this._onDidChangeRecommendations = this._register(new be()), this.onDidChangeRecommendations = this._onDidChangeRecommendations.event, this._otherRecommendations = [], this._importantRecommendations = [];
  }
  get otherRecommendations() {
    return this._otherRecommendations;
  }
  get importantRecommendations() {
    return this._importantRecommendations;
  }
  get recommendations() {
    return [...this.importantRecommendations, ...this.otherRecommendations];
  }
  async doActivate() {
    await this.fetch(), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(e => this.onWorkspaceFoldersChanged(e)));
  }
  async fetch() {
    const e = this.workspaceContextService.getWorkspace(),
      t = new Map(),
      n = new Map();
    for (const i of e.folders) {
      const r = await this.extensionTipsService.getConfigBasedTips(i.uri);
      for (const s of r) s.important ? t.set(s.extensionId, s) : n.set(s.extensionId, s);
    }
    this.importantTips = [...t.values()], this.otherTips = [...n.values()].filter(i => !t.has(i.extensionId)), this._otherRecommendations = this.otherTips.map(i => this.toExtensionRecommendation(i)), this._importantRecommendations = this.importantTips.map(i => this.toExtensionRecommendation(i));
  }
  async onWorkspaceFoldersChanged(e) {
    if (e.added.length) {
      const t = this.importantTips;
      await this.fetch(), this.importantTips.some(n => t.every(i => n.extensionId !== i.extensionId)) && this._onDidChangeRecommendations.fire();
    }
  }
  toExtensionRecommendation(e) {
    return {
      extension: e.extensionId,
      reason: {
        reasonId: 3,
        reasonText: k(6208, null)
      },
      whenNotInstalled: e.whenNotInstalled
    };
  }
};
kRa = re([C(0, DZi), C(1, ei)], kRa), gn(), I(), Xa(), ut(), ES();
var wRa = class extends Qct {
  constructor(e, t) {
    super(), this.productService = e, this.extensionManagementServerService = t, this._recommendations = [];
  }
  get recommendations() {
    return this._recommendations;
  }
  async doActivate() {
    this.extensionManagementServerService.webExtensionManagementServer && !this.extensionManagementServerService.localExtensionManagementServer && !this.extensionManagementServerService.remoteExtensionManagementServer && Array.isArray(this.productService.webExtensionTips) && (this._recommendations = this.productService.webExtensionTips.map(t => ({
      extension: t.toLowerCase(),
      reason: {
        reasonId: 6,
        reasonText: k(6831, null, this.productService.nameLong)
      }
    })));
  }
};
wRa = re([C(0, Ko), C(1, qM)], wRa), Xw(), I(), Xa(), qn();
var CRa = class extends Qct {
  constructor(e) {
    super(), this.productService = e, this._recommendations = [];
  }
  get recommendations() {
    return this._recommendations;
  }
  async doActivate() {
    const e = {
        ...this.productService.remoteExtensionTips,
        ...this.productService.virtualWorkspaceExtensionTips
      },
      t = Gvn(DW);
    this._recommendations = Object.values(e).filter(({
      supportedPlatforms: n
    }) => !n || n.includes(t)).map(n => ({
      extension: n.extensionId.toLowerCase(),
      reason: {
        reasonId: 6,
        reasonText: ""
      }
    }));
  }
};
CRa = re([C(0, Ko)], CRa), Ir();
var TRa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    if (super(), this.lifecycleService = t, this.galleryService = n, this.environmentService = i, this.extensionRecommendationsManagementService = r, this.extensionRecommendationNotificationService = s, this.extensionsWorkbenchService = o, this.remoteExtensionsScannerService = a, this.userDataInitializationService = c, this._onDidChangeRecommendations = this._register(new be()), this.onDidChangeRecommendations = this._onDidChangeRecommendations.event, this.workspaceRecommendations = this._register(e.createInstance(_Ra)), this.fileBasedRecommendations = this._register(e.createInstance(bRa)), this.configBasedRecommendations = this._register(e.createInstance(kRa)), this.exeBasedRecommendations = this._register(e.createInstance(fRa)), this.keymapRecommendations = this._register(e.createInstance(yRa)), this.webRecommendations = this._register(e.createInstance(wRa)), this.languageRecommendations = this._register(e.createInstance(SRa)), this.remoteRecommendations = this._register(e.createInstance(CRa)), !this.isEnabled()) {
      this.sessionSeed = 0, this.activationPromise = Promise.resolve();
      return;
    }
    this.sessionSeed = +new Date(), this.activationPromise = this.activate();
  }
  async activate() {
    try {
      await Promise.allSettled([this.remoteExtensionsScannerService.whenExtensionsReady(), this.userDataInitializationService.whenInitializationFinished(), this.lifecycleService.when(3)]);
    } catch {}
    await Promise.all([this.workspaceRecommendations.activate(), this.configBasedRecommendations.activate(), this.fileBasedRecommendations.activate(), this.keymapRecommendations.activate(), this.languageRecommendations.activate(), this.webRecommendations.activate(), this.remoteRecommendations.activate()]), this._register(It.any(this.workspaceRecommendations.onDidChangeRecommendations, this.configBasedRecommendations.onDidChangeRecommendations, this.extensionRecommendationsManagementService.onDidChangeIgnoredRecommendations)(() => this._onDidChangeRecommendations.fire())), this.promptWorkspaceRecommendations();
  }
  isEnabled() {
    return this.galleryService.isEnabled() && !this.environmentService.isExtensionDevelopment;
  }
  async activateProactiveRecommendations() {
    await Promise.all([this.exeBasedRecommendations.activate(), this.configBasedRecommendations.activate()]);
  }
  getAllRecommendationsWithReason() {
    this.activateProactiveRecommendations();
    const e = Object.create(null),
      t = [...this.configBasedRecommendations.recommendations, ...this.exeBasedRecommendations.recommendations, ...this.fileBasedRecommendations.recommendations, ...this.workspaceRecommendations.recommendations, ...this.keymapRecommendations.recommendations, ...this.languageRecommendations.recommendations, ...this.webRecommendations.recommendations];
    for (const {
      extension: n,
      reason: i
    } of t) ns(n) && this.isExtensionAllowedToBeRecommended(n) && (e[n.toLowerCase()] = i);
    return e;
  }
  async getConfigBasedRecommendations() {
    return await this.configBasedRecommendations.activate(), {
      important: this.toExtensionIds(this.configBasedRecommendations.importantRecommendations),
      others: this.toExtensionIds(this.configBasedRecommendations.otherRecommendations)
    };
  }
  async getOtherRecommendations() {
    await this.activationPromise, await this.activateProactiveRecommendations();
    const e = [...this.configBasedRecommendations.otherRecommendations, ...this.exeBasedRecommendations.otherRecommendations, ...this.webRecommendations.recommendations],
      t = this.toExtensionIds(e);
    return Fvn(t, this.sessionSeed), t;
  }
  async getImportantRecommendations() {
    await this.activateProactiveRecommendations();
    const e = [...this.fileBasedRecommendations.importantRecommendations, ...this.configBasedRecommendations.importantRecommendations, ...this.exeBasedRecommendations.importantRecommendations],
      t = this.toExtensionIds(e);
    return Fvn(t, this.sessionSeed), t;
  }
  getKeymapRecommendations() {
    return this.toExtensionIds(this.keymapRecommendations.recommendations);
  }
  getLanguageRecommendations() {
    return this.toExtensionIds(this.languageRecommendations.recommendations);
  }
  getRemoteRecommendations() {
    return this.toExtensionIds(this.remoteRecommendations.recommendations);
  }
  async getWorkspaceRecommendations() {
    if (!this.isEnabled()) return [];
    await this.workspaceRecommendations.activate();
    const e = [];
    for (const {
      extension: t
    } of this.workspaceRecommendations.recommendations) ns(t) ? !e.includes(t.toLowerCase()) && this.isExtensionAllowedToBeRecommended(t) && e.push(t.toLowerCase()) : e.push(t);
    return e;
  }
  async getExeBasedRecommendations(e) {
    await this.exeBasedRecommendations.activate();
    const {
      important: t,
      others: n
    } = e ? this.exeBasedRecommendations.getRecommendations(e) : {
      important: this.exeBasedRecommendations.importantRecommendations,
      others: this.exeBasedRecommendations.otherRecommendations
    };
    return {
      important: this.toExtensionIds(t),
      others: this.toExtensionIds(n)
    };
  }
  getFileBasedRecommendations() {
    return this.toExtensionIds(this.fileBasedRecommendations.recommendations);
  }
  toExtensionIds(e) {
    const t = [];
    for (const {
      extension: n
    } of e) ns(n) && this.isExtensionAllowedToBeRecommended(n) && !t.includes(n.toLowerCase()) && t.push(n.toLowerCase());
    return t;
  }
  isExtensionAllowedToBeRecommended(e) {
    return !this.extensionRecommendationsManagementService.ignoredRecommendations.includes(e.toLowerCase());
  }
  async promptWorkspaceRecommendations() {
    const e = await this.extensionsWorkbenchService.queryLocal(),
      t = [...this.workspaceRecommendations.recommendations, ...this.configBasedRecommendations.importantRecommendations.filter(n => !n.whenNotInstalled || n.whenNotInstalled.every(i => e.every(r => !Ao(r.identifier, {
        id: i
      }))))].map(({
        extension: n
      }) => n).filter(n => !ns(n) || this.isExtensionAllowedToBeRecommended(n));
    t.length && (await this._registerP($l(5e3)), await this.extensionRecommendationNotificationService.promptWorkspaceRecommendations(t));
  }
  _registerP(e) {
    return this._register(en(() => e.cancel())), e;
  }
};
TRa = re([C(0, wt), C(1, Ed), C(2, l0), C(3, rv), C(4, zOe), C(5, qxr), C(6, mh), C(7, pzn), C(8, R0r)], TRa), $i(), Uu(), I(), br(), gn(), Lr(), ii(), Ct(), we(), Ir(), ut(), Sn(), Xw(), tr(), Vn(), ul(), Xa(), jr(), ES();
var vFm = "extensionsAssistant/importantRecommendationsIgnore",
  _Fm = "extensionsAssistant/workspaceRecommendationsIgnore",
  STk = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.severity = e, this.message = t, this.choices = n, this.notificationService = i, this._onDidClose = this._register(new be()), this.onDidClose = this._onDidClose.event, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.cancelled = !1, this.onDidCloseDisposable = this._register(new on()), this.onDidChangeVisibilityDisposable = this._register(new on());
    }
    show() {
      this.notificationHandle || this.updateNotificationHandle(this.notificationService.prompt(this.severity, this.message, this.choices, {
        sticky: !0,
        onCancel: () => this.cancelled = !0
      }));
    }
    hide() {
      this.notificationHandle && (this.onDidCloseDisposable.clear(), this.notificationHandle.close(), this.cancelled = !1, this.updateNotificationHandle(this.notificationService.prompt(this.severity, this.message, this.choices, {
        priority: Cy.SILENT,
        onCancel: () => this.cancelled = !0
      })));
    }
    isCancelled() {
      return this.cancelled;
    }
    updateNotificationHandle(e) {
      this.onDidCloseDisposable.clear(), this.onDidChangeVisibilityDisposable.clear(), this.notificationHandle = e, this.onDidCloseDisposable.value = this.notificationHandle.onDidClose(() => {
        this.onDidCloseDisposable.dispose(), this.onDidChangeVisibilityDisposable.dispose(), this._onDidClose.fire(), this._onDidClose.dispose(), this._onDidChangeVisibility.dispose();
      }), this.onDidChangeVisibilityDisposable.value = this.notificationHandle.onDidChangeVisibility(t => this._onDidChangeVisibility.fire(t));
    }
  },
  ERa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.configurationService = e, this.storageService = t, this.notificationService = n, this.extensionsWorkbenchService = i, this.extensionManagementService = r, this.extensionEnablementService = s, this.extensionIgnoredRecommendationsService = o, this.workbenchEnvironmentService = a, this.uriIdentityService = c, this.productService = l, this.recommendedExtensions = [], this.recommendationSources = [], this.pendingNotificaitons = [];
    }
    get ignoredRecommendations() {
      return eg([...JSON.parse(this.storageService.get(vFm, 0, "[]"))].map(e => e.toLowerCase()));
    }
    hasToIgnoreRecommendationNotifications() {
      const e = this.configurationService.getValue("extensions");
      return e.ignoreRecommendations || !!e.showRecommendationsOnlyOnDemand;
    }
    async promptImportantExtensionsInstallNotification(e) {
      const t = [...this.extensionIgnoredRecommendationsService.ignoredRecommendations, ...this.ignoredRecommendations],
        n = e.extensions.filter(i => !t.includes(i));
      return n.length ? this.promptRecommendationsNotification({
        ...e,
        extensions: n
      }, {
        onDidInstallRecommendedExtensions: () => {},
        onDidShowRecommendedExtensions: () => {},
        onDidCancelRecommendedExtensions: () => {},
        onDidNeverShowRecommendedExtensionsAgain: i => {
          for (const r of i) this.addToImportantRecommendationsIgnore(r.identifier.id);
          this.notificationService.prompt(_i.Info, k(6278, null), [{
            label: k(6279, null),
            run: () => this.setIgnoreRecommendationsConfig(!0)
          }, {
            label: k(6280, null),
            run: () => this.setIgnoreRecommendationsConfig(!1)
          }]);
        }
      }) : "ignored";
    }
    async promptWorkspaceRecommendations(e) {
      if (this.workbenchEnvironmentService.suppressPopupsOnStartup || this.storageService.getBoolean(_Fm, 1, !1)) return;
      let t = await this.extensionManagementService.getInstalled();
      t = t.filter(n => this.extensionEnablementService.getEnablementState(n) !== 1), e = e.filter(n => t.every(i => ns(n) ? !Ao({
        id: n
      }, i.identifier) : !this.uriIdentityService.extUri.isEqual(n, i.location))), e = e.filter(n => {
        if (!ns(n)) return !0;
        const i = this.productService.extensionReplacementMapForImports;
        if (i && i[n.toLowerCase()]) {
          const r = i[n.toLowerCase()].toLowerCase();
          return t.every(s => !Ao({
            id: r
          }, s.identifier));
        }
        return !0;
      }), e.length && (await this.promptRecommendationsNotification({
        extensions: e,
        source: 2,
        name: k(6281, null)
      }, {
        onDidInstallRecommendedExtensions: () => {},
        onDidShowRecommendedExtensions: () => {},
        onDidCancelRecommendedExtensions: () => {},
        onDidNeverShowRecommendedExtensionsAgain: () => {
          this.storageService.store(_Fm, !0, 1, 1);
        }
      }));
    }
    async promptRecommendationsNotification({
      extensions: e,
      source: t,
      name: n,
      searchValue: i
    }, r) {
      if (this.hasToIgnoreRecommendationNotifications()) return "ignored";
      if (t === 3 && this.workbenchEnvironmentService.remoteAuthority) return "incompatibleWindow";
      if (t === 3 && (this.recommendationSources.includes(3) || this.recommendationSources.length >= 2)) return "toomany";
      if (this.recommendationSources.push(t), t === 3 && e.every(l => ns(l) && this.recommendedExtensions.includes(l))) return "ignored";
      const s = await this.getInstallableExtensions(e);
      if (!s.length) return "ignored";
      this.recommendedExtensions = eg([...this.recommendedExtensions, ...e.filter(ns)]);
      let o = "";
      if (s.length === 1) o = k(6282, null, s[0].displayName, s[0].publisherDisplayName);else {
        const l = [...s.reduce((u, h) => u.add(h.publisherDisplayName), new Set())];
        l.length > 2 ? o = k(6283, null, l[0], l[1]) : l.length === 2 ? o = k(6284, null, l[0], l[1]) : o = k(6285, null, l[0]);
      }
      let a = k(6286, null, o, n);
      t === 3 && (a = k(6287, null, n, o)), i || (i = t === 2 ? "@recommended" : s.map(l => `@id:${l.identifier.id}`).join(" "));
      const c = t === 2 ? k(6288, null) : s.length > 1 ? k(6289, null) : k(6290, null);
      return nUc([this._registerP(this.showRecommendationsNotification(s, a, i, c, t, r)), this._registerP(this.waitUntilRecommendationsAreInstalled(s))]);
    }
    showRecommendationsNotification(e, t, n, i, r, {
      onDidInstallRecommendedExtensions: s,
      onDidShowRecommendedExtensions: o,
      onDidCancelRecommendedExtensions: a,
      onDidNeverShowRecommendedExtensionsAgain: c
    }) {
      return Vb(async l => {
        let u = !1;
        const h = [],
          p = async g => {
            this.extensionsWorkbenchService.openSearch(n), s(e);
            const f = [],
              v = [];
            for (const b of e) b.gallery ? f.push(b.gallery) : b.resourceExtension && v.push(b);
            await Lm.settled([Lm.settled(e.map(b => this.extensionsWorkbenchService.open(b, {
              pinned: !0
            }))), f.length ? this.extensionManagementService.installGalleryExtensions(f.map(b => ({
              extension: b,
              options: {
                isMachineScoped: g
              }
            }))) : Promise.resolve(), v.length ? Promise.allSettled(v.map(b => this.extensionsWorkbenchService.install(b))) : Promise.resolve()]);
          };
        h.push({
          label: k(6291, null),
          run: () => p(!1),
          menu: void 0
        }), h.push({
          label: k(6292, null),
          run: async () => {
            o(e);
            for (const g of e) this.extensionsWorkbenchService.open(g, {
              pinned: !0
            });
            this.extensionsWorkbenchService.openSearch(n);
          }
        }, {
          label: i,
          isSecondary: !0,
          run: () => {
            c(e);
          }
        });
        try {
          u = await this.doShowRecommendationsNotification(_i.Info, t, h, r, l);
        } catch (g) {
          if (!Ia(g)) throw g;
        }
        return u ? "reacted" : (a(e), "cancelled");
      });
    }
    waitUntilRecommendationsAreInstalled(e) {
      const t = [],
        n = new We();
      return Vb(async i => (n.add(i.onCancellationRequested(r => n.dispose())), new Promise((r, s) => {
        n.add(this.extensionManagementService.onInstallExtension(o => {
          t.push(o.identifier.id.toLowerCase()), e.every(a => t.includes(a.identifier.id.toLowerCase())) && r("reacted");
        }));
      })));
    }
    async doShowRecommendationsNotification(e, t, n, i, r) {
      const s = new We();
      try {
        const o = s.add(new STk(e, t, n, this.notificationService));
        if (s.add(It.once(It.filter(o.onDidChangeVisibility, a => !a))(() => this.showNextNotification())), this.visibleNotification) {
          const a = this.pendingNotificaitons.length;
          s.add(r.onCancellationRequested(() => this.pendingNotificaitons.splice(a, 1))), this.pendingNotificaitons.push({
            recommendationsNotification: o,
            source: i,
            token: r
          }), i !== 3 && i <= this.visibleNotification.source && this.hideVisibleNotification(3e3);
        } else this.visibleNotification = {
          recommendationsNotification: o,
          source: i,
          from: Date.now()
        }, o.show();
        return await Pk(new Promise(a => s.add(It.once(o.onDidClose)(a))), r), !o.isCancelled();
      } finally {
        s.dispose();
      }
    }
    showNextNotification() {
      const e = this.getNextPendingNotificationIndex(),
        [t] = e > -1 ? this.pendingNotificaitons.splice(e, 1) : [];
      $l(t ? 500 : 0).then(() => {
        this.unsetVisibileNotification(), t && (this.visibleNotification = {
          recommendationsNotification: t.recommendationsNotification,
          source: t.source,
          from: Date.now()
        }, t.recommendationsNotification.show());
      });
    }
    getNextPendingNotificationIndex() {
      let e = this.pendingNotificaitons.length - 1;
      if (this.pendingNotificaitons.length) for (let t = 0; t < this.pendingNotificaitons.length; t++) this.pendingNotificaitons[t].source <= this.pendingNotificaitons[e].source && (e = t);
      return e;
    }
    hideVisibleNotification(e) {
      if (this.visibleNotification && !this.hideVisibleNotificationPromise) {
        const t = this.visibleNotification;
        this.hideVisibleNotificationPromise = $l(Math.max(e - (Date.now() - t.from), 0)), this.hideVisibleNotificationPromise.then(() => t.recommendationsNotification.hide());
      }
    }
    unsetVisibileNotification() {
      this.hideVisibleNotificationPromise?.cancel(), this.hideVisibleNotificationPromise = void 0, this.visibleNotification = void 0;
    }
    async getInstallableExtensions(e) {
      const t = [];
      if (e.length) {
        const n = [],
          i = [];
        for (const r of e) typeof r == "string" ? n.push(r) : i.push(r);
        if (n.length) {
          const r = await this.extensionsWorkbenchService.getExtensions(n.map(s => ({
            id: s
          })), {
            source: "install-recommendations"
          }, ur.None);
          for (const s of r) s.gallery && (await this.extensionManagementService.canInstall(s.gallery)) === !0 && t.push(s);
        }
        if (i.length) {
          const r = await this.extensionsWorkbenchService.getResourceExtensions(i, !0);
          for (const s of r) (await this.extensionsWorkbenchService.canInstall(s)) === !0 && t.push(s);
        }
      }
      return t;
    }
    addToImportantRecommendationsIgnore(e) {
      const t = [...this.ignoredRecommendations];
      t.includes(e.toLowerCase()) || (t.push(e.toLowerCase()), this.storageService.store(vFm, JSON.stringify(t), 0, 0));
    }
    setIgnoreRecommendationsConfig(e) {
      this.configurationService.updateValue("extensions.ignoreRecommendations", e);
    }
    _registerP(e) {
      return this._register(en(() => e.cancel())), e;
    }
  };
ERa = re([C(0, qt), C(1, _n), C(2, pi), C(3, mh), C(4, aP), C(5, qk), C(6, zOe), C(7, nr), C(8, xa), C(9, Ko)], ERa), tr(), Ul(), Id(), hi(), V_(), we(), jc(), aT(), Nc(), tc(), Ct(), qn(), ul(), Xa(), I(), ut(), pr(), Mn(), Bg(), ES(), ms(), _h(), F3(), wi(), Xw(), Qt(), I(), mc(), bp(), ut(), gn(), Xn(), Lr();
var IRa = class {
  constructor(e, t, n) {
    const i = {
      location: 10,
      title: k(6564, null)
    };
    let r,
      s = 0;
    this._listener = e.onWillActivateByEvent(o => {
      n.trace("onWillActivateByEvent: ", o.event), r || (r = new $p(), t.withProgress(i, a => r.p)), s++, Promise.race([o.activation, $l(5e3, ur.None)]).finally(() => {
        --s === 0 && (r.complete(void 0), r = void 0);
      });
    });
  }
  dispose() {
    this._listener.dispose();
  }
};
IRa = re([C(0, Ua), C(1, Om), C(2, Gn)], IRa), ii(), I(), mc(), wi(), ni(), ut(), Xw(), tr(), zo(), Ul(), we(), Lr(), gn();
var xRa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.extensionService = e, this.extensionsWorkbenchService = t, this.notificationService = n, this.hostService = i, xi.registerCommand("workbench.extensions.installMissingDependencies", () => this.installMissingDependencies()), Fn.appendMenuItem(Le.CommandPalette, {
      command: {
        id: "workbench.extensions.installMissingDependencies",
        category: k(6630, null),
        title: k(6631, null)
      }
    });
  }
  async getUninstalledMissingDependencies() {
    const e = await this.getAllMissingDependencies(),
      t = await this.extensionsWorkbenchService.queryLocal();
    return e.filter(n => t.every(i => !Ao(i.identifier, {
      id: n
    })));
  }
  async getAllMissingDependencies() {
    await this.extensionService.whenInstalledExtensionsRegistered();
    const e = this.extensionService.extensions.reduce((n, i) => (n.add(i.identifier.value.toLowerCase()), n), new Set()),
      t = new Set();
    for (const n of this.extensionService.extensions) n.extensionDependencies && n.extensionDependencies.forEach(i => {
      e.has(i.toLowerCase()) || t.add(i);
    });
    return [...t.values()];
  }
  async installMissingDependencies() {
    const e = await this.getUninstalledMissingDependencies();
    if (e.length) {
      const t = await this.extensionsWorkbenchService.getExtensions(e.map(n => ({
        id: n
      })), ur.None);
      t.length && (await Lm.settled(t.map(n => this.extensionsWorkbenchService.install(n))), this.notificationService.notify({
        severity: _i.Info,
        message: k(6632, null),
        actions: {
          primary: [new dr("realod", k(6633, null), "", !0, () => this.hostService.reload())]
        }
      }));
    } else this.notificationService.info(k(6634, null));
  }
};
xRa = re([C(0, Ua), C(1, mh), C(2, pi), C(3, ec)], xRa), Lr(), dn(), I(), ut(), Ct(), br(), gn(), ii(), we(), Bg(), ES(), Xw(), nt(), Sn(), Ul(), Qt(), $i(), Obe(), Xn(), bp(), tr(), Ui(), Lr(), Vn(), Wi(), V_(), El(), Xa(), hi(), dn(), Ir(), mc(), I(), A_(), xo(), hi(), Sn(), hm(), V_(), Xn(), Vn(), jr(), k8(), I();
var $Mt = class {
    constructor(e) {
      this.affinity = e, this.kind = 1;
    }
    equals(e) {
      return this.kind === e.kind && this.affinity === e.affinity;
    }
    asString() {
      return this.affinity === 0 ? "LocalProcess" : `LocalProcess${this.affinity}`;
    }
  },
  msn = class {
    constructor(e) {
      this.affinity = e, this.kind = 2;
    }
    equals(e) {
      return this.kind === e.kind && this.affinity === e.affinity;
    }
    asString() {
      return this.affinity === 0 ? "LocalWebWorker" : `LocalWebWorker${this.affinity}`;
    }
  },
  zxr = class {
    constructor() {
      this.kind = 3, this.affinity = 0;
    }
    equals(e) {
      return this.kind === e.kind;
    }
    asString() {
      return "Remote";
    }
  },
  bFm = [{
    role: 1,
    extensionIds: ["anysphere.cursor-retrieval"]
  }, {
    role: 4,
    extensionIds: ["anysphere.cursor-always-local", "anysphere.cursor-resolver", "anysphere.cursor-socket"]
  }, {
    role: 2,
    extensionIds: ["anysphere.cursor-agent-exec", "anysphere.cursor-checkout", "anysphere.cursor-agent-worker"]
  }, {
    role: 5,
    extensionIds: ["anysphere.cursor-local-agent-runtime"]
  }],
  kTk = ["anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-checkout", "anysphere.cursor-agent-worker"],
  yFm = [{
    role: 1,
    extensionIds: ["anysphere.cursor-retrieval"]
  }, {
    role: 4,
    extensionIds: ["anysphere.cursor-always-local", "anysphere.cursor-resolver", "anysphere.cursor-socket"]
  }, {
    role: 2,
    extensionIds: kTk
  }, {
    role: 5,
    extensionIds: ["anysphere.cursor-local-agent-runtime"]
  }];
function wTk(e) {
  return e ? yFm : bFm;
}