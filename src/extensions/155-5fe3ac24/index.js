"use strict";

exports.id = 155, exports.ids = [155], exports.modules = {
  43155(e, t, a) {
    a.d(t, {
      createIdeCanvasActivate: () => y
    });
    var r = a(92563),
      n = a(37949),
      s = a(76760),
      o = a(91398),
      i = a(7334),
      c = a(22438),
      d = a(33002);
    const h = "canvas.getHostThemeState";
    class l {
      constructor() {
        this._providers = new Map(), this._providerListeners = new Map(), this._changeListeners = [], this._disposed = !1;
      }
      onDidChangeState(e) {
        return this._changeListeners.push(e), {
          dispose: () => {
            const t = this._changeListeners.indexOf(e);
            t >= 0 && this._changeListeners.splice(t, 1);
          }
        };
      }
      registerStateProvider(e) {
        if (this._disposed) return e.dispose(), {
          dispose() {}
        };
        const t = this._providers.get(e.channel);
        t && (this._providerListeners.get(e.channel)?.dispose(), t.dispose()), this._providers.set(e.channel, e);
        const a = e.onDidChange(() => {
          this._emitProvider(e);
        });
        return this._providerListeners.set(e.channel, a), this._emitProvider(e), {
          dispose: () => {
            this._providers.get(e.channel) === e && (this._providerListeners.get(e.channel)?.dispose(), this._providerListeners.delete(e.channel), this._providers.delete(e.channel), e.dispose());
          }
        };
      }
      getAllState() {
        const e = [];
        for (const t of this._providers.values()) {
          const a = v(t.getState());
          void 0 !== a && e.push({
            channel: t.channel,
            payload: a
          });
        }
        return e;
      }
      dispose() {
        if (!this._disposed) {
          this._disposed = !0;
          for (const e of this._providerListeners.values()) e.dispose();
          this._providerListeners.clear();
          for (const e of this._providers.values()) e.dispose();
          this._providers.clear(), this._changeListeners.length = 0;
        }
      }
      _emitProvider(e) {
        const t = v(e.getState());
        if (void 0 !== t) for (const a of this._changeListeners) a(e.channel, t);
      }
    }
    function v(e) {
      try {
        return JSON.stringify(e);
      } catch {
        return;
      }
    }
    const p = (0, n.h)("canvas-server-provider");
    function u(e) {
      o.commands.executeCommand("canvas.handleCanvasError", e.canvasId, e.error, e.errorKind);
    }
    function g(e) {
      o.commands.executeCommand("canvas.handleCanvasErrorCleared", e);
    }
    function f(e, t) {
      let a;
      const r = new Promise(e => {
        a = setTimeout(() => e(void 0), Math.max(0, t));
      });
      return Promise.race([Promise.resolve(e), r]).finally(() => {
        void 0 !== a && clearTimeout(a);
      });
    }
    function m(e, t) {
      const a = "string" == typeof e ? {
          runtimeDir: e,
          logContext: t
        } : e,
        {
          runtimeDir: n
        } = a,
        i = new r.CX({
          runtimeDir: n,
          logContext: a.logContext,
          nodeExecPath: a.nodeExecPath
        }),
        c = new l(),
        v = c.registerStateProvider(function () {
          const e = (0, d.q6)(),
            t = [];
          let a = C();
          const r = () => {
            for (const a of t) try {
              a();
            } catch (t) {
              p.warn(e, "Canvas theme listener threw during broadcast", {
                errorType: t instanceof Error ? t.name : typeof t
              });
            }
          };
          let n = 0;
          const s = async () => {
              const e = ++n;
              let t;
              try {
                const e = await o.commands.executeCommand(h);
                e && "string" == typeof e.kind && (t = {
                  kind: e.kind,
                  ...(e.primary ? {
                    primary: e.primary
                  } : {}),
                  ...(e.editorBackground ? {
                    editorBackground: e.editorBackground
                  } : {}),
                  ...(e.editorForeground ? {
                    editorForeground: e.editorForeground
                  } : {})
                });
              } catch {
                t = void 0;
              }
              if (e === n) if (void 0 !== t) a = t, r();else {
                const e = C().kind;
                e !== a.kind && (a = {
                  ...a,
                  kind: e
                }, r());
              }
            },
            i = o.window.onDidChangeActiveColorTheme(() => {
              s();
            });
          return s(), {
            channel: "theme",
            getState: () => a,
            onDidChange: e => (t.push(e), {
              dispose() {
                const a = t.indexOf(e);
                a >= 0 && t.splice(a, 1);
              }
            }),
            dispose() {
              i.dispose(), t.length = 0;
            }
          };
        }());
      i.onAction((e, t) => function (e, t, a, r) {
        switch (p.info(r, "Canvas action dispatched", {
          canvasId: t,
          actionType: a.type
        }), a.type) {
          case "openAgent":
            o.commands.executeCommand("canvas.openAgentByConversationId", a.agentId);
            break;
          case "newComposerChat":
            {
              const n = e.getRegisteredCanvasPath(t);
              if (!n) {
                p.warn(r, "newComposerChat: unknown canvasId", {
                  canvasId: t
                });
                break;
              }
              o.commands.executeCommand("canvas.newComposerChat", n, a.userPrompt);
              break;
            }
          case "openFile":
            {
              const e = [a.path];
              void 0 !== a.selection && e.push(a.selection), o.commands.executeCommand("canvas.openFileInWorkbench", ...e);
              break;
            }
        }
      }(i, e, t, m)), i.onError(u), i.onErrorCleared(g);
      const m = a.logContext ?? (0, d.q6)(),
        w = new Map(),
        y = e => {
          const t = w.get(e);
          void 0 !== t && (w.delete(e), t.close());
        },
        D = c.onDidChangeState((e, t) => {
          i.pushStateAll({
            channel: e,
            payload: t
          });
        });
      return void 0 !== a.cloudCanvasCacheDir && (0, r.Fh)(a.cloudCanvasCacheDir), {
        async registerCanvas(e) {
          const t = t => {
              throw p.warn(m, "Rejected canvas registration for invalid path", {
                kind: e.kind,
                reason: t
              }), new Error(`Invalid Canvas registration path: ${t}`);
            },
            o = "bundle" === e.kind && function (e) {
              const t = s.resolve(e),
                a = s.dirname(s.dirname(s.dirname(t)));
              return void 0 !== (0, r.FY)({
                path: t,
                replicaFilesDirs: [a]
              });
            }(e.path) ? await async function (e) {
              if (void 0 === e) return [];
              const t = Date.now() + 1e4;
              for (;;) {
                const r = t - Date.now(),
                  n = Math.min(100, r),
                  s = e(),
                  o = (a = s, "function" == typeof a?.then ? await f(s, n) : s);
                if (void 0 !== o && o.length > 0) return o;
                if (Date.now() >= t) return o ?? [];
                void 0 !== o && (await new Promise(e => setTimeout(e, n)));
              }
              var a;
            }(a.getReplicaAgentStoreFilesDirs) : [];
          let d;
          if ("bundle" === e.kind && (d = (0, r.FY)({
            path: e.path,
            replicaFilesDirs: o
          }), void 0 !== d)) {
            void 0 === (await (0, r.$p)(d)) && t("realpath-not-replica-canvas-store");
            (await (0, r.TT)({
              layout: d,
              runtimeDir: n
            })) || t("replica-source-missing");
          }
          const h = "bundle" === e.kind ? await (0, r.sH)({
            path: e.path,
            peerAgentStoreFilesDirs: a.getPeerAgentStoreFilesDirs?.() ?? [],
            replicaAgentStoreFilesDirs: o,
            cloudCanvasCacheDir: a.cloudCanvasCacheDir
          }) : await (async () => {
            const t = await (0, r.wV)(e.path);
            return "valid" === t.status ? t : (0, r.dw)({
              path: e.path,
              cloudCanvasCacheDir: a.cloudCanvasCacheDir
            });
          })();
          "invalid" === h.status && t(h.reason);
          const l = {
              kind: e.kind,
              path: h.realPath
            },
            v = await i.registerCanvas(l).catch(e => {
              throw p.error(m, "Failed to start canvas server", {
                errorType: e instanceof Error ? e.name : typeof e
              }), e;
            });
          for (const e of c.getAllState()) i.pushState({
            canvasId: v.canvasId,
            channel: e.channel,
            payload: e.payload
          });
          if (y(v.canvasId), void 0 !== d) try {
            w.set(v.canvasId, (0, r.$h)({
              layout: d,
              runtimeDir: n,
              onError: e => {
                p.warn(m, "Replica canvas persist failed", {
                  errorType: e instanceof Error ? e.name : typeof e
                });
              }
            }));
          } catch (e) {
            p.warn(m, "Replica canvas watch unavailable", {
              errorType: e instanceof Error ? e.name : typeof e
            });
          }
          return v;
        },
        getCanvasUrl: async (e, t) => i.getCanvasUrl({
          canvasId: e,
          preview: t
        }),
        async destroyCanvas(e) {
          y(e), await i.destroyCanvas({
            canvasId: e
          });
        },
        async stageCloudCanvasBundle(e) {
          const t = a.cloudCanvasCacheDir;
          if (void 0 === t) throw new Error("Cloud canvas cache is not configured");
          return (0, r.Xi)({
            bundleGzip: e,
            cacheDir: t
          });
        },
        async shareCanvas(e, t, a) {
          const n = () => {
            if (a?.isCancellationRequested) throw new o.CancellationError();
          };
          n();
          const s = await (0, r.wV)(e);
          if ("invalid" === s.status) return p.warn(m, "Rejected canvas share for invalid source path", {
            reason: s.reason
          }), {
            status: "canvas-missing"
          };
          let c;
          try {
            c = await i.getShareArtifact({
              path: s.realPath
            }), n();
          } catch (e) {
            if (e instanceof o.CancellationError) throw e;
            throw p.error(m, "Failed to build canvas share artifact for upload", {
              errorType: e instanceof Error ? e.name : typeof e
            }), e;
          }
          switch (c.status.status) {
            case "rendered":
              {
                const a = await (0, r.wV)(e);
                if ("invalid" === a.status) return p.warn(m, "Rejected canvas share after source path changed", {
                  reason: a.reason
                }), {
                  status: "canvas-missing"
                };
                if (s.realPath !== a.realPath || (0, r.e4)({
                  before: s.stats,
                  after: a.stats
                })) return p.warn(m, "Rejected canvas share after source file changed during artifact build"), {
                  status: "canvas-missing"
                };
                n();
                try {
                  return {
                    status: "shared",
                    shareUrl: (await o.cursor.shareCanvasArtifact({
                      title: t.title,
                      visibility: t.visibility,
                      appJs: c.appJs,
                      dataJson: c.dataJson,
                      canvasPath: e
                    })).shareUrl
                  };
                } catch (e) {
                  throw p.error(m, "Failed to upload canvas share artifact", {
                    errorType: e instanceof Error ? e.name : typeof e
                  }), e;
                }
              }
            case "compile-error":
            case "runtime-error":
            case "canvas-missing":
            case "content-too-large":
              return c.status;
            default:
              return c.status;
          }
        },
        dispose() {
          for (const e of [...w.keys()]) y(e);
          D.dispose(), v.dispose(), c.dispose(), i.stop();
        }
      };
    }
    function C() {
      const {
        kind: e
      } = o.window.activeColorTheme;
      switch (e) {
        case o.ColorThemeKind.Light:
          return {
            kind: "light"
          };
        case o.ColorThemeKind.Dark:
          return {
            kind: "dark"
          };
        case o.ColorThemeKind.HighContrast:
          return {
            kind: "hc-dark"
          };
        case o.ColorThemeKind.HighContrastLight:
          return {
            kind: "hc-light"
          };
        default:
          return {
            kind: "dark"
          };
      }
    }
    const w = (0, n.h)("cursor-agent-host-canvas");
    function y(e) {
      const t = (0, s.join)(e.projectDir, "canvases"),
        a = (0, s.join)(e.context.extensionPath, "dist", "agent-sdk"),
        n = (0, r.WT)({
          canvasesDir: t,
          sdkSourceDir: a,
          tsResolveAnchor: e.context.extensionPath
        });
      n.bootstrapReady.then(t => {
        void 0 === t && w.error(e.logContext, "Canvas SDK source missing from extension bundle");
      }, r => {
        const n = (0, c.E)(r, {
          canvasesDir: t,
          sdkSourceDir: a
        });
        w.warn(e.logContext, "Canvas dir bootstrap failed", {
          errorName: n.errorName,
          errorMessage: n.errorMessage
        });
      });
      const d = o.env.bundledNodePath?.() ?? (process.versions.electron ? void 0 : process.execPath),
        h = m({
          runtimeDir: (0, s.join)(e.context.extensionPath, "dist", "canvas-runtime"),
          logContext: e.logContext,
          nodeExecPath: d,
          getPeerAgentStoreFilesDirs: i.getPeerAgentStoreFilesDirs,
          getReplicaAgentStoreFilesDirs: i.getUserAgentStoreFilesDirsReady,
          cloudCanvasCacheDir: (0, s.join)(e.context.globalStorageUri.fsPath, "cloud-canvas-cache")
        });
      let l;
      return {
        snapshot: {
          serverProviderRegistered: !0,
          diagnosticsProviderCreated: !0
        },
        resourceDefaults: {
          getCanvasDiagnostics: e => n.getDiagnostics(e)
        },
        register: () => {
          void 0 === l && (l = o.cursor.registerCanvasServerProvider(h));
        },
        dispose: () => {
          l?.dispose(), l = void 0, h.dispose();
        }
      };
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/155.js.map
