Do.DIVERGENCE_CHECK_COOLDOWN_MS = 1e4;
      var No = function (e, t, r) {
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
        Uo = function (e) {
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
      const Fo = (0, x.h)("local-exec:mcp");
      function $o(e, t) {
        const r = s.relative(e, t);
        return "" === r || !s.isAbsolute(r) && ".." !== r && !r.startsWith(`..${s.sep}`);
      }
      function Lo(e) {
        return e instanceof Error && "code" in e && "string" == typeof e.code ? e.code : void 0;
      }
      function jo(e) {
        return new so._Z({
          content: {
            case: "text",
            value: new so.zN({
              text: e
            })
          }
        });
      }
      function Go(e) {
        const t = e.replace(/\s/g, "_").replace(/[^a-zA-Z0-9_.-]/g, "").replace(/\.+/g, ".");
        return "." === t || ".." === t ? t.replace(/\./g, "_") : 0 === t.length ? "_" : t;
      }
      class zo {
        constructor(e, t, r, n, s = tt.g4, o, i) {
          this.toolSet = e, this.permissionsService = t, this.pendingDecisionProvider = r, this.projectDir = n, this.fileOutputThresholdBytes = s, this.elicitationFactory = o, this.ensureMcpServersLoaded = i;
        }
        async describeDisconnectedServer(e, t) {
          const r = new Set(t.filter(e => "" !== e));
          if (0 === r.size) return;
          let n;
          try {
            n = await this.toolSet.getClients(e);
          } catch {
            return;
          }
          const s = Object.entries(n).find(([e, t]) => r.has(e) || r.has(t.serverName));
          if (void 0 === s) return;
          const [o, i] = s;
          let a;
          try {
            a = await i.getState(e);
          } catch {
            return;
          }
          if ("ready" === a.kind) return;
          const c = (0, d.ggl)((0, d.Lxn)(a));
          if (void 0 === c) return;
          return `MCP server "${o}" has no callable tools right now. ${c}${"error" === a.kind && a.message ? ` (${a.message})` : ""}`;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = No(r, (0, E.VI)(e.withName("LocalMcpToolExecutor.execute")), !1).ctx,
              a = t.serverIdentifier || t.providerIdentifier;
            await this.ensureMcpServersLoaded?.(i, [a]);
            const c = await this.toolSet.getTools(i),
              l = Array.from(new Set(c.map(e => e.clientKey))).sort(),
              u = c.find(e => e.clientKey === a && e.toolName === t.toolName),
              d = await async function (e, t, r) {
                const n = !t.skipApproval && (await r.permissionsService.shouldBlockMcp(e, t, r.toolDef?.annotations));
                if (!n) return;
                const s = await xt(n, {
                  onNeedsApproval: async (e, n) => {
                    if ("mcp" !== n.type) return new so.iz({
                      result: {
                        case: "error",
                        value: new so.Nh({
                          error: "Invalid approval details type for MCP execution"
                        })
                      }
                    });
                    const s = await r.pendingDecisionProvider.requestApproval({
                      type: Bs.Mcp,
                      details: {
                        name: n.name,
                        toolName: n.toolName,
                        providerIdentifier: n.providerIdentifier,
                        source: r.toolDef?.source,
                        args: n.args,
                        reason: n.reason ?? e,
                        canAllowlist: n.canAllowlist,
                        smartModeApprovalReason: n.smartModeApprovalReason,
                        smartModeApprovalRequestId: n.smartModeApprovalRequestId
                      },
                      toolCallId: t.toolCallId
                    });
                    return s.approved ? t.smartModeApprovalOnly ? new so.iz({
                      result: {
                        case: "approved",
                        value: new so.Ke()
                      }
                    }) : null : new so.iz({
                      result: {
                        case: "rejected",
                        value: new so.xo({
                          reason: `User rejected MCP: ${t.name}${s.reason ? ` - ${s.reason}` : ""}`
                        })
                      }
                    });
                  },
                  onUserRejected: e => new so.iz({
                    result: {
                      case: "error",
                      value: new so.Nh({
                        error: `User rejected MCP: ${t.name}${e ? ` - ${e}` : ""}`
                      })
                    }
                  }),
                  onPermissionDenied: (e, r) => {
                    const n = `MCP tool execution blocked: ${t.name} - ${e}`;
                    return new so.iz({
                      result: {
                        case: "permissionDenied",
                        value: new so.HQ({
                          error: n,
                          isReadonly: r?.isReadonly ?? !1
                        })
                      }
                    });
                  }
                });
                return s ?? void 0;
              }(i, t, {
                permissionsService: this.permissionsService,
                pendingDecisionProvider: this.pendingDecisionProvider,
                toolDef: u
              });
            if (void 0 !== d) return d;
            const p = await this.toolSet.getToolSet(i);
            let m;
            try {
              m = await p.execute(t.name, Object.fromEntries(Object.entries(t.args).map(([e, t]) => [e, t.toJson()])), t.toolCallId, this.elicitationFactory);
            } catch (e) {
              let r = e;
              if ((0, no._o)(r) && t.providerIdentifier.length > 0 && !c.some(e => e.clientKey === t.providerIdentifier || e.providerIdentifier === t.providerIdentifier) && (r = new no.bm(t.providerIdentifier, l)), r instanceof no.bm) {
                const e = await this.describeDisconnectedServer(i, [a, t.providerIdentifier]);
                return void 0 !== e ? new so.iz({
                  result: {
                    case: "error",
                    value: new so.Nh({
                      error: e
                    })
                  }
                }) : new so.iz({
                  result: {
                    case: "serverNotFound",
                    value: new so.JL({
                      name: r.serverName,
                      availableServers: r.availableServers
                    })
                  }
                });
              }
              if ((0, no._o)(r)) return new so.iz({
                result: {
                  case: "toolNotFound",
                  value: new so.WV({
                    name: r.toolName,
                    availableTools: r.availableTools
                  })
                }
              });
              throw r;
            }
            const h = [];
            for (const e of m.content) {
              const r = e.type;
              if ("text" === r) {
                const t = e;
                h.push(jo(t.text));
              } else if ("resource" === r) h.push(jo((0, no.SW)(e)));else if ("image" === r) {
                const r = e,
                  n = "string" == typeof r.data ? Buffer.from(r.data, "base64") : Buffer.alloc(0);
                let s;
                try {
                  s = await (0, oo.O5)(n);
                } catch (e) {
                  Fo.warn(i, "Omitting undecodable MCP tool image", {
                    toolName: t.toolName,
                    mimeType: "string" == typeof r.mimeType ? r.mimeType.slice(0, 100) : typeof r.mimeType,
                    bytes: n.byteLength,
                    error: e instanceof Error ? e.message : String(e)
                  }), h.push(jo(`[Image omitted: the tool returned ${o = r.mimeType, "string" == typeof o && /^image\/[\w.+-]{1,40}$/.test(o) ? o : "image"} data (${n.byteLength} bytes) that could not be decoded.]`));
                  continue;
                }
                h.push(new so._Z({
                  content: {
                    case: "image",
                    value: new so.do({
                      data: s.data,
                      mimeType: s.mimeType
                    })
                  }
                }));
              } else if ("image" !== r) {
                const t = (0, no.SW)(e);
                h.push(jo(t));
              }
            }
            const f = await (0, tt._y)({
              contentItems: h,
              thresholdBytes: this.fileOutputThresholdBytes,
              write: e => async function (e, t) {
                const r = s.join(t, tt.YW),
                  o = s.join(r, `${(0, et.randomUUID)()}.txt`);
                await (0, n.mkdir)(s.dirname(o), {
                  recursive: !0
                });
                const i = e.slice(0, tt.Ol),
                  a = i.split("\n").length,
                  c = Buffer.byteLength(i, "utf8");
                return await (0, n.writeFile)(o, i, "utf8"), new rt.pV({
                  filePath: o,
                  sizeBytes: BigInt(c),
                  lineCount: BigInt(a)
                });
              }(e, this.projectDir)
            });
            if (void 0 === f) throw new Error("Failed to materialize MCP text output");
            const g = m.structuredContent && "object" == typeof m.structuredContent && !Array.isArray(m.structuredContent) ? Gn.Struct.fromJson(m.structuredContent) : void 0,
              y = new so.QW({
                content: f,
                isError: m.isError,
                structuredContent: g
              });
            return new so.iz({
              result: {
                case: "success",
                value: y
              }
            });
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Uo(r);
          }
          var o;
        }
      }
      class Ho {
        constructor(e, t) {
          this.mcpLease = e, this.ensureMcpServersLoaded = t;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = No(r, (0, E.VI)(e.withName("LocalListMcpResourcesExecutor.execute")), !1).ctx;
            try {
              if (t.server) {
                await this.ensureMcpServersLoaded?.(n, [t.server]);
                const e = await this.mcpLease.getClients(n),
                  r = e[t.server] ?? Object.values(e).find(e => e.serverName === t.server);
                if (!r) return new so.kP({
                  result: {
                    case: "error",
                    value: new so.w2({
                      error: `Server "${t.server}" not found`
                    })
                  }
                });
                const s = await this.listResourcesFromClient(n, r, t.server, !0);
                return new so.kP({
                  result: {
                    case: "success",
                    value: new so.T2({
                      resources: s
                    })
                  }
                });
              }
              const e = await this.mcpLease.getClients(n),
                r = new Set(),
                s = await this.mcpLease.getTools(n);
              for (const e of s) r.add(e.providerIdentifier), r.add(`user-${e.providerIdentifier}`);
              const o = [];
              for (const [t, s] of Object.entries(e)) {
                if (r.size > 0 && !r.has(t)) continue;
                const e = await this.listResourcesFromClient(n, s, t);
                o.push(...e);
              }
              return new so.kP({
                result: {
                  case: "success",
                  value: new so.T2({
                    resources: o
                  })
                }
              });
            } catch (e) {
              const t = e instanceof Error ? e.message : String(e);
              return new so.kP({
                result: {
                  case: "error",
                  value: new so.w2({
                    error: `Failed to list MCP resources: ${t}`
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Uo(r);
          }
        }
        async listResourcesFromClient(e, t, r, n = !1) {
          const s = await t.getState(e);
          if ("ready" !== s.kind && (!n || "loading" !== s.kind)) return [];
          const o = await t.listResources(e);
          return o && o.resources ? o.resources.map(e => new so.X2({
            uri: e.uri,
            name: e.name,
            description: e.description,
            mimeType: e.mimeType,
            server: r,
            annotations: e.annotations
          })) : [];
        }
      }
      class Wo {
        constructor(e, t = ".", r, n = [], s, o) {
          this.mcpLease = e, this.projectDir = t, this.permissionsService = r, this.pendingDecisionProvider = s, this.ensureMcpServersLoaded = o, this.workspacePaths = n.filter(e => e.length > 0);
        }
        resolveProjectDir(e) {
          const t = e.get(d.IjH),
            r = t?.find(e => "string" == typeof e && e.length > 0);
          return r || (this.workspacePaths.length > 0 ? this.workspacePaths[0] : this.projectDir);
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = No(r, (0, E.VI)(e.withName("LocalReadMcpResourceExecutor.execute")), !1).ctx,
              i = t.smartModeApproval?.reason;
            if (void 0 !== i) {
              if (void 0 === this.pendingDecisionProvider) return new so.ZD({
                result: {
                  case: "error",
                  value: new so.Jx({
                    uri: t.uri,
                    error: "Auto-review approval provider is not configured"
                  })
                }
              });
              const e = await this.pendingDecisionProvider.requestApproval({
                type: Bs.Mcp,
                details: {
                  name: "FetchMcpResource",
                  toolName: "FetchMcpResource",
                  providerIdentifier: t.server,
                  args: {
                    server: Gn.Value.fromJson(t.server),
                    uri: Gn.Value.fromJson(t.uri),
                    ...(void 0 !== t.downloadPath ? {
                      downloadPath: Gn.Value.fromJson(t.downloadPath)
                    } : {})
                  },
                  reason: "smartMode",
                  canAllowlist: !1,
                  smartModeApprovalReason: i,
                  smartModeApprovalRequestId: t.smartModeApproval?.requestId
                },
                toolCallId: t.toolCallId
              });
              if (!e.approved) return new so.ZD({
                result: {
                  case: "rejected",
                  value: new so.Dh({
                    reason: "User rejected MCP resource fetch" + (e.reason ? ` - ${e.reason}` : "")
                  })
                }
              });
            }
            await this.ensureMcpServersLoaded?.(o, [t.server]);
            const a = await this.mcpLease.getClients(o),
              c = a[t.server] ?? Object.values(a).find(e => e.serverName === t.server);
            if (!c) return new so.ZD({
              result: {
                case: "error",
                value: new so.Jx({
                  uri: t.uri,
                  error: `Server "${t.server}" not found`
                })
              }
            });
            try {
              if ("ready" !== (await c.getState(o)).kind) return new so.ZD({
                result: {
                  case: "error",
                  value: new so.Jx({
                    uri: t.uri,
                    error: `Server "${t.server}" is not ready`
                  })
                }
              });
              const e = await c.readResource(o, {
                uri: t.uri
              });
              if (!e || !e.contents || 0 === e.contents.length) return new so.ZD({
                result: {
                  case: "notFound",
                  value: new so.ov({
                    uri: t.uri
                  })
                }
              });
              const r = e.contents[0];
              if (t.downloadPath) {
                const e = await async function (e, t) {
                  const r = s.resolve(e),
                    o = await (0, n.realpath)(r),
                    i = s.resolve(r, t.replace(/^\/+/, ""));
                  if (!$o(r, i)) throw new Error("downloadPath must stay within the workspace");
                  let a = s.dirname(i);
                  for (;;) try {
                    if (!$o(o, await (0, n.realpath)(a))) throw new Error("downloadPath must stay within the workspace");
                    break;
                  } catch (e) {
                    if ("ENOENT" !== Lo(e)) throw e;
                    const t = s.dirname(a);
                    if (t === a) throw e;
                    a = t;
                  }
                  if (await (0, n.mkdir)(s.dirname(i), {
                    recursive: !0
                  }), !$o(o, await (0, n.realpath)(s.dirname(i)))) throw new Error("downloadPath must stay within the workspace");
                  try {
                    if ((await (0, n.lstat)(i)).isSymbolicLink()) throw new Error("downloadPath must stay within the workspace");
                  } catch (e) {
                    if ("ENOENT" !== Lo(e)) throw e;
                  }
                  return i;
                }(this.resolveProjectDir(o), t.downloadPath);
                if (r.text) await (0, n.writeFile)(e, r.text, "utf8");else if (r.blob) {
                  const t = Buffer.from(r.blob, "base64");
                  await (0, n.writeFile)(e, t);
                }
                return new so.ZD({
                  result: {
                    case: "success",
                    value: new so.KZ({
                      uri: t.uri,
                      name: r.name,
                      description: r.description,
                      mimeType: r.mimeType
                    })
                  }
                });
              }
              if (r.text) return new so.ZD({
                result: {
                  case: "success",
                  value: new so.KZ({
                    uri: t.uri,
                    name: r.name,
                    description: r.description,
                    mimeType: r.mimeType,
                    annotations: r.annotations,
                    metaJson: (0, d.Qw5)(r._meta),
                    content: {
                      case: "text",
                      value: r.text
                    }
                  })
                }
              });
              if (r.blob) {
                const e = Buffer.from(r.blob, "base64");
                return new so.ZD({
                  result: {
                    case: "success",
                    value: new so.KZ({
                      uri: t.uri,
                      name: r.name,
                      description: r.description,
                      mimeType: r.mimeType,
                      annotations: r.annotations,
                      metaJson: (0, d.Qw5)(r._meta),
                      content: {
                        case: "blob",
                        value: e
                      }
                    })
                  }
                });
              }
              return new so.ZD({
                result: {
                  case: "error",
                  value: new so.Jx({
                    uri: t.uri,
                    error: "Failed to read resource"
                  })
                }
              });
            } catch (e) {
              const r = e instanceof Error ? e.message : String(e);
              return Fo.warn(o, "LocalReadMcpResourceExecutor.execute failed", {
                server: t.server,
                hasDownloadPath: Boolean(t.downloadPath),
                errorName: e instanceof Error ? e.name : typeof e,
                errorMessage: r
              }), new so.ZD({
                result: {
                  case: "error",
                  value: new so.Jx({
                    uri: t.uri,
                    error: `Failed to read MCP resource: ${r}`
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Uo(r);
          }
        }
      }
      async function Ko(e, t) {
        const r = Go(t),
          o = (0, s.join)(e, d.FHy, r, d.J6s);
        let i;
        try {
          i = await (0, n.readdir)(o);
        } catch (e) {
          if ("ENOENT" === e?.code) return {
            toolNames: [],
            toolsDirExists: !1
          };
          throw e;
        }
        const a = await Promise.all(i.map(async e => {
            if (e.endsWith(".json")) try {
              const t = await (0, n.readFile)((0, s.join)(o, e), "utf8");
              return (0, d.TGP)(t);
            } catch {
              return;
            }
          })),
          c = new Set();
        for (const e of a) e && c.add(e);
        return {
          toolNames: Array.from(c).sort((e, t) => e.localeCompare(t)),
          toolsDirExists: !0
        };
      }
      const Vo = (0, x.h)("local-exec:mcp-disk-freshness-on-access"),
        Yo = "/mcps/",
        Zo = (0, Jn.Pu)("mcp.discovery_freshness.check", {
          description: "MCP discovery surface freshness comparison outcome against canonical live tools",
          labelNames: ["surface", "outcome"]
        }),
        Qo = (0, Jn.v5)("mcp.discovery_freshness.missing_tools", {
          description: "Number of tools present in canonical live state but missing from the observed discovery surface",
          labelNames: ["surface"]
        }),
        Xo = (0, Jn.v5)("mcp.discovery_freshness.extra_tools", {
          description: "Number of tools present on the observed discovery surface but absent from canonical live state",
          labelNames: ["surface"]
        }),
        ei = (0, Jn.v5)("mcp.discovery_freshness.symmetric_difference", {
          description: "Total symmetric difference between canonical live tools and the observed discovery surface",
          labelNames: ["surface"]
        }),
        ti = new Map();
      function ri(e) {
        const t = e.replace(/\\/g, "/");
        return t.endsWith("/mcps") ? `${t}/` : t;
      }
      async function ni({
        ctx: e,
        mcpStateAccessor: t,
        projectDir: r,
        sanitizedServerFolder: n,
        readDiskCatalog: s,
        state: o
      }) {
        let i = o;
        if (void 0 === i) try {
          i = await t.getState(e);
        } catch (t) {
          return void Vo.warn(e, "mcp_disk_state_read_failed", {
            error_type: t instanceof Error ? t.name : typeof t
          });
        }
        const a = i.servers.find(e => Go(e.serverIdentifier) === n);
        if (void 0 === a) return;
        let c;
        try {
          c = await s(r, a.serverIdentifier);
        } catch (t) {
          return void Vo.warn(e, "mcp_disk_catalog_read_failed", {
            error_type: t instanceof Error ? t.name : typeof t
          });
        }
        if (!c.toolsDirExists) return;
        const l = a.tools.map(e => e.toolName).filter(e => e.length > 0).sort((e, t) => e.localeCompare(t));
        !function ({
          ctx: e,
          serverIdentifier: t,
          canonicalToolNames: r,
          observedToolNames: n
        }) {
          const s = new Set(n),
            o = new Set(r),
            i = r.filter(e => !s.has(e)),
            a = n.filter(e => !o.has(e)),
            c = 0 === i.length && 0 === a.length ? "match" : "mismatch",
            l = {
              surface: "disk"
            };
          Zo.increment(e, 1, {
            ...l,
            outcome: c
          }), Qo.histogram(e, i.length, l), Xo.histogram(e, a.length, l), ei.histogram(e, i.length + a.length, l), "mismatch" === c && Vo.warn(e, "mcp_disk_discovery_freshness_mismatch", {
            server_identifier: t,
            missing_tool_count: i.length,
            extra_tool_count: a.length
          });
        }({
          ctx: e,
          serverIdentifier: a.serverIdentifier,
          canonicalToolNames: l,
          observedToolNames: c.toolNames
        });
      }
      function si(e, t, r, n = Ko) {
        if (void 0 === r || !function (e) {
          return void 0 !== e && ri(e).includes(Yo);
        }(r)) return;
        const s = function (e) {
          const t = ri(e),
            r = t.indexOf(Yo);
          if (-1 === r) return;
          const n = t.slice(0, r),
            s = t.slice(r + 6).split("/").filter(Boolean);
          return 0 !== n.length ? 0 === s.length ? {
            projectDir: n,
            kind: "mcps_root"
          } : {
            projectDir: n,
            kind: "server",
            sanitizedServerFolder: s[0]
          } : void 0;
        }(r);
        if (void 0 === s) return;
        let o, i;
        const a = "mcps_root" === s.kind;
        "mcps_root" === s.kind ? (o = `${s.projectDir}\0__mcps_root__`, i = void 0) : (o = `${s.projectDir}\0${s.sanitizedServerFolder}`, i = s.sanitizedServerFolder);
        const c = ti.get(o);
        void 0 !== c && clearTimeout(c);
        const l = e,
          u = setTimeout(() => {
            ti.delete(o);
            (async () => {
              if (a) {
                const e = await t.getState(l);
                for (const r of e.servers) {
                  const o = Go(r.serverIdentifier);
                  await ni({
                    ctx: l,
                    mcpStateAccessor: t,
                    projectDir: s.projectDir,
                    sanitizedServerFolder: o,
                    readDiskCatalog: n,
                    state: e
                  });
                }
              } else void 0 !== i && (await ni({
                ctx: l,
                mcpStateAccessor: t,
                projectDir: s.projectDir,
                sanitizedServerFolder: i,
                readDiskCatalog: n
              }));
            })().catch(e => {
              Vo.warn(l, "mcp_disk_discovery_freshness_schedule_failed", {
                error_type: e instanceof Error ? e.name : typeof e
              });
            });
          }, 2e3);
        ti.set(o, u);
      }
      var oi = function (e, t, r) {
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
        ii = function (e) {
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
      function ai(e) {
        return `Path '${e}' could not be verified while resolving symlinks. This can happen when access is denied or the path contains a symlink loop.`;
      }
      function ci(e, t, r) {
        const n = function (e, t) {
          let r;
          for (const n of t) (0, R.ZU)({
            basePath: n,
            targetPath: e
          }) && (void 0 === r || n.length > r.length) && (r = n);
          return r;
        }((0, s.resolve)(e, t), r);
        return void 0 === n || n === e;
      }
      async function li(e, t) {
        const r = Promise.all(e.map(async e => {
          const r = t(e);
          return {
            item: e,
            path: r,
            mtimeMs: await (0, n.stat)(r).then(e => e.mtimeMs, () => 0)
          };
        }));
        let s;
        try {
          s = await (0, Se.wj)(r, 2e3, "stat timed out");
        } catch (t) {
          if (t instanceof Se.MU) return e;
          throw t;
        }
        return s.sort((e, t) => t.mtimeMs - e.mtimeMs || (e.path < t.path ? -1 : e.path > t.path ? 1 : 0)), s.map(({
          item: e
        }) => e);
      }
      function ui(e, t, r) {
        return function (e, t, r) {
          const n = e.trim();
          if ("" === n) return {
            files: [],
            totalFiles: 0,
            clientTruncated: !1,
            ripgrepTruncated: !1
          };
          const s = [],
            o = new to();
          let i = 0,
            a = 0;
          for (; ro(n, a, o);) {
            const e = a,
              r = o.lineEnd;
            a = o.nextStart, i < t && s.push(n.slice(e, r)), i++;
          }
          return {
            files: s,
            totalFiles: Ws(i),
            clientTruncated: i > t,
            ripgrepTruncated: i >= r
          };
        }(e, t, r);
      }
      function di(e, t, r) {
        return function (e, t, r) {
          const n = e.trim();
          if ("" === n) return {
            counts: [],
            totalFiles: 0,
            totalMatches: 0,
            clientTruncated: !1,
            ripgrepTruncated: !1
          };
          const s = [],
            o = new to();
          let i = 0;
          for (; ro(n, i, o);) {
            const e = i,
              t = o.lineEnd;
            if (i = o.nextStart, t === e) continue;
            const r = n.lastIndexOf(":", t - 1);
            if (r < e || r === e) continue;
            const a = n.slice(r + 1, t).trim(),
              c = parseInt(a, 10);
            Number.isFinite(c) && s.push({
              file: n.slice(e, r),
              count: c
            });
          }
          const a = s.length;
          let c = 0;
          for (let e = 0; e < s.length; e++) {
            const t = s[e];
            void 0 !== t && (c += t.count);
          }
          const l = [],
            u = a < t ? a : t;
          for (let e = 0; e < u; e++) {
            const t = s[e];
            void 0 !== t && l.push(t);
          }
          return {
            counts: l,
            totalFiles: Ws(a),
            totalMatches: Ws(c),
            clientTruncated: a > t,
            ripgrepTruncated: a >= r
          };
        }(e, t, r);
      }