var W3I = class extends at {
  constructor(t) {
    super(), this.deps = t, this.kicked = new Set(), this.reclassified = new Set(), this.workbenches = new Set(), this._register(t.placement.onDidChangeSnapshot(() => this.onSnapshotChanged())), this._register(t.onDidCloudMcpServersChange(() => this.onCloudMcpServersChanged())), this.onSnapshotChanged();
  }
  attachLocalServers(t) {
    this.workbenches.add(t);
    const e = new Pt();
    return e.add(t.onDidChangeServerStatus(n => this.onLocalStatus(t, n.identifier, n.status))), e.add(On(() => this.workbenches.delete(t))), this.judgeCurrentStatuses(t), e;
  }
  onCloudMcpServersChanged() {
    this.deps.placement.isRoutingEnabled() && this.deps.placement.refresh("cloud_mcp_saved", {
      force: !0,
      fresh: !0
    });
  }
  onSnapshotChanged() {
    if (this.deps.placement.snapshot.source === "none" && (this.kicked.clear(), this.reclassified.clear()), !!this.deps.placement.isRoutingEnabled()) {
      this.kickUnprobedRows();
      for (const t of this.workbenches) this.judgeCurrentStatuses(t);
    }
  }
  judgeCurrentStatuses(t) {
    if (this.deps.placement.isRoutingEnabled()) for (const [e, n] of Object.entries(t.statusCache())) this.onLocalStatus(t, e, n);
  }
  async kickUnprobedRows() {
    if (!this.deps.placement.isRoutingEnabled()) return;
    const t = [],
      e = [],
      n = [];
    for (const r of this.deps.placement.snapshot.listedRows) if (!(r.placement !== "undecided" || r.probe !== "none" || r.servedBy === aJ.GROK || this.kicked.has(r.rowServerIdentifier))) {
      if (j3I(r.rowKind) === "no") {
        n.push(r.rowServerIdentifier);
        continue;
      }
      this.kicked.add(r.rowServerIdentifier), t.push(r.serverIdentifier), e.push(r.rowServerIdentifier);
    }
    if (n.length > 0 && this.deps.log.trace(`[HostedMcpClientProbe] not asking the backend probe about ${n.length} undecided row(s) of a kind it does not decide (${n.join(", ")})`), t.length === 0) return;
    let i = !1;
    try {
      await (await this.deps.backend()).checkHttpMcpStatus({
        serverIds: [],
        serverIdentifiers: t,
        oauthRedirectUri: this.deps.oauthRedirectUri()
      }), i = !0, this.deps.log.trace(`[HostedMcpClientProbe] asked the backend probe about ${t.length} undecided row(s)`), await this.deps.placement.refresh("client_probe_kick", {
        force: !0,
        fresh: !0
      });
      const s = this.stillUnprobed(e);
      s > 0 && this.deps.log.info(`[HostedMcpClientProbe] the backend probe did not judge ${s} of ${t.length} row(s); left alone for this window`);
    } catch (r) {
      if (!i) for (const s of e) this.kicked.delete(s);
      this.deps.log.warn(`[HostedMcpClientProbe] backend probe request failed for ${t.length} row(s): ${Gg(r)}`);
    }
  }
  stillUnprobed(t) {
    return this.deps.placement.snapshot.listedRows.filter(e => t.includes(e.rowServerIdentifier) && e.placement === "undecided" && e.probe === "none").length;
  }
  onLocalStatus(t, e, n) {
    if (!this.deps.placement.isRoutingEnabled() || !H3I(n)) return;
    const i = t.allServers().find(s => s.identifier === e);
    if (i === void 0) return;
    const r = this.deps.placement.listedRowFor(rus(i));
    if (!(r === void 0 || r.placement !== "undecided" || !F3I.has(r.probe) || r.servedBy === aJ.GROK)) {
      if (!$3I(i, r)) {
        this.deps.log.warn("[HostedMcpClientProbe] a local server matched a row by identifier but dials a different URL; its connect is no evidence for that row");
        return;
      }
      if (r.rowKind === "team") {
        this.deps.log.trace("[HostedMcpClientProbe] a local server reached a team row; its placement stays with the team's admins");
        return;
      }
      if (!r.viewerCanDecide) {
        this.deps.log.trace("[HostedMcpClientProbe] a local server reached a row this session may not place; leaving it to the row's admin");
        return;
      }
      this.reclassified.has(r.rowServerIdentifier) || (this.reclassified.add(r.rowServerIdentifier), this.reclassifyToClient({
        row: r,
        localStatus: n.type
      }));
    }
  }
  async reclassifyToClient(t) {
    const {
      row: e,
      localStatus: n
    } = t;
    let i;
    try {
      const s = await (await this.deps.backend()).setMcpServerPlacement(new _Ai({
        serverIdentifier: e.rowServerIdentifier,
        placement: VPe.CLIENT,
        source: zcs.CLIENT_PROBE
      }));
      i = G3I(s);
    } catch (r) {
      i = q3I(r), this.deps.log.warn(`[HostedMcpClientProbe] SetMcpServerPlacement(CLIENT) failed: ${Gg(r)}`);
    }
    this.deps.metrics.increment({
      stat: O3I,
      value: 1,
      tags: {
        outcome: i,
        probe: e.probe,
        local_status: n
      }
    }), this.deps.log.info(`[HostedMcpClientProbe] a local server reached a row the backend could not (local ${n}, probe ${e.probe}); reclassify to client \u2192 ${i}`), i === "written" && (await this.deps.placement.refresh("client_probe_written", {
      force: !0,
      fresh: !0
    }));
  }
};
function G3I(t) {
  switch (t.outcome.case) {
    case "updated":
      return "written";
    case "preconditionFailed":
      return "precondition_failed";
    case "rejectedDeclaredPlacement":
    case "rejectedGrokRow":
    case "notImplemented":
      return "skipped";
    default:
      return "failed";
  }
}
function q3I(t) {
  if (t instanceof Ts) {
    if (t.code === tr.PermissionDenied) return "forbidden";
    if (t.code === tr.NotFound) return "not_found";
  }
  return "failed";
}
EJ(), jRn(), rp();
var h9b = gl("hostedMcpClientProbeService"),
  anu = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.probe = this._register(new W3I({
        placement: t,
        oauthRedirectUri: () => i.isEnabled() ? ctt : UNo(r.urlProtocol),
        onDidCloudMcpServersChange: VAi,
        backend: async () => {
          const [a, l] = await Promise.all([e.client(), n.dashboardClient()]);
          return {
            checkHttpMcpStatus: c => l.checkHttpMcpStatus(c),
            setMcpServerPlacement: c => a.setMcpServerPlacement(c)
          };
        },
        metrics: s,
        log: o
      }));
    }
    attachLocalServers(t) {
      return this.probe.attachLocalServers(t);
    }
  };
