async function qg(i, t) {
  if (i.globalState.get(Uc) || !We.window.state.active || !We.extensions.getExtension("ms-vscode.vscode-typescript-next")) return;
  if (Cr()) {
    await i.globalState.update(Uc, !0);
    return;
  }
  if (!(await t.getTreatmentVariable("suggestNativePreview", !1))) return;
  let r = {
      title: We.l10n.t("Install")
    },
    n = {
      title: We.l10n.t("Learn More")
    },
    o = {
      title: We.l10n.t("Don't Show Again")
    },
    s = await We.window.showInformationMessage(We.l10n.t("Try TypeScript 7 Native Preview for significantly faster type checking and language features."), {}, r, n, o);
  await i.globalState.update(Uc, !0), s === r ? await We.commands.executeCommand("workbench.extensions.installExtension", Ds) : s === n && (await We.env.openExternal(We.Uri.parse("https://aka.ms/vscode-try-ts-7-learn-more")));
}
var Ts = v(require("fs"));
var Vg = (() => {
  let i;
  return () => {
    if (typeof i > "u") if (process.platform === "win32") i = !0;else if (process.platform !== "darwin") i = !1;else {
      let t = fs("typescript-case-check");
      Ts.writeFileSync(t, ""), i = Ts.existsSync(t.toUpperCase());
    }
    return i;
  };
})();
fr();
function jg(i) {
  let t = i.extension.packageJSON;
  return t && typeof t == "object" ? {
    name: t.name ?? "",
    version: t.version ?? "",
    aiKey: t.aiKey ?? ""
  } : null;
}
ye();
le();
var Ti = v(require("vscode"));
le();
ve();
var Kb = "typescript.tsgo.usage";
function $b() {
  let t = Ti.cursor?.metricsIncrement;
  return typeof t == "function" ? t : void 0;
}
function Bb(i) {
  return i.settingEnabled && i.extensionInstalled ? "enabled" : i.settingEnabled && !i.extensionInstalled ? "extension_not_installed" : i.settingModified && !i.settingEnabled ? "disabled_by_user" : i.settingModified ? "other" : "setting_not_present";
}
function Hb() {
  let i = !!Cr(),
    t = !!y("experimental.useTsgo", !1, {
      fallbackSection: "typescript"
    }),
    e = bn("experimental.useTsgo", {
      fallbackSection: "typescript"
    });
  return {
    reason: Bb({
      extensionInstalled: i,
      settingEnabled: t,
      settingModified: e
    }),
    extensionInstalled: i,
    settingEnabled: t,
    settingModified: e
  };
}
function zb(i) {
  return i.settingModified ? i.settingEnabled ? "enabled" : "disabled" : "not_present";
}
function Gb(i, t = $b()) {
  typeof t == "function" && t({
    stat: Kb,
    tags: {
      reason: i.reason,
      extension_installed: i.extensionInstalled ? "true" : "false",
      setting: zb(i)
    }
  });
}
var Wc = class extends A {
  constructor() {
    super(), this.report(), this._register(Ti.workspace.onDidChangeConfiguration(t => {
      (t.affectsConfiguration("js/ts.experimental.useTsgo") || t.affectsConfiguration("typescript.experimental.useTsgo")) && this.report();
    })), this._register(Ti.extensions.onDidChange(() => {
      this.report();
    }));
  }
  report() {
    let t = Hb();
    t.reason !== this._lastReason && (Gb(t), this._lastReason = t.reason);
  }
};
function Ug() {
  return new Wc();
}
function aC(i) {
  i.subscriptions.push(Ug());
  let t = new ms();
  i.subscriptions.push(t);
  let e = new cm.EventEmitter();
  i.subscriptions.push(e);
  let r = new gs(i),
    n = new bs(),
    o,
    s = jg(i);
  if (s) {
    let {
        name: a,
        version: c
      } = s,
      l = new Ri("");
    o = new Hn(l), i.subscriptions.push(o);
    let d = new zn(o, a, c, i.globalState);
    qg(i, d);
  }
  return Promise.resolve().then(() => (tm(), em)).then(a => {
    i.subscriptions.push(a.register());
  }), i.subscriptions.push(W([si("experimental.useTsgo", {
    fallbackSection: "typescript"
  }), hp(As)], () => {
    let a = new Sr();
    return a.add(new ki()).register(new Br()), a;
  }, () => {
    let a = new Sr(),
      c = a.add(new ki()),
      l = a.add(new Cs()),
      d = bg(i, Vg(), {
        pluginManager: t,
        commandManager: c,
        logDirectoryProvider: r,
        cancellerFactory: kg,
        versionProvider: n,
        processFactory: new ys(),
        activeJsTsEditorTracker: l,
        serviceConfigurationProvider: new $n(),
        experimentTelemetryReporter: o,
        logger: new ps()
      }, p => {
        e.fire(p);
      }).map(p => a.add(p));
    return rp(c, d, t, l), Promise.resolve().then(() => (sm(), om)).then(p => {
      a.add(p.register(new Ne(() => d.value.serviceClient)));
    }), a.add(Cg(d, t, l)), a;
  })), Zc(e.event, t);
}
function cC() {
  am.rmSync(Lc.value, {
    recursive: !0,
    force: !0
  });
}
0 && (module.exports = {
  activate,
  deactivate
});