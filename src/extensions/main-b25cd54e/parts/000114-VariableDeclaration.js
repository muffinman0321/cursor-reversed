var dMe = class {
      list;
      next;
      prev;
      value;
      constructor(e, a, n, s) {
        this.list = s, this.value = e, a ? (a.next = this, this.prev = a) : this.prev = void 0, n ? (n.prev = this, this.next = n) : this.next = void 0;
      }
    },
    cMe = class {
      path;
      absolute;
      entry;
      stat;
      readdir;
      pending = !1;
      pendingLink = !1;
      ignore = !1;
      piped = !1;
      constructor(e, a) {
        this.path = e || "./", this.absolute = a;
      }
    },
    TMe = Buffer.alloc(1024),
    pMe = Symbol("onStat"),
    _Me = Symbol("ended"),
    kMe = Symbol("queue"),
    uMe = Symbol("pendingLinks"),
    gMe = Symbol("current"),
    EMe = Symbol("process"),
    vMe = Symbol("processing"),
    yMe = Symbol("processJob"),
    SMe = Symbol("jobs"),
    RMe = Symbol("jobDone"),
    IMe = Symbol("addFSEntry"),
    NMe = Symbol("addTarEntry"),
    fMe = Symbol("stat"),
    OMe = Symbol("readdir"),
    hMe = Symbol("onreaddir"),
    AMe = Symbol("pipe"),
    MMe = Symbol("entry"),
    CMe = Symbol("entryOpt"),
    bMe = Symbol("writeEntryClass"),
    UMe = Symbol("write"),
    PMe = Symbol("ondrain"),
    DMe = class extends rOe {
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
      [bMe];
      onWriteEntry;
      [kMe];
      [uMe] = new Map();
      [SMe] = 0;
      [vMe] = !1;
      [_Me] = !1;
      constructor(e = {}) {
        if (super(), this.opt = e, this.file = e.file || "", this.cwd = e.cwd || process.cwd(), this.maxReadSize = e.maxReadSize, this.preservePaths = !!e.preservePaths, this.strict = !!e.strict, this.noPax = !!e.noPax, this.prefix = Fhe(e.prefix || ""), this.linkCache = e.linkCache || new Map(), this.statCache = e.statCache || new Map(), this.readdirCache = e.readdirCache || new Map(), this.onWriteEntry = e.onWriteEntry, this[bMe] = nMe, "function" == typeof e.onwarn && this.on("warn", e.onwarn), this.portable = !!e.portable, e.gzip || e.brotli || e.zstd) {
          if ((e.gzip ? 1 : 0) + (e.brotli ? 1 : 0) + (e.zstd ? 1 : 0) > 1) throw new TypeError("gzip, brotli, zstd are mutually exclusive");
          if (e.gzip && ("object" != typeof e.gzip && (e.gzip = {}), this.portable && (e.gzip.portable = !0), this.zip = new ehe(e.gzip)), e.brotli && ("object" != typeof e.brotli && (e.brotli = {}), this.zip = new she(e.brotli)), e.zstd && ("object" != typeof e.zstd && (e.zstd = {}), this.zip = new the(e.zstd)), !this.zip) throw new Error("impossible");
          let a = this.zip;
          a.on("data", e => super.write(e)), a.on("end", () => super.end()), a.on("drain", () => this[PMe]()), this.on("resume", () => a.resume());
        } else this.on("drain", this[PMe]);
        this.noDirRecurse = !!e.noDirRecurse, this.follow = !!e.follow, this.noMtime = !!e.noMtime, e.mtime && (this.mtime = e.mtime), this.filter = "function" == typeof e.filter ? e.filter : () => !0, this[kMe] = new tMe(), this[SMe] = 0, this.jobs = Number(e.jobs) || 4, this[vMe] = !1, this[_Me] = !1;
      }
      [UMe](e) {
        return super.write(e);
      }
      add(e) {
        return this.write(e), this;
      }
      end(e, a, n) {
        return "function" == typeof e && (n = e, e = void 0), "function" == typeof a && (n = a, a = void 0), e && this.add(e), this[_Me] = !0, this[EMe](), n && n(), this;
      }
      write(e) {
        if (this[_Me]) throw new Error("write after end");
        return "string" == typeof e ? this[IMe](e) : this[NMe](e), this.flowing;
      }
      [NMe](e) {
        let a = Fhe(cfe.resolve(this.cwd, e.path));
        if (this.filter(e.path, e)) {
          let n = new cMe(e.path, a);
          n.entry = new oMe(e, this[CMe](n)), n.entry.on("end", () => this[RMe](n)), this[SMe] += 1, this[kMe].push(n);
        } else e.resume();
        this[EMe]();
      }
      [IMe](e) {
        let a = Fhe(cfe.resolve(this.cwd, e));
        this[kMe].push(new cMe(e, a)), this[EMe]();
      }
      [fMe](e) {
        e.pending = !0, this[SMe] += 1;
        let a = this.follow ? "stat" : "lstat";
        ife[a](e.absolute, (a, n) => {
          e.pending = !1, this[SMe] -= 1, a ? this.emit("error", a) : this[pMe](e, n);
        });
      }
      [pMe](e, a) {
        if (this.statCache.set(e.absolute, a), e.stat = a, this.filter(e.path, a)) {
          if (a.isFile() && a.nlink > 1 && !this.linkCache.get(`${a.dev}:${a.ino}`) && !this.sync) if (e === this[gMe]) this[yMe](e);else {
            let n = `${a.dev}:${a.ino}`,
              s = this[uMe].get(n);
            s ? s.push(e) : this[uMe].set(n, [e]), e.pendingLink = !0, e.pending = !0;
          }
        } else e.ignore = !0;
        this[EMe]();
      }
      [OMe](e) {
        e.pending = !0, this[SMe] += 1, ife.readdir(e.absolute, (a, n) => {
          if (e.pending = !1, this[SMe] -= 1, a) return this.emit("error", a);
          this[hMe](e, n);
        });
      }
      [hMe](e, a) {
        this.readdirCache.set(e.absolute, a), e.readdir = a, this[EMe]();
      }
      [EMe]() {
        if (!this[vMe]) {
          this[vMe] = !0;
          for (let e = this[kMe].head; e && this[SMe] < this.jobs; e = e.next) if (this[yMe](e.value), e.value.ignore) {
            let a = e.next;
            this[kMe].removeNode(e), e.next = a;
          }
          this[vMe] = !1, this[_Me] && 0 === this[kMe].length && 0 === this[SMe] && (this.zip ? this.zip.end(TMe) : (super.write(TMe), super.end()));
        }
      }
      get [gMe]() {
        return this[kMe] && this[kMe].head && this[kMe].head.value;
      }
      [RMe](e) {
        this[kMe].shift(), this[SMe] -= 1;
        let {
          stat: a
        } = e;
        if (a && a.isFile() && a.nlink > 1) {
          let e = `${a.dev}:${a.ino}`,
            n = this[uMe].get(e);
          if (n) {
            this[uMe].delete(e);
            for (let e of n) e.pending = !1, this[yMe](e);
          }
        }
        this[EMe]();
      }
      [yMe](e) {
        if (e.pending && e.pendingLink && e === this[gMe] && (e.pending = !1, e.pendingLink = !1), !e.pending) {
          if (e.entry) return void (e === this[gMe] && !e.piped && this[AMe](e));
          if (!e.stat) {
            let a = this.statCache.get(e.absolute);
            a ? this[pMe](e, a) : this[fMe](e);
          }
          if (e.stat && !e.ignore) {
            if (!this.noDirRecurse && e.stat.isDirectory() && !e.readdir) {
              let a = this.readdirCache.get(e.absolute);
              if (a ? this[hMe](e, a) : this[OMe](e), !e.readdir) return;
            }
            if (e.entry = this[MMe](e), !e.entry) return void (e.ignore = !0);
            e === this[gMe] && !e.piped && this[AMe](e);
          }
        }
      }
      [CMe](e) {
        return {
          onwarn: (e, a, n) => this.warn(e, a, n),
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
      [MMe](e) {
        this[SMe] += 1;
        try {
          return new this[bMe](e.path, this[CMe](e)).on("end", () => this[RMe](e)).on("error", e => this.emit("error", e));
        } catch (e) {
          this.emit("error", e);
        }
      }
      [PMe]() {
        this[gMe] && this[gMe].entry && this[gMe].entry.resume();
      }
      [AMe](e) {
        e.piped = !0, e.readdir && e.readdir.forEach(a => {
          let n = e.path,
            s = "./" === n ? "" : n.replace(/\/*$/, "/");
          this[IMe](s + a);
        });
        let a = e.entry,
          n = this.zip;
        if (!a) throw new Error("cannot pipe without source");
        n ? a.on("data", e => {
          n.write(e) || a.pause();
        }) : a.on("data", e => {
          super.write(e) || a.pause();
        });
      }
      pause() {
        return this.zip && this.zip.pause(), super.pause();
      }
      warn(e, a, n = {}) {
        qhe(this, e, a, n);
      }
    },
    LMe = class extends DMe {
      sync = !0;
      constructor(e) {
        super(e), this[bMe] = sMe;
      }
      pause() {}
      resume() {}
      [fMe](e) {
        let a = this.follow ? "statSync" : "lstatSync";
        this[pMe](e, ife[a](e.absolute));
      }
      [OMe](e) {
        this[hMe](e, ife.readdirSync(e.absolute));
      }
      [AMe](e) {
        let a = e.entry,
          n = this.zip;
        if (e.readdir && e.readdir.forEach(a => {
          let n = e.path,
            s = "./" === n ? "" : n.replace(/\/*$/, "/");
          this[IMe](s + a);
        }), !a) throw new Error("Cannot pipe without source");
        n ? a.on("data", e => {
          n.write(e);
        }) : a.on("data", e => {
          super[UMe](e);
        });
      }
    },
    GMe = (e, a) => {
      a.forEach(a => {
        "@" === a.charAt(0) ? hAe({
          file: BNe.resolve(e.cwd, a.slice(1)),
          sync: !0,
          noResume: !0,
          onReadEntry: a => e.add(a)
        }) : e.add(a);
      }), e.end();
    },
    wMe = async (e, a) => {
      for (let n of a) "@" === n.charAt(0) ? await hAe({
        file: BNe.resolve(String(e.cwd), n.slice(1)),
        noResume: !0,
        onReadEntry: a => {
          e.add(a);
        }
      }) : e.add(n);
      e.end();
    },
    FMe = (VOe((e, a) => {
      let n = new LMe(e),
        s = new FOe(e.file, {
          mode: e.mode || 438
        });
      n.pipe(s), GMe(n, a);
    }, (e, a) => {
      let n = new DMe(e),
        s = new wOe(e.file, {
          mode: e.mode || 438
        });
      n.pipe(s);
      let o = new Promise((e, a) => {
        s.on("error", a), s.on("close", e), n.on("error", a);
      });
      return wMe(n, a).catch(e => n.emit("error", e)), o;
    }, (e, a) => {
      let n = new LMe(e);
      return GMe(n, a), n;
    }, (e, a) => {
      let n = new DMe(e);
      return wMe(n, a).catch(e => n.emit("error", e)), n;
    }, (e, a) => {
      if (!a?.length) throw new TypeError("no paths specified to add to archive");
    }), "win32" === (process.env.__FAKE_PLATFORM__ || process.platform)),
    {
      O_CREAT: BMe,
      O_NOFOLLOW: qMe,
      O_TRUNC: xMe,
      O_WRONLY: VMe
    } = ife.constants,
    KMe = Number(process.env.__FAKE_FS_O_FILENAME__) || ife.constants.UV_FS_O_FILEMAP || 0,
    YMe = KMe | xMe | BMe | VMe,
    jMe = FMe || "number" != typeof qMe ? null : qMe | xMe | BMe | VMe,
    WMe = null !== jMe ? () => jMe : FMe && !!KMe ? e => e < 524288 ? YMe : "w" : () => "w",
    HMe = (e, a, n) => {
      try {
        return wNe.lchownSync(e, a, n);
      } catch (e) {
        if ("ENOENT" !== e?.code) throw e;
      }
    },
    JMe = (e, a, n, s) => {
      wNe.lchown(e, a, n, e => {
        s(e && "ENOENT" !== e?.code ? e : null);
      });
    },
    zMe = (e, a, n, s, o) => {
      if (a.isDirectory()) XMe(BNe.resolve(e, a.name), n, s, r => {
        if (r) return o(r);
        let t = BNe.resolve(e, a.name);
        JMe(t, n, s, o);
      });else {
        let r = BNe.resolve(e, a.name);
        JMe(r, n, s, o);
      }
    },
    XMe = (e, a, n, s) => {
      wNe.readdir(e, {
        withFileTypes: !0
      }, (o, r) => {
        if (o) {
          if ("ENOENT" === o.code) return s();
          if ("ENOTDIR" !== o.code && "ENOTSUP" !== o.code) return s(o);
        }
        if (o || !r.length) return JMe(e, a, n, s);
        let t = r.length,
          i = null,
          m = o => {
            if (!i) {
              if (o) return s(i = o);
              if (0 == --t) return JMe(e, a, n, s);
            }
          };
        for (let s of r) zMe(e, s, a, n, m);
      });
    },
    $Me = (e, a, n, s) => {
      a.isDirectory() && QMe(BNe.resolve(e, a.name), n, s), HMe(BNe.resolve(e, a.name), n, s);
    },
    QMe = (e, a, n) => {
      let s;
      try {
        s = wNe.readdirSync(e, {
          withFileTypes: !0
        });
      } catch (s) {
        let o = s;
        if ("ENOENT" === o?.code) return;
        if ("ENOTDIR" === o?.code || "ENOTSUP" === o?.code) return HMe(e, a, n);
        throw o;
      }
      for (let o of s) $Me(e, o, a, n);
      return HMe(e, a, n);
    },
    ZMe = class extends Error {
      path;
      code;
      syscall = "chdir";
      constructor(e, a) {
        super(`${a}: Cannot cd into '${e}'`), this.path = e, this.code = a;
      }
      get name() {
        return "CwdError";
      }
    },
    eCe = class extends Error {
      path;
      symlink;
      syscall = "symlink";
      code = "TAR_SYMLINK_ERROR";
      constructor(e, a) {
        super("TAR_SYMLINK_ERROR: Cannot extract through symbolic link"), this.symlink = e, this.path = a;
      }
      get name() {
        return "SymlinkError";
      }
    },
    aCe = (e, a, n) => {
      e = Fhe(e);
      let s = a.umask ?? 18,
        o = 448 | a.mode,
        r = !!(o & s),
        t = a.uid,
        i = a.gid,
        m = "number" == typeof t && "number" == typeof i && (t !== a.processUid || i !== a.processGid),
        l = a.preserve,
        d = a.unlink,
        c = Fhe(a.cwd),
        T = (a, s) => {
          a ? n(a) : s && m ? XMe(s, t, i, e => T(e)) : r ? wNe.chmod(e, o, n) : n();
        };
      if (e === c) return ((e, a) => {
        wNe.stat(e, (n, s) => {
          (n || !s.isDirectory()) && (n = new ZMe(e, n?.code || "ENOTDIR")), a(n);
        });
      })(e, T);
      if (l) return Efe.mkdir(e, {
        mode: o,
        recursive: !0
      }).then(e => T(null, e ?? void 0), T);
      let p = Fhe(BNe.relative(c, e)).split("/");
      nCe(c, p, o, d, c, void 0, T);
    },
    nCe = (e, a, n, s, o, r, t) => {
      if (0 === a.length) return t(null, r);
      let i = a.shift(),
        m = Fhe(BNe.resolve(e + "/" + i));
      wNe.mkdir(m, n, sCe(m, a, n, s, o, r, t));
    },
    sCe = (e, a, n, s, o, r, t) => i => {
      i ? wNe.lstat(e, (m, l) => {
        if (m) m.path = m.path && Fhe(m.path), t(m);else if (l.isDirectory()) nCe(e, a, n, s, o, r, t);else if (s) wNe.unlink(e, i => {
          if (i) return t(i);
          wNe.mkdir(e, n, sCe(e, a, n, s, o, r, t));
        });else {
          if (l.isSymbolicLink()) return t(new eCe(e, e + "/" + a.join("/")));
          t(i);
        }
      }) : nCe(e, a, n, s, o, r = r || e, t);
    },
    oCe = (e, a) => {
      e = Fhe(e);
      let n = a.umask ?? 18,
        s = 448 | a.mode,
        o = !!(s & n),
        r = a.uid,
        t = a.gid,
        i = "number" == typeof r && "number" == typeof t && (r !== a.processUid || t !== a.processGid),
        m = a.preserve,
        l = a.unlink,
        d = Fhe(a.cwd),
        c = a => {
          a && i && QMe(a, r, t), o && wNe.chmodSync(e, s);
        };
      if (e === d) return (e => {
        let a,
          n = !1;
        try {
          n = wNe.statSync(e).isDirectory();
        } catch (e) {
          a = e?.code;
        } finally {
          if (!n) throw new ZMe(e, a ?? "ENOTDIR");
        }
      })(d), c();
      if (m) return c(wNe.mkdirSync(e, {
        mode: s,
        recursive: !0
      }) ?? void 0);
      let T,
        p = Fhe(BNe.relative(d, e)).split("/");
      for (let e = p.shift(), a = d; e && (a += "/" + e); e = p.shift()) {
        a = Fhe(BNe.resolve(a));
        try {
          wNe.mkdirSync(a, s), T = T || a;
        } catch {
          let e = wNe.lstatSync(a);
          if (e.isDirectory()) continue;
          if (l) {
            wNe.unlinkSync(a), wNe.mkdirSync(a, s), T = T || a;
            continue;
          }
          if (e.isSymbolicLink()) return new eCe(a, a + "/" + p.join("/"));
        }
      }
      return c(T);
    },
    rCe = Object.create(null),
    tCe = new Set(),
    iCe = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
    mCe = class {
      #e = new Map();
      #a = new Map();
      #n = new Set();
      reserve(e, a) {
        e = iCe ? ["win32 parallelization disabled"] : e.map(e => fAe((0, BNe.join)((e => {
          tCe.has(e) ? tCe.delete(e) : rCe[e] = e.normalize("NFD").toLocaleLowerCase("en").toLocaleUpperCase("en"), tCe.add(e);
          let a = rCe[e],
            n = tCe.size - 1e4;
          if (n > 1e3) for (let e of tCe) if (tCe.delete(e), delete rCe[e], --n <= 0) break;
          return a;
        })(e))));
        let n = new Set(e.map(e => e.split("/").slice(0, -1).reduce((e, a) => {
          let n = e.at(-1);
          return void 0 !== n && (a = (0, BNe.join)(n, a)), e.push(a || "/"), e;
        }, [])).reduce((e, a) => e.concat(a)));
        this.#a.set(a, {
          dirs: n,
          paths: e
        });
        for (let n of e) {
          let e = this.#e.get(n);
          e ? e.push(a) : this.#e.set(n, [a]);
        }
        for (let e of n) {
          let n = this.#e.get(e);
          if (n) {
            let e = n.at(-1);
            e instanceof Set ? e.add(a) : n.push(new Set([a]));
          } else this.#e.set(e, [new Set([a])]);
        }
        return this.#o(a);
      }
      #s(e) {
        let a = this.#a.get(e);
        if (!a) throw new Error("function does not have any path reservations");
        return {
          paths: a.paths.map(e => this.#e.get(e)),
          dirs: [...a.dirs].map(e => this.#e.get(e))
        };
      }
      check(e) {
        let {
          paths: a,
          dirs: n
        } = this.#s(e);
        return a.every(a => a && a[0] === e) && n.every(a => a && a[0] instanceof Set && a[0].has(e));
      }
      #o(e) {
        return !(this.#n.has(e) || !this.check(e)) && (this.#n.add(e), e(() => this.#r(e)), !0);
      }
      #r(e) {
        if (!this.#n.has(e)) return !1;
        let a = this.#a.get(e);
        if (!a) throw new Error("invalid reservation");
        let {
            paths: n,
            dirs: s
          } = a,
          o = new Set();
        for (let a of n) {
          let n = this.#e.get(a);
          if (!n || n?.[0] !== e) continue;
          let s = n[1];
          if (s) {
            if (n.shift(), "function" == typeof s) o.add(s);else for (let e of s) o.add(e);
          } else this.#e.delete(a);
        }
        for (let a of s) {
          let n = this.#e.get(a),
            s = n?.[0];
          if (n && s instanceof Set) {
            if (1 === s.size && 1 === n.length) {
              this.#e.delete(a);
              continue;
            }
            if (1 === s.size) {
              n.shift();
              let e = n[0];
              "function" == typeof e && o.add(e);
            } else s.delete(e);
          }
        }
        return this.#n.delete(e), o.forEach(e => this.#o(e)), !0;
      }
    },
    lCe = Symbol("onEntry"),
    dCe = Symbol("checkFs"),
    cCe = Symbol("checkFs2"),
    TCe = Symbol("isReusable"),
    pCe = Symbol("makeFs"),
    _Ce = Symbol("file"),
    kCe = Symbol("directory"),
    uCe = Symbol("link"),
    gCe = Symbol("symlink"),
    ECe = Symbol("hardlink"),
    vCe = Symbol("ensureNoSymlink"),
    yCe = Symbol("unsupported"),
    SCe = Symbol("checkPath"),
    RCe = Symbol("stripAbsolutePath"),
    ICe = Symbol("mkdir"),
    NCe = Symbol("onError"),
    fCe = Symbol("pending"),
    OCe = Symbol("pend"),
    hCe = Symbol("unpend"),
    ACe = Symbol("ended"),
    MCe = Symbol("maybeClose"),
    CCe = Symbol("skip"),
    bCe = Symbol("doChown"),
    UCe = Symbol("uid"),
    PCe = Symbol("gid"),
    DCe = Symbol("checkedCwd"),
    LCe = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
    GCe = (e, a, n) => void 0 !== e && e === e >>> 0 ? e : void 0 !== a && a === a >>> 0 ? a : n,
    wCe = class extends NAe {
      [ACe] = !1;
      [DCe] = !1;
      [fCe] = 0;
      reservations = new mCe();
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
          this[ACe] = !0, this[MCe]();
        }, super(e), this.transform = e.transform, this.chmod = !!e.chmod, "number" == typeof e.uid || "number" == typeof e.gid) {
          if ("number" != typeof e.uid || "number" != typeof e.gid) throw new TypeError("cannot set owner without number uid and gid");
          if (e.preserveOwner) throw new TypeError("cannot preserve owner in archive and also set owner explicitly");
          this.uid = e.uid, this.gid = e.gid, this.setOwner = !0;
        } else this.uid = void 0, this.gid = void 0, this.setOwner = !1;
        this.preserveOwner = void 0 === e.preserveOwner && "number" != typeof e.uid ? 0 === process.getuid?.() : !!e.preserveOwner, this.processUid = (this.preserveOwner || this.setOwner) && process.getuid ? process.getuid() : void 0, this.processGid = (this.preserveOwner || this.setOwner) && process.getgid ? process.getgid() : void 0, this.maxDepth = "number" == typeof e.maxDepth ? e.maxDepth : 1024, this.forceChown = !0 === e.forceChown, this.win32 = !!e.win32 || LCe, this.newer = !!e.newer, this.keep = !!e.keep, this.noMtime = !!e.noMtime, this.preservePaths = !!e.preservePaths, this.unlink = !!e.unlink, this.cwd = Fhe(BNe.resolve(e.cwd || process.cwd())), this.strip = Number(e.strip) || 0, this.processUmask = this.chmod ? "number" == typeof e.processUmask ? e.processUmask : process.umask() : 0, this.umask = "number" == typeof e.umask ? e.umask : this.processUmask, this.dmode = e.dmode || 511 & ~this.umask, this.fmode = e.fmode || 438 & ~this.umask, this.on("entry", e => this[lCe](e));
      }
      warn(e, a, n = {}) {
        return ("TAR_BAD_ARCHIVE" === e || "TAR_ABORT" === e) && (n.recoverable = !1), super.warn(e, a, n);
      }
      [MCe]() {
        this[ACe] && 0 === this[fCe] && (this.emit("prefinish"), this.emit("finish"), this.emit("end"));
      }
      [RCe](e, a) {
        let n = e[a],
          {
            type: s
          } = e;
        if (!n || this.preservePaths) return !0;
        let [o, r] = bAe(n),
          t = r.replaceAll(/\\/g, "/").split("/");
        if (t.includes("..") || LCe && /^[a-z]:\.\.$/i.test(t[0] ?? "")) {
          if ("path" === a || "Link" === s) return this.warn("TAR_ENTRY_ERROR", `${a} contains '..'`, {
            entry: e,
            [a]: n
          }), !1;
          let o = BNe.posix.dirname(e.path),
            r = BNe.posix.normalize(BNe.posix.join(o, t.join("/")));
          if (r.startsWith("../") || ".." === r) return this.warn("TAR_ENTRY_ERROR", `${a} escapes extraction directory`, {
            entry: e,
            [a]: n
          }), !1;
        }
        return o && (e[a] = String(r), this.warn("TAR_ENTRY_INFO", `stripping ${o} from absolute ${a}`, {
          entry: e,
          [a]: n
        })), !0;
      }
      [SCe](e) {
        let a = Fhe(e.path),
          n = a.split("/");
        if (this.strip) {
          if (n.length < this.strip) return !1;
          if ("Link" === e.type) {
            let a = Fhe(String(e.linkpath)).split("/");
            if (!(a.length >= this.strip)) return !1;
            e.linkpath = a.slice(this.strip).join("/");
          }
          n.splice(0, this.strip), e.path = n.join("/");
        }
        if (isFinite(this.maxDepth) && n.length > this.maxDepth) return this.warn("TAR_ENTRY_ERROR", "path excessively deep", {
          entry: e,
          path: a,
          depth: n.length,
          maxDepth: this.maxDepth
        }), !1;
        if (!this[RCe](e, "path") || !this[RCe](e, "linkpath")) return !1;
        if (e.absolute = BNe.isAbsolute(e.path) ? Fhe(BNe.resolve(e.path)) : Fhe(BNe.resolve(this.cwd, e.path)), !this.preservePaths && "string" == typeof e.absolute && 0 !== e.absolute.indexOf(this.cwd + "/") && e.absolute !== this.cwd) return this.warn("TAR_ENTRY_ERROR", "path escaped extraction target", {
          entry: e,
          path: Fhe(e.path),
          resolvedPath: e.absolute,
          cwd: this.cwd
        }), !1;
        if (e.absolute === this.cwd && "Directory" !== e.type && "GNUDumpDir" !== e.type) return !1;
        if (this.win32) {
          let {
            root: a
          } = BNe.win32.parse(String(e.absolute));
          e.absolute = a + GAe(String(e.absolute).slice(a.length));
          let {
            root: n
          } = BNe.win32.parse(e.path);
          e.path = n + GAe(e.path.slice(n.length));
        }
        return !0;
      }
      [lCe](e) {
        if (!this[SCe](e)) return e.resume();
        switch (ufe.equal(typeof e.absolute, "string"), e.type) {
          case "Directory":
          case "GNUDumpDir":
            e.mode && (e.mode = 448 | e.mode);
          case "File":
          case "OldFile":
          case "ContiguousFile":
          case "Link":
          case "SymbolicLink":
            return this[dCe](e);
          default:
            return this[yCe](e);
        }
      }
      [NCe](e, a) {
        "CwdError" === e.name ? this.emit("error", e) : (this.warn("TAR_ENTRY_ERROR", e, {
          entry: a
        }), this[hCe](), a.resume());
      }
      [ICe](e, a, n) {
        aCe(Fhe(e), {
          uid: this.uid,
          gid: this.gid,
          processUid: this.processUid,
          processGid: this.processGid,
          umask: this.processUmask,
          preserve: this.preservePaths,
          unlink: this.unlink,
          cwd: this.cwd,
          mode: a
        }, n);
      }
      [bCe](e) {
        return this.forceChown || this.preserveOwner && ("number" == typeof e.uid && e.uid !== this.processUid || "number" == typeof e.gid && e.gid !== this.processGid) || "number" == typeof this.uid && this.uid !== this.processUid || "number" == typeof this.gid && this.gid !== this.processGid;
      }
      [UCe](e) {
        return GCe(this.uid, e.uid, this.processUid);
      }
      [PCe](e) {
        return GCe(this.gid, e.gid, this.processGid);
      }
      [_Ce](e, a) {
        let n = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
          s = new wOe(String(e.absolute), {
            flags: WMe(e.size),
            mode: n,
            autoClose: !1
          });
        s.on("error", n => {
          s.fd && wNe.close(s.fd, () => {}), s.write = () => !0, this[NCe](n, e), a();
        });
        let o = 1,
          r = n => {
            if (n) return s.fd && wNe.close(s.fd, () => {}), this[NCe](n, e), void a();
            0 == --o && void 0 !== s.fd && wNe.close(s.fd, n => {
              n ? this[NCe](n, e) : this[hCe](), a();
            });
          };
        s.on("finish", () => {
          let a = String(e.absolute),
            n = s.fd;
          if ("number" == typeof n && e.mtime && !this.noMtime) {
            o++;
            let s = e.atime || new Date(),
              t = e.mtime;
            wNe.futimes(n, s, t, e => e ? wNe.utimes(a, s, t, a => r(a && e)) : r());
          }
          if ("number" == typeof n && this[bCe](e)) {
            o++;
            let s = this[UCe](e),
              t = this[PCe](e);
            "number" == typeof s && "number" == typeof t && wNe.fchown(n, s, t, e => e ? wNe.chown(a, s, t, a => r(a && e)) : r());
          }
          r();
        });
        let t = this.transform && this.transform(e) || e;
        t !== e && (t.on("error", n => {
          this[NCe](n, e), a();
        }), e.pipe(t)), t.pipe(s);
      }
      [kCe](e, a) {
        let n = "number" == typeof e.mode ? 4095 & e.mode : this.dmode;
        this[ICe](String(e.absolute), n, n => {
          if (n) return this[NCe](n, e), void a();
          let s = 1,
            o = () => {
              0 == --s && (a(), this[hCe](), e.resume());
            };
          e.mtime && !this.noMtime && (s++, wNe.utimes(String(e.absolute), e.atime || new Date(), e.mtime, o)), this[bCe](e) && (s++, wNe.chown(String(e.absolute), Number(this[UCe](e)), Number(this[PCe](e)), o)), o();
        });
      }
      [yCe](e) {
        e.unsupported = !0, this.warn("TAR_ENTRY_UNSUPPORTED", `unsupported entry type: ${e.type}`, {
          entry: e
        }), e.resume();
      }
      [gCe](e, a) {
        let n = Fhe(BNe.relative(this.cwd, BNe.resolve(BNe.dirname(String(e.absolute)), String(e.linkpath)))).split("/");
        this[vCe](e, this.cwd, n, () => this[uCe](e, String(e.linkpath), "symlink", a), n => {
          this[NCe](n, e), a();
        });
      }
      [ECe](e, a) {
        let n = Fhe(BNe.resolve(this.cwd, String(e.linkpath))),
          s = Fhe(String(e.linkpath)).split("/");
        this[vCe](e, this.cwd, s, () => this[uCe](e, n, "link", a), n => {
          this[NCe](n, e), a();
        });
      }
      [vCe](e, a, n, s, o) {
        let r = n.shift();
        if (this.preservePaths || void 0 === r) return s();
        let t = BNe.resolve(a, r);
        wNe.lstat(t, (a, r) => a ? s() : r?.isSymbolicLink() ? o(new eCe(t, BNe.resolve(t, n.join("/")))) : void this[vCe](e, t, n, s, o));
      }
      [OCe]() {
        this[fCe]++;
      }
      [hCe]() {
        this[fCe]--, this[MCe]();
      }
      [CCe](e) {
        this[hCe](), e.resume();
      }
      [TCe](e, a) {
        return "File" === e.type && !this.unlink && a.isFile() && a.nlink <= 1 && !LCe;
      }
      [dCe](e) {
        this[OCe]();
        let a = [e.path];
        e.linkpath && a.push(e.linkpath), this.reservations.reserve(a, a => this[cCe](e, a));
      }
      [cCe](e, a) {
        let n = e => {
            a(e);
          },
          s = () => {
            if (e.absolute !== this.cwd) {
              let a = Fhe(BNe.dirname(String(e.absolute)));
              if (a !== this.cwd) return this[ICe](a, this.dmode, a => {
                if (a) return this[NCe](a, e), void n();
                o();
              });
            }
            o();
          },
          o = () => {
            wNe.lstat(String(e.absolute), (a, s) => {
              if (s && (this.keep || this.newer && s.mtime > (e.mtime ?? s.mtime))) return this[CCe](e), void n();
              if (a || this[TCe](e, s)) return this[pCe](null, e, n);
              if (s.isDirectory()) {
                if ("Directory" === e.type) {
                  let a = a => this[pCe](a ?? null, e, n);
                  return this.chmod && e.mode && (4095 & s.mode) !== e.mode ? wNe.chmod(String(e.absolute), Number(e.mode), a) : a();
                }
                if (e.absolute !== this.cwd) return wNe.rmdir(String(e.absolute), a => this[pCe](a ?? null, e, n));
              }
              if (e.absolute === this.cwd) return this[pCe](null, e, n);
              ((e, a) => {
                if (!LCe) return wNe.unlink(e, a);
                let n = e + ".DELETE." + (0, gfe.randomBytes)(16).toString("hex");
                wNe.rename(e, n, e => {
                  if (e) return a(e);
                  wNe.unlink(n, a);
                });
              })(String(e.absolute), a => this[pCe](a ?? null, e, n));
            });
          };
        this[DCe] ? s() : (() => {
          this[ICe](this.cwd, this.dmode, a => {
            if (a) return this[NCe](a, e), void n();
            this[DCe] = !0, s();
          });
        })();
      }
      [pCe](e, a, n) {
        if (e) return this[NCe](e, a), void n();
        switch (a.type) {
          case "File":
          case "OldFile":
          case "ContiguousFile":
            return this[_Ce](a, n);
          case "Link":
            return this[ECe](a, n);
          case "SymbolicLink":
            return this[gCe](a, n);
          case "Directory":
          case "GNUDumpDir":
            return this[kCe](a, n);
        }
      }
      [uCe](e, a, n, s) {
        wNe[n](a, String(e.absolute), a => {
          a ? this[NCe](a, e) : (this[hCe](), e.resume()), s();
        });
      }
    },
    FCe = e => {
      try {
        return [null, e()];
      } catch (e) {
        return [e, null];
      }
    },
    BCe = class extends wCe {
      sync = !0;
      [pCe](e, a) {
        return super[pCe](e, a, () => {});
      }
      [dCe](e) {
        if (!this[DCe]) {
          let a = this[ICe](this.cwd, this.dmode);
          if (a) return this[NCe](a, e);
          this[DCe] = !0;
        }
        if (e.absolute !== this.cwd) {
          let a = Fhe(BNe.dirname(String(e.absolute)));
          if (a !== this.cwd) {
            let n = this[ICe](a, this.dmode);
            if (n) return this[NCe](n, e);
          }
        }
        let [a, n] = FCe(() => wNe.lstatSync(String(e.absolute)));
        if (n && (this.keep || this.newer && n.mtime > (e.mtime ?? n.mtime))) return this[CCe](e);
        if (a || this[TCe](e, n)) return this[pCe](null, e);
        if (n.isDirectory()) {
          if ("Directory" === e.type) {
            let a = this.chmod && e.mode && (4095 & n.mode) !== e.mode,
              [s] = a ? FCe(() => {
                wNe.chmodSync(String(e.absolute), Number(e.mode));
              }) : [];
            return this[pCe](s, e);
          }
          let [a] = FCe(() => wNe.rmdirSync(String(e.absolute)));
          this[pCe](a, e);
        }
        let [s] = e.absolute === this.cwd ? [] : FCe(() => (e => {
          if (!LCe) return wNe.unlinkSync(e);
          let a = e + ".DELETE." + (0, gfe.randomBytes)(16).toString("hex");
          wNe.renameSync(e, a), wNe.unlinkSync(a);
        })(String(e.absolute)));
        this[pCe](s, e);
      }
      [_Ce](e, a) {
        let n,
          s = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
          o = s => {
            let o;
            try {
              wNe.closeSync(n);
            } catch (e) {
              o = e;
            }
            (s || o) && this[NCe](s || o, e), a();
          };
        try {
          n = wNe.openSync(String(e.absolute), WMe(e.size), s);
        } catch (e) {
          return o(e);
        }
        let r = this.transform && this.transform(e) || e;
        r !== e && (r.on("error", a => this[NCe](a, e)), e.pipe(r)), r.on("data", e => {
          try {
            wNe.writeSync(n, e, 0, e.length);
          } catch (e) {
            o(e);
          }
        }), r.on("end", () => {
          let a = null;
          if (e.mtime && !this.noMtime) {
            let s = e.atime || new Date(),
              o = e.mtime;
            try {
              wNe.futimesSync(n, s, o);
            } catch (n) {
              try {
                wNe.utimesSync(String(e.absolute), s, o);
              } catch {
                a = n;
              }
            }
          }
          if (this[bCe](e)) {
            let s = this[UCe](e),
              o = this[PCe](e);
            try {
              wNe.fchownSync(n, Number(s), Number(o));
            } catch (n) {
              try {
                wNe.chownSync(String(e.absolute), Number(s), Number(o));
              } catch {
                a = a || n;
              }
            }
          }
          o(a);
        });
      }
      [kCe](e, a) {
        let n = "number" == typeof e.mode ? 4095 & e.mode : this.dmode,
          s = this[ICe](String(e.absolute), n);
        if (s) return this[NCe](s, e), void a();
        if (e.mtime && !this.noMtime) try {
          wNe.utimesSync(String(e.absolute), e.atime || new Date(), e.mtime);
        } catch {}
        if (this[bCe](e)) try {
          wNe.chownSync(String(e.absolute), Number(this[UCe](e)), Number(this[PCe](e)));
        } catch {}
        a(), e.resume();
      }
      [ICe](e, a) {
        try {
          return oCe(Fhe(e), {
            uid: this.uid,
            gid: this.gid,
            processUid: this.processUid,
            processGid: this.processGid,
            umask: this.processUmask,
            preserve: this.preservePaths,
            unlink: this.unlink,
            cwd: this.cwd,
            mode: a
          });
        } catch (e) {
          return e;
        }
      }
      [vCe](e, a, n, s, o) {
        if (this.preservePaths || 0 === n.length) return s();
        let r = a;
        for (let e of n) {
          r = BNe.resolve(r, e);
          let [t, i] = FCe(() => wNe.lstatSync(r));
          if (t) return s();
          if (i.isSymbolicLink()) return o(new eCe(r, BNe.resolve(a, n.join("/"))));
        }
        s();
      }
      [uCe](e, a, n, s) {
        let o = `${n}Sync`;
        try {
          wNe[o](a, String(e.absolute)), s(), e.resume();
        } catch (a) {
          return this[NCe](a, e);
        }
      }
    },
    qCe = VOe(e => {
      let a = new BCe(e),
        n = e.file,
        s = wNe.statSync(n),
        o = e.maxReadSize || 16777216;
      new GOe(n, {
        readSize: o,
        size: s.size
      }).pipe(a);
    }, (e, a) => {
      let n = new wCe(e),
        s = e.maxReadSize || 16777216,
        o = e.file;
      return new Promise((e, a) => {
        n.on("error", a), n.on("close", e), wNe.stat(o, (e, r) => {
          if (e) a(e);else {
            let e = new LOe(o, {
              readSize: s,
              size: r.size
            });
            e.on("error", a), e.pipe(n);
          }
        });
      });
    }, e => new BCe(e), e => new wCe(e), (e, a) => {
      a?.length && OAe(e, a);
    }),
    xCe = (e, a, n, s, o) => {
      let r = new FOe(e.file, {
        fd: s,
        start: n
      });
      a.pipe(r), VCe(a, o);
    },
    VCe = (e, a) => {
      a.forEach(a => {
        "@" === a.charAt(0) ? hAe({
          file: BNe.resolve(e.cwd, a.slice(1)),
          sync: !0,
          noResume: !0,
          onReadEntry: a => e.add(a)
        }) : e.add(a);
      }), e.end();
    },
    KCe = async (e, a) => {
      for (let n of a) "@" === n.charAt(0) ? await hAe({
        file: BNe.resolve(String(e.cwd), n.slice(1)),
        noResume: !0,
        onReadEntry: a => e.add(a)
      }) : e.add(n);
      e.end();
    },
    YCe = VOe((e, a) => {
      let n,
        s,
        o = new LMe(e),
        r = !0;
      try {
        try {
          n = wNe.openSync(e.file, "r+");
        } catch (a) {
          if ("ENOENT" !== a?.code) throw a;
          n = wNe.openSync(e.file, "w+");
        }
        let t = wNe.fstatSync(n),
          i = Buffer.alloc(512);
        e: for (s = 0; s < t.size; s += 512) {
          for (let e = 0, a = 0; e < 512; e += a) {
            if (a = wNe.readSync(n, i, e, i.length - e, s + e), 0 === s && 31 === i[0] && 139 === i[1]) throw new Error("cannot append to compressed archives");
            if (!a) break e;
          }
          let a = new vhe(i);
          if (!a.cksumValid) break;
          let o = 512 * Math.ceil((a.size || 0) / 512);
          if (s + o + 512 > t.size) break;
          s += o, e.mtimeCache && a.mtime && e.mtimeCache.set(String(a.path), a.mtime);
        }
        r = !1, xCe(e, o, s, n, a);
      } finally {
        if (r) try {
          wNe.closeSync(n);
        } catch {}
      }
    }, (e, a) => {
      a = Array.from(a);
      let n = new DMe(e);
      return new Promise((s, o) => {
        n.on("error", o);
        let r = "r+",
          t = (i, m) => i && "ENOENT" === i.code && "r+" === r ? (r = "w+", wNe.open(e.file, r, t)) : i || !m ? o(i) : void wNe.fstat(m, (r, t) => {
            if (r) return wNe.close(m, () => o(r));
            ((a, n, s) => {
              let o = (e, n) => {
                  e ? wNe.close(a, a => s(e)) : s(null, n);
                },
                r = 0;
              if (0 === n) return o(null, 0);
              let t = 0,
                i = Buffer.alloc(512),
                m = (s, l) => {
                  if (s || void 0 === l) return o(s);
                  if (t += l, t < 512 && l) return wNe.read(a, i, t, i.length - t, r + t, m);
                  if (0 === r && 31 === i[0] && 139 === i[1]) return o(new Error("cannot append to compressed archives"));
                  if (t < 512) return o(null, r);
                  let d = new vhe(i);
                  if (!d.cksumValid) return o(null, r);
                  let c = 512 * Math.ceil((d.size ?? 0) / 512);
                  if (r + c + 512 > n || (r += c + 512, r >= n)) return o(null, r);
                  e.mtimeCache && d.mtime && e.mtimeCache.set(String(d.path), d.mtime), t = 0, wNe.read(a, i, 0, 512, r, m);
                };
              wNe.read(a, i, 0, 512, r, m);
            })(m, t.size, (r, t) => {
              if (r) return o(r);
              let i = new wOe(e.file, {
                fd: m,
                start: t
              });
              n.pipe(i), i.on("error", o), i.on("close", s), KCe(n, a);
            });
          });
        wNe.open(e.file, r, t);
      });
    }, () => {
      throw new TypeError("file is required");
    }, () => {
      throw new TypeError("file is required");
    }, (e, a) => {
      if (!(e => !!e.file)(e)) throw new TypeError("file is required");
      if (e.gzip || e.brotli || e.zstd || e.file.endsWith(".br") || e.file.endsWith(".tbr")) throw new TypeError("cannot append to compressed archives");
      if (!a?.length) throw new TypeError("no paths specified to add/replace");
    }),
    jCe = (VOe(YCe.syncFile, YCe.asyncFile, YCe.syncNoFile, YCe.asyncNoFile, (e, a = []) => {
      YCe.validate?.(e, a), jCe(e);
    }), e => {
      let a = e.filter;
      e.mtimeCache || (e.mtimeCache = new Map()), e.filter = a ? (n, s) => a(n, s) && !((e.mtimeCache?.get(n) ?? s.mtime ?? 0) > (s.mtime ?? 0)) : (a, n) => !((e.mtimeCache?.get(a) ?? n.mtime ?? 0) > (n.mtime ?? 0));
    });