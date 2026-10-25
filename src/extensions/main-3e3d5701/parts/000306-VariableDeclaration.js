const Vbe = ["ignore", "skip", "stop", "noop"];
      function Ybe(e) {
        const t = e.trim();
        return t.length > 0 ? t.split(/\s+/).length : 0;
      }
      const Qbe = (e, t, r, n, s, o, i = Vbe, a, c) => {
        r = r ?? "latest";
        const l = c?.formatSuccessMessage ?? Abe,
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
          }(r, c?.clientDisplayGuideline);
        return Vz("GENERATE_IMAGE", {
          name: u,
          contextType: {
            type: "dynamic"
          },
          descriptionGenerator: e => d,
          parameters: Cbe,
          execute: iW(Cbe, async (r, c, l, u) => {
            const d = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const p = pbe(d, (0, Ju.VI)(r.withName("generateImageExecute")), !1),
                m = Date.now();
              let h,
                f = !1,
                g = "internal_error";
              const y = Ybe(l.description),
                w = function (e, t) {
                  const r = Ybe(e),
                    n = e.toLowerCase();
                  return r <= 3 || r <= 5 && t.some(e => n.includes(e));
                }(l.description, i);
              if (a) return g = "model_restricted", kbe(r, g), f = !0, vbe.histogram(r, Date.now() - m, {
                outcome: g
              }), new W.k4({
                result: {
                  case: "error",
                  value: new W.Ly({
                    error: "GenerateImage is not available for the current selected model. If important to generate an image (e.g. the user asked for it), then ask the user to switch models."
                  })
                }
              });
              if (w) return bbe.increment(r, 1, {
                word_count: String(y)
              }), hbe.warn(r, "[generate-image] short/suspicious prompt rejected", {
                wordCount: y
              }), g = "short_prompt_rejected", kbe(r, g), f = !0, vbe.histogram(r, Date.now() - m, {
                outcome: g
              }), new W.k4({
                result: {
                  case: "error",
                  value: new W.Ly({
                    error: "Image generation was not performed — the tool call appears to be unintended. Do not retry or call GenerateImage again unless the user explicitly asks for an image."
                  })
                }
              });
              if (o) return g = "readonly_rejected", kbe(r, g), f = !0, vbe.histogram(r, Date.now() - m, {
                outcome: g
              }), new W.k4({
                result: {
                  case: "error",
                  value: new W.Ly({
                    error: Nz
                  })
                }
              });
              const v = new W.u7({
                  description: l.description,
                  filePath: l.filename,
                  referenceImagePaths: l.reference_image_paths ?? [],
                  aspectRatio: l.aspect_ratio
                }),
                _ = new W.r9({
                  args: v,
                  result: void 0
                });
              try {
                const o = await c.executeToolCall(p.ctx, Tbe(_), u.toolCallId, async r => {
                  const o = n?.env?.projectFolder || n?.env?.artifactsFolder || n?.env?.workspacePaths?.[0];
                  if (!o || 0 === o.trim().length) throw h = "project_folder", Sbe(r, "project_folder"), hbe.error(r, "[generate-image] no project folder available to save the generated image", {
                    generate_image: {
                      projectFolder: n?.env?.projectFolder,
                      artifactsFolder: n?.env?.artifactsFolder,
                      workspacePaths: n?.env?.workspacePaths
                    }
                  }), new tW("generate_image needs a workspace/project folder so it has somewhere to save the PNG. Open a folder or run from a workspace, then try again.");
                  const i = e.get(DG._As),
                    a = e.get(DG.Lnu),
                    c = u.stateHandler?.getPrivacyMode() ?? Vc.Y.UNSPECIFIED;
                  let d;
                  try {
                    d = await $be(r, i, l.reference_image_paths ?? [], u.toolCallId, c);
                  } catch (e) {
                    throw h = "read_reference_images", Sbe(r, "read_reference_images"), e;
                  }
                  s && (await s.acquire());
                  try {
                    let e,
                      s,
                      i,
                      m = !1;
                    try {
                      const r = await t(p.ctx, v.description, l.filename, d.length > 0 ? d : void 0, l.aspect_ratio);
                      e = r.filePath, s = r.imageData, i = r.mimeType, m = !0 === r.saved, r.usage && u.stateHandler && u.stateHandler.addTurnUsage(r.usage);
                    } catch (e) {
                      throw h = "provider_inference", Sbe(r, "provider_inference"), e;
                    }
                    try {
                      return m ? await async function (e, {
                        filePath: t,
                        imageData: r,
                        mimeType: n
                      }) {
                        return new W.k4({
                          result: {
                            case: "success",
                            value: new W.gS({
                              filePath: t,
                              imageData: await Hbe(e, {
                                imageBytes: Buffer.from(jbe(r), "base64"),
                                mimeType: n
                              })
                            })
                          }
                        });
                      }(r, {
                        filePath: e,
                        imageData: s,
                        mimeType: i
                      }) : await Kbe(r, a, {
                        projectFolder: o,
                        filePath: e,
                        imageData: s,
                        mimeType: i,
                        artifactsFolder: n?.env?.artifactsFolder,
                        privacyMode: c
                      });
                    } catch (e) {
                      throw h = "write_output", Sbe(r, "write_output"), e;
                    }
                  } finally {
                    s && s.release();
                  }
                }, e => Tbe(new W.r9({
                  ..._,
                  result: e
                })));
                return g = "success", kbe(r, g), f = !0, o;
              } catch (e) {
                const t = r.signal.aborted || e instanceof rW || e instanceof Error && "AbortError" === e.name;
                if (t) {
                  const {
                    reasonInfo: e,
                    finishOutcome: t
                  } = function (e) {
                    const t = pne(e);
                    return {
                      reasonInfo: t,
                      finishOutcome: xbe(t)
                    };
                  }(r.reason);
                  f || (g = t, kbe(r, g), f = !0), gbe.increment(r, 1, {
                    phase: "execute",
                    abort_reason_type: t
                  }), hbe.warn(r, "[generate-image] aborted", {
                    ...e,
                    abortReason: t
                  });
                } else if (!f) {
                  g = h ? function (e) {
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
                  }(h) : "internal_error", kbe(r, g), f = !0;
                }
                const n = Jbe(e);
                if (!t && n) throw Lbe();
                const s = qbe(e);
                if (!t && void 0 !== s) {
                  const t = Bbe(e),
                    r = Ube(Dbe(e));
                  throw new Xz(r, {
                    clientVisibleErrorMessage: t,
                    modelVisibleErrorMessage: t,
                    error: Fbe(e)
                  });
                }
                throw e;
              } finally {
                const e = Date.now() - m;
                vbe.histogram(r, e, {
                  outcome: g
                });
              }
            } catch (e) {
              d.error = e, d.hasError = !0;
            } finally {
              mbe(d);
            }
          }, Tbe(new W.r9())),
          render: async (e, t, s) => {
            let o = "internal_error";
            try {
              if ("success" === t.result.case) {
                const {
                    filePath: e,
                    imageData: s
                  } = t.result.value,
                  i = n?.env?.artifactsFolder;
                if (i && e.startsWith(i)) return o = "success", sc(`Successfully generated image. Display it in your response using:\n<img src="${e}" alt="Generated image" />`);
                if ("dsv3-1018" === r || "dsv3-1205" === r || "cursor-0226" === r) return o = "success", sc(l(e));
                if (!s) return o = "missing_image_data", sc("Failed to generate image: no image data returned");
                const a = s.includes(",") ? s.split(",")[1] : s,
                  c = Buffer.from(a, "base64");
                try {
                  const t = await (0, Ic.O5)(c),
                    r = Buffer.from(t.data).toString("base64");
                  return o = "success", function (e, t, r, n = !1) {
                    const s = [];
                    return r && s.push({
                      type: "text",
                      text: r
                    }), s.push({
                      type: "image",
                      data: e,
                      mimeType: t
                    }), {
                      content: s,
                      isError: n
                    };
                  }(r, t.mimeType, l(e));
                } catch (e) {
                  throw o = function (e) {
                    if (!(e instanceof Error)) return !1;
                    const t = e.message.toLowerCase();
                    return t.includes("resize") || t.includes("sharp");
                  }(e) ? "resize_error" : "internal_error", e;
                }
              }
              return "error" === t.result.case && t.result.value.error === Nz ? (o = "success", sc(Nz)) : (o = "success", sc(function (e, t = Abe) {
                switch (e.result.case) {
                  case "success":
                    return t(e.result.value.filePath);
                  case "error":
                    return `Failed to generate image, error: ${e.result.value.error}`;
                  case void 0:
                    return "An unknown error occurred.";
                }
              }(t, l)));
            } finally {
              !function (e, t) {
                _be.increment(e, 1, {
                  outcome: t
                });
              }(e, o);
            }
          },
          serializeError: e => {
            const t = e instanceof Yz ? e.clientVisibleErrorMessage : Nbe(e);
            return Tbe(new W.r9({
              result: new W.k4({
                result: {
                  case: "error",
                  value: new W.Ly({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var Xbe = function (e, t, r) {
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
        Zbe = function (e) {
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
      const eSe = (0, pe.h)("agent/tools/generate-video"),
        tSe = (0, te.Pu)("agent.tools.generate_video.execute.finished", {
          description: "Generate video tool execute outcomes",
          labelNames: ["outcome", "mode"]
        }),
        rSe = (0, te.v5)("agent.tools.generate_video.execute.duration_ms", {
          description: "End-to-end generate video execute latency in milliseconds",
          labelNames: ["outcome"]
        }),
        nSe = /\.(jpe?g|png|webp)$/i;
      function sSe(e) {
        return (e.reference_image_paths?.length ?? 0) > 0 ? "reference_to_video" : void 0 !== e.last_frame_path ? "first_last_frame" : void 0 !== e.image_path ? "image_to_video" : "text_to_video";
      }
      const oSe = ys.Yj().trim().min(1, "must not be empty").refine(e => nSe.test(e), "must be a JPEG, PNG, or WebP image (.jpg, .jpeg, .png, or .webp)"),
        iSe = ys.Ik({
          prompt: ys.Yj().optional().describe("Subject, motion, camera, and mood. Optional only for image-to-video."),
          filename: ys.Yj().optional().describe("Optional file name such as 'hero.mp4', without a directory."),
          image_path: oSe.optional().describe("Still image to animate; becomes the first frame."),
          last_frame_path: oSe.optional().describe("Image the clip ends on; becomes the last frame. Set image_path too to fix both ends."),
          reference_image_paths: ys.YO(oSe).max(14).optional().describe("Up to 14 images guiding people, objects, clothing, or settings; re-rendered, not used as frames."),
          duration: ys.ai().int().min(1).max(15).optional().describe("Seconds, 1-15. Default 6."),
          aspect_ratio: ys.k5(["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"]).optional().describe("Image-to-video defaults to the source image's ratio."),
          resolution: ys.k5(["480p", "720p"]).optional().describe('"480p" (default) or "720p".')
        }).strict().superRefine((e, t) => {
          var r;
          "text_to_video" !== (r = sSe(e)) && "reference_to_video" !== r || "" !== (e.prompt?.trim() ?? "") || t.addIssue({
            code: _pe.eq.custom,
            path: ["prompt"],
            message: "prompt is required for text-to-video and reference-to-video"
          });
        });
      function aSe(e) {
        return new L.Dm_({
          tool: {
            case: "generateVideoToolCall",
            value: e
          }
        });
      }
      function cSe(e) {
        return new yS.gl({
          result: {
            case: "error",
            value: new yS.do({
              error: e
            })
          }
        });
      }
      const lSe = e => `Saved the video to: ${e}\nRefer to it by this absolute path.`;
      function uSe(e) {
        const t = Gbe(e ?? "").replace(/\.mp4$/i, "");
        return `${/^[.\s]*$/.test(t) ? (0, Vu.randomUUID)() : t}.mp4`;
      }
      function dSe(e) {
        const t = `${e} No video was generated.`;
        return new Xz(Ez.INVALID_ARGS, {
          clientVisibleErrorMessage: t,
          modelVisibleErrorMessage: t,
          error: t
        });
      }
      const pSe = {
        missing: "Could not find",
        "not-image": "Not an image:",
        unreadable: "Could not read"
      };
      async function mSe(e, t, r) {
        const n = Ebe(r.imagePath, r.privacyMode, "image_path");
        let s = "unreadable";
        try {
          const o = await t.execute(e, new ioe.a2({
              path: r.imagePath,
              toolCallId: r.toolCallId
            })),
            i = "success" === o.result.case ? o.result.value.output : void 0;
          if ("data" === i?.case && i.value.length > 0) return i.value;
          eSe.warn(e, "[generate-video] input image unreadable", {
            imagePath: n,
            readResult: o.result.case
          }), "fileNotFound" === o.result.case ? s = "missing" : "success" === o.result.case && (s = "not-image");
        } catch (t) {
          eSe.warn(e, "[generate-video] input image read failed", {
            imagePath: n,
            error: Ebe(t instanceof Error ? t.message : String(t), r.privacyMode, "read_error")
          });
        }
        if (e.signal.aborted) throw new rW();
        return s;
      }
      function hSe(e) {
        return "error" === e.result.case && e.result.value.error === Nz;
      }
      function fSe(e) {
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
      const gSe = 'Generate a short MP4 video clip with Grok Imagine and save it as a project asset.\n\nSTRICT INVOCATION RULES (must follow):\n- Only use this tool when the user explicitly asks for a video, animation, or clip. Do not generate videos "just to be helpful".\n- This tool produces generated footage: live-action or cinematic scenes, a still brought to life, a character from reference images. It cannot produce designed motion such as motion graphics, kinetic typography, title cards, showreels, UI or product demos, charts, explainers, slideshows, or anything with exact timing, text, or brand assets.\n- Generation can take minutes; call it once per request.\n\nThe inputs select the mode:\n- Image-to-video: `image_path`. The image becomes the first frame; the prompt may be brief.\n- First and last frame: `last_frame_path`. The clip ends exactly on that image. Set `image_path` too to start on one image and end on another; the model animates the motion between them, and the same image for both makes a loop. The prompt may be brief. `last_frame_path` also combines with references.\n- Reference-to-video: `reference_image_paths`. Cite them in the prompt as <IMAGE_0>, <IMAGE_1>, ... If `image_path` is also set, it is <IMAGE_0> and the references start at <IMAGE_1>.\n- Text-to-video: prompt only.\n\nDescribe subject, motion, camera movement, lighting, and mood concretely. Set `duration` and `resolution` only when the user asks.\n';
      function ySe({
        resourceAccessor: e,
        service: t,
        concurrencyLimiter: r,
        promptVersion: n = "latest",
        requestContext: s,
        isReadonly: o,
        clientDisplayGuideline: i,
        formatSuccessMessage: a = lSe
      }) {
        const c = void 0 === i ? gSe : `${gSe}\n${i}\n`;
        return Vz("GENERATE_VIDEO", {
          name: fSe(n),
          contextType: {
            type: "dynamic"
          },
          descriptionGenerator: e => c,
          parameters: iSe,
          execute: iW(iSe, async (n, i, a, c) => {
            const l = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const u = Xbe(l, (0, Ju.VI)(n.withName("generateVideoExecute")), !1),
                d = Date.now(),
                p = sSe(a),
                m = e => {
                  tSe.increment(n, 1, {
                    outcome: e,
                    mode: p
                  }), rSe.histogram(n, Date.now() - d, {
                    outcome: e
                  });
                };
              if (o) return m("readonly_rejected"), cSe(Nz);
              const h = a.prompt ?? "",
                f = new yS.jm({
                  args: new yS.sb({
                    prompt: h,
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
                const n = await i.executeToolCall(u.ctx, aSe(f), c.toolCallId, async n => {
                  const o = s?.env,
                    i = o?.projectFolder || o?.artifactsFolder || o?.workspacePaths[0];
                  if (void 0 === i || "" === i.trim()) throw g = "missing_project_folder", new tW("generate_video needs a workspace/project folder so it has somewhere to save the MP4. Open a folder or run from a workspace, then try again.");
                  const l = c.stateHandler?.getPrivacyMode() ?? Vc.Y.UNSPECIFIED;
                  g = "invalid_input_image";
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
                      const n = await mSe(e, t, {
                        imagePath: r,
                        toolCallId: i,
                        privacyMode: a
                      });
                      if ("string" != typeof n) {
                        if (p += n.length, p > $1) throw dSe(`Input images exceed the ${$1.toLocaleString("en-US")}-byte total limit at ${r}.`);
                        u.push({
                          data: Buffer.from(n).toString("base64"),
                          mimeType: Pbe(r)
                        });
                      } else d[n].push(r);
                    }
                    const m = Object.keys(pSe).filter(e => d[e].length > 0).map(e => `${pSe[e]} ${d[e].join(", ")}.`);
                    if (m.length > 0) throw dSe(m.join(" "));
                    return {
                      image: void 0 === n ? void 0 : u[0],
                      lastFrame: void 0 === s ? void 0 : u[c.length - 1],
                      referenceImages: u.slice(c.length)
                    };
                  }(n, e.get(DG._As), {
                    imagePath: a.image_path,
                    lastFramePath: a.last_frame_path,
                    referenceImagePaths: a.reference_image_paths ?? [],
                    toolCallId: c.toolCallId,
                    privacyMode: l
                  });
                  let m;
                  g = "provider_error", await async function (e, t) {
                    if (t.aborted) throw new rW();
                    const r = e.acquire();
                    let n;
                    const s = new Promise((e, r) => {
                      n = () => r(new rW()), t.addEventListener("abort", n, {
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
                    if (t.aborted) throw e.release(), new rW();
                  }(r, n.signal);
                  try {
                    m = await t(n, {
                      prompt: h,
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
                        video: s,
                        privacyMode: o
                      } = r,
                      i = Buffer.from(s.videoData, "base64"),
                      a = Ebe(n, o, "output_path"),
                      c = await t.execute(e, new qH.hY({
                        path: n,
                        fileBytes: new Uint8Array(i),
                        returnFileContentAfterWrite: !1
                      }));
                    if ("success" === c.result.case) return eSe.info(e, "[generate-video] write success", {
                      outputPath: a,
                      size: i.length
                    }), new yS.gl({
                      result: {
                        case: "success",
                        value: new yS.e4({
                          filePath: n,
                          durationSeconds: s.durationSeconds
                        })
                      }
                    });
                    if ("permissionDenied" === c.result.case && c.result.value.isReadonly) return cSe(Nz);
                    const l = Wbe(c.result, "video");
                    throw eSe.error(e, "[generate-video] write failed", {
                      outputPath: a,
                      error: Ebe(l.detail, o, "write_error")
                    }), l.error;
                  }(n, e.get(DG.Lnu), {
                    outputPath: zbe({
                      projectFolder: i,
                      filename: uSe(a.filename),
                      artifactsFolder: o?.artifactsFolder
                    }),
                    video: m,
                    privacyMode: l
                  });
                }, e => aSe(new yS.jm({
                  ...f,
                  result: e
                })));
                return m(hSe(n) ? "readonly_rejected" : "success"), n;
              } catch (e) {
                throw m(n.signal.aborted || e instanceof rW || e instanceof Error && "AbortError" === e.name ? "aborted" : g), e;
              }
            } catch (e) {
              l.error = e, l.hasError = !0;
            } finally {
              Zbe(l);
            }
          }, aSe(new yS.jm())),
          render: async (e, t, r) => hSe(t) ? sc(Nz) : sc(function (e, t) {
            switch (e.result.case) {
              case "success":
                return t(e.result.value.filePath);
              case "error":
                return `Failed to generate video, error: ${e.result.value.error}`;
              case void 0:
                return "An unknown error occurred.";
            }
          }(t, a)),
          serializeError: e => aSe(new yS.jm({
            result: cSe(e instanceof Yz ? e.clientVisibleErrorMessage : e instanceof Error ? e.message : String(e))
          }))
        });
      }
      const wSe = new Set([".mp4", ".webm"]);
      function vSe(e) {
        return (e.split("/").pop() ?? "").trim();
      }
      function _Se(e) {
        const t = vSe(e).toLowerCase(),
          r = t.lastIndexOf(".");
        return !(r <= 0) && wSe.has(t.slice(r));
      }
      new Set(["image/png", "image/jpeg", "image/gif", "image/webp", "video/mp4", "video/webm"]);
      function bSe(e) {
        let t = e;
        try {
          const r = new URL(e);
          t = r.searchParams.get("absolutePath") ?? r.searchParams.get("path") ?? r.pathname;
        } catch {}
        return _Se(t) ? "recording" : "image";
      }
      const SSe = "\x3c!-- cursor:tour-artifact",
        kSe = /^\s{0,3}(`{3,}|~{3,})/,
        xSe = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
      function ESe(e) {
        return e.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`+([^`]+)`+/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/_([^_]+)_/g, "$1").replace(/~~([^~]+)~~/g, "$1").replace(/<[^>]+>/g, "").trim();
      }
      function ISe(e) {
        return e.toLowerCase().replace(/[^a-z0-9\s-]+/g, "").trim().replace(/\s+/g, "-").replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
      }
      function TSe(e, t) {
        const r = ESe(t).toLowerCase();
        if (0 === r.length) return !1;
        const n = ESe(e).toLowerCase(),
          s = ISe(r),
          o = ISe(n);
        return n === r || o === r || s.length > 0 && o === s;
      }
      function CSe(e) {
        const t = [];
        let r = !1,
          n = "",
          s = 0;
        for (const [o, i] of e.entries()) {
          const e = i.match(kSe);
          if (null !== e) {
            const t = e[1];
            if (void 0 === t) continue;
            const o = t.charAt(0);
            r ? o === n && t.length >= s && i.trim() === t && (r = !1, n = "", s = 0) : (r = !0, n = o, s = t.length);
            continue;
          }
          if (r) continue;
          const a = i.match(xSe);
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
              o = e.match(PSe)?.[1];
            if (void 0 !== o) {
              null === r ? r = o : o.charAt(0) === r.charAt(0) && o.length >= r.length && e.trimEnd() === o && (r = null);
              continue;
            }
            if (null !== r) continue;
            const i = s.match(ASe)?.[2];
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
      const PSe = /^(`{3,}|~{3,})/,
        ASe = /^(#{1,6})\s+(.+)$/;
      function RSe(e, t) {
        const r = t.trim().toLowerCase();
        if (r.length > 0) {
          const t = e.find(e => e.id === r);
          if (void 0 !== t) return t;
        }
        return e.find(e => TSe(e.text, t));
      }
      function MSe(e, t) {
        const r = CSe(e),
          n = RSe(r, t);
        if (void 0 === n) return;
        const s = r.find(e => e.index > n.index && e.depth <= n.depth);
        return {
          headingIndex: n.index,
          endIndex: s?.index ?? e.length
        };
      }
      const JSe = /<([A-Za-z][A-Za-z0-9_-]*)\s+([^>]*?)\s*\/?\s*>(?:\s*<\/\1\s*>)?/gi,
        OSe = /^\s*([^\s:]+?)(?::(\d+)\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?(?:\s+(.+))?\s*$/,
        BSe = /^(`{3,}|~{3,})/,
        DSe = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/,
        qSe = /\[!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\]\(([^)\s]+)[^)]*\)/g,
        NSe = /!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g;
      function FSe(e) {
        const t = e.replace(/[-_]/g, "").toLowerCase();
        return "filediff" === t || "xmlfilediff" === t || "xmldiff" === t;
      }
      function USe(e, t) {
        const r = e.match(new RegExp(`\\b${t}=("([^"]+)"|'([^']+)')`));
        return r?.[2] ?? r?.[3];
      }
      function LSe(e) {
        const t = Number(e);
        return Number.isInteger(t) && t > 0 ? t : void 0;
      }
      function $Se(e) {
        const t = e?.trim().match(/^(\d+)(?:\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?$/),
          r = LSe(t?.[1]),
          n = LSe(t?.[2]);
        return {
          ...(void 0 === r ? {} : {
            startLine: r
          }),
          ...(void 0 === n ? {} : {
            endLine: n
          })
        };
      }