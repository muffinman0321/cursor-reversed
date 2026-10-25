function $j(e) {
        const t = e.trim();
        return t.length > 0 ? t.split(/\s+/).length : 0;
      }
      const Lj = (e, t, r, n, s, o, i = Fj, a, c) => {
        r = r ?? "latest";
        const u = c?.formatSuccessMessage ?? bj,
          p = function (e) {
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
          m = function (e, t = "Do not repeat generated images as Markdown in your response; the client displays tool-generated images automatically.") {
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
          }(r, c?.clientDisplayGuideline);
        return Ar("GENERATE_IMAGE", {
          name: p,
          contextType: {
            type: "dynamic"
          },
          descriptionGenerator: e => m,
          parameters: vj,
          execute: $r(vj, async (r, c, l, u) => {
            const p = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const m = nj(p, (0, d.VI)(r.withName("generateImageExecute")), !1),
                h = Date.now();
              let f,
                g = !1,
                y = "internal_error";
              const w = $j(l.description),
                v = function (e, t) {
                  const r = $j(e),
                    n = e.toLowerCase();
                  return r <= 3 || r <= 5 && t.some(e => n.includes(e));
                }(l.description, i);
              if (a) return y = "model_restricted", hj(r, y), g = !0, uj.histogram(r, Date.now() - h, {
                outcome: y
              }), new rj.k4({
                result: {
                  case: "error",
                  value: new rj.Ly({
                    error: "GenerateImage is not available for the current selected model. If important to generate an image (e.g. the user asked for it), then ask the user to switch models."
                  })
                }
              });
              if (v) return pj.increment(r, 1, {
                word_count: String(w)
              }), oj.warn(r, "[generate-image] short/suspicious prompt rejected", {
                wordCount: w
              }), y = "short_prompt_rejected", hj(r, y), g = !0, uj.histogram(r, Date.now() - h, {
                outcome: y
              }), new rj.k4({
                result: {
                  case: "error",
                  value: new rj.Ly({
                    error: "Image generation was not performed — the tool call appears to be unintended. Do not retry or call GenerateImage again unless the user explicitly asks for an image."
                  })
                }
              });
              if (o) return y = "readonly_rejected", hj(r, y), g = !0, uj.histogram(r, Date.now() - h, {
                outcome: y
              }), new rj.k4({
                result: {
                  case: "error",
                  value: new rj.Ly({
                    error: vr
                  })
                }
              });
              const _ = new rj.u7({
                  description: l.description,
                  filePath: l.filename,
                  referenceImagePaths: l.reference_image_paths ?? [],
                  aspectRatio: l.aspect_ratio
                }),
                b = new rj.r9({
                  args: _,
                  result: void 0
                });
              try {
                const o = await c.executeToolCall(m.ctx, wj(b), u.toolCallId, async r => {
                  const o = n?.env?.projectFolder || n?.env?.artifactsFolder || n?.env?.workspacePaths?.[0];
                  if (!o || 0 === o.trim().length) throw f = "project_folder", mj(r, "project_folder"), oj.error(r, "[generate-image] no project folder available to save the generated image", {
                    generate_image: {
                      projectFolder: n?.env?.projectFolder,
                      artifactsFolder: n?.env?.artifactsFolder,
                      workspacePaths: n?.env?.workspacePaths
                    }
                  }), new Or("generate_image needs a workspace/project folder so it has somewhere to save the PNG. Open a folder or run from a workspace, then try again.");
                  const i = e.get(gt._As),
                    a = e.get(gt.Lnu),
                    c = u.stateHandler?.getPrivacyMode() ?? Ye.Y.UNSPECIFIED;
                  let d;
                  try {
                    d = await Bj(r, i, l.reference_image_paths ?? [], u.toolCallId, c);
                  } catch (e) {
                    throw f = "read_reference_images", mj(r, "read_reference_images"), e;
                  }
                  s && (await s.acquire());
                  try {
                    let e,
                      s,
                      i,
                      p = !1;
                    try {
                      const r = await t(m.ctx, _.description, l.filename, d.length > 0 ? d : void 0, l.aspect_ratio);
                      e = r.filePath, s = r.imageData, i = r.mimeType, p = !0 === r.saved, r.usage && u.stateHandler && u.stateHandler.addTurnUsage(r.usage);
                    } catch (e) {
                      throw f = "provider_inference", mj(r, "provider_inference"), e;
                    }
                    try {
                      return p ? await async function (e, {
                        filePath: t,
                        imageData: r,
                        mimeType: n
                      }) {
                        return new rj.k4({
                          result: {
                            case: "success",
                            value: new rj.gS({
                              filePath: t,
                              imageData: await Nj(e, {
                                imageBytes: Buffer.from(Mj(r), "base64"),
                                mimeType: n
                              })
                            })
                          }
                        });
                      }(r, {
                        filePath: e,
                        imageData: s,
                        mimeType: i
                      }) : await Uj(r, a, {
                        projectFolder: o,
                        filePath: e,
                        imageData: s,
                        mimeType: i,
                        artifactsFolder: n?.env?.artifactsFolder,
                        privacyMode: c
                      });
                    } catch (e) {
                      throw f = "write_output", mj(r, "write_output"), e;
                    }
                  } finally {
                    s && s.release();
                  }
                }, e => wj(new rj.r9({
                  ...b,
                  result: e
                })));
                return y = "success", hj(r, y), g = !0, o;
              } catch (e) {
                const t = r.signal.aborted || e instanceof Dr || e instanceof Error && "AbortError" === e.name;
                if (t) {
                  const {
                    reasonInfo: e,
                    finishOutcome: t
                  } = function (e) {
                    const t = (0, aI.R)(e);
                    return {
                      reasonInfo: t,
                      finishOutcome: fj(t)
                    };
                  }(r.reason);
                  g || (y = t, hj(r, y), g = !0), aj.increment(r, 1, {
                    phase: "execute",
                    abort_reason_type: t
                  }), oj.warn(r, "[generate-image] aborted", {
                    ...e,
                    abortReason: t
                  });
                } else if (!g) {
                  y = f ? function (e) {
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
                  }(f) : "internal_error", hj(r, y), g = !0;
                }
                const n = Ij(e);
                if (!t && n) throw Rj();
                const s = Tj(e);
                if (!t && void 0 !== s) {
                  const t = Ej(e),
                    r = Jj(Cj(e));
                  throw new Br(r, {
                    clientVisibleErrorMessage: t,
                    modelVisibleErrorMessage: t,
                    error: Aj(e)
                  });
                }
                throw e;
              } finally {
                const e = Date.now() - h;
                uj.histogram(r, e, {
                  outcome: y
                });
              }
            } catch (e) {
              p.error = e, p.hasError = !0;
            } finally {
              sj(p);
            }
          }, wj(new rj.r9())),
          render: async (e, t, s) => {
            let o = "internal_error";
            try {
              if ("success" === t.result.case) {
                const {
                    filePath: e,
                    imageData: s
                  } = t.result.value,
                  i = n?.env?.artifactsFolder;
                if (i && e.startsWith(i)) return o = "success", (0, l.hU)(`Successfully generated image. Display it in your response using:\n<img src="${e}" alt="Generated image" />`);
                if ("dsv3-1018" === r || "dsv3-1205" === r || "cursor-0226" === r) return o = "success", (0, l.hU)(u(e));
                if (!s) return o = "missing_image_data", (0, l.hU)("Failed to generate image: no image data returned");
                const a = s.includes(",") ? s.split(",")[1] : s,
                  c = Buffer.from(a, "base64");
                try {
                  const t = await (0, qi.O5)(c),
                    r = Buffer.from(t.data).toString("base64");
                  return o = "success", (0, l.Np)(r, t.mimeType, u(e));
                } catch (e) {
                  throw o = function (e) {
                    if (!(e instanceof Error)) return !1;
                    const t = e.message.toLowerCase();
                    return t.includes("resize") || t.includes("sharp");
                  }(e) ? "resize_error" : "internal_error", e;
                }
              }
              return "error" === t.result.case && t.result.value.error === vr ? (o = "success", (0, l.hU)(vr)) : (o = "success", (0, l.hU)(function (e, t = bj) {
                switch (e.result.case) {
                  case "success":
                    return t(e.result.value.filePath);
                  case "error":
                    return `Failed to generate image, error: ${e.result.value.error}`;
                  case void 0:
                    return "An unknown error occurred.";
                }
              }(t, u)));
            } finally {
              !function (e, t) {
                dj.increment(e, 1, {
                  outcome: t
                });
              }(e, o);
            }
          },
          serializeError: e => {
            const t = e instanceof Jr ? e.clientVisibleErrorMessage : Pj(e);
            return wj(new rj.r9({
              result: new rj.k4({
                result: {
                  case: "error",
                  value: new rj.Ly({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var jj = r(92093),
        Gj = function (e, t, r) {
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
        zj = function (e) {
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
      const Hj = (0, u.h)("agent/tools/generate-video"),
        Wj = (0, p.Pu)("agent.tools.generate_video.execute.finished", {
          description: "Generate video tool execute outcomes",
          labelNames: ["outcome", "mode"]
        }),
        Kj = (0, p.v5)("agent.tools.generate_video.execute.duration_ms", {
          description: "End-to-end generate video execute latency in milliseconds",
          labelNames: ["outcome"]
        }),
        Vj = /\.(jpe?g|png|webp)$/i,
        Yj = "The video generation was blocked due to content safety policies.";
      function Zj(e) {
        return (e.reference_image_paths?.length ?? 0) > 0 ? "reference_to_video" : void 0 !== e.last_frame_path ? "first_last_frame" : void 0 !== e.image_path ? "image_to_video" : "text_to_video";
      }
      const Qj = nt.Yj().trim().min(1, "must not be empty").refine(e => Vj.test(e), "must be a JPEG, PNG, or WebP image (.jpg, .jpeg, .png, or .webp)"),
        Xj = nt.Ik({
          prompt: nt.Yj().optional().describe("Subject, motion, camera, and mood. Optional only for image-to-video."),
          filename: nt.Yj().optional().describe("Optional file name such as 'hero.mp4', without a directory."),
          image_path: Qj.optional().describe("Still image to animate; becomes the first frame."),
          last_frame_path: Qj.optional().describe("Image the clip ends on; becomes the last frame. Set image_path too to fix both ends."),
          reference_image_paths: nt.YO(Qj).max(14).optional().describe("Up to 14 images guiding people, objects, clothing, or settings; re-rendered, not used as frames."),
          duration: nt.ai().int().min(1).max(15).optional().describe("Seconds, 1-15. Default 6."),
          aspect_ratio: nt.k5(["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"]).optional().describe("Image-to-video defaults to the source image's ratio."),
          resolution: nt.k5(["480p", "720p"]).optional().describe('"480p" (default) or "720p".')
        }).strict().superRefine((e, t) => {
          var r;
          "text_to_video" !== (r = Zj(e)) && "reference_to_video" !== r || "" !== (e.prompt?.trim() ?? "") || t.addIssue({
            code: kB.eq.custom,
            path: ["prompt"],
            message: "prompt is required for text-to-video and reference-to-video"
          });
        });
      function eG(e) {
        return e.contentSafetyBlocked ? new Br(ir.CONTENT_REFUSED, {
          clientVisibleErrorMessage: Yj,
          modelVisibleErrorMessage: Yj,
          error: Yj
        }) : 504 === e.providerStatusCode ? new Br(ir.TIMEOUT, {
          clientVisibleErrorMessage: e.message,
          modelVisibleErrorMessage: e.message,
          error: `${e.message}. status=504`
        }) : function ({
          message: e,
          providerStatusCode: t,
          contentSafetyBlocked: r
        }) {
          return r ? Rj() : void 0 === t ? new Error(e) : new Br(Jj(t), {
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: `${e}. status=${t}`
          });
        }(e);
      }
      function tG(e) {
        return new ts.Dm_({
          tool: {
            case: "generateVideoToolCall",
            value: e
          }
        });
      }
      function rG(e) {
        return new jj.gl({
          result: {
            case: "error",
            value: new jj.do({
              error: e
            })
          }
        });
      }
      const nG = e => `Saved the video to: ${e}\nRefer to it by this absolute path.`;
      function sG(e) {
        const t = qj(e ?? "").replace(/\.mp4$/i, "");
        return `${/^[.\s]*$/.test(t) ? (0, J.randomUUID)() : t}.mp4`;
      }
      function oG(e) {
        const t = `${e} No video was generated.`;
        return new Br(ir.INVALID_ARGS, {
          clientVisibleErrorMessage: t,
          modelVisibleErrorMessage: t,
          error: t
        });
      }
      const iG = {
        missing: "Could not find",
        "not-image": "Not an image:",
        unreadable: "Could not read"
      };
      async function aG(e, t, r) {
        const n = gj(r.imagePath, r.privacyMode, "image_path");
        let s = "unreadable";
        try {
          const o = await t.execute(e, new oE.a2({
              path: r.imagePath,
              toolCallId: r.toolCallId
            })),
            i = "success" === o.result.case ? o.result.value.output : void 0;
          if ("data" === i?.case && i.value.length > 0) return i.value;
          Hj.warn(e, "[generate-video] input image unreadable", {
            imagePath: n,
            readResult: o.result.case
          }), "fileNotFound" === o.result.case ? s = "missing" : "success" === o.result.case && (s = "not-image");
        } catch (t) {
          Hj.warn(e, "[generate-video] input image read failed", {
            imagePath: n,
            error: gj(t instanceof Error ? t.message : String(t), r.privacyMode, "read_error")
          });
        }
        if (e.signal.aborted) throw new Dr();
        return s;
      }
      function cG(e) {
        return "error" === e.result.case && e.result.value.error === vr;
      }
      function lG(e) {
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
      const uG = 'Generate a short MP4 video clip with Grok Imagine and save it as a project asset.\n\nSTRICT INVOCATION RULES (must follow):\n- Only use this tool when the user explicitly asks for a video, animation, or clip. Do not generate videos "just to be helpful".\n- This tool produces generated footage: live-action or cinematic scenes, a still brought to life, a character from reference images. It cannot produce designed motion such as motion graphics, kinetic typography, title cards, showreels, UI or product demos, charts, explainers, slideshows, or anything with exact timing, text, or brand assets.\n- Generation can take minutes; call it once per request.\n\nThe inputs select the mode:\n- Image-to-video: `image_path`. The image becomes the first frame; the prompt may be brief.\n- First and last frame: `last_frame_path`. The clip ends exactly on that image. Set `image_path` too to start on one image and end on another; the model animates the motion between them, and the same image for both makes a loop. The prompt may be brief. `last_frame_path` also combines with references.\n- Reference-to-video: `reference_image_paths`. Cite them in the prompt as <IMAGE_0>, <IMAGE_1>, ... If `image_path` is also set, it is <IMAGE_0> and the references start at <IMAGE_1>.\n- Text-to-video: prompt only.\n\nDescribe subject, motion, camera movement, lighting, and mood concretely. Set `duration` and `resolution` only when the user asks.\n';
      function dG({
        resourceAccessor: e,
        service: t,
        concurrencyLimiter: r,
        promptVersion: n = "latest",
        requestContext: s,
        isReadonly: o,
        clientDisplayGuideline: i,
        formatSuccessMessage: a = nG
      }) {
        const c = void 0 === i ? uG : `${uG}\n${i}\n`;
        return Ar("GENERATE_VIDEO", {
          name: lG(n),
          contextType: {
            type: "dynamic"
          },
          descriptionGenerator: e => c,
          parameters: Xj,
          execute: $r(Xj, async (n, i, a, c) => {
            const l = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const u = Gj(l, (0, d.VI)(n.withName("generateVideoExecute")), !1),
                p = Date.now(),
                m = Zj(a),
                h = e => {
                  Wj.increment(n, 1, {
                    outcome: e,
                    mode: m
                  }), Kj.histogram(n, Date.now() - p, {
                    outcome: e
                  });
                };
              if (o) return h("readonly_rejected"), rG(vr);
              const f = a.prompt ?? "",
                g = new jj.jm({
                  args: new jj.sb({
                    prompt: f,
                    filePath: a.filename,
                    imagePath: a.image_path,
                    referenceImagePaths: a.reference_image_paths ?? [],
                    durationSeconds: a.duration,
                    aspectRatio: a.aspect_ratio,
                    resolution: a.resolution,
                    lastFramePath: a.last_frame_path
                  })
                });
              let y = "internal_error";
              try {
                const n = await i.executeToolCall(u.ctx, tG(g), c.toolCallId, async n => {
                  const o = s?.env,
                    i = o?.projectFolder || o?.artifactsFolder || o?.workspacePaths[0];
                  if (void 0 === i || "" === i.trim()) throw y = "missing_project_folder", new Or("generate_video needs a workspace/project folder so it has somewhere to save the MP4. Open a folder or run from a workspace, then try again.");
                  const l = c.stateHandler?.getPrivacyMode() ?? Ye.Y.UNSPECIFIED;
                  y = "invalid_input_image";
                  const {
                    image: u,
                    lastFrame: d,
                    referenceImages: p
                  } = await async function (e, t, r) {
                    const {
                        imagePath: n,
                        lastFramePath: s,
                        referenceImagePaths: o,
                        toolCallId: i,
                        privacyMode: a
                      } = r,
                      c = [n, s].filter(e => void 0 !== e),
                      l = [...c, ...o],
                      u = [],
                      d = {
                        missing: [],
                        "not-image": [],
                        unreadable: []
                      };
                    let p = 0;
                    for (const r of l) {
                      const n = await aG(e, t, {
                        imagePath: r,
                        toolCallId: i,
                        privacyMode: a
                      });
                      if ("string" != typeof n) {
                        if (p += n.length, p > Up.VE) throw oG(`Input images exceed the ${Up.VE.toLocaleString("en-US")}-byte total limit at ${r}.`);
                        u.push({
                          data: Buffer.from(n).toString("base64"),
                          mimeType: _j(r)
                        });
                      } else d[n].push(r);
                    }
                    const m = Object.keys(iG).filter(e => d[e].length > 0).map(e => `${iG[e]} ${d[e].join(", ")}.`);
                    if (m.length > 0) throw oG(m.join(" "));
                    return {
                      image: void 0 === n ? void 0 : u[0],
                      lastFrame: void 0 === s ? void 0 : u[c.length - 1],
                      referenceImages: u.slice(c.length)
                    };
                  }(n, e.get(gt._As), {
                    imagePath: a.image_path,
                    lastFramePath: a.last_frame_path,
                    referenceImagePaths: a.reference_image_paths ?? [],
                    toolCallId: c.toolCallId,
                    privacyMode: l
                  });
                  let m;
                  y = "provider_error", await async function (e, t) {
                    if (t.aborted) throw new Dr();
                    const r = e.acquire();
                    let n;
                    const s = new Promise((e, r) => {
                      n = () => r(new Dr()), t.addEventListener("abort", n, {
                        once: !0
                      });
                    });
                    try {
                      await Promise.race([r, s]);
                    } catch (t) {
                      throw r.then(() => e.release()), t;
                    } finally {
                      void 0 !== n && t.removeEventListener("abort", n);
                    }
                    if (t.aborted) throw e.release(), new Dr();
                  }(r, n.signal);
                  try {
                    m = await t(n, {
                      prompt: f,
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
                  return y = "write_error", async function (e, t, r) {
                    const {
                        outputPath: n,
                        video: s,
                        privacyMode: o
                      } = r,
                      i = Buffer.from(s.videoData, "base64"),
                      a = gj(n, o, "output_path"),
                      c = await t.execute(e, new ks.hY({
                        path: n,
                        fileBytes: new Uint8Array(i),
                        returnFileContentAfterWrite: !1
                      }));
                    if ("success" === c.result.case) return Hj.info(e, "[generate-video] write success", {
                      outputPath: a,
                      size: i.length
                    }), new jj.gl({
                      result: {
                        case: "success",
                        value: new jj.e4({
                          filePath: n,
                          durationSeconds: s.durationSeconds
                        })
                      }
                    });
                    if ("permissionDenied" === c.result.case && c.result.value.isReadonly) return rG(vr);
                    const l = Dj(c.result, "video");
                    throw Hj.error(e, "[generate-video] write failed", {
                      outputPath: a,
                      error: gj(l.detail, o, "write_error")
                    }), l.error;
                  }(n, e.get(gt.Lnu), {
                    outputPath: Oj({
                      projectFolder: i,
                      filename: sG(a.filename),
                      artifactsFolder: o?.artifactsFolder
                    }),
                    video: m,
                    privacyMode: l
                  });
                }, e => tG(new jj.jm({
                  ...g,
                  result: e
                })));
                return h(cG(n) ? "readonly_rejected" : "success"), n;
              } catch (e) {
                throw h(n.signal.aborted || e instanceof Dr || e instanceof Error && "AbortError" === e.name ? "aborted" : y), e;
              }
            } catch (e) {
              l.error = e, l.hasError = !0;
            } finally {
              zj(l);
            }
          }, tG(new jj.jm())),
          render: async (e, t, r) => cG(t) ? (0, l.hU)(vr) : (0, l.hU)(function (e, t) {
            switch (e.result.case) {
              case "success":
                return t(e.result.value.filePath);
              case "error":
                return `Failed to generate video, error: ${e.result.value.error}`;
              case void 0:
                return "An unknown error occurred.";
            }
          }(t, a)),
          serializeError: e => tG(new jj.jm({
            result: rG(e instanceof Jr ? e.clientVisibleErrorMessage : e instanceof Error ? e.message : String(e))
          }))
        });
      }
      const pG = new Set([".mp4", ".webm"]);
      function mG(e) {
        return (e.split("/").pop() ?? "").trim();
      }
      function hG(e) {
        const t = mG(e).toLowerCase(),
          r = t.lastIndexOf(".");
        return !(r <= 0) && pG.has(t.slice(r));
      }
      new Set(["image/png", "image/jpeg", "image/gif", "image/webp", "video/mp4", "video/webm"]);
      function fG(e) {
        let t = e;
        try {
          const r = new URL(e);
          t = r.searchParams.get("absolutePath") ?? r.searchParams.get("path") ?? r.pathname;
        } catch {}
        return hG(t) ? "recording" : "image";
      }
      const gG = "\x3c!-- cursor:tour-artifact",
        yG = /^\s{0,3}(`{3,}|~{3,})/,
        wG = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
      function vG(e) {
        return e.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`+([^`]+)`+/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/_([^_]+)_/g, "$1").replace(/~~([^~]+)~~/g, "$1").replace(/<[^>]+>/g, "").trim();
      }
      function _G(e) {
        return e.toLowerCase().replace(/[^a-z0-9\s-]+/g, "").trim().replace(/\s+/g, "-").replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
      }
      function bG(e, t) {
        const r = vG(t).toLowerCase();
        if (0 === r.length) return !1;
        const n = vG(e).toLowerCase(),
          s = _G(r),
          o = _G(n);
        return n === r || o === r || s.length > 0 && o === s;
      }
      function SG(e) {
        const t = [];
        let r = !1,
          n = "",
          s = 0;
        for (const [o, i] of e.entries()) {
          const e = i.match(yG);
          if (null !== e) {
            const t = e[1];
            if (void 0 === t) continue;
            const o = t.charAt(0);
            r ? o === n && t.length >= s && i.trim() === t && (r = !1, n = "", s = 0) : (r = !0, n = o, s = t.length);
            continue;
          }
          if (r) continue;
          const a = i.match(wG);
          if (null === a) continue;
          const c = a[1],
            l = a[2];
          void 0 !== c && void 0 !== l && t.push({
            index: o,
            depth: c.length,
            text: l
          });
        }
        const o = function (e) {
          const t = [];
          let r = null;
          for (const [n, s] of e.entries()) {
            const e = s.trimStart(),
              o = e.match(kG)?.[1];
            if (void 0 !== o) {
              null === r ? r = o : o.charAt(0) === r.charAt(0) && o.length >= r.length && e.trimEnd() === o && (r = null);
              continue;
            }
            if (null !== r) continue;
            const i = s.match(IG)?.[2];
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
                s = r.get(n) ?? 0;
              r.set(n, s + 1);
              const o = 0 === s ? n : `${n}-${s}`;
              let i = o,
                a = 1;
              for (; t.has(i);) i = `${o}-${a}`, a += 1;
              return t.add(i), i;
            });
          }(t.map(e => e.text));
          return new Map(t.map((e, t) => [e.index, n[t] ?? ""]));
        }(e);
        return t.map(e => ({
          index: e.index,
          depth: e.depth,
          text: e.text,
          id: o.get(e.index) ?? ""
        }));
      }
      const kG = /^(`{3,}|~{3,})/,
        IG = /^(#{1,6})\s+(.+)$/;
      function xG(e, t) {
        const r = t.trim().toLowerCase();
        if (r.length > 0) {
          const t = e.find(e => e.id === r);
          if (void 0 !== t) return t;
        }
        return e.find(e => bG(e.text, t));
      }
      function EG(e, t) {
        const r = SG(e),
          n = xG(r, t);
        if (void 0 === n) return;
        const s = r.find(e => e.index > n.index && e.depth <= n.depth);
        return {
          headingIndex: n.index,
          endIndex: s?.index ?? e.length
        };
      }
      const CG = /<([A-Za-z][A-Za-z0-9_-]*)\s+([^>]*?)\s*\/?\s*>(?:\s*<\/\1\s*>)?/gi,
        TG = /^\s*([^\s:]+?)(?::(\d+)\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?(?:\s+(.+))?\s*$/,
        PG = /^(`{3,}|~{3,})/,
        AG = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/,
        JG = /\[!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\]\(([^)\s]+)[^)]*\)/g,
        RG = /!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g;
      function BG(e) {
        const t = e.replace(/[-_]/g, "").toLowerCase();
        return "filediff" === t || "xmlfilediff" === t || "xmldiff" === t;
      }
      function MG(e, t) {
        const r = e.match(new RegExp(`\\b${t}=("([^"]+)"|'([^']+)')`));
        return r?.[2] ?? r?.[3];
      }
      function qG(e) {
        const t = Number(e);
        return Number.isInteger(t) && t > 0 ? t : void 0;
      }