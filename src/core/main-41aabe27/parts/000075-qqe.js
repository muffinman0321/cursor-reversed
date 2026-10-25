function qqe(e, t) {
  const n = b => {
    throw new tn(`${t}: ${b}`, "schema");
  };
  if (!Mh(e)) return n("manifest is not an object");
  const r = e;
  if (r.schema !== ay) return n(`schema ${String(r.schema)}, expected ${ay}`);
  const {
    generation: s,
    label: i,
    commit: a,
    builtAt: o,
    entry: l,
    requiredRevision: d
  } = r;
  if (typeof s != "string" || !Jd.test(s)) return n("generation is not a sha256 hex digest");
  if (!Yd(i, qt.label)) return n(`label must be 1..${qt.label} characters without control characters`);
  if (!Yd(a, qt.commit)) return n(`commit must be 1..${qt.commit} characters without control characters`);
  if (!Yd(o, qt.builtAt)) return n(`builtAt must be 1..${qt.builtAt} characters without control characters`);
  if (typeof l != "string" || !vM(l)) return n(`entry ${JSON.stringify(l)} is not a plain name`);
  if (!TM(r.workers, b => typeof b == "string" && vM(b))) return n("workers must be a list of plain file names");
  const u = r.workers;
  for (const [b, I] of u.entries()) if (nj(I)) return n(`workers.${b}: ${I} is a native binary; a generation carries code only`);
  if (!TM(r.natives, b => typeof b == "string" && b.length <= qt.name && oj.test(b))) return n("natives must be a list of package names");
  if (typeof d != "number" || !Number.isInteger(d) || d < 0 || d > qt.requiredRevision) return n("missing requiredRevision");
  if (!TM(r.capabilities, b => typeof b == "string" && b.length <= qt.capability && lj.test(b))) return n("capabilities must be a list of capability names");
  let m;
  if (r.engines !== void 0) {
    const b = Mh(r.engines) ? r.engines.cursor : void 0;
    if (typeof b != "string" || sj(b) === void 0) return n("engines.cursor is not >=X.Y.Z, >=X.Y.Z-pre.N or >=X.Y.Z-pre.N.patch.M");
    m = {
      cursor: b
    };
  }
  if (!Mh(r.files)) return n("files must be an object");
  const f = Object.entries(r.files);
  if (f.length > qt.files) return n(`lists more than ${qt.files} files`);
  const v = Object.create(null);
  for (const [b, I] of f) {
    if (!vM(b)) return n(`file name ${JSON.stringify(b)} is not a plain name`);
    if (nj(b)) return n(`file name ${JSON.stringify(b)} is a native binary; a generation carries code only`);
    if (!Mh(I)) return n(`file ${b} needs bytes and a sha256 hex digest`);
    const {
      bytes: B,
      sha256: x
    } = I;
    if (typeof B != "number" || !Number.isInteger(B) || B < 0 || B > qt.fileBytes) return n(`file ${b}: bytes must be an integer in 0..${qt.fileBytes}`);
    if (typeof x != "string" || !Jd.test(x)) return n(`file ${b} needs bytes and a sha256 hex digest`);
    v[b] = {
      bytes: B,
      sha256: x
    };
  }
  if (!Object.hasOwn(v, l)) return n(`entry ${l} is not in files`);
  for (const [b, I] of u.entries()) if (!Object.hasOwn(v, I)) return n(`workers.${b}: worker ${I} is not in files`);
  const {
    mainVersion: T,
    kind: S
  } = r;
  if (T !== void 0 && (typeof T != "string" || T.length > qt.mainVersion || Qd(T) === void 0)) return n("mainVersion is not X.Y.Z, X.Y.Z-pre.N or X.Y.Z-pre.N.patch.M");
  if (S !== void 0 && !Yd(S, qt.kind)) return n(`kind must be 1..${qt.kind} characters without control characters`);
  const k = ij(r.pack);
  if (k !== void 0) return n(`pack ${k}`);
  let y;
  if (r.signature !== void 0) {
    const b = r.signature;
    if (!Mh(b) || typeof b.algorithm != "string") return n("signature must be an object naming a string algorithm");
    const I = ij(b);
    if (I !== void 0) return n(`signature ${I}`);
    y = {
      ...b,
      algorithm: b.algorithm
    };
  }
  return {
    schema: ay,
    generation: s,
    label: i,
    commit: a,
    builtAt: o,
    entry: l,
    workers: u,
    natives: r.natives,
    requiredRevision: d,
    capabilities: r.capabilities,
    ...(m === void 0 ? {} : {
      engines: m
    }),
    files: {
      ...v
    },
    ...(T === void 0 ? {} : {
      mainVersion: T
    }),
    ...(S === void 0 ? {} : {
      kind: S
    }),
    ...(r.pack === void 0 ? {} : {
      pack: r.pack
    }),
    ...(y === void 0 ? {} : {
      signature: y
    })
  };
}
function sy(e, t) {
  if (e.byteLength > qt.manifestBytes) throw new tn(`${t}: ${e.byteLength} bytes, more than the ${qt.manifestBytes} a manifest may have`, "schema");
  let n;
  try {
    n = JSON.parse(Buffer.from(e).toString("utf8"));
  } catch (r) {
    throw new tn(`${t}: not JSON: ${r instanceof Error ? r.message : String(r)}`, "schema");
  }
  return qqe(n, t);
}
function Kqe(e) {
  const t = Hqe(e.files);
  if (e.generation !== t) throw new tn(`generation ${e.generation.slice(0, 12)} does not match its files (${t.slice(0, 12)})`, "hash");
}
function aj(e, t, n) {
  if (n.byteLength !== t.bytes) throw new tn(`${e}: ${n.byteLength} bytes downloaded, manifest says ${t.bytes}`, "files");
  const r = Xd(n);
  if (r !== t.sha256) throw new tn(`${e}: sha256 ${r.slice(0, 12)} downloaded, manifest says ${t.sha256.slice(0, 12)}`, "files");
}
function zqe({
  candidateBuiltAt: e,
  floorBuiltAt: t
}) {
  const n = t === void 0 ? Number.NaN : Date.parse(t);
  if (Number.isNaN(n)) return;
  const r = Date.parse(e);
  if (Number.isNaN(r)) return `builtAt ${JSON.stringify(e)} is not a date, so it cannot be ordered against the floor built ${t}`;
  if (r < n) return `built ${e}, before the floor built ${t}; never below the floor`;
}
function Yqe({
  range: e,
  clientVersion: t
}) {
  const n = e === void 0 ? void 0 : sj(e),
    r = t === void 0 ? void 0 : Qd(t);
  if (!(n === void 0 || r === void 0 || rj(r, n) >= 0)) return `engines.cursor is ${e}; this client is ${t}`;
}
function iy(e) {
  return {
    mainVersion: e.mainVersion,
    builtAt: e.builtAt,
    rollback: e.kind === "rollback"
  };
}
function Jqe({
  clientVersion: e,
  clientBuiltAt: t
}, n, {
  lastServed: r
} = {}) {
  const s = t === void 0 ? Number.NaN : Date.parse(t);
  if (Number.isNaN(s)) return;
  const i = zqe({
      candidateBuiltAt: n.builtAt,
      floorBuiltAt: t
    }),
    a = e === void 0 ? void 0 : Qd(e);
  if (a === void 0) return i === void 0 ? void 0 : {
    check: "floor",
    message: i
  };
  const o = n.mainVersion === void 0 ? void 0 : Qd(n.mainVersion),
    l = n.rollback === !0 || o === void 0 || rj(o, a) >= 0,
    d = Date.parse(n.builtAt);
  if (!(d >= s && (r === void 0 || d >= Date.parse(r.builtAt)) && l)) {
    if (a.pre !== void 0) return i !== void 0 ? {
      check: "floor",
      message: i
    } : l ? void 0 : {
      check: "older",
      message: `records ${n.mainVersion}, older than this client's ${e}, and is not a rollback`
    };
    if (o === void 0) return {
      check: "floor",
      message: i ?? `packed ${n.builtAt}, before the module this client last served (packed ${r?.builtAt})`
    };
    if (!(o.major > a.major || o.major === a.major && o.minor > a.minor)) return {
      check: "before_cut",
      message: `records ${n.mainVersion}, from before the ${a.major}.${a.minor} release branch was cut; this client's built-in module already has that code`
    };
  }
}
function Xqe({
  candidate: e,
  candidateInstalledAt: t,
  running: n
}) {
  if (n === void 0) return;
  const r = n.generation === void 0 ? "the module running" : `generation ${n.generation.slice(0, 12)} that runs`,
    s = Date.parse(n.module.builtAt),
    i = Qqe(s, n.stagedAt);
  if (i === void 0) return;
  const a = i === s || n.stagedAt === void 0 ? "" : `, staged here ${new Date(n.stagedAt).toISOString()}${i === n.stagedAt ? "" : `, ordered as of ${new Date(i).toISOString()}`}`,
    o = `${r} (packed ${n.module.builtAt}${a})`,
    l = Date.parse(e.builtAt);
  if (Number.isNaN(l)) return `builtAt ${JSON.stringify(e.builtAt)} is not a date, so it cannot be ordered against ${o}`;
  if (!(n.module.rollback === !0 && l > s) && t !== void 0 && n.stagedAt !== void 0 && t < n.stagedAt && l < i + oy) return `installed here ${new Date(t).toISOString()}, before this client staged ${r} (staged here ${new Date(n.stagedAt).toISOString()}), so the pointer naming it is stale; never backwards`;
  if (!(l >= i)) return e.rollback === !0 ? l >= i - oy ? void 0 : `a rollback packed ${e.builtAt}, more than ${kM} minutes before ${o}, so the pointer naming it is stale; never backwards` : `packed ${e.builtAt}, before ${o}; never backwards`;
}
function Qqe(e, t) {
  return Number.isNaN(e) ? t : t === void 0 ? e : Math.max(Math.min(e, t), e - oy);
}
function Zqe(e, t, n) {
  const r = `extension host pid ${t.pid}`;
  if (e.requiredRevision !== t.interfaceRevision) throw new tn(`built against interface revision ${e.requiredRevision}; ${r} runs revision ${t.interfaceRevision}`, "revision");
  const s = t.requiredCapabilities.filter(l => !e.capabilities.includes(l));
  if (s.length > 0) throw new tn(`lacks capabilities ${r} requires: ${s.join(", ")}`, "capabilities");
  const i = e.natives.filter(l => !t.natives.includes(l));
  if (i.length > 0) throw new tn(`requires natives ${r} does not provide: ${i.join(", ")}`, "natives");
  const a = Yqe({
    range: e.engines?.cursor,
    clientVersion: t.clientVersion
  });
  if (a !== void 0) throw new tn(a, "client");
  const o = Jqe({
    clientVersion: t.clientVersion,
    clientBuiltAt: t.floor.builtAt
  }, iy(e), {
    lastServed: n
  });
  if (o !== void 0) throw new tn(o.message, o.check);
}
var Ki,
  ay,
  qt,
  oj,
  cj,
  lj,
  dj,
  uj,
  mj,
  kM,
  oy,
  pj = g({
    "agentHarnessManifest.js"() {
      "use strict";

      p(), Ah(), Ki = "manifest.json", ay = 1, qt = {
        manifestBytes: 1024 * 1024,
        files: 1024,
        fileBytes: 512 * 1024 * 1024,
        name: 255,
        label: 200,
        commit: 128,
        builtAt: 64,
        mainVersion: 64,
        kind: 32,
        list: 256,
        capability: 64,
        packDepth: 8,
        packBytes: 64 * 1024,
        requiredRevision: 1e6
      }, oj = /^(@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/, cj = /\.(?:node|dylib|dll)$|\.so(?:\.\d+)*$/i, lj = /^[a-z0-9][a-z0-9-]*$/, dj = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i, uj = /[<>:"|?*]/, mj = /^(\d{1,9})\.(\d{1,9})\.(\d{1,9})(?:-pre\.(\d{1,9})(?:\.patch\.(\d{1,9}))?)?$/, kM = 5, oy = kM * 6e4;
    }
  });
import * as hj from "crypto";
import * as Ph from "fs";
import * as eKe from "path";
function gj(e) {
  return e !== void 0 && Qd(e)?.pre !== void 0;
}
function tKe(e, t) {
  return e[Zd] === !0 && gj(t) ? [`--${Zd}`] : [];
}
function nKe({
  isBuilt: e,
  devKeySwitch: t = !1,
  version: n
}) {
  return {
    enforce: !0,
    keys: !e || t && gj(n) ? [...bM, RM] : bM
  };
}
function rKe(e, t) {
  const n = Buffer.from(e, "utf8");
  return Buffer.concat([Buffer.from(`DSSEv1 ${n.length} `, "utf8"), n, Buffer.from(` ${t.byteLength} `, "utf8"), t]);
}
function fj(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function SM(e, t, n) {
  return typeof e == "string" && e.length > 0 && e.length <= t && n.test(e);
}
function sKe() {
  return {
    status: "malformed",
    problem: CM
  };
}
function iKe(e) {
  if (e.byteLength > zi.bytes) return CM;
  let t;
  try {
    t = JSON.parse(Buffer.from(e).toString("utf8"));
  } catch {
    return `${ys} is not JSON`;
  }
  if (!fj(t) || t.schema !== wM) return `${ys} is not schema ${wM}`;
  if (t.payloadType !== yM) return `${ys} signs ${JSON.stringify(t.payloadType)}, not a manifest`;
  const {
    signatures: n
  } = t;
  if (!Array.isArray(n) || n.length === 0 || n.length > zi.signatures) return `${ys} must list 1..${zi.signatures} signatures`;
  const r = [];
  for (const [s, i] of n.entries()) {
    if (!fj(i) || !SM(i.keyId, zi.keyId, EM) || !SM(i.algorithm, zi.algorithm, EM) || !SM(i.signature, zi.signature, vj)) return `${ys} signatures.${s} needs a keyId, an algorithm and a base64 signature`;
    r.push({
      keyId: i.keyId,
      algorithm: i.algorithm,
      signature: i.signature
    });
  }
  return r;
}
function aKe(e, t, n) {
  try {
    const r = hj.createPublicKey({
      key: Buffer.from(e.spki, "base64"),
      format: "der",
      type: "spki"
    });
    return hj.verify("sha256", t, {
      key: r,
      dsaEncoding: "der"
    }, Buffer.from(n, "base64"));
  } catch {
    return !1;
  }
}
function oKe({
  manifest: e,
  signature: t,
  keys: n
}) {
  if (t === void 0) return {
    status: "unsigned"
  };
  const r = iKe(t);
  if (typeof r == "string") return {
    status: "malformed",
    problem: r
  };
  const s = rKe(yM, e),
    i = [],
    a = [];
  for (const o of r) {
    const l = n.find(d => d.keyId === o.keyId);
    if (l === void 0 || o.algorithm !== _j) {
      a.push(o.keyId);
      continue;
    }
    if (aKe(l, s, o.signature)) return {
      status: "valid",
      keyId: l.keyId
    };
    i.push(o.keyId);
  }
  return i.length > 0 ? {
    status: "invalid",
    keyIds: i
  } : {
    status: "untrusted",
    keyIds: a
  };
}
function cKe(e) {
  switch (e.status) {
    case "valid":
      return `is signed by ${e.keyId}`;
    case "unsigned":
      return `has no ${ys}`;
    case "untrusted":
      return `is signed only by keys this build does not trust (${e.keyIds.join(", ")})`;
    case "invalid":
      return `has a signature from ${e.keyIds.join(", ")} that does not verify over its manifest`;
    case "malformed":
      return `has an unreadable signature: ${e.problem}`;
  }
}
function lKe(e) {
  const t = eKe.join(e, ys);
  let n;
  try {
    n = Ph.lstatSync(t);
  } catch (s) {
    if (pn(s, "ENOENT")) return;
    throw s;
  }
  if (!n.isFile()) throw new Error(`${ys} is not a regular file`);
  const r = Ph.openSync(t, "r");
  try {
    const s = Math.min(Ph.fstatSync(r).size, zi.bytes + 1),
      i = Buffer.alloc(s);
    let a = 0;
    for (; a < s;) {
      const o = Ph.readSync(r, i, a, s - a, a);
      if (o === 0) break;
      a += o;
    }
    return i.subarray(0, a);
  } finally {
    Ph.closeSync(r);
  }
}
var ys,
  yM,
  wM,
  _j,
  zi,
  EM,
  vj,
  bM,
  RM,
  Zd,
  CM,
  IM = g({
    "agentHarnessSignature.js"() {
      "use strict";

      p(), dM(), pj(), ys = "manifest.sig", yM = "application/vnd.cursor.agent-harness.manifest+json", wM = 1, _j = "ecdsa-p256-sha256", zi = {
        bytes: 16 * 1024,
        signatures: 8,
        keyId: 64,
        algorithm: 64,
        signature: 256
      }, EM = /^[A-Za-z0-9._-]+$/, vj = /^[A-Za-z0-9+/]+={0,2}$/, bM = [{
        keyId: "harness-prod-1",
        spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAED+hfLq9Hmi9Lc/tHqO9nNNaKb/Y9UiJ3OJKflOhVsnJck0aLox8SYnE6dY6qgeSv0LAgUNGSBHlEjtr7U5nJ0g=="
      }, {
        keyId: "harness-standby-1",
        spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAErZJDN/jiDTP13zIP1nhdVHUogD5CKlMmFkdtvl7nR7w1ukb0DqavYsrp63pudRGrXoVv2LLUi+TnaHoSQURX+g=="
      }], RM = {
        keyId: "harness-dev-only-1",
        spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEOgqYCkjo2I6HlIeMuNoY5HlRwm0kCWlRqsp6TRpFXDZFyO68/9QfIbQg3vl/V6MAkTKMY0LRzqlrViKpfIRsvA=="
      }, Zd = "agent-harness-trust-dev-key", CM = `${ys} is more than ${zi.bytes} bytes`;
    }
  });
function dKe(e) {
  switch (e) {
    case "glass":
      return "Agents Window";
    case "unifiedAgent":
      return "Unified Agent";
    case "editor":
      return "Editor";
    default:
      return;
  }
}
var eu,
  uKe = g({
    "extensionHostStarter.js"() {
      "use strict";

      p(), le(), Ge(), re(), j(), Vt(), te(), Hi(), gt(), ot(), Oqe(), qi(), ze(), ht(), IM(), eu = class extends Y {
        constructor(e, t, n, r, s, i, a) {
          super(), this._logService = e, this._lifecycleMainService = t, this._windowsMainService = n, this._configurationService = r, this._nativeHostMainService = s, this._environmentMainService = i, this._productService = a, this._extHosts = new Map(), this._shutdown = !1, this._register(this._lifecycleMainService.onWillShutdown(o => {
            this._shutdown = !0, o.join("extHostStarter", this._waitForAllExit(6e3));
          }));
        }
        dispose() {
          super.dispose();
        }
        _getExtHost(e) {
          const t = this._extHosts.get(e);
          if (!t) throw new Error("Unknown extension host!");
          return t;
        }
        onDynamicStdout(e) {
          return this._getExtHost(e).onStdout;
        }
        onDynamicStderr(e) {
          return this._getExtHost(e).onStderr;
        }
        onDynamicMessage(e) {
          return this._getExtHost(e).onMessage;
        }
        onDynamicExit(e) {
          return this._getExtHost(e).onExit;
        }
        onDynamicCrash(e) {
          return O.map(this._getExtHost(e).onCrash, ({
            code: t,
            reason: n
          }) => ({
            code: t,
            reason: n
          }));
        }
        async createExtensionHost() {
          if (this._shutdown) throw $l();
          const e = String(++eu._lastId),
            t = new ph(this._logService, this._windowsMainService, this._lifecycleMainService);
          this._extHosts.set(e, t);
          const n = t.onExit(({
            pid: r,
            code: s,
            signal: i
          }) => {
            n.dispose(), this._logService.info(`Extension host with pid ${r} exited with code: ${s}, signal: ${i}.`), setTimeout(() => {
              t.dispose(), this._extHosts.delete(e);
            }), setTimeout(() => {
              try {
                process.kill(r, 0), this._logService.error(`Extension host with pid ${r} still exists, forcefully killing it...`), process.kill(r);
              } catch {}
            }, 1e3);
          });
          return {
            id: e
          };
        }
        async start(e, t) {
          if (this._shutdown) throw $l();
          let n = ["--skipWorkspaceStorageLock"],
            r = t.execArgv;
          n.push(...tKe(this._environmentMainService.args, this._productService.version)), (this._configurationService.getValue("application.experimental.extensionMonitor.enabled") ?? !1) && (r = await this._getPatchedExecArgv(t.execArgv ?? []), n.push("--monitorExtensions"));
          const i = t.env.CURSOR_EXTENSION_HOST_ROLE ? `(${t.env.CURSOR_EXTENSION_HOST_ROLE})` : "",
            a = t.env.CURSOR_WORKSPACE_LABEL || dKe(t.env.CURSOR_LAYOUT) || "empty",
            o = ["extension-host"];
          i && o.push(i), o.push(a, `[${t.responseWindowId}-${e}]`);
          const l = this._getExtHost(e);
          return l.start({
            ...t,
            processTitle: o.join(" "),
            type: "extensionHost",
            entryPoint: "vs/workbench/api/node/extensionHostProcess",
            args: n,
            execArgv: r,
            allowLoadingUnsignedLibraries: !0,
            respondToAuthRequestsFromMainProcess: !0,
            correlationId: e
          }), {
            pid: await O.toPromise(l.onSpawn)
          };
        }
        async enableInspectPort(e) {
          if (this._shutdown) throw $l();
          const t = this._extHosts.get(e);
          return t ? t.enableInspectPort() : !1;
        }
        async kill(e) {
          if (this._shutdown) throw $l();
          const t = this._extHosts.get(e);
          t && t.kill();
        }
        async _killAllNow() {
          for (const [, e] of this._extHosts) e.kill();
        }
        async _waitForAllExit(e) {
          const t = [];
          for (const [, n] of this._extHosts) t.push(n.waitForExit(e));
          return Zn.settled(t).then(() => {});
        }
        async _getPatchedExecArgv(e) {
          const t = [...e];
          t.indexOf("--nolazy") === -1 && t.unshift("--nolazy");
          const n = t.findIndex(a => a.startsWith("--inspect-brk="));
          if (n !== -1) {
            const a = t[n].split("=")[1];
            return t[n] = `--inspect=${a}`, t;
          }
          const r = t.findIndex(a => a.startsWith("--inspect=")),
            s = t.findIndex(a => a.startsWith("--inspect-port="));
          if (r !== -1 || s !== -1) return t;
          const i = await this._findDebugPort();
          return i !== 0 ? t.push(`--inspect=127.0.0.1:${i}`) : t.push("--inspect-port=0"), t;
        }
        async _findDebugPort() {
          return await this._nativeHostMainService.findFreePort(Dqe(), 10, 5e3, 2048);
        }
      }, eu._lastId = 0, eu = W([w(0, Z), w(1, ft), w(2, dt), w(3, lt), w(4, Ss), w(5, je), w(6, Qe)], eu);
    }
  }),
  Nh,
  mKe = g({
    "externalTerminal.js"() {
      "use strict";

      p(), ne(), Nh = Q("externalTerminal");
    }
  }),
  pKe,
  Dh,
  hKe = g({
    "externalTerminal.js"() {
      "use strict";

      p(), ne(), pKe = Q("externalTerminal"), Dh = "Terminal.app";
    }
  });
import * as tu from "child_process";
function nu(e) {
  const t = {
    ...e.env
  };
  return F$e(t), t;
}
function AM(e) {
  return "errno" in e && e.errno === "ENOENT" && "path" in e && typeof e.path == "string" ? new Error(E(2022, null, e.path)) : e;
}
function gKe(e) {
  let t = "";
  for (const n of e) n.indexOf(" ") >= 0 ? t += '"' + n + '"' : t += n, t += " ";
  return t;
}
var MM,
  cy,
  ly,
  PM,
  NM,
  Tj,
  DM,
  OM,
  fKe = g({
    "externalTerminalService.js"() {
      "use strict";

      p(), uc(), $e(), be(), oe(), RS(), fn(), bh(), Le(), hKe(), MM = E(2017, null), cy = class {
        async getDefaultTerminalForPlatforms() {
          return {
            windows: PM.getDefaultTerminalWindows(),
            linux: await OM.getDefaultTerminalLinuxReady(),
            osx: "xterm"
          };
        }
      }, ly = class ja extends cy {
        openTerminal(t, n) {
          return this.spawnTerminal(tu, t, W$(), n);
        }
        spawnTerminal(t, n, r, s) {
          const i = n.windowsExec || ja.getDefaultTerminalWindows();
          s && s[1] === ":" && (s = s[0].toUpperCase() + s.substr(1));
          const a = kt(i, ".exe").toLowerCase();
          if (a === "cmder") return t.spawn(i, s ? [s] : void 0), Promise.resolve(void 0);
          const o = ["/c", "start", "/wait"];
          return i.indexOf(" ") >= 0 && o.push(i), o.push(i), a === "wt" && o.push("-d ."), new Promise((l, d) => {
            const u = nu(process),
              m = t.spawn(r, o, {
                cwd: s,
                env: u,
                detached: !0
              });
            m.on("error", d), m.on("exit", () => l());
          });
        }
        async runInTerminal(t, n, r, s, i) {
          const a = "windowsExec" in i && i.windowsExec ? i.windowsExec : ja.getDefaultTerminalWindows(),
            o = await ja.getWtExePath();
          return new Promise((l, d) => {
            const u = `"${n} - ${MM}"`,
              m = `"${r.join('" "')}" & pause`,
              f = Object.assign({}, nu(process), s);
            Object.keys(f).filter(y => f[y] === null).forEach(y => delete f[y]);
            const v = {
              cwd: n,
              env: f,
              windowsVerbatimArguments: !0
            };
            let T, S;
            kt(a, ".exe") === "wt" ? (T = a, S = ["-d", ".", ja.CMD, "/c", m]) : o ? (T = o, S = ["-d", ".", a, "/c", m]) : (T = ja.CMD, S = ["/c", "start", u, "/wait", a, "/c", `"${m}"`]), tu.spawn(T, S, v).on("error", y => {
              d(AM(y));
            }), l(void 0);
          });
        }
        static getDefaultTerminalWindows() {
          if (!ja._DEFAULT_TERMINAL_WINDOWS) {
            const t = !!process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432");
            ja._DEFAULT_TERMINAL_WINDOWS = `${process.env.windir ? process.env.windir : "C:\\Windows"}\\${t ? "Sysnative" : "System32"}\\cmd.exe`;
          }
          return ja._DEFAULT_TERMINAL_WINDOWS;
        }
        static async getWtExePath() {
          try {
            return await zS("wt");
          } catch {
            return;
          }
        }
      }, ly.CMD = "cmd.exe", W([Fe], ly, "getWtExePath", null), PM = ly, NM = class z5e extends cy {
        openTerminal(t, n) {
          return this.spawnTerminal(tu, t, n);
        }
        runInTerminal(t, n, r, s, i) {
          const a = i.osxExec || Dh;
          return new Promise((o, l) => {
            if (a === Dh || a === "iTerm.app") {
              const d = a === Dh ? "TerminalHelper" : "iTermHelper",
                m = [Yt.asFileUri(`vs/workbench/contrib/externalTerminal/node/${d}.scpt`).fsPath, "-t", t || MM, "-w", n];
              for (const T of r) m.push("-a"), m.push(T);
              if (s) {
                const T = Object.assign({}, nu(process), s);
                for (const S in T) {
                  const k = T[S];
                  k === null ? (m.push("-u"), m.push(S)) : (m.push("-e"), m.push(`${S}=${k}`));
                }
              }
              let f = "";
              const v = tu.spawn(z5e.OSASCRIPT, m);
              v.on("error", T => {
                l(AM(T));
              }), v.stderr.on("data", T => {
                f += T.toString();
              }), v.on("exit", T => {
                if (T === 0) o(void 0);else if (f) {
                  const S = f.split(`
`, 1);
                  l(new Error(S[0]));
                } else l(new Error(E(2018, null, d, T)));
              });
            } else l(new Error(E(2019, null, a)));
          });
        }
        spawnTerminal(t, n, r) {
          const s = n.osxExec || Dh;
          return new Promise((i, a) => {
            const o = ["-a", s];
            r && o.push(r);
            const l = nu(process),
              d = t.spawn("/usr/bin/open", o, {
                cwd: r,
                env: l
              });
            d.on("error", a), d.on("exit", () => i());
          });
        }
      }, NM.OSASCRIPT = "/usr/bin/osascript", Tj = NM, DM = class zo extends cy {
        openTerminal(t, n) {
          return this.spawnTerminal(tu, t, n);
        }
        runInTerminal(t, n, r, s, i) {
          const a = i.linuxExec ? Promise.resolve(i.linuxExec) : zo.getDefaultTerminalLinuxReady();
          return new Promise((o, l) => {
            const d = [];
            a.then(u => {
              u.indexOf("gnome-terminal") >= 0 ? d.push("-x") : d.push("-e"), d.push("bash"), d.push("-c");
              const m = `${gKe(r)}; echo; read -p "${zo.WAIT_MESSAGE}" -n1;`;
              d.push(`''${m}''`);
              const f = Object.assign({}, nu(process), s);
              Object.keys(f).filter(k => f[k] === null).forEach(k => delete f[k]);
              const v = {
                cwd: n,
                env: f
              };
              let T = "";
              const S = tu.spawn(u, d, v);
              S.on("error", k => {
                l(AM(k));
              }), S.stderr.on("data", k => {
                T += k.toString();
              }), S.on("exit", k => {
                if (k === 0) o(void 0);else if (T) {
                  const y = T.split(`
`, 1);
                  l(new Error(y[0]));
                } else l(new Error(E(2021, null, u, k)));
              });
            });
          });
        }
        static async getDefaultTerminalLinuxReady() {
          if (!zo._DEFAULT_TERMINAL_LINUX_READY) if (!Be) zo._DEFAULT_TERMINAL_LINUX_READY = Promise.resolve("xterm");else {
            const t = await ae.exists("/etc/debian_version");
            zo._DEFAULT_TERMINAL_LINUX_READY = new Promise(n => {
              t ? n("x-terminal-emulator") : process.env.DESKTOP_SESSION === "gnome" || process.env.DESKTOP_SESSION === "gnome-classic" ? n("gnome-terminal") : process.env.DESKTOP_SESSION === "kde-plasma" ? n("konsole") : process.env.COLORTERM ? n(process.env.COLORTERM) : process.env.TERM ? n(process.env.TERM) : n("xterm");
            });
          }
          return zo._DEFAULT_TERMINAL_LINUX_READY;
        }
        spawnTerminal(t, n, r) {
          const s = n.linuxExec ? Promise.resolve(n.linuxExec) : zo.getDefaultTerminalLinuxReady();
          return new Promise((i, a) => {
            s.then(o => {
              const l = nu(process),
                d = t.spawn(o, [], {
                  cwd: r,
                  env: l
                });
              d.on("error", a), d.on("exit", () => i());
            });
          });
        }
      }, DM.WAIT_MESSAGE = E(2020, null), OM = DM;
    }
  });
function kj(e, t) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${Lh}*?`;
    default:
      return `(?:${Oh}|${Lh}+${Oh}${t ? `|${Oh}${Lh}+` : ""})*?`;
  }
}
function Sj(e, t) {
  if (!e) return [];
  const n = [];
  let r = !1,
    s = !1,
    i = "";
  for (const a of e) {
    switch (a) {
      case t:
        if (!r && !s) {
          n.push(i), i = "";
          continue;
        }
        break;
      case "{":
        r = !0;
        break;
      case "}":
        r = !1;
        break;
      case "[":
        s = !0;
        break;
      case "]":
        s = !1;
        break;
    }
    i += a;
  }
  return i && n.push(i), n;
}
function yj(e) {
  if (!e) return "";
  let t = "";
  const n = Sj(e, FM);
  if (n.every(r => r === ru)) t = ".*";else {
    let r = !1;
    n.forEach((s, i) => {
      if (s === ru) {
        if (r) return;
        t += kj(2, i === n.length - 1);
      } else {
        let a = !1,
          o = "",
          l = !1,
          d = "";
        for (const u of s) {
          if (u !== "}" && a) {
            o += u;
            continue;
          }
          if (l && (u !== "]" || !d)) {
            let m;
            u === "-" ? m = u : (u === "^" || u === "!") && !d ? m = "^" : u === FM ? m = "" : m = sc(u), d += m;
            continue;
          }
          switch (u) {
            case "{":
              a = !0;
              continue;
            case "[":
              l = !0;
              continue;
            case "}":
              {
                const f = `(?:${Sj(o, ",").map(v => yj(v)).join("|")})`;
                t += f, a = !1, o = "";
                break;
              }
            case "]":
              {
                t += "[" + d + "]", l = !1, d = "";
                break;
              }
            case "?":
              t += Lh;
              continue;
            case "*":
              t += kj(1);
              continue;
            default:
              t += sc(u);
          }
        }
        i < n.length - 1 && (n[i + 1] !== ru || i + 2 < n.length) && (t += Oh);
      }
      r = s === ru;
    });
  }
  return t;
}
function LM(e, t) {
  if (!e) return hi;
  let n;
  typeof e != "string" ? n = e.pattern : n = e, n = n.trim();
  const r = t.ignoreCase ?? !1,
    s = t.ignoreCase ?? !Be,
    i = {
      ...t,
      equals: r ? Pi : (d, u) => d === u,
      endsWith: r ? u3e : (d, u) => d.endsWith(u),
      isEqualOrParent: (d, u) => Di(d, u, s)
    },
    a = `${r ? n.toLowerCase() : n}_${!!t.trimForExclusions}_${r}`;
  let o = WM.get(a);
  if (o) return wj(o, e, i);
  let l;
  return Ij.test(n) ? o = vKe(n.substring(4), n, i) : (l = Aj.exec(UM(n, i))) ? o = TKe(l[1], n, i) : (t.trimForExclusions ? Pj : Mj).test(n) ? o = kKe(n, i) : (l = Nj.exec(UM(n, i))) ? o = Ej(l[1].substring(1), n, !0, i) : (l = Dj.exec(UM(n, i))) ? o = Ej(l[1], n, !1, i) : o = SKe(n, i), WM.set(a, o), wj(o, e, i);
}
function _Ke(e, t) {
  const n = t.length;
  if (n === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const r = Fn.charCodeAt(0),
    s = t.charCodeAt(n - 1) === r;
  let i = !0;
  for (let a = 0; a < n; a++) if (t.charCodeAt(a) > 127) {
    i = !1;
    break;
  }
  if (i) {
    const a = t.toLowerCase(),
      o = u => u >= 65 && u <= 90 ? u + 32 : u,
      l = o(a.charCodeAt(0)),
      d = n > 1 ? o(a.charCodeAt(n - 1)) : l;
    return {
      ...e,
      isEqualOrParent(u, m) {
        if (u.length < n) return !1;
        if (u.length > n) {
          const v = s ? n - 1 : n;
          if (u.charCodeAt(v) !== r) return !1;
        }
        let f = u.charCodeAt(0);
        if (f !== l) {
          if (f > 127) return Di(u, t, !0);
          if (f = o(f), f !== l) return !1;
        }
        if (n > 1) {
          let v = u.charCodeAt(n - 1);
          if (v !== d) {
            if (v > 127) return Di(u, t, !0);
            if (v = o(v), v !== d) return !1;
          }
        }
        for (let v = 0; v < n; v++) {
          const T = u.charCodeAt(v),
            S = a.charCodeAt(v);
          if (T === S) continue;
          if (T > 127) return Di(u, t, !0);
          let k = T;
          if (k >= 65 && k <= 90 && (k += 32), k !== S) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(a, o) {
      return Di(a, t, !0);
    }
  };
}
function wj(e, t, n) {
  if (typeof t == "string") return e;
  const r = t.base,
    s = r.length,
    a = n.ignoreCase ?? !Be ? _Ke(n, r) : n,
    o = Fn.charCodeAt(0),
    l = function (d, u) {
      if (!a.isEqualOrParent(d, r)) return null;
      let m = s;
      for (; m < d.length && d.charCodeAt(m) === o;) m++;
      return e(d.substring(m), u);
    };
  return l.allBasenames = e.allBasenames, l.allPaths = e.allPaths, l.basenames = e.basenames, l.patterns = e.patterns, l;
}
function UM(e, t) {
  return t.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function vKe(e, t, n) {
  return function (r, s) {
    return typeof r == "string" && n.endsWith(r, e) ? t : null;
  };
}
function TKe(e, t, n) {
  const r = `/${e}`,
    s = `\\${e}`,
    i = function (o, l) {
      return typeof o != "string" ? null : l ? n.equals(l, e) ? t : null : n.equals(o, e) || n.endsWith(o, r) || n.endsWith(o, s) ? t : null;
    },
    a = [e];
  return i.basenames = a, i.patterns = [t], i.allBasenames = a, i;
}
function kKe(e, t) {
  const n = bj(e.slice(1, -1).split(",").map(o => LM(o, t)).filter(o => o !== hi), e),
    r = n.length;
  if (!r) return hi;
  if (r === 1) return n[0];
  const s = function (o, l) {
      for (let d = 0, u = n.length; d < u; d++) if (n[d](o, l)) return e;
      return null;
    },
    i = n.find(o => !!o.allBasenames);
  i && (s.allBasenames = i.allBasenames);
  const a = n.reduce((o, l) => l.allPaths ? o.concat(l.allPaths) : o, []);
  return a.length && (s.allPaths = a), s;
}
function Ej(e, t, n, r) {
  const s = Fn === Ue.sep,
    i = s ? e : e.replace(Cj, Fn),
    a = Fn + i,
    o = Ue.sep + e;
  let l;
  return n ? l = function (d, u) {
    return typeof d == "string" && (r.equals(d, i) || r.endsWith(d, a) || !s && (r.equals(d, e) || r.endsWith(d, o))) ? t : null;
  } : l = function (d, u) {
    return typeof d == "string" && (r.equals(d, i) || !s && r.equals(d, e)) ? t : null;
  }, l.allPaths = [(n ? "*/" : "./") + e], l;
}
function SKe(e, t) {
  try {
    const n = new RegExp(`^${yj(e)}$`, t.ignoreCase ? "i" : void 0);
    return function (r) {
      return n.lastIndex = 0, typeof r == "string" && n.test(r) ? e : null;
    };
  } catch {
    return hi;
  }
}
function yKe(e, t, n) {
  return !e || typeof t != "string" ? !1 : typeof n == "function" ? xM(e)(t, void 0, n) : xM(e, n)(t);
}
function xM(e, t = {}) {
  if (!e) return BM;
  if (typeof e == "string" || wKe(e)) {
    const n = LM(e, t);
    if (n === hi) return BM;
    const r = function (s, i) {
      return !!n(s, i);
    };
    return n.allBasenames && (r.allBasenames = n.allBasenames), n.allPaths && (r.allPaths = n.allPaths), r;
  }
  return EKe(e, t);
}
function wKe(e) {
  const t = e;
  return t ? typeof t.base == "string" && typeof t.pattern == "string" : !1;
}
function EKe(e, t) {
  const n = bj(Object.getOwnPropertyNames(e).map(o => bKe(o, e[o], t)).filter(o => o !== hi)),
    r = n.length;
  if (!r) return hi;
  if (!n.some(o => !!o.requiresSiblings)) {
    if (r === 1) return n[0];
    const o = function (u, m) {
        for (let f = 0, v = n.length; f < v; f++) {
          const T = n[f](u, m);
          if (typeof T == "string") return T;
        }
        return null;
      },
      l = n.find(u => !!u.allBasenames);
    l && (o.allBasenames = l.allBasenames);
    const d = n.reduce((u, m) => m.allPaths ? u.concat(m.allPaths) : u, []);
    return d.length && (o.allPaths = d), o;
  }
  const s = function (o, l, d) {
      let u, m;
      for (let f = 0, v = n.length; f < v; f++) {
        const T = n[f];
        T.requiresSiblings && d && (l || (l = kt(o)), u || (u = l.substr(0, l.length - ql(o).length)));
        const S = T(o, l, u, d);
        if (typeof S == "string") return S;
        F3(S) && (m || (m = []), m.push(S));
      }
      return m ? (async () => {
        for (const f of m) {
          const v = await f;
          if (typeof v == "string") return v;
        }
        return null;
      })() : null;
    },
    i = n.find(o => !!o.allBasenames);
  i && (s.allBasenames = i.allBasenames);
  const a = n.reduce((o, l) => l.allPaths ? o.concat(l.allPaths) : o, []);
  return a.length && (s.allPaths = a), s;
}