anu = Ae([F(0, XCe), F(1, CKt), F(2, ts), F(3, k4e), F(4, _c), F(5, Mh), F(6, Ni)], anu), Cn(h9b, anu, 1, 1), EJ(), E(), Ve(), EJ();
var z3I = 3 * 6e4,
  V3I = [0, 2e4, 6e4, 15e4],
  K3I = "Cursor's servers couldn't reach this server.",
  Y3I = "Run it on this machine",
  X3I = class extends at {
    constructor(t) {
      super(), this.deps = t, this.pending = new Map(), this.relistsByKey = this._register(new ua()), this.now = t.now ?? (() => Date.now()), this.windowMs = t.windowMs ?? z3I, this.schedule = t.schedule ?? ((e, n) => {
        const i = setTimeout(e, n);
        return On(() => clearTimeout(i));
      }), this._register(t.onDidAddCloudMcpServer(e => this.remember(e))), this._register(t.placement.onDidChangeSnapshot(() => this.judge()));
    }
    remember(t) {
      if (!this.deps.placement.isRoutingEnabled() || t.url === void 0) return;
      const e = IG(t.url);
      e !== void 0 && (this.forget(e), this.pending.set(e, {
        added: t,
        at: this.now()
      }), this.judge(), this.pending.has(e) && this.scheduleRelists(e));
    }
    forget(t) {
      this.relistsByKey.deleteAndDispose(t), this.pending.delete(t);
    }
    scheduleRelists(t) {
      const e = new Pt();
      this.relistsByKey.set(t, e);
      for (const n of V3I) e.add(this.schedule(() => {
        this.pending.has(t) && this.deps.placement.refresh("cloud_mcp_saved", {
          force: !0
        });
      }, n));
    }
    judge() {
      if (this.pending.size === 0) return;
      const t = this.now();
      for (const [e, n] of [...this.pending]) {
        if (t - n.at > this.windowMs) {
          this.forget(e);
          continue;
        }
        const i = this.deps.placement.snapshot.listedRows.find(r => r.normalizedUrl === e);
        if (i !== void 0) {
          if (i.placement !== "undecided") {
            this.forget(e);
            continue;
          }
          (i.probe === "unreachable" || i.probe === "inconclusive") && (this.forget(e), this.deps.show({
            added: n.added,
            row: i
          }));
        }
      }
    }
  };
