async function Qy(e, t, r, n, s) {
      const {
          hostState: o,
          rendererState: i,
          header: a,
          composerData: c,
          metaState: l
        } = n,
        u = n.host.manifest,
        d = n.host.meta,
        p = [...n.hostRootReasons],
        m = e => t.getBlob(e);
      let h = new Map(),
        f = [];
      const g = void 0 === s ? void 0 : {
        yieldIfNeeded: () => s.yieldIfNeeded()
      };
      if (void 0 !== o) {
        const e = await ss(o, async e => m((0, A.nj)(e)), g);
        h = e.blobs, f = e.failures, e.failures.length > 0 && p.push(`host DB is internally inconsistent: ${e.failures.length} reachable piece(s) missing/invalid`);
      }
      let y = new Map(),
        w = [];
      if (void 0 !== i) {
        const e = await ss(i, async e => r.getBlob((0, A.nj)(e)), g);
        y = e.blobs, w = e.failures;
      }
      const v = [],
        _ = [];
      for (const [e, t] of h) {
        const n = r.getBlob(e);
        if (void 0 === n) {
          v.push(e);
          const t = s?.yieldIfNeeded();
          void 0 !== t && (await t);
        } else (await Jy(t, n, s)) || _.push(e);
      }
      const b = [];
      let S = 0;
      for (const [e, t] of y) {
        if (h.has(e)) {
          const e = s?.yieldIfNeeded();
          void 0 !== e && (await e);
          continue;
        }
        const r = m(e);
        if (void 0 === r) {
          b.push(e);
          const t = s?.yieldIfNeeded();
          void 0 !== t && (await t);
        } else S++, (await Jy(r, t, s)) || _.push(e);
      }
      const k = s?.yieldIfNeeded();
      void 0 !== k && (await k);
      const I = t.listBlobIds(),
        x = new Set(I),
        E = s?.yieldIfNeeded();
      void 0 !== E && (await E);
      let C = 0,
        T = 0;
      for (const e of I) {
        if (h.has(e) || e === u?.latestRootBlobIdHex) continue;
        void 0 !== o && Oy(m(e), o, e => x.has(e)) ? C++ : T++;
        const t = s?.yieldIfNeeded();
        void 0 !== t && (await t);
      }
      const P = o?.turns.length,
        J = i?.turns.length,
        R = u?.latestRootBlobIdHex;
      let B, M;
      const q = [];
      let O = "pass";
      const D = e => {
          O = "fail", p.push(e);
        },
        N = e => {
          "pass" === O && (O = "warn"), p.push(e);
        };
      if ((n.hostRootReasons.length > 0 || f.length > 0) && (O = "fail"), _.length > 0 && D(`${_.length} piece(s) have different bytes in the two stores`), v.length > 0 && D(`${v.length} host-reachable piece(s) missing from the renderer store (mirror drift)`), b.length > 0 && D(`${b.length} renderer-reachable piece(s) missing from the host DB (host write drift)`), w.length > 0 && N(`renderer store is missing ${w.length} of its own reachable piece(s); renderer-side comparison incomplete`), void 0 === c ? N("no composerData in the renderer store for this session") : void 0 === i && (void 0 === o || 0 === P ? q.push("no completed turn in either store") : N("renderer composerData carries no decodable conversationState")), void 0 === a && q.push("no renderer header row for this session"), void 0 !== u && void 0 !== o && void 0 !== i && P === J && (B = (0, A.nj)(await (0, A.Bk)(i.toBinary())), u.latestRootBlobIdHex !== B)) {
        const e = function (e, t, r, n) {
          if (e.turns.length !== t.turns.length) return "different";
          if (e.turns.every((e, r) => Ny(e, t.turns[r]))) return "same";
          const s = e.turns.length - 1;
          if (s < 0 || !e.turns.slice(0, s).every((e, r) => Ny(e, t.turns[r]))) return "different";
          const o = r.getBlob((0, A.nj)(e.turns[s])),
            i = n.getBlob((0, A.nj)(t.turns[s]));
          if (void 0 === o || void 0 === i) return "different";
          try {
            const e = $t.cmU.fromBinary(o),
              t = $t.cmU.fromBinary(i);
            if ("agentConversationTurn" !== e.turn.case || "agentConversationTurn" !== t.turn.case || !Ny(e.turn.value.userMessage, t.turn.value.userMessage)) return "different";
            const r = e.turn.value.steps,
              n = t.turn.value.steps;
            return r.length < n.length && Dy(r, n) ? "renderer-ahead" : n.length < r.length && Dy(n, r) ? "host-ahead" : "different";
          } catch {
            return "different";
          }
        }(o, i, t, r);
        if ("renderer-ahead" === e) "fail" !== O && (O = "lag"), p.push("host bookmark lags within the renderer's current turn");else if ("host-ahead" === e) N("host bookmark is ahead within the renderer's current turn");else if ("same" === e) {
          M = (0, vt.IQ)({
            host: o,
            renderer: i
          });
          const e = s?.yieldIfNeeded();
          void 0 !== e && (await e);
          const t = 0 === (U = M).fields.length ? "no decoded field-value changes" : U.fields.map(e => `${e.field}:${e.shape} host=${e.hostCount} renderer=${e.rendererCount}`).join(", ");
          switch (M.kind) {
            case "identical":
            case "encoding-only":
              q.push(`root encoding differs while decoded state matches (${t})`);
              break;
            case "compacted-token-metadata":
              q.push(`root compacted token metadata differs while durable state matches (${t})`);
              break;
            case "observational":
              N(`host and renderer observational root state differ at the same turn count (${t})`);
              break;
            case "durable":
              "warn" === Hy({
                host: o,
                renderer: i
              }) ? N(`host and renderer known low-harm projection root state differ at the same turn count (${t})`) : D(`host and renderer durable root state differ at the same turn count (${t})`);
              break;
            default:
              M.kind;
          }
        } else D("host and renderer durable root state differ at the same turn count");
      }
      var U;
      if (void 0 !== P && void 0 !== J && (P > J + 1 ? D(`host root has ${P} turn(s) but the renderer has ${J}: host is ahead of the transcript`) : P < J && ("fail" !== O && (O = "lag"), p.push(`host bookmark lags: ${P} turn(s) on the host root vs ${J} in the renderer`))), T > 0 && 0 === S) {
        const e = `${T} host piece(s) no bookmark ever reached`;
        void 0 !== P && P === J ? q.push(`${e} (aborted turn)`) : N(`${e} (aborted turn, or a turn lost before its checkpoint)`);
      }
      if (void 0 !== d && void 0 !== u && d.latestRootBlobIdHex !== u.latestRootBlobIdHex && q.push("meta.json root pointer differs from the manifest root (sidecar not caught up)"), void 0 !== d && void 0 !== n.host.listingProjection) {
        const e = n.host.listingProjection;
        d.title === e.title && d.isArchived === (e.isArchived ?? !1) && d.updatedAtMs === e.updatedAtMs || q.push("meta.json title/isArchived/updatedAtMs differs from session.sqlite projection");
      }
      return "unusable" === l && q.push("meta.json unusable"), void 0 !== d && void 0 !== a && (void 0 !== d.title && void 0 !== a.name && d.title !== a.name && q.push(`title differs: host "${d.title}" vs renderer "${a.name}"`), d.isArchived !== a.isArchived && q.push(`isArchived differs: host ${d.isArchived} vs renderer ${a.isArchived}`), void 0 !== d.updatedAtMs && void 0 !== a.lastUpdatedAt && Math.abs(d.updatedAtMs - a.lastUpdatedAt) > jy && q.push(`recency differs: host updatedAtMs ${new Date(d.updatedAtMs).toISOString()} vs renderer lastUpdatedAt ${new Date(a.lastUpdatedAt).toISOString()} (${d.updatedAtMs > a.lastUpdatedAt ? "host" : "renderer"} ahead by ${Math.round(Math.abs(d.updatedAtMs - a.lastUpdatedAt) / 1e3)} s)`)), "fail" === O && void 0 === B && void 0 !== i && (B = (0, A.nj)(await (0, A.Bk)(i.toBinary()))), {
        sessionId: e,
        verdict: O,
        reasons: p,
        notes: q,
        host: n.host,
        renderer: n.renderer,
        hostReachable: h.size,
        rendererReachable: y.size,
        hostReachableMissingInRenderer: v,
        byteMismatches: _,
        rendererReachableMissingInHost: b,
        rendererReachableUnreachableFromHostRoot: S,
        hostPriorRoots: C,
        hostDanglingBlobs: T,
        hostClosureFailures: f,
        rendererClosureFailures: w,
        hostRootBlobIdHex: R,
        rendererRootBlobIdHex: B,
        rootDifference: M,
        rendererRootWriterDiagnostic: n.rootWriterDiagnostic
      };
    }
    async function Xy(e) {
      const t = new Br.DH(e.storageRoot),
        r = e.log ?? (() => {}),
        n = e.nowMs ?? Date.now(),
        s = ky(e.stateDbPath),
        o = new Map(),
        i = new Map(),
        a = {
          cachedPasses: 0,
          cachePrunes: e.passCache?.cache.takePrunes() ?? 0
        };
      try {
        const c = t.listSessionIds(),
          l = void 0 === e.sessionIds ? void 0 : new Set(e.sessionIds),
          u = [];
        let d = !1;
        for (const a of c) {
          if (void 0 !== l && !l.has(a)) continue;
          d && void 0 !== e.scheduler && (await e.scheduler.yieldNow()), d = !0, r(`comparing ${a}`);
          const c = Wn.capture(t, a);
          try {
            const o = await Zy(a, t, s, n, e.scheduler, r, e.passCache);
            void 0 !== o && (u.push(o.comparison), i.set(a, o));
          } catch (r) {
            if (e.passCache?.cache.forget(a), !t.hasSessionStore(a) || r instanceof ln.C8) continue;
            const n = ew(a, r),
              s = Wn.capture(t, a);
            c.sameStoreEnvelope(s) ? (u.push(n), o.set(a, s)) : u.push(Vy(n, "host"));
          }
        }
        const p = e.scheduler?.yieldIfNeeded();
        void 0 !== p && (await p);
        const m = s.listHeaders(),
          h = u.flatMap(r => {
            const c = i.get(r.sessionId);
            if (void 0 === c) try {
              if (!t.hasSessionStore(r.sessionId)) return [];
              const e = o.get(r.sessionId);
              return !1 === e?.matches(t, r.sessionId) ? [Vy(r, "host")] : [r];
            } catch {
              return [r];
            }
            const l = function (e) {
              if (!By(e.storage, e.sessionId)) return {
                kind: "deleted"
              };
              try {
                if (!e.snapshot.hostCurrentness.matches(e.storage, e.sessionId)) return {
                  kind: "changed",
                  store: "host"
                };
              } catch {
                return By(e.storage, e.sessionId) ? {
                  kind: "changed",
                  store: "host"
                } : {
                  kind: "deleted"
                };
              }
              return My(e);
            }({
              sessionId: r.sessionId,
              storage: t,
              renderer: s,
              snapshot: c.snapshot
            });
            switch (l.kind) {
              case "current":
                return "cached" === c.mode && "pass" === r.verdict ? a.cachedPasses++ : "pass" === r.verdict && void 0 !== c.cacheIdentity && void 0 !== e.passCache ? e.passCache.cache.remember({
                  sessionId: r.sessionId,
                  identity: c.cacheIdentity,
                  comparison: r,
                  nowMs: n
                }) : e.passCache?.cache.forget(r.sessionId), [r];
              case "deleted":
                return e.passCache?.cache.forget(r.sessionId), [];
              case "changed":
                return e.passCache?.cache.forget(r.sessionId), [Vy(r, l.store)];
            }
          });
        a.cachePrunes += e.passCache?.cache.takePrunes() ?? 0;
        const f = h.map(e => e.sessionId),
          g = new Set(f),
          y = m.filter(e => !e.isSubagent && (void 0 === l || l.has(e.composerId)) && !g.has(e.composerId)).map(e => e.composerId).sort(),
          w = new Set(m.map(e => e.composerId)),
          v = f.filter(e => !w.has(e)),
          _ = {
            pass: 0,
            lag: 0,
            warn: 0,
            fail: 0,
            busy: 0
          };
        for (const e of h) _[e.verdict]++;
        const b = h.filter(e => "cached" !== i.get(e.sessionId)?.mode).length,
          S = h.filter(e => !0 === i.get(e.sessionId)?.rotationCheck).length;
        return {
          stateDbPath: e.stateDbPath,
          sessionsRoot: t.sessionsDir,
          generatedAtMs: n,
          sessions: h,
          scoped: void 0 !== e.sessionIds,
          hostSessionCount: f.length,
          rendererOnlySessions: y,
          hostOnlySessions: v,
          counts: _,
          overall: 0 === _.fail && 0 === _.lag ? "PASS" : "FAIL",
          fullCheckSessions: b,
          cachedPassSessions: a.cachedPasses,
          rotationCheckSessions: S,
          cacheEntries: e.passCache?.cache.size ?? 0,
          cachePrunes: a.cachePrunes
        };
      } finally {
        s.close();
      }
    }
    function ew(e, t) {
      return {
        hostReachable: 0,
        rendererReachable: 0,
        hostReachableMissingInRenderer: [],
        byteMismatches: [],
        rendererReachableMissingInHost: [],
        rendererReachableUnreachableFromHostRoot: 0,
        hostPriorRoots: 0,
        hostDanglingBlobs: 0,
        hostClosureFailures: [],
        rendererClosureFailures: [],
        hostStoreUnreadable: !1,
        hostRootBlobIdHex: void 0,
        rendererRootBlobIdHex: void 0,
        rootDifference: void 0,
        rendererRootWriterDiagnostic: {
          kind: "unavailable"
        },
        hostStoreUnreadable: !0,
        sessionId: e,
        verdict: "fail",
        reasons: [`host DB could not be read: ${t instanceof Error ? t.message : String(t)}`],
        notes: [],
        host: {
          metaState: "unusable"
        },
        renderer: {
          hasHeader: !1,
          hasComposerData: !1
        }
      };
    }
    const tw = new Set(["git_auto_accept", "transcript_recovery", "restore_or_rewind", "goal_mutation", "migration_or_import"]);
    function rw(e) {
      const t = ("durable" === e.rootDifference?.kind ? e.rootDifference.fields : []).slice(0, 6).map(e => {
          return {
            field: (0, vt.vX)(e.field),
            shape: e.shape,
            direction: (t = e.hostCount, r = e.rendererCount, r > t ? "added" : r < t ? "removed" : "changed"),
            hostCountBucket: iw(e.hostCount),
            rendererCountBucket: iw(e.rendererCount)
          };
          var t, r;
        }),
        r = function (e) {
          const t = [...new Set(e.map(e => e.field))];
          return 0 === t.length ? "none" : 1 === t.length ? t[0] : "mixed";
        }(t),
        n = function (e) {
          const t = [];
          e.byteMismatches.length > 0 && t.push("piece_bytes");
          e.hostReachableMissingInRenderer.length > 0 && t.push("renderer_missing_piece");
          e.rendererReachableMissingInHost.length > 0 && t.push("host_missing_piece");
          e.hostClosureFailures.length > 0 && t.push("host_closure");
          !0 === e.hostStoreUnreadable && t.push("host_unreadable");
          "durable" === e.rootDifference?.kind && t.push("root_durable");
          void 0 !== e.host.turns && void 0 !== e.renderer.turns && e.host.turns > e.renderer.turns + 1 && t.push("host_transcript_ahead");
          0 === t.length && t.push("unknown");
          return t.slice(0, 6);
        }(e),
        s = n[0] ?? "unknown",
        o = {
          primaryFailureKind: s,
          failureKinds: n,
          rootKind: e.rootDifference?.kind ?? "none",
          changedFields: t,
          changedField: r,
          turnDelta: aw(e),
          pieceBucket: iw(e.byteMismatches.length + e.hostReachableMissingInRenderer.length + e.rendererReachableMissingInHost.length),
          closureBucket: iw(e.hostClosureFailures.length + e.rendererClosureFailures.length),
          hostOrigin: (i = e.host.manifest?.origin, "host-native" === i || "migrated-from-renderer-cas" === i ? i : "unknown")
        };
      var i;
      switch (s) {
        case "piece_bytes":
          return sw(o, "piece_bytes", "both");
        case "renderer_missing_piece":
          return sw(o, "renderer_missing_piece", "renderer");
        case "host_missing_piece":
          return sw(o, "host_missing_piece", "host");
        case "host_closure":
          return sw(o, "host_closure", "host");
        case "host_unreadable":
          return sw(o, "host_unreadable", "host");
        case "host_transcript_ahead":
          return sw(o, "host_transcript_ahead", "host");
        case "root_durable":
          return function (e, t) {
            const r = e.rendererRootWriterDiagnostic;
            if (void 0 === r || "missing" === r.kind) return sw(t, "unknown", "unknown", "missing");
            if ("unavailable" === r.kind) return sw(t, "unknown", "unknown", "unavailable");
            const n = r.record;
            if (void 0 === e.rendererRootBlobIdHex || n.rendererRootBlobIdHex !== e.rendererRootBlobIdHex) return sw(t, "unknown", "unknown", "stale_root");
            const s = t.changedFields,
              o = n.writers.filter(e => e.fields.some(e => s.some(t => t.field === e.field && t.direction === e.direction)));
            if (0 === o.length) {
              const e = [...n.writers].reverse().find(nw);
              return void 0 !== e ? {
                ...t,
                primaryCause: "unknown",
                divergentSide: "unknown",
                writerReason: e.reason,
                writerOwnership: e.hostOwnedAtWrite,
                writerMatch: "candidate_exact_root",
                writerFields: ow(e),
                writersOmitted: n.writersOmitted
              } : sw(t, "unknown", "unknown", "exact_root_no_field_overlap", n.writersOmitted);
            }
            const i = o[o.length - 1],
              a = (e.rootDifference?.fields.length ?? 0) === s.length && n.writers.every(e => 0 === e.fieldsOmitted),
              c = n.predecessorVerified && void 0 !== n.previousRendererRootBlobIdHex && n.previousRendererRootBlobIdHex === e.hostRootBlobIdHex && 1 === o.length && 0 === n.writersOmitted && a,
              l = c ? "proven_transition" : "candidate_exact_root",
              u = c ? tw.has(i.reason) ? "renderer_root_write" : "host_hydrate" === i.reason || "agent_checkpoint" === i.reason ? "projection_or_persist" : "unknown" : "unknown";
            return {
              ...t,
              primaryCause: u,
              divergentSide: c && tw.has(i.reason) ? "renderer" : "unknown",
              writerReason: i.reason,
              writerOwnership: i.hostOwnedAtWrite,
              writerMatch: l,
              writerFields: ow(i),
              writersOmitted: n.writersOmitted
            };
          }(e, o);
        case "unknown":
          return sw(o, "unknown", "unknown");
      }
    }
    function nw(e) {
      return "other" === e.reason && 0 === e.fieldsOmitted && 1 === e.fields.length && "other" === e.fields[0]?.field && "changed" === e.fields[0]?.direction;
    }
    function sw(e, t, r, n = "missing", s = 0) {
      return {
        ...e,
        primaryCause: t,
        divergentSide: r,
        writerReason: "none",
        writerOwnership: "none",
        writerMatch: n,
        writerFields: [],
        writersOmitted: s
      };
    }
    function ow(e) {
      return e.fields.slice(0, 4).map(e => `${e.field}:${e.direction}`);
    }
    function iw(e) {
      return e <= 0 ? "0" : 1 === e ? "1" : e <= 4 ? "2_4" : e <= 16 ? "5_16" : e <= 64 ? "17_64" : "65_plus";
    }
    function aw(e) {
      const t = e.host.turns,
        r = e.renderer.turns;
      return void 0 === t || void 0 === r ? "unknown" : t === r ? "same" : t === r + 1 ? "host_1" : t > r ? "host_2plus" : "renderer_ahead";
    }
    const cw = "compare.lock";
    class lw {
      constructor(e, t, r, n = 18e4) {
        this.filePath = e, this.pid = t, this.now = r, this.staleMs = n, this.token = `${t}:${(0, Or.randomUUID)()}`;
      }
      acquire() {
        const e = this.connection();
        e.exec("BEGIN IMMEDIATE");
        try {
          const t = e.prepare("SELECT token, pid, heartbeatMs FROM lease WHERE id = 1").get(),
            r = this.now(),
            n = void 0 !== t && t.token !== this.token && r - Number(t.heartbeatMs) <= this.staleMs;
          return n || e.prepare("\n\t\t\t\t\tINSERT INTO lease (id, token, pid, heartbeatMs) VALUES (1, ?, ?, ?)\n\t\t\t\t\tON CONFLICT(id) DO UPDATE SET token = excluded.token, pid = excluded.pid, heartbeatMs = excluded.heartbeatMs\n\t\t\t\t").run(this.token, this.pid, r), e.exec("COMMIT"), !n;
        } catch (t) {
          try {
            e.exec("ROLLBACK");
          } catch (e) {
            throw new AggregateError([t, e], "Catalog compare lease transaction and rollback failed");
          }
          throw t;
        }
      }
      holderPid() {
        const e = this.connection().prepare("SELECT pid FROM lease WHERE id = 1").get();
        return void 0 === e ? void 0 : Number(e.pid);
      }
      heartbeatIntervalMs() {
        return Math.max(1, Math.floor(this.staleMs / 3));
      }
      release() {
        const e = this.db;
        if (void 0 !== e) try {
          e.prepare("DELETE FROM lease WHERE id = 1 AND token = ?").run(this.token);
        } finally {
          e.close(), this.db = void 0;
        }
      }
      connection() {
        if (void 0 === this.db) {
          const e = new (process.getBuiltinModule("node:sqlite").DatabaseSync)(this.filePath);
          try {
            e.exec("\n\t\t\t\t\tPRAGMA busy_timeout = 5000;\n\t\t\t\t\tCREATE TABLE IF NOT EXISTS lease (\n\t\t\t\t\t\tid INTEGER PRIMARY KEY CHECK (id = 1),\n\t\t\t\t\t\ttoken TEXT NOT NULL,\n\t\t\t\t\t\tpid INTEGER NOT NULL,\n\t\t\t\t\t\theartbeatMs INTEGER NOT NULL\n\t\t\t\t\t);\n\t\t\t\t"), this.db = e;
          } catch (t) {
            throw e.close(), t;
          }
        }
        return this.db;
      }
    }
    const uw = "agent_host.storage.compare",
      dw = ["pass", "lag", "warn", "fail", "busy"];