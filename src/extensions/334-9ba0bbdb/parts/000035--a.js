async function $a(e) {
      try {
        return await async function (e) {
          const t = (0, bt.f$)(e.parts),
            i = (0, bt.mD)(e.parts),
            s = function (e) {
              let t;
              try {
                t = u.lstatSync(e);
              } catch (e) {
                return Va(e) && "ENOENT" === e.code ? {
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
                  walk: k(e)
                };
              } catch (e) {
                if (e instanceof p) return {
                  kind: "residue"
                };
                throw e;
              }
            }(t);
          if ("walk" !== s.kind) return {
            kind: "skipped",
            reason: s.kind
          };
          const n = s.walk;
          if (n.refusals.length > 0) return {
            kind: "skipped",
            reason: "residue"
          };
          const r = function (e) {
            const t = [];
            for (const i of e.files) {
              let e;
              try {
                e = u.lstatSync(i.absPath, {
                  bigint: !0
                });
              } catch {
                return;
              }
              if (!e.isFile()) return;
              t.push({
                relPath: i.relPath,
                size: Number(e.size),
                mtimeNs: e.mtimeNs,
                ctimeNs: e.ctimeNs,
                ino: e.ino
              });
            }
            return t.sort((e, t) => e.relPath < t.relPath ? -1 : e.relPath > t.relPath ? 1 : 0), t;
          }(n);
          if (void 0 === r) return {
            kind: "skipped",
            reason: "unreadable"
          };
          const o = gs(i, {
            sqlite: e.sqlite
          });
          if ("absent" === o.kind) return await async function (e, t, i, s) {
            if (Ka(e).length > 0) return {
              kind: "dirty",
              reason: "files_without_index",
              counts: Ha(e, [], 0)
            };
            const n = await Ua(i, s);
            if (void 0 !== n) return ja(n, e, [], 0);
            const r = await qa(t, e, [], s);
            if (void 0 === r) return {
              kind: "skipped",
              reason: "unreadable"
            };
            return {
              kind: "clean",
              empty: 0 === e.files.length,
              snapshot: r,
              hashedBytes: 0
            };
          }(n, r, t, e);
          if ("unsupported_schema" === o.kind) return function (e, t) {
            if (za(e)) return {
              kind: "skipped",
              reason: "open_handle"
            };
            return t;
          }(i, {
            kind: "skipped",
            reason: "schema"
          });
          const a = o.index;
          let d,
            l = "";
          try {
            l = a.journalMode(), d = await async function (e) {
              const {
                  options: t,
                  walk: i,
                  index: s
                } = e,
                n = s.listFiles(),
                r = s.listPendingDeletes(),
                o = s.listPendingRmdirs();
              if (r.length > 0) return ja("pending_delete", i, n, 0);
              if (o.length > 0) return ja("pending_rmdir", i, n, 0);
              const a = await Ua(e.filesDir, t);
              if (void 0 !== a) return ja(a, i, n, 0);
              const d = function (e) {
                let t = 0;
                for (const i of e) t += i.size;
                return t;
              }(Ka(i));
              if (d > t.hashBudgetBytes) return {
                kind: "skipped",
                reason: "budget",
                bytesNeeded: d
              };
              const l = await async function (e) {
                const t = new Map(e.rows.map(e => [e.relPath, e]));
                let i = 0,
                  s = !1;
                for (const n of Ka(e.walk)) {
                  s && (await Ga()), s = !0;
                  const r = t.get(n.relPath);
                  if (void 0 === r) return {
                    kind: "dirty",
                    reason: "unknown_file",
                    hashedBytes: i
                  };
                  if ("tombstoned" === r.state) return {
                    kind: "dirty",
                    reason: "tombstoned_present",
                    hashedBytes: i
                  };
                  if (Wa(n, r, e)) continue;
                  let o;
                  try {
                    o = (await wa({
                      absPath: n.absPath,
                      maxBytes: e.options.maxFileBytes ?? mo,
                      expectedDev: n.dev,
                      expectedIno: n.ino
                    })).sha;
                  } catch {
                    return {
                      kind: "dirty",
                      reason: "unhashable",
                      hashedBytes: i
                    };
                  }
                  if (i += n.size, o !== r.lastSyncedSha) return {
                    kind: "dirty",
                    reason: "content_mismatch",
                    hashedBytes: i
                  };
                }
                return {
                  kind: "ok",
                  hashedBytes: i
                };
              }({
                options: t,
                walk: i,
                rows: n,
                version: s.version
              });
              if ("dirty" === l.kind) return ja(l.reason, i, n, l.hashedBytes);
              const c = function (e, t, i) {
                if (e.version < 3 || "1" !== e.getMeta(Wi)) return !1;
                const s = new Set(t.files.map(e => e.relPath));
                for (const e of i) if ("live" === e.state && !(0, bt.TM)(e.relPath) && void 0 !== e.lastSeenEtag && 0 !== e.lastSeenEtag.length && !s.has(e.relPath)) return !0;
                return !1;
              }(s, i, n);
              if (c) return ja("missing_armed_file", i, n, l.hashedBytes);
              const h = await qa(e.snapshot, i, n, t);
              if (void 0 === h) return {
                kind: "skipped",
                reason: "unreadable"
              };
              return {
                kind: "clean",
                empty: !1,
                snapshot: h,
                hashedBytes: l.hashedBytes
              };
            }({
              options: e,
              filesDir: t,
              walk: n,
              snapshot: r,
              index: a
            });
          } finally {
            a.close();
          }
          if ("wal" !== l || za(i)) return {
            kind: "skipped",
            reason: "open_handle"
          };
          return d;
        }(e);
      } catch (e) {
        if (function (e) {
          if (Va(e)) return !0;
          if (e instanceof Error && ("SqliteError" === e.name || "AuditReadError" === e.name)) return !0;
          return !1;
        }(e)) return {
          kind: "skipped",
          reason: "unreadable"
        };
        throw e;
      }
    }
    async function Ua(e, t) {
      if (function (e) {
        const t = (0, Mt.Zz)(e);
        let i;
        try {
          i = u.lstatSync(t);
        } catch (e) {
          if (Va(e) && "ENOENT" === e.code) return !1;
          throw e;
        }
        return !i.isFile() || i.size > 0;
      }(e)) return "pending_conflict";
      return void 0 === (await qt({
        lockPath: si(e),
        now: t.now
      })) ? void 0 : "exclusive_claim";
    }
    function Wa(e, t, i) {
      if (i.version < 5) return !1;
      let s;
      try {
        s = u.lstatSync(e.absPath, {
          bigint: !0
        });
      } catch {
        return !1;
      }
      return "skip" === Oi({
        mode: i.options.statFastPathMode,
        platform: i.options.platform ?? process.platform,
        racyMarginMs: i.options.racyMarginMs ?? 2e3,
        live: {
          size: Number(s.size),
          mtimeNs: s.mtimeNs,
          ctimeNs: s.ctimeNs,
          inoNs: s.ino,
          devNs: s.dev,
          nlink: Number(s.nlink)
        },
        recorded: t.recordedStat,
        synced: !0,
        indexSize: t.size
      }).action;
    }
    function za(e) {
      try {
        return u.lstatSync(`${e}-wal`).isFile();
      } catch (e) {
        if (Va(e) && "ENOENT" === e.code) return !1;
        throw e;
      }
    }
    async function qa(e, t, i, s) {
      const n = new Map(t.files.map(e => [e.relPath, e])),
        r = new Map(i.map(e => [e.relPath, e.lastSyncedSha])),
        o = [];
      for (const t of e) {
        const e = r.get(t.relPath);
        let i = (0, bt.TM)(t.relPath) || void 0 === e || 0 === e.length ? void 0 : e;
        if (void 0 === i) {
          const e = n.get(t.relPath);
          if (void 0 === e) return;
          try {
            i = (await wa({
              absPath: e.absPath,
              maxBytes: s.maxFileBytes ?? mo,
              expectedDev: e.dev,
              expectedIno: e.ino
            })).sha;
          } catch {
            return;
          }
        }
        o.push({
          ...t,
          sha256: i
        });
      }
      return o;
    }
    function Ka(e) {
      return e.files.filter(e => !(0, bt.TM)(e.relPath));
    }
    function ja(e, t, i, s) {
      return {
        kind: "dirty",
        reason: e,
        counts: Ha(t, i, s)
      };
    }
    function Ha(e, t, i) {
      return {
        files: Ka(e).length,
        rows: t.length,
        hashedBytes: i
      };
    }
    function Ga() {
      return new Promise(e => {
        (0, Lr.setImmediate)(e);
      });
    }
    function Va(e) {
      return e instanceof Error && "string" == typeof e.code;
    }
    const Ja = 6e5,
      Qa = 384;
    function Xa(e, t) {
      return f.join((0, bt.ve)(e, t), "pins");
    }
    function Ya(e, t) {
      return f.join((0, bt.ve)(e, t), "background-pins");
    }
    function Za(e, t) {
      return f.join((0, bt.ve)(e, t), "evicting.json");
    }
    function ed(e) {
      const {
          storesRoot: t,
          mountKey: i
        } = e,
        s = td(f.join(t, bt.Jl), i);
      if ("error" === s) return {
        kind: "unknown"
      };
      if (void 0 !== s) return {
        kind: "evicted",
        evictedAtMs: s
      };
      const n = td(f.join(t, bt.qA), i);
      return "error" === n ? {
        kind: "unknown"
      } : void 0 !== n ? {
        kind: "recovered"
      } : {
        kind: "none"
      };
    }
    function td(e, t) {
      let i, s;
      try {
        i = u.readdirSync(e);
      } catch (e) {
        return "ENOENT" === Wd(e) ? void 0 : "error";
      }
      for (const e of i) {
        const i = (0, bt.vS)(e);
        i?.mountKey === t && (void 0 === s || i.evictedAtMs > s) && (s = i.evictedAtMs);
      }
      return s;
    }
    async function id(e) {
      const t = md(e);
      let i;
      try {
        let e;
        for (i = await gd(t);;) {
          const s = await Sd(t);
          if (void 0 !== s && (e = (e ?? 0) + s), i = await wd(t, i), void 0 === rd(t)) break;
          Dd(i), i = await gd(t);
        }
        return void 0 !== e && Pd(t, {
          kind: "waited",
          waitMs: e
        }), new hd(!0, t.purpose, i);
      } catch (e) {
        return void 0 !== i && Dd(i), Pd(t, {
          kind: "acquire_failed"
        }), ud(t.purpose, e);
      }
    }
    function sd(e) {
      const t = md(e);
      let i;
      try {
        return i = vd(t), void 0 !== rd(t) ? (Dd(i), {
          kind: "evicting"
        }) : (i = function (e, t) {
          if (Ad(t)) return t;
          return vd(e);
        }(t, i), void 0 !== rd(t) ? (Dd(i), {
          kind: "evicting"
        }) : {
          kind: "ready",
          handle: new hd(!0, t.purpose, i)
        });
      } catch (e) {
        return void 0 !== i && Dd(i), Pd(t, {
          kind: "acquire_failed"
        }), {
          kind: "ready",
          handle: ud(t.purpose, e)
        };
      }
    }
    function nd(e) {
      const t = e.processExists ?? Zt,
        i = e.identity ?? Kt(),
        s = Xa(e.store, e.mountKey),
        n = Ya(e.store, e.mountKey);
      return {
        pinsDirMtimeMs: Cd(s),
        pins: [...bd(s, "foreground", t, i), ...bd(n, "background", t, i)]
      };
    }
    function rd(e) {
      const t = e.processExists ?? Zt,
        i = e.now ?? Date.now,
        s = e.markTtlMs ?? Ja,
        n = (0, bt.ve)(e.store, e.mountKey),
        r = function (e) {
          const t = Fd(e.controlDir);
          if ("missing" === t) return e.fn();
          if ("directory" !== t) return "busy";
          const i = Bd(e);
          if ("busy" === i) return "busy";
          try {
            return e.fn();
          } finally {
            i();
          }
        }({
          controlDir: n,
          processExists: t,
          waitMs: 0,
          fn: () => {
            const n = kd(Za(e.store, e.mountKey));
            if (void 0 !== n) return _d(n, t, i(), s) ? n : void 0;
          }
        });
      if ("busy" === r) {
        const e = function (e) {
          return Ld(Nd(e)) ?? Ld(e);
        }(n);
        if (void 0 === e || i() - e >= s) return;
        return {
          version: 1,
          pid: process.pid,
          windowId: "",
          startedAtMs: e
        };
      }
      return r;
    }
    async function od(e) {
      const t = Za(e.store, e.mountKey);
      (0, bt.Ew)(f.dirname(t));
      const i = {
          version: 1,
          pid: e.pid ?? process.pid,
          windowId: e.windowId,
          startedAtMs: (e.now ?? Date.now)()
        },
        s = `${JSON.stringify(i)}\n`,
        n = await Od({
          controlDir: f.dirname(t),
          processExists: e.processExists ?? Zt,
          waitMs: 2e3
        });
      try {
        return await async function (e) {
          const t = e.target,
            i = e.body,
            s = e.processExists,
            n = e.now(),
            r = e.markTtlMs;
          try {
            return await Tt(t, i, Qa), {
              kind: "written"
            };
          } catch (e) {
            if ("EEXIST" !== Wd(e)) throw e;
          }
          const o = kd(t);
          if (void 0 !== o && _d(o, s, n, r)) return {
            kind: "live",
            record: o
          };
          Dd(t);
          try {
            return await Tt(t, i, Qa), {
              kind: "written"
            };
          } catch (e) {
            if ("EEXIST" !== Wd(e)) throw e;
          }
          const a = kd(t);
          if (void 0 !== a && _d(a, s, n, r)) return {
            kind: "live",
            record: a
          };
          throw new Error("evicting mark changed while it was being replaced");
        }({
          target: t,
          body: s,
          processExists: e.processExists ?? Zt,
          now: e.now ?? Date.now,
          markTtlMs: e.markTtlMs ?? Ja
        });
      } finally {
        n();
      }
    }
    async function ad(e) {
      const t = Za(e.store, e.mountKey),
        i = f.dirname(t);
      if ("directory" !== Fd(i)) return;
      const s = await Od({
        controlDir: i,
        processExists: e.processExists ?? Zt,
        waitMs: 2e3
      });
      try {
        if (void 0 === e.expected) return void Dd(t);
        !function (e, t) {
          const i = ld(e);
          if (void 0 === i || !dd(i.record, t)) return;
          if (!function (e, t) {
            try {
              const i = u.lstatSync(e);
              return i.isFile() && i.dev === t.dev && i.ino === t.ino;
            } catch (e) {
              if ("ENOENT" === Wd(e)) return !1;
              throw e;
            }
          }(e, i)) return;
          const s = ld(e);
          if (void 0 === s || !dd(s.record, t) || s.dev !== i.dev || s.ino !== i.ino) return;
          u.unlinkSync(e);
        }(t, e.expected);
      } finally {
        s();
      }
    }
    function dd(e, t) {
      return void 0 !== e && e.pid === t.pid && e.windowId === t.windowId && e.startedAtMs === t.startedAtMs;
    }
    function ld(e) {
      let t;
      try {
        const i = u.constants.O_RDONLY | (u.constants.O_NOFOLLOW ?? 0);
        t = u.openSync(e, i);
        const s = u.fstatSync(t);
        if (!s.isFile()) return;
        const n = Id(u.readFileSync(t, "utf8"));
        if (void 0 === n) return;
        return {
          dev: s.dev,
          ino: s.ino,
          record: n
        };
      } catch (e) {
        if ("ENOENT" === Wd(e) || "ELOOP" === Wd(e)) return;
        throw e;
      } finally {
        void 0 !== t && u.closeSync(t);
      }
    }
    function cd(e) {
      const t = e.now ?? Date.now(),
        i = (0, bt.WX)(e.store, e.mountKey),
        s = [Cd(Xa(e.store, e.mountKey)), xd((0, bt.mD)(i)), Cd((0, bt.Du)(i))];
      for (const e of s) if (void 0 !== e) return t - e;
    }
    class hd {
      constructor(e, t, i, s) {
        this.acquired = e, this.purpose = t, this.path = i, this.error = s, this.released = !1;
      }
      release() {
        return this.released || void 0 === this.path ? (this.released = !0, Promise.resolve()) : (this.released = !0, Dd(this.path), Promise.resolve());
      }
    }
    function ud(e, t) {
      return new hd(!1, e, void 0, t);
    }
    function md(e) {
      return {
        store: e.store,
        mountKey: e.mountKey,
        windowId: e.windowId,
        purpose: e.purpose,
        processExists: e.processExists ?? Zt,
        now: e.now ?? Date.now,
        markTtlMs: e.markTtlMs ?? Ja,
        metrics: e.metrics,
        sleep: e.sleep ?? qd,
        pid: e.pid ?? process.pid,
        hostname: e.hostname ?? Et.hostname(),
        identity: e.identity ?? Kt()
      };
    }
    function fd(e) {
      return "background" === e.purpose ? Ya(e.store, e.mountKey) : Xa(e.store, e.mountKey);
    }
    function pd(e) {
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
    async function gd(e) {
      try {
        return await yd(e);
      } catch (t) {
        if ("ENOENT" !== Wd(t)) throw t;
        return await yd(e);
      }
    }
    async function yd(e) {
      const t = fd(e);
      (0, bt.Ew)(t);
      const i = f.join(t, `${e.pid}-${(0, gn.randomUUID)()}.json`);
      try {
        await Tt(i, pd(e), Qa);
      } catch (e) {
        throw Dd(i), e;
      }
      return i;
    }
    function vd(e) {
      try {
        return Md(e);
      } catch (t) {
        if ("ENOENT" !== Wd(t)) throw t;
        return Md(e);
      }
    }
    function Md(e) {
      const t = fd(e);
      (0, bt.Ew)(t);
      const i = f.join(t, `${e.pid}-${(0, gn.randomUUID)()}.json`);
      return function (e, t) {
        const i = Ot();
        let s;
        try {
          s = u.openSync(e, i, Qa), (0, bt.rs)(e), u.writeFileSync(s, t, {
            encoding: "utf8"
          });
        } catch (t) {
          if (void 0 !== s) {
            try {
              u.closeSync(s);
            } catch {}
            s = void 0;
          }
          throw Dd(e), t;
        } finally {
          void 0 !== s && u.closeSync(s);
        }
      }(i, pd(e)), i;
    }
    async function Sd(e) {
      if (void 0 === rd(e)) return;
      const t = e.now();
      for (;;) if (await e.sleep(100), void 0 === rd(e)) return Math.max(0, e.now() - t);
    }
    async function wd(e, t) {
      return Ad(t) ? t : await gd(e);
    }
    function Pd(e, t) {
      try {
        e.metrics?.recordStorePin?.(t);
      } catch {}
    }
    function bd(e, t, i, s) {
      let n;
      try {
        n = u.readdirSync(e);
      } catch (e) {
        if ("ENOENT" === Wd(e)) return [];
        throw e;
      }
      const r = [];
      for (const o of n) {
        const n = f.join(e, o);
        let a;
        try {
          a = u.lstatSync(n);
        } catch {
          continue;
        }
        if (!a.isFile()) continue;
        const d = Rd(n),
          l = void 0 === d || d.purpose === t && i(d.pid) && Ed(d, s);
        r.push({
          path: n,
          purpose: t,
          record: d,
          live: l
        });
      }
      return r;
    }
    function Rd(e) {
      const t = Td(e);
      if (void 0 !== t) return function (e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        if (!zd(t) || 1 !== t.version) return;
        const {
          pid: i,
          windowId: s,
          purpose: n,
          createdAtMs: r,
          hostname: o,
          uid: a,
          sid: d
        } = t;
        if ("number" != typeof i || !Number.isFinite(i) || "string" != typeof s || "foreground" !== n && "background" !== n || "number" != typeof r || !Number.isFinite(r) || "string" != typeof o || void 0 !== a && "number" != typeof a || void 0 !== d && "string" != typeof d) return;
        return {
          version: 1,
          pid: i,
          windowId: s,
          purpose: n,
          createdAtMs: r,
          hostname: o,
          ...("number" == typeof a ? {
            uid: a
          } : {}),
          ...("string" == typeof d ? {
            sid: d
          } : {})
        };
      }(t);
    }
    function kd(e) {
      const t = Td(e);
      if (void 0 !== t) return Id(t);
    }
    function Id(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch {
        return;
      }
      if (!zd(t) || 1 !== t.version) return;
      const {
        pid: i,
        windowId: s,
        startedAtMs: n
      } = t;
      return "number" == typeof i && Number.isFinite(i) && "string" == typeof s && "number" == typeof n && Number.isFinite(n) ? {
        version: 1,
        pid: i,
        windowId: s,
        startedAtMs: n
      } : void 0;
    }
    function _d(e, t, i, s) {
      return !!t(e.pid) && i - e.startedAtMs < s;
    }
    function Ed(e, t) {
      return e.uid === t.uid && e.sid === t.sid;
    }
    function Cd(e) {
      try {
        const t = u.lstatSync(e);
        return t.isDirectory() ? t.mtimeMs : void 0;
      } catch (e) {
        if ("ENOENT" === Wd(e)) return;
        throw e;
      }
    }
    function xd(e) {
      try {
        const t = u.lstatSync(e);
        return t.isFile() ? t.mtimeMs : void 0;
      } catch (e) {
        if ("ENOENT" === Wd(e)) return;
        throw e;
      }
    }
    function Ad(e) {
      try {
        return u.lstatSync(e).isFile();
      } catch {
        return !1;
      }
    }
    function Td(e) {
      let t;
      try {
        if (!u.lstatSync(e).isFile()) return;
        const i = u.constants.O_RDONLY | (u.constants.O_NOFOLLOW ?? 0);
        return t = u.openSync(e, i), u.readFileSync(t, "utf8");
      } catch {
        return;
      } finally {
        void 0 !== t && u.closeSync(t);
      }
    }
    function Dd(e) {
      try {
        u.unlinkSync(e);
      } catch {}
    }
    function Fd(e) {
      try {
        return u.lstatSync(e).isDirectory() ? "directory" : "other";
      } catch (e) {
        if ("ENOENT" === Wd(e)) return "missing";
        throw e;
      }
    }
    function Nd(e) {
      return f.join(e, ".evicting.lock");
    }
    function Ld(e) {
      try {
        return u.lstatSync(e).mtimeMs;
      } catch (e) {
        if ("ENOENT" === Wd(e)) return;
        throw e;
      }
    }
    async function Od(e) {
      const t = Date.now() + e.waitMs;
      for (;;) {
        const i = Bd(e);
        if ("busy" !== i) return i;
        if (Date.now() >= t) throw new Error("Timed out waiting to update the eviction mark");
        await qd(5);
      }
    }
    function Bd(e) {
      const t = Nd(e.controlDir);
      let i,
        s = !1;
      try {
        u.mkdirSync(t, {
          mode: 448
        }), s = !0;
      } catch (i) {
        if ("EEXIST" !== Wd(i)) throw i;
        if (!function (e, t) {
          let i;
          try {
            i = u.lstatSync(e);
          } catch (e) {
            if ("ENOENT" === Wd(e)) return !1;
            throw e;
          }
          if (!i.isDirectory() || !$d(e, i, t)) return !1;
          const s = `${e}.${(0, gn.randomUUID)()}.dead`;
          try {
            u.renameSync(e, s);
          } catch (e) {
            if ("ENOENT" === Wd(e)) return !1;
            throw e;
          }
          let n;
          try {
            n = u.lstatSync(s);
          } catch {
            return !1;
          }
          if (!n.isDirectory() || !$d(s, n, t)) return function (e, t) {
            try {
              u.renameSync(e, t);
            } catch (e) {
              if ("ENOENT" === Wd(e)) return;
              try {
                if (u.lstatSync(t).isDirectory()) return;
              } catch {}
              throw e;
            }
          }(s, e), !1;
          u.rmSync(s, {
            recursive: !0,
            force: !0
          });
          try {
            return u.mkdirSync(e, {
              mode: 448
            }), !0;
          } catch {
            return !1;
          }
        }(t, e.processExists)) return "busy";
        s = !0;
      }
      try {
        i = u.lstatSync(t);
      } catch {
        return "busy";
      }
      if (!i.isDirectory()) return "busy";
      const n = f.join(t, "owner");
      try {
        u.writeFileSync(n, `${process.pid}\n`, {
          mode: 384,
          flag: "wx"
        });
      } catch (e) {
        if (s) {
          Dd(n);
          try {
            u.rmdirSync(t);
          } catch {}
        }
        if ("EEXIST" === Wd(e)) return "busy";
        throw e;
      }
      let r = !1;
      return () => {
        r || (r = !0, function (e) {
          const t = Nd(e),
            i = f.join(t, "owner");
          if (Ud(i) !== process.pid) return;
          Dd(i);
          try {
            u.lstatSync(t).isDirectory() && u.rmdirSync(t);
          } catch {}
        }(e.controlDir));
      };
    }
    function $d(e, t, i) {
      const s = Ud(f.join(e, "owner"));
      return void 0 === s ? Date.now() - t.mtimeMs >= 1e3 : !i(s);
    }
    function Ud(e) {
      let t;
      try {
        t = u.readFileSync(e, "utf8");
      } catch {
        return;
      }
      const i = Number(t.trim());
      if (Number.isInteger(i) && !(i <= 0)) return i;
    }
    function Wd(e) {
      if ("object" == typeof e && null !== e && "code" in e) {
        const t = e.code;
        return "string" == typeof t ? t : void 0;
      }
    }
    function zd(e) {
      return "object" == typeof e && null !== e && !Array.isArray(e);
    }
    function qd(e) {
      return new Promise(t => {
        setTimeout(t, e);
      });
    }
    const Kd = ".sweep-trash-",
      jd = ".store-eviction-last-run",
      Hd = ".evicted.json",
      Gd = ".unverified",
      Vd = ".unverified",
      Jd = new Map(),
      Qd = new Map();
    function Xd(e) {
      const t = e.now ?? Date.now(),
        i = f.resolve(e.storesRoot),
        s = function (e) {
          const t = Qd.get(e),
            i = el(e);
          if (void 0 === t) return i;
          if (void 0 === i) return t;
          return Math.max(t, i);
        }(i);
      if (void 0 !== s && t - s < e.minIntervalMs) return !1;
      Qd.set(i, t);
      try {
        !function (e, t) {
          u.mkdirSync(e, {
            recursive: !0
          });
          const i = Zd(e),
            s = f.join(e, `${jd}.${process.pid}.${(0, gn.randomUUID)()}.tmp`);
          u.writeFileSync(s, `${t}\n`, {
            encoding: "utf8",
            mode: 384
          });
          try {
            u.renameSync(s, i);
          } catch (e) {
            throw u.rmSync(s, {
              force: !0
            }), e;
          }
        }(i, t);
      } catch {}
      return !0;
    }
    function Yd(e) {
      const t = f.resolve(e),
        i = Qd.get(t);
      if (Qd.delete(t), void 0 === i) return;
      const s = Zd(t);
      let n;
      try {
        n = u.lstatSync(s);
      } catch {
        return;
      }
      if (n.isFile() && !n.isSymbolicLink() && el(t) === i) try {
        const e = u.lstatSync(s);
        if (e.ino !== n.ino || e.mtimeMs !== n.mtimeMs || e.size !== n.size) return;
        u.unlinkSync(s);
      } catch {
        return;
      }
    }
    function Zd(e) {
      return f.join(e, jd);
    }
    function el(e) {
      try {
        const t = Zd(e),
          i = u.lstatSync(t);
        if (!i.isFile() || i.isSymbolicLink()) return;
        const s = u.readFileSync(t, "utf8").trim();
        if (!/^[0-9]+$/.test(s)) return;
        const n = Number(s);
        return Number.isSafeInteger(n) ? n : void 0;
      } catch {
        return;
      }
    }
    async function tl(e) {
      if (!Number.isFinite(e.maxIdleMs) || e.maxIdleMs <= 0) return {
        outcomes: []
      };
      const t = f.join(e.store.base, e.store.tmpDirName),
        i = e.now ?? Date.now,
        s = [],
        n = t => {
          s.push(t);
          try {
            e.onOutcome?.(t), e.log?.(`${t.mountKey} ${t.outcome}${void 0 === t.reason ? "" : ` ${t.reason}`} hashed=${t.hashedBytes}`);
          } catch {}
        };
      "dry_run" !== e.mode && (await async function (e) {
        const {
            storesRoot: t,
            deadlines: i,
            now: s,
            emit: n
          } = e,
          r = e.rm ?? ll,
          o = f.join(t, bt.Jl);
        let a;
        try {
          a = await u.promises.readdir(o, {
            withFileTypes: !0
          });
        } catch (e) {
          if (fl(e) && "ENOENT" === e.code) return;
          return void n({
            mountKey: "unknown",
            outcome: "reclaim_failed",
            reason: `list_failed:${ml(e) ?? "failed"}`,
            hashedBytes: 0,
            durationMs: 0
          });
        }
        for (const e of a) {
          if (e.isSymbolicLink()) continue;
          if (!e.isDirectory()) {
            e.isFile() && (await ol({
              evictedDir: o,
              name: e.name,
              quarantineMs: i.quarantineMs,
              now: s,
              remove: r,
              emit: n
            }));
            continue;
          }
          if (e.name.endsWith(Gd)) continue;
          const t = (0, bt.vS)(e.name),
            a = t?.mountKey ?? "unknown";
          let d;
          try {
            const l = f.join(o, e.name);
            if (al(l)) continue;
            const c = dl(l),
              h = void 0 === c ? Math.max(i.quarantineMs, i.markTtlMs) : i.quarantineMs,
              u = c ?? t?.evictedAtMs;
            if (void 0 === u || s() - u < h) continue;
            d = s(), await r(l, {
              recursive: !0,
              force: !0,
              maxRetries: 3,
              retryDelay: 100
            }), n({
              mountKey: a,
              outcome: "reclaimed",
              hashedBytes: 0,
              durationMs: Math.max(0, s() - d)
            });
          } catch (e) {
            n({
              mountKey: a,
              outcome: "reclaim_failed",
              reason: ml(e) ?? "failed",
              hashedBytes: 0,
              durationMs: void 0 === d ? 0 : Math.max(0, s() - d)
            });
          }
        }
      }({
        storesRoot: t,
        deadlines: {
          quarantineMs: e.quarantineMs,
          markTtlMs: e.markTtlMs
        },
        now: i,
        rm: e.rm,
        emit: n
      }), await async function (e) {
        let t;
        try {
          t = await u.promises.readdir(e, {
            withFileTypes: !0
          });
        } catch (e) {
          if (fl(e) && "ENOENT" === e.code) return;
          throw e;
        }
        for (const i of t) {
          if (!i.isDirectory() || i.isSymbolicLink() || !i.name.startsWith(Kd)) continue;
          const t = f.join(e, i.name);
          try {
            (0, bt.rs)(t), await ll(t, {
              recursive: !0,
              force: !0,
              maxRetries: 3,
              retryDelay: 100
            });
          } catch {}
        }
      }(t));
      const r = function (e, t) {
        if (void 0 === t) return [...e];
        const i = e.findIndex(e => e > t);
        if (i <= 0) return [...e];
        return [...e.slice(i), ...e.slice(0, i)];
      }(function (e, t, i) {
        let s;
        try {
          s = u.readdirSync(t, {
            withFileTypes: !0
          });
        } catch (e) {
          if (fl(e) && "ENOENT" === e.code) return [];
          throw e;
        }
        const n = [];
        for (const r of s) {
          if (!r.isDirectory() || r.isSymbolicLink()) continue;
          if (r.name.startsWith(Kd)) continue;
          try {
            (0, bt.qh)(r.name);
          } catch {
            continue;
          }
          if (e.isMountLive(r.name)) continue;
          const s = ul(f.join(t, r.name, ".sync"));
          if (void 0 === s || !s.isDirectory() || s.isSymbolicLink()) continue;
          const o = cd({
            store: e.store,
            mountKey: r.name,
            now: i()
          });
          void 0 === o || o < e.maxIdleMs || n.push(r.name);
        }
        return n.sort(), n;
      }(e, t, i), Jd.get(t));
      let o = 0,
        a = 0;
      for (const i of r) {
        if (a >= e.maxRootsPerRun) break;
        a += 1, Jd.set(t, i);
        const s = await il({
          options: e,
          storesRoot: t,
          mountKey: i,
          hashBudgetBytes: e.maxHashBytesPerRun - o
        });
        void 0 !== s && (o += s.hashedBytes, n(s));
      }
      return {
        outcomes: s
      };
    }