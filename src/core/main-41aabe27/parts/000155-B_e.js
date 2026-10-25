function B_e(e, t) {
  if (typeof e != "object" || e === null || Object.getPrototypeOf(e) !== Object.prototype) return !1;
  const n = Object.entries(e),
    r = t.includes(Ua) ? G_e : [];
  return t.every(s => Object.prototype.hasOwnProperty.call(e, s)) && n.every(([s, i]) => (t.includes(s) || r.includes(s)) && typeof i == "string" && /^[a-z0-9_]{1,64}$/.test(i));
}
function qtt(e, t) {
  return Object.prototype.hasOwnProperty.call(I2, e) && B_e(t, I2[e]);
}
function Ktt(e, t, n) {
  return !Object.prototype.hasOwnProperty.call(A2, e) || typeof t != "number" || !Number.isFinite(t) || t < 0 ? !1 : B_e(n, A2[e]);
}
var Ef,
  Ua,
  G_e,
  I2,
  A2,
  F1 = g({
    "tracingService.js"() {
      "use strict";

      p(), Hs(), ne(), Ef = Q("tracingService"), Ua = "module_version", G_e = [RA, ...CA], I2 = {
        "agent_host.updater.outcome": ["kind", "module_channel", Ua, "reason", "rollout_percent", "remote"],
        "agent_host.updater.retry": ["kind", "class", "phase", "module_channel", "remote"],
        "agent_host.updater.signature": ["status", "enforced", "module_channel", Ua, "remote"],
        "agent_host.updater.heartbeat": ["state", "module_age", "rollout_percent", "module_channel", Ua, "remote"],
        "agent_host.updater.sidecar": ["record", "result", "remote"]
      }, A2 = {
        "agent_host.updater.apply_delay_ms": ["kind", "module_channel", Ua, "remote"],
        "agent_host.updater.stage_ms": ["result", "module_channel", Ua, "remote"],
        "agent_host.updater.fetch_ms": ["result", "module_channel", Ua, "remote"],
        "agent_host.updater.fetch_bytes": ["result", "module_channel", Ua, "remote"]
      };
    }
  });