I2(), jRn(), LEt(), KPe(), _J(), OE(), E(), ss(), Wm(), DV(), aIt();
var p9b = class pgy extends ln {
  constructor() {
    super({
      id: pgy.ID,
      title: {
        value: "Clear All MCP Tokens",
        original: "Clear All MCP Tokens"
      },
      category: Zi.Cursor,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Iw),
      i = e.get(wlt),
      [r, s] = await Promise.allSettled([i.clearAllSharedProcessTokensForCurrentProfile(), n.clearAllTokens()]);
    if (s.status === "rejected") throw s.reason;
    if (r.status === "rejected") throw r.reason;
  }
};
p9b.ID = "workbench.action.mcp.clearAllTokens";
var Q3I = p9b,
  m9b = class mgy extends ln {
    constructor() {
      super({
        id: mgy.ID,
        title: {
          value: "Migrate MCP Grants To Server",
          original: "Migrate MCP Grants To Server"
        },
        category: Zi.Cursor,
        f1: !1
      });
    }
    run(e) {
      return e.get(F$n).migrateServerPlacedGrants();
    }
  };
m9b.ID = "workbench.action.mcp.migrateGrantsToServer";
var f9b = m9b;
Ht(Q3I), Ht(f9b);
var WQi = class extends at {
  constructor(t, e) {
    super(), this._register(t.register("migrateMcpGrantsToServer", () => e.executeCommand(f9b.ID)));
  }
};
WQi.ID = "workbench.contrib.mcpGrantMigrationDevConsole", WQi = Ae([F(0, KB), F(1, sr)], WQi), Wo(WQi.ID, WQi, Ho.Eventually);
var GQi = class extends at {
  constructor(t, e) {
    super(), this._register(rlt(n => {
      if (n.stage !== "completed" || !n.serverUrl) return;
      const i = n.serverUrl;
      t.convertGrantHoldsAfterServerLogin(i).then(r => {
        for (const s of r) e.info(`[McpGrantMigration] server-side login completed: ${s.identifier} \u2192 ${s.outcome.kind}${"reason" in s.outcome ? ` (${s.outcome.reason})` : ""}${"stage" in s.outcome ? ` (${s.outcome.stage})` : ""}${"to" in s.outcome ? ` (${s.outcome.from} \u2192 ${s.outcome.to})` : ""}${"detail" in s.outcome && s.outcome.detail ? `: ${s.outcome.detail}` : ""}`);
      }, r => {
        e.warn(`[McpGrantMigration] could not settle grant holds after a server-side login: ${Gg(r)}`);
      });
    }));
  }
};
GQi.ID = "workbench.contrib.mcpGrantHoldOnServerLogin", GQi = Ae([F(0, F$n), F(1, Ni)], GQi), Wo(GQi.ID, GQi, Ho.AfterRestored);
async function Z3I(t) {
  const e = qFb({
    listed: t.row,
    target: "client",
    serverName: t.serverName
  });
  if (e !== void 0 && (await t.openDialog(zFb(e))) !== atu) return;
  const n = await t.reclassify();
  n.kind === "refused" ? t.warn(n.message) : n.warning !== void 0 && t.warn(n.warning);
}
var qQi = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._register(new X3I({
      placement: t,
      onDidAddCloudMcpServer: EAf,
      show: ({
        added: o,
        row: a
      }) => {
        i.prompt(ii.Info, `${o.name}: ${K3I}`, [{
          label: Y3I,
          run: () => {
            Z3I({
              serverName: o.name,
              row: a,
              openDialog: l => r.openDialog(l),
              reclassify: () => r4b({
                row: a,
                placement: "client",
                deps: {
                  mcpToolServiceClient: e,
                  grantMigrationService: n,
                  placementService: t
                }
              }),
              warn: l => i.warn(l)
            }).catch(l => {
              s.warn(`[HostedMcpPlacement] run-on-this-machine from the post-add prompt failed: ${Gg(l)}`);
            });
          }
        }]);
      }
    }));
  }
};
qQi.ID = "workbench.contrib.hostedMcpPostAddPlacementToast", qQi = Ae([F(0, XCe), F(1, CKt), F(2, F$n), F(3, $r), F(4, r0), F(5, Ni)], qQi), Wo(qQi.ID, qQi, Ho.Eventually);
var zQi = class extends at {
  constructor(t, e) {
    super(), this._register(t.attachLocalServers(e));
  }
};
zQi.ID = "workbench.contrib.hostedMcpClientProbe", zQi = Ae([F(0, h9b), F(1, Iw)], zQi), Wo(zQi.ID, zQi, Ho.AfterRestored), E(), To(), hW();
var g9b = "vscode://schemas/cursor/worktrees",
  J3I = {
    $id: g9b,
    type: "object",
    additionalProperties: !1,
    properties: {
      "setup-worktree": {
        description: "Setup to run inside a newly created worktree (generic fallback). Either an array of shell commands or a path to a script file relative to this JSON file.",
        oneOf: [{
          type: "array",
          items: {
            type: "string"
          }
        }, {
          type: "string"
        }]
      },
      "setup-worktree-unix": {
        description: "UNIX (macOS/Linux) specific setup. Either an array of shell commands or a path to a script file relative to this JSON file. Takes precedence over setup-worktree on UNIX.",
        oneOf: [{
          type: "array",
          items: {
            type: "string"
          }
        }, {
          type: "string"
        }]
      },
      "setup-worktree-windows": {
        description: "Windows specific setup. Either an array of commands or a path to a script file relative to this JSON file. Takes precedence over setup-worktree on Windows.",
        oneOf: [{
          type: "array",
          items: {
            type: "string"
          }
        }, {
          type: "string"
        }]
      }
    }
  };
