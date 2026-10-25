const wEe = (e, t, r, n) => {
        const s = n?.preferRedactedRead ? e.get(DG.Mfc) : e.get(DG._As);
        r = r ?? "latest";
        const o = n?.enableLineNumbersArg ?? !1,
          i = n?.enableNegativeOffset ?? !1,
          a = n?.useMinimalHarness ?? !1,
          c = !0 === n?.useExplicitOffsetLimitDescription,
          l = !0 === t.useSparseReadLineNumbers,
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
            useExplicitOffsetLimitDescription: c,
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
          m = new WeakMap(),
          h = e => m.get(e) ?? [],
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
            useExplicitOffsetLimitDescription: s
          }) {
            if (r) return "View an image on the local filesystem. This tool can only view IMAGE files. For normal file reads use the Shell tool.";
            const o = "- Lines in the output are numbered starting at 1, using following format: LINE_NUMBER|LINE_CONTENT",
              i = t && !n,
              a = function ({
                useExplicitOffsetLimitDescription: e
              }) {
                return e ? "- Omit offset and limit to read the entire file.\n- Provide offset and limit to read a specific line range (especially for long files)." : "- You can optionally specify a line offset and limit (especially handy for long files), but it's recommended to read the whole file by not providing these parameters.";
              }({
                useExplicitOffsetLimitDescription: s
              });
            switch (e) {
              case "cursor-0226":
                return "Reads a file from the local filesystem. This tool can also read image files when called with the appropriate path. Formats supported: jpeg/jpg, png, gif, webp.";
              case "dsv3-1018":
                return `\nReads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n${a}\n${i ? `${o}.\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'.`;
              case "dsv3-1205":
                return `Reads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n${a}\n${i ? `${o}\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.`;
              case "gpt5-codex":
              case "codex-cloud":
              case "latest":
                return `Reads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n${a}\n${i ? `${o}\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.\n\nPDF Support:\n- PDF files are converted into text content automatically (subject to the same character limits as other files).`;
              case "haiku":
                return `Reads a file from the local filesystem. You can access any file directly by using this tool.\nIf the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n- For partial file reads, use the line_range parameter with [start_line, end_line] format (1-indexed, inclusive). Example: [100, 150] reads lines 100 through 150.\n- It's recommended to read the whole file by not providing line_range, unless the file is too large.\n${i ? `${o}\n` : ""}- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.\n\nPDF Support:\n- PDF files are converted into text content automatically (subject to the same character limits as other files).`;
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }({
            version: r,
            includeLineNumbersInDescription: !o,
            useMinimalHarnessDescription: a,
            useSparseReadLineNumbersDescription: l,
            useExplicitOffsetLimitDescription: c
          }),
          w = pW(a ? ys.Ik({
            path: ys.Yj().describe("The absolute path of the image to view.")
          }) : yEe({
            version: r,
            includeEnableLineNumbers: o,
            includeNegativeOffset: i,
            useSparseReadLineNumbers: l
          }), n?.machineIds, n?.machineIdParameterSchema);
        return Vz("READ", {
          name: g,
          descriptionGenerator: e => y,
          parameters: w,
          execute: iW(w, async (e, t, r, i) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = jxe(a, (0, Ju.VI)(e.withName("readExecute")), !1),
                d = mW(n?.machineIds, r),
                p = "target_file" in r ? r.target_file : r.path;
              let h = await n?.fileOperationLockManager?.waitForLock(l.ctx, p);
              jxe(a, {
                [Symbol.dispose]: () => h?.[Symbol.dispose]()
              }, !1);
              const f = ibe(p);
              if (SQ(l.ctx, f, "read"), (0, NH.XG)(f)) {
                const e = bd(l.ctx),
                  t = void 0 !== e ? function (e) {
                    let t = encodeURIComponent(e);
                    return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
                  }(e) : void 0,
                  r = (c = Yxe(f)).endsWith(".txt") ? c.slice(0, -4) : c.endsWith(".json") ? c.slice(0, -5) : c,
                  n = void 0 !== e ? r === e || r === t : void 0;
                zxe.info(l.ctx, "Model accessed agent transcript path", {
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
              g = dEe(g), y = dEe(y);
              const w = r.include_line_numbers;
              o && zxe.info(l.ctx, "nal.read.include_line_numbers_arg", {
                modelPassedArg: void 0 !== w,
                includeLineNumbersValue: w ?? !1,
                path: f,
                toolCallId: i.toolCallId
              }), void 0 === g && void 0 === y || zxe.info(l.ctx, "Read called with offset or limit", {
                offset: g,
                limit: y,
                path: f,
                toolCallId: i.toolCallId
              });
              const v = new EP.Qc({
                  path: f,
                  offset: g,
                  limit: y,
                  includeLineNumbers: w
                }),
                _ = new EP.D8({
                  args: v,
                  result: void 0
                });
              let b,
                S = 0;
              const k = await t.executeToolCall(l.ctx, lEe(_), i.toolCallId, async e => {
                if (Vxe.test(f)) {
                  const e = f.toLowerCase().match(/\.([^.]+)$/)?.[1] ?? "unknown";
                  throw new tW(`Cannot read binary files of type ${e}`);
                }
                const t = new ioe.a2({
                    path: f,
                    toolCallId: i.toolCallId,
                    offset: g,
                    limit: y
                  }),
                  r = r => s.execute(e, t, {
                    execId: r,
                    hookContextCollector: i.hookContextCollector,
                    ...(void 0 !== d ? {
                      machineId: d
                    } : {})
                  });
                let o = await r(qz(i.toolCallId));
                const a = function (e, t) {
                  switch (e.result.case) {
                    case "fileNotFound":
                      return "file_not_found";
                    case "invalidFile":
                      return (0, Ic.om)(e.result.value.reason) ? "partial_image" : void 0;
                    case "error":
                      return void 0 !== AK(t) ? "partial_image" : void 0;
                    default:
                      return;
                  }
                }(o, f);
                if (void 0 !== a && (h?.[Symbol.dispose](), h = void 0, o = await async function (e, {
                  toolCallId: t,
                  missed: r,
                  miss: n,
                  retry: s
                }) {
                  const o = await e.get(bne)?.waitForEarlierCalls(t, 12e4, {
                    includeSettled: !0,
                    toolNames: Kxe
                  });
                  if (void 0 === o) return r;
                  if (!o.settled) return r;
                  const i = await s();
                  return "success" === i.result.case && dp(e, Hxe.applied(void 0, {
                    log: {
                      miss: n,
                      waited_on: o.waitedOn.join(","),
                      wait_ms: o.waitMs,
                      settled: o.settled
                    }
                  })), i;
                }(e, {
                  toolCallId: i.toolCallId,
                  missed: o,
                  miss: a,
                  retry: async () => (h = await n?.fileOperationLockManager?.waitForLock(l.ctx, p), r(qz(`${i.toolCallId}:${Hxe.name}`)))
                })), "success" === o.result.case) {
                  const t = o.result.value,
                    r = t.path,
                    n = t.fileSize,
                    s = Number(n),
                    a = !0 === t.rangeApplied,
                    c = t.totalLines,
                    l = t.output;
                  let u, d;
                  if ("data" === l.case) {
                    let n = l.value;
                    if (Dxe(n, r)) {
                      const t = Wxe.get(r);
                      if (void 0 !== t) u = t, zxe.info(e, "Using cached PDF text content", {
                        path: r,
                        toolCallId: i.toolCallId
                      });else {
                        u = function (e) {
                          return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
                        }(await $xe(n)), Wxe.set(r, u), zxe.info(e, "Converted PDF binary to text content", {
                          path: r,
                          toolCallId: i.toolCallId
                        });
                      }
                    }
                    if (void 0 === u) {
                      const o = PK(n, r);
                      if (void 0 !== o) {
                        const r = await VV(e, n, {
                          mimeType: o,
                          source: "read"
                        });
                        r.data !== n && (n = r.data, t.outputBlobId = void 0);
                      }
                      let a = t.outputBlobId;
                      const c = i.stateHandler?.getBlobStore();
                      return c ? (b = n.byteLength, a && 0 !== a.length ? await c.setBlobLocallyOnly(e, a, n) : (a = await de(n), await c.setBlob(e, a, n)), new EP.uX({
                        result: {
                          case: "success",
                          value: new EP.A2({
                            output: {
                              case: "dataBlobId",
                              value: a
                            },
                            isEmpty: !1,
                            exceededLimit: !1,
                            totalLines: 0,
                            fileSize: s,
                            path: r,
                            readRange: void 0
                          })
                        }
                      })) : new EP.uX({
                        result: {
                          case: "success",
                          value: new EP.A2({
                            output: {
                              case: "data",
                              value: n
                            },
                            isEmpty: !1,
                            exceededLimit: !1,
                            totalLines: 0,
                            fileSize: s,
                            path: r,
                            readRange: void 0
                          })
                        }
                      });
                    }
                  }
                  if (void 0 !== u) d = u;else {
                    if ("content" !== l.case) throw S++, new tW("Unknown output type");
                    d = l.value;
                  }
                  if ("" === d && !a) return uEe("", 0, s, r, void 0, w);
                  if (a) {
                    const e = pEe(c, g, y);
                    return uEe(d, c, s, r, e?.readRange ?? new EP.E8({
                      startLine: 1,
                      endLine: c
                    }), w);
                  }
                  const p = d.split("\n"),
                    m = p.length,
                    h = pEe(m, g, y);
                  if (void 0 !== h) {
                    return uEe(p.slice(h.startIndex, h.endIndex).join("\n"), m, s, r, h.readRange, w);
                  }
                  const f = new EP.E8({
                      startLine: 1,
                      endLine: m
                    }),
                    v = i.stateHandler?.getBlobStore();
                  if (v && d.length > 1e4 && d.length <= Pxe) {
                    const n = new TextEncoder().encode(d);
                    b = n.byteLength;
                    let o = t.outputBlobId;
                    return o && 0 !== o.length ? await v.setBlobLocallyOnly(e, o, n) : (o = await de(n), await v.setBlob(e, o, n)), new EP.uX({
                      result: {
                        case: "success",
                        value: new EP.A2({
                          output: {
                            case: "contentBlobId",
                            value: o
                          },
                          isEmpty: !1,
                          exceededLimit: !1,
                          totalLines: m,
                          fileSize: s,
                          path: r,
                          readRange: f,
                          includeLineNumbers: w
                        })
                      }
                    });
                  }
                  return uEe(d, m, s, r, f, w);
                }
                switch (S++, o.result.case) {
                  case "error":
                    throw new Yz({
                      clientVisibleErrorMessage: o.result.value.error,
                      modelVisibleErrorMessage: o.result.value.error,
                      error: o.result.value.error
                    });
                  case "rejected":
                    throw new eW(o.result.value.reason || "Read operation rejected");
                  case "fileNotFound":
                    throw new tW("File not found");
                  case "permissionDenied":
                    throw new tW("Permission denied");
                  case "invalidFile":
                    throw new tW(`${o.result.value.reason || "Path is not a valid file to read"}: ${f}`);
                  default:
                    throw new Error("Unknown error");
                }
              }, e => lEe(new EP.D8({
                ..._,
                result: e
              })), i.hookContextCollector);
              if ("success" === k.result.case) {
                const {
                    path: e
                  } = k.result.value,
                  t = e => (i.stateHandler?.readPaths?.has(e) ?? !1) || (i.stepReadPathDedup?.has(e) ?? !1),
                  r = e => {
                    i.stateHandler?.recordReadPath(kt(e)), i.stepReadPathDedup?.add(e);
                  },
                  n = !t(e);
                if (cEe(l.ctx, k.result.value, function (e, t) {
                  return void 0 !== t ? "limited" : void 0 !== e ? "offset_to_end" : "full_file";
                }(g, y), n ? "first" : "repeat", b, u), n && i.cursorRules && i.cursorRules.length > 0) {
                  const n = function ({
                    readPaths: e,
                    rules: t,
                    workspacePaths: r
                  }) {
                    const n = new Map();
                    for (const s of e) for (const e of t) {
                      if (!n8(e, r)) continue;
                      if (!e.fullPath) continue;
                      if (!i8(e, s, r)) continue;
                      const t = n.get(e.fullPath);
                      t ? t.push(s) : n.set(e.fullPath, [s]);
                    }
                    return n;
                  }({
                    readPaths: [e],
                    rules: i.cursorRules,
                    workspacePaths: i.workspacePaths ?? []
                  });
                  if (n.size > 0) {
                    const e = new Map(i.cursorRules.filter(e => e.fullPath).map(e => [e.fullPath, e])),
                      s = [];
                    for (const o of Array.from(n.keys()).sort()) {
                      if (t(o)) continue;
                      const n = e.get(o);
                      n && (s.push(n), r(o));
                    }
                    s.length > 0 && (k.result.value.relatedCursorRules = s);
                  }
                }
                if (n && i.agentSkills && i.agentSkills.length > 0) {
                  const n = function ({
                      readPaths: e,
                      skills: t,
                      workspacePaths: r
                    }) {
                      const n = new Map();
                      for (const s of e) for (const e of t) e.disableModelInvocation || e.parseError || e.fullPath && (n.has(e.fullPath) || p8(e, s, r) && n.set(e.fullPath, e));
                      return n;
                    }({
                      readPaths: [e],
                      skills: h8(i.agentSkills, i.stateHandler?.agentType),
                      workspacePaths: i.workspacePaths ?? []
                    }),
                    s = [];
                  for (const [e, o] of Array.from(n.entries()).sort((e, t) => e[0].localeCompare(t[0]))) {
                    const n = Zxe(e);
                    t(n) || (s.push(o), r(n));
                  }
                  s.length > 0 ? m.set(k.result.value, s) : m.delete(k.result.value);
                } else m.delete(k.result.value);
                if (r(e), e.endsWith("SKILL.md")) {
                  const t = Ep(l.ctx),
                    r = function (e, t) {
                      if (!t || 0 === t.length) return;
                      const r = Xxe(e);
                      return t.find(e => {
                        const t = e.fullPath;
                        return !!t && Xxe(t) === r;
                      });
                    }(e, i.agentSkills),
                    n = r ?? function (e, t) {
                      if (!t || 0 === t.length) return;
                      const r = Xxe(e);
                      return t.find(e => {
                        const t = e.fullPath;
                        return !!t && Xxe(t) === r;
                      });
                    }(e, i.cursorRules),
                    s = n?.plugin,
                    o = n?.marketplace,
                    a = n?.pluginId,
                    c = n?.marketplaceId;
                  t.trackSkillUsed(l.ctx, {
                    plugin: s,
                    marketplace: o,
                    pluginId: a,
                    marketplaceId: c
                  }), Cp(l.ctx, {
                    entrypoint: "agent_read",
                    stateHandler: i.stateHandler,
                    userMessageText: await Ip(l.ctx, i.stateHandler).catch(() => {}),
                    skillId: Qxe(e),
                    skillSource: jG(e),
                    plugin: s,
                    marketplace: o,
                    pluginId: a,
                    marketplaceId: c,
                    toolCallId: i.toolCallId,
                    skillPath: e,
                    identityPath: e,
                    workspacePaths: i.workspacePaths,
                    skillContent: r?.content
                  });
                }
              }
              return tEe.increment(l.ctx, 1), eEe.histogram(l.ctx, S), bQ(f) && "success" === k.result.case && "content" === k.result.value.output?.case && kQ(l.ctx, Buffer.byteLength(k.result.value.output.value, "utf8"), "read"), k;
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              Gxe(a);
            }
            var c;
          }, lEe(new EP.D8()), {
            emitInitialPartialToolCall: void 0 === n?.fileOperationLockManager
          }),
          render: async (e, {
            result: r
          }, n) => {
            const s = new Map();
            if ("success" === r?.case) {
              const t = r.value.output?.case;
              if ("dataBlobId" === t || "contentBlobId" === t) {
                const t = r.value.output.value;
                if (!n.blobStore) throw new Error("Cannot hydrate blobs for tool Read: no blob store available");
                {
                  const r = ae(t),
                    o = await n.blobStore.getBlob(e, t);
                  if (!o) throw new Error(`Failed to hydrate blob ${r} for tool Read`);
                  s.set(r, o);
                }
              }
            }
            if (!r) return sc("Unknown error", !0);
            const i = (e, t) => {
              const r = PK(e, t);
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
                if (r.value.isEmpty) return sc("File is empty.");
                if (r.value.exceededLimit) return sc(`Requested content exceeds maximum allowed characters (100000 characters). The file is ${r.value.fileSize} bytes.\nPlease use offset and limit parameters to read specific portions of the file, or use the 'grep' tool to search for specific content.`, !0);
                {
                  const e = r.value.output;
                  if (!e) return sc("Unknown error: no output", !0);
                  switch (e.case) {
                    case "content":
                    case "contentBlobId":
                      {
                        let n;
                        if ("content" === e.case) n = e.value;else {
                          const t = ae(e.value),
                            o = s.get(t);
                          if (!o) throw new Error(`Content blob not hydrated for render: ${t} (path: ${r.value.path})`);
                          n = se.deserialize(o);
                        }
                        const i = r.value.path,
                          a = r.value.totalLines,
                          c = r.value.readRange?.startLine ?? 1;
                        if (Jxe(i)) {
                          const e = Mxe(n),
                            t = d(p(r.value)),
                            s = f(h(r.value));
                          let o = e;
                          return t && (o = `${o}\n\n${t}`), s && (o = `${o}\n\n${s}`), sc(o);
                        }
                        const u = r.value.includeLineNumbers ?? (!o && (t.enableLineNumbers ?? !1)),
                          m = kK({
                            content: n,
                            filePath: i,
                            startLineNumber: c,
                            totalLineNumbersInFile: a,
                            formattingOptions: {
                              ...t,
                              gpt5StyleLineNumbers: !l && t.gpt5StyleLineNumbers,
                              gpt5CodexCatN: !l && t.gpt5CodexCatN,
                              enableLineNumbers: u,
                              sparseLineNumbers: l ? 10 : t.sparseLineNumbers
                            }
                          }, {
                            addAmountOfOmittedLines: void 0 !== r.value.readRange && (r.value.readRange.startLine > 1 || r.value.readRange.endLine < a)
                          }),
                          g = d(p(r.value)),
                          y = f(h(r.value));
                        let w = m;
                        return g && (w = `${w}\n\n${g}`), y && (w = `${w}\n\n${y}`), sc(w);
                      }
                    case "data":
                      return i(e.value, r.value.path);
                    case "dataBlobId":
                      {
                        const t = e.value,
                          {
                            path: n
                          } = r.value,
                          o = ae(t),
                          a = s.get(o);
                        if (!a) throw new Error(`Image blob not hydrated for render: ${o} (path: ${n})`);
                        return i(a, n);
                      }
                    case void 0:
                      return sc("Unknown error: no output case", !0);
                    default:
                      throw new Error(`Unhandled output case: ${e}`);
                  }
                }
              case "error":
                return sc(`Error: ${r.value.errorMessage}`, !0);
              case void 0:
                return sc("Unknown error", !0);
              default:
                throw new Error(`Unhandled result case: ${r}`);
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return lEe(new EP.D8({
              result: new EP.uX({
                result: {
                  case: "error",
                  value: new EP.vO({
                    errorMessage: t
                  })
                }
              })
            }));
          }
        });
      };
      var vEe = function (e, t, r) {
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
        _Ee = function (e) {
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
      const bEe = (0, pe.h)("@anysphere/agent/tools/read-lints");
      function SEe(e) {
        return new L.Dm_({
          tool: {
            case: "readLintsToolCall",
            value: e
          }
        });
      }
      function kEe(e, t) {
        return new QC.Qi({
          result: {
            case: "success",
            value: new QC.Yk({
              fileDiagnostics: e,
              totalFiles: e.length,
              totalDiagnostics: t
            })
          }
        });
      }
      function xEe(e) {
        return new QC.Qi({
          result: {
            case: "error",
            value: new QC.Tm({
              errorMessage: e
            })
          }
        });
      }