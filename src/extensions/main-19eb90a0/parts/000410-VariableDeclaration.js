var js = class {
          list;
          next;
          prev;
          value;
          constructor(e, t, r, n) {
            this.list = n, this.value = e, t ? (t.next = this, this.prev = t) : this.prev = void 0, r ? (r.prev = this, this.next = r) : this.next = void 0;
          }
        },
        Gs = class {
          path;
          absolute;
          entry;
          stat;
          readdir;
          pending = !1;
          pendingLink = !1;
          ignore = !1;
          piped = !1;
          constructor(e, t) {
            this.path = e || "./", this.absolute = t;
          }
        },
        zs = Buffer.alloc(1024),
        Hs = Symbol("onStat"),
        Ws = Symbol("ended"),
        Ks = Symbol("queue"),
        Vs = Symbol("pendingLinks"),
        Ys = Symbol("current"),
        Zs = Symbol("process"),
        Qs = Symbol("processing"),
        Xs = Symbol("processJob"),
        eo = Symbol("jobs"),
        to = Symbol("jobDone"),
        ro = Symbol("addFSEntry"),
        no = Symbol("addTarEntry"),
        so = Symbol("stat"),
        oo = Symbol("readdir"),
        io = Symbol("onreaddir"),
        ao = Symbol("pipe"),
        co = Symbol("entry"),
        lo = Symbol("entryOpt"),
        uo = Symbol("writeEntryClass"),
        po = Symbol("write"),
        mo = Symbol("ondrain"),
        ho = class extends Dt {
          sync = !1;
          opt;
          cwd;
          maxReadSize;
          preservePaths;
          strict;
          noPax;
          prefix;
          linkCache;
          statCache;
          file;
          portable;
          zip;
          readdirCache;
          noDirRecurse;
          follow;
          noMtime;
          mtime;
          filter;
          jobs;
          [uo];
          onWriteEntry;
          [Ks];
          [Vs] = new Map();
          [eo] = 0;
          [Qs] = !1;
          [Ws] = !1;
          constructor(e = {}) {
            if (super(), this.opt = e, this.file = e.file || "", this.cwd = e.cwd || process.cwd(), this.maxReadSize = e.maxReadSize, this.preservePaths = !!e.preservePaths, this.strict = !!e.strict, this.noPax = !!e.noPax, this.prefix = yn(e.prefix || ""), this.linkCache = e.linkCache || new Map(), this.statCache = e.statCache || new Map(), this.readdirCache = e.readdirCache || new Map(), this.onWriteEntry = e.onWriteEntry, this[uo] = qs, "function" == typeof e.onwarn && this.on("warn", e.onwarn), this.portable = !!e.portable, e.gzip || e.brotli || e.zstd) {
              if ((e.gzip ? 1 : 0) + (e.brotli ? 1 : 0) + (e.zstd ? 1 : 0) > 1) throw new TypeError("gzip, brotli, zstd are mutually exclusive");
              if (e.gzip && ("object" != typeof e.gzip && (e.gzip = {}), this.portable && (e.gzip.portable = !0), this.zip = new Rr(e.gzip)), e.brotli && ("object" != typeof e.brotli && (e.brotli = {}), this.zip = new qr(e.brotli)), e.zstd && ("object" != typeof e.zstd && (e.zstd = {}), this.zip = new Nr(e.zstd)), !this.zip) throw new Error("impossible");
              let t = this.zip;
              t.on("data", e => super.write(e)), t.on("end", () => super.end()), t.on("drain", () => this[mo]()), this.on("resume", () => t.resume());
            } else this.on("drain", this[mo]);
            this.noDirRecurse = !!e.noDirRecurse, this.follow = !!e.follow, this.noMtime = !!e.noMtime, e.mtime && (this.mtime = e.mtime), this.filter = "function" == typeof e.filter ? e.filter : () => !0, this[Ks] = new Us(), this[eo] = 0, this.jobs = Number(e.jobs) || 4, this[Qs] = !1, this[Ws] = !1;
          }
          [po](e) {
            return super.write(e);
          }
          add(e) {
            return this.write(e), this;
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, e = void 0), "function" == typeof t && (r = t, t = void 0), e && this.add(e), this[Ws] = !0, this[Zs](), r && r(), this;
          }
          write(e) {
            if (this[Ws]) throw new Error("write after end");
            return "string" == typeof e ? this[ro](e) : this[no](e), this.flowing;
          }
          [no](e) {
            let t = yn(ze.resolve(this.cwd, e.path));
            if (this.filter(e.path, e)) {
              let r = new Gs(e.path, t);
              r.entry = new Ds(e, this[lo](r)), r.entry.on("end", () => this[to](r)), this[eo] += 1, this[Ks].push(r);
            } else e.resume();
            this[Zs]();
          }
          [ro](e) {
            let t = yn(ze.resolve(this.cwd, e));
            this[Ks].push(new Gs(e, t)), this[Zs]();
          }
          [so](e) {
            e.pending = !0, this[eo] += 1;
            let t = this.follow ? "stat" : "lstat";
            $e[t](e.absolute, (t, r) => {
              e.pending = !1, this[eo] -= 1, t ? this.emit("error", t) : this[Hs](e, r);
            });
          }
          [Hs](e, t) {
            if (this.statCache.set(e.absolute, t), e.stat = t, this.filter(e.path, t)) {
              if (t.isFile() && t.nlink > 1 && !this.linkCache.get(`${t.dev}:${t.ino}`) && !this.sync) if (e === this[Ys]) this[Xs](e);else {
                let r = `${t.dev}:${t.ino}`,
                  n = this[Vs].get(r);
                n ? n.push(e) : this[Vs].set(r, [e]), e.pendingLink = !0, e.pending = !0;
              }
            } else e.ignore = !0;
            this[Zs]();
          }
          [oo](e) {
            e.pending = !0, this[eo] += 1, $e.readdir(e.absolute, (t, r) => {
              if (e.pending = !1, this[eo] -= 1, t) return this.emit("error", t);
              this[io](e, r);
            });
          }
          [io](e, t) {
            this.readdirCache.set(e.absolute, t), e.readdir = t, this[Zs]();
          }
          [Zs]() {
            if (!this[Qs]) {
              this[Qs] = !0;
              for (let e = this[Ks].head; e && this[eo] < this.jobs; e = e.next) if (this[Xs](e.value), e.value.ignore) {
                let t = e.next;
                this[Ks].removeNode(e), e.next = t;
              }
              this[Qs] = !1, this[Ws] && 0 === this[Ks].length && 0 === this[eo] && (this.zip ? this.zip.end(zs) : (super.write(zs), super.end()));
            }
          }
          get [Ys]() {
            return this[Ks] && this[Ks].head && this[Ks].head.value;
          }
          [to](e) {
            this[Ks].shift(), this[eo] -= 1;
            let {
              stat: t
            } = e;
            if (t && t.isFile() && t.nlink > 1) {
              let e = `${t.dev}:${t.ino}`,
                r = this[Vs].get(e);
              if (r) {
                this[Vs].delete(e);
                for (let e of r) e.pending = !1, this[Xs](e);
              }
            }
            this[Zs]();
          }
          [Xs](e) {
            if (e.pending && e.pendingLink && e === this[Ys] && (e.pending = !1, e.pendingLink = !1), !e.pending) {
              if (e.entry) return void (e === this[Ys] && !e.piped && this[ao](e));
              if (!e.stat) {
                let t = this.statCache.get(e.absolute);
                t ? this[Hs](e, t) : this[so](e);
              }
              if (e.stat && !e.ignore) {
                if (!this.noDirRecurse && e.stat.isDirectory() && !e.readdir) {
                  let t = this.readdirCache.get(e.absolute);
                  if (t ? this[io](e, t) : this[oo](e), !e.readdir) return;
                }
                if (e.entry = this[co](e), !e.entry) return void (e.ignore = !0);
                e === this[Ys] && !e.piped && this[ao](e);
              }
            }
          }
          [lo](e) {
            return {
              onwarn: (e, t, r) => this.warn(e, t, r),
              noPax: this.noPax,
              cwd: this.cwd,
              absolute: e.absolute,
              preservePaths: this.preservePaths,
              maxReadSize: this.maxReadSize,
              strict: this.strict,
              portable: this.portable,
              linkCache: this.linkCache,
              statCache: this.statCache,
              noMtime: this.noMtime,
              mtime: this.mtime,
              prefix: this.prefix,
              onWriteEntry: this.onWriteEntry
            };
          }
          [co](e) {
            this[eo] += 1;
            try {
              return new this[uo](e.path, this[lo](e)).on("end", () => this[to](e)).on("error", e => this.emit("error", e));
            } catch (e) {
              this.emit("error", e);
            }
          }
          [mo]() {
            this[Ys] && this[Ys].entry && this[Ys].entry.resume();
          }
          [ao](e) {
            e.piped = !0, e.readdir && e.readdir.forEach(t => {
              let r = e.path,
                n = "./" === r ? "" : r.replace(/\/*$/, "/");
              this[ro](n + t);
            });
            let t = e.entry,
              r = this.zip;
            if (!t) throw new Error("cannot pipe without source");
            r ? t.on("data", e => {
              r.write(e) || t.pause();
            }) : t.on("data", e => {
              super.write(e) || t.pause();
            });
          }
          pause() {
            return this.zip && this.zip.pause(), super.pause();
          }
          warn(e, t, r = {}) {
            vn(this, e, t, r);
          }
        },
        fo = class extends ho {
          sync = !0;
          constructor(e) {
            super(e), this[uo] = Os;
          }
          pause() {}
          resume() {}
          [so](e) {
            let t = this.follow ? "statSync" : "lstatSync";
            this[Hs](e, $e[t](e.absolute));
          }
          [oo](e) {
            this[io](e, $e.readdirSync(e.absolute));
          }
          [ao](e) {
            let t = e.entry,
              r = this.zip;
            if (e.readdir && e.readdir.forEach(t => {
              let r = e.path,
                n = "./" === r ? "" : r.replace(/\/*$/, "/");
              this[ro](n + t);
            }), !t) throw new Error("Cannot pipe without source");
            r ? t.on("data", e => {
              r.write(e);
            }) : t.on("data", e => {
              super[po](e);
            });
          }
        },
        go = (e, t) => {
          t.forEach(t => {
            "@" === t.charAt(0) ? is({
              file: E.resolve(e.cwd, t.slice(1)),
              sync: !0,
              noResume: !0,
              onReadEntry: t => e.add(t)
            }) : e.add(t);
          }), e.end();
        },
        yo = async (e, t) => {
          for (let r of t) "@" === r.charAt(0) ? await is({
            file: E.resolve(String(e.cwd), r.slice(1)),
            noResume: !0,
            onReadEntry: t => {
              e.add(t);
            }
          }) : e.add(r);
          e.end();
        },
        wo = _r((e, t) => {
          let r = new fo(e),
            n = new gr(e.file, {
              mode: e.mode || 438
            });
          r.pipe(n), go(r, t);
        }, (e, t) => {
          let r = new ho(e),
            n = new fr(e.file, {
              mode: e.mode || 438
            });
          r.pipe(n);
          let s = new Promise((e, t) => {
            n.on("error", t), n.on("close", e), r.on("error", t);
          });
          return yo(r, t).catch(e => r.emit("error", e)), s;
        }, (e, t) => {
          let r = new fo(e);
          return go(r, t), r;
        }, (e, t) => {
          let r = new ho(e);
          return yo(r, t).catch(e => r.emit("error", e)), r;
        }, (e, t) => {
          if (!t?.length) throw new TypeError("no paths specified to add to archive");
        }),
        vo = "win32" === (process.env.__FAKE_PLATFORM__ || process.platform),
        {
          O_CREAT: _o,
          O_NOFOLLOW: bo,
          O_TRUNC: So,
          O_WRONLY: ko
        } = $e.constants,
        Io = Number(process.env.__FAKE_FS_O_FILENAME__) || $e.constants.UV_FS_O_FILEMAP || 0,
        xo = Io | So | _o | ko,
        Eo = vo || "number" != typeof bo ? null : bo | So | _o | ko,
        Co = null !== Eo ? () => Eo : vo && !!Io ? e => e < 524288 ? xo : "w" : () => "w",
        To = (e, t, r) => {
          try {
            return Ge.lchownSync(e, t, r);
          } catch (e) {
            if ("ENOENT" !== e?.code) throw e;
          }
        },
        Po = (e, t, r, n) => {
          Ge.lchown(e, t, r, e => {
            n(e && "ENOENT" !== e?.code ? e : null);
          });
        },
        Ao = (e, t, r, n, s) => {
          if (t.isDirectory()) Jo(E.resolve(e, t.name), r, n, o => {
            if (o) return s(o);
            let i = E.resolve(e, t.name);
            Po(i, r, n, s);
          });else {
            let o = E.resolve(e, t.name);
            Po(o, r, n, s);
          }
        },
        Jo = (e, t, r, n) => {
          Ge.readdir(e, {
            withFileTypes: !0
          }, (s, o) => {
            if (s) {
              if ("ENOENT" === s.code) return n();
              if ("ENOTDIR" !== s.code && "ENOTSUP" !== s.code) return n(s);
            }
            if (s || !o.length) return Po(e, t, r, n);
            let i = o.length,
              a = null,
              c = s => {
                if (!a) {
                  if (s) return n(a = s);
                  if (0 == --i) return Po(e, t, r, n);
                }
              };
            for (let n of o) Ao(e, n, t, r, c);
          });
        },
        Ro = (e, t, r, n) => {
          t.isDirectory() && Bo(E.resolve(e, t.name), r, n), To(E.resolve(e, t.name), r, n);
        },
        Bo = (e, t, r) => {
          let n;
          try {
            n = Ge.readdirSync(e, {
              withFileTypes: !0
            });
          } catch (n) {
            let s = n;
            if ("ENOENT" === s?.code) return;
            if ("ENOTDIR" === s?.code || "ENOTSUP" === s?.code) return To(e, t, r);
            throw s;
          }
          for (let s of n) Ro(e, s, t, r);
          return To(e, t, r);
        },
        Mo = class extends Error {
          path;
          code;
          syscall = "chdir";
          constructor(e, t) {
            super(`${t}: Cannot cd into '${e}'`), this.path = e, this.code = t;
          }
          get name() {
            return "CwdError";
          }
        },
        qo = class extends Error {
          path;
          symlink;
          syscall = "symlink";
          code = "TAR_SYMLINK_ERROR";
          constructor(e, t) {
            super("TAR_SYMLINK_ERROR: Cannot extract through symbolic link"), this.symlink = e, this.path = t;
          }
          get name() {
            return "SymlinkError";
          }
        },
        Oo = (e, t, r) => {
          e = yn(e);
          let n = t.umask ?? 18,
            s = 448 | t.mode,
            o = !!(s & n),
            i = t.uid,
            a = t.gid,
            c = "number" == typeof i && "number" == typeof a && (i !== t.processUid || a !== t.processGid),
            l = t.preserve,
            u = t.unlink,
            d = yn(t.cwd),
            p = (t, n) => {
              t ? r(t) : n && c ? Jo(n, i, a, e => p(e)) : o ? Ge.chmod(e, s, r) : r();
            };
          if (e === d) return ((e, t) => {
            Ge.stat(e, (r, n) => {
              (r || !n.isDirectory()) && (r = new Mo(e, r?.code || "ENOTDIR")), t(r);
            });
          })(e, p);
          if (l) return ve.mkdir(e, {
            mode: s,
            recursive: !0
          }).then(e => p(null, e ?? void 0), p);
          let m = yn(E.relative(d, e)).split("/");
          Do(d, m, s, u, d, void 0, p);
        },
        Do = (e, t, r, n, s, o, i) => {
          if (0 === t.length) return i(null, o);
          let a = t.shift(),
            c = yn(E.resolve(e + "/" + a));
          Ge.mkdir(c, r, No(c, t, r, n, s, o, i));
        },
        No = (e, t, r, n, s, o, i) => a => {
          a ? Ge.lstat(e, (c, l) => {
            if (c) c.path = c.path && yn(c.path), i(c);else if (l.isDirectory()) Do(e, t, r, n, s, o, i);else if (n) Ge.unlink(e, a => {
              if (a) return i(a);
              Ge.mkdir(e, r, No(e, t, r, n, s, o, i));
            });else {
              if (l.isSymbolicLink()) return i(new qo(e, e + "/" + t.join("/")));
              i(a);
            }
          }) : Do(e, t, r, n, s, o = o || e, i);
        },
        Uo = (e, t) => {
          e = yn(e);
          let r = t.umask ?? 18,
            n = 448 | t.mode,
            s = !!(n & r),
            o = t.uid,
            i = t.gid,
            a = "number" == typeof o && "number" == typeof i && (o !== t.processUid || i !== t.processGid),
            c = t.preserve,
            l = t.unlink,
            u = yn(t.cwd),
            d = t => {
              t && a && Bo(t, o, i), s && Ge.chmodSync(e, n);
            };
          if (e === u) return (e => {
            let t,
              r = !1;
            try {
              r = Ge.statSync(e).isDirectory();
            } catch (e) {
              t = e?.code;
            } finally {
              if (!r) throw new Mo(e, t ?? "ENOTDIR");
            }
          })(u), d();
          if (c) return d(Ge.mkdirSync(e, {
            mode: n,
            recursive: !0
          }) ?? void 0);
          let p,
            m = yn(E.relative(u, e)).split("/");
          for (let e = m.shift(), t = u; e && (t += "/" + e); e = m.shift()) {
            t = yn(E.resolve(t));
            try {
              Ge.mkdirSync(t, n), p = p || t;
            } catch {
              let e = Ge.lstatSync(t);
              if (e.isDirectory()) continue;
              if (l) {
                Ge.unlinkSync(t), Ge.mkdirSync(t, n), p = p || t;
                continue;
              }
              if (e.isSymbolicLink()) return new qo(t, t + "/" + m.join("/"));
            }
          }
          return d(p);
        },
        Fo = Object.create(null),
        $o = new Set(),
        Lo = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
        jo = class {
          #A = new Map();
          #J = new Map();
          #R = new Set();
          reserve(e, t) {
            e = Lo ? ["win32 parallelization disabled"] : e.map(e => ss((0, E.join)((e => {
              $o.has(e) ? $o.delete(e) : Fo[e] = e.normalize("NFD").toLocaleLowerCase("en").toLocaleUpperCase("en"), $o.add(e);
              let t = Fo[e],
                r = $o.size - 1e4;
              if (r > 1e3) for (let e of $o) if ($o.delete(e), delete Fo[e], --r <= 0) break;
              return t;
            })(e))));
            let r = new Set(e.map(e => e.split("/").slice(0, -1).reduce((e, t) => {
              let r = e.at(-1);
              return void 0 !== r && (t = (0, E.join)(r, t)), e.push(t || "/"), e;
            }, [])).reduce((e, t) => e.concat(t)));
            this.#J.set(t, {
              dirs: r,
              paths: e
            });
            for (let r of e) {
              let e = this.#A.get(r);
              e ? e.push(t) : this.#A.set(r, [t]);
            }
            for (let e of r) {
              let r = this.#A.get(e);
              if (r) {
                let e = r.at(-1);
                e instanceof Set ? e.add(t) : r.push(new Set([t]));
              } else this.#A.set(e, [new Set([t])]);
            }
            return this.#M(t);
          }
          #B(e) {
            let t = this.#J.get(e);
            if (!t) throw new Error("function does not have any path reservations");
            return {
              paths: t.paths.map(e => this.#A.get(e)),
              dirs: [...t.dirs].map(e => this.#A.get(e))
            };
          }
          check(e) {
            let {
              paths: t,
              dirs: r
            } = this.#B(e);
            return t.every(t => t && t[0] === e) && r.every(t => t && t[0] instanceof Set && t[0].has(e));
          }
          #M(e) {
            return !(this.#R.has(e) || !this.check(e)) && (this.#R.add(e), e(() => this.#q(e)), !0);
          }
          #q(e) {
            if (!this.#R.has(e)) return !1;
            let t = this.#J.get(e);
            if (!t) throw new Error("invalid reservation");
            let {
                paths: r,
                dirs: n
              } = t,
              s = new Set();
            for (let t of r) {
              let r = this.#A.get(t);
              if (!r || r?.[0] !== e) continue;
              let n = r[1];
              if (n) {
                if (r.shift(), "function" == typeof n) s.add(n);else for (let e of n) s.add(e);
              } else this.#A.delete(t);
            }
            for (let t of n) {
              let r = this.#A.get(t),
                n = r?.[0];
              if (r && n instanceof Set) {
                if (1 === n.size && 1 === r.length) {
                  this.#A.delete(t);
                  continue;
                }
                if (1 === n.size) {
                  r.shift();
                  let e = r[0];
                  "function" == typeof e && s.add(e);
                } else n.delete(e);
              }
            }
            return this.#R.delete(e), s.forEach(e => this.#M(e)), !0;
          }
        },
        Go = Symbol("onEntry"),
        zo = Symbol("checkFs"),
        Ho = Symbol("checkFs2"),
        Wo = Symbol("isReusable"),
        Ko = Symbol("makeFs"),
        Vo = Symbol("file"),
        Yo = Symbol("directory"),
        Zo = Symbol("link"),
        Qo = Symbol("symlink"),
        Xo = Symbol("hardlink"),
        ei = Symbol("ensureNoSymlink"),
        ti = Symbol("unsupported"),
        ri = Symbol("checkPath"),
        ni = Symbol("stripAbsolutePath"),
        si = Symbol("mkdir"),
        oi = Symbol("onError"),
        ii = Symbol("pending"),
        ai = Symbol("pend"),
        ci = Symbol("unpend"),
        li = Symbol("ended"),
        ui = Symbol("maybeClose"),
        di = Symbol("skip"),
        pi = Symbol("doChown"),
        mi = Symbol("uid"),
        hi = Symbol("gid"),
        fi = Symbol("checkedCwd"),
        gi = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
        yi = (e, t, r) => void 0 !== e && e === e >>> 0 ? e : void 0 !== t && t === t >>> 0 ? t : r,
        wi = class extends ns {
          [li] = !1;
          [fi] = !1;
          [ii] = 0;
          reservations = new jo();
          transform;
          writable = !0;
          readable = !1;
          uid;
          gid;
          setOwner;
          preserveOwner;
          processGid;
          processUid;
          maxDepth;
          forceChown;
          win32;
          newer;
          keep;
          noMtime;
          preservePaths;
          unlink;
          cwd;
          strip;
          processUmask;
          umask;
          dmode;
          fmode;
          chmod;
          constructor(e = {}) {
            if (e.ondone = () => {
              this[li] = !0, this[ui]();
            }, super(e), this.transform = e.transform, this.chmod = !!e.chmod, "number" == typeof e.uid || "number" == typeof e.gid) {
              if ("number" != typeof e.uid || "number" != typeof e.gid) throw new TypeError("cannot set owner without number uid and gid");
              if (e.preserveOwner) throw new TypeError("cannot preserve owner in archive and also set owner explicitly");
              this.uid = e.uid, this.gid = e.gid, this.setOwner = !0;
            } else this.uid = void 0, this.gid = void 0, this.setOwner = !1;
            this.preserveOwner = void 0 === e.preserveOwner && "number" != typeof e.uid ? 0 === process.getuid?.() : !!e.preserveOwner, this.processUid = (this.preserveOwner || this.setOwner) && process.getuid ? process.getuid() : void 0, this.processGid = (this.preserveOwner || this.setOwner) && process.getgid ? process.getgid() : void 0, this.maxDepth = "number" == typeof e.maxDepth ? e.maxDepth : 1024, this.forceChown = !0 === e.forceChown, this.win32 = !!e.win32 || gi, this.newer = !!e.newer, this.keep = !!e.keep, this.noMtime = !!e.noMtime, this.preservePaths = !!e.preservePaths, this.unlink = !!e.unlink, this.cwd = yn(E.resolve(e.cwd || process.cwd())), this.strip = Number(e.strip) || 0, this.processUmask = this.chmod ? "number" == typeof e.processUmask ? e.processUmask : process.umask() : 0, this.umask = "number" == typeof e.umask ? e.umask : this.processUmask, this.dmode = e.dmode || 511 & ~this.umask, this.fmode = e.fmode || 438 & ~this.umask, this.on("entry", e => this[Go](e));
          }
          warn(e, t, r = {}) {
            return ("TAR_BAD_ARCHIVE" === e || "TAR_ABORT" === e) && (r.recoverable = !1), super.warn(e, t, r);
          }
          [ui]() {
            this[li] && 0 === this[ii] && (this.emit("prefinish"), this.emit("finish"), this.emit("end"));
          }
          [ni](e, t) {
            let r = e[t],
              {
                type: n
              } = e;
            if (!r || this.preservePaths) return !0;
            let [s, o] = us(r),
              i = o.replaceAll(/\\/g, "/").split("/");
            if (i.includes("..") || gi && /^[a-z]:\.\.$/i.test(i[0] ?? "")) {
              if ("path" === t || "Link" === n) return this.warn("TAR_ENTRY_ERROR", `${t} contains '..'`, {
                entry: e,
                [t]: r
              }), !1;
              let s = E.posix.dirname(e.path),
                o = E.posix.normalize(E.posix.join(s, i.join("/")));
              if (o.startsWith("../") || ".." === o) return this.warn("TAR_ENTRY_ERROR", `${t} escapes extraction directory`, {
                entry: e,
                [t]: r
              }), !1;
            }
            return s && (e[t] = String(o), this.warn("TAR_ENTRY_INFO", `stripping ${s} from absolute ${t}`, {
              entry: e,
              [t]: r
            })), !0;
          }
          [ri](e) {
            let t = yn(e.path),
              r = t.split("/");
            if (this.strip) {
              if (r.length < this.strip) return !1;
              if ("Link" === e.type) {
                let t = yn(String(e.linkpath)).split("/");
                if (!(t.length >= this.strip)) return !1;
                e.linkpath = t.slice(this.strip).join("/");
              }
              r.splice(0, this.strip), e.path = r.join("/");
            }
            if (isFinite(this.maxDepth) && r.length > this.maxDepth) return this.warn("TAR_ENTRY_ERROR", "path excessively deep", {
              entry: e,
              path: t,
              depth: r.length,
              maxDepth: this.maxDepth
            }), !1;
            if (!this[ni](e, "path") || !this[ni](e, "linkpath")) return !1;
            if (e.absolute = E.isAbsolute(e.path) ? yn(E.resolve(e.path)) : yn(E.resolve(this.cwd, e.path)), !this.preservePaths && "string" == typeof e.absolute && 0 !== e.absolute.indexOf(this.cwd + "/") && e.absolute !== this.cwd) return this.warn("TAR_ENTRY_ERROR", "path escaped extraction target", {
              entry: e,
              path: yn(e.path),
              resolvedPath: e.absolute,
              cwd: this.cwd
            }), !1;
            if (e.absolute === this.cwd && "Directory" !== e.type && "GNUDumpDir" !== e.type) return !1;
            if (this.win32) {
              let {
                root: t
              } = E.win32.parse(String(e.absolute));
              e.absolute = t + fs(String(e.absolute).slice(t.length));
              let {
                root: r
              } = E.win32.parse(e.path);
              e.path = r + fs(e.path.slice(r.length));
            }
            return !0;
          }
          [Go](e) {
            if (!this[ri](e)) return e.resume();
            switch (Ye.equal(typeof e.absolute, "string"), e.type) {
              case "Directory":
              case "GNUDumpDir":
                e.mode && (e.mode = 448 | e.mode);
              case "File":
              case "OldFile":
              case "ContiguousFile":
              case "Link":
              case "SymbolicLink":
                return this[zo](e);
              default:
                return this[ti](e);
            }
          }
          [oi](e, t) {
            "CwdError" === e.name ? this.emit("error", e) : (this.warn("TAR_ENTRY_ERROR", e, {
              entry: t
            }), this[ci](), t.resume());
          }
          [si](e, t, r) {
            Oo(yn(e), {
              uid: this.uid,
              gid: this.gid,
              processUid: this.processUid,
              processGid: this.processGid,
              umask: this.processUmask,
              preserve: this.preservePaths,
              unlink: this.unlink,
              cwd: this.cwd,
              mode: t
            }, r);
          }
          [pi](e) {
            return this.forceChown || this.preserveOwner && ("number" == typeof e.uid && e.uid !== this.processUid || "number" == typeof e.gid && e.gid !== this.processGid) || "number" == typeof this.uid && this.uid !== this.processUid || "number" == typeof this.gid && this.gid !== this.processGid;
          }
          [mi](e) {
            return yi(this.uid, e.uid, this.processUid);
          }
          [hi](e) {
            return yi(this.gid, e.gid, this.processGid);
          }
          [Vo](e, t) {
            let r = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
              n = new fr(String(e.absolute), {
                flags: Co(e.size),
                mode: r,
                autoClose: !1
              });
            n.on("error", r => {
              n.fd && Ge.close(n.fd, () => {}), n.write = () => !0, this[oi](r, e), t();
            });
            let s = 1,
              o = r => {
                if (r) return n.fd && Ge.close(n.fd, () => {}), this[oi](r, e), void t();
                0 == --s && void 0 !== n.fd && Ge.close(n.fd, r => {
                  r ? this[oi](r, e) : this[ci](), t();
                });
              };
            n.on("finish", () => {
              let t = String(e.absolute),
                r = n.fd;
              if ("number" == typeof r && e.mtime && !this.noMtime) {
                s++;
                let n = e.atime || new Date(),
                  i = e.mtime;
                Ge.futimes(r, n, i, e => e ? Ge.utimes(t, n, i, t => o(t && e)) : o());
              }
              if ("number" == typeof r && this[pi](e)) {
                s++;
                let n = this[mi](e),
                  i = this[hi](e);
                "number" == typeof n && "number" == typeof i && Ge.fchown(r, n, i, e => e ? Ge.chown(t, n, i, t => o(t && e)) : o());
              }
              o();
            });
            let i = this.transform && this.transform(e) || e;
            i !== e && (i.on("error", r => {
              this[oi](r, e), t();
            }), e.pipe(i)), i.pipe(n);
          }
          [Yo](e, t) {
            let r = "number" == typeof e.mode ? 4095 & e.mode : this.dmode;
            this[si](String(e.absolute), r, r => {
              if (r) return this[oi](r, e), void t();
              let n = 1,
                s = () => {
                  0 == --n && (t(), this[ci](), e.resume());
                };
              e.mtime && !this.noMtime && (n++, Ge.utimes(String(e.absolute), e.atime || new Date(), e.mtime, s)), this[pi](e) && (n++, Ge.chown(String(e.absolute), Number(this[mi](e)), Number(this[hi](e)), s)), s();
            });
          }
          [ti](e) {
            e.unsupported = !0, this.warn("TAR_ENTRY_UNSUPPORTED", `unsupported entry type: ${e.type}`, {
              entry: e
            }), e.resume();
          }
          [Qo](e, t) {
            let r = yn(E.relative(this.cwd, E.resolve(E.dirname(String(e.absolute)), String(e.linkpath)))).split("/");
            this[ei](e, this.cwd, r, () => this[Zo](e, String(e.linkpath), "symlink", t), r => {
              this[oi](r, e), t();
            });
          }
          [Xo](e, t) {
            let r = yn(E.resolve(this.cwd, String(e.linkpath))),
              n = yn(String(e.linkpath)).split("/");
            this[ei](e, this.cwd, n, () => this[Zo](e, r, "link", t), r => {
              this[oi](r, e), t();
            });
          }
          [ei](e, t, r, n, s) {
            let o = r.shift();
            if (this.preservePaths || void 0 === o) return n();
            let i = E.resolve(t, o);
            Ge.lstat(i, (t, o) => t ? n() : o?.isSymbolicLink() ? s(new qo(i, E.resolve(i, r.join("/")))) : void this[ei](e, i, r, n, s));
          }
          [ai]() {
            this[ii]++;
          }
          [ci]() {
            this[ii]--, this[ui]();
          }
          [di](e) {
            this[ci](), e.resume();
          }
          [Wo](e, t) {
            return "File" === e.type && !this.unlink && t.isFile() && t.nlink <= 1 && !gi;
          }
          [zo](e) {
            this[ai]();
            let t = [e.path];
            e.linkpath && t.push(e.linkpath), this.reservations.reserve(t, t => this[Ho](e, t));
          }
          [Ho](e, t) {
            let r = e => {
                t(e);
              },
              n = () => {
                if (e.absolute !== this.cwd) {
                  let t = yn(E.dirname(String(e.absolute)));
                  if (t !== this.cwd) return this[si](t, this.dmode, t => {
                    if (t) return this[oi](t, e), void r();
                    s();
                  });
                }
                s();
              },
              s = () => {
                Ge.lstat(String(e.absolute), (t, n) => {
                  if (n && (this.keep || this.newer && n.mtime > (e.mtime ?? n.mtime))) return this[di](e), void r();
                  if (t || this[Wo](e, n)) return this[Ko](null, e, r);
                  if (n.isDirectory()) {
                    if ("Directory" === e.type) {
                      let t = t => this[Ko](t ?? null, e, r);
                      return this.chmod && e.mode && (4095 & n.mode) !== e.mode ? Ge.chmod(String(e.absolute), Number(e.mode), t) : t();
                    }
                    if (e.absolute !== this.cwd) return Ge.rmdir(String(e.absolute), t => this[Ko](t ?? null, e, r));
                  }
                  if (e.absolute === this.cwd) return this[Ko](null, e, r);
                  ((e, t) => {
                    if (!gi) return Ge.unlink(e, t);
                    let r = e + ".DELETE." + (0, x.randomBytes)(16).toString("hex");
                    Ge.rename(e, r, e => {
                      if (e) return t(e);
                      Ge.unlink(r, t);
                    });
                  })(String(e.absolute), t => this[Ko](t ?? null, e, r));
                });
              };
            this[fi] ? n() : (() => {
              this[si](this.cwd, this.dmode, t => {
                if (t) return this[oi](t, e), void r();
                this[fi] = !0, n();
              });
            })();
          }
          [Ko](e, t, r) {
            if (e) return this[oi](e, t), void r();
            switch (t.type) {
              case "File":
              case "OldFile":
              case "ContiguousFile":
                return this[Vo](t, r);
              case "Link":
                return this[Xo](t, r);
              case "SymbolicLink":
                return this[Qo](t, r);
              case "Directory":
              case "GNUDumpDir":
                return this[Yo](t, r);
            }
          }
          [Zo](e, t, r, n) {
            Ge[r](t, String(e.absolute), t => {
              t ? this[oi](t, e) : (this[ci](), e.resume()), n();
            });
          }
        },
        vi = e => {
          try {
            return [null, e()];
          } catch (e) {
            return [e, null];
          }
        },
        _i = class extends wi {
          sync = !0;
          [Ko](e, t) {
            return super[Ko](e, t, () => {});
          }
          [zo](e) {
            if (!this[fi]) {
              let t = this[si](this.cwd, this.dmode);
              if (t) return this[oi](t, e);
              this[fi] = !0;
            }
            if (e.absolute !== this.cwd) {
              let t = yn(E.dirname(String(e.absolute)));
              if (t !== this.cwd) {
                let r = this[si](t, this.dmode);
                if (r) return this[oi](r, e);
              }
            }
            let [t, r] = vi(() => Ge.lstatSync(String(e.absolute)));
            if (r && (this.keep || this.newer && r.mtime > (e.mtime ?? r.mtime))) return this[di](e);
            if (t || this[Wo](e, r)) return this[Ko](null, e);
            if (r.isDirectory()) {
              if ("Directory" === e.type) {
                let t = this.chmod && e.mode && (4095 & r.mode) !== e.mode,
                  [n] = t ? vi(() => {
                    Ge.chmodSync(String(e.absolute), Number(e.mode));
                  }) : [];
                return this[Ko](n, e);
              }
              let [t] = vi(() => Ge.rmdirSync(String(e.absolute)));
              this[Ko](t, e);
            }
            let [n] = e.absolute === this.cwd ? [] : vi(() => (e => {
              if (!gi) return Ge.unlinkSync(e);
              let t = e + ".DELETE." + (0, x.randomBytes)(16).toString("hex");
              Ge.renameSync(e, t), Ge.unlinkSync(t);
            })(String(e.absolute)));
            this[Ko](n, e);
          }
          [Vo](e, t) {
            let r,
              n = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
              s = n => {
                let s;
                try {
                  Ge.closeSync(r);
                } catch (e) {
                  s = e;
                }
                (n || s) && this[oi](n || s, e), t();
              };
            try {
              r = Ge.openSync(String(e.absolute), Co(e.size), n);
            } catch (e) {
              return s(e);
            }
            let o = this.transform && this.transform(e) || e;
            o !== e && (o.on("error", t => this[oi](t, e)), e.pipe(o)), o.on("data", e => {
              try {
                Ge.writeSync(r, e, 0, e.length);
              } catch (e) {
                s(e);
              }
            }), o.on("end", () => {
              let t = null;
              if (e.mtime && !this.noMtime) {
                let n = e.atime || new Date(),
                  s = e.mtime;
                try {
                  Ge.futimesSync(r, n, s);
                } catch (r) {
                  try {
                    Ge.utimesSync(String(e.absolute), n, s);
                  } catch {
                    t = r;
                  }
                }
              }
              if (this[pi](e)) {
                let n = this[mi](e),
                  s = this[hi](e);
                try {
                  Ge.fchownSync(r, Number(n), Number(s));
                } catch (r) {
                  try {
                    Ge.chownSync(String(e.absolute), Number(n), Number(s));
                  } catch {
                    t = t || r;
                  }
                }
              }
              s(t);
            });
          }
          [Yo](e, t) {
            let r = "number" == typeof e.mode ? 4095 & e.mode : this.dmode,
              n = this[si](String(e.absolute), r);
            if (n) return this[oi](n, e), void t();
            if (e.mtime && !this.noMtime) try {
              Ge.utimesSync(String(e.absolute), e.atime || new Date(), e.mtime);
            } catch {}
            if (this[pi](e)) try {
              Ge.chownSync(String(e.absolute), Number(this[mi](e)), Number(this[hi](e)));
            } catch {}
            t(), e.resume();
          }
          [si](e, t) {
            try {
              return Uo(yn(e), {
                uid: this.uid,
                gid: this.gid,
                processUid: this.processUid,
                processGid: this.processGid,
                umask: this.processUmask,
                preserve: this.preservePaths,
                unlink: this.unlink,
                cwd: this.cwd,
                mode: t
              });
            } catch (e) {
              return e;
            }
          }
          [ei](e, t, r, n, s) {
            if (this.preservePaths || 0 === r.length) return n();
            let o = t;
            for (let e of r) {
              o = E.resolve(o, e);
              let [i, a] = vi(() => Ge.lstatSync(o));
              if (i) return n();
              if (a.isSymbolicLink()) return s(new qo(o, E.resolve(t, r.join("/"))));
            }
            n();
          }
          [Zo](e, t, r, n) {
            let s = `${r}Sync`;
            try {
              Ge[s](t, String(e.absolute)), n(), e.resume();
            } catch (t) {
              return this[oi](t, e);
            }
          }
        },
        bi = _r(e => {
          let t = new _i(e),
            r = e.file,
            n = Ge.statSync(r),
            s = e.maxReadSize || 16777216;
          new hr(r, {
            readSize: s,
            size: n.size
          }).pipe(t);
        }, (e, t) => {
          let r = new wi(e),
            n = e.maxReadSize || 16777216,
            s = e.file;
          return new Promise((e, t) => {
            r.on("error", t), r.on("close", e), Ge.stat(s, (e, o) => {
              if (e) t(e);else {
                let e = new mr(s, {
                  readSize: n,
                  size: o.size
                });
                e.on("error", t), e.pipe(r);
              }
            });
          });
        }, e => new _i(e), e => new wi(e), (e, t) => {
          t?.length && os(e, t);
        }),
        Si = (e, t, r, n, s) => {
          let o = new gr(e.file, {
            fd: n,
            start: r
          });
          t.pipe(o), ki(t, s);
        },
        ki = (e, t) => {
          t.forEach(t => {
            "@" === t.charAt(0) ? is({
              file: E.resolve(e.cwd, t.slice(1)),
              sync: !0,
              noResume: !0,
              onReadEntry: t => e.add(t)
            }) : e.add(t);
          }), e.end();
        },
        Ii = async (e, t) => {
          for (let r of t) "@" === r.charAt(0) ? await is({
            file: E.resolve(String(e.cwd), r.slice(1)),
            noResume: !0,
            onReadEntry: t => e.add(t)
          }) : e.add(r);
          e.end();
        },
        xi = _r((e, t) => {
          let r,
            n,
            s = new fo(e),
            o = !0;
          try {
            try {
              r = Ge.openSync(e.file, "r+");
            } catch (t) {
              if ("ENOENT" !== t?.code) throw t;
              r = Ge.openSync(e.file, "w+");
            }
            let i = Ge.fstatSync(r),
              a = Buffer.alloc(512);
            e: for (n = 0; n < i.size; n += 512) {
              for (let e = 0, t = 0; e < 512; e += t) {
                if (t = Ge.readSync(r, a, e, a.length - e, n + e), 0 === n && 31 === a[0] && 139 === a[1]) throw new Error("cannot append to compressed archives");
                if (!t) break e;
              }
              let t = new Zr(a);
              if (!t.cksumValid) break;
              let s = 512 * Math.ceil((t.size || 0) / 512);
              if (n + s + 512 > i.size) break;
              n += s, e.mtimeCache && t.mtime && e.mtimeCache.set(String(t.path), t.mtime);
            }
            o = !1, Si(e, s, n, r, t);
          } finally {
            if (o) try {
              Ge.closeSync(r);
            } catch {}
          }
        }, (e, t) => {
          t = Array.from(t);
          let r = new ho(e);
          return new Promise((n, s) => {
            r.on("error", s);
            let o = "r+",
              i = (a, c) => a && "ENOENT" === a.code && "r+" === o ? (o = "w+", Ge.open(e.file, o, i)) : a || !c ? s(a) : void Ge.fstat(c, (o, i) => {
                if (o) return Ge.close(c, () => s(o));
                ((t, r, n) => {
                  let s = (e, r) => {
                      e ? Ge.close(t, t => n(e)) : n(null, r);
                    },
                    o = 0;
                  if (0 === r) return s(null, 0);
                  let i = 0,
                    a = Buffer.alloc(512),
                    c = (n, l) => {
                      if (n || void 0 === l) return s(n);
                      if (i += l, i < 512 && l) return Ge.read(t, a, i, a.length - i, o + i, c);
                      if (0 === o && 31 === a[0] && 139 === a[1]) return s(new Error("cannot append to compressed archives"));
                      if (i < 512) return s(null, o);
                      let u = new Zr(a);
                      if (!u.cksumValid) return s(null, o);
                      let d = 512 * Math.ceil((u.size ?? 0) / 512);
                      if (o + d + 512 > r || (o += d + 512, o >= r)) return s(null, o);
                      e.mtimeCache && u.mtime && e.mtimeCache.set(String(u.path), u.mtime), i = 0, Ge.read(t, a, 0, 512, o, c);
                    };
                  Ge.read(t, a, 0, 512, o, c);
                })(c, i.size, (o, i) => {
                  if (o) return s(o);
                  let a = new fr(e.file, {
                    fd: c,
                    start: i
                  });
                  r.pipe(a), a.on("error", s), a.on("close", n), Ii(r, t);
                });
              });
            Ge.open(e.file, o, i);
          });
        }, () => {
          throw new TypeError("file is required");
        }, () => {
          throw new TypeError("file is required");
        }, (e, t) => {
          if (!(e => !!e.file)(e)) throw new TypeError("file is required");
          if (e.gzip || e.brotli || e.zstd || e.file.endsWith(".br") || e.file.endsWith(".tbr")) throw new TypeError("cannot append to compressed archives");
          if (!t?.length) throw new TypeError("no paths specified to add/replace");
        }),
        Ei = (_r(xi.syncFile, xi.asyncFile, xi.syncNoFile, xi.asyncNoFile, (e, t = []) => {
          xi.validate?.(e, t), Ei(e);
        }), e => {
          let t = e.filter;
          e.mtimeCache || (e.mtimeCache = new Map()), e.filter = t ? (r, n) => t(r, n) && !((e.mtimeCache?.get(r) ?? n.mtime ?? 0) > (n.mtime ?? 0)) : (t, r) => !((e.mtimeCache?.get(t) ?? r.mtime ?? 0) > (r.mtime ?? 0));
        });