var yV_,
  SV_,
  h3c = L({
    "followup-chrome.react.js"() {
      "use strict";

      E(), Rt(), qn(), Ja(), xV(), Hl(), v9g(), IFi(), FAs(), jTe(), w4l(), $us(), sVe(), cVe(), ul(), Ome(), Ss(), s_(), j1(), I2(), kie(), yR(), xw(), qf(), FO(), $7s(), c3T(), y3T(), eMc(), inn(), Fj_(), tLT(), pu(), k$_(), wLT(), A$_(), jLT(), qLT(), GG(), F0(), fOT(), j$_(), Y5i(), N7i(), $8_(), NYv(), H$_(), kOT(), G$_(), kd(), ROT(), wat(), Yn(), NOT(), zf(), r6(), cBi(), Dp(), eQ(), JX(), _I(), Cu(), xc(), Bb(), fu(), a3(), SMc(), Fb(), OOT(), jOT(), NMt(), Ohc(), j7i(), C$s(), GOT(), Yyc(), iTc(), bre(), p6T(), x6T(), N6T(), y5T(), L5T(), $5T(), rFT(), _FT(), XH_(), o4T(), f4T(), e9n(), J4T(), bW_(), t9T(), xf_(), a9T(), w9T(), A9T(), IL(), QW_(), K9T(), nG_(), rBT(), pDc(), RBT(), OBT(), O$_(), HBT(), YBT(), PG_(), OG_(), PMc(), d7T(), zA_(), P7T(), Ddt(), n8T(), c8T(), q8T(), aUT(), zUT(), ZUT(), ljT(), fjT(), xjT(), DjT(), n7n(), AXe(), oBn(), ODc(), x$T(), O$T(), fFn(), hHT(), yHT(), wHT(), OHT(), iV_(), DWT(), BWT(), hV_(), pV_(), r7n(), gV_(), TH_(), vV_(), npc(), tQ(), yV_ = {
        leadingPills: [],
        coversEditorPanel: !1,
        headerOnScreen: !0
      }, SV_ = 15e3;
    }
  });
