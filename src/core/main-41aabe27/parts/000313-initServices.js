async initServices(e, t, n, r, s) {
          const i = new gy();
          switch (process.platform) {
            case "win32":
              i.set(ll, new me(Rf, [e]));
              break;
            case "linux":
              SR ? i.set(ll, new me(V1, [process.env.SNAP, process.env.SNAP_REVISION])) : i.set(ll, new me(B1, [e]));
              break;
            case "darwin":
              i.set(ll, new me(Lo, [e]));
              break;
          }
          _et(i), i.set(dt, new me(qu, [e, t, n, r, this.userEnv], !1)), i.set(Bc, new me(yE, void 0, !1)), i.set(u9, new me(iE, void 0, !0));
          const a = new gS(this.logService, this.productService);
          i.set(ui, a), i.set(BO, new me(u1, void 0, !1)), i.set(CS, new me(IS, void 0, !1)), i.set(kA, Oe.toService(UT(s.then(v => v.getChannel("diagnostics"))))), i.set(r4, new me(Lb)), i.set(yO, new me(xu, [this.userEnv])), i.set(s1, new me(a1)), i.set(AO, new me(ra, [this.userEnv])), i.set(Oge, new me(Mo)), i.set(gc, new me(HS)), i.set(DO, new me(o1)), i.set(Ss, new me($t, void 0, !1)), i.set(Qf, new me(qE)), i.set(Sb, new me(kb)), i.set(yx, new me(yb)), i.set(Rx, new me(wb)), i.set(Ix, new me(Rb)), i.set(Bx, new me(Cb)), i.set(jx, new me(Pb)), i.set(t4, new me(Ob)), i.set(OL, new me(Pwe, void 0, !1)), i.set(xL, new me(El)), i.set(a4, new me(s4e)), i.set(V2, new me(z1)), i.set($O, new me(g1)), i.set(oM, new me(eu)), i.set(js, new me(fS)), i.set(vn, new me(_S)), i.set(fy, new me(Sy)), i.set(kO, new me(Qw)), i.set(_2, new me(N1)), i.set(a2, new me(I1));
          const o = new hE({
              graceTime: 6e4,
              shortGraceTime: 6e3,
              scrollback: this.configurationService.getValue("terminal.integrated.persistentSessionScrollback") ?? 100
            }, this.configurationService, this.environmentMainService, this.lifecycleMainService, this.logService),
            l = new TE(o, this.configurationService, this.logService, this.loggerService);
          i.set(k9, l);
          const d = this._register(new kE(this.logService, this.lifecycleMainService));
          for (const v of Dke) d.register(v);
          i.set(Ike, d), ee ? i.set(Nh, new me(PM)) : q ? i.set(Nh, new me(Tj)) : Be && i.set(Nh, new me(OM));
          const u = new xc(this.environmentMainService, this.configurationService, this.productService, this.logService, this.stateService);
          i.set(Wd, u);
          const m = new bS(this.environmentMainService, this.logService, this.userDataProfilesMainService, u, a);
          if (i.set(fo, m), i.set(EA, new me(rE, void 0, !1)), i.set(Fu, new me(Pr, void 0, !1)), i.set(ff, new me(K1, void 0, !1)), r_e(this.productService, this.environmentMainService)) {
            const v = gtt(this.productService, this.configurationService),
              T = UT(s.then(I => I.getChannel("telemetryAppender"))),
              S = new n_e(T),
              k = mtt(vgt(), _gt(), process.arch, this.productService.commit, this.productService.version, e, t, n, r, v),
              y = ftt(this.environmentMainService),
              b = {
                appenders: [S],
                commonProperties: k,
                piiPaths: y,
                sendErrorTelemetry: !0
              };
            i.set($i, new me(Vu, [b], !1));
          } else i.set($i, g2);
          i.set(Q2, new me(Z1, [{
            machineId: e,
            macMachineId: t,
            args: this.environmentMainService.args
          }], !1)), i.set(zu, new me(uE, void 0, !0)), i.set(lke, new me(lE, void 0, !0)), i.set(T9, new me(mE, void 0, !0)), i.set(vS, new me(TS)), i.set(DL, new me(Mwe)), i.set(Gc, new me(OS, void 0, !0)), i.set(Ef, new me(vt)), i.set(U9, new me(RE)), i.set(x9, new me(AE)), i.set(tL, new me(sye, [qo, L(Ho.getPath("userData"), "Partitions")])), this.productService.quality !== "stable" && i.set(iye, new me(Zu, void 0, !0)), await Zn.settled([u.initialize(), m.initialize()]);
          const f = this.mainInstantiationService.createChild(i);
          return f.invokeFunction(v => {
            this.lifecycleMainService.setShutdownHangWatchdogService(v.get(a2));
          }), f;
        }
        initChannels(e, t, n, r) {
          const s = this._register(new Te()),
            i = Oe.fromService(e.get(BO), s, {
              disableMarshalling: !0
            });
          this.mainProcessNodeIpcServer.registerChannel("launch", i);
          const a = Oe.fromService(e.get(CS), s, {
            disableMarshalling: !0
          });
          this.mainProcessNodeIpcServer.registerChannel("diagnostics", a);
          const o = e.get(u9),
            l = new zTe(o);
          t.registerChannel("browserView", l);
          const d = e.get(xL);
          d instanceof El && d.setUtilityProcessInfoProvider(() => cr.getAll().map(({
            pid: en,
            name: Jo,
            processTitle: iFe
          }) => ({
            pid: en,
            name: Jo,
            processTitle: iFe
          })));
          const u = new Jwe(d);
          t.registerChannel(Owe, u), s.add(dmt(t, {
            applicationStorageMainService: e.get(vn),
            configurationService: this.configurationService,
            environmentMainService: this.environmentMainService,
            windowsMainService: e.get(dt)
          }, (en, Jo) => fgt.fetch(en, Jo)));
          const m = e.get(a4),
            f = new a4e(m);
          t.registerChannel(i4e, f);
          const v = Oe.fromService(e.get(Ef), s);
          t.registerChannel("tracing", v), n.then(en => en.registerChannel("tracing", v)), Hct(e, t, n, s), Yct(e, t, s), Zct(e, t, s), mdt(e, t, s), eut(e, s), vut(t, s), hmt(e, t, n, s);
          const T = Oe.fromService(e.get(U9), s);
          t.registerChannel("abuse", T);
          const S = Oe.fromService(e.get(x9), s);
          t.registerChannel(gSe, S);
          const k = Oe.fromService(e.get(tL), s);
          t.registerChannel("browserSessionData", k);
          const y = s.add(new QTe(e.get(Da)));
          t.registerChannel("policy", y), n.then(en => en.registerChannel("policy", y));
          const b = this.fileService.getProvider($.file);
          XFe(b instanceof py);
          const I = s.add(new nH(b, this.logService, this.environmentMainService, e.get(vn)));
          t.registerChannel(jM, I), n.then(en => en.registerChannel(jM, I)), s.add(new dH(e.get(vn), e.get(js), this.logService));
          const B = Oe.fromService(e.get(ji), s);
          t.registerChannel("userDataProfiles", B), n.then(en => en.registerChannel("userDataProfiles", B));
          const x = new v_e(e.get(ll));
          t.registerChannel("update", x);
          const X = new g1e(e.get(Qf));
          t.registerChannel("systemNotification", X);
          const G = Oe.fromService(e.get(Sb), s);
          t.registerChannel("tray", G);
          const z = Oe.fromService(e.get(Rx), s);
          t.registerChannel("localAgentStorageService", z);
          const H = Oe.fromService(e.get(Ix), s);
          t.registerChannel("localModeDataImportService", H);
          const ue = e.get(Bx),
            Ce = Oe.fromService(ue, s);
          t.registerChannel("worktreeCleanupMainService", Ce);
          const pe = e.get(jx),
            Ht = Oe.fromService(pe, s);
          t.registerChannel("localScheduledTasksMainService", Ht);
          const Me = e.get(t4),
            se = Oe.fromService(Me, s);
          t.registerChannel("localSubscriptionMailboxMainService", se);
          const K = Oe.fromService(e.get(yO), s);
          t.registerChannel("process", K);
          const he = e.get(s1),
            de = new Age(he);
          t.registerChannel("power", de), s.add(t.onDidRemoveConnection(en => {
            he.releaseWakelocksForOwner(en.ctx, "ipc-client-disconnect"), he.releaseBackgroundThrottlingDisablesForOwner(en.ctx, "ipc-client-disconnect");
            const Jo = typeof en.ctx == "number" ? Uge(en.ctx) : en.ctx;
            ue.releaseCleanupLeasesForOwner(Jo, "ipc-client-disconnect"), pe.releaseRunsForOwner(Jo, Date.now()), Me.releaseClaimsForOwner(Jo);
          }));
          const ve = Oe.fromService(e.get(AO), s);
          t.registerChannel("extensionMonitor", ve);
          const ce = Oe.fromService(e.get(gc), s);
          t.registerChannel("encryption", ce);
          const R = Oe.fromService(e.get(fy), s);
          t.registerChannel(QM, R), s.add(r.registerMainChannel(QM, R));
          const A = new gge(e.get(fy), Oe.toService(r.getChannel(Bu.servers)), e.get(kO), this.logService);
          t.registerChannel(oge, Oe.fromService(A, s));
          const M = Oe.fromService(e.get(_2), s);
          t.registerChannel(l_e, M);
          const J = s.add(new b1(this.logService)),
            Pe = Oe.fromService(J, s);
          t.registerChannel(Bu.networkResume, Pe), s.add(r.registerMainChannel(Bu.networkResume, Pe));
          const et = e.get(oi).createInstance(R1),
            We = Oe.fromService(et, s);
          t.registerChannel(Bu.proxy, We), s.add(r.registerMainChannel(Bu.proxy, We));
          const hn = Oe.fromService(e.get(Gu), s);
          t.registerChannel("sign", hn);
          const Qt = Oe.fromService(e.get(DO), s);
          t.registerChannel("keyboardLayout", Qt), this.nativeHostMainService = e.get(Ss);
          const wn = Oe.fromService(this.nativeHostMainService, s);
          t.registerChannel("nativeHost", wn), n.then(en => en.registerChannel("nativeHost", wn));
          const Is = Oe.fromService(e.get(OL), s);
          t.registerChannel("webContentExtractor", Is);
          const cn = Oe.fromService(e.get(EA), s);
          t.registerChannel("workspaces", cn);
          const Nn = Oe.fromService(e.get($O), s);
          t.registerChannel("menubar", Nn);
          const Sr = Oe.fromService(e.get(ff), s);
          t.registerChannel("url", Sr);
          const ls = Oe.fromService(e.get(V2), s);
          t.registerChannel("webview", ls);
          const Ne = s.add(new Bfe(this.logService, e.get(js)));
          t.registerChannel("storage", Ne), n.then(en => en.registerChannel("storage", Ne));
          const Ye = s.add(new mke(e.get(js), e.get(ji), this.logService));
          n.then(en => en.registerChannel("profileStorageListener", Ye));
          const Dt = Oe.fromService(e.get(k9), s, {
            disableEventBuffering: !0
          });
          t.registerChannel(Ju.LocalPty, Dt);
          const Dn = Oe.fromService(e.get(Nh), s);
          t.registerChannel("externalTerminal", Dn);
          const Zt = Oe.fromService(e.get(DL), s);
          t.registerChannel(Awe, Zt);
          const Ul = this._register(new hke(e.get(Oa)));
          t.registerChannel("logger", Ul), n.then(en => en.registerChannel("logger", Ul)), s.add(r.registerMainChannel("logger", Ul));
          const Yo = new FG(e.get(dt));
          t.registerChannel("extensionhostdebugservice", Yo);
          const jv = Oe.fromService(e.get(oM), s);
          t.registerChannel(V$, jv);
          const Hv = Oe.fromService(e.get(r4), s);
          t.registerChannel("processSampler", Hv);
          const sFe = Oe.fromService(e.get(T9), s);
          t.registerChannel(gke, sFe);
        }
        async openFirstWindow(e, t) {
          const n = this.windowsMainService = e.get(dt);
          this.auxiliaryWindowsMainService = e.get(Bc), this.systemNotificationService = e.get(Qf), this.trayMainService = e.get(Sb), e.get(yx);
          const r = jc(process.env) ? 0 : 4,
            s = this.environmentMainService.args;
          if (t) {
            if (t.openables.length > 0) return n.open({
              context: r,
              cli: s,
              urisToOpen: t.openables,
              gotoLineMode: !0,
              initialStartup: !0
            });
            const T = t.urls.map(({
                uri: b
              }) => b),
              S = b => d1({
                uri: b.uri,
                urlProtocol: this.productService.urlProtocol,
                targetedWindowIsGlass: void 0
              }),
              k = t.urls.length > 0 && t.urls.every(S),
              y = t.urls.some(b => new URLSearchParams(b.uri.query).get("windowId") === "_blank");
            if (k && !y) return n.open({
              context: r,
              cli: {
                ...s,
                classic: !0,
                glass: !1
              },
              forceNewWindow: !0,
              forceEmpty: !0,
              gotoLineMode: !0,
              initialStartup: !0
            });
            if (t.urls.length > 0) {
              for (const b of t.urls) if (new URLSearchParams(b.uri.query).get("windowId") === "_blank") {
                const B = S(b);
                return LZe(b.uri, T, this.productService.urlProtocol) ? n.open({
                  context: r,
                  cli: s,
                  forceNewWindow: !0,
                  forceEmpty: !0,
                  gotoLineMode: !0,
                  initialStartup: !0
                }) : (b.originalUrl = b.uri.toString(!0), b.uri = Bge(b.uri), n.open({
                  context: r,
                  cli: B ? {
                    ...s,
                    classic: !0,
                    glass: !1
                  } : s,
                  forceNewWindow: !0,
                  forceEmpty: !0,
                  gotoLineMode: !0,
                  initialStartup: !0
                }));
              }
            }
          }
          const i = global.macOpenFiles,
            a = s._.length,
            o = !!s["folder-uri"],
            l = !!s["file-uri"],
            d = s["skip-add-to-recently-opened"] === !0,
            u = s.wait && s.waitMarkerFilePath ? F.file(s.waitMarkerFilePath) : void 0,
            m = s.remote || void 0,
            f = s.profile,
            v = s["profile-temp"];
          if (!a && !o && !l) {
            if (s["new-window"] || f || v) return n.open({
              context: r,
              cli: s,
              forceNewWindow: !0,
              forceEmpty: !0,
              noRecentEntry: d,
              waitMarkerFileURI: u,
              initialStartup: !0,
              remoteAuthority: m,
              forceProfile: f,
              forceTempProfile: v
            });
            if (i.length) {
              const T = i.map(S => (S = rd(S), mo(S) ? {
                workspaceUri: F.file(S)
              } : {
                fileUri: F.file(S)
              }));
              return this.trackOSFileAssociationOpen(T, "finder", n), n.open({
                context: 1,
                cli: s,
                urisToOpen: T,
                noRecentEntry: d,
                waitMarkerFileURI: u,
                initialStartup: !0
              });
            }
          }
          return n.open({
            context: r,
            cli: s,
            forceNewWindow: s["new-window"],
            diffMode: s.diff,
            mergeMode: s.merge,
            noRecentEntry: d,
            waitMarkerFileURI: u,
            gotoLineMode: s.goto,
            initialStartup: !0,
            remoteAuthority: m,
            forceProfile: f,
            forceTempProfile: v
          });
        }
        afterWindowOpen() {
          this.installMutex(), o4e.registerHttpProtocol($.vscodeRemoteResource, (e, t) => {
            t({
              url: e.url.replace(/^vscode-remote-resource:/, "http:"),
              method: e.method
            });
          }), this.resolveShellEnvironment(this.environmentMainService.args, process.env, !0), this.updateCrashReporterEnablement(), q && Ho.runningUnderARM64Translation && this.windowsMainService?.sendToFocused("vscode:showTranslatedBuildWarning"), this.requestNotificationPermissions();
        }
        trackOSFileAssociationOpen(e, t, n) {
          try {
            const r = {
                source: t,
                fileCount: e.length
              },
              s = n || this.windowsMainService,
              i = s?.getFocusedWindow() ?? s?.getLastActiveWindow();
            i ? i.sendWhenReady("vscode:osFileAssociationOpen", Ae.None, r) : s && s.sendToOpeningWindow("vscode:osFileAssociationOpen", r);
          } catch {}
        }
        async installMutex() {
          const e = this.productService.win32MutexName;
          if (ee && e) try {
            const t = await import("@vscode/windows-mutex"),
              n = new t.Mutex(e);
            O.once(this.lifecycleMainService.onWillShutdown)(() => n.release());
          } catch (t) {
            this.logService.error(t);
          }
        }
        async resolveShellEnvironment(e, t, n) {
          try {
            return await Rh(this.configurationService, this.logService, e, t);
          } catch (r) {
            const s = Rt(r);
            n ? this.windowsMainService?.sendToFocused("vscode:showResolveShellEnvError", s) : this.logService.error(s);
          }
          return {};
        }
        async updateCrashReporterEnablement() {
          try {
            const t = (await this.fileService.readFile(this.environmentMainService.argvResource)).value.toString(),
              n = t.trim().length ? t : `{
}
`,
              r = Q4(n),
              i = h2(this.configurationService) >= 1;
            if (r["enable-crash-reporter"] === void 0) {
              const a = ["", "	// Allows to disable crash reporting.", "	// Should restart the app if the value is changed.", `	"enable-crash-reporter": ${i},`, "", "	// Unique id used for correlating crash reports sent from this instance.", "	// Do not edit this value.", `	"crash-reporter-id": "${St()}"`, "}"],
                o = n.substring(0, n.length - 2).concat(`,
`, a.join(`
`));
              await this.fileService.writeFile(this.environmentMainService.argvResource, ie.fromString(o));
            } else {
              const a = n.replace(/"enable-crash-reporter": .*,/, `"enable-crash-reporter": ${i},`);
              a !== n && (await this.fileService.writeFile(this.environmentMainService.argvResource, ie.fromString(a)));
            }
          } catch (e) {
            this.logService.error(e), this.windowsMainService?.sendToFocused("vscode:showArgvParseWarning");
          }
        }
        eventuallyAfterWindowOpen() {
          kit(this.stateService, this.logService);
        }
        async requestNotificationPermissions() {
          this.systemNotificationService && this.systemNotificationService.isSupported() && !this.systemNotificationService.hasPermission() && setTimeout(async () => {
            const e = await this.systemNotificationService.requestPermission();
            this.logService.info(`Notification permission ${e ? "granted" : "denied"}`);
          }, 1e3);
        }