var Ze,
  wL,
  EL,
  bL,
  uwe,
  mwe,
  FE,
  pwe,
  sm,
  RL,
  CL,
  hwe,
  wl,
  Xf,
  IL,
  AL,
  WE,
  gwe,
  fwe,
  _we = g({
    "agentHostUpdater.js"() {
      "use strict";

      p(), Hs(), le(), Nt(), Ge(), j(), oe(), tc(), Ah(), dM(), vdt(), pj(), IM(), Zye(), cwe(), Ze = "[AgentHostUpdater]", wL = 3600 * 1e3, EL = 2, bL = {
        baseMs: 1e3,
        capMs: 8e3
      }, uwe = 6e4, mwe = 5e3, FE = ".stage-", pwe = new RegExp(`^(${pM}|${hM})\\.\\d+\\.[0-9a-z]+$`), sm = {
        retries: e => ee && (pn(e, "EACCES") || pn(e, "EPERM") || pn(e, "EBUSY")),
        timeoutMs: 6e4
      }, RL = 1024 * 1024 * 1024, CL = new Set(["schema", "hash", "files", "verify", "signature"]), hwe = async (e, {
        maxBytes: t
      }) => {
        if (e.protocol !== "file:") throw new Error(`${e.href}: only file: URLs are served from disk`);
        const n = Vdt(e),
          {
            size: r
          } = await It.promises.stat(n);
        if (r > t) throw new Error(`${e.href}: ${r} bytes, more than the ${t} accepted`);
        return It.promises.readFile(n);
      }, wl = class extends Error {
        constructor(e, t) {
          const n = typeof t == "string" ? t : Ie(t);
          super(n.startsWith(`${e.href}: `) ? n : `${e.href}: ${n}`), this.name = "FetchFailed";
        }
      }, Xf = class extends Error {
        constructor(e) {
          super(e), this.name = "SignatureRefused";
        }
      }, IL = class extends Error {
        constructor(e) {
          super(e), this.name = "RolloutUnusable";
        }
      }, AL = class extends Error {
        constructor(e) {
          super(e), this.name = "RolloutHeld";
        }
      }, WE = class extends Error {
        constructor(e) {
          super(Ie(e)), this.failure = e, this.name = "CohortUnavailable";
        }
      }, gwe = /^[0-9a-f]{32}$/, fwe = class extends Y {
        constructor(e) {
          super(), this.options = e, this.timer = this._register(new dc()), this.heartbeatTimer = this._register(new AT()), this.beatAfterPoll = !1, this.sequences = new Map(), this.started = !1, this.lifetime = new pr(), this.ignoredFiles = new Map(), this.verified = new Map(), this.toldSignature = new Map(), this.timing = {
            pollIntervalMs: void 0,
            requestIdleTimeoutMs: void 0
          }, this.lockLog = {
            warn: t => this.options.log.warn(`${Ze} ${t}`)
          }, this._register(ge(() => this.lifetime.dispose(!0))), this.random = e.random ?? Math.random, this.outcomes = new iwe(e.channel, {
            current: () => this.currentGeneration(),
            moduleOf: t => this.moduleOf(t),
            rolloutPercent: () => this.rolloutInForce(Date.now())
          }, e), this.channelFile = new owe(e.rootDir, e.channel, t => e.log.warn(`${Ze} ${t}`));
        }
        get rootDir() {
          return this.options.rootDir;
        }
        get versionsDir() {
          return Xt.join(this.options.rootDir, J$);
        }
        get currentPointerPath() {
          return Xt.join(this.options.rootDir, pM);
        }
        get hostsDir() {
          return Xt.join(this.options.rootDir, gM);
        }
        get lastServedPath() {
          return Xt.join(this.options.rootDir, Q$);
        }
        get servingDir() {
          return Xt.join(this.options.rootDir, Z$);
        }
        installDirOf(e) {
          return Xt.join(this.versionsDir, e);
        }
        get pointerUrl() {
          return this.options.pointerUrl;
        }
        start() {
          this._store.isDisposed || this.started || (this.started = !0, this.options.log.info(`${Ze} watching ${this.pointerUrl.href} every ${Math.round(this.pollIntervalMs() / 1e3)}s; installs to ${this.options.rootDir}` + (this.options.enabledOverride ? "; enabled by env" : `; idle until an extension host writes ${gM}/<pid>.json`)), this.schedule(this.options.initialDelayMs ?? this.pollIntervalMs()));
        }
        pollIntervalMs() {
          return this.options.pollIntervalMs ?? this.timing.pollIntervalMs ?? Yye;
        }
        offlineRecheckMs() {
          return Math.min(uwe, this.pollIntervalMs());
        }
        noteTiming(e) {
          if (e.pollIntervalMs === this.timing.pollIntervalMs && e.requestIdleTimeoutMs === this.timing.requestIdleTimeoutMs) return;
          this.timing = e;
          const t = n => `${Math.round(n / 1e3)}s`;
          this.options.log.info(`${Ze} timing: polling every ${t(this.pollIntervalMs())}${this.options.pollIntervalMs === void 0 ? "" : ` (${pL})`}, request idle timeout ${e.requestIdleTimeoutMs === void 0 ? "default" : t(e.requestIdleTimeoutMs)} (agent_host_updater_timing ${e.pollIntervalMs === void 0 && e.requestIdleTimeoutMs === void 0 ? "unset" : "set"})`);
        }
        runningHostRecords(e, {
          what: t,
          parse: n
        }) {
          const r = [],
            s = [],
            i = [],
            a = (l, d) => {
              const u = Ie(d);
              this.ignoredFiles.get(l) !== u && (this.ignoredFiles.set(l, u), this.options.log.warn(`${Ze} ignoring ${t} ${l}: ${u}`), t === "serving marker" && l !== e && !cM(d) && this.noteSidecar("serving")), i.push(`${Xt.relative(this.options.rootDir, l)}: ${u}`);
            };
          let o;
          try {
            o = It.readdirSync(e);
          } catch (l) {
            return pn(l, "ENOENT") || a(e, l), {
              running: r,
              exited: s,
              ignored: i
            };
          }
          for (const l of o) {
            if (!/^\d+\.json$/.test(l)) continue;
            const d = Xt.join(e, l);
            let u;
            try {
              u = n(JSON.parse(It.readFileSync(d, "utf8")), d);
            } catch (m) {
              pn(m, "ENOENT") || a(d, m);
              continue;
            }
            if (this.ignoredFiles.delete(d), !lM(u.pid)) {
              s.push(u.pid), this.removeQuietly(d, {
                what: `${t} of an exited extension host`
              }) && this.options.log.trace(`${Ze} removed ${t} of exited extension host pid ${u.pid}`);
              continue;
            }
            r.push(u);
          }
          return {
            running: r,
            exited: s,
            ignored: i
          };
        }
        lastServedGeneration() {
          let e;
          try {
            e = It.readFileSync(this.lastServedPath, "utf8");
          } catch (t) {
            if (pn(t, "ENOENT")) {
              this.lastServedProblem = void 0;
              return;
            }
            this.noteLastServedProblem(Ie(t), !1);
            return;
          }
          try {
            const t = xqe(JSON.parse(e), this.lastServedPath);
            return this.lastServedProblem = void 0, t;
          } catch (t) {
            this.noteLastServedProblem(Ie(t), !cM(t));
            return;
          }
        }
        servingGenerations() {
          const e = new Map();
          for (const t of this.runningHostRecords(this.servingDir, {
            what: "serving marker",
            parse: Fqe
          }).running) for (const n of t.generations) {
            const r = e.get(n) ?? [];
            r.push(t.pid), e.set(n, r);
          }
          return e;
        }
        noteLastServedProblem(e, t) {
          this.lastServedProblem !== e && (this.lastServedProblem = e, this.options.log.warn(`${Ze} ignoring ${this.lastServedPath}: ${e}`), t && this.noteSidecar("last_served"));
        }
        noteSidecar(e) {
          try {
            this.options.onSidecar?.({
              record: e
            });
          } catch (t) {
            this.options.log.warn(`${Ze} sidecar rejection not reported: ${Ie(t)}`);
          }
        }
        schedule(e) {
          this._store.isDisposed || this.timer.cancelAndSet(() => {
            this.tick().then(t => t.kind === "offline" ? this.offlineRecheckMs() : this.pollIntervalMs(), t => (this.pollFailed(t), this.pollIntervalMs())).then(t => this.schedule(t));
          }, e);
        }
        pollSoon(e) {
          if (!this.started || this._store.isDisposed) return;
          const t = Math.round(this.random() * mwe);
          this.options.log.trace(`${Ze} ${e}: polling in ${t}ms`), this.schedule(t);
        }
        pollFailed(e) {
          const t = Ie(e);
          if (this.options.log.error(`${Ze} poll failed: ${t}`), this.pollErrorTold !== t) {
            this.pollErrorTold = t;
            try {
              this.options.onPollError?.(e);
            } catch (n) {
              this.options.log.warn(`${Ze} poll failure not reported: ${Ie(n)}`);
            }
          }
        }
        tick() {
          return this.inFlight ??= this.outcomes.observe(this.poll()).finally(() => {
            this.inFlight = void 0, this.noteFollowing();
          }), this.inFlight;
        }
        noteFollowing() {
          if (this.options.onHeartbeat === void 0 || this._store.isDisposed || (this.beatAfterPoll && this.beat(!0), !this.outcomes.following)) return;
          const e = this.followedSinceHeartbeat === void 0;
          this.followedSinceHeartbeat = !0, e && (this.beat(), this.heartbeatTimer.cancelAndSet(() => this.beat(), wL));
        }
        beat(e = !1) {
          if (!this.followedSinceHeartbeat) return;
          const t = Date.now();
          if (!e && this.pointerRead !== void 0 && this.recentPointerRead(t) === void 0) {
            this.beatAfterPoll = !0;
            return;
          }
          this.beatAfterPoll = !1, this.followedSinceHeartbeat = this.outcomes.following;
          try {
            this.options.onHeartbeat?.(this.heartbeat());
          } catch (n) {
            this.options.log.warn(`${Ze} heartbeat not reported: ${Ie(n)}`);
          }
        }
        heartbeat() {
          const e = Date.now(),
            t = this.currentGeneration(),
            n = this.recentPointerRead(e),
            r = this.refused;
          return {
            channel: this.options.channel,
            ...this.moduleOf(t),
            state: Ddt({
              current: t,
              latest: n?.generation,
              cantRun: t !== void 0 && t === this.cantRun,
              held: n !== void 0 && r !== void 0 && r.settled && r.check === "rollout" && r.publication === n.publication
            }),
            moduleAge: Ldt(t === void 0 || t === Hr ? void 0 : this.builtAtOf(t), e),
            rolloutPercent: this.rolloutInForce(e)
          };
        }
        recentPointerRead(e) {
          const t = this.pointerRead;
          return t !== void 0 && e - t.at < wL ? t : void 0;
        }
        rolloutInForce(e) {
          const t = this.recentPointerRead(e);
          return t === void 0 ? "unknown" : t.generation === Hr ? "none" : Odt(t.rollout);
        }
        builtAtOf(e) {
          const t = Xt.join(this.installDirOf(e), Ki);
          try {
            return sy(It.readFileSync(t), t).builtAt;
          } catch {
            return;
          }
        }
        currentGeneration() {
          try {
            const e = It.readFileSync(this.currentPointerPath, "utf8").trim();
            return e === "" ? void 0 : e;
          } catch {
            return;
          }
        }
        moduleOf(e) {
          if (e === void 0) return {
            moduleVersion: "none"
          };
          const t = this.installedSequence(e);
          return {
            moduleVersion: e.slice(0, 12),
            ...(t === void 0 ? {} : {
              moduleSequence: t
            })
          };
        }
        sequenceOf(e) {
          const t = this.pointerRead;
          return (t?.generation === e ? t.sequence : void 0) ?? this.installedSequence(e) ?? this.sequences.get(e);
        }
        installedSequence(e) {
          try {
            const t = It.readFileSync(Xt.join(this.installDirOf(e), ey), "utf8").trim();
            return !/^\d{1,16}$/.test(t) || !Number.isSafeInteger(Number(t)) ? void 0 : (this.sequences.set(e, Number(t)), Number(t));
          } catch {
            return;
          }
        }
        stageSequence(e, t) {
          const n = this.sequenceOf(t);
          if (n === void 0) return;
          const r = Xt.join(e, ey);
          try {
            It.writeFileSync(r, `${n}
`), this.sequences.set(t, n);
          } catch (s) {
            this.removeQuietly(r, {
              what: "publish number",
              quietly: !0
            }), this.options.log.warn(`${Ze} publish number ${n} of generation ${t.slice(0, 12)} not recorded: ${Ie(s)}; its metrics carry no module_publish_version`);
          }
        }
        recordSequence(e, t) {
          if (e.sequence === void 0 || this.installedSequence(e.generation) === e.sequence) return;
          const n = Xt.join(this.installDirOf(e.generation), ey),
            r = `${n}.${process.pid}.${Date.now().toString(36)}`;
          try {
            t.assertHeld(), It.writeFileSync(r, `${e.sequence}
`), It.renameSync(r, n), this.sequences.set(e.generation, e.sequence);
          } catch (s) {
            this.removeQuietly(r, {
              what: "publish number draft",
              quietly: !0
            }), this.options.log.warn(`${Ze} publish number ${e.sequence} of generation ${e.generation.slice(0, 12)} not recorded: ${Ie(s)}; its metrics carry no module_publish_version`);
          }
        }
        async judgeGeneration(e, t, n) {
          await this.judgeRollout(e, t), zdt(e, t.hosts, t.selection, n);
        }
        async judgeRollout(e, {
          rollout: t,
          current: n,
          lock: r
        }) {
          if (t === void 0 || e.kind === "rollback" || e.generation === n) return;
          if (z$(t)) throw new IL(`${t.problem}; generation ${e.generation.slice(0, 12)} is not a rollback, so it is not served on a share that cannot be read`);
          if (t.percent >= 100) return;
          const s = qdt({
            salt: t.salt ?? this.options.channel,
            cohortId: await this.cohortId(r)
          });
          if (s >= t.percent) throw new AL(`bucket ${s.toFixed(2)}, past the ${t.percent}% of clients served; held until the share widens`);
        }
        get cohortFile() {
          return Xt.join(this.options.rootDir, hM);
        }
        async cohortId(e) {
          const t = this.cohortFile;
          try {
            const r = It.readFileSync(t, "utf8"),
              s = r.trim();
            if (gwe.test(s)) return s;
            this.options.log.warn(`${Ze} cohort id at ${t} is not one (${r.length === 0 ? "the file is empty" : `${r.length} characters, not 32 hex digits`}); drawing it again, which places this client in another bucket`);
          } catch (r) {
            if (!pn(r, "ENOENT")) throw new WE(r);
          }
          const n = `${t}.${process.pid}.${Date.now().toString(36)}`;
          try {
            const r = (this.options.drawCohortId ?? jdt)();
            return await Hdt(n, `${r}
`), await qf(e, {
              from: n,
              to: t
            }, sm), r;
          } catch (r) {
            throw this.removeQuietly(n, {
              what: "cohort id draft",
              quietly: !0
            }), r instanceof yl ? r : new WE(r);
          }
        }
        async poll() {
          const e = this.runningHostRecords(this.hostsDir, {
            what: "host descriptor",
            parse: Uqe
          });
          if (this.noteTiming(Sdt(e.running)), e.running.length === 0 && !this.options.enabledOverride) return this.idle(e);
          if (this.outcomes.following || this.options.log.info(`${Ze} polling: agent harness on ` + (e.running.length === 0 ? "by env override" : `in ${e.running.map(a => `extension host pid ${a.pid} (enabled by ${a.enabledBy}, revision ${a.interfaceRevision}, floor ${a.floor.generation.slice(0, 12)})`).join(", ")}`)), this.outcomes.polling(), this.channelFile.record(), this.options.isOnline?.() === !1) return this.options.log.trace(`${Ze} offline: nothing fetched; looking for a network again in ${Math.round(this.offlineRecheckMs() / 1e3)}s`), {
            kind: "offline"
          };
          let t;
          try {
            t = await this.fetch(this.pointerUrl, Hc.bytes, "channel");
          } catch (a) {
            return this.fetchUnavailable("channel", a, `channel: ${Ie(a)}`);
          }
          const n = Xd(t);
          let r;
          try {
            r = Gqe(JSON.parse(Buffer.from(t).toString("utf8")), this.pointerUrl.href);
          } catch (a) {
            return a instanceof tn ? this.refuse(SL(n), "pointer", Ie(a)) : this.unavailable("channel_not_json", `channel: ${Ie(a)}`);
          }
          const s = {
            pointer: r,
            sha256: n
          };
          this.pointerRead = {
            generation: r.generation,
            at: Date.now(),
            sequence: r.sequence,
            rollout: r.rollout,
            publication: n
          };
          let i;
          try {
            const a = hdt(this.options.rootDir, this.lockLog);
            if (typeof a == "string") return this.unavailable("lock", a, {
              level: "trace"
            });
            i = a;
          } catch (a) {
            return this.unavailable(QS(a) ? "disk_full" : ZS(a) ? "permissions" : "lock", `lock: ${Ie(a)}`);
          }
          try {
            return await this.pollLayout(s, e.running, i);
          } finally {
            i.release();
          }
        }
        async pollLayout({
          pointer: e,
          sha256: t
        }, n, r) {
          const s = this.currentGeneration();
          if (e.generation === Hr) return this.pointAtFloor(e, s, r);
          const i = this.selectionContext(s, n),
            a = this.inspectInstall(e.generation);
          if (s === e.generation && a.kind === "verified") {
            const v = this.noteCurrentCompatibility(a.manifest, n, i.lastServed);
            return this.cantRun = v === void 0 ? void 0 : e.generation, this.unavailableReason = void 0, v === void 0 ? {
              kind: "unchanged",
              generation: e.generation
            } : {
              kind: "unchanged",
              generation: e.generation,
              incompatible: v
            };
          }
          const o = a.kind === "verified" ? this.installedAt(e.generation) : void 0,
            l = {
              generation: e.generation,
              publication: t,
              hosts: n,
              selection: i,
              install: {
                kind: a.kind,
                installedAt: o
              }
            },
            d = {
              previous: s,
              pointer: e,
              publication: t,
              hosts: n,
              selection: i,
              lock: r
            },
            u = this.rememberedRefusal(l, s);
          if (u !== void 0) return this.keepCurrent(u, d);
          s === e.generation ? this.options.log.warn(`${Ze} current names generation ${e.generation.slice(0, 12)} but its install ${a.kind === "broken" ? a.problem : "is gone"}; staging it again`) : a.kind === "broken" && this.options.log.warn(`${Ze} installed ${this.installDirOf(e.generation)} ${a.problem}; downloading again`);
          const m = {
            hosts: n,
            selection: i,
            rollout: e.rollout,
            current: s,
            lock: r
          };
          let f;
          try {
            if (It.mkdirSync(this.versionsDir, {
              recursive: !0
            }), r.assertHeld(), this.sweepStaging(r), a.kind === "verified") await this.judgeGeneration(a.manifest, m, o);else {
              f = {
                clock: Ri.create()
              }, await this.download(e.generation, m, f);
              const v = await this.channelMovedDuringDownload(t, e.generation);
              if (v !== void 0) return this.timed(f, e.generation, v);
            }
            this.recordSequence(e, r), await this.flipCurrent(e.generation, r), f?.clock.stop();
          } catch (v) {
            return this.keepCurrent(this.timed(f, e.generation, this.failedStaging(v, l, e.generation)), d);
          }
          return this.refused = void 0, this.unavailableReason = void 0, this.keepFailed = void 0, this.cantRun = void 0, this.prune(new Set([e.generation, ...(s === void 0 ? [] : [s])]), r), this.options.log.info(s === e.generation ? `${Ze} re-staged generation ${e.generation.slice(0, 12)} that current already named` : `${Ze} staged generation ${e.generation.slice(0, 12)}` + (e.label === void 0 ? "" : ` (${e.label})`) + ` from ${this.options.channel}; current was ${s?.slice(0, 12) ?? "unset"}`), this.outcomes.applied("staged", e, s), this.timed(f, e.generation, {
            kind: "staged",
            generation: e.generation,
            previous: s
          });
        }
        async channelMovedDuringDownload(e, t) {
          const n = t.slice(0, 12);
          let r;
          try {
            r = await this.fetch(this.pointerUrl, Hc.bytes, "channel");
          } catch (s) {
            return this.fetchUnavailable("channel", s, `generation ${n} not staged: channel not read again after its download: ${Ie(s)}`, t);
          }
          if (Xd(r) !== e) return this.unavailable("stage", `generation ${n} not staged: the channel was published again during its download; what it names now is followed at the next poll`, {
            generation: t
          });
        }
        failedStaging(e, t, n) {
          const r = n.slice(0, 12);
          if (e instanceof yl) return this.unavailable("stage", `generation ${r} not staged: ${e.message}`, {
            generation: n
          });
          if (e instanceof WE) {
            const {
              failure: s
            } = e;
            return this.unavailable(QS(s) ? "disk_full" : ZS(s) ? "permissions" : "install", `cohort id at ${this.cohortFile} not read or drawn: ${e.message}; generation ${r} not placed in its rollout`, {
              generation: n
            });
          }
          return e instanceof wl ? this.fetchUnavailable("fetch", e, `generation ${r} not fetched: ${e.message}`, n) : cM(e) ? this.unavailable(QS(e) ? "disk_full" : ZS(e) ? "permissions" : "install", `generation ${r} not installed: ${e.message}`, {
            generation: n
          }) : e instanceof tn && e.check === "schema" && e.message.includes(": not JSON:") ? this.unavailable("fetch_not_json", `generation ${r} not json: ${e.message}`, {
            generation: n
          }) : e instanceof IL ? this.refuse(SL(t.publication), "pointer", `pointer: ${e.message}`) : e instanceof AL ? this.refuse(t, "rollout", `rollout: ${e.message}`) : e instanceof Xf ? this.refuse(t, "signature", `signature: ${e.message}`) : e instanceof tn ? this.refuse(t, e.check, `${e.check}: ${e.message}`) : this.refuse(t, "verify", `verify: ${Ie(e)}`);
        }
        async keepCurrent(e, {
          previous: t,
          pointer: n,
          publication: r,
          hosts: s,
          selection: i,
          lock: a
        }) {
          if (e.kind !== "refused" || t === void 0 || t === Hr || t === n.generation) return e;
          const o = this.inspectInstall(t);
          if (o.kind === "verified") {
            this.keepFailed = void 0;
            const d = this.noteCurrentCompatibility(o.manifest, s, i.lastServed);
            return this.cantRun = d === void 0 ? void 0 : t, e;
          }
          if (this.keepFailed?.settled && this.keepFailed.generation === t && this.keepFailed.publication === r) return e;
          const l = {
            clock: Ri.create()
          };
          try {
            It.mkdirSync(this.versionsDir, {
              recursive: !0
            }), a.assertHeld(), await this.download(t, {
              hosts: s,
              selection: i,
              rollout: n.rollout,
              current: t,
              lock: a
            }, l), l.clock.stop();
          } catch (d) {
            const u = this.failedKeeping(d, t, r);
            return u === void 0 ? e : this.timed(l, t, u);
          }
          return this.keepFailed = void 0, this.cantRun = void 0, this.unavailableReason = void 0, this.options.log.warn(`${Ze} current names generation ${t.slice(0, 12)} but its install ${o.kind === "broken" ? o.problem : "was gone"}; staged it again while ${e.generation === void 0 ? "the pointer" : `generation ${e.generation.slice(0, 12)}`} is refused`), this.timed(l, t, {
            kind: "staged",
            generation: t,
            previous: t
          });
        }
        failedKeeping(e, t, n) {
          const r = t.slice(0, 12);
          if (e instanceof yl) return this.unavailable("stage", `generation ${r} that current names not staged again: ${e.message}`, {
            generation: t
          });
          if (e instanceof tn && !CL.has(e.check)) {
            this.noteCurrentIncompatible(t, {
              check: e.check,
              reason: `${e.check}: ${e.message}`
            }), this.cantRun = t;
            return;
          }
          const s = e instanceof wl ? `generation ${r} that current names not fetched again: ${e.message}` : `generation ${r} that current names not installed again: ${e instanceof tn ? `${e.check}: ${e.message}` : e instanceof Xf ? `signature: ${e.message}` : Ie(e)}`,
            i = this.keepFailed?.generation === t && this.keepFailed.publication === n && this.keepFailed.reason === s;
          if (this.keepFailed = {
            generation: t,
            publication: n,
            reason: s,
            settled: i
          }, i) {
            this.options.log.warn(`${Ze} ${s}, twice in a row; not tried again under this publication of ${this.options.channel}, and the extension host serves its fallback meanwhile`), this.unavailableReason = void 0;
            return;
          }
          return e instanceof wl ? this.fetchUnavailable("fetch", e, s, t) : this.unavailable(QS(e) ? "disk_full" : ZS(e) ? "permissions" : "install", s, {
            generation: t
          });
        }
        timed(e, t, n) {
          if (e === void 0 || !(n.kind === "staged" || n.kind === "refused" || n.kind === "unavailable") || n.kind === "refused" && (n.generation === void 0 || zf.has(n.check))) return n;
          try {
            this.options.onStage?.({
              result: n.kind,
              channel: this.options.channel,
              ...this.moduleOf(t),
              durationMs: Math.round(e.clock.elapsed()),
              ...(e.fetch === void 0 ? {} : {
                fetch: e.fetch
              })
            });
          } catch (r) {
            this.options.log.warn(`${Ze} staging time not reported: ${Ie(r)}`);
          }
          return n;
        }
        async pointAtFloor(e, t, n) {
          if (t === Hr) return this.unavailableReason = void 0, {
            kind: "unchanged",
            generation: Hr
          };
          try {
            It.mkdirSync(this.versionsDir, {
              recursive: !0
            }), await this.flipCurrent(Hr, n);
          } catch (r) {
            return this.unavailable("kill_switch", `kill switch not applied: ${Ie(r)}`);
          }
          return this.refused = void 0, this.unavailableReason = void 0, this.currentIncompatibleReason = void 0, this.prune(new Set(t === void 0 ? [] : [t]), n), this.options.log.warn(`${Ze} kill switch: channel ${this.options.channel} points at the floor` + (e.reason === void 0 ? "" : ` (${e.reason})`) + `; current was ${t?.slice(0, 12) ?? "unset"}; extension hosts return to their packed floor at the next turn boundary`), this.outcomes.applied("kill_switch", e, t), {
            kind: "floor",
            previous: t
          };
        }
        inspectInstall(e) {
          const t = this.installDirOf(e),
            n = Xt.join(t, Ki);
          let r;
          try {
            r = It.readFileSync(n);
          } catch (s) {
            return this.verified.delete(e), pn(s, "ENOENT") || pn(s, "ENOTDIR") ? {
              kind: "absent"
            } : {
              kind: "broken",
              problem: `has an unreadable ${Ki} (${Ie(s)})`
            };
          }
          try {
            this.judgeSignature(e, r, () => {
              const a = lKe(t);
              return a === void 0 && this.oversizedSignature === e ? {
                kind: "too_large"
              } : $dt(a);
            });
            const s = sy(r, n);
            this.checkManifest(s, e);
            const i = Kdt(t, s);
            return this.verified.get(e) !== i && (lwe(t, s), this.verified.set(e, i)), {
              kind: "verified",
              manifest: s
            };
          } catch (s) {
            return this.verified.delete(e), {
              kind: "broken",
              problem: `does not verify (${s instanceof tn ? `${s.check}: ${s.message}` : s instanceof Xf ? `signature: ${s.message}` : Ie(s)})`
            };
          }
        }
        noteCurrentCompatibility(e, t, n) {
          return this.noteCurrentIncompatible(e.generation, yL(e, t, n));
        }
        noteCurrentIncompatible(e, t) {
          return this.currentIncompatibleReason !== t?.reason && (this.currentIncompatibleReason = t?.reason, t !== void 0 && this.options.log[zf.has(t.check) ? "info" : "warn"](`${Ze} current names generation ${e.slice(0, 12)}, which the extension host cannot run (${t.reason}); it serves its fallback until ${this.options.channel} moves`)), t;
        }
        idle({
          exited: e,
          ignored: t
        }) {
          const n = [...(e.length === 0 ? [] : [`extension host pid ${e.join(", ")} not running`]), ...t.map(a => `ignored ${a}`)],
            r = `no extension host has the agent harness on (${n.length === 0 ? `no descriptor under ${this.hostsDir}` : n.join("; ")})`,
            s = t.length > 0 ? "host_invalid" : e.length > 0 ? "host_exited" : "no_host",
            i = this.outcomes.following;
          return (i || this.idleReason !== r) && this.options.log[i ? "info" : "trace"](`${Ze} idle: ${r}`), this.idleReason = r, {
            kind: "idle",
            reason: r,
            code: s
          };
        }
        unavailable(e, t, {
          generation: n,
          transient: r,
          level: s = "warn"
        } = {}) {
          return this.unavailableReason !== t && (this.unavailableReason = t, this.options.log[s](`${Ze} unavailable, retrying every poll: ${t}`)), {
            kind: "unavailable",
            reason: t,
            code: e,
            generation: n,
            ...(r === void 0 ? {} : {
              transient: r
            })
          };
        }
        fetchUnavailable(e, t, n, r) {
          const s = hL(t);
          return this.unavailable(`${e}_${s}`, n, {
            generation: r,
            transient: kL.has(s) ? {
              phase: e,
              class: s
            } : void 0
          });
        }
        async fetch(e, t, n) {
          let r;
          for (let s = 0;; s++) {
            let i;
            try {
              i = await this.options.fetch(e, {
                maxBytes: t,
                requestIdleTimeoutMs: this.timing.requestIdleTimeoutMs
              });
            } catch (a) {
              const o = hL(a);
              if (s >= EL || !kL.has(o) || !Bdt(a) || this.lifetime.token.isCancellationRequested) throw new wl(e, a);
              r = o;
              const l = Math.round(Mje(s, bL.baseMs, bL.capMs, this.random));
              this.options.log.trace(`${Ze} ${o} fetching ${e.href}; attempt ${s + 2} of ${EL + 1} in ${l}ms`);
              try {
                await Rn(l, this.lifetime.token);
              } catch {
                throw new wl(e, a);
              }
              continue;
            }
            if (i.byteLength > t) throw new Error(`${e.href}: ${i.byteLength} bytes, more than the ${t} accepted`);
            return r !== void 0 && this.outcomes.retried({
              class: r,
              phase: n
            }), i;
          }
        }
        refusalKey({
          generation: e,
          publication: t,
          hosts: n,
          selection: r,
          install: s
        }) {
          const i = new Set(n.map(l => `rev=${l.interfaceRevision};caps=${[...l.requiredCapabilities].sort().join(",")};natives=${[...l.natives].sort().join(",")};client=${l.clientVersion ?? ""};floor=${l.floor.builtAt ?? ""}`)),
            a = l => l === void 0 ? "" : `${l.builtAt};${l.mainVersion ?? ""};${l.rollback === !0 ? "rollback" : ""}`,
            o = r.running === void 0 ? "" : `${r.running.generation};${a(r.running.module)};${r.running.stagedAt ?? ""}`;
          return `${e ?? "<pointer>"}|${t}|${i.size === 0 ? "no-host" : [...i].sort().join("|")}|running=${o}|last=${a(r.lastServed)}|install=${s.kind};${s.installedAt ?? ""}`;
        }
        holdKey({
          generation: e,
          publication: t
        }) {
          return `${e ?? "<pointer>"}|${t}|held`;
        }
        rememberedRefusal(e, t) {
          const n = this.refused;
          if (!(n === void 0 || !n.settled) && !(n.key !== this.refusalKey(e) && n.key !== this.refusalKey(SL(e.publication)) && n.key !== this.holdKey(e)) && !(t === e.generation && (n.generation === void 0 || n.check === "rollout"))) return {
            kind: "refused",
            generation: n.generation,
            reason: n.reason,
            check: n.check
          };
        }
        refuse(e, t, n) {
          const r = t === "rollout" ? this.holdKey(e) : this.refusalKey(e),
            {
              generation: s
            } = e,
            i = this.refused?.key === r && this.refused.reason === n;
          return i || this.options.log[zf.has(t) ? "info" : "warn"](`${Ze} refusing ${s === void 0 ? `pointer ${this.pointerUrl.href}` : `generation ${s.slice(0, 12)}`}: ${n}; current stays ${this.currentGeneration()?.slice(0, 12) ?? "unset"}`), this.refused = {
            key: r,
            generation: s,
            publication: e.publication,
            reason: n,
            check: t,
            settled: i || !CL.has(t)
          }, {
            kind: "refused",
            generation: s,
            reason: n,
            check: t
          };
        }
        removeQuietly(e, t) {
          try {
            return It.rmSync(e, {
              recursive: !0,
              force: !0
            }), !0;
          } catch (n) {
            return pn(n, "ENOENT") ? !0 : (t.quietly || this.options.log.warn(`${Ze} could not remove ${t.what} at ${e}: ${Ie(n)}`), !1);
          }
        }
        async fetchSignature(e) {
          const t = new URL(uM({
            generation: e,
            file: ys
          }), this.options.baseUrl);
          try {
            return {
              kind: "bytes",
              bytes: await this.fetch(t, zi.bytes, "fetch")
            };
          } catch (n) {
            const r = n instanceof wl ? hL(n) : void 0;
            if (r === "not_found" || r === "forbidden") return {
              kind: "absent"
            };
            if (r === "too_large") return {
              kind: "too_large"
            };
            throw n;
          }
        }
        judgeSignature(e, t, n) {
          const r = this.options.signatures;
          if (r === void 0) return;
          const s = n(),
            i = s.kind === "bytes" ? s.bytes : void 0,
            a = s.kind === "too_large" ? sKe() : oKe({
              manifest: t,
              signature: i,
              keys: r.keys
            }),
            o = `generation ${e.slice(0, 12)} ${cKe(a)}`;
          if (this.toldSignature.get(e) !== a.status) {
            this.toldSignature.set(e, a.status);
            const l = this.sequenceOf(e);
            this.options.onSignature?.({
              generation: e,
              status: a.status,
              ...(l === void 0 ? {} : {
                sequence: l
              })
            }), a.status === "valid" ? this.options.log.info(`${Ze} signature: ${o}`) : r.enforce || this.options.log.info(`${Ze} signature not enforced in this build: ${o}; staging it anyway`);
          }
          if (a.status !== "valid" && r.enforce) {
            const l = (a.status === "invalid" || a.status === "malformed") && i !== void 0 ? ` (${Ki} sha256 ${Xd(t).slice(0, 12)}, ${ys} sha256 ${Xd(i).slice(0, 12)})` : "";
            throw new Xf(`${o}${l}`);
          }
        }
        checkManifest(e, t) {
          if (e.generation !== t) throw new tn(`manifest is for generation ${e.generation.slice(0, 12)}, pointer names ${t.slice(0, 12)}`, "hash");
          Kqe(e);
        }
        selectionContext(e, t) {
          const n = this.lastServedGeneration(),
            r = n === void 0 ? void 0 : this.installedManifest(n),
            s = r === void 0 ? void 0 : iy(r);
          if (e === void 0 || e === Hr) return {
            lastServed: s,
            running: void 0
          };
          const i = this.installedManifest(e),
            a = i !== void 0 && yL(i, t, s) === void 0 ? {
              generation: e,
              module: iy(i),
              stagedAt: this.currentStagedAt()
            } : void 0;
          return {
            lastServed: s,
            running: a
          };
        }
        installedAt(e) {
          try {
            return It.statSync(Xt.join(this.installDirOf(e), Ki)).mtimeMs;
          } catch {
            return;
          }
        }
        currentStagedAt() {
          try {
            return It.statSync(this.currentPointerPath).mtimeMs;
          } catch {
            return;
          }
        }
        installedManifest(e) {
          try {
            const t = Xt.join(this.installDirOf(e), Ki);
            return sy(It.readFileSync(t), t);
          } catch {
            return;
          }
        }
        async download(e, t, n) {
          const {
              hosts: r,
              selection: s,
              lock: i
            } = t,
            a = new URL(uM({
              generation: e,
              file: Ki
            }), this.options.baseUrl),
            o = await this.fetch(a, qt.manifestBytes, "fetch"),
            l = this.options.signatures === void 0 ? {
              kind: "absent"
            } : await this.fetchSignature(e);
          this.judgeSignature(e, o, () => l), this.oversizedSignature = l.kind === "too_large" ? e : void 0;
          const d = sy(o, a.href);
          this.checkManifest(d, e), await this.judgeGeneration(d, t);
          const u = Object.values(d.files).reduce((v, T) => v + T.bytes, 0);
          if (u > RL) throw new tn(`${a.href}: declares ${u} bytes of files, more than the ${RL} a generation may have`, "schema");
          const m = {
              durationMs: 0,
              bytes: 0,
              files: 0
            },
            f = It.mkdtempSync(Xt.join(this.versionsDir, `${FE}${e.slice(0, 12)}-`));
          try {
            n.fetch = m;
            const v = Ri.create();
            try {
              for (const [T, S] of Object.entries(d.files)) {
                const k = await this.fetch(new URL(uM({
                  generation: e,
                  file: T
                }), this.options.baseUrl), S.bytes, "fetch");
                aj(T, S, k), m.bytes += k.byteLength, m.files++, It.writeFileSync(Xt.join(f, T), k);
              }
            } finally {
              m.durationMs = Math.round(v.elapsed());
            }
            It.writeFileSync(Xt.join(f, Ki), o), l.kind === "bytes" && It.writeFileSync(Xt.join(f, ys), l.bytes), this.stageSequence(f, e), lwe(f, d), await this.installStaged({
              generation: e,
              stagingDir: f
            }, r, i, s.lastServed);
          } catch (v) {
            throw this.removeQuietly(f, {
              what: "staging directory",
              quietly: !0
            }), v;
          }
          this.options.log.info(`${Ze} verified generation ${e.slice(0, 12)} (${d.label}, ${m.files} files, ${m.bytes} bytes fetched in ${m.durationMs}ms) -> ${this.installDirOf(e)}`);
        }
        async installStaged({
          generation: e,
          stagingDir: t
        }, n, r, s) {
          const i = this.installDirOf(e);
          if (!It.existsSync(i)) {
            await qf(r, {
              from: t,
              to: i
            }, sm);
            return;
          }
          const a = this.inspectInstall(e);
          if (a.kind === "verified" && yL(a.manifest, n, s) === void 0) {
            this.options.log.info(`${Ze} generation ${e.slice(0, 12)} was installed meanwhile; keeping that copy`), this.removeQuietly(t, {
              what: "staging directory",
              quietly: !0
            });
            return;
          }
          const o = Xt.join(this.versionsDir, `${FE}${e.slice(0, 12)}-replaced-${process.pid}-${Date.now().toString(36)}`);
          await qf(r, {
            from: i,
            to: o
          }, sm), await qf(r, {
            from: t,
            to: i
          }, sm), this.removeQuietly(o, {
            what: "replaced install",
            quietly: !0
          });
        }
        async flipCurrent(e, t) {
          const n = `${this.currentPointerPath}.${process.pid}.${Date.now().toString(36)}`;
          try {
            It.writeFileSync(n, `${e}
`), await qf(t, {
              from: n,
              to: this.currentPointerPath
            }, sm);
          } catch (r) {
            throw this.removeQuietly(n, {
              what: "pointer draft",
              quietly: !0
            }), r;
          }
        }
        sweepStaging(e) {
          for (const n of this.listVersions()) n.startsWith(FE) && (e.assertHeld(), this.removeQuietly(Xt.join(this.versionsDir, n), {
            what: "staging leftover"
          }));
          let t;
          try {
            t = It.readdirSync(this.options.rootDir);
          } catch {
            return;
          }
          for (const n of t) pwe.test(n) && (e.assertHeld(), this.removeQuietly(Xt.join(this.options.rootDir, n), {
            what: `${n.split(".")[0]} draft`
          }));
        }
        prune(e, t) {
          const n = this.lastServedGeneration(),
            r = this.servingGenerations();
          for (const s of this.listVersions()) {
            if (e.has(s) || s === n) continue;
            const i = r.get(s);
            if (i !== void 0) {
              this.options.log.info(`${Ze} keeping generation ${s.slice(0, 12)}: extension host pid ${i.join(", ")} still serving it`);
              continue;
            }
            if (s !== this.currentGeneration()) {
              try {
                t.assertHeld();
              } catch (a) {
                this.options.log.warn(`${Ze} prune stopped: ${Ie(a)}`);
                return;
              }
              this.removeQuietly(Xt.join(this.versionsDir, s), {
                what: `generation ${s.slice(0, 12)}`
              }) && (this.verified.delete(s), this.toldSignature.delete(s), this.options.log.trace(`${Ze} pruned generation ${s.slice(0, 12)}`));
            }
          }
        }
        listVersions() {
          try {
            return It.readdirSync(this.versionsDir);
          } catch {
            return [];
          }
        }
      };
    }
  });