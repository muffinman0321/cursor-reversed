var vse = class {
          list;
          next;
          prev;
          value;
          constructor(e, t, r, n) {
            this.list = n, this.value = e, t ? (t.next = this, this.prev = t) : this.prev = void 0, r ? (r.prev = this, this.next = r) : this.next = void 0;
          }
        },
        wse = class {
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
        bse = Buffer.alloc(1024),
        _se = Symbol("onStat"),
        Sse = Symbol("ended"),
        xse = Symbol("queue"),
        kse = Symbol("pendingLinks"),
        Tse = Symbol("current"),
        Ese = Symbol("process"),
        Cse = Symbol("processing"),
        Ise = Symbol("processJob"),
        Ase = Symbol("jobs"),
        Pse = Symbol("jobDone"),
        Mse = Symbol("addFSEntry"),
        Rse = Symbol("addTarEntry"),
        Ose = Symbol("stat"),
        Dse = Symbol("readdir"),
        Nse = Symbol("onreaddir"),
        Fse = Symbol("pipe"),
        Lse = Symbol("entry"),
        Use = Symbol("entryOpt"),
        Bse = Symbol("writeEntryClass"),
        $se = Symbol("write"),
        qse = Symbol("ondrain"),
        jse = class extends hre {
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
          [Bse];
          onWriteEntry;
          [xse];
          [kse] = new Map();
          [Ase] = 0;
          [Cse] = !1;
          [Sse] = !1;
          constructor(e = {}) {
            if (super(), this.opt = e, this.file = e.file || "", this.cwd = e.cwd || process.cwd(), this.maxReadSize = e.maxReadSize, this.preservePaths = !!e.preservePaths, this.strict = !!e.strict, this.noPax = !!e.noPax, this.prefix = Wne(e.prefix || ""), this.linkCache = e.linkCache || new Map(), this.statCache = e.statCache || new Map(), this.readdirCache = e.readdirCache || new Map(), this.onWriteEntry = e.onWriteEntry, this[Bse] = use, "function" == typeof e.onwarn && this.on("warn", e.onwarn), this.portable = !!e.portable, e.gzip || e.brotli || e.zstd) {
              if ((e.gzip ? 1 : 0) + (e.brotli ? 1 : 0) + (e.zstd ? 1 : 0) > 1) throw new TypeError("gzip, brotli, zstd are mutually exclusive");
              if (e.gzip && ("object" != typeof e.gzip && (e.gzip = {}), this.portable && (e.gzip.portable = !0), this.zip = new lne(e.gzip)), e.brotli && ("object" != typeof e.brotli && (e.brotli = {}), this.zip = new dne(e.brotli)), e.zstd && ("object" != typeof e.zstd && (e.zstd = {}), this.zip = new mne(e.zstd)), !this.zip) throw new Error("impossible");
              let t = this.zip;
              t.on("data", e => super.write(e)), t.on("end", () => super.end()), t.on("drain", () => this[qse]()), this.on("resume", () => t.resume());
            } else this.on("drain", this[qse]);
            this.noDirRecurse = !!e.noDirRecurse, this.follow = !!e.follow, this.noMtime = !!e.noMtime, e.mtime && (this.mtime = e.mtime), this.filter = "function" == typeof e.filter ? e.filter : () => !0, this[xse] = new mse(), this[Ase] = 0, this.jobs = Number(e.jobs) || 4, this[Cse] = !1, this[Sse] = !1;
          }
          [$se](e) {
            return super.write(e);
          }
          add(e) {
            return this.write(e), this;
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, e = void 0), "function" == typeof t && (r = t, t = void 0), e && this.add(e), this[Sse] = !0, this[Ese](), r && r(), this;
          }
          write(e) {
            if (this[Sse]) throw new Error("write after end");
            return "string" == typeof e ? this[Mse](e) : this[Rse](e), this.flowing;
          }
          [Rse](e) {
            let t = Wne(_te.resolve(this.cwd, e.path));
            if (this.filter(e.path, e)) {
              let r = new wse(e.path, t);
              r.entry = new pse(e, this[Use](r)), r.entry.on("end", () => this[Pse](r)), this[Ase] += 1, this[xse].push(r);
            } else e.resume();
            this[Ese]();
          }
          [Mse](e) {
            let t = Wne(_te.resolve(this.cwd, e));
            this[xse].push(new wse(e, t)), this[Ese]();
          }
          [Ose](e) {
            e.pending = !0, this[Ase] += 1;
            let t = this.follow ? "stat" : "lstat";
            vte[t](e.absolute, (t, r) => {
              e.pending = !1, this[Ase] -= 1, t ? this.emit("error", t) : this[_se](e, r);
            });
          }
          [_se](e, t) {
            if (this.statCache.set(e.absolute, t), e.stat = t, this.filter(e.path, t)) {
              if (t.isFile() && t.nlink > 1 && !this.linkCache.get(`${t.dev}:${t.ino}`) && !this.sync) if (e === this[Tse]) this[Ise](e);else {
                let r = `${t.dev}:${t.ino}`,
                  n = this[kse].get(r);
                n ? n.push(e) : this[kse].set(r, [e]), e.pendingLink = !0, e.pending = !0;
              }
            } else e.ignore = !0;
            this[Ese]();
          }
          [Dse](e) {
            e.pending = !0, this[Ase] += 1, vte.readdir(e.absolute, (t, r) => {
              if (e.pending = !1, this[Ase] -= 1, t) return this.emit("error", t);
              this[Nse](e, r);
            });
          }
          [Nse](e, t) {
            this.readdirCache.set(e.absolute, t), e.readdir = t, this[Ese]();
          }
          [Ese]() {
            if (!this[Cse]) {
              this[Cse] = !0;
              for (let e = this[xse].head; e && this[Ase] < this.jobs; e = e.next) if (this[Ise](e.value), e.value.ignore) {
                let t = e.next;
                this[xse].removeNode(e), e.next = t;
              }
              this[Cse] = !1, this[Sse] && 0 === this[xse].length && 0 === this[Ase] && (this.zip ? this.zip.end(bse) : (super.write(bse), super.end()));
            }
          }
          get [Tse]() {
            return this[xse] && this[xse].head && this[xse].head.value;
          }
          [Pse](e) {
            this[xse].shift(), this[Ase] -= 1;
            let {
              stat: t
            } = e;
            if (t && t.isFile() && t.nlink > 1) {
              let e = `${t.dev}:${t.ino}`,
                r = this[kse].get(e);
              if (r) {
                this[kse].delete(e);
                for (let e of r) e.pending = !1, this[Ise](e);
              }
            }
            this[Ese]();
          }
          [Ise](e) {
            if (e.pending && e.pendingLink && e === this[Tse] && (e.pending = !1, e.pendingLink = !1), !e.pending) {
              if (e.entry) return void (e === this[Tse] && !e.piped && this[Fse](e));
              if (!e.stat) {
                let t = this.statCache.get(e.absolute);
                t ? this[_se](e, t) : this[Ose](e);
              }
              if (e.stat && !e.ignore) {
                if (!this.noDirRecurse && e.stat.isDirectory() && !e.readdir) {
                  let t = this.readdirCache.get(e.absolute);
                  if (t ? this[Nse](e, t) : this[Dse](e), !e.readdir) return;
                }
                if (e.entry = this[Lse](e), !e.entry) return void (e.ignore = !0);
                e === this[Tse] && !e.piped && this[Fse](e);
              }
            }
          }
          [Use](e) {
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
          [Lse](e) {
            this[Ase] += 1;
            try {
              return new this[Bse](e.path, this[Use](e)).on("end", () => this[Pse](e)).on("error", e => this.emit("error", e));
            } catch (e) {
              this.emit("error", e);
            }
          }
          [qse]() {
            this[Tse] && this[Tse].entry && this[Tse].entry.resume();
          }
          [Fse](e) {
            e.piped = !0, e.readdir && e.readdir.forEach(t => {
              let r = e.path,
                n = "./" === r ? "" : r.replace(/\/*$/, "/");
              this[Mse](n + t);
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
            Yne(this, e, t, r);
          }
        },
        Jse = class extends jse {
          sync = !0;
          constructor(e) {
            super(e), this[Bse] = dse;
          }
          pause() {}
          resume() {}
          [Ose](e) {
            let t = this.follow ? "statSync" : "lstatSync";
            this[_se](e, vte[t](e.absolute));
          }
          [Dse](e) {
            this[Nse](e, vte.readdirSync(e.absolute));
          }
          [Fse](e) {
            let t = e.entry,
              r = this.zip;
            if (e.readdir && e.readdir.forEach(t => {
              let r = e.path,
                n = "./" === r ? "" : r.replace(/\/*$/, "/");
              this[Mse](n + t);
            }), !t) throw new Error("Cannot pipe without source");
            r ? t.on("data", e => {
              r.write(e);
            }) : t.on("data", e => {
              super[$se](e);
            });
          }
        },
        zse = (e, t) => {
          t.forEach(t => {
            "@" === t.charAt(0) ? Noe({
              file: xn.resolve(e.cwd, t.slice(1)),
              sync: !0,
              noResume: !0,
              onReadEntry: t => e.add(t)
            }) : e.add(t);
          }), e.end();
        },
        Hse = async (e, t) => {
          for (let r of t) "@" === r.charAt(0) ? await Noe({
            file: xn.resolve(String(e.cwd), r.slice(1)),
            noResume: !0,
            onReadEntry: t => {
              e.add(t);
            }
          }) : e.add(r);
          e.end();
        },
        Wse = (Kre((e, t) => {
          let r = new Jse(e),
            n = new Wre(e.file, {
              mode: e.mode || 438
            });
          r.pipe(n), zse(r, t);
        }, (e, t) => {
          let r = new jse(e),
            n = new Hre(e.file, {
              mode: e.mode || 438
            });
          r.pipe(n);
          let o = new Promise((e, t) => {
            n.on("error", t), n.on("close", e), r.on("error", t);
          });
          return Hse(r, t).catch(e => r.emit("error", e)), o;
        }, (e, t) => {
          let r = new Jse(e);
          return zse(r, t), r;
        }, (e, t) => {
          let r = new jse(e);
          return Hse(r, t).catch(e => r.emit("error", e)), r;
        }, (e, t) => {
          if (!t?.length) throw new TypeError("no paths specified to add to archive");
        }), "win32" === (process.env.__FAKE_PLATFORM__ || process.platform)),
        {
          O_CREAT: Gse,
          O_NOFOLLOW: Yse,
          O_TRUNC: Vse,
          O_WRONLY: Kse
        } = vte.constants,
        Zse = Number(process.env.__FAKE_FS_O_FILENAME__) || vte.constants.UV_FS_O_FILEMAP || 0,
        Xse = Zse | Vse | Gse | Kse,
        Qse = Wse || "number" != typeof Yse ? null : Yse | Vse | Gse | Kse,
        eie = null !== Qse ? () => Qse : Wse && !!Zse ? e => e < 524288 ? Xse : "w" : () => "w",
        tie = (e, t, r) => {
          try {
            return _n.lchownSync(e, t, r);
          } catch (e) {
            if ("ENOENT" !== e?.code) throw e;
          }
        },
        rie = (e, t, r, n) => {
          _n.lchown(e, t, r, e => {
            n(e && "ENOENT" !== e?.code ? e : null);
          });
        },
        nie = (e, t, r, n, o) => {
          if (t.isDirectory()) oie(xn.resolve(e, t.name), r, n, s => {
            if (s) return o(s);
            let i = xn.resolve(e, t.name);
            rie(i, r, n, o);
          });else {
            let s = xn.resolve(e, t.name);
            rie(s, r, n, o);
          }
        },
        oie = (e, t, r, n) => {
          _n.readdir(e, {
            withFileTypes: !0
          }, (o, s) => {
            if (o) {
              if ("ENOENT" === o.code) return n();
              if ("ENOTDIR" !== o.code && "ENOTSUP" !== o.code) return n(o);
            }
            if (o || !s.length) return rie(e, t, r, n);
            let i = s.length,
              a = null,
              l = o => {
                if (!a) {
                  if (o) return n(a = o);
                  if (0 == --i) return rie(e, t, r, n);
                }
              };
            for (let n of s) nie(e, n, t, r, l);
          });
        },
        sie = (e, t, r, n) => {
          t.isDirectory() && iie(xn.resolve(e, t.name), r, n), tie(xn.resolve(e, t.name), r, n);
        },
        iie = (e, t, r) => {
          let n;
          try {
            n = _n.readdirSync(e, {
              withFileTypes: !0
            });
          } catch (n) {
            let o = n;
            if ("ENOENT" === o?.code) return;
            if ("ENOTDIR" === o?.code || "ENOTSUP" === o?.code) return tie(e, t, r);
            throw o;
          }
          for (let o of n) sie(e, o, t, r);
          return tie(e, t, r);
        },
        aie = class extends Error {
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
        lie = class extends Error {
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
        cie = (e, t, r) => {
          e = Wne(e);
          let n = t.umask ?? 18,
            o = 448 | t.mode,
            s = !!(o & n),
            i = t.uid,
            a = t.gid,
            l = "number" == typeof i && "number" == typeof a && (i !== t.processUid || a !== t.processGid),
            c = t.preserve,
            u = t.unlink,
            d = Wne(t.cwd),
            p = (t, n) => {
              t ? r(t) : n && l ? oie(n, i, a, e => p(e)) : s ? _n.chmod(e, o, r) : r();
            };
          if (e === d) return ((e, t) => {
            _n.stat(e, (r, n) => {
              (r || !n.isDirectory()) && (r = new aie(e, r?.code || "ENOTDIR")), t(r);
            });
          })(e, p);
          if (c) return ZW.mkdir(e, {
            mode: o,
            recursive: !0
          }).then(e => p(null, e ?? void 0), p);
          let h = Wne(xn.relative(d, e)).split("/");
          uie(d, h, o, u, d, void 0, p);
        },
        uie = (e, t, r, n, o, s, i) => {
          if (0 === t.length) return i(null, s);
          let a = t.shift(),
            l = Wne(xn.resolve(e + "/" + a));
          _n.mkdir(l, r, die(l, t, r, n, o, s, i));
        },
        die = (e, t, r, n, o, s, i) => a => {
          a ? _n.lstat(e, (l, c) => {
            if (l) l.path = l.path && Wne(l.path), i(l);else if (c.isDirectory()) uie(e, t, r, n, o, s, i);else if (n) _n.unlink(e, a => {
              if (a) return i(a);
              _n.mkdir(e, r, die(e, t, r, n, o, s, i));
            });else {
              if (c.isSymbolicLink()) return i(new lie(e, e + "/" + t.join("/")));
              i(a);
            }
          }) : uie(e, t, r, n, o, s = s || e, i);
        },
        pie = (e, t) => {
          e = Wne(e);
          let r = t.umask ?? 18,
            n = 448 | t.mode,
            o = !!(n & r),
            s = t.uid,
            i = t.gid,
            a = "number" == typeof s && "number" == typeof i && (s !== t.processUid || i !== t.processGid),
            l = t.preserve,
            c = t.unlink,
            u = Wne(t.cwd),
            d = t => {
              t && a && iie(t, s, i), o && _n.chmodSync(e, n);
            };
          if (e === u) return (e => {
            let t,
              r = !1;
            try {
              r = _n.statSync(e).isDirectory();
            } catch (e) {
              t = e?.code;
            } finally {
              if (!r) throw new aie(e, t ?? "ENOTDIR");
            }
          })(u), d();
          if (l) return d(_n.mkdirSync(e, {
            mode: n,
            recursive: !0
          }) ?? void 0);
          let p,
            h = Wne(xn.relative(u, e)).split("/");
          for (let e = h.shift(), t = u; e && (t += "/" + e); e = h.shift()) {
            t = Wne(xn.resolve(t));
            try {
              _n.mkdirSync(t, n), p = p || t;
            } catch {
              let e = _n.lstatSync(t);
              if (e.isDirectory()) continue;
              if (c) {
                _n.unlinkSync(t), _n.mkdirSync(t, n), p = p || t;
                continue;
              }
              if (e.isSymbolicLink()) return new lie(t, t + "/" + h.join("/"));
            }
          }
          return d(p);
        },
        hie = Object.create(null),
        mie = new Set(),
        fie = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
        gie = class {
          #R = new Map();
          #O = new Map();
          #D = new Set();
          reserve(e, t) {
            e = fie ? ["win32 parallelization disabled"] : e.map(e => Ooe((0, xn.join)((e => {
              mie.has(e) ? mie.delete(e) : hie[e] = e.normalize("NFD").toLocaleLowerCase("en").toLocaleUpperCase("en"), mie.add(e);
              let t = hie[e],
                r = mie.size - 1e4;
              if (r > 1e3) for (let e of mie) if (mie.delete(e), delete hie[e], --r <= 0) break;
              return t;
            })(e))));
            let r = new Set(e.map(e => e.split("/").slice(0, -1).reduce((e, t) => {
              let r = e.at(-1);
              return void 0 !== r && (t = (0, xn.join)(r, t)), e.push(t || "/"), e;
            }, [])).reduce((e, t) => e.concat(t)));
            this.#O.set(t, {
              dirs: r,
              paths: e
            });
            for (let r of e) {
              let e = this.#R.get(r);
              e ? e.push(t) : this.#R.set(r, [t]);
            }
            for (let e of r) {
              let r = this.#R.get(e);
              if (r) {
                let e = r.at(-1);
                e instanceof Set ? e.add(t) : r.push(new Set([t]));
              } else this.#R.set(e, [new Set([t])]);
            }
            return this.#F(t);
          }
          #N(e) {
            let t = this.#O.get(e);
            if (!t) throw new Error("function does not have any path reservations");
            return {
              paths: t.paths.map(e => this.#R.get(e)),
              dirs: [...t.dirs].map(e => this.#R.get(e))
            };
          }
          check(e) {
            let {
              paths: t,
              dirs: r
            } = this.#N(e);
            return t.every(t => t && t[0] === e) && r.every(t => t && t[0] instanceof Set && t[0].has(e));
          }
          #F(e) {
            return !(this.#D.has(e) || !this.check(e)) && (this.#D.add(e), e(() => this.#L(e)), !0);
          }
          #L(e) {
            if (!this.#D.has(e)) return !1;
            let t = this.#O.get(e);
            if (!t) throw new Error("invalid reservation");
            let {
                paths: r,
                dirs: n
              } = t,
              o = new Set();
            for (let t of r) {
              let r = this.#R.get(t);
              if (!r || r?.[0] !== e) continue;
              let n = r[1];
              if (n) {
                if (r.shift(), "function" == typeof n) o.add(n);else for (let e of n) o.add(e);
              } else this.#R.delete(t);
            }
            for (let t of n) {
              let r = this.#R.get(t),
                n = r?.[0];
              if (r && n instanceof Set) {
                if (1 === n.size && 1 === r.length) {
                  this.#R.delete(t);
                  continue;
                }
                if (1 === n.size) {
                  r.shift();
                  let e = r[0];
                  "function" == typeof e && o.add(e);
                } else n.delete(e);
              }
            }
            return this.#D.delete(e), o.forEach(e => this.#F(e)), !0;
          }
        },
        yie = Symbol("onEntry"),
        vie = Symbol("checkFs"),
        wie = Symbol("checkFs2"),
        bie = Symbol("isReusable"),
        _ie = Symbol("makeFs"),
        Sie = Symbol("file"),
        xie = Symbol("directory"),
        kie = Symbol("link"),
        Tie = Symbol("symlink"),
        Eie = Symbol("hardlink"),
        Cie = Symbol("ensureNoSymlink"),
        Iie = Symbol("unsupported"),
        Aie = Symbol("checkPath"),
        Pie = Symbol("stripAbsolutePath"),
        Mie = Symbol("mkdir"),
        Rie = Symbol("onError"),
        Oie = Symbol("pending"),
        Die = Symbol("pend"),
        Nie = Symbol("unpend"),
        Fie = Symbol("ended"),
        Lie = Symbol("maybeClose"),
        Uie = Symbol("skip"),
        Bie = Symbol("doChown"),
        $ie = Symbol("uid"),
        qie = Symbol("gid"),
        jie = Symbol("checkedCwd"),
        Jie = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
        zie = (e, t, r) => void 0 !== e && e === e >>> 0 ? e : void 0 !== t && t === t >>> 0 ? t : r,
        Hie = class extends Roe {
          [Fie] = !1;
          [jie] = !1;
          [Oie] = 0;
          reservations = new gie();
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
              this[Fie] = !0, this[Lie]();
            }, super(e), this.transform = e.transform, this.chmod = !!e.chmod, "number" == typeof e.uid || "number" == typeof e.gid) {
              if ("number" != typeof e.uid || "number" != typeof e.gid) throw new TypeError("cannot set owner without number uid and gid");
              if (e.preserveOwner) throw new TypeError("cannot preserve owner in archive and also set owner explicitly");
              this.uid = e.uid, this.gid = e.gid, this.setOwner = !0;
            } else this.uid = void 0, this.gid = void 0, this.setOwner = !1;
            this.preserveOwner = void 0 === e.preserveOwner && "number" != typeof e.uid ? 0 === process.getuid?.() : !!e.preserveOwner, this.processUid = (this.preserveOwner || this.setOwner) && process.getuid ? process.getuid() : void 0, this.processGid = (this.preserveOwner || this.setOwner) && process.getgid ? process.getgid() : void 0, this.maxDepth = "number" == typeof e.maxDepth ? e.maxDepth : 1024, this.forceChown = !0 === e.forceChown, this.win32 = !!e.win32 || Jie, this.newer = !!e.newer, this.keep = !!e.keep, this.noMtime = !!e.noMtime, this.preservePaths = !!e.preservePaths, this.unlink = !!e.unlink, this.cwd = Wne(xn.resolve(e.cwd || process.cwd())), this.strip = Number(e.strip) || 0, this.processUmask = this.chmod ? "number" == typeof e.processUmask ? e.processUmask : process.umask() : 0, this.umask = "number" == typeof e.umask ? e.umask : this.processUmask, this.dmode = e.dmode || 511 & ~this.umask, this.fmode = e.fmode || 438 & ~this.umask, this.on("entry", e => this[yie](e));
          }
          warn(e, t, r = {}) {
            return ("TAR_BAD_ARCHIVE" === e || "TAR_ABORT" === e) && (r.recoverable = !1), super.warn(e, t, r);
          }
          [Lie]() {
            this[Fie] && 0 === this[Oie] && (this.emit("prefinish"), this.emit("finish"), this.emit("end"));
          }
          [Pie](e, t) {
            let r = e[t],
              {
                type: n
              } = e;
            if (!r || this.preservePaths) return !0;
            let [o, s] = Boe(r),
              i = s.replaceAll(/\\/g, "/").split("/");
            if (i.includes("..") || Jie && /^[a-z]:\.\.$/i.test(i[0] ?? "")) {
              if ("path" === t || "Link" === n) return this.warn("TAR_ENTRY_ERROR", `${t} contains '..'`, {
                entry: e,
                [t]: r
              }), !1;
              let o = xn.posix.dirname(e.path),
                s = xn.posix.normalize(xn.posix.join(o, i.join("/")));
              if (s.startsWith("../") || ".." === s) return this.warn("TAR_ENTRY_ERROR", `${t} escapes extraction directory`, {
                entry: e,
                [t]: r
              }), !1;
            }
            return o && (e[t] = String(s), this.warn("TAR_ENTRY_INFO", `stripping ${o} from absolute ${t}`, {
              entry: e,
              [t]: r
            })), !0;
          }
          [Aie](e) {
            let t = Wne(e.path),
              r = t.split("/");
            if (this.strip) {
              if (r.length < this.strip) return !1;
              if ("Link" === e.type) {
                let t = Wne(String(e.linkpath)).split("/");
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
            if (!this[Pie](e, "path") || !this[Pie](e, "linkpath")) return !1;
            if (e.absolute = xn.isAbsolute(e.path) ? Wne(xn.resolve(e.path)) : Wne(xn.resolve(this.cwd, e.path)), !this.preservePaths && "string" == typeof e.absolute && 0 !== e.absolute.indexOf(this.cwd + "/") && e.absolute !== this.cwd) return this.warn("TAR_ENTRY_ERROR", "path escaped extraction target", {
              entry: e,
              path: Wne(e.path),
              resolvedPath: e.absolute,
              cwd: this.cwd
            }), !1;
            if (e.absolute === this.cwd && "Directory" !== e.type && "GNUDumpDir" !== e.type) return !1;
            if (this.win32) {
              let {
                root: t
              } = xn.win32.parse(String(e.absolute));
              e.absolute = t + zoe(String(e.absolute).slice(t.length));
              let {
                root: r
              } = xn.win32.parse(e.path);
              e.path = r + zoe(e.path.slice(r.length));
            }
            return !0;
          }
          [yie](e) {
            if (!this[Aie](e)) return e.resume();
            switch (Ete.equal(typeof e.absolute, "string"), e.type) {
              case "Directory":
              case "GNUDumpDir":
                e.mode && (e.mode = 448 | e.mode);
              case "File":
              case "OldFile":
              case "ContiguousFile":
              case "Link":
              case "SymbolicLink":
                return this[vie](e);
              default:
                return this[Iie](e);
            }
          }
          [Rie](e, t) {
            "CwdError" === e.name ? this.emit("error", e) : (this.warn("TAR_ENTRY_ERROR", e, {
              entry: t
            }), this[Nie](), t.resume());
          }
          [Mie](e, t, r) {
            cie(Wne(e), {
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
          [Bie](e) {
            return this.forceChown || this.preserveOwner && ("number" == typeof e.uid && e.uid !== this.processUid || "number" == typeof e.gid && e.gid !== this.processGid) || "number" == typeof this.uid && this.uid !== this.processUid || "number" == typeof this.gid && this.gid !== this.processGid;
          }
          [$ie](e) {
            return zie(this.uid, e.uid, this.processUid);
          }
          [qie](e) {
            return zie(this.gid, e.gid, this.processGid);
          }
          [Sie](e, t) {
            let r = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
              n = new Hre(String(e.absolute), {
                flags: eie(e.size),
                mode: r,
                autoClose: !1
              });
            n.on("error", r => {
              n.fd && _n.close(n.fd, () => {}), n.write = () => !0, this[Rie](r, e), t();
            });
            let o = 1,
              s = r => {
                if (r) return n.fd && _n.close(n.fd, () => {}), this[Rie](r, e), void t();
                0 == --o && void 0 !== n.fd && _n.close(n.fd, r => {
                  r ? this[Rie](r, e) : this[Nie](), t();
                });
              };
            n.on("finish", () => {
              let t = String(e.absolute),
                r = n.fd;
              if ("number" == typeof r && e.mtime && !this.noMtime) {
                o++;
                let n = e.atime || new Date(),
                  i = e.mtime;
                _n.futimes(r, n, i, e => e ? _n.utimes(t, n, i, t => s(t && e)) : s());
              }
              if ("number" == typeof r && this[Bie](e)) {
                o++;
                let n = this[$ie](e),
                  i = this[qie](e);
                "number" == typeof n && "number" == typeof i && _n.fchown(r, n, i, e => e ? _n.chown(t, n, i, t => s(t && e)) : s());
              }
              s();
            });
            let i = this.transform && this.transform(e) || e;
            i !== e && (i.on("error", r => {
              this[Rie](r, e), t();
            }), e.pipe(i)), i.pipe(n);
          }
          [xie](e, t) {
            let r = "number" == typeof e.mode ? 4095 & e.mode : this.dmode;
            this[Mie](String(e.absolute), r, r => {
              if (r) return this[Rie](r, e), void t();
              let n = 1,
                o = () => {
                  0 == --n && (t(), this[Nie](), e.resume());
                };
              e.mtime && !this.noMtime && (n++, _n.utimes(String(e.absolute), e.atime || new Date(), e.mtime, o)), this[Bie](e) && (n++, _n.chown(String(e.absolute), Number(this[$ie](e)), Number(this[qie](e)), o)), o();
            });
          }
          [Iie](e) {
            e.unsupported = !0, this.warn("TAR_ENTRY_UNSUPPORTED", `unsupported entry type: ${e.type}`, {
              entry: e
            }), e.resume();
          }
          [Tie](e, t) {
            let r = Wne(xn.relative(this.cwd, xn.resolve(xn.dirname(String(e.absolute)), String(e.linkpath)))).split("/");
            this[Cie](e, this.cwd, r, () => this[kie](e, String(e.linkpath), "symlink", t), r => {
              this[Rie](r, e), t();
            });
          }
          [Eie](e, t) {
            let r = Wne(xn.resolve(this.cwd, String(e.linkpath))),
              n = Wne(String(e.linkpath)).split("/");
            this[Cie](e, this.cwd, n, () => this[kie](e, r, "link", t), r => {
              this[Rie](r, e), t();
            });
          }
          [Cie](e, t, r, n, o) {
            let s = r.shift();
            if (this.preservePaths || void 0 === s) return n();
            let i = xn.resolve(t, s);
            _n.lstat(i, (t, s) => t ? n() : s?.isSymbolicLink() ? o(new lie(i, xn.resolve(i, r.join("/")))) : void this[Cie](e, i, r, n, o));
          }
          [Die]() {
            this[Oie]++;
          }
          [Nie]() {
            this[Oie]--, this[Lie]();
          }
          [Uie](e) {
            this[Nie](), e.resume();
          }
          [bie](e, t) {
            return "File" === e.type && !this.unlink && t.isFile() && t.nlink <= 1 && !Jie;
          }
          [vie](e) {
            this[Die]();
            let t = [e.path];
            e.linkpath && t.push(e.linkpath), this.reservations.reserve(t, t => this[wie](e, t));
          }
          [wie](e, t) {
            let r = e => {
                t(e);
              },
              n = () => {
                if (e.absolute !== this.cwd) {
                  let t = Wne(xn.dirname(String(e.absolute)));
                  if (t !== this.cwd) return this[Mie](t, this.dmode, t => {
                    if (t) return this[Rie](t, e), void r();
                    o();
                  });
                }
                o();
              },
              o = () => {
                _n.lstat(String(e.absolute), (t, n) => {
                  if (n && (this.keep || this.newer && n.mtime > (e.mtime ?? n.mtime))) return this[Uie](e), void r();
                  if (t || this[bie](e, n)) return this[_ie](null, e, r);
                  if (n.isDirectory()) {
                    if ("Directory" === e.type) {
                      let t = t => this[_ie](t ?? null, e, r);
                      return this.chmod && e.mode && (4095 & n.mode) !== e.mode ? _n.chmod(String(e.absolute), Number(e.mode), t) : t();
                    }
                    if (e.absolute !== this.cwd) return _n.rmdir(String(e.absolute), t => this[_ie](t ?? null, e, r));
                  }
                  if (e.absolute === this.cwd) return this[_ie](null, e, r);
                  ((e, t) => {
                    if (!Jie) return _n.unlink(e, t);
                    let r = e + ".DELETE." + (0, Ah.randomBytes)(16).toString("hex");
                    _n.rename(e, r, e => {
                      if (e) return t(e);
                      _n.unlink(r, t);
                    });
                  })(String(e.absolute), t => this[_ie](t ?? null, e, r));
                });
              };
            this[jie] ? n() : (() => {
              this[Mie](this.cwd, this.dmode, t => {
                if (t) return this[Rie](t, e), void r();
                this[jie] = !0, n();
              });
            })();
          }
          [_ie](e, t, r) {
            if (e) return this[Rie](e, t), void r();
            switch (t.type) {
              case "File":
              case "OldFile":
              case "ContiguousFile":
                return this[Sie](t, r);
              case "Link":
                return this[Eie](t, r);
              case "SymbolicLink":
                return this[Tie](t, r);
              case "Directory":
              case "GNUDumpDir":
                return this[xie](t, r);
            }
          }
          [kie](e, t, r, n) {
            _n[r](t, String(e.absolute), t => {
              t ? this[Rie](t, e) : (this[Nie](), e.resume()), n();
            });
          }
        },
        Wie = e => {
          try {
            return [null, e()];
          } catch (e) {
            return [e, null];
          }
        },
        Gie = class extends Hie {
          sync = !0;
          [_ie](e, t) {
            return super[_ie](e, t, () => {});
          }
          [vie](e) {
            if (!this[jie]) {
              let t = this[Mie](this.cwd, this.dmode);
              if (t) return this[Rie](t, e);
              this[jie] = !0;
            }
            if (e.absolute !== this.cwd) {
              let t = Wne(xn.dirname(String(e.absolute)));
              if (t !== this.cwd) {
                let r = this[Mie](t, this.dmode);
                if (r) return this[Rie](r, e);
              }
            }
            let [t, r] = Wie(() => _n.lstatSync(String(e.absolute)));
            if (r && (this.keep || this.newer && r.mtime > (e.mtime ?? r.mtime))) return this[Uie](e);
            if (t || this[bie](e, r)) return this[_ie](null, e);
            if (r.isDirectory()) {
              if ("Directory" === e.type) {
                let t = this.chmod && e.mode && (4095 & r.mode) !== e.mode,
                  [n] = t ? Wie(() => {
                    _n.chmodSync(String(e.absolute), Number(e.mode));
                  }) : [];
                return this[_ie](n, e);
              }
              let [t] = Wie(() => _n.rmdirSync(String(e.absolute)));
              this[_ie](t, e);
            }
            let [n] = e.absolute === this.cwd ? [] : Wie(() => (e => {
              if (!Jie) return _n.unlinkSync(e);
              let t = e + ".DELETE." + (0, Ah.randomBytes)(16).toString("hex");
              _n.renameSync(e, t), _n.unlinkSync(t);
            })(String(e.absolute)));
            this[_ie](n, e);
          }
          [Sie](e, t) {
            let r,
              n = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
              o = n => {
                let o;
                try {
                  _n.closeSync(r);
                } catch (e) {
                  o = e;
                }
                (n || o) && this[Rie](n || o, e), t();
              };
            try {
              r = _n.openSync(String(e.absolute), eie(e.size), n);
            } catch (e) {
              return o(e);
            }
            let s = this.transform && this.transform(e) || e;
            s !== e && (s.on("error", t => this[Rie](t, e)), e.pipe(s)), s.on("data", e => {
              try {
                _n.writeSync(r, e, 0, e.length);
              } catch (e) {
                o(e);
              }
            }), s.on("end", () => {
              let t = null;
              if (e.mtime && !this.noMtime) {
                let n = e.atime || new Date(),
                  o = e.mtime;
                try {
                  _n.futimesSync(r, n, o);
                } catch (r) {
                  try {
                    _n.utimesSync(String(e.absolute), n, o);
                  } catch {
                    t = r;
                  }
                }
              }
              if (this[Bie](e)) {
                let n = this[$ie](e),
                  o = this[qie](e);
                try {
                  _n.fchownSync(r, Number(n), Number(o));
                } catch (r) {
                  try {
                    _n.chownSync(String(e.absolute), Number(n), Number(o));
                  } catch {
                    t = t || r;
                  }
                }
              }
              o(t);
            });
          }
          [xie](e, t) {
            let r = "number" == typeof e.mode ? 4095 & e.mode : this.dmode,
              n = this[Mie](String(e.absolute), r);
            if (n) return this[Rie](n, e), void t();
            if (e.mtime && !this.noMtime) try {
              _n.utimesSync(String(e.absolute), e.atime || new Date(), e.mtime);
            } catch {}
            if (this[Bie](e)) try {
              _n.chownSync(String(e.absolute), Number(this[$ie](e)), Number(this[qie](e)));
            } catch {}
            t(), e.resume();
          }
          [Mie](e, t) {
            try {
              return pie(Wne(e), {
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
          [Cie](e, t, r, n, o) {
            if (this.preservePaths || 0 === r.length) return n();
            let s = t;
            for (let e of r) {
              s = xn.resolve(s, e);
              let [i, a] = Wie(() => _n.lstatSync(s));
              if (i) return n();
              if (a.isSymbolicLink()) return o(new lie(s, xn.resolve(t, r.join("/"))));
            }
            n();
          }
          [kie](e, t, r, n) {
            let o = `${r}Sync`;
            try {
              _n[o](t, String(e.absolute)), n(), e.resume();
            } catch (t) {
              return this[Rie](t, e);
            }
          }
        },
        Yie = (Kre(e => {
          let t = new Gie(e),
            r = e.file,
            n = _n.statSync(r),
            o = e.maxReadSize || 16777216;
          new zre(r, {
            readSize: o,
            size: n.size
          }).pipe(t);
        }, (e, t) => {
          let r = new Hie(e),
            n = e.maxReadSize || 16777216,
            o = e.file;
          return new Promise((e, t) => {
            r.on("error", t), r.on("close", e), _n.stat(o, (e, s) => {
              if (e) t(e);else {
                let e = new Jre(o, {
                  readSize: n,
                  size: s.size
                });
                e.on("error", t), e.pipe(r);
              }
            });
          });
        }, e => new Gie(e), e => new Hie(e), (e, t) => {
          t?.length && Doe(e, t);
        }), (e, t, r, n, o) => {
          let s = new Wre(e.file, {
            fd: n,
            start: r
          });
          t.pipe(s), Vie(t, o);
        }),
        Vie = (e, t) => {
          t.forEach(t => {
            "@" === t.charAt(0) ? Noe({
              file: xn.resolve(e.cwd, t.slice(1)),
              sync: !0,
              noResume: !0,
              onReadEntry: t => e.add(t)
            }) : e.add(t);
          }), e.end();
        },
        Kie = async (e, t) => {
          for (let r of t) "@" === r.charAt(0) ? await Noe({
            file: xn.resolve(String(e.cwd), r.slice(1)),
            noResume: !0,
            onReadEntry: t => e.add(t)
          }) : e.add(r);
          e.end();
        },
        Zie = Kre((e, t) => {
          let r,
            n,
            o = new Jse(e),
            s = !0;
          try {
            try {
              r = _n.openSync(e.file, "r+");
            } catch (t) {
              if ("ENOENT" !== t?.code) throw t;
              r = _n.openSync(e.file, "w+");
            }
            let i = _n.fstatSync(r),
              a = Buffer.alloc(512);
            e: for (n = 0; n < i.size; n += 512) {
              for (let e = 0, t = 0; e < 512; e += t) {
                if (t = _n.readSync(r, a, e, a.length - e, n + e), 0 === n && 31 === a[0] && 139 === a[1]) throw new Error("cannot append to compressed archives");
                if (!t) break e;
              }
              let t = new Cne(a);
              if (!t.cksumValid) break;
              let o = 512 * Math.ceil((t.size || 0) / 512);
              if (n + o + 512 > i.size) break;
              n += o, e.mtimeCache && t.mtime && e.mtimeCache.set(String(t.path), t.mtime);
            }
            s = !1, Yie(e, o, n, r, t);
          } finally {
            if (s) try {
              _n.closeSync(r);
            } catch {}
          }
        }, (e, t) => {
          t = Array.from(t);
          let r = new jse(e);
          return new Promise((n, o) => {
            r.on("error", o);
            let s = "r+",
              i = (a, l) => a && "ENOENT" === a.code && "r+" === s ? (s = "w+", _n.open(e.file, s, i)) : a || !l ? o(a) : void _n.fstat(l, (s, i) => {
                if (s) return _n.close(l, () => o(s));
                ((t, r, n) => {
                  let o = (e, r) => {
                      e ? _n.close(t, t => n(e)) : n(null, r);
                    },
                    s = 0;
                  if (0 === r) return o(null, 0);
                  let i = 0,
                    a = Buffer.alloc(512),
                    l = (n, c) => {
                      if (n || void 0 === c) return o(n);
                      if (i += c, i < 512 && c) return _n.read(t, a, i, a.length - i, s + i, l);
                      if (0 === s && 31 === a[0] && 139 === a[1]) return o(new Error("cannot append to compressed archives"));
                      if (i < 512) return o(null, s);
                      let u = new Cne(a);
                      if (!u.cksumValid) return o(null, s);
                      let d = 512 * Math.ceil((u.size ?? 0) / 512);
                      if (s + d + 512 > r || (s += d + 512, s >= r)) return o(null, s);
                      e.mtimeCache && u.mtime && e.mtimeCache.set(String(u.path), u.mtime), i = 0, _n.read(t, a, 0, 512, s, l);
                    };
                  _n.read(t, a, 0, 512, s, l);
                })(l, i.size, (s, i) => {
                  if (s) return o(s);
                  let a = new Hre(e.file, {
                    fd: l,
                    start: i
                  });
                  r.pipe(a), a.on("error", o), a.on("close", n), Kie(r, t);
                });
              });
            _n.open(e.file, s, i);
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
        Xie = (Kre(Zie.syncFile, Zie.asyncFile, Zie.syncNoFile, Zie.asyncNoFile, (e, t = []) => {
          Zie.validate?.(e, t), Xie(e);
        }), e => {
          let t = e.filter;
          e.mtimeCache || (e.mtimeCache = new Map()), e.filter = t ? (r, n) => t(r, n) && !((e.mtimeCache?.get(r) ?? n.mtime ?? 0) > (n.mtime ?? 0)) : (t, r) => !((e.mtimeCache?.get(t) ?? r.mtime ?? 0) > (r.mtime ?? 0));
        });