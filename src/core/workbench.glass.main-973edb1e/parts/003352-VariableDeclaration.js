var BHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.inspectContextKeys",
        title: xt(2991, "Inspect Context Keys"),
        category: Zi.Developer,
        f1: !0
      });
    }
    run(t) {
      const e = t.get(Dr),
        n = new Pt(),
        i = mP(void 0, void 0, n);
      soe("*", "cursor: crosshair !important;", i);
      const r = document.createElement("div"),
        s = bE();
      s.body.appendChild(r), n.add(On(() => r.remove())), r.style.position = "absolute", r.style.pointerEvents = "none", r.style.backgroundColor = "rgba(255, 0, 0, 0.5)", r.style.zIndex = "1000";
      const o = n.add(new Yf(s, "mousemove", !0));
      n.add(o.event(c => {
        const u = c.target,
          d = Ox(u);
        r.style.top = `${d.top}px`, r.style.left = `${d.left}px`, r.style.width = `${d.width}px`, r.style.height = `${d.height}px`;
      }));
      const a = n.add(new Yf(s, "mousedown", !0));
      sn.once(a.event)(c => {
        c.preventDefault(), c.stopPropagation();
      }, null, n);
      const l = n.add(new Yf(s, "mouseup", !0));
      sn.once(l.event)(c => {
        c.preventDefault(), c.stopPropagation();
        const u = e.getContext(c.target);
        console.log(u.collectAllValues()), Bc(n);
      }, null, n);
    }
  },
  UHE = class Xir extends ln {
    constructor() {
      super({
        id: "workbench.action.toggleScreencastMode",
        title: xt(2992, "Toggle Screencast Mode"),
        category: Zi.Developer,
        f1: !0
      });
    }
    run(e) {
      if (Xir.disposable) {
        Xir.disposable.dispose(), Xir.disposable = void 0;
        return;
      }
      const n = e.get(WI),
        i = e.get(fi),
        r = e.get(Nl),
        s = e.get(yV),
        o = new Pt(),
        a = n.activeContainer,
        l = gr(a, wi(".screencast-mouse"));
      o.add(On(() => l.remove()));
      const c = gr(a, wi(".screencast-keyboard"));
      o.add(On(() => c.remove()));
      const u = o.add(new Ze()),
        d = o.add(new Ze()),
        h = o.add(new Ze());
      function p(j, $) {
        $.add($.add(new Yf(j, "mousedown", !0)).event(H => u.fire(H))), $.add($.add(new Yf(j, "mouseup", !0)).event(H => d.fire(H))), $.add($.add(new Yf(j, "mousemove", !0)).event(H => h.fire(H)));
      }
      for (const {
        window: j,
        disposables: $
      } of qte()) p(n.getContainer(j), $);
      o.add(kW(({
        window: j,
        disposables: $
      }) => p(n.getContainer(j), $))), o.add(n.onDidChangeActiveContainer(() => {
        n.activeContainer.appendChild(l), n.activeContainer.appendChild(c);
      }));
      const f = () => {
        l.style.borderColor = hs.fromHex(i.getValue("screencastMode.mouseIndicatorColor")).toString();
      };
      let g;
      const _ = () => {
        g = R1(i.getValue("screencastMode.mouseIndicatorSize") || 20, 20, 100), l.style.height = `${g}px`, l.style.width = `${g}px`;
      };
      f(), _(), o.add(u.event(j => {
        l.style.top = `${j.clientY - g / 2}px`, l.style.left = `${j.clientX - g / 2}px`, l.style.display = "block", l.style.transform = "scale(1)", l.style.transition = "transform 0.1s";
        const $ = h.event(H => {
          l.style.top = `${H.clientY - g / 2}px`, l.style.left = `${H.clientX - g / 2}px`, l.style.transform = `scale(${.8})`;
        });
        sn.once(d.event)(() => {
          l.style.display = "none", $.dispose();
        });
      }));
      const b = () => {
          c.style.fontSize = `${R1(i.getValue("screencastMode.fontSize") || 56, 20, 100)}px`;
        },
        y = () => {
          c.style.bottom = `${R1(i.getValue("screencastMode.verticalOffset") || 0, 0, 90)}%`;
        };
      let S;
      const k = () => {
        S = R1(i.getValue("screencastMode.keyboardOverlayTimeout") || 800, 500, 5e3);
      };
      b(), y(), k(), o.add(i.onDidChangeConfiguration(j => {
        j.affectsConfiguration("screencastMode.verticalOffset") && y(), j.affectsConfiguration("screencastMode.fontSize") && b(), j.affectsConfiguration("screencastMode.keyboardOverlayTimeout") && k(), j.affectsConfiguration("screencastMode.mouseIndicatorColor") && f(), j.affectsConfiguration("screencastMode.mouseIndicatorSize") && _();
      }));
      const w = o.add(new Ze()),
        T = o.add(new Ze()),
        I = o.add(new Ze()),
        A = o.add(new Ze());
      function P(j, $) {
        $.add($.add(new Yf(j, "keydown", !0)).event(H => w.fire(H))), $.add($.add(new Yf(j, "compositionstart", !0)).event(H => T.fire(H))), $.add($.add(new Yf(j, "compositionupdate", !0)).event(H => I.fire(H))), $.add($.add(new Yf(j, "compositionend", !0)).event(H => A.fire(H)));
      }
      for (const {
        window: j,
        disposables: $
      } of qte()) P(j, $);
      o.add(kW(({
        window: j,
        disposables: $
      }) => P(j, $)));
      let M = 0,
        N,
        O = !1;
      const U = new Wu(() => {
        c.textContent = "", N = void 0, M = 0;
      }, S);
      o.add(T.event(j => {
        O = !0;
      })), o.add(I.event(j => {
        j.data && O ? (M > 20 && (c.innerText = "", M = 0), N = N ?? gr(c, wi("span.key")), N.textContent = j.data) : O && (c.innerText = "", gr(c, wi("span.key", {}, "Backspace"))), U.schedule();
      })), o.add(A.event(j => {
        N = void 0, M++;
      })), o.add(w.event(j => {
        if (j.key === "Process" || /[\uac00-\ud787\u3131-\u314e\u314f-\u3163\u3041-\u3094\u30a1-\u30f4\u30fc\u3005\u3006\u3024\u4e00-\u9fa5]/u.test(j.key)) {
          j.code === "Backspace" || j.code.includes("Key") ? O = !0 : (N = void 0, O = !1), U.schedule();
          return;
        }
        if (j.isComposing) return;
        const $ = i.getValue("screencastMode.keyboardOptions"),
          H = new tv(j),
          W = r.softDispatch(H, H.target);
        if (W.kind === 2 && W.commandId && !($.showSingleEditorCursorMoves ?? !0) && ["cursorLeft", "cursorRight", "cursorUp", "cursorDown"].includes(W.commandId)) return;
        (H.ctrlKey || H.altKey || H.metaKey || H.shiftKey || M > 20 || H.keyCode === Xe.Backspace || H.keyCode === Xe.Escape || H.keyCode === Xe.UpArrow || H.keyCode === Xe.DownArrow || H.keyCode === Xe.LeftArrow || H.keyCode === Xe.RightArrow) && (c.innerText = "", M = 0);
        const z = r.resolveKeyboardEvent(H),
          K = this._isKbFound(W) && W.commandId ? this.getCommandDetails(W.commandId, s) : void 0;
        let G = K?.title,
          Y = z.getLabel();
        if (K && (($.showCommandGroups ?? !1) && K.category && (G = `${K.category}: ${G} `), this._isKbFound(W) && W.commandId)) {
          const Q = r.lookupKeybindings(W.commandId).filter(X => X.getLabel()?.endsWith(Y ?? ""));
          Q.length > 0 && (Y = Q[Q.length - 1].getLabel());
        }
        ($.showCommands ?? !0) && G && gr(c, wi("span.title", {}, `${G} `)), (($.showKeys ?? !0) || ($.showKeybindings ?? !0) && this._isKbFound(W)) && (Y = Y?.replace("UpArrow", "\u2191")?.replace("DownArrow", "\u2193")?.replace("LeftArrow", "\u2190")?.replace("RightArrow", "\u2192"), gr(c, wi("span.key", {}, Y ?? ""))), M++, U.schedule();
      })), Xir.disposable = o;
    }
    _isKbFound(e) {
      return e.kind === 2;
    }
    getCommandDetails(e, n) {
      const i = Gi.getCommand(e);
      if (i) return {
        title: typeof i.title == "string" ? i.title : i.title.value,
        category: i.category ? typeof i.category == "string" ? i.category : i.category.value : void 0
      };
      const r = n.getCommand(e);
      if (r && r.metadata?.description) return {
        title: typeof r.metadata.description == "string" ? r.metadata.description : r.metadata.description.value
      };
    }
  },
  jHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.logStorage",
        title: xt(2993, "Log Storage Database Contents"),
        category: Zi.Developer,
        f1: !0
      });
    }
    run(t) {
      const e = t.get(yi),
        n = t.get(ud);
      e.log(), n.info(D(2952, null), D(2953, null));
    }
  },
  $HE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.logWorkingCopies",
        title: xt(2994, "Log Working Copies"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(i5),
        n = t.get(mme),
        i = t.get(Ni),
        r = t.get(KT),
        s = await n.getBackups(),
        o = ["", "[Working Copies]", ...(e.workingCopies.length > 0 ? e.workingCopies.map(a => `${a.isDirty() ? "\u25CF " : ""}${a.resource.toString(!0)} (typeId: ${a.typeId || "<no typeId>"})`) : ["<none>"]), "", "[Backups]", ...(s.length > 0 ? s.map(a => `${a.resource.toString(!0)} (typeId: ${a.typeId || "<no typeId>"})`) : ["<none>"])];
      i.info(o.join(`
`)), r.showChannel(NKs, !0);
    }
  },
  BSb = class vmy extends ln {
    constructor() {
      super({
        id: "workbench.action.removeLargeStorageDatabaseEntries",
        title: xt(2995, "Remove Large Storage Database Entries..."),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(e) {
      const n = e.get(yi),
        i = e.get(Pl),
        r = e.get(O0),
        s = e.get(ud),
        o = e.get(oy),
        a = [];
      for (const d of [-1, 0, 1]) if (!(d === 0 && r.currentProfile.isDefault)) for (const h of [1, 0]) for (const p of n.keys(d, h)) {
        const f = n.get(p, d);
        f && (!o.isBuilt || f.length > vmy.SIZE_THRESHOLD) && a.push({
          key: p,
          scope: d,
          target: h,
          size: f.length,
          label: p,
          description: _A.formatSize(f.length),
          detail: D(2954, null, D(d === -1 ? 2955 : d === 0 ? 2956 : 2957, null), D(h === 1 ? 2958 : 2959, null))
        });
      }
      a.sort((d, h) => h.size - d.size);
      const l = await new Promise(d => {
        const h = new Pt(),
          p = h.add(i.createQuickPick());
        p.items = a, p.canSelectMany = !0, p.ok = !1, p.customButton = !0, p.hideCheckAll = !0, p.customLabel = D(2960, null), p.placeholder = D(2961, null), a.length === 0 && (p.description = D(2962, null)), p.show(), h.add(p.onDidCustom(() => {
          d(p.selectedItems), p.hide();
        })), h.add(p.onDidHide(() => h.dispose()));
      });
      if (l.length === 0) return;
      const {
        confirmed: c
      } = await s.confirm({
        type: "warning",
        message: D(2963, null),
        detail: D(2964, null, l.map(d => d.label).join(`
`)),
        primaryButton: D(2965, null)
      });
      if (!c) return;
      const u = new Set();
      for (const d of l) n.remove(d.key, d.scope), u.add(d.scope);
      for (const d of u) await n.optimize(d);
    }
  };
BSb.SIZE_THRESHOLD = 1024 * 16;
var HHE = BSb,
  WHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.clearStatsigCache",
        title: xt(2996, "Clear Statsig Cache"),
        category: Zi.Developer,
        f1: !0,
        precondition: ch
      });
    }
    run(t) {
      const e = t.get(yi),
        n = t.get($r);
      e.remove("workbench.experiments.statsigBootstrap", -1), n.info(D(2966, null));
    }
  },
  GHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.injectCursorSocketFailure",
        title: xt(2998, "Inject cursor-socket failure"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      const e = t.get(sr),
        n = t.get($r),
        i = await e.executeCommand("cursorSocket.injectFailure"),
        r = i?.destroyedClientSockets ?? 0,
        s = i?.destroyedServerConnections ?? 0;
      n.notify({
        severity: ii.Info,
        message: D(2968, null, r, s)
      });
    }
  },
  qHE = class extends ln {
    constructor() {
      super({
        id: "cursor.dev.crashExtensionHost",
        title: xt(2999, "Crash Extension Host (with slow recovery)"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      const e = t.get(nd),
        n = t.get($r),
        i = await e.crashLocalExtensionHostsForDev();
      if (i.length === 0) {
        n.notify({
          severity: ii.Warning,
          message: D(2969, null)
        });
        return;
      }
      n.notify({
        severity: ii.Info,
        message: D(2970, null, i.join(", "))
      });
    }
  },
  zHE = class extends ln {
    constructor() {
      super({
        id: "cursor.dev.crashRemoteExtensionHost",
        title: xt(3e3, "Crash Remote Extension Host (with slow recovery)"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      const e = t.get(nd),
        n = t.get($r),
        i = await e.crashRemoteExtensionHostsForDev();
      if (i.length === 0) {
        n.notify({
          severity: ii.Warning,
          message: D(2971, null)
        });
        return;
      }
      n.notify({
        severity: ii.Info,
        message: D(2972, null, i.join(", "))
      });
    }
  },
  VHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.simulatePermanentRemoteDisconnect",
        title: xt(3001, "Connection: Simulate Permanent Disconnect"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      const e = t.get(Fh),
        n = t.get($r),
        i = e.getConnection();
      if (!i) {
        n.notify({
          severity: ii.Warning,
          message: D(2973, null)
        });
        return;
      }
      hV.debugTriggerPermanentDisconnect(i.remoteAuthority), n.notify({
        severity: ii.Info,
        message: D(2974, null)
      });
    }
  },
  KHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.simulateRemoteConnectionDrop",
        title: xt(3002, "Connection: Simulate Connection Drop (transient)"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm)
      });
    }
    async run(t) {
      const e = t.get(Fh),
        n = t.get($r),
        i = e.getConnection();
      if (!i) {
        n.notify({
          severity: ii.Warning,
          message: D(2975, null)
        });
        return;
      }
      hV.debugTriggerConnectionDrop(i.remoteAuthority), n.notify({
        severity: ii.Info,
        message: D(2976, null)
      });
    }
  };
function YHE(t) {
  const e = Object.keys(EAe),
    n = [],
    i = [];
  for (const h of e) {
    const p = t.checkFeatureGate(h, {
        disableExposureLog: !0
      }),
      f = t.hasFeatureFlagOverride(h),
      g = EAe[h],
      _ = {
        name: h,
        hasOverride: f,
        isClient: g.client,
        default: g.default
      };
    p ? n.push(_) : i.push(_);
  }
  n.sort((h, p) => h.name.localeCompare(p.name)), i.sort((h, p) => h.name.localeCompare(p.name));
  const r = Object.keys(ZOe),
    s = [];
  for (const h of r.sort()) {
    const p = t.getExperiment(h, {
        disableExposureLog: !0
      }),
      f = t.hasExperimentOverride(h),
      g = t.getExperimentGroup(h, {
        disableExposureLog: !0
      });
    s.push({
      name: h,
      hasOverride: f,
      group: g,
      params: p
    });
  }
  const o = Object.keys(Ate),
    a = [];
  for (const h of o.sort()) {
    const p = t.getDynamicConfig(h, {
        disableExposureLog: !0
      }),
      f = t.hasDynamicConfigOverride(h);
    a.push({
      name: h,
      hasOverride: f,
      params: p
    });
  }
  const l = t.getFeatureFlagOverrides(),
    c = t.getExperimentOverrides(),
    u = t.getDynamicConfigOverrides(),
    d = {
      featureFlags: Object.fromEntries(l),
      experiments: Object.fromEntries(c),
      dynamicConfigs: Object.fromEntries(u)
    };
  return {
    timestamp: new Date().toISOString(),
    featureFlags: {
      enabled: n,
      disabled: i
    },
    experiments: s,
    dynamicConfigs: a,
    overrides: d
  };
}
function Kzi(t) {
  const e = YHE(t);
  return JSON.stringify(e, null, 2);
}
var XHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.dumpFeatureGates",
        title: xt(3003, "Dump Feature Gates"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Pr),
        n = t.get(Vr),
        i = t.get(yd),
        r = t.get($r),
        s = t.get(sr),
        o = Kzi(e),
        a = await i.userHome({
          preferLocal: !0
        }),
        l = st.joinPath(a, ".cursor", "feature-gates");
      try {
        await n.createFolder(l);
      } catch {}
      const u = `feature-gates-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
        d = st.joinPath(l, u);
      await n.writeFile(d, Ar.fromString(o)), r.prompt(ii.Info, D(2977, null, d.fsPath), [{
        label: D(2978, null),
        run: () => {
          s.executeCommand("revealFileInOS", d);
        }
      }]);
    }
  },
  dsn = void 0,
  LKs = new Set(),
  hsn = new pn("disposablesSnapshotState", "stopped"),
  QHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.startTrackDisposables",
        title: xt(3004, "Start Tracking Disposables"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.and(hsn.isEqualTo("pending").negate(), hsn.isEqualTo("started").negate())
      });
    }
    run(t) {
      hsn.bindTo(t.get(Dr)).set("started"), LKs.clear(), dsn = new Cpd(), Fbr(dsn);
    }
  },
  ZHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.snapshotTrackedDisposables",
        title: xt(3005, "Snapshot Tracked Disposables"),
        category: Zi.Developer,
        f1: !0,
        precondition: hsn.isEqualTo("started")
      });
    }
    run(t) {
      hsn.bindTo(t.get(Dr)).set("pending"), LKs = new Set(dsn?.computeLeakingDisposables(1e3)?.leaks.map(n => n.value));
    }
  },
  JHE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.stopTrackDisposables",
        title: xt(3006, "Stop Tracking Disposables"),
        category: Zi.Developer,
        f1: !0,
        precondition: hsn.isEqualTo("pending")
      });
    }
    run(t) {
      const e = t.get(mr);
      hsn.bindTo(t.get(Dr)).set("stopped");
      let i;
      if (dsn) {
        const r = new Set();
        for (const o of new Set(dsn.computeLeakingDisposables(1e3)?.leaks) ?? []) LKs.has(o.value) && r.add(o);
        const s = dsn.computeLeakingDisposables(1e3, Array.from(r));
        s && (i = s.details, e.openEditor({
          resource: void 0,
          contents: s.details
        }).catch(Sr));
      }
      return Fbr(null), dsn = void 0, LKs.clear(), i;
    }
  };
async function eWE(t, e) {
  const i = (await t.getInstalled()).map(r => {
    const {
      manifest: s,
      identifier: o,
      type: a
    } = r;
    let l;
    return s.extensionKind !== void 0 && (l = Array.isArray(s.extensionKind) ? s.extensionKind : [s.extensionKind]), {
      id: o.id,
      name: s.name,
      displayName: s.displayName,
      publisher: s.publisher,
      version: s.version,
      isBuiltin: a === 0,
      isEnabled: e.isEnabled(r),
      extensionKind: l
    };
  });
  return i.sort((r, s) => r.id.localeCompare(s.id)), {
    timestamp: new Date().toISOString(),
    extensions: i
  };
}
async function GUc(t, e) {
  const n = await eWE(t, e);
  return JSON.stringify(n, null, 2);
}
Ht(BHE), Ht(UHE), Ht(jHE), Ht($HE), Ht(HHE), Ht(GHE), Ht(qHE), Ht(zHE), Ht(VHE), Ht(KHE), Ht(XHE), Qw.commit || (Ht(WHE), Ht(QHE), Ht(ZHE), Ht(JHE));
var tWE = Ui.as(_p.Configuration);
tWE.registerConfiguration({
  id: "screencastMode",
  order: 9,
  title: D(2979, null),
  type: "object",
  properties: {
    "screencastMode.verticalOffset": {
      type: "number",
      default: 20,
      minimum: 0,
      maximum: 90,
      description: D(2980, null)
    },
    "screencastMode.fontSize": {
      type: "number",
      default: 56,
      minimum: 20,
      maximum: 100,
      description: D(2981, null)
    },
    "screencastMode.keyboardOptions": {
      type: "object",
      description: D(2982, null),
      properties: {
        showKeys: {
          type: "boolean",
          default: !0,
          description: D(2983, null)
        },
        showKeybindings: {
          type: "boolean",
          default: !0,
          description: D(2984, null)
        },
        showCommands: {
          type: "boolean",
          default: !0,
          description: D(2985, null)
        },
        showCommandGroups: {
          type: "boolean",
          default: !1,
          description: D(2986, null)
        },
        showSingleEditorCursorMoves: {
          type: "boolean",
          default: !0,
          description: D(2987, null)
        }
      },
      default: {
        showKeys: !0,
        showKeybindings: !0,
        showCommands: !0,
        showCommandGroups: !1,
        showSingleEditorCursorMoves: !0
      },
      additionalProperties: !1
    },
    "screencastMode.keyboardOverlayTimeout": {
      type: "number",
      default: 800,
      minimum: 500,
      maximum: 5e3,
      description: D(2988, null)
    },
    "screencastMode.mouseIndicatorColor": {
      type: "string",
      format: "color-hex",
      default: "#FF0000",
      description: D(2989, null)
    },
    "screencastMode.mouseIndicatorSize": {
      type: "number",
      default: 20,
      minimum: 20,
      maximum: 100,
      description: D(2990, null)
    }
  }
}), E(), Lt(), ss(), Wm(), er(), fs(), Gs(), wr(), Vi(), hb(), Sn(), za(), Ve(), sa(), sh(), ds();
var USb = "notepad.reactiveStorageId",
  jSb = new pn("hasNotepads", !1, D(3012, null)),
  Yzi = class extends at {
    constructor(t, e, n) {
      super(), this.storageService = t, this.workspaceContextService = e, this.contextKeyService = n, this.checkNotepadExistence();
    }
    checkNotepadExistence() {
      const t = jSb.bindTo(this.contextKeyService);
      for (const e of [-1, 1]) {
        const n = this.storageService.get(USb, e);
        if (n) try {
          const i = JSON.parse(n);
          if (i.notepads && Object.keys(i.notepads).length > 0) {
            t.set(!0);
            return;
          }
        } catch {}
      }
      t.set(!1);
    }
  };
Yzi.ID = "workbench.contrib.notepadExistenceChecker", Yzi = Ae([F(0, yi), F(1, kr), F(2, Dr)], Yzi), Wo(Yzi.ID, Yzi, Ho.Eventually);
var nWE = class extends ln {
  constructor() {
    super({
      id: "workbench.action.exportNotepads",
      title: xt(3018, "Export Notepads to Files"),
      category: Zi.Developer,
      f1: !0,
      precondition: jSb
    });
  }
  async run(t) {
    const e = t.get(yi),
      n = t.get(Vr),
      i = t.get($r),
      r = t.get(kr),
      s = t.get(oy),
      o = t.get(yd),
      a = t.get(sr);
    try {
      const l = r.getWorkbenchState() === 1 ? -1 : 1,
        c = e.get(USb, l);
      if (!c) {
        i.notify({
          severity: ii.Info,
          message: D(3013, null)
        });
        return;
      }
      let u;
      try {
        u = JSON.parse(c);
      } catch (f) {
        i.notify({
          severity: ii.Error,
          message: D(3014, null, f instanceof Error ? f.message : String(f))
        });
        return;
      }
      if (!u.notepads || Object.keys(u.notepads).length === 0) {
        i.notify({
          severity: ii.Info,
          message: D(3015, null)
        });
        return;
      }
      const d = await o.userHome({
          preferLocal: !0
        }),
        h = st.joinPath(d, ".cursor", "notepads");
      try {
        await n.createFolder(h);
      } catch {}
      let p = 0;
      for (const [f, g] of Object.entries(u.notepads)) {
        const _ = iWE(g.name || f) + ".md",
          b = st.joinPath(h, _);
        let y = "";
        if (g.name && (y += `# ${g.name}

`), g.text && (y += g.text + `

`), y += `---

`, y += `*Notepad ID: ${g.id}*

`, g.createdAt && (y += `*Created: ${new Date(g.createdAt).toLocaleString()}*

`), g.lastUpdatedAt && (y += `*Last Updated: ${new Date(g.lastUpdatedAt).toLocaleString()}*

`), g.context) {
          const S = [];
          g.context.fileSelections?.length > 0 && S.push(`- ${g.context.fileSelections.length} file(s)`), g.context.codeSelections?.length > 0 && S.push(`- ${g.context.codeSelections.length} code selection(s)`), g.context.folderSelections?.length > 0 && S.push(`- ${g.context.folderSelections.length} folder(s)`), S.length > 0 && (y += `
## Context

`, y += S.join(`
`) + `
`);
        }
        await n.writeFile(b, Ar.fromString(y)), p++;
      }
      i.notify({
        severity: ii.Info,
        message: D(3016, null, p, h.fsPath)
      });
      try {
        await a.executeCommand("revealFileInOS", h);
      } catch (f) {
        console.warn("Failed to reveal export directory:", f);
      }
    } catch (l) {
      i.notify({
        severity: ii.Error,
        message: D(3017, null, l instanceof Error ? l.message : String(l))
      });
    }
  }
};
function iWE(t) {
  return t.replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, "_").substring(0, 200);
}
Ht(nWE), E(), Lt(), ss(), Wm(), Gs(), fs(), sh(), ds(), Ja(), sa(), Ve(), Vi(), za(), Sn(), Lu();
var rWE = new Set(["agent", "triage", "plan", "spec", "debug", "background", "chat", "review-edits", "project"]),
  $Sb = new pn("hasCustomModes", !1, D(3007, null)),
  sWE = "workbench.action.exportCustomModes",
  Xzi = class extends at {
    constructor(t, e) {
      super(), this.reactiveStorageService = t, this.contextKeyService = e, this.checkForCustomModes();
    }
    checkForCustomModes() {
      const t = $Sb.bindTo(this.contextKeyService),
        n = (this.reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? []).some(HSb);
      t.set(n);
    }
  };
Xzi.ID = "workbench.contrib.customModesExistenceChecker", Xzi = Ae([F(0, ia), F(1, Dr)], Xzi), Wo(Xzi.ID, Xzi, Ho.Eventually);
var oWE = class extends ln {
  constructor() {
    super({
      id: sWE,
      title: xt(3011, "Export Custom Modes"),
      category: Zi.Cursor,
      f1: !0,
      precondition: $Sb
    });
  }
  async run(t) {
    const e = t.get(ia),
      n = t.get(Vr),
      i = t.get($r),
      r = t.get(yd),
      s = t.get(sr),
      a = e.applicationUserPersistentStorage.composerState?.modes4 ?? [];
    if (!Array.isArray(a)) {
      i.notify({
        severity: ii.Info,
        message: D(3008, null)
      });
      return;
    }
    const l = a.filter(HSb);
    if (l.length === 0) {
      i.notify({
        severity: ii.Info,
        message: D(3009, null)
      });
      return;
    }
    const c = await r.userHome({
        preferLocal: !0
      }),
      u = st.joinPath(c, ".cursor", "commands");
    try {
      await n.createFolder(u);
    } catch {}
    let d = 0;
    for (const h of l) {
      const p = h.name?.trim() || `mode-${d + 1}`,
        f = uWE(p);
      let g = `${f}.md`,
        _ = st.joinPath(u, g),
        b = 1;
      for (; await n.exists(_);) g = `${f}_${b}.md`, _ = st.joinPath(u, g), b++;
      const y = aWE(h);
      await n.writeFile(_, Ar.fromString(y)), d++;
    }
    i.notify({
      severity: ii.Info,
      message: D(3010, null, d, u.fsPath)
    });
    try {
      await s.executeCommand("revealFileInOS", u);
    } catch (h) {
      console.warn("[exportCustomModes] Failed to reveal export directory", h);
    }
  }
};
Ht(oWE);
function HSb(t) {
  return !rWE.has(t.id);
}
function aWE(t) {
  const e = t.customRulesForAI?.trim() || "",
    n = lWE(t.enabledTools || []);
  let i = "";
  return n && (i += `Only using the following tools: ${n}

`), e && (i += `${e}
`), i;
}
function lWE(t) {
  if (t.length === 0) return "";
  const e = t.map(i => cWE(i)).filter(Boolean);
  return Array.from(new Set(e)).join(", ");
}
function cWE(t) {
  switch (t) {
    case St.READ_FILE:
    case St.READ_FILE_V2:
    case St.READ_MCP_RESOURCE:
      return "Read";
    case St.RIPGREP_SEARCH:
    case St.RIPGREP_RAW_SEARCH:
      return "Grep";
    case St.GLOB_FILE_SEARCH:
    case St.FILE_SEARCH:
      return "Glob";
    case St.RUN_TERMINAL_COMMAND_V2:
      return "Shell";
    case St.EDIT_FILE:
    case St.EDIT_FILE_V2:
      return "Edit";
    case St.LIST_DIR:
    case St.LIST_DIR_V2:
      return "LS";
    case St.SEMANTIC_SEARCH_FULL:
    case St.READ_SEMSEARCH_FILES:
      return "SemanticSearch";
    case St.DELETE_FILE:
      return "Delete";
    case St.WEB_SEARCH:
      return "WebSearch";
    case St.MCP:
    case St.CALL_MCP_TOOL:
      return "MCP";
    case St.TASK_V2:
      return "Task";
    case St.CREATE_PLAN:
      return "CreatePlan";
    case St.READ_LINTS:
      return "ReadLints";
    case St.LIST_MCP_RESOURCES:
      return "ListMCPResources";
    case St.TODO_WRITE:
      return "TodoWrite";
    case St.ASK_QUESTION:
      return "AskQuestion";
    default:
      return "";
  }
}
function uWE(t) {
  return t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "").substring(0, 200);
}
E(), Lt(), cz(), Ri(), kc(), Sn(), ss(), au(), Wm();
var qUc = class _my extends ln {
  constructor() {
    super({
      id: _my.ID,
      title: {
        ...xt(3020, "View License"),
        mnemonicTitle: D(3019, null)
      },
      category: Zi.Help,
      f1: !0,
      menu: {
        id: Nt.MenubarHelpMenu,
        group: "4_legal",
        order: 1
      }
    });
  }
  run(e) {
    const n = e.get(_c),
      i = e.get(oc),
      r = ih ? n.serverLicenseUrl : n.licenseUrl;
    if (r) if (oM) {
      const s = r.indexOf("?") > 0 ? "&" : "?";
      i.open(st.parse(`${r}${s}lang=${oM}`));
    } else i.open(st.parse(r));
  }
};
qUc.ID = "workbench.action.openLicenseUrl", qUc.AVAILABLE = !!(ih ? Qw.serverLicense : Qw.licenseUrl);
var WSb = qUc,
  GSb = class bmy extends ln {
    constructor() {
      super({
        id: bmy.ID,
        title: xt(3021, "Setup Bugbot"),
        category: Zi.Help,
        f1: !0
      });
    }
    run(e) {
      e.get(oc).open("https://cursor.com/docs/bugbot");
    }
  };
GSb.ID = "workbench.action.setupBugBot";
var dWE = GSb;
WSb.AVAILABLE && Ht(WSb), Ht(dWE), oAt(), E(), Oa(), NT(), mRe(), g2(), wph(), ho(), Vi(), bna(), Cna(), wmh(), ds(), Zta(), tyn(), qn(), ss(), ur(), Lt(), f1();
function zUc(t) {
  const e = t?.getHTMLElement();
  e && !Hte(e) && t?.domFocus();
}
async function hWE(t, e) {
  if (!q8t.getValue(t.contextKeyService)) return e(t);
  const n = t.getFocus(),
    i = t.getSelection();
  await e(t);
  const r = t.getFocus();
  if (i.length > 1 || !dm(n, i) || dm(n, r)) return;
  const s = new KeyboardEvent("keydown");
  t.setSelection(r, s);
}
async function F1e(t, e) {
  if (!t) return;
  await hWE(t, e);
  const n = t.getFocus();
  n.length && t.reveal(n[0]), t.setAnchor(n[0]), zUc(t);
}
Ga.registerCommandAndKeybindingRule({
  id: "list.focusDown",
  weight: 200,
  when: GI,
  primary: Xe.DownArrow,
  mac: {
    primary: Xe.DownArrow,
    secondary: [dt.WinCtrl | Xe.KeyN]
  },
  handler: (t, e) => {
    F1e(t.get(pp).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown");
      await n.focusNext(typeof e == "number" ? e : 1, !1, i);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusUp",
  weight: 200,
  when: GI,
  primary: Xe.UpArrow,
  mac: {
    primary: Xe.UpArrow,
    secondary: [dt.WinCtrl | Xe.KeyP]
  },
  handler: (t, e) => {
    F1e(t.get(pp).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown");
      await n.focusPrevious(typeof e == "number" ? e : 1, !1, i);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusAnyDown",
  weight: 200,
  when: GI,
  primary: dt.Alt | Xe.DownArrow,
  mac: {
    primary: dt.Alt | Xe.DownArrow,
    secondary: [dt.WinCtrl | dt.Alt | Xe.KeyN]
  },
  handler: (t, e) => {
    F1e(t.get(pp).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await n.focusNext(typeof e == "number" ? e : 1, !1, i);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusAnyUp",
  weight: 200,
  when: GI,
  primary: dt.Alt | Xe.UpArrow,
  mac: {
    primary: dt.Alt | Xe.UpArrow,
    secondary: [dt.WinCtrl | dt.Alt | Xe.KeyP]
  },
  handler: (t, e) => {
    F1e(t.get(pp).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await n.focusPrevious(typeof e == "number" ? e : 1, !1, i);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusPageDown",
  weight: 200,
  when: GI,
  primary: Xe.PageDown,
  handler: t => {
    F1e(t.get(pp).lastFocusedList, async e => {
      const n = new KeyboardEvent("keydown");
      await e.focusNextPage(n);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusPageUp",
  weight: 200,
  when: GI,
  primary: Xe.PageUp,
  handler: t => {
    F1e(t.get(pp).lastFocusedList, async e => {
      const n = new KeyboardEvent("keydown");
      await e.focusPreviousPage(n);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusFirst",
  weight: 200,
  when: GI,
  primary: Xe.Home,
  handler: t => {
    F1e(t.get(pp).lastFocusedList, async e => {
      const n = new KeyboardEvent("keydown");
      await e.focusFirst(n);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusLast",
  weight: 200,
  when: GI,
  primary: Xe.End,
  handler: t => {
    F1e(t.get(pp).lastFocusedList, async e => {
      const n = new KeyboardEvent("keydown");
      await e.focusLast(n);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusAnyFirst",
  weight: 200,
  when: GI,
  primary: dt.Alt | Xe.Home,
  handler: t => {
    F1e(t.get(pp).lastFocusedList, async e => {
      const n = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await e.focusFirst(n);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusAnyLast",
  weight: 200,
  when: GI,
  primary: dt.Alt | Xe.End,
  handler: t => {
    F1e(t.get(pp).lastFocusedList, async e => {
      const n = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await e.focusLast(n);
    });
  }
});
function qSb(t, e) {
  if (t instanceof F6 || t instanceof B8t || t instanceof oSt) {
    const n = t,
      i = n.getFocus() ? n.getFocus()[0] : void 0,
      r = n.getSelection();
    r && typeof i == "number" && r.indexOf(i) >= 0 ? n.setSelection(r.filter(s => s !== e)) : typeof i == "number" && n.setSelection(r.concat(i));
  } else if (t instanceof ghe || t instanceof R0e || t instanceof Mz) {
    const n = t,
      i = n.getFocus() ? n.getFocus()[0] : void 0;
    if (e === i) return;
    const r = n.getSelection(),
      s = new KeyboardEvent("keydown", {
        shiftKey: !0
      });
    r && r.indexOf(i) >= 0 ? n.setSelection(r.filter(o => o !== e), s) : n.setSelection(r.concat(i), s);
  }
}
function VUc(t, e) {
  const n = t.getStickyScrollFocus();
  if (n.length === 0) throw new Error("StickyScroll has no focus");
  if (n.length > 1) throw new Error("StickyScroll can only have a single focused item");
  t.reveal(n[0]), t.getHTMLElement().focus(), t.setFocus(n), e?.(n[0]);
}