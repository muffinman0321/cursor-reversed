function yce() {}
    function Sce(e, a, n, t, s) {
      for (var o, r = []; a;) r.push(a), o = a.previousComponent, delete a.previousComponent, a = o;
      r.reverse();
      for (var i = 0, m = r.length, d = 0, l = 0; i < m; i++) {
        var p = r[i];
        if (p.removed) {
          if (p.value = e.join(t.slice(l, l + p.count)), l += p.count, i && r[i - 1].added) {
            var c = r[i - 1];
            r[i - 1] = r[i], r[i] = c;
          }
        } else {
          if (!p.added && s) {
            var u = n.slice(d, d + p.count);
            u = u.map((function (e, a) {
              var n = t[l + a];
              return n.length > e.length ? n : e;
            })), p.value = e.join(u);
          } else p.value = e.join(n.slice(d, d + p.count));
          d += p.count, p.added || (l += p.count);
        }
      }
      var T = r[m - 1];
      return m > 1 && "string" == typeof T.value && (T.added || T.removed) && e.equals("", T.value) && (r[m - 2].value += T.value, r.pop()), r;
    }
    yce.prototype = {
      diff: function (e, a) {
        var n,
          t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          s = t.callback;
        "function" == typeof t && (s = t, t = {}), this.options = t;
        var o = this;
        function r(e) {
          return s ? (setTimeout((function () {
            s(void 0, e);
          }), 0), !0) : e;
        }
        e = this.castInput(e), a = this.castInput(a), e = this.removeEmpty(this.tokenize(e));
        var i = (a = this.removeEmpty(this.tokenize(a))).length,
          m = e.length,
          d = 1,
          l = i + m;
        t.maxEditLength && (l = Math.min(l, t.maxEditLength));
        var p = null !== (n = t.timeout) && void 0 !== n ? n : 1 / 0,
          c = Date.now() + p,
          u = [{
            oldPos: -1,
            lastComponent: void 0
          }],
          T = this.extractCommon(u[0], a, e, 0);
        if (u[0].oldPos + 1 >= m && T + 1 >= i) return r([{
          value: this.join(a),
          count: a.length
        }]);
        var _ = -1 / 0,
          g = 1 / 0;
        function k() {
          for (var n = Math.max(_, -d); n <= Math.min(g, d); n += 2) {
            var t = void 0,
              s = u[n - 1],
              l = u[n + 1];
            s && (u[n - 1] = void 0);
            var p = !1;
            if (l) {
              var c = l.oldPos - n;
              p = l && 0 <= c && c < i;
            }
            var k = s && s.oldPos + 1 < m;
            if (p || k) {
              if (t = !k || p && s.oldPos + 1 < l.oldPos ? o.addToPath(l, !0, void 0, 0) : o.addToPath(s, void 0, !0, 1), T = o.extractCommon(t, a, e, n), t.oldPos + 1 >= m && T + 1 >= i) return r(Sce(o, t.lastComponent, a, e, o.useLongestToken));
              u[n] = t, t.oldPos + 1 >= m && (g = Math.min(g, n - 1)), T + 1 >= i && (_ = Math.max(_, n + 1));
            } else u[n] = void 0;
          }
          d++;
        }
        if (s) !function e() {
          setTimeout((function () {
            if (d > l || Date.now() > c) return s();
            k() || e();
          }), 0);
        }();else for (; d <= l && Date.now() <= c;) {
          var h = k();
          if (h) return h;
        }
      },
      addToPath: function (e, a, n, t) {
        var s = e.lastComponent;
        return s && s.added === a && s.removed === n ? {
          oldPos: e.oldPos + t,
          lastComponent: {
            count: s.count + 1,
            added: a,
            removed: n,
            previousComponent: s.previousComponent
          }
        } : {
          oldPos: e.oldPos + t,
          lastComponent: {
            count: 1,
            added: a,
            removed: n,
            previousComponent: s
          }
        };
      },
      extractCommon: function (e, a, n, t) {
        for (var s = a.length, o = n.length, r = e.oldPos, i = r - t, m = 0; i + 1 < s && r + 1 < o && this.equals(a[i + 1], n[r + 1]);) i++, r++, m++;
        return m && (e.lastComponent = {
          count: m,
          previousComponent: e.lastComponent
        }), e.oldPos = r, i;
      },
      equals: function (e, a) {
        return this.options.comparator ? this.options.comparator(e, a) : e === a || this.options.ignoreCase && e.toLowerCase() === a.toLowerCase();
      },
      removeEmpty: function (e) {
        for (var a = [], n = 0; n < e.length; n++) e[n] && a.push(e[n]);
        return a;
      },
      castInput: function (e) {
        return e;
      },
      tokenize: function (e) {
        return e.split("");
      },
      join: function (e) {
        return e.join("");
      }
    };
    new yce();
    var Rce = /^[A-Za-z\xC0-\u02C6\u02C8-\u02D7\u02DE-\u02FF\u1E00-\u1EFF]+$/,
      Nce = /\S/,
      Cce = new yce();
    Cce.equals = function (e, a) {
      return this.options.ignoreCase && (e = e.toLowerCase(), a = a.toLowerCase()), e === a || this.options.ignoreWhitespace && !Nce.test(e) && !Nce.test(a);
    }, Cce.tokenize = function (e) {
      for (var a = e.split(/([^\S\r\n]+|[()[\]{}'"\r\n]|\b)/), n = 0; n < a.length - 1; n++) !a[n + 1] && a[n + 2] && Rce.test(a[n]) && Rce.test(a[n + 2]) && (a[n] += a[n + 2], a.splice(n + 1, 2), n--);
      return a;
    };
    var Ice = new yce();
    Ice.tokenize = function (e) {
      this.options.stripTrailingCr && (e = e.replace(/\r\n/g, "\n"));
      var a = [],
        n = e.split(/(\n|\r\n)/);
      n[n.length - 1] || n.pop();
      for (var t = 0; t < n.length; t++) {
        var s = n[t];
        t % 2 && !this.options.newlineIsToken ? a[a.length - 1] += s : (this.options.ignoreWhitespace && (s = s.trim()), a.push(s));
      }
      return a;
    };
    var bce = new yce();
    bce.tokenize = function (e) {
      return e.split(/(\S.+?[.!?])(?=\s+|$)/);
    };
    var wce = new yce();
    function Ace(e) {
      return Ace = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
        return typeof e;
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
      }, Ace(e);
    }
    function Oce(e) {
      return function (e) {
        if (Array.isArray(e)) return Mce(e);
      }(e) || function (e) {
        if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) return Array.from(e);
      }(e) || function (e, a) {
        if (!e) return;
        if ("string" == typeof e) return Mce(e, a);
        var n = Object.prototype.toString.call(e).slice(8, -1);
        "Object" === n && e.constructor && (n = e.constructor.name);
        if ("Map" === n || "Set" === n) return Array.from(e);
        if ("Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Mce(e, a);
      }(e) || function () {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }();
    }
    function Mce(e, a) {
      (null == a || a > e.length) && (a = e.length);
      for (var n = 0, t = new Array(a); n < a; n++) t[n] = e[n];
      return t;
    }
    wce.tokenize = function (e) {
      return e.split(/([{}:;,]|\s+)/);
    };
    var Pce = Object.prototype.toString,
      Dce = new yce();
    function Uce(e, a, n, t, s) {
      var o, r;
      for (a = a || [], n = n || [], t && (e = t(s, e)), o = 0; o < a.length; o += 1) if (a[o] === e) return n[o];
      if ("[object Array]" === Pce.call(e)) {
        for (a.push(e), r = new Array(e.length), n.push(r), o = 0; o < e.length; o += 1) r[o] = Uce(e[o], a, n, t, s);
        return a.pop(), n.pop(), r;
      }
      if (e && e.toJSON && (e = e.toJSON()), "object" === Ace(e) && null !== e) {
        a.push(e), r = {}, n.push(r);
        var i,
          m = [];
        for (i in e) e.hasOwnProperty(i) && m.push(i);
        for (m.sort(), o = 0; o < m.length; o += 1) r[i = m[o]] = Uce(e[i], a, n, t, i);
        a.pop(), n.pop();
      } else r = e;
      return r;
    }
    Dce.useLongestToken = !0, Dce.tokenize = Ice.tokenize, Dce.castInput = function (e) {
      var a = this.options,
        n = a.undefinedReplacement,
        t = a.stringifyReplacer,
        s = void 0 === t ? function (e, a) {
          return void 0 === a ? n : a;
        } : t;
      return "string" == typeof e ? e : JSON.stringify(Uce(e, null, null, s), s, "  ");
    }, Dce.equals = function (e, a) {
      return yce.prototype.equals.call(Dce, e.replace(/,([\r\n])/g, "$1"), a.replace(/,([\r\n])/g, "$1"));
    };
    var Fce = new yce();
    function Lce(e, a, n, t, s, o, r) {
      r || (r = {}), void 0 === r.context && (r.context = 4);
      var i = function (e, a, n) {
        return Ice.diff(e, a, n);
      }(n, t, r);
      if (i) {
        i.push({
          value: "",
          lines: []
        });
        for (var m = [], d = 0, l = 0, p = [], c = 1, u = 1, T = function (e) {
            var a = i[e],
              s = a.lines || a.value.replace(/\n$/, "").split("\n");
            if (a.lines = s, a.added || a.removed) {
              var o;
              if (!d) {
                var T = i[e - 1];
                d = c, l = u, T && (p = r.context > 0 ? g(T.lines.slice(-r.context)) : [], d -= p.length, l -= p.length);
              }
              (o = p).push.apply(o, Oce(s.map((function (e) {
                return (a.added ? "+" : "-") + e;
              })))), a.added ? u += s.length : c += s.length;
            } else {
              if (d) if (s.length <= 2 * r.context && e < i.length - 2) {
                var _;
                (_ = p).push.apply(_, Oce(g(s)));
              } else {
                var k,
                  h = Math.min(s.length, r.context);
                (k = p).push.apply(k, Oce(g(s.slice(0, h))));
                var f = {
                  oldStart: d,
                  oldLines: c - d + h,
                  newStart: l,
                  newLines: u - l + h,
                  lines: p
                };
                if (e >= i.length - 2 && s.length <= r.context) {
                  var v = /\n$/.test(n),
                    E = /\n$/.test(t),
                    y = 0 == s.length && p.length > f.oldLines;
                  !v && y && n.length > 0 && p.splice(f.oldLines, 0, "\\ No newline at end of file"), (v || y) && E || p.push("\\ No newline at end of file");
                }
                m.push(f), d = 0, l = 0, p = [];
              }
              c += s.length, u += s.length;
            }
          }, _ = 0; _ < i.length; _++) T(_);
        return {
          oldFileName: e,
          newFileName: a,
          oldHeader: s,
          newHeader: o,
          hunks: m
        };
      }
      function g(e) {
        return e.map((function (e) {
          return " " + e;
        }));
      }
    }
    function xce(e) {
      if (void 0 === e) return;
      if ("/dev/null" === e) return e;
      let a = e.replace(/\\/g, "/");
      return a = a.replace(/^(?:a|b|i|w|c|o|1|2)\//, ""), a = a.replace(/^\.\/+/, ""), a = a.replace(/^\/+/, ""), a;
    }
    function Gce(e) {
      return e.map(e => ({
        from: xce(e.from) ?? void 0,
        to: xce(e.to) ?? void 0,
        added: e.chunks.reduce((e, a) => e + (a.newLines ?? 0), 0),
        removed: e.chunks.reduce((e, a) => e + (a.oldLines ?? 0), 0),
        chunks: e.chunks.map(e => ({
          content: e.content,
          lines: e.changes.map(e => e.content),
          oldStart: e.oldStart,
          oldLines: e.oldLines,
          newStart: e.newStart,
          newLines: e.newLines
        }))
      }));
    }
    function Bce(e) {
      const a = [];
      for (const n of e) {
        const e = n.beforeContent ?? "",
          t = n.afterContent,
          s = n.relativePath.replace(/\\/g, "/"),
          o = Lce("a/" + s, "b/" + s, e, t, "", "", {
            context: 50
          }),
          r = void 0 === n.beforeContent,
          i = n.relativePath.replace(/\\/g, "\\\\"),
          m = r ? "/dev/null" : "a/" + i,
          d = "b/" + i;
        if (0 === o.hunks.length && !r) continue;
        const l = {
          from: m,
          to: d,
          deletions: 0,
          additions: 0,
          chunks: o.hunks.map(e => {
            const a = [],
              n = 0 === e.oldLines ? 0 : e.oldStart,
              t = 0 === e.newLines ? 0 : e.newStart;
            let s = n,
              o = t;
            for (const n of e.lines) {
              const e = n[0];
              " " === e ? a.push({
                type: "normal",
                normal: !0,
                ln1: s++,
                ln2: o++,
                content: n
              }) : "-" === e ? a.push({
                type: "del",
                del: !0,
                ln: s++,
                content: n
              }) : "+" === e && a.push({
                type: "add",
                add: !0,
                ln: o++,
                content: n
              });
            }
            return {
              content: `@@ -${1 === e.oldLines ? `${n}` : `${n},${e.oldLines}`} +${1 === e.newLines ? `${t}` : `${t},${e.newLines}`} @@`,
              changes: a,
              oldStart: n,
              oldLines: e.oldLines,
              newStart: t,
              newLines: e.newLines
            };
          })
        };
        for (const e of l.chunks) for (const a of e.changes) "add" === a.type ? l.additions++ : "del" === a.type && l.deletions++;
        a.push(l);
      }
      return a;
    }
    async function qce(e) {
      const a = e.find(e => e.requestId)?.requestId;
      return a && Bn.info(`Request ID: ${a}`), await Promise.all(e.map(e => async function (e) {
        const a = e.repoRoot ?? aa.workspace.workspaceFolders?.[e.workspaceFolderIdx]?.uri.fsPath;
        if (Bn.info(`Computing local context for repository at '${a}'`), Bn.debug(`req.workspaceFolder = ${e.workspaceFolderIdx}`), Bn.debug(`req.repoRoot = ${e.repoRoot}`), Bn.debug(`req.source.kind = ${e.source.kind}`), Bn.debug(`req.includes = ${JSON.stringify(e.includes)}`), void 0 === a || !d.existsSync(a) || !d.statSync(a).isDirectory()) return Bn.warn(`No repository found at '${a}'`), {
          gitDiff: {
            diffs: [],
            diffType: 2
          },
          contextFiles: [],
          bugbotRules: []
        };
        if ("pendingDiffs" === e.source.kind) {
          const n = e.source.files;
          if (!n || 0 === n.length) return Bn.warn("No pending files found"), {
            gitDiff: {
              diffs: [],
              diffType: 2
            },
            contextFiles: [],
            bugbotRules: []
          };
          return {
            gitDiff: {
              diffs: Gce(Bce(n)),
              diffType: 2
            },
            contextFiles: n.filter(e => "string" == typeof e.afterContent && e.afterContent.trim().length > 0).map(e => ({
              relativeWorkspacePath: xce(e.relativePath) ?? e.relativePath,
              contents: e.afterContent
            })),
            bugbotRules: !0 === e.includes?.bugbotRules ? await o.LocalBugbotContext.getBugbotRules(a, n.map(e => e.relativePath)) : []
          };
        }
        const n = Vce(e);
        Bn.debug(`source: ${JSON.stringify(n)}`);
        const t = performance.now(),
          s = new o.LocalBugbotContext(a),
          r = await s.inEditorContext(n, {
            ...e.includes,
            fileContentSource: o.InEditorContentSource.after
          });
        Bn.info(`inEditorContext gathered in ${performance.now() - t}ms`);
        for (const e of r.logLines) Bn.info(`> ${e}`);
        await async function (e, a, n) {
          Bn.info(`Generated Agent Review context with ${a.length} files and ${n.length} rules, diff size: ${e.length / 1024}kb`);
          for (const e of a) Bn.debug(`- ${e.path} (${e.content.length / 1024}kb, autoGenerated: ${e.isAutoGenerated})`);
          if (Bn.isTrace()) {
            const t = m.join(l.tmpdir(), `agent-review-context-${Date.now()}.log`),
              s = await d.promises.open(t, "w");
            await s.write(e), await s.write("\n\n");
            for (const e of a) await s.write(`>>> ${e.path}\n`), await s.write(e.content.toString("utf8")), await s.write("\n\n");
            for (const e of n) await s.write(`# ${e}\n`);
            await s.close(), Bn.trace(`Full Agent Review context trace written to '${t}'`);
          }
        }(r.diffText, r.changedFiles, r.bugbotRules);
        const i = await s.inEditorChangedFiles(n, {
          submodules: e.includes?.submodules,
          untracked: e.includes?.untracked
        });
        let p = Gce(Bce(function (e) {
          const a = [];
          for (const n of e) {
            const e = xce(n.to),
              t = xce(n.from),
              s = void 0 !== e && "/dev/null" !== e ? e : void 0 !== t && "/dev/null" !== t ? t : void 0;
            void 0 !== s && "string" == typeof n.afterFileContents && a.push({
              relativePath: s,
              ...("string" == typeof n.beforeFileContents ? {
                beforeContent: n.beforeFileContents
              } : {}),
              afterContent: n.afterFileContents
            });
          }
          return a;
        }(i)));
        if (!0 !== e.includes?.autoGeneratedFiles) {
          const e = new Set(r.changedFiles.filter(e => e.isAutoGenerated).map(e => xce(e.path)));
          r.changedFiles = r.changedFiles.filter(e => !e.isAutoGenerated), p = p.filter(a => !e.has(a.from) && !e.has(a.to));
        }
        const c = r.changedFiles.map(e => ({
          relativeWorkspacePath: e.path,
          contents: e.content.toString("utf8")
        }));
        return {
          gitDiff: {
            diffs: p,
            diffType: 2
          },
          contextFiles: c,
          bugbotRules: r.bugbotRules
        };
      }(e).catch(e => (Bn.error(`Error computing local context: ${e}`), {
        error: e.message
      }))));
    }
    function Vce(e) {
      switch (e.source.kind) {
        case "branch":
          return {
            kind: o.InEditorSourceKind.branch,
            headSha: e.source.headRef,
            baseSha: e.source.baseRef
          };
        case "singleCommit":
          return {
            kind: o.InEditorSourceKind.singleCommit,
            headSha: e.source.commit
          };
        case "workingTree":
          return {
            kind: o.InEditorSourceKind.workingTree,
            baseSha: e.source.baseRef
          };
        case "pendingDiffs":
          throw new Error("Pending diffs are not supported for full diffs");
      }
    }
    function Wce() {
      Ame(ze.ComputeLocalContext, async e => qce(e)), Ame(ze.ComputeChangedFiles, async e => {
        try {
          return async function (e) {
            const a = e.repoRoot ?? aa.workspace.workspaceFolders?.[e.workspaceFolderIdx]?.uri.fsPath;
            if (Bn.info(`Computing full diff for repository at '${a}'`), Bn.debug(`req.workspaceFolder = ${e.workspaceFolderIdx}`), Bn.debug(`req.source.kind = ${e.source.kind}`), Bn.debug(`req.includes = ${JSON.stringify(e.includes)}`), void 0 === a || !d.existsSync(a) || !d.statSync(a).isDirectory()) return Bn.warn(`No repository found at '${a}'`), {
              changedFiles: []
            };
            if ("pendingDiffs" === e.source.kind) return {
              error: "Pending diffs are not supported for full diffs"
            };
            const n = Vce(e);
            Bn.debug(`context: ${JSON.stringify(n)}`);
            const t = performance.now(),
              s = new o.LocalBugbotContext(a),
              r = await s.inEditorChangedFiles(n, e.includes);
            Bn.info(`inEditorChangedFiles gathered in ${performance.now() - t}ms`);
            for (const e of r) Bn.debug(`\t- ${e.from} -> ${e.to} (${e.beforeFileContents?.length ?? 0}b -> ${e.afterFileContents?.length ?? 0}b)`);
            return {
              changedFiles: r
            };
          }(e);
        } catch (e) {
          return Bn.error(`Error computing full diff: ${e}`), {
            error: e.message
          };
        }
      });
    }
    Fce.tokenize = function (e) {
      return e.slice();
    }, Fce.join = Fce.removeEmpty = function (e) {
      return e;
    };
    class Hce {
      constructor(e, a) {
        this.context = e, this.config = a, this.pending = new Map();
      }
      async ensureWorker() {
        if (this.worker) return this.worker;
        if (!this.context) throw new Error("DiffWorkerManager not initialized");
        const {
            Worker: e
          } = await Promise.resolve().then(n.t.bind(n, 5919, 23)),
          a = aa.extensions.getExtension("anysphere.cursor-retrieval")?.packageJSON?.main || "",
          t = aa.Uri.joinPath(this.context.extensionUri, "worker", -1 !== a.indexOf("/dist/") ? "dist" : "out", "main.js").fsPath;
        this.worker = new e(t, {}), this.worker.on("message", e => {
          const a = this.pending.get(e.id);
          a && (this.pending.delete(e.id), e.error ? a.reject(Object.assign(new Error(e.error.message), {
            code: e.error.code,
            stack: e.error.stack
          })) : e.response ? a.resolve(e.response) : a.reject(new Error("Worker sent empty message")));
        });
        const s = e => {
          try {
            for (const [, a] of this.pending) a.reject(e instanceof Error ? e : new Error(String(e)));
          } finally {
            this.pending.clear();
            try {
              this.worker?.terminate();
            } catch (e) {
              Wn.error("Failed to terminate worker after fatal", e);
            }
            this.worker = void 0;
          }
        };
        return this.worker.on("error", s), this.worker.on("messageerror", s), this.worker.on("exit", e => {
          0 !== e ? s(new Error(`Worker exited with code ${e}`)) : this.worker = void 0;
        }), this.worker;
      }
      armDisposeTimer() {
        this.disposeTimer && clearTimeout(this.disposeTimer), this.disposeTimer = setTimeout(() => {
          try {
            this.worker?.terminate();
          } catch (e) {
            Wn.error("Failed to terminate worker", e);
          }
          this.worker = void 0;
        }, 60 * this.config.timeoutAfterNoRequestsForMinutes * 1e3);
      }
      async call(e) {
        const a = await this.ensureWorker();
        this.armDisposeTimer();
        const n = Ble();
        return new Promise((t, s) => {
          this.pending.set(n, {
            resolve: t,
            reject: s
          });
          try {
            a.postMessage({
              id: n,
              request: e
            });
          } catch (e) {
            this.pending.delete(n), s(e);
          }
        });
      }
      dispose() {
        this.disposeTimer && (clearTimeout(this.disposeTimer), this.disposeTimer = void 0);
        try {
          this.worker?.terminate();
        } catch (e) {
          Wn.error("Failed to terminate worker", e);
        }
        this.worker = void 0, this.pending.clear();
      }
    }
    let $ce;
    class Kce {
      constructor(e) {
        if (this.context = e, $ce) throw new Error("DiffService already initialized");
        $ce = this, this.workerManager = new Hce(e, {
          timeoutAfterNoRequestsForMinutes: 5
        });
      }
      async computeLinesDiff(e) {
        const a = await this.workerManager.call({
          kind: "computeLinesDiff",
          request: e
        });
        if ("computeLinesDiff" !== a.kind) throw new Error("Unexpected response kind");
        return a.response;
      }
      dispose() {
        this.workerManager.dispose(), $ce = void 0;
      }
    }
    var jce = n(9896),
      Yce = n(8840),
      Jce = n.n(Yce);
    Ame(je.GetShallowDirectoryTree, async e => {
      const a = e.fsPath,
        n = await async function (e, a, n, t) {
          let s;
          const o = new Map([[e, null]]),
            r = [e],
            i = Date.now(),
            m = 5;
          let d = 0;
          for (; r.length > 0;) {
            if (Date.now() - i > t) return s;
            const e = r.shift(),
              l = new vh({
                absPath: e,
                childrenDirs: [],
                childrenFiles: [],
                childrenWereProcessed: !1
              }),
              p = o.get(e);
            if (void 0 === p) throw new Error("Parent node not found.");
            if (null === p ? s = l : p.childrenDirs.push(l), a <= 0) continue;
            const c = await jce.promises.readdir(e, {
              withFileTypes: !0
            });
            c.sort((e, a) => e.name.localeCompare(a.name));
            let u = 0;
            const T = [],
              _ = [];
            for (const a of c) {
              const t = Ile.join(e, a.name);
              n(t) || (u += a.name.length, a.isDirectory() ? (T.push(t), o.set(t, l)) : _.push(new Eh({
                name: a.name
              })));
            }
            if (u <= a) {
              for (const e of T) r.push(e);
              for (const e of _) l.childrenFiles.push(e);
              a -= u, l.childrenWereProcessed = !0, d = 0;
            } else d++, d >= m && (a = -1);
          }
          return s;
        }(e.fsPath, e.characterBudget, n => {
          const t = Ile.relative(a, n),
            s = t.split(Ile.sep).join("/");
          return e.ignoreGlobs.some(e => Jce().isMatch(s, e, {
            dot: !0,
            nocase: "win32" === process.platform
          }));
        }, e.maxExecutionTimeMs);
      return void 0 === n ? "" : n.toJsonString();
    });
    function zce(e, a, n) {
      let t = n;
      if (e instanceof Error) {
        const n = new Error(e.message);
        return n.stack = e.stack, "string" == typeof e.message && e.message.length > a && (n.message = `[Trimmed: ${e.message.length} chars]: ${e.message.slice(0, a)}`, t += 1), {
          finalObject: n,
          numBigObjects: t
        };
      }
      if ("string" == typeof e && e.length > a) return t += 1, {
        finalObject: `[Trimmed: ${e.length} chars]: ${e.slice(0, a)}`,
        numBigObjects: t
      };
      if ("object" != typeof e || null === e) return {
        finalObject: e,
        numBigObjects: t
      };
      if (Array.isArray(e)) {
        const n = e.length;
        return {
          finalObject: e.map(e => {
            const s = zce(e, Math.min(a / n, a / t), t);
            return t = s.numBigObjects, s.finalObject;
          }),
          numBigObjects: t
        };
      }
      const s = Object.entries(e).reduce((e, [n, s]) => {
        if ("string" == typeof s && s.length > a) t += 1, e[n] = `[Trimmed: ${s.length} chars]: ${s.slice(0, a)}`;else if ("object" == typeof s && null !== s) {
          const o = zce(s, ((e, a) => Math.min(e / a, e))(a, t), t);
          t = o.numBigObjects, e[n] = o.finalObject;
        } else e[n] = s;
        return e;
      }, {});
      return {
        finalObject: s,
        numBigObjects: t
      };
    }
    function Xce(e, a = 1e4) {
      return function (e, a = 1e4) {
        return null == e ? e : zce(e, a, 0).finalObject;
      }(JSON.parse(JSON.stringify(e)), a);
    }
    class Qce {
      constructor(e, a) {
        this.extensionIsolationEnabled = a, this.disposables = [], this.aiClient = void 0, this.disposables.push(aa.cursor.onDidChangeCursorAuthToken(e => {
          this.accessToken = e, this.aiClient = void 0;
        })), this.disposables.push(aa.cursor.onDidChangeCursorCreds(e => {
          this.backendUrl = e.backendUrl;
        }));
        (async () => {
          const {
            creds: e,
            token: a
          } = await cie({
            getCreds: () => aa.cursor.getCursorCreds()?.backendUrl,
            getToken: () => aa.cursor.getCursorAuthToken()
          }, {
            onTimeout: e => {
              Wn.warn("[EverythingProviderCreator] getInitialValues: timeout waiting for auth", {
                hasBackendUrl: e.hasCreds,
                hasAccessToken: e.hasToken,
                ...e
              });
            },
            onRaceConditionPrevented: e => {
              Wn.warn("[EverythingProviderCreator] getInitialValues: race condition prevented", {
                source: "cursor-retrieval-everything",
                ...e
              });
            }
          });
          this.backendUrl = e, this.accessToken = a;
        })().then(() => {}).catch(), this.extensionIsolationEnabled || Ame(Je.GetCurrentIndexAndRecentCommits, async ({
          rootPath: e,
          rawUris: a
        }, n) => {
          const t = aa.extensions.getExtension("vscode.git");
          if (void 0 === t) throw new Error("Git extension not found");
          const s = (await t.activate()).getAPI(1).repositories.find(a => a.rootUri.path === e);
          if (!s) throw new Error("No repository found");
          e.endsWith("/") || (e += "/");
          const o = await s.getCommit("HEAD").then(e => !0).catch(() => !1),
            r = a.map(a => aa.Uri.parse(a).path.substring(e.length));
          return {
            diffs: o ? await Promise.all(r.map(e => s.diffWith("HEAD", e))) : await Promise.all(r.map(e => s.diffWith("4b825dc642cb6eb9a060e54bf8d69288fbee4904", e))),
            previousCommitMessages: (o ? await s.log({
              maxEntries: 10
            }) : []).map(e => e.message)
          };
        });
        const n = {
          supportedCommands: Object.keys(wme).filter(e => !0),
          runCommand: (a, n) => {
            let t = Xce(n);
            Wn.debug(`Running command: ${a} with args: ${JSON.stringify(t)}`);
            const s = function (e) {
              return wme[e];
            }(a);
            return void 0 !== s ? s(n, {
              context: e
            }) : Promise.resolve(void 0);
          }
        };
        e.subscriptions.push(aa.cursor.registerEverythingProvider(n));
      }
      getAIClient() {
        return void 0 === this.aiClient && (this.aiClient = this.createAIClient(!1)), this.aiClient;
      }
      createAIClient(e, a) {
        const n = this.backendUrl;
        if (void 0 === n) return;
        const t = a ?? this.accessToken;
        if (void 0 === t) return;
        const s = [];
        s.push(e => a => aa.tracing.runInSpan(`${zQ.typeName}.${a.method.name}`, () => e(a)));
        s.push(e => async a => (a.header.set("Authorization", `Bearer ${t}`), await e(a)));
        s.push(e => async a => (aa.cursor.getAllRequestHeadersExceptAccessToken({
          req: a,
          backupRequestId: (0, Zre.randomUUID)()
        }), await e(a)));
        const o = Fn({
          httpVersion: e && n.includes("api3.cursor") ? "2" : "1.1",
          baseUrl: n,
          useBinaryFormat: !0,
          interceptors: s,
          sendCompression: fa,
          acceptCompression: [fa]
        });
        return Jn(zQ, o);
      }
      dispose() {
        this.disposables.forEach(e => e.dispose());
      }
    }
    class Zce {
      constructor(e, a) {
        this._createWatcher = e, this._label = a, this._clients = new Set(), this._eventSubscriptions = [], this._isDisposed = !1;
      }
      get clientCount() {
        return this._clients.size;
      }
      addClient(e) {
        if (this._isDisposed) throw new Error(`WatcherScope [${this._label}] has been disposed`);
        return this.startWatching(), this._clients.add(e), qn.info(`FileSystemWatcherService [${this._label}]: Registered client (total: ${this.clientCount})`), new aa.Disposable(() => this.removeClient(e));
      }
      removeClient(e) {
        this._clients.delete(e) && (qn.info(`FileSystemWatcherService [${this._label}]: Unregistered client (total: ${this.clientCount})`), 0 === this._clients.size && this.stopWatching());
      }
      startWatching() {
        void 0 === this._watcher && (qn.info(`FileSystemWatcherService [${this._label}]: Creating filesystem watcher...`), this._watcher = this._createWatcher(), this.subscribe(this._watcher.onDidCreate, "onDidCreate"), this.subscribe(this._watcher.onDidChange, "onDidChange"), this.subscribe(this._watcher.onDidDelete, "onDidDelete"), qn.info(`FileSystemWatcherService [${this._label}]: Filesystem watcher created`));
      }
      stopWatching() {
        if (void 0 !== this._watcher) {
          qn.info(`FileSystemWatcherService [${this._label}]: Disposing filesystem watcher...`);
          for (const e of this._eventSubscriptions) e.dispose();
          this._eventSubscriptions = [], this._watcher.dispose(), this._watcher = void 0, qn.info(`FileSystemWatcherService [${this._label}]: Filesystem watcher disposed`);
        }
      }
      subscribe(e, a) {
        this._eventSubscriptions.push(e(e => {
          const n = e.fsPath;
          for (const e of this._clients) try {
            e[a](n);
          } catch (e) {
            qn.error(`FileSystemWatcherService [${this._label}]: Error in ${a} handler`, e);
          }
        }));
      }
      dispose() {
        this._isDisposed || (this._isDisposed = !0, this._clients.clear(), this.stopWatching());
      }
    }
    class eue {
      constructor() {
        this._externalScopes = new Map(), this._isDisposed = !1, this._workspaceScope = new Zce(() => aa.workspace.createFileSystemWatcher("**"), "workspace");
      }
      registerClient(e) {
        return this.throwIfDisposed(), this._workspaceScope.addClient(e);
      }
      watchExternalRoot(e, a, n) {
        return this.watchExternalScope({
          basePath: e,
          glob: "**",
          excludes: [...(n?.excludes ?? [])].sort(),
          client: a
        });
      }
      watchExternalFile(e, a) {
        const n = Ile.dirname(e),
          t = Ile.basename(e);
        return this.watchExternalScope({
          basePath: n,
          glob: t,
          excludes: [],
          client: a
        });
      }
      watchExternalScope(e) {
        const {
          basePath: a,
          glob: n,
          excludes: t,
          client: s
        } = e;
        this.throwIfDisposed();
        const o = Ile.resolve(a),
          r = JSON.stringify([o, n, t]);
        let i = this._externalScopes.get(r);
        void 0 === i && (i = new Zce(() => aa.cursor.createFileSystemWatcher(new aa.RelativePattern(aa.Uri.file(o), n), {
          excludes: [...t]
        }), `external:${o}:${n}`), this._externalScopes.set(r, i));
        const m = i.addClient(s),
          d = i;
        return new aa.Disposable(() => {
          m.dispose(), 0 === d.clientCount && (d.dispose(), this._externalScopes.get(r) === d && this._externalScopes.delete(r));
        });
      }
      dispose() {
        this._isDisposed || (this._isDisposed = !0, this._workspaceScope.dispose(), this._externalScopes.forEach(e => e.dispose()), this._externalScopes.clear());
      }
      throwIfDisposed() {
        if (this._isDisposed) throw new Error("FileSystemWatcherService has been disposed");
      }
    }
    const aue = {
      windowMs: 6e4,
      minSamples: 20,
      fallbackRatioThreshold: .5,
      cooldownMs: 3e5,
      reportToSentry: !0
    };