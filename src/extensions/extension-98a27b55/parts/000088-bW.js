class bW {
      async getAIClient() {
        const e = g.cursor.getCursorCreds();
        if (void 0 === e || !g.cursor.getCursorAuthToken()) throw new Error("Sign in to Cursor to use this tool.");
        if (this.aiClient?.baseUrl !== e.backendUrl) {
          const n = this.createTransport({
            baseUrl: e.backendUrl
          });
          this.aiClient = {
            baseUrl: e.backendUrl,
            client: Wl(RW, n)
          };
        }
        return this.aiClient.client;
      }
      createTransport(e) {
        return function (e) {
          return td(Rc(e));
        }({
          httpVersion: "1.1",
          baseUrl: e.baseUrl,
          useBinaryFormat: !0,
          interceptors: [e => async n => (n.header.set("Authorization", `Bearer ${g.cursor.getCursorAuthToken()}`), await e(n)), e => async n => (g.cursor.getAllRequestHeadersExceptAccessToken({
            req: n,
            backupRequestId: (0, f.randomUUID)()
          }), await e(n))],
          sendCompression: rc,
          acceptCompression: [rc],
          nodeOptions: wW(e.baseUrl) ? {
            rejectUnauthorized: !1
          } : {}
        });
      }
    }
    const CW = {
        nameChars: 200,
        valueChars: 200,
        actionsPerElement: 12,
        actionChars: 64,
        diffLineChars: 300
      },
      OW = 1e4,
      MW = (e, n) => e.length > n ? `${e.slice(0, n - 1)}…` : e;
    function PW(e) {
      const {
          name: n,
          description: a,
          placeholder: t,
          value: s
        } = e.attributes,
        o = [n, a, t].find(e => void 0 !== e && e.length > 0) ?? "";
      return new zL({
        id: e.id,
        role: e.role,
        name: MW(o, CW.nameChars),
        ...(void 0 === s ? {} : {
          value: MW(s, CW.valueChars)
        }),
        flags: e.flags,
        actions: e.actions.filter(e => e.length <= CW.actionChars).slice(0, CW.actionsPerElement)
      });
    }
    function AW(e) {
      const n = e => e.map(e => MW(e, CW.diffLineChars));
      return new XL({
        valueChanges: n(e.value_changes),
        added: n(e.added),
        removed: n(e.removed)
      });
    }
    function DW(e, n) {
      if (void 0 === e) throw new Error(`ComputerUseDecideNextAction returned no ${n} answer`);
      return {
        label: e.label,
        probabilities: {
          ...e.probabilities
        }
      };
    }
    const xW = e => `${e.label}:${(e.probabilities[e.label] ?? 0).toFixed(2)}`;
    async function UW({
      backendClient: e,
      input: n,
      signal: a,
      log: t
    }) {
      const s = Date.now(),
        o = await e.getAIClient(),
        r = await o.computerUseDecideNextAction(function (e) {
          return new QL({
            attemptId: e.attemptId,
            stepIndex: e.stepIndex,
            iteration: e.iteration,
            goal: e.goal,
            ...(void 0 === e.expect ? {} : {
              expect: e.expect
            }),
            candidates: e.candidates.map(PW),
            actions: e.actions.map(e => new ZL("key" in e ? {
              kind: "key",
              key: e.key,
              treeChanged: e.treeChanged
            } : {
              kind: e.kind,
              element: PW(e.element),
              treeChanged: e.treeChanged
            })),
            ...(void 0 === e.changedSinceLastAction ? {} : {
              changedSinceLastAction: AW(e.changedSinceLastAction)
            })
          });
        }(n), {
          signal: AbortSignal.any([a, AbortSignal.timeout(OW)])
        }),
        i = function (e) {
          return {
            kind: DW(e.kind, "kind"),
            item: DW(e.item, "item"),
            key: DW(e.key, "key"),
            present: e.present,
            goalReached: e.goalReached,
            unreachable: e.unreachable,
            ...(void 0 === e.lastLanded ? {} : {
              lastLanded: e.lastLanded
            }),
            ...(void 0 === e.expect ? {} : {
              expect: e.expect
            })
          };
        }(r);
      return t(`[info] next action ${n.stepIndex}.${n.iteration} ${Date.now() - s}ms kind=${xW(i.kind)} item=${xW(i.item)} key=${xW(i.key)} present=${i.present.toFixed(2)} goal_reached=${i.goalReached.toFixed(2)} unreachable=${i.unreachable.toFixed(2)}`), i;
    }
    const FW = "local_computer_use",
      LW = "mac_computer_use",
      BW = "windows_computer_use_batch",
      GW = "computer_use_next_action",
      qW = "mac_computer_use_sidecar_manifest",
      jW = "windows_computer_use_sidecar_manifest",
      $W = "computer_use_mcp_instructions",
      YW = "cursor.computerUse.getPermissionStatus",
      VW = "cursor.computerUse.openPermissionSettings",
      JW = "cursor.computerUse.restartAndGetPermissionStatus",
      KW = "cursor.computerUse.describeApp",
      WW = "cursor.computerUse.getPreview",
      HW = "cursor.computerUse.focusPreviewWindow",
      zW = "glass.computerUsePreview.didAct",
      ZW = {
        reason: "computerUseCall"
      },
      XW = "computerUse.permissionsPromptShownAt",
      QW = new Set(pl({
        attempt: !0
      }).map(({
        name: e
      }) => e).filter(e => "computer_check_permissions" !== e && "computer_wait" !== e && "computer_start_control" !== e && "computer_release_control" !== e && "computer_apps" !== e && "computer_resolve_app" !== e));
    let eH, nH, aH, tH;
    async function sH(e) {
      try {
        const n = JSON.parse(await (0, T.readFile)((0, _.join)(e, "product.json"), "utf8"));
        return "object" == typeof n && null !== n && "commit" in n && "string" == typeof n.commit && /^[0-9a-f]{40}$/.test(n.commit);
      } catch {
        return !1;
      }
    }
    function oH(e) {
      return new Proxy(e, {
        get(e, n, a) {
          if ("appendLine" === n) return n => {
            e.appendLine(`${new Date().toISOString()} ${n}`);
          };
          const t = Reflect.get(e, n, a);
          return "function" == typeof t ? t.bind(e) : t;
        }
      });
    }
    class rH {
      constructor(e) {
        this.channel = e;
      }
      log(e, n) {
        try {
          const e = n.metadata ? ` ${JSON.stringify(n.metadata)}` : "";
          this.channel.appendLine(`[${n.level}] ${n.message}${e}`);
        } catch {}
      }
    }
    async function iH(e) {
      const n = function (e = process.platform) {
        switch (e) {
          case "darwin":
            return Xt;
          case "win32":
            return Qt;
          default:
            return;
        }
      }();
      if (void 0 === n) return;
      const a = "darwin" === n.platform ? LW : FW,
        t = Date.now();
      if (await g.cursor.checkFeatureGate(a)) return void (await lH(e, n, a, `${a} gate on at activation`));
      mH("info", `${a} gate off at activation (the gate's default, or Statsig not hydrated yet); Computer Use registers if a later Statsig refresh turns it on`);
      let s = !0;
      const o = g.cursor.onDidChangeGates(async r => {
        if (!s || void 0 !== r.changedGates && !r.changedGates.includes(a)) return;
        const i = void 0 !== r.changedGates,
          m = await g.cursor.checkFeatureGate(a);
        if (!s) return;
        if (!m) return void (i && mH("info", `${a} gate still off after a Statsig gate change`));
        s = !1, o.dispose();
        const l = `${a} gate on after a Statsig ${i ? "gate change" : "refresh"}, ${((Date.now() - t) / 1e3).toFixed(1)} s after activation`;
        mH("info", `${l}; registering Computer Use now`);
        try {
          await lH(e, n, a, l);
        } catch (e) {
          mH("error", `registering Computer Use after the gate turned on failed: ${String(e)}`);
        }
      });
      e.subscriptions.push(o, {
        dispose: () => {
          s = !1;
        }
      });
    }
    function mH(e, n) {
      const a = `[cursor-computer-use] ${n}`;
      "error" !== e ? console.info(a) : console.error(a);
    }
    async function lH(e, n, a, t) {
      const o = oH(g.window.createOutputChannel("Cursor Computer Use"));
      e.subscriptions.push(o), o.appendLine(`[info] ${t}`);
      const r = new s().with(u, new rH(o)),
        i = async () => {
          if ("win32" !== n.platform) return !1;
          try {
            return await g.cursor.checkFeatureGate(BW);
          } catch {
            return !1;
          }
        },
        m = async () => {
          if ("darwin" !== n.platform) return !1;
          try {
            return await g.cursor.checkFeatureGate(GW);
          } catch {
            return !1;
          }
        };
      let l, c, d;
      if ("darwin" === n.platform) {
        const n = new AbortController();
        let a;
        tH = n;
        try {
          const e = await g.cursor.getDynamicConfigValue(qW);
          a = e?.sidecarManifestUrl || void 0;
        } catch {
          o.appendLine("[warn] Failed to read macOS Computer Use dogfood config; using the CUA_SERVICE_APP or Cursor Dev helper, if any");
        }
        const t = await sH(g.env.appRoot);
        let s,
          i,
          u = "Cursor Computer Use is not available.";
        try {
          s = await As({
            builtProduct: t,
            manifestUrl: a,
            signal: n.signal,
            log: e => o.appendLine(`[warn] ${e}`)
          }), t || void 0 === a || void 0 === s || o.appendLine(`[info] Ignoring the Cursor Computer Use CDN manifest in Cursor Dev; using the ${s.source} helper at ${s.appPath}`);
        } catch (e) {
          if (n.signal.aborted) return;
          o.appendLine(`[error] Failed to prepare Cursor Computer Use helper: ${String(e)}`), u = e instanceof Error ? e.message : String(e);
        }
        void 0 !== e.globalState.get(XW) && e.globalState.update(XW, void 0), void 0 !== s && (i = new qa("remote", void 0, async () => {
          if ("rootWorkspace" !== g.cursor.glassWorkspaceRole) return !1;
          try {
            return await g.commands.executeCommand("glass.openComputerUsePermissions", ZW), !0;
          } catch (e) {
            return o.appendLine(`[error] Failed to open Computer Use permissions: ${String(e)}`), !1;
          }
        }, s, e => {
          "rootWorkspace" === g.cursor.glassWorkspaceRole && g.commands.executeCommand(zW, e).then(void 0, () => {});
        }));
        const p = () => new Error(u);
        if (e.subscriptions.push(g.commands.registerCommand(YW, () => void 0 === i ? Promise.resolve(void 0) : i.getOrLaunchPermissionStatus(r)), g.commands.registerCommand(VW, e => void 0 === i ? Promise.reject(p()) : i.openPermissionSettings(r, e)), g.commands.registerCommand(JW, () => void 0 === i ? Promise.reject(p()) : i.refreshPermissionEpisode(r)), g.commands.registerCommand(WW, (e, n) => void 0 === i ? Promise.resolve(void 0) : i.companionPreview(e, n).catch(() => {})), g.commands.registerCommand(HW, (e, n) => void 0 === i ? Promise.resolve() : i.focusCompanionWindow(e, n).catch(e => {
          o.appendLine(`[warn] Failed to bring the Computer Use window to the front: ${String(e)}`);
        }))), void 0 === i) return;
        aH = i, c = () => i.preflight(r), d = "private_worker" === "glass" ? "remote" : "companion", o.appendLine(`[info] Mac computer-use mode ${d} (caller glass)`);
        const T = new bW();
        l = new gl(i, {
          preflight: c,
          companionDefault: !0,
          attempt: {
            decide: (e, n) => UW({
              backendClient: T,
              input: e,
              signal: n,
              log: e => o.appendLine(e)
            }),
            enabled: m
          }
        });
      } else {
        const e = new bo({
          readManifestConfig: () => g.cursor.getDynamicConfigValue(jW),
          allowManifestDownload: await sH(g.env.appRoot),
          hostVersion: g.cursorVersion,
          log: (e, n) => o.appendLine(`[${e}] ${n}`)
        });
        o.appendLine("[info] Computer Use registered; the Windows sidecar release is read from Statsig and installed when the first tool call launches it"), l = new gl(new Zt("remote", {
          resolveExecutable: () => e.resolveForLaunch(),
          verifySigner: e.verifySigner
        }), {
          batch: i
        });
      }
      eH = l, nH = r;
      const p = await async function (e) {
          try {
            return await g.cursor.getDynamicConfigValue($W);
          } catch {
            return void e.appendLine("[warn] Failed to read the Computer Use instructions config; using the fallback instructions");
          }
        }(o),
        T = void 0 === d ? function (e) {
          const n = e?.win32;
          return "string" == typeof n && n.length > 0 ? n : void 0;
        }(p) ?? Di : function (e) {
          const n = function (e, n) {
            if ("object" != typeof e || null === e) return;
            const a = e.darwin;
            if ("object" != typeof a || null === a) return;
            const t = a[n];
            return "string" == typeof t && t.trim().length > 0 ? t : void 0;
          }(e.statsig, e.mode);
          return void 0 !== n ? n : "companion" === e.mode ? $o : Yo;
        }({
          mode: d,
          statsig: p
        }),
        _ = [(k = {
          local: Pi,
          attempt: pl({
            companionDefault: "companion" === d,
            attempt: await m()
          }).some(({
            name: e
          }) => "computer_attempt" === e),
          body: T
        }).local, ...(!0 === k.attempt ? [kl] : []), k.body].join("\n\n");
      var k;
      o.appendLine(`[info] Using ${d ?? "win32"} instructions`);
      const f = aH,
        h = f && new Js(e => f.appIconDataUri(r, e));
      e.subscriptions.push(g.commands.registerCommand(KW, e => "string" == typeof e ? h?.describeBundleId(e) : void 0));
      const v = {
        id: ui,
        name: "Computer Use",
        featureGateName: a,
        instructions: _,
        listOfferings: async () => ({
          tools: [...pl({
            companionDefault: "companion" === d,
            batch: await i(),
            attempt: await m()
          })],
          prompts: []
        }),
        callTool: async (e, n, a) => (void 0 !== c && QW.has(e) && (await c()), l.callTool(r.with(Ca, a?.conversationId), e, n)),
        onTurnEnded: async e => {
          try {
            await l.onTurnEnded(r, e.conversationId);
          } catch (e) {
            o.appendLine(`[warn] Failed to release remote control at the end of a turn: ${String(e)}`);
          }
        }
      };
      e.subscriptions.push(g.cursor.registerMcpProvider(v));
    }
    async function cH() {
      tH?.abort(), tH = void 0;
      const e = aH,
        n = eH,
        a = nH;
      if (aH = void 0, eH = void 0, nH = void 0, void 0 !== e && void 0 !== a && (await e.shutdown(a)), void 0 !== n && void 0 !== a) try {
        await n.dispose(a);
      } catch {}
    }