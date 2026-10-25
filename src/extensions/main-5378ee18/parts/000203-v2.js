class v2 {
        static initTest(e) {
          const t = v2.compile(e),
            r = new v2(t.expr, t.prog, t.numSubexp, t.longest);
          return r.cond = t.cond, r.prefix = t.prefix, r.prefixUTF8 = t.prefixUTF8, r.prefixComplete = t.prefixComplete, r.prefixRune = t.prefixRune, r;
        }
        static compile(e) {
          return v2.compileImpl(e, y1.PERL, !1);
        }
        static compilePOSIX(e) {
          return v2.compileImpl(e, y1.POSIX, !0);
        }
        static compileImpl(e, t, r) {
          let n = g2.parse(e, t);
          const o = n.maxCap();
          n = W1.simplify(n);
          const s = H1.compileRegexp(n),
            i = new v2(e, s, o, r),
            [a, l] = s.prefix();
          return i.prefixComplete = a, i.prefix = l, i.prefixUTF8 = S1.stringToUtf8ByteArray(i.prefix), i.prefix.length > 0 && (i.prefixRune = i.prefix.codePointAt(0)), i.namedGroups = n.namedGroups, i;
        }
        static match(e, t) {
          return v2.compile(e).match(t);
        }
        constructor(e, t, r = 0, n = 0) {
          this.expr = e, this.prog = t, this.numSubexp = r, this.longest = n, this.cond = t.startCond(), this.prefix = null, this.prefixUTF8 = null, this.prefixComplete = !1, this.prefixRune = 0, this.pooled = new y2();
        }
        numberOfCapturingGroups() {
          return this.numSubexp;
        }
        numberOfInstructions() {
          return this.prog.numInst();
        }
        get() {
          let e;
          do {
            e = this.pooled.get();
          } while (e && !this.pooled.compareAndSet(e, e.next));
          return e;
        }
        reset() {
          this.pooled.set(null);
        }
        put(e, t) {
          let r = this.pooled.get();
          do {
            r = this.pooled.get(), !t && r && (e = q1.fromMachine(e), t = !0), e.next !== r && (e.next = r);
          } while (!this.pooled.compareAndSet(r, e));
        }
        toString() {
          return this.expr;
        }
        doExecute(e, t, r, n) {
          let o = this.get(),
            s = !1;
          o ? null !== o.next && (o = q1.fromMachine(o), s = !0) : (o = q1.fromRE2(this), s = !0), o.init(n);
          const i = o.match(e, t, r) ? o.submatches() : null;
          return this.put(o, s), i;
        }
        match(e) {
          return null !== this.doExecute(L1.fromUTF16(e), 0, y1.UNANCHORED, 0);
        }
        matchWithGroup(e, t, r, n, o) {
          return e instanceof k1 || (e = C1.utf16(e)), this.matchMachineInput(e, t, r, n, o);
        }
        matchMachineInput(e, t, r, n, o) {
          if (t > r) return [!1, null];
          const s = e.isUTF16Encoding() ? L1.fromUTF16(e.asCharSequence(), 0, r) : L1.fromUTF8(e.asBytes(), 0, r),
            i = this.doExecute(s, t, n, 2 * o);
          return null === i ? [!1, null] : [!0, i];
        }
        matchUTF8(e) {
          return null !== this.doExecute(L1.fromUTF8(e), 0, y1.UNANCHORED, 0);
        }
        replaceAll(e, t) {
          return this.replaceAllFunc(e, () => t, 2 * e.length + 1);
        }
        replaceFirst(e, t) {
          return this.replaceAllFunc(e, () => t, 1);
        }
        replaceAllFunc(e, t, r) {
          let n = 0,
            o = 0,
            s = "";
          const i = L1.fromUTF16(e);
          let a = 0;
          for (; o <= e.length;) {
            const l = this.doExecute(i, o, y1.UNANCHORED, 2);
            if (null === l || 0 === l.length) break;
            s += e.substring(n, l[0]), (l[1] > n || 0 === l[0]) && (s += t(e.substring(l[0], l[1])), a++), n = l[1];
            const c = 7 & i.step(o);
            if (o + c > l[1] ? o += c : o + 1 > l[1] ? o++ : o = l[1], a >= r) break;
          }
          return s += e.substring(n), s;
        }
        pad(e) {
          if (null === e) return null;
          let t = 2 * (1 + this.numSubexp);
          if (e.length < t) {
            let r = new Array(t).fill(-1);
            for (let t = 0; t < e.length; t++) r[t] = e[t];
            e = r;
          }
          return e;
        }
        allMatches(e, t, r = e => e) {
          let n = [];
          const o = e.endPos();
          t < 0 && (t = o + 1);
          let s = 0,
            i = 0,
            a = -1;
          for (; i < t && s <= o;) {
            const t = this.doExecute(e, s, y1.UNANCHORED, this.prog.numCap);
            if (null === t || 0 === t.length) break;
            let l = !0;
            if (t[1] === s) {
              t[0] === a && (l = !1);
              const r = e.step(s);
              r < 0 ? s = o + 1 : s += 7 & r;
            } else s = t[1];
            a = t[1], l && (n.push(r(this.pad(t))), i++);
          }
          return n;
        }
        findUTF8(e) {
          const t = this.doExecute(L1.fromUTF8(e), 0, y1.UNANCHORED, 2);
          return null === t ? null : e.slice(t[0], t[1]);
        }
        findUTF8Index(e) {
          const t = this.doExecute(L1.fromUTF8(e), 0, y1.UNANCHORED, 2);
          return null === t ? null : t.slice(0, 2);
        }
        find(e) {
          const t = this.doExecute(L1.fromUTF16(e), 0, y1.UNANCHORED, 2);
          return null === t ? "" : e.substring(t[0], t[1]);
        }
        findIndex(e) {
          return this.doExecute(L1.fromUTF16(e), 0, y1.UNANCHORED, 2);
        }
        findUTF8Submatch(e) {
          const t = this.doExecute(L1.fromUTF8(e), 0, y1.UNANCHORED, this.prog.numCap);
          if (null === t) return null;
          const r = new Array(1 + this.numSubexp).fill(null);
          for (let n = 0; n < r.length; n++) 2 * n < t.length && t[2 * n] >= 0 && (r[n] = e.slice(t[2 * n], t[2 * n + 1]));
          return r;
        }
        findUTF8SubmatchIndex(e) {
          return this.pad(this.doExecute(L1.fromUTF8(e), 0, y1.UNANCHORED, this.prog.numCap));
        }
        findSubmatch(e) {
          const t = this.doExecute(L1.fromUTF16(e), 0, y1.UNANCHORED, this.prog.numCap);
          if (null === t) return null;
          const r = new Array(1 + this.numSubexp).fill(null);
          for (let n = 0; n < r.length; n++) 2 * n < t.length && t[2 * n] >= 0 && (r[n] = e.substring(t[2 * n], t[2 * n + 1]));
          return r;
        }
        findSubmatchIndex(e) {
          return this.pad(this.doExecute(L1.fromUTF16(e), 0, y1.UNANCHORED, this.prog.numCap));
        }
        findAllUTF8(e, t) {
          const r = this.allMatches(L1.fromUTF8(e), t, t => e.slice(t[0], t[1]));
          return 0 === r.length ? null : r;
        }
        findAllUTF8Index(e, t) {
          const r = this.allMatches(L1.fromUTF8(e), t, e => e.slice(0, 2));
          return 0 === r.length ? null : r;
        }
        findAll(e, t) {
          const r = this.allMatches(L1.fromUTF16(e), t, t => e.substring(t[0], t[1]));
          return 0 === r.length ? null : r;
        }
        findAllIndex(e, t) {
          const r = this.allMatches(L1.fromUTF16(e), t, e => e.slice(0, 2));
          return 0 === r.length ? null : r;
        }
        findAllUTF8Submatch(e, t) {
          const r = this.allMatches(L1.fromUTF8(e), t, t => {
            let r = new Array(t.length / 2 | 0).fill(null);
            for (let n = 0; n < r.length; n++) t[2 * n] >= 0 && (r[n] = e.slice(t[2 * n], t[2 * n + 1]));
            return r;
          });
          return 0 === r.length ? null : r;
        }
        findAllUTF8SubmatchIndex(e, t) {
          const r = this.allMatches(L1.fromUTF8(e), t);
          return 0 === r.length ? null : r;
        }
        findAllSubmatch(e, t) {
          const r = this.allMatches(L1.fromUTF16(e), t, t => {
            let r = new Array(t.length / 2 | 0).fill(null);
            for (let n = 0; n < r.length; n++) t[2 * n] >= 0 && (r[n] = e.substring(t[2 * n], t[2 * n + 1]));
            return r;
          });
          return 0 === r.length ? null : r;
        }
        findAllSubmatchIndex(e, t) {
          const r = this.allMatches(L1.fromUTF16(e), t);
          return 0 === r.length ? null : r;
        }
      }
      class w2 {
        static isUpperCaseAlpha(e) {
          return "A" <= e && e <= "Z";
        }
        static isHexadecimal(e) {
          return "0" <= e && e <= "9" || "A" <= e && e <= "F" || "a" <= e && e <= "f";
        }
        static getUtf8CharSize(e) {
          const t = e.charCodeAt(0);
          return t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
        }
        static translate(e) {
          if ("string" != typeof e) return e;
          let t = "",
            r = !1,
            n = e.length;
          0 === n && (t = "(?:)", r = !0);
          let o = 0;
          for (; o < n;) {
            let s = e[o];
            if ("\\" === s) {
              if (o + 1 < n) switch (s = e[o + 1], s) {
                case "\\":
                  t += "\\\\", o += 2;
                  continue;
                case "c":
                  if (o + 2 < n) {
                    let n = e[o + 2];
                    if (w2.isUpperCaseAlpha(n)) {
                      t += "\\x", t += (n.charCodeAt(0) - 64 >> 4).toString(16).toUpperCase(), t += (n.charCodeAt(0) - 64 & 15).toString(16).toUpperCase(), o += 3, r = !0;
                      continue;
                    }
                  }
                  t += "\\c", o += 2;
                  continue;
                case "u":
                  if (o + 2 < n) {
                    let s = e[o + 2];
                    if (w2.isHexadecimal(s)) {
                      t += "\\x{" + s, o += 3;
                      for (let r = 0; r < 3 && o < n && (s = e[o], w2.isHexadecimal(s)); ++o, ++r) t += s;
                      t += "}", r = !0;
                      continue;
                    }
                    if ("{" === s) {
                      t += "\\x", o += 2, r = !0;
                      continue;
                    }
                  }
                  t += "\\u", o += 2;
                  continue;
                default:
                  {
                    t += "\\";
                    let r = w2.getUtf8CharSize(s);
                    t += e.substring(o + 1, o + 1 + r), o += r + 1;
                    continue;
                  }
              }
            } else {
              if ("/" === s) {
                t += "\\/", o += 1, r = !0;
                continue;
              }
              if ("(" === s && o + 2 < n && "?" === e[o + 1] && "<" === e[o + 2] && (o + 3 >= n || "=" !== e[o + 3] && "!" !== e[o + 3])) {
                t += "(?P<", o += 3, r = !0;
                continue;
              }
            }
            let i = w2.getUtf8CharSize(s);
            t += e.substring(o, o + i), o += i;
          }
          return r ? t : e;
        }
      }
      class b2 {
        static CASE_INSENSITIVE = 1;
        static DOTALL = 2;
        static MULTILINE = 4;
        static DISABLE_UNICODE_GROUPS = 8;
        static LONGEST_MATCH = 16;
        static quote(e) {
          return S1.quoteMeta(e);
        }
        static translateRegExp(e) {
          return w2.translate(e);
        }
        static compile(e, t = 0) {
          let r = e;
          if (t & b2.CASE_INSENSITIVE && (r = `(?i)${r}`), t & b2.DOTALL && (r = `(?s)${r}`), t & b2.MULTILINE && (r = `(?m)${r}`), t & ~(b2.MULTILINE | b2.DOTALL | b2.CASE_INSENSITIVE | b2.DISABLE_UNICODE_GROUPS | b2.LONGEST_MATCH)) throw new R1("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH");
          let n = y1.PERL;
          t & b2.DISABLE_UNICODE_GROUPS && (n &= -129);
          const o = new b2(e, t);
          return o.re2Input = v2.compileImpl(r, n, !!(t & b2.LONGEST_MATCH)), o;
        }
        static matches(e, t) {
          return b2.compile(e).matcher(t).matches();
        }
        static initTest(e, t, r) {
          if (null == e) throw new Error("pattern is null");
          if (null == r) throw new Error("re2 is null");
          const n = new b2(e, t);
          return n.re2Input = r, n;
        }
        constructor(e, t) {
          this.patternInput = e, this.flagsInput = t;
        }
        reset() {
          this.re2Input.reset();
        }
        flags() {
          return this.flagsInput;
        }
        pattern() {
          return this.patternInput;
        }
        re2() {
          return this.re2Input;
        }
        matches(e) {
          return this.matcher(e).matches();
        }
        matcher(e) {
          return Array.isArray(e) && (e = C1.utf8(e)), new O1(this, e);
        }
        split(e, t = 0) {
          const r = this.matcher(e),
            n = [];
          let o = 0,
            s = 0;
          for (; r.find();) if (0 !== s || 0 !== r.end()) {
            if (t > 0 && n.length === t - 1) break;
            if (s === r.start()) {
              if (0 === t) {
                o += 1, s = r.end();
                continue;
              }
            } else for (; o > 0;) n.push(""), o -= 1;
            n.push(r.substring(s, r.start())), s = r.end();
          } else s = r.end();
          if (0 === t && s !== r.inputLength()) {
            for (; o > 0;) n.push(""), o -= 1;
            n.push(r.substring(s, r.inputLength()));
          }
          return 0 === t && 0 !== n.length || n.push(r.substring(s, r.inputLength())), n;
        }
        toString() {
          return this.patternInput;
        }
        programSize() {
          return this.re2Input.numberOfInstructions();
        }
        groupCount() {
          return this.re2Input.numberOfCapturingGroups();
        }
        namedGroups() {
          return this.re2Input.namedGroups;
        }
        equals(e) {
          return this === e || null !== e && this.constructor === e.constructor && this.flagsInput === e.flagsInput && this.patternInput === e.patternInput;
        }
      }
      function _2(e) {
        return null != e && void 0 === e.subagent && void 0 === e.sideChat;
      }
      new Set(["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"]);
      function S2(e) {
        return _2(e.projectDetails) && void 0 === e.bestOfNGroupId;
      }
      function x2({
        omitCloudWorkerProcedureGateEnabled: e,
        localParityPromptGateEnabled: t,
        agentType: r,
        mode: n,
        useLocalAgentPrompting: o,
        isNamedAgentSession: s,
        isRootProject: i
      }) {
        const a = r === $X.BACKGROUND && n === X.xyI.AGENT && !o && !s && i,
          l = a && t;
        return {
          useProjectCoordinatorPrompting: l,
          omitCloudWorkerProcedure: l || a && e
        };
      }
      async function k2(e, t) {
        let r;
        for (let n = t.turns.length - 1; n >= 0; n--) {
          const o = await t.turns[n].get(e);
          if (!("userMessage" in o)) continue;
          const s = await o.userMessage.get(e);
          r ??= s.mode;
          if (void 0 !== s.projectDetails || void 0 !== s.bestOfNGroupId) return {
            lastMode: r,
            isRootProject: S2(s),
            hasProjectBoundary: !0
          };
          if (!0 !== s.isSimulatedMsg) break;
        }
        return {
          lastMode: r,
          isRootProject: !1,
          hasProjectBoundary: !1
        };
      }
      const T2 = new Set(["move_agent_to_root", "move_agent_to_cloned_root", "create_repo"]);
      async function E2(e, t) {
        return "turns" in t && (await k2(e, t)).isRootProject;
      }
      function C2(e) {
        return "cursor-app-control" === e.serverIdentifier.toLowerCase() && T2.has(e.toolName.toLowerCase());
      }
      const I2 = "... [truncated]";
      var A2 = function (e, t, r) {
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
        P2 = function (e) {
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
      const M2 = "mcp_auth",
        R2 = /[\u0000-\u001F\u007F]/g,
        O2 = 256,
        D2 = {
          type: "object",
          properties: {},
          additionalProperties: !1
        };
      function N2(e, t) {
        return t ? {
          namespace: e.server,
          namespaceStatus: e.serverStatus,
          namespaceError: e.serverError,
          namespaceDescription: e.serverDescription,
          tools: e.tools
        } : e;
      }
      function F2(e) {
        if (void 0 === e) return;
        const t = e.replace(R2, " ").replace(/\s+/g, " ").trim();
        return 0 !== t.length ? t : void 0;
      }
      function L2(e) {
        const t = F2(e);
        return void 0 === t || t.length <= 200 ? t : `${t.slice(0, 185)}${I2}`;
      }
      function U2(e, t) {
        return [...e].map(e => function (e, t) {
          const r = !0 === t?.includeSchema ? (0, GW.Hvh)(e) : void 0,
            n = t?.descriptionDetail ?? "short",
            o = "fullVerbatim" === n ? e.description?.trim() || void 0 : "full" === n ? F2(e.description) : L2(e.description);
          return {
            tool: e.toolName,
            description: o,
            ...(t?.includeSchema && void 0 !== r ? {
              inputSchema: r
            } : {})
          };
        }(e, t)).sort((e, t) => e.tool.localeCompare(t.tool));
      }
      function B2(e) {
        if (!u1(e.descriptor.serverIdentifier)) return "connected" === e.status ? "ready" : void 0 === e.status || "" === e.status ? e.hadMcpAuthBeforeFilter ? "needsAuth" : function (e) {
          const t = new Set(e.tools.map(e => e.toolName));
          return t.has(M2) && 1 === t.size ? "needsAuth" : "ready";
        }(e.descriptor) : e.status;
      }
      function $2(e, t) {
        return "error" === e && null != (r = t) && g1.has(r) ? t : void 0 === e ? void 0 : (0, GW.ggl)(e);
        var r;
      }
      function q2(e, t) {
        const r = B2(e),
          n = t?.descriptionDetail ?? "short",
          o = e.descriptor.serverUseInstructions,
          s = "fullVerbatim" === n ? o?.trim() || void 0 : "full" === n ? F2(o) : L2(o);
        return {
          server: e.descriptor.serverIdentifier,
          serverStatus: r,
          serverError: $2(r, e.errorMessage),
          serverDescription: s
        };
      }
      function j2(e, t) {
        const {
            descriptor: r
          } = e,
          n = !0 === t?.includeSchema ? !0 === t.trustedFirstParty ? "fullVerbatim" : "full" : "short";
        return {
          ...q2(e, {
            descriptionDetail: n
          }),
          tools: U2(void 0 === t?.toolName ? r.tools : r.tools.filter(e => e.toolName === t.toolName), {
            includeSchema: t?.includeSchema,
            descriptionDetail: n
          })
        };
      }
      function J2(e, t) {
        if (void 0 === t || t.isEmpty()) return e;
        const r = e.filter(e => !u1(e.descriptor.serverIdentifier)),
          n = t.getMcpDescriptor();
        return void 0 === n ? r : t.listsFirstInCatalog() ? [{
          descriptor: n
        }, ...r] : [...r, {
          descriptor: n
        }];
      }
      function z2(e, t) {
        return new X.Dm_({
          tool: {
            case: "getMcpToolsToolCall",
            value: new cT.mJ({
              args: e,
              result: t
            })
          }
        });
      }
      function H2(e, t) {
        return new cT.VM({
          server: t.server,
          toolName: t.toolName,
          pattern: t.pattern,
          toolCallId: e
        });
      }
      function W2(e, t) {
        return new cT.Al({
          result: {
            case: "success",
            value: new cT.RN({
              content: e,
              outputFilePath: t
            })
          }
        });
      }
      function G2(e) {
        return new cT.Al({
          result: {
            case: "error",
            value: new cT.iz({
              error: e
            })
          }
        });
      }
      async function Y2(e, t, r) {
        return "success" === t.result.case ? $c(t.result.value.content) : "error" === t.result.case ? $c(`Error: ${t.result.value.error}`) : $c("Unknown error");
      }
      async function V2(e, t, r) {
        if (void 0 !== t) try {
          const n = t.get(GW.pY2),
            o = await n.execute(e, r);
          if ("success" === o.result.case) return o.result.value;
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
        }
      }
      function K2(e) {
        const t = e.instructions.map(e => e.instructions).filter(Boolean).join("\n");
        return new yC.UC({
          serverIdentifier: e.serverIdentifier,
          serverName: e.serverName,
          plugin: e.plugin,
          marketplace: e.marketplace,
          serverUseInstructions: t || void 0,
          tools: e.tools.map(e => new yC.E$({
            toolName: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema,
            inputSchemaJson: e.inputSchemaJson,
            annotationsJson: e.annotationsJson
          }))
        });
      }
      async function Z2(e, t, r, n, o, s) {
        const i = await V2(e, t, new VC.Km({
          serverIdentifiers: o,
          ...(void 0 !== s ? {
            refreshPolicy: s
          } : {})
        }));
        return void 0 === i ? {
          live: !1,
          servers: r.map(e => function (e, t) {
            const r = (0, GW.N1y)(e.serverIdentifier);
            if (t && r) return {
              descriptor: e
            };
            const n = e.tools.filter(e => e.toolName !== M2);
            return n.length === e.tools.length ? {
              descriptor: e
            } : {
              descriptor: new yC.UC({
                ...e,
                tools: n
              }),
              status: r && 0 === n.length ? "needsAuth" : void 0
            };
          }(e, n))
        } : {
          live: !0,
          servers: i.servers.map(e => {
            const t = (0, GW.N1y)(e.serverIdentifier),
              o = n && t,
              s = o ? function (e, t) {
                const r = e.find(e => e.serverIdentifier === t)?.tools.find(e => e.toolName === M2);
                if (void 0 === r || void 0 !== r.description || void 0 !== r.inputSchema || void 0 !== r.inputSchemaJson) return r;
              }(r, e.serverIdentifier) : void 0,
              i = e.instructions.map(e => e.instructions).filter(Boolean).join("\n");
            let a = e.tools.map(e => new yC.E$({
              toolName: e.toolName,
              description: e.description,
              inputSchema: e.inputSchema,
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            }));
            const l = a.some(e => e.toolName === M2) && 1 === a.length;
            return o || (a = a.filter(e => e.toolName !== M2)), o && !a.some(e => e.toolName === M2) && a.push(s ?? new yC.E$({
              toolName: M2,
              description: "Authenticate this MCP server so its tools can be used.",
              inputSchema: M.Value.fromJson(D2)
            })), {
              descriptor: new yC.UC({
                serverIdentifier: e.serverIdentifier,
                serverName: e.serverName,
                plugin: e.plugin,
                marketplace: e.marketplace,
                serverUseInstructions: i || void 0,
                tools: a
              }),
              status: e.status,
              ...("error" === e.status && void 0 !== e.errorMessage && e.errorMessage.length > 0 ? {
                errorMessage: e.errorMessage
              } : {}),
              hadMcpAuthBeforeFilter: !(n || !t || !l) || void 0
            };
          })
        };
      }
      function X2(e, t, r) {
        const n = r ? "namespace" : "MCP server",
          o = r ? "namespaces" : "servers",
          s = 0 === t.length ? `${n} "${e}" not found.` : `${n} "${e}" not found. Available ${o}: ${t.join(", ")}`;
        return new FY(cY.UNEXPECTED_ENVIRONMENT, {
          error: s,
          clientVisibleErrorMessage: s,
          modelVisibleErrorMessage: s
        });
      }
      async function Q2(e, t, r, n, o) {
        const s = JSON.stringify(o, null, 2),
          i = Buffer.byteLength(s, "utf8");
        if (t && r && i > 12e3) {
          const o = await sG(e, t, {
            content: s,
            projectDir: r,
            osPlatform: process.platform,
            toolCallId: n
          });
          if (o) {
            const e = Number(o.lineCount),
              t = i >= 1024 ? `${(i / 1024).toFixed(1)} KB` : `${i} bytes`;
            return {
              result: W2(JSON.stringify({
                note: `Large output has been written to: ${o.filePath} (${t}, ${e} lines)`,
                filePath: o.filePath
              }, null, 2), o.filePath),
              payloadBytes: i,
              wroteToFile: !0
            };
          }
        }
        return {
          result: W2(s),
          payloadBytes: i,
          wroteToFile: !1
        };
      }