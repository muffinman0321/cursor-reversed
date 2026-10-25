var or,
  On,
  el = E({
    "nodejsWatcherLib.js"() {
      "use strict";

      w(), St(), Zt(), Je(), et(), Qi(), le(), X(), c1(), Ye(), P2(), y1(), J2(), Ct(), Q2(), or = class vr extends _e {
        constructor(t, r, s, i, n, a) {
          super(), this.request = t, this.recursiveWatcher = r, this.onDidFilesChange = s, this.onDidWatchFail = i, this.onLogMessage = n, this.verboseLogging = a, this.throttledFileChangesEmitter = this._register(new Gi({
            maxWorkChunkSize: 100,
            throttleDelay: 200,
            maxBufferedWork: 1e4
          }, o => this.onDidFilesChange(o))), this.fileChangesAggregator = this._register(new zi(o => this.handleFileChanges(o), vr.FILE_CHANGES_HANDLER_DELAY)), this.watchedKind = "file", this.inDeletedPathFlush = !1, this.cts = new it(), this.realPath = new Me(async () => {
            let o = this.request.path;
            try {
              o = await A2(this.request.path), this.request.path !== o && this.trace(`correcting a path to watch that seems to be a symbolic link (original: ${this.request.path}, real: ${o})`);
            } catch {}
            return o;
          }), this._isReusingRecursiveWatcher = !1, this.didFail = !1, this.excludes = Pn(this.request.path, this.request.excludes), this.includes = this.request.includes ? Pn(this.request.path, this.request.includes) : void 0, this.filter = z2(this.request) ? this.request.filter : void 0, this.ready = this.watch();
        }
        get isReusingRecursiveWatcher() {
          return this._isReusingRecursiveWatcher;
        }
        get failed() {
          return this.didFail;
        }
        async watch() {
          try {
            const t = await Z2.stat(this.request.path);
            if (this.cts.token.isCancellationRequested) return;
            await Ir(this.doWatch(t.isDirectory()), this._store);
          } catch (t) {
            t.code !== "ENOENT" ? this.error(t) : this.trace(`ignoring a path for watching who's stat info failed to resolve: ${this.request.path} (error: ${t})`), this.notifyWatchFailed();
          }
        }
        notifyWatchFailed() {
          this.didFail = !0, this.onDidWatchFail?.();
        }
        async doWatch(t) {
          const r = new Re();
          return this.doWatchWithExistingWatcher(t, r) ? (this.trace(`reusing an existing recursive watcher for ${this.request.path}`), this._isReusingRecursiveWatcher = !0) : (this._isReusingRecursiveWatcher = !1, await this.doWatchWithNodeJS(t, r)), r;
        }
        doWatchWithExistingWatcher(t, r) {
          if (t) return !1;
          const s = Y.file(this.request.path),
            i = this.recursiveWatcher?.subscribe(this.request.path, async (n, a) => {
              r.isDisposed || (n ? await Ir(this.doWatch(t), r) : a && (typeof a.cId == "number" || typeof this.request.correlationId == "number") && this.onFileChange({
                resource: s,
                type: a.type,
                cId: this.request.correlationId
              }, !0));
            });
          return i ? (r.add(i), !0) : !1;
        }
        async doWatchWithNodeJS(t, r) {
          const s = await this.realPath.value;
          if (this.cts.token.isCancellationRequested) return;
          if (xe && Pe(s, "/Volumes/", !0)) {
            this.error(`Refusing to watch ${s} for changes using fs.watch() for possibly being a network share where watching is unreliable and unstable.`);
            return;
          }
          const i = new it(this.cts.token);
          r.add(Be(() => i.dispose(!0)));
          const n = new Re();
          r.add(n);
          try {
            const a = Y.file(this.request.path),
              o = st(s),
              l = Y2(s);
            n.add(Be(() => {
              l.removeAllListeners(), l.close();
            })), this.trace(`Started watching: '${s}'`);
            const c = new Set();
            if (this.watchedKind = t ? "folder" : "file", t) try {
              for (const u of await Ce.readdir(s)) c.add(u);
            } catch (u) {
              this.error(u);
            }
            if (this.folderChildren = c, i.token.isCancellationRequested) return;
            const h = new Map();
            n.add(Be(() => {
              for (const [, u] of h) u.dispose();
              h.clear();
            })), l.on("error", (u, f) => {
              i.token.isCancellationRequested || (this.error(`Failed to watch ${s} for changes using fs.watch() (${u}, ${f})`), this.notifyWatchFailed());
            }), l.on("change", (u, f) => {
              if (i.token.isCancellationRequested) return;
              at?.onRawEvent(), this.verboseLogging && this.traceWithCorrelation(`[raw] ["${u}"] ${f}`);
              let d = "";
              if (f && (d = f.toString(), xe && (d = m1(d))), !(!d || u !== "change" && u !== "rename")) if (t) {
                if (u === "rename") {
                  h.get(d)?.dispose(), at?.onProbeScheduled();
                  const m = setTimeout(async () => {
                    if (h.delete(d), bi(d, o, !we) && !(await Ce.exists(s))) {
                      this.onWatchedPathDeleted(a);
                      return;
                    }
                    if (i.token.isCancellationRequested) return;
                    const k = at?.active ? performance.now() : void 0,
                      D = await this.existsChildStrictCase(Q(s, d));
                    if (k !== void 0 && at?.onProbeCompleted(performance.now() - k), i.token.isCancellationRequested) return;
                    let P;
                    D ? c.has(d) ? P = 0 : (P = 1, c.add(d)) : (c.delete(d), P = 2), this.onFileChange({
                      resource: o1(a, d),
                      type: P,
                      cId: this.request.correlationId
                    });
                  }, vr.FILE_DELETE_HANDLER_DELAY);
                  h.set(d, Be(() => clearTimeout(m)));
                } else {
                  let m;
                  c.has(d) ? m = 0 : (m = 1, c.add(d)), this.onFileChange({
                    resource: o1(a, d),
                    type: m,
                    cId: this.request.correlationId
                  });
                }
              } else if (u === "rename" || !bi(d, o, !we)) {
                const m = setTimeout(async () => {
                  const k = await Ce.exists(s);
                  i.token.isCancellationRequested || (k ? (this.onFileChange({
                    resource: a,
                    type: 0,
                    cId: this.request.correlationId
                  }, !0), await Ir(this.doWatch(!1), n)) : this.onWatchedPathDeleted(a));
                }, vr.FILE_DELETE_HANDLER_DELAY);
                n.clear(), n.add(Be(() => clearTimeout(m)));
              } else this.onFileChange({
                resource: a,
                type: 0,
                cId: this.request.correlationId
              }, !0);
            });
          } catch (a) {
            if (i.token.isCancellationRequested) return;
            this.error(`Failed to watch ${s} for changes using fs.watch() (${a.toString()})`), this.notifyWatchFailed();
          }
        }
        onWatchedPathDeleted(t) {
          this.warn("Watcher shutdown because watched path got deleted"), this.onFileChange({
            resource: t,
            type: 2,
            cId: this.request.correlationId
          }, !0), this.inDeletedPathFlush = !0;
          try {
            this.fileChangesAggregator.flush();
          } finally {
            this.inDeletedPathFlush = !1;
          }
          this.notifyWatchFailed();
        }
        onFileChange(t, r = !1) {
          this.cts.token.isCancellationRequested || (this.verboseLogging && this.traceWithCorrelation(`${t.type === 1 ? "[ADDED]" : t.type === 2 ? "[DELETED]" : "[CHANGED]"} ${t.resource.fsPath}`), !r && this.excludes.some(s => s(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (excluded) ${t.resource.fsPath}`) : !r && this.includes && this.includes.length > 0 && !this.includes.some(s => s(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${t.resource.fsPath}`) : this.fileChangesAggregator.work(t));
        }
        handleFileChanges(t) {
          const r = at?.active ? performance.now() : void 0,
            s = G2(t),
            i = r !== void 0 ? performance.now() : 0,
            n = [];
          for (const l of s) {
            if (K2(l, this.filter)) {
              this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${l.resource.fsPath}`);
              continue;
            }
            n.push(l);
          }
          if (n.length === 0) {
            r !== void 0 && this.reportFlush({
              flushStart: r,
              coalesceDone: i,
              emitStart: 0,
              fileChanges: t,
              filteredEvents: n,
              emitted: !1
            });
            return;
          }
          if (this.verboseLogging) for (const l of n) this.traceWithCorrelation(` >> normalized ${l.type === 1 ? "[ADDED]" : l.type === 2 ? "[DELETED]" : "[CHANGED]"} ${l.resource.fsPath}`);
          const a = r !== void 0 ? performance.now() : 0,
            o = this.throttledFileChangesEmitter.work(n);
          r !== void 0 && this.reportFlush({
            flushStart: r,
            coalesceDone: i,
            emitStart: a,
            fileChanges: t,
            filteredEvents: n,
            emitted: o
          }), o ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${n.length}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
        }
        reportFlush(t) {
          const r = performance.now();
          at?.onFlush({
            flushMs: r - t.flushStart,
            coalesceMs: t.coalesceDone - t.flushStart,
            emitMs: t.emitStart ? r - t.emitStart : 0,
            inEvents: t.fileChanges.length,
            outEvents: t.filteredEvents.length,
            emitted: t.emitted,
            pending: this.throttledFileChangesEmitter.pending,
            entry: this.inDeletedPathFlush ? "deleted_path_flush" : "timer",
            request: this.request,
            targetKind: this.watchedKind,
            folderChildren: this.folderChildren?.size ?? 0,
            fileChanges: t.fileChanges
          });
        }
        async existsChildStrictCase(t) {
          if (we) return Ce.exists(t);
          try {
            const r = st(t);
            return (await Ce.readdir(Ne(t))).some(i => i === r);
          } catch (r) {
            return this.trace(r), !1;
          }
        }
        setVerboseLogging(t) {
          this.verboseLogging = t;
        }
        error(t) {
          this.cts.token.isCancellationRequested || this.onLogMessage?.({
            type: "error",
            message: `[File Watcher (node.js)] ${t}`
          });
        }
        warn(t) {
          this.cts.token.isCancellationRequested || this.onLogMessage?.({
            type: "warn",
            message: `[File Watcher (node.js)] ${t}`
          });
        }
        trace(t) {
          !this.cts.token.isCancellationRequested && this.verboseLogging && this.onLogMessage?.({
            type: "trace",
            message: `[File Watcher (node.js)] ${t}`
          });
        }
        traceWithCorrelation(t) {
          !this.cts.token.isCancellationRequested && this.verboseLogging && this.trace(`${t}${typeof this.request.correlationId == "number" ? ` <${this.request.correlationId}> ` : ""}`);
        }
        dispose() {
          this.cts.dispose(!0), super.dispose();
        }
      }, or.FILE_DELETE_HANDLER_DELAY = 100, or.FILE_CHANGES_HANDLER_DELAY = 75, On = or;
    }
  }),
  tl = xo({
    "index.js"(e, t) {
      "use strict";

      w();
      function r(n, a) {
        var o = n;
        a.slice(0, -1).forEach(function (c) {
          o = o[c] || {};
        });
        var l = a[a.length - 1];
        return l in o;
      }
      function s(n) {
        return typeof n == "number" || /^0x[0-9a-f]+$/i.test(n) ? !0 : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(n);
      }
      function i(n, a) {
        return a === "constructor" && typeof n[a] == "function" || a === "__proto__";
      }
      t.exports = function (n, a) {
        a || (a = {});
        var o = {
          bools: {},
          strings: {},
          unknownFn: null
        };
        typeof a.unknown == "function" && (o.unknownFn = a.unknown), typeof a.boolean == "boolean" && a.boolean ? o.allBools = !0 : [].concat(a.boolean).filter(Boolean).forEach(function (A) {
          o.bools[A] = !0;
        });
        var l = {};
        function c(A) {
          return l[A].some(function (U) {
            return o.bools[U];
          });
        }
        Object.keys(a.alias || {}).forEach(function (A) {
          l[A] = [].concat(a.alias[A]), l[A].forEach(function (U) {
            l[U] = [A].concat(l[A].filter(function (fe) {
              return U !== fe;
            }));
          });
        }), [].concat(a.string).filter(Boolean).forEach(function (A) {
          o.strings[A] = !0, l[A] && [].concat(l[A]).forEach(function (U) {
            o.strings[U] = !0;
          });
        });
        var h = a.default || {},
          u = {
            _: []
          };
        function f(A, U) {
          return o.allBools && /^--[^=]+$/.test(U) || o.strings[A] || o.bools[A] || l[A];
        }
        function d(A, U, fe) {
          for (var $ = A, We = 0; We < U.length - 1; We++) {
            var ne = U[We];
            if (i($, ne)) return;
            $[ne] === void 0 && ($[ne] = {}), ($[ne] === Object.prototype || $[ne] === Number.prototype || $[ne] === String.prototype) && ($[ne] = {}), $[ne] === Array.prototype && ($[ne] = []), $ = $[ne];
          }
          var g = U[U.length - 1];
          i($, g) || (($ === Object.prototype || $ === Number.prototype || $ === String.prototype) && ($ = {}), $ === Array.prototype && ($ = []), $[g] === void 0 || o.bools[g] || typeof $[g] == "boolean" ? $[g] = fe : Array.isArray($[g]) ? $[g].push(fe) : $[g] = [$[g], fe]);
        }
        function m(A, U, fe) {
          if (!(fe && o.unknownFn && !f(A, fe) && o.unknownFn(fe) === !1)) {
            var $ = !o.strings[A] && s(U) ? Number(U) : U;
            d(u, A.split("."), $), (l[A] || []).forEach(function (We) {
              d(u, We.split("."), $);
            });
          }
        }
        Object.keys(o.bools).forEach(function (A) {
          m(A, h[A] === void 0 ? !1 : h[A]);
        });
        var k = [];
        n.indexOf("--") !== -1 && (k = n.slice(n.indexOf("--") + 1), n = n.slice(0, n.indexOf("--")));
        for (var D = 0; D < n.length; D++) {
          var P = n[D],
            x,
            O;
          if (/^--.+=/.test(P)) {
            var Z = P.match(/^--([^=]+)=([\s\S]*)$/);
            x = Z[1];
            var C = Z[2];
            o.bools[x] && (C = C !== "false"), m(x, C, P);
          } else if (/^--no-.+/.test(P)) x = P.match(/^--no-(.+)/)[1], m(x, !1, P);else if (/^--.+/.test(P)) x = P.match(/^--(.+)/)[1], O = n[D + 1], O !== void 0 && !/^(-|--)[^-]/.test(O) && !o.bools[x] && !o.allBools && (!l[x] || !c(x)) ? (m(x, O, P), D += 1) : /^(true|false)$/.test(O) ? (m(x, O === "true", P), D += 1) : m(x, o.strings[x] ? "" : !0, P);else if (/^-[^-]+/.test(P)) {
            for (var _ = P.slice(1, -1).split(""), T = !1, I = 0; I < _.length; I++) {
              if (O = P.slice(I + 2), O === "-") {
                m(_[I], O, P);
                continue;
              }
              if (/[A-Za-z]/.test(_[I]) && O[0] === "=") {
                m(_[I], O.slice(1), P), T = !0;
                break;
              }
              if (/[A-Za-z]/.test(_[I]) && /-?\d+(\.\d*)?(e-?\d+)?$/.test(O)) {
                m(_[I], O, P), T = !0;
                break;
              }
              if (_[I + 1] && _[I + 1].match(/\W/)) {
                m(_[I], P.slice(I + 2), P), T = !0;
                break;
              } else m(_[I], o.strings[_[I]] ? "" : !0, P);
            }
            x = P.slice(-1)[0], !T && x !== "-" && (n[D + 1] && !/^(-|--)[^-]/.test(n[D + 1]) && !o.bools[x] && (!l[x] || !c(x)) ? (m(x, n[D + 1], P), D += 1) : n[D + 1] && /^(true|false)$/.test(n[D + 1]) ? (m(x, n[D + 1] === "true", P), D += 1) : m(x, o.strings[x] ? "" : !0, P));
          } else if ((!o.unknownFn || o.unknownFn(P) !== !1) && u._.push(o.strings._ || !s(P) ? P : Number(P)), a.stopEarly) {
            u._.push.apply(u._, n.slice(D + 1));
            break;
          }
        }
        return Object.keys(h).forEach(function (A) {
          r(u, A.split(".")) || (d(u, A.split("."), h[A]), (l[A] || []).forEach(function (U) {
            d(u, U.split("."), h[A]);
          }));
        }), a["--"] ? u["--"] = k.slice() : k.forEach(function (A) {
          u._.push(A);
        }), u;
      };
    }
  });
function rl(e) {
  if (e) return O1;
  const t = {
    ...O1
  };
  return delete t.desktop, t;
}
function Ln(e, t, r = $n) {
  const s = e.find(f => f.length > 0 && f[0] !== "-"),
    i = {},
    n = ["_"],
    a = [],
    o = {};
  let l;
  for (const f in t) {
    const d = t[f];
    d.type === "subcommand" ? f === s && (l = d) : (d.alias && (i[f] = d.alias), d.type === "string" || d.type === "string[]" ? (n.push(f), d.deprecates && n.push(...d.deprecates)) : d.type === "boolean" && (a.push(f), d.deprecates && a.push(...d.deprecates)), d.global && (o[f] = d));
  }
  if (l && s) {
    const f = o;
    for (const D in l.options) f[D] = l.options[D];
    const d = [...e];
    d.splice(d.indexOf(s), 1);
    const m = r.getSubcommandReporter ? r.getSubcommandReporter(s) : void 0,
      k = Ln(d, f, m);
    return {
      [s]: k,
      _: []
    };
  }
  const c = (0, In.default)(e, {
      string: n,
      boolean: a,
      alias: i
    }),
    h = {},
    u = c;
  h._ = c._.map(f => String(f)).filter(f => f.length > 0), delete u._;
  for (const f in t) {
    const d = t[f];
    if (d.type === "subcommand") continue;
    d.alias && delete u[d.alias];
    let m = u[f];
    if (d.deprecates) for (const k of d.deprecates) u.hasOwnProperty(k) && (m || (m = u[k], m && r.onDeprecatedOption(k, d.deprecationMessage || b(1906, null, f))), delete u[k]);
    if (typeof m < "u") {
      if (d.type === "string[]") {
        if (Array.isArray(m) || (m = [m]), !d.allowEmptyValue) {
          const k = m.filter(D => D.length > 0);
          k.length !== m.length && (r.onEmptyValue(f), m = k.length > 0 ? k : void 0);
        }
      } else d.type === "string" && (Array.isArray(m) ? (m = m.pop(), r.onMultipleValues(f, m)) : !m && !d.allowEmptyValue && (r.onEmptyValue(f), m = void 0));
      h[f] = m, d.deprecationMessage && r.onDeprecatedOption(f, d.deprecationMessage);
    }
    delete u[f];
  }
  for (const f in u) r.onUnknownOption(f);
  return h;
}
function sl(e, t) {
  let r = "";
  return t.args && (Array.isArray(t.args) ? r = ` <${t.args.join("> <")}>` : r = ` <${t.args}>`), t.alias ? `-${t.alias} --${e}${r}` : `--${e}${r}`;
}
function il(e, t) {
  const r = [];
  for (const s in e) {
    const i = e[s],
      n = sl(s, i);
    r.push([n, i.description]);
  }
  return Rn(r, t);
}
function Rn(e, t) {
  const s = e.reduce((a, o) => Math.max(a, o[0].length), 12) + 2 + 1;
  if (t - s < 25) return e.reduce((a, o) => a.concat([`  ${o[0]}`, `      ${o[1]}`]), []);
  const i = t - s - 1,
    n = [];
  for (const a of e) {
    const o = a[0],
      l = nl(a[1], i),
      c = xn(s - o.length - 2);
    n.push("  " + o + c + l[0]);
    for (let h = 1; h < l.length; h++) n.push(xn(s) + l[h]);
  }
  return n;
}
function xn(e) {
  return " ".repeat(e);
}
function nl(e, t) {
  const r = [];
  for (; e.length;) {
    let s = e.length < t ? e.length : e.lastIndexOf(" ", t);
    s === 0 && (s = t);
    const i = e.slice(0, s).trim();
    e = e.slice(s).trimStart(), r.push(i);
  }
  return r;
}
function ol(e, t, r, s, i) {
  const n = process.stdout.isTTY && process.stdout.columns || 80,
    a = i?.noInputFiles !== !0 ? `[${b(1907, null)}...]` : "",
    o = [`${e} ${r}`];
  o.push(""), o.push(`${b(1908, null)}: ${t} [${b(1909, null)}]${a}`), o.push(""), i?.noPipe !== !0 && (V ? o.push(b(1910, null, t)) : o.push(b(1911, null, t)), o.push(""));
  const l = {},
    c = [];
  for (const h in s) {
    const u = s[h];
    if (u.type === "subcommand") u.description && c.push({
      command: h,
      description: u.description
    });else if (u.description && u.cat) {
      let f = l[u.cat];
      f || (l[u.cat] = f = {}), f[h] = u;
    }
  }
  for (const h in l) {
    const u = h,
      f = l[u];
    f && (o.push(Nn[u]), o.push(...il(f, n)), o.push(""));
  }
  return c.length && (o.push(b(1912, null)), o.push(...Rn(c.map(h => [h.command, h.description]), n)), o.push("")), o.join(`
`);
}
function al(e, t) {
  return `${e || b(1913, null)}
${t || b(1914, null)}
${process.arch}`;
}