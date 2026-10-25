function zJe(e) {
        const {
          startLine: t,
          endLine: r
        } = JJe(e);
        return void 0 === t ? void 0 : {
          startLine: t,
          endLine: r ?? t
        };
      }
      function HJe(e) {
        const t = [];
        for (const r of e.matchAll(DJe)) {
          if (!$Je(r[1] ?? "")) continue;
          const e = r[2] ?? "",
            n = qJe(e, "path") ?? qJe(e, "file");
          if (void 0 === n || 0 === n.trim().length) continue;
          const o = zJe(qJe(e, "original")),
            s = zJe(qJe(e, "modified")),
            i = JJe(qJe(e, "modified") ?? qJe(e, "original")),
            a = jJe(qJe(e, "startLine")) ?? i.startLine,
            l = jJe(qJe(e, "endLine")) ?? i.endLine;
          t.push({
            path: n.trim(),
            ...(void 0 === a ? {} : {
              startLine: a
            }),
            ...(void 0 === l ? {} : {
              endLine: l
            }),
            ...(void 0 === o ? {} : {
              original: o
            }),
            ...(void 0 === s ? {} : {
              modified: s
            })
          });
        }
        return t;
      }
      function WJe(e) {
        const t = e.trimmedLine.slice(e.fenceSequence.length).trim().split(/\s+/)[0];
        return "diff-ref" === t?.toLowerCase();
      }
      function GJe(e) {
        for (let t = e.startLineIndex; t < e.lines.length; t++) {
          const r = (e.lines[t] ?? "").trimStart(),
            n = r.match(FJe);
          if (n?.[1] && n[1].charAt(0) === e.openingFenceChar && n[1].length >= e.openingFenceLength && r.trimEnd() === n[1]) return t;
        }
      }
      function YJe(e) {
        const t = [];
        for (const r of e.trim().split(/\r?\n/)) {
          const e = r.trim();
          if (0 === e.length || e.startsWith("#")) continue;
          const n = e.match(NJe);
          if (null === n || void 0 === n[1] || 0 === n[1].length) continue;
          const o = Number(n[2]),
            s = Number(n[3]);
          t.push({
            path: n[1],
            ...(Number.isInteger(o) && o > 0 ? {
              startLine: o
            } : {}),
            ...(Number.isInteger(s) && s > 0 ? {
              endLine: s
            } : {})
          });
        }
        return t;
      }
      function VJe(e) {
        const t = [],
          r = e.replace(UJe, (e, r, n, o) => (t.push({
            kind: "recording",
            alt: r.trim(),
            url: o
          }), "")).replace(BJe, (e, r, n) => (t.push({
            kind: "image",
            alt: r.trim(),
            url: n
          }), ""));
        return {
          media: t,
          textWithoutMedia: r
        };
      }
      function KJe(e, t) {
        let r = t + 1;
        for (; r < e.length && "--\x3e" !== (e[r] ?? "").trim();) r++;
        const n = Math.min(r + 1, e.length);
        try {
          const o = JSON.parse(e.slice(t + 1, r).join("\n"));
          if ("object" == typeof o && null !== o && "path" in o && "string" == typeof o.path) {
            return {
              media: {
                kind: "pendingArtifact",
                alt: "alt" in o && "string" == typeof o.alt ? o.alt : "",
                path: o.path
              },
              nextLineIndex: n
            };
          }
        } catch {}
        return {
          nextLineIndex: n
        };
      }
      function ZJe(e) {
        return void 0 === e.startLine ? e.path : void 0 === e.endLine || e.endLine === e.startLine ? `${e.path}:${e.startLine}` : `${e.path}:${e.startLine}-${e.endLine}`;
      }
      function XJe(e, t) {
        return e.length <= t ? e.join(",") : `${e.slice(0, t).join(",")} +${e.length - t} more`;
      }
      function QJe(e) {
        const t = e?.trim() ?? "";
        return t.length > 0 ? t : void 0;
      }
      class eze extends Error {
        constructor(e, t) {
          super(t ?? "PR code tour reads are unavailable in this session."), this.name = "PrCodeTourReadsUnavailableError", this.reason = e;
        }
      }
      var tze = function (e, t, r) {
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
        rze = function (e) {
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
      const nze = ys.Ik({
        feedback: ys.Yj().optional().describe("Natural-language instructions for regenerating the whole tour, such as 'make it shorter' or 'focus on review risks'. The new tour replaces the one the PR page shows when it finishes. Do not combine with markdown or artifactPath."),
        revisionId: ys.Yj().optional().describe("Revision id from reading the tour. When set, the edit is refused if the tour changed after you read it; read it again and retry."),
        markdown: ys.Yj().optional().describe("Replacement markdown for the whole tour, or the new section body when heading is also set."),
        heading: ys.Yj().optional().describe("Heading text or section id of the target section. With markdown: replace that section only. With artifactPath: attach the media into that file-anchored section (defaults to the last file-anchored section)."),
        artifactPath: ys.Yj().optional().describe("Media artifact to attach as visible, playable step media: an image (png/jpeg/gif/webp) or a recording (.mp4/.webm), given as a workspace artifact path (e.g. /opt/cursor/artifacts/demo.mp4) or an artifact URL this agent owns. The attach fails with an actionable error rather than storing media a reader cannot see."),
        artifactAlt: ys.Yj().optional().describe("Optional alt text for an attached artifact; rendered as the media's caption."),
        sourceRevisionId: ys.Yj().optional().describe("Revision id to seed regeneration from. Ignored for in-place edits."),
        explicitUserPrompt: ys.Yj().optional().describe("Verbatim user prompt that takes effect for tour regeneration, kept distinct from agent-authored feedback."),
        prUrl: ys.Yj().optional().describe("Pull request whose tour to edit, when this agent has more than one.")
      });
      function oze(e) {
        return new X.Dm_({
          tool: {
            case: "updateOriginPrCodeTourToolCall",
            value: e
          }
        });
      }
      function sze(e) {
        const t = e?.trim() ?? "";
        return t.length > 0 ? t : void 0;
      }
      const ize = e => OY("UPDATE_PR_CODE_TOUR", {
        name: "UpdatePrCodeTour",
        descriptionGenerator: e => function (e) {
          const t = e.GET_PR_CODE_TOUR?.name;
          return `Edit the code tour shown on this pull request's page, for its current head. Replace the whole markdown, patch one section by heading or section id, attach an image or recording artifact into a file-anchored section, or pass feedback alone to regenerate the tour. ${void 0 === t ? "Pass revisionId from the current tour so a tour that changed in between is not overwritten." : `Read it first with ${t} and pass its revisionId so a tour that changed in between is not overwritten.`} Your edit is what the PR page shows for this head until the pull request is pushed again.`;
        }(e.allTools),
        parameters: nze,
        execute: zY(nze, async (t, r, n, o) => {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = tze(s, (0, ph.VI)(t.withName("updatePrCodeTourExecute")), !1),
              a = function (e) {
                const t = QJe(e.feedback),
                  r = QJe(e.revisionId),
                  n = e.markdown,
                  o = QJe(e.heading),
                  s = QJe(e.artifactPath),
                  i = QJe(e.artifactAlt),
                  a = QJe(e.sourceRevisionId);
                if (void 0 !== t && (void 0 !== n || void 0 !== s)) throw new Error("cannot mix feedback with markdown or artifactPath");
                if (void 0 !== n && void 0 !== s) throw new Error("cannot mix markdown with artifactPath");
                const l = void 0 !== r ? {
                  revisionId: r
                } : {};
                if (void 0 !== n && void 0 !== o) return {
                  kind: "patchSection",
                  ...l,
                  heading: o,
                  markdown: n
                };
                if (void 0 !== n) return {
                  kind: "replaceMarkdown",
                  ...l,
                  markdown: n
                };
                if (void 0 !== s) return {
                  kind: "attachArtifact",
                  ...l,
                  artifact: {
                    kind: SJe(s),
                    path: s,
                    ...(void 0 !== i ? {
                      alt: i
                    } : {})
                  },
                  ...(void 0 !== o ? {
                    heading: o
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
              l = sze(n.prUrl),
              c = sze(n.explicitUserPrompt),
              u = new n$.me({
                feedback: "regenerate" === a.kind ? a.feedback : "",
                toolCallId: o.toolCallId,
                sourceRevisionId: "regenerate" === a.kind ? a.sourceRevisionId : void 0,
                revisionId: "regenerate" === a.kind ? void 0 : a.revisionId,
                markdown: "replaceMarkdown" === a.kind || "patchSection" === a.kind ? a.markdown : void 0,
                heading: "patchSection" === a.kind || "attachArtifact" === a.kind ? a.heading : void 0,
                artifactPath: "attachArtifact" === a.kind ? a.artifact.path : void 0,
                artifactAlt: "attachArtifact" === a.kind ? a.artifact.alt : void 0,
                explicitUserPrompt: "regenerate" === a.kind ? c : void 0,
                prUrl: l
              }),
              d = new n$.Pk({
                args: u,
                result: void 0
              }),
              p = {
                toolCallId: o.toolCallId,
                ...(void 0 !== l ? {
                  prUrl: l
                } : {})
              };
            return r.executeToolCall(i.ctx, oze(d), o.toolCallId, async t => {
              const r = "regenerate" === a.kind ? await e.scheduleRegeneration(t, {
                ...p,
                feedback: a.feedback,
                ...(void 0 !== a.sourceRevisionId ? {
                  sourceRevisionId: a.sourceRevisionId
                } : {}),
                ...(void 0 !== c ? {
                  explicitUserPrompt: c
                } : {})
              }) : await e.applyEdit(t, {
                ...p,
                command: a
              });
              return new n$.Ql({
                result: {
                  case: "success",
                  value: new n$.MN(r)
                }
              });
            }, e => oze(new n$.Pk({
              ...d,
              result: e
            })));
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            rze(s);
          }
        }, oze(new n$.Pk())),
        render: async (e, t, r) => $c(function (e) {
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
          return oze(new n$.Pk({
            result: new n$.Ql({
              result: {
                case: "error",
                value: new n$.Z({
                  error: t
                })
              }
            })
          }));
        }
      });
      var aze = function (e, t, r) {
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
        lze = function (e) {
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
      const cze = ys.Ik({
        sectionId: ys.Yj().optional().describe("Section to read in full: the 'Visible tour section id' from <pr_code_tour_view>, or a section heading. The other sections come back as a one-line outline."),
        headSha: ys.Yj().optional().describe("PR version to read, such as the 'Tour head SHA' from <pr_code_tour_view>. Defaults to the pull request's current head."),
        revisionId: ys.Yj().optional().describe("Revision id from <pr_code_tour_view> or an earlier read of this tour. The read fails if the tour has changed since."),
        prUrl: ys.Yj().optional().describe("Pull request whose tour to read, when this agent has more than one.")
      });
      function uze(e) {
        return new X.Dm_({
          tool: {
            case: "getOriginPrCodeTourToolCall",
            value: e
          }
        });
      }
      function dze(e) {
        return new ST.Ly({
          result: {
            case: "error",
            value: new ST.CA({
              error: e
            })
          }
        });
      }
      function pze(e) {
        const t = e?.trim() ?? "";
        return t.length > 0 ? t : void 0;
      }
      function hze(e) {
        return [`revision_id=${e.revisionId}`, `head_sha=${e.headSha.length > 0 ? e.headSha : "unknown"}`, `is_current_head=${e.isCurrent}`, `source=${e.source}`, ...(e.editedByBcId.length > 0 ? [`edited_by_agent=${e.editedByBcId}`] : []), `updated_at_ms=${e.updatedAtMs}`, ...(e.prUrl.length > 0 ? [`pr=${e.prUrl}`] : [])].join(" ");
      }
      function mze(e, t) {
        if (0 === e.length) return;
        return [`sections${void 0 === t ? "" : ` (each quoted heading is a valid ${t} heading)`}:`, ...e.map(e => `- ${function (e) {
          const t = [`${JSON.stringify(e.heading)} [h${e.level}]`];
          return e.anchors.length > 0 && t.push(`files=${XJe(e.anchors.map(ZJe), 6)}`), e.media.length > 0 && t.push(`media=${XJe(e.media.map(e => `${"pendingArtifact" === e.kind ? "pending_artifact" : e.kind}:${JSON.stringify(e.alt)}`), 4)}`), e.description.length > 0 && t.push(`— ${e.description}`), t.join(" ");
        }(e)}`)].join("\n");
      }
      function fze({
        result: e,
        sectionMarkdown: t,
        updateToolName: r
      }) {
        switch (e.result.case) {
          case "success":
            {
              const n = e.result.value.revisions[0];
              if (void 0 === n) return "This pull request has no code tour yet for that version. Tell the reviewer so; do not compose a tour from the diff in its place.";
              const o = function (e) {
                const t = [];
                let r,
                  n = !1,
                  o = !1,
                  s = null,
                  i = 0;
                const a = e => {
                    if (void 0 === r || n) return;
                    const t = EJe(e).replace(/\s+/g, " ").trim();
                    if (0 === t.length) return void (n = r.description.length > 0);
                    const o = 0 === r.description.length ? t : `${r.description} ${t}`;
                    if (o.length >= 160) return r.description = `${o.slice(0, 160)}…`, void (n = !0);
                    r.description = o;
                  },
                  l = e.split("\n");
                for (let e = 0; e < l.length; e++) {
                  const c = l[e] ?? "",
                    u = c.trimStart(),
                    d = u.match(FJe);
                  if (d?.[1]) {
                    const t = d[1].charAt(0);
                    if (o) t === s && d[1].length >= i && u.trimEnd() === d[1] && (o = !1, s = null, i = 0);else {
                      if (WJe({
                        fenceSequence: d[1],
                        trimmedLine: u
                      })) {
                        const n = GJe({
                          lines: l,
                          openingFenceChar: t,
                          openingFenceLength: d[1].length,
                          startLineIndex: e + 1
                        });
                        if (void 0 !== n) {
                          r?.anchors.push(...YJe(l.slice(e + 1, n).join("\n"))), e = n;
                          continue;
                        }
                      }
                      o = !0, s = t, i = d[1].length;
                    }
                    continue;
                  }
                  if (o) continue;
                  const p = c.match(LJe);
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
                  if (u.trimEnd() === xJe) {
                    const {
                      media: t,
                      nextLineIndex: n
                    } = KJe(l, e);
                    void 0 !== t && r?.media.push(t), e = n - 1;
                    continue;
                  }
                  const h = HJe(c);
                  if (h.length > 0) {
                    r?.anchors.push(...h);
                    continue;
                  }
                  const {
                    media: m,
                    textWithoutMedia: f
                  } = VJe(c);
                  m.length > 0 && r?.media.push(...m), a(f);
                }
                return t;
              }(n.markdown);
              return [hze(n), mze(o, r), void 0 !== t ? `section ${JSON.stringify(e.result.value.sectionId)}:\n\n${t}` : n.markdown].filter(e => void 0 !== e).join("\n\n");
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
      const gze = e => OY("GET_PR_CODE_TOUR", {
          name: "GetPrCodeTour",
          descriptionGenerator: e => function (e) {
            const t = e.UPDATE_PR_CODE_TOUR?.name;
            return `Read the code tour shown on this pull request's page. Returns the tour's revision id, head SHA and source, ${void 0 === t ? "an outline of its sections" : `an outline of its sections (each heading is a valid ${t} target)`}, and the full markdown, or just one section when sectionId is set. When the reviewer asks about the tour or 'this section', pass the ids from <pr_code_tour_view>. This is the only way to see the tour the reviewer is reading: read it here rather than rebuilding a tour from the diff. Section media kinds: image and recording render inline for readers.`;
          }(e.allTools),
          parameters: cze,
          execute: zY(cze, async (t, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = aze(s, (0, ph.VI)(t.withName("getPrCodeTourExecute")), !1),
                a = pze(n.revisionId),
                l = pze(n.sectionId),
                c = pze(n.headSha),
                u = pze(n.prUrl),
                d = new ST.pz({
                  toolCallId: o.toolCallId,
                  revisionId: a,
                  sectionId: l,
                  headSha: c,
                  prUrl: u
                }),
                p = new ST.SQ({
                  args: d,
                  result: void 0
                });
              return r.executeToolCall(i.ctx, uze(p), o.toolCallId, async t => {
                let r, n;
                try {
                  r = await e.readTour(t, {
                    toolCallId: o.toolCallId,
                    ...(void 0 !== u ? {
                      prUrl: u
                    } : {}),
                    ...(void 0 !== c ? {
                      headSha: c
                    } : {})
                  });
                } catch (e) {
                  if (e instanceof eze) return dze(e.message);
                  throw e;
                }
                if (void 0 === r) return new ST.Ly({
                  result: {
                    case: "success",
                    value: new ST.vj({
                      revisions: []
                    })
                  }
                });
                if (void 0 !== a && a !== r.revisionId) return dze(`The tour changed after revision ${a}; the PR page now shows revision ${r.revisionId}. Read it again without revisionId.`);
                if (void 0 !== l) {
                  const e = function (e) {
                    const t = AJe(e.source.split("\n")),
                      r = RJe(t, e.selector);
                    if (void 0 === r) return;
                    const n = t.find(e => IJe(e.text, r.text));
                    return n?.index === r.index || 0 === r.id.length ? r.text : r.id;
                  }({
                    source: r.markdown,
                    selector: l
                  });
                  if (void 0 === e) return dze(`No tour section matches ${JSON.stringify(l)}. Read the tour without sectionId to see its sections.`);
                  n = e;
                }
                return new ST.Ly({
                  result: {
                    case: "success",
                    value: new ST.vj({
                      revisions: [new ST.R_(r)],
                      ...(void 0 !== n ? {
                        sectionId: n
                      } : {})
                    })
                  }
                });
              }, e => uze(new ST.SQ({
                ...p,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              lze(s);
            }
          }, uze(new ST.SQ())),
          render: async (e, t, r) => {
            const n = "success" === t.result.case ? t.result.value.sectionId : void 0,
              o = void 0 === n || "success" !== t.result.case ? void 0 : function (e) {
                const t = e.source.split("\n"),
                  r = OJe(t, e.heading);
                return void 0 === r ? void 0 : t.slice(r.headingIndex, r.endIndex).join("\n");
              }({
                source: t.result.value.revisions[0]?.markdown ?? "",
                heading: n
              });
            return $c(fze({
              result: t,
              sectionMarkdown: o,
              updateToolName: r.allTools.UPDATE_PR_CODE_TOUR?.name
            }));
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return uze(new ST.SQ({
              result: dze(t)
            }));
          }
        }),
        yze = new Set([1, 2, 3, 5, 13, 32, 33]);
      function vze(e) {
        return e.toLowerCase().includes("received an empty pattern");
      }
      function wze(e, {
        pattern: t
      } = {}) {
        const r = e.toLowerCase();
        return r.includes("timed out") ? new FY(cY.TIMEOUT, {
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e,
          error: e
        }) : r.includes("is not allowed in a regex") || vze(e) ? new FY(cY.INVALID_ARGS, {
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e,
          error: e
        }) : r.includes("regex parse error") ? new BY(function ({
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
            if (yze.has(t)) return !0;
          }
          return !1;
        }(e) || e === P8.PS ? new BY(e) : new Error(e);
      }
      var bze = function (e, t, r) {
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
        _ze = function (e) {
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
      const Sze = (0, et.Pu)("glob.empty_pattern_fallback", {
        description: "Glob retries after an executor rejected the empty-pattern invocation shape",
        labelNames: ["outcome"]
      });
      function xze(e) {
        return new X.Dm_({
          tool: {
            case: "globToolCall",
            value: e
          }
        });
      }
      const kze = ys.Ik({
          target_directory: ys.Yj().optional().describe("Absolute path to directory to search for files in. If not provided, defaults to Cursor workspace root."),
          glob_pattern: ys.Yj().describe('The glob pattern to match files against.\nPatterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - find all .js files\n\t- "**/node_modules/**" - find all node_modules directories\n\t- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory')
        }),
        Tze = ys.Ik({
          target_directory: ys.Yj().optional().describe("Path to directory to search for files in. If not provided, defaults to Cursor workspace roots."),
          glob_pattern: ys.Yj().describe('The glob pattern to match files against.\nPatterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - find all .js files\n\t- "**/node_modules/**" - find all node_modules directories\n\t- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory\n')
        });
      const Eze = 5e3;
      function Cze(e) {
        if ("error" === e.result.case) return new NT.g1({
          result: {
            case: "error",
            value: {
              error: e.result.value.error
            }
          }
        });
        if ("success" !== e.result.case) return new NT.g1({
          result: {
            case: void 0,
            value: void 0
          }
        });
        const t = e.result.value;
        if (0 === Object.keys(t.workspaceResults).length) return new NT.g1({
          result: {
            case: void 0,
            value: void 0
          }
        });
        const r = void 0 !== t.path && "" !== t.path,
          n = [];
        let o = 0,
          s = !1,
          i = !1,
          a = !1;
        for (const [e, l] of Object.entries(t.workspaceResults)) {
          if ("files" !== l.result.case) continue;
          a = !0;
          const c = l.result.value;
          let u = c.files;
          if (r) {
            const r = (0, xn.isAbsolute)(t.path) ? t.path : (0, xn.resolve)(e, t.path);
            u = c.files.map(t => {
              const n = (0, xn.resolve)(e, t);
              return (0, xn.relative)(r, n) || (0, xn.basename)(n);
            });
          }
          n.push(...u), o += c.totalFiles, s = s || c.clientTruncated, i = i || c.ripgrepTruncated;
        }
        if (!a) return new NT.g1({
          result: {
            case: void 0,
            value: void 0
          }
        });
        const l = new NT.wJ({
          pattern: t.pattern,
          path: t.path,
          files: n,
          totalFiles: o,
          clientTruncated: s,
          ripgrepTruncated: i
        });
        return new NT.g1({
          result: {
            case: "success",
            value: l
          }
        });
      }