function hv(e) {
  if (!(typeof e != "object" || e === null || !("userDataPath" in e) || typeof e.userDataPath != "string" || !("restartCount" in e) || typeof e.restartCount != "number")) return {
    userDataPath: e.userDataPath,
    restartCount: e.restartCount
  };
}
function _1(e) {
  return Array.isArray(e) ? e.filter(t => typeof t == "string" && t.length > 0).slice(0, gv) : [];
}
function pv(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0 ? e : void 0;
}
function fv(e) {
  if (typeof e != "boolean") throw new Error("Invalid conversation search diagnostics mode");
  return e;
}
var Tv = class {
    constructor(e) {
      this.index = e;
    }
    async call(e, t, n, a) {
      const s = Array.isArray(n) ? n : [n];
      switch (t) {
        case "ping":
          return "pong";
        case "search":
          {
            const r = $m(s[0]);
            if (r === void 0) throw new Error("Invalid conversation search query");
            return this.index.search(r, a);
          }
        case "getDiagnostics":
          return this.index.getDiagnostics();
        case "getIndexStats":
          return this.index.getIndexStats();
        case "getRecoveryStats":
          return this.index.getRecoveryStats();
        case "setDiagnosticsEnabled":
          this.index.setDiagnosticsEnabled(fv(s[0]));
          return;
        case "markDirty":
          this.index.markConversationsDirty(_1(s[0]), pv(s[1]));
          return;
        case "delete":
          await this.index.deleteConversations(_1(s[0]));
          return;
        case "reconcile":
          await this.index.requestReconcile(!0);
          return;
        case "replaceCloudCacheMetadata":
          {
            const r = Hm(s[0]);
            if (r === void 0) throw new Error("Invalid cloud-cache metadata replacement request");
            await this.index.cloudCache.replaceMetadata(r);
            return;
          }
        case "getCloudCacheBodyStatus":
          {
            const r = Ym(s[0]);
            if (r === void 0) throw new Error("Invalid cloud-cache body status request");
            return this.index.cloudCache.getBodyStatus(r);
          }
        case "upsertCloudCacheBodies":
          {
            const r = Km(s[0]);
            if (r === void 0) throw new Error("Invalid cloud-cache body upsert request");
            await this.index.cloudCache.upsertBodies(r);
            return;
          }
        case "clearCloudCache":
          {
            const r = zm(s[0]);
            if (r === void 0) throw new Error("Invalid cloud-cache clear request");
            await this.index.cloudCache.clear(r);
            return;
          }
        default:
          throw new Error(`Unknown conversation search command: ${t}`);
      }
    }
    listen(e, t) {
      return t === "indexReset" ? this.index.onDidReset : t === "indexUpdated" ? this.index.onDidChange : ee.None;
    }
  },
  _v = class extends Ee {
    constructor(e, t) {
      super(), this.configuration = e, this.logService = t, this.server = this._register(new Tm()), this.index = new mv(e.userDataPath, t);
      let n = !1;
      const a = () => {
        n || (n = !0, this.index.close().finally(() => this.dispose()));
      };
      process.once("exit", a), _m(process.parentPort, Bt.exit, a);
    }
    async initialize() {
      await this.index.initialize(), this.server.registerChannel(qm.search, new Tv(this.index)), this.registerErrorHandler(), this.logService.info(`[ConversationSearchMain] initialized (restartCount=${this.configuration.restartCount})`);
    }
    registerErrorHandler() {
      process.on("uncaughtException", e => at(e)), process.on("unhandledRejection", e => at(e)), Y1(e => {
        const t = go(e, !0);
        t.length > 0 && this.logService.error(`[uncaught exception in conversation-search]: ${t}`);
      });
    }
  };
async function kv(e) {
  const t = new Gm(new Cm());
  try {
    const n = new _v(e, t);
    process.parentPort.postMessage(Bt.ipcReady), await n.initialize(), process.parentPort.postMessage(Bt.initDone);
  } catch (n) {
    const a = {
      type: Bt.initFailed,
      error: n instanceof Error ? n.message : String(n)
    };
    process.parentPort.postMessage(a), process.exit(1);
  }
}
var vv = setTimeout(() => {
  process.parentPort.postMessage({
    warning: "[ConversationSearchMain] did not receive configuration within 30s"
  });
}, 3e4);
process.parentPort.once("message", e => {
  clearTimeout(vv);
  const t = hv(e.data);
  if (t === void 0) {
    process.parentPort.postMessage({
      type: Bt.initFailed,
      error: "Invalid conversation search process configuration"
    }), process.exit(1);
    return;
  }
  kv(t);
});