function La(e, t) {
    let r = $a(e.inspectorIpc) ? e.deferredMode ? 1 : 0 : 2;
    if (le.info("runtime", "Set debug mode", {
      mode: r
    }), r === 2) return !1;
    let n = Te.url() !== void 0;
    if (!n) {
      if (!Ba(e)) return !1;
      Te.open(Da(e), void 0, !1);
    }
    let s = {
      ipcAddress: e.inspectorIpc || "",
      pid: String(process.pid),
      telemetry: Ps,
      scriptName: process.argv[1],
      inspectorURL: Te.url(),
      waitForDebugger: !0,
      ownId: t,
      openerId: e.openerId
    };
    if (r === 0) Ua(e.execPath || process.execPath, s);else {
      let {
        status: i,
        stderr: a
      } = (0, xt.spawnSync)(e.execPath || process.execPath, ["-e", 'const c=require("net").createConnection(process.env.NODE_INSPECTOR_IPC);setTimeout(()=>{console.error("timeout"),process.exit(1)},10000),c.on("error",e=>{console.error(e),process.exit(1)}),c.on("connect",()=>{c.write(process.env.NODE_INSPECTOR_INFO,"utf-8"),c.write(Buffer.from([0])),c.on("data",e=>{console.error("read byte",e[0]),process.exit(e[0])})});'], {
        env: {
          NODE_SKIP_PLATFORM_CHECK: process.env.NODE_SKIP_PLATFORM_CHECK,
          NODE_INSPECTOR_INFO: JSON.stringify(s),
          NODE_INSPECTOR_IPC: e.inspectorIpc,
          ELECTRON_RUN_AS_NODE: "1"
        }
      });
      if (i) return console.error(a.toString()), console.error("Error activating auto attach, please report to https://aka.ms/js-dbg-issue"), !1;
    }
    let o = Te;
    return o.waitForDebugger ? o.waitForDebugger() : Te.open(n ? void 0 : 0, void 0, !0), !0;
  }
  function Da(e) {
    if (!e.mandatePortTracking) return 0;
    try {
      return Ss({
        attempts: 20
      });
    } catch {
      return 0;
    }
  }
  function Ba(e) {
    switch (e.autoAttachMode) {
      case "always":
        return !0;
      case "smart":
        return Ha(e);
      case "onlyWithFlag":
      default:
        return !1;
    }
  }
  function Ha(e) {
    let t = process.argv[1];
    return t ? Ma(t, e) : !0;
  }
  function Ma(e, t) {
    return t.aaPatterns ? (0, Ns.default)([e.replace(/\\/g, "/")], [...t.aaPatterns.map(n => n.replace(vs, Es))], {
      dot: !0,
      nocase: !0
    }).length > 0 : !1;
  }
  function $a(e) {
    if (!e) return !1;
    try {
      return bt.readdirSync(St.dirname(e)).includes(St.basename(e));
    } catch {
      return !1;
    }
  }
  function Fa(e) {
    var r;
    let t = (r = e.inspectorOptions) == null ? void 0 : r.fileCallback;
    if (t) {
      try {
        bt.writeFileSync(t, JSON.stringify(Ps));
      } catch {}
      e.updateInspectorOption("fileCallback", void 0);
    }
  }
  function Ua(e, t) {
    let r = (0, xt.spawn)(e, [ws], {
      env: {
        NODE_INSPECTOR_INFO: JSON.stringify(t),
        NODE_SKIP_PLATFORM_CHECK: process.env.NODE_SKIP_PLATFORM_CHECK,
        ELECTRON_RUN_AS_NODE: "1"
      },
      stdio: "ignore",
      detached: !0
    });
    return r.unref(), r;
  }