const p = [],
          h = [],
          m = [],
          f = [],
          g = [],
          y = [],
          v = [],
          w = performance.now(),
          b = performance.now();
        let _;
        if (t.invocationContext) {
          const n = t.invocationContext;
          if ("blobId" === n.data.case) {
            if (!r) throw new Error("Blob store is required to hydrate invocation context blob");
            const t = await r.getBlob(e, n.data.value);
            if (!t) throw new Error("Invocation context blob not found");
            _ = ee.yz.fromBinary(t);
          } else _ = n;
        }
        if (_) {
          const e = _;
          if ("slackThread" === e.data.case) {
            const t = e.data.value,
              r = void 0 !== t.channelName && t.channelName.length > 0 || void 0 !== t.channelPurpose && t.channelPurpose.length > 0 || void 0 !== t.channelTopic && t.channelTopic.length > 0,
              n = void 0 !== t.thread && t.thread.length > 0;
            let o = "<slack_context>\n";
            r && (o += "<slack_channel>\n", void 0 !== t.channelName && t.channelName.length > 0 && (o += `Channel: #${t.channelName}\n`), void 0 !== t.channelPurpose && t.channelPurpose.length > 0 && (o += `Channel purpose: ${t.channelPurpose}\n`), void 0 !== t.channelTopic && t.channelTopic.length > 0 && (o += `Channel topic: ${t.channelTopic}\n`), o += "</slack_channel>\n");
            const s = function (e, t, r) {
              const n = e?.trim(),
                o = t?.trim();
              if (!(void 0 !== n && 0 !== n.length || void 0 !== o && 0 !== o.length)) return;
              const s = r?.trim(),
                i = void 0 !== s && s.length > 0 ? ` (${s})` : "";
              return void 0 !== n && n.length > 0 && void 0 !== o && o.length > 0 ? `The current message is being sent by ${n} (${o})${i}` : `The current message is being sent by ${void 0 !== n && n.length > 0 ? n : o}${i}`;
            }(t.senderName, t.senderId, t.senderType);
            (n || void 0 !== s) && (o += "<slack_thread>\n", n && (o += `The user shared the following Slack thread for additional context\n${t.thread}\n`), void 0 !== s && (o += `${s}\n`), o += "</slack_thread>\n"), o += "</slack_context>", p.push({
              type: "text",
              text: o
            });
          } else if ("microsoftTeamsThread" === e.data.case) {
            const t = e.data.value,
              r = void 0 !== t.channelName && t.channelName.length > 0 || void 0 !== t.channelDescription && t.channelDescription.length > 0 || void 0 !== t.teamName && t.teamName.length > 0 || void 0 !== t.teamDescription && t.teamDescription.length > 0,
              n = void 0 !== t.thread && t.thread.length > 0;
            let o = "<microsoft_teams_context>\n";
            r && (o += "<microsoft_teams_channel>\n", void 0 !== t.teamName && t.teamName.length > 0 && (o += `Team: ${t.teamName}\n`), void 0 !== t.teamDescription && t.teamDescription.length > 0 && (o += `Team description: ${t.teamDescription}\n`), void 0 !== t.channelName && t.channelName.length > 0 && (o += `Channel: #${t.channelName}\n`), void 0 !== t.channelDescription && t.channelDescription.length > 0 && (o += `Channel description: ${t.channelDescription}\n`), o += "</microsoft_teams_channel>\n"), n && (o += `<microsoft_teams_thread>\nThe user shared the following Microsoft Teams thread for additional context\n${t.thread}\n</microsoft_teams_thread>\n`), o += "</microsoft_teams_context>", p.push({
              type: "text",
              text: o
            });
          } else if ("githubPr" === e.data.case) {
            const t = e.data.value;
            p.push({
              type: "text",
              text: `<github_pr_context>\nHere is the context of the Pull Request you are working on:\nPR Title: ${t.title}${"" !== t.description ? `\nPR Description:\n${t.description}` : ""}${"" !== t.comments ? `\nRecent PR Comments/Reviews:\n${t.comments}` : ""}${void 0 !== t.ciFailures && "" !== t.ciFailures ? `\nPossibly Relevant CI Failures:\n${t.ciFailures}` : ""}${UK(t.codeTourView, d?.prCodeTourToolName)}\n</github_pr_context>`
            });
          } else if ("ideState" === e.data.case) {
            const t = e.data.value;
            let r = t.recentlyViewedFiles,
              o = t.visibleFiles;
            n.enableTerminalFiles || (r = r.filter(e => null === (0, _K.fg)(e.path)), o = o.filter(e => null === (0, _K.fg)(e.path)));
            let s = "";
            if (r.length > 0) {
              s = "Recently viewed files (recent at the top, oldest at the bottom):\n";
              const e = [...r].reverse();
              for (const t of e) s += `- ${t.path}`, -1 !== t.totalLines && (s += ` (total lines: ${t.totalLines})`), t.activeCommand && n.enableTerminalFiles && (s += ` (active command: ${t.activeCommand})`), s += "\n";
              s += "\n";
            }
            let i = "";
            if (0 === o.length) i = "User currently doesn't have any open files in their IDE.\n";else {
              i = "Files that are currently open and visible in the user's IDE:\n";
              for (const e of o) {
                i += `- ${e.path}`;
                const t = -1 !== e.totalLines;
                void 0 !== e.cursorPosition ? i += t ? ` (currently focused file, cursor is on line ${e.cursorPosition.line}, total lines: ${e.totalLines})` : ` (currently focused file, cursor is on line ${e.cursorPosition.line})` : t && (i += ` (total lines: ${e.totalLines})`), e.activeCommand && n.enableTerminalFiles && (i += ` (active command: ${e.activeCommand})`), i += "\n";
              }
            }
            let a = "";
            const l = t.currentlyViewedPrs;
            if (l && l.length > 0) {
              a = 1 === l.length ? "\nCurrently viewing Pull Request:\n" : "\nCurrently viewing Pull Requests:\n";
              for (const e of l) if (void 0 !== e.number) {
                if (a += `PR #${e.number}`, e.title && (a += `: ${e.title}`), a += "\n", e.url && (a += `- URL: ${e.url}\n`), e.summaryJson) try {
                  const t = JSON.parse(e.summaryJson),
                    r = t.headRef?.trim(),
                    n = t.baseRef?.trim();
                  r && (a += `- Branch: ${r}${n ? ` → ${n}` : ""}\n`);
                } catch {}
                if (e.description) {
                  const t = 500;
                  if (e.description.length > t) {
                    a += `- Description: ${e.description.slice(0, t)}... (truncated, full description in summary.json)\n`;
                  } else a += `- Description: ${e.description}\n`;
                }
                if (e.folderPath && (a += `- Some additional details about the PR are available in the folder ${e.folderPath}\n`, a += "  - Contents:\n", a += "    - all.diff: Complete diff of all files in one file\n", a += "    - diffs/: Individual diff files if you need to read specific files\n", a += "    - summary.json: Metadata about the PR and changed files\n", a += "    - comments.json: Review comments on the PR\n", e.summaryJson)) try {
                  const t = JSON.parse(e.summaryJson),
                    r = t.totalDiffSizeChars ?? t.totalDiffSizeBytes;
                  a += `- Summary: ${t.totalFiles} files, ${t.totalDiffLines} lines, ${r} chars\n`, a += "- Files changed:\n";
                  for (const e of t.files || []) {
                    const t = e.diffFileName || `${e.path.replace(/\//g, "__")}.diff`,
                      r = e.diffSizeChars ?? e.diffSizeBytes,
                      n = e.originalSizeChars ?? e.originalSizeBytes;
                    a += `  - ${e.path} (diff: diffs/${t})\n`, a += `    ${e.status}, ${e.diffLines} diff lines, ${r} diff chars`, void 0 !== n && (a += `, ${n} original chars`), a += "\n";
                  }
                } catch {
                  a += "- Read summary.json for file list and diff sizes.\n";
                }
              }
            }
            p.push({
              type: "text",
              text: `<open_and_recently_viewed_files>\n${s}${i}${a}\nNote: these files may or may not be relevant to the current conversation. Use the read file tool if you need to get the contents of some of them.\n</open_and_recently_viewed_files>`
            });
          }
        }
        if (n.enableAgentNotes && (o.conversationNotesListing || o.sharedNotesListing)) {
          if (!(!0 === n.featureFlags?.metaAgentNotes)) {
            const e = ["<agent_notes>\nAgent notes for this conversation:\n"];
            o.conversationNotesListing && e.push(`\nConversation notes:\n${o.conversationNotesListing}\n`), o.sharedNotesListing && e.push(`\nShared notes:\n${o.sharedNotesListing}\n`), e.push("</agent_notes>"), p.push({
              type: "text",
              text: e.join("")
            });
          }
        }
        const S = _?.data.case ?? "none";
        vve.histogram(e, performance.now() - b, {
          kind: S
        });
        const x = performance.now(),
          k = t.selectedImages.length > 0,
          T = t.selectedVideos.length > 0,
          E = t.selectedDocuments.length > 0,
          C = Promise.all(t.selectedImages.map(async (t, i) => {
            let a, l, c, u;
            if ("data" === t.dataOrBlobId?.case) l = t.dataOrBlobId.value, a = await ut(l), await r.setBlob(e, a, l), c = new ee.d({
              ...t,
              dataOrBlobId: {
                case: "blobId",
                value: new Uint8Array(a)
              }
            });else if ("blobId" === t.dataOrBlobId?.case) {
              if (a = t.dataOrBlobId.value, l = await r.getBlob(e, a), !l) throw new Error("Image not found");
              c = t;
            } else if ("blobIdWithData" === t.dataOrBlobId?.case) {
              const n = t.dataOrBlobId.value;
              a = n.blobId, l = n.data, await r.setBlobLocallyOnly(e, a, l), c = new ee.d({
                ...t,
                dataOrBlobId: {
                  case: "blobId",
                  value: new Uint8Array(a)
                }
              });
            } else if ("promptUploadRef" === t.dataOrBlobId?.case) throw new Error("Image still references an unresolved prompt upload.");
            const d = t.mimeType && "" !== t.mimeType.trim() ? t.mimeType : (l ? pZ(l, t.path) : void 0) || "image/png";
            if (l && n.enableImageFiles && s && void 0 !== o?.env && void 0 !== o.env.projectFolder && "" !== o.env.projectFolder) try {
              const r = d,
                n = t.path,
                a = void 0 !== n ? xn.extname(n).replace(/^\./, "").toLowerCase() : void 0;
              let c = "png";
              a && "" !== a ? c = "jpeg" === a ? "jpg" : a : r.includes("jpeg") || r.includes("jpg") ? c = "jpg" : r.includes("gif") ? c = "gif" : r.includes("webp") && (c = "webp");
              const p = void 0 !== n ? xn.basename(n) : void 0,
                h = void 0 !== p && "" !== p ? xn.basename(p, xn.extname(p)) : t.uuid || `image-${Date.now()}-${i}`,
                m = `${(0, _K.Nz)(h) || `image-${Date.now()}-${i}`}.${c}`,
                f = o.env.workspacePaths[0];
              if (void 0 !== f && void 0 !== n && "" !== n) {
                const e = xn.normalize(n),
                  t = xn.normalize(f),
                  r = xn.relative(t, e);
                r.startsWith("..") || xn.isAbsolute(r) || (u = e);
              }
              if (void 0 === u) {
                const t = o.env.projectFolder,
                  r = xn.join(t, "assets"),
                  n = xn.join(r, m);
                u = n;
                s.get(GW.Lnu).execute(e, new tG.hY({
                  path: n,
                  fileBytes: new Uint8Array(l),
                  returnFileContentAfterWrite: !1
                })).then(() => {}).catch(() => {});
              }
            } catch (e) {}
            return {
              selectedImage: c,
              imgData: l,
              mimeType: d,
              imageFilePath: u
            };
          })),
          I = Promise.all(t.selectedVideos.map(async (t, i) => {
            const l = t.path.trim(),
              c = t.dataOrBlobId?.case ? {
                hasPathOnlyPayload: !1,
                trustedPath: void 0
              } : await Cve({
                ctx: e,
                readablePath: l,
                requestContext: o,
                attachmentKind: "video",
                treatNonAbsoluteAsPathOnly: !0
              }),
              d = t.filename,
              p = t.mimeType,
              h = t.fps;
            if (c.hasPathOnlyPayload) {
              if (void 0 === c.trustedPath) return {
                processedSelectedVideo: void 0,
                videoData: void 0,
                mimeType: p,
                fps: h,
                filename: d,
                localFilePath: void 0
              };
              const e = c.trustedPath;
              if (!p || !p.startsWith("video/")) throw new Error(`Video attachments require a video/* mime type, got ${p}`);
              return {
                processedSelectedVideo: new ee.zE({
                  ...t,
                  path: e
                }),
                videoData: void 0,
                mimeType: p,
                fps: h,
                localFilePath: e,
                filename: d || xn.basename(e)
              };
            }
            const m = !0 === t.materializeToFilesystem;
            if (!m && !TK(a)) throw new Error("Video attachments are only supported for Gemini models");
            if (void 0 !== h && (!Number.isFinite(h) || h < .25 || h > 20)) throw new Error(`Video fps must be between 0.25 and 20, got ${h}`);
            if (!p || !p.startsWith("video/")) throw new Error(`Video attachments require a video/* mime type, got ${p}`);
            let f, g, y;
            const v = !m && kK(u) && void 0 !== n.attachedMediaUrlProvider,
              w = v ? xK(n) : SK(n);
            if ("signedUrl" === t.dataOrBlobId?.case) {
              if (!v) throw new Error("Attached media signed URLs are not available in this privacy mode");
              const r = t.dataOrBlobId.value,
                o = await n.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r.conversationId,
                  key: r.key,
                  mimeType: p
                }),
                s = new ee.tS({
                  url: o.getUrl,
                  key: o.key,
                  expiresAtUnixMs: o.expiresAtUnixMs,
                  refreshAfterUnixMs: o.refreshAfterUnixMs,
                  conversationId: r.conversationId
                });
              return y = new ee.zE({
                ...t,
                dataOrBlobId: {
                  case: "signedUrl",
                  value: s
                }
              }), {
                processedSelectedVideo: y,
                videoData: void 0,
                videoUrl: s.url,
                mimeType: p,
                fps: h,
                filename: d
              };
            }
            if ("data" === t.dataOrBlobId?.case) {
              if (g = t.dataOrBlobId.value, g.length > w) throw new Error(`Video exceeds maximum size of ${w} bytes (${Math.round(w / 1024 / 1024)}MB)`);
              v || (f = await ut(g), await r.setBlob(e, f, g), y = new ee.zE({
                ...t,
                dataOrBlobId: {
                  case: "blobId",
                  value: new Uint8Array(f)
                }
              }));
            } else if ("blobId" === t.dataOrBlobId?.case) {
              if (f = t.dataOrBlobId.value, g = await r.getBlob(e, f), !g) throw new Error("Video not found in blob store");
              if (g.length > w) throw new Error(`Video exceeds maximum size of ${w} bytes (${Math.round(w / 1024 / 1024)}MB)`);
              y = t;
            } else {
              if ("blobIdWithData" !== t.dataOrBlobId?.case) throw new Error("Video attachment has no data");
              {
                const n = t.dataOrBlobId.value;
                if (f = n.blobId, g = n.data, g.length > w) throw new Error(`Video exceeds maximum size of ${w} bytes (${Math.round(w / 1024 / 1024)}MB)`);
                v || (await r.setBlobLocallyOnly(e, f, g), y = new ee.zE({
                  ...t,
                  dataOrBlobId: {
                    case: "blobId",
                    value: new Uint8Array(f)
                  }
                }));
              }
            }
            let b;
            const _ = t.filename || (t.path.length > 0 ? xn.basename(t.path) : `video-${Date.now()}-${i}`);
            if (m && g) {
              const r = o?.env?.projectFolder ?? o?.env?.workspacePaths?.[0];
              if (s && void 0 !== r) try {
                const n = Rve(_, `video-${Date.now()}-${i}`),
                  o = xn.join(r, "uploads"),
                  a = xn.join(o, n),
                  l = s.get(GW.Lnu);
                await l.execute(e, new tG.hY({
                  path: a,
                  fileBytes: new Uint8Array(g),
                  returnFileContentAfterWrite: !1
                })), b = a, y = new ee.zE({
                  ...(y ?? t),
                  path: a
                });
              } catch (t) {
                uve.warn(e, "Failed to write video to filesystem", {
                  errorType: dve(t)
                }), y = void 0;
              }
            }
            if (m && void 0 === b) y = void 0;else if (v && void 0 !== g) {
              const r = n.conversationId ?? "",
                o = await n.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r,
                  mimeType: p,
                  contentLengthBytes: g.length
                });
              return await EK({
                putUrl: o.putUrl,
                data: new Uint8Array(g),
                mimeType: p,
                signal: e.signal
              }), y = new ee.zE({
                ...t,
                dataOrBlobId: {
                  case: "signedUrl",
                  value: new ee.tS({
                    url: o.getUrl,
                    key: o.key,
                    expiresAtUnixMs: o.expiresAtUnixMs,
                    refreshAfterUnixMs: o.refreshAfterUnixMs,
                    conversationId: r
                  })
                }
              }), {
                processedSelectedVideo: y,
                videoData: void 0,
                videoUrl: o.getUrl,
                mimeType: p,
                fps: h,
                filename: d
              };
            }
            return {
              processedSelectedVideo: y,
              videoData: m ? void 0 : g,
              mimeType: p,
              fps: h,
              filename: _,
              localFilePath: b
            };
          })),
          A = Promise.all(t.selectedDocuments.map(async (t, n) => {
            const i = t.path.trim(),
              a = t.filename.trim(),
              l = i || (xn.isAbsolute(a) ? a : ""),
              c = a && !xn.isAbsolute(a) ? a : xn.basename(l),
              u = await async function (e) {
                const {
                  ctx: t,
                  blobStore: r,
                  attachment: n,
                  dataOrBlobId: o,
                  missingBlobError: s,
                  maxBytes: i,
                  sizeErrorLabel: a,
                  withBlobId: l
                } = e;
                if ("data" === o?.case) {
                  const e = o.value;
                  Eve({
                    data: e,
                    maxBytes: i,
                    label: a
                  });
                  const n = await ut(e);
                  return await r.setBlob(t, n, e), {
                    data: e,
                    processedAttachment: l(new Uint8Array(n))
                  };
                }
                if ("blobId" === o?.case) {
                  const e = await r.getBlob(t, o.value);
                  if (!e) throw new Error(s);
                  return Eve({
                    data: e,
                    maxBytes: i,
                    label: a
                  }), {
                    data: e,
                    processedAttachment: n
                  };
                }
                if ("blobIdWithData" === o?.case) {
                  const {
                    blobId: e,
                    data: n
                  } = o.value;
                  return Eve({
                    data: n,
                    maxBytes: i,
                    label: a
                  }), await r.setBlobLocallyOnly(t, e, n), {
                    data: n,
                    processedAttachment: l(new Uint8Array(e))
                  };
                }
                if ("promptUploadRef" === o?.case) throw new Error(`${a} still references an unresolved prompt upload.`);
                return {
                  data: void 0,
                  processedAttachment: void 0
                };
              }({
                ctx: e,
                blobStore: r,
                attachment: t,
                dataOrBlobId: t.dataOrBlobId,
                missingBlobError: "Document not found in blob store",
                sizeErrorLabel: "Document",
                withBlobId: e => new ee.vF({
                  ...t,
                  dataOrBlobId: {
                    case: "blobId",
                    value: e
                  }
                })
              }),
              d = u.data;
            let p = u.processedAttachment;
            const h = t.dataOrBlobId?.case ? {
              hasPathOnlyPayload: !1,
              trustedPath: void 0
            } : await Cve({
              ctx: e,
              readablePath: l,
              requestContext: o,
              attachmentKind: "document",
              treatNonAbsoluteAsPathOnly: !1
            });
            let m;
            void 0 !== h.trustedPath && (p = new ee.vF({
              ...t,
              path: h.trustedPath
            }));
            const f = c || `document-${Date.now()}-${n}`;
            if (d) {
              const r = o?.env?.projectFolder,
                i = o?.env?.workspacePaths?.[0],
                a = r ?? i;
              if (s && void 0 !== a) try {
                const r = Rve(f, `document-${Date.now()}-${n}`),
                  o = xn.join(a, "uploads"),
                  i = xn.join(o, r),
                  l = s.get(GW.Lnu);
                await l.execute(e, new tG.hY({
                  path: i,
                  fileBytes: new Uint8Array(d),
                  returnFileContentAfterWrite: !1
                })), m = i, p = new ee.vF({
                  ...(p ?? t),
                  path: i
                });
              } catch (t) {
                uve.warn(e, "Failed to write document to filesystem", {
                  errorType: dve(t)
                }), p = void 0;
              }
            } else !d && p && void 0 !== h.trustedPath && (m = h.trustedPath);
            return d && void 0 === m && (p = void 0), {
              selectedDocument: p,
              docData: d,
              mimeType: t.mimeType,
              filename: f,
              documentFilePath: m
            };
          })),
          [P, M, R] = await Promise.all([C, I, A]);
        yve.histogram(e, performance.now() - x, {
          hasImages: k ? "true" : "false",
          hasVideos: T ? "true" : "false",
          hasDocs: E ? "true" : "false"
        });
        const O = [],
          D = [];
        for (const t of P) t.selectedImage && h.push(t.selectedImage), t.imageFilePath && g.push(t.imageFilePath), t.imgData && t.imgData.byteLength > 0 ? p.push({
          type: "image",
          image: new Uint8Array(t.imgData),
          mimeType: t.mimeType
        }) : t.imgData && uve.warn(e, "Skipping empty image attachment data", {
          mimeType: t.mimeType
        });
        for (const e of M) if (e.processedSelectedVideo && m.push(e.processedSelectedVideo), e.localFilePath && (y.push(e.localFilePath), D.push({
          path: e.localFilePath
        })), "videoUrl" in e && e.videoUrl) p.push({
          type: "image",
          image: new URL(e.videoUrl),
          mimeType: e.mimeType,
          providerOptions: {
            cursor: {
              mimeType: e.mimeType,
              ...(void 0 !== e.fps ? {
                videoFps: e.fps
              } : {})
            }
          }
        });else if (e.videoData && e.videoData.byteLength > 0) {
          const t = Buffer.from(e.videoData).toString("base64"),
            r = `data:${e.mimeType};base64,${t}`;
          p.push({
            type: "image",
            image: r,
            mimeType: e.mimeType,
            providerOptions: void 0 !== e.fps ? {
              cursor: {
                videoFps: e.fps
              }
            } : void 0
          });
        }
        const N = async (t, r) => {
            const n = (() => {
              const e = o?.env?.projectFolder,
                t = o?.env?.workspacePaths?.[0];
              return e ?? t;
            })();
            if (!s || void 0 === n) return;
            const i = xn.join(n, "uploads"),
              a = xn.join(i, r),
              l = s.get(GW.Lnu);
            return await l.execute(e, new tG.hY({
              path: a,
              fileBytes: new Uint8Array(t),
              returnFileContentAfterWrite: !1
            })), {
              path: a
            };
          },
          F = async t => {
            const {
              content: r,
              originalPath: n,
              startLine: o,
              endLine: s,
              index: i
            } = t;
            try {
              const e = xn.basename(n) || "selection",
                t = xn.extname(e),
                a = t.length > 0 ? e.slice(0, -t.length) : e,
                l = (0, _K.Nz)(a) || "selection",
                c = `${l}-L${o}-L${s}-${i}.${t.length > 0 && (0, _K.Nz)(t.replace(/^\./, "")) || "txt"}`,
                u = new TextEncoder().encode(r);
              return await N(u, c);
            } catch (t) {
              return void uve.warn(e, "Failed to write long code selection to file", {
                originalPath: n,
                startLine: o,
                endLine: s,
                error: t instanceof Error ? t.message : String(t)
              });
            }
          };
        for (const e of R) e.selectedDocument && f.push(e.selectedDocument), e.documentFilePath && (v.push(e.documentFilePath), O.push({
          path: e.documentFilePath
        }));
        const L = [];
        for (let e = 0; e < t.codeSelections.length; e++) {
          const r = t.codeSelections[e],
            o = r.range?.start?.line ?? 1,
            s = r.range?.end?.line ?? o,
            i = r.path.endsWith(".ipynb");
          if (n.enableLongCodeSelectionSpillToFile && r.content.length > 2e4) {
            const t = await F({
              content: r.content,
              originalPath: r.path,
              startLine: o,
              endLine: s,
              index: e
            });
            if (void 0 !== t) {
              O.push(t), L.push({
                type: "text",
                text: `<code_selection lines="${o}-${s}" source="${r.path}" file="${t.path}">\nThe selection from \`${r.path}\` (lines ${o}-${s}) was too large to inline. Its full contents have been saved to \`${t.path}\`; read that file when you need the selection.\n</code_selection>`
              });
              continue;
            }
          }
          const a = iZ({
            content: r.content,
            filePath: r.path,
            startLineNumber: o,
            totalLineNumbersInFile: void 0,
            formattingOptions: {
              ...n.formattingOptions,
              enableLineNumbers: !1 !== n.formattingOptions.enableLineNumbers && !i
            },
            tag: "code_selection",
            extraAttributes: {
              lines: `${o}-${s}`
            }
          }, {
            addAmountOfOmittedLines: !1
          });
          L.push({
            type: "text",
            text: a
          });
        }
        for (const e of t.terminals) {
          const t = {};
          e.title && (t.title = e.title), e.path && (t.path = e.path);
          const r = IY(iZ({
            content: e.content,
            filePath: "",
            startLineNumber: 1,
            formattingOptions: {
              ...n.formattingOptions,
              enableLineNumbers: !1
            },
            tag: "terminal_output",
            extraAttributes: Object.keys(t).length > 0 ? t : void 0
          }, {
            addAmountOfOmittedLines: !1
          }), 2e4, !0);
          L.push({
            type: "text",
            text: r.output
          });
        }
        for (const e of t.terminalSelections) {
          const t = e.range?.start?.line ?? 1,
            r = e.range?.end?.line ?? t,
            o = {};
          e.title && (o.title = e.title), e.path && (o.path = e.path), o.lines = `${t}-${r}`;
          const s = iZ({
            content: e.content,
            filePath: "",
            startLineNumber: t,
            formattingOptions: {
              ...n.formattingOptions,
              enableLineNumbers: !1
            },
            tag: "terminal_selection",
            extraAttributes: o
          }, {
            addAmountOfOmittedLines: !1
          });
          L.push({
            type: "text",
            text: s
          });
        }
        if (L.length > 0 && p.push({
          type: "text",
          text: `<attached_files>\n${L.map(e => e.text).join("\n")}\n</attached_files>`
        }), t.folders.length > 0) {
          const e = [];
          for (const r of t.folders) {
            if (!r.directoryTree) continue;
            const t = lZ(r.directoryTree),
              n = r.path;
            e.push(`Folder: ${n}\nContents of directory:\n${t.result}`);
          }
          e.length > 0 && p.push({
            type: "text",
            text: `<attached_folders>\nHere are some folder${t.folders.length > 1 ? "s" : ""} I manually attached to my message:\n\n${e.join("\n\n")}\n</attached_folders>`
          });
        }