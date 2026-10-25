class On {
        constructor() {
          this.fanout = new qn.W();
        }
        subscribe(e, t, r) {
          return this.fanout.drain(e, () => {
            const e = {
              events: new qn.l(),
              notify: void 0,
              matches: r ?? (() => !0),
              announcedIds: new Set(),
              pendingDeletes: new Set(),
              pendingAdds: new Set(),
              snapshotPending: !0,
              filtered: void 0 !== r
            };
            return this.fanout.add(e), {
              queue: e,
              initial: async () => {
                const r = (await t()).filter(t => !e.pendingDeletes.has(t.sessionId) && !e.pendingAdds.has(t.sessionId));
                for (const t of r) e.announcedIds.add(t.sessionId);
                return e.snapshotPending = !1, e.pendingDeletes.clear(), e.pendingAdds.clear(), [{
                  event: {
                    case: "snapshot",
                    value: {
                      sessions: r.map(zr.J5)
                    }
                  }
                }];
              }
            };
          });
        }
        emitAdded(e, t) {
          this.fanout.forEach(r => {
            r.filtered && !r.matches(t) || (r.announcedIds.has(e.sessionId) ? this.pushSession(r, "updated", e) : (r.announcedIds.add(e.sessionId), this.pushSession(r, "added", e)));
          });
        }
        emitUpdated(e, t) {
          this.fanout.forEach(r => {
            if (!r.filtered) return void this.pushSession(r, "updated", e);
            const n = r.matches(t),
              s = r.announcedIds.has(e.sessionId);
            if (!n || !s) return n && !s ? (r.announcedIds.add(e.sessionId), void this.pushSession(r, "added", e)) : void (!n && s && (r.announcedIds.delete(e.sessionId), this.pushDeleted(r, e.sessionId)));
            this.pushSession(r, "updated", e);
          });
        }
        emitDeleted(e) {
          this.fanout.forEach(t => {
            if (t.snapshotPending) t.pendingDeletes.add(e);else if (t.filtered && !t.announcedIds.has(e)) return;
            t.announcedIds.delete(e), this.pushDeleted(t, e);
          });
        }
        pushSession(e, t, r) {
          if ("added" === t) return e.snapshotPending && e.pendingAdds.add(r.sessionId), void this.push(e, {
            event: {
              case: "added",
              value: {
                session: r
              }
            }
          });
          this.push(e, {
            event: {
              case: "updated",
              value: {
                session: r
              }
            }
          });
        }
        pushDeleted(e, t) {
          this.push(e, {
            event: {
              case: "deleted",
              value: {
                sessionId: t
              }
            }
          });
        }
        push(e, t) {
          e.events.push((0, zr.q4)(t)), this.fanout.wake(e);
        }
      }
      const Dn = (0, s.h)("agent-host:turn-ids");
      function Nn(e, t, r, n) {
        const s = function (e, t) {
            const r = e.get(t);
            if (void 0 === r || r.deleted) return [];
            const n = new Map();
            for (const t of e.values()) {
              const r = t.parent?.parentSessionId;
              if (void 0 === r || t.deleted) continue;
              const s = n.get(r) ?? [];
              s.push(t), n.set(r, s);
              const o = e.get(r);
              if (void 0 !== o && !0 !== o.deleted) continue;
              const i = t.parent?.rootSessionId;
              if (void 0 === i || i === r) continue;
              const a = n.get(i) ?? [];
              a.push(t), n.set(i, a);
            }
            const s = [],
              o = [r],
              i = new Set();
            for (let e = o.shift(); void 0 !== e; e = o.shift()) if (!i.has(e.sessionId)) {
              i.add(e.sessionId), s.push(e);
              for (const t of n.get(e.sessionId) ?? []) o.push(t);
            }
            return s;
          }(e, t),
          o = new Set(s.map(e => e.sessionId));
        for (const e of s) {
          const t = e.backgroundWorkRegistry.listWork({
            kind: "subagent",
            state: "running"
          });
          for (const r of t) o.has(r.id) && r.id !== e.sessionId && e.backgroundWorkRegistry.suppress(e.sessionId, r.id);
        }
        let i = !1;
        for (const e of s) (0, Wr.He)(e, r, n) > 0 && (i = !0);
        for (const e of s) {
          const t = e.hostedTaskRunClaim;
          void 0 === t || e.hostedTaskTurnAborts.size > 0 || ("running" === t.phase ? (t.abort(), i = !0) : "endingTurn" === t.phase && (t.stopAfterTurnEnd = !0, i = !0));
        }
        return i;
      }
      function Un(e) {
        return void 0 !== e && !0 !== e.deleted;
      }
      async function Fn(e, t, r, n) {
        if ($n(r, n)) return !0;
        if (!0 !== e.allowAncestorSubagentFollowups) return !1;
        if (r?.rootSessionId !== n.rootSessionId) return !1;
        const s = new Set();
        let o = r.parentSessionId;
        for (let r = 0; r < 16; r++) {
          if (s.has(o)) return !1;
          if (s.add(o), o === n.parentSessionId) return !0;
          const r = await jn(e, t, o);
          if (void 0 === r || r.rootSessionId !== n.rootSessionId) return !1;
          o = r.parentSessionId;
        }
        return !1;
      }
      function $n(e, t) {
        return e?.parentSessionId === t.parentSessionId && e.rootSessionId === t.rootSessionId;
      }
      function Ln(e) {
        if (!0 !== e.deleted) return e.parent;
      }
      async function jn(e, t, r) {
        const n = e.sessions.get(r);
        if (void 0 !== n) {
          if (!0 === n.deleted || void 0 !== n.parent) return Ln(n);
          const s = await Gn(e, t, r),
            o = e.sessions.get(r);
          if (void 0 === o) return;
          return !0 === o.deleted || void 0 !== o.parent ? Ln(o) : s?.parent;
        }
        const s = await Gn(e, t, r),
          o = e.sessions.get(r);
        return void 0 !== o ? Ln(o) : s?.parent;
      }
      async function Gn(e, t, r) {
        return ((await e.sessionCatalog?.listSessions(t, {
          limit: 200
        }, e => e.sessionId === r)) ?? []).find(e => e.sessionId === r);
      }
      var zn = r(19209),
        Hn = r(65687);
      const Wn = (0, s.h)("agent-host");