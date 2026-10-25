var uRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.inspectContextKeys",
        title: De(2991, "Inspect Context Keys"),
        category: Kn.Developer,
        f1: !0
      });
    }
    run(e) {
      const t = e.get(Tn),
        n = new We(),
        i = pS(void 0, void 0, n);
      FW("*", "cursor: crosshair !important;", i);
      const r = document.createElement("div"),
        s = _C();
      s.body.appendChild(r), n.add(en(() => r.remove())), r.style.position = "absolute", r.style.pointerEvents = "none", r.style.backgroundColor = "rgba(255, 0, 0, 0.5)", r.style.zIndex = "1000";
      const o = n.add(new _p(s, "mousemove", !0));
      n.add(o.event(l => {
        const u = l.target,
          h = Nk(u);
        r.style.top = `${h.top}px`, r.style.left = `${h.left}px`, r.style.width = `${h.width}px`, r.style.height = `${h.height}px`;
      }));
      const a = n.add(new _p(s, "mousedown", !0));
      It.once(a.event)(l => {
        l.preventDefault(), l.stopPropagation();
      }, null, n);
      const c = n.add(new _p(s, "mouseup", !0));
      It.once(c.event)(l => {
        l.preventDefault(), l.stopPropagation();
        const u = t.getContext(l.target);
        console.log(u.collectAllValues()), Oo(n);
      }, null, n);
    }
  },
  dRy = class xri extends vt {
    constructor() {
      super({
        id: "workbench.action.toggleScreencastMode",
        title: De(2992, "Toggle Screencast Mode"),
        category: Kn.Developer,
        f1: !0
      });
    }
    run(t) {
      if (xri.disposable) {
        xri.disposable.dispose(), xri.disposable = void 0;
        return;
      }
      const n = t.get(kC),
        i = t.get(qt),
        r = t.get(Yr),
        s = t.get(f4),
        o = new We(),
        a = n.activeContainer,
        c = Ze(a, ze(".screencast-mouse"));
      o.add(en(() => c.remove()));
      const l = Ze(a, ze(".screencast-keyboard"));
      o.add(en(() => l.remove()));
      const u = o.add(new be()),
        h = o.add(new be()),
        p = o.add(new be());
      function g(j, q) {
        q.add(q.add(new _p(j, "mousedown", !0)).event(z => u.fire(z))), q.add(q.add(new _p(j, "mouseup", !0)).event(z => h.fire(z))), q.add(q.add(new _p(j, "mousemove", !0)).event(z => p.fire(z)));
      }
      for (const {
        window: j,
        disposables: q
      } of TV()) g(n.getContainer(j), q);
      o.add(TU(({
        window: j,
        disposables: q
      }) => g(n.getContainer(j), q))), o.add(n.onDidChangeActiveContainer(() => {
        n.activeContainer.appendChild(c), n.activeContainer.appendChild(l);
      }));
      const f = () => {
        c.style.borderColor = Ri.fromHex(i.getValue("screencastMode.mouseIndicatorColor")).toString();
      };
      let v;
      const b = () => {
        v = H_(i.getValue("screencastMode.mouseIndicatorSize") || 20, 20, 100), c.style.height = `${v}px`, c.style.width = `${v}px`;
      };
      f(), b(), o.add(u.event(j => {
        c.style.top = `${j.clientY - v / 2}px`, c.style.left = `${j.clientX - v / 2}px`, c.style.display = "block", c.style.transform = "scale(1)", c.style.transition = "transform 0.1s";
        const q = p.event(z => {
          c.style.top = `${z.clientY - v / 2}px`, c.style.left = `${z.clientX - v / 2}px`, c.style.transform = `scale(${.8})`;
        });
        It.once(h.event)(() => {
          c.style.display = "none", q.dispose();
        });
      }));
      const y = () => {
          l.style.fontSize = `${H_(i.getValue("screencastMode.fontSize") || 56, 20, 100)}px`;
        },
        w = () => {
          l.style.bottom = `${H_(i.getValue("screencastMode.verticalOffset") || 0, 0, 90)}%`;
        };
      let E;
      const x = () => {
        E = H_(i.getValue("screencastMode.keyboardOverlayTimeout") || 800, 500, 5e3);
      };
      y(), w(), x(), o.add(i.onDidChangeConfiguration(j => {
        j.affectsConfiguration("screencastMode.verticalOffset") && w(), j.affectsConfiguration("screencastMode.fontSize") && y(), j.affectsConfiguration("screencastMode.keyboardOverlayTimeout") && x(), j.affectsConfiguration("screencastMode.mouseIndicatorColor") && f(), j.affectsConfiguration("screencastMode.mouseIndicatorSize") && b();
      }));
      const A = o.add(new be()),
        M = o.add(new be()),
        D = o.add(new be()),
        L = o.add(new be());
      function O(j, q) {
        q.add(q.add(new _p(j, "keydown", !0)).event(z => A.fire(z))), q.add(q.add(new _p(j, "compositionstart", !0)).event(z => M.fire(z))), q.add(q.add(new _p(j, "compositionupdate", !0)).event(z => D.fire(z))), q.add(q.add(new _p(j, "compositionend", !0)).event(z => L.fire(z)));
      }
      for (const {
        window: j,
        disposables: q
      } of TV()) O(j, q);
      o.add(TU(({
        window: j,
        disposables: q
      }) => O(j, q)));
      let F = 0,
        H,
        B = !1;
      const G = new sc(() => {
        l.textContent = "", H = void 0, F = 0;
      }, E);
      o.add(M.event(j => {
        B = !0;
      })), o.add(D.event(j => {
        j.data && B ? (F > 20 && (l.innerText = "", F = 0), H = H ?? Ze(l, ze("span.key")), H.textContent = j.data) : B && (l.innerText = "", Ze(l, ze("span.key", {}, "Backspace"))), G.schedule();
      })), o.add(L.event(j => {
        H = void 0, F++;
      })), o.add(A.event(j => {
        if (j.key === "Process" || /[\uac00-\ud787\u3131-\u314e\u314f-\u3163\u3041-\u3094\u30a1-\u30f4\u30fc\u3005\u3006\u3024\u4e00-\u9fa5]/u.test(j.key)) {
          j.code === "Backspace" || j.code.includes("Key") ? B = !0 : (H = void 0, B = !1), G.schedule();
          return;
        }
        if (j.isComposing) return;
        const q = i.getValue("screencastMode.keyboardOptions"),
          z = new Cu(j),
          Y = r.softDispatch(z, z.target);
        if (Y.kind === 2 && Y.commandId && !(q.showSingleEditorCursorMoves ?? !0) && ["cursorLeft", "cursorRight", "cursorUp", "cursorDown"].includes(Y.commandId)) return;
        (z.ctrlKey || z.altKey || z.metaKey || z.shiftKey || F > 20 || z.keyCode === ve.Backspace || z.keyCode === ve.Escape || z.keyCode === ve.UpArrow || z.keyCode === ve.DownArrow || z.keyCode === ve.LeftArrow || z.keyCode === ve.RightArrow) && (l.innerText = "", F = 0);
        const Z = r.resolveKeyboardEvent(z),
          X = this._isKbFound(Y) && Y.commandId ? this.getCommandDetails(Y.commandId, s) : void 0;
        let K = X?.title,
          Q = Z.getLabel();
        if (X && ((q.showCommandGroups ?? !1) && X.category && (K = `${X.category}: ${K} `), this._isKbFound(Y) && Y.commandId)) {
          const te = r.lookupKeybindings(Y.commandId).filter(ee => ee.getLabel()?.endsWith(Q ?? ""));
          te.length > 0 && (Q = te[te.length - 1].getLabel());
        }
        (q.showCommands ?? !0) && K && Ze(l, ze("span.title", {}, `${K} `)), ((q.showKeys ?? !0) || (q.showKeybindings ?? !0) && this._isKbFound(Y)) && (Q = Q?.replace("UpArrow", "\u2191")?.replace("DownArrow", "\u2193")?.replace("LeftArrow", "\u2190")?.replace("RightArrow", "\u2192"), Ze(l, ze("span.key", {}, Q ?? ""))), F++, G.schedule();
      })), xri.disposable = o;
    }
    _isKbFound(t) {
      return t.kind === 2;
    }
    getCommandDetails(t, n) {
      const i = Fn.getCommand(t);
      if (i) return {
        title: typeof i.title == "string" ? i.title : i.title.value,
        category: i.category ? typeof i.category == "string" ? i.category : i.category.value : void 0
      };
      const r = n.getCommand(t);
      if (r && r.metadata?.description) return {
        title: typeof r.metadata.description == "string" ? r.metadata.description : r.metadata.description.value
      };
    }
  },
  hRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.logStorage",
        title: De(2993, "Log Storage Database Contents"),
        category: Kn.Developer,
        f1: !0
      });
    }
    run(e) {
      const t = e.get(_n),
        n = e.get(Mc);
      t.log(), n.info(k(2952, null), k(2953, null));
    }
  },
  pRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.logWorkingCopies",
        title: De(2994, "Log Working Copies"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(VM),
        n = e.get(wH),
        i = e.get(Gn),
        r = e.get(Vk),
        s = await n.getBackups(),
        o = ["", "[Working Copies]", ...(t.workingCopies.length > 0 ? t.workingCopies.map(a => `${a.isDirty() ? "\u25CF " : ""}${a.resource.toString(!0)} (typeId: ${a.typeId || "<no typeId>"})`) : ["<none>"]), "", "[Backups]", ...(s.length > 0 ? s.map(a => `${a.resource.toString(!0)} (typeId: ${a.typeId || "<no typeId>"})`) : ["<none>"])];
      i.info(o.join(`
`)), r.showChannel(hyr, !0);
    }
  },
  HGp = class JQm extends vt {
    constructor() {
      super({
        id: "workbench.action.removeLargeStorageDatabaseEntries",
        title: De(2995, "Remove Large Storage Database Entries..."),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(_n),
        i = t.get(Vs),
        r = t.get(Z_),
        s = t.get(Mc),
        o = t.get(rv),
        a = [];
      for (const h of [-1, 0, 1]) if (!(h === 0 && r.currentProfile.isDefault)) for (const p of [1, 0]) for (const g of n.keys(h, p)) {
        const f = n.get(g, h);
        f && (!o.isBuilt || f.length > JQm.SIZE_THRESHOLD) && a.push({
          key: g,
          scope: h,
          target: p,
          size: f.length,
          label: g,
          description: zT.formatSize(f.length),
          detail: k(2954, null, k(h === -1 ? 2955 : h === 0 ? 2956 : 2957, null), k(p === 1 ? 2958 : 2959, null))
        });
      }
      a.sort((h, p) => p.size - h.size);
      const c = await new Promise(h => {
        const p = new We(),
          g = p.add(i.createQuickPick());
        g.items = a, g.canSelectMany = !0, g.ok = !1, g.customButton = !0, g.hideCheckAll = !0, g.customLabel = k(2960, null), g.placeholder = k(2961, null), a.length === 0 && (g.description = k(2962, null)), g.show(), p.add(g.onDidCustom(() => {
          h(g.selectedItems), g.hide();
        })), p.add(g.onDidHide(() => p.dispose()));
      });
      if (c.length === 0) return;
      const {
        confirmed: l
      } = await s.confirm({
        type: "warning",
        message: k(2963, null),
        detail: k(2964, null, c.map(h => h.label).join(`
`)),
        primaryButton: k(2965, null)
      });
      if (!l) return;
      const u = new Set();
      for (const h of c) n.remove(h.key, h.scope), u.add(h.scope);
      for (const h of u) await n.optimize(h);
    }
  };
HGp.SIZE_THRESHOLD = 1024 * 16;
var mRy = HGp,
  gRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.clearStatsigCache",
        title: De(2996, "Clear Statsig Cache"),
        category: Kn.Developer,
        f1: !0,
        precondition: wg
      });
    }
    run(e) {
      const t = e.get(_n),
        n = e.get(pi);
      t.remove("workbench.experiments.statsigBootstrap", -1), n.info(k(2966, null));
    }
  },
  fRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.injectCursorSocketFailure",
        title: De(2998, "Inject cursor-socket failure"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      const t = e.get(Wn),
        n = e.get(pi),
        i = await t.executeCommand("cursorSocket.injectFailure"),
        r = i?.destroyedClientSockets ?? 0,
        s = i?.destroyedServerConnections ?? 0;
      n.notify({
        severity: _i.Info,
        message: k(2968, null, r, s)
      });
    }
  },
  vRy = class extends vt {
    constructor() {
      super({
        id: "cursor.dev.crashExtensionHost",
        title: De(2999, "Crash Extension Host (with slow recovery)"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      const t = e.get(Ua),
        n = e.get(pi),
        i = await t.crashLocalExtensionHostsForDev();
      if (i.length === 0) {
        n.notify({
          severity: _i.Warning,
          message: k(2969, null)
        });
        return;
      }
      n.notify({
        severity: _i.Info,
        message: k(2970, null, i.join(", "))
      });
    }
  },
  _Ry = class extends vt {
    constructor() {
      super({
        id: "cursor.dev.crashRemoteExtensionHost",
        title: De(3e3, "Crash Remote Extension Host (with slow recovery)"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      const t = e.get(Ua),
        n = e.get(pi),
        i = await t.crashRemoteExtensionHostsForDev();
      if (i.length === 0) {
        n.notify({
          severity: _i.Warning,
          message: k(2971, null)
        });
        return;
      }
      n.notify({
        severity: _i.Info,
        message: k(2972, null, i.join(", "))
      });
    }
  },
  bRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.simulatePermanentRemoteDisconnect",
        title: De(3001, "Connection: Simulate Permanent Disconnect"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      const t = e.get(Jd),
        n = e.get(pi),
        i = t.getConnection();
      if (!i) {
        n.notify({
          severity: _i.Warning,
          message: k(2973, null)
        });
        return;
      }
      $G.debugTriggerPermanentDisconnect(i.remoteAuthority), n.notify({
        severity: _i.Info,
        message: k(2974, null)
      });
    }
  },
  yRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.simulateRemoteConnectionDrop",
        title: De(3002, "Connection: Simulate Connection Drop (transient)"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy)
      });
    }
    async run(e) {
      const t = e.get(Jd),
        n = e.get(pi),
        i = t.getConnection();
      if (!i) {
        n.notify({
          severity: _i.Warning,
          message: k(2975, null)
        });
        return;
      }
      $G.debugTriggerConnectionDrop(i.remoteAuthority), n.notify({
        severity: _i.Info,
        message: k(2976, null)
      });
    }
  };
function SRy(e) {
  const t = Object.keys(KLe),
    n = [],
    i = [];
  for (const p of t) {
    const g = e.checkFeatureGate(p, {
        disableExposureLog: !0
      }),
      f = e.hasFeatureFlagOverride(p),
      v = KLe[p],
      b = {
        name: p,
        hasOverride: f,
        isClient: v.client,
        default: v.default
      };
    g ? n.push(b) : i.push(b);
  }
  n.sort((p, g) => p.name.localeCompare(g.name)), i.sort((p, g) => p.name.localeCompare(g.name));
  const r = Object.keys(PTe),
    s = [];
  for (const p of r.sort()) {
    const g = e.getExperiment(p, {
        disableExposureLog: !0
      }),
      f = e.hasExperimentOverride(p),
      v = e.getExperimentGroup(p, {
        disableExposureLog: !0
      });
    s.push({
      name: p,
      hasOverride: f,
      group: v,
      params: g
    });
  }
  const o = Object.keys(zq),
    a = [];
  for (const p of o.sort()) {
    const g = e.getDynamicConfig(p, {
        disableExposureLog: !0
      }),
      f = e.hasDynamicConfigOverride(p);
    a.push({
      name: p,
      hasOverride: f,
      params: g
    });
  }
  const c = e.getFeatureFlagOverrides(),
    l = e.getExperimentOverrides(),
    u = e.getDynamicConfigOverrides(),
    h = {
      featureFlags: Object.fromEntries(c),
      experiments: Object.fromEntries(l),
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
    overrides: h
  };
}
function jGn(e) {
  const t = SRy(e);
  return JSON.stringify(t, null, 2);
}
var kRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.dumpFeatureGates",
        title: De(3003, "Dump Feature Gates"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(zr),
        n = e.get(Mi),
        i = e.get(ql),
        r = e.get(pi),
        s = e.get(Wn),
        o = jGn(t),
        a = await i.userHome({
          preferLocal: !0
        }),
        c = Ae.joinPath(a, ".cursor", "feature-gates");
      try {
        await n.createFolder(c);
      } catch {}
      const u = `feature-gates-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
        h = Ae.joinPath(c, u);
      await n.writeFile(h, Ai.fromString(o)), r.prompt(_i.Info, k(2977, null, h.fsPath), [{
        label: k(2978, null),
        run: () => {
          s.executeCommand("revealFileInOS", h);
        }
      }]);
    }
  },
  Hxt = void 0,
  myr = new Set(),
  Wxt = new Mt("disposablesSnapshotState", "stopped"),
  wRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.startTrackDisposables",
        title: De(3004, "Start Tracking Disposables"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.and(Wxt.isEqualTo("pending").negate(), Wxt.isEqualTo("started").negate())
      });
    }
    run(e) {
      Wxt.bindTo(e.get(Tn)).set("started"), myr.clear(), Hxt = new A6c(), Qbi(Hxt);
    }
  },
  CRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.snapshotTrackedDisposables",
        title: De(3005, "Snapshot Tracked Disposables"),
        category: Kn.Developer,
        f1: !0,
        precondition: Wxt.isEqualTo("started")
      });
    }
    run(e) {
      Wxt.bindTo(e.get(Tn)).set("pending"), myr = new Set(Hxt?.computeLeakingDisposables(1e3)?.leaks.map(n => n.value));
    }
  },
  TRy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.stopTrackDisposables",
        title: De(3006, "Stop Tracking Disposables"),
        category: Kn.Developer,
        f1: !0,
        precondition: Wxt.isEqualTo("pending")
      });
    }
    run(e) {
      const t = e.get(hn);
      Wxt.bindTo(e.get(Tn)).set("stopped");
      let i;
      if (Hxt) {
        const r = new Set();
        for (const o of new Set(Hxt.computeLeakingDisposables(1e3)?.leaks) ?? []) myr.has(o.value) && r.add(o);
        const s = Hxt.computeLeakingDisposables(1e3, Array.from(r));
        s && (i = s.details, t.openEditor({
          resource: void 0,
          contents: s.details
        }).catch(Vr));
      }
      return Qbi(null), Hxt = void 0, myr.clear(), i;
    }
  };
async function ERy(e, t) {
  const i = (await e.getInstalled()).map(r => {
    const {
      manifest: s,
      identifier: o,
      type: a
    } = r;
    let c;
    return s.extensionKind !== void 0 && (c = Array.isArray(s.extensionKind) ? s.extensionKind : [s.extensionKind]), {
      id: o.id,
      name: s.name,
      displayName: s.displayName,
      publisher: s.publisher,
      version: s.version,
      isBuiltin: a === 0,
      isEnabled: t.isEnabled(r),
      extensionKind: c
    };
  });
  return i.sort((r, s) => r.id.localeCompare(s.id)), {
    timestamp: new Date().toISOString(),
    extensions: i
  };
}
async function Ina(e, t) {
  const n = await ERy(e, t);
  return JSON.stringify(n, null, 2);
}
Ye(uRy), Ye(dRy), Ye(hRy), Ye(pRy), Ye(mRy), Ye(fRy), Ye(vRy), Ye(_Ry), Ye(bRy), Ye(yRy), Ye(kRy), sw.commit || (Ye(gRy), Ye(wRy), Ye(CRy), Ye(TRy));
var IRy = yn.as(gu.Configuration);
IRy.registerConfiguration({
  id: "screencastMode",
  order: 9,
  title: k(2979, null),
  type: "object",
  properties: {
    "screencastMode.verticalOffset": {
      type: "number",
      default: 20,
      minimum: 0,
      maximum: 90,
      description: k(2980, null)
    },
    "screencastMode.fontSize": {
      type: "number",
      default: 56,
      minimum: 20,
      maximum: 100,
      description: k(2981, null)
    },
    "screencastMode.keyboardOptions": {
      type: "object",
      description: k(2982, null),
      properties: {
        showKeys: {
          type: "boolean",
          default: !0,
          description: k(2983, null)
        },
        showKeybindings: {
          type: "boolean",
          default: !0,
          description: k(2984, null)
        },
        showCommands: {
          type: "boolean",
          default: !0,
          description: k(2985, null)
        },
        showCommandGroups: {
          type: "boolean",
          default: !1,
          description: k(2986, null)
        },
        showSingleEditorCursorMoves: {
          type: "boolean",
          default: !0,
          description: k(2987, null)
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
      description: k(2988, null)
    },
    "screencastMode.mouseIndicatorColor": {
      type: "string",
      format: "color-hex",
      default: "#FF0000",
      description: k(2989, null)
    },
    "screencastMode.mouseIndicatorSize": {
      type: "number",
      default: 20,
      minimum: 20,
      maximum: 100,
      description: k(2990, null)
    }
  }
}), I(), ut(), ni(), Uu(), Vn(), Wi(), tr(), di(), dn(), tf(), Qt(), Fo(), we(), ms(), Tu(), wi();
var WGp = "notepad.reactiveStorageId",
  GGp = new Mt("hasNotepads", !1, k(3012, null)),
  VGn = class extends Ee {
    constructor(e, t, n) {
      super(), this.storageService = e, this.workspaceContextService = t, this.contextKeyService = n, this.checkNotepadExistence();
    }
    checkNotepadExistence() {
      const e = GGp.bindTo(this.contextKeyService);
      for (const t of [-1, 1]) {
        const n = this.storageService.get(WGp, t);
        if (n) try {
          const i = JSON.parse(n);
          if (i.notepads && Object.keys(i.notepads).length > 0) {
            e.set(!0);
            return;
          }
        } catch {}
      }
      e.set(!1);
    }
  };
VGn.ID = "workbench.contrib.notepadExistenceChecker", VGn = re([C(0, _n), C(1, ei), C(2, Tn)], VGn), ls(VGn.ID, VGn, ds.Eventually);
var xRy = class extends vt {
  constructor() {
    super({
      id: "workbench.action.exportNotepads",
      title: De(3018, "Export Notepads to Files"),
      category: Kn.Developer,
      f1: !0,
      precondition: GGp
    });
  }
  async run(e) {
    const t = e.get(_n),
      n = e.get(Mi),
      i = e.get(pi),
      r = e.get(ei),
      s = e.get(rv),
      o = e.get(ql),
      a = e.get(Wn);
    try {
      const c = r.getWorkbenchState() === 1 ? -1 : 1,
        l = t.get(WGp, c);
      if (!l) {
        i.notify({
          severity: _i.Info,
          message: k(3013, null)
        });
        return;
      }
      let u;
      try {
        u = JSON.parse(l);
      } catch (f) {
        i.notify({
          severity: _i.Error,
          message: k(3014, null, f instanceof Error ? f.message : String(f))
        });
        return;
      }
      if (!u.notepads || Object.keys(u.notepads).length === 0) {
        i.notify({
          severity: _i.Info,
          message: k(3015, null)
        });
        return;
      }
      const h = await o.userHome({
          preferLocal: !0
        }),
        p = Ae.joinPath(h, ".cursor", "notepads");
      try {
        await n.createFolder(p);
      } catch {}
      let g = 0;
      for (const [f, v] of Object.entries(u.notepads)) {
        const b = ARy(v.name || f) + ".md",
          y = Ae.joinPath(p, b);
        let w = "";
        if (v.name && (w += `# ${v.name}

`), v.text && (w += v.text + `

`), w += `---

`, w += `*Notepad ID: ${v.id}*

`, v.createdAt && (w += `*Created: ${new Date(v.createdAt).toLocaleString()}*

`), v.lastUpdatedAt && (w += `*Last Updated: ${new Date(v.lastUpdatedAt).toLocaleString()}*

`), v.context) {
          const E = [];
          v.context.fileSelections?.length > 0 && E.push(`- ${v.context.fileSelections.length} file(s)`), v.context.codeSelections?.length > 0 && E.push(`- ${v.context.codeSelections.length} code selection(s)`), v.context.folderSelections?.length > 0 && E.push(`- ${v.context.folderSelections.length} folder(s)`), E.length > 0 && (w += `
## Context

`, w += E.join(`
`) + `
`);
        }
        await n.writeFile(y, Ai.fromString(w)), g++;
      }
      i.notify({
        severity: _i.Info,
        message: k(3016, null, g, p.fsPath)
      });
      try {
        await a.executeCommand("revealFileInOS", p);
      } catch (f) {
        console.warn("Failed to reveal export directory:", f);
      }
    } catch (c) {
      i.notify({
        severity: _i.Error,
        message: k(3017, null, c instanceof Error ? c.message : String(c))
      });
    }
  }
};
function ARy(e) {
  return e.replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, "_").substring(0, 200);
}
Ye(xRy), I(), ut(), ni(), Uu(), tr(), Wi(), Tu(), wi(), Na(), ms(), we(), dn(), Fo(), Qt(), uu();
var RRy = new Set(["agent", "triage", "plan", "spec", "debug", "background", "chat", "review-edits", "project"]),
  jGp = new Mt("hasCustomModes", !1, k(3007, null)),
  MRy = "workbench.action.exportCustomModes",
  qGn = class extends Ee {
    constructor(e, t) {
      super(), this.reactiveStorageService = e, this.contextKeyService = t, this.checkForCustomModes();
    }
    checkForCustomModes() {
      const e = jGp.bindTo(this.contextKeyService),
        n = (this.reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? []).some(VGp);
      e.set(n);
    }
  };
qGn.ID = "workbench.contrib.customModesExistenceChecker", qGn = re([C(0, Co), C(1, Tn)], qGn), ls(qGn.ID, qGn, ds.Eventually);
var DRy = class extends vt {
  constructor() {
    super({
      id: MRy,
      title: De(3011, "Export Custom Modes"),
      category: Kn.Cursor,
      f1: !0,
      precondition: jGp
    });
  }
  async run(e) {
    const t = e.get(Co),
      n = e.get(Mi),
      i = e.get(pi),
      r = e.get(ql),
      s = e.get(Wn),
      a = t.applicationUserPersistentStorage.composerState?.modes4 ?? [];
    if (!Array.isArray(a)) {
      i.notify({
        severity: _i.Info,
        message: k(3008, null)
      });
      return;
    }
    const c = a.filter(VGp);
    if (c.length === 0) {
      i.notify({
        severity: _i.Info,
        message: k(3009, null)
      });
      return;
    }
    const l = await r.userHome({
        preferLocal: !0
      }),
      u = Ae.joinPath(l, ".cursor", "commands");
    try {
      await n.createFolder(u);
    } catch {}
    let h = 0;
    for (const p of c) {
      const g = p.name?.trim() || `mode-${h + 1}`,
        f = ORy(g);
      let v = `${f}.md`,
        b = Ae.joinPath(u, v),
        y = 1;
      for (; await n.exists(b);) v = `${f}_${y}.md`, b = Ae.joinPath(u, v), y++;
      const w = PRy(p);
      await n.writeFile(b, Ai.fromString(w)), h++;
    }
    i.notify({
      severity: _i.Info,
      message: k(3010, null, h, u.fsPath)
    });
    try {
      await s.executeCommand("revealFileInOS", u);
    } catch (p) {
      console.warn("[exportCustomModes] Failed to reveal export directory", p);
    }
  }
};
Ye(DRy);
function VGp(e) {
  return !RRy.has(e.id);
}
function PRy(e) {
  const t = e.customRulesForAI?.trim() || "",
    n = LRy(e.enabledTools || []);
  let i = "";
  return n && (i += `Only using the following tools: ${n}

`), t && (i += `${t}
`), i;
}
function LRy(e) {
  if (e.length === 0) return "";
  const t = e.map(i => NRy(i)).filter(Boolean);
  return Array.from(new Set(t)).join(", ");
}
function NRy(e) {
  switch (e) {
    case ct.READ_FILE:
    case ct.READ_FILE_V2:
    case ct.READ_MCP_RESOURCE:
      return "Read";
    case ct.RIPGREP_SEARCH:
    case ct.RIPGREP_RAW_SEARCH:
      return "Grep";
    case ct.GLOB_FILE_SEARCH:
    case ct.FILE_SEARCH:
      return "Glob";
    case ct.RUN_TERMINAL_COMMAND_V2:
      return "Shell";
    case ct.EDIT_FILE:
    case ct.EDIT_FILE_V2:
      return "Edit";
    case ct.LIST_DIR:
    case ct.LIST_DIR_V2:
      return "LS";
    case ct.SEMANTIC_SEARCH_FULL:
    case ct.READ_SEMSEARCH_FILES:
      return "SemanticSearch";
    case ct.DELETE_FILE:
      return "Delete";
    case ct.WEB_SEARCH:
      return "WebSearch";
    case ct.MCP:
    case ct.CALL_MCP_TOOL:
      return "MCP";
    case ct.TASK_V2:
      return "Task";
    case ct.CREATE_PLAN:
      return "CreatePlan";
    case ct.READ_LINTS:
      return "ReadLints";
    case ct.LIST_MCP_RESOURCES:
      return "ListMCPResources";
    case ct.TODO_WRITE:
      return "TodoWrite";
    case ct.ASK_QUESTION:
      return "AskQuestion";
    default:
      return "";
  }
}
function ORy(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "").substring(0, 200);
}
I(), ut(), OW(), qn(), lo(), Qt(), ni(), Xa(), Uu();
var xna = class eJm extends vt {
  constructor() {
    super({
      id: eJm.ID,
      title: {
        ...De(3020, "View License"),
        mnemonicTitle: k(3019, null)
      },
      category: Kn.Help,
      f1: !0,
      menu: {
        id: Le.MenubarHelpMenu,
        group: "4_legal",
        order: 1
      }
    });
  }
  run(t) {
    const n = t.get(Ko),
      i = t.get(zs),
      r = Fl ? n.serverLicenseUrl : n.licenseUrl;
    if (r) if (nw) {
      const s = r.indexOf("?") > 0 ? "&" : "?";
      i.open(Ae.parse(`${r}${s}lang=${nw}`));
    } else i.open(Ae.parse(r));
  }
};
xna.ID = "workbench.action.openLicenseUrl", xna.AVAILABLE = !!(Fl ? sw.serverLicense : sw.licenseUrl);
var qGp = xna,
  zGp = class tJm extends vt {
    constructor() {
      super({
        id: tJm.ID,
        title: De(3021, "Setup Bugbot"),
        category: Kn.Help,
        f1: !0
      });
    }
    run(t) {
      t.get(zs).open("https://cursor.com/docs/bugbot");
    }
  };
zGp.ID = "workbench.action.setupBugBot";
var FRy = zGp;
qGp.AVAILABLE && Ye(qGp), Ye(FRy), I(), Ve(), ro(), Si(), xo(), Hr(), we(), qn(), Ar(), UTe(), ut(), Uu(), ni(), wi(), Sn(), dn(), sf(), jc(), nt(), ao(), ob(), I(), Jt(), jg(), $U(), br(), gn(), Si(), Ct(), Hr(), we(), qn(), Zp(), Ar(), ut(), tc(), I(), Jt(), cw(), eF(), f$(), Ct(), jg(), xI(), NE(), I5t(), Hr(), I(), dw();
var KGp = class {
  constructor(e) {
    this.nodes = e;
  }
  toString() {
    return this.nodes.map(e => typeof e == "string" ? e : e.label).join("");
  }
};
re([Po], KGp.prototype, "toString", null);
var BRy = /\[([^\]]+)\]\(((?:https?:\/\/|command:|file:)[^\)\s]+)(?: (["'])(.+?)(\3))?\)/gi;
function DIe(e) {
  const t = [];
  let n = 0,
    i;
  for (; i = BRy.exec(e);) {
    i.index - n > 0 && t.push(e.substring(n, i.index));
    const [, r, s,, o] = i;
    o ? t.push({
      label: r,
      href: s,
      title: o
    }) : t.push({
      label: r,
      href: s
    }), n = i.index + i[0].length;
  }
  return n < e.length && t.push(e.substring(n)), new KGp(t);
}
ut();
var Ana = {},
  URy = new w0i("quick-input-button-icon-");
function $Ry(e) {
  if (!e) return;
  let t;
  const n = e.dark.toString();
  return Ana[n] ? t = Ana[n] : (t = URy.nextId(), FW(`.${t}, .hc-light .${t}`, `background-image: ${PE(e.light || e.dark)}`), FW(`.vs-dark .${t}, .hc-black .${t}`, `background-image: ${PE(e.dark)}`), Ana[n] = t), t;
}
function jJt(e, t, n) {
  let i = e.iconClass || $Ry(e.iconPath);
  return e.alwaysVisible && (i = i ? `${i} always-visible` : "always-visible"), {
    id: t,
    label: "",
    tooltip: e.tooltip || "",
    class: i,
    enabled: !0,
    run: n
  };
}
function HRy(e, t, n) {
  Cp(t);
  const i = DIe(e);
  let r = 0;
  for (const s of i.nodes) if (typeof s == "string") t.append(...bS(s));else {
    let o = s.title;
    !o && s.href.startsWith("command:") ? o = k(2211, null, s.href.substring(8)) : o || (o = s.href);
    const a = ze("a", {
      href: s.href,
      title: o,
      tabIndex: r++
    }, s.label);
    a.style.textDecoration = "underline";
    const c = g => {
        o$c(g) && Xc.stop(g, !0), n.callback(s.href);
      },
      l = n.disposables.add(new _p(a, On.CLICK)).event,
      u = n.disposables.add(new _p(a, On.KEY_DOWN)).event,
      h = It.chain(u, g => g.filter(f => {
        const v = new Cu(f);
        return v.equals(ve.Space) || v.equals(ve.Enter);
      }));
    n.disposables.add(ZT.addTarget(a));
    const p = n.disposables.add(new _p(a, sv.Tap)).event;
    It.any(l, p, h)(c, null, n.disposables), t.appendChild(a);
  }
}
Sn(), yu(), dn();