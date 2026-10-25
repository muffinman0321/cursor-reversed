function DQe(e) {
  return e === "default" || e === "agentWindow" || e === "lastUsedWindows";
}
function OQe(e) {
  switch (e) {
    case "agentWindow":
    case "true":
      return "agentWindow";
    case "lastUsedWindows":
    case "false":
      return "lastUsedWindows";
    case "default":
    default:
      return "default";
  }
}
function LQe(e) {
  const t = e.get(vO, -1);
  if (DQe(t)) return t;
  const n = e.get(Xw, -1),
    r = OQe(n);
  return UQe(e, r), r;
}
function Yw(e, t) {
  if (e) try {
    const n = XF(e).exp;
    return typeof n == "number" && Number.isFinite(n) && n > t / 1e3 ? e : void 0;
  } catch {
    return;
  }
}
function UQe(e, t) {
  e.store(vO, t, -1, 0), t === "default" ? e.remove(Xw, -1) : e.store(Xw, t === "agentWindow" ? "true" : "false", -1, 0);
}
function nge(e) {
  return e !== "lastUsedWindows";
}
function xQe(e) {
  switch (e) {
    case "--glass":
    case "--no-glass":
    case "--classic":
    case "--no-classic":
      return !0;
    default:
      return e.startsWith("--glass=") || e.startsWith("--classic=");
  }
}
function df(e) {
  const {
    cli: t
  } = e;
  return (e.urisToOpen?.length ?? 0) > 0 || (t._?.length ?? 0) > 0 || (t["file-uri"]?.length ?? 0) > 0 || (t["folder-uri"]?.length ?? 0) > 0;
}
function rge(e, t) {
  return t.launchArgs.classic === !0 || t.launchArgs.glass === !0 || t.processArgv.some(xQe) ? !0 : df(e) || df({
    cli: t.launchArgs
  });
}
function Jw(e) {
  return e?.reason.startsWith("reactivated_") === !0;
}
function FQe(e, t, n) {
  !Jw(t) || rge(e, n) || (e.forceEmpty = !0, e.cli = {
    ...e.cli,
    glass: !0,
    classic: !1
  });
}
var vO,
  Xw,
  sge,
  Ou = g({
    "firstWindowStartup.js"() {
      "use strict";

      p(), at(), vO = "cursor/userWindowRestorationPreference", Xw = "cursor/userOpenAgentsWindowOnStartupPreference", sge = 2e3;
    }
  });
