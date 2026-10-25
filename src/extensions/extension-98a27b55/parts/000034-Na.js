async function Na(e, n, a = {}) {
      const t = _.join(e, ha);
      await async function (e, n) {
        try {
          await (0, T.mkdir)(e, {
            mode: 448
          });
        } catch (a) {
          if (!wa(a)) throw a;
          if (void 0 === n) throw new ya();
          const t = await async function (e, n) {
            const a = (n.now ?? Date.now)(),
              t = n.isPidAlive ?? Ra,
              s = await async function (e) {
                try {
                  const n = JSON.parse(await (0, T.readFile)(e, "utf8"));
                  if ("object" == typeof n && null !== n && "pid" in n && "number" == typeof n.pid && Number.isInteger(n.pid) && n.pid > 0 && "createdAt" in n && "number" == typeof n.createdAt && Number.isFinite(n.createdAt)) return {
                    pid: n.pid,
                    createdAt: n.createdAt
                  };
                } catch {}
                return;
              }(_.join(e, va));
            if (void 0 !== s) {
              const e = t(s.pid),
                o = a - s.createdAt;
              return {
                stale: !e || o > n.staleAfterMs,
                recovered: {
                  ownerPid: s.pid,
                  ownerAlive: e,
                  ageMs: o
                }
              };
            }
            try {
              const t = a - (await (0, T.stat)(e)).mtimeMs;
              return {
                stale: t > n.staleAfterMs,
                recovered: {
                  ownerPid: void 0,
                  ownerAlive: !1,
                  ageMs: t
                }
              };
            } catch {
              return {
                stale: !0
              };
            }
          }(e, n);
          if (!t.stale) throw new ya();
          const s = `${e}.stale-${(0, f.randomUUID)()}`;
          let o = !1;
          try {
            await (0, T.rename)(e, s), o = !0;
          } catch (e) {
            if (!function (e) {
              return e instanceof Error && "code" in e && "ENOENT" === e.code;
            }(e)) throw e;
          }
          await (0, T.rm)(s, {
            recursive: !0,
            force: !0
          }), o && void 0 !== t.recovered && n.onRecovered?.(t.recovered);
          try {
            await (0, T.mkdir)(e, {
              mode: 448
            });
          } catch (e) {
            if (wa(e)) throw new ya();
            throw e;
          }
        }
        if (void 0 !== n) try {
          const a = {
            pid: n.pid ?? process.pid,
            createdAt: (n.now ?? Date.now)()
          };
          await (0, T.writeFile)(_.join(e, va), JSON.stringify(a), {
            mode: 384
          });
        } catch (n) {
          throw await (0, T.rm)(e, {
            recursive: !0,
            force: !0
          }), n;
        }
      }(t, a.staleRecovery);
      try {
        return await n();
      } finally {
        await async function (e, n) {
          const a = n.releaseRetryDelaysMs ?? Sa;
          let t;
          for (let n = 0; n <= a.length; n += 1) {
            n > 0 && (await Ia(a[n - 1]));
            try {
              return void (await (0, T.rm)(e, {
                recursive: !0,
                force: !0
              }));
            } catch (e) {
              t = e;
            }
          }
          if (void 0 === n.onReleaseError) throw t;
          n.onReleaseError(t);
        }(t, a);
      }
    }
    function Ia(e) {
      return new Promise(n => setTimeout(n, e));
    }
    function Ra(e) {
      try {
        return process.kill(e, 0), !0;
      } catch (e) {
        return e instanceof Error && "code" in e && "EPERM" === e.code;
      }
    }
    function wa(e) {
      return e instanceof Error && "code" in e && "EEXIST" === e.code;
    }
    function ba(e) {
      return {
        staleRecovery: {
          staleAfterMs: 6e5,
          onRecovered: n => e?.(Ea(n))
        }
      };
    }
    const Ca = e(Symbol("computer-use:conversation-id"), void 0);
    class Oa extends Error {
      constructor(e, n) {
        super(e), this.code = n, this.name = "ComputerUseBackendError";
      }
    }
    class Ma extends Oa {
      constructor(e, n) {
        super(e.message, e.code), this.refusal = e, this.cause = n, this.name = "ComputerUseRefusalError";
      }
    }
    class Pa extends Error {
      constructor(e) {
        super(e), this.name = "MacRPCProtocolError";
      }
    }
    const Aa = class e {
      static parseServiceState(n) {
        const a = ma.safeParse(e.parseJSON(n, "service state")),
          t = a.success && "unix-json-rpc" === a.data.transport ? a.data : void 0,
          s = void 0 === t ? void 0 : t.rpcSocketPath ?? t.appControlSocketPath;
        if (void 0 === t || null == s || !Number.isSafeInteger(t.pid) || t.pid <= 0) throw new Pa("computer-use service state is malformed");
        return {
          rpcSocketPath: s,
          pid: t.pid,
          ...(null != t.protocolMajor && {
            protocolMajor: t.protocolMajor
          }),
          updatedAt: t.updatedAt
        };
      }
      static parseResponse({
        line: n,
        expectedID: a
      }) {
        const t = ta.safeParse(e.parseJSON(n.toString("utf8"), "RPC response"));
        if (!t.success) throw new Pa("computer-use RPC response is malformed");
        if (void 0 !== t.data.id && null !== t.data.id && t.data.id !== a) throw new Pa("computer-use RPC response ID did not match");
        return t.data;
      }
      static parseJSON(e, n) {
        try {
          return JSON.parse(e);
        } catch {
          throw new Pa(`computer-use ${n} is not valid JSON`);
        }
      }
    };
    Aa.responseMaxBytes = 33554432;
    let Da = Aa;
    const xa = (0, y.promisify)(k.execFile),
      Ua = new Set(["computer_use_click", "computer_use_mouse_move", "computer_use_drag", "computer_use_typing", "computer_use_press_key", "computer_use_scroll"]);
    function Fa(e) {
      return [...(e.accessibilityTrusted ? [] : ["Accessibility"]), ...(e.screenRecordingGranted ? [] : ["Screen Recording"])];
    }
    function La(e) {
      (0, k.spawn)("/usr/bin/open", ["-n", "-g", e], {
        stdio: "ignore"
      }).unref();
    }
    class Ba extends Error {
      constructor(e, n = !1) {
        super(e), this.requestMayHaveBeenDelivered = n, this.name = "MacComputerUseRPCError";
      }
    }
    const Ga = class e {
      constructor(e, n = La, a, t, s) {
        this.mode = e, this.launchHelper = n, this.onPermissionsBlocked = a, this.selectedHelper = t, this.onTargetedCompanionCall = s, this.sessionQueue = Promise.resolve(), this.companionSessionId = (0, f.randomUUID)(), this.activeToolCalls = 0, this.hasUnknownInputOutcome = !1, this.permissionEpisodePrompted = !1, this.permissionGrantCached = !1;
      }
      get appSupportFolder() {
        return (this.selectedHelper?.identity ?? Ta).appSupportFolder;
      }
      static isInstalled() {
        return void 0 !== fa();
      }
      static async assertNoRunningHelperForInstall() {
        const n = await e.readServiceState(Ta.appSupportFolder);
        if (void 0 !== n && e.isProcessAlive(n.pid)) throw new Ba("Another Cursor Computer Use helper is running. Quit other Cursor windows and retry.");
      }
      screenshot(e) {
        return this.callTool(e, "computer_use_screenshot", {});
      }
      startControl(n) {
        return this.enqueueSessionOperation(async () => {
          const a = this.pendingStartRequestId ?? (0, f.randomUUID)();
          this.pendingStartRequestId = a;
          const t = () => this.sendRequest(n, () => ({
            id: e.requestID,
            method: "control/start",
            requestID: a,
            mode: this.mode
          }), e.defaultCallTimeoutMs, "control/start");
          let s;
          try {
            s = await t();
          } catch (e) {
            if (!(e instanceof Ba && e.requestMayHaveBeenDelivered)) throw e;
            s = await t();
          }
          if (void 0 !== s.error && (this.pendingStartRequestId = void 0, e.throwIfRPCError(s)), void 0 === s.sessionId) throw new Ba("computer-use control start returned no session");
          this.activeSessionId = s.sessionId, this.hasUnknownInputOutcome = !1, this.pendingStartRequestId = void 0;
        });
      }
      releaseControl(n) {
        return this.enqueueSessionOperation(() => {
          const a = this.activeSessionId;
          return void 0 === a ? Promise.resolve() : this.runWithSession(n, a, async () => {
            const t = await this.sendRelease(n, a);
            if (e.throwIfRPCError(t), !0 !== t.ok) throw new Ba("computer-use control release returned no status");
            this.activeSessionId = void 0;
          });
        });
      }
      click(e, n) {
        return this.callInput(e, "computer_use_click", {
          x: n.coordinate.x,
          y: n.coordinate.y,
          button: n.button,
          count: n.count
        });
      }
      scroll(e, n) {
        return this.callInput(e, "computer_use_scroll", {
          x: n.coordinate.x,
          y: n.coordinate.y,
          direction: n.direction,
          amount: n.amount
        });
      }
      move(e, n) {
        return this.callInput(e, "computer_use_mouse_move", {
          x: n.x,
          y: n.y
        });
      }
      drag(e, n) {
        return this.callInput(e, "computer_use_drag", {
          button: n.button,
          path: n.path
        });
      }
      typeText(e, n) {
        return this.callInput(e, "computer_use_typing", {
          value: n
        });
      }
      pressKey(e, n) {
        return this.callInput(e, "computer_use_press_key", {
          key: n
        });
      }
      async checkPermissions(e) {
        const n = await this.callTool(e, "computer_use_check_permissions", {}),
          a = n.structuredContent?.permissions;
        if (void 0 === a) throw new Ba("computer-use sidecar returned no permission status");
        const t = this.observePermissionStatus({
          accessibilityTrusted: a.accessibilityTrusted,
          screenRecordingGranted: a.screenRecordingGranted
        });
        return t.accessibilityTrusted && t.screenRecordingGranted ? n : {
          ...n,
          message: `${n.message.trim()} Go ahead with the Computer Use action the task needs; if a missing permission blocks it, the refusal says what the user has to do.`.trim()
        };
      }
      async callCompanion(e, n, a) {
        const t = e.get(Ca),
          s = await this.callSidecarTool(e, {
            name: n,
            args: {
              ...a,
              session_id: t ?? this.companionSessionId
            },
            mode: "companion",
            latchesUnknownOutcome: !1
          });
        return void 0 !== t && void 0 !== a.pid && this.onTargetedCompanionCall?.(t), s;
      }
      callTool(e, n, a, t) {
        return this.callSidecarTool(e, {
          name: n,
          args: a,
          mode: this.mode,
          sessionId: t,
          latchesUnknownOutcome: Ua.has(n)
        });
      }
      async callSidecarTool(e, n) {
        this.beginToolCall(n.latchesUnknownOutcome);
        try {
          return await this.callToolUnchecked(e, n);
        } finally {
          this.activeToolCalls -= 1;
        }
      }
      beginToolCall(e) {
        if (void 0 !== this.restartPromise) throw new Ba("Computer Use permissions are refreshing. Wait for refresh to finish.");
        if (this.hasUnknownInputOutcome && e) throw new Ba("Computer Use cannot send more input after an action with an unknown outcome. Start a new control session before trying again.");
        this.activeToolCalls += 1;
      }
      getPermissionStatus() {
        return this.sendPermissionStatus();
      }
      async getOrLaunchPermissionStatus(e) {
        const n = await this.ensureSocketPath(e);
        return this.sendPermissionStatus(n);
      }
      async companionPreview(e, n = {}) {
        const a = Hn.safeParse(await this.sendCompanion("companion/preview", e, n));
        if (!a.success) throw new Ba("computer-use sidecar returned no companion preview");
        return a.data;
      }
      async focusCompanionWindow(e, n) {
        await this.sendCompanion("companion/focus", e, {
          windowId: n
        });
      }
      async sendCompanion(n, a, t) {
        const s = await e.sendOnce(await this.passiveSocketPath(), {
          id: e.requestID,
          method: n,
          sessionId: a,
          arguments: t,
          deadlineEpochSeconds: Date.now() / 1e3 + e.previewTimeoutMs / 1e3
        }, e.previewTimeoutMs);
        if (void 0 !== s.error) throw new Ba(s.error);
        return s.payload;
      }
      preflight(n) {
        const a = this.preflightPromise;
        if (void 0 !== a) return a;
        if (void 0 !== this.permissionEpisodeDenial) return Promise.reject(e.permissionsBlockedError(this.permissionEpisodeDenial, this.permissionEpisodePrompted));
        const t = this.runPreflight(n).finally(() => {
          this.preflightPromise === t && (this.preflightPromise = void 0);
        });
        return this.preflightPromise = t, t;
      }
      async refreshPermissionEpisode(e) {
        let n = this.restartPromise;
        if (void 0 === n) {
          for (; void 0 !== this.preflightPromise;) await this.preflightPromise.catch(() => {});
          n = this.restartAndGetPermissionStatus(e);
        }
        const a = await n;
        return this.permissionEpisodeDenial = a.accessibilityTrusted && a.screenRecordingGranted ? void 0 : a, a;
      }
      async appIconDataUri(n, a) {
        const t = await this.ensureSocketPath(n),
          s = await e.sendOnce(t, {
            id: e.requestID,
            method: "apps/icon",
            arguments: {
              bundlePath: a
            }
          }, e.defaultCallTimeoutMs),
          o = void 0 === s.error ? s.payload?.pngBase64 : void 0;
        return "string" == typeof o && o.length > 0 ? `data:image/png;base64,${o}` : void 0;
      }
      async openPermissionSettings(n, a) {
        const t = await this.ensureSocketPath(n),
          s = await e.sendOnce(t, {
            id: e.requestID,
            method: "permissions/open-settings",
            permission: a
          }, e.defaultCallTimeoutMs);
        if (void 0 !== s.error) throw new Ba(s.error);
        const o = s.permissionSettings;
        if (void 0 === o || o.permission !== a) throw new Ba("computer-use sidecar returned an invalid permission settings result");
        if (!o.opened) throw new Ba(`Could not open ${"accessibility" === a ? "Accessibility" : "Screen & System Audio Recording"} in System Settings.`);
        return o;
      }
      restartAndGetPermissionStatus(e) {
        if (this.activeToolCalls > 0 || this.hasUnknownInputOutcome) throw new Ba("Computer Use cannot restart during an active action or after an input action with an unknown outcome.");
        const n = this.restartPromise;
        if (void 0 !== n) return n;
        const a = this.enqueueSessionOperation(() => this.restartAndGetPermissionStatusUnchecked(e)).finally(() => {
          this.restartPromise === a && (this.restartPromise = void 0);
        });
        return this.restartPromise = a, a;
      }
      async callToolUnchecked(n, {
        name: a,
        args: t,
        mode: s,
        sessionId: o,
        latchesUnknownOutcome: r
      }) {
        const i = Math.max(e.defaultCallTimeoutMs, "remote" === s && "computer_use_typing" === a && "string" == typeof t.value ? 12 * t.value.length + 5e3 : 0),
          m = await this.sendRequest(n, () => {
            const n = Date.now() / 1e3;
            return {
              id: e.requestID,
              method: "tools/call",
              requestID: (0, f.randomUUID)(),
              name: a,
              arguments: t,
              timeoutSeconds: i / 1e3,
              startedAtEpochSeconds: n,
              deadlineEpochSeconds: n + i / 1e3,
              mode: s,
              ...(void 0 !== o && {
                sessionId: o
              })
            };
          }, i, a, r);
        e.throwIfRPCError(m);
        const l = m.result;
        if (void 0 === l) throw new Ba(`computer-use tool ${a} returned no result`);
        if (l.isError) {
          const e = l.message.trim();
          if (r && "user_aborted" !== l.structuredContent?.error?.type) throw this.hasUnknownInputOutcome = !0, new Ba(e.length > 0 ? e : `computer-use tool ${a} reported an error`, !0);
          throw new Oa(e.length > 0 ? e : `computer-use tool ${a} reported an error`, "user_aborted" === l.structuredContent?.error?.type ? "user_aborted" : void 0);
        }
        return l;
      }
      static throwIfRPCError(e) {
        if (void 0 !== e.error) throw new Oa(e.error, e.errorCode);
      }
      callInput(e, n, a) {
        return this.withSession(e, t => this.callTool(e, n, a, t));
      }
      withSession(e, n) {
        return this.enqueueSessionOperation(() => {
          const a = this.activeSessionId;
          if (void 0 === a) throw new Oa("Start remote control first.");
          return this.runWithSession(e, a, () => n(a));
        });
      }
      async runWithSession(e, n, a) {
        try {
          return await a();
        } catch (a) {
          throw a instanceof Oa && "user_aborted" === a.code && this.activeSessionId === n ? this.activeSessionId = void 0 : (a instanceof Pa || a instanceof Ba && a.requestMayHaveBeenDelivered || a instanceof Oa && ("session_busy" === a.code || "session_required" === a.code)) && (await this.releaseSessionBestEffort(e, n)), a;
        }
      }
      async shutdown(e) {
        const n = this.activeSessionId;
        this.activeSessionId = void 0, void 0 !== n && (await this.releaseSessionBestEffort(e, n));
      }
      sendRelease(n, a, t = e.defaultCallTimeoutMs) {
        return this.sendRequest(n, () => ({
          id: e.requestID,
          method: "control/release",
          sessionId: a,
          mode: this.mode
        }), t, "control/release");
      }
      async releaseSessionBestEffort(e, n) {
        try {
          await this.sendRelease(e, n, 2e3);
        } catch {}
        this.activeSessionId === n && (this.activeSessionId = void 0);
      }
      enqueueSessionOperation(e) {
        const n = this.sessionQueue.then(e);
        return this.sessionQueue = n.then(() => {}, () => {}), n;
      }
      async sendRequest(n, a, t, s, o = !1) {
        const r = "computer_use_check_permissions" === s,
          i = await this.ensureSocketPath(n);
        try {
          return await e.sendOnce(i, a(), t);
        } catch (i) {
          const m = e.preDeliveryConnectionErrorCode(i);
          if (void 0 === m || r) throw o && (this.hasUnknownInputOutcome = !0), i;
          e.logger.warn(n, "computer-use request failed before delivery; relaunching and retrying", {
            operation: s,
            errorCode: m
          });
          const l = await this.ensureSocketPath(n, !0);
          try {
            return await e.sendOnce(l, a(), t);
          } catch (e) {
            throw o && (this.hasUnknownInputOutcome = !0), e;
          }
        }
      }
      async sendPermissionStatus(n) {
        const a = n ?? (await this.passiveSocketPath()),
          t = await e.sendOnce(a, {
            id: e.requestID,
            method: "permissions/status"
          }, e.defaultCallTimeoutMs);
        if (void 0 !== t.error) throw new Ba(t.error);
        if (void 0 === t.permissionStatus) throw new Ba("computer-use sidecar returned no permission status");
        return this.observePermissionStatus(t.permissionStatus);
      }
      observePermissionStatus(e) {
        const n = e.accessibilityTrusted && e.screenRecordingGranted;
        return this.permissionGrantCached = n, n && (this.permissionEpisodeDenial = void 0, this.permissionEpisodePrompted = !1), e;
      }
      async passiveSocketPath() {
        const n = await e.readServiceState(this.appSupportFolder);
        if (void 0 === n) throw new Ba("computer-use sidecar is not running");
        if (e.requireCompatibleSocket(n), void 0 !== this.selectedHelper && !(await this.isExpectedHelperLaunch(n))) throw new Ba(e.isProcessAlive(n.pid) ? "Computer Use helper came from an unexpected app path." : "computer-use sidecar is not running");
        return n.rpcSocketPath;
      }
      async runPreflight(n) {
        const a = this.restartPromise;
        if (void 0 === a && this.permissionGrantCached) return;
        const t = void 0 !== a ? await a : await this.probePermissionStatus(n);
        if (t.accessibilityTrusted && t.screenRecordingGranted) return;
        this.permissionEpisodeDenial = t;
        const s = this.selectedHelper ?? fa(),
          o = await e.readServiceState(this.appSupportFolder).catch(() => {});
        throw e.logger.warn(n, "computer-use preflight found permissions missing", {
          missing: Fa(t).join(", "),
          helperPath: s?.appPath,
          helperSource: s?.source,
          helperPid: o?.pid
        }), this.permissionEpisodePrompted = !0 === (await this.onPermissionsBlocked?.(t)), e.permissionsBlockedError(t, this.permissionEpisodePrompted);
      }
      async probePermissionStatus(e) {
        let n;
        try {
          n = await this.sendPermissionStatus();
        } catch {
          const n = this.socketDiscovery?.promise;
          return void 0 !== n ? this.sendPermissionStatus(await n) : this.restartAndGetPermissionStatus(e);
        }
        return n.accessibilityTrusted && n.screenRecordingGranted ? n : this.restartAndGetPermissionStatus(e);
      }
      static permissionsBlockedError(e, n) {
        const a = Fa(e),
          t = n ? "Waiting for the user to allow Computer Use in the Enable Computer Use window; tell the user, and retry after they allow it." : `Ask the user to turn ${a.length > 1 ? "both" : "it"} on for Cursor Computer Use in System Settings > Privacy & Security.`;
        return new Ba(`Computer Use requires ${a.join(" and ")}. ${t}`);
      }
      async restartAndGetPermissionStatusUnchecked(n) {
        this.permissionGrantCached = !1;
        const a = this.activeSessionId;
        void 0 !== a && (await this.releaseSessionBestEffort(n, a)), this.activeSessionId = void 0;
        const t = await e.readServiceState(this.appSupportFolder);
        if (void 0 !== t) {
          const n = e.isProcessAlive(t.pid);
          if (n && !(await this.isExpectedHelperProcess(t.pid))) throw new Ba("Refusing to restart an unexpected process from computer-use service state.");
          if (n) {
            try {
              const n = await e.sendOnce(t.rpcSocketPath, {
                id: e.requestID,
                method: "shutdown"
              }, e.terminateTimeoutMs);
              if (void 0 !== n.error) throw new Ba(n.error);
            } catch (e) {
              const n = e instanceof Error ? e.message : String(e);
              throw new Ba(`Computer Use shutdown was not acknowledged; refusing to signal the sidecar. ${n}`);
            }
            if (!(await e.waitForProcessExit(t.pid, e.terminateTimeoutMs)) && (await this.signalExpectedHelper(t.pid, "SIGTERM"), !(await e.waitForProcessExit(t.pid, e.terminateTimeoutMs)) && (await this.signalExpectedHelper(t.pid, "SIGKILL"), !(await e.waitForProcessExit(t.pid, e.terminateTimeoutMs))))) throw new Ba("computer-use sidecar did not exit");
          }
          const a = await e.readServiceState(this.appSupportFolder);
          if (void 0 !== a && !e.sameServiceState(a, t)) {
            if (void 0 !== this.selectedHelper && !(await this.isExpectedHelperProcess(a.pid))) throw new Ba("Replacement Cursor Computer Use helper came from an unexpected app path.");
            return this.socketDiscovery = void 0, this.sendPermissionStatus(a.rpcSocketPath);
          }
        }
        this.socketDiscovery = void 0;
        const s = await this.launchAndWait(n, t);
        return this.sendPermissionStatus(s);
      }
      async ensureSocketPath(e, n = !1) {
        const a = this.socketDiscovery;
        if (void 0 !== a) return !n || a.forceLaunch ? a.promise : a.promise.then(() => this.ensureSocketPath(e, !0));
        const t = this.discoverSocketPath(e, n).finally(() => {
          this.socketDiscovery?.promise === t && (this.socketDiscovery = void 0);
        });
        return this.socketDiscovery = {
          forceLaunch: n,
          promise: t
        }, t;
      }
      async discoverSocketPath(n, a) {
        const t = await e.readServiceState(this.appSupportFolder);
        if (!a && t) {
          if (e.requireCompatibleSocket(t), void 0 === this.selectedHelper || (await this.isExpectedHelperLaunch(t))) return t.rpcSocketPath;
          if (e.isProcessAlive(t.pid)) throw new Ba("Another Cursor Computer Use helper is already running from a different app path.");
        }
        return this.launchAndWait(n, t);
      }
      static requireCompatibleSocket(e) {
        if (1 !== e.protocolMajor) throw new Ba("An incompatible Cursor Computer Use helper is already running. Update or quit other Cursor versions, then retry.");
        return e.rpcSocketPath;
      }
      async isExpectedHelperLaunch(n) {
        return !!e.isProcessAlive(n.pid) && (!(void 0 === this.verifiedHelper || !e.sameServiceState(this.verifiedHelper, n)) || !!(await this.isExpectedHelperProcess(n.pid)) && (this.verifiedHelper = n, !0));
      }
      async isExpectedHelperProcess(n) {
        const a = this.selectedHelper ?? fa();
        if (void 0 === a) return !1;
        try {
          const t = "linux" === process.platform ? _.resolve(await (0, T.readlink)(`/proc/${n}/exe`)) : (await xa("/usr/bin/osascript", ["-l", "JavaScript", "-e", '\nfunction run(argv) {\n\tObjC.import("Foundation");\n\tObjC.bindFunction("proc_pidpath", [\n\t\t"int",\n\t\t["int", "void *", "unsigned int"],\n\t]);\n\tconst data = $.NSMutableData.dataWithLength(4096);\n\tconst buffer = data.mutableBytes;\n\tconst byteCount = $.proc_pidpath(Number(argv[0]), buffer, 4096);\n\tif (byteCount <= 0) {\n\t\treturn "";\n\t}\n\tconst bytes = $.NSData.dataWithBytesLength(buffer, byteCount);\n\treturn ObjC.unwrap(\n\t\t$.NSString.alloc.initWithDataEncoding(bytes, $.NSUTF8StringEncoding)\n\t) || "";\n}', String(n)], {
            encoding: "utf8"
          })).stdout.trim();
          if (0 === t.length) return !1;
          const s = await e.canonicalExecutablePath(t),
            {
              executableName: o
            } = a.identity,
            r = "download-cache" === a.source || a.identity !== Ta ? [o] : [o, e.legacyExecutableName];
          return (await Promise.all(r.map(n => e.canonicalExecutablePath(_.resolve(a.appPath, "Contents", "MacOS", n))))).includes(s);
        } catch {
          return !1;
        }
      }
      static async canonicalExecutablePath(e) {
        try {
          return await (0, T.realpath)(e);
        } catch {
          return _.resolve(e);
        }
      }
      static isProcessAlive(e) {
        try {
          return process.kill(e, 0), !0;
        } catch {
          return !1;
        }
      }
      static async waitForProcessExit(n, a) {
        const t = Date.now() + a;
        for (; Date.now() < t;) {
          if (!e.isProcessAlive(n)) return !0;
          await ua(e.launchPollIntervalMs);
        }
        return !e.isProcessAlive(n);
      }
      async signalExpectedHelper(n, a) {
        if (e.isProcessAlive(n)) {
          if (!(await this.isExpectedHelperProcess(n))) throw new Ba("Refusing to signal an unexpected computer-use process.");
          try {
            process.kill(n, a);
          } catch (e) {
            if (e instanceof Error && "code" in e && "ESRCH" === e.code) return;
            throw e;
          }
        }
      }
      async launchAndWait(n, a) {
        const t = this.selectedHelper ?? fa();
        if (void 0 === t) throw new Ba("The Cursor Computer Use helper app was not found. Reload after installing it, or set CUA_SERVICE_APP to a development build.");
        return "download-cache" !== t.source ? this.launchResolvedAndWait(n, t, a) : Na(_.dirname(t.appPath), () => this.launchResolvedAndWait(n, t, a), ba(a => e.logger.warn(n, a)));
      }
      async launchResolvedAndWait(n, a, t) {
        e.logger.info(n, "launching computer-use sidecar", {
          source: a.source
        }), this.launchHelper(a.appPath);
        const s = Date.now() + e.launchReadyTimeoutMs;
        for (; Date.now() < s;) {
          const n = await e.readServiceState(this.appSupportFolder);
          if (n && (void 0 === t || !e.sameServiceState(n, t))) {
            if (void 0 === this.selectedHelper || (await this.isExpectedHelperProcess(n.pid))) {
              e.requireCompatibleSocket(n);
              try {
                if ("ok" in (await e.sendOnce(n.rpcSocketPath, {
                  id: e.requestID,
                  method: "ping"
                }, 2e3))) return n.rpcSocketPath;
              } catch {}
            }
          }
          await ua(e.launchPollIntervalMs);
        }
        throw new Ba("computer-use sidecar did not become ready in time");
      }
      static sameServiceState(e, n) {
        return e.pid === n.pid && e.rpcSocketPath === n.rpcSocketPath && e.updatedAt === n.updatedAt;
      }
      static preDeliveryConnectionErrorCode(e) {
        if (e instanceof Error && "code" in e) return "ENOENT" === e.code || "ECONNREFUSED" === e.code ? e.code : void 0;
      }
      static appSupportDirectory(n) {
        const a = process.env[e.appSupportOverrideEnv];
        return a && a.length > 0 ? a : _.join(v.homedir(), "Library", "Application Support", n);
      }
      static serviceStatePath(n) {
        return _.join(e.appSupportDirectory(n), "service.json");
      }
      static async readServiceState(n) {
        try {
          const a = await (0, T.readFile)(e.serviceStatePath(n), "utf8");
          return Da.parseServiceState(a);
        } catch (e) {
          if (e instanceof Error && "code" in e && "ENOENT" === e.code) return;
          if (e instanceof Pa) return;
          throw new Ba("computer-use service state could not be read");
        }
      }
      static sendOnce(n, a, t) {
        return new Promise((s, o) => {
          let r = !1,
            i = [],
            m = 0,
            l = !1;
          const c = (0, h.createConnection)({
              path: n
            }),
            d = e => {
              r || (r = !0, clearTimeout(u), c.destroy(), e());
            },
            u = setTimeout(() => {
              d(() => o(new Ba(`computer-use RPC timed out after ${t}ms`, l)));
            }, t);
          c.on("connect", () => {
            c.write(`${JSON.stringify(a)}\n`, e => {
              null == e ? l = !0 : d(() => o(e));
            });
          }), c.on("data", n => {
            const a = n.indexOf(10),
              t = m + (a < 0 ? n.length : a);
            if (t > Da.responseMaxBytes) return void d(() => o(new Ba("computer-use RPC response exceeded the size limit")));
            if (a < 0) return i.push(n), void (m += n.length);
            i.push(n.subarray(0, a));
            const r = Buffer.concat(i, t);
            i = [], m = 0;
            try {
              const n = Da.parseResponse({
                line: r,
                expectedID: e.requestID
              });
              d(() => s(n));
            } catch (e) {
              d(() => o(e));
            }
          }), c.on("error", e => {
            d(l ? () => o(new Ba("computer-use RPC connection failed after request delivery", !0)) : () => o(e));
          }), c.on("close", () => {
            const e = m > 0 ? "computer-use RPC response ended without a newline" : l ? "computer-use RPC connection closed after request delivery" : "computer-use RPC connection closed";
            d(() => o(new Ba(e, l)));
          });
        });
      }
    };
    Ga.logger = p("computer-use:rpc"), Ga.appSupportOverrideEnv = "CUA_APP_SUPPORT_DIR", Ga.legacyExecutableName = "CUService", Ga.defaultCallTimeoutMs = 15e3, Ga.previewTimeoutMs = 3e3, Ga.launchReadyTimeoutMs = 8e3, Ga.terminateTimeoutMs = 2e3, Ga.launchPollIntervalMs = 200, Ga.requestID = 1;
    let qa = Ga;
    class ja extends Error {
      constructor(e, n = !1) {
        super(e), this.requestDelivered = n, this.name = "ComputerUseRPCError";
      }
    }
    class $a extends Error {
      constructor(e) {
        super(e), this.name = "SidecarProtocolError";
      }
    }
    const Ya = class e {
      static parseResponse({
        line: n,
        expectedID: a
      }) {
        const t = ta.safeParse(e.parseJSON(n.toString("utf8"), "RPC response"));
        if (!t.success) throw new $a("computer-use RPC response is malformed");
        if (void 0 !== t.data.id && null !== t.data.id && t.data.id !== a) throw new $a("computer-use RPC response ID did not match");
        return t.data;
      }
      static parseJSON(e, n) {
        try {
          return JSON.parse(e);
        } catch {
          throw new $a(`computer-use ${n} is not valid JSON`);
        }
      }
    };
    Ya.responseMaxBytes = 33554432;
    let Va = Ya;
    class Ja {
      constructor(e) {
        this.bufferedChunks = [], this.bufferedBytes = 0, this.frames = [], this.waiters = [], this.closed = !1, this.destroyed = !1, this.requestDelivered = !1, this.socket = (0, h.createConnection)({
          path: e
        }), this.socket.on("data", e => this.onData(e)), this.socket.on("error", e => this.onError(e)), this.socket.on("close", () => this.onClose());
      }
      writeLine(e) {
        return new Promise((n, a) => {
          void 0 === this.failure ? this.socket.write(`${e}\n`, e => {
            null != e ? setImmediate(() => a(this.failure ?? e)) : n();
          }) : a(this.failure);
        });
      }
      readLine(e) {
        return new Promise((n, a) => {
          const t = this.frames.shift();
          if (void 0 !== t) return void n(t);
          if (void 0 !== this.failure) return void a(this.failure);
          if (this.closed) return void a(new ja(this.closeMessage(), this.requestDelivered));
          const s = setTimeout(() => {
              const n = this.waiters.indexOf(o);
              n >= 0 && this.waiters.splice(n, 1), a(new ja(`computer-use RPC timed out after ${e}ms`, this.requestDelivered));
            }, e),
            o = {
              resolve: e => {
                clearTimeout(s), n(e);
              },
              reject: e => {
                clearTimeout(s), a(e);
              }
            };
          this.waiters.push(o);
        });
      }
      destroy() {
        this.destroyed || (this.destroyed = !0, this.socket.destroy());
      }
      onData(e) {
        let n = e;
        for (;;) {
          const e = n.indexOf(10),
            a = this.bufferedBytes + (e < 0 ? n.length : e);
          if (a > Va.responseMaxBytes) return void this.fail(new ja("computer-use RPC response exceeded the size limit", this.requestDelivered));
          if (e < 0) return void (n.length > 0 && (this.bufferedChunks.push(n), this.bufferedBytes += n.length));
          this.bufferedChunks.push(n.subarray(0, e)), this.deliver(Buffer.concat(this.bufferedChunks, a)), this.bufferedChunks = [], this.bufferedBytes = 0, n = n.subarray(e + 1);
        }
      }
      deliver(e) {
        const n = this.waiters.shift();
        void 0 !== n ? n.resolve(e) : this.frames.push(e);
      }
      onError(e) {
        this.fail(this.requestDelivered ? new ja("computer-use RPC connection failed after request delivery", !0) : e);
      }
      onClose() {
        this.closed = !0, void 0 === this.failure && 0 !== this.waiters.length && this.fail(new ja(this.closeMessage(), this.requestDelivered));
      }
      closeMessage() {
        return this.bufferedBytes > 0 ? "computer-use RPC response ended without a newline" : this.requestDelivered ? "computer-use RPC connection closed after request delivery" : "computer-use RPC connection closed";
      }
      fail(e) {
        if (void 0 === this.failure) for (this.failure = e; this.waiters.length > 0;) this.waiters.shift()?.reject(e);
      }
    }