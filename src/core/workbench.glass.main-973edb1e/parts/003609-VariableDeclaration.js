var jCI = new pn("hasMultipleNewFileEntries", !1),
  hJc = Qn("walkthroughsService"),
  $CI = "workbench.welcomePage.hiddenCategories",
  mZs = "workbench.welcomePage.walkthroughMetadata",
  HCI = D(11717, null),
  WCI = 1440 * 60 * 1e3,
  pJc = 7 * WCI,
  r6b = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.storageService = t, this.commandService = e, this.instantiationService = n, this.workspaceContextService = i, this.contextService = r, this.configurationService = s, this.extensionManagementService = o, this.hostService = a, this.viewsService = l, this.telemetryService = c, this.tasExperimentService = u, this.layoutService = d, this._onDidAddWalkthrough = this._register(new Ze()), this.onDidAddWalkthrough = this._onDidAddWalkthrough.event, this._onDidRemoveWalkthrough = this._register(new Ze()), this.onDidRemoveWalkthrough = this._onDidRemoveWalkthrough.event, this._onDidChangeWalkthrough = this._register(new Ze()), this.onDidChangeWalkthrough = this._onDidChangeWalkthrough.event, this._onDidProgressStep = this._register(new Ze()), this.onDidProgressStep = this._onDidProgressStep.event, this.sessionEvents = new Set(), this.completionListeners = new Map(), this.gettingStartedContributions = new Map(), this.steps = new Map(), this.sessionInstalledExtensions = new Set(), this.categoryVisibilityContextKeys = new Set(), this.stepCompletionContextKeyExpressions = new Set(), this.stepCompletionContextKeys = new Set(), this.metadata = new Map(JSON.parse(this.storageService.get(mZs, 0, "[]"))), this.memento = new lme("gettingStartedService", this.storageService), this.stepProgress = this.memento.getMemento(0, 0), this.initCompletionEventListeners(), jCI.bindTo(this.contextService).set(!1), this.registerWalkthroughs();
    }
    registerWalkthroughs() {
      t6b.forEach(async (t, e) => {
        this._registerWalkthrough({
          ...t,
          icon: {
            type: "icon",
            icon: t.icon
          },
          order: t6b.length - e,
          source: HCI,
          when: ft.deserialize(t.when) ?? ft.true(),
          steps: t.content.steps.map((n, i) => ({
            ...n,
            completionEvents: n.completionEvents ?? [],
            description: mJc(n.description),
            category: t.id,
            order: i,
            when: ft.deserialize(n.when) ?? ft.true(),
            media: n.media.type === "image" ? {
              type: "image",
              altText: n.media.altText,
              path: GCI(n.media.path)
            } : n.media.type === "svg" ? {
              type: "svg",
              altText: n.media.altText,
              path: s6b(n.media.path).with({
                query: JSON.stringify({
                  moduleId: "vs/workbench/contrib/welcomeGettingStarted/common/media/" + n.media.path
                })
              })
            } : n.media.type === "markdown" ? {
              type: "markdown",
              path: s6b(n.media.path).with({
                query: JSON.stringify({
                  moduleId: "vs/workbench/contrib/welcomeGettingStarted/common/media/" + n.media.path
                })
              }),
              base: Gp.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"),
              root: Gp.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/")
            } : {
              type: "video",
              path: fZs(Gp.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"), n.media.path),
              altText: n.media.altText,
              root: Gp.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"),
              poster: n.media.poster ? fZs(Gp.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"), n.media.poster) : void 0
            }
          }))
        });
      }), this._register(LCI.setHandler((t, {
        added: e,
        removed: n
      }) => {
        e.map(i => this.registerExtensionWalkthroughContributions(i.description)), n.map(i => this.unregisterExtensionWalkthroughContributions(i.description));
      }));
    }
    initCompletionEventListeners() {
      this._register(this.commandService.onDidExecuteCommand(t => this.progressByEvent(`onCommand:${t.commandId}`))), this.extensionManagementService.getInstalled().then(t => {
        t.forEach(e => this.progressByEvent(`extensionInstalled:${e.identifier.id.toLowerCase()}`));
      }), this._register(this.extensionManagementService.onDidInstallExtensions(t => {
        for (const e of t) e?.context?.[zrs] || e?.context?.[bil] || this.sessionInstalledExtensions.add(e.identifier.id.toLowerCase()), this.progressByEvent(`extensionInstalled:${e.identifier.id.toLowerCase()}`);
      })), this._register(this.contextService.onDidChangeContext(t => {
        t.affectsSome(this.stepCompletionContextKeys) && this.stepCompletionContextKeyExpressions.forEach(e => {
          t.affectsSome(new Set(e.keys())) && this.contextService.contextMatchesRules(e) && this.progressByEvent("onContext:" + e.serialize());
        });
      })), this._register(this.viewsService.onDidChangeViewVisibility(t => {
        t.visible && this.progressByEvent("onView:" + t.id);
      })), this._register(this.configurationService.onDidChangeConfiguration(t => {
        t.affectedKeys.forEach(e => {
          this.progressByEvent("onSettingChanged:" + e);
        });
      }));
    }
    markWalkthroughOpened(t) {
      const e = this.gettingStartedContributions.get(t),
        n = this.metadata.get(t);
      n && e && this.metadata.set(t, {
        ...n,
        manaullyOpened: !0,
        stepIDs: e.steps.map(i => i.id)
      }), this.storageService.store(mZs, JSON.stringify([...this.metadata.entries()]), 0, 0);
    }
    async registerExtensionWalkthroughContributions(t) {
      const e = o => o.startsWith("https://") ? st.parse(o, !0) : Gp.uriToFileUri(js(t.extensionLocation, o)),
        n = o => {
          const a = l => l.startsWith("https://") ? st.parse(l, !0) : Gp.uriToBrowserUri(js(t.extensionLocation, l));
          if (typeof o == "string") {
            const l = a(o);
            return {
              hcDark: l,
              hcLight: l,
              dark: l,
              light: l
            };
          } else return {
            hcDark: a(o.hc),
            hcLight: a(o.hcLight ?? o.light),
            light: a(o.light),
            dark: a(o.dark)
          };
        };
      if (!t.contributes?.walkthroughs?.length) return;
      let i,
        r = Math.min();
      await Promise.all(t.contributes?.walkthroughs?.map(async (o, a) => {
        const l = t.identifier.value + "#" + o.id,
          c = !this.metadata.get(l);
        c && this.metadata.set(l, {
          firstSeen: +new Date(),
          stepIDs: o.steps?.map(g => g.id) ?? [],
          manaullyOpened: !1
        });
        const u = await Promise.race([this.tasExperimentService?.getTreatment(`gettingStarted.overrideCategory.${t.identifier.value + "." + o.id}.when`), new Promise(g => setTimeout(() => g(o.when), 5e3))]);
        this.sessionInstalledExtensions.has(t.identifier.value.toLowerCase()) && this.contextService.contextMatchesRules(ft.deserialize(u ?? o.when) ?? ft.true()) && (this.sessionInstalledExtensions.delete(t.identifier.value.toLowerCase()), a < r && c && (i = l, r = a));
        const d = (o.steps ?? []).map((g, _) => {
          const b = mJc(g.description || ""),
            y = t.identifier.value + "#" + o.id + "#" + g.id;
          let S;
          if (!g.media) throw Error("missing media in walkthrough step: " + o.id + "@" + g.id);
          if (g.media.image) {
            const k = g.media.altText;
            k === void 0 && console.error("Walkthrough item:", y, "is missing altText for its media element."), S = {
              type: "image",
              altText: k,
              path: n(g.media.image)
            };
          } else if (g.media.markdown) S = {
            type: "markdown",
            path: e(g.media.markdown),
            base: e(m4(g.media.markdown)),
            root: Gp.uriToFileUri(t.extensionLocation)
          };else if (g.media.svg) S = {
            type: "svg",
            path: e(g.media.svg),
            altText: g.media.svg
          };else if (g.media.video) {
            const k = Gp.uriToFileUri(t.extensionLocation);
            S = {
              type: "video",
              path: fZs(k, g.media.video),
              root: Gp.uriToFileUri(t.extensionLocation),
              altText: g.media.altText,
              poster: g.media.poster ? fZs(k, g.media.poster) : void 0
            };
          } else throw new Error("Unknown walkthrough format detected for " + y);
          return {
            description: b,
            media: S,
            completionEvents: g.completionEvents?.filter(k => typeof k == "string") ?? [],
            id: y,
            title: g.title,
            when: ft.deserialize(g.when) ?? ft.true(),
            category: l,
            order: _
          };
        });
        let h = !1;
        if (o.featuredFor) {
          const g = this.workspaceContextService.getWorkspace().folders.map(b => b.uri),
            _ = new Al();
          setTimeout(() => _.cancel(), 2e3), h = await this.instantiationService.invokeFunction(b => f8c(b, g, o.featuredFor, _.token));
        }
        const p = o.icon ?? t.icon,
          f = {
            description: o.description,
            title: o.title,
            id: l,
            isFeatured: h,
            source: t.displayName ?? t.name,
            order: 0,
            walkthroughPageTitle: t.displayName ?? t.name,
            steps: d,
            icon: {
              type: "image",
              path: p ? Gp.uriToBrowserUri(js(t.extensionLocation, p)).toString(!0) : UPi
            },
            when: ft.deserialize(u ?? o.when) ?? ft.true()
          };
        this._registerWalkthrough(f), this._onDidAddWalkthrough.fire(this.resolveWalkthrough(f));
      })), this.storageService.store(mZs, JSON.stringify([...this.metadata.entries()]), 0, 0), (await this.hostService.hadLastFocus()) && i && this.configurationService.getValue("workbench.welcomePage.walkthroughs.openOnInstall") && this.commandService.executeCommand("workbench.action.openWalkthrough", i, {
        inactive: this.layoutService.hasFocus("workbench.parts.editor")
      });
    }
    unregisterExtensionWalkthroughContributions(t) {
      t.contributes?.walkthroughs?.length && t.contributes?.walkthroughs?.forEach(e => {
        const n = t.identifier.value + "#" + e.id;
        e.steps.forEach(i => {
          const r = t.identifier.value + "#" + e.id + "#" + i.id;
          this.steps.delete(r);
        }), this.gettingStartedContributions.delete(n), this._onDidRemoveWalkthrough.fire(n);
      });
    }
    getWalkthrough(t) {
      const e = this.gettingStartedContributions.get(t);
      if (!e) throw Error("Trying to get unknown walkthrough: " + t);
      return this.resolveWalkthrough(e);
    }
    getWalkthroughs() {
      return [...this.gettingStartedContributions.values()].map(n => ({
        ...n,
        content: {
          type: "steps",
          steps: n.steps
        }
      })).filter(n => n.content.type !== "steps" || n.content.steps.length).map(n => this.resolveWalkthrough(n));
    }
    resolveWalkthrough(t) {
      const e = t.steps.map(u => this.getStepProgress(u)),
        n = this.metadata.get(t.id)?.manaullyOpened,
        i = this.metadata.get(t.id)?.firstSeen,
        r = i && i > +new Date() - pJc,
        s = this.metadata.get(t.id)?.stepIDs,
        o = this.gettingStartedContributions.get(t.id);
      if (!o) throw Error("Could not find walkthrough with id " + t.id);
      const a = o.steps.map(u => u.id),
        l = s && (a.length !== s.length || a.some((u, d) => u !== s[d]));
      let c = 0;
      if (i) {
        const d = +new Date() - i;
        c = Math.max(0, (pJc - d) / pJc);
      }
      return {
        ...t,
        recencyBonus: c,
        steps: e,
        newItems: !!l,
        newEntry: !!(r && !n)
      };
    }
    getStepProgress(t) {
      return {
        ...t,
        done: !1,
        ...this.stepProgress[t.id]
      };
    }
    progressStep(t) {
      const e = this.stepProgress[t];
      if (!e || e.done !== !0) {
        this.stepProgress[t] = {
          done: !0
        }, this.memento.saveMemento();
        const n = this.getStep(t);
        if (!n) throw Error("Tried to progress unknown step");
        this._onDidProgressStep.fire(this.getStepProgress(n));
      }
    }
    deprogressStep(t) {
      delete this.stepProgress[t], this.memento.saveMemento();
      const e = this.getStep(t);
      this._onDidProgressStep.fire(this.getStepProgress(e));
    }
    progressByEvent(t) {
      this.sessionEvents.has(t) || (this.sessionEvents.add(t), this.completionListeners.get(t)?.forEach(e => this.progressStep(e)));
    }
    registerWalkthrough(t) {
      this._registerWalkthrough({
        ...t,
        steps: t.steps.map(e => ({
          ...e,
          description: mJc(e.description)
        }))
      });
    }
    _registerWalkthrough(t) {
      if (this.gettingStartedContributions.get(t.id)) {
        console.error(`Skipping attempt to overwrite walkthrough. (${t.id})`);
        return;
      }
      this.gettingStartedContributions.set(t.id, t), t.steps.forEach(n => {
        if (this.steps.has(n.id)) throw Error("Attempting to register step with id " + n.id + " twice. Second is dropped.");
        this.steps.set(n.id, n), n.when.keys().forEach(i => this.categoryVisibilityContextKeys.add(i)), this.registerDoneListeners(n);
      }), t.when.keys().forEach(n => this.categoryVisibilityContextKeys.add(n));
    }
    registerDoneListeners(t) {
      if (t.doneOn) {
        console.error("wakthrough step", t, "uses deprecated 'doneOn' property. Adopt 'completionEvents' to silence this warning");
        return;
      }
      t.completionEvents.length || (t.completionEvents = xm(t.description.filter(e => e.nodes.length === 1).flatMap(e => e.nodes.filter(n => typeof n != "string").map(({
        href: n
      }) => {
        if (n.startsWith("command:")) return "onCommand:" + n.slice(8, n.includes("?") ? n.indexOf("?") : void 0);
        if (n.startsWith("https://") || n.startsWith("http://")) return "onLink:" + n;
      })))), t.completionEvents.length || t.completionEvents.push("stepSelected");
      for (let e of t.completionEvents) {
        const [n, i, r] = /^([^:]*):?(.*)$/.exec(e) ?? [];
        if (!i) {
          console.error(`Unknown completionEvent ${e} when registering step ${t.id}`);
          continue;
        }
        switch (i) {
          case "onLink":
          case "onEvent":
          case "onView":
          case "onSettingChanged":
            break;
          case "onContext":
            {
              const s = ft.deserialize(r);
              s ? (this.stepCompletionContextKeyExpressions.add(s), s.keys().forEach(o => this.stepCompletionContextKeys.add(o)), e = i + ":" + s.serialize(), this.contextService.contextMatchesRules(s) && this.sessionEvents.add(e)) : console.error("Unable to parse context key expression:", s, "in walkthrough step", t.id);
              break;
            }
          case "onStepSelected":
          case "stepSelected":
            e = "stepSelected:" + t.id;
            break;
          case "onCommand":
            e = i + ":" + r.replace(/^toSide:/, "");
            break;
          case "onExtensionInstalled":
          case "extensionInstalled":
            e = "extensionInstalled:" + r.toLowerCase();
            break;
          default:
            console.error(`Unknown completionEvent ${e} when registering step ${t.id}`);
            continue;
        }
        this.registerCompletionListener(e, t);
      }
    }
    registerCompletionListener(t, e) {
      this.completionListeners.has(t) || this.completionListeners.set(t, new Set()), this.completionListeners.get(t)?.add(e.id);
    }
    getStep(t) {
      const e = this.steps.get(t);
      if (!e) throw Error("Attempting to access step which does not exist in registry " + t);
      return e;
    }
  };
r6b = Ae([F(0, yi), F(1, sr), F(2, _n), F(3, kr), F(4, Dr), F(5, fi), F(6, hL), F(7, Ec), F(8, bb), F(9, Ov), F(10, DYs), F(11, Td)], r6b);
var mJc = t => t.split(`
`).filter(e => e).map(e => lNi(e)),
  s6b = t => t.startsWith("https://") ? st.parse(t, !0) : Gp.asFileUri(`vs/workbench/contrib/welcomeGettingStarted/common/media/${t}`),
  HXi = t => t.startsWith("https://") ? st.parse(t, !0) : Gp.asBrowserUri(`vs/workbench/contrib/welcomeGettingStarted/common/media/${t}`),
  GCI = t => {
    if (typeof t == "string") {
      const e = HXi(t);
      return {
        hcDark: e,
        hcLight: e,
        dark: e,
        light: e
      };
    } else return {
      hcDark: HXi(t.hc),
      hcLight: HXi(t.hcLight ?? t.light),
      light: HXi(t.light),
      dark: HXi(t.dark)
    };
  },
  fZs = (t, e) => {
    const n = i => i.startsWith("https://") ? st.parse(i, !0) : FCI(js(t, i));
    if (typeof e == "string") {
      const i = n(e);
      return {
        hcDark: i,
        hcLight: i,
        dark: i,
        light: i
      };
    } else return {
      hcDark: n(e.hc),
      hcLight: n(e.hcLight ?? e.light),
      light: n(e.light),
      dark: n(e.dark)
    };
  };
Ht(class extends ln {
  constructor() {
    super({
      id: "resetGettingStartedProgress",
      category: xt(11718, "Developer"),
      title: xt(11719, "Reset Welcome Page Walkthrough Progress"),
      f1: !0,
      metadata: {
        description: xt(11720, "Reset the progress of all Walkthrough steps on the Welcome Page to make them appear as if they are being viewed for the first time, providing a fresh start to the getting started experience.")
      }
    });
  }
  run(t) {
    const e = t.get(hJc),
      n = t.get(yi);
    n.store($CI, JSON.stringify([]), 0, 0), n.store(mZs, JSON.stringify([]), 0, 0);
    const i = new lme("gettingStartedService", t.get(yi)),
      r = i.getMemento(0, 0);
    for (const s in r) if (Object.prototype.hasOwnProperty.call(r, s)) try {
      e.deprogressStep(s);
    } catch (o) {
      console.error(o);
    }
    i.saveMemento();
  }
});
var qCI = class {
  constructor() {
    this.onDidAddWalkthrough = sn.None, this.onDidRemoveWalkthrough = sn.None, this.onDidChangeWalkthrough = sn.None, this.onDidProgressStep = sn.None;
  }
  getWalkthroughs() {
    return [];
  }
  getWalkthrough(t) {
    throw new Error("Trying to get unknown walkthrough: " + t);
  }
  registerWalkthrough(t) {}
  progressByEvent(t) {}
  progressStep(t) {}
  deprogressStep(t) {}
  markWalkthroughOpened(t) {}
};
Cn(hJc, qCI, 2), E(), sa(), To(), Xf(), Ri(), Yi(), If(), Xi(), Lt(), Ve(), Jf(), fs(), _d(), ao(), wr(), ss(), Wm(), FTt(), E(), Sn();
var zCI = class {
  constructor(t) {
    this.service = t;
  }
  listen(t, e, n) {
    throw new Error("Invalid listen");
  }
  call(t, e, n) {
    switch (e) {
      case "download":
        return this.service.download(st.revive(n[0]), st.revive(n[1]));
    }
    throw new Error("Invalid call");
  }
};
E(), Sn(), qt(), Xi(), Ve();
var VCI = class extends ggd {
    constructor(t, e, n, i, r) {
      super(e, n, i), this.windowId = t, this.channel = r, this._register(r.listen("onDidChangeLogLevel", t)(s => {
        Yyr(s) ? super.setLogLevel(s) : super.setLogLevel(st.revive(s[0]), s[1]);
      })), this._register(r.listen("onDidChangeVisibility", t)(([s, o]) => super.setVisibility(st.revive(s), o))), this._register(r.listen("onDidChangeLoggers", t)(({
        added: s,
        removed: o
      }) => {
        for (const a of s) super.registerLogger({
          ...a,
          resource: st.revive(a.resource)
        });
        for (const a of o) super.deregisterLogger(a.resource);
      }));
    }
    createConsoleMainLogger() {
      return new mgd({
        log: (t, e) => {
          this.channel.call("consoleLog", [t, e]);
        }
      });
    }
    registerLogger(t) {
      super.registerLogger(t), this.channel.call("registerLogger", [t, this.windowId]);
    }
    deregisterLogger(t) {
      const e = this.toResource(t);
      super.deregisterLogger(e), this.channel.call("deregisterLogger", [e, this.windowId]);
    }
    setLogLevel(t, e) {
      super.setLogLevel(t, e), this.channel.call("setLogLevel", [t, e]);
    }
    setVisibility(t, e) {
      super.setVisibility(t, e), this.channel.call("setVisibility", [this.toResource(t), e]);
    }
    doCreateLogger(t, e, n) {
      return new KCI(this.channel, t, e, n, this.windowId);
    }
    static setLogLevel(t, e, n) {
      return t.call("setLogLevel", [e, n]);
    }
  },
  o6b = class rrr extends ODo {
    constructor(e, n, i, r, s) {
      super(r?.logLevel === "always"), this.channel = e, this.file = n, this.isLoggerCreated = !1, this.buffer = [], this.flushScheduled = !1, this.setLevel(i), this.channel.call("createLogger", [n, r, s]).then(() => {
        this.isLoggerCreated = !0, this.flush();
      });
    }
    log(e, n) {
      this.buffer.push([e, n]), this.isLoggerCreated && (this.buffer.length >= rrr.maxBatchSize ? this.flush() : this.flushScheduled || (this.flushScheduled = !0, queueMicrotask(() => {
        this.flushScheduled = !1, this.flush();
      })));
    }
    flush() {
      if (!this.isLoggerCreated || !this.buffer.length) return;
      const e = this.buffer;
      if (this.buffer = [], e.length <= rrr.maxBatchSize) this.doLog(e);else for (let n = 0; n < e.length; n += rrr.maxBatchSize) this.doLog(e.slice(n, n + rrr.maxBatchSize));
    }
    dispose() {
      this.flush(), super.dispose();
    }
    doLog(e) {
      this.channel.call("log", [this.file, e]);
    }
  };
o6b.maxBatchSize = 256;
var KCI = o6b,
  YCI = class extends at {
    constructor(t, e) {
      super(), e.call("setLogLevel", [t.getLogLevel()]), this._register(t.onDidChangeLogLevel(n => e.call("setLogLevel", [n]))), e.call("getRegisteredLoggers").then(n => {
        for (const i of n) t.registerLogger({
          ...i,
          resource: st.revive(i.resource)
        });
      }), this._register(e.listen("onDidChangeVisibility")(([n, i]) => t.setVisibility(st.revive(n), i))), this._register(e.listen("onDidChangeLoggers")(({
        added: n,
        removed: i
      }) => {
        for (const r of n) t.registerLogger({
          ...r,
          resource: st.revive(r.resource)
        });
        for (const r of i) t.deregisterLogger(r.resource);
      }));
    }
  };
E();
var a6b = "remote.defaultExtensionsIfInstalledLocally";
cz();
var l6b = "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$",
  WXi = class {
    constructor(t, e) {
      this.labelService = t, this.remoteAgentService = e, this.registerFormatters();
    }
    registerFormatters() {
      this.remoteAgentService.getEnvironment().then(t => {
        const e = t?.os || Hf,
          n = {
            label: "${path}",
            separator: e === Ju.Windows ? "\\" : "/",
            tildify: e !== Ju.Windows,
            normalizeDriveLetter: e === Ju.Windows,
            workspaceSuffix: ih ? void 0 : Mt.vscodeRemote
          };
        this.labelService.registerFormatter({
          scheme: Mt.vscodeRemote,
          formatting: n
        }), t && this.labelService.registerFormatter({
          scheme: Mt.vscodeUserData,
          formatting: n
        });
      });
    }
  };
WXi.ID = "workbench.contrib.remoteLabel", WXi = Ae([F(0, Kp), F(1, Fh)], WXi);
var fJc = class extends at {
  constructor(t, e, n) {
    super();
    const i = t.getConnection();
    i && (i.registerChannel("download", new zCI(e)), i.withChannel("logger", async r => this._register(new YCI(n, r))));
  }
};
fJc = Ae([F(0, Fh), F(1, Krn), F(2, gA)], fJc);
var GXi = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.fileService = t, this.dialogService = e, this.environmentService = n, this.contextService = i, this.fileDialogService = r, this.environmentService.remoteAuthority && s.getEnvironment().then(o => {
      o && this.validateRemoteWorkspace();
    });
  }
  async validateRemoteWorkspace() {
    const t = this.contextService.getWorkspace(),
      e = t.configuration ?? t.folders.at(0)?.uri;
    if (!e || (await this.fileService.exists(e))) return;
    if ((await this.dialogService.confirm({
      type: "warning",
      message: D(9008, null),
      detail: D(9009, null),
      primaryButton: D(9010, null)
    })).confirmed) return t.configuration ? this.fileDialogService.pickWorkspaceAndOpen({}) : this.fileDialogService.pickFolderAndOpen({});
  }
};
GXi.ID = "workbench.contrib.remoteInvalidWorkspaceDetector", GXi = Ae([F(0, Vr), F(1, ud), F(2, cs), F(3, kr), F(4, Zy), F(5, Fh)], GXi);
var XCI = Ui.as(gf.Workbench);
Wo(WXi.ID, WXi, Ho.BlockStartup), XCI.registerWorkbenchContribution(fJc, 3), Wo(GXi.ID, GXi, Ho.BlockStartup);
var QCI = !0;
if (QCI) {
  class t extends ln {
    constructor() {
      super({
        id: "workbench.action.triggerReconnect",
        title: xt(9054, "Connection: Trigger Reconnect"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(i) {
      hV.debugTriggerReconnection();
    }
  }
  class e extends ln {
    constructor() {
      super({
        id: "workbench.action.pauseSocketWriting",
        title: xt(9055, "Connection: Pause socket writing"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(i) {
      hV.debugPauseSocketWriting();
    }
  }
  Ht(t), Ht(e);
}
var c6b = {
  type: "string",
  enum: ["ui", "workspace"],
  enumDescriptions: [D(9011, null), D(9012, null)]
};
Ui.as(_p.Configuration).registerConfiguration({
  id: "remote",
  title: D(9013, null),
  type: "object",
  properties: {
    "remote.extensionKind": {
      type: "object",
      markdownDescription: D(9014, null),
      patternProperties: {
        [l6b]: {
          oneOf: [{
            type: "array",
            items: c6b
          }, c6b],
          default: ["ui"]
        }
      },
      default: {
        "pub.name": ["ui"]
      }
    },
    "remote.restoreForwardedPorts": {
      type: "boolean",
      markdownDescription: D(9015, null),
      default: !0
    },
    "remote.autoForwardPorts": {
      type: "boolean",
      markdownDescription: D(9016, null, "`#remote.autoForwardPortsSource#`"),
      default: !0
    },
    "remote.autoForwardPortsSource": {
      type: "string",
      markdownDescription: D(9017, null, "`#remote.autoForwardPorts#`", "`#remote.autoForwardPortsSource#`"),
      enum: ["process", "output", "hybrid"],
      enumDescriptions: [D(9018, null), D(9019, null), D(9020, null)],
      default: "process"
    },
    "remote.autoForwardPortsFallback": {
      type: "number",
      default: 20,
      markdownDescription: D(9021, null)
    },
    "remote.forwardOnOpen": {
      type: "boolean",
      description: D(9022, null),
      default: !0
    },
    "remote.portsAttributes": {
      type: "object",
      patternProperties: {
        "(^\\d+(-\\d+)?$)|(.+)": {
          type: "object",
          description: D(9023, null),
          properties: {
            onAutoForward: {
              type: "string",
              enum: ["notify", "openBrowser", "openBrowserOnce", "openPreview", "silent", "ignore"],
              enumDescriptions: [D(9024, null), D(9025, null), D(9026, null), D(9027, null), D(9028, null), D(9029, null)],
              description: D(9030, null),
              default: "notify"
            },
            elevateIfNeeded: {
              type: "boolean",
              description: D(9031, null),
              default: !1
            },
            label: {
              type: "string",
              description: D(9032, null),
              default: D(9033, null)
            },
            requireLocalPort: {
              type: "boolean",
              markdownDescription: D(9034, null),
              default: !1
            },
            protocol: {
              type: "string",
              enum: ["http", "https"],
              description: D(9035, null)
            }
          },
          default: {
            label: D(9036, null),
            onAutoForward: "notify"
          }
        }
      },
      markdownDescription: D(9037, null),
      defaultSnippets: [{
        body: {
          "${1:3000}": {
            label: "${2:Application}",
            onAutoForward: "openPreview"
          }
        }
      }],
      errorMessage: D(9038, null),
      additionalProperties: !1,
      default: {
        443: {
          protocol: "https"
        },
        8443: {
          protocol: "https"
        }
      }
    },
    "remote.otherPortsAttributes": {
      type: "object",
      properties: {
        onAutoForward: {
          type: "string",
          enum: ["notify", "openBrowser", "openPreview", "silent", "ignore"],
          enumDescriptions: [D(9039, null), D(9040, null), D(9041, null), D(9042, null), D(9043, null)],
          description: D(9044, null),
          default: "notify"
        },
        elevateIfNeeded: {
          type: "boolean",
          description: D(9045, null),
          default: !1
        },
        label: {
          type: "string",
          description: D(9046, null),
          default: D(9047, null)
        },
        requireLocalPort: {
          type: "boolean",
          markdownDescription: D(9048, null),
          default: !1
        },
        protocol: {
          type: "string",
          enum: ["http", "https"],
          description: D(9049, null)
        }
      },
      defaultSnippets: [{
        body: {
          onAutoForward: "ignore"
        }
      }],
      markdownDescription: D(9050, null, "`#remote.portsAttributes#`"),
      additionalProperties: !1
    },
    "remote.localPortHost": {
      type: "string",
      enum: ["localhost", "allInterfaces"],
      default: "localhost",
      description: D(9051, null)
    },
    [a6b]: {
      type: "array",
      markdownDescription: D(9052, null),
      default: Qw?.remoteDefaultExtensionsIfInstalledLocally || [],
      items: {
        type: "string",
        pattern: l6b,
        patternErrorMessage: D(9053, null)
      }
    }
  }
}), E(), sa(), To(), E(), Ve(), _le();
var qXi = class extends at {
  constructor(t, e) {
    super();
    const n = e.options?.tunnelProvider?.showPortCandidate;
    n && this._register(t.setCandidateFilter(async i => {
      const r = await Promise.all(i.map(o => n(o.host, o.port, o.detail ?? ""))),
        s = [];
      if (r.length !== i.length) return i;
      for (let o = 0; o < i.length; o++) r[o] && s.push(i[o]);
      return s;
    }));
  }
};
qXi.ID = "workbench.contrib.showPortCandidate", qXi = Ae([F(0, l3), F(1, wX)], qXi), E(), Lt(), PO(), Ve(), _le(), kc(), Sn(), Xi(), Vi();
var zXi = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.openerService = n;
    const o = e.options?.tunnelProvider?.tunnelFactory;
    if (o) {
      s.createKey(Rzi.key, !0);
      let a = e.options?.tunnelProvider?.features?.privacyOptions ?? [];
      e.options?.tunnelProvider?.features?.public && a.length === 0 && (a = [{
        id: "private",
        label: D(8946, null),
        themeIcon: "lock"
      }, {
        id: "public",
        label: D(8947, null),
        themeIcon: "eye"
      }]), this._register(t.setTunnelProvider({
        forwardPort: async (c, u) => {
          let d;
          try {
            d = o(c, u);
          } catch {
            r.trace("tunnelFactory: tunnel provider error");
          }
          if (!d) return;
          let h;
          try {
            h = await d;
          } catch (g) {
            return r.trace("tunnelFactory: tunnel provider promise error"), g instanceof Error ? g.message : void 0;
          }
          const p = h.localAddress.startsWith("http") ? h.localAddress : `http://${h.localAddress}`;
          return {
            tunnelRemotePort: h.remoteAddress.port,
            tunnelRemoteHost: h.remoteAddress.host,
            localAddress: await this.resolveExternalUri(p),
            privacy: h.privacy ?? (h.public ? xpe.Public : xpe.Private),
            protocol: h.protocol ?? lU.Http,
            dispose: async () => {
              await h.dispose();
            }
          };
        }
      }));
      const l = e.options?.tunnelProvider?.features ? {
        features: {
          elevation: !!e.options?.tunnelProvider?.features?.elevation,
          public: !!e.options?.tunnelProvider?.features?.public,
          privacyOptions: a,
          protocol: e.options?.tunnelProvider?.features?.protocol === void 0 ? !0 : !!e.options?.tunnelProvider?.features?.protocol
        }
      } : void 0;
      i.setTunnelInformation(l);
    }
  }
  async resolveExternalUri(t) {
    try {
      return (await this.openerService.resolveExternalUri(st.parse(t))).resolved.toString();
    } catch {
      return t;
    }
  }
};
zXi.ID = "workbench.contrib.tunnelFactory", zXi = Ae([F(0, e5), F(1, wX), F(2, oc), F(3, l3), F(4, Ni), F(5, Dr)], zXi), E(), Lt(), qn(), Sn(), Iv(), wr(), er(), ur(), kt(), jl(), na(), wg(), id(), Vi(), dk(), To(), kc(), Gu(), ds(), sb(), If(), rb(), Ve(), Eo(), ao(), g2(), nu(), qt(), US(), Xi(), Gs(), S9e(), Hqe(), Yi(), Ns(), f1();