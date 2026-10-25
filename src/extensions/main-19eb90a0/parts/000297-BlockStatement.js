{
        const h = [],
          f = [],
          g = [],
          y = [],
          w = [],
          v = [],
          _ = [],
          b = performance.now(),
          S = performance.now();
        let k;
        if (t.invocationContext) {
          const n = t.invocationContext;
          if ("blobId" === n.data.case) {
            if (!r) throw new Error("Blob store is required to hydrate invocation context blob");
            const t = await r.getBlob(e, n.data.value);
            if (!t) throw new Error("Invocation context blob not found");
            k = rs.yz.fromBinary(t);
          } else k = n;
        }
        if (k) {
          const e = k;
          if ("slackThread" === e.data.case) {
            const t = e.data.value,
              r = void 0 !== t.channelName && t.channelName.length > 0 || void 0 !== t.channelPurpose && t.channelPurpose.length > 0 || void 0 !== t.channelTopic && t.channelTopic.length > 0,
              n = void 0 !== t.thread && t.thread.length > 0;
            let s = "<slack_context>\n";
            r && (s += "<slack_channel>\n", void 0 !== t.channelName && t.channelName.length > 0 && (s += `Channel: #${t.channelName}\n`), void 0 !== t.channelPurpose && t.channelPurpose.length > 0 && (s += `Channel purpose: ${t.channelPurpose}\n`), void 0 !== t.channelTopic && t.channelTopic.length > 0 && (s += `Channel topic: ${t.channelTopic}\n`), s += "</slack_channel>\n");
            const o = function (e, t, r) {
              const n = e?.trim(),
                s = t?.trim();
              if (!(void 0 !== n && 0 !== n.length || void 0 !== s && 0 !== s.length)) return;
              const o = r?.trim(),
                i = void 0 !== o && o.length > 0 ? ` (${o})` : "";
              return void 0 !== n && n.length > 0 && void 0 !== s && s.length > 0 ? `The current message is being sent by ${n} (${s})${i}` : `The current message is being sent by ${void 0 !== n && n.length > 0 ? n : s}${i}`;
            }(t.senderName, t.senderId, t.senderType);
            (n || void 0 !== o) && (s += "<slack_thread>\n", n && (s += `The user shared the following Slack thread for additional context\n${t.thread}\n`), void 0 !== o && (s += `${o}\n`), s += "</slack_thread>\n"), s += "</slack_context>", h.push({
              type: "text",
              text: s
            });
          } else if ("microsoftTeamsThread" === e.data.case) {
            const t = e.data.value,
              r = void 0 !== t.channelName && t.channelName.length > 0 || void 0 !== t.channelDescription && t.channelDescription.length > 0 || void 0 !== t.teamName && t.teamName.length > 0 || void 0 !== t.teamDescription && t.teamDescription.length > 0,
              n = void 0 !== t.thread && t.thread.length > 0;
            let s = "<microsoft_teams_context>\n";
            r && (s += "<microsoft_teams_channel>\n", void 0 !== t.teamName && t.teamName.length > 0 && (s += `Team: ${t.teamName}\n`), void 0 !== t.teamDescription && t.teamDescription.length > 0 && (s += `Team description: ${t.teamDescription}\n`), void 0 !== t.channelName && t.channelName.length > 0 && (s += `Channel: #${t.channelName}\n`), void 0 !== t.channelDescription && t.channelDescription.length > 0 && (s += `Channel description: ${t.channelDescription}\n`), s += "</microsoft_teams_channel>\n"), n && (s += `<microsoft_teams_thread>\nThe user shared the following Microsoft Teams thread for additional context\n${t.thread}\n</microsoft_teams_thread>\n`), s += "</microsoft_teams_context>", h.push({
              type: "text",
              text: s
            });
          } else if ("githubPr" === e.data.case) {
            const t = e.data.value;
            h.push({
              type: "text",
              text: `<github_pr_context>\nHere is the context of the Pull Request you are working on:\nPR Title: ${t.title}${"" !== t.description ? `\nPR Description:\n${t.description}` : ""}${"" !== t.comments ? `\nRecent PR Comments/Reviews:\n${t.comments}` : ""}${void 0 !== t.ciFailures && "" !== t.ciFailures ? `\nPossibly Relevant CI Failures:\n${t.ciFailures}` : ""}${$s(t.codeTourView, p?.prCodeTourToolName)}\n</github_pr_context>`
            });
          } else if ("ideState" === e.data.case) {
            const t = e.data.value;
            let r = t.recentlyViewedFiles,
              s = t.visibleFiles;
            n.enableTerminalFiles || (r = r.filter(e => null === (0, Is.fg)(e.path)), s = s.filter(e => null === (0, Is.fg)(e.path)));
            let o = "";
            if (r.length > 0) {
              o = "Recently viewed files (recent at the top, oldest at the bottom):\n";
              const e = [...r].reverse();
              for (const t of e) o += `- ${t.path}`, -1 !== t.totalLines && (o += ` (total lines: ${t.totalLines})`), t.activeCommand && n.enableTerminalFiles && (o += ` (active command: ${t.activeCommand})`), o += "\n";
              o += "\n";
            }
            let i = "";
            if (0 === s.length) i = "User currently doesn't have any open files in their IDE.\n";else {
              i = "Files that are currently open and visible in the user's IDE:\n";
              for (const e of s) {
                i += `- ${e.path}`;
                const t = -1 !== e.totalLines;
                void 0 !== e.cursorPosition ? i += t ? ` (currently focused file, cursor is on line ${e.cursorPosition.line}, total lines: ${e.totalLines})` : ` (currently focused file, cursor is on line ${e.cursorPosition.line})` : t && (i += ` (total lines: ${e.totalLines})`), e.activeCommand && n.enableTerminalFiles && (i += ` (active command: ${e.activeCommand})`), i += "\n";
              }
            }
            let a = "";
            const c = t.currentlyViewedPrs;
            if (c && c.length > 0) {
              a = 1 === c.length ? "\nCurrently viewing Pull Request:\n" : "\nCurrently viewing Pull Requests:\n";
              for (const e of c) if (void 0 !== e.number) {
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
            h.push({
              type: "text",
              text: `<open_and_recently_viewed_files>\n${o}${i}${a}\nNote: these files may or may not be relevant to the current conversation. Use the read file tool if you need to get the contents of some of them.\n</open_and_recently_viewed_files>`
            });
          }
        }
        if (n.enableAgentNotes && (s.conversationNotesListing || s.sharedNotesListing)) {
          if (!(!0 === n.featureFlags?.metaAgentNotes)) {
            const e = ["<agent_notes>\nAgent notes for this conversation:\n"];
            s.conversationNotesListing && e.push(`\nConversation notes:\n${s.conversationNotesListing}\n`), s.sharedNotesListing && e.push(`\nShared notes:\n${s.sharedNotesListing}\n`), e.push("</agent_notes>"), h.push({
              type: "text",
              text: e.join("")
            });
          }
        }
        const I = k?.data.case ?? "none";
        Zy.histogram(e, performance.now() - S, {
          kind: I
        });
        const x = performance.now(),
          E = t.selectedImages.length > 0,
          C = t.selectedVideos.length > 0,
          T = t.selectedDocuments.length > 0,
          P = Promise.all(t.selectedImages.map(async (t, i) => {
            let c, l, u, d;
            if ("data" === t.dataOrBlobId?.case) l = t.dataOrBlobId.value, c = await (0, a.Bk)(l), await r.setBlob(e, c, l), u = new rs.d({
              ...t,
              dataOrBlobId: {
                case: "blobId",
                value: new Uint8Array(c)
              }
            });else if ("blobId" === t.dataOrBlobId?.case) {
              if (c = t.dataOrBlobId.value, l = await r.getBlob(e, c), !l) throw new Error("Image not found");
              u = t;
            } else if ("blobIdWithData" === t.dataOrBlobId?.case) {
              const n = t.dataOrBlobId.value;
              c = n.blobId, l = n.data, await r.setBlobLocallyOnly(e, c, l), u = new rs.d({
                ...t,
                dataOrBlobId: {
                  case: "blobId",
                  value: new Uint8Array(c)
                }
              });
            } else if ("promptUploadRef" === t.dataOrBlobId?.case) throw new Error("Image still references an unresolved prompt upload.");
            const p = t.mimeType && "" !== t.mimeType.trim() ? t.mimeType : (l ? go(l, t.path) : void 0) || "image/png";
            if (l && n.enableImageFiles && o && void 0 !== s?.env && void 0 !== s.env.projectFolder && "" !== s.env.projectFolder) try {
              const r = p,
                n = t.path,
                a = void 0 !== n ? Ss.extname(n).replace(/^\./, "").toLowerCase() : void 0;
              let c = "png";
              a && "" !== a ? c = "jpeg" === a ? "jpg" : a : r.includes("jpeg") || r.includes("jpg") ? c = "jpg" : r.includes("gif") ? c = "gif" : r.includes("webp") && (c = "webp");
              const u = void 0 !== n ? Ss.basename(n) : void 0,
                m = void 0 !== u && "" !== u ? Ss.basename(u, Ss.extname(u)) : t.uuid || `image-${Date.now()}-${i}`,
                h = `${(0, Is.Nz)(m) || `image-${Date.now()}-${i}`}.${c}`,
                f = s.env.workspacePaths[0];
              if (void 0 !== f && void 0 !== n && "" !== n) {
                const e = Ss.normalize(n),
                  t = Ss.normalize(f),
                  r = Ss.relative(t, e);
                r.startsWith("..") || Ss.isAbsolute(r) || (d = e);
              }
              if (void 0 === d) {
                const t = s.env.projectFolder,
                  r = Ss.join(t, "assets"),
                  n = Ss.join(r, h);
                d = n;
                o.get(gt.Lnu).execute(e, new ks.hY({
                  path: n,
                  fileBytes: new Uint8Array(l),
                  returnFileContentAfterWrite: !1
                })).then(() => {}).catch(() => {});
              }
            } catch (e) {}
            return {
              selectedImage: u,
              imgData: l,
              mimeType: p,
              imageFilePath: d
            };
          })),
          A = Promise.all(t.selectedVideos.map(async (t, i) => {
            const l = t.path.trim(),
              u = t.dataOrBlobId?.case ? {
                hasPathOnlyPayload: !1,
                trustedPath: void 0
              } : await iw({
                ctx: e,
                readablePath: l,
                requestContext: s,
                attachmentKind: "video",
                treatNonAbsoluteAsPathOnly: !0
              }),
              p = t.filename,
              m = t.mimeType,
              h = t.fps;
            if (u.hasPathOnlyPayload) {
              if (void 0 === u.trustedPath) return {
                processedSelectedVideo: void 0,
                videoData: void 0,
                mimeType: m,
                fps: h,
                filename: p,
                localFilePath: void 0
              };
              const e = u.trustedPath;
              if (!m || !m.startsWith("video/")) throw new Error(`Video attachments require a video/* mime type, got ${m}`);
              return {
                processedSelectedVideo: new rs.zE({
                  ...t,
                  path: e
                }),
                videoData: void 0,
                mimeType: m,
                fps: h,
                localFilePath: e,
                filename: p || Ss.basename(e)
              };
            }
            const f = !0 === t.materializeToFilesystem;
            if (!f && !Ts(c)) throw new Error("Video attachments are only supported for Gemini models");
            if (void 0 !== h && (!Number.isFinite(h) || h < .25 || h > 20)) throw new Error(`Video fps must be between 0.25 and 20, got ${h}`);
            if (!m || !m.startsWith("video/")) throw new Error(`Video attachments require a video/* mime type, got ${m}`);
            let g, y, w;
            const v = !f && Cs(d) && void 0 !== n.attachedMediaUrlProvider,
              _ = v ? Es(n) : xs(n);
            if ("signedUrl" === t.dataOrBlobId?.case) {
              if (!v) throw new Error("Attached media signed URLs are not available in this privacy mode");
              const r = t.dataOrBlobId.value,
                s = await n.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r.conversationId,
                  key: r.key,
                  mimeType: m
                }),
                o = new rs.tS({
                  url: s.getUrl,
                  key: s.key,
                  expiresAtUnixMs: s.expiresAtUnixMs,
                  refreshAfterUnixMs: s.refreshAfterUnixMs,
                  conversationId: r.conversationId
                });
              return w = new rs.zE({
                ...t,
                dataOrBlobId: {
                  case: "signedUrl",
                  value: o
                }
              }), {
                processedSelectedVideo: w,
                videoData: void 0,
                videoUrl: o.url,
                mimeType: m,
                fps: h,
                filename: p
              };
            }
            if ("data" === t.dataOrBlobId?.case) {
              if (y = t.dataOrBlobId.value, y.length > _) throw new Error(`Video exceeds maximum size of ${_} bytes (${Math.round(_ / 1024 / 1024)}MB)`);
              v || (g = await (0, a.Bk)(y), await r.setBlob(e, g, y), w = new rs.zE({
                ...t,
                dataOrBlobId: {
                  case: "blobId",
                  value: new Uint8Array(g)
                }
              }));
            } else if ("blobId" === t.dataOrBlobId?.case) {
              if (g = t.dataOrBlobId.value, y = await r.getBlob(e, g), !y) throw new Error("Video not found in blob store");
              if (y.length > _) throw new Error(`Video exceeds maximum size of ${_} bytes (${Math.round(_ / 1024 / 1024)}MB)`);
              w = t;
            } else {
              if ("blobIdWithData" !== t.dataOrBlobId?.case) throw new Error("Video attachment has no data");
              {
                const n = t.dataOrBlobId.value;
                if (g = n.blobId, y = n.data, y.length > _) throw new Error(`Video exceeds maximum size of ${_} bytes (${Math.round(_ / 1024 / 1024)}MB)`);
                v || (await r.setBlobLocallyOnly(e, g, y), w = new rs.zE({
                  ...t,
                  dataOrBlobId: {
                    case: "blobId",
                    value: new Uint8Array(g)
                  }
                }));
              }
            }
            let b;
            const S = t.filename || (t.path.length > 0 ? Ss.basename(t.path) : `video-${Date.now()}-${i}`);
            if (f && y) {
              const r = s?.env?.projectFolder ?? s?.env?.workspacePaths?.[0];
              if (o && void 0 !== r) try {
                const n = dw(S, `video-${Date.now()}-${i}`),
                  s = Ss.join(r, "uploads"),
                  a = Ss.join(s, n),
                  c = o.get(gt.Lnu);
                await c.execute(e, new ks.hY({
                  path: a,
                  fileBytes: new Uint8Array(y),
                  returnFileContentAfterWrite: !1
                })), b = a, w = new rs.zE({
                  ...(w ?? t),
                  path: a
                });
              } catch (t) {
                jy.warn(e, "Failed to write video to filesystem", {
                  errorType: Gy(t)
                }), w = void 0;
              }
            }
            if (f && void 0 === b) w = void 0;else if (v && void 0 !== y) {
              const r = n.conversationId ?? "",
                s = await n.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r,
                  mimeType: m,
                  contentLengthBytes: y.length
                });
              return await Ps({
                putUrl: s.putUrl,
                data: new Uint8Array(y),
                mimeType: m,
                signal: e.signal
              }), w = new rs.zE({
                ...t,
                dataOrBlobId: {
                  case: "signedUrl",
                  value: new rs.tS({
                    url: s.getUrl,
                    key: s.key,
                    expiresAtUnixMs: s.expiresAtUnixMs,
                    refreshAfterUnixMs: s.refreshAfterUnixMs,
                    conversationId: r
                  })
                }
              }), {
                processedSelectedVideo: w,
                videoData: void 0,
                videoUrl: s.getUrl,
                mimeType: m,
                fps: h,
                filename: p
              };
            }
            return {
              processedSelectedVideo: w,
              videoData: f ? void 0 : y,
              mimeType: m,
              fps: h,
              filename: S,
              localFilePath: b
            };
          })),
          J = Promise.all(t.selectedDocuments.map(async (t, n) => {
            const i = t.path.trim(),
              c = t.filename.trim(),
              l = i || (Ss.isAbsolute(c) ? c : ""),
              u = c && !Ss.isAbsolute(c) ? c : Ss.basename(l),
              d = await async function (e) {
                const {
                  ctx: t,
                  blobStore: r,
                  attachment: n,
                  dataOrBlobId: s,
                  missingBlobError: o,
                  maxBytes: i,
                  sizeErrorLabel: c,
                  withBlobId: l
                } = e;
                if ("data" === s?.case) {
                  const e = s.value;
                  ow({
                    data: e,
                    maxBytes: i,
                    label: c
                  });
                  const n = await (0, a.Bk)(e);
                  return await r.setBlob(t, n, e), {
                    data: e,
                    processedAttachment: l(new Uint8Array(n))
                  };
                }
                if ("blobId" === s?.case) {
                  const e = await r.getBlob(t, s.value);
                  if (!e) throw new Error(o);
                  return ow({
                    data: e,
                    maxBytes: i,
                    label: c
                  }), {
                    data: e,
                    processedAttachment: n
                  };
                }
                if ("blobIdWithData" === s?.case) {
                  const {
                    blobId: e,
                    data: n
                  } = s.value;
                  return ow({
                    data: n,
                    maxBytes: i,
                    label: c
                  }), await r.setBlobLocallyOnly(t, e, n), {
                    data: n,
                    processedAttachment: l(new Uint8Array(e))
                  };
                }
                if ("promptUploadRef" === s?.case) throw new Error(`${c} still references an unresolved prompt upload.`);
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
                withBlobId: e => new rs.vF({
                  ...t,
                  dataOrBlobId: {
                    case: "blobId",
                    value: e
                  }
                })
              }),
              p = d.data;
            let m = d.processedAttachment;
            const h = t.dataOrBlobId?.case ? {
              hasPathOnlyPayload: !1,
              trustedPath: void 0
            } : await iw({
              ctx: e,
              readablePath: l,
              requestContext: s,
              attachmentKind: "document",
              treatNonAbsoluteAsPathOnly: !1
            });
            let f;
            void 0 !== h.trustedPath && (m = new rs.vF({
              ...t,
              path: h.trustedPath
            }));
            const g = u || `document-${Date.now()}-${n}`;
            if (p) {
              const r = s?.env?.projectFolder,
                i = s?.env?.workspacePaths?.[0],
                a = r ?? i;
              if (o && void 0 !== a) try {
                const r = dw(g, `document-${Date.now()}-${n}`),
                  s = Ss.join(a, "uploads"),
                  i = Ss.join(s, r),
                  c = o.get(gt.Lnu);
                await c.execute(e, new ks.hY({
                  path: i,
                  fileBytes: new Uint8Array(p),
                  returnFileContentAfterWrite: !1
                })), f = i, m = new rs.vF({
                  ...(m ?? t),
                  path: i
                });
              } catch (t) {
                jy.warn(e, "Failed to write document to filesystem", {
                  errorType: Gy(t)
                }), m = void 0;
              }
            } else !p && m && void 0 !== h.trustedPath && (f = h.trustedPath);
            return p && void 0 === f && (m = void 0), {
              selectedDocument: m,
              docData: p,
              mimeType: t.mimeType,
              filename: g,
              documentFilePath: f
            };
          })),
          [R, B, M] = await Promise.all([P, A, J]);
        Yy.histogram(e, performance.now() - x, {
          hasImages: E ? "true" : "false",
          hasVideos: C ? "true" : "false",
          hasDocs: T ? "true" : "false"
        });
        const q = [],
          O = [];
        for (const t of R) t.selectedImage && f.push(t.selectedImage), t.imageFilePath && w.push(t.imageFilePath), t.imgData && t.imgData.byteLength > 0 ? h.push({
          type: "image",
          image: new Uint8Array(t.imgData),
          mimeType: t.mimeType
        }) : t.imgData && jy.warn(e, "Skipping empty image attachment data", {
          mimeType: t.mimeType
        });
        for (const e of B) if (e.processedSelectedVideo && g.push(e.processedSelectedVideo), e.localFilePath && (v.push(e.localFilePath), O.push({
          path: e.localFilePath
        })), "videoUrl" in e && e.videoUrl) h.push({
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
          h.push({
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
        const D = async (t, r) => {
            const n = (() => {
              const e = s?.env?.projectFolder,
                t = s?.env?.workspacePaths?.[0];
              return e ?? t;
            })();
            if (!o || void 0 === n) return;
            const i = Ss.join(n, "uploads"),
              a = Ss.join(i, r),
              c = o.get(gt.Lnu);
            return await c.execute(e, new ks.hY({
              path: a,
              fileBytes: new Uint8Array(t),
              returnFileContentAfterWrite: !1
            })), {
              path: a
            };
          },
          N = async t => {
            const {
              content: r,
              originalPath: n,
              startLine: s,
              endLine: o,
              index: i
            } = t;
            try {
              const e = Ss.basename(n) || "selection",
                t = Ss.extname(e),
                a = t.length > 0 ? e.slice(0, -t.length) : e,
                c = (0, Is.Nz)(a) || "selection",
                l = `${c}-L${s}-L${o}-${i}.${t.length > 0 && (0, Is.Nz)(t.replace(/^\./, "")) || "txt"}`,
                u = new TextEncoder().encode(r);
              return await D(u, l);
            } catch (t) {
              return void jy.warn(e, "Failed to write long code selection to file", {
                originalPath: n,
                startLine: s,
                endLine: o,
                error: t instanceof Error ? t.message : String(t)
              });
            }
          };
        for (const e of M) e.selectedDocument && y.push(e.selectedDocument), e.documentFilePath && (_.push(e.documentFilePath), q.push({
          path: e.documentFilePath
        }));
        const U = [];
        for (let e = 0; e < t.codeSelections.length; e++) {
          const r = t.codeSelections[e],
            s = r.range?.start?.line ?? 1,
            o = r.range?.end?.line ?? s,
            i = r.path.endsWith(".ipynb");
          if (n.enableLongCodeSelectionSpillToFile && r.content.length > 2e4) {
            const t = await N({
              content: r.content,
              originalPath: r.path,
              startLine: s,
              endLine: o,
              index: e
            });
            if (void 0 !== t) {
              q.push(t), U.push({
                type: "text",
                text: `<code_selection lines="${s}-${o}" source="${r.path}" file="${t.path}">\nThe selection from \`${r.path}\` (lines ${s}-${o}) was too large to inline. Its full contents have been saved to \`${t.path}\`; read that file when you need the selection.\n</code_selection>`
              });
              continue;
            }
          }
          const a = lo({
            content: r.content,
            filePath: r.path,
            startLineNumber: s,
            totalLineNumbersInFile: void 0,
            formattingOptions: {
              ...n.formattingOptions,
              enableLineNumbers: !1 !== n.formattingOptions.enableLineNumbers && !i
            },
            tag: "code_selection",
            extraAttributes: {
              lines: `${s}-${o}`
            }
          }, {
            addAmountOfOmittedLines: !1
          });
          U.push({
            type: "text",
            text: a
          });
        }
        for (const e of t.terminals) {
          const t = {};
          e.title && (t.title = e.title), e.path && (t.path = e.path);
          const r = xr(lo({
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
          U.push({
            type: "text",
            text: r.output
          });
        }
        for (const e of t.terminalSelections) {
          const t = e.range?.start?.line ?? 1,
            r = e.range?.end?.line ?? t,
            s = {};
          e.title && (s.title = e.title), e.path && (s.path = e.path), s.lines = `${t}-${r}`;
          const o = lo({
            content: e.content,
            filePath: "",
            startLineNumber: t,
            formattingOptions: {
              ...n.formattingOptions,
              enableLineNumbers: !1
            },
            tag: "terminal_selection",
            extraAttributes: s
          }, {
            addAmountOfOmittedLines: !1
          });
          U.push({
            type: "text",
            text: o
          });
        }
        if (U.length > 0 && h.push({
          type: "text",
          text: `<attached_files>\n${U.map(e => e.text).join("\n")}\n</attached_files>`
        }), t.folders.length > 0) {
          const e = [];
          for (const r of t.folders) {
            if (!r.directoryTree) continue;
            const t = po(r.directoryTree),
              n = r.path;
            e.push(`Folder: ${n}\nContents of directory:\n${t.result}`);
          }
          e.length > 0 && h.push({
            type: "text",
            text: `<attached_folders>\nHere are some folder${t.folders.length > 1 ? "s" : ""} I manually attached to my message:\n\n${e.join("\n\n")}\n</attached_folders>`
          });
        }
        const F = async () => {
            if (0 === t.externalLinks.length) return {
              linkContents: [],
              externalDocumentInfos: [],
              externalImages: []
            };
            const r = t.externalLinks.map((e, t) => ({
                link: e,
                i: t
              })),
              s = await (0, m.PH)(r, async ({
                link: t,
                i: r
              }) => {
                const s = await n.webScraperService.getContentInWebsiteFast(e, t.url);
                if (null === s) return {
                  linkContent: void 0,
                  documentInfo: void 0,
                  imageData: void 0
                };
                if (void 0 !== s.imageData && s.imageData.length > 0 && void 0 !== s.imageMimeType) return {
                  linkContent: void 0,
                  documentInfo: void 0,
                  imageData: {
                    imageBytes: s.imageData,
                    mimeType: s.imageMimeType
                  }
                };
                if (s.partialParsedPageContents.length <= tw) return {
                  linkContent: {
                    url: s.pageUrl,
                    title: s.pageTitle,
                    content: s.partialParsedPageContents
                  },
                  documentInfo: void 0,
                  imageData: void 0
                };
                const o = await (async t => {
                  const {
                    content: r,
                    url: n,
                    title: s,
                    index: o
                  } = t;
                  try {
                    let t;
                    try {
                      const e = new URL(n),
                        r = e.pathname.split("/").filter(Boolean).pop();
                      t = r ? decodeURIComponent(r) : e.hostname;
                    } catch {
                      t = "link";
                    }
                    /\.(md|txt|html|htm|json|xml|csv|tsv|yaml|yml|rst|tex|log)$/i.test(t) || (t = `${t}.md`);
                    const i = (0, Is.Nz)(t) || "link.md",
                      a = i.lastIndexOf("."),
                      c = `${i.slice(0, a)}-${o}${i.slice(a)}`;
                    let l = r;
                    if (l.length > rw) {
                      const t = l.length - rw;
                      l = l.slice(0, rw) + `\n\n[${t.toLocaleString()} characters truncated due to size]`, jy.warn(e, "Truncated external link content before writing", {
                        url: n,
                        originalLength: r.length,
                        truncatedLength: l.length
                      });
                    }
                    const u = `Source URL: ${n}\nTitle: ${s}\n\n` + l,
                      d = new TextEncoder().encode(u);
                    return await D(d, c);
                  } catch (t) {
                    return void jy.warn(e, "Failed to write external link content to file", {
                      url: n,
                      error: t instanceof Error ? t.message : String(t)
                    });
                  }
                })({
                  content: s.partialParsedPageContents,
                  url: s.pageUrl,
                  title: s.pageTitle,
                  index: r
                });
                if (void 0 !== o) return {
                  linkContent: void 0,
                  documentInfo: o,
                  imageData: void 0
                };
                let i = s.partialParsedPageContents;
                if (i.length > tw) {
                  const e = i.length - tw;
                  i = i.slice(0, tw) + `\n\n[${e.toLocaleString()} characters truncated due to size]`;
                }
                return {
                  linkContent: {
                    url: s.pageUrl,
                    title: s.pageTitle,
                    content: i
                  },
                  documentInfo: void 0,
                  imageData: void 0
                };
              }, {
                max: 4
              }),
              o = [],
              i = [],
              a = [];
            for (const e of s) void 0 !== e.linkContent && o.push(e.linkContent), void 0 !== e.documentInfo && i.push(e.documentInfo), void 0 !== e.imageData && a.push(e.imageData);
            return {
              linkContents: o,
              externalDocumentInfos: i,
              externalImages: a
            };
          },
          $ = async () => {
            const n = await (async () => Promise.all(t.selectedPullRequests.map(async t => {
                if (void 0 !== t.blobId && t.blobId.length > 0) {
                  if (!r) throw new Error("Blob store is required to hydrate selected pull request blob");
                  const n = await r.getBlob(e, t.blobId);
                  if (!n) throw new Error("Selected pull request blob not found");
                  return rs.UL.fromBinary(n);
                }
                return t;
              })))(),
              s = await (async () => Promise.all(t.gitPrDiffSelections.map(async t => {
                if (void 0 !== t.blobId && t.blobId.length > 0) {
                  if (!r) throw new Error("Blob store is required to hydrate git PR diff selection blob");
                  const n = await r.getBlob(e, t.blobId);
                  if (!n) throw new Error("Git PR diff selection blob not found");
                  return rs.vf.fromBinary(n);
                }
                return t;
              })))(),
              o = await (async () => {
                const n = [],
                  s = new Set(),
                  o = new TextDecoder(),
                  i = e => {
                    0 === e.length || s.has(e) || (s.add(e), n.push(e));
                  },
                  a = await Promise.all(t.extraContextEntries.map(async t => {
                    if (void 0 !== t.dataOrBlobId.case) {
                      if ("data" === t.dataOrBlobId.case) return t.dataOrBlobId.value;
                      if ("blobId" === t.dataOrBlobId.case) {
                        if (!r) throw new Error("Blob store is required to hydrate extra context blob");
                        const n = await r.getBlob(e, t.dataOrBlobId.value);
                        if (!n) throw new Error("Extra context blob not found");
                        return o.decode(n);
                      }
                    }
                  }));
                for (const e of a) void 0 !== e && i(e);
                for (const e of t.extraContext) i(e);
                return n;
              })();
            return {
              prs: n,
              diffs: s,
              extra: o
            };
          },
          L = performance.now(),
          j = t.externalLinks.length > 0,
          G = t.documentations.length > 0,
          z = t.selectedPullRequests.length > 0 || t.gitPrDiffSelections.length > 0 || t.extraContextEntries.length > 0 || t.extraContext.length > 0,
          H = await (async () => {
            const t = performance.now(),
              r = await F();
            return Hy.histogram(e, performance.now() - t, {
              hasWork: j ? "true" : "false"
            }), r;
          })(),
          W = await (async () => {
            const r = performance.now(),
              s = await (async () => {
                if (0 === t.documentations.length) return;
                const r = t.documentations.map(e => ({
                  docId: e.docId,
                  name: e.name
                }));
                return n.documentationHydrationService.hydrateDocumentation(e, r, l);
              })();
            return Wy.histogram(e, performance.now() - r, {
              hasWork: G ? "true" : "false"
            }), s;
          })(),
          K = await (async () => {
            const t = performance.now(),
              r = await $();
            return Ky.histogram(e, performance.now() - t, {
              hasWork: z ? "true" : "false"
            }), r;
          })(),
          {
            prs: V,
            diffs: Y,
            extra: Z
          } = K,
          Q = (j ? 1 : 0) + (G ? 1 : 0) + (z ? 1 : 0);
        Vy.histogram(e, Q), zy.histogram(e, performance.now() - L);
        const X = performance.now();
        for (const e of H.externalDocumentInfos) _.push(e.path), q.push(e);
        for (const e of H.externalImages) h.push({
          type: "image",
          image: e.imageBytes,
          mimeType: e.mimeType
        });
        if (H.linkContents.length > 0) {
          let e = '<external_links>\n### Potentially Relevant Websearch Results\n\nYou should respond as if these information are known to you. Refrain from saying "I am unable to browse the internet" or "I don\'t have access to the internet" or "I\'m unable to provide real-time news updates". This is your internet search results. Please always cite any links you referenced from the above search results in your response in markdown format.\n\n-------\n';
          for (const t of H.linkContents) e += `Website URL: ${t.url}\nWebsite Title: ${t.title}\nWebsite Content:\n${t.content}\n____\n\n`;
          e += "</external_links>", h.push({
            type: "text",
            text: e
          });
        }
        if (q.length > 0) {
          const e = q.map(e => `- ${e.path}`).join("\n");
          h.push({
            type: "text",
            text: `<uploaded_documents>\nThe following documents have been saved to your filesystem. You can read them using your file-reading tool or other tools:\n${e}\n</uploaded_documents>`
          });
        }
        if (O.length > 0) {
          const e = O.map(e => `- ${e.path}`).join("\n"),
            t = function (e) {
              return qy({
                agentType: e.agentType,
                backgroundAgentSource: e.backgroundAgentSource,
                featureFlags: e.featureFlags
              });
            }(n) ? " You can watch them using your WatchVideo subagent." : "";
          h.push({
            type: "text",
            text: `<attached_videos>\nThe following videos have been attached by the user and saved to your filesystem.${t}\n${e}\n</attached_videos>`
          });
        }
        if (void 0 !== W && W.chunks.length > 0) {
          let e = "<documentation_context>\n## Potentially Relevant Documentation:\n-------\n";
          for (const t of W.chunks) e += `Document Name: ${t.docName}\nDocument URL: ${t.pageUrl}\nDocument content:\n${t.documentationChunk}\n____\n\n`;
          e += "</documentation_context>", h.push({
            type: "text",
            text: e
          });
        }
        const {
            selectedSkills: ee,
            regularRules: te
          } = mw(t),
          re = !0 === n.featureFlags?.dropCustomPromptContext;
        if (!re && te.length > 0) {
          const e = "<cursor_rules_context>\nCursor Rules are extra documentation provided by the user to help the AI understand the codebase.\nUse them if they seem useful to the users most recent query, but do not use them if they seem unrelated.\n",
            t = "</cursor_rules_context>",
            r = te.map(e => `Rule Name: ${e.fullPath ? function (e) {
              const t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")),
                r = t >= 0 ? e.substring(t + 1) : e;
              return r.toLowerCase().endsWith(".mdc") ? r.substring(0, r.length - 4) : r;
            }(e.fullPath) : "Cursor Rule"}\nDescription: ${e.content?.slice(0, ew) ?? ""}`).join("\n\n");
          h.push({
            type: "text",
            text: `${e}\n${r}\n${t}\n\n`
          });
        }
        const ne = new Set(),
          se = new Set(),
          oe = e => `${It(e)}:${aw(e).toLowerCase()}`;
        if (!re && ee.length > 0) {
          for (const t of ee) {
            const r = t.fullPath?.trim();
            r && !ne.has(r) && (ne.add(r), se.add(oe(r)), ae(e, {
              entrypoint: "manually_attached",
              skillId: aw(r),
              skillSource: It(r),
              plugin: t.plugin,
              marketplace: t.marketplace,
              pluginId: t.pluginId,
              marketplaceId: t.marketplaceId,
              identityPath: r,
              workspacePaths: s.env?.workspacePaths,
              skillContent: uw(r, s) ?? (!0 === t.isFullFileContent ? t.content : void 0)
            }));
          }
          h.push({
            type: "text",
            text: _w(ee) ?? ""
          });
        }
        if (t.cursorCommands.length > 0) {
          for (const r of t.cursorCommands) {
            const t = r.fullPath?.trim() || cw(r, s);
            if (!t || !pw(t) || 0 === r.content.trim().length || ne.has(t) || se.has(oe(t))) continue;
            ne.add(t), se.add(oe(t));
            const n = lw(t, s),
              o = r.pluginCapability?.pluginId || n?.pluginId,
              i = n?.plugin;
            ae(e, {
              entrypoint: "manually_attached",
              skillId: aw(t),
              skillSource: It(t),
              ...(i ? {
                plugin: i
              } : {}),
              ...(o ? {
                pluginId: o
              } : {}),
              identityPath: t,
              workspacePaths: s.env?.workspacePaths,
              skillContent: uw(t, s)
            });
          }
          const r = t.cursorCommands.map(e => `\n\n--- Cursor Command: ${e.name} ---\n${e.content}\n--- End Command ---`).join("\n");
          r && h.push({
            type: "text",
            text: `<cursor_commands>${r}\n</cursor_commands>`
          });
        }
        var ie;
        t.gitDiff && h.push(Ds((ie = t.gitDiff).content, ie.fullContentLengthCharCount, "git_diff", "Relevant Diff: The following is the git diff of uncommitted changes in the working tree:\n\n")), t.gitDiffFromBranchToMain && h.push(function (e) {
          return Ds(e.content, e.fullContentLengthCharCount, "git_diff_from_branch_to_main", "Relevant Diff: The following is the git diff from the current branch to the main/default branch:\n\n");
        }(t.gitDiffFromBranchToMain)), t.gitCommits.length > 0 && h.push(Js(t.gitCommits)), V.length > 0 && h.push(Us(V));
        const ce = !0 === n.modelInfo?.isComposerMatterhorn && !0 === n.modelInfo?.isRawTrainingSlug ? [] : t.recentAgentsContext?.recentAgents ?? [];
        if (ce.length > 0) {
          const e = ce.map(e => {
            const t = e.overview?.trim(),
              r = t ? `\n  overview: ${t}` : "";
            return `- ${e.name}${r}\n  transcript_path: ${e.path}`;
          }).join("\n");
          h.push({
            type: "text",
            text: `<recent_agents_context>\nThe user has other recent agent conversations available as transcript files.\nIf they seem relevant to the user's current query, you may read them for additional context.\nDo not read full transcript files in one go; search and read in targeted chunks.\n${e}\n</recent_agents_context>`
          });
        }
        if (t.selectedSubagents.length > 0) {
          const e = t.selectedSubagents.map(e => e.name).join(", ");
          h.push({
            type: "text",
            text: `<subagent_delegation_context>\nThe user has indicated they want you to delegate work to the following subagent(s): ${e}\n\nTo delegate, call the Task tool with the subagent_type parameter. Example:\nTask(subagent_type="${t.selectedSubagents[0]?.name}", prompt="your detailed task description")\n</subagent_delegation_context>\n`
          });
        }
        if (Y.length > 0) {
          const e = Y.map(e => {
            const t = e.startLine === e.endLine ? `line ${e.startLine}` : `lines ${e.startLine}-${e.endLine}`;
            let r = `<pr_review_content>\nFile: ${e.filePath}\nLocation: ${t}\nPR URL: ${e.prUrl}`;
            return e.diffContent && (r += `\nDiff Content:\n${e.diffContent}`), r += "\n</pr_review_content>", r;
          }).join("\n\n");
          h.push({
            type: "text",
            text: `<pr_review_context>\nThe user has attached diffs from a pull request\n${e}\n</pr_review_context>`
          });
        }
        if (t.consoleLogs.length > 0) {
          const e = t.consoleLogs.map(e => `${e.level} ${new Date(e.timestamp).toLocaleTimeString()}: ${e.message}`).join("\n");
          h.push({
            type: "text",
            text: `<console_logs_context>\nRecent logs from the runtime connected to the AI agent.\n${e}\n</console_logs_context>`
          });
        }
        if (t.uiElements.length > 0) {
          const e = t.uiElements.map(e => {
            if (void 0 !== e.component && "" !== e.component) {
              let t;
              if (void 0 !== e.componentPropsJson && "" !== e.componentPropsJson) try {
                t = JSON.parse(e.componentPropsJson);
              } catch (e) {
                t = {
                  error: "Invalid JSON"
                };
              }
              return `<ui_element>\nReact Component: ${e.component}\nProps: ${t ? JSON.stringify(t, null, 2) : "None"}\nxpath: ${e.xpath}\n</ui_element>`;
            }
            return `<ui_element>\n${e.element}\nxpath: ${e.xpath}\ntextContent: ${e.textContent}\n</ui_element>`;
          }).join("\n\n");
          h.push({
            type: "text",
            text: `<selected_ui_elements>\nThe following UI elements have been selected by the user from the runtime.\n${e}\n</selected_ui_elements>`
          });
        }
        if (t.selectedBrowsers.length > 0) {
          const e = t.selectedBrowsers.map(e => `- ${e.pageTitle || "Untitled"}\n  URL: ${e.url}\n  Browser ID: ${e.browserId}`).join("\n");
          h.push({
            type: "text",
            text: `<browser_context>\nThe user has attached the following browser tab(s) as context. You can use the Browser ID to interact with these tabs using browser tools:\n${e}\n</browser_context>`
          });
        }
        h.push(...co({
          selectedContext: t,
          simulatedMsgReason: u,
          modelInfo: n.modelInfo,
          environmentParamForSubagent: !0 === n.featureFlags?.environmentParamForSubagent,
          babysitV2Prompt: !0 === n.featureFlags?.babysitV2Prompt,
          enablePrCreationForgeGuidance: !0 === n.featureFlags?.prCreationForgeGuidance,
          resolvedMode: i
        }));
        for (const e of Z) h.push({
          type: "text",
          text: e
        });
        return Xy.histogram(e, performance.now() - X), Qy.histogram(e, performance.now() - b), {
          userContent: h,
          selectedImages: f,
          selectedVideos: g,
          selectedDocuments: y,
          imageFilePaths: w,
          videoFilePaths: v,
          documentFilePaths: _
        };
      }