class bo {
      constructor(e) {
        this.signerVerdicts = new Map(), this.verifySigner = async e => {
          let n;
          try {
            n = Bo(await (0, T.readFile)(e));
          } catch {
            return this.dependencies.verifySigner(e);
          }
          const a = this.signerVerdicts.get(n);
          if (void 0 !== a) return a;
          const t = this.dependencies.verifySigner(e).then(e => ("unverifiable" === e.kind && this.signerVerdicts.delete(n), e), e => {
            throw this.signerVerdicts.delete(n), e;
          });
          return this.signerVerdicts.set(n, t), t;
        }, this.options = e, this.dependencies = {
          ...wo,
          ...e.dependencies
        }, this.log = e.log ?? (() => {});
      }
      prepare(e) {
        return void 0 === this.inFlight && (this.inFlight = this.prepareOnce(e).finally(() => {
          this.inFlight = void 0;
        })), this.inFlight;
      }
      async resolveForLaunch() {
        const e = this.lastFailure;
        if (void 0 !== e && this.dependencies.now() - e.at < 15e3 && void 0 === this.inFlight) throw new yt(e.failure);
        const n = await this.prepare();
        if (n.ok) return this.lastFailure = void 0, n.resolved;
        throw this.lastFailure = {
          failure: n.failure,
          at: this.dependencies.now()
        }, this.log("error", `${vt(n.failure)}${n.failure.retryable ? "; retried on the next tool call" : ""}`), new yt(n.failure);
      }
      async prepareOnce(e) {
        if (e?.throwIfAborted(), !Ws(this.options.hostVersion)) return Oo("unsupported_host", `Cursor ${this.options.hostVersion} predates the ${yo.productName} host floor ${Ks}; update Cursor`);
        const n = ct({
          ...this.options,
          skipDownloadCache: !0
        });
        if ("env-override" === n?.source) return {
          ok: !0,
          resolved: n
        };
        const a = this.options.nodeArch ?? process.arch,
          t = function (e) {
            return "x64" === e || "arm64" === e ? e : void 0;
          }(a);
        if (void 0 === t) return Oo("unsupported_host", `${yo.productName} publishes x64 and arm64 builds only; this Cursor is ${a}`);
        const s = await this.readRelease(t);
        e?.throwIfAborted();
        const o = s.manifestUrl;
        if (void 0 === o) {
          if (s.unreadable) {
            const n = await this.verifiedCommittedInstall(t, e);
            if ("locked" === n.kind) return Oo("install_locked", `another Cursor window is installing ${yo.productName}; try again in a moment`);
            if ("resolved" === n.kind) return this.log("warn", `the ${yo.productName} release config could not be read; using the verified cached release ${Po(n.manifest)} at ${n.resolved.executablePath}`), {
              ok: !0,
              resolved: n.resolved
            };
          } else void 0 !== n && this.log("warn", `the ${yo.productName} release config read empty for ${t} (the Statsig fallback, or no release is configured); no download is attempted and the ${n.source} sidecar at ${n.executablePath} is kept`);
          return void 0 !== n ? {
            ok: !0,
            resolved: n
          } : Oo("unavailable", s.unreadable ? `no ${yo.productName} sidecar is installed and the release config could not be read` : `no ${yo.productName} sidecar is installed and the release config read empty for ${t} (the Statsig fallback, or no release is configured for this build)`);
        }
        if (!this.options.allowManifestDownload) return void 0 !== n ? (this.log("info", `Ignoring the ${yo.productName} CDN manifest in Cursor Dev; using the ${n.source} sidecar at ${n.executablePath}`), {
          ok: !0,
          resolved: n
        }) : Oo("unavailable", `the downloaded ${yo.productName} sidecar requires a signed Labs or production Cursor client; Cursor Dev needs a local sidecar in ${_.join("%USERPROFILE%", ...et)} or CUA_SERVICE_EXE`);
        try {
          ho(o, t);
        } catch (e) {
          return Oo("config_invalid", `the configured ${yo.productName} release is not an exact immutable Windows release for ${t}`, St(e));
        }
        const r = mt(this.options.homeDir ?? (0, v.homedir)());
        let i;
        try {
          await (0, T.mkdir)(r, {
            recursive: !0,
            mode: 448
          }), i = await Na(r, () => this.installUnderLock(r, o, t, {
            hasFallback: void 0 !== n,
            signal: e
          }), this.lockOptions());
        } catch (n) {
          if (e?.aborted) throw n;
          if (n instanceof ya) return Oo("install_locked", `another Cursor window is installing ${yo.productName}; try again in a moment`);
          i = {
            ok: !1,
            failure: Ao(n)
          };
        }
        return i.ok || void 0 === n ? i : (this.log("warn", `${vt(i.failure)}; falling back to the ${n.source} sidecar at ${n.executablePath}`), {
          ok: !0,
          resolved: n
        });
      }
      async installUnderLock(e, n, a, t) {
        const {
            hasFallback: s,
            signal: o
          } = t,
          r = _.join(e, at);
        await xo(e, r), await Uo(e);
        const i = await Do(e, a);
        if (i?.metadata.manifestUrl === n) try {
          return await this.verifyImage(r, i.manifest, a), this.log("info", `the configured ${yo.productName} release ${Po(i.manifest)} is already installed for ${a}; nothing to download`), Mo(r);
        } catch (e) {
          if (o?.throwIfAborted(), Co(e)) return this.log("warn", `cached ${yo.productName} sidecar is kept but not launched: ${St(e)}`), {
            ok: !1,
            failure: Ao(e)
          };
          this.log("warn", `cached ${yo.productName} sidecar failed verification and will be replaced: ${St(e)}`);
        }
        const m = this.recentRefreshFailure();
        if (void 0 !== m) if (void 0 !== i) try {
          return await this.verifyImage(r, i.manifest, a), Mo(r);
        } catch (e) {
          if (o?.throwIfAborted(), Co(e)) return {
            ok: !1,
            failure: Ao(e)
          };
        } else if (s || "signature_unverifiable" === m.code) return {
          ok: !1,
          failure: m
        };
        let l;
        try {
          l = vo((await Xs(n, {
            maxBytes: 262144
          }, Lo(o, 15e3), this.dependencies.fetch, this.dependencies.backoff)).toString("utf8"), {
            manifestUrl: n,
            arch: a
          });
        } catch (e) {
          return this.fallbackToCache(e, i, r, a, o);
        }
        try {
          const t = await Xs(l.artifact.url, {
            maxBytes: oo,
            expectedBytes: l.artifact.bytes
          }, Lo(o, 6e4), this.dependencies.fetch, this.dependencies.backoff);
          if (Bo(t) !== l.artifact.sha256) throw new Et("download_corrupt", `the downloaded ${yo.productName} sidecar did not match its published SHA-256`);
          const s = _.join(e, `${So}${l.artifact.sha256}-${(0, f.randomUUID)()}.exe`);
          try {
            await async function (e, n) {
              try {
                await (0, T.writeFile)(e, n, {
                  flag: "wx",
                  mode: 448
                });
              } catch (n) {
                throw new Et("install_failed", `the ${yo.productName} sidecar could not be written to ${_.dirname(e)}`, St(n));
              }
            }(s, t), await this.verifyImage(s, l, a), await async function (e, n, a) {
              const t = _.join(e, `${No}${Date.now()}-${(0, f.randomUUID)()}.exe`);
              let s = !1;
              try {
                (await Go(a)) && (await (0, T.rename)(a, t), s = !0), await (0, T.rename)(n, a);
              } catch (n) {
                throw s && (await (0, T.rm)(a, {
                  force: !0
                }).catch(() => {}), await (0, T.rename)(t, a).catch(() => {})), new Et("install_failed", `the ${yo.productName} sidecar could not be moved into ${e}`, St(n));
              }
              s && (await (0, T.rm)(t, {
                force: !0
              }).catch(() => {}));
            }(e, s, r);
          } finally {
            await (0, T.rm)(s, {
              force: !0
            }).catch(() => {});
          }
          await Fo(_.join(e, Eo), `${JSON.stringify(l)}\n`);
          const i = {
            schemaVersion: 1,
            manifestUrl: n,
            sha256: l.executable.signedSha256
          };
          return await Fo(_.join(e, st), `${JSON.stringify(i)}\n`), await Uo(e), this.lastRefreshFailure = void 0, this.log("info", `installed ${yo.productName} sidecar ${Po(l)} for ${a}`), Mo(r);
        } catch (e) {
          return this.fallbackToCache(e, i, r, a, o);
        }
      }
      async readRelease(e) {
        let n;
        try {
          n = await this.options.readManifestConfig();
        } catch (e) {
          return this.log("warn", `the ${yo.productName} release config could not be read; a verified cached release or the development sidecar is used instead: ${St(e)}`), {
            manifestUrl: void 0,
            unreadable: !0
          };
        }
        const a = n?.[e];
        return "string" != typeof a || "" === a ? {
          manifestUrl: void 0,
          unreadable: !1
        } : (this.log("info", `${yo.productName} release for ${e}, from the Statsig config: ${a}`), {
          manifestUrl: a,
          unreadable: !1
        });
      }
      async verifiedCommittedInstall(e, n) {
        const a = mt(this.options.homeDir ?? (0, v.homedir)());
        if (!(await async function (e) {
          try {
            return (await (0, T.lstat)(e)).isDirectory();
          } catch {
            return !1;
          }
        }(a))) return {
          kind: "none"
        };
        const t = _.join(a, at);
        try {
          return await Na(a, async () => {
            await xo(a, t);
            const n = await Do(a, e);
            return void 0 === n ? {
              kind: "none"
            } : (await this.verifyImage(t, n.manifest, e), {
              kind: "resolved",
              resolved: {
                executablePath: t,
                source: "download-cache"
              },
              manifest: n.manifest
            });
          }, this.lockOptions());
        } catch (e) {
          if (n?.aborted) throw e;
          return e instanceof ya ? {
            kind: "locked"
          } : (this.log("warn", `cached ${yo.productName} sidecar is not usable while the release config is unreadable: ${St(e)}`), {
            kind: "none"
          });
        }
      }
      lockOptions() {
        return {
          staleRecovery: {
            staleAfterMs: 6e5,
            isPidAlive: this.dependencies.isPidAlive,
            now: this.dependencies.now,
            onRecovered: e => this.log("warn", Ea(e))
          },
          onReleaseError: e => {
            this.log("warn", `the ${yo.productName} install lock could not be released; other windows wait for this one to exit or for the lock to go stale: ${St(e)}`);
          }
        };
      }
      recentRefreshFailure() {
        const e = this.lastRefreshFailure;
        return void 0 !== e && this.dependencies.now() - e.at < 3e5 ? e.failure : void 0;
      }
      async fallbackToCache(e, n, a, t, s) {
        if (s?.aborted) throw e;
        const o = Ao(e);
        if (this.lastRefreshFailure = {
          failure: o,
          at: this.dependencies.now()
        }, void 0 !== n) try {
          return await this.verifyImage(a, n.manifest, t), this.log("info", `using the cached ${yo.productName} sidecar ${Po(n.manifest)}; release refresh failed: ${vt(o)}`), Mo(a);
        } catch (e) {
          this.log("warn", `cached ${yo.productName} sidecar failed verification: ${St(e)}`);
        }
        return {
          ok: !1,
          failure: o
        };
      }
      async verifyImage(e, n, a) {
        let t;
        try {
          const n = await (0, T.lstat)(e);
          if (!n.isFile() || n.isSymbolicLink()) throw new Error("not a regular file");
          t = await (0, T.readFile)(e);
        } catch (n) {
          throw new Et("install_failed", `the ${yo.productName} sidecar at ${e} could not be read`, St(n));
        }
        if (t.length !== n.executable.bytes || Bo(t) !== n.executable.signedSha256) throw new Et("download_corrupt", `the ${yo.productName} sidecar at ${e} does not match its manifest`);
        try {
          !function (e, n) {
            if (e.length < 64 || 23117 !== e.readUInt16LE(0)) throw new Error("no MZ header");
            const a = e.readUInt32LE(60);
            if (a + 26 > e.length || 17744 !== e.readUInt32LE(a)) throw new Error("no PE signature");
            const t = e.readUInt16LE(a + 4),
              s = "x64" === n ? 34404 : 43620;
            if (t !== s) throw new Error(`machine 0x${t.toString(16)} is not ${n} (0x${s.toString(16)})`);
            if (523 !== e.readUInt16LE(a + 24)) throw new Error("not a PE32+ (64-bit) image");
          }(t, a);
        } catch (n) {
          throw new Et("signature_mismatch", `the ${yo.productName} sidecar at ${e} is not a Windows ${a} executable`, St(n));
        }
        const s = await this.verifySigner(e);
        if ("unverifiable" === s.kind) throw new Et("signature_unverifiable", `the ${yo.productName} sidecar at ${e} could not be checked for its Authenticode signature; it is not launched until the check succeeds`, s.detail);
        if ("trusted" !== s.kind || !At(s.subject)) throw new Et("signature_mismatch", `the ${yo.productName} sidecar at ${e} is ${function (e) {
          switch (e.kind) {
            case "trusted":
            case "untrusted-signer":
              return `signed by ${e.subject}`;
            case "unsigned":
              return `not validly signed (${e.detail})`;
            case "unverifiable":
              return `unverifiable (${e.detail})`;
          }
        }(s)}; only a build signed by ${yo.pinnedSignerSubjects.join(" or ")} is launched`);
      }
    }
    function Co(e) {
      return e instanceof Et && "signature_unverifiable" === e.code;
    }
    function Oo(e, n, a) {
      return {
        ok: !1,
        failure: ht(e, n, a)
      };
    }
    function Mo(e) {
      return {
        ok: !0,
        resolved: {
          executablePath: e,
          source: "download-cache"
        }
      };
    }
    function Po(e) {
      return `${e.sidecarVersion} (${e.lane}, ${e.sourceSha.slice(0, 12)})`;
    }
    function Ao(e) {
      return e instanceof Et ? e.toFailure() : e instanceof ko ? ht("manifest_invalid", `the published ${yo.productName} release manifest was refused`, e.message) : to(e) ?? ht("install_failed", `installing the ${yo.productName} sidecar failed`, St(e));
    }
    async function Do(e, n) {
      try {
        const a = Ro.safeParse(JSON.parse(await (0, T.readFile)(_.join(e, st), "utf8")));
        if (!a.success) return;
        const t = a.data,
          s = vo(await (0, T.readFile)(_.join(e, Eo), "utf8"), {
            manifestUrl: t.manifestUrl,
            arch: n
          });
        if (s.executable.signedSha256 !== t.sha256) return;
        return {
          metadata: t,
          manifest: s
        };
      } catch {
        return;
      }
    }
    async function xo(e, n) {
      if (await Go(n)) return;
      let a;
      try {
        a = await (0, T.readdir)(e);
      } catch {
        return;
      }
      const t = a.filter(e => e.startsWith(No)).sort().at(-1);
      void 0 !== t && (await (0, T.rename)(_.join(e, t), n).catch(() => {}));
    }
    async function Uo(e) {
      let n;
      try {
        n = await (0, T.readdir)(e);
      } catch {
        return;
      }
      const a = !(await Go(_.join(e, at)));
      for (const t of n) (t.startsWith(So) || t.startsWith(No) && !a || t.startsWith(Io)) && (await (0, T.rm)(_.join(e, t), {
        force: !0
      }).catch(() => {}));
    }
    async function Fo(e, n) {
      const a = _.join(_.dirname(e), `${Io}${(0, f.randomUUID)()}`);
      try {
        await (0, T.writeFile)(a, n, {
          flag: "wx",
          mode: 384
        }), await (0, T.rename)(a, e);
      } catch (n) {
        throw new Et("install_failed", `the ${yo.productName} install record could not be written to ${_.dirname(e)}`, St(n));
      } finally {
        await (0, T.rm)(a, {
          force: !0
        }).catch(() => {});
      }
    }
    function Lo(e, n) {
      const a = AbortSignal.timeout(n);
      return void 0 === e ? a : AbortSignal.any([e, a]);
    }
    function Bo(e) {
      return (0, f.createHash)("sha256").update(e).digest("hex");
    }
    async function Go(e) {
      try {
        return await (0, T.lstat)(e), !0;
      } catch {
        return !1;
      }
    }
    const qo = "- When the task needs Computer Use, go straight to the action it needs; computer_check_permissions is not required first. Do not call Computer Use tools in parallel; they act on one machine and run one at a time.",
      jo = "- If an action is refused because Accessibility or Screen Recording is off, tell the user what the refusal says and retry the action after they allow Computer Use.",
      $o = ["These tools drive one macOS app in the background. They do not take the display or move the real cursor.", "", qo, '- Default to an app target: call computer_apps or computer_resolve_app, then pass {"scope":"app","pid":…,"target_id":…} on every action. Do not call computer_start_control first.', "- Observe with computer_screenshot (app target) for the image. Call computer_app_state when you need element ids (first observe, or a screenshot that omitted snapshot_id). Skip computer_app_state when a screenshot reused a live snapshot_id. computer_wait only delays; it returns no image. Prefer computer_set_value or computer_type with element_id. Without element_id, computer_type inserts into the click-selected field via AX, or the focused field. A missed click target is refused. If nothing is focused, click a field first. Does not raise or move the real cursor. Screen-scope typing is refused.", "- Spotlight, Notification Center, and menu extras are not listed by computer_apps and are unsupported.", "- computer_start_control is escalation only: it takes the Mac and moves the real cursor. Use it only when the user asks to take over the display. After screen-scope work, call computer_release_control.", jo].join("\n"),
      Yo = ["These tools control the local desktop: they read the real screen and send real mouse and keyboard input.", "", qo, "- Look before you click: take a screenshot before your first coordinate action, and rely on the fresh screenshot every action returns instead of assuming the screen is unchanged.", "- Before the first input action, call computer_start_control. A later explicit start is required after the user stops control or the helper restarts.", "- Every input action returns a screenshot of the screen after the action. If the result is not what you expected, take another screenshot before retrying.", jo, "- After the final input action, call computer_release_control as cleanup.", "- Use screen scope. Private-worker computer-use has no app pid or element_id."].join("\n");
    var Vo = a(2590);
    const Jo = 1048576;
    let Ko;
    function Wo() {
      if (void 0 === Ko) {
        const e = async function () {
          const [{
            createJimp: e
          }, {
            default: n
          }, {
            default: t
          }, {
            default: s,
            msBmp: o
          }, {
            default: r
          }, {
            default: i
          }, {
            methods: m
          }] = await Promise.all([Promise.all([a.e(716), a.e(273)]).then(a.bind(a, 5273)), a.e(621).then(a.bind(a, 7621)), a.e(502).then(a.bind(a, 6502)), Promise.all([a.e(716), a.e(691)]).then(a.bind(a, 3691)), a.e(46).then(a.bind(a, 3046)), a.e(928).then(a.bind(a, 9928)), a.e(853).then(a.bind(a, 5853))]);
          return e({
            formats: [n, t, s, o, r, i],
            plugins: [m]
          });
        }().catch(n => {
          throw Ko === e && (Ko = void 0), n;
        });
        Ko = e;
      }
      return Ko;
    }