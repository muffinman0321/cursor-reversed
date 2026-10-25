const Kje = ["ignore", "skip", "stop", "noop"];
      function Zje(e) {
        const t = e.trim();
        return t.length > 0 ? t.split(/\s+/).length : 0;
      }
      const Xje = (e, t, r, n, o, s, i = Kje, a, l) => {
        r = r ?? "latest";
        const c = l?.formatSuccessMessage ?? Mje,
          u = function (e) {
            switch (e) {
              case "dsv3-1018":
                return "generate_image";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "GenerateImage";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r),
          d = function (e, t = "Do not repeat generated images as Markdown in your response; the client displays tool-generated images automatically.") {
            switch (e) {
              case "cursor-0226":
              case "dsv3-1205":
              case "gpt5-codex":
              case "codex-cloud":
              case "dsv3-1018":
              case "latest":
              case "haiku":
                return `Generate an image file from a text description.\n\nSTRICT INVOCATION RULES (must follow):\n- Only use this tool when the user explicitly asks for an image. Do not generate images "just to be helpful".\n- Do not use this tool for data heavy visualizations such as charts, plots, tables.\n\nGeneral guidelines:\n- Provide a concrete description first: subject(s), layout, style, colors, text (if any), and constraints.\n- If the user requests an aspect ratio, set \`aspect_ratio\` to one of "1:1", "4:3", "3:4", "16:9", or "9:16".\n- If the user provides reference images, include them in \`reference_image_paths\`.\n- ${t}\n\nExamples that should call this tool:\n- user: "Generate an app icon for a note-taking app, minimal flat vector style." (explicitly requests an image asset)\n- user: "Make a UI mockup of a settings screen with a dark mode toggle." (explicitly requests a UI mockup)\n- user: "Generate an asset of a game character with a sword." (explicitly requests a visual asset)\n\nExamples that should not call this tool:\n- user: "Create a plan to refactor this module." (planning request; respond in text or mermaid diagram)\n- user: "Generate a chart of sales and revenue using data.csv." (data visualization; generate via code)\n`;
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r, l?.clientDisplayGuideline);
        return OY("GENERATE_IMAGE", {
          name: u,
          contextType: {
            type: "dynamic"
          },
          descriptionGenerator: e => d,
          parameters: Aje,
          execute: zY(Aje, async (r, l, c, u) => {
            const d = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const p = hje(d, (0, ph.VI)(r.withName("generateImageExecute")), !1),
                h = Date.now();
              let m,
                f = !1,
                g = "internal_error";
              const y = Zje(c.description),
                v = function (e, t) {
                  const r = Zje(e),
                    n = e.toLowerCase();
                  return r <= 3 || r <= 5 && t.some(e => n.includes(e));
                }(c.description, i);
              if (a) return g = "model_restricted", kje(r, g), f = !0, bje.histogram(r, Date.now() - h, {
                outcome: g
              }), new F.k4({
                result: {
                  case: "error",
                  value: new F.Ly({
                    error: "GenerateImage is not available for the current selected model. If important to generate an image (e.g. the user asked for it), then ask the user to switch models."
                  })
                }
              });
              if (v) return Sje.increment(r, 1, {
                word_count: String(y)
              }), fje.warn(r, "[generate-image] short/suspicious prompt rejected", {
                wordCount: y
              }), g = "short_prompt_rejected", kje(r, g), f = !0, bje.histogram(r, Date.now() - h, {
                outcome: g
              }), new F.k4({
                result: {
                  case: "error",
                  value: new F.Ly({
                    error: "Image generation was not performed — the tool call appears to be unintended. Do not retry or call GenerateImage again unless the user explicitly asks for an image."
                  })
                }
              });
              if (s) return g = "readonly_rejected", kje(r, g), f = !0, bje.histogram(r, Date.now() - h, {
                outcome: g
              }), new F.k4({
                result: {
                  case: "error",
                  value: new F.Ly({
                    error: SY
                  })
                }
              });
              const w = new F.u7({
                  description: c.description,
                  filePath: c.filename,
                  referenceImagePaths: c.reference_image_paths ?? [],
                  aspectRatio: c.aspect_ratio
                }),
                b = new F.r9({
                  args: w,
                  result: void 0
                });
              try {
                const s = await l.executeToolCall(p.ctx, Ije(b), u.toolCallId, async r => {
                  const s = n?.env?.projectFolder || n?.env?.artifactsFolder || n?.env?.workspacePaths?.[0];
                  if (!s || 0 === s.trim().length) throw m = "project_folder", xje(r, "project_folder"), fje.error(r, "[generate-image] no project folder available to save the generated image", {
                    generate_image: {
                      projectFolder: n?.env?.projectFolder,
                      artifactsFolder: n?.env?.artifactsFolder,
                      workspacePaths: n?.env?.workspacePaths
                    }
                  }), new BY("generate_image needs a workspace/project folder so it has somewhere to save the PNG. Open a folder or run from a workspace, then try again.");
                  const i = e.get(GW._As),
                    a = e.get(GW.Lnu),
                    l = u.stateHandler?.getPrivacyMode() ?? bd.UNSPECIFIED;
                  let d;
                  try {
                    d = await Jje(r, i, c.reference_image_paths ?? [], u.toolCallId, l);
                  } catch (e) {
                    throw m = "read_reference_images", xje(r, "read_reference_images"), e;
                  }
                  o && (await o.acquire());
                  try {
                    let e,
                      o,
                      i,
                      h = !1;
                    try {
                      const r = await t(p.ctx, w.description, c.filename, d.length > 0 ? d : void 0, c.aspect_ratio);
                      e = r.filePath, o = r.imageData, i = r.mimeType, h = !0 === r.saved, r.usage && u.stateHandler && u.stateHandler.addTurnUsage(r.usage);
                    } catch (e) {
                      throw m = "provider_inference", xje(r, "provider_inference"), e;
                    }
                    try {
                      return h ? await async function (e, {
                        filePath: t,
                        imageData: r,
                        mimeType: n
                      }) {
                        return new F.k4({
                          result: {
                            case: "success",
                            value: new F.gS({
                              filePath: t,
                              imageData: await Yje(e, {
                                imageBytes: Buffer.from(zje(r), "base64"),
                                mimeType: n
                              })
                            })
                          }
                        });
                      }(r, {
                        filePath: e,
                        imageData: o,
                        mimeType: i
                      }) : await Vje(r, a, {
                        projectFolder: s,
                        filePath: e,
                        imageData: o,
                        mimeType: i,
                        artifactsFolder: n?.env?.artifactsFolder,
                        privacyMode: l
                      });
                    } catch (e) {
                      throw m = "write_output", xje(r, "write_output"), e;
                    }
                  } finally {
                    o && o.release();
                  }
                }, e => Ije(new F.r9({
                  ...b,
                  result: e
                })));
                return g = "success", kje(r, g), f = !0, s;
              } catch (e) {
                const t = r.signal.aborted || e instanceof $Y || e instanceof Error && "AbortError" === e.name;
                if (t) {
                  const {
                    reasonInfo: e,
                    finishOutcome: t
                  } = function (e) {
                    const t = Cke(e);
                    return {
                      reasonInfo: t,
                      finishOutcome: Tje(t)
                    };
                  }(r.reason);
                  f || (g = t, kje(r, g), f = !0), yje.increment(r, 1, {
                    phase: "execute",
                    abort_reason_type: t
                  }), fje.warn(r, "[generate-image] aborted", {
                    ...e,
                    abortReason: t
                  });
                } else if (!f) {
                  g = m ? function (e) {
                    switch (e) {
                      case "project_folder":
                        return "missing_project_folder";
                      case "provider_inference":
                        return "provider_error";
                      case "write_output":
                        return "write_error";
                      case "read_reference_images":
                        return "internal_error";
                      default:
                        throw new Error(`Unhandled finish stage: ${e}`);
                    }
                  }(m) : "internal_error", kje(r, g), f = !0;
                }
                const n = Dje(e);
                if (!t && n) throw jje();
                const o = Uje(e);
                if (!t && void 0 !== o) {
                  const t = Fje(e),
                    r = qje(Lje(e));
                  throw new FY(r, {
                    clientVisibleErrorMessage: t,
                    modelVisibleErrorMessage: t,
                    error: $je(e)
                  });
                }
                throw e;
              } finally {
                const e = Date.now() - h;
                bje.histogram(r, e, {
                  outcome: g
                });
              }
            } catch (e) {
              d.error = e, d.hasError = !0;
            } finally {
              mje(d);
            }
          }, Ije(new F.r9())),
          render: async (e, t, o) => {
            let s = "internal_error";
            try {
              if ("success" === t.result.case) {
                const {
                    filePath: e,
                    imageData: o
                  } = t.result.value,
                  i = n?.env?.artifactsFolder;
                if (i && e.startsWith(i)) return s = "success", $c(`Successfully generated image. Display it in your response using:\n<img src="${e}" alt="Generated image" />`);
                if ("dsv3-1018" === r || "dsv3-1205" === r || "cursor-0226" === r) return s = "success", $c(c(e));
                if (!o) return s = "missing_image_data", $c("Failed to generate image: no image data returned");
                const a = o.includes(",") ? o.split(",")[1] : o,
                  l = Buffer.from(a, "base64");
                try {
                  const t = await Ku(l),
                    r = Buffer.from(t.data).toString("base64");
                  return s = "success", function (e, t, r, n = !1) {
                    const o = [];
                    return r && o.push({
                      type: "text",
                      text: r
                    }), o.push({
                      type: "image",
                      data: e,
                      mimeType: t
                    }), {
                      content: o,
                      isError: n
                    };
                  }(r, t.mimeType, c(e));
                } catch (e) {
                  throw s = function (e) {
                    if (!(e instanceof Error)) return !1;
                    const t = e.message.toLowerCase();
                    return t.includes("resize") || t.includes("sharp");
                  }(e) ? "resize_error" : "internal_error", e;
                }
              }
              return "error" === t.result.case && t.result.value.error === SY ? (s = "success", $c(SY)) : (s = "success", $c(function (e, t = Mje) {
                switch (e.result.case) {
                  case "success":
                    return t(e.result.value.filePath);
                  case "error":
                    return `Failed to generate image, error: ${e.result.value.error}`;
                  case void 0:
                    return "An unknown error occurred.";
                }
              }(t, c)));
            } finally {
              !function (e, t) {
                _je.increment(e, 1, {
                  outcome: t
                });
              }(e, s);
            }
          },
          serializeError: e => {
            const t = e instanceof DY ? e.clientVisibleErrorMessage : Bje(e);
            return Ije(new F.r9({
              result: new F.k4({
                result: {
                  case: "error",
                  value: new F.Ly({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var Qje = function (e, t, r) {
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
        eJe = function (e) {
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
      const tJe = (0, dt.h)("agent/tools/generate-video"),
        rJe = (0, et.Pu)("agent.tools.generate_video.execute.finished", {
          description: "Generate video tool execute outcomes",
          labelNames: ["outcome", "mode"]
        }),
        nJe = (0, et.v5)("agent.tools.generate_video.execute.duration_ms", {
          description: "End-to-end generate video execute latency in milliseconds",
          labelNames: ["outcome"]
        }),
        oJe = /\.(jpe?g|png|webp)$/i;
      function sJe(e) {
        return (e.reference_image_paths?.length ?? 0) > 0 ? "reference_to_video" : void 0 !== e.last_frame_path ? "first_last_frame" : void 0 !== e.image_path ? "image_to_video" : "text_to_video";
      }
      const iJe = ys.Yj().trim().min(1, "must not be empty").refine(e => oJe.test(e), "must be a JPEG, PNG, or WebP image (.jpg, .jpeg, .png, or .webp)"),
        aJe = ys.Ik({
          prompt: ys.Yj().optional().describe("Subject, motion, camera, and mood. Optional only for image-to-video."),
          filename: ys.Yj().optional().describe("Optional file name such as 'hero.mp4', without a directory."),
          image_path: iJe.optional().describe("Still image to animate; becomes the first frame."),
          last_frame_path: iJe.optional().describe("Image the clip ends on; becomes the last frame. Set image_path too to fix both ends."),
          reference_image_paths: ys.YO(iJe).max(14).optional().describe("Up to 14 images guiding people, objects, clothing, or settings; re-rendered, not used as frames."),
          duration: ys.ai().int().min(1).max(15).optional().describe("Seconds, 1-15. Default 6."),
          aspect_ratio: ys.k5(["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"]).optional().describe("Image-to-video defaults to the source image's ratio."),
          resolution: ys.k5(["480p", "720p"]).optional().describe('"480p" (default) or "720p".')
        }).strict().superRefine((e, t) => {
          var r;
          "text_to_video" !== (r = sJe(e)) && "reference_to_video" !== r || "" !== (e.prompt?.trim() ?? "") || t.addIssue({
            code: Tee.eq.custom,
            path: ["prompt"],
            message: "prompt is required for text-to-video and reference-to-video"
          });
        });
      function lJe(e) {
        return new X.Dm_({
          tool: {
            case: "generateVideoToolCall",
            value: e
          }
        });
      }
      function cJe(e) {
        return new Kk.gl({
          result: {
            case: "error",
            value: new Kk.do({
              error: e
            })
          }
        });
      }
      const uJe = e => `Saved the video to: ${e}\nRefer to it by this absolute path.`;
      function dJe(e) {
        const t = Hje(e ?? "").replace(/\.mp4$/i, "");
        return `${/^[.\s]*$/.test(t) ? (0, Ah.randomUUID)() : t}.mp4`;
      }
      function pJe(e) {
        const t = `${e} No video was generated.`;
        return new FY(cY.INVALID_ARGS, {
          clientVisibleErrorMessage: t,
          modelVisibleErrorMessage: t,
          error: t
        });
      }
      const hJe = {
        missing: "Could not find",
        "not-image": "Not an image:",
        unreadable: "Could not read"
      };
      async function mJe(e, t, r) {
        const n = Eje(r.imagePath, r.privacyMode, "image_path");
        let o = "unreadable";
        try {
          const s = await t.execute(e, new mG.a2({
              path: r.imagePath,
              toolCallId: r.toolCallId
            })),
            i = "success" === s.result.case ? s.result.value.output : void 0;
          if ("data" === i?.case && i.value.length > 0) return i.value;
          tJe.warn(e, "[generate-video] input image unreadable", {
            imagePath: n,
            readResult: s.result.case
          }), "fileNotFound" === s.result.case ? o = "missing" : "success" === s.result.case && (o = "not-image");
        } catch (t) {
          tJe.warn(e, "[generate-video] input image read failed", {
            imagePath: n,
            error: Eje(t instanceof Error ? t.message : String(t), r.privacyMode, "read_error")
          });
        }
        if (e.signal.aborted) throw new $Y();
        return o;
      }
      function fJe(e) {
        return "error" === e.result.case && e.result.value.error === SY;
      }
      function gJe(e) {
        switch (e) {
          case "dsv3-1018":
            return "generate_video";
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return "GenerateVideo";
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }
      const yJe = 'Generate a short MP4 video clip with Grok Imagine and save it as a project asset.\n\nSTRICT INVOCATION RULES (must follow):\n- Only use this tool when the user explicitly asks for a video, animation, or clip. Do not generate videos "just to be helpful".\n- This tool produces generated footage: live-action or cinematic scenes, a still brought to life, a character from reference images. It cannot produce designed motion such as motion graphics, kinetic typography, title cards, showreels, UI or product demos, charts, explainers, slideshows, or anything with exact timing, text, or brand assets.\n- Generation can take minutes; call it once per request.\n\nThe inputs select the mode:\n- Image-to-video: `image_path`. The image becomes the first frame; the prompt may be brief.\n- First and last frame: `last_frame_path`. The clip ends exactly on that image. Set `image_path` too to start on one image and end on another; the model animates the motion between them, and the same image for both makes a loop. The prompt may be brief. `last_frame_path` also combines with references.\n- Reference-to-video: `reference_image_paths`. Cite them in the prompt as <IMAGE_0>, <IMAGE_1>, ... If `image_path` is also set, it is <IMAGE_0> and the references start at <IMAGE_1>.\n- Text-to-video: prompt only.\n\nDescribe subject, motion, camera movement, lighting, and mood concretely. Set `duration` and `resolution` only when the user asks.\n';
      function vJe({
        resourceAccessor: e,
        service: t,
        concurrencyLimiter: r,
        promptVersion: n = "latest",
        requestContext: o,
        isReadonly: s,
        clientDisplayGuideline: i,
        formatSuccessMessage: a = uJe
      }) {
        const l = void 0 === i ? yJe : `${yJe}\n${i}\n`;
        return OY("GENERATE_VIDEO", {
          name: gJe(n),
          contextType: {
            type: "dynamic"
          },
          descriptionGenerator: e => l,
          parameters: aJe,
          execute: zY(aJe, async (n, i, a, l) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const u = Qje(c, (0, ph.VI)(n.withName("generateVideoExecute")), !1),
                d = Date.now(),
                p = sJe(a),
                h = e => {
                  rJe.increment(n, 1, {
                    outcome: e,
                    mode: p
                  }), nJe.histogram(n, Date.now() - d, {
                    outcome: e
                  });
                };
              if (s) return h("readonly_rejected"), cJe(SY);
              const m = a.prompt ?? "",
                f = new Kk.jm({
                  args: new Kk.sb({
                    prompt: m,
                    filePath: a.filename,
                    imagePath: a.image_path,
                    referenceImagePaths: a.reference_image_paths ?? [],
                    durationSeconds: a.duration,
                    aspectRatio: a.aspect_ratio,
                    resolution: a.resolution,
                    lastFramePath: a.last_frame_path
                  })
                });
              let g = "internal_error";
              try {
                const n = await i.executeToolCall(u.ctx, lJe(f), l.toolCallId, async n => {
                  const s = o?.env,
                    i = s?.projectFolder || s?.artifactsFolder || s?.workspacePaths[0];
                  if (void 0 === i || "" === i.trim()) throw g = "missing_project_folder", new BY("generate_video needs a workspace/project folder so it has somewhere to save the MP4. Open a folder or run from a workspace, then try again.");
                  const c = l.stateHandler?.getPrivacyMode() ?? bd.UNSPECIFIED;
                  g = "invalid_input_image";
                  const {
                    image: u,
                    lastFrame: d,
                    referenceImages: p
                  } = await async function (e, t, r) {
                    const {
                        imagePath: n,
                        lastFramePath: o,
                        referenceImagePaths: s,
                        toolCallId: i,
                        privacyMode: a
                      } = r,
                      l = [n, o].filter(e => void 0 !== e),
                      c = [...l, ...s],
                      u = [],
                      d = {
                        missing: [],
                        "not-image": [],
                        unreadable: []
                      };
                    let p = 0;
                    for (const r of c) {
                      const n = await mJe(e, t, {
                        imagePath: r,
                        toolCallId: i,
                        privacyMode: a
                      });
                      if ("string" != typeof n) {
                        if (p += n.length, p > o6) throw pJe(`Input images exceed the ${o6.toLocaleString("en-US")}-byte total limit at ${r}.`);
                        u.push({
                          data: Buffer.from(n).toString("base64"),
                          mimeType: Pje(r)
                        });
                      } else d[n].push(r);
                    }
                    const h = Object.keys(hJe).filter(e => d[e].length > 0).map(e => `${hJe[e]} ${d[e].join(", ")}.`);
                    if (h.length > 0) throw pJe(h.join(" "));
                    return {
                      image: void 0 === n ? void 0 : u[0],
                      lastFrame: void 0 === o ? void 0 : u[l.length - 1],
                      referenceImages: u.slice(l.length)
                    };
                  }(n, e.get(GW._As), {
                    imagePath: a.image_path,
                    lastFramePath: a.last_frame_path,
                    referenceImagePaths: a.reference_image_paths ?? [],
                    toolCallId: l.toolCallId,
                    privacyMode: c
                  });
                  let h;
                  g = "provider_error", await async function (e, t) {
                    if (t.aborted) throw new $Y();
                    const r = e.acquire();
                    let n;
                    const o = new Promise((e, r) => {
                      n = () => r(new $Y()), t.addEventListener("abort", n, {
                        once: !0
                      });
                    });
                    try {
                      await Promise.race([r, o]);
                    } catch (t) {
                      throw r.then(() => e.release()), t;
                    } finally {
                      void 0 !== n && t.removeEventListener("abort", n);
                    }
                    if (t.aborted) throw e.release(), new $Y();
                  }(r, n.signal);
                  try {
                    h = await t(n, {
                      prompt: m,
                      image: u,
                      lastFrame: d,
                      referenceImages: p,
                      durationSeconds: a.duration,
                      aspectRatio: a.aspect_ratio,
                      resolution: a.resolution
                    });
                  } finally {
                    r.release();
                  }
                  return g = "write_error", async function (e, t, r) {
                    const {
                        outputPath: n,
                        video: o,
                        privacyMode: s
                      } = r,
                      i = Buffer.from(o.videoData, "base64"),
                      a = Eje(n, s, "output_path"),
                      l = await t.execute(e, new tG.hY({
                        path: n,
                        fileBytes: new Uint8Array(i),
                        returnFileContentAfterWrite: !1
                      }));
                    if ("success" === l.result.case) return tJe.info(e, "[generate-video] write success", {
                      outputPath: a,
                      size: i.length
                    }), new Kk.gl({
                      result: {
                        case: "success",
                        value: new Kk.e4({
                          filePath: n,
                          durationSeconds: o.durationSeconds
                        })
                      }
                    });
                    if ("permissionDenied" === l.result.case && l.result.value.isReadonly) return cJe(SY);
                    const c = Gje(l.result, "video");
                    throw tJe.error(e, "[generate-video] write failed", {
                      outputPath: a,
                      error: Eje(c.detail, s, "write_error")
                    }), c.error;
                  }(n, e.get(GW.Lnu), {
                    outputPath: Wje({
                      projectFolder: i,
                      filename: dJe(a.filename),
                      artifactsFolder: s?.artifactsFolder
                    }),
                    video: h,
                    privacyMode: c
                  });
                }, e => lJe(new Kk.jm({
                  ...f,
                  result: e
                })));
                return h(fJe(n) ? "readonly_rejected" : "success"), n;
              } catch (e) {
                throw h(n.signal.aborted || e instanceof $Y || e instanceof Error && "AbortError" === e.name ? "aborted" : g), e;
              }
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              eJe(c);
            }
          }, lJe(new Kk.jm())),
          render: async (e, t, r) => fJe(t) ? $c(SY) : $c(function (e, t) {
            switch (e.result.case) {
              case "success":
                return t(e.result.value.filePath);
              case "error":
                return `Failed to generate video, error: ${e.result.value.error}`;
              case void 0:
                return "An unknown error occurred.";
            }
          }(t, a)),
          serializeError: e => lJe(new Kk.jm({
            result: cJe(e instanceof DY ? e.clientVisibleErrorMessage : e instanceof Error ? e.message : String(e))
          }))
        });
      }
      const wJe = new Set([".mp4", ".webm"]);
      function bJe(e) {
        return (e.split("/").pop() ?? "").trim();
      }
      function _Je(e) {
        const t = bJe(e).toLowerCase(),
          r = t.lastIndexOf(".");
        return !(r <= 0) && wJe.has(t.slice(r));
      }
      new Set(["image/png", "image/jpeg", "image/gif", "image/webp", "video/mp4", "video/webm"]);
      function SJe(e) {
        let t = e;
        try {
          const r = new URL(e);
          t = r.searchParams.get("absolutePath") ?? r.searchParams.get("path") ?? r.pathname;
        } catch {}
        return _Je(t) ? "recording" : "image";
      }
      const xJe = "\x3c!-- cursor:tour-artifact",
        kJe = /^\s{0,3}(`{3,}|~{3,})/,
        TJe = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
      function EJe(e) {
        return e.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`+([^`]+)`+/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/_([^_]+)_/g, "$1").replace(/~~([^~]+)~~/g, "$1").replace(/<[^>]+>/g, "").trim();
      }
      function CJe(e) {
        return e.toLowerCase().replace(/[^a-z0-9\s-]+/g, "").trim().replace(/\s+/g, "-").replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
      }
      function IJe(e, t) {
        const r = EJe(t).toLowerCase();
        if (0 === r.length) return !1;
        const n = EJe(e).toLowerCase(),
          o = CJe(r),
          s = CJe(n);
        return n === r || s === r || o.length > 0 && s === o;
      }
      function AJe(e) {
        const t = [];
        let r = !1,
          n = "",
          o = 0;
        for (const [s, i] of e.entries()) {
          const e = i.match(kJe);
          if (null !== e) {
            const t = e[1];
            if (void 0 === t) continue;
            const s = t.charAt(0);
            r ? s === n && t.length >= o && i.trim() === t && (r = !1, n = "", o = 0) : (r = !0, n = s, o = t.length);
            continue;
          }
          if (r) continue;
          const a = i.match(TJe);
          if (null === a) continue;
          const l = a[1],
            c = a[2];
          void 0 !== l && void 0 !== c && t.push({
            index: s,
            depth: l.length,
            text: c
          });
        }
        const s = function (e) {
          const t = [];
          let r = null;
          for (const [n, o] of e.entries()) {
            const e = o.trimStart(),
              s = e.match(PJe)?.[1];
            if (void 0 !== s) {
              null === r ? r = s : s.charAt(0) === r.charAt(0) && s.length >= r.length && e.trimEnd() === s && (r = null);
              continue;
            }
            if (null !== r) continue;
            const i = o.match(MJe)?.[2];
            void 0 !== i && t.push({
              index: n,
              text: i.trim()
            });
          }
          const n = function (e) {
            const t = new Set(),
              r = new Map();
            return e.map(e => {
              const n = function (e) {
                  return e.trim().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
                }(e),
                o = r.get(n) ?? 0;
              r.set(n, o + 1);
              const s = 0 === o ? n : `${n}-${o}`;
              let i = s,
                a = 1;
              for (; t.has(i);) i = `${s}-${a}`, a += 1;
              return t.add(i), i;
            });
          }(t.map(e => e.text));
          return new Map(t.map((e, t) => [e.index, n[t] ?? ""]));
        }(e);
        return t.map(e => ({
          index: e.index,
          depth: e.depth,
          text: e.text,
          id: s.get(e.index) ?? ""
        }));
      }
      const PJe = /^(`{3,}|~{3,})/,
        MJe = /^(#{1,6})\s+(.+)$/;
      function RJe(e, t) {
        const r = t.trim().toLowerCase();
        if (r.length > 0) {
          const t = e.find(e => e.id === r);
          if (void 0 !== t) return t;
        }
        return e.find(e => IJe(e.text, t));
      }
      function OJe(e, t) {
        const r = AJe(e),
          n = RJe(r, t);
        if (void 0 === n) return;
        const o = r.find(e => e.index > n.index && e.depth <= n.depth);
        return {
          headingIndex: n.index,
          endIndex: o?.index ?? e.length
        };
      }
      const DJe = /<([A-Za-z][A-Za-z0-9_-]*)\s+([^>]*?)\s*\/?\s*>(?:\s*<\/\1\s*>)?/gi,
        NJe = /^\s*([^\s:]+?)(?::(\d+)\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?(?:\s+(.+))?\s*$/,
        FJe = /^(`{3,}|~{3,})/,
        LJe = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/,
        UJe = /\[!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\]\(([^)\s]+)[^)]*\)/g,
        BJe = /!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g;
      function $Je(e) {
        const t = e.replace(/[-_]/g, "").toLowerCase();
        return "filediff" === t || "xmlfilediff" === t || "xmldiff" === t;
      }
      function qJe(e, t) {
        const r = e.match(new RegExp(`\\b${t}=("([^"]+)"|'([^']+)')`));
        return r?.[2] ?? r?.[3];
      }
      function jJe(e) {
        const t = Number(e);
        return Number.isInteger(t) && t > 0 ? t : void 0;
      }
      function JJe(e) {
        const t = e?.trim().match(/^(\d+)(?:\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?$/),
          r = jJe(t?.[1]),
          n = jJe(t?.[2]);
        return {
          ...(void 0 === r ? {} : {
            startLine: r
          }),
          ...(void 0 === n ? {} : {
            endLine: n
          })
        };
      }