Ui.as(w8.JSONContribution).registerSchema(g9b, J3I), E(), Zw(), lve(), sa(), bs(), Rs(), Ss(), E();
function z$n(t, e) {
  const n = Error.prepareStackTrace;
  let i = "unknown",
    r = "unknown";
  try {
    Error.prepareStackTrace = (o, a) => {
      const l = a.slice(e);
      l.length > 0 && (i = l[0].getFunctionName() ?? l[0].getMethodName() ?? "unknown", r = l[0].getFileName() ?? "unknown");
      const c = l.map(u => {
        const d = u.getFunctionName() ?? "<anonymous>",
          h = u.getFileName() ?? "unknown",
          p = u.getLineNumber() ?? 0,
          f = u.getColumnNumber() ?? 0;
        return `    at ${d} (${h}:${p}:${f})`;
      });
      return `${o.name}: ${o.message}
${c.join(`
`)}`;
    };
    const s = new Error(t);
    return s.stack, {
      error: s,
      callerFunction: i,
      callerFile: r
    };
  } finally {
    Error.prepareStackTrace = n;
  }
}
GTi();
var v9b = 1e6,
  eNI = 10 * v9b,
  VQi = class {
    constructor(t, e, n) {
      this._authService = e, this._analyticsService = n, this._sentryThresholdBytes = 1 / 0, this._attachContent = !1;
      const i = t.getDynamicConfigParamProperty("giant_json_stringify_config", "sentry_threshold_bytes"),
        r = t.getDynamicConfigParamProperty("giant_json_stringify_config", "attach_content");
      i.event(u => {
        this._sentryThresholdBytes = u ?? eNI;
      }), r.event(u => {
        this._attachContent = u ?? !1;
      });
      const s = i.nonReactive(),
        o = r.nonReactive();
      s !== void 0 && (this._sentryThresholdBytes = s), o !== void 0 && (this._attachContent = o);
      const a = () => (new Error().stack || "").includes("nalClientTraceLogger");
      let l = !1;
      const c = JSON.stringify;
      JSON.stringify = (u, d, h) => {
        const p = performance.now(),
          f = c(u, d, h);
        if (f && f.length > this._sentryThresholdBytes && !l) {
          const g = performance.now() - p,
            _ = Jxk();
          if (!(u && typeof u == "object" && "extensions" in u && u.extensions?.allExtensions) && !a()) {
            l = !0;
            try {
              const {
                error: y,
                callerFunction: S,
                callerFile: k
              } = z$n("Giant JSON.stringify detected", 2);
              mv(y, {
                captureContext: {
                  fingerprint: ["giant-json-stringify", S],
                  tags: {
                    client_error_type: "giant_json_stringify",
                    force_upload: "forced",
                    ...(_?.source ? {
                      stringify_source: _.source
                    } : void 0),
                    ...(_?.rpcMethod ? {
                      rpc_method: _.rpcMethod
                    } : void 0),
                    ...(_?.rpcPhase ? {
                      rpc_phase: _.rpcPhase
                    } : void 0),
                    ...(_?.extensionId ? {
                      extension_id: _.extensionId
                    } : void 0),
                    ...(_?.uriScheme ? {
                      uri_scheme: _.uriScheme
                    } : void 0),
                    ...(_?.commandId ? {
                      command_id: _.commandId
                    } : void 0)
                  },
                  extra: {
                    stringLength: f.length,
                    stringLengthMB: (f.length / v9b).toFixed(2),
                    callerFunction: S,
                    stringifyDurationMs: g.toFixed(2),
                    rpcMethod: _?.rpcMethod,
                    rpcPhase: _?.rpcPhase,
                    extensionId: _?.extensionId,
                    uriScheme: _?.uriScheme,
                    isFlush: _?.isFlush,
                    numChanges: _?.numChanges,
                    maxChangeLength: _?.maxChangeLength,
                    commandId: _?.commandId,
                    messageCount: _?.source === "persist" ? _.messageCount : void 0
                  }
                }
              });
              try {
                this._authService.privacyMode() || this._analyticsService.trackEvent("client.giant_json_stringify", {
                  stringLength: f.length,
                  callerFunction: S,
                  callerFile: k,
                  stringifyDurationMs: g,
                  isInternalUser: !!rR().isInternalUser,
                  stringifySource: _?.source,
                  messageCount: _?.source === "persist" ? _.messageCount : void 0,
                  rpcMethod: _?.rpcMethod,
                  rpcPhase: _?.rpcPhase,
                  uriScheme: _?.uriScheme,
                  isFlush: _?.isFlush,
                  numChanges: _?.numChanges,
                  maxChangeLength: _?.maxChangeLength,
                  commandId: _?.commandId
                });
              } catch {}
            } finally {
              l = !1;
            }
          }
        }
        return f;
      };
    }
  };
