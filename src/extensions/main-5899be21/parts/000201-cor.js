async function cor(t, r, e, n, s) {
      const i = await r.holdFileLock(t);
      try {
        const i = o.Uri.parse(t),
          a = o.workspace.asRelativePath(i);
        let u,
          c = await o.workspace.openTextDocument(i).then(t => t.getText());
        if ("vscode-notebook-cell" === i.scheme) {
          const t = o.workspace.notebookDocuments.find(t => t.getCells().find(t => t.document.uri.toString() === i.toString()));
          if (!t) return;
          const r = t.getCells(),
            s = r.find(t => t.document.uri.toString() === i.toString());
          if (!s) return;
          const a = r.map(t => t.document.getText()),
            l = r.filter(t => t.index < s.index).map(t => t.document.getText());
          if (void 0 === l) return;
          if (!a || !l) return;
          c = a.join(n);
          const m = l.join(n).split(n).length;
          u = e.map(t => ({
            ...t,
            range: {
              startLineNumber: t.range.startLineNumber + m,
              startColumn: t.range.startColumn,
              endLineNumber: t.range.endLineNumber + m,
              endColumn: t.range.endColumn
            }
          }));
        }
        const l = r.getModelValue(a),
          m = r.getModelVersion(a);
        if (void 0 === l) return r.initModel(a, c, s), void ("cursor dev" === o.env.appName.toLowerCase() && o.window.showErrorMessage("Cursor Dev: Failed to get previous model value"));
        let d,
          f = u ?? e;
        f.sort((t, r) => r.range.startLineNumber === t.range.startLineNumber ? r.range.startColumn - t.range.startColumn : r.range.startLineNumber - t.range.startLineNumber);
        try {
          let t = l;
          for (const r of f) t = Gir(t, r);
          d = t !== c;
        } catch (t) {
          console.error(t), d = !0;
        }
        void 0 !== m && m + 1 === s || (d = !0), r.updateModelVersion(a, s), 1 === f.length ? await async function (t, r) {
          await t.processModelChange({
            uniqueModelIdentifier: r.uniqueModelIdentifier,
            newModelValue: r.newModelValue,
            deletedRangeInOldModelOneIndexed: Hir(r.change),
            addedRangeInNewModelOneIndexed: Wir(r.change),
            useFullFileDiffForThisCall: r.useFullFileDiffForThisCall
          });
        }(r, {
          newModelValue: c,
          uniqueModelIdentifier: a,
          useFullFileDiffForThisCall: d,
          change: f[0]
        }) : await async function (t, r) {
          let e = r.previousModelValue;
          if (r.useFullFileDiffForThisCall) {
            const n = await async function ({
              past: t,
              current: r,
              diffingProvider: e
            }) {
              const n = await new Promise((n, s) => {
                void 0 !== e ? e.diffLines(r, t, void 0, void 0).then(t => n(t)) : Air(t, r, {
                  timeout: 2e3,
                  callback: (t, r) => {
                    void 0 !== r ? n(r) : s(new Error("Timeout exceeded"));
                  }
                });
              });
              let s = 1 / 0,
                i = -1 / 0,
                o = -1 / 0,
                a = 1;
              n.forEach((t, r) => {
                !0 !== t.added && !0 !== t.removed || (s = Math.min(s, a), "" !== t.value.trim() && (i = Math.max(i, a + t.count - 1)), o = Math.max(o, a + t.count - 1)), a += t.count;
              }), s = Math.max(0, s), i === -1 / 0 && (i = o);
              let u = s - 1,
                c = s - 1,
                l = 1 / 0,
                m = -1 / 0,
                d = 1 / 0,
                f = -1 / 0;
              for (let t = s; t <= i; t++) {
                a = 1;
                const r = n.find((r, e) => {
                  const n = a + r.count,
                    s = a <= t && t < n;
                  return a = n, s;
                });
                void 0 !== r && (!0 === r.added ? (c++, l = Math.min(l, c), m = Math.max(m, c)) : !0 === r.removed ? (u++, d = Math.min(d, u), f = Math.max(f, u)) : (u++, c++));
              }
              if (l !== 1 / 0 || d !== 1 / 0) return l === 1 / 0 && (l = d, m = d), d === 1 / 0 && (d = l, f = m), {
                oldRange: {
                  startLineNumber: d,
                  endLineNumberExclusive: f + 1
                },
                newRange: {
                  startLineNumber: l,
                  endLineNumberExclusive: m + 1
                }
              };
            }({
              past: e,
              current: r.newModelValue
            });
            if (void 0 === n) return;
            const {
              oldRange: s,
              newRange: i
            } = n;
            await t.processModelChange({
              ...r,
              deletedRangeInOldModelOneIndexed: s,
              addedRangeInNewModelOneIndexed: i
            });
          } else for (let n = 0; n < r.changesInReverseOrder.length; n++) {
            const s = r.changesInReverseOrder[n],
              i = Gir(e, s);
            await t.processModelChange({
              ...r,
              newModelValue: i,
              deletedRangeInOldModelOneIndexed: Hir(s),
              addedRangeInNewModelOneIndexed: Wir(s)
            }), e = i;
          }
        }(r, {
          newModelValue: c,
          uniqueModelIdentifier: a,
          changesInReverseOrder: f,
          useFullFileDiffForThisCall: d,
          previousModelValue: l
        });
        const p = await r.compileGlobalDiffTrajectories({});
        if (void 0 === p) throw new Error("Compile Diff Trajectories not registered in extension host");
        return p;
      } finally {
        i();
      }
    }
    const lor = new Xir({
      keepWhitespaceOnlyChanges: !0,
      alwaysUseFullFileDiff: !1,
      includeUnchangedLines: !0
    });
    g6t(ror.Ack, async (t, r) => !0), g6t(ror.GetModelValue, async (t, r) => lor.getModelValue(t.relativePath)), g6t(ror.GetModelValueInRanges, async (t, r) => {
      const e = lor.getModelValue(t.relativePath);
      if (void 0 !== e) return t.ranges.map(t => function (t, r) {
        return function (t, r) {
          let e = t.split("\n");
          const n = r.startLineNumber - 1,
            s = r.endLineNumberInclusive - 1,
            i = r.startColumn - 1,
            o = r.endColumn - 1;
          return e = e.slice(n, s + 1), 1 === e.length ? e[0] = e[0].slice(i, o) : (e[0] = e[0].slice(i), e[e.length - 1] = e[e.length - 1].slice(0, o)), e.join("\n");
        }(t, {
          startColumn: r.startColumn,
          startLineNumber: r.startLineNumber,
          endColumn: r.endColumn,
          endLineNumberInclusive: r.endLineNumber
        });
      }(e, t));
    }), g6t(ror.InitModel, async (t, r) => {
      lor.initModel(t.relativePath, t.currentModelValue, t.modelVersion);
    });
    g6t(ror.CompileGlobalDiffTrajectories, async (t, r) => {
      const e = await lor.compileGlobalDiffTrajectories(t.relativePathToDisplayName);
      return e.map(t => {
        const r = t.diffHistory;
        let e = [];
        for (let t = 0; t < r.length; t++) e.push(r[t].split("\n").map(t => t.slice(0, 600)).join("\n"));
        return {
          ...t,
          diffHistory: e
        };
      });
    }), g6t(ror.IsRevertingToRecentModel, async (t, r) => lor.isRevertingToRecentModel(t.relativePath, t.modelValue)), g6t(ror.IsSuggestingRecentlyRejectedEdit, async (t, r) => lor.isSuggestingRecentlyRejectedEdit(t.relativePath, t.modelValue, t.numberOfTimesSoftRejectedThreshold, t.numberOfTimesHardRejectedThreshold)), g6t(ror.RecordRejectedEdit, async (t, r) => {
      lor.recordRejectedEdit(t.relativePath, t.modelValue, t.onlySoftRejected);
    }), g6t(ror.ProcessModelChangeLoop, async (t, r) => lor.processModelChangesLoopWithTimeout()), g6t(ror.FormatDiffHistory, (t, r) => cor(t.uri, lor, t.changes, t.eol, t.modelVersion)), g6t(ror.SetEnableCppWhitespaceDiffHistoryMode, async t => {
      lor.setKeepWhitespaceOnlyChanges(t.enabled), lor.setMergingBehavior(t.enabled ? {
        type: "whitespace compatible"
      } : void 0);
    }), g6t(ror.SetEnableCppIncludeUnchangedLines, async t => {
      lor.setIncludeUnchangedLines(t.enabled);
    }), g6t(nor.UploadToSignedUrl, async t => Gr(t));
    class mor {
      constructor(t) {
        this.disposables = [];
        const r = {
          runCommand: (r, e) => {
            const n = function (t) {
              return h6t[t];
            }(r);
            return void 0 !== n ? n(e, {
              context: t
            }) : Promise.resolve(void 0);
          }
        };
        o.cursor.registerEverythingProviderAllLocal(r);
      }
      dispose() {
        this.disposables.forEach(t => t.dispose());
      }
    }
    const {
      net: dor
    } = e(4482);
    function por() {
      const t = o.cursor.getCursorCreds();
      return new URL(t?.backendUrl ?? "https://api2.cursor.sh");
    }
    g6t(sor.DNSLookup, async (t, r) => {
      return e = {
        hostname: t.hostname ?? por().hostname,
        source: t.source,
        resolveHostViaSystem: (t, r) => dor.resolveHost(t, r)
      }, new Promise(t => {
        const r = e.hostname;
        switch (e.source) {
          case "nodejs":
            {
              const e = Date.now();
              zr.lookup(r, (n, s) => {
                if (n) return void t({
                  host: r,
                  servers: zr.getServers(),
                  error: n.message
                });
                const i = Date.now() - e;
                t({
                  host: r,
                  servers: zr.getServers(),
                  address: s.toString(),
                  duration: i
                });
              });
              break;
            }
          default:
            {
              if (!e.resolveHostViaSystem) {
                t({
                  host: r,
                  servers: e.source,
                  error: "System DNS resolver unavailable in this process"
                });
                break;
              }
              const n = Date.now();
              e.resolveHostViaSystem(r, {
                source: e.source
              }).then(s => {
                const i = Date.now() - n;
                t({
                  host: r,
                  servers: e.source,
                  address: s.endpoints.map(t => t.address.toString()).join(", "),
                  duration: i
                });
              }).catch(n => {
                t({
                  host: r,
                  servers: e.source,
                  error: n.message
                });
              });
              break;
            }
        }
      });
      var e;
    }), g6t(sor.InspectTLSInfo, async (t, r) => {
      return e = por(), new Promise(t => {
        let r,
          n = "unknown";
        const s = Date.now();
        let i = 0,
          o = 0,
          a = 0;
        const u = jr.request({
          method: "POST",
          host: e.hostname,
          port: e.port,
          path: "/aiserver.v1.HealthService/Unary",
          headers: {
            Connection: "keep-alive",
            "Content-Type": "application/proto",
            "Content-Length": "0"
          },
          rejectUnauthorized: !1,
          agent: !1
        }, s => {
          const u = s.socket;
          r = u.getPeerCertificate(), null !== r ? (s.on("data", () => {}), s.on("end", () => {
            t({
              url: e.toString(),
              ip: u.remoteAddress ?? n,
              status: s.statusCode?.toString() ?? "unknown",
              name: Array.isArray(r.subject.CN) ? r.subject.CN.join(",") : r.subject.CN ?? "",
              issuer: `C=${r.issuer.C}; O=${r.issuer.O}; CN=${r.issuer.CN}`,
              altName: r.subjectaltname ?? "",
              dns_time: i,
              connect_time: o,
              tls_time: a
            });
          })) : t({
            error: "No certificate found"
          });
        });
        u.on("socket", t => {
          i = Date.now() - s, t.connecting ? t.on("connect", () => {
            n = t.remoteAddress ?? "unknown", o = Date.now() - s - i;
          }) : (n = t.remoteAddress ?? "unknown", o = Date.now() - s - i), t.on("secureConnect", () => {
            a = Date.now() - s - o - i;
          });
        }), u.on("error", r => {
          t({
            error: r.message
          });
        }), u.end();
      });
      var e;
    }), g6t(sor.Http2Ping, async (t, r) => {
      return e = por(), new Promise(t => {
        const r = Kr.connect(e.toString(), {
          protocol: "https:",
          rejectUnauthorized: !1,
          ALPNProtocols: ["h2"]
        });
        r.on("error", r => {
          t({
            host: e.host,
            error: r.message
          });
        }), r.on("connect", () => {
          r.alpnProtocol ? t({
            host: e.host,
            protocol: r.alpnProtocol ?? "unknown"
          }) : t({
            host: e.host,
            error: "HTTP/2 ALPN could not be negotiated"
          });
        });
      });
      var e;
    });
    const hor = require("os"),
      gor = !1,
      _or = 6048e5,
      yor = 36e5,
      wor = 2592e6;
    new Set(["agent-stores", "shared-agent-stores"]);
    const Jor = {
      autoTitle: "Cursor Models",
      autoDescription: "Includes Cursor Grok and Composer",
      apiTitle: "Other Models",
      apiDescription: "Consumed by named models.",
      autoBeyondLimitDescription: "Additional usage beyond limits consumes Other Models quota or on-demand spend.",
      autoUsageBarLabel: "your included total usage",
      apiUsageBarLabel: "your included API usage"
    };
    new Set(["Auto + Composer", "Composer + Auto", "First-party models", "First-Party Models"]);
    new Set(["API", "Other API"]);
    new Set(["Consumed by Auto. Additional usage consumes API quota.", "Additional usage beyond limits consumes API quota or on-demand spend.", "Includes Auto, Grok 4.5 and Composer 2.5", "Includes Auto, Cursor Grok 4.5 and Composer 2.5", "Includes Cursor Grok 4.5 and Composer 2.5"]);
    new Set(["Consumed by Auto. Additional usage consumes API quota.", "Additional usage beyond limits consumes API quota or on-demand spend.", "Additional usage beyond limits consumes API quota or on-demand usage."]);
    Object.freeze({
      status: "aborted"
    });
    function Sor(t, r, e) {
      function n(e, n) {
        if (e._zod || Object.defineProperty(e, "_zod", {
          value: {
            def: n,
            constr: o,
            traits: new Set()
          },
          enumerable: !1
        }), e._zod.traits.has(t)) return;
        e._zod.traits.add(t), r(e, n);
        const s = o.prototype,
          i = Object.keys(s);
        for (let t = 0; t < i.length; t++) {
          const r = i[t];
          r in e || (e[r] = s[r].bind(e));
        }
      }
      const s = e?.Parent ?? Object;
      class i extends s {}
      function o(t) {
        var r;
        const s = e?.Parent ? new i() : this;
        n(s, t), (r = s._zod).deferred ?? (r.deferred = []);
        for (const t of s._zod.deferred) t();
        return s;
      }
      return Object.defineProperty(i, "name", {
        value: t
      }), Object.defineProperty(o, "init", {
        value: n
      }), Object.defineProperty(o, Symbol.hasInstance, {
        value: r => !!(e?.Parent && r instanceof e.Parent) || r?._zod?.traits?.has(t)
      }), Object.defineProperty(o, "name", {
        value: t
      }), o;
    }
    Symbol("zod_brand");
    class Bor extends Error {
      constructor() {
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
      }
    }
    class qor extends Error {
      constructor(t) {
        super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
      }
    }
    const bor = {};
    function vor(t) {
      return t && Object.assign(bor, t), bor;
    }
    function kor(t) {
      const r = Object.values(t).filter(t => "number" == typeof t);
      return Object.entries(t).filter(([t, e]) => -1 === r.indexOf(+t)).map(([t, r]) => r);
    }
    function Por(t, r = "|") {
      return t.map(t => Vor(t)).join(r);
    }
    function Ior(t, r) {
      return "bigint" == typeof r ? r.toString() : r;
    }
    function Tor(t) {
      return {
        get value() {
          {
            const r = t();
            return Object.defineProperty(this, "value", {
              value: r
            }), r;
          }
        }
      };
    }
    function xor(t) {
      return null == t;
    }
    function Eor(t) {
      const r = t.startsWith("^") ? 1 : 0,
        e = t.endsWith("$") ? t.length - 1 : t.length;
      return t.slice(r, e);
    }
    const Ror = Symbol("evaluating");
    function Cor(t, r, e) {
      let n;
      Object.defineProperty(t, r, {
        get() {
          if (n !== Ror) return void 0 === n && (n = Ror, n = e()), n;
        },
        set(e) {
          Object.defineProperty(t, r, {
            value: e
          });
        },
        configurable: !0
      });
    }
    function Uor(t, r, e) {
      Object.defineProperty(t, r, {
        value: e,
        writable: !0,
        enumerable: !0,
        configurable: !0
      });
    }
    function Aor(...t) {
      const r = {};
      for (const e of t) {
        const t = Object.getOwnPropertyDescriptors(e);
        Object.assign(r, t);
      }
      return Object.defineProperties({}, r);
    }
    function Oor(t) {
      return JSON.stringify(t);
    }
    const Nor = "captureStackTrace" in Error ? Error.captureStackTrace : (...t) => {};
    function Mor(t) {
      return "object" == typeof t && null !== t && !Array.isArray(t);
    }
    const $or = Tor(() => {
      if ("undefined" != typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
      try {
        return new Function(""), !0;
      } catch (t) {
        return !1;
      }
    });
    function Dor(t) {
      if (!1 === Mor(t)) return !1;
      const r = t.constructor;
      if (void 0 === r) return !0;
      if ("function" != typeof r) return !0;
      const e = r.prototype;
      return !1 !== Mor(e) && !1 !== Object.prototype.hasOwnProperty.call(e, "isPrototypeOf");
    }
    function For(t) {
      return Dor(t) ? {
        ...t
      } : Array.isArray(t) ? [...t] : t;
    }
    const Lor = new Set(["string", "number", "symbol"]),
      Gor = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
    function zor(t) {
      return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    function Kor(t, r, e) {
      const n = new t._zod.constr(r ?? t._zod.def);
      return r && !e?.parent || (n._zod.parent = t), n;
    }
    function jor(t) {
      const r = t;
      if (!r) return {};
      if ("string" == typeof r) return {
        error: () => r
      };
      if (void 0 !== r?.message) {
        if (void 0 !== r?.error) throw new Error("Cannot specify both `message` and `error` params");
        r.error = r.message;
      }
      return delete r.message, "string" == typeof r.error ? {
        ...r,
        error: () => r.error
      } : r;
    }
    function Vor(t) {
      return "bigint" == typeof t ? t.toString() + "n" : "string" == typeof t ? `"${t}"` : `${t}`;
    }
    const Hor = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      },
      Wor = {
        int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
        uint64: [BigInt(0), BigInt("18446744073709551615")]
      };
    function Qor(t, r = 0) {
      if (!0 === t.aborted) return !0;
      for (let e = r; e < t.issues.length; e++) if (!0 !== t.issues[e]?.continue) return !0;
      return !1;
    }
    function Yor(t, r) {
      return r.map(r => {
        var e;
        return (e = r).path ?? (e.path = []), r.path.unshift(t), r;
      });
    }
    function Xor(t) {
      return "string" == typeof t ? t : t?.message;
    }
    function Zor(t, r, e) {
      const n = {
        ...t,
        path: t.path ?? []
      };
      if (!t.message) {
        const s = Xor(t.inst?._zod.def?.error?.(t)) ?? Xor(r?.error?.(t)) ?? Xor(e.customError?.(t)) ?? Xor(e.localeError?.(t)) ?? "Invalid input";
        n.message = s;
      }
      return delete n.inst, delete n.continue, r?.reportInput || delete n.input, n;
    }
    function tar(t) {
      return t instanceof Set ? "set" : t instanceof Map ? "map" : t instanceof File ? "file" : "unknown";
    }
    function rar(t) {
      return Array.isArray(t) ? "array" : "string" == typeof t ? "string" : "unknown";
    }
    function ear(...t) {
      const [r, e, n] = t;
      return "string" == typeof r ? {
        message: r,
        code: "custom",
        input: e,
        inst: n
      } : {
        ...r
      };
    }
    const nar = (t, r) => {
        t.name = "$ZodError", Object.defineProperty(t, "_zod", {
          value: t._zod,
          enumerable: !1
        }), Object.defineProperty(t, "issues", {
          value: r,
          enumerable: !1
        }), t.message = JSON.stringify(r, Ior, 2), Object.defineProperty(t, "toString", {
          value: () => t.message,
          enumerable: !1
        });
      },
      sar = Sor("$ZodError", nar),
      iar = Sor("$ZodError", nar, {
        Parent: Error
      });
    const oar = t => (r, e, n, s) => {
        const i = n ? Object.assign(n, {
            async: !1
          }) : {
            async: !1
          },
          o = r._zod.run({
            value: e,
            issues: []
          }, i);
        if (o instanceof Promise) throw new Bor();
        if (o.issues.length) {
          const r = new (s?.Err ?? t)(o.issues.map(t => Zor(t, i, vor())));
          throw Nor(r, s?.callee), r;
        }
        return o.value;
      },
      aar = oar(iar),
      uar = t => async (r, e, n, s) => {
        const i = n ? Object.assign(n, {
          async: !0
        }) : {
          async: !0
        };
        let o = r._zod.run({
          value: e,
          issues: []
        }, i);
        if (o instanceof Promise && (o = await o), o.issues.length) {
          const r = new (s?.Err ?? t)(o.issues.map(t => Zor(t, i, vor())));
          throw Nor(r, s?.callee), r;
        }
        return o.value;
      },
      car = uar(iar),
      lar = t => (r, e, n) => {
        const s = n ? {
            ...n,
            async: !1
          } : {
            async: !1
          },
          i = r._zod.run({
            value: e,
            issues: []
          }, s);
        if (i instanceof Promise) throw new Bor();
        return i.issues.length ? {
          success: !1,
          error: new (t ?? sar)(i.issues.map(t => Zor(t, s, vor())))
        } : {
          success: !0,
          data: i.value
        };
      },
      mar = lar(iar),
      dar = t => async (r, e, n) => {
        const s = n ? Object.assign(n, {
          async: !0
        }) : {
          async: !0
        };
        let i = r._zod.run({
          value: e,
          issues: []
        }, s);
        return i instanceof Promise && (i = await i), i.issues.length ? {
          success: !1,
          error: new t(i.issues.map(t => Zor(t, s, vor())))
        } : {
          success: !0,
          data: i.value
        };
      },
      far = dar(iar),
      par = t => (r, e, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return oar(t)(r, e, s);
      },
      har = t => (r, e, n) => oar(t)(r, e, n),
      gar = t => async (r, e, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return uar(t)(r, e, s);
      },
      _ar = t => async (r, e, n) => uar(t)(r, e, n),
      yar = t => (r, e, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return lar(t)(r, e, s);
      },
      war = t => (r, e, n) => lar(t)(r, e, n),
      Jar = t => async (r, e, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return dar(t)(r, e, s);
      },
      Sar = t => async (r, e, n) => dar(t)(r, e, n),
      Bar = /^[cC][^\s-]{8,}$/,
      qar = /^[0-9a-z]+$/,
      bar = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
      kar = /^[0-9a-vA-V]{20}$/,
      Par = /^[A-Za-z0-9]{27}$/,
      Iar = /^[a-zA-Z0-9_-]{21}$/,
      Tar = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      xar = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Ear = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      Rar = t => t ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${t}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      Car = Rar(4),
      Uar = Rar(6),
      Aar = Rar(7),
      Oar = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      Nar = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
      Mar = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      $ar = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u,
      Dar = $ar,
      Far = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
      Lar = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
    function Gar() {
      return new RegExp(Lar, "u");
    }
    const zar = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Kar = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      jar = t => {
        const r = zor(t ?? ":");
        return new RegExp(`^(?:[0-9A-F]{2}${r}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${r}){5}[0-9a-f]{2}$`);
      },
      Var = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
      Har = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
      War = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
      Qar = /^[A-Za-z0-9_-]*$/,
      Yar = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      Xar = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
      Zar = /^\+[1-9]\d{6,14}$/,
      tur = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
      rur = new RegExp(`^${tur}$`);
    function eur(t) {
      const r = "(?:[01]\\d|2[0-3]):[0-5]\\d";
      return "number" == typeof t.precision ? -1 === t.precision ? `${r}` : 0 === t.precision ? `${r}:[0-5]\\d` : `${r}:[0-5]\\d\\.\\d{${t.precision}}` : `${r}(?::[0-5]\\d(?:\\.\\d+)?)?`;
    }
    function nur(t) {
      return new RegExp(`^${eur(t)}$`);
    }
    function sur(t) {
      const r = eur({
          precision: t.precision
        }),
        e = ["Z"];
      t.local && e.push(""), t.offset && e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
      const n = `${r}(?:${e.join("|")})`;
      return new RegExp(`^${tur}T(?:${n})$`);
    }
    const iur = t => new RegExp(`^${t ? `[\\s\\S]{${t?.minimum ?? 0},${t?.maximum ?? ""}}` : "[\\s\\S]*"}$`),
      our = /^-?\d+n?$/,
      aur = /^-?\d+$/,
      uur = /^-?\d+(?:\.\d+)?$/,
      cur = /^(?:true|false)$/i,
      lur = /^null$/i,
      mur = /^undefined$/i,
      dur = /^[^A-Z]*$/,
      fur = /^[^a-z]*$/,
      pur = /^[0-9a-fA-F]*$/;
    function hur(t, r) {
      return new RegExp(`^[A-Za-z0-9+/]{${t}}${r}$`);
    }
    function gur(t) {
      return new RegExp(`^[A-Za-z0-9_-]{${t}}$`);
    }