import { createHash as ztt } from "crypto";
async function Ytt(e, t) {
  let n = 0;
  const r = e.toString("utf8"),
    s = [];
  let i = "";
  const a = Math.max(1, Math.floor(t.yieldEveryChars ?? j_e)),
    o = t.yieldToEventLoop ?? rnt;
  let l = 0;
  const d = {
      inPrivateKey: !1
    },
    u = [...t.paths, {
      value: t.homeDir,
      placeholder: "~"
    }].filter(m => typeof m.value == "string" && m.value.length > 0).sort((m, f) => f.value.length - m.value.length);
  for (let m = 0; m < r.length;) {
    const f = ent(r, m, a),
      v = f - m;
    m = f;
    const T = i + r.slice(m - v, m),
      S = Ztt(T, m === r.length);
    let k = T.slice(0, S);
    if (i = T.slice(S), k.length > 0) {
      if (d.inPrivateKey || k.includes("PRIVATE KEY-----")) {
        const y = tnt(k, d);
        k = y.value, n += y.count;
      }
      for (const y of u) {
        const b = Qtt(k, y.value);
        b > 0 && (n += b, k = k.split(y.value).join(y.placeholder));
      }
      if (k.includes("/Users/") || k.includes("/home/")) {
        const y = V_e(k, /(\/Users\/|\/home\/)[^/\s'"]+/g, () => "~");
        k = y.value, n += y.count;
      }
      if (Xtt(k)) for (const y of K_e) {
        const b = V_e(k, y.pattern, y.replace);
        k = b.value, n += b.count;
      }
      s.push(k);
    }
    l += v, l >= a && m < r.length && (l = 0, await o());
  }
  return {
    rawTailSha256: ztt("sha256").update(e).digest("hex"),
    rawTailBytes: e.byteLength,
    sanitizedText: s.join(""),
    redactionCount: n
  };
}
function Jtt(e, t) {
  return [`raw_tail_sha256=${e.rawTailSha256}`, `raw_tail_bytes=${e.rawTailBytes}`, `file_bytes=${t}`, `truncated_to_tail=${t > e.rawTailBytes}`, `redaction_count=${e.redactionCount}`, "", "--- sanitized ShipIt_stderr.log tail ---", e.sanitizedText].join(`
`);
}
function V_e(e, t, n) {
  let r = 0;
  return {
    value: e.replace(t, (...i) => (r++, n(...i))),
    count: r
  };
}
function Xtt(e) {
  const t = e.toLowerCase();
  return t.includes("://") || t.includes("bearer") || t.includes("basic") || t.includes("negotiate") || t.includes("ntlm") || t.includes("digest") || t.includes("token") || t.includes("secret") || t.includes("password") || t.includes("passwd") || t.includes("pwd") || t.includes("api_key") || t.includes("api-key") || t.includes("apikey") || t.includes("access_key") || t.includes("access-key") || t.includes("accesskey") || t.includes("auth") || t.includes("cookie") || t.includes("credential") || t.includes("private_key") || t.includes("private-key") || e.includes("AKIA") || e.includes("ASIA") || t.includes("ghp_") || t.includes("gho_") || t.includes("ghu_") || t.includes("ghs_") || t.includes("ghr_") || t.includes("github_pat_") || t.includes("xox") || t.includes("npm_") || t.includes("sk-") || e.includes("eyJ");
}
function Qtt(e, t) {
  let n = 0,
    r = e.indexOf(t);
  for (; r !== -1;) n++, r = e.indexOf(t, r + t.length);
  return n;
}
function Ztt(e, t) {
  if (t) return e.length;
  const n = e.lastIndexOf(`
`);
  let r = e.lastIndexOf("\r");
  r === e.length - 1 && (r = e.lastIndexOf("\r", e.length - 2));
  const s = Math.max(r, n);
  return s === -1 ? 0 : e.charCodeAt(s) === 13 && e.charCodeAt(s + 1) === 10 ? s + 2 : s + 1;
}
function ent(e, t, n) {
  return Math.min(e.length, t + n);
}
function tnt(e, t) {
  let n = 0,
    r = 0,
    s = "";
  for (; r < e.length;) {
    if (t.inPrivateKey) {
      const l = M2.exec(e.slice(r));
      if (!l) return {
        value: $_e(e),
        count: n
      };
      t.inPrivateKey = !1, r += l.index + l[0].length;
      continue;
    }
    const i = q_e.exec(e.slice(r));
    if (!i) {
      s += e.slice(r);
      break;
    }
    s += e.slice(r, r + i.index), s += H_e, n++;
    const a = r + i.index + i[0].length,
      o = M2.exec(e.slice(a));
    if (!o) {
      if (nnt(e, a)) return t.inPrivateKey = !0, {
        value: s + $_e(e),
        count: n
      };
      r = a;
      continue;
    }
    r = a + o.index + o[0].length;
  }
  return {
    value: s,
    count: n
  };
}
function nnt(e, t) {
  for (let n = t; n < e.length; n++) {
    const r = e.charCodeAt(n);
    if (r === 10 || r === 13) return !0;
    if (e.charAt(n).trim().length > 0) return !1;
  }
  return !0;
}
function $_e(e) {
  return e.endsWith(`\r
`) ? `\r
` : e.endsWith(`
`) ? `
` : e.endsWith("\r") ? "\r" : "";
}
async function rnt() {
  await Rn(0);
}
var bf,
  j_e,
  H_e,
  q_e,
  M2,
  K_e,
  snt = g({
    "updateDiagnosticsLogSanitizer.js"() {
      "use strict";

      p(), le(), bf = "[REDACTED]", j_e = 64 * 1024, H_e = "[REDACTED:PRIVATE_KEY]", q_e = /-----BEGIN[^-\r\n]+PRIVATE KEY-----/, M2 = /-----END[^-\r\n]+PRIVATE KEY-----/, K_e = [{
        pattern: /([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)([^/\s:@]+):([^@\s/]+)@/g,
        replace: (e, t) => `${t}${bf}@`
      }, {
        pattern: /([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)([^/\s:@]{10,})@/g,
        replace: (e, t) => `${t}${bf}@`
      }, {
        pattern: /\b(Bearer|Basic|Negotiate|NTLM|Digest)\s+[A-Za-z0-9._~+/-]+=*/gi,
        replace: (e, t) => `${t} ${bf}`
      }, {
        pattern: /\b([A-Za-z0-9_.-]*(?:token|secret|password|passwd|pwd|api[_-]?key|access[_-]?key|auth|cookie|credential|private[_-]?key)[A-Za-z0-9_.-]*)(\s*[:=]\s*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\r\n'",}]+)/gi,
        replace: (e, t, n) => `${t}${n}${bf}`
      }, {
        pattern: /\bAKIA[0-9A-Z]{16}\b/g,
        replace: () => "[REDACTED:AWS_ACCESS_KEY]"
      }, {
        pattern: /\bASIA[0-9A-Z]{16}\b/g,
        replace: () => "[REDACTED:AWS_SESSION_KEY]"
      }, {
        pattern: /\bgh[pousr]_[A-Za-z0-9]{30,}\b/g,
        replace: () => "[REDACTED:GITHUB_TOKEN]"
      }, {
        pattern: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g,
        replace: () => "[REDACTED:GITHUB_TOKEN]"
      }, {
        pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g,
        replace: () => "[REDACTED:SLACK_TOKEN]"
      }, {
        pattern: /\bnpm_[A-Za-z0-9]{30,}\b/g,
        replace: () => "[REDACTED:NPM_TOKEN]"
      }, {
        pattern: /\bsk-[A-Za-z0-9_-]{20,}\b/g,
        replace: () => "[REDACTED:API_KEY]"
      }, {
        pattern: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,
        replace: () => "[REDACTED:JWT]"
      }];
    }
  });
import * as int from "fs";
async function ant(e, t, n = ont) {
  let r;
  try {
    r = await n(e);
    const s = (await r.stat()).size,
      i = Math.min(s, Math.max(0, Math.floor(t)));
    if (i <= 0) return {
      data: Buffer.alloc(0),
      fileBytes: s
    };
    const a = Buffer.allocUnsafe(i),
      {
        bytesRead: o
      } = await r.read(a, 0, i, s - i);
    return {
      data: a.subarray(0, o),
      fileBytes: s
    };
  } catch {
    return;
  } finally {
    if (r !== void 0) try {
      await r.close();
    } catch {}
  }
}
async function ont(e) {
  return int.promises.open(e, "r");
}
var cnt = g({
  "updateFileTail.js"() {
    "use strict";

    p();
  }
});
function lnt({
  raw: e,
  installationId: t
}) {
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return;
  }
  if (!z_e(n) || n.schemaVersion !== 1 || n.installationId !== t || n.status !== "failure") return;
  const r = {
      supervisorStatus: "failure",
      supervisorFailureCode: typeof n.code == "string" && Y_e.has(n.code) ? n.code : "unknown"
    },
    s = z_e(n.details) ? n.details : {};
  typeof s.phase == "string" && J_e.has(s.phase) && (r.supervisorTimeoutPhase = s.phase);
  const i = typeof s.line == "string" ? X_e.exec(s.line) : null;
  return i && (r.shipItErrorDomain = i[1], r.shipItErrorCode = Number(i[2])), r;
}
function z_e(e) {
  return typeof e == "object" && e !== null;
}
var Y_e,
  J_e,
  X_e,
  dnt = g({
    "updateSupervisorResult.js"() {
      "use strict";

      p(), Y_e = new Set(["overall_timeout", "version_mismatch", "shipit_install_cancelled", "shipit_install_error", "shipit_attempts_exhausted", "shipit_update_bundle_missing", "shipit_relaunch_failed"]), J_e = new Set(["armed", "waitingForOldApp", "installing", "swapped", "restarting", "confirmed"]), X_e = /Error Domain=([A-Za-z][A-Za-z0-9_.]{0,80}) Code=(-?\d{1,10})\b/;
    }
  });
import xa from "electron";
import { spawn as Q_e, spawnSync as P2 } from "child_process";
import * as nn from "fs";
import * as unt from "original-fs";
import { homedir as N2 } from "os";
import { basename as mnt, dirname as Ti, join as Sn } from "path";
function pnt(e) {
  return e?.match(/OSStatus error (-?\d+)/)?.[1];
}
function hnt(e) {
  const t = Number(e);
  return t <= -60001 && t >= -60099;
}
function Z_e() {
  const e = D2();
  if (!e) return;
  const t = eve(e);
  for (let n = 0; n < 100; n++) {
    const r = n === 0 ? "ShipIt_stderr.log" : `ShipIt_stderr.log.${n}`,
      s = Sn(t, r);
    try {
      return nn.accessSync(s, nn.constants.W_OK), s;
    } catch {
      if (!nn.existsSync(s)) return s;
    }
  }
  return Sn(t, "ShipIt_stderr.log");
}
function eve(e) {
  return Sn(N2(), "Library", "Caches", `${e}.ShipIt`);
}
function gnt(e) {
  let t;
  try {
    t = nn.readdirSync(e).filter(s => !s.startsWith("ShipIt_std"));
  } catch {
    return !1;
  }
  if (t.length === 0) return !1;
  const n = `${e}.stale-${Date.now()}`;
  let r = 0;
  try {
    nn.mkdirSync(n);
    for (const s of t) nn.renameSync(Sn(e, s), Sn(n, s)), r++;
  } catch {}
  return unt.promises.rm(n, {
    recursive: !0,
    force: !0
  }).catch(() => {}), r === t.length;
}
function D2() {
  try {
    const e = Ti(Ti(process.execPath)),
      r = nn.readFileSync(Sn(e, "Info.plist"), "utf8").match(/<key>CFBundleIdentifier<\/key>\s*<string>([^<]+)<\/string>/)?.[1]?.trim();
    return r && r.length > 0 ? r : void 0;
  } catch {
    return;
  }
}
async function fnt(e) {
  const t = Z_e();
  if (!t) return;
  const n = await ant(t, e);
  if (n === void 0) return;
  const r = Ti(Ti(process.execPath)),
    s = await Ytt(n.data, {
      homeDir: N2(),
      paths: [{
        value: Ti(t),
        placeholder: "<shipItDir>"
      }, {
        value: r,
        placeholder: "<appContentsDir>"
      }, {
        value: Ti(r),
        placeholder: "<appBundle>"
      }]
    });
  return {
    filename: "ShipIt_stderr.sanitized.log",
    data: Jtt(s, n.fileBytes),
    contentType: "text/plain"
  };
}
function _nt(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (!O2(t)) return;
  const n = t;
  if (!(n.schemaVersion !== 1 || typeof n.createdAt != "string" || typeof n.parentPid != "number" || typeof n.timeoutMs != "number" || typeof n.elapsedMs != "number" || typeof n.expectedCommand != "string" || n.actualCommand !== void 0 && typeof n.actualCommand != "string" || n.samplePath !== void 0 && typeof n.samplePath != "string" || n.sigkillSent !== void 0 && typeof n.sigkillSent != "boolean")) return {
    schemaVersion: n.schemaVersion,
    createdAt: n.createdAt,
    parentPid: n.parentPid,
    timeoutMs: n.timeoutMs,
    elapsedMs: n.elapsedMs,
    expectedCommand: n.expectedCommand,
    actualCommand: n.actualCommand,
    samplePath: n.samplePath,
    sigkillSent: n.sigkillSent === !0
  };
}
function vnt(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (!O2(t)) return;
  const n = t;
  if (!(n.schemaVersion !== 1 || typeof n.installationId != "string" || typeof n.currentVersion != "string" || typeof n.targetVersion != "string" || n.appearance !== "dark" && n.appearance !== "light" || typeof n.bundleIdentifier != "string" || typeof n.targetBundlePath != "string" || typeof n.shipItStatePath != "string" || typeof n.shipItLogPath != "string" || typeof n.shipItLogStartOffset != "number" || typeof n.eventsPath != "string" || typeof n.resultPath != "string" || typeof n.appReadyPath != "string" || typeof n.oldMainPid != "number" || !Number.isInteger(n.oldMainPid) || typeof n.createdAt != "string")) return {
    schemaVersion: n.schemaVersion,
    installationId: n.installationId,
    currentVersion: n.currentVersion,
    targetVersion: n.targetVersion,
    appearance: n.appearance,
    bundleIdentifier: n.bundleIdentifier,
    targetBundlePath: n.targetBundlePath,
    shipItStatePath: n.shipItStatePath,
    shipItLogPath: n.shipItLogPath,
    shipItLogStartOffset: n.shipItLogStartOffset,
    eventsPath: n.eventsPath,
    resultPath: n.resultPath,
    appReadyPath: n.appReadyPath,
    oldMainPid: n.oldMainPid,
    createdAt: n.createdAt
  };
}
function tve(e, t) {
  const n = Ti(e),
    r = `${e}.${process.pid}.tmp`;
  nn.mkdirSync(n, {
    recursive: !0
  }), nn.writeFileSync(r, `${JSON.stringify(t, void 0, 2)}
`), nn.renameSync(r, e);
}
function Tnt(e) {
  try {
    return nn.statSync(e).size;
  } catch {
    return 0;
  }
}
function O2(e) {
  return typeof e == "object" && e !== null;
}
async function knt(e) {
  const t = Date.now() + e.timeoutMs;
  for (;;) {
    const n = await e.tracingService.getIsLegacyPrivacyMode(),
      r = Snt();
    if (n === !0 || n === !1 && (!e.shouldWaitForUser || r)) return {
      privacyMode: n,
      hasUser: r
    };
    const s = t - Date.now();
    if (s <= 0) return {
      privacyMode: n,
      hasUser: r
    };
    await Rn(Math.min(sve, s));
  }
}
function Snt() {
  const e = fs()?.getUser();
  return typeof e?.email == "string" && e.email.length > 0 || typeof e?.id == "string" && e.id.length > 0;
}
function ynt(e) {
  if (e) try {
    return {
      filename: mnt(e),
      data: nn.readFileSync(e, "utf8"),
      contentType: "text/plain"
    };
  } catch {
    return;
  }
}