VQi.ID = "workbench.contrib.giantJsonStringify", VQi = Ae([F(0, Pr), F(1, ts), F(2, Zr)], VQi), Wo(VQi.ID, VQi, Ho.BlockStartup), E(), Ve(), Zw(), sa(), bs(), GTi();
var _9b = 1e6,
  tNI = 1e3 * _9b,
  KQi = class extends at {
    constructor(t) {
      super(), this._sentryThresholdBytes = 1 / 0;
      const e = t.getDynamicConfigParamProperty("giant_json_parse_config", "sentry_threshold_bytes"),
        n = () => {
          t.isInitialized() && (this._sentryThresholdBytes = e.nonReactive() ?? tNI);
        };
      this._register(e.event(n)), this._register(t.onDidChangeGates(n)), n();
      let i = !1;
      const r = JSON.parse;
      JSON.parse = (s, o) => {
        const a = typeof s == "string" && s.length > this._sentryThresholdBytes,
          l = a ? performance.now() : 0,
          c = r(s, o),
          u = a ? performance.now() - l : 0;
        if (a && !i) {
          const d = tAk();
          i = !0;
          try {
            const {
              error: h,
              callerFunction: p
            } = z$n("Giant JSON.parse detected", 2);
            mv(h, {
              captureContext: {
                fingerprint: ["giant-json-parse", p],
                tags: {
                  client_error_type: "giant_json_parse",
                  force_upload: "forced",
                  ...(d?.rpcMethod ? {
                    rpc_method: d.rpcMethod
                  } : void 0),
                  ...(d?.rpcPhase ? {
                    rpc_phase: d.rpcPhase
                  } : void 0),
                  ...(d?.extensionId ? {
                    extension_id: d.extensionId
                  } : void 0)
                },
                extra: {
                  stringLength: s.length,
                  stringLengthMB: (s.length / _9b).toFixed(2),
                  callerFunction: p,
                  parseDurationMs: u.toFixed(2),
                  rpcMethod: d?.rpcMethod,
                  rpcPhase: d?.rpcPhase,
                  extensionId: d?.extensionId
                }
              }
            });
          } finally {
            i = !1;
          }
        }
        return s && s.length > 5e6, c;
      };
    }
  };
KQi.ID = "workbench.contrib.giantJsonParse", KQi = Ae([F(0, Pr)], KQi), Wo(KQi.ID, KQi, Ho.BlockStartup), E(), Ve(), Zw(), sa(), bs(), Ja(), er(), D1();
var nNI = 9e4,
  iNI = 20,
  rNI = "reactive_storage_size_report_enabled",
  YQi = class extends at {
    constructor(t, e, n) {
      super(), this.experimentService = t, this.reactiveStorageService = e, this.storageService = n, this._reported = !1, this._gatesListener = this._register(new ei());
      const i = setTimeout(() => this.tryReport(), nNI);
      this._register(On(() => clearTimeout(i)));
    }
    tryReport() {
      if (!this._reported) {
        if (!this.experimentService.isInitialized()) {
          this._gatesListener.value = this.experimentService.onDidChangeGates(() => {
            this._gatesListener.clear(), this.tryReport();
          });
          return;
        }
        if (this.experimentService.checkFeatureGate(rNI, {
          disableExposureLog: !0
        })) {
          this._reported = !0;
          try {
            this.measureAndReport();
          } catch {}
        }
      }
    }
    measureAndReport() {
      const t = performance.now(),
        e = [[-1, "application"], [0, "profile"], [1, "workspace"]],
        n = [[0, "user"], [1, "machine"]],
        i = [],
        r = {};
      for (const [p, f] of e) {
        let g = 0;
        for (const [_] of n) for (const b of this.storageService.keys(p, _)) {
          const y = this.storageService.get(b, p)?.length ?? 0;
          g += y, i.push({
            key: this.sanitizeKey(b),
            scope: f,
            bytes: y
          });
        }
        r[f] = g;
      }
      i.sort((p, f) => f.bytes - p.bytes);
      const s = i.slice(0, iNI),
        o = i.reduce((p, f) => p + f.bytes, 0),
        a = this.reactiveStorageService.applicationUserPersistentStorage,
        l = {};
      let c = 0;
      for (const p of Object.keys(a)) {
        let f = 0;
        try {
          f = JSON.stringify(Jc(a[p]))?.length ?? 0;
        } catch {
          f = -1;
        }
        l[p] = f, f > 0 && (c += f);
      }
      const u = performance.now() - t,
        {
          error: d,
          callerFunction: h
        } = z$n("Reactive storage size report", 2);
      mv(d, {
        captureContext: {
          fingerprint: ["reactive-storage-size-report"],
          tags: {
            client_error_type: "reactive_storage_size_report",
            force_upload: "forced"
          },
          extra: {
            callerFunction: h,
            totalPersistedBytes: o,
            perScopeTotals: r,
            topPersistedKeys: s,
            persistedKeyCount: i.length,
            appUserTotalBytes: c,
            appUserPerKeyBytes: l,
            measureDurationMs: u.toFixed(2)
          }
        }
      });
    }
    sanitizeKey(t) {
      return t.replace(/[0-9a-fA-F-]{16,}/g, "*").slice(0, 120);
    }
  };
