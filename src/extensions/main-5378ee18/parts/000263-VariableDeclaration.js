const U = async () => {
            if (0 === t.externalLinks.length) return {
              linkContents: [],
              externalDocumentInfos: [],
              externalImages: []
            };
            const r = t.externalLinks.map((e, t) => ({
                link: e,
                i: t
              })),
              o = await (0, au.PH)(r, async ({
                link: t,
                i: r
              }) => {
                const o = await n.webScraperService.getContentInWebsiteFast(e, t.url);
                if (null === o) return {
                  linkContent: void 0,
                  documentInfo: void 0,
                  imageData: void 0
                };
                if (void 0 !== o.imageData && o.imageData.length > 0 && void 0 !== o.imageMimeType) return {
                  linkContent: void 0,
                  documentInfo: void 0,
                  imageData: {
                    imageBytes: o.imageData,
                    mimeType: o.imageMimeType
                  }
                };
                if (o.partialParsedPageContents.length <= Sve) return {
                  linkContent: {
                    url: o.pageUrl,
                    title: o.pageTitle,
                    content: o.partialParsedPageContents
                  },
                  documentInfo: void 0,
                  imageData: void 0
                };
                const s = await (async t => {
                  const {
                    content: r,
                    url: n,
                    title: o,
                    index: s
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
                    const i = (0, _K.Nz)(t) || "link.md",
                      a = i.lastIndexOf("."),
                      l = `${i.slice(0, a)}-${s}${i.slice(a)}`;
                    let c = r;
                    if (c.length > xve) {
                      const t = c.length - xve;
                      c = c.slice(0, xve) + `\n\n[${t.toLocaleString()} characters truncated due to size]`, uve.warn(e, "Truncated external link content before writing", {
                        url: n,
                        originalLength: r.length,
                        truncatedLength: c.length
                      });
                    }
                    const u = `Source URL: ${n}\nTitle: ${o}\n\n` + c,
                      d = new TextEncoder().encode(u);
                    return await N(d, l);
                  } catch (t) {
                    return void uve.warn(e, "Failed to write external link content to file", {
                      url: n,
                      error: t instanceof Error ? t.message : String(t)
                    });
                  }
                })({
                  content: o.partialParsedPageContents,
                  url: o.pageUrl,
                  title: o.pageTitle,
                  index: r
                });
                if (void 0 !== s) return {
                  linkContent: void 0,
                  documentInfo: s,
                  imageData: void 0
                };
                let i = o.partialParsedPageContents;
                if (i.length > Sve) {
                  const e = i.length - Sve;
                  i = i.slice(0, Sve) + `\n\n[${e.toLocaleString()} characters truncated due to size]`;
                }
                return {
                  linkContent: {
                    url: o.pageUrl,
                    title: o.pageTitle,
                    content: i
                  },
                  documentInfo: void 0,
                  imageData: void 0
                };
              }, {
                max: 4
              }),
              s = [],
              i = [],
              a = [];
            for (const e of o) void 0 !== e.linkContent && s.push(e.linkContent), void 0 !== e.documentInfo && i.push(e.documentInfo), void 0 !== e.imageData && a.push(e.imageData);
            return {
              linkContents: s,
              externalDocumentInfos: i,
              externalImages: a
            };
          },
          B = async () => {
            const n = await (async () => Promise.all(t.selectedPullRequests.map(async t => {
                if (void 0 !== t.blobId && t.blobId.length > 0) {
                  if (!r) throw new Error("Blob store is required to hydrate selected pull request blob");
                  const n = await r.getBlob(e, t.blobId);
                  if (!n) throw new Error("Selected pull request blob not found");
                  return ee.UL.fromBinary(n);
                }
                return t;
              })))(),
              o = await (async () => Promise.all(t.gitPrDiffSelections.map(async t => {
                if (void 0 !== t.blobId && t.blobId.length > 0) {
                  if (!r) throw new Error("Blob store is required to hydrate git PR diff selection blob");
                  const n = await r.getBlob(e, t.blobId);
                  if (!n) throw new Error("Git PR diff selection blob not found");
                  return ee.vf.fromBinary(n);
                }
                return t;
              })))(),
              s = await (async () => {
                const n = [],
                  o = new Set(),
                  s = new TextDecoder(),
                  i = e => {
                    0 === e.length || o.has(e) || (o.add(e), n.push(e));
                  },
                  a = await Promise.all(t.extraContextEntries.map(async t => {
                    if (void 0 !== t.dataOrBlobId.case) {
                      if ("data" === t.dataOrBlobId.case) return t.dataOrBlobId.value;
                      if ("blobId" === t.dataOrBlobId.case) {
                        if (!r) throw new Error("Blob store is required to hydrate extra context blob");
                        const n = await r.getBlob(e, t.dataOrBlobId.value);
                        if (!n) throw new Error("Extra context blob not found");
                        return s.decode(n);
                      }
                    }
                  }));
                for (const e of a) void 0 !== e && i(e);
                for (const e of t.extraContext) i(e);
                return n;
              })();
            return {
              prs: n,
              diffs: o,
              extra: s
            };
          },
          $ = performance.now(),
          q = t.externalLinks.length > 0,
          j = t.documentations.length > 0,
          J = t.selectedPullRequests.length > 0 || t.gitPrDiffSelections.length > 0 || t.extraContextEntries.length > 0 || t.extraContext.length > 0,
          z = await (async () => {
            const t = performance.now(),
              r = await U();
            return hve.histogram(e, performance.now() - t, {
              hasWork: q ? "true" : "false"
            }), r;
          })(),
          H = await (async () => {
            const r = performance.now(),
              o = await (async () => {
                if (0 === t.documentations.length) return;
                const r = t.documentations.map(e => ({
                  docId: e.docId,
                  name: e.name
                }));
                return n.documentationHydrationService.hydrateDocumentation(e, r, l);
              })();
            return mve.histogram(e, performance.now() - r, {
              hasWork: j ? "true" : "false"
            }), o;
          })(),
          W = await (async () => {
            const t = performance.now(),
              r = await B();
            return fve.histogram(e, performance.now() - t, {
              hasWork: J ? "true" : "false"
            }), r;
          })(),
          {
            prs: G,
            diffs: Y,
            extra: V
          } = W,
          K = (q ? 1 : 0) + (j ? 1 : 0) + (J ? 1 : 0);
        gve.histogram(e, K), pve.histogram(e, performance.now() - $);
        const Z = performance.now();
        for (const e of z.externalDocumentInfos) v.push(e.path), O.push(e);
        for (const e of z.externalImages) p.push({
          type: "image",
          image: e.imageBytes,
          mimeType: e.mimeType
        });
        if (z.linkContents.length > 0) {
          let e = '<external_links>\n### Potentially Relevant Websearch Results\n\nYou should respond as if these information are known to you. Refrain from saying "I am unable to browse the internet" or "I don\'t have access to the internet" or "I\'m unable to provide real-time news updates". This is your internet search results. Please always cite any links you referenced from the above search results in your response in markdown format.\n\n-------\n';
          for (const t of z.linkContents) e += `Website URL: ${t.url}\nWebsite Title: ${t.title}\nWebsite Content:\n${t.content}\n____\n\n`;
          e += "</external_links>", p.push({
            type: "text",
            text: e
          });
        }
        if (O.length > 0) {
          const e = O.map(e => `- ${e.path}`).join("\n");
          p.push({
            type: "text",
            text: `<uploaded_documents>\nThe following documents have been saved to your filesystem. You can read them using your file-reading tool or other tools:\n${e}\n</uploaded_documents>`
          });
        }
        if (D.length > 0) {
          const e = D.map(e => `- ${e.path}`).join("\n"),
            t = function (e) {
              return nve({
                agentType: e.agentType,
                backgroundAgentSource: e.backgroundAgentSource,
                featureFlags: e.featureFlags
              });
            }(n) ? " You can watch them using your WatchVideo subagent." : "";
          p.push({
            type: "text",
            text: `<attached_videos>\nThe following videos have been attached by the user and saved to your filesystem.${t}\n${e}\n</attached_videos>`
          });
        }
        if (void 0 !== H && H.chunks.length > 0) {
          let e = "<documentation_context>\n## Potentially Relevant Documentation:\n-------\n";
          for (const t of H.chunks) e += `Document Name: ${t.docName}\nDocument URL: ${t.pageUrl}\nDocument content:\n${t.documentationChunk}\n____\n\n`;
          e += "</documentation_context>", p.push({
            type: "text",
            text: e
          });
        }
        const {
            selectedSkills: X,
            regularRules: Q
          } = Dve(t),
          te = !0 === n.featureFlags?.dropCustomPromptContext;
        if (!te && Q.length > 0) {
          const e = "<cursor_rules_context>\nCursor Rules are extra documentation provided by the user to help the AI understand the codebase.\nUse them if they seem useful to the users most recent query, but do not use them if they seem unrelated.\n",
            t = "</cursor_rules_context>",
            r = Q.map(e => `Rule Name: ${e.fullPath ? function (e) {
              const t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")),
                r = t >= 0 ? e.substring(t + 1) : e;
              return r.toLowerCase().endsWith(".mdc") ? r.substring(0, r.length - 4) : r;
            }(e.fullPath) : "Cursor Rule"}\nDescription: ${e.content?.slice(0, _ve) ?? ""}`).join("\n\n");
          p.push({
            type: "text",
            text: `${e}\n${r}\n${t}\n\n`
          });
        }
        const re = new Set(),
          ne = new Set(),
          oe = e => `${CG(e)}:${Ive(e).toLowerCase()}`;
        if (!te && X.length > 0) {
          for (const t of X) {
            const r = t.fullPath?.trim();
            r && !re.has(r) && (re.add(r), ne.add(oe(r)), df(e, {
              entrypoint: "manually_attached",
              skillId: Ive(r),
              skillSource: CG(r),
              plugin: t.plugin,
              marketplace: t.marketplace,
              pluginId: t.pluginId,
              marketplaceId: t.marketplaceId,
              identityPath: r,
              workspacePaths: o.env?.workspacePaths,
              skillContent: Mve(r, o) ?? (!0 === t.isFullFileContent ? t.content : void 0)
            }));
          }
          p.push({
            type: "text",
            text: qve(X) ?? ""
          });
        }
        if (t.cursorCommands.length > 0) {
          for (const r of t.cursorCommands) {
            const t = r.fullPath?.trim() || Ave(r, o);
            if (!t || !Ove(t) || 0 === r.content.trim().length || re.has(t) || ne.has(oe(t))) continue;
            re.add(t), ne.add(oe(t));
            const n = Pve(t, o),
              s = r.pluginCapability?.pluginId || n?.pluginId,
              i = n?.plugin;
            df(e, {
              entrypoint: "manually_attached",
              skillId: Ive(t),
              skillSource: CG(t),
              ...(i ? {
                plugin: i
              } : {}),
              ...(s ? {
                pluginId: s
              } : {}),
              identityPath: t,
              workspacePaths: o.env?.workspacePaths,
              skillContent: Mve(t, o)
            });
          }
          const r = t.cursorCommands.map(e => `\n\n--- Cursor Command: ${e.name} ---\n${e.content}\n--- End Command ---`).join("\n");
          r && p.push({
            type: "text",
            text: `<cursor_commands>${r}\n</cursor_commands>`
          });
        }
        var se;
        t.gitDiff && p.push(DK((se = t.gitDiff).content, se.fullContentLengthCharCount, "git_diff", "Relevant Diff: The following is the git diff of uncommitted changes in the working tree:\n\n")), t.gitDiffFromBranchToMain && p.push(function (e) {
          return DK(e.content, e.fullContentLengthCharCount, "git_diff_from_branch_to_main", "Relevant Diff: The following is the git diff from the current branch to the main/default branch:\n\n");
        }(t.gitDiffFromBranchToMain)), t.gitCommits.length > 0 && p.push(IK(t.gitCommits)), G.length > 0 && p.push(FK(G));
        const ie = !0 === n.modelInfo?.isComposerMatterhorn && !0 === n.modelInfo?.isRawTrainingSlug ? [] : t.recentAgentsContext?.recentAgents ?? [];
        if (ie.length > 0) {
          const e = ie.map(e => {
            const t = e.overview?.trim(),
              r = t ? `\n  overview: ${t}` : "";
            return `- ${e.name}${r}\n  transcript_path: ${e.path}`;
          }).join("\n");
          p.push({
            type: "text",
            text: `<recent_agents_context>\nThe user has other recent agent conversations available as transcript files.\nIf they seem relevant to the user's current query, you may read them for additional context.\nDo not read full transcript files in one go; search and read in targeted chunks.\n${e}\n</recent_agents_context>`
          });
        }
        if (t.selectedSubagents.length > 0) {
          const e = t.selectedSubagents.map(e => e.name).join(", ");
          p.push({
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
          p.push({
            type: "text",
            text: `<pr_review_context>\nThe user has attached diffs from a pull request\n${e}\n</pr_review_context>`
          });
        }
        if (t.consoleLogs.length > 0) {
          const e = t.consoleLogs.map(e => `${e.level} ${new Date(e.timestamp).toLocaleTimeString()}: ${e.message}`).join("\n");
          p.push({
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
          p.push({
            type: "text",
            text: `<selected_ui_elements>\nThe following UI elements have been selected by the user from the runtime.\n${e}\n</selected_ui_elements>`
          });
        }
        if (t.selectedBrowsers.length > 0) {
          const e = t.selectedBrowsers.map(e => `- ${e.pageTitle || "Untitled"}\n  URL: ${e.url}\n  Browser ID: ${e.browserId}`).join("\n");
          p.push({
            type: "text",
            text: `<browser_context>\nThe user has attached the following browser tab(s) as context. You can use the Browser ID to interact with these tabs using browser tools:\n${e}\n</browser_context>`
          });
        }
        p.push(...sZ({
          selectedContext: t,
          simulatedMsgReason: c,
          modelInfo: n.modelInfo,
          environmentParamForSubagent: !0 === n.featureFlags?.environmentParamForSubagent,
          babysitV2Prompt: !0 === n.featureFlags?.babysitV2Prompt,
          enablePrCreationForgeGuidance: !0 === n.featureFlags?.prCreationForgeGuidance,
          resolvedMode: i
        }));
        for (const e of V) p.push({
          type: "text",
          text: e
        });
        return bve.histogram(e, performance.now() - Z), wve.histogram(e, performance.now() - w), {
          userContent: p,
          selectedImages: h,
          selectedVideos: m,
          selectedDocuments: f,
          imageFilePaths: g,
          videoFilePaths: y,
          documentFilePaths: v
        };