function WQe(e) {
  const t = Yw(e.accessToken, e.nowMs ?? Date.now());
  if (!t) return;
  const n = e.fetchFn ?? globalThis.fetch.bind(globalThis),
    r = DP(tge, qP({
      httpClient: BQe(n),
      baseUrl: e.backendUrl && e.backendUrl.length > 0 ? e.backendUrl : ige,
      useBinaryFormat: !1,
      interceptors: [],
      acceptCompression: [],
      sendCompression: null,
      compressMinBytes: Number.MAX_SAFE_INTEGER,
      readMaxBytes: Number.MAX_SAFE_INTEGER,
      writeMaxBytes: Number.MAX_SAFE_INTEGER
    })),
    s = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${t}`,
      "x-cursor-client-type": "ide",
      "x-cursor-client-version": e.clientVersion
    };
  return e.machineId && (s["x-cursor-checksum"] = e.macMachineId === void 0 ? `${TO}${e.machineId}` : `${TO}${e.machineId}/${e.macMachineId}`), {
    client: r,
    headers: s
  };
}
function BQe(e) {
  return async t => {
    const n = new Headers(t.header);
    n.set("Accept-Encoding", "identity");
    const r = await e(t.url, {
        method: t.method,
        headers: n,
        signal: t.signal,
        body: t.body ? await GQe(t.body) : void 0
      }),
      s = new Headers(r.headers);
    return s.delete("content-encoding"), s.delete("content-length"), {
      status: r.status,
      header: s,
      body: VQe(r),
      trailer: new Headers()
    };
  };
}
async function GQe(e) {
  const t = [];
  let n = 0;
  for await (const i of e) t.push(i), n += i.byteLength;
  if (n === 0) return;
  const r = new Uint8Array(n);
  let s = 0;
  for (const i of t) r.set(i, s), s += i.byteLength;
  return r.buffer;
}
async function* VQe(e) {
  const t = new Uint8Array(await e.arrayBuffer());
  t.byteLength > 0 && (yield t);
}
var ige,
  TO,
  age,
  kO,
  Qw,
  $Qe = g({
    "mcpToolServiceMainClient.js"() {
      "use strict";

      p(), _w(), NQe(), ze(), Ou(), ne(), ht(), Cr(), zn(), rs(), ige = "https://api2.cursor.sh", TO = "00000000", age = "cursorAuth/accessToken", kO = Q("mcpToolServiceMainClient"), Qw = class {
        constructor(e, t, n, r) {
          this.applicationStorageMainService = e, this.environmentMainService = t, this.stateService = n, this.productService = r;
        }
        connect() {
          const e = this.environmentMainService.args["test-backend-url"];
          return WQe({
            accessToken: this.applicationStorageMainService.get(age, -1),
            backendUrl: typeof e == "string" ? e : void 0,
            machineId: this.stateService.getItem(Ud),
            macMachineId: this.stateService.getItem(xd),
            clientVersion: this.productService.version
          });
        }
      }, Qw = W([w(0, vn), w(1, je), w(2, _r), w(3, Qe)], Qw);
    }
  }),
  oge,
  jQe,
  HQe = g({
    "mcpGrantMigration.js"() {
      "use strict";

      p(), ne(), oge = "mcpGrantMigration", jQe = Q("mcpGrantMigrationMainService");
    }
  });
function Zw(e) {
  return e.trim().length === 0 ? void 0 : _y(e);
}
function qQe(e, t) {
  const n = new Map(),
    r = new Map(),
    s = new Map(),
    i = new Set(),
    a = [],
    o = new Map();
  for (const f of e) {
    const v = f.rowServerIdentifier || f.serverIdentifier,
      T = o.get(v);
    (T === void 0 || T.serverIdentifier !== v && f.serverIdentifier === v) && o.set(v, f);
  }
  const l = [];
  for (const f of e) o.get(f.rowServerIdentifier || f.serverIdentifier) === f ? l.push(f) : r.set(f, {
    row: f,
    reason: "duplicate_slot"
  });
  for (const f of l) {
    const v = t.filter(y => !i.has(y) && !s.has(y) && (y.identifier === f.rowServerIdentifier || y.identifier === f.serverIdentifier));
    if (v.length === 0) {
      a.push(f);
      continue;
    }
    const T = Zw(f.url),
      S = T === void 0 ? [] : v.filter(y => Zw(y.serverUrl) === T);
    if (S.length === 0) {
      r.set(f, {
        row: f,
        reason: "url_mismatch"
      });
      for (const y of v) s.set(y, "url_mismatch");
      continue;
    }
    const k = S[0];
    i.add(k), n.set(f, {
      row: f,
      local: k,
      matchedBy: "identifier",
      rpcServerUrl: f.url
    });
  }
  for (const f of a) {
    const v = Zw(f.url);
    if (v === void 0) {
      r.set(f, {
        row: f,
        reason: "row_has_no_url"
      });
      continue;
    }
    const T = t.filter(S => !i.has(S) && s.get(S) !== "url_mismatch" && Zw(S.serverUrl) === v);
    if (T.length === 0) {
      r.set(f, {
        row: f,
        reason: "no_local_match"
      });
      continue;
    }
    if (T.length > 1) {
      r.set(f, {
        row: f,
        reason: "ambiguous_url",
        candidates: T.map(S => S.identifier)
      });
      for (const S of T) s.set(S, "ambiguous_url");
      continue;
    }
    i.add(T[0]), n.set(f, {
      row: f,
      local: T[0],
      matchedBy: "url",
      rpcServerUrl: f.url
    });
  }
  const d = [],
    u = [];
  for (const f of e) {
    const v = n.get(f);
    if (v) {
      d.push(v);
      continue;
    }
    const T = r.get(f);
    T && u.push(T);
  }
  const m = [];
  for (const f of t) i.has(f) || m.push({
    local: f,
    reason: s.get(f) ?? "no_row"
  });
  return {
    bindings: d,
    unboundRows: u,
    unboundLocals: m
  };
}
var KQe = g({
  "grant-migration-binding.ts"() {
    p(), qs();
  }
});
function cge(e) {
  if (e instanceof Et) return e.code === Ve.PermissionDenied;
  if (!(e instanceof Error) || e.name !== "ConnectError") return !1;
  const t = e.code;
  return t === Ve.PermissionDenied || t === "PermissionDenied";
}
var zQe = g({
  "mcpToolServiceRefusal.js"() {
    "use strict";

    p(), _w();
  }
});
function YQe(e) {
  return x3e(ie.fromString(e, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function JQe({
  key: e,
  profileId: t,
  isDefaultProfile: n
}) {
  return !t || n ? e : `[profile:${YQe(t)}] ${e}`;
}
var XQe = g({
  "mcpOAuthProfileKeys.js"() {
    "use strict";

    p(), at();
  }
});
function QQe(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function lge(e) {
  if (typeof e == "string") try {
    const t = JSON.parse(e);
    return QQe(t) ? t : void 0;
  } catch {
    return;
  }
}
function SO(e) {
  return typeof e == "string" && e.length > 0 ? e : void 0;
}
function dge(e) {
  return e.trim().length === 0 ? void 0 : _y(e);
}
function uge(e, t) {
  return {
    identifier: e.identifier,
    rowIdentifier: e.identifier,
    outcome: {
      kind: "kept",
      reason: "rpc_failed",
      detail: t
    }
  };
}
function ZQe(e, t) {
  const n = dge(e);
  return n === void 0 ? [] : t.filter(r => dge(r.serverUrl) === n);
}
function mge(e) {
  const t = new Map();
  for (const n of e) {
    if (n.placement !== al.SERVER || n.servedBy === cf.GROK) continue;
    const r = n.rowServerIdentifier || n.serverIdentifier;
    r.length > 0 && !t.has(r) && t.set(r, {
      identifier: r,
      rowServerIdentifier: r,
      serverIdentifier: n.serverIdentifier,
      url: n.url
    });
  }
  return [...t.values()];
}
function pge(e, t) {
  return qQe(e, t);
}
function eZe(e) {
  const t = e.outcome;
  switch (t.case) {
    case "migrated":
      return {
        kind: "migrated"
      };
    case "serverCopyKept":
      return {
        kind: "server_copy_kept"
      };
    case "invalidGrant":
      return {
        kind: "kept",
        reason: "invalid_grant",
        detail: t.value.detail
      };
    case "reuseDetected":
      return {
        kind: "kept",
        reason: "reuse_detected",
        detail: t.value.detail
      };
    case "providerError":
      return {
        kind: "kept",
        reason: "provider_error",
        detail: t.value.detail
      };
    case "rejectedGrokRow":
      return {
        kind: "kept",
        reason: "rejected_grok_row"
      };
    case "notImplemented":
      return {
        kind: "kept",
        reason: "not_implemented",
        detail: t.value.method
      };
    case "persistFailed":
      return {
        kind: "held",
        reason: "persist_failed",
        detail: t.value.detail,
        nextStep: "server_login"
      };
    case "rejectedClientPlaced":
      return {
        kind: "kept",
        reason: "rejected_client_placed"
      };
    default:
      return {
        kind: "kept",
        reason: "unknown_outcome",
        detail: t.case
      };
  }
}
function hge(e) {
  return e.trim().length === 0 ? void 0 : _y(e);
}
function tZe(e) {
  const {
    server: t,
    hold: n,
    row: r
  } = e;
  if (n.rowServerIdentifier !== void 0) return n.rowServerIdentifier === r.rowServerIdentifier ? "identifier" : void 0;
  if (t.identifier === r.rowServerIdentifier) return "identifier";
  if (r.canonicalUrl !== void 0 && hge(t.serverUrl) === r.canonicalUrl) return "url";
}
var gge,
  nZe = g({
    "mcpGrantMigrationMainService.js"() {
      "use strict";

      p(), KQe(), Kw(), JP(), ege(), Za(), zQe(), MH(), XQe(), gge = class {
        constructor(e, t, n, r) {
          this.store = e, this.servers = t, this.toolClient = n, this.logService = r, this.holdWriteTail = Promise.resolve();
        }
        async migrateGrants(e) {
          const t = this.toolClient.connect();
          if (!t) return {
            kind: "no_access_token"
          };
          let n, r;
          try {
            const d = await t.client.listMcpTools(new zw({}), {
              headers: t.headers
            });
            r = d.servers, n = mge(d.servers);
          } catch (d) {
            if (!cge(d)) return {
              kind: "list_failed",
              detail: Rt(d)
            };
            this.logService.info("[McpGrantMigration] ListMcpTools refused: hosted MCP is not enabled for this account; treating as an empty listing"), r = [], n = [];
          }
          const {
              bindings: s,
              unboundRows: i,
              unboundLocals: a
            } = pge(n, e),
            o = await this.releaseStaleMigratedHolds(a.map(d => d.local), r),
            l = new Map();
          for (const d of i) {
            const u = d.row.identifier;
            switch (d.reason) {
              case "ambiguous_url":
                this.logService.info(`[McpGrantMigration] row ${u}: ${d.candidates?.length ?? 0} local servers dial its URL (${d.candidates?.join(", ") ?? ""}); none is bound`), l.set(u, {
                  identifier: u,
                  rowIdentifier: u,
                  outcome: {
                    kind: "skipped",
                    reason: "ambiguous_url",
                    detail: d.candidates?.join(", ")
                  }
                });
                break;
              case "url_mismatch":
                this.logService.warn(`[McpGrantMigration] row ${u}: the local server carrying its identifier dials a different URL; not migrated`), l.set(u, {
                  identifier: u,
                  rowIdentifier: u,
                  outcome: {
                    kind: "skipped",
                    reason: "url_mismatch"
                  }
                });
                break;
              case "row_has_no_url":
                l.set(u, {
                  identifier: u,
                  rowIdentifier: u,
                  outcome: {
                    kind: "skipped",
                    reason: "server_not_found",
                    detail: "row has no URL"
                  }
                });
                break;
              case "no_local_match":
                l.set(u, {
                  identifier: u,
                  rowIdentifier: u,
                  outcome: {
                    kind: "skipped",
                    reason: "server_not_found",
                    detail: "no IDE server dials the row URL"
                  }
                });
                break;
              case "duplicate_slot":
                break;
            }
          }
          for (const d of s) {
            const u = await this.migrateOne(d.local, d.row, d.rpcServerUrl, t);
            this.logService.info(`[McpGrantMigration] ${d.local.identifier} (row ${d.row.identifier}, by ${d.matchedBy}): ${u.kind}${"reason" in u ? ` (${u.reason})` : ""}${"stage" in u ? ` (${u.stage})` : ""}`), l.set(d.row.identifier, {
              identifier: d.local.identifier,
              rowIdentifier: d.row.identifier,
              matchedBy: d.matchedBy,
              outcome: u
            });
          }
          return {
            kind: "ran",
            results: [...n.map(d => l.get(d.identifier)).filter(d => d !== void 0), ...o]
          };
        }
        async migrateOne(e, t, n, r) {
          if (!e.processRouted) return {
            kind: "skipped",
            reason: "not_process_routed"
          };
          try {
            await this.servers.stopAndParkServer(e.oauthScope);
          } catch (a) {
            return {
              kind: "error",
              stage: "park",
              detail: Rt(a)
            };
          }
          let s;
          try {
            s = await this.readLocalRecord(e);
          } catch (a) {
            return await this.release(e.oauthScope), {
              kind: "skipped",
              reason: "store_read_failed",
              detail: Rt(a)
            };
          }
          if (!s.hasTokens) return await this.release(e.oauthScope), {
            kind: "skipped",
            reason: "no_local_record"
          };
          if (s.refreshToken === void 0) return await this.release(e.oauthScope), {
            kind: "skipped",
            reason: "no_refresh_token"
          };
          if (s.clientInformation === void 0) return await this.release(e.oauthScope), {
            kind: "skipped",
            reason: "no_client_information"
          };
          let i;
          try {
            const a = await r.client.migrateMcpOAuthGrant(new gO({
              serverUrl: n,
              refreshToken: s.refreshToken,
              clientInformation: s.clientInformation
            }), {
              headers: r.headers
            });
            i = eZe(a);
          } catch (a) {
            i = {
              kind: "kept",
              reason: "rpc_failed",
              detail: Rt(a)
            };
          }
          if (i.kind === "migrated" || i.kind === "server_copy_kept") {
            try {
              await this.deleteLocalRecord(e);
            } catch (a) {
              return {
                kind: "error",
                stage: "delete_record",
                detail: Rt(a)
              };
            }
            try {
              await this.writeGrantHold(e, "migrated", t);
            } catch (a) {
              return {
                kind: "error",
                stage: "hold",
                detail: `grant ${i.kind}; restart-proof park not written: ${Rt(a)}`
              };
            }
            return i;
          }
          if (i.kind === "held") try {
            return await this.writeGrantHold(e, i.reason), i;
          } catch (a) {
            const o = Rt(a);
            try {
              await this.deleteLocalRecord(e);
            } catch (l) {
              return {
                kind: "error",
                stage: "hold",
                detail: `hold not written (${o}); record not deleted either: ${Rt(l)}`,
                nextStep: "server_login"
              };
            }
            return {
              kind: "error",
              stage: "hold",
              detail: `hold not written (${o}); local record deleted instead`,
              nextStep: "server_login"
            };
          }
          return await this.release(e.oauthScope), i;
        }
        async releaseStaleMigratedHolds(e, t) {
          const n = [];
          for (const r of e) {
            let s;
            try {
              s = await this.readGrantHold(r);
            } catch (o) {
              this.logService.warn(`[McpGrantMigration] could not read the grant hold for ${r.identifier}: ${Rt(o)}`);
              continue;
            }
            if (s?.reason !== "migrated") continue;
            if (s.rowServerIdentifier === void 0) {
              this.logService.warn(`[McpGrantMigration] ${r.identifier}: migrated hold names no backend row; kept`);
              continue;
            }
            const i = s.rowServerIdentifier;
            if (!t.filter(o => (o.rowServerIdentifier || o.serverIdentifier) === i).some(o => o.placement === al.SERVER)) {
              try {
                await this.clearGrantHold(r);
              } catch (o) {
                this.logService.warn(`[McpGrantMigration] could not clear the grant hold for ${r.identifier}: ${Rt(o)}`);
                continue;
              }
              await this.release(r.oauthScope), this.logService.info(`[McpGrantMigration] ${r.identifier}: row no longer server-placed; migrated hold released`), n.push({
                identifier: r.identifier,
                rowIdentifier: r.identifier,
                outcome: {
                  kind: "released",
                  reason: "no_longer_server_placed"
                }
              });
            }
          }
          return n;
        }
        serializeHoldWrite(e) {
          const t = this.holdWriteTail.then(e, e);
          return this.holdWriteTail = t.then(() => {}, () => {}), t;
        }
        convertGrantHoldsAfterServerLogin(e, t) {
          return this.serializeHoldWrite(() => this.doConvertGrantHoldsAfterServerLogin(e, t));
        }
        async doConvertGrantHoldsAfterServerLogin(e, t) {
          const n = [],
            r = [];
          for (const l of ZQe(e, t)) {
            let d;
            try {
              d = await this.readGrantHold(l);
            } catch (u) {
              this.logService.warn(`[McpGrantMigration] could not read the grant hold for ${l.identifier} after a server-side login: ${Rt(u)}`), n.push({
                identifier: l.identifier,
                rowIdentifier: l.identifier,
                outcome: {
                  kind: "error",
                  stage: "hold",
                  detail: `hold not read: ${Rt(u)}`
                }
              });
              continue;
            }
            d?.reason === "persist_failed" && r.push(l);
          }
          if (r.length === 0) return n;
          const s = this.toolClient.connect();
          if (!s) return [...n, ...r.map(l => uge(l, "no usable access token; hold left as persist_failed"))];
          let i;
          try {
            const l = await s.client.listMcpTools(new zw({}), {
              headers: s.headers
            });
            i = mge(l.servers);
          } catch (l) {
            if (!cge(l)) return [...n, ...r.map(d => uge(d, `ListMcpTools failed: ${Rt(l)}`))];
            i = [];
          }
          const {
            bindings: a,
            unboundLocals: o
          } = pge(i, r);
          for (const l of o) this.logService.info(`[McpGrantMigration] ${l.local.identifier}: server-side login completed but no server-placed row binds (${l.reason}); persist_failed hold kept`), n.push({
            identifier: l.local.identifier,
            rowIdentifier: l.local.identifier,
            outcome: {
              kind: "skipped",
              reason: l.reason === "no_row" ? "server_not_found" : l.reason
            }
          });
          for (const l of a) {
            const d = l.local;
            try {
              await this.writeGrantHold(d, "migrated", l.row);
            } catch (u) {
              n.push({
                identifier: d.identifier,
                rowIdentifier: l.row.identifier,
                matchedBy: l.matchedBy,
                outcome: {
                  kind: "error",
                  stage: "hold",
                  detail: `migrated hold not written; record kept: ${Rt(u)}`
                }
              });
              continue;
            }
            try {
              await this.deleteLocalTokens(d);
            } catch (u) {
              n.push({
                identifier: d.identifier,
                rowIdentifier: l.row.identifier,
                matchedBy: l.matchedBy,
                outcome: {
                  kind: "error",
                  stage: "delete_record",
                  detail: `migrated hold written; record not deleted: ${Rt(u)}`
                }
              });
              continue;
            }
            this.logService.info(`[McpGrantMigration] ${d.identifier} (row ${l.row.identifier}, by ${l.matchedBy}): server-side login completed; persist_failed hold converted to migrated, park kept`), n.push({
              identifier: d.identifier,
              rowIdentifier: l.row.identifier,
              matchedBy: l.matchedBy,
              outcome: {
                kind: "hold_converted",
                from: "persist_failed",
                to: "migrated"
              }
            });
          }
          return n;
        }
        releaseHoldsForRow(e, t) {
          return this.serializeHoldWrite(() => this.doReleaseHoldsForRow(e, t));
        }
        async doReleaseHoldsForRow(e, t) {
          const n = hge(e.url),
            r = [];
          for (const s of t) {
            let i;
            try {
              i = await this.readGrantHold(s);
            } catch (o) {
              this.logService.warn(`[McpGrantMigration] could not read the grant hold for ${s.identifier}: ${Rt(o)}`);
              continue;
            }
            if (i === void 0) continue;
            const a = tZe({
              server: s,
              hold: i,
              row: {
                rowServerIdentifier: e.rowServerIdentifier,
                canonicalUrl: n
              }
            });
            if (a !== void 0) {
              try {
                await this.clearGrantHold(s);
              } catch (o) {
                this.logService.warn(`[McpGrantMigration] could not clear the grant hold for ${s.identifier}: ${Rt(o)}`);
                continue;
              }
              await this.release(s.oauthScope), this.logService.info(`[McpGrantMigration] ${s.identifier}: row ${e.rowServerIdentifier} reclassified to the client; ${i.reason} hold released (matched by ${a})`), r.push({
                identifier: s.identifier,
                rowIdentifier: e.rowServerIdentifier,
                matchedBy: a,
                outcome: {
                  kind: "released",
                  reason: "reclassified_to_client"
                }
              });
            }
          }
          return r;
        }
        scopedKey(e, t) {
          return JQe({
            key: e,
            profileId: t.profileId,
            isDefaultProfile: t.isDefaultProfile
          });
        }
        async readLocalRecord(e) {
          const t = e.oauthScope,
            n = async o => {
              const l = lge(await this.store.getSecret(this.scopedKey(nP({
                baseKey: o,
                identifier: t.identifier
              }), t)));
              return l !== void 0 ? l : lge(await this.store.getSecret(this.scopedKey(rP({
                baseKey: o,
                serverUrl: e.serverUrl
              }), t)));
            },
            r = await n(Mr.TOKENS),
            s = await n(Mr.CLIENT_INFORMATION),
            i = SO(s?.client_id),
            a = Array.isArray(s?.redirect_uris) ? s.redirect_uris.filter(o => typeof o == "string") : [];
          return {
            hasTokens: r !== void 0,
            refreshToken: SO(r?.refresh_token),
            clientInformation: i === void 0 ? void 0 : new YP({
              clientId: i,
              clientSecret: SO(s?.client_secret),
              redirectUris: a
            })
          };
        }
        async deleteLocalRecord(e) {
          await this.servers.clearAllTokens(e.oauthScope);
          for (const t of [Mr.TOKENS, Mr.CLIENT_INFORMATION]) await this.store.deleteSecret(this.scopedKey(rP({
            baseKey: t,
            serverUrl: e.serverUrl
          }), e.oauthScope));
        }
        async deleteLocalTokens(e) {
          const t = e.oauthScope;
          for (const n of [Mr.TOKENS, Mr.CLIENT_INFORMATION, Mr.CODE_VERIFIER]) await this.store.deleteSecret(this.scopedKey(nP({
            baseKey: n,
            identifier: t.identifier
          }), t));
          for (const n of [Mr.TOKENS, Mr.CLIENT_INFORMATION]) await this.store.deleteSecret(this.scopedKey(rP({
            baseKey: n,
            serverUrl: e.serverUrl
          }), t));
        }
        holdKey(e) {
          return this.scopedKey(nP({
            baseKey: Mr.GRANT_HOLD,
            identifier: e.oauthScope.identifier
          }), e.oauthScope);
        }
        async writeGrantHold(e, t, n) {
          const r = n === void 0 ? {
            reason: t,
            heldAtMs: Date.now()
          } : {
            reason: t,
            heldAtMs: Date.now(),
            rowServerIdentifier: n.rowServerIdentifier,
            rowIdentifier: n.identifier
          };
          if (await this.store.updateGlobalState(this.holdKey(e), r), (await this.store.getGlobalState(this.holdKey(e)))?.reason !== t) throw new Error("grant hold marker not readable after write");
        }
        async readGrantHold(e) {
          const t = await this.store.getGlobalState(this.holdKey(e));
          return t && typeof t.reason == "string" ? t : void 0;
        }
        async clearGrantHold(e) {
          await this.store.updateGlobalState(this.holdKey(e), void 0);
        }
        async release(e) {
          try {
            await this.servers.releaseParkedServer(e);
          } catch (t) {
            this.logService.warn(`[McpGrantMigration] failed to release ${e.identifier}: ${Rt(t)}`);
          }
        }
      };
    }
  }),
  yO,
  rZe = g({
    "process.js"() {
      "use strict";

      p(), ne(), yO = Q("processService");
    }
  });
import { exec as e1 } from "child_process";
function Lu(e) {
  return new Promise((t, n) => {
    let r;
    const s = new Map();
    function i(l, d, u, m, f) {
      const v = s.get(d);
      if (l === e || v) {
        const T = {
          name: a(u),
          cmd: u,
          pid: l,
          ppid: d,
          load: m,
          mem: f
        };
        s.set(l, T), l === e && (r = T), v && (v.children || (v.children = []), v.children.push(T), v.children.length > 1 && (v.children = v.children.sort((S, k) => S.pid - k.pid)));
      }
    }
    function a(l) {
      const d = /--utility-sub-type=network/i,
        u = /--crashes-directory/i,
        m = /\\pipe\\winpty-control/i,
        f = /conhost\.exe.+--headless/i,
        v = /--type=([a-zA-Z-]+)/;
      if (u.exec(l)) return "electron-crash-reporter";
      if (m.exec(l)) return "winpty-agent";
      if (f.exec(l)) return "conpty-agent";
      let T = v.exec(l);
      if (T && T.length === 2) return T[1] === "renderer" ? "window" : T[1] === "utility" ? d.exec(l) ? "utility-network-service" : "utility-process" : T[1] === "extensionHost" ? "extension-host" : T[1] === "utilityHost" ? "utility-host" : T[1];
      const S = /[a-zA-Z-]+\.js/g;
      let k = "";
      do T = S.exec(l), T && (k += T + " "); while (T);
      return k && l.indexOf("node ") < 0 && l.indexOf("node.exe") < 0 ? `electron-nodejs (${k})` : l;
    }
    if (process.platform === "win32") {
      const l = d => d.indexOf("\\\\?\\") === 0 || d.indexOf("\\??\\") === 0 ? d.substring(4) : d.indexOf('"\\\\?\\') === 0 || d.indexOf('"\\??\\') === 0 ? '"' + d.substring(5) : d;
      import("@vscode/windows-process-tree").then(d => {
        d.getProcessList(e, u => {
          if (!u) {
            n(new Error(`Root process ${e} not found`));
            return;
          }
          d.getProcessCpuUsage(u, m => {
            const f = new Map();
            m.forEach(v => {
              const T = l(v.commandLine || "");
              f.set(v.pid, {
                name: a(T),
                cmd: T,
                pid: v.pid,
                ppid: v.ppid,
                load: v.cpu || 0,
                mem: v.memory || 0
              });
            }), r = f.get(e), r ? (f.forEach(v => {
              const T = f.get(v.ppid);
              T && (T.children || (T.children = []), T.children.push(v));
            }), f.forEach(v => {
              v.children && (v.children = v.children.sort((T, S) => T.pid - S.pid));
            }), t(r)) : n(new Error(`Root process ${e} not found`));
          });
        }, d.ProcessDataFlag.CommandLine | d.ProcessDataFlag.Memory);
      });
    } else {
      let l = function () {
        let d = [r];
        const u = [];
        for (; d.length;) {
          const f = d.shift();
          f && (u.push(f.pid), f.children && (d = d.concat(f.children)));
        }
        let m = JSON.stringify(Yt.asFileUri("vs/base/node/cpuUsage.sh").fsPath);
        m += " " + u.join(" "), e1(m, {}, (f, v, T) => {
          if (f || T) n(f || new Error(T.toString()));else {
            const S = v.toString().split(`
`);
            for (let k = 0; k < u.length; k++) {
              const y = s.get(u[k]);
              y.load = parseFloat(S[k]);
            }
            if (!r) {
              n(new Error(`Root process ${e} not found`));
              return;
            }
            t(r);
          }
        });
      };
      var o = l;
      e1("which ps", {}, (d, u, m) => {
        if (d || m) {
          if (process.platform !== "linux") n(d || new Error(m.toString()));else {
            const f = JSON.stringify(Yt.asFileUri("vs/base/node/ps.sh").fsPath);
            e1(f, {}, (v, T, S) => {
              v || S ? n(v || new Error(S.toString())) : (fge(T, i), l());
            });
          }
        } else {
          const f = u.toString().trim();
          e1(`${f} -ax -o pid=,ppid=,pcpu=,pmem=,command=`, {
            maxBuffer: 1e3 * 1024,
            env: {
              LC_NUMERIC: "en_US.UTF-8"
            }
          }, (T, S, k) => {
            T || k && !k.includes("screen size is bogus") ? n(T || new Error(k.toString())) : (fge(S, i), process.platform === "linux" ? l() : r ? t(r) : n(new Error(`Root process ${e} not found`)));
          });
        }
      });
    }
  });
}
function fge(e, t) {
  const n = /^\s*([0-9]+)\s+([0-9]+)\s+([0-9]+\.[0-9]+)\s+([0-9]+\.[0-9]+)\s+(.+)$/,
    r = e.toString().split(`
`);
  for (const s of r) {
    const i = n.exec(s.trim());
    i && i.length === 6 && t(parseInt(i[1]), parseInt(i[2]), i[5], parseFloat(i[3]), parseFloat(i[4]));
  }
}
var wO = g({
  "ps.js"() {
    "use strict";

    p(), $e();
  }
});
function sZe(e, t) {
  return `browser webview${t === void 0 ? "" : ` [${t}]`} (${_ge(e)})`;
}
function _ge(e) {
  if (!e || e === "about:blank") return "about:blank";
  if (e.startsWith("devtools://")) return "DevTools";
  try {
    const t = new URL(e);
    return t.protocol === "http:" || t.protocol === "https:" ? t.host || e : `${t.protocol}${t.pathname.slice(0, 40)}`;
  } catch {
    return e.slice(0, 60);
  }
}
var iZe = g({
  "webviewGuestLabel.js"() {
    "use strict";

    p();
  }
});
function aZe(e) {
  return !e || e === "about:blank" ? "blank" : e.startsWith("devtools://") ? "devtools" : "page";
}
function oZe(e) {
  switch (e) {
    case "window":
      return "window";
    case "webview":
      return "webview_guest";
    case "browserView":
      return "browser_view";
    default:
      return;
  }
}
function cZe(e) {
  const t = new Map(),
    n = new Set();
  let r = 0,
    s = 0,
    i = 0,
    a = 0;
  for (const m of e.surfaces) {
    if (!Number.isInteger(m.pid) || m.pid <= 0) continue;
    const f = t.get(m.pid);
    if ((f === void 0 || m.role === "webview_guest" && f !== "webview_guest") && t.set(m.pid, m.role), m.role === "webview_guest") switch (r++, n.add(m.pid), m.guestKind ?? "page") {
      case "page":
        s++;
        break;
      case "devtools":
        i++;
        break;
      case "blank":
        a++;
        break;
    }
  }
  const o = new Map();
  for (const m of e.resources) o.set(m.pid, m);
  let l = 0,
    d;
  for (const m of n) {
    const f = o.get(m)?.workingSetKb;
    f !== void 0 && Number.isFinite(f) && (l += f);
    const v = e.cpuPercentByPid.get(m);
    v !== void 0 && (d = (d ?? 0) + v);
  }
  const u = Array.from(t, ([m, f]) => ({
    pid: m,
    role: f
  })).sort((m, f) => m.pid - f.pid);
  return {
    timestampMs: e.timestampMs,
    roles: u,
    webviewGuests: {
      guestCount: r,
      pageGuestCount: s,
      devtoolsGuestCount: i,
      blankGuestCount: a,
      processCount: n.size,
      workingSetKb: l,
      cpuPercent: d
    }
  };
}
var vge,
  Tge = g({
    "rendererProcessInventory.js"() {
      "use strict";

      p(), vge = class {
        constructor() {
          this.previous = new Map();
        }
        update(e, t) {
          const n = new Map(),
            r = new Map();
          for (const s of t) {
            if (s.cumulativeCpuSeconds === void 0 || !Number.isFinite(s.cumulativeCpuSeconds)) continue;
            const i = this.previous.get(s.pid);
            if (i && e > i.atMs && s.cumulativeCpuSeconds >= i.cpuSeconds) {
              const a = (e - i.atMs) / 1e3;
              n.set(s.pid, (s.cumulativeCpuSeconds - i.cpuSeconds) / a * 100);
            }
            r.set(s.pid, {
              cpuSeconds: s.cumulativeCpuSeconds,
              atMs: e
            });
          }
          return this.previous = r, n;
        }
      };
    }
  });
import { webContents as lZe } from "electron";
var kge,
  Sge,
  dZe = g({
    "rendererProcessInventoryCollector.js"() {
      "use strict";

      p(), pR(), Tge(), kge = 1e3, Sge = class {
        constructor() {
          this.cpuRates = new vge();
        }
        collect(e = Date.now()) {
          if (this.cached && e - this.cached.timestampMs < kge) return this.cached;
          const t = [];
          for (const s of lZe.getAllWebContents()) {
            if (s.isDestroyed()) continue;
            const i = oZe(s.getType());
            if (i === void 0) continue;
            let a;
            try {
              a = s.getOSProcessId();
            } catch {
              continue;
            }
            t.push(i === "webview_guest" ? {
              pid: a,
              role: i,
              guestKind: aZe(s.getURL())
            } : {
              pid: a,
              role: i
            });
          }
          const n = Xv(0).map(s => ({
              pid: s.pid,
              workingSetKb: s.memory?.workingSetSize,
              cumulativeCpuSeconds: s.cpu?.cumulativeCPUUsage
            })),
            r = cZe({
              timestampMs: e,
              surfaces: t,
              resources: n,
              cpuPercentByPid: this.cpuRates.update(e, n)
            });
          return this.cached = r, r;
        }
      };
    }
  }),
  Uu,
  uf = g({
    "protocol.js"() {
      "use strict";

      p(), ne(), Uu = Q("protocolMainService");
    }
  });