function OG(e) {
        const t = e?.trim().match(/^(\d+)(?:\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?$/),
          r = qG(t?.[1]),
          n = qG(t?.[2]);
        return {
          ...(void 0 === r ? {} : {
            startLine: r
          }),
          ...(void 0 === n ? {} : {
            endLine: n
          })
        };
      }
      function DG(e) {
        const {
          startLine: t,
          endLine: r
        } = OG(e);
        return void 0 === t ? void 0 : {
          startLine: t,
          endLine: r ?? t
        };
      }
      function NG(e) {
        const t = [];
        for (const r of e.matchAll(CG)) {
          if (!BG(r[1] ?? "")) continue;
          const e = r[2] ?? "",
            n = MG(e, "path") ?? MG(e, "file");
          if (void 0 === n || 0 === n.trim().length) continue;
          const s = DG(MG(e, "original")),
            o = DG(MG(e, "modified")),
            i = OG(MG(e, "modified") ?? MG(e, "original")),
            a = qG(MG(e, "startLine")) ?? i.startLine,
            c = qG(MG(e, "endLine")) ?? i.endLine;
          t.push({
            path: n.trim(),
            ...(void 0 === a ? {} : {
              startLine: a
            }),
            ...(void 0 === c ? {} : {
              endLine: c
            }),
            ...(void 0 === s ? {} : {
              original: s
            }),
            ...(void 0 === o ? {} : {
              modified: o
            })
          });
        }
        return t;
      }
      function UG(e) {
        const t = e.trimmedLine.slice(e.fenceSequence.length).trim().split(/\s+/)[0];
        return "diff-ref" === t?.toLowerCase();
      }
      function FG(e) {
        for (let t = e.startLineIndex; t < e.lines.length; t++) {
          const r = (e.lines[t] ?? "").trimStart(),
            n = r.match(PG);
          if (n?.[1] && n[1].charAt(0) === e.openingFenceChar && n[1].length >= e.openingFenceLength && r.trimEnd() === n[1]) return t;
        }
      }
      function $G(e) {
        const t = [];
        for (const r of e.trim().split(/\r?\n/)) {
          const e = r.trim();
          if (0 === e.length || e.startsWith("#")) continue;
          const n = e.match(TG);
          if (null === n || void 0 === n[1] || 0 === n[1].length) continue;
          const s = Number(n[2]),
            o = Number(n[3]);
          t.push({
            path: n[1],
            ...(Number.isInteger(s) && s > 0 ? {
              startLine: s
            } : {}),
            ...(Number.isInteger(o) && o > 0 ? {
              endLine: o
            } : {})
          });
        }
        return t;
      }
      function LG(e) {
        const t = [],
          r = e.replace(JG, (e, r, n, s) => (t.push({
            kind: "recording",
            alt: r.trim(),
            url: s
          }), "")).replace(RG, (e, r, n) => (t.push({
            kind: "image",
            alt: r.trim(),
            url: n
          }), ""));
        return {
          media: t,
          textWithoutMedia: r
        };
      }
      function jG(e, t) {
        let r = t + 1;
        for (; r < e.length && "--\x3e" !== (e[r] ?? "").trim();) r++;
        const n = Math.min(r + 1, e.length);
        try {
          const s = JSON.parse(e.slice(t + 1, r).join("\n"));
          if ("object" == typeof s && null !== s && "path" in s && "string" == typeof s.path) {
            return {
              media: {
                kind: "pendingArtifact",
                alt: "alt" in s && "string" == typeof s.alt ? s.alt : "",
                path: s.path
              },
              nextLineIndex: n
            };
          }
        } catch {}
        return {
          nextLineIndex: n
        };
      }
      function GG(e) {
        return void 0 === e.startLine ? e.path : void 0 === e.endLine || e.endLine === e.startLine ? `${e.path}:${e.startLine}` : `${e.path}:${e.startLine}-${e.endLine}`;
      }
      function zG(e, t) {
        return e.length <= t ? e.join(",") : `${e.slice(0, t).join(",")} +${e.length - t} more`;
      }
      var HG = r(95058),
        WG = r(7795);
      function KG(e) {
        const t = e?.trim() ?? "";
        return t.length > 0 ? t : void 0;
      }
      class VG extends Error {
        constructor(e, t) {
          super(t ?? "PR code tour reads are unavailable in this session."), this.name = "PrCodeTourReadsUnavailableError", this.reason = e;
        }
      }
      var YG = function (e, t, r) {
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
        ZG = function (e) {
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
      const QG = nt.Ik({
        feedback: nt.Yj().optional().describe("Natural-language instructions for regenerating the whole tour, such as 'make it shorter' or 'focus on review risks'. The new tour replaces the one the PR page shows when it finishes. Do not combine with markdown or artifactPath."),
        revisionId: nt.Yj().optional().describe("Revision id from reading the tour. When set, the edit is refused if the tour changed after you read it; read it again and retry."),
        markdown: nt.Yj().optional().describe("Replacement markdown for the whole tour, or the new section body when heading is also set."),
        heading: nt.Yj().optional().describe("Heading text or section id of the target section. With markdown: replace that section only. With artifactPath: attach the media into that file-anchored section (defaults to the last file-anchored section)."),
        artifactPath: nt.Yj().optional().describe("Media artifact to attach as visible, playable step media: an image (png/jpeg/gif/webp) or a recording (.mp4/.webm), given as a workspace artifact path (e.g. /opt/cursor/artifacts/demo.mp4) or an artifact URL this agent owns. The attach fails with an actionable error rather than storing media a reader cannot see."),
        artifactAlt: nt.Yj().optional().describe("Optional alt text for an attached artifact; rendered as the media's caption."),
        sourceRevisionId: nt.Yj().optional().describe("Revision id to seed regeneration from. Ignored for in-place edits."),
        explicitUserPrompt: nt.Yj().optional().describe("Verbatim user prompt that takes effect for tour regeneration, kept distinct from agent-authored feedback."),
        prUrl: nt.Yj().optional().describe("Pull request whose tour to edit, when this agent has more than one.")
      });
      function XG(e) {
        return new ts.Dm_({
          tool: {
            case: "updateOriginPrCodeTourToolCall",
            value: e
          }
        });
      }
      function ez(e) {
        const t = e?.trim() ?? "";
        return t.length > 0 ? t : void 0;
      }
      const tz = e => Ar("UPDATE_PR_CODE_TOUR", {
        name: "UpdatePrCodeTour",
        descriptionGenerator: e => function (e) {
          const t = e.GET_PR_CODE_TOUR?.name;
          return `Edit the code tour shown on this pull request's page, for its current head. Replace the whole markdown, patch one section by heading or section id, attach an image or recording artifact into a file-anchored section, or pass feedback alone to regenerate the tour. ${void 0 === t ? "Pass revisionId from the current tour so a tour that changed in between is not overwritten." : `Read it first with ${t} and pass its revisionId so a tour that changed in between is not overwritten.`} Your edit is what the PR page shows for this head until the pull request is pushed again.`;
        }(e.allTools),
        parameters: QG,
        execute: $r(QG, async (t, r, n, s) => {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = YG(o, (0, d.VI)(t.withName("updatePrCodeTourExecute")), !1),
              a = function (e) {
                const t = KG(e.feedback),
                  r = KG(e.revisionId),
                  n = e.markdown,
                  s = KG(e.heading),
                  o = KG(e.artifactPath),
                  i = KG(e.artifactAlt),
                  a = KG(e.sourceRevisionId);
                if (void 0 !== t && (void 0 !== n || void 0 !== o)) throw new Error("cannot mix feedback with markdown or artifactPath");
                if (void 0 !== n && void 0 !== o) throw new Error("cannot mix markdown with artifactPath");
                const c = void 0 !== r ? {
                  revisionId: r
                } : {};
                if (void 0 !== n && void 0 !== s) return {
                  kind: "patchSection",
                  ...c,
                  heading: s,
                  markdown: n
                };
                if (void 0 !== n) return {
                  kind: "replaceMarkdown",
                  ...c,
                  markdown: n
                };
                if (void 0 !== o) return {
                  kind: "attachArtifact",
                  ...c,
                  artifact: {
                    kind: fG(o),
                    path: o,
                    ...(void 0 !== i ? {
                      alt: i
                    } : {})
                  },
                  ...(void 0 !== s ? {
                    heading: s
                  } : {})
                };
                if (void 0 !== t) return {
                  kind: "regenerate",
                  feedback: t,
                  ...(void 0 !== a ? {
                    sourceRevisionId: a
                  } : {})
                };
                throw new Error("provide feedback, markdown, or artifactPath");
              }(n),
              c = ez(n.prUrl),
              l = ez(n.explicitUserPrompt),
              u = new WG.me({
                feedback: "regenerate" === a.kind ? a.feedback : "",
                toolCallId: s.toolCallId,
                sourceRevisionId: "regenerate" === a.kind ? a.sourceRevisionId : void 0,
                revisionId: "regenerate" === a.kind ? void 0 : a.revisionId,
                markdown: "replaceMarkdown" === a.kind || "patchSection" === a.kind ? a.markdown : void 0,
                heading: "patchSection" === a.kind || "attachArtifact" === a.kind ? a.heading : void 0,
                artifactPath: "attachArtifact" === a.kind ? a.artifact.path : void 0,
                artifactAlt: "attachArtifact" === a.kind ? a.artifact.alt : void 0,
                explicitUserPrompt: "regenerate" === a.kind ? l : void 0,
                prUrl: c
              }),
              p = new WG.Pk({
                args: u,
                result: void 0
              }),
              m = {
                toolCallId: s.toolCallId,
                ...(void 0 !== c ? {
                  prUrl: c
                } : {})
              };
            return r.executeToolCall(i.ctx, XG(p), s.toolCallId, async t => {
              const r = "regenerate" === a.kind ? await e.scheduleRegeneration(t, {
                ...m,
                feedback: a.feedback,
                ...(void 0 !== a.sourceRevisionId ? {
                  sourceRevisionId: a.sourceRevisionId
                } : {}),
                ...(void 0 !== l ? {
                  explicitUserPrompt: l
                } : {})
              }) : await e.applyEdit(t, {
                ...m,
                command: a
              });
              return new WG.Ql({
                result: {
                  case: "success",
                  value: new WG.MN(r)
                }
              });
            }, e => XG(new WG.Pk({
              ...p,
              result: e
            })));
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            ZG(o);
          }
        }, XG(new WG.Pk())),
        render: async (e, t, r) => (0, l.hU)(function (e) {
          switch (e.result.case) {
            case "success":
              return e.result.value.message;
            case "error":
              return `Error updating PR code tour: ${e.result.value.error}`;
            case void 0:
              return "Unknown PR code tour update result";
            default:
              {
                const t = e.result;
                throw new Error(`Unhandled result case: ${String(t)}`);
              }
          }
        }(t)),
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return XG(new WG.Pk({
            result: new WG.Ql({
              result: {
                case: "error",
                value: new WG.Z({
                  error: t
                })
              }
            })
          }));
        }
      });
      var rz = function (e, t, r) {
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
        nz = function (e) {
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
      const sz = nt.Ik({
        sectionId: nt.Yj().optional().describe("Section to read in full: the 'Visible tour section id' from <pr_code_tour_view>, or a section heading. The other sections come back as a one-line outline."),
        headSha: nt.Yj().optional().describe("PR version to read, such as the 'Tour head SHA' from <pr_code_tour_view>. Defaults to the pull request's current head."),
        revisionId: nt.Yj().optional().describe("Revision id from <pr_code_tour_view> or an earlier read of this tour. The read fails if the tour has changed since."),
        prUrl: nt.Yj().optional().describe("Pull request whose tour to read, when this agent has more than one.")
      });
      function oz(e) {
        return new ts.Dm_({
          tool: {
            case: "getOriginPrCodeTourToolCall",
            value: e
          }
        });
      }
      function iz(e) {
        return new HG.Ly({
          result: {
            case: "error",
            value: new HG.CA({
              error: e
            })
          }
        });
      }
      function az(e) {
        const t = e?.trim() ?? "";
        return t.length > 0 ? t : void 0;
      }
      function cz(e) {
        return [`revision_id=${e.revisionId}`, `head_sha=${e.headSha.length > 0 ? e.headSha : "unknown"}`, `is_current_head=${e.isCurrent}`, `source=${e.source}`, ...(e.editedByBcId.length > 0 ? [`edited_by_agent=${e.editedByBcId}`] : []), `updated_at_ms=${e.updatedAtMs}`, ...(e.prUrl.length > 0 ? [`pr=${e.prUrl}`] : [])].join(" ");
      }
      function lz(e, t) {
        if (0 === e.length) return;
        return [`sections${void 0 === t ? "" : ` (each quoted heading is a valid ${t} heading)`}:`, ...e.map(e => `- ${function (e) {
          const t = [`${JSON.stringify(e.heading)} [h${e.level}]`];
          return e.anchors.length > 0 && t.push(`files=${zG(e.anchors.map(GG), 6)}`), e.media.length > 0 && t.push(`media=${zG(e.media.map(e => `${"pendingArtifact" === e.kind ? "pending_artifact" : e.kind}:${JSON.stringify(e.alt)}`), 4)}`), e.description.length > 0 && t.push(`— ${e.description}`), t.join(" ");
        }(e)}`)].join("\n");
      }
      function uz({
        result: e,
        sectionMarkdown: t,
        updateToolName: r
      }) {
        switch (e.result.case) {
          case "success":
            {
              const n = e.result.value.revisions[0];
              if (void 0 === n) return "This pull request has no code tour yet for that version. Tell the reviewer so; do not compose a tour from the diff in its place.";
              const s = function (e) {
                const t = [];
                let r,
                  n = !1,
                  s = !1,
                  o = null,
                  i = 0;
                const a = e => {
                    if (void 0 === r || n) return;
                    const t = vG(e).replace(/\s+/g, " ").trim();
                    if (0 === t.length) return void (n = r.description.length > 0);
                    const s = 0 === r.description.length ? t : `${r.description} ${t}`;
                    if (s.length >= 160) return r.description = `${s.slice(0, 160)}…`, void (n = !0);
                    r.description = s;
                  },
                  c = e.split("\n");
                for (let e = 0; e < c.length; e++) {
                  const l = c[e] ?? "",
                    u = l.trimStart(),
                    d = u.match(PG);
                  if (d?.[1]) {
                    const t = d[1].charAt(0);
                    if (s) t === o && d[1].length >= i && u.trimEnd() === d[1] && (s = !1, o = null, i = 0);else {
                      if (UG({
                        fenceSequence: d[1],
                        trimmedLine: u
                      })) {
                        const n = FG({
                          lines: c,
                          openingFenceChar: t,
                          openingFenceLength: d[1].length,
                          startLineIndex: e + 1
                        });
                        if (void 0 !== n) {
                          r?.anchors.push(...$G(c.slice(e + 1, n).join("\n"))), e = n;
                          continue;
                        }
                      }
                      s = !0, o = t, i = d[1].length;
                    }
                    continue;
                  }
                  if (s) continue;
                  const p = l.match(AG);
                  if (p?.[1] && p[2]) {
                    r = {
                      heading: p[2],
                      level: p[1].length,
                      description: "",
                      anchors: [],
                      media: []
                    }, n = !1, t.push(r);
                    continue;
                  }
                  if (u.trimEnd() === gG) {
                    const {
                      media: t,
                      nextLineIndex: n
                    } = jG(c, e);
                    void 0 !== t && r?.media.push(t), e = n - 1;
                    continue;
                  }
                  const m = NG(l);
                  if (m.length > 0) {
                    r?.anchors.push(...m);
                    continue;
                  }
                  const {
                    media: h,
                    textWithoutMedia: f
                  } = LG(l);
                  h.length > 0 && r?.media.push(...h), a(f);
                }
                return t;
              }(n.markdown);
              return [cz(n), lz(s, r), void 0 !== t ? `section ${JSON.stringify(e.result.value.sectionId)}:\n\n${t}` : n.markdown].filter(e => void 0 !== e).join("\n\n");
            }
          case "error":
            return `Error reading PR code tour: ${e.result.value.error}`;
          case void 0:
            return "Unknown PR code tour read result";
          default:
            {
              const t = e.result;
              throw new Error(`Unhandled result case: ${String(t)}`);
            }
        }
      }
      const dz = e => Ar("GET_PR_CODE_TOUR", {
        name: "GetPrCodeTour",
        descriptionGenerator: e => function (e) {
          const t = e.UPDATE_PR_CODE_TOUR?.name;
          return `Read the code tour shown on this pull request's page. Returns the tour's revision id, head SHA and source, ${void 0 === t ? "an outline of its sections" : `an outline of its sections (each heading is a valid ${t} target)`}, and the full markdown, or just one section when sectionId is set. When the reviewer asks about the tour or 'this section', pass the ids from <pr_code_tour_view>. This is the only way to see the tour the reviewer is reading: read it here rather than rebuilding a tour from the diff. Section media kinds: image and recording render inline for readers.`;
        }(e.allTools),
        parameters: sz,
        execute: $r(sz, async (t, r, n, s) => {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = rz(o, (0, d.VI)(t.withName("getPrCodeTourExecute")), !1),
              a = az(n.revisionId),
              c = az(n.sectionId),
              l = az(n.headSha),
              u = az(n.prUrl),
              p = new HG.pz({
                toolCallId: s.toolCallId,
                revisionId: a,
                sectionId: c,
                headSha: l,
                prUrl: u
              }),
              m = new HG.SQ({
                args: p,
                result: void 0
              });
            return r.executeToolCall(i.ctx, oz(m), s.toolCallId, async t => {
              let r, n;
              try {
                r = await e.readTour(t, {
                  toolCallId: s.toolCallId,
                  ...(void 0 !== u ? {
                    prUrl: u
                  } : {}),
                  ...(void 0 !== l ? {
                    headSha: l
                  } : {})
                });
              } catch (e) {
                if (e instanceof VG) return iz(e.message);
                throw e;
              }
              if (void 0 === r) return new HG.Ly({
                result: {
                  case: "success",
                  value: new HG.vj({
                    revisions: []
                  })
                }
              });
              if (void 0 !== a && a !== r.revisionId) return iz(`The tour changed after revision ${a}; the PR page now shows revision ${r.revisionId}. Read it again without revisionId.`);
              if (void 0 !== c) {
                const e = function (e) {
                  const t = SG(e.source.split("\n")),
                    r = xG(t, e.selector);
                  if (void 0 === r) return;
                  const n = t.find(e => bG(e.text, r.text));
                  return n?.index === r.index || 0 === r.id.length ? r.text : r.id;
                }({
                  source: r.markdown,
                  selector: c
                });
                if (void 0 === e) return iz(`No tour section matches ${JSON.stringify(c)}. Read the tour without sectionId to see its sections.`);
                n = e;
              }
              return new HG.Ly({
                result: {
                  case: "success",
                  value: new HG.vj({
                    revisions: [new HG.R_(r)],
                    ...(void 0 !== n ? {
                      sectionId: n
                    } : {})
                  })
                }
              });
            }, e => oz(new HG.SQ({
              ...m,
              result: e
            })));
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            nz(o);
          }
        }, oz(new HG.SQ())),
        render: async (e, t, r) => {
          const n = "success" === t.result.case ? t.result.value.sectionId : void 0,
            s = void 0 === n || "success" !== t.result.case ? void 0 : function (e) {
              const t = e.source.split("\n"),
                r = EG(t, e.heading);
              return void 0 === r ? void 0 : t.slice(r.headingIndex, r.endIndex).join("\n");
            }({
              source: t.result.value.revisions[0]?.markdown ?? "",
              heading: n
            });
          return (0, l.hU)(uz({
            result: t,
            sectionMarkdown: s,
            updateToolName: r.allTools.UPDATE_PR_CODE_TOUR?.name
          }));
        },
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return oz(new HG.SQ({
            result: iz(t)
          }));
        }
      });
      var pz = r(58544),
        mz = r(59903);
      const hz = new Set([1, 2, 3, 5, 13, 32, 33]);
      function fz(e) {
        return e.toLowerCase().includes("received an empty pattern");
      }
      function gz(e, {
        pattern: t
      } = {}) {
        const r = e.toLowerCase();
        return r.includes("timed out") ? new Br(ir.TIMEOUT, {
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e,
          error: e
        }) : r.includes("is not allowed in a regex") || fz(e) ? new Br(ir.INVALID_ARGS, {
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e,
          error: e
        }) : r.includes("regex parse error") ? new Or(function ({
          errorMessage: e,
          pattern: t
        }) {
          const r = /^error: (.+)$/m.exec(e)?.[1];
          if (void 0 === t || void 0 === r) return e;
          const n = `rg: regex parse error: invalid regex "${t}": ${r}.`;
          if (!/unclosed|unopened|repetition operator missing expression/.test(r)) return n;
          return `${n} Escape special characters such as ( [ { with a backslash to match them literally.`;
        }({
          errorMessage: e,
          pattern: t
        })) : r.includes("path does not exist") || r.includes("unrecognized file type") || r.includes("error parsing glob") || r.includes("filtered out by .cursorignore") || r.includes("ripgrep path not configured") || r.includes("unavailable in api compatibility mode") || function (e) {
          const t = e.matchAll(/\(os error (\d+)\)/gi);
          for (const e of t) {
            const t = Number.parseInt(e[1], 10);
            if (hz.has(t)) return !0;
          }
          return !1;
        }(e) || e === Iw.PS ? new Or(e) : new Error(e);
      }
      var yz = function (e, t, r) {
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
        wz = function (e) {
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
      const vz = (0, p.Pu)("glob.empty_pattern_fallback", {
        description: "Glob retries after an executor rejected the empty-pattern invocation shape",
        labelNames: ["outcome"]
      });
      function _z(e) {
        return new ts.Dm_({
          tool: {
            case: "globToolCall",
            value: e
          }
        });
      }
      const bz = nt.Ik({
          target_directory: nt.Yj().optional().describe("Absolute path to directory to search for files in. If not provided, defaults to Cursor workspace root."),
          glob_pattern: nt.Yj().describe('The glob pattern to match files against.\nPatterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - find all .js files\n\t- "**/node_modules/**" - find all node_modules directories\n\t- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory')
        }),
        Sz = nt.Ik({
          target_directory: nt.Yj().optional().describe("Path to directory to search for files in. If not provided, defaults to Cursor workspace roots."),
          glob_pattern: nt.Yj().describe('The glob pattern to match files against.\nPatterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - find all .js files\n\t- "**/node_modules/**" - find all node_modules directories\n\t- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory\n')
        });
      const kz = 5e3;
      function Iz(e) {
        if ("error" === e.result.case) return new pz.g1({
          result: {
            case: "error",
            value: {
              error: e.result.value.error
            }
          }
        });
        if ("success" !== e.result.case) return new pz.g1({
          result: {
            case: void 0,
            value: void 0
          }
        });
        const t = e.result.value;
        if (0 === Object.keys(t.workspaceResults).length) return new pz.g1({
          result: {
            case: void 0,
            value: void 0
          }
        });
        const r = void 0 !== t.path && "" !== t.path,
          n = [];
        let s = 0,
          o = !1,
          i = !1,
          a = !1;
        for (const [e, c] of Object.entries(t.workspaceResults)) {
          if ("files" !== c.result.case) continue;
          a = !0;
          const l = c.result.value;
          let u = l.files;
          if (r) {
            const r = (0, Ss.isAbsolute)(t.path) ? t.path : (0, Ss.resolve)(e, t.path);
            u = l.files.map(t => {
              const n = (0, Ss.resolve)(e, t);
              return (0, Ss.relative)(r, n) || (0, Ss.basename)(n);
            });
          }
          n.push(...u), s += l.totalFiles, o = o || l.clientTruncated, i = i || l.ripgrepTruncated;
        }
        if (!a) return new pz.g1({
          result: {
            case: void 0,
            value: void 0
          }
        });
        const c = new pz.wJ({
          pattern: t.pattern,
          path: t.path,
          files: n,
          totalFiles: s,
          clientTruncated: o,
          ripgrepTruncated: i
        });
        return new pz.g1({
          result: {
            case: "success",
            value: c
          }
        });
      }