YQi.ID = "workbench.contrib.reactiveStorageSizeReport", YQi = Ae([F(0, Pr), F(1, ia), F(2, yi)], YQi), Wo(YQi.ID, YQi, Ho.Eventually), E(), za(), Zw(), sa(), bs(), GTi();
var b9b = 1e6,
  sNI = 20 * b9b,
  XQi = class {
    constructor(t) {
      this._sentryThresholdBytes = 1 / 0;
      const e = t.getDynamicConfigParamProperty("giant_vsbuffer_decode_config", "sentry_threshold_bytes");
      e.event(r => {
        this._sentryThresholdBytes = r ?? sNI, Omd(this._sentryThresholdBytes);
      });
      const n = e.nonReactive();
      n !== void 0 && (this._sentryThresholdBytes = n), Omd(this._sentryThresholdBytes);
      let i = !1;
      BXy(r => {
        if (!i) {
          i = !0;
          try {
            const s = FXy(),
              {
                error: o,
                callerFunction: a,
                callerFile: l
              } = z$n("Giant VSBuffer decode detected", 3);
            mv(o, {
              captureContext: {
                fingerprint: ["giant-vsbuffer-decode", a],
                tags: {
                  client_error_type: "giant_vsbuffer_decode",
                  force_upload: "forced",
                  ...(s?.source ? {
                    decode_source: s.source
                  } : void 0),
                  ...(s?.rpcMethod ? {
                    rpc_method: s.rpcMethod
                  } : void 0),
                  ...(s?.rpcPhase ? {
                    rpc_phase: s.rpcPhase
                  } : void 0),
                  ...(s?.extensionId ? {
                    extension_id: s.extensionId
                  } : void 0),
                  ...(s?.requestType ? {
                    http_request_type: s.requestType
                  } : void 0)
                },
                extra: {
                  byteLength: r,
                  byteLengthMB: (r / b9b).toFixed(2),
                  callerFunction: a,
                  callerFile: l,
                  decodeSource: s?.source,
                  rpcMethod: s?.rpcMethod,
                  rpcPhase: s?.rpcPhase,
                  extensionId: s?.extensionId,
                  requestType: s?.requestType,
                  url: s?.url
                }
              }
            });
          } finally {
            i = !1;
          }
        }
      });
    }
  };
