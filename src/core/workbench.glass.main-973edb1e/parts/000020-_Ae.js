function _Ae(t) {
  switch (t) {
    case 1:
      return "trace";
    case 2:
      return "debug";
    case 3:
      return "info";
    case 4:
      return "warn";
    case 5:
      return "error";
    case 0:
      return "off";
  }
}
function LDo(t) {
  switch (t) {
    case 1:
      return {
        original: "Trace",
        value: D(2106, null)
      };
    case 2:
      return {
        original: "Debug",
        value: D(2107, null)
      };
    case 3:
      return {
        original: "Info",
        value: D(2108, null)
      };
    case 4:
      return {
        original: "Warning",
        value: D(2109, null)
      };
    case 5:
      return {
        original: "Error",
        value: D(2110, null)
      };
    case 0:
      return {
        original: "Off",
        value: D(2111, null)
      };
  }
}
function Wei(t) {
  switch (t) {
    case "trace":
      return 1;
    case "debug":
      return 2;
    case "info":
      return 3;
    case "warn":
      return 4;
    case "error":
      return 5;
    case "critical":
      return 5;
    case "off":
      return 0;
  }
}
var Ni,
  gA,
  af,
  Gei,
  umn,
  ODo,
  pgd,
  mgd,
  fgd,
  ggd,
  FDo,
  vgd,
  _gd,
  Xi = L({
    "log.js"() {
      "use strict";

      E(), Lt(), nT(), qt(), yy(), Ve(), hu(), Ri(), Rr(), Eo(), Sn(), Vi(), kt(), Ni = Qn("logService"), gA = Qn("loggerService"), af = (t => (t[t.Off = 0] = "Off", t[t.Trace = 1] = "Trace", t[t.Debug = 2] = "Debug", t[t.Info = 3] = "Info", t[t.Warning = 4] = "Warning", t[t.Error = 5] = "Error", t))(af || {}), Gei = 3, umn = class extends at {
        constructor() {
          super(...arguments), this.level = Gei, this._onDidChangeLogLevel = this._register(new Ze()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        setLevel(t) {
          this.level !== t && (this.level = t, this._onDidChangeLogLevel.fire(this.level));
        }
        getLevel() {
          return this.level;
        }
        checkLogLevel(t) {
          return NDo(this.level, t);
        }
        canLog(t) {
          return this._store.isDisposed ? !1 : this.checkLogLevel(t);
        }
      }, ODo = class extends umn {
        constructor(t) {
          super(), this.logAlways = t;
        }
        checkLogLevel(t) {
          return this.logAlways || super.checkLogLevel(t);
        }
        trace(t, ...e) {
          this.canLog(1) && this.log(1, cmn([t, ...e], !0));
        }
        debug(t, ...e) {
          this.canLog(2) && this.log(2, cmn([t, ...e]));
        }
        info(t, ...e) {
          this.canLog(3) && this.log(3, cmn([t, ...e]));
        }
        warn(t, ...e) {
          this.canLog(4) && this.log(4, cmn([t, ...e]));
        }
        error(t, ...e) {
          if (this.canLog(5)) if (t instanceof Error) {
            const n = Array.prototype.slice.call(arguments);
            n[0] = t.stack, this.log(5, cmn(n));
          } else this.log(5, cmn([t, ...e]));
        }
        flush() {}
      }, pgd = class extends umn {
        constructor(t = Gei, e = !0) {
          super(), this.useColors = e, this.setLevel(t);
        }
        trace(t, ...e) {
          this.canLog(1) && (this.useColors ? console.log("%cTRACE", "color: #888", t, ...e) : console.log(t, ...e));
        }
        debug(t, ...e) {
          this.canLog(2) && (this.useColors ? console.log("%cDEBUG", "background: #eee; color: #888", t, ...e) : console.log(t, ...e));
        }
        info(t, ...e) {
          this.canLog(3) && (this.useColors ? console.log("%c INFO", "color: #33f", t, ...e) : console.log(t, ...e));
        }
        warn(t, ...e) {
          this.canLog(4) && (this.useColors ? console.warn("%c WARN", "color: #993", t, ...e) : console.log(t, ...e));
        }
        error(t, ...e) {
          this.canLog(5) && (this.useColors ? console.error("%c  ERR", "color: #f33", t, ...e) : console.error(t, ...e));
        }
        flush() {}
      }, mgd = class extends umn {
        constructor(t, e = Gei) {
          super(), this.adapter = t, this.setLevel(e);
        }
        trace(t, ...e) {
          this.canLog(1) && this.adapter.log(1, [this.extractMessage(t), ...e]);
        }
        debug(t, ...e) {
          this.canLog(2) && this.adapter.log(2, [this.extractMessage(t), ...e]);
        }
        info(t, ...e) {
          this.canLog(3) && this.adapter.log(3, [this.extractMessage(t), ...e]);
        }
        warn(t, ...e) {
          this.canLog(4) && this.adapter.log(4, [this.extractMessage(t), ...e]);
        }
        error(t, ...e) {
          this.canLog(5) && this.adapter.log(5, [this.extractMessage(t), ...e]);
        }
        extractMessage(t) {
          return typeof t == "string" ? t : Gg(t, this.canLog(1));
        }
        flush() {}
      }, fgd = class extends umn {
        constructor(t) {
          super(), this.loggers = t, t.length && this.setLevel(t[0].getLevel());
        }
        setLevel(t) {
          for (const e of this.loggers) e.setLevel(t);
          super.setLevel(t);
        }
        trace(t, ...e) {
          for (const n of this.loggers) n.trace(t, ...e);
        }
        debug(t, ...e) {
          for (const n of this.loggers) n.debug(t, ...e);
        }
        info(t, ...e) {
          for (const n of this.loggers) n.info(t, ...e);
        }
        warn(t, ...e) {
          for (const n of this.loggers) n.warn(t, ...e);
        }
        error(t, ...e) {
          for (const n of this.loggers) n.error(t, ...e);
        }
        flush() {
          for (const t of this.loggers) t.flush();
        }
        dispose() {
          for (const t of this.loggers) t.dispose();
          super.dispose();
        }
      }, ggd = class extends at {
        constructor(t, e, n) {
          if (super(), this.logLevel = t, this.logsHome = e, this._loggers = new od(), this._onDidChangeLoggers = this._register(new Ze()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new Ze()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, n) for (const i of n) this._loggers.set(i.resource, {
            logger: void 0,
            info: i
          });
        }
        getLoggerEntry(t) {
          return Zo(t) ? [...this._loggers.values()].find(e => e.info.id === t) : this._loggers.get(t);
        }
        getLogger(t) {
          return this.getLoggerEntry(t)?.logger;
        }
        createLogger(t, e) {
          const n = this.toResource(t),
            i = Zo(t) ? t : e?.id ?? sR(n.toString()).toString(16);
          let r = this._loggers.get(n)?.logger;
          const s = e?.logLevel === "always" ? 1 : e?.logLevel;
          r || (r = this.doCreateLogger(n, s ?? this.getLogLevel(n) ?? this.logLevel, {
            ...e,
            id: i
          }));
          const o = {
            logger: r,
            info: {
              resource: n,
              id: i,
              logLevel: s,
              name: e?.name,
              hidden: e?.hidden,
              group: e?.group,
              extensionId: e?.extensionId,
              workspaceId: e?.workspaceId,
              when: e?.when
            }
          };
          return this.registerLogger(o.info), this._loggers.set(n, o), r;
        }
        toResource(t) {
          return Zo(t) ? js(this.logsHome, `${t}.log`) : t;
        }
        setLogLevel(t, e) {
          if (st.isUri(t)) {
            const n = t,
              i = e,
              r = this._loggers.get(n);
            r && i !== r.info.logLevel && (r.info.logLevel = i === this.logLevel ? void 0 : i, r.logger?.setLevel(i), this._loggers.set(r.info.resource, r), this._onDidChangeLogLevel.fire([n, i]));
          } else {
            this.logLevel = t;
            for (const [n, i] of this._loggers.entries()) this._loggers.get(n)?.info.logLevel === void 0 && i.logger?.setLevel(this.logLevel);
            this._onDidChangeLogLevel.fire(this.logLevel);
          }
        }
        setVisibility(t, e) {
          const n = this.getLoggerEntry(t);
          n && e !== !n.info.hidden && (n.info.hidden = !e, this._loggers.set(n.info.resource, n), this._onDidChangeVisibility.fire([n.info.resource, e]));
        }
        getLogLevel(t) {
          let e;
          return t && (e = this._loggers.get(t)?.info.logLevel), e ?? this.logLevel;
        }
        registerLogger(t) {
          const e = this._loggers.get(t.resource);
          e ? e.info.hidden !== t.hidden && this.setVisibility(t.resource, !t.hidden) : (this._loggers.set(t.resource, {
            info: t,
            logger: void 0
          }), this._onDidChangeLoggers.fire({
            added: [t],
            removed: []
          }));
        }
        deregisterLogger(t) {
          const e = this.toResource(t),
            n = this._loggers.get(e);
          n && (n.logger && n.logger.dispose(), this._loggers.delete(e), this._onDidChangeLoggers.fire({
            added: [],
            removed: [n.info]
          }));
        }
        *getRegisteredLoggers() {
          for (const t of this._loggers.values()) yield t.info;
        }
        getRegisteredLogger(t) {
          return this._loggers.get(t)?.info;
        }
        dispose() {
          this._loggers.forEach(t => t.logger?.dispose()), this._loggers.clear(), super.dispose();
        }
      }, FDo = class {
        constructor() {
          this._isDisposed = !1, this.onDidChangeLogLevel = new Ze().event;
        }
        get isDisposed() {
          return this._isDisposed;
        }
        setLevel(t) {}
        getLevel() {
          return 3;
        }
        trace(t, ...e) {}
        debug(t, ...e) {}
        info(t, ...e) {}
        warn(t, ...e) {}
        error(t, ...e) {}
        critical(t, ...e) {}
        dispose() {
          this._isDisposed = !0;
        }
        flush() {}
      }, vgd = class extends FDo {
        get vscodeService() {
          return this;
        }
      }, _gd = new pn("logLevel", _Ae(3));
    }
  }),
  oy,
  Mke,
  hb = L({
    "environment.js"() {
      "use strict";

      E(), kt(), oy = Qn("environmentService"), Mke = oy;
    }
  }),
  BDo,
  bgd = L({
    "editorPaneService.js"() {
      "use strict";

      E(), kt(), BDo = Qn("editorPaneService");
    }
  }),
  cs,
  ao = L({
    "environmentService.js"() {
      "use strict";

      E(), kt(), hb(), cs = oy;
    }
  });
function ygd(t) {
  const e = t;
  return !!e && typeof e.editorTypeId == "string";
}
function $Qy(t) {
  switch (t) {
    case 3:
      return 3;
    case 4:
      return 4;
  }
}
function Sgd(t) {
  switch (t) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 3:
      return 3;
    case 4:
      return 4;
  }
}
var gf,
  Ho,
  dmn,
  m9t,
  Wo,
  f9t,
  sa = L({
    "contributions.js"() {
      "use strict";

      E(), kt(), jp(), To(), Xn(), uP(), Xi(), hb(), hu(), Ve(), bgd(), ao(), (t => {
        t.Workbench = "workbench.contributions.kind";
      })(gf || (gf = {})), Ho = (t => (t[t.BlockStartup = 1] = "BlockStartup", t[t.BlockRestore = 2] = "BlockRestore", t[t.AfterRestored = 3] = "AfterRestored", t[t.Eventually = 4] = "Eventually", t[t.WindowEventually = 4] = "WindowEventually", t))(Ho || {}), dmn = class vgu extends at {
        constructor() {
          super(...arguments), this.isGlass = !1, this.contributionsByPhase = new Map(), this.contributionsByEditor = new Map(), this.contributionsById = new Map(), this.instancesById = new Map(), this.instanceDisposables = this._register(new Pt()), this.timingsByPhase = new Map(), this.pendingRestoredContributions = new df(), this.whenRestored = this.pendingRestoredContributions.p;
        }
        get timings() {
          return this.timingsByPhase;
        }
        registerWorkbenchContribution2(e, n, i, r) {
          const s = {
            id: e,
            ctor: n,
            disableInGlass: r?.disableInGlass,
            skipIdleQueue: r?.skipIdleQueue
          };
          this.instantiationService && this.lifecycleService && this.logService && this.environmentService && this.editorPaneService && (typeof i == "number" && this.lifecycleService.phase >= i || typeof e == "string" && ygd(i) && this.editorPaneService.didInstantiateEditorPane(i.editorTypeId)) ? this.safeCreateContribution(this.instantiationService, this.logService, this.environmentService, s, typeof i == "number" ? Sgd(i) : this.lifecycleService.phase, this.getDefaultInstantiationScope()) : (typeof i == "number" && G4t(this.contributionsByPhase, Sgd(i), []).push(s), typeof e == "string" && (this.contributionsById.has(e) ? console.error(`IWorkbenchContributionsRegistry#registerWorkbenchContribution(): Can't register multiple contributions with same id '${e}'`) : this.contributionsById.set(e, s), ygd(i) && G4t(this.contributionsByEditor, i.editorTypeId, []).push(s)));
        }
        registerWorkbenchContribution(e, n, i) {
          this.registerWorkbenchContribution2(void 0, e, $Qy(n), i);
        }
        getWorkbenchContribution(e) {
          if (this.instancesById.has(e)) return this.instancesById.get(e);
          const n = this.instantiationService,
            i = this.lifecycleService,
            r = this.logService,
            s = this.environmentService;
          if (!n || !i || !r || !s) throw new Error(`IWorkbenchContributionsRegistry#getContribution('${e}'): cannot be called before registry started`);
          const o = this.contributionsById.get(e);
          if (!o) throw new Error(`IWorkbenchContributionsRegistry#getContribution('${e}'): contribution with that identifier is unknown.`);
          i.phase < 3 && r.warn(`IWorkbenchContributionsRegistry#getContribution('${e}'): contribution instantiated before LifecyclePhase.Restored!`), this.safeCreateContribution(n, r, s, o, i.phase, this.getDefaultInstantiationScope());
          const a = this.instancesById.get(e);
          if (!a) throw new Error(`IWorkbenchContributionsRegistry#getContribution('${e}'): failed to create contribution.`);
          return a;
        }
        start(e) {
          const n = e.get(_n),
            i = e.get(Cp),
            r = e.get(Ni),
            s = e.get(oy),
            o = e.get(BDo),
            a = e.get(cs);
          this.isGlass = !!a.isGlass;
          const l = !a.isGlass || a.glassWorkspaceRole === "rootWorkspace";
          l && (this.instantiationService = n, this.lifecycleService = i, this.logService = r, this.environmentService = s, this.editorPaneService = o);
          const c = this.createInstantiationScope(i);
          for (const u of [1, 2, 3, 4]) u === 4 && !l || this.instantiateByPhase(n, i, r, s, u, c);
          for (const u of this.contributionsByEditor.keys()) o.didInstantiateEditorPane(u) && this.onEditor(u, n, i, r, s, c);
          c.trackPendingWork(o.onWillInstantiateEditorPane(u => this.onEditor(u.typeId, n, i, r, s, c)));
        }
        getDefaultInstantiationScope() {
          return {
            registerInstance: (e, n) => {
              Cke(e) && this.instanceDisposables.add(e);
            },
            trackPendingWork: e => {
              this.instanceDisposables.add(e);
            },
            markRestoredComplete: () => this.signalRestoredComplete()
          };
        }
        createInstantiationScope(e) {
          if (this.isGlass) {
            const n = new Pt();
            this.instanceDisposables.add(n), n.add(e.onDidShutdown(() => {
              n.dispose();
            }));
            const i = r => {
              if (n.isDisposed) {
                r.dispose();
                return;
              }
              n.add(r);
            };
            return {
              registerInstance: (r, s) => {
                Cke(r) && i(r), s !== void 0 && i(On(() => {
                  this.instancesById.get(s) === r && this.instancesById.delete(s);
                }));
              },
              trackPendingWork: i,
              markRestoredComplete: () => this.signalRestoredComplete(),
              isDisposed: () => n.isDisposed || e.willShutdown
            };
          }
          return this._register(e.onDidShutdown(() => {
            this.instanceDisposables.clear();
          })), this.getDefaultInstantiationScope();
        }
        signalRestoredComplete() {
          this.pendingRestoredContributions.isSettled || this.pendingRestoredContributions.complete(void 0);
        }
        onEditor(e, n, i, r, s, o) {
          const a = this.contributionsByEditor.get(e);
          if (a) {
            this.contributionsByEditor.delete(e);
            for (const l of a) this.safeCreateContribution(n, r, s, l, i.phase, o);
          }
        }
        instantiateByPhase(e, n, i, r, s, o) {
          n.phase >= s ? this.doInstantiateByPhase(e, i, r, s, o) : n.when(s).then(() => {
            if (!o.isDisposed?.()) return this.doInstantiateByPhase(e, i, r, s, o);
          });
        }
        shouldRetainPhaseList(e) {
          return this.isGlass && e === 3;
        }
        async doInstantiateByPhase(e, n, i, r, s) {
          const o = this.contributionsByPhase.get(r);
          if (o) switch (this.shouldRetainPhaseList(r) || this.contributionsByPhase.delete(r), r) {
            case 1:
            case 2:
              {
                ad(`code/willCreateWorkbenchContributions/${r}`);
                for (const a of o) this.safeCreateContribution(e, n, i, a, r, s);
                ad(`code/didCreateWorkbenchContributions/${r}`);
                break;
              }
            case 3:
            case 4:
              {
                let a = o;
                if (r === 4) {
                  a = [];
                  for (const l of o) l.skipIdleQueue ? this.safeCreateContribution(e, n, i, l, r, s) : a.push(l);
                  await this.pendingRestoredContributions.p;
                }
                this.doInstantiateWhenIdle(a, e, n, i, r, s);
                break;
              }
          }
        }
        doInstantiateWhenIdle(e, n, i, r, s, o) {
          ad(`code/willCreateWorkbenchContributions/${s}`);
          let a = 0;
          const l = s === 4 ? 3e3 : 500,
            c = u => {
              for (; a < e.length;) {
                const d = e[a++];
                if (this.safeCreateContribution(n, i, r, d, s, o), u.timeRemaining() < 1) {
                  o.trackPendingWork(mAe(c, l));
                  break;
                }
              }
              a === e.length && (ad(`code/didCreateWorkbenchContributions/${s}`), s === 3 && o.markRestoredComplete());
            };
          o.trackPendingWork(mAe(c, l));
        }
        safeCreateContribution(e, n, i, r, s, o) {
          if (typeof r.id == "string" && this.instancesById.has(r.id) || r.disableInGlass && this.isGlass || o.isDisposed?.()) return;
          const a = Date.now();
          try {
            typeof r.id == "string" && ad(`code/willCreateWorkbenchContribution/${s}/${r.id}`);
            const l = e.createInstance(r.ctor);
            typeof r.id == "string" && (this.instancesById.set(r.id, l), this.contributionsById.delete(r.id)), o.registerInstance(l, r.id);
          } catch (l) {
            n.error(`Unable to create workbench contribution '${r.id ?? r.ctor.name}'.`, l);
          } finally {
            typeof r.id == "string" && ad(`code/didCreateWorkbenchContribution/${s}/${r.id}`);
          }
          if (typeof r.id == "string" || !i.isBuilt) {
            const l = Date.now() - a;
            if (l > (s < 3 ? vgu.BLOCK_BEFORE_RESTORE_WARN_THRESHOLD : vgu.BLOCK_AFTER_RESTORE_WARN_THRESHOLD) && n.warn(`Creation of workbench contribution '${r.id ?? r.ctor.name}' took ${l}ms.`), typeof r.id == "string") {
              let c = this.timingsByPhase.get(s);
              c || (c = [], this.timingsByPhase.set(s, c)), c.push([r.id, l]);
            }
          }
        }
      }, dmn.INSTANCE = new dmn(), dmn.BLOCK_BEFORE_RESTORE_WARN_THRESHOLD = 20, dmn.BLOCK_AFTER_RESTORE_WARN_THRESHOLD = 100, m9t = dmn, Wo = m9t.INSTANCE.registerWorkbenchContribution2.bind(m9t.INSTANCE), f9t = m9t.INSTANCE.getWorkbenchContribution.bind(m9t.INSTANCE), Ui.add(gf.Workbench, m9t.INSTANCE);
    }
  }),
  qp,
  US = L({
    "descriptors.js"() {
      "use strict";

      E(), qp = class {
        constructor(t, e = [], n = !1, i = !1) {
          this.ctor = t, this.staticArguments = e, this.supportsDelayedInstantiation = n, this.supportsLazyInstantiation = i;
        }
      };
    }
  });
function Cn(t, e, n, i) {
  e instanceof qp || (e = new qp(e, [], !!n, n === 2)), UDo.push([t, e]), i === 1 && jDo.add(t);
}
function kgd() {
  return UDo;
}
function wgd() {
  return jDo;
}
var UDo,
  jDo,
  Un = L({
    "extensions.js"() {
      "use strict";

      E(), US(), UDo = [], jDo = new Set();
    }
  });
function Xyr(t) {
  return t.unshift("[Statsig]"), t;
}
var Cgd,
  Tgd,
  Egd,
  Igd,
  hmn,
  $Do,
  r2,
  Bde = L({
    "Log.js"() {
      "use strict";

      E(), Cgd = " DEBUG ", Tgd = "  INFO ", Egd = "  WARN ", Igd = " ERROR ", hmn = {
        None: 0,
        Error: 1,
        Warn: 2,
        Info: 3,
        Debug: 4
      }, $Do = class tnr {
        static info(...e) {
          tnr.level >= hmn.Info && console.info(Tgd, ...Xyr(e));
        }
        static debug(...e) {
          tnr.level >= hmn.Debug && console.debug(Cgd, ...Xyr(e));
        }
        static warn(...e) {
          tnr.level >= hmn.Warn && console.warn(Egd, ...Xyr(e));
        }
        static error(...e) {
          tnr.level >= hmn.Error && console.error(Igd, ...Xyr(e));
        }
      }, $Do.level = hmn.Warn, r2 = $Do;
    }
  }),
  hbt,
  HDo,
  xgd,
  g9t,
  WDo,
  GDo,
  qDo,
  pmn,
  pbt = L({
    "$_StatsigGlobal.js"() {
      "use strict";

      E(), Bde(), hbt = () => {
        try {
          return typeof __STATSIG__ < "u" ? __STATSIG__ : pmn;
        } catch {
          return pmn;
        }
      }, HDo = t => hbt()[t], xgd = t => {
        const e = hbt();
        return t ? e.instances && e.instances[t] : (e.instances && Object.keys(e.instances).length > 1 && r2.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key."), e.firstInstance);
      }, g9t = "__STATSIG__", WDo = typeof window < "u" ? window : {}, GDo = typeof global < "u" ? global : {}, qDo = typeof globalThis < "u" ? globalThis : {}, pmn = WDo[g9t] ?? GDo[g9t] ?? qDo[g9t] ?? {
        instance: xgd
      }, WDo[g9t] = pmn, GDo[g9t] = pmn, qDo[g9t] = pmn;
    }
  });
function mmn(t, e, n, i) {
  return {
    key: n,
    action: e,
    step: i,
    timestamp: Date.now(),
    ...t
  };
}
function HQy(t, e) {
  return {
    eventName: Agd,
    user: t,
    value: null,
    metadata: e,
    time: Date.now()
  };
}
function fmn(t, e) {
  const n = qei.get(t) ?? [];
  n.push(e), qei.set(t, n);
}
function zDo(t, e) {
  if (e in t) return t[e];
}
var qei,
  Qyr,
  Zyr,
  Agd,
  bAe,
  VDo = L({
    "Diagnostics.js"() {
      "use strict";

      E(), qei = new Map(), Qyr = "start", Zyr = "end", Agd = "statsig::diagnostics", bAe = {
        _getMarkers: t => qei.get(t),
        _markInitOverallStart: t => {
          fmn(t, mmn({}, Qyr, "overall"));
        },
        _markInitOverallEnd: (t, e, n) => {
          fmn(t, mmn({
            success: e,
            error: e ? void 0 : {
              name: "InitializeError",
              message: "Failed to initialize"
            },
            evaluationDetails: n
          }, Zyr, "overall"));
        },
        _markInitNetworkReqStart: (t, e) => {
          fmn(t, mmn(e, Qyr, "initialize", "network_request"));
        },
        _markInitNetworkReqEnd: (t, e) => {
          fmn(t, mmn(e, Zyr, "initialize", "network_request"));
        },
        _markInitProcessStart: t => {
          fmn(t, mmn({}, Qyr, "initialize", "process"));
        },
        _markInitProcessEnd: (t, e) => {
          fmn(t, mmn(e, Zyr, "initialize", "process"));
        },
        _clearMarkers: t => {
          qei.delete(t);
        },
        _formatError(t) {
          if (t && typeof t == "object") return {
            code: zDo(t, "code"),
            name: zDo(t, "name"),
            message: zDo(t, "message")
          };
        },
        _getDiagnosticsData(t, e, n, i) {
          return {
            success: t?.ok === !0,
            statusCode: t?.status,
            sdkRegion: t?.headers?.get("x-statsig-region"),
            isDelta: n.includes('"is_delta":true') === !0 ? !0 : void 0,
            attempt: e,
            error: bAe._formatError(i)
          };
        },
        _enqueueDiagnosticsEvent(t, e, n, i) {
          const r = bAe._getMarkers(n);
          if (r == null || r.length <= 0) return -1;
          const s = r[r.length - 1].timestamp - r[0].timestamp;
          bAe._clearMarkers(n);
          const o = HQy(t, {
            context: "initialize",
            markers: r.slice(),
            statsigOptions: i
          });
          return e.enqueue(o), s;
        }
      };
    }
  });
function Rgd(t) {
  return Array.isArray(t) ? "array" : typeof t;
}
function Pgd(t, e) {
  const n = i => Array.isArray(i) ? "array" : i === null ? "null" : typeof i;
  return n(t) === n(e);
}
var KDo = L({
    "TypingUtils.js"() {
      "use strict";

      E();
    }
  }),
  mbt,
  YDo,
  XDo,
  gmn = L({
    "Hashing.js"() {
      "use strict";

      E(), KDo(), mbt = t => {
        let e = 0;
        for (let n = 0; n < t.length; n++) {
          const i = t.charCodeAt(n);
          e = (e << 5) - e + i, e = e & e;
        }
        return String(e >>> 0);
      }, YDo = (t, e) => mbt(JSON.stringify(XDo(t, e))), XDo = (t, e) => {
        if (t == null) return null;
        const n = Object.keys(t).sort(),
          i = {};
        return n.forEach(r => {
          const s = t[r];
          if (e === 0 || Rgd(s) !== "object") {
            i[r] = s;
            return;
          }
          i[r] = XDo(s, e != null ? e - 1 : e);
        }), i;
      };
    }
  });
function Mgd(t, e, n) {
  if (n) return n(t, e);
  const i = e && e.customIDs ? e.customIDs : {},
    r = [`uid:${e?.userID ?? ""}`, `cids:${Object.keys(i).sort((s, o) => s.localeCompare(o)).map(s => `${s}-${i[s]}`).join(",")}`, `k:${t}`];
  return mbt(r.join("|"));
}
function Jyr(t, e, n) {
  return e ? Mgd(t, e, n) : mbt(`k:${t}`);
}
var e1r = L({
    "CacheKey.js"() {
      "use strict";

      E(), gmn();
    }
  }),
  Dke,
  Dgd,
  ttt,
  t1r = L({
    "NetworkConfig.js"() {
      "use strict";

      E(), Dke = {
        _initialize: "initialize",
        _rgstr: "rgstr",
        _download_config_specs: "download_config_specs"
      }, Dgd = {
        [Dke._rgstr]: "https://prodregistryv2.org/v1",
        [Dke._initialize]: "https://featureassets.org/v1",
        [Dke._download_config_specs]: "https://api.statsigcdn.com/v1"
      }, ttt = {
        EventCount: "ec",
        SdkKey: "k",
        SdkType: "st",
        SdkVersion: "sv",
        Time: "t",
        SessionID: "sid",
        StatsigEncoded: "se",
        IsGzipped: "gz"
      };
    }
  }),
  v9t,
  n1r,
  zei,
  i1r,
  Ngd,
  Lgd,
  Ogd,
  _9t = L({
    "SafeJs.js"() {
      "use strict";

      E(), v9t = () => typeof window < "u" ? window : null, n1r = () => v9t()?.document ?? null, zei = () => {
        if (n1r() !== null) return !1;
        const t = typeof process < "u" && process.versions != null && process.versions.node != null;
        return typeof EdgeRuntime == "string" || t;
      }, i1r = (t, e) => {
        const n = v9t();
        typeof n?.addEventListener == "function" && n.addEventListener(t, e);
      }, Ngd = (t, e) => {
        const n = n1r();
        typeof n?.addEventListener == "function" && n.addEventListener(t, e);
      }, Lgd = () => {
        try {
          return v9t()?.location.href.split(/[?#]/)[0];
        } catch {
          return;
        }
      }, Ogd = () => {
        const t = v9t();
        return t && "onpagehide" in t ? "pagehide" : "beforeunload";
      };
    }
  });
function r1r(t, e) {
  return t.map(n => typeof n == "string" ? (e ?? {})[n] : n).filter(n => n != null);
}
var QDo,
  ZDo,
  JDo,
  s1r,
  Fgd,
  Bgd,
  e3o,
  Ugd,
  jgd,
  $gd = L({
    "StatsigEvent.js"() {
      "use strict";

      E(), QDo = "statsig::config_exposure", ZDo = "statsig::gate_exposure", JDo = "statsig::layer_exposure", s1r = (t, e, n, i, r) => (n.bootstrapMetadata && (i.bootstrapMetadata = n.bootstrapMetadata), {
        eventName: t,
        user: e,
        value: null,
        metadata: jgd(n, i),
        secondaryExposures: r,
        time: Date.now()
      }), Fgd = ({
        eventName: t
      }) => t === ZDo || t === QDo || t === JDo, Bgd = (t, e, n) => {
        const i = {
          gate: e.name,
          gateValue: String(e.value),
          ruleID: e.ruleID
        };
        return e.__evaluation?.version != null && (i.configVersion = e.__evaluation.version), s1r(ZDo, t, e.details, i, r1r(e.__evaluation?.secondary_exposures ?? [], n));
      }, e3o = (t, e, n) => {
        const i = {
          config: e.name,
          ruleID: e.ruleID
        };
        return e.__evaluation?.version != null && (i.configVersion = e.__evaluation.version), e.__evaluation?.passed != null && (i.rulePassed = String(e.__evaluation.passed)), s1r(QDo, t, e.details, i, r1r(e.__evaluation?.secondary_exposures ?? [], n));
      }, Ugd = (t, e, n, i) => {
        const r = e.__evaluation,
          s = r?.explicit_parameters?.includes(n) === !0;
        let o = "",
          a = r?.undelegated_secondary_exposures ?? [];
        s && (o = r.allocated_experiment_name ?? "", a = r.secondary_exposures ?? []);
        const l = e.__evaluation?.parameter_rule_ids,
          c = {
            config: e.name,
            parameterName: n,
            ruleID: l?.[n] ?? e.ruleID,
            allocatedExperiment: o,
            isExplicitParameter: String(s)
          };
        return e.__evaluation?.version != null && (c.configVersion = e.__evaluation.version), s1r(JDo, t, e.details, c, r1r(a, i));
      }, jgd = (t, e) => (e.reason = t.reason, t.lcut && (e.lcut = String(t.lcut)), t.receivedAt && (e.receivedAt = String(t.receivedAt)), e);
    }
  }),
  fbt,
  t3o,
  Vei = L({
    "StatsigOptionsCommon.js"() {
      "use strict";

      E(), fbt = {
        Disabled: "d",
        Enabled: "e",
        Forced: "f"
      }, t3o = {
        disabled: "disabled",
        browserOnly: "browser-only",
        always: "always"
      };
    }
  });
function Hgd(t) {
  try {
    return t();
  } catch (e) {
    if (e instanceof Error && e.name === "SecurityError") return y8._setProvider(a1r), null;
    if (e instanceof Error && e.name === "QuotaExceededError") {
      const i = y8.getAllKeys().filter(r => r.startsWith("statsig."));
      e.message = `${e.message}. Statsig Keys: ${i.length}`;
    }
    throw e;
  }
}
function Kei(t) {
  const e = y8.getItem(t);
  return JSON.parse(e ?? "null");
}
function o1r(t, e) {
  y8.setItem(t, JSON.stringify(e));
}