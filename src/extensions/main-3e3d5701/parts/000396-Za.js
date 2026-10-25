async function Za(e) {
        try {
          return await async function (e) {
            const t = (0, Jt.f$)(e.parts),
              r = (0, Jt.mD)(e.parts),
              n = function (e) {
                let t;
                try {
                  t = p.lstatSync(e);
                } catch (e) {
                  return cc(e) && "ENOENT" === e.code ? {
                    kind: "walk",
                    walk: {
                      files: [],
                      refusals: []
                    }
                  } : {
                    kind: "unreadable"
                  };
                }
                if (t.isSymbolicLink() || !t.isDirectory()) return {
                  kind: "residue"
                };
                try {
                  return {
                    kind: "walk",
                    walk: E(e)
                  };
                } catch (e) {
                  if (e instanceof f) return {
                    kind: "residue"
                  };
                  throw e;
                }
              }(t);
            if ("walk" !== n.kind) return {
              kind: "skipped",
              reason: n.kind
            };
            const s = n.walk;
            if (s.refusals.length > 0) return {
              kind: "skipped",
              reason: "residue"
            };
            const o = function (e) {
              const t = [];
              for (const r of e.files) {
                let e;
                try {
                  e = p.lstatSync(r.absPath, {
                    bigint: !0
                  });
                } catch {
                  return;
                }
                if (!e.isFile()) return;
                t.push({
                  relPath: r.relPath,
                  size: Number(e.size),
                  mtimeNs: e.mtimeNs,
                  ctimeNs: e.ctimeNs,
                  ino: e.ino
                });
              }
              return t.sort((e, t) => e.relPath < t.relPath ? -1 : e.relPath > t.relPath ? 1 : 0), t;
            }(s);
            if (void 0 === o) return {
              kind: "skipped",
              reason: "unreadable"
            };
            const i = Tn(r, {
              sqlite: e.sqlite
            });
            if ("absent" === i.kind) return await async function (e, t, r, n) {
              if (sc(e).length > 0) return {
                kind: "dirty",
                reason: "files_without_index",
                counts: ic(e, [], 0)
              };
              const s = await ec(r, n);
              if (void 0 !== s) return oc(s, e, [], 0);
              const o = await nc(t, e, [], n);
              if (void 0 === o) return {
                kind: "skipped",
                reason: "unreadable"
              };
              return {
                kind: "clean",
                empty: 0 === e.files.length,
                snapshot: o,
                hashedBytes: 0
              };
            }(s, o, t, e);
            if ("unsupported_schema" === i.kind) return function (e, t) {
              if (rc(e)) return {
                kind: "skipped",
                reason: "open_handle"
              };
              return t;
            }(r, {
              kind: "skipped",
              reason: "schema"
            });
            const a = i.index;
            let c,
              l = "";
            try {
              l = a.journalMode(), c = await async function (e) {
                const {
                    options: t,
                    walk: r,
                    index: n
                  } = e,
                  s = n.listFiles(),
                  o = n.listPendingDeletes(),
                  i = n.listPendingRmdirs();
                if (o.length > 0) return oc("pending_delete", r, s, 0);
                if (i.length > 0) return oc("pending_rmdir", r, s, 0);
                const a = await ec(e.filesDir, t);
                if (void 0 !== a) return oc(a, r, s, 0);
                const c = function (e) {
                  let t = 0;
                  for (const r of e) t += r.size;
                  return t;
                }(sc(r));
                if (c > t.hashBudgetBytes) return {
                  kind: "skipped",
                  reason: "budget",
                  bytesNeeded: c
                };
                const l = await async function (e) {
                  const t = new Map(e.rows.map(e => [e.relPath, e]));
                  let r = 0,
                    n = !1;
                  for (const s of sc(e.walk)) {
                    n && (await ac()), n = !0;
                    const o = t.get(s.relPath);
                    if (void 0 === o) return {
                      kind: "dirty",
                      reason: "unknown_file",
                      hashedBytes: r
                    };
                    if ("tombstoned" === o.state) return {
                      kind: "dirty",
                      reason: "tombstoned_present",
                      hashedBytes: r
                    };
                    if (tc(s, o, e)) continue;
                    let i;
                    try {
                      i = (await Ba({
                        absPath: s.absPath,
                        maxBytes: e.options.maxFileBytes ?? Ti,
                        expectedDev: s.dev,
                        expectedIno: s.ino
                      })).sha;
                    } catch {
                      return {
                        kind: "dirty",
                        reason: "unhashable",
                        hashedBytes: r
                      };
                    }
                    if (r += s.size, i !== o.lastSyncedSha) return {
                      kind: "dirty",
                      reason: "content_mismatch",
                      hashedBytes: r
                    };
                  }
                  return {
                    kind: "ok",
                    hashedBytes: r
                  };
                }({
                  options: t,
                  walk: r,
                  rows: s,
                  version: n.version
                });
                if ("dirty" === l.kind) return oc(l.reason, r, s, l.hashedBytes);
                const u = function (e, t, r) {
                  if (e.version < 3 || "1" !== e.getMeta(Qr)) return !1;
                  const n = new Set(t.files.map(e => e.relPath));
                  for (const e of r) if ("live" === e.state && !(0, Jt.TM)(e.relPath) && void 0 !== e.lastSeenEtag && 0 !== e.lastSeenEtag.length && !n.has(e.relPath)) return !0;
                  return !1;
                }(n, r, s);
                if (u) return oc("missing_armed_file", r, s, l.hashedBytes);
                const d = await nc(e.snapshot, r, s, t);
                if (void 0 === d) return {
                  kind: "skipped",
                  reason: "unreadable"
                };
                return {
                  kind: "clean",
                  empty: !1,
                  snapshot: d,
                  hashedBytes: l.hashedBytes
                };
              }({
                options: e,
                filesDir: t,
                walk: s,
                snapshot: o,
                index: a
              });
            } finally {
              a.close();
            }
            if ("wal" !== l || rc(r)) return {
              kind: "skipped",
              reason: "open_handle"
            };
            return c;
          }(e);
        } catch (e) {
          if (function (e) {
            if (cc(e)) return !0;
            if (e instanceof Error && ("SqliteError" === e.name || "AuditReadError" === e.name)) return !0;
            return !1;
          }(e)) return {
            kind: "skipped",
            reason: "unreadable"
          };
          throw e;
        }
      }
      async function ec(e, t) {
        if (function (e) {
          const t = (0, Pt.Zz)(e);
          let r;
          try {
            r = p.lstatSync(t);
          } catch (e) {
            if (cc(e) && "ENOENT" === e.code) return !1;
            throw e;
          }
          return !r.isFile() || r.size > 0;
        }(e)) return "pending_conflict";
        return void 0 === (await Zt({
          lockPath: mr(e),
          now: t.now
        })) ? void 0 : "exclusive_claim";
      }
      function tc(e, t, r) {
        if (r.version < 5) return !1;
        let n;
        try {
          n = p.lstatSync(e.absPath, {
            bigint: !0
          });
        } catch {
          return !1;
        }
        return "skip" === Hr({
          mode: r.options.statFastPathMode,
          platform: r.options.platform ?? process.platform,
          racyMarginMs: r.options.racyMarginMs ?? 2e3,
          live: {
            size: Number(n.size),
            mtimeNs: n.mtimeNs,
            ctimeNs: n.ctimeNs,
            inoNs: n.ino,
            devNs: n.dev,
            nlink: Number(n.nlink)
          },
          recorded: t.recordedStat,
          synced: !0,
          indexSize: t.size
        }).action;
      }
      function rc(e) {
        try {
          return p.lstatSync(`${e}-wal`).isFile();
        } catch (e) {
          if (cc(e) && "ENOENT" === e.code) return !1;
          throw e;
        }
      }
      async function nc(e, t, r, n) {
        const s = new Map(t.files.map(e => [e.relPath, e])),
          o = new Map(r.map(e => [e.relPath, e.lastSyncedSha])),
          i = [];
        for (const t of e) {
          const e = o.get(t.relPath);
          let r = (0, Jt.TM)(t.relPath) || void 0 === e || 0 === e.length ? void 0 : e;
          if (void 0 === r) {
            const e = s.get(t.relPath);
            if (void 0 === e) return;
            try {
              r = (await Ba({
                absPath: e.absPath,
                maxBytes: n.maxFileBytes ?? Ti,
                expectedDev: e.dev,
                expectedIno: e.ino
              })).sha;
            } catch {
              return;
            }
          }
          i.push({
            ...t,
            sha256: r
          });
        }
        return i;
      }
      function sc(e) {
        return e.files.filter(e => !(0, Jt.TM)(e.relPath));
      }
      function oc(e, t, r, n) {
        return {
          kind: "dirty",
          reason: e,
          counts: ic(t, r, n)
        };
      }
      function ic(e, t, r) {
        return {
          files: sc(e).length,
          rows: t.length,
          hashedBytes: r
        };
      }
      function ac() {
        return new Promise(e => {
          (0, Qo.setImmediate)(e);
        });
      }
      function cc(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      const lc = 6e5,
        uc = 384;
      function dc(e, t) {
        return h.join((0, Jt.ve)(e, t), "pins");
      }
      function pc(e, t) {
        return h.join((0, Jt.ve)(e, t), "background-pins");
      }
      function mc(e, t) {
        return h.join((0, Jt.ve)(e, t), "evicting.json");
      }
      function hc(e) {
        const {
            storesRoot: t,
            mountKey: r
          } = e,
          n = fc(h.join(t, Jt.Jl), r);
        if ("error" === n) return {
          kind: "unknown"
        };
        if (void 0 !== n) return {
          kind: "evicted",
          evictedAtMs: n
        };
        const s = fc(h.join(t, Jt.qA), r);
        return "error" === s ? {
          kind: "unknown"
        } : void 0 !== s ? {
          kind: "recovered"
        } : {
          kind: "none"
        };
      }
      function fc(e, t) {
        let r, n;
        try {
          r = p.readdirSync(e);
        } catch (e) {
          return "ENOENT" === tl(e) ? void 0 : "error";
        }
        for (const e of r) {
          const r = (0, Jt.vS)(e);
          r?.mountKey === t && (void 0 === n || r.evictedAtMs > n) && (n = r.evictedAtMs);
        }
        return n;
      }
      async function gc(e) {
        const t = Tc(e);
        let r;
        try {
          let e;
          for (r = await Ac(t);;) {
            const n = await Oc(t);
            if (void 0 !== n && (e = (e ?? 0) + n), r = await Bc(t, r), void 0 === vc(t)) break;
            Hc(r), r = await Ac(t);
          }
          return void 0 !== e && Dc(t, {
            kind: "waited",
            waitMs: e
          }), new Ec(!0, t.purpose, r);
        } catch (e) {
          return void 0 !== r && Hc(r), Dc(t, {
            kind: "acquire_failed"
          }), Ic(t.purpose, e);
        }
      }
      function yc(e) {
        const t = Tc(e);
        let r;
        try {
          return r = Mc(t), void 0 !== vc(t) ? (Hc(r), {
            kind: "evicting"
          }) : (r = function (e, t) {
            if (zc(t)) return t;
            return Mc(e);
          }(t, r), void 0 !== vc(t) ? (Hc(r), {
            kind: "evicting"
          }) : {
            kind: "ready",
            handle: new Ec(!0, t.purpose, r)
          });
        } catch (e) {
          return void 0 !== r && Hc(r), Dc(t, {
            kind: "acquire_failed"
          }), {
            kind: "ready",
            handle: Ic(t.purpose, e)
          };
        }
      }
      function wc(e) {
        const t = e.processExists ?? lr,
          r = e.identity ?? er(),
          n = dc(e.store, e.mountKey),
          s = pc(e.store, e.mountKey);
        return {
          pinsDirMtimeMs: jc(n),
          pins: [...qc(n, "foreground", t, r), ...qc(s, "background", t, r)]
        };
      }
      function vc(e) {
        const t = e.processExists ?? lr,
          r = e.now ?? Date.now,
          n = e.markTtlMs ?? lc,
          s = (0, Jt.ve)(e.store, e.mountKey),
          o = function (e) {
            const t = Kc(e.controlDir);
            if ("missing" === t) return e.fn();
            if ("directory" !== t) return "busy";
            const r = Xc(e);
            if ("busy" === r) return "busy";
            try {
              return e.fn();
            } finally {
              r();
            }
          }({
            controlDir: s,
            processExists: t,
            waitMs: 0,
            fn: () => {
              const s = Fc(mc(e.store, e.mountKey));
              if (void 0 !== s) return Lc(s, t, r(), n) ? s : void 0;
            }
          });
        if ("busy" === o) {
          const e = function (e) {
            return Yc(Vc(e)) ?? Yc(e);
          }(s);
          if (void 0 === e || r() - e >= n) return;
          return {
            version: 1,
            pid: process.pid,
            windowId: "",
            startedAtMs: e
          };
        }
        return o;
      }
      async function _c(e) {
        const t = mc(e.store, e.mountKey);
        (0, Jt.Ew)(h.dirname(t));
        const r = {
            version: 1,
            pid: e.pid ?? process.pid,
            windowId: e.windowId,
            startedAtMs: (e.now ?? Date.now)()
          },
          n = `${JSON.stringify(r)}\n`,
          s = await Qc({
            controlDir: h.dirname(t),
            processExists: e.processExists ?? lr,
            waitMs: 2e3
          });
        try {
          return await async function (e) {
            const t = e.target,
              r = e.body,
              n = e.processExists,
              s = e.now(),
              o = e.markTtlMs;
            try {
              return await $t(t, r, uc), {
                kind: "written"
              };
            } catch (e) {
              if ("EEXIST" !== tl(e)) throw e;
            }
            const i = Fc(t);
            if (void 0 !== i && Lc(i, n, s, o)) return {
              kind: "live",
              record: i
            };
            Hc(t);
            try {
              return await $t(t, r, uc), {
                kind: "written"
              };
            } catch (e) {
              if ("EEXIST" !== tl(e)) throw e;
            }
            const a = Fc(t);
            if (void 0 !== a && Lc(a, n, s, o)) return {
              kind: "live",
              record: a
            };
            throw new Error("evicting mark changed while it was being replaced");
          }({
            target: t,
            body: n,
            processExists: e.processExists ?? lr,
            now: e.now ?? Date.now,
            markTtlMs: e.markTtlMs ?? lc
          });
        } finally {
          s();
        }
      }
      async function bc(e) {
        const t = mc(e.store, e.mountKey),
          r = h.dirname(t);
        if ("directory" !== Kc(r)) return;
        const n = await Qc({
          controlDir: r,
          processExists: e.processExists ?? lr,
          waitMs: 2e3
        });
        try {
          if (void 0 === e.expected) return void Hc(t);
          !function (e, t) {
            const r = kc(e);
            if (void 0 === r || !Sc(r.record, t)) return;
            if (!function (e, t) {
              try {
                const r = p.lstatSync(e);
                return r.isFile() && r.dev === t.dev && r.ino === t.ino;
              } catch (e) {
                if ("ENOENT" === tl(e)) return !1;
                throw e;
              }
            }(e, r)) return;
            const n = kc(e);
            if (void 0 === n || !Sc(n.record, t) || n.dev !== r.dev || n.ino !== r.ino) return;
            p.unlinkSync(e);
          }(t, e.expected);
        } finally {
          n();
        }
      }
      function Sc(e, t) {
        return void 0 !== e && e.pid === t.pid && e.windowId === t.windowId && e.startedAtMs === t.startedAtMs;
      }
      function kc(e) {
        let t;
        try {
          const r = p.constants.O_RDONLY | (p.constants.O_NOFOLLOW ?? 0);
          t = p.openSync(e, r);
          const n = p.fstatSync(t);
          if (!n.isFile()) return;
          const s = Uc(p.readFileSync(t, "utf8"));
          if (void 0 === s) return;
          return {
            dev: n.dev,
            ino: n.ino,
            record: s
          };
        } catch (e) {
          if ("ENOENT" === tl(e) || "ELOOP" === tl(e)) return;
          throw e;
        } finally {
          void 0 !== t && p.closeSync(t);
        }
      }
      function xc(e) {
        const t = e.now ?? Date.now(),
          r = (0, Jt.WX)(e.store, e.mountKey),
          n = [jc(dc(e.store, e.mountKey)), Gc((0, Jt.mD)(r)), jc((0, Jt.Du)(r))];
        for (const e of n) if (void 0 !== e) return t - e;
      }
      class Ec {
        constructor(e, t, r, n) {
          this.acquired = e, this.purpose = t, this.path = r, this.error = n, this.released = !1;
        }
        release() {
          return this.released || void 0 === this.path ? (this.released = !0, Promise.resolve()) : (this.released = !0, Hc(this.path), Promise.resolve());
        }
      }
      function Ic(e, t) {
        return new Ec(!1, e, void 0, t);
      }
      function Tc(e) {
        return {
          store: e.store,
          mountKey: e.mountKey,
          windowId: e.windowId,
          purpose: e.purpose,
          processExists: e.processExists ?? lr,
          now: e.now ?? Date.now,
          markTtlMs: e.markTtlMs ?? lc,
          metrics: e.metrics,
          sleep: e.sleep ?? nl,
          pid: e.pid ?? process.pid,
          hostname: e.hostname ?? Nt.hostname(),
          identity: e.identity ?? er()
        };
      }
      function Cc(e) {
        return "background" === e.purpose ? pc(e.store, e.mountKey) : dc(e.store, e.mountKey);
      }
      function Pc(e) {
        const t = {
          version: 1,
          pid: e.pid,
          windowId: e.windowId,
          purpose: e.purpose,
          createdAtMs: e.now(),
          hostname: e.hostname,
          ...(void 0 !== e.identity.uid ? {
            uid: e.identity.uid
          } : {}),
          ...(void 0 !== e.identity.sid ? {
            sid: e.identity.sid
          } : {})
        };
        return `${JSON.stringify(t)}\n`;
      }
      async function Ac(e) {
        try {
          return await Rc(e);
        } catch (t) {
          if ("ENOENT" !== tl(t)) throw t;
          return await Rc(e);
        }
      }
      async function Rc(e) {
        const t = Cc(e);
        (0, Jt.Ew)(t);
        const r = h.join(t, `${e.pid}-${(0, Ps.randomUUID)()}.json`);
        try {
          await $t(r, Pc(e), uc);
        } catch (e) {
          throw Hc(r), e;
        }
        return r;
      }
      function Mc(e) {
        try {
          return Jc(e);
        } catch (t) {
          if ("ENOENT" !== tl(t)) throw t;
          return Jc(e);
        }
      }
      function Jc(e) {
        const t = Cc(e);
        (0, Jt.Ew)(t);
        const r = h.join(t, `${e.pid}-${(0, Ps.randomUUID)()}.json`);
        return function (e, t) {
          const r = Ht();
          let n;
          try {
            n = p.openSync(e, r, uc), (0, Jt.rs)(e), p.writeFileSync(n, t, {
              encoding: "utf8"
            });
          } catch (t) {
            if (void 0 !== n) {
              try {
                p.closeSync(n);
              } catch {}
              n = void 0;
            }
            throw Hc(e), t;
          } finally {
            void 0 !== n && p.closeSync(n);
          }
        }(r, Pc(e)), r;
      }
      async function Oc(e) {
        if (void 0 === vc(e)) return;
        const t = e.now();
        for (;;) if (await e.sleep(100), void 0 === vc(e)) return Math.max(0, e.now() - t);
      }
      async function Bc(e, t) {
        return zc(t) ? t : await Ac(e);
      }
      function Dc(e, t) {
        try {
          e.metrics?.recordStorePin?.(t);
        } catch {}
      }
      function qc(e, t, r, n) {
        let s;
        try {
          s = p.readdirSync(e);
        } catch (e) {
          if ("ENOENT" === tl(e)) return [];
          throw e;
        }
        const o = [];
        for (const i of s) {
          const s = h.join(e, i);
          let a;
          try {
            a = p.lstatSync(s);
          } catch {
            continue;
          }
          if (!a.isFile()) continue;
          const c = Nc(s),
            l = void 0 === c || c.purpose === t && r(c.pid) && $c(c, n);
          o.push({
            path: s,
            purpose: t,
            record: c,
            live: l
          });
        }
        return o;
      }
      function Nc(e) {
        const t = Wc(e);
        if (void 0 !== t) return function (e) {
          let t;
          try {
            t = JSON.parse(e);
          } catch {
            return;
          }
          if (!rl(t) || 1 !== t.version) return;
          const {
            pid: r,
            windowId: n,
            purpose: s,
            createdAtMs: o,
            hostname: i,
            uid: a,
            sid: c
          } = t;
          if ("number" != typeof r || !Number.isFinite(r) || "string" != typeof n || "foreground" !== s && "background" !== s || "number" != typeof o || !Number.isFinite(o) || "string" != typeof i || void 0 !== a && "number" != typeof a || void 0 !== c && "string" != typeof c) return;
          return {
            version: 1,
            pid: r,
            windowId: n,
            purpose: s,
            createdAtMs: o,
            hostname: i,
            ...("number" == typeof a ? {
              uid: a
            } : {}),
            ...("string" == typeof c ? {
              sid: c
            } : {})
          };
        }(t);
      }
      function Fc(e) {
        const t = Wc(e);
        if (void 0 !== t) return Uc(t);
      }
      function Uc(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        if (!rl(t) || 1 !== t.version) return;
        const {
          pid: r,
          windowId: n,
          startedAtMs: s
        } = t;
        return "number" == typeof r && Number.isFinite(r) && "string" == typeof n && "number" == typeof s && Number.isFinite(s) ? {
          version: 1,
          pid: r,
          windowId: n,
          startedAtMs: s
        } : void 0;
      }
      function Lc(e, t, r, n) {
        return !!t(e.pid) && r - e.startedAtMs < n;
      }
      function $c(e, t) {
        return e.uid === t.uid && e.sid === t.sid;
      }
      function jc(e) {
        try {
          const t = p.lstatSync(e);
          return t.isDirectory() ? t.mtimeMs : void 0;
        } catch (e) {
          if ("ENOENT" === tl(e)) return;
          throw e;
        }
      }
      function Gc(e) {
        try {
          const t = p.lstatSync(e);
          return t.isFile() ? t.mtimeMs : void 0;
        } catch (e) {
          if ("ENOENT" === tl(e)) return;
          throw e;
        }
      }
      function zc(e) {
        try {
          return p.lstatSync(e).isFile();
        } catch {
          return !1;
        }
      }
      function Wc(e) {
        let t;
        try {
          if (!p.lstatSync(e).isFile()) return;
          const r = p.constants.O_RDONLY | (p.constants.O_NOFOLLOW ?? 0);
          return t = p.openSync(e, r), p.readFileSync(t, "utf8");
        } catch {
          return;
        } finally {
          void 0 !== t && p.closeSync(t);
        }
      }
      function Hc(e) {
        try {
          p.unlinkSync(e);
        } catch {}
      }
      function Kc(e) {
        try {
          return p.lstatSync(e).isDirectory() ? "directory" : "other";
        } catch (e) {
          if ("ENOENT" === tl(e)) return "missing";
          throw e;
        }
      }
      function Vc(e) {
        return h.join(e, ".evicting.lock");
      }
      function Yc(e) {
        try {
          return p.lstatSync(e).mtimeMs;
        } catch (e) {
          if ("ENOENT" === tl(e)) return;
          throw e;
        }
      }
      async function Qc(e) {
        const t = Date.now() + e.waitMs;
        for (;;) {
          const r = Xc(e);
          if ("busy" !== r) return r;
          if (Date.now() >= t) throw new Error("Timed out waiting to update the eviction mark");
          await nl(5);
        }
      }
      function Xc(e) {
        const t = Vc(e.controlDir);
        let r,
          n = !1;
        try {
          p.mkdirSync(t, {
            mode: 448
          }), n = !0;
        } catch (r) {
          if ("EEXIST" !== tl(r)) throw r;
          if (!function (e, t) {
            let r;
            try {
              r = p.lstatSync(e);
            } catch (e) {
              if ("ENOENT" === tl(e)) return !1;
              throw e;
            }
            if (!r.isDirectory() || !Zc(e, r, t)) return !1;
            const n = `${e}.${(0, Ps.randomUUID)()}.dead`;
            try {
              p.renameSync(e, n);
            } catch (e) {
              if ("ENOENT" === tl(e)) return !1;
              throw e;
            }
            let s;
            try {
              s = p.lstatSync(n);
            } catch {
              return !1;
            }
            if (!s.isDirectory() || !Zc(n, s, t)) return function (e, t) {
              try {
                p.renameSync(e, t);
              } catch (e) {
                if ("ENOENT" === tl(e)) return;
                try {
                  if (p.lstatSync(t).isDirectory()) return;
                } catch {}
                throw e;
              }
            }(n, e), !1;
            p.rmSync(n, {
              recursive: !0,
              force: !0
            });
            try {
              return p.mkdirSync(e, {
                mode: 448
              }), !0;
            } catch {
              return !1;
            }
          }(t, e.processExists)) return "busy";
          n = !0;
        }
        try {
          r = p.lstatSync(t);
        } catch {
          return "busy";
        }
        if (!r.isDirectory()) return "busy";
        const s = h.join(t, "owner");
        try {
          p.writeFileSync(s, `${process.pid}\n`, {
            mode: 384,
            flag: "wx"
          });
        } catch (e) {
          if (n) {
            Hc(s);
            try {
              p.rmdirSync(t);
            } catch {}
          }
          if ("EEXIST" === tl(e)) return "busy";
          throw e;
        }
        let o = !1;
        return () => {
          o || (o = !0, function (e) {
            const t = Vc(e),
              r = h.join(t, "owner");
            if (el(r) !== process.pid) return;
            Hc(r);
            try {
              p.lstatSync(t).isDirectory() && p.rmdirSync(t);
            } catch {}
          }(e.controlDir));
        };
      }
      function Zc(e, t, r) {
        const n = el(h.join(e, "owner"));
        return void 0 === n ? Date.now() - t.mtimeMs >= 1e3 : !r(n);
      }
      function el(e) {
        let t;
        try {
          t = p.readFileSync(e, "utf8");
        } catch {
          return;
        }
        const r = Number(t.trim());
        if (Number.isInteger(r) && !(r <= 0)) return r;
      }
      function tl(e) {
        if ("object" == typeof e && null !== e && "code" in e) {
          const t = e.code;
          return "string" == typeof t ? t : void 0;
        }
      }
      function rl(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function nl(e) {
        return new Promise(t => {
          setTimeout(t, e);
        });
      }
      const sl = ".sweep-trash-",
        ol = ".store-eviction-last-run",
        il = ".evicted.json",
        al = ".unverified",
        cl = ".unverified",
        ll = new Map(),
        ul = new Map();
      function dl(e) {
        const t = e.now ?? Date.now(),
          r = h.resolve(e.storesRoot),
          n = function (e) {
            const t = ul.get(e),
              r = hl(e);
            if (void 0 === t) return r;
            if (void 0 === r) return t;
            return Math.max(t, r);
          }(r);
        if (void 0 !== n && t - n < e.minIntervalMs) return !1;
        ul.set(r, t);
        try {
          !function (e, t) {
            p.mkdirSync(e, {
              recursive: !0
            });
            const r = ml(e),
              n = h.join(e, `${ol}.${process.pid}.${(0, Ps.randomUUID)()}.tmp`);
            p.writeFileSync(n, `${t}\n`, {
              encoding: "utf8",
              mode: 384
            });
            try {
              p.renameSync(n, r);
            } catch (e) {
              throw p.rmSync(n, {
                force: !0
              }), e;
            }
          }(r, t);
        } catch {}
        return !0;
      }
      function pl(e) {
        const t = h.resolve(e),
          r = ul.get(t);
        if (ul.delete(t), void 0 === r) return;
        const n = ml(t);
        let s;
        try {
          s = p.lstatSync(n);
        } catch {
          return;
        }
        if (s.isFile() && !s.isSymbolicLink() && hl(t) === r) try {
          const e = p.lstatSync(n);
          if (e.ino !== s.ino || e.mtimeMs !== s.mtimeMs || e.size !== s.size) return;
          p.unlinkSync(n);
        } catch {
          return;
        }
      }
      function ml(e) {
        return h.join(e, ol);
      }
      function hl(e) {
        try {
          const t = ml(e),
            r = p.lstatSync(t);
          if (!r.isFile() || r.isSymbolicLink()) return;
          const n = p.readFileSync(t, "utf8").trim();
          if (!/^[0-9]+$/.test(n)) return;
          const s = Number(n);
          return Number.isSafeInteger(s) ? s : void 0;
        } catch {
          return;
        }
      }
      async function fl(e) {
        if (!Number.isFinite(e.maxIdleMs) || e.maxIdleMs <= 0) return {
          outcomes: []
        };
        const t = h.join(e.store.base, e.store.tmpDirName),
          r = e.now ?? Date.now,
          n = [],
          s = t => {
            n.push(t);
            try {
              e.onOutcome?.(t), e.log?.(`${t.mountKey} ${t.outcome}${void 0 === t.reason ? "" : ` ${t.reason}`} hashed=${t.hashedBytes}`);
            } catch {}
          };
        "dry_run" !== e.mode && (await async function (e) {
          const {
              storesRoot: t,
              deadlines: r,
              now: n,
              emit: s
            } = e,
            o = e.rm ?? kl,
            i = h.join(t, Jt.Jl);
          let a;
          try {
            a = await p.promises.readdir(i, {
              withFileTypes: !0
            });
          } catch (e) {
            if (Cl(e) && "ENOENT" === e.code) return;
            return void s({
              mountKey: "unknown",
              outcome: "reclaim_failed",
              reason: `list_failed:${Tl(e) ?? "failed"}`,
              hashedBytes: 0,
              durationMs: 0
            });
          }
          for (const e of a) {
            if (e.isSymbolicLink()) continue;
            if (!e.isDirectory()) {
              e.isFile() && (await _l({
                evictedDir: i,
                name: e.name,
                quarantineMs: r.quarantineMs,
                now: n,
                remove: o,
                emit: s
              }));
              continue;
            }
            if (e.name.endsWith(al)) continue;
            const t = (0, Jt.vS)(e.name),
              a = t?.mountKey ?? "unknown";
            let c;
            try {
              const l = h.join(i, e.name);
              if (bl(l)) continue;
              const u = Sl(l),
                d = void 0 === u ? Math.max(r.quarantineMs, r.markTtlMs) : r.quarantineMs,
                p = u ?? t?.evictedAtMs;
              if (void 0 === p || n() - p < d) continue;
              c = n(), await o(l, {
                recursive: !0,
                force: !0,
                maxRetries: 3,
                retryDelay: 100
              }), s({
                mountKey: a,
                outcome: "reclaimed",
                hashedBytes: 0,
                durationMs: Math.max(0, n() - c)
              });
            } catch (e) {
              s({
                mountKey: a,
                outcome: "reclaim_failed",
                reason: Tl(e) ?? "failed",
                hashedBytes: 0,
                durationMs: void 0 === c ? 0 : Math.max(0, n() - c)
              });
            }
          }
        }({
          storesRoot: t,
          deadlines: {
            quarantineMs: e.quarantineMs,
            markTtlMs: e.markTtlMs
          },
          now: r,
          rm: e.rm,
          emit: s
        }), await async function (e) {
          let t;
          try {
            t = await p.promises.readdir(e, {
              withFileTypes: !0
            });
          } catch (e) {
            if (Cl(e) && "ENOENT" === e.code) return;
            throw e;
          }
          for (const r of t) {
            if (!r.isDirectory() || r.isSymbolicLink() || !r.name.startsWith(sl)) continue;
            const t = h.join(e, r.name);
            try {
              (0, Jt.rs)(t), await kl(t, {
                recursive: !0,
                force: !0,
                maxRetries: 3,
                retryDelay: 100
              });
            } catch {}
          }
        }(t));
        const o = function (e, t) {
          if (void 0 === t) return [...e];
          const r = e.findIndex(e => e > t);
          if (r <= 0) return [...e];
          return [...e.slice(r), ...e.slice(0, r)];
        }(function (e, t, r) {
          let n;
          try {
            n = p.readdirSync(t, {
              withFileTypes: !0
            });
          } catch (e) {
            if (Cl(e) && "ENOENT" === e.code) return [];
            throw e;
          }
          const s = [];
          for (const o of n) {
            if (!o.isDirectory() || o.isSymbolicLink()) continue;
            if (o.name.startsWith(sl)) continue;
            try {
              (0, Jt.qh)(o.name);
            } catch {
              continue;
            }
            if (e.isMountLive(o.name)) continue;
            const n = Il(h.join(t, o.name, ".sync"));
            if (void 0 === n || !n.isDirectory() || n.isSymbolicLink()) continue;
            const i = xc({
              store: e.store,
              mountKey: o.name,
              now: r()
            });
            void 0 === i || i < e.maxIdleMs || s.push(o.name);
          }
          return s.sort(), s;
        }(e, t, r), ll.get(t));
        let i = 0,
          a = 0;
        for (const r of o) {
          if (a >= e.maxRootsPerRun) break;
          a += 1, ll.set(t, r);
          const n = await gl({
            options: e,
            storesRoot: t,
            mountKey: r,
            hashBudgetBytes: e.maxHashBytesPerRun - i
          });
          void 0 !== n && (i += n.hashedBytes, s(n));
        }
        return {
          outcomes: n
        };
      }