XQi.ID = "workbench.contrib.giantVSBufferDecode", XQi = Ae([F(0, Pr)], XQi), Wo(XQi.ID, XQi, Ho.BlockStartup), E(), Ns(), Ve(), za(), Zw(), sa(), bs();
var y9b = 1e6,
  S9b = 32 * 1024 * 1024,
  k9b = 32 * 1024 * 1024,
  w9b = 5 * 6e4,
  C9b = 6e4,
  QQi = class extends at {
    constructor(t) {
      super(), this._allocations = new Map(), this._blobUrls = new Map(), this._lastGaugeCallersByKind = new Map(), this._registry = typeof FinalizationRegistry == "function" ? new FinalizationRegistry(e => this._allocations.delete(e)) : void 0, this._nextAllocationId = 1, this._allocationThresholdBytes = S9b, this._blobUrlThresholdBytes = k9b, this._retentionAgeMs = w9b, this._sweepIntervalMs = C9b, this._handlerActive = !1, this._urlPatchInstalled = !1, this._bindConfig(t), this._installAllocationHook(), this._installBlobUrlHook(), this._register(On(() => {
        this._sweepTimer && (Ut.clearInterval(this._sweepTimer), this._sweepTimer = void 0);
      }));
    }
    _bindConfig(t) {
      const e = t.getDynamicConfigParamProperty("giant_buffer_retention_config", "allocation_threshold_bytes"),
        n = t.getDynamicConfigParamProperty("giant_buffer_retention_config", "blob_url_threshold_bytes"),
        i = t.getDynamicConfigParamProperty("giant_buffer_retention_config", "retention_age_ms"),
        r = t.getDynamicConfigParamProperty("giant_buffer_retention_config", "sweep_interval_ms"),
        s = c => {
          this._allocationThresholdBytes = this._positiveNumberOrDefault(c, S9b), Fmd(this._allocationThresholdBytes);
        },
        o = c => {
          this._blobUrlThresholdBytes = this._positiveNumberOrDefault(c, k9b);
        },
        a = c => {
          this._retentionAgeMs = this._positiveNumberOrDefault(c, w9b);
        },
        l = c => {
          this._sweepIntervalMs = this._positiveNumberOrDefault(c, C9b), this._installSweepTimer(this._sweepIntervalMs);
        };
      e.event(s), n.event(o), i.event(a), r.event(l), s(e.nonReactive()), o(n.nonReactive()), a(i.nonReactive()), l(r.nonReactive());
    }
    _installAllocationHook() {
      Bmd(t => {
        this._trackBufferAllocation(t);
      }), this._register(On(() => {
        Bmd(void 0), Fmd(1 / 0);
      }));
    }
    _installBlobUrlHook() {
      if (this._urlPatchInstalled || typeof URL.createObjectURL != "function" || typeof URL.revokeObjectURL != "function") return;
      this._urlPatchInstalled = !0;
      const t = URL.createObjectURL.bind(URL),
        e = URL.revokeObjectURL.bind(URL),
        n = r => {
          const s = t(r);
          return this._trackBlobUrl(s, r), s;
        },
        i = r => {
          this._blobUrls.delete(r), e(r);
        };
      URL.createObjectURL = n, URL.revokeObjectURL = i, this._register(On(() => {
        URL.createObjectURL = t, URL.revokeObjectURL = e, this._blobUrls.clear();
      }));
    }
    _trackBufferAllocation(t) {
      if (!(this._handlerActive || !this._registry || typeof WeakRef != "function" || t.byteLength < this._allocationThresholdBytes)) {
        this._handlerActive = !0;
        try {
          const {
              error: e,
              callerFunction: n,
              callerFile: i
            } = z$n("Giant VSBuffer allocation still live", 4),
            r = this._nextAllocationId++;
          this._allocations.set(r, {
            ref: new WeakRef(t.buffer),
            bytes: t.byteLength,
            source: t.source,
            callerFunction: n,
            callerFile: i,
            stack: e.stack,
            createdAt: Date.now(),
            reportedAt: void 0
          }), this._registry.register(t.buffer, r);
        } finally {
          this._handlerActive = !1;
        }
      }
    }
    _trackBlobUrl(t, e) {
      if (!(this._handlerActive || typeof Blob > "u" || !(e instanceof Blob) || e.size < this._blobUrlThresholdBytes)) {
        this._handlerActive = !0;
        try {
          const {
            error: n,
            callerFunction: i,
            callerFile: r
          } = z$n("Giant blob URL still live", 3);
          this._blobUrls.set(t, {
            url: t,
            bytes: e.size,
            callerFunction: i,
            callerFile: r,
            stack: n.stack,
            createdAt: Date.now(),
            reportedAt: void 0
          });
        } finally {
          this._handlerActive = !1;
        }
      }
    }
    _installSweepTimer(t) {
      this._sweepTimer && (Ut.clearInterval(this._sweepTimer), this._sweepTimer = void 0), this._sweepTimer = Ut.setInterval(() => this._sweep(), t), this._sweep();
    }
    _sweep() {
      const t = Date.now(),
        e = new Map(),
        n = new Map();
      for (const [i, r] of this._allocations) {
        if (!r.ref.deref()) {
          this._allocations.delete(i);
          continue;
        }
        r.bytes < this._allocationThresholdBytes || (e.set(r.callerFunction, (e.get(r.callerFunction) ?? 0) + r.bytes), !r.reportedAt && t - r.createdAt >= this._retentionAgeMs && (r.reportedAt = t, this._reportUnreleasedBuffer(r, t)));
      }
      for (const i of this._blobUrls.values()) i.bytes < this._blobUrlThresholdBytes || (n.set(i.callerFunction, (n.get(i.callerFunction) ?? 0) + i.bytes), !i.reportedAt && t - i.createdAt >= this._retentionAgeMs && (i.reportedAt = t, this._reportUnreleasedBlobUrl(i, t)));
      this._emitLiveBytesGauge("vsbuffer", e), this._emitLiveBytesGauge("blob_url", n);
    }
    _reportUnreleasedBuffer(t, e) {
      const n = new Error("Giant VSBuffer allocation still live");
      t.stack && (n.stack = t.stack);
      const i = e - t.createdAt;
      mv(n, {
        captureContext: {
          fingerprint: ["giant-buffer-unreleased", t.callerFunction],
          tags: {
            client_error_type: "giant_buffer_unreleased",
            force_upload: "forced",
            buffer_source: t.source
          },
          extra: {
            bytes: t.bytes,
            megabytes: (t.bytes / y9b).toFixed(2),
            ageMs: i,
            callerFunction: t.callerFunction,
            callerFile: t.callerFile
          }
        }
      });
    }
    _reportUnreleasedBlobUrl(t, e) {
      const n = new Error("Giant blob URL still live");
      t.stack && (n.stack = t.stack);
      const i = e - t.createdAt;
      mv(n, {
        captureContext: {
          fingerprint: ["giant-blob-url-unreleased", t.callerFunction],
          tags: {
            client_error_type: "giant_blob_url_unreleased",
            force_upload: "forced"
          },
          extra: {
            bytes: t.bytes,
            megabytes: (t.bytes / y9b).toFixed(2),
            ageMs: i,
            callerFunction: t.callerFunction,
            callerFile: t.callerFile
          }
        }
      });
    }
    _emitLiveBytesGauge(t, e) {
      const n = this._lastGaugeCallersByKind.get(t) ?? new Set(),
        i = new Set(e.keys());
      for (const [r, s] of e) this._emitGauge(t, r, s);
      for (const r of n) i.has(r) || this._emitGauge(t, r, 0);
      this._lastGaugeCallersByKind.set(t, i);
    }
    _emitGauge(t, e, n) {
      Q_r.gauge("liveBigBufferBytes", n, {
        unit: "byte",
        attributes: {
          kind: t,
          callerFunction: e
        }
      });
    }
    _positiveNumberOrDefault(t, e) {
      return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e;
    }
  };
