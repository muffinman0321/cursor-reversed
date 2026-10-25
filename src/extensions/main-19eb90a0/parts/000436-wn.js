class wn {
        constructor(e, t, r, n) {
          this.getImportSettings = t, this.pluginsService = n, this._rules = Promise.resolve([]), this._agentSkills = Promise.resolve([]), this._lastLoaded = {
            rules: [],
            agentSkills: []
          }, this._loadGeneration = 0, this.onChangeCallbacks = new Set(), this.currentImportSettings = this.getImportSettings();
          const s = performance.now();
          this.startLoad(e, !1, t => {
            try {
              $r.info(e, "CursorPluginsAgentSkillsService load completed", {
                durationMs: Math.round(performance.now() - s),
                ruleCount: t.rules.length,
                skillCount: t.agentSkills.length
              });
            } catch {}
          });
        }
        startLoad(e, t, r) {
          const n = ++this._loadGeneration,
            s = this.loadAll(e, t).catch(e => ((0, sr.debuglog)("cursor-plugins-agent-skills")("Failed to load Cursor Plugins Agent Skills: %s", e instanceof Error ? e.message : String(e)), {
              rules: [],
              agentSkills: []
            })).then(e => (n === this._loadGeneration && (this._lastLoaded = e, r?.(e)), e)),
            o = () => (s.then(e => {
              n === this._loadGeneration && (this._rules = Promise.resolve(e.rules), this._agentSkills = Promise.resolve(e.agentSkills), this.notifyChange());
            }), this._lastLoaded),
            i = void 0 !== this._overBudgetLoad ? Promise.resolve(o()) : (0, Se.wj)(s, 5e3, "Cursor plugin load did not finish within the rules wait budget").catch(t => ($r.warn(e, "Serving rules without plugin primitives while plugins load", {
              error: t instanceof Error ? t.message : String(t),
              waitMs: 5e3
            }), this._overBudgetLoad = s, s.then(() => {
              this._overBudgetLoad === s && (this._overBudgetLoad = void 0);
            }), o()));
          this._rules = i.then(e => e.rules), this._agentSkills = i.then(e => e.agentSkills);
        }
        notifyChange() {
          for (const e of Array.from(this.onChangeCallbacks)) e();
        }
        async getAllCursorRules(e) {
          return await this._rules;
        }
        async getAllAgentSkills(e) {
          return await this._agentSkills;
        }
        reload(e) {
          const t = this.getImportSettings();
          this.currentImportSettings = t, this.startLoad(e, !0), this.notifyChange();
        }
        onDidChangeRules(e) {
          return this.onChangeCallbacks.add(e), () => {
            this.onChangeCallbacks.delete(e);
          };
        }
        onDidChangeSkills(e) {
          return this.onDidChangeRules(e);
        }
        dispose() {
          this.onChangeCallbacks.clear();
        }
        async loadAll(e, t = !1) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("CursorPluginsAgentSkillsService.loadAll")), !1),
              o = [],
              i = [];
            try {
              let e = t ? await this.pluginsService.reload() : await this.pluginsService.getAllEnabledPlugins();
              this.currentImportSettings.importThirdPartyPlugins || (e = e.filter(e => "claude-plugin" !== e.identifier.source)), n.span.setAttribute("cursor_plugins.loaded", e.length);
              const r = (0, or.AkQ)(e),
                a = (0, or.Vwy)(e);
              for (const e of [...r, ...a]) o.push(yn(e));
              for (const t of e) {
                const e = `plugin:${(0, or.s4m)(t.identifier)}`,
                  r = (0, or.dBY)(t.identifier),
                  n = (0, or.R3Q)(t.identifier),
                  o = (0, or.xJd)(t.identifier),
                  a = (0, or.iUy)(t.identifier);
                for (const c of t.skills) {
                  if (!0 === c.alwaysApply) continue;
                  let l = !1;
                  if (c.content?.includes("disable-model-invocation")) try {
                    l = !0 === (0, cr.be)(c.content).data?.["disable-model-invocation"];
                  } catch {}
                  i.push(new ir.N({
                    fullPath: (0, s.join)(t.installPath, c.path),
                    content: c.content,
                    description: Xr(c.description ?? ""),
                    environments: c.environments ?? [],
                    disabledEnvironments: c.disabledEnvironments ?? [],
                    gitRemoteOrigin: e,
                    plugin: r,
                    marketplace: n,
                    pluginId: o,
                    marketplaceId: a,
                    disableModelInvocation: l
                  }));
                }
              }
            } catch (e) {
              n.span.setAttribute("cursor_plugins.error", String(e));
            }
            return n.span.setAttribute("cursor_plugins.total", o.length), n.span.setAttribute("cursor_plugins_proto.total", i.length), {
              rules: o,
              agentSkills: i
            };
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
      }
      var vn = r(11491);
      const _n = (0, sr.debuglog)("local-subagents");
      class bn {
        async getAllSubagents() {
          return [];
        }
        async reload() {
          return [];
        }
      }
      function Sn(e) {
        return "true" === (e ?? "").trim().toLowerCase();
      }
      function kn(e) {
        const t = e.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/m);
        if (!t) return null;
        const r = t[1] ?? "",
          n = (t[2] ?? "").trim();
        if (0 === n.length) return null;
        const s = {};
        for (const e of r.split("\n")) {
          const t = e.trim();
          if (0 === t.length || t.startsWith("#")) continue;
          const r = t.indexOf(":");
          if (-1 === r) continue;
          const n = t.slice(0, r).trim().toLowerCase(),
            o = t.slice(r + 1).trim();
          0 !== n.length && (s[n] = o);
        }
        const o = s.name ?? "",
          i = s.description,
          a = s.model,
          c = Sn(s["force-default-model"]),
          l = "true" === (s.readonly ?? "").trim().toLowerCase() ? vn.b$.READONLY : vn.b$.DEFAULT;
        const u = Sn(s.background ?? s.is_background),
          d = s.tools;
        return {
          name: o,
          description: i,
          tools: void 0 !== d && d.length > 0 ? d.split(",").map(e => e.trim()).filter(e => e.length > 0) : [],
          model: a,
          forceDefaultModel: c,
          prompt: n,
          permissionMode: l,
          isBackground: u
        };
      }
      function In(e) {
        const t = (0, s.extname)(e).toLowerCase();
        return ".md" === t || ".mdc" === t || ".markdown" === t;
      }
      function xn(e) {
        return (0, s.basename)(e, (0, s.extname)(e)).replace(/[\s_]+/g, "-");
      }
      async function En(e, t) {
        return await Br({
          rootDir: e,
          includeFile: In,
          containmentRootDir: t
        });
      }
      class Cn {
        constructor(e, t, r = "workspace", n = !1) {
          this.workspacePath = e, this.cursorAgentsSource = r, this.allowExternalAgentSymlinks = n, this.getThirdPartyExtensibilityEnabled = t ?? (() => !0), this.subagents = this.load().catch(e => (_n("Failed to load subagents: %o", e), []));
        }
        async getAllSubagents() {
          return this.subagents;
        }
        async reload() {
          return this.subagents = this.load().catch(e => (_n("Failed to load subagents: %o", e), [])), await this.subagents;
        }
        computeAgentsDirs() {
          const e = (0, s.resolve)(this.workspacePath),
            t = [{
              dirPath: (0, s.join)(e, ".cursor", "agents"),
              source: this.cursorAgentsSource
            }];
          return this.getThirdPartyExtensibilityEnabled() && (t.push({
            dirPath: (0, s.join)(e, ".claude", "agents"),
            source: "claude"
          }), t.push({
            dirPath: (0, s.join)(e, ".grok", "agents"),
            source: "grok"
          })), t;
        }
        async load() {
          const e = this.computeAgentsDirs(),
            t = [];
          for (const {
            dirPath: r,
            source: o
          } of e) {
            const e = await En(r, this.allowExternalAgentSymlinks ? void 0 : this.workspacePath);
            for (const r of e) {
              const e = (0, s.basename)(r);
              try {
                if (!(await (0, n.stat)(r)).isFile()) continue;
              } catch (e) {
                _n("Skipping subagent file %s due to stat error: %o", r, e);
                continue;
              }
              try {
                const n = kn(await (0, ke.yR)(r));
                if (!n) continue;
                t.push(new vn.zz({
                  fullPath: r,
                  name: n.name || xn(e),
                  description: n.description ?? "",
                  tools: n.tools,
                  model: n.model ?? "inherit",
                  forceDefaultModel: n.forceDefaultModel,
                  prompt: n.prompt,
                  permissionMode: n.permissionMode,
                  isBackground: n.isBackground,
                  source: o
                }));
              } catch (e) {
                _n("Failed to parse subagent file %s: %o", r, e);
              }
            }
          }
          return t;
        }
      }
      const Tn = new Set(["claude-code-tutor"]);
      class Pn {
        constructor(e) {
          this.subagentsServices = e;
        }
        async getAllSubagents() {
          const e = await Promise.all(this.subagentsServices.map(e => e.getAllSubagents().catch(e => (_n("Failed to load subagents from merged service: %o", e), [])))),
            t = new Map();
          for (const r of e) for (const e of r) Tn.has(e.name) || t.has(e.name) || t.set(e.name, e);
          return Array.from(t.values());
        }
        async reload() {
          return await Promise.all(this.subagentsServices.map(e => e.reload())), this.getAllSubagents();
        }
      }
      class An {
        constructor(e, t) {
          this.getSettings = e, this.pluginsService = t, this._subagentsCache = [], this._loadId = 0, this._loadPromise = null, this._loadedOnce = !1, this.runLoadInBackground();
        }
        async getAllSubagents() {
          return this._loadPromise && (await this._loadPromise), this._loadedOnce || (await this.reload()), [...this._subagentsCache];
        }
        async reload() {
          return this.runLoadInBackground(!0), this._loadPromise && (await this._loadPromise), this._subagentsCache;
        }
        runLoadInBackground(e = !1) {
          const t = ++this._loadId;
          this._loadPromise = this.load(e).then(e => {
            t === this._loadId && (this._subagentsCache = e, this._loadedOnce = !0);
          }).catch(e => {
            t === this._loadId && (_n("Failed to load Cursor plugin subagents: %o", e), this._subagentsCache = [], this._loadedOnce = !0);
          }).finally(() => {
            t === this._loadId && (this._loadPromise = null);
          });
        }
        dispose() {}
        async load(e) {
          const t = [];
          try {
            let r = e ? await this.pluginsService.reload() : await this.pluginsService.getAllEnabledPlugins();
            this.getSettings().importThirdPartyPlugins || (r = r.filter(e => "claude-plugin" !== e.identifier.source));
            const n = (0, or.DuR)(r, {
              stripModel: !0,
              stripTools: !0
            });
            for (const e of n) {
              const r = "readonly" === e.permissionMode ? vn.b$.READONLY : vn.b$.DEFAULT;
              t.push(new vn.zz({
                name: e.name,
                description: e.description,
                tools: [],
                model: "inherit",
                prompt: e.prompt,
                fullPath: e.fullPath,
                permissionMode: r,
                plugin: e.plugin,
                marketplace: e.marketplace,
                pluginId: e.pluginId,
                marketplaceId: e.marketplaceId,
                source: "plugin"
              }));
            }
          } catch {}
          return t;
        }
      }
      var Jn = r(46144),
        Rn = r(43643);
      var Bn = r(31421);
      const Mn = require("node:readline");
      Error;
      require("node:timers/promises");
      var qn = r(73015);
      const On = 3e4,
        Dn = Bn.execFile;
      function Nn(e, t, r) {
        return new Promise((n, s) => {
          r?.signal?.throwIfAborted();
          const o = {
            timeout: r?.timeoutMs ?? On,
            env: r?.env ? {
              ...process.env,
              ...r.env
            } : void 0,
            signal: r?.signal
          };
          (0, qn.D9)(Dn, e, t.map(String), {
            ...o,
            encoding: "utf8"
          }, (e, t) => {
            e ? s(e) : n(t);
          });
        });
      }
      Rn.w3.UNSPECIFIED, Rn.w3.LEFT, Rn.w3.MIDDLE, Rn.w3.RIGHT, Rn.w3.BACK, Rn.w3.FORWARD, Rn.Dh.UNSPECIFIED, Rn.Dh.UP, Rn.Dh.DOWN, Rn.Dh.LEFT, Rn.Dh.RIGHT;
      const Un = (0, sr.promisify)(Bn.execFile),
        Fn = Un;
      function $n(e) {
        let t, r, n;
        for (const s of e.split("\n")) if (s.includes("*")) {
          const e = s.trim().match(/^(\d+)x(\d+)/);
          e && (t = parseInt(e[1], 10), r = parseInt(e[2], 10));
          const o = s.match(/(\d+(?:\.\d+)?)\*(?:\+)?/);
          if (o) {
            const e = parseFloat(o[1]);
            e > 0 && e <= 500 && (n = Math.round(e));
          }
          if (t && r) break;
        }
        if (!t || !r) {
          const n = e.match(/current\s+(\d+)\s*x\s*(\d+)/i);
          n && (t = parseInt(n[1], 10), r = parseInt(n[2], 10));
        }
        if (!t || !r) throw new Error(`Could not detect display resolution from xrandr output.\nExpected a line with '*' indicating active mode, or 'current WxH'.\nxrandr output:\n${e}`);
        return n || (n = 60), {
          width: t,
          height: r,
          refreshRate: n
        };
      }
      function Ln(e, t, r, n) {
        const s = function (e = {}) {
          const t = e.displayWidth ?? 1920,
            r = e.displayHeight ?? 1200,
            n = e.apiWidth ?? 1280;
          return {
            width: n,
            height: Math.round(n * r / t)
          };
        }({
          displayWidth: e,
          displayHeight: t,
          apiWidth: r
        });
        return {
          display: {
            width: e,
            height: t
          },
          api: {
            width: s.width,
            height: n ?? s.height
          }
        };
      }
      async function jn(e) {
        const {
            stdout: t
          } = await (0, qn.D9)(Fn, "xrandr", ["--display", e], {
            timeout: 5e3,
            encoding: "utf8"
          }),
          r = $n(t);
        return {
          display: r,
          resolution: Ln(r.width, r.height),
          resolutionString: `${r.width}x${r.height}`
        };
      }
      Rn.w3.UNSPECIFIED, Rn.w3.LEFT, Rn.w3.MIDDLE, Rn.w3.RIGHT, Rn.w3.BACK, Rn.w3.FORWARD, Rn.Dh.UNSPECIFIED, Rn.Dh.UP, Rn.Dh.DOWN, Rn.Dh.LEFT, Rn.Dh.RIGHT;
      Rn.Z8.NATIVE_X11, Rn.Z8.XDOTOOL, (0, Jn.v5)("computer_use.session.duration_ms", {
        description: "Duration of computer-use session in milliseconds"
      }), (0, Jn.v5)("computer_use.session.action_count", {
        description: "Number of actions executed in a computer-use session"
      }), (0, Jn.Pu)("computer_use.session.result", {
        description: "Result status of computer-use session",
        labelNames: ["outcome"]
      }), (0, Jn.Pu)("computer_use.session.action_kind", {
        description: "Requested computer-use actions by bounded kind",
        labelNames: ["kind"]
      }), (0, x.h)("computer-use");
      Error;
      (0, Jn.Pu)("computer_use.desktop_lease.check", {
        description: "Desktop lease action-gate outcomes",
        labelNames: ["outcome", "reason"]
      });
      var Gn = r(13342),
        zn = r(8592);
      const Hn = "agent.v1.";
      zn.HL;
      var Wn = (0, zn.QT)(Gn.proto3, Hn, "CursorType", [[0, "UNSPECIFIED"], [1, "ARROW"], [2, "POINTER"], [3, "TEXT"], [4, "WAIT"], [5, "CROSSHAIR"], [6, "MOVE"], [7, "RESIZE_NS"], [8, "RESIZE_EW"], [9, "RESIZE_NWSE"], [10, "RESIZE_NESW"], [11, "NOT_ALLOWED"], [12, "GRAB"], [13, "GRABBING"]], 1);
      Gn.proto3, Gn.proto3, Gn.proto3, Gn.proto3;
      class Kn {
        constructor(e) {
          this.config = e;
          const t = e.display.width / e.display.height,
            r = e.api.width / e.api.height;
          if (Math.abs(t - r) > .02) throw new Error(`Aspect ratio mismatch: display=${t.toFixed(3)}, api=${r.toFixed(3)}`);
          this.xScaleUp = e.display.width / e.api.width, this.yScaleUp = e.display.height / e.api.height, this.xScaleDown = e.api.width / e.display.width, this.yScaleDown = e.api.height / e.display.height;
        }
        apiToDisplay(e, t) {
          return {
            x: Math.round(e * this.xScaleUp),
            y: Math.round(t * this.yScaleUp)
          };
        }
        displayToApi(e, t) {
          return {
            x: Math.round(e * this.xScaleDown),
            y: Math.round(t * this.yScaleDown)
          };
        }
        get apiWidth() {
          return this.config.api.width;
        }
        get apiHeight() {
          return this.config.api.height;
        }
        get displayWidth() {
          return this.config.display.width;
        }
        get displayHeight() {
          return this.config.display.height;
        }
      }
      const Vn = {
        left_ptr: Wn.ARROW,
        arrow: Wn.ARROW,
        default: Wn.ARROW,
        top_left_arrow: Wn.ARROW,
        hand: Wn.POINTER,
        hand1: Wn.POINTER,
        hand2: Wn.POINTER,
        pointer: Wn.POINTER,
        pointing_hand: Wn.POINTER,
        xterm: Wn.TEXT,
        ibeam: Wn.TEXT,
        text: Wn.TEXT,
        watch: Wn.WAIT,
        wait: Wn.WAIT,
        progress: Wn.WAIT,
        left_ptr_watch: Wn.WAIT,
        crosshair: Wn.CROSSHAIR,
        cross: Wn.CROSSHAIR,
        tcross: Wn.CROSSHAIR,
        move: Wn.MOVE,
        fleur: Wn.MOVE,
        size_all: Wn.MOVE,
        sb_v_double_arrow: Wn.RESIZE_NS,
        v_double_arrow: Wn.RESIZE_NS,
        ns_resize: Wn.RESIZE_NS,
        row_resize: Wn.RESIZE_NS,
        top_side: Wn.RESIZE_NS,
        bottom_side: Wn.RESIZE_NS,
        sb_h_double_arrow: Wn.RESIZE_EW,
        h_double_arrow: Wn.RESIZE_EW,
        ew_resize: Wn.RESIZE_EW,
        col_resize: Wn.RESIZE_EW,
        left_side: Wn.RESIZE_EW,
        right_side: Wn.RESIZE_EW,
        top_left_corner: Wn.RESIZE_NWSE,
        bottom_right_corner: Wn.RESIZE_NWSE,
        nwse_resize: Wn.RESIZE_NWSE,
        size_fdiag: Wn.RESIZE_NWSE,
        top_right_corner: Wn.RESIZE_NESW,
        bottom_left_corner: Wn.RESIZE_NESW,
        nesw_resize: Wn.RESIZE_NESW,
        size_bdiag: Wn.RESIZE_NESW,
        not_allowed: Wn.NOT_ALLOWED,
        no_drop: Wn.NOT_ALLOWED,
        forbidden: Wn.NOT_ALLOWED,
        circle: Wn.NOT_ALLOWED,
        grab: Wn.GRAB,
        openhand: Wn.GRAB,
        grabbing: Wn.GRABBING,
        closedhand: Wn.GRABBING
      };
      class Yn {
        constructor(e) {
          this.events = [], this.recordingStartTime = 0, this.lastKnownPosition = {
            x: 0,
            y: 0
          }, this.isRunning = !1, this.pending = Promise.resolve();
          const t = e.displayNum ?? 1;
          this.env = {
            DISPLAY: `:${t}`
          }, this.scaler = new Kn(e.resolution);
        }
        async start() {
          this.events = [], this.recordingStartTime = Date.now(), this.isRunning = !0, this.pending = Promise.resolve();
          try {
            this.lastKnownPosition = await this.captureCurrentPosition();
          } catch {
            this.lastKnownPosition = {
              x: Math.floor(this.scaler.apiWidth / 2),
              y: Math.floor(this.scaler.apiHeight / 2)
            };
          }
        }
        logEvent(e, t, r) {
          if (!this.isRunning) return;
          const n = {
              ...this.lastKnownPosition
            },
            s = this.getExpectedPositionAfterAction(e, n);
          this.lastKnownPosition = s;
          const o = async () => {
            let o, i;
            try {
              [o, i] = await Promise.all([this.captureCurrentPosition(), this.detectCursorType()]), this.lastKnownPosition = o;
            } catch {
              o = s, i = Wn.ARROW;
            }
            const a = {
              executionTimestampMs: r - this.recordingStartTime,
              action: e,
              commandDurationMs: r - t,
              positionBefore: n,
              positionAfter: o,
              cursorTypeAfter: i
            };
            this.events.push(a);
          };
          this.pending = this.pending.then(() => o()).catch(() => {});
        }
        async stop() {
          return this.isRunning = !1, await this.pending, [...this.events];
        }
        getEvents() {
          return [...this.events];
        }
        getRecordingStartTime() {
          return this.recordingStartTime;
        }
        getIsRunning() {
          return this.isRunning;
        }
        async captureCurrentPosition() {
          const e = await Nn("xdotool", ["getmouselocation", "--shell"], {
              env: this.env
            }),
            t = e.match(/X=(\d+)/),
            r = e.match(/Y=(\d+)/);
          if (!t || !r) throw new Error(`Failed to parse cursor position: ${e}`);
          const n = parseInt(t[1], 10),
            s = parseInt(r[1], 10);
          return this.scaler.displayToApi(n, s);
        }
        async detectCursorType() {
          try {
            const e = (await Nn("xdotool", ["getmouselocation", "--shell"], {
              env: this.env
            })).match(/CURSOR=(\S+)/i);
            if (e) {
              const t = e[1].toLowerCase();
              return Vn[t] ?? Wn.ARROW;
            }
            try {
              const e = await Nn("xprop", ["-root", "_XSERVER_CURSOR"], {
                env: this.env,
                timeoutMs: 500
              });
              for (const [t, r] of Object.entries(Vn)) if (e.toLowerCase().includes(t)) return r;
            } catch {}
            return Wn.ARROW;
          } catch {
            return Wn.ARROW;
          }
        }
        getExpectedPositionAfterAction(e, t) {
          const r = e.action;
          if (!r) return t;
          switch (r.case) {
            case "mouseMove":
              {
                const e = r.value.coordinate;
                if (e) return {
                  x: e.x,
                  y: e.y
                };
                break;
              }
            case "click":
              {
                const e = r.value.coordinate;
                if (e) return {
                  x: e.x,
                  y: e.y
                };
                break;
              }
            case "drag":
              {
                const e = r.value.path;
                if (e.length > 0) {
                  const t = e[e.length - 1];
                  return {
                    x: t.x,
                    y: t.y
                  };
                }
                break;
              }
            case "scroll":
              {
                const e = r.value.coordinate;
                if (e) return {
                  x: e.x,
                  y: e.y
                };
                break;
              }
          }
          return t;
        }
      }
      (0, x.h)("computer-use-lazy");
      var Zn = r(77030),
        Qn = r(81958);
      class Xn extends Error {
        constructor(e) {
          super(e), this.name = "MacRPCProtocolError";
        }
      }
      const es = Qn.Ik({
          rpcSocketPath: Qn.Yj().min(1).optional(),
          appControlSocketPath: Qn.Yj().min(1).optional()
        }).passthrough(),
        ts = Qn.Ik({
          data: Qn.Yj(),
          mimeType: Qn.Yj().min(1)
        }).strip(),
        rs = Qn.Ik({
          message: Qn.Yj(),
          screenshot: ts.optional(),
          screenshotBefore: ts.optional(),
          structuredContent: Qn.L5().optional(),
          isError: Qn.zM()
        }).strip(),
        ns = Qn.Ik({
          accessibilityTrusted: Qn.zM(),
          screenRecordingGranted: Qn.zM()
        }).strip(),
        ss = Qn.KC([Qn.Ik({
          id: Qn.ai().int(),
          result: rs,
          ok: Qn.Zm().optional(),
          error: Qn.Zm().optional(),
          errorCode: Qn.Zm().optional(),
          permissionStatus: Qn.Zm().optional(),
          sessionId: Qn.Zm().optional()
        }).strip(), Qn.Ik({
          id: Qn.ai().int(),
          sessionId: Qn.Yj().min(1),
          ok: Qn.eu(!0).optional(),
          result: Qn.Zm().optional(),
          error: Qn.Zm().optional(),
          errorCode: Qn.Zm().optional(),
          permissionStatus: Qn.Zm().optional()
        }).strip(), Qn.Ik({
          id: Qn.ai().int(),
          ok: Qn.eu(!0),
          result: Qn.Zm().optional(),
          error: Qn.Zm().optional(),
          errorCode: Qn.Zm().optional(),
          permissionStatus: Qn.Zm().optional(),
          sessionId: Qn.Zm().optional()
        }).strip(), Qn.Ik({
          id: Qn.ai().int().nullable().optional(),
          error: Qn.Yj().min(1),
          errorCode: Qn.Yj().min(1).optional(),
          result: Qn.Zm().optional(),
          ok: Qn.Zm().optional(),
          permissionStatus: Qn.Zm().optional(),
          sessionId: Qn.Zm().optional()
        }).strip(), Qn.Ik({
          id: Qn.ai().int(),
          permissionStatus: ns,
          result: Qn.Zm().optional(),
          ok: Qn.Zm().optional(),
          error: Qn.Zm().optional(),
          errorCode: Qn.Zm().optional(),
          sessionId: Qn.Zm().optional()
        }).strip()]);
      function os(e, t) {
        try {
          return JSON.parse(e);
        } catch {
          throw new Xn(`local-cua ${t} is not valid JSON`);
        }
      }
      const is = {
        responseMaxBytes: 33554432,
        parseServiceState(e) {
          const t = es.safeParse(os(e, "service state")),
            r = t.success ? t.data.rpcSocketPath ?? t.data.appControlSocketPath : void 0;
          if (!t.success || void 0 === r) throw new Xn("local-cua service state is malformed");
          return {
            ...t.data,
            rpcSocketPath: r
          };
        },
        parseResponse({
          line: e,
          expectedID: t
        }) {
          const r = ss.safeParse(os(e.toString("utf8"), "RPC response"));
          if (!r.success) throw new Xn("local-cua RPC response is malformed");
          if (void 0 !== r.data.id && null !== r.data.id && r.data.id !== t) throw new Xn("local-cua RPC response ID did not match");
          return r.data;
        }
      };
      class as extends Error {
        constructor(e, t) {
          super(e), this.name = "MacComputerUseRPCError", this.code = t?.code, this.userFacing = !0 === t?.userFacing, this.tool = t?.tool;
        }
      }
      function cs(e) {
        return "object" == typeof e && null !== e && "code" in e && "string" == typeof e.code ? e.code : e instanceof Error ? ls(e.message) ? e.name : e.message.length > 0 ? `${e.name}: ${e.message}` : e.name : "unknown";
      }
      function ls(e) {
        return !!e.includes(fe.homedir()) || e.includes("node_modules") || e.includes("Application Support") || /\.wasm\b/.test(e) || /(?:^|[\s'`"])(?:\/|\.{1,2}\/|[A-Za-z]:[\\/]|\\\\)/.test(e);
      }