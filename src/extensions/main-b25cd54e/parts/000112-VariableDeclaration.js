var _he = e => ghe.has(e),
    khe = e => Ehe.has(e),
    uhe = new Set(["0", "", "1", "2", "3", "4", "5", "6", "7", "D"]),
    ghe = new Map([["0", "File"], ["", "OldFile"], ["1", "Link"], ["2", "SymbolicLink"], ["3", "CharacterDevice"], ["4", "BlockDevice"], ["5", "Directory"], ["6", "FIFO"], ["7", "ContiguousFile"], ["g", "GlobalExtendedHeader"], ["x", "ExtendedHeader"], ["A", "SolarisACL"], ["D", "GNUDumpDir"], ["I", "Inode"], ["K", "NextFileHasLongLinkpath"], ["L", "NextFileHasLongPath"], ["M", "ContinuationFile"], ["N", "OldGnuLongPath"], ["S", "SparseFile"], ["V", "TapeVolumeHeader"], ["X", "OldExtendedHeader"]]),
    Ehe = new Map(Array.from(ghe).map(e => [e[1], e[0]])),
    vhe = class {
      cksumValid = !1;
      needPax = !1;
      nullBlock = !1;
      block;
      path;
      mode;
      uid;
      gid;
      size;
      cksum;
      #e = "Unsupported";
      linkpath;
      uname;
      gname;
      devmaj = 0;
      devmin = 0;
      atime;
      ctime;
      mtime;
      charset;
      comment;
      constructor(e, a = 0, n, s) {
        Buffer.isBuffer(e) ? this.decode(e, a || 0, n, s) : e && this.#a(e);
      }
      decode(e, a, n, s) {
        if (a || (a = 0), !(e && e.length >= a + 512)) throw new Error("need 512 bytes for header");
        let o = She(e, a + 156, 1),
          r = uhe.has(o),
          t = r ? n : void 0,
          i = r ? s : void 0;
        if (this.path = t?.path ?? She(e, a, 100), this.mode = t?.mode ?? i?.mode ?? Nhe(e, a + 100, 8), this.uid = t?.uid ?? i?.uid ?? Nhe(e, a + 108, 8), this.gid = t?.gid ?? i?.gid ?? Nhe(e, a + 116, 8), this.size = void 0 === (m = t?.size ?? i?.size ?? Nhe(e, a + 124, 12)) || m < 0 ? void 0 : m, this.mtime = t?.mtime ?? i?.mtime ?? Rhe(e, a + 136, 12), this.cksum = Nhe(e, a + 148, 12), i && this.#a(i, !0), t && this.#a(t), _he(o) && (this.#e = o || "0"), "0" === this.#e && "/" === this.path.slice(-1) && (this.#e = "5"), "5" === this.#e && (this.size = 0), this.linkpath = She(e, a + 157, 100), "ustar\x0000" === e.subarray(a + 257, a + 265).toString()) if (this.uname = t?.uname ?? i?.uname ?? She(e, a + 265, 32), this.gname = t?.gname ?? i?.gname ?? She(e, a + 297, 32), this.devmaj = t?.devmaj ?? i?.devmaj ?? Nhe(e, a + 329, 8) ?? 0, this.devmin = t?.devmin ?? i?.devmin ?? Nhe(e, a + 337, 8) ?? 0, 0 !== e[a + 475]) {
          let n = She(e, a + 345, 155);
          this.path = n + "/" + this.path;
        } else {
          let o = She(e, a + 345, 130);
          o && (this.path = o + "/" + this.path), this.atime = n?.atime ?? s?.atime ?? Rhe(e, a + 476, 12), this.ctime = n?.ctime ?? s?.ctime ?? Rhe(e, a + 488, 12);
        }
        var m;
        let l = 256;
        for (let n = a; n < a + 148; n++) l += e[n];
        for (let n = a + 156; n < a + 512; n++) l += e[n];
        this.cksumValid = l === this.cksum, void 0 === this.cksum && 256 === l && (this.nullBlock = !0);
      }
      #a(e, a = !1) {
        Object.assign(this, Object.fromEntries(Object.entries(e).filter(([e, n]) => !(null == n || "size" === e && Number(n) < 0 || "path" === e && a || "linkpath" === e && a || "global" === e))));
      }
      encode(e, a = 0) {
        if (e || (e = this.block = Buffer.alloc(512)), "Unsupported" === this.#e && (this.#e = "0"), !(e.length >= a + 512)) throw new Error("need 512 bytes for header");
        let n = this.ctime || this.atime ? 130 : 155,
          s = yhe(this.path || "", n),
          o = s[0],
          r = s[1];
        this.needPax = !!s[2], this.needPax = Phe(e, a, 100, o) || this.needPax, this.needPax = hhe(e, a + 100, 8, this.mode) || this.needPax, this.needPax = hhe(e, a + 108, 8, this.uid) || this.needPax, this.needPax = hhe(e, a + 116, 8, this.gid) || this.needPax, this.needPax = hhe(e, a + 124, 12, this.size) || this.needPax, this.needPax = bhe(e, a + 136, 12, this.mtime) || this.needPax, e[a + 156] = Number(this.#e.codePointAt(0)), this.needPax = Phe(e, a + 157, 100, this.linkpath) || this.needPax, e.write("ustar\x0000", a + 257, 8), this.needPax = Phe(e, a + 265, 32, this.uname) || this.needPax, this.needPax = Phe(e, a + 297, 32, this.gname) || this.needPax, this.needPax = hhe(e, a + 329, 8, this.devmaj) || this.needPax, this.needPax = hhe(e, a + 337, 8, this.devmin) || this.needPax, this.needPax = Phe(e, a + 345, n, r) || this.needPax, 0 !== e[a + 475] ? this.needPax = Phe(e, a + 345, 155, r) || this.needPax : (this.needPax = Phe(e, a + 345, 130, r) || this.needPax, this.needPax = bhe(e, a + 476, 12, this.atime) || this.needPax, this.needPax = bhe(e, a + 488, 12, this.ctime) || this.needPax);
        let t = 256;
        for (let n = a; n < a + 148; n++) t += e[n];
        for (let n = a + 156; n < a + 512; n++) t += e[n];
        return this.cksum = t, hhe(e, a + 148, 8, this.cksum), this.cksumValid = !0, this.needPax;
      }
      get type() {
        return "Unsupported" === this.#e ? this.#e : ghe.get(this.#e);
      }
      get typeKey() {
        return this.#e;
      }
      set type(e) {
        let a = String(Ehe.get(e));
        if (_he(a) || "Unsupported" === a) this.#e = a;else {
          if (!_he(e)) throw new TypeError("invalid entry type: " + e);
          this.#e = e;
        }
      }
    },
    yhe = (e, a) => {
      let n,
        s = e,
        o = "",
        r = BNe.posix.parse(e).root || ".";
      if (Buffer.byteLength(s) < 100) n = [s, o, !1];else {
        o = BNe.posix.dirname(s), s = BNe.posix.basename(s);
        do {
          Buffer.byteLength(s) <= 100 && Buffer.byteLength(o) <= a ? n = [s, o, !1] : Buffer.byteLength(s) > 100 && Buffer.byteLength(o) <= a ? n = [s.slice(0, 99), o, !0] : (s = BNe.posix.join(BNe.posix.basename(o), s), o = BNe.posix.dirname(o));
        } while (o !== r && void 0 === n);
        n || (n = [e.slice(0, 99), "", !0]);
      }
      return n;
    },
    She = (e, a, n) => e.subarray(a, a + n).toString("utf8").replace(/\0.*/, ""),
    Rhe = (e, a, n) => Ihe(Nhe(e, a, n)),
    Ihe = e => void 0 === e ? void 0 : new Date(1e3 * e),
    Nhe = (e, a, n) => 128 & Number(e[a]) ? (e => {
      let a = e[0],
        n = 128 === a ? che(e.subarray(1, e.length)) : 255 === a ? dhe(e) : null;
      if (null === n) throw Error("invalid base256 encoding");
      if (!Number.isSafeInteger(n)) throw Error("parsed number outside of javascript safe integer range");
      return n;
    })(e.subarray(a, a + n)) : fhe(e, a, n),
    fhe = (e, a, n) => (e => isNaN(e) ? void 0 : e)(parseInt(e.subarray(a, a + n).toString("utf8").replace(/\0.*$/, "").trim(), 8)),
    Ohe = {
      12: 8589934591,
      8: 2097151
    },
    hhe = (e, a, n, s) => void 0 !== s && (s > Ohe[n] || s < 0 ? (((e, a) => {
      if (!Number.isSafeInteger(e)) throw Error("cannot encode number outside of javascript safe integer range");
      e < 0 ? lhe(e, a) : mhe(e, a);
    })(s, e.subarray(a, a + n)), !0) : (Ahe(e, a, n, s), !1)),
    Ahe = (e, a, n, s) => e.write(Mhe(s, n), a, n, "ascii"),
    Mhe = (e, a) => Che(Math.floor(e).toString(8), a),
    Che = (e, a) => (e.length === a - 1 ? e : new Array(a - e.length - 1).join("0") + e + " ") + "\0",
    bhe = (e, a, n, s) => void 0 !== s && hhe(e, a, n, s.getTime() / 1e3),
    Uhe = new Array(156).join("\0"),
    Phe = (e, a, n, s) => void 0 !== s && (e.write(s + Uhe, a, n, "utf8"), s.length !== Buffer.byteLength(s) || s.length > n),
    Dhe = class e {
      atime;
      mtime;
      ctime;
      charset;
      comment;
      gid;
      uid;
      gname;
      uname;
      linkpath;
      dev;
      ino;
      nlink;
      path;
      size;
      mode;
      global;
      constructor(e, a = !1) {
        this.atime = e.atime, this.charset = e.charset, this.comment = e.comment, this.ctime = e.ctime, this.dev = e.dev, this.gid = e.gid, this.global = a, this.gname = e.gname, this.ino = e.ino, this.linkpath = e.linkpath, this.mtime = e.mtime, this.nlink = e.nlink, this.path = e.path, this.size = e.size, this.uid = e.uid, this.uname = e.uname;
      }
      encode() {
        let e = this.encodeBody();
        if ("" === e) return Buffer.allocUnsafe(0);
        let a = Buffer.byteLength(e),
          n = 512 * Math.ceil(1 + a / 512),
          s = Buffer.allocUnsafe(n);
        for (let e = 0; e < 512; e++) s[e] = 0;
        new vhe({
          path: ("PaxHeader/" + (0, BNe.basename)(this.path ?? "")).slice(0, 99),
          mode: this.mode || 420,
          uid: this.uid,
          gid: this.gid,
          size: a,
          mtime: this.mtime,
          type: this.global ? "GlobalExtendedHeader" : "ExtendedHeader",
          linkpath: "",
          uname: this.uname || "",
          gname: this.gname || "",
          devmaj: 0,
          devmin: 0,
          atime: this.atime,
          ctime: this.ctime
        }).encode(s), s.write(e, 512, a, "utf8");
        for (let e = a + 512; e < s.length; e++) s[e] = 0;
        return s;
      }
      encodeBody() {
        return this.encodeField("path") + this.encodeField("ctime") + this.encodeField("atime") + this.encodeField("dev") + this.encodeField("ino") + this.encodeField("nlink") + this.encodeField("charset") + this.encodeField("comment") + this.encodeField("gid") + this.encodeField("gname") + this.encodeField("linkpath") + this.encodeField("mtime") + this.encodeField("size") + this.encodeField("uid") + this.encodeField("uname");
      }
      encodeField(e) {
        if (void 0 === this[e]) return "";
        let a = this[e],
          n = " " + ("dev" === e || "ino" === e || "nlink" === e ? "SCHILY." : "") + e + "=" + (a instanceof Date ? a.getTime() / 1e3 : a) + "\n",
          s = Buffer.byteLength(n),
          o = Math.floor(Math.log(s) / Math.log(10)) + 1;
        return s + o >= Math.pow(10, o) && (o += 1), o + s + n;
      }
      static parse(a, n, s = !1) {
        return new e(Lhe(Ghe(a), n), s);
      }
    },
    Lhe = (e, a) => a ? Object.assign({}, a, e) : e,
    Ghe = e => e.replace(/\n$/, "").split("\n").reduce(whe, Object.create(null)),
    whe = (e, a) => {
      let n = parseInt(a, 10);
      if (n !== Buffer.byteLength(a) + 1) return e;
      let s = (a = a.slice((n + " ").length)).split("="),
        o = s.shift();
      if (!o) return e;
      let r = o.replace(/^SCHILY\.(dev|ino|nlink)/, "$1"),
        t = s.join("=").replace(/\0.*/, "");
      switch (r) {
        case "path":
        case "linkpath":
        case "type":
        case "charset":
        case "comment":
        case "gname":
        case "uname":
          e[r] = t;
          break;
        case "ctime":
        case "atime":
        case "mtime":
          e[r] = new Date(1e3 * Number(t));
          break;
        case "size":
          let a = +t;
          a >= 0 && (e[r] = a);
          break;
        case "gid":
        case "uid":
        case "dev":
        case "ino":
        case "nlink":
        case "mode":
          e[r] = +t;
      }
      return e;
    },
    Fhe = "win32" !== (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform) ? e => String(e) : e => String(e).replaceAll(/\\/g, "/"),
    Bhe = class extends rOe {
      extended;
      globalExtended;
      header;
      startBlockSize;
      blockRemain;
      remain;
      type;
      meta = !1;
      ignore = !1;
      path;
      mode;
      uid;
      gid;
      uname;
      gname;
      size = 0;
      mtime;
      atime;
      ctime;
      linkpath;
      dev;
      ino;
      nlink;
      invalid = !1;
      absolute;
      unsupported = !1;
      constructor(e, a, n) {
        switch (super({}), this.pause(), this.extended = a, this.globalExtended = n, this.header = e, this.remain = e.size ?? 0, this.startBlockSize = 512 * Math.ceil(this.remain / 512), this.blockRemain = this.startBlockSize, this.type = e.type, this.type) {
          case "File":
          case "OldFile":
          case "Link":
          case "SymbolicLink":
          case "CharacterDevice":
          case "BlockDevice":
          case "Directory":
          case "FIFO":
          case "ContiguousFile":
          case "GNUDumpDir":
            break;
          case "NextFileHasLongLinkpath":
          case "NextFileHasLongPath":
          case "OldGnuLongPath":
          case "GlobalExtendedHeader":
          case "ExtendedHeader":
          case "OldExtendedHeader":
            this.meta = !0;
            break;
          default:
            this.ignore = !0;
        }
        if (!e.path) throw new Error("no path provided for tar.ReadEntry");
        this.path = Fhe(e.path), this.mode = e.mode, this.mode && (this.mode = 4095 & this.mode), this.uid = e.uid, this.gid = e.gid, this.uname = e.uname, this.gname = e.gname, this.size = this.remain, this.mtime = e.mtime, this.atime = e.atime, this.ctime = e.ctime, this.linkpath = e.linkpath ? Fhe(e.linkpath) : void 0, this.uname = e.uname, this.gname = e.gname, a && this.#e(a), n && this.#e(n, !0);
      }
      write(e) {
        let a = e.length;
        if (a > this.blockRemain) throw new Error("writing more to entry than is appropriate");
        let n = this.remain,
          s = this.blockRemain;
        return this.remain = Math.max(0, n - a), this.blockRemain = Math.max(0, s - a), !!this.ignore || (n >= a ? super.write(e) : super.write(e.subarray(0, n)));
      }
      #e(e, a = !1) {
        e.path && (e.path = Fhe(e.path)), e.linkpath && (e.linkpath = Fhe(e.linkpath)), Object.assign(this, Object.fromEntries(Object.entries(e).filter(([e, n]) => !(null == n || "path" === e && a))));
      }
    },
    qhe = (e, a, n, s = {}) => {
      e.file && (s.file = e.file), e.cwd && (s.cwd = e.cwd), s.code = n instanceof Error && n.code || a, s.tarCode = a, e.strict || !1 === s.recoverable ? n instanceof Error ? e.emit("error", Object.assign(n, s)) : e.emit("error", Object.assign(new Error(`${a}: ${n}`), s)) : (n instanceof Error && (s = Object.assign(n, s), n = n.message), e.emit("warn", a, n, s));
    },
    xhe = Buffer.from([31, 139]),
    Vhe = Buffer.from([40, 181, 47, 253]),
    Khe = Math.max(xhe.length, Vhe.length),
    Yhe = Symbol("state"),
    jhe = Symbol("writeEntry"),
    Whe = Symbol("readEntry"),
    Hhe = Symbol("nextEntry"),
    Jhe = Symbol("processEntry"),
    zhe = Symbol("extendedHeader"),
    Xhe = Symbol("globalExtendedHeader"),
    $he = Symbol("meta"),
    Qhe = Symbol("emitMeta"),
    Zhe = Symbol("buffer"),
    eAe = Symbol("queue"),
    aAe = Symbol("ended"),
    nAe = Symbol("emittedEnd"),
    sAe = Symbol("emit"),
    oAe = Symbol("unzip"),
    rAe = Symbol("consumeChunk"),
    tAe = Symbol("consumeChunkSub"),
    iAe = Symbol("consumeBody"),
    mAe = Symbol("consumeMeta"),
    lAe = Symbol("consumeHeader"),
    dAe = Symbol("consuming"),
    cAe = Symbol("bufferConcat"),
    TAe = Symbol("maybeEnd"),
    pAe = Symbol("writing"),
    _Ae = Symbol("aborted"),
    kAe = Symbol("onDone"),
    uAe = Symbol("sawValidEntry"),
    gAe = Symbol("sawNullBlock"),
    EAe = Symbol("sawEOF"),
    vAe = Symbol("closeStream"),
    yAe = Symbol("compressedBytesRead"),
    SAe = Symbol("decompressedBytesRead"),
    RAe = Symbol("checkDecompressionRatio"),
    IAe = () => !0,
    NAe = class extends tfe.EventEmitter {
      file;
      strict;
      maxMetaEntrySize;
      filter;
      brotli;
      zstd;
      maxDecompressionRatio;
      writable = !0;
      readable = !1;
      [eAe] = [];
      [Zhe];
      [Whe];
      [jhe];
      [Yhe] = "begin";
      [$he] = "";
      [zhe];
      [Xhe];
      [aAe] = !1;
      [oAe];
      [_Ae] = !1;
      [uAe];
      [gAe] = !1;
      [EAe] = !1;
      [pAe] = !1;
      [dAe] = !1;
      [nAe] = !1;
      [yAe] = 0;
      [SAe] = 0;
      constructor(e = {}) {
        super(), this.file = e.file || "", this.on(kAe, () => {
          ("begin" === this[Yhe] || !1 === this[uAe]) && this.warn("TAR_BAD_ARCHIVE", "Unrecognized archive format");
        }), e.ondone ? this.on(kAe, e.ondone) : this.on(kAe, () => {
          this.emit("prefinish"), this.emit("finish"), this.emit("end");
        }), this.strict = !!e.strict, this.maxDecompressionRatio = "number" == typeof e.maxDecompressionRatio ? e.maxDecompressionRatio : 1e3, this.maxMetaEntrySize = e.maxMetaEntrySize || 1048576, this.filter = "function" == typeof e.filter ? e.filter : IAe;
        let a = e.file && (e.file.endsWith(".tar.br") || e.file.endsWith(".tbr"));
        this.brotli = e.gzip || e.zstd || void 0 === e.brotli ? !!a && void 0 : e.brotli;
        let n = e.file && (e.file.endsWith(".tar.zst") || e.file.endsWith(".tzst"));
        this.zstd = e.gzip || e.brotli || void 0 === e.zstd ? !!n || void 0 : e.zstd, this.on("end", () => this[vAe]()), "function" == typeof e.onwarn && this.on("warn", e.onwarn), "function" == typeof e.onReadEntry && this.on("entry", e.onReadEntry);
      }
      warn(e, a, n = {}) {
        qhe(this, e, a, n);
      }
      [lAe](e, a) {
        let n;
        void 0 === this[uAe] && (this[uAe] = !1);
        try {
          n = new vhe(e, a, this[zhe], this[Xhe]);
        } catch (e) {
          return this.warn("TAR_ENTRY_INVALID", e);
        }
        if (n.nullBlock) this[gAe] ? (this[EAe] = !0, "begin" === this[Yhe] && (this[Yhe] = "header"), this[sAe]("eof")) : (this[gAe] = !0, this[sAe]("nullBlock"));else if (this[gAe] = !1, n.cksumValid) {
          if (n.path) {
            let e = n.type;
            if (/^(Symbolic)?Link$/.test(e) && !n.linkpath) this.warn("TAR_ENTRY_INVALID", "linkpath required", {
              header: n
            });else if (/^(Symbolic)?Link$/.test(e) || /^(Global)?ExtendedHeader$/.test(e) || !n.linkpath) {
              let e = this[jhe] = new Bhe(n, this[zhe], this[Xhe]);
              if (!this[uAe]) if (e.remain) {
                let a = () => {
                  e.invalid || (this[uAe] = !0);
                };
                e.on("end", a);
              } else this[uAe] = !0;
              e.meta ? e.size > this.maxMetaEntrySize ? (e.ignore = !0, this[sAe]("ignoredEntry", e), this[Yhe] = "ignore", e.resume()) : e.size > 0 && (this[$he] = "", e.on("data", e => this[$he] += e), this[Yhe] = "meta") : (this[zhe] = void 0, e.ignore = e.ignore || !this.filter(e.path, e), e.ignore ? (this[sAe]("ignoredEntry", e), this[Yhe] = e.remain ? "ignore" : "header", e.resume()) : (e.remain ? this[Yhe] = "body" : (this[Yhe] = "header", e.end()), this[Whe] ? this[eAe].push(e) : (this[eAe].push(e), this[Hhe]())));
            } else this.warn("TAR_ENTRY_INVALID", "linkpath forbidden", {
              header: n
            });
          } else this.warn("TAR_ENTRY_INVALID", "path is required", {
            header: n
          });
        } else this.warn("TAR_ENTRY_INVALID", "checksum failure", {
          header: n
        });
      }
      [vAe]() {
        queueMicrotask(() => this.emit("close"));
      }
      [Jhe](e) {
        let a = !0;
        if (e) {
          if (Array.isArray(e)) {
            let [a, ...n] = e;
            this.emit(a, ...n);
          } else this[Whe] = e, this.emit("entry", e), e.emittedEnd || (e.on("end", () => this[Hhe]()), a = !1);
        } else this[Whe] = void 0, a = !1;
        return a;
      }
      [Hhe]() {
        do {} while (this[Jhe](this[eAe].shift()));
        if (0 === this[eAe].length) {
          let e = this[Whe];
          !e || e.flowing || e.size === e.remain ? this[pAe] || this.emit("drain") : e.once("drain", () => this.emit("drain"));
        }
      }
      [iAe](e, a) {
        let n = this[jhe];
        if (!n) throw new Error("attempt to consume body without entry??");
        let s = n.blockRemain ?? 0,
          o = s >= e.length && 0 === a ? e : e.subarray(a, a + s);
        return n.write(o), n.blockRemain || (this[Yhe] = "header", this[jhe] = void 0, n.end()), o.length;
      }
      [mAe](e, a) {
        let n = this[jhe],
          s = this[iAe](e, a);
        return !this[jhe] && n && this[Qhe](n), s;
      }
      [sAe](e, a, n) {
        0 !== this[eAe].length || this[Whe] ? this[eAe].push([e, a, n]) : this.emit(e, a, n);
      }
      [Qhe](e) {
        switch (this[sAe]("meta", this[$he]), e.type) {
          case "ExtendedHeader":
          case "OldExtendedHeader":
            this[zhe] = Dhe.parse(this[$he], this[zhe], !1);
            break;
          case "GlobalExtendedHeader":
            this[Xhe] = Dhe.parse(this[$he], this[Xhe], !0);
            break;
          case "NextFileHasLongPath":
          case "OldGnuLongPath":
            {
              let e = this[zhe] ?? Object.create(null);
              this[zhe] = e, e.path = this[$he].replace(/\0.*/, "");
              break;
            }
          case "NextFileHasLongLinkpath":
            {
              let e = this[zhe] || Object.create(null);
              this[zhe] = e, e.linkpath = this[$he].replace(/\0.*/, "");
              break;
            }
          default:
            throw new Error("unknown meta: " + e.type);
        }
      }
      abort(e) {
        if (!this[_Ae]) {
          if (this[oAe]) {
            let e = this[oAe];
            e.write = () => !0, e.end = () => e, e.emit = () => !1, e.destroy?.();
          }
          this[_Ae] = !0, this.emit("abort", e), this.warn("TAR_ABORT", e, {
            recoverable: !1
          });
        }
      }
      [RAe](e) {
        this[SAe] += e.length;
        let a = this[SAe] / this[yAe];
        return !(a > this.maxDecompressionRatio) || (this.abort(new Error(`max decompression ratio exceeded: ${a.toFixed(2)} > ${this.maxDecompressionRatio}`)), !1);
      }
      write(e, a, n) {
        if ("function" == typeof a && (n = a, a = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof a ? a : "utf8")), this[_Ae]) return n?.(), !1;
        if ((void 0 === this[oAe] || void 0 === this.brotli && !1 === this[oAe]) && e) {
          if (this[Zhe] && (e = Buffer.concat([this[Zhe], e]), this[Zhe] = void 0), e.length < Khe) return this[Zhe] = e, n?.(), !0;
          for (let a = 0; void 0 === this[oAe] && a < xhe.length; a++) e[a] !== xhe[a] && (this[oAe] = !1);
          let a = !1;
          if (!1 === this[oAe] && !1 !== this.zstd) {
            a = !0;
            for (let n = 0; n < Vhe.length; n++) if (e[n] !== Vhe[n]) {
              a = !1;
              break;
            }
          }
          let s = void 0 === this.brotli && !a;
          if (!1 === this[oAe] && s) if (e.length < 512) {
            if (!this[aAe]) return this[Zhe] = e, n?.(), !0;
            this.brotli = !0;
          } else try {
            new vhe(e.subarray(0, 512)), this.brotli = !1;
          } catch {
            this.brotli = !0;
          }
          if (void 0 === this[oAe] || !1 === this[oAe] && (this.brotli || a)) {
            let s = this[aAe];
            this[aAe] = !1, this[oAe] = void 0 === this[oAe] ? new ahe({}) : a ? new ihe({}) : new ohe({}), this[oAe].on("data", e => {
              this[RAe](e) && this[rAe](e);
            }), this[oAe].on("error", e => {
              this[_Ae] || this.abort(e);
            }), this[oAe].on("end", () => {
              this[aAe] = !0, this[rAe]();
            }), this[pAe] = !0, this[yAe] += e.length;
            let o = !!this[oAe][s ? "end" : "write"](e);
            return this[pAe] = !1, n?.(), o;
          }
        }
        this[pAe] = !0, this[oAe] ? (this[yAe] += e.length, this[oAe].write(e)) : this[rAe](e), this[pAe] = !1;
        let s = !(this[eAe].length > 0) && (!this[Whe] || this[Whe].flowing);
        return !s && 0 === this[eAe].length && this[Whe]?.once("drain", () => this.emit("drain")), n?.(), s;
      }
      [cAe](e) {
        e && !this[_Ae] && (this[Zhe] = this[Zhe] ? Buffer.concat([this[Zhe], e]) : e);
      }
      [TAe]() {
        if (this[aAe] && !this[nAe] && !this[_Ae] && !this[dAe]) {
          this[nAe] = !0;
          let e = this[jhe];
          if (e?.blockRemain) {
            let a = this[Zhe] ? this[Zhe].length : 0;
            this.warn("TAR_BAD_ARCHIVE", `Truncated input (needed ${e.blockRemain} more bytes, only ${a} available)`, {
              entry: e
            }), this[Zhe] && e.write(this[Zhe]), e.end();
          }
          this[sAe](kAe);
        }
      }
      [rAe](e) {
        if (this[dAe] && e) this[cAe](e);else if (e || this[Zhe]) {
          if (e) {
            if (this[dAe] = !0, this[Zhe]) {
              this[cAe](e);
              let a = this[Zhe];
              this[Zhe] = void 0, this[tAe](a);
            } else this[tAe](e);
            for (; this[Zhe] && this[Zhe]?.length >= 512 && !this[_Ae] && !this[EAe];) {
              let e = this[Zhe];
              this[Zhe] = void 0, this[tAe](e);
            }
            this[dAe] = !1;
          }
        } else this[TAe]();
        (!this[Zhe] || this[aAe]) && this[TAe]();
      }
      [tAe](e) {
        let a = 0,
          n = e.length;
        for (; a + 512 <= n && !this[_Ae] && !this[EAe];) switch (this[Yhe]) {
          case "begin":
          case "header":
            this[lAe](e, a), a += 512;
            break;
          case "ignore":
          case "body":
            a += this[iAe](e, a);
            break;
          case "meta":
            a += this[mAe](e, a);
            break;
          default:
            throw new Error("invalid state: " + this[Yhe]);
        }
        a < n && (this[Zhe] = this[Zhe] ? Buffer.concat([e.subarray(a), this[Zhe]]) : e.subarray(a));
      }
      end(e, a, n) {
        return "function" == typeof e && (n = e, a = void 0, e = void 0), "function" == typeof a && (n = a, a = void 0), "string" == typeof e && (e = Buffer.from(e, a)), n && this.once("finish", n), this[_Ae] || (this[oAe] ? (e && (this[yAe] += e.length, this[oAe].write(e)), this[oAe].end()) : (this[aAe] = !0, (void 0 === this.brotli || void 0 === this.zstd) && (e = e || Buffer.alloc(0)), e && this.write(e), this[TAe]())), this;
      }
    },
    fAe = e => {
      let a = e.length - 1,
        n = -1;
      for (; a > -1 && "/" === e.charAt(a);) n = a, a--;
      return -1 === n ? e : e.slice(0, n);
    },
    OAe = (e, a) => {
      let n = new Map(a.map(e => [fAe(e), !0])),
        s = e.filter,
        o = (e, a = "", s = 0) => {
          if (s >= 100) return n.set(e, !1), !1;
          let r,
            t = a || (0, cfe.parse)(e).root || ".";
          if (e === t) r = !1;else {
            let a = n.get(e);
            r = void 0 !== a ? a : o((0, cfe.dirname)(e), t, s + 1);
          }
          return n.set(e, r), r;
        };
      e.filter = s ? (e, a) => s(e, a) && o(fAe(e)) : e => o(fAe(e));
    },
    hAe = VOe(e => {
      let a,
        n = new NAe(e),
        s = e.file;
      try {
        a = wNe.openSync(s, "r");
        let o = wNe.fstatSync(a),
          r = e.maxReadSize || 16777216;
        if (o.size < r) {
          let e = Buffer.allocUnsafe(o.size),
            s = wNe.readSync(a, e, 0, o.size, 0);
          n.end(s === e.byteLength ? e : e.subarray(0, s));
        } else {
          let e = 0,
            s = Buffer.allocUnsafe(r);
          for (; e < o.size;) {
            let o = wNe.readSync(a, s, 0, r, e);
            if (0 === o) break;
            e += o, n.write(s.subarray(0, o));
          }
          n.end();
        }
      } finally {
        if ("number" == typeof a) try {
          wNe.closeSync(a);
        } catch {}
      }
    }, (e, a) => {
      let n = new NAe(e),
        s = e.maxReadSize || 16777216,
        o = e.file;
      return new Promise((e, a) => {
        n.on("error", a), n.on("end", e), wNe.stat(o, (e, r) => {
          if (e) a(e);else {
            let e = new LOe(o, {
              readSize: s,
              size: r.size
            });
            e.on("error", a), e.pipe(n);
          }
        });
      });
    }, e => new NAe(e), e => new NAe(e), (e, a) => {
      a?.length && OAe(e, a), e.noResume || (e => {
        let a = e.onReadEntry;
        e.onReadEntry = a ? e => {
          a(e), e.resume();
        } : e => e.resume();
      })(e);
    }),
    AAe = (e, a, n) => (e &= 4095, n && (e = -19 & e | 384), a && (256 & e && (e |= 64), 32 & e && (e |= 8), 4 & e && (e |= 1)), e),
    {
      isAbsolute: MAe,
      parse: CAe
    } = BNe.win32,
    bAe = e => {
      let a = "",
        n = CAe(e);
      for (; MAe(e) || n.root;) {
        let s = "/" === e.charAt(0) && "//?/" !== e.slice(0, 4) ? "/" : n.root;
        e = e.slice(s.length), a += s, n = CAe(e);
      }
      return [a, e];
    },
    UAe = ["|", "<", ">", "?", ":"],
    PAe = UAe.map(e => String.fromCodePoint(61440 + Number(e.codePointAt(0)))),
    DAe = new Map(UAe.map((e, a) => [e, PAe[a]])),
    LAe = new Map(PAe.map((e, a) => [e, UAe[a]])),
    GAe = e => UAe.reduce((e, a) => e.split(a).join(DAe.get(a)), e),
    wAe = (e, a) => a ? (e = Fhe(e).replace(/^\.(\/|$)/, ""), fAe(a) + "/" + e) : Fhe(e),
    FAe = Symbol("process"),
    BAe = Symbol("file"),
    qAe = Symbol("directory"),
    xAe = Symbol("symlink"),
    VAe = Symbol("hardlink"),
    KAe = Symbol("header"),
    YAe = Symbol("read"),
    jAe = Symbol("lstat"),
    WAe = Symbol("onlstat"),
    HAe = Symbol("onread"),
    JAe = Symbol("onreadlink"),
    zAe = Symbol("openfile"),
    XAe = Symbol("onopenfile"),
    $Ae = Symbol("close"),
    QAe = Symbol("mode"),
    ZAe = Symbol("awaitDrain"),
    eMe = Symbol("ondrain"),
    aMe = Symbol("prefix"),
    nMe = class extends rOe {
      path;
      portable;
      myuid = process.getuid && process.getuid() || 0;
      myuser = process.env.USER || "";
      maxReadSize;
      linkCache;
      statCache;
      preservePaths;
      cwd;
      strict;
      mtime;
      noPax;
      noMtime;
      prefix;
      fd;
      blockLen = 0;
      blockRemain = 0;
      buf;
      pos = 0;
      remain = 0;
      length = 0;
      offset = 0;
      win32;
      absolute;
      header;
      type;
      linkpath;
      stat;
      onWriteEntry;
      #e = !1;
      constructor(e, a = {}) {
        let n = xOe(a);
        super(), this.path = Fhe(e), this.portable = !!n.portable, this.maxReadSize = n.maxReadSize || 16777216, this.linkCache = n.linkCache || new Map(), this.statCache = n.statCache || new Map(), this.preservePaths = !!n.preservePaths, this.cwd = Fhe(n.cwd || process.cwd()), this.strict = !!n.strict, this.noPax = !!n.noPax, this.noMtime = !!n.noMtime, this.mtime = n.mtime, this.prefix = n.prefix ? Fhe(n.prefix) : void 0, this.onWriteEntry = n.onWriteEntry, "function" == typeof n.onwarn && this.on("warn", n.onwarn);
        let s = !1;
        if (!this.preservePaths) {
          let [e, a] = bAe(this.path);
          e && "string" == typeof a && (this.path = a, s = e);
        }
        var o;
        this.win32 = !!n.win32 || "win32" === process.platform, this.win32 && (this.path = (o = this.path.replaceAll(/\\/g, "/"), PAe.reduce((e, a) => e.split(a).join(LAe.get(a)), o)), e = e.replaceAll(/\\/g, "/")), this.absolute = Fhe(n.absolute || cfe.resolve(this.cwd, e)), "" === this.path && (this.path = "./"), s && this.warn("TAR_ENTRY_INFO", `stripping ${s} from absolute path`, {
          entry: this,
          path: s + this.path
        });
        let r = this.statCache.get(this.absolute);
        r ? this[WAe](r) : this[jAe]();
      }
      warn(e, a, n = {}) {
        return qhe(this, e, a, n);
      }
      emit(e, ...a) {
        return "error" === e && (this.#e = !0), super.emit(e, ...a);
      }
      [jAe]() {
        ife.lstat(this.absolute, (e, a) => {
          if (e) return this.emit("error", e);
          this[WAe](a);
        });
      }
      [WAe](e) {
        this.statCache.set(this.absolute, e), this.stat = e, e.isFile() || (e.size = 0), this.type = rMe(e), this.emit("stat", e), this[FAe]();
      }
      [FAe]() {
        switch (this.type) {
          case "File":
            return this[BAe]();
          case "Directory":
            return this[qAe]();
          case "SymbolicLink":
            return this[xAe]();
          default:
            return this.end();
        }
      }
      [QAe](e) {
        return AAe(e, "Directory" === this.type, this.portable);
      }
      [aMe](e) {
        return wAe(e, this.prefix);
      }
      [KAe]() {
        if (!this.stat) throw new Error("cannot write header before stat");
        "Directory" === this.type && this.portable && (this.noMtime = !0), this.onWriteEntry?.(this), this.header = new vhe({
          path: this[aMe](this.path),
          linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[aMe](this.linkpath) : this.linkpath,
          mode: this[QAe](this.stat.mode),
          uid: this.portable ? void 0 : this.stat.uid,
          gid: this.portable ? void 0 : this.stat.gid,
          size: this.stat.size,
          mtime: this.noMtime ? void 0 : this.mtime || this.stat.mtime,
          type: "Unsupported" === this.type ? void 0 : this.type,
          uname: this.portable ? void 0 : this.stat.uid === this.myuid ? this.myuser : "",
          atime: this.portable ? void 0 : this.stat.atime,
          ctime: this.portable ? void 0 : this.stat.ctime
        }), this.header.encode() && !this.noPax && super.write(new Dhe({
          atime: this.portable ? void 0 : this.header.atime,
          ctime: this.portable ? void 0 : this.header.ctime,
          gid: this.portable ? void 0 : this.header.gid,
          mtime: this.noMtime ? void 0 : this.mtime || this.header.mtime,
          path: this[aMe](this.path),
          linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[aMe](this.linkpath) : this.linkpath,
          size: this.header.size,
          uid: this.portable ? void 0 : this.header.uid,
          uname: this.portable ? void 0 : this.header.uname,
          dev: this.portable ? void 0 : this.stat.dev,
          ino: this.portable ? void 0 : this.stat.ino,
          nlink: this.portable ? void 0 : this.stat.nlink
        }).encode());
        let e = this.header?.block;
        if (!e) throw new Error("failed to encode header");
        super.write(e);
      }
      [qAe]() {
        if (!this.stat) throw new Error("cannot create directory entry without stat");
        "/" !== this.path.slice(-1) && (this.path += "/"), this.stat.size = 0, this[KAe](), this.end();
      }
      [xAe]() {
        ife.readlink(this.absolute, (e, a) => {
          if (e) return this.emit("error", e);
          this[JAe](a);
        });
      }
      [JAe](e) {
        this.linkpath = Fhe(e), this[KAe](), this.end();
      }
      [VAe](e) {
        if (!this.stat) throw new Error("cannot create link entry without stat");
        this.type = "Link", this.linkpath = Fhe(cfe.relative(this.cwd, e)), this.stat.size = 0, this[KAe](), this.end();
      }
      [BAe]() {
        if (!this.stat) throw new Error("cannot create file entry without stat");
        if (this.stat.nlink > 1) {
          let e = `${this.stat.dev}:${this.stat.ino}`,
            a = this.linkCache.get(e);
          if (0 === a?.indexOf(this.cwd)) return this[VAe](a);
          this.linkCache.set(e, this.absolute);
        }
        if (this[KAe](), 0 === this.stat.size) return this.end();
        this[zAe]();
      }
      [zAe]() {
        ife.open(this.absolute, "r", (e, a) => {
          if (e) return this.emit("error", e);
          this[XAe](a);
        });
      }
      [XAe](e) {
        if (this.fd = e, this.#e) return this[$Ae]();
        if (!this.stat) throw new Error("should stat before calling onopenfile");
        this.blockLen = 512 * Math.ceil(this.stat.size / 512), this.blockRemain = this.blockLen;
        let a = Math.min(this.blockLen, this.maxReadSize);
        this.buf = Buffer.allocUnsafe(a), this.offset = 0, this.pos = 0, this.remain = this.stat.size, this.length = this.buf.length, this[YAe]();
      }
      [YAe]() {
        let {
          fd: e,
          buf: a,
          offset: n,
          length: s,
          pos: o
        } = this;
        if (void 0 === e || void 0 === a) throw new Error("cannot read file without first opening");
        ife.read(e, a, n, s, o, (e, a) => {
          if (e) return this[$Ae](() => this.emit("error", e));
          this[HAe](a);
        });
      }
      [$Ae](e = () => {}) {
        void 0 !== this.fd && ife.close(this.fd, e);
      }
      [HAe](e) {
        if (e <= 0 && this.remain > 0) {
          let e = Object.assign(new Error("encountered unexpected EOF"), {
            path: this.absolute,
            syscall: "read",
            code: "EOF"
          });
          return this[$Ae](() => this.emit("error", e));
        }
        if (e > this.remain) {
          let e = Object.assign(new Error("did not encounter expected EOF"), {
            path: this.absolute,
            syscall: "read",
            code: "EOF"
          });
          return this[$Ae](() => this.emit("error", e));
        }
        if (!this.buf) throw new Error("should have created buffer prior to reading");
        if (e === this.remain) for (let a = e; a < this.length && e < this.blockRemain; a++) this.buf[a + this.offset] = 0, e++, this.remain++;
        let a = 0 === this.offset && e === this.buf.length ? this.buf : this.buf.subarray(this.offset, this.offset + e);
        this.write(a) ? this[eMe]() : this[ZAe](() => this[eMe]());
      }
      [ZAe](e) {
        this.once("drain", e);
      }
      write(e, a, n) {
        if ("function" == typeof a && (n = a, a = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof a ? a : "utf8")), this.blockRemain < e.length) {
          let e = Object.assign(new Error("writing more data than expected"), {
            path: this.absolute
          });
          return this.emit("error", e);
        }
        return this.remain -= e.length, this.blockRemain -= e.length, this.pos += e.length, this.offset += e.length, super.write(e, null, n);
      }
      [eMe]() {
        if (!this.remain) return this.blockRemain && super.write(Buffer.alloc(this.blockRemain)), this[$Ae](e => e ? this.emit("error", e) : this.end());
        if (!this.buf) throw new Error("buffer lost somehow in ONDRAIN");
        this.offset >= this.length && (this.buf = Buffer.allocUnsafe(Math.min(this.blockRemain, this.buf.length)), this.offset = 0), this.length = this.buf.length - this.offset, this[YAe]();
      }
    },
    sMe = class extends nMe {
      sync = !0;
      [jAe]() {
        this[WAe](ife.lstatSync(this.absolute));
      }
      [xAe]() {
        this[JAe](ife.readlinkSync(this.absolute));
      }
      [zAe]() {
        this[XAe](ife.openSync(this.absolute, "r"));
      }
      [YAe]() {
        let e = !0;
        try {
          let {
            fd: a,
            buf: n,
            offset: s,
            length: o,
            pos: r
          } = this;
          if (void 0 === a || void 0 === n) throw new Error("fd and buf must be set in READ method");
          let t = ife.readSync(a, n, s, o, r);
          this[HAe](t), e = !1;
        } finally {
          if (e) try {
            this[$Ae](() => {});
          } catch {}
        }
      }
      [ZAe](e) {
        e();
      }
      [$Ae](e = () => {}) {
        void 0 !== this.fd && ife.closeSync(this.fd), e();
      }
    },
    oMe = class extends rOe {
      blockLen = 0;
      blockRemain = 0;
      buf = 0;
      pos = 0;
      remain = 0;
      length = 0;
      preservePaths;
      portable;
      strict;
      noPax;
      noMtime;
      readEntry;
      type;
      prefix;
      path;
      mode;
      uid;
      gid;
      uname;
      gname;
      header;
      mtime;
      atime;
      ctime;
      linkpath;
      size;
      onWriteEntry;
      warn(e, a, n = {}) {
        return qhe(this, e, a, n);
      }
      constructor(e, a = {}) {
        let n = xOe(a);
        super(), this.preservePaths = !!n.preservePaths, this.portable = !!n.portable, this.strict = !!n.strict, this.noPax = !!n.noPax, this.noMtime = !!n.noMtime, this.onWriteEntry = n.onWriteEntry, this.readEntry = e;
        let {
          type: s
        } = e;
        if ("Unsupported" === s) throw new Error("writing entry that should be ignored");
        this.type = s, "Directory" === this.type && this.portable && (this.noMtime = !0), this.prefix = n.prefix, this.path = Fhe(e.path), this.mode = void 0 !== e.mode ? this[QAe](e.mode) : void 0, this.uid = this.portable ? void 0 : e.uid, this.gid = this.portable ? void 0 : e.gid, this.uname = this.portable ? void 0 : e.uname, this.gname = this.portable ? void 0 : e.gname, this.size = e.size, this.mtime = this.noMtime ? void 0 : n.mtime || e.mtime, this.atime = this.portable ? void 0 : e.atime, this.ctime = this.portable ? void 0 : e.ctime, this.linkpath = void 0 !== e.linkpath ? Fhe(e.linkpath) : void 0, "function" == typeof n.onwarn && this.on("warn", n.onwarn);
        let o = !1;
        if (!this.preservePaths) {
          let [e, a] = bAe(this.path);
          e && "string" == typeof a && (this.path = a, o = e);
        }
        this.remain = e.size, this.blockRemain = e.startBlockSize, this.onWriteEntry?.(this), this.header = new vhe({
          path: this[aMe](this.path),
          linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[aMe](this.linkpath) : this.linkpath,
          mode: this.mode,
          uid: this.portable ? void 0 : this.uid,
          gid: this.portable ? void 0 : this.gid,
          size: this.size,
          mtime: this.noMtime ? void 0 : this.mtime,
          type: this.type,
          uname: this.portable ? void 0 : this.uname,
          atime: this.portable ? void 0 : this.atime,
          ctime: this.portable ? void 0 : this.ctime
        }), o && this.warn("TAR_ENTRY_INFO", `stripping ${o} from absolute path`, {
          entry: this,
          path: o + this.path
        }), this.header.encode() && !this.noPax && super.write(new Dhe({
          atime: this.portable ? void 0 : this.atime,
          ctime: this.portable ? void 0 : this.ctime,
          gid: this.portable ? void 0 : this.gid,
          mtime: this.noMtime ? void 0 : this.mtime,
          path: this[aMe](this.path),
          linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[aMe](this.linkpath) : this.linkpath,
          size: this.size,
          uid: this.portable ? void 0 : this.uid,
          uname: this.portable ? void 0 : this.uname,
          dev: this.portable ? void 0 : this.readEntry.dev,
          ino: this.portable ? void 0 : this.readEntry.ino,
          nlink: this.portable ? void 0 : this.readEntry.nlink
        }).encode());
        let r = this.header?.block;
        if (!r) throw new Error("failed to encode header");
        super.write(r), e.pipe(this);
      }
      [aMe](e) {
        return wAe(e, this.prefix);
      }
      [QAe](e) {
        return AAe(e, "Directory" === this.type, this.portable);
      }
      write(e, a, n) {
        "function" == typeof a && (n = a, a = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof a ? a : "utf8"));
        let s = e.length;
        if (s > this.blockRemain) throw new Error("writing more to entry than is appropriate");
        return this.blockRemain -= s, super.write(e, n);
      }
      end(e, a, n) {
        return this.blockRemain && super.write(Buffer.alloc(this.blockRemain)), "function" == typeof e && (n = e, a = void 0, e = void 0), "function" == typeof a && (n = a, a = void 0), "string" == typeof e && (e = Buffer.from(e, a ?? "utf8")), n && this.once("finish", n), e ? super.end(e, n) : super.end(n), this;
      }
    },
    rMe = e => e.isFile() ? "File" : e.isDirectory() ? "Directory" : e.isSymbolicLink() ? "SymbolicLink" : "Unsupported",
    tMe = class e {
      tail;
      head;
      length = 0;
      static create(a = []) {
        return new e(a);
      }
      constructor(e = []) {
        for (let a of e) this.push(a);
      }
      *[Symbol.iterator]() {
        for (let e = this.head; e; e = e.next) yield e.value;
      }
      removeNode(e) {
        if (e.list !== this) throw new Error("removing node which does not belong to this list");
        let a = e.next,
          n = e.prev;
        return a && (a.prev = n), n && (n.next = a), e === this.head && (this.head = a), e === this.tail && (this.tail = n), this.length--, e.next = void 0, e.prev = void 0, e.list = void 0, a;
      }
      unshiftNode(e) {
        if (e === this.head) return;
        e.list && e.list.removeNode(e);
        let a = this.head;
        e.list = this, e.next = a, a && (a.prev = e), this.head = e, this.tail || (this.tail = e), this.length++;
      }
      pushNode(e) {
        if (e === this.tail) return;
        e.list && e.list.removeNode(e);
        let a = this.tail;
        e.list = this, e.prev = a, a && (a.next = e), this.tail = e, this.head || (this.head = e), this.length++;
      }
      push(...e) {
        for (let a = 0, n = e.length; a < n; a++) mMe(this, e[a]);
        return this.length;
      }
      unshift(...e) {
        for (var a = 0, n = e.length; a < n; a++) lMe(this, e[a]);
        return this.length;
      }
      pop() {
        if (!this.tail) return;
        let e = this.tail.value,
          a = this.tail;
        return this.tail = this.tail.prev, this.tail ? this.tail.next = void 0 : this.head = void 0, a.list = void 0, this.length--, e;
      }
      shift() {
        if (!this.head) return;
        let e = this.head.value,
          a = this.head;
        return this.head = this.head.next, this.head ? this.head.prev = void 0 : this.tail = void 0, a.list = void 0, this.length--, e;
      }
      forEach(e, a) {
        a = a || this;
        for (let n = this.head, s = 0; n; s++) e.call(a, n.value, s, this), n = n.next;
      }
      forEachReverse(e, a) {
        a = a || this;
        for (let n = this.tail, s = this.length - 1; n; s--) e.call(a, n.value, s, this), n = n.prev;
      }
      get(e) {
        let a = 0,
          n = this.head;
        for (; n && a < e; a++) n = n.next;
        if (a === e && n) return n.value;
      }
      getReverse(e) {
        let a = 0,
          n = this.tail;
        for (; n && a < e; a++) n = n.prev;
        if (a === e && n) return n.value;
      }
      map(a, n) {
        n = n || this;
        let s = new e();
        for (let e = this.head; e;) s.push(a.call(n, e.value, this)), e = e.next;
        return s;
      }
      mapReverse(a, n) {
        n = n || this;
        var s = new e();
        for (let e = this.tail; e;) s.push(a.call(n, e.value, this)), e = e.prev;
        return s;
      }
      reduce(e, a) {
        let n,
          s = this.head;
        if (arguments.length > 1) n = a;else {
          if (!this.head) throw new TypeError("Reduce of empty list with no initial value");
          s = this.head.next, n = this.head.value;
        }
        for (var o = 0; s; o++) n = e(n, s.value, o), s = s.next;
        return n;
      }
      reduceReverse(e, a) {
        let n,
          s = this.tail;
        if (arguments.length > 1) n = a;else {
          if (!this.tail) throw new TypeError("Reduce of empty list with no initial value");
          s = this.tail.prev, n = this.tail.value;
        }
        for (let a = this.length - 1; s; a--) n = e(n, s.value, a), s = s.prev;
        return n;
      }
      toArray() {
        let e = new Array(this.length);
        for (let a = 0, n = this.head; n; a++) e[a] = n.value, n = n.next;
        return e;
      }
      toArrayReverse() {
        let e = new Array(this.length);
        for (let a = 0, n = this.tail; n; a++) e[a] = n.value, n = n.prev;
        return e;
      }
      slice(a = 0, n = this.length) {
        n < 0 && (n += this.length), a < 0 && (a += this.length);
        let s = new e();
        if (n < a || n < 0) return s;
        a < 0 && (a = 0), n > this.length && (n = this.length);
        let o = this.head,
          r = 0;
        for (r = 0; o && r < a; r++) o = o.next;
        for (; o && r < n; r++, o = o.next) s.push(o.value);
        return s;
      }
      sliceReverse(a = 0, n = this.length) {
        n < 0 && (n += this.length), a < 0 && (a += this.length);
        let s = new e();
        if (n < a || n < 0) return s;
        a < 0 && (a = 0), n > this.length && (n = this.length);
        let o = this.length,
          r = this.tail;
        for (; r && o > n; o--) r = r.prev;
        for (; r && o > a; o--, r = r.prev) s.push(r.value);
        return s;
      }
      splice(e, a = 0, ...n) {
        e > this.length && (e = this.length - 1), e < 0 && (e = this.length + e);
        let s = this.head;
        for (let a = 0; s && a < e; a++) s = s.next;
        let o = [];
        for (let e = 0; s && e < a; e++) o.push(s.value), s = this.removeNode(s);
        s ? s !== this.tail && (s = s.prev) : s = this.tail;
        for (let e of n) s = iMe(this, s, e);
        return o;
      }
      reverse() {
        let e = this.head,
          a = this.tail;
        for (let a = e; a; a = a.prev) {
          let e = a.prev;
          a.prev = a.next, a.next = e;
        }
        return this.head = a, this.tail = e, this;
      }
    };