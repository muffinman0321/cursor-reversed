class tu {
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
          if (!Yl(e.childProcess) && e.childProcess.pid) try {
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
            await (0, Se.wj)(Promise.all(e), tu.IN_FLIGHT_SAVE_DISPOSE_TIMEOUT_MS, "Timed out waiting for in-flight recording save");
          } catch {}
          if (this.activeRecording) {
            await this.cleanupRecording(this.activeRecording), this.invokeStoppedCallbackOnce();
            try {
              await n.rm(this.activeRecording.sessionDir, {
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
          await n.mkdir(this.stagingDir, {
            recursive: !0
          }), await n.mkdir(this.artifactsDir, {
            recursive: !0
          });
        }
        buildSessionDir(e) {
          const t = this.sanitizeToolCallId(e),
            r = `session-${new Date().toISOString().replace(/[:.]/g, "-")}-${t}`;
          return s.join(this.stagingDir, r);
        }
        validateAndNormalizeSaveAsFilename(e) {
          let t = e.trim();
          return t.startsWith(this.artifactsDir) && (t = t.slice(this.artifactsDir.length), t.startsWith("/") && (t = t.slice(1))), t = t.trim(), 0 === t.length ? {
            success: !1,
            reason: Hl.y.UNSPECIFIED
          } : t.includes("/") || t.includes("\\") ? {
            success: !1,
            reason: Hl.y.SLASHES_NOT_ALLOWED
          } : (t = t.replace(/[^a-zA-Z0-9 ._-]/g, "_"), t = t.trim(), 0 === t.length ? {
            success: !1,
            reason: Hl.y.UNSPECIFIED
          } : (t.length > 128 && (t = t.slice(0, 128).trim()), t.toLowerCase().endsWith(".mp4") || (t = `${t}.mp4`), {
            success: !0,
            filename: t
          }));
        }
        async movePolishedVideo(e, t) {
          try {
            return void (await n.rename(e, t));
          } catch (e) {
            if (!Ql(e, "EXDEV")) throw e;
          }
          try {
            await n.copyFile(e, t);
          } catch (e) {
            throw await n.rm(t, {
              force: !0
            }).catch(() => {}), e;
          }
          try {
            await n.unlink(e);
          } catch (e) {
            throw await n.rm(t, {
              force: !0
            }).catch(() => {}), e;
          }
        }
        async getUniqueArtifactVideoPath(e) {
          const t = s.parse(e),
            r = t.name || "recording",
            o = t.ext || ".mp4";
          let i = `${r}${o}`,
            a = 2;
          for (;;) {
            const e = s.join(this.artifactsDir, i);
            try {
              const t = await n.open(e, "wx");
              return await t.close(), e;
            } catch (e) {
              if (!Ql(e, "EEXIST")) throw e;
              i = `${r}-${a}${o}`, a++;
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
            e.success ? o = e.filename : (n = e.reason, o = `${s.basename(r)}.mp4`);
          } else o = `${s.basename(r)}.mp4`;
          return {
            finalVideoPath: await this.getUniqueArtifactVideoPath(o),
            requestedFilePathRejectedReason: n
          };
        }
        async getVideoDurationMs(e) {
          const {
              stdout: t
            } = await (0, On.D9)(eu, "ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", e], {
              encoding: "utf8"
            }),
            r = parseFloat(t.trim());
          if (!Number.isFinite(r) || r < 0) throw new Error(`Invalid video duration from ffprobe: ${t.trim()}`);
          return Math.floor(1e3 * r);
        }
        async getVideoDimensions(e) {
          const {
              stdout: t
            } = await (0, On.D9)(eu, "ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", e], {
              encoding: "utf8"
            }),
            [r, n] = t.trim().split("x"),
            s = Number.parseInt(r, 10),
            o = Number.parseInt(n, 10);
          if (!Number.isFinite(s) || !Number.isFinite(o)) throw new Error(`Invalid video dimensions from ffprobe: ${t.trim()}`);
          if (s <= 0 || o <= 0) throw new Error(`Invalid non-positive video dimensions from ffprobe: ${t.trim()}`);
          return {
            width: s,
            height: o
          };
        }
        async renderPolished(e, t) {
          const r = s.join(t, "recording"),
            o = s.join(r, "recording_full.mp4");
          try {
            await this.polishedRenderer.renderRecordingSession({
              stagingSessionDir: t,
              outputVideoPath: o,
              fps: tu.PROXY_TARGET_FPS,
              includeBrandTag: !0
            }), await n.access(o, n.constants.R_OK);
          } catch (t) {
            const r = (0, I.fU)(e);
            throw r?.setAttribute("error.type", function (e) {
              return e instanceof Error ? e.message.startsWith("Failed to load polished-renderer native binding") ? "binding_load_failed" : "code" in e && "string" == typeof e.code ? e.code : e.name : typeof e;
            }(t)), r?.setStatus({
              code: 2
            }), t;
          }
          return o;
        }
        async getVideoFramerate(e) {
          try {
            const {
                stdout: t
              } = await (0, On.D9)(eu, "ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "default=noprint_wrappers=1:nokey=1", e], {
                encoding: "utf8"
              }),
              r = t.trim();
            if (r.includes("/")) {
              const [e, t] = r.split("/"),
                n = Number.parseFloat(e),
                s = Number.parseFloat(t);
              if (Number.isFinite(n) && Number.isFinite(s) && 0 !== s) {
                const e = n / s;
                if (e > 0 && e < 500) return Math.round(e);
              }
            } else {
              const e = Number.parseFloat(r);
              if (Number.isFinite(e) && e > 0 && e < 500) return Math.round(e);
            }
            console.warn(`[record-screen] Unexpected ffprobe r_frame_rate output "${r}", defaulting to ${tu.PROXY_TARGET_FPS}fps`);
          } catch (e) {
            console.warn(`[record-screen] Failed to read video framerate: ${e instanceof Error ? e.message : String(e)}, defaulting to ${tu.PROXY_TARGET_FPS}fps`);
          }
          return tu.PROXY_TARGET_FPS;
        }
        async startFfmpegRecording(e, t) {
          const r = s.join(t, "recording");
          await n.mkdir(r, {
            recursive: !0
          });
          const o = s.join(r, "recording_render_proxy_1080p.mp4");
          let i;
          try {
            i = (await $n(this.display)).display.refreshRate;
          } catch (e) {
            console.warn(`[record-screen] Failed to detect refresh rate: ${e instanceof Error ? e.message : String(e)}, using default ${tu.DEFAULT_REFRESH_RATE}Hz`), i = tu.DEFAULT_REFRESH_RATE;
          }
          const a = ["-video_size", e, "-framerate", String(i), "-draw_mouse", "0", "-f", "x11grab", "-i", this.display, "-vf", `scale=${tu.PROXY_TARGET_WIDTH}:-2:flags=lanczos,fps=${tu.PROXY_TARGET_FPS}`, "-c:v", "libx264", "-preset", tu.PROXY_PRESET, "-crf", String(tu.PROXY_CRF), "-pix_fmt", "yuv420p", "-profile:v", "high", "-x264-params", "keyint=1:min-keyint=1:scenecut=0:bframes=0", "-movflags", "+faststart", "-tune", "fastdecode", "-y", o],
            c = (0, On.D9)(Mn.spawn, "ffmpeg", a, {
              stdio: ["ignore", "pipe", "pipe"],
              detached: !0
            }),
            l = new Promise((e, t) => {
              let r = "",
                n = !1;
              c.stderr?.on("data", t => {
                r += t.toString(), !n && r.includes("frame=") && (n = !0, e(Date.now()));
              });
              const s = setTimeout(() => {
                n || t(new Error("ffmpeg did not start encoding within 5 seconds"));
              }, 5e3);
              c.once("exit", (e, r) => {
                clearTimeout(s), n || t(new Error(`ffmpeg exited before starting: code=${e} signal=${r}`));
              }), c.once("error", e => {
                clearTimeout(s), n || t(new Error(`ffmpeg failed to start: ${e.message}`));
              });
            });
          return await new Promise((e, t) => {
            const r = setTimeout(e, 300);
            c.once("error", e => {
              clearTimeout(r), t(new Error(`Failed to start ffmpeg: ${e.message}`));
            }), c.once("exit", (e, n) => {
              clearTimeout(r), t(null !== e && 0 !== e ? new Error(`ffmpeg exited with code ${e}`) : null !== n ? new Error(`ffmpeg killed by signal ${n}`) : new Error("ffmpeg exited unexpectedly during startup"));
            });
          }), {
            process: c,
            videoStartedPromise: l
          };
        }
        async runFfmpegCommand(e, t) {
          return await new Promise((r, n) => {
            const s = (0, On.D9)(Mn.spawn, "ffmpeg", t, {
              stdio: ["ignore", "ignore", "pipe"]
            });
            let o = "";
            s.stderr?.on("data", e => {
              o.length < 2e4 && (o += e.toString());
            }), s.once("error", t => {
              n(new Error(`ffmpeg ${e} failed to start: ${t instanceof Error ? t.message : String(t)}`));
            }), s.once("close", t => {
              0 === t ? r() : n(new Error(`ffmpeg ${e} exited with code ${t}: ${o.trim()}`));
            });
          });
        }
        async saveRecordingDataPackage(e) {
          const {
              sessionDir: t,
              durationMs: r,
              recordingStartEpochMs: o,
              ffmpegStartedEpochMs: i,
              inputEvents: a,
              resolution: c,
              renderProxies: l
            } = e,
            u = s.join(t, "recording"),
            d = s.join(u, "recording-data.json"),
            p = i - o,
            m = a.map(e => ({
              executionTimestampMs: e.executionTimestampMs,
              commandDurationMs: e.commandDurationMs,
              positionBefore: e.positionBefore,
              positionAfter: e.positionAfter,
              cursorTypeAfter: e.cursorTypeAfter,
              action: {
                action: this.serializeAction(e.action)
              }
            })),
            h = {
              version: 3,
              durationMs: r,
              recordingStartEpochMs: o,
              ffmpegStartedEpochMs: i,
              eventToVideoOffsetMs: p,
              displayWidth: c.display.width,
              displayHeight: c.display.height,
              apiWidth: c.api.width,
              apiHeight: c.api.height,
              inputEvents: m,
              renderProxies: l ?? null
            };
          await n.writeFile(d, JSON.stringify(h, null, 2));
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
          if (Yl(t) || !t.pid) return;
          const r = t.pid;
          return new Promise((e, n) => {
            const s = setTimeout(() => {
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
              clearTimeout(s), e();
            }), t.once("error", e => {
              clearTimeout(s), n(new Error(`Error stopping ffmpeg: ${e.message}`));
            });
            try {
              try {
                process.kill(-r, "SIGTERM");
              } catch {
                process.kill(r, "SIGTERM");
              }
            } catch (t) {
              if (clearTimeout(s), Ql(t, "ESRCH")) return void e();
              n(new Error(`Failed to send SIGTERM: ${t instanceof Error ? t.message : String(t)}`));
            }
          });
        }
        async performSave(e, t, r) {
          const o = Date.now();
          try {
            const i = await r.inputEventLogger.stop(),
              a = r.inputEventLogger.getRecordingStartTime();
            let c;
            this.invokeStoppedCallbackIfCurrent(r);
            try {
              !Yl(r.childProcess) && r.childProcess.pid && (await this.stopFfmpegRecording(r));
            } catch (e) {
              c = e, console.warn(`[record-screen] Failed to stop ffmpeg: ${Xl(e)}`);
            }
            const l = r.ffmpegStartedEpochMs ?? a,
              u = r.sessionDir,
              d = s.join(u, "recording"),
              p = s.join(d, "recording_render_proxy_1080p.mp4");
            let m, h, f;
            try {
              await n.access(p, n.constants.R_OK);
            } catch (e) {
              await this.cleanupRecording(r), this.clearActiveRecordingIfCurrent(r);
              const t = Ql(e, "ENOENT") ? `Recording proxy not found at ${p}` : `Recording proxy at ${p} could not be validated: ${Xl(e)}`;
              return new Hl.Tj({
                result: {
                  case: "failure",
                  value: new Hl.yH({
                    error: Zl(t, r, c, o)
                  })
                }
              });
            }
            try {
              if ([m, h, f] = await Promise.all([this.getVideoDurationMs(p), this.getVideoDimensions(p), this.getVideoFramerate(p)]), m <= 0) throw new Error(`Recording proxy has zero duration at ${p}`);
            } catch (e) {
              await this.cleanupRecording(r);
              const t = Xl(e),
                n = t.includes(p) ? t : `Recording proxy at ${p} could not be validated: ${t}`;
              return new Hl.Tj({
                result: {
                  case: "failure",
                  value: new Hl.yH({
                    error: Zl(n, r, c, o)
                  })
                }
              });
            }
            const g = {
              profileVersion: tu.PROXY_PROFILE_VERSION,
              generatedAtEpochMs: Date.now(),
              source: {
                width: h.width,
                height: h.height,
                durationMs: m,
                fps: f
              },
              artifacts: [{
                name: "render_proxy_1080p",
                path: "recording_render_proxy_1080p.mp4",
                width: h.width,
                height: h.height,
                fps: tu.PROXY_TARGET_FPS,
                codec: "h264",
                profile: tu.PROXY_PROFILE_VERSION,
                keyint: 1,
                status: "success",
                elapsedMs: 0
              }]
            };
            await this.saveRecordingDataPackage({
              sessionDir: u,
              durationMs: m,
              recordingStartEpochMs: a,
              ffmpegStartedEpochMs: l,
              inputEvents: i,
              resolution: r.resolution,
              renderProxies: g
            });
            const {
              finalVideoPath: y,
              requestedFilePathRejectedReason: w
            } = await this.resolveArtifactVideoPath({
              saveAsFilename: t.saveAsFilename,
              stagingSessionDir: u
            });
            try {
              if (this.disablePolishedRendering) await n.copyFile(p, y);else {
                const t = await this.renderPolished(e, u);
                await this.movePolishedVideo(t, y);
              }
            } catch (e) {
              throw await n.rm(y, {
                force: !0
              }).catch(() => {}), e;
            }
            try {
              await n.rm(u, {
                force: !0,
                recursive: !0
              });
            } catch (e) {
              console.warn(`[record-screen] Failed to remove staging session ${u}: ${Xl(e)}`);
            }
            return this.clearActiveRecordingIfCurrent(r), new Hl.Tj({
              result: {
                case: "saveSuccess",
                value: new Hl.ol({
                  path: y,
                  recordingDurationMs: jn.protoInt64.parse(m.toString()),
                  requestedFilePathRejectedReason: w
                })
              }
            });
          } catch (e) {
            return await this.cleanupRecording(r), this.invokeStoppedCallbackIfCurrent(r), new Hl.Tj({
              result: {
                case: "failure",
                value: new Hl.yH({
                  error: Xl(e)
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
            const s = Kl(r, (0, I.VI)(e.withName("LocalRecordScreenExecutor.execute")), !1);
            try {
              await this.ensureRecordingDirectoryExists();
            } catch (e) {
              return new Hl.Tj({
                result: {
                  case: "failure",
                  value: new Hl.yH({
                    error: `Failed to create recording directory: ${e instanceof Error ? e.message : String(e)}. Ensure the parent directory exists and has write permissions, or run: sudo mkdir -p ${this.stagingDir} ${this.artifactsDir} && sudo chmod 777 ${this.stagingDir} ${this.artifactsDir}`
                  })
                }
              });
            }
            if (t.mode === Hl.$u.UNSPECIFIED) return new Hl.Tj({
              result: {
                case: "failure",
                value: new Hl.yH({
                  error: "Mode must be one of START_RECORDING, SAVE_RECORDING, DISCARD_RECORDING"
                })
              }
            });
            switch (t.mode) {
              case Hl.$u.START_RECORDING:
                {
                  this.recordingStoppedCallbackInvoked = !1;
                  let e = !1;
                  if (this.activeRecording) {
                    const t = this.activeRecording;
                    if (!this.inFlightSaves.some(e => e.state === t)) {
                      e = !0;
                      try {
                        await this.cleanupRecording(t), await n.rm(t.sessionDir, {
                          force: !0,
                          recursive: !0
                        }).catch(() => {});
                      } catch {}
                    }
                    this.activeRecording = null;
                  }
                  let r = null,
                    s = null,
                    o = null;
                  try {
                    o = this.buildSessionDir(t.toolCallId || "recording"), await n.mkdir(o, {
                      recursive: !0
                    });
                    const {
                        resolutionString: i,
                        resolution: a
                      } = await $n(this.display),
                      {
                        process: c,
                        videoStartedPromise: l
                      } = await this.startFfmpegRecording(i, o);
                    r = c;
                    const u = function (e) {
                      const t = e.lastIndexOf(":");
                      if (-1 === t) throw new Error(`Invalid X11 display string: ${e} (missing ':')`);
                      const r = e.slice(t + 1).split(".")[0],
                        n = parseInt(r, 10);
                      if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid X11 display number in: ${e} (parsed: ${r})`);
                      return n;
                    }(this.display);
                    s = new Vn({
                      displayNum: u,
                      resolution: a
                    }), await s.start();
                    const d = s.getRecordingStartTime();
                    let p;
                    try {
                      p = await l;
                    } catch (e) {
                      throw new Error(`ffmpeg failed to start encoding: ${e instanceof Error ? e.message : String(e)}`);
                    }
                    const m = {
                      childProcess: r,
                      sessionDir: o,
                      startTime: d,
                      inputEventLogger: s,
                      resolution: a,
                      ffmpegStartedEpochMs: p,
                      ffmpegDiedEarly: !1,
                      ffmpegDiedTime: null,
                      ffmpegExitCode: null,
                      ffmpegExitSignal: null
                    };
                    this.activeRecording = m, this.onRecordingStartedCallback && this.onRecordingStartedCallback(s), r.once("exit", (e, t) => {
                      m.ffmpegDiedEarly = !0, m.ffmpegDiedTime = Date.now(), m.ffmpegExitCode = e, m.ffmpegExitSignal = t;
                    });
                    const h = !!t.saveAsFilename;
                    return new Hl.Tj({
                      result: {
                        case: "startSuccess",
                        value: new Hl.T4({
                          wasPriorRecordingCancelled: e,
                          wasSaveAsFilenameIgnored: h
                        })
                      }
                    });
                  } catch (e) {
                    if (s) try {
                      await s.stop();
                    } catch {}
                    if (r && !r.killed && r.pid) try {
                      process.kill(r.pid, "SIGKILL");
                    } catch {}
                    return o && (await n.rm(o, {
                      force: !0,
                      recursive: !0
                    }).catch(() => {})), this.activeRecording = null, new Hl.Tj({
                      result: {
                        case: "failure",
                        value: new Hl.yH({
                          error: e instanceof Error ? e.message : String(e)
                        })
                      }
                    });
                  }
                }
              case Hl.$u.SAVE_RECORDING:
                {
                  if (!this.activeRecording) return 1 === this.inFlightSaves.length ? await this.inFlightSaves[0].promise : new Hl.Tj({
                    result: {
                      case: "failure",
                      value: new Hl.yH({
                        error: "No active recording to save"
                      })
                    }
                  });
                  const e = this.activeRecording,
                    r = this.findInFlightSave(e);
                  if (r) return await r.promise;
                  const n = Promise.resolve().then(() => this.performSave(s.ctx, t, e)),
                    o = {
                      state: e,
                      promise: n
                    };
                  this.inFlightSaves.push(o);
                  try {
                    return await n;
                  } finally {
                    this.inFlightSaves = this.inFlightSaves.filter(e => e !== o);
                  }
                }
              case Hl.$u.DISCARD_RECORDING:
                {
                  if (!this.activeRecording) return new Hl.Tj({
                    result: {
                      case: "failure",
                      value: new Hl.yH({
                        error: "No active recording to discard"
                      })
                    }
                  });
                  const e = this.activeRecording;
                  if (this.findInFlightSave(e)) return new Hl.Tj({
                    result: {
                      case: "failure",
                      value: new Hl.yH({
                        error: "Save in progress for this recording; wait for it or start a new recording"
                      })
                    }
                  });
                  try {
                    return await e.inputEventLogger.stop(), this.invokeStoppedCallbackOnce(), !Yl(e.childProcess) && e.childProcess.pid && (await this.stopFfmpegRecording(e)), await n.rm(e.sessionDir, {
                      force: !0,
                      recursive: !0
                    }), this.activeRecording = null, new Hl.Tj({
                      result: {
                        case: "discardSuccess",
                        value: new Hl.N8()
                      }
                    });
                  } catch (t) {
                    await this.cleanupRecording(e), this.invokeStoppedCallbackOnce();
                    const r = e.sessionDir;
                    let s = !1;
                    try {
                      await n.rm(r, {
                        force: !0,
                        recursive: !0
                      }), s = !0;
                    } catch {}
                    this.activeRecording = null;
                    const o = t instanceof Error ? t.message : String(t),
                      i = s ? "" : `. Session may remain at: ${r}`;
                    return new Hl.Tj({
                      result: {
                        case: "failure",
                        value: new Hl.yH({
                          error: `Failed to discard recording: ${o}${i}`
                        })
                      }
                    });
                  }
                }
              default:
                {
                  const e = t.mode;
                  return new Hl.Tj({
                    result: {
                      case: "failure",
                      value: new Hl.yH({
                        error: `Unhandled recording mode: ${e}`
                      })
                    }
                  });
                }
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Vl(r);
          }
        }
      }
      tu.IN_FLIGHT_SAVE_DISPOSE_TIMEOUT_MS = 3e4, tu.PROXY_TARGET_WIDTH = 1920, tu.PROXY_TARGET_FPS = 60, tu.PROXY_CRF = 17, tu.PROXY_PRESET = "veryfast", tu.PROXY_PROFILE_VERSION = "render-proxy-h264-all-i-v1", tu.DEFAULT_REFRESH_RATE = 60;
      var ru = r(89396);
      async function nu(e) {
        const t = await (0, n.readdir)(e, {
            withFileTypes: !0
          }).catch(() => []),
          r = [];
        for (const n of t) {
          const t = s.join(e, n.name),
            o = {
              name: n.name,
              path: t,
              isDirectory: n.isDirectory()
            };
          n.isDirectory() && (o.children = await nu(t)), r.push(o);
        }
        return r.sort((e, t) => e.isDirectory && !t.isDirectory ? -1 : !e.isDirectory && t.isDirectory ? 1 : e.name.localeCompare(t.name));
      }
      function su(e, t = "", r = !0) {
        const n = [`${t}${r ? "└── " : "├── "}${e.isDirectory ? `${e.name}/` : e.name}`],
          s = e.children;
        if (s?.length) {
          const e = t + (r ? "    " : "│   ");
          s.forEach((t, r) => {
            const o = r === s.length - 1;
            n.push(...su(t, e, o));
          });
        }
        return n;
      }
      async function ou(e) {
        if (!(await (0, n.access)(e, n.constants.R_OK).then(() => !0, () => !1))) return "(No notes directory yet - will be created when you write your first note)";
        const t = await nu(e);
        return 0 === t.length ? "(Notes directory is empty)" : t.flatMap((e, r) => su(e, "", r === t.length - 1)).join("\n");
      }
      async function iu(e, t) {
        return ou(s.join(e, "agent-notes", t));
      }
      async function au(e) {
        return ou(s.join(e, "agent-notes", "shared"));
      }
      var cu = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        lu = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const uu = (0, E.h)("local-exec:request-context");
      async function du(e, t, r, n) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          cu(s, (0, I.VI)(e.withName("LocalRequestContextExecutor.getGitStatusForRepoPath")), !1);
          try {
            return (await t.exec(e, r, ["--no-optional-locks", "status", "--short", "--branch"], {
              timeout: n,
              caller: "getGitStatusForRepoPath"
            })).stdout;
          } catch {
            return;
          }
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          lu(s);
        }
      }
      async function pu(e, t, r, n) {
        try {
          const s = (await t.exec(e, r, ["rev-parse", "--abbrev-ref", "HEAD"], {
            timeout: n,
            caller: "getGitBranchForRepoPath"
          })).stdout.trim();
          if ("HEAD" === s || 0 === s.length) return;
          return s;
        } catch {
          return;
        }
      }
      async function mu(e, t, r) {
        const [n, s] = await Promise.all([e.getDefaultNetworkAllowlist(), e.getNetworkAccessControls()]),
          o = [...s.allowlist],
          i = `${t}/.cursor/sandbox.json`,
          a = await (0, P.tv)(i, t);
        if (a && "insecure_none" !== a.type && a.networkPolicy?.allow && o.push(...a.networkPolicy.allow), r) {
          const e = `${r}/.cursor/sandbox.json`,
            t = await (0, P.tv)(e, r);
          t && "insecure_none" !== t.type && t.networkPolicy?.allow && o.push(...t.networkPolicy.allow);
        }
        const c = [...new Set(o)];
        return {
          hasDefaults: n.available && n.allowlist.length > 0,
          explicitEntries: c
        };
      }
      async function hu(e, t) {
        const r = [],
          n = `${e}/.cursor/sandbox.json`,
          s = await (0, P.tv)(n, e);
        if (s && "insecure_none" !== s.type && s.networkPolicy?.allow && r.push(...s.networkPolicy.allow), t) {
          const e = `${t}/.cursor/sandbox.json`,
            n = await (0, P.tv)(e, t);
          n && "insecure_none" !== n.type && n.networkPolicy?.allow && r.push(...n.networkPolicy.allow);
        }
        return [...new Set(r)];
      }