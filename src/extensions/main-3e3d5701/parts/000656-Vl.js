function Vl(e, t) {
      const r = "string" == typeof e ? {
          runtimeDir: e,
          logContext: t
        } : e,
        {
          runtimeDir: n
        } = r,
        s = new Oc({
          runtimeDir: n,
          logContext: r.logContext,
          nodeExecPath: r.nodeExecPath
        }),
        o = new Ll(),
        i = o.registerStateProvider(function () {
          const e = (0, f.q6)(),
            t = [];
          let r = Yl();
          const n = () => {
            for (const r of t) try {
              r();
            } catch (t) {
              jl.warn(e, "Canvas theme listener threw during broadcast", {
                errorType: t instanceof Error ? t.name : typeof t
              });
            }
          };
          let s = 0;
          const o = async () => {
              const e = ++s;
              let t;
              try {
                const e = await H.commands.executeCommand(Ul);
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
              if (e === s) if (void 0 !== t) r = t, n();else {
                const e = Yl().kind;
                e !== r.kind && (r = {
                  ...r,
                  kind: e
                }, n());
              }
            },
            i = H.window.onDidChangeActiveColorTheme(() => {
              o();
            });
          return o(), {
            channel: "theme",
            getState: () => r,
            onDidChange: e => (t.push(e), {
              dispose() {
                const r = t.indexOf(e);
                r >= 0 && t.splice(r, 1);
              }
            }),
            dispose() {
              i.dispose(), t.length = 0;
            }
          };
        }());
      s.onAction((e, t) => function (e, t, r, n) {
        switch (jl.info(n, "Canvas action dispatched", {
          canvasId: t,
          actionType: r.type
        }), r.type) {
          case "openAgent":
            H.commands.executeCommand("canvas.openAgentByConversationId", r.agentId);
            break;
          case "newComposerChat":
            {
              const s = e.getRegisteredCanvasPath(t);
              if (!s) {
                jl.warn(n, "newComposerChat: unknown canvasId", {
                  canvasId: t
                });
                break;
              }
              H.commands.executeCommand("canvas.newComposerChat", s, r.userPrompt);
              break;
            }
          case "openFile":
            {
              const e = [r.path];
              void 0 !== r.selection && e.push(r.selection), H.commands.executeCommand("canvas.openFileInWorkbench", ...e);
              break;
            }
        }
      }(s, e, t, a)), s.onError(Gl), s.onErrorCleared(zl);
      const a = r.logContext ?? (0, f.q6)(),
        c = new Map(),
        l = e => {
          const t = c.get(e);
          void 0 !== t && (c.delete(e), t.close());
        },
        u = o.onDidChangeState((e, t) => {
          s.pushStateAll({
            channel: e,
            payload: t
          });
        });
      return void 0 !== r.cloudCanvasCacheDir && async function (e) {
        let t;
        try {
          t = await (0, W.readdir)(e);
        } catch {
          return;
        }
        const r = async (e, t) => {
            try {
              const r = await (0, W.lstat)(e);
              return r.mtimeMs > t ? 0 : (await (0, W.unlink)(e), r.size);
            } catch {
              return 0;
            }
          },
          n = [];
        for (const r of t) {
          const t = v.join(e, r);
          try {
            const e = await (0, W.lstat)(t);
            e.isFile() && !e.isSymbolicLink() && n.push({
              path: t,
              mtimeMs: e.mtimeMs,
              size: e.size
            });
          } catch {}
        }
        const s = Date.now(),
          o = [];
        for (const e of n) s - e.mtimeMs > Qc ? await r(e.path, e.mtimeMs) : o.push(e);
        o.sort((e, t) => e.mtimeMs - t.mtimeMs);
        let i = o.reduce((e, t) => e + t.size, 0);
        for (const e of o) {
          if (i <= Xc) break;
          i -= await r(e.path, e.mtimeMs);
        }
      }(r.cloudCanvasCacheDir), {
        async registerCanvas(e) {
          const t = t => {
              throw jl.warn(a, "Rejected canvas registration for invalid path", {
                kind: e.kind,
                reason: t
              }), new Error(`Invalid Canvas registration path: ${t}`);
            },
            i = "bundle" === e.kind && function (e) {
              const t = v.resolve(e);
              return void 0 !== Ac({
                path: t,
                replicaFilesDirs: [v.dirname(v.dirname(v.dirname(t)))]
              });
            }(e.path) ? await async function (e) {
              if (void 0 === e) return [];
              const t = Date.now() + Wl;
              for (;;) {
                const n = t - Date.now(),
                  s = Math.min(Hl, n),
                  o = e(),
                  i = (r = o, "function" == typeof r?.then ? await Kl(o, s) : o);
                if (void 0 !== i && i.length > 0) return i;
                if (Date.now() >= t) return i ?? [];
                void 0 !== i && (await new Promise(e => setTimeout(e, s)));
              }
              var r;
            }(r.getReplicaAgentStoreFilesDirs) : [];
          let u;
          if ("bundle" === e.kind && (u = Ac({
            path: e.path,
            replicaFilesDirs: i
          }), void 0 !== u)) {
            void 0 === (await Rc(u)) && t("realpath-not-replica-canvas-store");
            (await async function (e) {
              const t = await (0, W.lstat)(e.layout.bundlePath).catch(() => {}),
                r = !0 === t?.isFile() && !t.isSymbolicLink();
              let n;
              try {
                const t = await (0, W.lstat)(e.layout.sourcePath);
                if (!t.isFile() || t.isSymbolicLink()) return r;
                n = await (0, W.readFile)(e.layout.sourcePath, "utf8");
              } catch {
                return r;
              }
              if (r) {
                const t = await sl(e.layout.canvasDir);
                if (t?.sourceSha256 === rl(n)) return !0;
              }
              try {
                return await ol(e), !0;
              } catch {
                return r;
              }
            }({
              layout: u,
              runtimeDir: n
            })) || t("replica-source-missing");
          }
          const d = "bundle" === e.kind ? await async function (e) {
            const {
                path: t,
                peerAgentStoreFilesDirs: r,
                replicaAgentStoreFilesDirs: n,
                cloudCanvasCacheDir: s
              } = e,
              o = v.basename(t);
            if (!xc(t) || !Da(o) && o !== Pa.Rj) return {
              status: "invalid",
              reason: "path-not-canvas-bundle"
            };
            const i = await Cc(t);
            if ("status" in i) return i;
            const a = {
              status: "valid",
              stats: i.stats,
              realPath: i.realPath
            };
            if (void 0 !== s) {
              const e = await Pc([s], s);
              if (void 0 !== e && Tc(v.relative(e, i.realPath), Da)) return a;
            }
            const c = Ac({
              path: t,
              replicaFilesDirs: n
            });
            if (void 0 !== c) {
              const e = await Rc(c),
                t = void 0 === e ? void 0 : v.relative(e, i.realPath).split(v.sep);
              return void 0 === t || 2 !== t.length || t[0]?.toLowerCase() !== c.canvasId || t[1] !== o ? {
                status: "invalid",
                reason: "realpath-not-replica-canvas-store"
              } : a;
            }
            for (const e of r) {
              const t = v.join(e, "artifacts"),
                r = v.join(t, ...Aa.split("/")),
                n = await Pc([e, t, r], r);
              if (void 0 !== n && Tc(v.relative(n, i.realPath), Da)) return a;
            }
            return {
              status: "invalid",
              reason: "realpath-not-peer-canvas-store"
            };
          }({
            path: e.path,
            peerAgentStoreFilesDirs: r.getPeerAgentStoreFilesDirs?.() ?? [],
            replicaAgentStoreFilesDirs: i,
            cloudCanvasCacheDir: r.cloudCanvasCacheDir
          }) : await (async () => {
            const t = await Mc(e.path);
            return "valid" === t.status ? t : async function (e) {
              const {
                path: t,
                cloudCanvasCacheDir: r
              } = e;
              if (void 0 === r || !xc(t) || !Ic(v.basename(t))) return {
                status: "invalid",
                reason: "path-not-managed-canvas"
              };
              const n = await Cc(t);
              if ("status" in n) return n;
              const s = await Pc([r], r);
              return void 0 !== s && Tc(v.relative(s, n.realPath), Ic) ? {
                status: "valid",
                stats: n.stats,
                realPath: n.realPath
              } : {
                status: "invalid",
                reason: "path-not-managed-canvas"
              };
            }({
              path: e.path,
              cloudCanvasCacheDir: r.cloudCanvasCacheDir
            });
          })();
          "invalid" === d.status && t(d.reason);
          const p = {
              kind: e.kind,
              path: d.realPath
            },
            m = await s.registerCanvas(p).catch(e => {
              throw jl.error(a, "Failed to start canvas server", {
                errorType: e instanceof Error ? e.name : typeof e
              }), e;
            });
          for (const e of o.getAllState()) s.pushState({
            canvasId: m.canvasId,
            channel: e.channel,
            payload: e.payload
          });
          if (l(m.canvasId), void 0 !== u) try {
            c.set(m.canvasId, function (e) {
              let t;
              const r = v.basename(e.layout.sourcePath),
                n = (0, Kt.watch)(e.layout.canvasDir, {
                  persistent: !1
                }, (n, s) => {
                  s === r && (clearTimeout(t), t = setTimeout(() => {
                    ol({
                      layout: e.layout,
                      runtimeDir: e.runtimeDir
                    }).catch(t => {
                      e.onError?.(t);
                    });
                  }, tl));
                });
              return n.on("error", t => {
                e.onError?.(t);
              }), {
                close() {
                  clearTimeout(t), t = void 0, n.close();
                }
              };
            }({
              layout: u,
              runtimeDir: n,
              onError: e => {
                jl.warn(a, "Replica canvas persist failed", {
                  errorType: e instanceof Error ? e.name : typeof e
                });
              }
            }));
          } catch (e) {
            jl.warn(a, "Replica canvas watch unavailable", {
              errorType: e instanceof Error ? e.name : typeof e
            });
          }
          return m;
        },
        getCanvasUrl: async (e, t) => s.getCanvasUrl({
          canvasId: e,
          preview: t
        }),
        async destroyCanvas(e) {
          l(e), await s.destroyCanvas({
            canvasId: e
          });
        },
        async stageCloudCanvasBundle(e) {
          const t = r.cloudCanvasCacheDir;
          if (void 0 === t) throw new Error("Cloud canvas cache is not configured");
          return async function (e) {
            const {
              bundleGzip: t,
              cacheDir: r
            } = e;
            if (t.byteLength > tc) throw new Error("Cloud canvas bundle exceeds the compressed size limit");
            if (!(0, Pa.IR)(t)) throw new Error("Cloud canvas bundle is not gzip data");
            const n = (0, Ht.createHash)("sha256").update(t).digest("hex"),
              s = v.join(r, `${n}.canvas.bundle.gz`),
              o = v.join(r, `${n}.canvas.tsx`);
            try {
              const e = new Date();
              await (0, W.utimes)(s, e, e);
              try {
                return await (0, W.utimes)(o, e, e), {
                  bundlePath: s,
                  sourcePath: o
                };
              } catch (e) {
                if ("ENOENT" !== e.code) throw e;
                return Yc({
                  bundleGzip: t,
                  bundlePath: s,
                  sourcePath: o
                });
              }
            } catch (e) {
              if ("ENOENT" !== e.code) throw e;
            }
            return await (0, W.mkdir)(r, {
              recursive: !0
            }), await Vc({
              filePath: s,
              contents: t
            }), Yc({
              bundleGzip: t,
              bundlePath: s,
              sourcePath: o
            });
          }({
            bundleGzip: e,
            cacheDir: t
          });
        },
        async shareCanvas(e, t, r) {
          const n = () => {
            if (r?.isCancellationRequested) throw new H.CancellationError();
          };
          n();
          const o = await Mc(e);
          if ("invalid" === o.status) return jl.warn(a, "Rejected canvas share for invalid source path", {
            reason: o.reason
          }), {
            status: "canvas-missing"
          };
          let i;
          try {
            i = await s.getShareArtifact({
              path: o.realPath
            }), n();
          } catch (e) {
            if (e instanceof H.CancellationError) throw e;
            throw jl.error(a, "Failed to build canvas share artifact for upload", {
              errorType: e instanceof Error ? e.name : typeof e
            }), e;
          }
          switch (i.status.status) {
            case "rendered":
              {
                const r = await Mc(e);
                if ("invalid" === r.status) return jl.warn(a, "Rejected canvas share after source path changed", {
                  reason: r.reason
                }), {
                  status: "canvas-missing"
                };
                if (o.realPath !== r.realPath || function ({
                  before: e,
                  after: t
                }) {
                  return e.dev !== t.dev || e.ino !== t.ino || e.size !== t.size || e.mtimeMs !== t.mtimeMs;
                }({
                  before: o.stats,
                  after: r.stats
                })) return jl.warn(a, "Rejected canvas share after source file changed during artifact build"), {
                  status: "canvas-missing"
                };
                n();
                try {
                  return {
                    status: "shared",
                    shareUrl: (await H.cursor.shareCanvasArtifact({
                      title: t.title,
                      visibility: t.visibility,
                      appJs: i.appJs,
                      dataJson: i.dataJson,
                      canvasPath: e
                    })).shareUrl
                  };
                } catch (e) {
                  throw jl.error(a, "Failed to upload canvas share artifact", {
                    errorType: e instanceof Error ? e.name : typeof e
                  }), e;
                }
              }
            case "compile-error":
            case "runtime-error":
            case "canvas-missing":
            case "content-too-large":
              return i.status;
            default:
              return i.status;
          }
        },
        dispose() {
          for (const e of [...c.keys()]) l(e);
          u.dispose(), i.dispose(), o.dispose(), s.stop();
        }
      };
    }
    function Yl() {
      const {
        kind: e
      } = H.window.activeColorTheme;
      switch (e) {
        case H.ColorThemeKind.Light:
          return {
            kind: "light"
          };
        case H.ColorThemeKind.Dark:
          return {
            kind: "dark"
          };
        case H.ColorThemeKind.HighContrast:
          return {
            kind: "hc-dark"
          };
        case H.ColorThemeKind.HighContrastLight:
          return {
            kind: "hc-light"
          };
        default:
          return {
            kind: "dark"
          };
      }
    }
    function Ql(e) {
      const t = H.env.bundledNodePath?.() ?? (process.versions.electron ? void 0 : process.execPath),
        r = Vl({
          runtimeDir: (0, fo.join)(e.runtimeExtensionPath, "dist", "canvas-runtime"),
          logContext: e.serviceCtx,
          nodeExecPath: t,
          getPeerAgentStoreFilesDirs: () => function (e) {
            const t = Fl();
            return "function" == typeof t?.getPeerAgentStoreFilesDirs ? t.getPeerAgentStoreFilesDirs() : e();
          }(an),
          getReplicaAgentStoreFilesDirs: () => function (e) {
            const t = Fl();
            return "function" == typeof t?.getReplicaAgentStoreFilesDirs ? t.getReplicaAgentStoreFilesDirs() : e();
          }(on),
          cloudCanvasCacheDir: (0, fo.join)(e.context.globalStorageUri.fsPath, "cloud-canvas-cache")
        }),
        n = H.cursor.registerCanvasServerProvider(r);
      return e.context.subscriptions.push(n), {
        disposeProvider: () => {
          r.dispose();
        }
      };
    }
    var Xl = __webpack_require__(69584),
      Zl = __webpack_require__(91434);
    const eu = (0, g.h)("ControlledConversationActionManager");
    class tu {
      get signal() {
        return this.abortController.signal;
      }
      get abortRequested() {
        return this.abortCalled;
      }
      constructor() {
        this.abortCallbacks = [], this.abortController = new AbortController(), this.acceptsActions = !0, this.disposed = !1, this.abortStarted = !1, this.abortCalled = !1, this.runActive = !1, this.unprocessedUserMessages = [], this.clientStream = (0, Zl.Jt)();
      }
      addAbortCallback(e) {
        this.abortCallbacks.push(e);
      }
      abort(e, t) {
        this.abortCalled = !0;
        if (this.abortController.signal.aborted || this.abortStarted) return;
        const r = t?.interruptedPendingToolCallResolutions;
        if (this.abortStarted = !0, !this.runActive) {
          this.abortController.abort(e);
          for (const e of this.abortCallbacks) e();
          return void (this.abortCallbacks.length = 0);
        }
        const n = this.abortController,
          s = [...this.abortCallbacks];
        this.abortCallbacks.length = 0, this.submitConversationAction(new Xl.QFf({
          action: {
            case: "cancelAction",
            value: new Xl.TTG({
              reason: e,
              interruptedPendingToolCallResolutions: r
            })
          }
        })).catch(() => {}).finally(() => {
          n.abort(e);
          for (const e of s) e();
          if (this.abortController === n) {
            const e = [...this.abortCallbacks];
            this.abortCallbacks.length = 0;
            for (const t of e) t();
          }
        });
      }
      async submitConversationAction(e) {
        if (!this.acceptsActions) throw new Zl.W2("ControlledConversationActionManager is not accepting actions");
        if ("userMessageAction" === e.action.case) {
          const t = e.action.value.userMessage;
          t && this.unprocessedUserMessages.push(t);
        }
        await this.clientStream.write(e);
      }
      queueFollowUpUserMessage(e) {
        if (this.disposed || this.abortStarted) throw new Zl.W2("ControlledConversationActionManager run was aborted or disposed");
        this.unprocessedUserMessages.push(e);
      }
      async enqueueReplayableConversationAction(e) {
        if ("asyncAskQuestionCompletionAction" !== e.action.case) throw new TypeError("Only asyncAskQuestionCompletionAction can use enqueue acknowledgement");
        if (!this.acceptsActions) throw new Zl.W2("ControlledConversationActionManager is not accepting actions");
        this.clientStream.write(e).catch(() => {});
      }
      markMessageAsProcessed(e) {
        this.unprocessedUserMessages = this.unprocessedUserMessages.filter(t => t.messageId !== e.messageId);
      }
      requeueMessage(e) {
        this.unprocessedUserMessages.some(t => t.messageId === e.messageId) || this.unprocessedUserMessages.unshift(e);
      }
      getUnprocessedUserMessages() {
        return [...this.unprocessedUserMessages];
      }
      hasUnprocessedMessages() {
        return this.unprocessedUserMessages.length > 0;
      }
      close() {
        this.acceptsActions = !1, this.clientStream.close();
      }
      reopen() {
        this.disposed || this.acceptsActions || this.resetStream();
      }
      resetStream() {
        if (this.disposed) throw new Zl.W2("ControlledConversationActionManager disposed");
        this.acceptsActions = !1, this.clientStream.close(), this.clientStream = (0, Zl.Jt)(), this.acceptsActions = !0, this.abortController = new AbortController(), this.abortStarted = !1;
        for (const e of this.unprocessedUserMessages) this.clientStream.write(new Xl.QFf({
          action: {
            case: "userMessageAction",
            value: new Xl.Vtf({
              userMessage: e
            })
          }
        })).catch(() => {});
      }
      async run(e, t) {
        const r = this.clientStream;
        this.runActive = !0;
        try {
          for await (const n of r) try {
            await t.write(n);
          } catch (t) {
            eu.error(e, "Error writing conversation action", t);
          }
        } catch (e) {
          if (!(e instanceof Zl.W2)) throw e;
        } finally {
          this.clientStream === r && (this.runActive = !1);
        }
      }
      dispose() {
        this.disposed || (this.disposed = !0, this.abortCallbacks.length = 0, this.acceptsActions = !1, this.clientStream.throw(new Zl.W2("ControlledConversationActionManager disposed")));
      }
    }
    var ru = __webpack_require__(55094),
      nu = __webpack_require__(86209),
      su = __webpack_require__(12544),
      ou = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      iu = e => {
        throw TypeError(e);
      },
      au = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && iu("Object expected"), r && (n = t[ou("asyncDispose")]), void 0 === n && (n = t[ou("dispose")], r && (s = n)), "function" != typeof n && iu("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      };
    let cu;
    const lu = (0, g.h)("cursor-agent-exec-provider"),
      uu = (0, g.h)("cursor-agent-exec-subagent-proxy"),
      du = (0, g.h)("cursor-agent-exec-prompt-quality-upload"),
      pu = (0, g.h)("cursor-agent-exec-gateway-request");
    function mu() {
      return cu ??= Promise.resolve().then(__webpack_require__.bind(__webpack_require__, 11940)), cu;
    }
    const hu = 1e6;
    function fu(e, t) {
      return t <= hu ? e : e.slice(0, hu) + `\n[truncated: showing the first 1000000 of ${t} characters]`;
    }
    class gu {
      constructor(e) {
        this.callbacks = e;
      }
      getBlob(e, t) {
        return this.callbacks.getBlob(t);
      }
      setBlob(e, t, r) {
        return this.callbacks.setBlob(t, r, !1);
      }
      setBlobLocallyOnly(e, t, r) {
        return this.callbacks.setBlob(t, r, !0);
      }
      flush(e) {
        return Promise.resolve();
      }
    }
    class yu {
      constructor(e) {
        this.callbacks = e, this.postTurnEndedWorkQueue = [];
      }
      async sendUpdate(e, t) {
        await this.callbacks.sendInteractionUpdate(t.toBinary());
      }
      async query(e, t) {
        const r = await this.callbacks.queryInteraction(t.toBinary());
        return Xl.Y5.fromBinary(r);
      }
      enqueuePostTurnEndedWork(e) {
        this.postTurnEndedWorkQueue.push(e);
      }
      async flushPostTurnEndedWork(e) {
        const t = this.postTurnEndedWorkQueue.splice(0);
        for (const e of t) await e();
      }
    }
    class wu extends e.R10 {
      clearWork(e) {
        const t = super.clearWork(e);
        return this.hasRunningWork({
          kind: "shell"
        }) || this.onLastShellEnded?.(), t;
      }
    }