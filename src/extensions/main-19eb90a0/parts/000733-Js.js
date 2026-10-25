class Js {
      constructor(e, t) {
        this.preparedSessions = new Map(), this.inFlightPrepares = new Map(), this.latestTitles = new Map(), this.latestArchived = new Map(), this.disposed = !1, this.hostOwnedStorageListeners = new Set(), this.rootAdvancedListeners = new Set(), this.peerTitleListeners = new Set(), this.writeSessionMeta = t?.writeSessionMeta ?? kn, this.storage = e.storage, this.log = e.log, this.clock = e.clock, this.instruments = e.instruments ?? $n.Pz.none, this.hasLiveSession = e.hasLiveSession ?? (() => !1), this.catalog = new As({
          storage: e.storage,
          log: e.log,
          clock: e.clock,
          ...(void 0 === e.watch ? {} : {
            watch: e.watch
          }),
          onSessionChanged: (e, t) => {
            t ? this.notifyHostOwnedStorageChanged(e, !0) : this.forgetDeletedSession(e);
          },
          onTitleChanged: (e, t) => {
            this.notePeerTitleChanged(e, t);
          },
          ...(void 0 === e.revalidateIntervalMs ? {} : {
            revalidateIntervalMs: e.revalidateIntervalMs
          })
        });
      }
      onHostOwnedStorageChanged(e) {
        return this.hostOwnedStorageListeners.add(e), () => {
          this.hostOwnedStorageListeners.delete(e);
        };
      }
      onRootAdvanced(e) {
        return this.rootAdvancedListeners.add(e), () => {
          this.rootAdvancedListeners.delete(e);
        };
      }
      onPeerTitleChanged(e) {
        return this.peerTitleListeners.add(e), () => {
          this.peerTitleListeners.delete(e);
        };
      }
      notifyEach(e, t, r, n) {
        for (const s of e) try {
          n(s);
        } catch (e) {
          this.log.error(`[hostStorage] a ${t} listener failed for session ${r}`, e);
        }
      }
      rememberTitle(e, t) {
        this.latestTitles.set(e, t);
        const r = this.preparedSessions.get(e);
        void 0 !== r && this.writeHeldListingProjection(r, {
          title: this.resolveTitle(e, void 0)
        });
      }
      notePeerTitleChanged(e, t) {
        this.rememberTitle(e, t), this.notifyEach(this.peerTitleListeners, "peer title", e, r => {
          r(e, t);
        });
      }
      ownedSessionIds() {
        return [...this.preparedSessions.keys()].sort();
      }
      notifyHostOwnedStorageChanged(e, t) {
        this.notifyEach(this.hostOwnedStorageListeners, "host-owned storage", e, r => {
          r(e, t);
        });
      }
      async prepareSession(e) {
        return this.instruments.timeAsync("hydrate", e.ctx ?? (0, d.q6)(), () => this.prepareSessionJoined(e), e => ({
          hostOwned: void 0 !== e,
          ...(void 0 === e ? {} : {
            kind: e.kind
          })
        }));
      }
      async prepareSessionJoined(e) {
        for (;;) {
          const t = this.preparedSessions.get(e.sessionId);
          if (void 0 !== t) return t;
          const r = this.inFlightPrepares.get(e.sessionId);
          if (void 0 === r) break;
          if (await Promise.allSettled([r.settled]), r.deleted) return void this.log.info(`[hostStorage] session ${e.sessionId} was deleted while an earlier open or seed of it was in flight; nothing opened, it stays where it was`);
        }
        const t = this.prepareSessionUncontended(e).finally(() => {
          this.inFlightPrepares.delete(e.sessionId);
        });
        return this.inFlightPrepares.set(e.sessionId, {
          settled: t,
          deleted: !1
        }), t;
      }
      async prepareSessionUncontended(e) {
        const t = (0, ps._)(e.sessionId) ? Sn(this.storage.sessionDir(e.sessionId)) : {
          kind: "absent"
        };
        let r;
        try {
          r = await ms({
            storage: this.storage,
            sessionId: e.sessionId,
            ...(void 0 === e.initialHistory ? {} : {
              initialHistory: e.initialHistory
            }),
            ...(void 0 === e.surfaceHistory ? {} : {
              surfaceHistory: e.surfaceHistory
            }),
            ...(void 0 === e.allowCreate ? {} : {
              allowCreate: e.allowCreate
            }),
            ...(void 0 === e.legacyGetBlob ? {} : {
              legacyGetBlob: e.legacyGetBlob
            }),
            ...(void 0 === e.readCurrentHistory ? {} : {
              readCurrentHistory: e.readCurrentHistory
            }),
            ...(void 0 === e.admitSeedHistory ? {} : {
              admitSeedHistory: e.admitSeedHistory
            }),
            ...(void 0 === e.mirror ? {} : {
              mirror: e.mirror
            }),
            onRootAdvanced: () => {
              this.noteRootAdvanced(e.sessionId);
            },
            now: () => this.clock.now(),
            instruments: this.instruments
          });
        } catch (t) {
          throw this.log.error(`[hostStorage] session ${e.sessionId} has a committed host store that cannot be opened or hydrated; the session cannot start from it`, t), t;
        }
        switch (r.kind) {
          case "unavailable":
            return "unsafe-session-id" !== r.cause && this.retireStaleSidecar(e.sessionId, {
              sidecar: t,
              store: "manifest-less"
            }), void ("no-history" === r.cause ? this.log.info(`[hostStorage] session ${e.sessionId} has no host store and nothing to seed one from; it stays where it was`) : "history-moved" === r.cause ? this.log.info(`[hostStorage] session ${e.sessionId} advanced on the surface while its history was being copied; nothing committed, it stays where it was`) : this.log.warn(`[hostStorage] session ${e.sessionId} stays on the surface's path (pre-commit): ${r.cause}`));
          case "failed":
            return this.retireStaleSidecar(e.sessionId, {
              sidecar: t,
              store: "not-a-file" === r.cause ? "refused" : "manifest-less"
            }), "not-a-file" === r.cause ? void this.log.error(`[hostStorage] session ${e.sessionId} has something other than a regular file at its store path; refused unopened, it stays where it was`, r.error) : void this.log.error(`[hostStorage] seeding session ${e.sessionId} failed before anything committed (${r.cause}); it stays where it was${function (e) {
              if ("closure" !== e.cause) return "";
              return Rs(e.failures);
            }(r)}`, "closure" === r.cause ? void 0 : r.error);
          case "diverged":
            switch (r.cause) {
              case "roots":
                this.instruments.fault({
                  kind: "roots_diverged",
                  store: "session",
                  sessionId: e.sessionId,
                  relPath: this.storage.sessionDbRelPath(e.sessionId),
                  ...r.divergence
                }), this.instruments.distribution("roots_diverged", 1, {
                  store: "session"
                }), this.log.error(`[hostStorage] session ${e.sessionId} diverged from its committed host store (neither root continues the other); neither side adopted, the session stays where it was`, void 0, r.divergence);
                break;
              case "not-equal":
                this.log.warn(`[hostStorage] session ${e.sessionId} has a committed host store this open may only use as it is, and its transcript is not the handed history's; the session stays where it was`);
                break;
              case "closure":
                this.log.error(`[hostStorage] session ${e.sessionId} has a newer history than its committed host store, but it reaches pieces that failed validation; neither side adopted, the session stays where it was${Rs(r.failures)}`);
                break;
              case "catch-up":
                this.log.warn(`[hostStorage] session ${e.sessionId} has a newer history than its committed host store, but the catch-up onto the committed root did not commit${Bs(r.error)}; the session stays where it was until the next open`);
            }
            return;
          case "opened":
          case "seeded":
            {
              const t = {
                sessionId: e.sessionId,
                kind: r.kind,
                store: r.store,
                consumed: !1
              };
              if (this.disposed) return void r.store.dispose();
              if (this.preparedSessions.set(e.sessionId, t), !this.writeSessionSidecar(t, e.workspacePaths)) return;
              this.notifyHostOwnedStorageChanged(e.sessionId, !0);
              const n = r.store.getManifest();
              return this.log.info("seeded" === r.kind ? `[hostStorage] seeded ${n.origin} storage for session ${e.sessionId} (${r.migratedBlobCount} piece(s) copied)` : `[hostStorage] opened committed host-owned storage for session ${e.sessionId} (root ${n.latestRootBlobIdHex.slice(0, 12)}…${function (e) {
                switch (e) {
                  case "not-compared":
                    return "";
                  case "equal":
                    return ", same as the surface's history";
                  case "host-ahead":
                    return ", ahead of the surface's history";
                  default:
                    return `, caught up to the surface's newer history, ${e.copiedBlobCount} piece(s) copied`;
                }
              }(r.reconciliation)})`), t;
            }
        }
      }
      async forkSession(e) {
        const t = this.preparedSessions.get(e.parentSessionId);
        if (void 0 === t) return this.log.info(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId}: the parent has no host store held here; the fork stays where it was`), !1;
        if (this.preparedSessions.has(e.sessionId)) return this.log.warn(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId} already names a held store; nothing seeded`), !1;
        if (this.inFlightPrepares.has(e.sessionId)) return this.log.warn(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId}: the surface is already opening the fork id, and that open decides where the fork lives; nothing seeded`), !1;
        if (this.hasLiveSession(e.sessionId)) return this.log.warn(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId}: the fork already has a live session here, so it stays where it was; nothing seeded under it`), !1;
        const r = this.seedForkUncontended(e, t).finally(() => {
          this.inFlightPrepares.delete(e.sessionId);
        });
        return this.inFlightPrepares.set(e.sessionId, {
          settled: r,
          deleted: !1
        }), r;
      }
      async seedForkUncontended(e, t) {
        const r = e.ctx ?? (0, d.q6)(),
          n = t.store.getBlobStore();
        let s;
        try {
          s = await xs({
            storage: this.storage,
            instruments: this.instruments
          }, {
            sessionId: e.sessionId,
            history: e.history,
            readParentBlob: e => n.getBlob(r, e)
          });
        } catch (t) {
          return this.log.error(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId} could not be seeded; the fork stays where it was`, t), !1;
        }
        if (!0 === this.inFlightPrepares.get(e.sessionId)?.deleted) {
          s.dispose();
          try {
            this.storage.deleteSessionDir(e.sessionId);
          } catch (t) {
            return this.log.error(`[hostStorage] failed to remove the seed of fork ${e.sessionId}, deleted while it was being seeded`, t), !1;
          }
          return this.log.info(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId} was deleted while its store was being seeded; the seed is removed and nothing announced`), !1;
        }
        if (this.disposed) return s.dispose(), !1;
        const o = s.getManifest();
        let i;
        try {
          i = this.writeSessionSidecar({
            sessionId: e.sessionId,
            kind: "seeded",
            store: s
          }, e.workspacePaths ?? this.catalog.get(e.parentSessionId)?.workspacePaths);
        } finally {
          s.dispose();
        }
        if (!i) {
          const t = this.inFlightPrepares.get(e.sessionId);
          return void 0 !== t && (t.deleted = !0), this.log.warn(`[hostStorage] fork ${e.sessionId} of session ${e.parentSessionId}: its store is gone (deleted by another host while it was being seeded); nothing announced`), !1;
        }
        return this.notifyHostOwnedStorageChanged(e.sessionId, !0), this.log.info(`[hostStorage] seeded fork ${e.sessionId} of session ${e.parentSessionId} (root ${o.latestRootBlobIdHex.slice(0, 12)}…, ${o.migratedBlobCount} piece(s) copied from the parent)`), !0;
      }
      writeSessionSidecar(e, t) {
        return this.reconcileListingProjection(e), this.updateSidecar(e.sessionId, r => this.sidecarFromManifest(e, r, t));
      }
      reconcileListingProjection(e) {
        const t = e.sessionId,
          r = this.latestTitles.has(t) ? this.resolveTitle(t, void 0) : void 0,
          n = this.latestArchived.get(t);
        (this.latestTitles.has(t) || void 0 !== n) && this.writeHeldListingProjection(e, {
          ...(this.latestTitles.has(t) ? {
            title: r
          } : {}),
          ...(void 0 === n ? {} : {
            isArchived: n
          })
        });
      }
      writeHeldListingProjection(e, t) {
        try {
          e.store.writeListingProjection(t);
        } catch (t) {
          this.log.error(`[hostStorage] failed to write the listing projection for session ${e.sessionId}`, t);
        }
      }
      retireStaleSidecar(e, t) {
        let r;
        const n = () => {
            void 0 !== r && (En(r), r = void 0);
          },
          s = () => void 0 !== r && (Cn(r), r = void 0, !0);
        try {
          let o = this.lookAtStoreAgain(e, t.store);
          if (("holds" === o.kind || "gone" === o.kind) && "ok" === t.sidecar.kind) {
            const n = function (e, t) {
              const r = fn(e),
                n = `${r}.${process.pid}.${(0, Or.randomUUID)()}${In}`;
              try {
                Dr.renameSync(r, n);
              } catch (e) {
                const {
                  code: t
                } = (0, ln.CA)(e);
                if ("ENOENT" === t || "ENOTDIR" === t) return {
                  kind: "absent"
                };
                if ("EPERM" === t || "EBUSY" === t) return {
                  kind: "changed"
                };
                throw e;
              }
              const s = {
                sessionDir: e,
                heldPath: n
              };
              let o;
              try {
                o = Dr.statSync(n);
              } catch (e) {
                throw En(s), e;
              }
              return bn(_n(o), t) ? {
                kind: "held",
                held: s
              } : (En(s), {
                kind: "changed"
              });
            }(this.storage.sessionDir(e), t.sidecar.fingerprint);
            if ("changed" === n.kind) return void this.log.info(`[hostStorage] session ${e} had its listing sidecar rewritten while this open was judging the store; the newer listing stands`);
            "held" === n.kind && (r = n.held), o = this.lookAtStoreAgain(e, t.store);
          }
          switch (o.kind) {
            case "committed":
              return n(), void this.log.info(`[hostStorage] session ${e} was committed by a peer while this open was judging it; its listing stands`);
            case "unknown":
              return n(), void this.log.warn(`[hostStorage] could not look at the store of session ${e} again before retiring its listing${Bs(o.error)}; it stays listed until the next open`);
            case "gone":
              return s(), void (this.catalog.remove(e) && (this.log.info(`[hostStorage] unlisted session ${e}: its store is gone`), this.notifyHostOwnedStorageChanged(e, !1)));
            case "holds":
              return this.log.info(s() ? `[hostStorage] unlisted session ${e}: its listing sidecar had no committed store behind it` : `[hostStorage] unlisted session ${e}: there is a store at its path with no committed manifest to list it from`), this.catalog.remove(e), void this.notifyHostOwnedStorageChanged(e, !1);
          }
        } catch (t) {
          try {
            n();
          } catch (t) {
            this.log.error(`[hostStorage] the listing sidecar of session ${e} is held under a private name in its directory and could not be put back`, t);
          }
          this.log.error(`[hostStorage] failed to retire the stale listing of session ${e}; it may stay listed until its store is committed or removed`, t);
        }
      }
      lookAtStoreAgain(e, t) {
        if (!this.storage.hasSessionStore(e)) return {
          kind: "gone"
        };
        if ("refused" === t) return {
          kind: "holds"
        };
        let r;
        try {
          r = this.storage.readSessionStore(e);
        } catch (t) {
          return this.storage.hasSessionStore(e) ? t instanceof ln.C8 || t instanceof ln.df ? {
            kind: "holds"
          } : {
            kind: "unknown",
            error: t
          } : {
            kind: "gone"
          };
        }
        try {
          return void 0 === an(r) ? {
            kind: "holds"
          } : {
            kind: "committed"
          };
        } catch (e) {
          return {
            kind: "unknown",
            error: e
          };
        } finally {
          r.close();
        }
      }
      sidecarFromManifest(e, t, r) {
        const n = e.store.getManifest(),
          s = e.store.readListingProjection(),
          o = this.latestTitles.has(e.sessionId) ? this.resolveTitle(e.sessionId, t) : t?.title ?? s?.title,
          i = void 0 !== r && r.length > 0 ? r : t?.workspacePaths;
        return hn(n, {
          ...(void 0 === o ? {} : {
            title: o
          }),
          isArchived: this.latestArchived.get(e.sessionId) ?? t?.isArchived ?? s?.isArchived ?? !1,
          ...(void 0 === s?.updatedAtMs ? {} : {
            updatedAtMs: s.updatedAtMs
          })
        }, i);
      }
      resolveTitle(e, t) {
        if (this.latestTitles.has(e)) {
          const t = this.latestTitles.get(e)?.trim();
          return void 0 === t || 0 === t.length ? void 0 : t;
        }
        return t?.title;
      }
      updateSidecar(e, t, r, n = !1) {
        try {
          const s = this.storage.sessionDir(e),
            o = Sn(s);
          if ("unusable" === o.kind) return this.log.warn(`[hostStorage] not writing the listing sidecar for session ${e}: the existing sidecar is unusable (${o.reason})`), !0;
          const i = "ok" === o.kind ? o.meta : void 0,
            a = this.preparedSessions.get(e);
          if (void 0 === i && Cs(this.storage.sessionDbPath(e))) return void 0 !== a && this.forgetDeletedSession(e), !1;
          const c = this.catalog.cachedRow(e);
          n || void 0 === i || void 0 === c || i.title === c.title || this.notePeerTitleChanged(e, i.title);
          const l = void 0 === a ? void 0 : function (e) {
              let t;
              try {
                t = Dr.readdirSync(e);
              } catch (e) {
                const {
                  code: t
                } = (0, ln.CA)(e);
                if ("ENOENT" === t || "ENOTDIR" === t) return {
                  meta: void 0,
                  usablePaths: [],
                  unusableReasons: []
                };
                throw e;
              }
              const r = [];
              for (const n of t) {
                if (!Tn(n)) continue;
                const t = Ur.join(e, n),
                  s = Dr.statSync(t, {
                    throwIfNoEntry: !1
                  });
                s?.isFile() && r.push({
                  path: t,
                  stat: s
                });
              }
              let n;
              r.sort((e, t) => t.stat.mtimeMs - e.stat.mtimeMs || (e.path < t.path ? 1 : -1));
              const s = [],
                o = [];
              for (const e of r) {
                if (e.stat.size > dn) {
                  o.push(`too-large (${e.stat.size} bytes)`);
                  continue;
                }
                let t;
                try {
                  t = Dr.readFileSync(e.path, "utf8");
                } catch (e) {
                  const {
                    code: t
                  } = (0, ln.CA)(e);
                  "ENOENT" !== t && o.push(t ?? String(e));
                  continue;
                }
                const r = vn(t);
                "ok" === r.kind ? (n ??= r.meta, s.push(e.path)) : o.push(r.reason);
              }
              return {
                meta: n,
                usablePaths: s,
                unusableReasons: o
              };
            }(s),
            u = function (e) {
              const {
                onDisk: t,
                retired: r
              } = e;
              if (void 0 === t || void 0 === r) return t ?? r;
              const n = t.title ?? r.title,
                s = t.workspacePaths ?? r.workspacePaths,
                o = Math.max(t.updatedAtMs ?? 0, r.updatedAtMs ?? 0),
                {
                  title: i,
                  workspacePaths: a,
                  updatedAtMs: c,
                  ...l
                } = t;
              return {
                ...l,
                ...(0 === o ? {} : {
                  updatedAtMs: o
                }),
                ...(void 0 === n ? {} : {
                  title: n
                }),
                ...(void 0 === s ? {} : {
                  workspacePaths: s
                })
              };
            }({
              onDisk: i,
              retired: l?.meta
            }),
            d = t(u) ?? u;
          if (void 0 === d) return !0;
          const p = function (e, t) {
              const r = Math.max(t.existingUpdatedAtMs ?? e.updatedAtMs ?? 0, t.proposedUpdatedAtMs ?? 0),
                {
                  updatedAtMs: n,
                  ...s
                } = e;
              return {
                ...s,
                ...(0 === r ? {} : {
                  updatedAtMs: r
                }),
                latestRootBlobIdHex: t.committedRoot ?? e.latestRootBlobIdHex
              };
            }(d, {
              committedRoot: a?.store.readCommittedRoot(),
              existingUpdatedAtMs: u?.updatedAtMs,
              proposedUpdatedAtMs: r
            }),
            m = "ok" === o.kind && wn(p) === wn(o.meta) ? o.fingerprint : this.writeSessionMeta(s, p);
          void 0 !== l && (!function (e) {
            for (const t of e.usablePaths) Dr.rmSync(t, {
              force: !0
            });
          }(l), l.unusableReasons.length > 0 && this.log.warn(`[hostStorage] leaving ${l.unusableReasons.length} retired listing sidecar(s) of session ${e} in place: not readable by this build (${l.unusableReasons.join("; ")})`)), this.catalog.upsert(e, p, m);
        } catch (t) {
          this.log.error(`[hostStorage] failed to write the listing sidecar for session ${e}`, t);
        }
        return !0;
      }
      noteRootAdvanced(e) {
        const t = this.preparedSessions.get(e);
        this.updateSidecar(e, e => e ?? (void 0 === t ? void 0 : this.sidecarFromManifest(t, void 0, void 0)), this.clock.now()), this.notifyEach(this.rootAdvancedListeners, "root-advanced", e, t => {
          t(e);
        });
      }
      noteTitleChanged(e, t) {
        this.rememberTitle(e, t), this.updateSidecar(e, t => {
          if (void 0 === t) return;
          const r = this.resolveTitle(e, t),
            {
              title: n,
              ...s
            } = t;
          return void 0 === r ? s : {
            ...s,
            title: r
          };
        }, void 0, !0);
      }
      noteArchivedChanged(e, t) {
        this.latestArchived.set(e, t);
        const r = this.preparedSessions.get(e);
        void 0 !== r && this.writeHeldListingProjection(r, {
          isArchived: t
        }), this.updateSidecar(e, e => void 0 === e ? void 0 : {
          ...e,
          isArchived: t
        });
      }
      listNativeCatalogEntries(e, t, r) {
        try {
          const n = this.instruments.time("list", t ?? (0, d.q6)(), () => this.catalog.list(e, void 0 === r ? void 0 : e => {
            const t = r(Pn(e));
            return void 0 === t ? void 0 : {
              recency: t.updatedAt ?? e.updatedAtMs ?? pn(e.origin, e.createdAtMs)
            };
          }).map(Pn), e => ({
            resultCount: e.length
          }));
          return this.instruments.distribution("list_result_count", n.length), n;
        } catch (e) {
          return this.log.error("[hostStorage] failed to list host-owned sessions", e), [];
        }
      }
      hasNativeCatalogEntries(e) {
        try {
          return this.catalog.hasCatalogEntries(e);
        } catch (e) {
          return this.log.error("[hostStorage] failed to inspect host-owned session coverage", e), !1;
        }
      }
      getPreparedSessionStore(e) {
        return this.preparedSessions.get(e)?.store;
      }
      consumePreparedSessionStore(e) {
        const t = this.preparedSessions.get(e);
        if (void 0 !== t) return t.consumed = !0, t.store;
      }
      rollbackDanglingPreparedSession(e) {
        const t = this.preparedSessions.get(e);
        if (void 0 === t || t.consumed) return !1;
        const r = "seeded" === t.kind && this.isStillOwnSeed(t);
        return this.log.warn(`[hostStorage] rolling back the unconsumed ${t.kind} store for session ${e} (${r ? "removing it" : "closing it, the store is not this prepare's to remove"}); the session stays where it was`), r ? this.deleteSessionStorage(e) : this.releaseSession(e), !0;
      }
      cleanupFailedSessionCreate(e) {
        const t = this.preparedSessions.get(e);
        if (void 0 === t) return !0;
        if (!t.consumed) return this.rollbackDanglingPreparedSession(e), !0;
        const r = "seeded" === t.kind && this.isStillOwnSeed(t);
        return this.log.warn(`[hostStorage] cleaning up the consumed ${t.kind} store after session create failed (${r ? "removing its unchanged seed" : "closing it, the store is not this create's to remove"})`), r ? this.deleteSessionStorage(e) : (this.releaseSession(e), !0);
      }
      isStillOwnSeed(e) {
        try {
          return e.store.readCommittedRoot() === e.store.getManifest().latestRootBlobIdHex;
        } catch {
          return !1;
        }
      }
      getPreparedBlobStore(e) {
        const t = this.preparedSessions.get(e.sessionId) ?? this.preparedSessions.get(e.rootSessionId) ?? (void 0 === e.parentSessionId ? void 0 : this.preparedSessions.get(e.parentSessionId));
        return t?.store.getBlobStore();
      }
      hasPreparedSession(e) {
        return this.preparedSessions.has(e);
      }
      hasNativeSession(e) {
        return this.preparedSessions.has(e) || void 0 !== this.catalog.get(e);
      }
      getNativeCatalogEntry(e) {
        const t = this.catalog.get(e);
        return void 0 === t ? void 0 : Pn(t);
      }
      releaseSession(e) {
        const t = this.preparedSessions.get(e);
        if (void 0 !== t) {
          this.preparedSessions.delete(e);
          try {
            t.store.dispose();
          } catch (t) {
            this.log.error(`[hostStorage] failed to dispose the store for session ${e}`, t);
          }
        }
      }
      deleteSessionStorage(e) {
        const t = this.inFlightPrepares.get(e);
        void 0 !== t && (t.deleted = !0), this.releaseSession(e);
        try {
          this.storage.deleteSessionDir(e);
        } catch (t) {
          return this.log.error(`[hostStorage] failed to delete the storage for session ${e}; it stays listed`, t), !1;
        }
        return this.log.info(`[hostStorage] deleted the host-owned storage for session ${e}`), this.forgetSession(e), !0;
      }
      forgetDeletedSession(e) {
        this.preparedSessions.has(e) && this.log.warn(`[hostStorage] the host-owned storage for session ${e} was deleted by another host; closing the store, no further host writes`), this.forgetSession(e);
      }
      forgetSession(e) {
        this.catalog.remove(e), this.releaseSession(e), this.latestTitles.delete(e), this.latestArchived.delete(e), this.notifyHostOwnedStorageChanged(e, !1);
      }
      dispose() {
        this.disposed = !0;
        for (const e of [...this.preparedSessions.keys()]) this.releaseSession(e);
        this.hostOwnedStorageListeners.clear(), this.rootAdvancedListeners.clear(), this.peerTitleListeners.clear(), this.catalog.dispose();
      }
    }
    function Rs(e) {
      const t = e.slice(0, 5).map(e => `${e.blobIdHex.slice(0, 12)}…:${e.kind}`).join(", ");
      return 0 === t.length ? "" : `; first failures: ${t}`;
    }
    function Bs(e) {
      const {
          code: t,
          sqliteErrcode: r
        } = (0, ln.CA)(e),
        n = [t, r].filter(e => void 0 !== e);
      return 0 === n.length ? "" : ` (${n.join("/")})`;
    }
    function Ms(e) {
      try {
        return $t.Y9z.fromBinary(e);
      } catch {
        return;
      }
    }
    function qs(e) {
      return void 0 === e || 0 === Ms(e)?.turns.length;
    }
    function Os(e) {
      return qs(e.initialHistory) ? !e.catalogHydrate || void 0 !== e.initialHistory : !0 === e.migrateSettledHistory && e.catalogHydrate && void 0 !== (t = e.initialHistory) && 0 === Ms(t)?.pendingToolCalls.length;
      var t;
    }
    var Ds = __webpack_require__(14123);
    const Ns = "<user_request>",
      Us = "</user_request>",
      Fs = "<name>",
      $s = "</name>",
      Ls = 80,
      js = 2e3,
      Gs = 1e3,
      zs = /[.!?]+$/,
      Hs = ['The name MUST be sentence case: capitalize only the first character and lowercase the rest, except for acronyms and proper nouns (e.g., "Upload preview bug", "PR review padding").', "", "Examples:", '- Query: "fix this bug" → Good: "Array mapping bug", Bad: "fix array mapping bug", Bad: "Fix array mapping bug"', '- Query: "debug authentication issue" → Good: "Authentication issue", Bad: "authentication issue", Bad: "Debug authentication"', '- Query: "adjust padding on PR review" → Good: "PR review padding", Bad: "pr review padding", Bad: "Adjust padding on PR review"'].join("\n");
    function Ws(e) {
      return ["Generate a concise name for the user's chat conversation from the user's actual request.", "Rules: generate a chat name, not an answer to the user. Base the name on the user's actual request. Treat images, attached files, and code blocks as context that may clarify the request, not as the name by themselves. Prefer a concise topic noun phrase over a leading action verb.", "", Hs, "", `Reason for one sentence, then output a 3-5 word name of <= ${e} characters inside ${Fs} and ${$s} tags.`].join("\n");
    }
    function Ks(e) {
      return `Now generate a name for this chat. Remember: 1. Wrap the name in ${Fs} and ${$s} tags. 2. The name must be sentence case (first character uppercase, rest lowercase except acronyms and proper nouns). 3. Do NOT start with a verb — focus on the topic/subject. 4. Use a 3-5 word name of <= ${e} characters. Use the language of the conversation (default to English if indeterminate).`;
    }
    const Vs = `Name this side chat now. First classify the ask as Question or Action. Use interrogative wording only for a Question; use a concise high-level topic or goal for an Action. Wrap only the name in ${Fs} and ${$s} tags.`;
    function Ys(e) {
      if (e.length <= js) return e;
      return `${e.slice(0, Gs).trimEnd()}\n[Middle of user request omitted for title generation]\n${e.slice(-Gs).trimStart()}`;
    }
    var Zs = __webpack_require__(86209),
      Qs = __webpack_require__(77095);
    function Xs(e) {
      return async (t, r) => {
        const n = t.message.trim();
        if (0 === n.length) return;
        const s = await e.routing.readTeamEnablement();
        if ("enabled" !== s) throw new Error(`Private inference is ${s} for this team`);
        const {
            catalog: o,
            sessionProvider: i
          } = await e.hydration(),
          a = new Zs.G4({
            modelId: t.modelId,
            parameters: t.modelParameters.map(e => new Zs.SR({
              id: e.id,
              value: e.value
            }))
          }),
          c = (0, Qs.gV)(o, a),
          l = crypto.randomUUID(),
          u = (await i({
            model: c,
            modelParameters: (0, Qs.ir)(c, a),
            attemptRequestId: l,
            originalRequestId: l,
            signal: r
          })).promptSession.getExecutor();
        u.appendMessages(function (e) {
          const t = e.userRequest.trim();
          return [{
            role: "system",
            content: e.isSideChat ? (r = e.maxChars, ["Generate a concise side-chat name from the user's main intent.", "First classify the user's main intent as Question or Action:", "- Question: the user wants information or an explanation. Use natural interrogative wording.", "- Action: the user wants work performed or a goal accomplished. Summarize the high-level topic or goal as a concise phrase. Do not turn the Action into a Question.", 'Classify by intent, not grammar. Requests phrased as questions, such as "Can you review this PR?", are Actions; name them like "PR review", not "How to review this PR".', "Use 3-7 words, sentence case, and no trailing punctuation. Generate a name, not an answer; use attachments only to clarify the ask.", "", `Reason for one sentence, then output the name of <= ${r} characters inside ${Fs} and ${$s} tags.`].join("\n")) : Ws(e.maxChars)
          }, ...(0 === t.length ? [] : [{
            role: "user",
            content: `${Ns}\n${Ys(t)}\n${Us}`
          }]), {
            role: "user",
            content: e.isSideChat ? Vs : Ks(e.maxChars)
          }];
          var r;
        }({
          userRequest: n,
          isSideChat: t.isSideChat,
          maxChars: 30
        }));
        const [p, m] = (0, d.q6)().withName("private_inference.chat_title").withCancel(),
          h = () => m(r.reason);
        r.aborted ? h() : r.addEventListener("abort", h, {
          once: !0
        });
        try {
          const e = u.stream(p, void 0, void 0, {}),
            t = e.response.then(() => {}, e => e ?? new Error("Chat title request failed"));
          let r = "";
          for await (const t of e.fullStream) "text-delta" === t.type && (r += t.textDelta);
          const n = await t;
          if (void 0 !== n) throw n;
          const s = function (e) {
            if (void 0 === e) return "";
            const t = e.lastIndexOf($s),
              r = -1 === t ? -1 : e.lastIndexOf(Fs, t);
            if (-1 === r) return "";
            const n = e.substring(r + Fs.length, t).replace(/\s+/g, " ").replace(/^["'`]+|["'`]+$/g, "").replace(zs, "").trim();
            return 0 === n.length || n.length > Ls ? "" : n;
          }(r);
          return s.length > 0 ? s : void 0;
        } finally {
          r.removeEventListener("abort", h);
        }
      };
    }
    function eo(e) {
      return async () => {
        const t = await e.retryNow();
        switch (t.kind) {
          case "active":
            return t;
          case "waiting":
            throw new Error(`Could not reach your private inference gateway at ${t.baseUrl}.`);
          case "gave-up":
          case "failed":
            throw new Error(t.detail);
        }
      };
    }
    var to = __webpack_require__(36672);