const wWe = (e, t, r, n) => {
        const o = n?.preferRedactedRead ? e.get(GW.Mfc) : e.get(GW._As);
        r = r ?? "latest";
        const s = n?.enableLineNumbersArg ?? !1,
          i = n?.enableNegativeOffset ?? !1,
          a = n?.useMinimalHarness ?? !1,
          l = !0 === n?.useExplicitOffsetLimitDescription,
          c = !0 === t.useSparseReadLineNumbers,
          u = function (e) {
            if (!e.useExplicitOffsetLimitDescription || e.useMinimalHarness || e.hasToolDescriptionOverride) return !1;
            switch (e.promptVersion) {
              case "cursor-0226":
              case "haiku":
                return !1;
              case "dsv3-1018":
              case "dsv3-1205":
              case "gpt5-codex":
              case "codex-cloud":
              case "latest":
                return !0;
              default:
                {
                  const t = e.promptVersion;
                  throw new Error(`Unhandled version: ${t}`);
                }
            }
          }({
            promptVersion: r,
            useExplicitOffsetLimitDescription: l,
            useMinimalHarness: a,
            hasToolDescriptionOverride: void 0 !== n?.toolDescription
          }) ? "true" : "false",
          d = e => {
            if (0 === e.length) return;
            const t = ["The following cursor rule files are relevant to the files you just read:", ...e.map(e => {
              const t = e.content.trimEnd(),
                r = t.length > 0 ? t : "(Rule file is empty.)";
              return `- ${e.fullPath || "(unknown rule path)"}\n${r}`;
            })];
            return t.push("Consider these rules if they affect your changes."), t.join("\n\n");
          },
          p = e => e.relatedCursorRules ?? [],
          h = new WeakMap(),
          m = e => h.get(e) ?? [],
          f = e => {
            if (0 === e.length) return;
            const t = e.map(e => {
              const t = e.description || "(No description)";
              return `- ${e.fullPath}\n${t}`;
            });
            return ["The following skills may be relevant to the files you just read:", ...t].join("\n\n");
          };
        const g = a ? "ViewImage" : function (e) {
            switch (e) {
              case "dsv3-1018":
                return "read_file";
              case "gpt5-codex":
              case "codex-cloud":
                return "ReadFile";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "haiku":
                return "Read";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r),
          y = n?.toolDescription ?? function ({
            version: e,
            includeLineNumbersInDescription: t,
            useMinimalHarnessDescription: r,
            useSparseReadLineNumbersDescription: n,
            useExplicitOffsetLimitDescription: o
          }) {
            if (r) return "View an image on the local filesystem. This tool can only view IMAGE files. For normal file reads use the Shell tool.";
            const s = "- Lines in the output are numbered starting at 1, using following format: LINE_NUMBER|LINE_CONTENT",
              i = t && !n,
              a = function ({
                useExplicitOffsetLimitDescription: e
              }) {
                return e ? "- Omit offset and limit to read the entire file.\n- Provide offset and limit to read a specific line range (especially for long files)." : "- You can optionally specify a line offset and limit (especially handy for long files), but it's recommended to read the whole file by not providing these parameters.";
              }({
                useExplicitOffsetLimitDescription: o
              });
            switch (e) {
              case "cursor-0226":
                return "Reads a file from the local filesystem. This tool can also read image files when called with the appropriate path. Formats supported: jpeg/jpg, png, gif, webp.";
              case "dsv3-1018":
                return `\nReads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n${a}\n${i ? `${s}.\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'.`;
              case "dsv3-1205":
                return `Reads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n${a}\n${i ? `${s}\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.`;
              case "gpt5-codex":
              case "codex-cloud":
              case "latest":
                return `Reads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n${a}\n${i ? `${s}\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.\n\nPDF Support:\n- PDF files are converted into text content automatically (subject to the same character limits as other files).`;
              case "haiku":
                return `Reads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n- For partial file reads, use the line_range parameter with [start_line, end_line] format (1-indexed, inclusive). Example: [100, 150] reads lines 100 through 150.\n- It's recommended to read the whole file by not providing line_range, unless the file is too large.\n${i ? `${s}\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.\n\nPDF Support:\n- PDF files are converted into text content automatically (subject to the same character limits as other files).`;
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }({
            version: r,
            includeLineNumbersInDescription: !s,
            useMinimalHarnessDescription: a,
            useSparseReadLineNumbersDescription: c,
            useExplicitOffsetLimitDescription: l
          }),
          v = KY(a ? ys.Ik({
            path: ys.Yj().describe("The absolute path of the image to view.")
          }) : vWe({
            version: r,
            includeEnableLineNumbers: s,
            includeNegativeOffset: i,
            useSparseReadLineNumbers: c
          }), n?.machineIds, n?.machineIdParameterSchema);
        return OY("READ", {
          name: g,
          descriptionGenerator: e => y,
          parameters: v,
          execute: zY(v, async (e, t, r, i) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const c = JHe(a, (0, ph.VI)(e.withName("readExecute")), !1),
                d = ZY(n?.machineIds, r),
                p = "target_file" in r ? r.target_file : r.path;
              let m = await n?.fileOperationLockManager?.waitForLock(c.ctx, p);
              JHe(a, {
                [Symbol.dispose]: () => m?.[Symbol.dispose]()
              }, !1);
              const f = aje(p);
              if (L0(c.ctx, f, "read"), (0, _K.XG)(f)) {
                const e = em(c.ctx),
                  t = void 0 !== e ? function (e) {
                    let t = encodeURIComponent(e);
                    return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
                  }(e) : void 0,
                  r = (l = ZHe(f)).endsWith(".txt") ? l.slice(0, -4) : l.endsWith(".json") ? l.slice(0, -5) : l,
                  n = void 0 !== e ? r === e || r === t : void 0;
                HHe.info(c.ctx, "Model accessed agent transcript path", {
                  tool: "read",
                  toolCallId: i.toolCallId,
                  wasOwnTranscript: n
                });
              }
              let g, y;
              if ("line_range" in r && void 0 !== r.line_range) {
                const [e, t] = r.line_range;
                g = e, y = t - e + 1;
              } else ("offset" in r || "limit" in r) && (g = "offset" in r ? r.offset : void 0, y = "limit" in r ? r.limit : void 0);
              g = pWe(g), y = pWe(y);
              const v = r.include_line_numbers;
              s && HHe.info(c.ctx, "nal.read.include_line_numbers_arg", {
                modelPassedArg: void 0 !== v,
                includeLineNumbersValue: v ?? !1,
                path: f,
                toolCallId: i.toolCallId
              }), void 0 === g && void 0 === y || HHe.info(c.ctx, "Read called with offset or limit", {
                offset: g,
                limit: y,
                path: f,
                toolCallId: i.toolCallId
              });
              const w = new tR.Qc({
                  path: f,
                  offset: g,
                  limit: y,
                  includeLineNumbers: v
                }),
                b = new tR.D8({
                  args: w,
                  result: void 0
                });
              let _,
                S = 0;
              const x = await t.executeToolCall(c.ctx, uWe(b), i.toolCallId, async e => {
                if (KHe.test(f)) {
                  const e = f.toLowerCase().match(/\.([^.]+)$/)?.[1] ?? "unknown";
                  throw new BY(`Cannot read binary files of type ${e}`);
                }
                const t = new mG.a2({
                    path: f,
                    toolCallId: i.toolCallId,
                    offset: g,
                    limit: y
                  }),
                  r = r => o.execute(e, t, {
                    execId: r,
                    hookContextCollector: i.hookContextCollector,
                    ...(void 0 !== d ? {
                      machineId: d
                    } : {})
                  });
                let s = await r(_Y(i.toolCallId));
                const a = YHe(s, f);
                if (void 0 !== a && (m?.[Symbol.dispose](), m = void 0, s = await async function (e, {
                  toolCallId: t,
                  missed: r,
                  miss: n,
                  retry: o
                }) {
                  const s = await e.get(Dke)?.waitForEarlierCalls(t, 12e4, {
                    includeSettled: !0,
                    toolNames: VHe
                  });
                  if (void 0 === s) return r;
                  if (!s.settled) return r;
                  const i = await o();
                  return "success" === i.result.case && zm(e, GHe.applied(void 0, {
                    log: {
                      miss: n,
                      waited_on: s.waitedOn.join(","),
                      wait_ms: s.waitMs,
                      settled: s.settled
                    }
                  })), i;
                }(e, {
                  toolCallId: i.toolCallId,
                  missed: s,
                  miss: a,
                  retry: async () => (m = await n?.fileOperationLockManager?.waitForLock(c.ctx, p), r(_Y(`${i.toolCallId}:${GHe.name}`)))
                })), "success" === s.result.case) {
                  const t = s.result.value,
                    r = t.path,
                    n = t.fileSize,
                    o = Number(n),
                    a = !0 === t.rangeApplied,
                    l = t.totalLines,
                    c = t.output;
                  let u, d;
                  if ("data" === c.case) {
                    let n = c.value;
                    if (FHe(n, r)) {
                      const t = WHe.get(r);
                      if (void 0 !== t) u = t, HHe.info(e, "Using cached PDF text content", {
                        path: r,
                        toolCallId: i.toolCallId
                      });else {
                        u = function (e) {
                          return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
                        }(await jHe(n)), WHe.set(r, u), HHe.info(e, "Converted PDF binary to text content", {
                          path: r,
                          toolCallId: i.toolCallId
                        });
                      }
                    }
                    if (void 0 === u) {
                      const s = pZ(n, r);
                      if (void 0 !== s) {
                        const r = await aQ(e, n, {
                          mimeType: s,
                          source: "read"
                        });
                        r.data !== n && (n = r.data, t.outputBlobId = void 0);
                      }
                      let a = t.outputBlobId;
                      const l = i.stateHandler?.getBlobStore();
                      return l ? (_ = n.byteLength, a && 0 !== a.length ? await l.setBlobLocallyOnly(e, a, n) : (a = await ut(n), await l.setBlob(e, a, n)), new tR.uX({
                        result: {
                          case: "success",
                          value: new tR.A2({
                            output: {
                              case: "dataBlobId",
                              value: a
                            },
                            isEmpty: !1,
                            exceededLimit: !1,
                            totalLines: 0,
                            fileSize: o,
                            path: r,
                            readRange: void 0
                          })
                        }
                      })) : new tR.uX({
                        result: {
                          case: "success",
                          value: new tR.A2({
                            output: {
                              case: "data",
                              value: n
                            },
                            isEmpty: !1,
                            exceededLimit: !1,
                            totalLines: 0,
                            fileSize: o,
                            path: r,
                            readRange: void 0
                          })
                        }
                      });
                    }
                  }
                  if (void 0 !== u) d = u;else {
                    if ("content" !== c.case) throw S++, new BY("Unknown output type");
                    d = c.value;
                  }
                  if ("" === d && !a) return dWe("", 0, o, r, void 0, v);
                  if (a) {
                    const e = hWe(l, g, y);
                    return dWe(d, l, o, r, e?.readRange ?? new tR.E8({
                      startLine: 1,
                      endLine: l
                    }), v);
                  }
                  const p = d.split("\n"),
                    h = p.length,
                    m = hWe(h, g, y);
                  if (void 0 !== m) {
                    return dWe(p.slice(m.startIndex, m.endIndex).join("\n"), h, o, r, m.readRange, v);
                  }
                  const f = new tR.E8({
                      startLine: 1,
                      endLine: h
                    }),
                    w = i.stateHandler?.getBlobStore();
                  if (w && d.length > 1e4 && d.length <= AHe) {
                    const n = new TextEncoder().encode(d);
                    _ = n.byteLength;
                    let s = t.outputBlobId;
                    return s && 0 !== s.length ? await w.setBlobLocallyOnly(e, s, n) : (s = await ut(n), await w.setBlob(e, s, n)), new tR.uX({
                      result: {
                        case: "success",
                        value: new tR.A2({
                          output: {
                            case: "contentBlobId",
                            value: s
                          },
                          isEmpty: !1,
                          exceededLimit: !1,
                          totalLines: h,
                          fileSize: o,
                          path: r,
                          readRange: f,
                          includeLineNumbers: v
                        })
                      }
                    });
                  }
                  return dWe(d, h, o, r, f, v);
                }
                switch (S++, s.result.case) {
                  case "error":
                    throw new DY({
                      clientVisibleErrorMessage: s.result.value.error,
                      modelVisibleErrorMessage: s.result.value.error,
                      error: s.result.value.error
                    });
                  case "rejected":
                    throw new UY(s.result.value.reason || "Read operation rejected");
                  case "fileNotFound":
                    throw new BY("File not found");
                  case "permissionDenied":
                    throw new BY("Permission denied");
                  case "invalidFile":
                    throw new BY(`${s.result.value.reason || "Path is not a valid file to read"}: ${f}`);
                  default:
                    throw new Error("Unknown error");
                }
              }, e => uWe(new tR.D8({
                ...b,
                result: e
              })), i.hookContextCollector);
              if ("success" === x.result.case) {
                const {
                    path: e
                  } = x.result.value,
                  t = e => (i.stateHandler?.readPaths?.has(e) ?? !1) || (i.stepReadPathDedup?.has(e) ?? !1),
                  r = e => {
                    i.stateHandler?.recordReadPath(Sr(e)), i.stepReadPathDedup?.add(e);
                  },
                  n = !t(e);
                if (cWe(c.ctx, x.result.value, function (e, t) {
                  return void 0 !== t ? "limited" : void 0 !== e ? "offset_to_end" : "full_file";
                }(g, y), n ? "first" : "repeat", _, u), n && i.cursorRules && i.cursorRules.length > 0) {
                  const n = function ({
                    readPaths: e,
                    rules: t,
                    workspacePaths: r
                  }) {
                    const n = new Map();
                    for (const o of e) for (const e of t) {
                      if (!wwe(e, r)) continue;
                      if (!e.fullPath) continue;
                      if (!Swe(e, o, r)) continue;
                      const t = n.get(e.fullPath);
                      t ? t.push(o) : n.set(e.fullPath, [o]);
                    }
                    return n;
                  }({
                    readPaths: [e],
                    rules: i.cursorRules,
                    workspacePaths: i.workspacePaths ?? []
                  });
                  if (n.size > 0) {
                    const e = new Map(i.cursorRules.filter(e => e.fullPath).map(e => [e.fullPath, e])),
                      o = [];
                    for (const s of Array.from(n.keys()).sort()) {
                      if (t(s)) continue;
                      const n = e.get(s);
                      n && (o.push(n), r(s));
                    }
                    o.length > 0 && (x.result.value.relatedCursorRules = o);
                  }
                }
                if (n && i.agentSkills && i.agentSkills.length > 0) {
                  const n = function ({
                      readPaths: e,
                      skills: t,
                      workspacePaths: r
                    }) {
                      const n = new Map();
                      for (const o of e) for (const e of t) e.disableModelInvocation || e.parseError || e.fullPath && (n.has(e.fullPath) || Iwe(e, o, r) && n.set(e.fullPath, e));
                      return n;
                    }({
                      readPaths: [e],
                      skills: Awe(i.agentSkills, i.stateHandler?.agentType),
                      workspacePaths: i.workspacePaths ?? []
                    }),
                    o = [];
                  for (const [e, s] of Array.from(n.entries()).sort((e, t) => e[0].localeCompare(t[0]))) {
                    const n = eWe(e);
                    t(n) || (o.push(s), r(n));
                  }
                  o.length > 0 ? h.set(x.result.value, o) : h.delete(x.result.value);
                } else h.delete(x.result.value);
                if (r(e), e.endsWith("SKILL.md")) {
                  const t = lf(c.ctx),
                    r = function (e, t) {
                      if (!t || 0 === t.length) return;
                      const r = QHe(e);
                      return t.find(e => {
                        const t = e.fullPath;
                        return !!t && QHe(t) === r;
                      });
                    }(e, i.agentSkills),
                    n = r ?? function (e, t) {
                      if (!t || 0 === t.length) return;
                      const r = QHe(e);
                      return t.find(e => {
                        const t = e.fullPath;
                        return !!t && QHe(t) === r;
                      });
                    }(e, i.cursorRules),
                    o = n?.plugin,
                    s = n?.marketplace,
                    a = n?.pluginId,
                    l = n?.marketplaceId;
                  t.trackSkillUsed(c.ctx, {
                    plugin: o,
                    marketplace: s,
                    pluginId: a,
                    marketplaceId: l
                  }), df(c.ctx, {
                    entrypoint: "agent_read",
                    stateHandler: i.stateHandler,
                    userMessageText: await cf(c.ctx, i.stateHandler).catch(() => {}),
                    skillId: XHe(e),
                    skillSource: CG(e),
                    plugin: o,
                    marketplace: s,
                    pluginId: a,
                    marketplaceId: l,
                    toolCallId: i.toolCallId,
                    skillPath: e,
                    identityPath: e,
                    workspacePaths: i.workspacePaths,
                    skillContent: r?.content
                  });
                }
              }
              return rWe.increment(c.ctx, 1), tWe.histogram(c.ctx, S), F0(f) && "success" === x.result.case && "content" === x.result.value.output?.case && U0(c.ctx, Buffer.byteLength(x.result.value.output.value, "utf8"), "read"), x;
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              zHe(a);
            }
            var l;
          }, uWe(new tR.D8()), {
            emitInitialPartialToolCall: void 0 === n?.fileOperationLockManager
          }),
          render: async (e, {
            result: r
          }, n) => {
            const o = new Map();
            if ("success" === r?.case) {
              const t = r.value.output?.case;
              if ("dataBlobId" === t || "contentBlobId" === t) {
                const t = r.value.output.value;
                if (!n.blobStore) throw new Error("Cannot hydrate blobs for tool Read: no blob store available");
                {
                  const r = it(t),
                    s = await n.blobStore.getBlob(e, t);
                  if (!s) throw new Error(`Failed to hydrate blob ${r} for tool Read`);
                  o.set(r, s);
                }
              }
            }
            if (!r) return $c("Unknown error", !0);
            const i = (e, t) => {
              const r = pZ(e, t);
              return {
                content: [{
                  type: "text",
                  text: `Read image file: ${t}`
                }, {
                  type: "image",
                  data: Buffer.from(e).toString("base64"),
                  mimeType: r
                }],
                isError: !1
              };
            };
            switch (r.case) {
              case "success":
                if (r.value.isEmpty) return $c("File is empty.");
                if (r.value.exceededLimit) return $c(`Requested content exceeds maximum allowed characters (100000 characters). The file is ${r.value.fileSize} bytes.\nPlease use offset and limit parameters to read specific portions of the file, or use the 'grep' tool to search for specific content.`, !0);
                {
                  const e = r.value.output;
                  if (!e) return $c("Unknown error: no output", !0);
                  switch (e.case) {
                    case "content":
                    case "contentBlobId":
                      {
                        let n;
                        if ("content" === e.case) n = e.value;else {
                          const t = it(e.value),
                            s = o.get(t);
                          if (!s) throw new Error(`Content blob not hydrated for render: ${t} (path: ${r.value.path})`);
                          n = nt.deserialize(s);
                        }
                        const i = r.value.path,
                          a = r.value.totalLines,
                          l = r.value.readRange?.startLine ?? 1;
                        if (OHe(i)) {
                          const e = RHe(n),
                            t = d(p(r.value)),
                            o = f(m(r.value));
                          let s = e;
                          return t && (s = `${s}\n\n${t}`), o && (s = `${s}\n\n${o}`), $c(s);
                        }
                        const u = r.value.includeLineNumbers ?? (!s && (t.enableLineNumbers ?? !1)),
                          h = iZ({
                            content: n,
                            filePath: i,
                            startLineNumber: l,
                            totalLineNumbersInFile: a,
                            formattingOptions: {
                              ...t,
                              gpt5StyleLineNumbers: !c && t.gpt5StyleLineNumbers,
                              gpt5CodexCatN: !c && t.gpt5CodexCatN,
                              enableLineNumbers: u,
                              sparseLineNumbers: c ? 10 : t.sparseLineNumbers
                            }
                          }, {
                            addAmountOfOmittedLines: void 0 !== r.value.readRange && (r.value.readRange.startLine > 1 || r.value.readRange.endLine < a)
                          }),
                          g = d(p(r.value)),
                          y = f(m(r.value));
                        let v = h;
                        return g && (v = `${v}\n\n${g}`), y && (v = `${v}\n\n${y}`), $c(v);
                      }
                    case "data":
                      return i(e.value, r.value.path);
                    case "dataBlobId":
                      {
                        const t = e.value,
                          {
                            path: n
                          } = r.value,
                          s = it(t),
                          a = o.get(s);
                        if (!a) throw new Error(`Image blob not hydrated for render: ${s} (path: ${n})`);
                        return i(a, n);
                      }
                    case void 0:
                      return $c("Unknown error: no output case", !0);
                    default:
                      throw new Error(`Unhandled output case: ${e}`);
                  }
                }
              case "error":
                return $c(`Error: ${r.value.errorMessage}`, !0);
              case void 0:
                return $c("Unknown error", !0);
              default:
                throw new Error(`Unhandled result case: ${r}`);
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return uWe(new tR.D8({
              result: new tR.uX({
                result: {
                  case: "error",
                  value: new tR.vO({
                    errorMessage: t
                  })
                }
              })
            }));
          }
        });
      };
      var bWe = function (e, t, r) {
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
        _We = function (e) {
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
      const SWe = (0, dt.h)("@anysphere/agent/tools/read-lints");
      function xWe(e) {
        return new X.Dm_({
          tool: {
            case: "readLintsToolCall",
            value: e
          }
        });
      }
      function kWe(e, t) {
        return new CM.Qi({
          result: {
            case: "success",
            value: new CM.Yk({
              fileDiagnostics: e,
              totalFiles: e.length,
              totalDiagnostics: t
            })
          }
        });
      }
      function TWe(e) {
        return new CM.Qi({
          result: {
            case: "error",
            value: new CM.Tm({
              errorMessage: e
            })
          }
        });
      }