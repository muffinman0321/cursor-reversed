use = class extends hre {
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
          #R = !1;
          constructor(e, t = {}) {
            let r = Vre(t);
            super(), this.path = Wne(e), this.portable = !!r.portable, this.maxReadSize = r.maxReadSize || 16777216, this.linkCache = r.linkCache || new Map(), this.statCache = r.statCache || new Map(), this.preservePaths = !!r.preservePaths, this.cwd = Wne(r.cwd || process.cwd()), this.strict = !!r.strict, this.noPax = !!r.noPax, this.noMtime = !!r.noMtime, this.mtime = r.mtime, this.prefix = r.prefix ? Wne(r.prefix) : void 0, this.onWriteEntry = r.onWriteEntry, "function" == typeof r.onwarn && this.on("warn", r.onwarn);
            let n = !1;
            if (!this.preservePaths) {
              let [e, t] = Boe(this.path);
              e && "string" == typeof t && (this.path = t, n = e);
            }
            var o;
            this.win32 = !!r.win32 || "win32" === process.platform, this.win32 && (this.path = (o = this.path.replaceAll(/\\/g, "/"), qoe.reduce((e, t) => e.split(t).join(Joe.get(t)), o)), e = e.replaceAll(/\\/g, "/")), this.absolute = Wne(r.absolute || _te.resolve(this.cwd, e)), "" === this.path && (this.path = "./"), n && this.warn("TAR_ENTRY_INFO", `stripping ${n} from absolute path`, {
              entry: this,
              path: n + this.path
            });
            let s = this.statCache.get(this.absolute);
            s ? this[ese](s) : this[Qoe]();
          }
          warn(e, t, r = {}) {
            return Yne(this, e, t, r);
          }
          emit(e, ...t) {
            return "error" === e && (this.#R = !0), super.emit(e, ...t);
          }
          [Qoe]() {
            vte.lstat(this.absolute, (e, t) => {
              if (e) return this.emit("error", e);
              this[ese](t);
            });
          }
          [ese](e) {
            this.statCache.set(this.absolute, e), this.stat = e, e.isFile() || (e.size = 0), this.type = hse(e), this.emit("stat", e), this[Woe]();
          }
          [Woe]() {
            switch (this.type) {
              case "File":
                return this[Goe]();
              case "Directory":
                return this[Yoe]();
              case "SymbolicLink":
                return this[Voe]();
              default:
                return this.end();
            }
          }
          [ise](e) {
            return Foe(e, "Directory" === this.type, this.portable);
          }
          [cse](e) {
            return Hoe(e, this.prefix);
          }
          [Zoe]() {
            if (!this.stat) throw new Error("cannot write header before stat");
            "Directory" === this.type && this.portable && (this.noMtime = !0), this.onWriteEntry?.(this), this.header = new Cne({
              path: this[cse](this.path),
              linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[cse](this.linkpath) : this.linkpath,
              mode: this[ise](this.stat.mode),
              uid: this.portable ? void 0 : this.stat.uid,
              gid: this.portable ? void 0 : this.stat.gid,
              size: this.stat.size,
              mtime: this.noMtime ? void 0 : this.mtime || this.stat.mtime,
              type: "Unsupported" === this.type ? void 0 : this.type,
              uname: this.portable ? void 0 : this.stat.uid === this.myuid ? this.myuser : "",
              atime: this.portable ? void 0 : this.stat.atime,
              ctime: this.portable ? void 0 : this.stat.ctime
            }), this.header.encode() && !this.noPax && super.write(new jne({
              atime: this.portable ? void 0 : this.header.atime,
              ctime: this.portable ? void 0 : this.header.ctime,
              gid: this.portable ? void 0 : this.header.gid,
              mtime: this.noMtime ? void 0 : this.mtime || this.header.mtime,
              path: this[cse](this.path),
              linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[cse](this.linkpath) : this.linkpath,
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
          [Yoe]() {
            if (!this.stat) throw new Error("cannot create directory entry without stat");
            "/" !== this.path.slice(-1) && (this.path += "/"), this.stat.size = 0, this[Zoe](), this.end();
          }
          [Voe]() {
            vte.readlink(this.absolute, (e, t) => {
              if (e) return this.emit("error", e);
              this[rse](t);
            });
          }
          [rse](e) {
            this.linkpath = Wne(e), this[Zoe](), this.end();
          }
          [Koe](e) {
            if (!this.stat) throw new Error("cannot create link entry without stat");
            this.type = "Link", this.linkpath = Wne(_te.relative(this.cwd, e)), this.stat.size = 0, this[Zoe](), this.end();
          }
          [Goe]() {
            if (!this.stat) throw new Error("cannot create file entry without stat");
            if (this.stat.nlink > 1) {
              let e = `${this.stat.dev}:${this.stat.ino}`,
                t = this.linkCache.get(e);
              if (0 === t?.indexOf(this.cwd)) return this[Koe](t);
              this.linkCache.set(e, this.absolute);
            }
            if (this[Zoe](), 0 === this.stat.size) return this.end();
            this[nse]();
          }
          [nse]() {
            vte.open(this.absolute, "r", (e, t) => {
              if (e) return this.emit("error", e);
              this[ose](t);
            });
          }
          [ose](e) {
            if (this.fd = e, this.#R) return this[sse]();
            if (!this.stat) throw new Error("should stat before calling onopenfile");
            this.blockLen = 512 * Math.ceil(this.stat.size / 512), this.blockRemain = this.blockLen;
            let t = Math.min(this.blockLen, this.maxReadSize);
            this.buf = Buffer.allocUnsafe(t), this.offset = 0, this.pos = 0, this.remain = this.stat.size, this.length = this.buf.length, this[Xoe]();
          }
          [Xoe]() {
            let {
              fd: e,
              buf: t,
              offset: r,
              length: n,
              pos: o
            } = this;
            if (void 0 === e || void 0 === t) throw new Error("cannot read file without first opening");
            vte.read(e, t, r, n, o, (e, t) => {
              if (e) return this[sse](() => this.emit("error", e));
              this[tse](t);
            });
          }
          [sse](e = () => {}) {
            void 0 !== this.fd && vte.close(this.fd, e);
          }
          [tse](e) {
            if (e <= 0 && this.remain > 0) {
              let e = Object.assign(new Error("encountered unexpected EOF"), {
                path: this.absolute,
                syscall: "read",
                code: "EOF"
              });
              return this[sse](() => this.emit("error", e));
            }
            if (e > this.remain) {
              let e = Object.assign(new Error("did not encounter expected EOF"), {
                path: this.absolute,
                syscall: "read",
                code: "EOF"
              });
              return this[sse](() => this.emit("error", e));
            }
            if (!this.buf) throw new Error("should have created buffer prior to reading");
            if (e === this.remain) for (let t = e; t < this.length && e < this.blockRemain; t++) this.buf[t + this.offset] = 0, e++, this.remain++;
            let t = 0 === this.offset && e === this.buf.length ? this.buf : this.buf.subarray(this.offset, this.offset + e);
            this.write(t) ? this[lse]() : this[ase](() => this[lse]());
          }
          [ase](e) {
            this.once("drain", e);
          }
          write(e, t, r) {
            if ("function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8")), this.blockRemain < e.length) {
              let e = Object.assign(new Error("writing more data than expected"), {
                path: this.absolute
              });
              return this.emit("error", e);
            }
            return this.remain -= e.length, this.blockRemain -= e.length, this.pos += e.length, this.offset += e.length, super.write(e, null, r);
          }
          [lse]() {
            if (!this.remain) return this.blockRemain && super.write(Buffer.alloc(this.blockRemain)), this[sse](e => e ? this.emit("error", e) : this.end());
            if (!this.buf) throw new Error("buffer lost somehow in ONDRAIN");
            this.offset >= this.length && (this.buf = Buffer.allocUnsafe(Math.min(this.blockRemain, this.buf.length)), this.offset = 0), this.length = this.buf.length - this.offset, this[Xoe]();
          }
        },
        dse = class extends use {
          sync = !0;
          [Qoe]() {
            this[ese](vte.lstatSync(this.absolute));
          }
          [Voe]() {
            this[rse](vte.readlinkSync(this.absolute));
          }
          [nse]() {
            this[ose](vte.openSync(this.absolute, "r"));
          }
          [Xoe]() {
            let e = !0;
            try {
              let {
                fd: t,
                buf: r,
                offset: n,
                length: o,
                pos: s
              } = this;
              if (void 0 === t || void 0 === r) throw new Error("fd and buf must be set in READ method");
              let i = vte.readSync(t, r, n, o, s);
              this[tse](i), e = !1;
            } finally {
              if (e) try {
                this[sse](() => {});
              } catch {}
            }
          }
          [ase](e) {
            e();
          }
          [sse](e = () => {}) {
            void 0 !== this.fd && vte.closeSync(this.fd), e();
          }
        },
        pse = class extends hre {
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
          warn(e, t, r = {}) {
            return Yne(this, e, t, r);
          }
          constructor(e, t = {}) {
            let r = Vre(t);
            super(), this.preservePaths = !!r.preservePaths, this.portable = !!r.portable, this.strict = !!r.strict, this.noPax = !!r.noPax, this.noMtime = !!r.noMtime, this.onWriteEntry = r.onWriteEntry, this.readEntry = e;
            let {
              type: n
            } = e;
            if ("Unsupported" === n) throw new Error("writing entry that should be ignored");
            this.type = n, "Directory" === this.type && this.portable && (this.noMtime = !0), this.prefix = r.prefix, this.path = Wne(e.path), this.mode = void 0 !== e.mode ? this[ise](e.mode) : void 0, this.uid = this.portable ? void 0 : e.uid, this.gid = this.portable ? void 0 : e.gid, this.uname = this.portable ? void 0 : e.uname, this.gname = this.portable ? void 0 : e.gname, this.size = e.size, this.mtime = this.noMtime ? void 0 : r.mtime || e.mtime, this.atime = this.portable ? void 0 : e.atime, this.ctime = this.portable ? void 0 : e.ctime, this.linkpath = void 0 !== e.linkpath ? Wne(e.linkpath) : void 0, "function" == typeof r.onwarn && this.on("warn", r.onwarn);
            let o = !1;
            if (!this.preservePaths) {
              let [e, t] = Boe(this.path);
              e && "string" == typeof t && (this.path = t, o = e);
            }
            this.remain = e.size, this.blockRemain = e.startBlockSize, this.onWriteEntry?.(this), this.header = new Cne({
              path: this[cse](this.path),
              linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[cse](this.linkpath) : this.linkpath,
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
            }), this.header.encode() && !this.noPax && super.write(new jne({
              atime: this.portable ? void 0 : this.atime,
              ctime: this.portable ? void 0 : this.ctime,
              gid: this.portable ? void 0 : this.gid,
              mtime: this.noMtime ? void 0 : this.mtime,
              path: this[cse](this.path),
              linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[cse](this.linkpath) : this.linkpath,
              size: this.size,
              uid: this.portable ? void 0 : this.uid,
              uname: this.portable ? void 0 : this.uname,
              dev: this.portable ? void 0 : this.readEntry.dev,
              ino: this.portable ? void 0 : this.readEntry.ino,
              nlink: this.portable ? void 0 : this.readEntry.nlink
            }).encode());
            let s = this.header?.block;
            if (!s) throw new Error("failed to encode header");
            super.write(s), e.pipe(this);
          }
          [cse](e) {
            return Hoe(e, this.prefix);
          }
          [ise](e) {
            return Foe(e, "Directory" === this.type, this.portable);
          }
          write(e, t, r) {
            "function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8"));
            let n = e.length;
            if (n > this.blockRemain) throw new Error("writing more to entry than is appropriate");
            return this.blockRemain -= n, super.write(e, r);
          }
          end(e, t, r) {
            return this.blockRemain && super.write(Buffer.alloc(this.blockRemain)), "function" == typeof e && (r = e, t = void 0, e = void 0), "function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, t ?? "utf8")), r && this.once("finish", r), e ? super.end(e, r) : super.end(r), this;
          }
        },
        hse = e => e.isFile() ? "File" : e.isDirectory() ? "Directory" : e.isSymbolicLink() ? "SymbolicLink" : "Unsupported",
        mse = class e {
          tail;
          head;
          length = 0;
          static create(t = []) {
            return new e(t);
          }
          constructor(e = []) {
            for (let t of e) this.push(t);
          }
          *[Symbol.iterator]() {
            for (let e = this.head; e; e = e.next) yield e.value;
          }
          removeNode(e) {
            if (e.list !== this) throw new Error("removing node which does not belong to this list");
            let t = e.next,
              r = e.prev;
            return t && (t.prev = r), r && (r.next = t), e === this.head && (this.head = t), e === this.tail && (this.tail = r), this.length--, e.next = void 0, e.prev = void 0, e.list = void 0, t;
          }
          unshiftNode(e) {
            if (e === this.head) return;
            e.list && e.list.removeNode(e);
            let t = this.head;
            e.list = this, e.next = t, t && (t.prev = e), this.head = e, this.tail || (this.tail = e), this.length++;
          }
          pushNode(e) {
            if (e === this.tail) return;
            e.list && e.list.removeNode(e);
            let t = this.tail;
            e.list = this, e.prev = t, t && (t.next = e), this.tail = e, this.head || (this.head = e), this.length++;
          }
          push(...e) {
            for (let t = 0, r = e.length; t < r; t++) gse(this, e[t]);
            return this.length;
          }
          unshift(...e) {
            for (var t = 0, r = e.length; t < r; t++) yse(this, e[t]);
            return this.length;
          }
          pop() {
            if (!this.tail) return;
            let e = this.tail.value,
              t = this.tail;
            return this.tail = this.tail.prev, this.tail ? this.tail.next = void 0 : this.head = void 0, t.list = void 0, this.length--, e;
          }
          shift() {
            if (!this.head) return;
            let e = this.head.value,
              t = this.head;
            return this.head = this.head.next, this.head ? this.head.prev = void 0 : this.tail = void 0, t.list = void 0, this.length--, e;
          }
          forEach(e, t) {
            t = t || this;
            for (let r = this.head, n = 0; r; n++) e.call(t, r.value, n, this), r = r.next;
          }
          forEachReverse(e, t) {
            t = t || this;
            for (let r = this.tail, n = this.length - 1; r; n--) e.call(t, r.value, n, this), r = r.prev;
          }
          get(e) {
            let t = 0,
              r = this.head;
            for (; r && t < e; t++) r = r.next;
            if (t === e && r) return r.value;
          }
          getReverse(e) {
            let t = 0,
              r = this.tail;
            for (; r && t < e; t++) r = r.prev;
            if (t === e && r) return r.value;
          }
          map(t, r) {
            r = r || this;
            let n = new e();
            for (let e = this.head; e;) n.push(t.call(r, e.value, this)), e = e.next;
            return n;
          }
          mapReverse(t, r) {
            r = r || this;
            var n = new e();
            for (let e = this.tail; e;) n.push(t.call(r, e.value, this)), e = e.prev;
            return n;
          }
          reduce(e, t) {
            let r,
              n = this.head;
            if (arguments.length > 1) r = t;else {
              if (!this.head) throw new TypeError("Reduce of empty list with no initial value");
              n = this.head.next, r = this.head.value;
            }
            for (var o = 0; n; o++) r = e(r, n.value, o), n = n.next;
            return r;
          }
          reduceReverse(e, t) {
            let r,
              n = this.tail;
            if (arguments.length > 1) r = t;else {
              if (!this.tail) throw new TypeError("Reduce of empty list with no initial value");
              n = this.tail.prev, r = this.tail.value;
            }
            for (let t = this.length - 1; n; t--) r = e(r, n.value, t), n = n.prev;
            return r;
          }
          toArray() {
            let e = new Array(this.length);
            for (let t = 0, r = this.head; r; t++) e[t] = r.value, r = r.next;
            return e;
          }
          toArrayReverse() {
            let e = new Array(this.length);
            for (let t = 0, r = this.tail; r; t++) e[t] = r.value, r = r.prev;
            return e;
          }
          slice(t = 0, r = this.length) {
            r < 0 && (r += this.length), t < 0 && (t += this.length);
            let n = new e();
            if (r < t || r < 0) return n;
            t < 0 && (t = 0), r > this.length && (r = this.length);
            let o = this.head,
              s = 0;
            for (s = 0; o && s < t; s++) o = o.next;
            for (; o && s < r; s++, o = o.next) n.push(o.value);
            return n;
          }
          sliceReverse(t = 0, r = this.length) {
            r < 0 && (r += this.length), t < 0 && (t += this.length);
            let n = new e();
            if (r < t || r < 0) return n;
            t < 0 && (t = 0), r > this.length && (r = this.length);
            let o = this.length,
              s = this.tail;
            for (; s && o > r; o--) s = s.prev;
            for (; s && o > t; o--, s = s.prev) n.push(s.value);
            return n;
          }
          splice(e, t = 0, ...r) {
            e > this.length && (e = this.length - 1), e < 0 && (e = this.length + e);
            let n = this.head;
            for (let t = 0; n && t < e; t++) n = n.next;
            let o = [];
            for (let e = 0; n && e < t; e++) o.push(n.value), n = this.removeNode(n);
            n ? n !== this.tail && (n = n.prev) : n = this.tail;
            for (let e of r) n = fse(this, n, e);
            return o;
          }
          reverse() {
            let e = this.head,
              t = this.tail;
            for (let t = e; t; t = t.prev) {
              let e = t.prev;
              t.prev = t.next, t.next = e;
            }
            return this.head = t, this.tail = e, this;
          }
        }