var Pl = function (e, t, r) {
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
        Al = function (e) {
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
      const Rl = (0, E.h)("LocalReadExecutor"),
        Ml = async (e, t, r, n) => {
          const s = setTimeout(() => {
            Rl.warn(e, `[watchdog, LocalReadExecutor] ${t} still not completed after ${r}ms`);
          }, r);
          try {
            return await n();
          } finally {
            clearTimeout(s);
          }
        };
      function Jl(e) {
        return e >= 32 && e <= 126 || 9 === e || 10 === e || 13 === e;
      }
      const Ol = Buffer.from("\n---\n");
      function Bl(e) {
        const t = function (e) {
            if (e.length < 5 || 45 !== e[0] || 45 !== e[1] || 45 !== e[2] || 10 !== e[3]) return 0;
            const t = Buffer.from("\n---\n"),
              r = e.indexOf(t, 4);
            return -1 === r ? 0 : r + t.length;
          }(e),
          r = t > 0 ? e.subarray(0, t).toString("utf-8") : "",
          n = function (e, t) {
            const r = e.length;
            if (r < 2 * Ol.length) return r;
            if (10 !== e[r - 1] || 45 !== e[r - 2] || 45 !== e[r - 3] || 45 !== e[r - 4] || 10 !== e[r - 5]) return r;
            const n = Math.max(t, r - 4096),
              s = e.lastIndexOf(Ol, r - Ol.length - 1);
            return -1 === s || s < n ? r : function (e) {
              for (let t = 0; t < e.length; t++) {
                const r = e.charCodeAt(t);
                if (10 !== r && (r < 32 || r > 126)) return !1;
              }
              const t = e.split("\n").filter(e => e.length > 0);
              if (t.length < 2 || t.length > 3) return !1;
              const r = t[0],
                n = t[t.length - 1];
              return !(!/^(exit_code: (?:-?\d+|unknown)|error: .+)$/.test(r) || !n.startsWith("ended_at: ") || 3 === t.length && !/^elapsed_ms: \d+$/.test(t[1]));
            }(e.subarray(s + Ol.length, r - 4).toString("utf-8")) ? s : r;
          }(e, t),
          s = n < e.length ? e.subarray(n).toString("utf-8") : "",
          o = e.subarray(t, n),
          i = function (e) {
            if (e.length >= 2) {
              if (255 === e[0] && 254 === e[1]) return "utf-16le";
              if (254 === e[0] && 255 === e[1]) return "utf-16be";
            }
            const t = Math.min(4096, e.length);
            if (t < 16) return "utf-8";
            let r = 0,
              n = 0;
            for (let s = 0; s + 1 < t; s += 2) {
              const t = e[s],
                o = e[s + 1];
              0 === o && Jl(t) && r++, 0 === t && Jl(o) && n++;
            }
            return r >= 8 && r >= 4 * Math.max(1, n) ? "utf-16le" : n >= 8 && n >= 4 * Math.max(1, r) ? "utf-16be" : "utf-8";
          }(o);
        let a;
        if ("utf-16le" === i) a = o.toString("utf16le");else if ("utf-16be" === i) {
          const e = o.length - o.length % 2,
            t = Buffer.from(o.subarray(0, e));
          t.swap16(), a = t.toString("utf16le");
        } else a = o.toString("utf-8");
        return 65279 === a.charCodeAt(0) && (a = a.slice(1)), r + a + s;
      }
      const Dl = [Buffer.from("%PDF-", "ascii"), Buffer.from([208, 207, 17, 224, 161, 177, 26, 225]), Buffer.from([80, 75, 3, 4]), Buffer.from([80, 75, 5, 6]), Buffer.from([80, 75, 7, 8]), Buffer.from([127, 69, 76, 70]), Buffer.from([254, 237, 250, 206]), Buffer.from([254, 237, 250, 207]), Buffer.from([206, 250, 237, 254]), Buffer.from([207, 250, 237, 254]), Buffer.from([77, 90, 144]), Buffer.from([0, 97, 115, 109]), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.from([255, 216, 255]), Buffer.from("GIF87a", "ascii"), Buffer.from("GIF89a", "ascii"), Buffer.from("SQLite format 3\0", "ascii"), Buffer.from([31, 139]), Buffer.from("BZh", "ascii"), Buffer.from([253, 55, 122, 88, 90, 0]), Buffer.from([40, 181, 47, 253]), Buffer.from([55, 122, 188, 175, 39, 28]), Buffer.from([82, 97, 114, 33, 26, 7, 0]), Buffer.from([82, 97, 114, 33, 26, 7, 1, 0])];
      function ql(e) {
        return new yc.sV({
          result: {
            case: "invalidFile",
            value: new yc.cW({
              path: e,
              reason: "File content is binary data, not text"
            })
          }
        });
      }
      function Nl(e, t, r) {
        if (void 0 === r.offset && void 0 === r.limit) return {
          content: e,
          rangeApplied: !1
        };
        if ("" === e) return {
          content: e,
          rangeApplied: !1
        };
        const n = r.offset ?? 1,
          s = r.limit ?? (n < 0 ? Math.abs(n) : t),
          o = n < 0 ? Math.max(0, t + n) : Math.max(0, n - 1);
        if (o >= t) return {
          content: e,
          rangeApplied: !1
        };
        const i = Math.min(t, o + s);
        return {
          content: e.split("\n").slice(o, i).join("\n"),
          rangeApplied: !0
        };
      }
      function Fl(e, t, r = gc.p) {
        if (0 === t.length) return e;
        const n = r - e.text.length;
        return n <= 0 ? {
          text: e.text,
          truncated: !0
        } : t.length > n ? {
          text: e.text + t.slice(0, n),
          truncated: !0
        } : {
          text: e.text + t,
          truncated: e.truncated
        };
      }
      function Ul(e, t) {
        const r = Fl(e, t);
        return {
          text: r.text,
          truncated: r.truncated
        };
      }
      function Ll(e, t, r) {
        let n = e;
        return t.forEach((e, t) => {
          const s = function (e, t) {
            const {
              line: r,
              hasNewline: n
            } = e;
            return t && n && r.text.endsWith("\r") ? {
              ...r,
              text: r.text.slice(0, -1)
            } : r;
          }(e, r);
          t > 0 && (n = Fl(n, "\n")), n = Fl(n, s.text), s.truncated && (n = {
            text: n.text,
            truncated: !0
          });
        }), n;
      }
      function $l(e) {
        const t = e.toLowerCase();
        return "utf-8" === t ? "utf8" : "utf-8-bom" === t || "utf-8 bom" === t ? "utf8bom" : "latin-1" === t ? "latin1" : t;
      }
      class jl extends Error {
        constructor() {
          super("Invalid UTF-8 while streaming read"), this.name = "InvalidUtf8Error";
        }
      }
      function Gl(e, t, r) {
        const n = function (e, t, r) {
            return $l(r ?? ke.Yd.get(e) ?? t.encoding);
          }(e, t, r),
          s = function (e) {
            const t = $l(e);
            return "utf8bom" === t ? "utf8" : t;
          }(n);
        return "utf8" === s ? {
          kind: "strictUtf8",
          cacheEncoding: "utf8"
        } : wc.encodingExists(s) ? {
          kind: "iconv",
          decoderEncoding: s,
          cacheEncoding: n
        } : {
          kind: "strictUtf8",
          cacheEncoding: "utf8"
        };
      }
      async function zl(e, t, r, n, s) {
        const o = void 0 !== r.offset || void 0 !== r.limit,
          i = (r.offset ?? 1) < 0,
          a = r.offset ?? 1,
          c = Math.max(0, a - 1),
          l = void 0 === r.limit ? void 0 : c + r.limit,
          u = i ? Math.abs(a) : 0,
          d = [];
        let p = 0,
          m = !1;
        const h = [];
        let f = 0,
          g = !1;
        const y = [];
        let w = 0,
          v = !1,
          _ = {
            text: "",
            truncated: !1
          },
          b = 0,
          S = 0,
          k = 0,
          E = !1,
          I = !1;
        const T = e => {
            let t = e;
            return !E && t.length > 0 && (E = !0, 65279 === t.charCodeAt(0) && (I = !0, t = t.slice(1))), t;
          },
          C = (e, t) => {
            e && (t ? S++ : k++), b++;
          },
          P = (e, t, r) => {
            const n = b;
            if (((e, t) => {
              if (m && p >= gc.p) return;
              const r = d.length > 0 ? 1 : 0;
              let n = gc.p - p;
              if (r > 0) {
                if (n <= 0) return void (m = !0);
                n--;
              }
              const s = e.text.length > n ? {
                line: {
                  text: e.text.slice(0, n),
                  truncated: !0
                },
                hasNewline: t
              } : {
                line: e,
                hasNewline: t
              };
              d.push(s), p += r + s.line.text.length, (e.truncated || s.line.truncated) && (m = !0);
            })(e, t), i) {
              if (u > 0) {
                for (y.push({
                  line: e,
                  hasNewline: t
                }), w += e.text.length + 1; y.length > u;) {
                  const e = y.shift();
                  void 0 !== e && (w -= e.line.text.length + 1);
                }
                for (; y.length > 1 && w > gc.p;) {
                  const e = y.shift();
                  void 0 !== e && (w -= e.line.text.length + 1, v = !0);
                }
              }
            } else {
              o && n >= c && (void 0 === l || n < l) && ((e, t) => {
                if (g && f >= gc.p) return;
                const r = h.length > 0 ? 1 : 0;
                let n = gc.p - f;
                if (r > 0) {
                  if (n <= 0) return void (g = !0);
                  n--;
                }
                const s = e.text.length > n ? {
                  line: {
                    text: e.text.slice(0, n),
                    truncated: !0
                  },
                  hasNewline: t
                } : {
                  line: e,
                  hasNewline: t
                };
                h.push(s), f += r + s.line.text.length, e.truncated && (g = !0), s.line.truncated && (g = !0);
              })(e, t);
            }
            C(t, r);
          },
          A = () => !(m && p >= gc.p) || (i ? u > 0 : !(!o || g && f >= gc.p) && b >= c && b < (l ?? 1 / 0));
        let R = !1;
        for await (const r of async function* (e, t, r) {
          if ("strictUtf8" === r.kind) {
            const r = new sr.TextDecoder("utf-8", {
                fatal: !0,
                ignoreBOM: !0
              }),
              n = (0, x.createReadStream)(t, {
                highWaterMark: 65536,
                signal: e.signal
              });
            try {
              for await (const e of n) {
                const t = r.decode(e, {
                  stream: !0
                });
                t.length > 0 && (yield t);
              }
              const e = r.decode();
              e.length > 0 && (yield e);
            } catch (e) {
              if (e instanceof TypeError) throw new jl();
              throw e;
            }
            return;
          }
          const n = (0, x.createReadStream)(t, {
            highWaterMark: 65536,
            signal: e.signal
          }).pipe(wc.decodeStream(r.decoderEncoding));
          for await (const e of n) yield "string" == typeof e ? e : String(e);
        }(e, t, n)) {
          const e = T(r);
          let t = 0,
            n = e.indexOf("\n", t);
          for (; -1 !== n;) {
            const r = n > t ? 13 === e.charCodeAt(n - 1) : R;
            A() ? (_ = Ul(_, e.slice(t, n)), P(_, !0, r)) : C(!0, r), _ = {
              text: "",
              truncated: !1
            }, R = !1, t = n + 1, n = e.indexOf("\n", t);
          }
          t < e.length && (A() && (_ = Ul(_, e.slice(t))), R = 13 === e.charCodeAt(e.length - 1));
        }
        A() ? P(_, !1, !1) : C(!1, !1);
        const M = S + k,
          J = M > 0 && S / M * 100 >= 5,
          O = "utf8" === n.cacheEncoding && I ? "utf8bom" : n.cacheEncoding;
        s && function (e, t) {
          if (ke.Yd.has(e) && ke.Yd.delete(e), ke.Yd.set(e, t), ke.Yd.size <= 100) return;
          const r = ke.Yd.keys().next().value;
          void 0 !== r && ke.Yd.delete(r);
        }(t, O);
        let B = {
          text: "",
          truncated: m
        };
        if (B = Ll(B, d, J), !o) return {
          content: B.text,
          totalLines: b,
          truncated: B.truncated,
          rangeApplied: !1
        };
        if ("" === B.text) return {
          content: "",
          totalLines: b,
          truncated: !1,
          rangeApplied: !1
        };
        if (i) {
          const e = r.limit ?? u;
          let t = {
            text: "",
            truncated: v
          };
          return t = Ll(t, y.slice(0, e), J), {
            content: t.text,
            totalLines: b,
            truncated: t.truncated,
            rangeApplied: !0
          };
        }
        if (c >= b) return {
          content: B.text,
          totalLines: b,
          truncated: B.truncated,
          rangeApplied: !1
        };
        let D = {
          text: "",
          truncated: g
        };
        return D = Ll(D, h, J), {
          content: D.text,
          totalLines: b,
          truncated: D.truncated,
          rangeApplied: !0
        };
      }
      class Wl {
        constructor(e, t, r) {
          this.permissionsService = e, this.workspacePath = t, this.mcpStateAccessor = r?.mcpStateAccessor, this.useStreamingRead = r?.useStreamingRead, this.pendingDecisionProvider = r?.pendingDecisionProvider;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Pl(r, (0, I.VI)(e.withName("LocalReadExecutor.execute")), !1);
            const o = t.path;
            if ("" === o.trim()) return new yc.sV({
              result: {
                case: "error",
                value: new yc.F_({
                  path: o,
                  error: J
                })
              }
            });
            const i = (0, M.o1)(o, this.workspacePath),
              a = await Ml(e, "permissionsService.shouldBlockFileRead", 3e3, () => Tl(this.permissionsService, i));
            if (a) {
              const r = await Ml(e, "resolveFileReadBlock", 3e3, () => async function (e, t) {
                return (await Et(e, {
                  onNeedsApproval: async (e, r) => {
                    const n = t.pendingDecisionProvider?.requestReadApproval?.bind(t.pendingDecisionProvider);
                    if ("fileRead" !== r.type || !n) return {
                      kind: "denied",
                      message: "Blocked by permissions configuration"
                    };
                    const s = await n({
                      type: Ps.Read,
                      details: {
                        path: r.path,
                        reason: e
                      },
                      toolCallId: t.toolCallId
                    });
                    return s.approved ? null : {
                      kind: "rejected",
                      reason: s.reason
                    };
                  },
                  onUserRejected: e => ({
                    kind: "rejected",
                    reason: e
                  }),
                  onPermissionDenied: e => ({
                    kind: "denied",
                    message: e
                  })
                })) ?? {
                  kind: "proceed"
                };
              }(a, {
                pendingDecisionProvider: this.pendingDecisionProvider,
                toolCallId: t.toolCallId
              }));
              if ("rejected" === r.kind) return new yc.sV({
                result: {
                  case: "rejected",
                  value: new yc.f4({
                    path: i,
                    reason: r.reason ?? ""
                  })
                }
              });
              if ("denied" === r.kind) return new yc.sV({
                result: {
                  case: "permissionDenied",
                  value: new yc.lW({
                    path: i
                  })
                }
              });
            }
            void 0 !== this.mcpStateAccessor && Zo(e, this.mcpStateAccessor, i);
            try {
              const r = await Ml(e, "stat", 3e3, () => (0, n.stat)(i));
              if (r.isDirectory()) return new yc.sV({
                result: {
                  case: "invalidFile",
                  value: new yc.cW({
                    path: i,
                    reason: "Path is a directory, not a file"
                  })
                }
              });
              if (!r.isFile()) return new yc.sV({
                result: {
                  case: "invalidFile",
                  value: new yc.cW({
                    path: i,
                    reason: "Path is neither a file nor a directory"
                  })
                }
              });
              const o = (0, wi.CM)(i),
                a = (0, wi.JD)(i);
              if (o || a) return await this.readTerminalFile(e, i, r, t, a && !o);
              const c = await Ml(e, "getFormatForFile", 3e3, () => (0, ke.zV)(i)),
                l = c.isImageFile,
                u = function (e) {
                  return ".pdf" === (0, s.extname)(e).toLowerCase();
                }(i),
                d = (0, ke.d8)(i);
              if (l) {
                const t = await Ml(e, "prepareImageForModel", 3e3, async () => (0, eo.BG)(await (0, n.readFile)(i)));
                return "undecodable" === t.kind ? new yc.sV({
                  result: {
                    case: "invalidFile",
                    value: new yc.cW({
                      path: i,
                      reason: (0, eo.k6)(t.reason)
                    })
                  }
                }) : new yc.sV({
                  result: {
                    case: "success",
                    value: new yc.mE({
                      path: i,
                      output: {
                        case: "data",
                        value: t.image.data
                      },
                      totalLines: 0,
                      fileSize: BigInt(r.size),
                      truncated: !1
                    })
                  }
                });
              }
              if (u) {
                const t = await Ml(e, "readPdfBinary", 3e3, () => (0, n.readFile)(i));
                return new yc.sV({
                  result: {
                    case: "success",
                    value: new yc.mE({
                      path: i,
                      output: {
                        case: "data",
                        value: t
                      },
                      totalLines: 0,
                      fileSize: BigInt(r.size),
                      truncated: !1
                    })
                  }
                });
              }
              if (c.isBinaryFile && d) {
                const t = await Ml(e, "readBinaryFile", 3e3, () => (0, n.readFile)(i));
                return new yc.sV({
                  result: {
                    case: "success",
                    value: new yc.mE({
                      path: i,
                      output: {
                        case: "data",
                        value: t
                      },
                      totalLines: 0,
                      fileSize: BigInt(r.size),
                      truncated: !1
                    })
                  }
                });
              }
              if (c.isBinaryFile) return ql(i);
              {
                const n = this.useStreamingRead,
                  s = !n || (await Ml(e, "useStreamingRead", 3e3, () => n()));
                if (s || r.size > gc.p) {
                  const n = await Ml(e, "readTextStreaming", 7e3, () => async function (e, t, r, n, s) {
                    const o = Gl(t, r, n.encodingHint);
                    try {
                      return await zl(e, t, n, o, s);
                    } catch (r) {
                      if (r instanceof jl) return await zl(e, t, n, {
                        kind: "iconv",
                        decoderEncoding: "latin1",
                        cacheEncoding: "latin1"
                      }, s);
                      throw r;
                    }
                  }(e, i, c, t, s));
                  return new yc.sV({
                    result: {
                      case: "success",
                      value: new yc.mE({
                        path: i,
                        output: {
                          case: "content",
                          value: n.content
                        },
                        totalLines: n.totalLines,
                        fileSize: BigInt(r.size),
                        truncated: n.truncated,
                        rangeApplied: n.rangeApplied
                      })
                    }
                  });
                }
                const o = await Ml(e, "readText", 3e3, () => (0, ke.yR)(i, t.encodingHint)),
                  a = await Ml(e, "countLines", 3e3, () => (0, ke.lt)(o)),
                  l = Nl(o, a, t);
                let u = l.content,
                  d = !1;
                return u.length > gc.p && (u = u.substring(0, gc.p), d = !0), new yc.sV({
                  result: {
                    case: "success",
                    value: new yc.mE({
                      path: i,
                      output: {
                        case: "content",
                        value: u
                      },
                      totalLines: a,
                      fileSize: BigInt(r.size),
                      truncated: d,
                      rangeApplied: l.rangeApplied
                    })
                  }
                });
              }
            } catch (e) {
              const t = e;
              return "ENOENT" === t.code ? new yc.sV({
                result: {
                  case: "fileNotFound",
                  value: new yc.Ko({
                    path: i
                  })
                }
              }) : "EACCES" === t.code || "EPERM" === t.code ? new yc.sV({
                result: {
                  case: "permissionDenied",
                  value: new yc.lW({
                    path: i
                  })
                }
              }) : new yc.sV({
                result: {
                  case: "error",
                  value: new yc.F_({
                    path: i,
                    error: t instanceof Error ? t.message : "Unknown error occurred"
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Al(r);
          }
        }
        async readTerminalFile(e, t, r, s, o) {
          const i = await Ml(e, "readTerminalFile", 3e3, () => (0, n.readFile)(t));
          if (o && (a = i, Dl.some(e => function (e, t) {
            return e.length >= t.length && e.subarray(0, t.length).equals(t);
          }(a, e)))) return ql(t);
          var a;
          let c = Bl(i).replaceAll("\r\n", "\n");
          const l = (0, ke.lt)(c),
            u = Nl(c, l, s);
          c = u.content;
          let d = !1;
          return c.length > gc.p && (c = c.substring(0, gc.p), d = !0), new yc.sV({
            result: {
              case: "success",
              value: new yc.mE({
                path: t,
                output: {
                  case: "content",
                  value: c
                },
                totalLines: l,
                fileSize: BigInt(r.size),
                truncated: d,
                rangeApplied: u.rangeApplied
              })
            }
          });
        }
      }
      var Hl = r(11531),
        Kl = function (e, t, r) {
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
        Vl = function (e) {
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
      function Yl(e) {
        return null !== e.exitCode || null !== e.signalCode || e.killed;
      }
      function Ql(e, t) {
        return "object" == typeof e && null !== e && "code" in e && e.code === t;
      }
      function Xl(e) {
        return e instanceof Error ? e.message : String(e);
      }
      function Zl(e, t, r, n) {
        const s = [],
          o = function (e, t) {
            const r = e.ffmpegExitCode ?? e.childProcess.exitCode,
              n = e.ffmpegExitSignal ?? e.childProcess.signalCode;
            if (!e.ffmpegDiedEarly && null === e.ffmpegDiedTime && null === r && null === n) return;
            return `ffmpeg exited code=${r} signal=${n}${null !== e.ffmpegDiedTime ? ` ${Math.max(0, Math.round((t - e.ffmpegDiedTime) / 1e3))}s before SAVE` : ""}`;
          }(t, n);
        return void 0 !== o && s.push(o), void 0 !== r && s.push(`stop failed: ${Xl(r)}`), s.length > 0 ? `${e} (${s.join("; ")})` : e;
      }
      const eu = (0, sr.promisify)(Mn.execFile);