import { c as QWT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZWT(t) {
  const e = QWT(2),
    {
      composerHandleReactive: n,
      priority: i,
      enabled: r
    } = t;
  let s;
  return e[0] !== r ? (s = {
    enabled: r,
    displaced: !1
  }, e[0] = r, e[1] = s) : s = e[1], C8_(n, i, s), null;
}
var JWT = L({
  "surface-chat-find-target.react.js"() {
    "use strict";

    E(), Q2c();
  }
});
function eGT({
  isActiveSurface: t,
  allowInputWhenInactive: e,
  followupLocked: n
}) {
  return {
    isReadOnly: n || !(t || e),
    clearOnReadOnly: n
  };
}
var tGT = L({
  "followup-prompt-input-access.js"() {
    "use strict";

    E();
  }
});
import { c as nGT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as p3c, jsxs as iGT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kV_(t, e) {
  return Number.isFinite(t) ? Math.min(Math.max(t, 0), e) : 0;
}
function wV_(t) {
  const e = nGT(18),
    {
      percent: n,
      size: i,
      variant: r
    } = t,
    s = i === void 0 ? CV_ : i,
    o = r === void 0 ? "subdued" : r,
    a = s / 2,
    l = (s - SHs) / 2 - 1,
    c = 2 * Math.PI * l;
  let u;
  e[0] !== n || e[1] !== o ? (u = o === "prominent" ? kV_(n, 100) : kV_(n, TV_), e[0] = n, e[1] = o, e[2] = u) : u = e[2];
  const h = u / 100 * c,
    p = `0 0 ${s} ${s}`,
    f = `rotate(-90 ${a} ${a})`;
  let g;
  e[3] !== a || e[4] !== l ? (g = p3c("circle", {
    className: "glass-175q4b7",
    cx: a,
    cy: a,
    fill: "none",
    r: l,
    strokeOpacity: EV_,
    strokeWidth: SHs
  }), e[3] = a, e[4] = l, e[5] = g) : g = e[5];
  const _ = `${h} ${c}`;
  let b;
  e[6] !== a || e[7] !== l || e[8] !== _ ? (b = p3c("circle", {
    className: "glass-1vlksr",
    cx: a,
    cy: a,
    fill: "none",
    r: l,
    strokeDasharray: _,
    strokeWidth: SHs
  }), e[6] = a, e[7] = l, e[8] = _, e[9] = b) : b = e[9];
  let y;
  e[10] !== f || e[11] !== g || e[12] !== b ? (y = iGT("g", {
    transform: f,
    children: [g, b]
  }), e[10] = f, e[11] = g, e[12] = b, e[13] = y) : y = e[13];
  let S;
  return e[14] !== s || e[15] !== p || e[16] !== y ? (S = p3c("svg", {
    "aria-hidden": !0,
    className: "glass-1lliihq glass-2lah0s",
    height: s,
    viewBox: p,
    width: s,
    children: y
  }), e[14] = s, e[15] = p, e[16] = y, e[17] = S) : S = e[17], S;
}
var CV_,
  SHs,
  TV_,
  EV_,
  IV_ = L({
    "context-utilization-ring.react.js"() {
      "use strict";

      E(), CV_ = 14, SHs = 2, TV_ = 90, EV_ = .28;
    }
  });
function xV_(t) {
  return t.startsWith(LWi) || t.startsWith(CHs) || t.startsWith(OWi) || t.startsWith(THs);
}
function m3c(t) {
  return t.startsWith(DV_);
}
function rGT(t) {
  if (t === void 0) return;
  const e = t.target;
  switch (e.case) {
    case "workerId":
      return e.value === "" ? void 0 : {
        id: `worker:${e.value}`,
        fallbackLabel: D("glass.allowedMachines.unknownMachine", "Unknown machine")
      };
    case "poolName":
      return e.value === "" ? void 0 : {
        id: `pool:${e.value}`,
        fallbackLabel: e.value
      };
    case "environmentPublicId":
      return e.value === "" ? void 0 : {
        id: `environment:${e.value}`,
        fallbackLabel: e.value
      };
    case "repoUrl":
      return e.value === "" ? void 0 : {
        id: `repo:${e.value}`,
        fallbackLabel: FC(e.value)
      };
    default:
      return;
  }
}
function sGT(t) {
  return t.case !== "offline";
}
function f3c(t, e) {
  if (t.allowed !== e.allowed) return t.allowed ? -1 : 1;
  const n = t.label.localeCompare(e.label);
  if (n !== 0) return n;
  const i = t.detail.localeCompare(e.detail);
  return i !== 0 ? i : t.id < e.id ? -1 : t.id > e.id ? 1 : 0;
}
function AV_(t) {
  if (t === void 0 || !t.enabled) return MV_;
  const e = new Set(),
    n = [];
  for (const i of t.entries) {
    const r = rGT(i.target);
    if (r === void 0 || e.has(r.id)) continue;
    e.add(r.id);
    const s = i.label.trim() || r.fallbackLabel,
      o = pGT(r.id) ? UCs(s) : void 0;
    n.push({
      id: r.id,
      label: o?.machine ?? s,
      detail: o?.directory ?? "",
      queryText: s,
      allowed: i.allowed,
      connected: sGT(i.connection)
    });
  }
  return n.sort(f3c), {
    kind: "ready",
    rows: n,
    environmentCandidates: "unloaded",
    pendingFolders: []
  };
}
function RV_(t) {
  const e = new Map(),
    n = t.filter(r => r.publicId.trim() !== "" && r.ineligibilityReason === void 0),
    i = aGT(n);
  for (const r of n) {
    const s = r.publicId.trim(),
      o = iee(r),
      a = o.map(FC),
      l = r.name.trim(),
      c = l !== "" ? l : oGT(o, s, i),
      u = `${OWi}${s}`;
    e.has(u) || e.set(u, {
      row: {
        id: u,
        label: c,
        detail: "",
        queryText: [...new Set([c, ...a])].join(" "),
        allowed: !1,
        connected: !0,
        ...(a.length > 0 ? {
          repoCard: {
            repos: a,
            coversLabel: l === ""
          }
        } : {})
      },
      named: l !== ""
    });
  }
  return [...e.values()];
}
function oGT(t, e, n) {
  const [i, ...r] = t.map(FC);
  return i === void 0 ? e.slice(0, NV_) : r.length === 0 ? n.get(i) ?? i : iVe(t);
}
function aGT(t) {
  const e = new Map();
  for (const i of t) for (const r of iee(i)) {
    const s = FC(r),
      o = s.slice(s.lastIndexOf("/") + 1),
      a = e.get(o) ?? new Set();
    a.add(s), e.set(o, a);
  }
  const n = new Map();
  for (const [i, r] of e) {
    const [s] = r;
    r.size === 1 && s !== void 0 && s !== i && n.set(s, i);
  }
  return n;
}
function lGT(t, e, n, i) {
  if (t.kind !== "ready") return t;
  const r = i === void 0 ? {} : {
    environmentSearch: i
  };
  if (n.length === 0) return {
    kind: "ready",
    rows: t.rows,
    environmentCandidates: e,
    pendingFolders: t.pendingFolders,
    ...r
  };
  const s = new Map(n.map(({
      row: c
    }) => [c.id, c])),
    o = t.rows.map(c => {
      const u = s.get(c.id);
      return u === void 0 ? c : {
        ...c,
        label: u.label,
        queryText: u.queryText,
        ...(u.repoCard === void 0 ? {} : {
          repoCard: u.repoCard
        })
      };
    }),
    a = new Set(o.map(c => c.id)),
    l = n.filter(({
      row: c,
      named: u
    }) => u && !a.has(c.id)).map(({
      row: c
    }) => c);
  return {
    kind: "ready",
    rows: [...o, ...l].sort(f3c),
    environmentCandidates: e,
    pendingFolders: t.pendingFolders,
    ...r
  };
}
function cGT(t) {
  return kHs(t) ? new ZCt({
    target: {
      case: "poolName",
      value: t.slice(CHs.length)
    }
  }) : wHs(t) ? new ZCt({
    target: {
      case: "environmentPublicId",
      value: t.slice(OWi.length)
    }
  }) : NWi(t) ? new ZCt({
    target: {
      case: "repoUrl",
      value: t.slice(THs.length)
    }
  }) : new ZCt({
    target: {
      case: "workerId",
      value: t.slice(LWi.length)
    }
  });
}
function uGT(t, e) {
  const n = new Set(Epl(t));
  for (const i of e) {
    const r = i.trim();
    r && n.add(r);
  }
  return [...n].map(i => `${LWi}${i}`).sort();
}
function PV_(t, e) {
  return e.workerIds.has(t.id) ? e.name : t.label;
}
function dGT(t, e) {
  const n = t.filter(l => l.allowed),
    i = n.filter(l => wHs(l.id)).length,
    r = n.filter(l => NWi(l.id)).length,
    s = n.filter(l => !g3c(l.id)),
    o = new Set(s.map(l => kHs(l.id) ? l.id : l.label)).size,
    a = [i === 0 ? void 0 : i === 1 ? D("glass.allowedMachines.oneEnvironment", "1 Environment") : D("glass.allowedMachines.environmentCount", "{0} Environments", i), r === 0 ? void 0 : r === 1 ? D("glass.allowedMachines.oneRepo", "1 Repo") : D("glass.allowedMachines.repoCount", "{0} Repos", r)].filter(l => l !== void 0);
  return {
    environments: a.length === 0 ? void 0 : a.join(", "),
    machines: s.length === 0 ? void 0 : s.every(l => e.workerIds.has(l.id)) ? e.name : o === 1 ? D("glass.allowedMachines.oneMachine", "1 Machine") : D("glass.allowedMachines.machineCount", "{0} Machines", o)
  };
}
function hGT({
  environments: t,
  machines: e
}) {
  const n = t ?? D("glass.allowedMachines.cloud", "Cloud");
  return e === void 0 ? {
    text: n,
    ariaLabel: t === void 0 ? D("glass.allowedMachines.runOnCloud", "Run on Cloud") : D("glass.allowedMachines.runOnCloudAnd", "Run on Cloud and {0}", t),
    icon: "cloud"
  } : {
    text: D("glass.allowedMachines.cloudAndMachines", "{0} + {1}", n, e),
    ariaLabel: t === void 0 ? D("glass.allowedMachines.runOnCloudAnd", "Run on Cloud and {0}", e) : D("glass.allowedMachines.runOnCloudEnvironmentsAndMachines", "Run on Cloud, {0}, and {1}", t, e),
    icon: "cloud-laptop"
  };
}
function kHs(t) {
  return t.startsWith(CHs);
}
function wHs(t) {
  return t.startsWith(OWi);
}
function NWi(t) {
  return t.startsWith(THs);
}
function g3c(t) {
  return wHs(t) || NWi(t);
}
function pGT(t) {
  return t.startsWith(LWi);
}
function v3c(t) {
  const e = [],
    n = [],
    i = [],
    r = [];
  for (const s of t) (kHs(s.id) ? n : wHs(s.id) ? i : NWi(s.id) ? r : e).push(s);
  return {
    machines: e,
    pools: n,
    environments: i,
    repos: r
  };
}
function mGT(t, e) {
  const n = new Map(t.map(r => [r.id, r])),
    i = [];
  for (const r of e) {
    const s = n.get(r);
    s !== void 0 && (i.push(s), n.delete(r));
  }
  return i.push(...n.values()), i;
}
var MV_,
  CHs,
  LWi,
  OWi,
  THs,
  DV_,
  NV_,
  R7n = L({
    "placement-grants-snapshot.js"() {
      "use strict";

      E(), Hu(), Lt(), Bh(), n7(), i1(), SL(), BX(), MV_ = {
        kind: "hidden"
      }, CHs = "pool:", LWi = "worker:", OWi = "environment:", THs = "repo:", DV_ = "folder:", NV_ = 8;
    }
  });
function fGT(t) {
  return t.replaceAll("]", "]\u2060");
}
var gGT = L({
  "glass-notification-plain-text.js"() {
    "use strict";

    E();
  }
});
function vGT(t) {
  switch (t.kind) {
    case "no_provider":
    case "allow_failed":
      return t.kind;
    case "start_blocked":
      return `start_blocked.${t.reason}`;
    case "start_failed":
      return `start_failed.${t.reason}`;
  }
}
function _GT(t) {
  switch (t.kind) {
    case "start_blocked":
    case "start_failed":
      return {
        outcome: t.kind,
        reason: t.reason
      };
    case "allow_failed":
      return {
        outcome: t.kind,
        reason: t.code
      };
    default:
      return {
        outcome: t.kind
      };
  }
}
function LV_(t) {
  return tr[Ts.from(t).code];
}
var OV_,
  FV_,
  FWi,
  EHs,
  _3c,
  BV_,
  UV_,
  bGT = L({
    "glass-placement-grants-add-folder.js"() {
      "use strict";

      E(), Gd(), Xn(), fo(), bi(), Ve(), Rr(), Lt(), gGT(), OV_ = "glass.projects.add_folder_worker", FV_ = "glass.projects.add_folder_worker.duration_ms", FWi = () => D("glass.allowedMachines.addFolder.startUnavailable", "Couldn't start a worker. Try again in a moment."), EHs = t => fGT(Ta(t)), _3c = t => D("glass.allowedMachines.addFolder.startError", "Couldn't start a worker for {0}", EHs(t)), BV_ = {
        no_provider: FWi,
        "start_blocked.folder_missing": () => D("glass.allowedMachines.addFolder.folderMissing", "Couldn't find that folder. Choose another one."),
        "start_blocked.folder_not_allowed": () => D("glass.allowedMachines.addFolder.folderNotLocal", "Choose a folder on this computer."),
        "start_blocked.signed_out": FWi,
        "start_blocked.remote_control_off": FWi,
        "start_blocked.unavailable": FWi,
        "start_blocked.cli_too_old": _3c,
        "start_blocked.unsupported_folder_name": () => D("glass.allowedMachines.addFolder.unsupportedFolderPath", "Workers can't use this folder yet: its full path has characters the worker can't send. Choose a folder whose path uses only English letters and Western European accented letters, such as \xE9 or \xFC."),
        "start_failed.spawn_error": _3c,
        "start_failed.not_connected": t => D("glass.allowedMachines.addFolder.notConnected", "{0} couldn't connect. Check your network and try again.", EHs(t)),
        "start_failed.limit_reached": () => D("glass.allowedMachines.addFolder.limitReached", "Your account has reached its worker limit. Remove a worker and try again."),
        "start_failed.rate_limited": () => D("glass.allowedMachines.addFolder.rateLimited", "This worker is reconnecting too often. Try again in a minute."),
        "start_failed.auth_invalid": () => D("glass.allowedMachines.addFolder.authInvalid", "Sign in again to add folders"),
        allow_failed: t => D("glass.allowedMachines.addFolder.allowFailed", "Couldn't allow {0}. Check it to try again.", EHs(t))
      }, UV_ = class extends at {
        constructor(t, e) {
          super(), this.host = t, this.services = e, this._entries = new Map(), this._cancellation = new Al();
        }
        dispose() {
          this._cancellation.dispose(!0), super.dispose();
        }
        *tasks() {
          for (const [t, e] of this._entries) yield {
            key: t,
            task: e.task
          };
        }
        add(t) {
          if (this._store.isDisposed) return Promise.resolve();
          const e = tDo(t),
            n = this._entries.get(e);
          if (n !== void 0) return n.done;
          const i = new df(),
            r = {
              task: {
                state: "starting",
                folder: t
              },
              done: i.p
            };
          return this._run(e, r).catch(s => {
            Ra(s) || Sr(s);
          }).finally(() => i.complete()), i.p;
        }
        async _run(t, e) {
          const n = this._cancellation.token,
            i = Date.now();
          this._entries.set(t, e), this.host.onDidChangeTasks();
          let r;
          try {
            r = await this._startAndAllow(e, n);
          } finally {
            n.isCancellationRequested || (this._entries.delete(t), this.host.onDidChangeTasks());
          }
          if (!n.isCancellationRequested) switch (this.services.metricsService.increment({
            stat: OV_,
            tags: _GT(r)
          }), r.kind) {
            case "allowed":
            case "allowed_on_retry":
            case "already_allowed":
              this.services.recordedWorkers.refresh(), this._recordSuccess(r, i);
              return;
            default:
              this.services.notificationService.error(BV_[vGT(r)](e.task.folder));
          }
        }
        async _startAndAllow(t, e) {
          const n = await this.services.restartService.startWorkerForFolder(t.task.folder);
          if (e.isCancellationRequested) throw new Mc();
          if (n === void 0) return {
            kind: "no_provider"
          };
          switch (n.kind) {
            case "blocked":
              return {
                kind: "start_blocked",
                reason: n.reason
              };
            case "failed":
              return {
                kind: "start_failed",
                reason: n.reason
              };
            case "started":
            case "already_running":
              {
                const i = Date.now();
                this.services.recordedWorkers.refresh();
                const r = await this._allow(t, n.workerId, i, e);
                return n.kind === "started" && this._refetchOnceStartedWorkerIsListed(i), r;
              }
          }
        }
        async _allow(t, e, n, i) {
          const r = `worker:${e}`;
          if (this.host.isConfirmedAllowed(r)) return {
            kind: "already_allowed"
          };
          t.task = {
            state: "allowing",
            folder: t.task.folder,
            workerId: e
          }, this.host.onDidChangeTasks();
          try {
            return await this._sendAllow(r, e, 1), {
              kind: "allowed"
            };
          } catch (s) {
            if (Ra(s)) throw s;
            if (Ts.from(s).code !== tr.InvalidArgument) return {
              kind: "allow_failed",
              code: LV_(s)
            };
          }
          return this._allowOnceListed(r, e, n, i);
        }
        async _allowOnceListed(t, e, n, i) {
          if (await pd(Math.max(0, n + this.services.workerListedAfterStartMs - Date.now()), i), this.host.isConfirmedAllowed(t)) return {
            kind: "already_allowed"
          };
          try {
            return await this._sendAllow(t, e, 2), {
              kind: "allowed_on_retry"
            };
          } catch (r) {
            if (Ra(r)) throw r;
            return {
              kind: "allow_failed",
              code: LV_(r)
            };
          }
        }
        _sendAllow(t, e, n) {
          return this.services.logService.info(`[GlassPlacementGrantsService] addFolder sends an allow for ${e} (attempt ${n})`), this.host.allowInOwnBatch(t);
        }
        _refetchOnceStartedWorkerIsListed(t) {
          const e = Math.max(0, t + this.services.workerListedAfterStartMs - Date.now());
          $l(() => this.host.refetch(), e, this._store);
        }
        _recordSuccess(t, e) {
          const n = Date.now() - e;
          this.services.metricsService.distribution({
            stat: FV_,
            value: n,
            tags: {
              outcome: t.kind
            }
          }), this.services.logService.info(`[GlassPlacementGrantsService] addFolder ${t.kind} in ${n} ms`), t.kind !== "already_allowed" && this.host.refetch();
        }
      };
    }
  }),
  jV_,
  $V_,
  yGT = L({
    "glass-placement-grants-recorded-workers.js"() {
      "use strict";

      E(), ho(), Xn(), qt(), Ve(), jV_ = [], $V_ = class extends at {
        constructor(t) {
          super(), this.restartService = t, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._ids = jV_, this._holds = 0, this._latestRead = 0, this._appliedRead = 0, this._idleRead = this._register(new ei()), this._register(t.onDidRegisterProvider(() => this.refresh()));
        }
        get ids() {
          return this._ids;
        }
        acquire() {
          this._holds += 1, this.refresh();
          let t = !1;
          return On(() => {
            t || (t = !0, this._holds -= 1, this._holds === 0 && this._idleRead.clear());
          });
        }
        refresh() {
          if (this._holds === 0 || this._store.isDisposed) return;
          const t = ++this._latestRead;
          this.restartService.listRecordedWorkers().then(e => {
            e === void 0 || t <= this._appliedRead || this._store.isDisposed || (this._appliedRead = t, dm(this._ids, e) || (this._ids = e, this._onDidChange.fire()));
          });
        }
        refreshWhenIdle() {
          this._holds !== 0 && (this._idleRead.value = mAe(() => this.refresh()));
        }
      };
    }
  }),
  HV_,
  b3c,
  WV_,
  SGT = L({
    "glass-placement-grants-restart-log.js"() {
      "use strict";

      E(), Xn(), Ve(), ta(), HV_ = 2 * 6e4, b3c = "worker:", WV_ = class extends at {
        constructor(t) {
          super(), this.structuredLogService = t, this._episodes = new Map(), this._stalledAttemptTimers = this._register(new ua());
        }
        observeList(t, e) {
          if (t.kind !== "ready") return;
          const n = Date.now();
          for (const i of t.rows) {
            if (!i.id.startsWith(b3c)) continue;
            const r = i.id.slice(b3c.length),
              s = this._episodes.get(r);
            i.connected && s !== void 0 ? (this._episodes.delete(r), this.structuredLogService.info("cloud_agents", "private_worker.restart.recovered", {
              workerId: r,
              offlineMs: n - s.seenAt,
              attempts: s.attempts,
              lastResult: s.lastResult
            })) : !i.connected && i.allowed && s === void 0 && (this._episodes.set(r, {
              seenAt: n,
              attempts: 0,
              lastResult: void 0
            }), this.structuredLogService.info("cloud_agents", "private_worker.restart.offline_seen", {
              workerId: r,
              sincePreviousListMs: e
            }));
          }
        }
        skippedForGate(t) {
          const e = t.filter(n => {
            const i = this._episodes.get(n);
            return i?.lastResult === "gate_off" ? !1 : (i !== void 0 && (i.lastResult = "gate_off"), !0);
          });
          e.length > 0 && this.structuredLogService.warn("cloud_agents", "private_worker.restart.skipped", {
            workerIds: e,
            reason: "gate_off"
          });
        }
        startAttempt(t, e) {
          const n = xi();
          for (const r of t) {
            const s = this._episodes.get(r);
            s !== void 0 && (s.attempts += 1);
          }
          this.structuredLogService.info("cloud_agents", "private_worker.restart.attempt", {
            attemptId: n,
            workerIds: t,
            hasProvider: e,
            unansweredAttempts: this._stalledAttemptTimers.size
          });
          const i = Date.now();
          return this._stalledAttemptTimers.set(n, $l(() => {
            this.structuredLogService.warn("cloud_agents", "private_worker.restart.stalled", {
              attemptId: n,
              workerIds: t,
              elapsedMs: Date.now() - i
            });
          }, HV_)), n;
        }
        settleAttempt(t, e, n) {
          this._stalledAttemptTimers.deleteAndDispose(t);
          const i = Date.now();
          for (const {
            workerId: r,
            result: s,
            nextAttemptInMs: o
          } of n) {
            const a = this._episodes.get(r),
              l = {
                attemptId: t,
                workerId: r,
                outcome: s,
                durationMs: e,
                nextAttemptInMs: o,
                attempt: a?.attempts,
                offlineMs: a === void 0 ? void 0 : i - a.seenAt,
                previousOutcome: a?.lastResult
              };
            a !== void 0 && (a.lastResult = s), s === "started" ? this.structuredLogService.info("cloud_agents", "private_worker.restart.outcome", l) : this.structuredLogService.warn("cloud_agents", "private_worker.restart.outcome", l);
          }
        }
        listFailed({
          code: t,
          retryAttempt: e,
          willRetry: n
        }) {
          this.structuredLogService.warn("cloud_agents", "private_worker.restart.grants_list_failed", {
            code: t,
            retryAttempt: e,
            willRetry: n
          });
        }
      };
    }
  });
function kGT(t, e) {
  return t.id === e.id && t.label === e.label && t.detail === e.detail && t.queryText === e.queryText && t.allowed === e.allowed && t.connected === e.connected && t.repoCard?.coversLabel === e.repoCard?.coversLabel && t.repoCard?.repos.length === e.repoCard?.repos.length && (t.repoCard?.repos ?? []).every((n, i) => n === e.repoCard?.repos[i]);
}
function GV_(t) {
  return t.state === "allowing" ? t.workerId : void 0;
}
function wGT(t, e) {
  return t.id === e.id && t.label === e.label && t.state === e.state && GV_(t) === GV_(e);
}
function CGT(t, e) {
  return t === e ? !0 : t.kind !== "ready" || e.kind !== "ready" ? t.kind === e.kind : t.environmentCandidates === e.environmentCandidates && t.environmentSearch?.query === e.environmentSearch?.query && t.environmentSearch?.status === e.environmentSearch?.status && dm(t.rows, e.rows, kGT) && dm(t.pendingFolders, e.pendingFolders, wGT);
}
function TGT(t, e, n) {
  if (t.kind !== "ready" || e.size === 0) return t;
  let i = !1;
  const r = new Set(),
    s = t.rows.map(o => {
      r.add(o.id);
      const a = e.get(o.id);
      return a === void 0 || a === o.allowed ? o : (i = !0, {
        ...o,
        allowed: a
      });
    });
  for (const [o, a] of e) {
    const l = r.has(o) ? void 0 : n.get(o);
    l !== void 0 && (i = !0, s.push({
      ...l,
      allowed: a
    }));
  }
  return i ? {
    ...t,
    rows: s.sort(f3c)
  } : t;
}
function EGT(t) {
  const e = [];
  for (const {
    key: n,
    task: i
  } of t) {
    const r = `folder:${n}`,
      s = Ta(i.folder);
    e.push(i.state === "starting" ? {
      id: r,
      label: s,
      state: "starting"
    } : {
      id: r,
      label: s,
      state: "allowing",
      workerId: `worker:${i.workerId}`
    });
  }
  return e;
}
function IGT(t, e) {
  const n = new Set(e.flatMap(i => i.state === "allowing" ? [i.workerId] : []));
  return t.filter(i => !n.has(i.id));
}
function xGT(t, e) {
  if (t.kind !== "ready") return t;
  const n = EGT(e);
  return n.length === 0 ? t : {
    ...t,
    rows: IGT(t.rows, n),
    pendingFolders: n
  };
}
function IHs(t) {
  return tr[Ts.from(t).code];
}
function qV_(t) {
  if (t.kind !== "ready") return [];
  const e = [];
  for (const n of t.rows) n.allowed && !n.connected && n.id.startsWith(S3c) && e.push(n.id.slice(S3c.length));
  return e;
}
function AGT(t, e) {
  return t === void 0 ? "no_outcome" : t[e] ?? "missing";
}