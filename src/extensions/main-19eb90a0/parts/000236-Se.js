class Se {
        constructor(e) {
          this.rejectedInstalls = new Map(), this.claimed = new Set(), this.reportedWriteFailures = new Map(), this.serveListeners = new Set(), this.writeFailureListeners = new Set(), this.saidClientUnordered = !1, this.live = new Map(), this.composed = new Set(), this.loadListeners = new Set(), this.revertListeners = new Set(), this.lostHostListeners = new Set(), this.pendingReverts = [], this.loadingGenerations = new Set(), this.completedHere = new Set(), this.options = {
            ...e,
            log: fe(e)
          }, this.guard = new $({
            rootDir: e.rootDir,
            clientVersion: e.clientVersion,
            log: this.options.log,
            now: e.now ?? Date.now,
            isProcessAlive: e.isProcessAlive ?? x,
            onWriteFailed: (e, t) => this.reportWriteFailure(e, t)
          });
        }
        onDidRevert(e) {
          return this.revertListeners.add(e), () => this.revertListeners.delete(e);
        }
        onDidLoseHost(e) {
          return this.lostHostListeners.add(e), () => this.lostHostListeners.delete(e);
        }
        tell(e, t, r) {
          for (const n of e) try {
            n(t);
          } catch (e) {
            this.options.log(`${r} not reported: ${(0, l.g)(e)}`);
          }
        }
        reportLostHosts() {
          const e = this.guard.lostHosts(),
            t = 0 === e.length ? void 0 : this.readChannel();
          for (const r of e) {
            this.options.log(`extension host pid ${r.pid} died while ${"evaluate" === r.phase ? "evaluating" : "running a first turn on"} ${me(r.generation)}`);
            const e = this.installedSequence(o.join(this.versionsDir, r.generation));
            this.tell(this.lostHostListeners, {
              ...r,
              channel: t,
              sequence: e
            }, `lost host ${r.pid}`);
          }
        }
        static shared(e) {
          const t = o.resolve(e.rootDir);
          let r = we.get(t);
          return void 0 === r && (r = new Se(e), we.set(t, r)), r;
        }
        get rootDir() {
          return this.options.rootDir;
        }
        get versionsDir() {
          return o.join(this.options.rootDir, "versions");
        }
        get currentPointerPath() {
          return o.join(this.options.rootDir, "current");
        }
        onDidLoad(e) {
          return this.loadListeners.add(e), () => this.loadListeners.delete(e);
        }
        reportLoad(e) {
          this.tell(this.loadListeners, e, `load of ${me(e.module.generation)}`);
        }
        onDidServe(e) {
          return this.serveListeners.add(e), () => this.serveListeners.delete(e);
        }
        servedNow() {
          return this.lastServe;
        }
        onDidFailToWrite(e) {
          return this.writeFailureListeners.add(e), () => this.writeFailureListeners.delete(e);
        }
        reportServe(e, t, r, n) {
          this.servedFor = t, "not_installed" !== t && "not_claimed" !== t && (this.reportedNotInstalled = void 0);
          const s = "current" === t || "kill_switch" === t ? this.pointerChangedAt : void 0,
            o = {
              module: e.info,
              channel: e.channel,
              sequence: e.sequence,
              cause: t,
              when: r,
              ...("rejected" === t && void 0 !== n ? {
                refused: n
              } : {}),
              ...(void 0 === s ? {} : {
                currentChangedAt: s
              })
            },
            {
              when: i,
              currentChangedAt: a,
              ...c
            } = o;
          this.lastServe = c, this.tell(this.serveListeners, o, `serving ${me(e.info.generation)} (${t})`);
          const l = this.pendingReverts;
          this.pendingReverts = [];
          for (const t of l) this.tell(this.revertListeners, {
            ...t,
            fallback: e.info
          }, `revert of ${me(t.module.generation)}`);
        }
        reportWriteFailure(e, t) {
          const r = function (e) {
              const t = (0, a.U)(e);
              return void 0 !== t && /^E[A-Z0-9_]{1,23}$/.test(t) ? t.toLowerCase() : "other";
            }(t),
            n = this.reportedWriteFailures.get(e) ?? new Set();
          if (n.has(r)) return;
          n.add(r), this.reportedWriteFailures.set(e, n);
          const s = {
            file: e,
            code: r,
            channel: this.readChannel()
          };
          this.tell(this.writeFailureListeners, s, `failed write of ${e}`);
        }
        installedSequence(e) {
          try {
            const t = n.readFileSync(o.join(e, de), "utf8").trim();
            return /^\d{1,16}$/.test(t) && Number.isSafeInteger(Number(t)) ? Number(t) : void 0;
          } catch (t) {
            return void ("ENOENT" !== (0, a.U)(t) && this.options.log(`unreadable ${de} file in ${e}: ${(0, l.g)(t)}`));
          }
        }
        readChannel() {
          try {
            const e = n.readFileSync(o.join(this.options.rootDir, ue), "utf8").trim();
            return /^[A-Za-z0-9._-]{1,64}$/.test(e) ? e : void 0;
          } catch (e) {
            return void ("ENOENT" !== (0, a.U)(e) && this.options.log(`unreadable ${ue} file: ${(0, l.g)(e)}`));
          }
        }
        current() {
          return this.active ?? this.start(this.readPointer()).active;
        }
        start(e) {
          if (this.reportLostHosts(), this.off) {
            const e = this.serveFloor("start");
            return this.reportServe(e, "disabled", "start"), {
              active: e,
              swapped: !1
            };
          }
          if (void 0 === e || e === le) {
            const t = this.serveFloor("start");
            return this.reportServe(t, void 0 === e ? "no_current" : "kill_switch", "start"), {
              active: t,
              swapped: !1
            };
          }
          const t = this.floorIdentity(),
            r = this.installKey(e);
          let n;
          try {
            const r = this.loadGeneration(e, "start");
            return this.activate(r, t), this.options.log(`serving ${he(r.info)} named by current; ${he(t)} stays unloaded`), this.reportServe(r, "current", "start"), {
              active: r,
              swapped: !1
            };
          } catch (e) {
            if (e instanceof be) throw e;
            n = e;
          }
          const s = (0, l.g)(n),
            o = n instanceof ee,
            i = ce(n),
            a = ae(n);
          o ? this.reportedNotInstalled = e : this.rememberRejection(r, a), "revert" === i && (this.revertedFrom = e);
          const c = o ? {
              generation: e,
              reason: s,
              transient: !0
            } : {
              generation: e,
              reason: s
            },
            u = n instanceof ee ? `generation ${me(e)} named by current ${n.state}: ${s}` : `REJECTED generation ${me(e)}: ${s}`,
            d = this.lastServed();
          if (void 0 !== d && d.generation !== e) try {
            const r = this.loadGeneration(d.generation, "fallback");
            return this.activate(r, t), this.options.log(`${u} — serving last served generation ${he(r.info)} (served ${d.servedAt}) instead of ${he(t)}; current still names ${me(e)}`), this.reportServe(r, i, "start", a), {
              active: r,
              swapped: !1,
              rejected: c
            };
          } catch (e) {
            this.options.log(`last served generation ${me(d.generation)} cannot serve either: ${(0, l.g)(e)}`);
          }
          const p = this.serveFloor("fallback");
          return this.options.log(`${u} — staying on ${he(p.info)}${o ? " until it is" : ""}`), this.reportServe(p, i, "start", a), {
            active: p,
            swapped: !1,
            rejected: c
          };
        }
        serveFloor(e) {
          const t = this.loadFloor({
            when: e
          });
          return this.active = t, t;
        }
        get off() {
          return !1 === this.options.enabled?.();
        }
        announce(e = this.floorIdentity()) {
          if (this.off) return this.announcedFloor = e, void this.retire("installed generations are off in this host");
          const t = this.announcedFloor;
          if (t?.source === e.source && t.generation === e.generation && n.existsSync(v(this.options.rootDir))) return;
          const r = {
            schema: 1,
            pid: process.pid,
            writtenAt: new Date().toISOString(),
            enabledBy: this.options.enabledBy ?? "env",
            interfaceRevision: 2,
            requiredCapabilities: [...c.us],
            natives: [..._.Q$],
            ...(void 0 === this.options.clientVersion ? {} : {
              clientVersion: this.options.clientVersion
            }),
            floor: {
              generation: e.generation,
              label: e.label,
              ...(void 0 === e.builtAt ? {} : {
                builtAt: e.builtAt
              }),
              ...(void 0 === e.commit ? {} : {
                commit: e.commit
              }),
              source: "static" === e.source ? "static" : "floor"
            },
            ...(void 0 === this.options.timing ? {} : {
              timing: this.options.timing
            })
          };
          try {
            !function (e, t) {
              f(v(e, t.pid), t);
            }(this.options.rootDir, r), this.announcedFloor = e, this.announceProblem = void 0, this.reportedWriteFailures.delete("host_descriptor"), this.options.log(`host descriptor written (${v(this.options.rootDir)}): revision ${r.interfaceRevision}, floor gen ${me(e.generation)}${void 0 === e.builtAt ? "" : ` built ${e.builtAt}`}, enabled by ${r.enabledBy}`);
          } catch (e) {
            const t = (0, l.g)(e);
            this.announceProblem !== t && (this.announceProblem = t, this.options.log(`host descriptor not written: ${t}`)), this.reportWriteFailure("host_descriptor", e);
          }
        }
        retire(e) {
          try {
            (function (e) {
              try {
                return n.rmSync(v(e)), !0;
              } catch (e) {
                if ((0, a._)(e, "ENOENT")) return !1;
                throw e;
              }
            })(this.options.rootDir) && this.options.log(`host descriptor removed: ${e}`);
          } catch (e) {
            this.options.log(`host descriptor not removed: ${(0, l.g)(e)}`);
          }
        }
        floorIdentity() {
          const {
            floorDir: e
          } = this.options;
          if (void 0 !== e && n.existsSync(e)) try {
            const t = (0, T.WI)(e);
            return {
              generation: t.generation,
              label: t.label,
              builtAt: t.builtAt,
              commit: t.commit,
              source: "floor"
            };
          } catch (t) {
            this.options.log(`packed floor manifest at ${e} unreadable: ${(0, l.g)(t)}`);
          }
          return this.staticFloorBuild();
        }
        staticFloorBuild() {
          return {
            generation: "static",
            label: "static floor (host dist)",
            builtAt: this.options.staticFloorBuiltAt,
            commit: void 0,
            source: "static"
          };
        }
        floorBuiltAt() {
          if (void 0 === this.floorBuiltAtCache) {
            const e = this.floorIdentity().builtAt;
            this.floorBuiltAtCache = e ?? null, (void 0 === e || Number.isNaN(Date.parse(e))) && this.options.log(`floor has no build date${void 0 === e ? "" : ` (${JSON.stringify(e)})`}; the never-below-the-floor rule cannot run on this host`);
          }
          return this.floorBuiltAtCache ?? void 0;
        }
        clientVersionFor(e) {
          const {
            clientVersion: t
          } = this.options;
          return void 0 === e.engines || this.saidClientUnordered || void 0 !== t && void 0 !== (0, T.VW)(t) || (this.saidClientUnordered = !0, this.options.log(`client version ${void 0 === t ? "unknown" : JSON.stringify(t)}; no generation's engines.cursor can be judged on this host`)), t;
        }
        readPointer() {
          let e;
          try {
            e = n.openSync(this.currentPointerPath, "r");
            const t = n.fstatSync(e).mtimeMs,
              r = n.readFileSync(e, "utf8").trim();
            return this.pointerChangedAt = t, "" === r ? void 0 : r;
          } catch (e) {
            return void ("ENOENT" !== (0, a.U)(e) && this.options.log(`unreadable pointer ${this.currentPointerPath}: ${(0, l.g)(e)}`));
          } finally {
            void 0 !== e && n.closeSync(e);
          }
        }
        preload() {
          this.eagerLoadDisabled() || this.poll();
        }
        eagerLoadDisabled() {
          if ("0" === process.env.CURSOR_AGENT_HARNESS_EAGER_LOAD) return !0;
          try {
            return n.existsSync(o.join(this.options.rootDir, "eager-load.off"));
          } catch (e) {
            return this.options.log(`eager-load switch unreadable: ${(0, l.g)(e)}`), !1;
          }
        }
        poll() {
          void 0 !== this.servingProblem && this.writeServingMarker(), void 0 !== this.announcedFloor && this.announce(this.announcedFloor);
          const e = this.active;
          if (this.off) return void 0 === e ? this.start(void 0) : this.returnToFloor(e, "disabled");
          const t = this.readPointer();
          if (void 0 === e) return this.start(t);
          if (void 0 === t) {
            const t = this.moveOffHeld(e);
            return void 0 !== t ? t : ("installed" !== e.info.source && "no_current" !== this.servedFor && this.reportServe(e, "no_current", "turn"), {
              active: e,
              swapped: !1
            });
          }
          if (t === e.info.generation) {
            const t = this.moveOffHeld(e);
            return void 0 !== t ? t : (this.caughtUp(e), {
              active: e,
              swapped: !1
            });
          }
          if (t === le) return this.returnToFloor(e, "kill_switch");
          const r = this.installKey(t);
          if (this.isRejectedInstall(r)) {
            const n = this.moveOffHeld(e);
            if (void 0 !== n) return n;
            const s = "revert" === this.servedFor && this.revertedFrom === t;
            return "rejected" === this.servedFor || s || this.reportServe(e, "rejected", "turn", this.rememberedRefusal(r)), {
              active: e,
              swapped: !1
            };
          }
          try {
            const r = this.loadGeneration(t, "turn");
            return this.activate(r, e.info), this.options.log(`swapped ${he(e.info)} -> ${he(r.info)}`), this.reportServe(r, "current", "turn"), {
              active: r,
              swapped: !0,
              previous: e.info
            };
          } catch (n) {
            if (n instanceof be) throw n;
            const s = (0, l.g)(n);
            if (n instanceof ee) {
              if (this.reportedNotInstalled === t) return this.moveOffHeld(e) ?? {
                active: e,
                swapped: !1
              };
              this.reportedNotInstalled = t;
              const r = this.moveOffHeld(e),
                o = r ?? this.serveLastServedInsteadOfFloor(e, t);
              return this.options.log(`generation ${me(t)} named by current ${n.state}: ${s} — staying on ${he(o.active.info)} until it is`), void 0 === r && this.reportServe(o.active, ce(n), "turn"), {
                ...o,
                rejected: {
                  generation: t,
                  reason: s,
                  transient: !0
                }
              };
            }
            const o = ae(n);
            this.rememberRejection(r, o);
            const i = this.moveOffHeld(e),
              a = i ?? this.serveLastServedInsteadOfFloor(e, t);
            this.options.log(`REJECTED generation ${me(t)}: ${s} — staying on ${he(a.active.info)}`);
            const c = ce(n);
            return "revert" === c && (this.revertedFrom = t), void 0 === i && this.reportServe(a.active, c, "turn", o), {
              ...a,
              rejected: {
                generation: t,
                reason: s
              }
            };
          }
        }
        moveOffHeld(e) {
          if ("installed" !== e.info.source) return;
          const t = this.installKey(e.info.generation),
            r = void 0 === t ? void 0 : this.guard.held(t);
          if (void 0 === r) return;
          this.rememberRejection(t), this.options.log(`REJECTED generation ${me(e.info.generation)}: ${new re(r).message}`);
          const n = this.loadFallback(e.info);
          return this.active = n, this.previousServed = void 0, this.writeServingMarker(), this.options.log(`falling back ${he(e.info)} -> ${he(n.info)}`), this.revertedFrom = e.info.generation, this.pendingReverts.push({
            module: e.info,
            channel: e.channel,
            sequence: e.sequence,
            trigger: "persisted"
          }), this.reportServe(n, "revert", "turn"), {
            active: n,
            swapped: !0,
            previous: e.info
          };
        }
        caughtUp(e) {
          void 0 !== this.servedFor && "current" !== this.servedFor && this.reportServe(e, "current", "turn");
        }
        returnToFloor(e, t) {
          if ("installed" !== e.info.source) return this.servedFor !== t && this.reportServe(e, t, "turn"), {
            active: e,
            swapped: !1
          };
          const r = this.loadFloor({
            when: "turn"
          });
          return this.activate(r, e.info), this.options.log(`${"kill_switch" === t ? "kill switch: current names the floor" : "installed generations are off in this host"}; swapped ${he(e.info)} -> ${he(r.info)}`), this.reportServe(r, t, "turn"), {
            active: r,
            swapped: !0,
            previous: e.info
          };
        }
        activate(e, t) {
          this.active = e, this.previousServed = t, this.writeServingMarker();
        }
        markServed(e) {
          if ("installed" === e.source && !this.completedHere.has(e.generation)) {
            this.completedHere.add(e.generation);
            const t = this.installKey(e.generation);
            void 0 !== t && this.guard.turnCompleted(t);
          }
          var t, r;
          if ("installed" === e.source && this.lastServed()?.generation !== e.generation && !this.isRejectedInstall(this.installKey(e.generation))) try {
            t = this.options.rootDir, r = {
              schema: 1,
              generation: e.generation,
              label: e.label,
              ...(void 0 === e.builtAt ? {} : {
                builtAt: e.builtAt
              }),
              servedAt: new Date().toISOString(),
              pid: process.pid
            }, f(w(t), r), this.reportedWriteFailures.delete("last_served");
          } catch (e) {
            this.options.log(`last-served record not written: ${(0, l.g)(e)}`), this.reportWriteFailure("last_served", e);
          }
        }
        serveLastServedInsteadOfFloor(e, t) {
          if ("installed" === e.info.source) return {
            active: e,
            swapped: !1
          };
          const r = this.lastServed();
          if (void 0 === r || r.generation === t) return {
            active: e,
            swapped: !1
          };
          try {
            const n = this.loadGeneration(r.generation, "fallback");
            return this.activate(n, e.info), this.options.log(`falling back to last served generation ${he(n.info)} (served ${r.servedAt}) instead of ${he(e.info)}; current still names ${me(t)}`), {
              active: n,
              swapped: !0,
              previous: e.info
            };
          } catch (t) {
            return this.options.log(`last served generation ${me(r.generation)} cannot serve either: ${(0, l.g)(t)} — staying on ${he(e.info)}`), {
              active: e,
              swapped: !1
            };
          }
        }
        lastServed() {
          try {
            const e = h(w(this.options.rootDir), y);
            return this.lastServedProblem = void 0, e;
          } catch (e) {
            const t = (0, l.g)(e);
            return void (this.lastServedProblem !== t && (this.lastServedProblem = t, this.options.log(`ignoring ${w(this.options.rootDir)}: ${t}`)));
          }
        }
        floor() {
          return this.loadFloor({
            counted: !1,
            when: "fallback"
          });
        }
        markIncompatible({
          generation: e,
          reason: t,
          revert: r
        }) {
          const s = this.installKey(e);
          if (void 0 !== s && void 0 !== r && this.guard.hold({
            generation: e,
            label: r.label,
            install: s,
            trigger: r.trigger
          }), void 0 !== s && !this.isRejectedInstall(s) && (this.rememberRejection(s), this.options.log(`REJECTED generation ${me(e)} at run time: ${t}`), this.lastServed()?.generation === e)) try {
            o = this.options.rootDir, n.rmSync(w(o), {
              force: !0
            });
          } catch (t) {
            this.options.log(`last-served record naming ${me(e)} not removed: ${(0, l.g)(t)}`);
          }
          var o;
          const i = this.current();
          if (i.info.generation !== e) return;
          if ("installed" !== i.info.source) return void this.options.log(`${he(i.info)} cannot serve this host (${t}) and nothing lies below the floor to fall back to`);
          const a = this.loadFallback(i.info);
          return this.active = a, this.previousServed = void 0, this.options.log(`falling back ${he(i.info)} -> ${he(a.info)}`), this.revertedFrom = e, this.reportServe(a, "revert", "turn"), a;
        }
        loadFallback(e) {
          const t = this.previousServed,
            r = [];
          void 0 !== t && "installed" === t.source && r.push({
            generation: t.generation,
            what: "previous generation"
          });
          const n = this.lastServed();
          void 0 !== n && r.push({
            generation: n.generation,
            what: "last served generation"
          });
          const s = new Set([e.generation]);
          for (const {
            generation: e,
            what: t
          } of r) if (!s.has(e)) {
            s.add(e);
            try {
              return this.loadGeneration(e, "fallback");
            } catch (r) {
              this.options.log(`${t} ${me(e)} cannot serve as the fallback: ${(0, l.g)(r)}`);
            }
          }
          return this.loadFloor({
            when: "fallback"
          });
        }
        installKey(e) {
          if (!pe(e)) return `pointer:${e}`;
          let t;
          try {
            t = n.statSync(o.join(this.versionsDir, e, T.h1));
          } catch (t) {
            return void ("ENOENT" !== (0, a.U)(t) && "ENOTDIR" !== (0, a.U)(t) && this.options.log(`manifest of ${me(e)} unreadable: ${(0, l.g)(t)}`));
          }
          return `${e}@${t.ino}:${t.mtimeMs}`;
        }
        isRejectedInstall(e) {
          return void 0 !== e && this.rejectedInstalls.has(e);
        }
        rememberRejection(e, t) {
          void 0 !== e && this.rejectedInstalls.set(e, t);
        }
        rememberedRefusal(e) {
          return void 0 === e ? void 0 : this.rejectedInstalls.get(e);
        }
        loadGeneration(e, t) {
          if (this.loadingGenerations.has(e)) throw new be(e);
          this.loadingGenerations.add(e);
          try {
            return this.loadStagedGeneration(e, t);
          } finally {
            this.loadingGenerations.delete(e);
          }
        }
        loadStagedGeneration(e, t) {
          if (!pe(e)) {
            const r = {
              verdict: "refused",
              reason: "pointer"
            };
            throw this.reportLoad({
              module: {
                generation: e,
                source: "installed"
              },
              channel: this.readChannel(),
              sequence: void 0,
              when: t,
              ...r
            }), ie(new X("pointer is not a plain directory name"), r);
          }
          const r = o.join(this.versionsDir, e);
          if (!n.existsSync(o.join(r, T.h1))) throw new ee(r);
          const s = this.installKey(e);
          if (this.isRejectedInstall(s)) throw this.reportLoad({
            module: {
              generation: e,
              source: "installed"
            },
            channel: this.readChannel(),
            sequence: this.installedSequence(r),
            when: t,
            verdict: "refused",
            reason: "rejected_earlier"
          }), ie(new X("rejected earlier by this host and not re-staged since"), this.rememberedRefusal(s) ?? {
            verdict: "refused",
            reason: "rejected_earlier"
          });
          if (this.reportLostHosts(), void 0 !== s && this.refuseIfHeld({
            generation: e,
            install: s
          }, r, t), this.claimed.add(e), this.writeServingMarker(), void 0 !== this.servingProblem) throw this.claimed.delete(e), new te({
            dir: r,
            marker: E(this.options.rootDir, process.pid),
            problem: this.servingProblem
          });
          let i;
          const a = s ?? `${e}@unknown`;
          this.guard.begin({
            generation: e,
            install: a
          }, "evaluate");
          try {
            i = this.loadFrom({
              dir: r,
              source: "installed",
              expectedGeneration: e,
              when: t
            });
          } catch (t) {
            throw this.claimed.delete(e), this.writeServingMarker(), t;
          } finally {
            this.guard.end(a, "evaluate");
          }
          return this.claimed.delete(e), this.live.set(i.harness, i.info.generation), this.writeServingMarker(), i;
        }
        refuseIfHeld({
          generation: e,
          install: t
        }, r, n) {
          let s = this.guard.held(t);
          if (void 0 === s && (s = this.guard.crashLoop({
            generation: e,
            install: t,
            label: () => this.labelOf(r)
          }), void 0 !== s && this.pendingReverts.push({
            module: {
              generation: e,
              label: s.label,
              source: "installed"
            },
            channel: this.readChannel(),
            sequence: this.installedSequence(r),
            trigger: "crash_loop"
          })), void 0 !== s) throw this.rememberRejection(t), this.reportLoad({
            module: {
              generation: e,
              source: "installed"
            },
            channel: this.readChannel(),
            sequence: this.installedSequence(r),
            when: n,
            verdict: "refused",
            reason: "rejected_earlier"
          }), new re(s);
        }
        labelOf(e) {
          try {
            return (0, T.WI)(e).label;
          } catch (t) {
            return this.options.log(`manifest in ${e} unreadable for its label: ${(0, l.g)(t)}`), "unknown";
          }
        }
        turnStarted(e) {
          const t = this.unfinishedInstall(e);
          void 0 !== t && this.guard.turnStarted({
            generation: e.generation,
            install: t
          });
        }
        turnSettled(e) {
          const t = this.unfinishedInstall(e);
          void 0 !== t && this.guard.turnSettled(t);
        }
        unfinishedInstall(e) {
          return "installed" !== e.source || this.completedHere.has(e.generation) ? void 0 : this.installKey(e.generation);
        }
        removeAttemptMarks() {
          this.guard.removeMine();
        }
        release(e) {
          this.composed.delete(e.harness), e.harness.dispose(), this.live.delete(e.harness) && this.writeServingMarker();
        }
        markComposed(e) {
          this.composed.add(e);
        }
        releaseExcept(e) {
          const t = [];
          for (const [r, n] of [...this.live.entries()]) r === e || this.composed.has(r) || (r.dispose(), this.live.delete(r), t.push(n));
          return t.length > 0 && this.writeServingMarker(), t;
        }
        serving() {
          return [...new Set(this.live.values())].sort();
        }
        writeServingMarker() {
          const e = new Set([...this.serving(), ...this.claimed]);
          e.size > 0 && "installed" === this.previousServed?.source && e.add(this.previousServed.generation);
          try {
            0 === e.size ? (C(this.options.rootDir), ve.delete(this)) : (!function (e, t) {
              const r = {
                schema: 1,
                pid: process.pid,
                writtenAt: new Date().toISOString(),
                generations: [...t].sort()
              };
              f(E(e, process.pid), r);
            }(this.options.rootDir, [...e].sort()), t = this, ve.add(t), _e || (_e = !0, process.once("exit", () => {
              for (const e of ve) e.removeServingMarker(), e.removeAttemptMarks();
            })), this.reportedWriteFailures.delete("serving_marker")), this.servingProblem = void 0;
          } catch (e) {
            const t = (0, l.g)(e);
            this.servingProblem !== t && (this.servingProblem = t, this.options.log(`serving marker ${E(this.options.rootDir, process.pid)} not written: ${t}; no other installed generation is loaded until it is`)), this.reportWriteFailure("serving_marker", e);
          }
          var t;
        }
        removeServingMarker() {
          try {
            C(this.options.rootDir);
          } catch (e) {
            this.servingProblem = (0, l.g)(e);
          }
        }
        servedNatives(e) {
          const t = this.hostNatives(),
            r = {},
            n = [];
          for (const s of e) {
            const e = t[s];
            void 0 === e ? n.push(s) : r[s] = e;
          }
          return n.length > 0 && this.options.log(`natives ${n.join(", ")} are declared but not shipped by this host; requiring them fails`), r;
        }
        hostNatives() {
          if (void 0 === this.resolvedHostNatives) {
            const e = this.options.hostNatives ?? K();
            this.resolvedHostNatives = e;
            const t = _.Q$.filter(t => void 0 === e[t]);
            this.options.log(`host natives, by path from the loader: ${function (e) {
              const t = o.dirname(W);
              return Object.entries(e).flatMap(([e, r]) => void 0 === r ? [] : [`${e} (${o.relative(t, r)})`]).join(", ") || "none";
            }(e)}${0 === t.length ? "" : `; not found in this host: ${t.join(", ")}`}`);
          }
          return this.resolvedHostNatives;
        }
        loadFrom({
          dir: e,
          source: t,
          expectedGeneration: r,
          counted: s = !0,
          when: a
        }) {
          const c = performance.now(),
            l = this.readChannel(),
            u = "installed" === t ? this.installedSequence(e) : void 0;
          let d = r ?? "unknown",
            p = "manifest";
          try {
            let n = (0, T.WI)(e);
            if (d = r ?? n.generation, p = "generation", void 0 !== r && n.generation !== r) throw new X(`manifest names generation ${me(n.generation)}`);
            const {
              signatures: o
            } = this.options;
            "installed" === t && void 0 !== o && (p = "signature", n = this.signedManifest(e, n, o)), p = "revision";
            try {
              (0, T.P9)(n);
            } catch (e) {
              throw e instanceof T.Sh && ("revision" === e.check || "capabilities" === e.check || "natives" === e.check) && (p = e.check), e;
            }
            if ("installed" === t) {
              p = "client", (0, T.sr)(n, this.clientVersionFor(n)), p = "floor";
              const e = R({
                version: this.options.clientVersion,
                builtAt: this.floorBuiltAt()
              }, P(n), {
                lastServed: A({
                  versionsDir: this.versionsDir,
                  generation: this.lastServed()?.generation
                })
              });
              if (void 0 !== e) throw p = e.check, new T.Sh(e.message, e.check);
            }
            p = "payload", (0, T.xL)(e, n);
            const m = this.servedNatives(n.natives);
            (0, i.setEnvironmentData)((0, _.kx)(e), m), p = "evaluate";
            const h = ne({
                dir: e,
                entryFile: n.entry,
                sha256: n.files[n.entry].sha256,
                natives: m,
                declaredNatives: n.natives
              }),
              f = {
                generation: n.generation,
                label: n.label,
                commit: n.commit,
                builtAt: n.builtAt,
                source: t
              },
              g = L(h, f, l, n.capabilities, this.options.log);
            p = "describe";
            const y = ye(g, () => {
              const e = ge(h, g),
                t = e.capabilities.filter(e => !n.capabilities.includes(e)),
                r = n.capabilities.filter(t => !e.capabilities.includes(t));
              if (t.length > 0 || r.length > 0) throw new X(`describe() capabilities [${e.capabilities.join(", ")}] differ from the manifest's [${n.capabilities.join(", ")}]`);
              return new Set(e.capabilities);
            });
            return this.options.log(`loaded ${he(f)} from ${e} in ${Math.round(performance.now() - c)} ms; ${Object.keys(n.files).length} files verified by hash`), s && this.reportLoad({
              module: f,
              channel: l,
              sequence: u,
              when: a,
              verdict: "loaded",
              reason: "none"
            }), {
              info: f,
              harness: g,
              capabilities: y,
              channel: l,
              sequence: u
            };
          } catch (r) {
            if ("installed" === t && function (e) {
              let t;
              try {
                t = (0, T.WI)(e);
              } catch {
                return !n.existsSync(o.join(e, T.h1));
              }
              return Object.keys(t.files).some(t => !n.existsSync(o.join(e, t)));
            }(e)) throw new ee(e, {
              why: "was removed while it loaded"
            });
            const i = se(p, r);
            throw s && this.reportLoad({
              module: {
                generation: d,
                source: t
              },
              channel: l,
              sequence: u,
              when: a,
              ...i
            }), ie(r, i);
          }
        }
        loadFloor({
          counted: e = !0,
          when: t
        }) {
          const r = this.loadPackedOrStaticFloor(e, t);
          return this.announce(r.info), r;
        }
        loadPackedOrStaticFloor(e, t) {
          const {
            floorDir: r,
            staticFloor: s
          } = this.options;
          if (void 0 !== r && n.existsSync(r)) try {
            return this.loadFrom({
              dir: r,
              source: "floor",
              counted: e,
              when: t
            });
          } catch (e) {
            this.options.log(`packed floor at ${r} rejected: ${(0, l.g)(e)} — falling back to the statically linked floor`);
          }
          const o = this.staticFloorBuild(),
            i = this.readChannel();
          let a = "evaluate";
          try {
            const r = L(s, o, i, Object.values(c.eN), this.options.log);
            a = "describe";
            const n = ye(r, () => ge(s, r)),
              l = n.harness;
            return this.options.log(`floor: ${he(l)}`), e && this.reportLoad({
              module: l,
              channel: i,
              sequence: void 0,
              when: t,
              verdict: "loaded",
              reason: "none"
            }), {
              info: l,
              harness: r,
              capabilities: new Set(n.capabilities),
              channel: i,
              sequence: void 0
            };
          } catch (r) {
            throw e && this.reportLoad({
              module: o,
              channel: i,
              sequence: void 0,
              when: t,
              ...se(a, r)
            }), r;
          }
        }
        signedManifest(e, t, r) {
          const n = o.join(e, T.h1),
            s = (0, B.Mv)(n, T.T1.manifestBytes);
          if (void 0 === s) throw new X(`${T.h1} is gone`);
          const i = (0, B.r$)({
              manifest: s,
              signature: (0, B.g2)(e),
              keys: r.keys
            }),
            a = `generation ${me(t.generation)} ${(0, B.LY)(i)}`;
          if ("valid" === i.status) {
            const e = (0, T.k_)(s, n);
            if (e.generation !== t.generation) throw new X(`${T.h1} changed while it was read`);
            return this.options.log(`signature: ${a}`), e;
          }
          if (r.enforce) throw new X(`signature: ${a}`);
          const c = `${t.generation} ${i.status}`;
          return this.reportedSignature !== c && (this.reportedSignature = c, this.options.log(`signature not enforced in this build: ${a}; loading it anyway`)), t;
        }
      }