class lme {
        constructor(e) {
          if (this.activeRecording = null, this.inFlightSaves = [], this.onRecordingStartedCallback = null, this.onRecordingStoppedCallback = null, this.recordingStoppedCallbackInvoked = !1, this.artifactsDir = e.artifactsDir, this.stagingDir = e.stagingDir ?? "/opt/cursor/recording-staging/", this.display = e.display, this.disablePolishedRendering = e.disablePolishedRendering ?? !1, this.polishedRenderer = e.polishedRenderer, !this.disablePolishedRendering) {
            if (!this.polishedRenderer) throw new Error("record_screen requires a polished recording renderer when polished rendering is enabled. This tool should run via exec-daemon where that dependency is bundled.");
            this.polishedRenderer.assertAvailable();
          }
        }
        setOnRecordingStarted(e) {
          this.onRecordingStartedCallback = e;
        }
        setOnRecordingStopped(e) {
          this.onRecordingStoppedCallback = e;
        }
        invokeStoppedCallbackOnce() {
          !this.recordingStoppedCallbackInvoked && this.onRecordingStoppedCallback && (this.recordingStoppedCallbackInvoked = !0, this.onRecordingStoppedCallback());
        }
        async cleanupRecording(e) {
          try {
            await e.inputEventLogger.stop();
          } catch {}
          if (!nme(e.childProcess) && e.childProcess.pid) try {
            await this.stopFfmpegRecording(e);
          } catch {
            try {
              process.kill(e.childProcess.pid, "SIGKILL");
            } catch {}
          }
        }
        getActiveInputEventLogger() {
          return this.activeRecording?.inputEventLogger ?? null;
        }
        async dispose() {
          const e = this.inFlightSaves.map(e => e.promise);
          if (e.length > 0) try {
            await (0, au.wj)(Promise.all(e), lme.IN_FLIGHT_SAVE_DISPOSE_TIMEOUT_MS, "Timed out waiting for in-flight recording save");
          } catch {}
          if (this.activeRecording) {
            await this.cleanupRecording(this.activeRecording), this.invokeStoppedCallbackOnce();
            try {
              await ZW.rm(this.activeRecording.sessionDir, {
                force: !0,
                recursive: !0
              });
            } catch {}
            this.activeRecording = null;
          }
        }
        findInFlightSave(e) {
          return this.inFlightSaves.find(t => t.state === e);
        }
        clearActiveRecordingIfCurrent(e) {
          this.activeRecording === e && (this.activeRecording = null);
        }
        invokeStoppedCallbackIfCurrent(e) {
          this.activeRecording === e && this.invokeStoppedCallbackOnce();
        }
        sanitizeToolCallId(e) {
          return e.replace(/[^a-zA-Z0-9_-]/g, "_");
        }
        async ensureRecordingDirectoryExists() {
          await ZW.mkdir(this.stagingDir, {
            recursive: !0
          }), await ZW.mkdir(this.artifactsDir, {
            recursive: !0
          });
        }
        buildSessionDir(e) {
          const t = this.sanitizeToolCallId(e),
            r = `session-${new Date().toISOString().replace(/[:.]/g, "-")}-${t}`;
          return xn.join(this.stagingDir, r);
        }
        validateAndNormalizeSaveAsFilename(e) {
          let t = e.trim();
          return t.startsWith(this.artifactsDir) && (t = t.slice(this.artifactsDir.length), t.startsWith("/") && (t = t.slice(1))), t = t.trim(), 0 === t.length ? {
            success: !1,
            reason: D.y.UNSPECIFIED
          } : t.includes("/") || t.includes("\\") ? {
            success: !1,
            reason: D.y.SLASHES_NOT_ALLOWED
          } : (t = t.replace(/[^a-zA-Z0-9 ._-]/g, "_"), t = t.trim(), 0 === t.length ? {
            success: !1,
            reason: D.y.UNSPECIFIED
          } : (t.length > 128 && (t = t.slice(0, 128).trim()), t.toLowerCase().endsWith(".mp4") || (t = `${t}.mp4`), {
            success: !0,
            filename: t
          }));
        }
        async movePolishedVideo(e, t) {
          try {
            return void (await ZW.rename(e, t));
          } catch (e) {
            if (!ome(e, "EXDEV")) throw e;
          }
          try {
            await ZW.copyFile(e, t);
          } catch (e) {
            throw await ZW.rm(t, {
              force: !0
            }).catch(() => {}), e;
          }
          try {
            await ZW.unlink(e);
          } catch (e) {
            throw await ZW.rm(t, {
              force: !0
            }).catch(() => {}), e;
          }
        }
        async getUniqueArtifactVideoPath(e) {
          const t = xn.parse(e),
            r = t.name || "recording",
            n = t.ext || ".mp4";
          let o = `${r}${n}`,
            s = 2;
          for (;;) {
            const e = xn.join(this.artifactsDir, o);
            try {
              const t = await ZW.open(e, "wx");
              return await t.close(), e;
            } catch (e) {
              if (!ome(e, "EEXIST")) throw e;
              o = `${r}-${s}${n}`, s++;
            }
          }
        }
        async resolveArtifactVideoPath(e) {
          const {
            saveAsFilename: t,
            stagingSessionDir: r
          } = e;
          let n, o;
          if (t) {
            const e = this.validateAndNormalizeSaveAsFilename(t);
            e.success ? o = e.filename : (n = e.reason, o = `${xn.basename(r)}.mp4`);
          } else o = `${xn.basename(r)}.mp4`;
          return {
            finalVideoPath: await this.getUniqueArtifactVideoPath(o),
            requestedFilePathRejectedReason: n
          };
        }
        async getVideoDurationMs(e) {
          const {
              stdout: t
            } = await (0, oue.D9)(ame, "ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", e], {
              encoding: "utf8"
            }),
            r = parseFloat(t.trim());
          if (!Number.isFinite(r) || r < 0) throw new Error(`Invalid video duration from ffprobe: ${t.trim()}`);
          return Math.floor(1e3 * r);
        }
        async getVideoDimensions(e) {
          const {
              stdout: t
            } = await (0, oue.D9)(ame, "ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", e], {
              encoding: "utf8"
            }),
            [r, n] = t.trim().split("x"),
            o = Number.parseInt(r, 10),
            s = Number.parseInt(n, 10);
          if (!Number.isFinite(o) || !Number.isFinite(s)) throw new Error(`Invalid video dimensions from ffprobe: ${t.trim()}`);
          if (o <= 0 || s <= 0) throw new Error(`Invalid non-positive video dimensions from ffprobe: ${t.trim()}`);
          return {
            width: o,
            height: s
          };
        }
        async renderPolished(e, t) {
          const r = xn.join(t, "recording"),
            n = xn.join(r, "recording_full.mp4");
          try {
            await this.polishedRenderer.renderRecordingSession({
              stagingSessionDir: t,
              outputVideoPath: n,
              fps: lme.PROXY_TARGET_FPS,
              includeBrandTag: !0
            }), await ZW.access(n, ZW.constants.R_OK);
          } catch (t) {
            const r = (0, ph.fU)(e);
            throw r?.setAttribute("error.type", function (e) {
              return e instanceof Error ? e.message.startsWith("Failed to load polished-renderer native binding") ? "binding_load_failed" : "code" in e && "string" == typeof e.code ? e.code : e.name : typeof e;
            }(t)), r?.setStatus({
              code: 2
            }), t;
          }
          return n;
        }
        async getVideoFramerate(e) {
          try {
            const {
                stdout: t
              } = await (0, oue.D9)(ame, "ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "default=noprint_wrappers=1:nokey=1", e], {
                encoding: "utf8"
              }),
              r = t.trim();
            if (r.includes("/")) {
              const [e, t] = r.split("/"),
                n = Number.parseFloat(e),
                o = Number.parseFloat(t);
              if (Number.isFinite(n) && Number.isFinite(o) && 0 !== o) {
                const e = n / o;
                if (e > 0 && e < 500) return Math.round(e);
              }
            } else {
              const e = Number.parseFloat(r);
              if (Number.isFinite(e) && e > 0 && e < 500) return Math.round(e);
            }
            console.warn(`[record-screen] Unexpected ffprobe r_frame_rate output "${r}", defaulting to ${lme.PROXY_TARGET_FPS}fps`);
          } catch (e) {
            console.warn(`[record-screen] Failed to read video framerate: ${e instanceof Error ? e.message : String(e)}, defaulting to ${lme.PROXY_TARGET_FPS}fps`);
          }
          return lme.PROXY_TARGET_FPS;
        }
        async startFfmpegRecording(e, t) {
          const r = xn.join(t, "recording");
          await ZW.mkdir(r, {
            recursive: !0
          });
          const n = xn.join(r, "recording_render_proxy_1080p.mp4");
          let o;
          try {
            o = (await pue(this.display)).display.refreshRate;
          } catch (e) {
            console.warn(`[record-screen] Failed to detect refresh rate: ${e instanceof Error ? e.message : String(e)}, using default ${lme.DEFAULT_REFRESH_RATE}Hz`), o = lme.DEFAULT_REFRESH_RATE;
          }
          const s = ["-video_size", e, "-framerate", String(o), "-draw_mouse", "0", "-f", "x11grab", "-i", this.display, "-vf", `scale=${lme.PROXY_TARGET_WIDTH}:-2:flags=lanczos,fps=${lme.PROXY_TARGET_FPS}`, "-c:v", "libx264", "-preset", lme.PROXY_PRESET, "-crf", String(lme.PROXY_CRF), "-pix_fmt", "yuv420p", "-profile:v", "high", "-x264-params", "keyint=1:min-keyint=1:scenecut=0:bframes=0", "-movflags", "+faststart", "-tune", "fastdecode", "-y", n],
            i = (0, oue.D9)(p.spawn, "ffmpeg", s, {
              stdio: ["ignore", "pipe", "pipe"],
              detached: !0
            }),
            a = new Promise((e, t) => {
              let r = "",
                n = !1;
              i.stderr?.on("data", t => {
                r += t.toString(), !n && r.includes("frame=") && (n = !0, e(Date.now()));
              });
              const o = setTimeout(() => {
                n || t(new Error("ffmpeg did not start encoding within 5 seconds"));
              }, 5e3);
              i.once("exit", (e, r) => {
                clearTimeout(o), n || t(new Error(`ffmpeg exited before starting: code=${e} signal=${r}`));
              }), i.once("error", e => {
                clearTimeout(o), n || t(new Error(`ffmpeg failed to start: ${e.message}`));
              });
            });
          return await new Promise((e, t) => {
            const r = setTimeout(e, 300);
            i.once("error", e => {
              clearTimeout(r), t(new Error(`Failed to start ffmpeg: ${e.message}`));
            }), i.once("exit", (e, n) => {
              clearTimeout(r), t(null !== e && 0 !== e ? new Error(`ffmpeg exited with code ${e}`) : null !== n ? new Error(`ffmpeg killed by signal ${n}`) : new Error("ffmpeg exited unexpectedly during startup"));
            });
          }), {
            process: i,
            videoStartedPromise: a
          };
        }
        async runFfmpegCommand(e, t) {
          return await new Promise((r, n) => {
            const o = (0, oue.D9)(p.spawn, "ffmpeg", t, {
              stdio: ["ignore", "ignore", "pipe"]
            });
            let s = "";
            o.stderr?.on("data", e => {
              s.length < 2e4 && (s += e.toString());
            }), o.once("error", t => {
              n(new Error(`ffmpeg ${e} failed to start: ${t instanceof Error ? t.message : String(t)}`));
            }), o.once("close", t => {
              0 === t ? r() : n(new Error(`ffmpeg ${e} exited with code ${t}: ${s.trim()}`));
            });
          });
        }
        async saveRecordingDataPackage(e) {
          const {
              sessionDir: t,
              durationMs: r,
              recordingStartEpochMs: n,
              ffmpegStartedEpochMs: o,
              inputEvents: s,
              resolution: i,
              renderProxies: a
            } = e,
            l = xn.join(t, "recording"),
            c = xn.join(l, "recording-data.json"),
            u = o - n,
            d = s.map(e => ({
              executionTimestampMs: e.executionTimestampMs,
              commandDurationMs: e.commandDurationMs,
              positionBefore: e.positionBefore,
              positionAfter: e.positionAfter,
              cursorTypeAfter: e.cursorTypeAfter,
              action: {
                action: this.serializeAction(e.action)
              }
            })),
            p = {
              version: 3,
              durationMs: r,
              recordingStartEpochMs: n,
              ffmpegStartedEpochMs: o,
              eventToVideoOffsetMs: u,
              displayWidth: i.display.width,
              displayHeight: i.display.height,
              apiWidth: i.api.width,
              apiHeight: i.api.height,
              inputEvents: d,
              renderProxies: a ?? null
            };
          await ZW.writeFile(c, JSON.stringify(p, null, 2));
        }
        serializeAction(e) {
          const {
              action: t
            } = e,
            r = {
              case: t.case
            };
          switch (t.case) {
            case "click":
              r.value = {
                coordinate: t.value.coordinate ? {
                  x: t.value.coordinate.x,
                  y: t.value.coordinate.y
                } : null,
                button: t.value.button,
                count: t.value.count,
                modifierKeys: t.value.modifierKeys
              };
              break;
            case "mouseMove":
              r.value = {
                coordinate: t.value.coordinate ? {
                  x: t.value.coordinate.x,
                  y: t.value.coordinate.y
                } : null
              };
              break;
            case "type":
              r.value = {
                text: t.value.text
              };
              break;
            case "key":
              r.value = {
                key: t.value.key,
                holdDurationMs: t.value.holdDurationMs
              };
              break;
            case "scroll":
              r.value = {
                coordinate: t.value.coordinate ? {
                  x: t.value.coordinate.x,
                  y: t.value.coordinate.y
                } : null,
                direction: t.value.direction,
                amount: t.value.amount,
                modifierKeys: t.value.modifierKeys
              };
              break;
            case "drag":
              r.value = {
                path: t.value.path.map(e => ({
                  x: e.x,
                  y: e.y
                })),
                button: t.value.button
              };
              break;
            case "wait":
              r.value = {
                durationMs: t.value.durationMs
              };
              break;
            case "screenshot":
            case "cursorPosition":
            case "mouseDown":
            case "mouseUp":
              r.value = t.value;
              break;
            default:
              r.value = {};
          }
          return r;
        }
        async stopFfmpegRecording(e) {
          const {
            childProcess: t
          } = e;
          if (nme(t) || !t.pid) return;
          const r = t.pid;
          return new Promise((e, n) => {
            const o = setTimeout(() => {
              try {
                try {
                  process.kill(-r, "SIGKILL");
                } catch {
                  process.kill(r, "SIGKILL");
                }
              } catch {}
              n(new Error("Timeout waiting for ffmpeg to stop"));
            }, 2e4);
            t.once("exit", () => {
              clearTimeout(o), e();
            }), t.once("error", e => {
              clearTimeout(o), n(new Error(`Error stopping ffmpeg: ${e.message}`));
            });
            try {
              try {
                process.kill(-r, "SIGTERM");
              } catch {
                process.kill(r, "SIGTERM");
              }
            } catch (t) {
              if (clearTimeout(o), ome(t, "ESRCH")) return void e();
              n(new Error(`Failed to send SIGTERM: ${t instanceof Error ? t.message : String(t)}`));
            }
          });
        }
        async performSave(e, t, r) {
          const n = Date.now();
          try {
            const o = await r.inputEventLogger.stop(),
              s = r.inputEventLogger.getRecordingStartTime();
            let i;
            this.invokeStoppedCallbackIfCurrent(r);
            try {
              !nme(r.childProcess) && r.childProcess.pid && (await this.stopFfmpegRecording(r));
            } catch (e) {
              i = e, console.warn(`[record-screen] Failed to stop ffmpeg: ${sme(e)}`);
            }
            const a = r.ffmpegStartedEpochMs ?? s,
              l = r.sessionDir,
              c = xn.join(l, "recording"),
              u = xn.join(c, "recording_render_proxy_1080p.mp4");
            let d, p, h;
            try {
              await ZW.access(u, ZW.constants.R_OK);
            } catch (e) {
              await this.cleanupRecording(r), this.clearActiveRecordingIfCurrent(r);
              const t = ome(e, "ENOENT") ? `Recording proxy not found at ${u}` : `Recording proxy at ${u} could not be validated: ${sme(e)}`;
              return new D.Tj({
                result: {
                  case: "failure",
                  value: new D.yH({
                    error: ime(t, r, i, n)
                  })
                }
              });
            }
            try {
              if ([d, p, h] = await Promise.all([this.getVideoDurationMs(u), this.getVideoDimensions(u), this.getVideoFramerate(u)]), d <= 0) throw new Error(`Recording proxy has zero duration at ${u}`);
            } catch (e) {
              await this.cleanupRecording(r);
              const t = sme(e),
                o = t.includes(u) ? t : `Recording proxy at ${u} could not be validated: ${t}`;
              return new D.Tj({
                result: {
                  case: "failure",
                  value: new D.yH({
                    error: ime(o, r, i, n)
                  })
                }
              });
            }
            const m = {
              profileVersion: lme.PROXY_PROFILE_VERSION,
              generatedAtEpochMs: Date.now(),
              source: {
                width: p.width,
                height: p.height,
                durationMs: d,
                fps: h
              },
              artifacts: [{
                name: "render_proxy_1080p",
                path: "recording_render_proxy_1080p.mp4",
                width: p.width,
                height: p.height,
                fps: lme.PROXY_TARGET_FPS,
                codec: "h264",
                profile: lme.PROXY_PROFILE_VERSION,
                keyint: 1,
                status: "success",
                elapsedMs: 0
              }]
            };
            await this.saveRecordingDataPackage({
              sessionDir: l,
              durationMs: d,
              recordingStartEpochMs: s,
              ffmpegStartedEpochMs: a,
              inputEvents: o,
              resolution: r.resolution,
              renderProxies: m
            });
            const {
              finalVideoPath: f,
              requestedFilePathRejectedReason: g
            } = await this.resolveArtifactVideoPath({
              saveAsFilename: t.saveAsFilename,
              stagingSessionDir: l
            });
            try {
              if (this.disablePolishedRendering) await ZW.copyFile(u, f);else {
                const t = await this.renderPolished(e, l);
                await this.movePolishedVideo(t, f);
              }
            } catch (e) {
              throw await ZW.rm(f, {
                force: !0
              }).catch(() => {}), e;
            }
            try {
              await ZW.rm(l, {
                force: !0,
                recursive: !0
              });
            } catch (e) {
              console.warn(`[record-screen] Failed to remove staging session ${l}: ${sme(e)}`);
            }
            return this.clearActiveRecordingIfCurrent(r), new D.Tj({
              result: {
                case: "saveSuccess",
                value: new D.ol({
                  path: f,
                  recordingDurationMs: M.protoInt64.parse(d.toString()),
                  requestedFilePathRejectedReason: g
                })
              }
            });
          } catch (e) {
            return await this.cleanupRecording(r), this.invokeStoppedCallbackIfCurrent(r), new D.Tj({
              result: {
                case: "failure",
                value: new D.yH({
                  error: sme(e)
                })
              }
            });
          }
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = tme(r, (0, ph.VI)(e.withName("LocalRecordScreenExecutor.execute")), !1);
            try {
              await this.ensureRecordingDirectoryExists();
            } catch (e) {
              return new D.Tj({
                result: {
                  case: "failure",
                  value: new D.yH({
                    error: `Failed to create recording directory: ${e instanceof Error ? e.message : String(e)}. Ensure the parent directory exists and has write permissions, or run: sudo mkdir -p ${this.stagingDir} ${this.artifactsDir} && sudo chmod 777 ${this.stagingDir} ${this.artifactsDir}`
                  })
                }
              });
            }
            if (t.mode === D.$u.UNSPECIFIED) return new D.Tj({
              result: {
                case: "failure",
                value: new D.yH({
                  error: "Mode must be one of START_RECORDING, SAVE_RECORDING, DISCARD_RECORDING"
                })
              }
            });
            switch (t.mode) {
              case D.$u.START_RECORDING:
                {
                  this.recordingStoppedCallbackInvoked = !1;
                  let e = !1;
                  if (this.activeRecording) {
                    const t = this.activeRecording;
                    if (!this.inFlightSaves.some(e => e.state === t)) {
                      e = !0;
                      try {
                        await this.cleanupRecording(t), await ZW.rm(t.sessionDir, {
                          force: !0,
                          recursive: !0
                        }).catch(() => {});
                      } catch {}
                    }
                    this.activeRecording = null;
                  }
                  let r = null,
                    n = null,
                    o = null;
                  try {
                    o = this.buildSessionDir(t.toolCallId || "recording"), await ZW.mkdir(o, {
                      recursive: !0
                    });
                    const {
                        resolutionString: s,
                        resolution: i
                      } = await pue(this.display),
                      {
                        process: a,
                        videoStartedPromise: l
                      } = await this.startFfmpegRecording(s, o);
                    r = a;
                    const c = function (e) {
                      const t = e.lastIndexOf(":");
                      if (-1 === t) throw new Error(`Invalid X11 display string: ${e} (missing ':')`);
                      const r = e.slice(t + 1).split(".")[0],
                        n = parseInt(r, 10);
                      if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid X11 display number in: ${e} (parsed: ${r})`);
                      return n;
                    }(this.display);
                    n = new yue({
                      displayNum: c,
                      resolution: i
                    }), await n.start();
                    const u = n.getRecordingStartTime();
                    let d;
                    try {
                      d = await l;
                    } catch (e) {
                      throw new Error(`ffmpeg failed to start encoding: ${e instanceof Error ? e.message : String(e)}`);
                    }
                    const p = {
                      childProcess: r,
                      sessionDir: o,
                      startTime: u,
                      inputEventLogger: n,
                      resolution: i,
                      ffmpegStartedEpochMs: d,
                      ffmpegDiedEarly: !1,
                      ffmpegDiedTime: null,
                      ffmpegExitCode: null,
                      ffmpegExitSignal: null
                    };
                    this.activeRecording = p, this.onRecordingStartedCallback && this.onRecordingStartedCallback(n), r.once("exit", (e, t) => {
                      p.ffmpegDiedEarly = !0, p.ffmpegDiedTime = Date.now(), p.ffmpegExitCode = e, p.ffmpegExitSignal = t;
                    });
                    const h = !!t.saveAsFilename;
                    return new D.Tj({
                      result: {
                        case: "startSuccess",
                        value: new D.T4({
                          wasPriorRecordingCancelled: e,
                          wasSaveAsFilenameIgnored: h
                        })
                      }
                    });
                  } catch (e) {
                    if (n) try {
                      await n.stop();
                    } catch {}
                    if (r && !r.killed && r.pid) try {
                      process.kill(r.pid, "SIGKILL");
                    } catch {}
                    return o && (await ZW.rm(o, {
                      force: !0,
                      recursive: !0
                    }).catch(() => {})), this.activeRecording = null, new D.Tj({
                      result: {
                        case: "failure",
                        value: new D.yH({
                          error: e instanceof Error ? e.message : String(e)
                        })
                      }
                    });
                  }
                }
              case D.$u.SAVE_RECORDING:
                {
                  if (!this.activeRecording) return 1 === this.inFlightSaves.length ? await this.inFlightSaves[0].promise : new D.Tj({
                    result: {
                      case: "failure",
                      value: new D.yH({
                        error: "No active recording to save"
                      })
                    }
                  });
                  const e = this.activeRecording,
                    r = this.findInFlightSave(e);
                  if (r) return await r.promise;
                  const o = Promise.resolve().then(() => this.performSave(n.ctx, t, e)),
                    s = {
                      state: e,
                      promise: o
                    };
                  this.inFlightSaves.push(s);
                  try {
                    return await o;
                  } finally {
                    this.inFlightSaves = this.inFlightSaves.filter(e => e !== s);
                  }
                }
              case D.$u.DISCARD_RECORDING:
                {
                  if (!this.activeRecording) return new D.Tj({
                    result: {
                      case: "failure",
                      value: new D.yH({
                        error: "No active recording to discard"
                      })
                    }
                  });
                  const e = this.activeRecording;
                  if (this.findInFlightSave(e)) return new D.Tj({
                    result: {
                      case: "failure",
                      value: new D.yH({
                        error: "Save in progress for this recording; wait for it or start a new recording"
                      })
                    }
                  });
                  try {
                    return await e.inputEventLogger.stop(), this.invokeStoppedCallbackOnce(), !nme(e.childProcess) && e.childProcess.pid && (await this.stopFfmpegRecording(e)), await ZW.rm(e.sessionDir, {
                      force: !0,
                      recursive: !0
                    }), this.activeRecording = null, new D.Tj({
                      result: {
                        case: "discardSuccess",
                        value: new D.N8()
                      }
                    });
                  } catch (t) {
                    await this.cleanupRecording(e), this.invokeStoppedCallbackOnce();
                    const r = e.sessionDir;
                    let n = !1;
                    try {
                      await ZW.rm(r, {
                        force: !0,
                        recursive: !0
                      }), n = !0;
                    } catch {}
                    this.activeRecording = null;
                    const o = t instanceof Error ? t.message : String(t),
                      s = n ? "" : `. Session may remain at: ${r}`;
                    return new D.Tj({
                      result: {
                        case: "failure",
                        value: new D.yH({
                          error: `Failed to discard recording: ${o}${s}`
                        })
                      }
                    });
                  }
                }
              default:
                {
                  const e = t.mode;
                  return new D.Tj({
                    result: {
                      case: "failure",
                      value: new D.yH({
                        error: `Unhandled recording mode: ${e}`
                      })
                    }
                  });
                }
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            rme(r);
          }
        }
      }
      lme.IN_FLIGHT_SAVE_DISPOSE_TIMEOUT_MS = 3e4, lme.PROXY_TARGET_WIDTH = 1920, lme.PROXY_TARGET_FPS = 60, lme.PROXY_CRF = 17, lme.PROXY_PRESET = "veryfast", lme.PROXY_PROFILE_VERSION = "render-proxy-h264-all-i-v1", lme.DEFAULT_REFRESH_RATE = 60;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("local-exec:request-context");
      "function" == typeof SuppressedError && SuppressedError;
      r(82589);
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("local-exec:shell-stream");
      r(83508);
      require("node:constants");
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("LocalWriteExecutor");
      Error;
      (0, dt.h)("local-exec:provider");
      GW.ha6;
      "function" == typeof SuppressedError && SuppressedError;
      function cme(e) {
        return e.replace(/\\/g, "/");
      }
      function ume(e, t) {
        for (const r of t) {
          const t = cme(r);
          if (e === t || e.startsWith(`${t}/`)) return !0;
        }
        return !1;
      }
      var dme;
      function pme(e) {
        const t = [(r = e.userHomeDirectory, {
          dirPath: (0, xn.join)(r, Hce.configDir, Hce.subdir),
          scope: "builtin",
          source: "builtin"
        }).dirPath];
        var r;
        const n = function (e, t) {
            return Gce(t).map(t => ({
              dirPath: (0, xn.join)(e, t.configDir, t.subdir),
              scope: "user",
              source: "user"
            }));
          }(e.userHomeDirectory, !0).map(e => e.dirPath),
          o = [];
        for (const t of e.workspacePaths) {
          o.push((0, xn.join)(t, ".cursor", "rules"));
          for (const e of Yce(t, !0)) o.push(e.dirPath);
        }
        return {
          builtinDirs: t,
          userDirs: n,
          workspaceDirs: o
        };
      }
      function hme(e, t, r) {
        if (function (e) {
          return Boolean(e.plugin?.trim() || e.pluginId?.trim() || e.marketplaceId?.trim());
        }(e)) return dme.Plugin;
        const n = cme(e.fullPath);
        return ume(n, r.builtinDirs) ? dme.Builtin : Xce(e.fullPath, t).inAgentStore ? dme.UserStore : ume(n, r.userDirs) ? dme.UserHome : (ume(n, r.workspaceDirs), dme.Workspace);
      }
      !function (e) {
        e[e.Builtin = 0] = "Builtin", e[e.UserStore = 1] = "UserStore", e[e.UserHome = 2] = "UserHome", e[e.Workspace = 3] = "Workspace", e[e.Plugin = 4] = "Plugin";
      }(dme || (dme = {}));
      var mme = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        fme = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const gme = (0, U8.debuglog)("merged-agent-skills"),
        yme = (0, dt.h)("merged-agent-skills");