const SW = (e, t, r, n) => {
        const s = n?.preferRedactedRead ? e.get(gt.Mfc) : e.get(gt._As);
        r = r ?? "latest";
        const o = n?.enableLineNumbersArg ?? !1,
          i = n?.enableNegativeOffset ?? !1,
          c = n?.useMinimalHarness ?? !1,
          u = !0 === n?.useExplicitOffsetLimitDescription,
          p = !0 === t.useSparseReadLineNumbers,
          m = function (e) {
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
            useExplicitOffsetLimitDescription: u,
            useMinimalHarness: c,
            hasToolDescriptionOverride: void 0 !== n?.toolDescription
          }) ? "true" : "false",
          h = e => {
            if (0 === e.length) return;
            const t = ["The following cursor rule files are relevant to the files you just read:", ...e.map(e => {
              const t = e.content.trimEnd(),
                r = t.length > 0 ? t : "(Rule file is empty.)";
              return `- ${e.fullPath || "(unknown rule path)"}\n${r}`;
            })];
            return t.push("Consider these rules if they affect your changes."), t.join("\n\n");
          },
          f = e => e.relatedCursorRules ?? [],
          y = new WeakMap(),
          w = e => y.get(e) ?? [],
          v = e => {
            if (0 === e.length) return;
            const t = e.map(e => {
              const t = e.description || "(No description)";
              return `- ${e.fullPath}\n${t}`;
            });
            return ["The following skills may be relevant to the files you just read:", ...t].join("\n\n");
          };
        const _ = c ? "ViewImage" : function (e) {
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
          b = n?.toolDescription ?? function ({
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
            useMinimalHarnessDescription: c,
            useSparseReadLineNumbersDescription: p,
            useExplicitOffsetLimitDescription: u
          }),
          S = Wr(c ? nt.Ik({
            path: nt.Yj().describe("The absolute path of the image to view.")
          }) : bW({
            version: r,
            includeEnableLineNumbers: o,
            includeNegativeOffset: i,
            useSparseReadLineNumbers: p
          }), n?.machineIds, n?.machineIdParameterSchema);
        return Ar("READ", {
          name: _,
          descriptionGenerator: e => b,
          parameters: S,
          execute: $r(S, async (e, t, r, i) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const u = WH(c, (0, d.VI)(e.withName("readExecute")), !1),
                p = Kr(n?.machineIds, r),
                h = "target_file" in r ? r.target_file : r.path;
              let f = await n?.fileOperationLockManager?.waitForLock(u.ctx, h);
              WH(c, {
                [Symbol.dispose]: () => f?.[Symbol.dispose]()
              }, !1);
              const w = YL(h);
              if (hc(u.ctx, w, "read"), (0, Is.XG)(w)) {
                const e = (0, O.Hv)(u.ctx),
                  t = void 0 !== e ? function (e) {
                    let t = encodeURIComponent(e);
                    return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
                  }(e) : void 0,
                  r = (l = eW(w)).endsWith(".txt") ? l.slice(0, -4) : l.endsWith(".json") ? l.slice(0, -5) : l,
                  n = void 0 !== e ? r === e || r === t : void 0;
                VH.info(u.ctx, "Model accessed agent transcript path", {
                  tool: "read",
                  toolCallId: i.toolCallId,
                  wasOwnTranscript: n
                });
              }
              let v, _;
              if ("line_range" in r && void 0 !== r.line_range) {
                const [e, t] = r.line_range;
                v = e, _ = t - e + 1;
              } else ("offset" in r || "limit" in r) && (v = "offset" in r ? r.offset : void 0, _ = "limit" in r ? r.limit : void 0);
              v = fW(v), _ = fW(_);
              const b = r.include_line_numbers;
              o && VH.info(u.ctx, "nal.read.include_line_numbers_arg", {
                modelPassedArg: void 0 !== b,
                includeLineNumbersValue: b ?? !1,
                path: w,
                toolCallId: i.toolCallId
              }), void 0 === v && void 0 === _ || VH.info(u.ctx, "Read called with offset or limit", {
                offset: v,
                limit: _,
                path: w,
                toolCallId: i.toolCallId
              });
              const S = new OH.Qc({
                  path: w,
                  offset: v,
                  limit: _,
                  includeLineNumbers: b
                }),
                k = new OH.D8({
                  args: S,
                  result: void 0
                });
              let I,
                x = 0;
              const E = await t.executeToolCall(u.ctx, mW(k), i.toolCallId, async e => {
                if (XH.test(w)) {
                  const e = w.toLowerCase().match(/\.([^.]+)$/)?.[1] ?? "unknown";
                  throw new Or(`Cannot read binary files of type ${e}`);
                }
                const t = new oE.a2({
                    path: w,
                    toolCallId: i.toolCallId,
                    offset: v,
                    limit: _
                  }),
                  r = r => s.execute(e, t, {
                    execId: r,
                    hookContextCollector: i.hookContextCollector,
                    ...(void 0 !== p ? {
                      machineId: p
                    } : {})
                  });
                let o = await r(wr(i.toolCallId));
                const c = function (e, t) {
                  switch (e.result.case) {
                    case "fileNotFound":
                      return "file_not_found";
                    case "invalidFile":
                      return (0, qi.om)(e.result.value.reason) ? "partial_image" : void 0;
                    case "error":
                      return void 0 !== yo(t) ? "partial_image" : void 0;
                    default:
                      return;
                  }
                }(o, w);
                if (void 0 !== c && (f?.[Symbol.dispose](), f = void 0, o = await async function (e, {
                  toolCallId: t,
                  missed: r,
                  miss: n,
                  retry: s
                }) {
                  const o = await e.get(gI)?.waitForEarlierCalls(t, 12e4, {
                    includeSettled: !0,
                    toolNames: QH
                  });
                  if (void 0 === o) return r;
                  if (!o.settled) return r;
                  const i = await s();
                  return "success" === i.result.case && j(e, ZH.applied(void 0, {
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
                  miss: c,
                  retry: async () => (f = await n?.fileOperationLockManager?.waitForLock(u.ctx, h), r(wr(`${i.toolCallId}:${ZH.name}`)))
                })), "success" === o.result.case) {
                  const t = o.result.value,
                    r = t.path,
                    n = t.fileSize,
                    s = Number(n),
                    c = !0 === t.rangeApplied,
                    l = t.totalLines,
                    u = t.output;
                  let d, p;
                  if ("data" === u.case) {
                    let n = u.value;
                    if (UH(n, r)) {
                      const t = YH.get(r);
                      if (void 0 !== t) d = t, VH.info(e, "Using cached PDF text content", {
                        path: r,
                        toolCallId: i.toolCallId
                      });else {
                        d = function (e) {
                          return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
                        }(await HH(n)), YH.set(r, d), VH.info(e, "Converted PDF binary to text content", {
                          path: r,
                          toolCallId: i.toolCallId
                        });
                      }
                    }
                    if (void 0 === d) {
                      const o = go(n, r);
                      if (void 0 !== o) {
                        const r = await $i(e, n, {
                          mimeType: o,
                          source: "read"
                        });
                        r.data !== n && (n = r.data, t.outputBlobId = void 0);
                      }
                      let c = t.outputBlobId;
                      const l = i.stateHandler?.getBlobStore();
                      return l ? (I = n.byteLength, c && 0 !== c.length ? await l.setBlobLocallyOnly(e, c, n) : (c = await (0, a.Bk)(n), await l.setBlob(e, c, n)), new OH.uX({
                        result: {
                          case: "success",
                          value: new OH.A2({
                            output: {
                              case: "dataBlobId",
                              value: c
                            },
                            isEmpty: !1,
                            exceededLimit: !1,
                            totalLines: 0,
                            fileSize: s,
                            path: r,
                            readRange: void 0
                          })
                        }
                      })) : new OH.uX({
                        result: {
                          case: "success",
                          value: new OH.A2({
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
                  if (void 0 !== d) p = d;else {
                    if ("content" !== u.case) throw x++, new Or("Unknown output type");
                    p = u.value;
                  }
                  if ("" === p && !c) return hW("", 0, s, r, void 0, b);
                  if (c) {
                    const e = gW(l, v, _);
                    return hW(p, l, s, r, e?.readRange ?? new OH.E8({
                      startLine: 1,
                      endLine: l
                    }), b);
                  }
                  const m = p.split("\n"),
                    h = m.length,
                    f = gW(h, v, _);
                  if (void 0 !== f) {
                    return hW(m.slice(f.startIndex, f.endIndex).join("\n"), h, s, r, f.readRange, b);
                  }
                  const g = new OH.E8({
                      startLine: 1,
                      endLine: h
                    }),
                    y = i.stateHandler?.getBlobStore();
                  if (y && p.length > 1e4 && p.length <= JH) {
                    const n = new TextEncoder().encode(p);
                    I = n.byteLength;
                    let o = t.outputBlobId;
                    return o && 0 !== o.length ? await y.setBlobLocallyOnly(e, o, n) : (o = await (0, a.Bk)(n), await y.setBlob(e, o, n)), new OH.uX({
                      result: {
                        case: "success",
                        value: new OH.A2({
                          output: {
                            case: "contentBlobId",
                            value: o
                          },
                          isEmpty: !1,
                          exceededLimit: !1,
                          totalLines: h,
                          fileSize: s,
                          path: r,
                          readRange: g,
                          includeLineNumbers: b
                        })
                      }
                    });
                  }
                  return hW(p, h, s, r, g, b);
                }
                switch (x++, o.result.case) {
                  case "error":
                    throw new Jr({
                      clientVisibleErrorMessage: o.result.value.error,
                      modelVisibleErrorMessage: o.result.value.error,
                      error: o.result.value.error
                    });
                  case "rejected":
                    throw new qr(o.result.value.reason || "Read operation rejected");
                  case "fileNotFound":
                    throw new Or("File not found");
                  case "permissionDenied":
                    throw new Or("Permission denied");
                  case "invalidFile":
                    throw new Or(`${o.result.value.reason || "Path is not a valid file to read"}: ${w}`);
                  default:
                    throw new Error("Unknown error");
                }
              }, e => mW(new OH.D8({
                ...k,
                result: e
              })), i.hookContextCollector);
              if ("success" === E.result.case) {
                const {
                    path: e
                  } = E.result.value,
                  t = e => (i.stateHandler?.readPaths?.has(e) ?? !1) || (i.stepReadPathDedup?.has(e) ?? !1),
                  r = e => {
                    i.stateHandler?.recordReadPath((0, g.nr)(e)), i.stepReadPathDedup?.add(e);
                  },
                  n = !t(e);
                if (pW(u.ctx, E.result.value, function (e, t) {
                  return void 0 !== t ? "limited" : void 0 !== e ? "offset_to_end" : "full_file";
                }(v, _), n ? "first" : "repeat", I, m), n && i.cursorRules && i.cursorRules.length > 0) {
                  const n = function ({
                    readPaths: e,
                    rules: t,
                    workspacePaths: r
                  }) {
                    const n = new Map();
                    for (const s of e) for (const e of t) {
                      if (!rv(e, r)) continue;
                      if (!e.fullPath) continue;
                      if (!ov(e, s, r)) continue;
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
                    s.length > 0 && (E.result.value.relatedCursorRules = s);
                  }
                }
                if (n && i.agentSkills && i.agentSkills.length > 0) {
                  const n = function ({
                      readPaths: e,
                      skills: t,
                      workspacePaths: r
                    }) {
                      const n = new Map();
                      for (const s of e) for (const e of t) e.disableModelInvocation || e.parseError || e.fullPath && (n.has(e.fullPath) || dv(e, s, r) && n.set(e.fullPath, e));
                      return n;
                    }({
                      readPaths: [e],
                      skills: mv(i.agentSkills, i.stateHandler?.agentType),
                      workspacePaths: i.workspacePaths ?? []
                    }),
                    s = [];
                  for (const [e, o] of Array.from(n.entries()).sort((e, t) => e[0].localeCompare(t[0]))) {
                    const n = nW(e);
                    t(n) || (s.push(o), r(n));
                  }
                  s.length > 0 ? y.set(E.result.value, s) : y.delete(E.result.value);
                } else y.delete(E.result.value);
                if (r(e), e.endsWith("SKILL.md")) {
                  const t = se(u.ctx),
                    r = function (e, t) {
                      if (!t || 0 === t.length) return;
                      const r = rW(e);
                      return t.find(e => {
                        const t = e.fullPath;
                        return !!t && rW(t) === r;
                      });
                    }(e, i.agentSkills),
                    n = r ?? function (e, t) {
                      if (!t || 0 === t.length) return;
                      const r = rW(e);
                      return t.find(e => {
                        const t = e.fullPath;
                        return !!t && rW(t) === r;
                      });
                    }(e, i.cursorRules),
                    s = n?.plugin,
                    o = n?.marketplace,
                    a = n?.pluginId,
                    c = n?.marketplaceId;
                  t.trackSkillUsed(u.ctx, {
                    plugin: s,
                    marketplace: o,
                    pluginId: a,
                    marketplaceId: c
                  }), ae(u.ctx, {
                    entrypoint: "agent_read",
                    stateHandler: i.stateHandler,
                    userMessageText: await oe(u.ctx, i.stateHandler).catch(() => {}),
                    skillId: tW(e),
                    skillSource: It(e),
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
              return oW.increment(u.ctx, 1), sW.histogram(u.ctx, x), mc(w) && "success" === E.result.case && "content" === E.result.value.output?.case && fc(u.ctx, Buffer.byteLength(E.result.value.output.value, "utf8"), "read"), E;
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              KH(c);
            }
            var l;
          }, mW(new OH.D8()), {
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
                  const r = (0, a.nj)(t),
                    o = await n.blobStore.getBlob(e, t);
                  if (!o) throw new Error(`Failed to hydrate blob ${r} for tool Read`);
                  s.set(r, o);
                }
              }
            }
            if (!r) return (0, l.hU)("Unknown error", !0);
            const i = (e, t) => {
              const r = go(e, t);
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
                if (r.value.isEmpty) return (0, l.hU)("File is empty.");
                if (r.value.exceededLimit) return (0, l.hU)(`Requested content exceeds maximum allowed characters (100000 characters). The file is ${r.value.fileSize} bytes.\nPlease use offset and limit parameters to read specific portions of the file, or use the 'grep' tool to search for specific content.`, !0);
                {
                  const e = r.value.output;
                  if (!e) return (0, l.hU)("Unknown error: no output", !0);
                  switch (e.case) {
                    case "content":
                    case "contentBlobId":
                      {
                        let n;
                        if ("content" === e.case) n = e.value;else {
                          const t = (0, a.nj)(e.value),
                            o = s.get(t);
                          if (!o) throw new Error(`Content blob not hydrated for render: ${t} (path: ${r.value.path})`);
                          n = a.bO.deserialize(o);
                        }
                        const i = r.value.path,
                          c = r.value.totalLines,
                          u = r.value.readRange?.startLine ?? 1;
                        if (qH(i)) {
                          const e = MH(n),
                            t = h(f(r.value)),
                            s = v(w(r.value));
                          let o = e;
                          return t && (o = `${o}\n\n${t}`), s && (o = `${o}\n\n${s}`), (0, l.hU)(o);
                        }
                        const d = r.value.includeLineNumbers ?? (!o && (t.enableLineNumbers ?? !1)),
                          m = lo({
                            content: n,
                            filePath: i,
                            startLineNumber: u,
                            totalLineNumbersInFile: c,
                            formattingOptions: {
                              ...t,
                              gpt5StyleLineNumbers: !p && t.gpt5StyleLineNumbers,
                              gpt5CodexCatN: !p && t.gpt5CodexCatN,
                              enableLineNumbers: d,
                              sparseLineNumbers: p ? 10 : t.sparseLineNumbers
                            }
                          }, {
                            addAmountOfOmittedLines: void 0 !== r.value.readRange && (r.value.readRange.startLine > 1 || r.value.readRange.endLine < c)
                          }),
                          g = h(f(r.value)),
                          y = v(w(r.value));
                        let _ = m;
                        return g && (_ = `${_}\n\n${g}`), y && (_ = `${_}\n\n${y}`), (0, l.hU)(_);
                      }
                    case "data":
                      return i(e.value, r.value.path);
                    case "dataBlobId":
                      {
                        const t = e.value,
                          {
                            path: n
                          } = r.value,
                          o = (0, a.nj)(t),
                          c = s.get(o);
                        if (!c) throw new Error(`Image blob not hydrated for render: ${o} (path: ${n})`);
                        return i(c, n);
                      }
                    case void 0:
                      return (0, l.hU)("Unknown error: no output case", !0);
                    default:
                      throw new Error(`Unhandled output case: ${e}`);
                  }
                }
              case "error":
                return (0, l.hU)(`Error: ${r.value.errorMessage}`, !0);
              case void 0:
                return (0, l.hU)("Unknown error", !0);
              default:
                throw new Error(`Unhandled result case: ${r}`);
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return mW(new OH.D8({
              result: new OH.uX({
                result: {
                  case: "error",
                  value: new OH.vO({
                    errorMessage: t
                  })
                }
              })
            }));
          }
        });
      };
      var kW = function (e, t, r) {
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
        IW = function (e) {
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
      const xW = (0, u.h)("@anysphere/agent/tools/read-lints");
      function EW(e) {
        return new ts.Dm_({
          tool: {
            case: "readLintsToolCall",
            value: e
          }
        });
      }
      function CW(e, t) {
        return new xH.Qi({
          result: {
            case: "success",
            value: new xH.Yk({
              fileDiagnostics: e,
              totalFiles: e.length,
              totalDiagnostics: t
            })
          }
        });
      }
      function TW(e) {
        return new xH.Qi({
          result: {
            case: "error",
            value: new xH.Tm({
              errorMessage: e
            })
          }
        });
      }