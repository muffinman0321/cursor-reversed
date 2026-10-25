class Pe {
      constructor(e) {
        this.options = e, this.listeners = new Set(), this.waitCapLogged = !1, this.disposeCtx = (0, d.q6)(), this.snapshot = ce, this.listingSeq = 0, this.appliedSeq = 0, this.pendingWaits = new Set(), this.needsAuthMarks = new Map(), this.needsAuthStreak = 0, this.needsAuthRowsKey = "", this.droppedRowMarks = new Map(), this.withheldDefinitions = new Map(), this.lastExcludedWrappedKeys = new Set(), this.wrappedInputsSeq = 0, this.serializedTail = Promise.resolve(), this.loggedCollisions = new Set(), this.pendingEvents = [], this.notifyScheduled = !1, this.disposed = !1, this.exhaustedGrantKeys = new Set(), this.replacedLeases = [], this.client = e.client ?? (void 0 !== e.transport ? (0, se.UU)(re, e.transport) : void 0), this.listingTtlMs = e.listingTtlMs ?? 3e4, this.listingRetryMs = e.listingRetryMs ?? 5e3, this.listingWaitCapMs = e.listingWaitCapMs, this.serveLastListingOnTtl = !0 === e.serveLastListingOnTtl, this.serveLastListingOnChange = !0 === e.serveLastListingOnChange, this.listingRefusedTtlMs = e.listingRefusedTtlMs ?? 3e5, this.needsAuthBackoffMaxMs = e.needsAuthBackoffMaxMs ?? 3e5, this.now = e.now ?? (() => Date.now()), this.scheduleTimeout = e.scheduleTimeout ?? ((e, t) => {
          const r = setTimeout(e, t);
          return () => clearTimeout(r);
        });
      }
      getPlacementSnapshot() {
        return this.snapshot;
      }
      isPlacementKnown() {
        return void 0 === this.client || void 0 !== this.snapshotAt;
      }
      getListingError() {
        return this.listingError;
      }
      isServerPlaced(e) {
        return this.snapshot.serverPlacedIdentifiers.has(e);
      }
      async refreshPlacements(e) {
        this.resetNeedsAuthBackoff(), await this.ensureSnapshot(e, !0);
        const {
          snapshot: t
        } = await this.ensureWrappedLease(e);
        return t;
      }
      noteGrantChanged(e, t) {
        this.disposed || (this.needsAuthMarks.delete(t), this.markListingStale(), this.grantChangedSinceSeq = this.listingSeq, this.invalidateListing(e));
      }
      async mergeSnapshots(e, t) {
        const {
            snapshot: r,
            lease: s
          } = await this.resolve(e),
          n = this.excludedWrappedKeys(r, await this.wrappedClients(e, s));
        return this.lastExcludedWrappedKeys = n, [...t.filter(e => !n.has(e.serverIdentifier)), ...[...r.rows.values()].map(e => function (e, t) {
          return {
            serverIdentifier: e.serverIdentifier,
            serverName: e.serverName,
            ...e.plugin,
            status: we(e.status),
            tools: ("needsAuth" === e.status ? [] : e.tools).map(e => ({
              name: e.toolName,
              description: e.description,
              inputSchema: e.inputSchema,
              outputSchema: e.outputSchema,
              title: e.title,
              annotations: e.annotations,
              _meta: e._meta
            })),
            resources: [],
            prompts: [],
            instructions: fe(e),
            snapshotGeneration: t
          };
        }(e, this.appliedSeq))];
      }
      async migrateGrantsForServerPlaced(e) {
        return await this.resolve(e), this.pendingGrantMigration() ?? this.runGrantMigration(e);
      }
      pendingGrantMigration() {
        return this.grantMigrationLatest;
      }
      async getTools(e) {
        const {
          snapshot: t,
          lease: r
        } = await this.resolve(e);
        return (await this.buildCatalog(e, t, r)).tools;
      }
      async buildCatalog(e, t, r) {
        const s = await this.wrappedClients(e, r),
          n = this.excludedWrappedKeys(t, s);
        this.lastExcludedWrappedKeys = n;
        const i = (await r.getTools(e)).filter(e => !n.has(e.clientKey)),
          o = await this.wrappedNeedsAuthTools(e, s, n, i),
          a = new Map(),
          c = (e, t) => {
            const r = a.get(e.name);
            if (void 0 === r) return void a.set(e.name, t);
            const s = "ambiguous" === r.kind ? r.tools : [r.tool];
            a.set(e.name, {
              kind: "ambiguous",
              tools: [...s, e]
            });
          };
        for (const e of [...i, ...o]) c(e, {
          kind: "wrapped",
          tool: e,
          providerHost: N(s[e.clientKey])
        });
        const l = [];
        for (const e of t.rows.values()) {
          const t = "needsAuth" === e.status ? [ie({
            serverIdentifier: e.serverIdentifier,
            serverName: e.serverName,
            ...e.plugin
          })] : e.tools;
          for (const r of t) l.push(r), c(r, {
            kind: "server",
            row: e,
            tool: r
          });
        }
        const u = new Set();
        for (const [t, r] of a) {
          if ("ambiguous" !== r.kind) continue;
          u.add(t);
          const s = r.tools.map(e => e.clientKey).sort(),
            n = `${t}\0${s.join("\0")}`;
          this.loggedCollisions.has(n) || (this.loggedCollisions.add(n), Ce.warn(e, "MCP tool name bound on more than one side; withholding it and failing closed on calls", {
            name: t,
            servers: s
          }));
        }
        return {
          tools: [...i, ...o, ...l].filter(e => !u.has(e.name)),
          bindings: a
        };
      }
      async getToolsForServers(e, t) {
        const r = new Set(t);
        return (await this.getTools(e)).filter(e => r.has(e.clientKey));
      }
      async getToolSet(e) {
        const {
            snapshot: t,
            lease: r
          } = await this.resolve(e),
          s = await r.getToolSet(e),
          {
            bindings: n
          } = await this.buildCatalog(e, t, r);
        return {
          execute: async (t, r, o, a) => {
            const c = n.get(t);
            if (void 0 === c || "ambiguous" === c.kind) throw this.resetNeedsAuthBackoff(), this.invalidateListing(e), new i.U$(t, [...n.keys()].filter(e => "ambiguous" !== n.get(e)?.kind));
            if (oe(c.tool)) throw new Error(`${c.tool.toolName} for MCP server "${c.tool.clientKey}" is an interactive authentication step handled by the agent loop, not a callable tool`);
            if ("wrapped" === c.kind) return this.callWrapped(e, c, o, () => s.execute(t, r, o, a));
            try {
              return await this.callServerPlaced(e, c.row, c.tool.name, r, o, a?.createProvider(c.row.serverName, c.tool.toolName, o));
            } catch (t) {
              if (!function (e) {
                return e instanceof Error && "PlacementRoutingNotDialedError" === e.name;
              }(t)) throw t;
              return this.recoverFromNotDialed(e, t, c.row, c.tool, r, o, a);
            }
          }
        };
      }
      async recoverFromNotDialed(e, t, r, s, n, i, o) {
        const {
          serverIdentifier: a
        } = r;
        Ce.info(e, "Routed MCP call refused as not dialed; dropping the row and re-listing placement", {
          serverIdentifierHash: M(a),
          placement: t.placement,
          toolCallId: i
        }), this.dropRow(a), this.needsAuthMarks.delete(a);
        const {
          landed: c
        } = await this.relistNow(e);
        if (c && this.snapshot.rows.has(a)) throw t;
        const {
            snapshot: l,
            lease: u
          } = await this.ensureWrappedLease(e),
          {
            bindings: d
          } = await this.buildCatalog(e, l, u),
          h = this.localKeysForRow(r, await this.wrappedClients(e, u)),
          p = [...d.values()].find(e => "wrapped" === e.kind && !oe(e.tool) && h.has(e.tool.clientKey) && e.tool.toolName === s.toolName);
        if (void 0 !== p) {
          Ce.info(e, "Retrying refused MCP call through the wrapped lease", {
            serverIdentifierHash: M(a),
            toolCallId: i
          });
          const t = await u.getToolSet(e);
          return this.callWrapped(e, p, i, () => t.execute(p.tool.name, n, i, o));
        }
        const f = [...d.values()].find(e => "wrapped" === e.kind && oe(e.tool) && h.has(e.tool.clientKey));
        if (void 0 !== f) throw new Error(`MCP server "${a}" now runs on this machine and requires authentication here; call ${f.tool.name} to sign in locally, then retry.`);
        if (!c) throw new Error(`MCP server "${a}" is no longer dialed by Cursor's servers and its placement is still being re-listed; retry "${s.name}" on the next turn.`);
        throw new Error(`MCP server "${a}" now runs on this machine; its tools are listed from this machine on the next turn, and "${s.name}" is not among them yet.`);
      }
      localKeysForRow(e, t) {
        const r = new Set([e.serverIdentifier, e.rowServerIdentifier]);
        if (void 0 === e.normalizedUrl) return r;
        for (const [s, n] of Object.entries(t)) {
          const t = n.config;
          le(void 0 !== t && "url" in t ? t.url : void 0) === e.normalizedUrl && r.add(s);
        }
        return r;
      }
      async relistNow(e) {
        this.markListingStale();
        const {
          landed: t
        } = await this.awaitListingBounded(e, this.startOrJoinListing(e), "refusal");
        return {
          landed: t
        };
      }
      markListingStale() {
        this.staleSinceSeq = this.listingSeq, this.resetNeedsAuthBackoff();
      }
      resetNeedsAuthBackoff() {
        this.needsAuthStreak = 0, this.needsAuthRowsKey = "";
      }
      noteNeedsAuthRows(e, t) {
        if (void 0 !== this.staleSinceSeq && t <= this.staleSinceSeq) return;
        const r = [...e.rows.values()].filter(e => "needsAuth" === e.status).map(e => e.serverIdentifier).sort().join("\0");
        "" !== r ? (this.needsAuthStreak = r === this.needsAuthRowsKey ? this.needsAuthStreak + 1 : 1, this.needsAuthRowsKey = r) : this.resetNeedsAuthBackoff();
      }
      needsAuthBackoffTtlMs() {
        return this.needsAuthStreak <= 1 || this.listingTtlMs >= this.needsAuthBackoffMaxMs ? this.listingTtlMs : Math.min(this.listingTtlMs * 2 ** (this.needsAuthStreak - 1), this.needsAuthBackoffMaxMs);
      }
      onWrappedChange(e, t, r) {
        if (void 0 === this.snapshotAt) return;
        const s = r?.serverIdentifiers;
        void 0 !== s && s.some(e => this.snapshot.serverPlacedIdentifiers.has(e) || this.lastExcludedWrappedKeys.has(e) || this.withheldDefinitions.has(e)) ? this.relistForWrappedChange(e) : void 0 === s && r?.reason === ee.Jdl.Status || this.readWrappedInputs(e, t, "change");
      }
      relistForWrappedChange(e) {
        this.markListingStale(), this.invalidateListing(e, this.listingRetryMs);
      }
      readWrappedInputs(e, t, r) {
        const s = ++this.wrappedInputsSeq;
        (async function (e, t) {
          const r = await t.getClients(e),
            s = new Map();
          return await Promise.all(Object.entries(r).map(async ([t, r]) => {
            const n = function (e) {
              const t = void 0 !== e && "url" in e ? e.url.trim() : void 0;
              return void 0 !== t && /^https?:\/\//i.test(t) ? t : void 0;
            }(r.config);
            if (void 0 === n) return;
            const i = await async function (e, t) {
                try {
                  const r = await t.getState(e);
                  return "requires_authentication" === r.kind || "error" === r.kind ? r.kind : "";
                } catch {
                  return "unreadable";
                }
              }(e, r),
              o = (0, l.createHash)("sha256").update(JSON.stringify([(a = r.config, JSON.stringify(a, (e, t) => null === t || "object" != typeof t || Array.isArray(t) ? t : Object.fromEntries(Object.entries(t).sort(([e], [t]) => e < t ? -1 : e > t ? 1 : 0)))), i])).digest("hex");
            var a;
            s.set(t, {
              url: n,
              inputs: o
            });
          })), s;
        })(e, t).then(n => {
          const i = this.wrapped;
          if (this.disposed || i?.lease !== t) return;
          const o = this.wrappedInputs;
          if (void 0 !== o && o.seq > s) return;
          const a = {
            rows: n,
            placementKnown: i.placementKnown,
            snapshots: [this.snapshot, i.snapshot],
            seq: s
          };
          this.wrappedInputs = a;
          const c = void 0 === o ? "change" === r : o.placementKnown === a.placementKnown && function (e, t) {
            const r = [...e.snapshots, ...t.snapshots],
              s = new Set([...e.rows.keys(), ...t.rows.keys()]);
            for (const n of s) {
              const s = e.rows.get(n),
                i = t.rows.get(n);
              if (s?.inputs === i?.inputs) continue;
              const o = i?.url ?? s?.url,
                a = r.map(e => me(e, {
                  identifier: n,
                  url: o
                }));
              if (a.every(e => e === a[0])) return !0;
            }
            return !1;
          }(o, a);
          c && this.relistForWrappedChange(e);
        }, s => {
          this.disposed || this.wrapped?.lease !== t || "build" === r || (Ce.warn(e, "Wrapped lease clients unavailable after a change; re-listing", {
            error: s
          }), this.relistForWrappedChange(e));
        });
      }
      dropRow(e) {
        this.droppedRowMarks.set(e, this.listingSeq);
        const t = ve(this.snapshot, e);
        t !== this.snapshot && this.applySnapshot(t, !1);
      }
      invalidateListing(e, t = 0) {
        if (void 0 === this.client || this.disposed) return;
        const r = this.now();
        this.inListingBackoff(r) || t > 0 && void 0 !== this.snapshotAt && r - this.snapshotAt < t || this.startOrJoinListing(e);
      }
      async getClients(e) {
        const {
            snapshot: t,
            lease: r
          } = await this.resolve(e),
          s = await r.getClients(e),
          n = this.excludedWrappedKeys(t, s),
          i = {};
        for (const [e, t] of Object.entries(s)) n.has(e) || (i[e] = t);
        for (const e of t.rows.values()) i[e.serverIdentifier] = this.createServerPlacedClient(e);
        for (const [e, t] of this.withheldDefinitions) i[e] ??= this.createWithheldClient(t);
        return i;
      }
      async getClient(e, t) {
        const {
            snapshot: r,
            lease: s
          } = await this.resolve(e),
          n = r.rows.get(t) ?? [...r.rows.values()].find(e => e.rowServerIdentifier === t && e.accountLabel === ae);
        if (void 0 !== n) return this.createServerPlacedClient(n);
        if (r.serverPlacedIdentifiers.has(t)) return;
        const i = this.withheldDefinitions.get(t);
        if (void 0 !== i) return this.createWithheldClient(i);
        const o = await s.getClient(e, t);
        return void 0 !== o && this.excludedWrappedKeys(r, {
          [t]: o
        }).has(t) ? void 0 : o;
      }
      excludedWrappedKeys(e, t) {
        const r = new Set();
        for (const [s, n] of Object.entries(t)) {
          const t = n.config;
          me(e, {
            identifier: s,
            url: void 0 !== t && "url" in t ? t.url : void 0
          }) && r.add(s);
        }
        for (const t of e.serverPlacedIdentifiers) r.add(t);
        return r;
      }
      async wrappedClients(e, t) {
        try {
          return await t.getClients(e);
        } catch (t) {
          return Ce.warn(e, "Wrapped MCP lease getClients failed", {
            error: t
          }), {};
        }
      }
      createWithheldClient(e) {
        const t = this.listingError?.error,
          r = t instanceof Error ? t.message : void 0 === t ? "" : String(t);
        return new Ie(e.identifier, `MCP server "${e.identifier}" is not connected: its placement is unknown because ListMcpTools failed` + (r ? ` (${r})` : "") + ". It will connect once the backend answers.");
      }
      async getInstructions(e) {
        const {
            snapshot: t,
            lease: r
          } = await this.resolve(e),
          s = this.excludedWrappedKeys(t, await this.wrappedClients(e, r)),
          n = [...t.rows.values()].flatMap(e => {
            const t = fe(e);
            return void 0 === t ? [] : [new te.I0({
              serverIdentifier: e.serverIdentifier,
              serverName: e.serverName,
              instructions: t
            })];
          });
        return [...(await r.getInstructions(e)).filter(e => !s.has(e.serverIdentifier)), ...n];
      }
      onDidChange(e) {
        return this.listeners.add(e), {
          dispose: () => {
            this.listeners.delete(e);
          }
        };
      }
      dispose() {
        if (!this.disposed) {
          this.disposed = !0, this.listeners.clear();
          for (const e of [...this.pendingWaits]) e("capped");
          this.serialized(async () => {
            const e = this.wrapped;
            this.wrapped = void 0, void 0 !== e && (e.subscription.dispose(), await this.disposeWrappedLease(e.lease));
          });
        }
      }
      serialized(e) {
        const t = this.serializedTail.then(e, e);
        return this.serializedTail = t.then(() => {}, () => {}), t;
      }
      async resolve(e) {
        this.assertNotDisposed(), await this.ensureSnapshot(e, !1);
        const {
          snapshot: t,
          lease: r
        } = await this.ensureWrappedLease(e);
        return {
          snapshot: t,
          lease: r
        };
      }
      assertNotDisposed() {
        if (this.disposed) throw new Error("PlacementRoutingMcpProvider has been disposed");
      }
      listingDue(e) {
        if (this.inListingBackoff(e)) return !1;
        if (void 0 === this.snapshotAt || void 0 !== this.staleSinceSeq) return !0;
        if (void 0 !== this.listingError) return !0;
        if (void 0 !== this.refusedAt) return e - this.snapshotAt >= this.listingRefusedTtlMs;
        const t = this.needsAuthMarks.size > 0 ? Math.min(this.listingTtlMs, this.listingRetryMs) : this.needsAuthBackoffTtlMs();
        return e - this.snapshotAt >= t;
      }
      inListingBackoff(e) {
        const t = this.listingError;
        return !(void 0 === t || e - t.failedAt >= this.listingRetryMs) && (void 0 === this.staleSinceSeq || t.requestSeq > this.staleSinceSeq);
      }
      ensureSnapshot(e, t) {
        if (void 0 === this.client) return Promise.resolve(this.snapshot);
        if (t) return this.startOrJoinListing(e).done.then(() => this.snapshot);
        if (!this.listingDue(this.now())) return Promise.resolve(this.snapshot);
        const r = this.startOrJoinListing(e),
          s = void 0 === this.snapshotAt ? "cold" : void 0 !== this.staleSinceSeq ? "change" : void 0;
        return void 0 === s && this.serveLastListingOnTtl ? Promise.resolve(this.snapshot) : "change" === s && this.serveLastListingOnChange && void 0 === this.grantChangedSinceSeq ? (this.recordListingWait(e, this.now(), s, "served_last"), Promise.resolve(this.snapshot)) : this.awaitListingBounded(e, r, s ?? "cold").then(({
          snapshot: e
        }) => e);
      }
      awaitListingBounded(e, t, r) {
        const s = this.now(),
          n = this.listingWaitCapMs;
        return new Promise(i => {
          let o,
            a = !1;
          const c = t => {
            a || (a = !0, o?.(), this.pendingWaits.delete(c), this.disposed || this.recordListingWait(e, s, r, t), i({
              snapshot: this.snapshot,
              landed: "listed" === t
            }));
          };
          this.pendingWaits.add(c), void 0 !== n && (o = this.scheduleTimeout(() => c("capped"), n)), t.done.then(() => c(this.appliedSeq >= t.seq ? "listed" : "failed"));
        });
      }
      recordListingWait(e, t, r, s) {
        "capped" !== s || this.waitCapLogged || (this.waitCapLogged = !0, Ce.warn(e, "ListMcpTools did not answer within the read wait cap; proceeding on the last listing", {
          waitCapMs: this.listingWaitCapMs,
          trigger: r,
          placementKnown: void 0 !== this.snapshotAt,
          rowsRetained: this.snapshot.rows.size
        })), function (e) {
          if (void 0 !== e.metrics) try {
            e.metrics.distribution({
              stat: "mcp_tool.placement_listing.wait_ms",
              value: e.waitedMs,
              tags: {
                trigger: e.trigger,
                outcome: e.outcome
              }
            });
          } catch (t) {
            P.warn(e.ctx, "MCP placement listing wait metrics sink threw", {
              error: t
            });
          }
        }({
          ctx: e,
          metrics: this.options.metrics,
          waitedMs: this.now() - t,
          trigger: r,
          outcome: s
        });
      }
      startOrJoinListing(e) {
        const t = this.snapshotInFlight;
        if (void 0 !== t && (void 0 === this.staleSinceSeq || t.seq > this.staleSinceSeq)) return t;
        const r = this.client;
        if (void 0 === r) return {
          seq: this.listingSeq,
          done: Promise.resolve()
        };
        const s = ++this.listingSeq,
          n = (async () => {
            try {
              const e = await r.listMcpTools(new a.DY({
                serverIdentifiers: [],
                mcpConfigJson: this.options.mcpConfigJson
              }));
              if (this.disposed || s <= this.appliedSeq) return;
              const t = this.withoutStaleDroppedRows(this.preserveNewerNeedsAuthMarks(function (e) {
                  const t = new Map(),
                    r = new Set(),
                    s = new Set();
                  for (const n of e.servers) {
                    if (n.placement !== a.tf.SERVER) continue;
                    if (0 === n.serverIdentifier.length) continue;
                    const e = pe(n);
                    t.set(e.serverIdentifier, e), r.add(e.serverIdentifier), r.add(e.rowServerIdentifier), void 0 !== e.normalizedUrl && s.add(e.normalizedUrl);
                  }
                  return {
                    rows: t,
                    serverPlacedIdentifiers: r,
                    serverPlacedUrls: s
                  };
                }(e), s), s),
                n = void 0 === this.snapshotAt;
              this.listingError = void 0, this.waitCapLogged = !1, this.refusedAt = void 0, this.noteNeedsAuthRows(t, s), this.snapshotAt = this.now(), this.appliedSeq = s, this.clearMarksAnsweredBy(s), this.applySnapshot(t, n);
            } catch (t) {
              if (s <= this.appliedSeq) return;
              if (!this.disposed && function (e) {
                if (e instanceof f.T) return e.code === p.C.PermissionDenied;
                if (!(e instanceof Error) || "ConnectError" !== e.name) return !1;
                const t = e.code;
                return t === p.C.PermissionDenied || "PermissionDenied" === t;
              }(t)) {
                const t = this.withoutStaleDroppedRows(this.preserveNewerNeedsAuthMarks(ce, s), s),
                  r = void 0 === this.snapshotAt;
                return this.listingError = void 0, this.waitCapLogged = !1, this.resetNeedsAuthBackoff(), this.snapshotAt = this.now(), this.refusedAt = this.snapshotAt, this.appliedSeq = s, this.clearMarksAnsweredBy(s), Ce.info(e, "ListMcpTools refused: hosted MCP is not enabled for this account", {
                  rowsReleased: this.snapshot.rows.size
                }), void this.applySnapshot(t, r);
              }
              this.listingError = {
                error: t,
                failedAt: this.now(),
                requestSeq: s
              }, Ce.warn(e, "ListMcpTools failed", {
                error: t,
                placementKnown: void 0 !== this.snapshotAt,
                rowsRetained: this.snapshot.rows.size
              });
            } finally {
              this.snapshotInFlight?.seq === s && (this.snapshotInFlight = void 0);
            }
          })(),
          i = {
            seq: s,
            done: n
          };
        return this.snapshotInFlight = i, i;
      }
      clearMarksAnsweredBy(e) {
        void 0 !== this.staleSinceSeq && e > this.staleSinceSeq && (this.staleSinceSeq = void 0), void 0 !== this.grantChangedSinceSeq && e > this.grantChangedSinceSeq && (this.grantChangedSinceSeq = void 0);
      }
      preserveNewerNeedsAuthMarks(e, t) {
        let r = e;
        for (const [s, n] of this.needsAuthMarks) !e.rows.has(s) || t > n ? this.needsAuthMarks.delete(s) : r = ge(r, s, "needsAuth");
        return r;
      }
      withoutStaleDroppedRows(e, t) {
        let r = e;
        for (const [e, s] of this.droppedRowMarks) t > s ? this.droppedRowMarks.delete(e) : r = ve(r, e);
        return r;
      }
      applySnapshot(e, t) {
        const r = this.snapshot;
        if (this.snapshot = e, t) return void this.scheduleNotify({
          reason: ee.Jdl.Snapshots
        });
        if (Se(r) !== Se(e)) return void this.scheduleNotify({
          reason: ee.Jdl.Snapshots
        });
        const s = function (e, t) {
          const r = new Set();
          for (const [s, n] of t.rows) {
            const t = e.rows.get(s);
            void 0 !== t && Ee(t) === Ee(n) || r.add(s);
          }
          for (const s of e.rows.keys()) t.rows.has(s) || r.add(s);
          return [...r];
        }(r, e);
        s.length > 0 && this.scheduleNotify({
          serverIdentifiers: s,
          reason: ee.Jdl.Snapshots
        });
      }
      wrappedLeaseKey(e, t) {
        return `${t ? "known" : "unknown"}|${Se(e)}`;
      }
      async ensureWrappedLease(e) {
        for (;;) {
          this.assertNotDisposed();
          const t = this.snapshot,
            r = this.wrapped;
          if (void 0 !== r && r.key === this.wrappedLeaseKey(t, this.isPlacementKnown())) return {
            snapshot: t,
            lease: r.lease
          };
          await this.serialized(() => this.rebuildWrappedLeaseIfStale(e));
        }
      }
      async rebuildWrappedLeaseIfStale(e) {
        this.assertNotDisposed();
        const t = this.snapshot,
          r = this.isPlacementKnown(),
          s = this.wrappedLeaseKey(t, r);
        void 0 !== this.wrapped && this.wrapped.key === s || (await this.buildWrappedLease(e, t, s, r));
      }
      async buildWrappedLease(e, t, r, s) {
        const n = new Map(),
          i = await this.options.createWrappedLease(e, {
            placementKnown: s,
            serverPlacedIdentifiers: t.serverPlacedIdentifiers,
            serverPlacedUrls: t.serverPlacedUrls,
            includeDefinition: e => "http" !== e.kind || s ? !me(t, e) : (n.set(e.identifier, e), !1)
          });
        if (this.disposed) throw this.disposeWrappedLease(i), new Error("PlacementRoutingMcpProvider has been disposed");
        const o = i.onDidChange(t => {
            this.scheduleNotify(t), this.onWrappedChange(e, i, t);
          }),
          a = this.wrapped;
        return this.wrapped = {
          lease: i,
          key: r,
          placementKnown: s,
          snapshot: t,
          subscription: o
        }, this.withheldDefinitions = n, this.readWrappedInputs(e, i, "build"), void 0 !== a && (a.subscription.dispose(), this.replacedLeases.push({
          lease: a.lease,
          disposal: this.disposeWrappedLease(a.lease)
        })), s && !0 === this.options.grantMigration?.migrationEnabled && t.rows.size > 0 && this.runGrantMigration(e).catch(t => {
          Ce.warn(e, "Automatic MCP grant migration pass failed", {
            error: t
          });
        }), i;
      }
      runGrantMigration(e) {
        const t = this.options.grantMigration;
        if (void 0 === t || !t.migrationEnabled || void 0 === this.client) return Promise.resolve([]);
        if (void 0 !== this.grantMigrationQueued) return this.grantMigrationQueued;
        const r = this.client,
          s = this.serialized(() => (this.grantMigrationQueued === s && (this.grantMigrationQueued = void 0), this.disposed ? Promise.resolve([]) : this.executeGrantMigrationPass(e, t, r)));
        return this.grantMigrationQueued = s, this.grantMigrationLatest = s, s.then(() => this.forgetGrantMigration(s), () => this.forgetGrantMigration(s)), s;
      }
      forgetGrantMigration(e) {
        this.grantMigrationQueued === e && (this.grantMigrationQueued = void 0), this.grantMigrationLatest === e && (this.grantMigrationLatest = void 0);
      }
      async executeGrantMigrationPass(e, t, r) {
        const s = this.snapshot;
        if (!(void 0 !== this.wrapped && this.wrapped.key === this.wrappedLeaseKey(s, this.isPlacementKnown())) || 0 === s.rows.size) return [];
        const n = await t.listLocalGrants(e),
          i = await async function (e, t) {
            const r = [],
              s = t.migrationEnabled ? Y(t.serverPlacedRows, t.grants) : void 0;
            for (const n of t.grants) {
              if (void 0 === s) {
                r.push({
                  ref: n,
                  outcome: {
                    kind: "skipped",
                    reason: "migration_disabled"
                  }
                });
                continue;
              }
              const i = s.get(n) ?? {
                skipped: "not_server_placed"
              };
              if ("skipped" in i) {
                "url_mismatch" === i.skipped && X.warn(e, "MCP grant not migrated: local definition names a server-placed row but dials a different URL", {
                  serverIdentifierHash: M(n.serverIdentifier)
                }), r.push({
                  ref: n,
                  outcome: {
                    kind: "skipped",
                    reason: i.skipped
                  }
                });
                continue;
              }
              const o = await Z(t, n, i.row);
              "rpc_failed" === o.kind || "disconnect_failed" === o.kind ? X.warn(e, "MCP grant migration step failed; keeping the local record", {
                serverIdentifierHash: M(n.serverIdentifier),
                step: o.kind,
                error: o.error
              }) : X.info(e, "MCP grant migration outcome", {
                serverIdentifierHash: M(n.serverIdentifier),
                outcome: o.kind,
                ...("reason" in o ? {
                  reason: o.reason
                } : {})
              }), r.push({
                ref: n,
                outcome: o
              });
            }
            return r;
          }(e, {
            migrationEnabled: !0,
            client: r,
            store: t.store,
            grants: n,
            serverPlacedRows: [...s.rows.values()],
            disconnect: async () => {
              if (!(await this.settleReplacedLeases())) throw new Error("a replaced wrapped MCP lease did not dispose cleanly; the grant may still be in local use");
            },
            stillServerPlaced: e => {
              const t = this.snapshot.rows.get(e.serverIdentifier);
              return void 0 !== t && t.normalizedUrl === e.normalizedUrl;
            },
            exhausted: this.exhaustedGrantKeys
          });
        return i.some(e => "migrated" === e.outcome.kind || "server_copy_kept" === e.outcome.kind) && !this.disposed && (await this.ensureSnapshot(e, !0)), i;
      }
      async settleReplacedLeases() {
        for (;;) {
          const e = [...this.replacedLeases];
          if (0 === e.length) return !0;
          const t = new Set();
          if (await Promise.all(e.map(async e => {
            let r = await e.disposal;
            r || (e.disposal = this.disposeWrappedLease(e.lease), r = await e.disposal), r && t.add(e);
          })), this.replacedLeases = this.replacedLeases.filter(e => !t.has(e)), !e.every(e => t.has(e))) return !1;
        }
      }
      async disposeWrappedLease(e) {
        try {
          return await e.dispose?.(), !0;
        } catch (e) {
          return Ce.warn(this.disposeCtx, "Wrapped MCP lease dispose failed", {
            error: e
          }), !1;
        }
      }
      scheduleNotify(e) {
        this.disposed || (this.pendingEvents.push(e), this.notifyScheduled || (this.notifyScheduled = !0, queueMicrotask(() => {
          if (this.notifyScheduled = !1, this.disposed) return;
          const e = function (e) {
            let t,
              r = !1;
            const s = new Set();
            for (const n of e) if (t ??= n?.reason, (0, ee._1u)(n)) r = !0;else for (const e of n?.serverIdentifiers ?? []) s.add(e);
            return r ? void 0 === t ? void 0 : {
              reason: t
            } : {
              serverIdentifiers: [...s],
              reason: t
            };
          }(this.pendingEvents);
          this.pendingEvents = [];
          for (const t of this.listeners) try {
            t(e);
          } catch (e) {
            Ce.warn(this.disposeCtx, "MCP lease change listener threw", {
              error: e
            });
          }
        })));
      }
      async wrappedNeedsAuthTools(e, t, r, s) {
        const n = new Set(s.map(e => e.clientKey)),
          i = [];
        for (const [s, o] of Object.entries(t)) if (!n.has(s) && !r.has(s)) try {
          "requires_authentication" === (await o.getState(e)).kind && i.push(ie({
            serverIdentifier: s,
            serverName: o.serverName,
            plugin: o.plugin,
            marketplace: o.marketplace,
            pluginId: o.pluginId,
            marketplaceId: o.marketplaceId
          }));
        } catch {}
        return i;
      }
      createServerPlacedClient(e) {
        return new ye(e, (e, t, r, s, n, i) => this.callServerPlaced(e, t, r, s, n, i));
      }
      async callWrapped(e, t, r, s) {
        const n = this.now();
        let i = "error",
          o = "none";
        try {
          const e = await s();
          return i = A(e), e;
        } catch (e) {
          throw i = J(e), o = L(e), e;
        } finally {
          B({
            ctx: e,
            metrics: this.options.metrics,
            placement: "client",
            caller: q(this.options.caller, e),
            providerHost: t.providerHost,
            serverIdentifier: t.tool.clientKey,
            toolCallId: r ?? "",
            conversationId: _(e),
            outcome: i,
            reason: o,
            durationMs: this.now() - n,
            elicitationCount: 0
          });
        }
      }
      async callServerPlaced(e, t, r, s, n, i) {
        if (void 0 === this.client) throw new Error(`MCP server "${t.serverIdentifier}" is server-placed but this host has no McpToolService transport`);
        const o = q(this.options.caller, e),
          u = _(e),
          d = new a.aB({
            serverIdentifier: t.serverIdentifier,
            toolName: r,
            args: c.Struct.fromJson(s),
            accountKey: t.accountLabel,
            toolCallId: n ?? "",
            conversationId: u,
            caller: o,
            deviceTag: this.options.deviceTag ?? "",
            clientApproved: this.options.clientApproved ?? !0,
            mcpConfigJson: this.options.mcpConfigJson
          }),
          p = (0, l.randomUUID)(),
          m = this.now();
        let g,
          w = "error",
          S = 0,
          I = 0;
        try {
          const r = await async function (e) {
            const t = e.request.serverIdentifier,
              r = new AbortController(),
              s = new Map();
            let n;
            for (let i = 0;; i++) {
              let o = 0;
              try {
                const t = void 0 === e.requestId ? e.client.callMcpTool(e.request) : e.client.callMcpTool(e.request, {
                  headers: {
                    "x-request-id": e.requestId
                  }
                });
                for await (const i of t) {
                  o += 1;
                  const t = i;
                  switch (t.event.case) {
                    case "progress":
                      {
                        const r = t.event.value;
                        e.onProgress?.({
                          progress: r.progress,
                          total: r.total,
                          message: r.message
                        });
                        break;
                      }
                    case "elicitationRequest":
                      {
                        e.onElicitationRequest?.();
                        const n = t.event.value.requestId,
                          i = new AbortController();
                        s.set(n, i), K({
                          ctx: e.ctx,
                          client: e.client,
                          toolCallId: e.request.toolCallId,
                          request: t.event.value,
                          elicitationProvider: e.elicitationProvider,
                          signal: AbortSignal.any([r.signal, i.signal])
                        }).finally(() => {
                          s.get(n) === i && s.delete(n);
                        }).catch(() => {});
                        break;
                      }
                    case "elicitationClosed":
                      s.get(t.event.value.requestId)?.abort(), s.delete(t.event.value.requestId);
                      break;
                    case "outcome":
                      n = t.event.value;
                  }
                }
                break;
              } catch (n) {
                const a = 0 === o ? v(n) : void 0,
                  c = void 0 === a ? void 0 : O[i];
                if (void 0 !== a && void 0 !== c) {
                  U.info(e.ctx, "Resending a CallMcpTool request that never left this machine", {
                    serverIdentifier: t,
                    toolCallId: e.request.toolCallId,
                    ...(void 0 === e.requestId ? {} : {
                      requestId: e.requestId
                    }),
                    attempt: i + 1,
                    errorCode: a,
                    delayMs: c
                  }), e.onNotSentRetry?.({
                    attempt: i + 1,
                    errorCode: a
                  }), await (e.sleep ?? H)(c);
                  continue;
                }
                throw r.abort(), U.warn(e.ctx, "CallMcpTool stream failed", {
                  serverIdentifier: t,
                  toolCallId: e.request.toolCallId,
                  ...(void 0 === e.requestId ? {} : {
                    requestId: e.requestId
                  }),
                  openElicitations: s.size,
                  notSentRetries: i,
                  error: n
                }), n;
              }
            }
            if (r.abort(), void 0 === n) throw e.onFailureReason?.("stream_no_outcome"), new Error(`CallMcpTool stream for MCP server "${t}" ended without an outcome`);
            const i = x(n);
            return "none" !== i && e.onFailureReason?.(i), G(t, n);
          }({
            ctx: e,
            client: this.client,
            request: d,
            elicitationProvider: i,
            requestId: p,
            onFailureReason: e => {
              g = e;
            },
            onNotSentRetry: ({
              attempt: e
            }) => {
              I = e;
            },
            sleep: e => new Promise(t => {
              this.scheduleTimeout(t, e);
            }),
            onProgress: r => {
              Ce.debug(e, "CallMcpTool progress", {
                serverIdentifier: t.serverIdentifier,
                toolCallId: n,
                progress: r.progress,
                total: r.total,
                messageLength: r.message?.length ?? 0
              });
            },
            onElicitationRequest: () => {
              S += 1;
            }
          });
          return w = A(r), r;
        } catch (e) {
          throw w = J(e), g ??= L(e), function (e) {
            if (!(e.error instanceof f.T) || void 0 === e.metrics?.increment) return;
            const t = (0, h.jLK)({
              transport: (0, h.sfL)({
                url: e.serverUrl
              }),
              notSent: void 0 !== v(e.error),
              code: D(e.error.code)
            });
            try {
              e.metrics.increment({
                stat: h.fz,
                tags: {
                  error_class: t.error_class,
                  error_code: t.error_code,
                  transport: t.transport
                }
              });
            } catch {}
          }({
            metrics: this.options.metrics,
            error: e,
            serverUrl: t.url
          }), y(e) && this.markNeedsAuth(t.serverIdentifier), e;
        } finally {
          B({
            ctx: e,
            metrics: this.options.metrics,
            placement: "server",
            caller: o,
            providerHost: T(t),
            serverIdentifier: t.serverIdentifier,
            toolCallId: n ?? "",
            conversationId: u,
            outcome: w,
            reason: g ?? "none",
            requestId: p,
            durationMs: this.now() - m,
            elicitationCount: S,
            notSentRetries: I
          });
        }
      }
      markNeedsAuth(e) {
        this.resetNeedsAuthBackoff(), this.needsAuthMarks.set(e, this.listingSeq);
        const t = ge(this.snapshot, e, "needsAuth");
        t !== this.snapshot && (this.snapshot = t, this.scheduleNotify({
          serverIdentifiers: [e],
          reason: ee.Jdl.Status
        }));
      }
    }