QQi.ID = "workbench.contrib.giantBufferRetention", QQi = Ae([F(0, Pr)], QQi), Wo(QQi.ID, QQi, Ho.BlockStartup), E(), Ve(), jD(), Zw(), sa(), bs();
var ZQi = class extends at {
  constructor(t) {
    super();
    const e = t.getFeatureGateProperty("slow_ipc_deserialize_sentry"),
      n = i => {
        Trf(i), Anl(i ? r => {
          const s = `${r.channelName ?? "unknown"}.${r.command ?? "unknown"}`;
          mv(new Error(`Slow IPC deserialize: ${r.durationMs.toFixed(1)}ms`), {
            captureContext: {
              fingerprint: ["slow-ipc-deserialize", s],
              tags: {
                client_error_type: "slow_ipc_deserialize",
                force_upload: "forced",
                ipc_channel: r.channelName ?? "unknown",
                ipc_command: r.command ?? "unknown",
                ipc_message_type: r.messageType
              },
              extra: {
                durationMs: r.durationMs.toFixed(2),
                byteLength: r.byteLength,
                byteLengthMB: (r.byteLength / 1e6).toFixed(2),
                requestId: r.requestId,
                channelName: r.channelName,
                command: r.command,
                messageType: r.messageType
              }
            }
          });
        } : void 0);
      };
    n(e.nonReactive()), this._register(e.event(n)), this._register({
      dispose: () => {
        Trf(!1), Anl(void 0);
      }
    });
  }
};
ZQi.ID = "workbench.contrib.slowIpcDeserialize", ZQi = Ae([F(0, Pr)], ZQi), Wo(ZQi.ID, ZQi, Ho.BlockRestore), E(), Ve(), sa(), bs();
var JQi = class extends at {
  constructor(t) {
    super();
    const e = t.getFeatureGateProperty("exthost_rpc_channel_history"),
      n = i => {
        yEb(i);
      };
    n(e.nonReactive()), this._register(e.event(n)), this._register({
      dispose: () => {
        yEb(!1);
      }
    });
  }
};
JQi.ID = "workbench.contrib.rpcChannelHistory", JQi = Ae([F(0, Pr)], JQi), Wo(JQi.ID, JQi, Ho.BlockRestore), E(), Ve(), sa(), bs(), E(), Xn(), Ve(), cV(), E(), E();