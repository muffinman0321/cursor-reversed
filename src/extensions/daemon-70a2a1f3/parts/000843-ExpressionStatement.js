Tr = s3 => {
      Vt.has(s3) ? Vt.delete(s3) : ys[s3] = s3.normalize("NFD").toLocaleLowerCase("en").toLocaleUpperCase("en"), Vt.add(s3);
      let t = ys[s3],
        e = Vt.size - Or;
      if (e > Or / 10) {
        for (let i of Vt) if (Vt.delete(i), delete ys[i], --e <= 0) break;
      }
      return t;
    };
    ho = process.env.TESTING_TAR_FAKE_PLATFORM || process.platform;
    ao = ho === "win32";
    lo = s3 => s3.split("/").slice(0, -1).reduce((e, i) => {
      let r = e.at(-1);
      return r !== void 0 && (i = (0, import_node_path35.join)(r, i)), e.push(i || "/"), e;
    }, []);
    yi = class {
      #t = new Map();
      #i = new Map();
      #s = new Set();
      reserve(t, e) {
        t = ao ? ["win32 parallelization disabled"] : t.map(r => mt((0, import_node_path35.join)(Tr(r))));
        let i = new Set(t.map(r => lo(r)).reduce((r, n) => r.concat(n)));
        this.#i.set(e, {
          dirs: i,
          paths: t
        });
        for (let r of t) {
          let n = this.#t.get(r);
          n ? n.push(e) : this.#t.set(r, [e]);
        }
        for (let r of i) {
          let n = this.#t.get(r);
          if (!n) this.#t.set(r, [new Set([e])]);else {
            let o = n.at(-1);
            o instanceof Set ? o.add(e) : n.push(new Set([e]));
          }
        }
        return this.#r(e);
      }
      #n(t) {
        let e = this.#i.get(t);
        if (!e) throw new Error("function does not have any path reservations");
        return {
          paths: e.paths.map(i => this.#t.get(i)),
          dirs: [...e.dirs].map(i => this.#t.get(i))
        };
      }
      check(t) {
        let {
          paths: e,
          dirs: i
        } = this.#n(t);
        return e.every(r => r && r[0] === t) && i.every(r => r && r[0] instanceof Set && r[0].has(t));
      }
      #r(t) {
        return this.#s.has(t) || !this.check(t) ? false : (this.#s.add(t), t(() => this.#e(t)), true);
      }
      #e(t) {
        if (!this.#s.has(t)) return false;
        let e = this.#i.get(t);
        if (!e) throw new Error("invalid reservation");
        let {
            paths: i,
            dirs: r
          } = e,
          n = new Set();
        for (let o of i) {
          let h = this.#t.get(o);
          if (!h || h?.[0] !== t) continue;
          let a = h[1];
          if (!a) {
            this.#t.delete(o);
            continue;
          }
          if (h.shift(), typeof a == "function") n.add(a);else for (let l of a) n.add(l);
        }
        for (let o of r) {
          let h = this.#t.get(o),
            a = h?.[0];
          if (!(!h || !(a instanceof Set))) if (a.size === 1 && h.length === 1) {
            this.#t.delete(o);
            continue;
          } else if (a.size === 1) {
            h.shift();
            let l = h[0];
            typeof l == "function" && n.add(l);
          } else a.delete(t);
        }
        return this.#s.delete(t), n.forEach(o => this.#r(o)), true;
      }
    };
    Lr = () => process.umask();
    Dr = Symbol("onEntry");
    _s = Symbol("checkFs");
    Nr = Symbol("checkFs2");
    Os = Symbol("isReusable");
    P = Symbol("makeFs");
    Ts = Symbol("file");
    xs = Symbol("directory");
    gi = Symbol("link");
    Ar = Symbol("symlink");
    Ir = Symbol("hardlink");
    Re = Symbol("ensureNoSymlink");
    Cr = Symbol("unsupported");
    Fr = Symbol("checkPath");
    Rs = Symbol("stripAbsolutePath");
    yt = Symbol("mkdir");
    O = Symbol("onError");
    Ri = Symbol("pending");
    kr = Symbol("pend");
    $t = Symbol("unpend");
    gs = Symbol("ended");
    bs = Symbol("maybeClose");
    Ls = Symbol("skip");
    ge = Symbol("doChown");
    be = Symbol("uid");
    _e = Symbol("gid");
    Oe = Symbol("checkedCwd");
    fo = process.env.TESTING_TAR_FAKE_PLATFORM || process.platform;
    Te = fo === "win32";
    uo = 1024;
    mo = (s3, t) => {
      if (!Te) return import_node_fs22.default.unlink(s3, t);
      let e = s3 + ".DELETE." + (0, import_node_crypto14.randomBytes)(16).toString("hex");
      import_node_fs22.default.rename(s3, e, i => {
        if (i) return t(i);
        import_node_fs22.default.unlink(e, t);
      });
    };
    po = s3 => {
      if (!Te) return import_node_fs22.default.unlinkSync(s3);
      let t = s3 + ".DELETE." + (0, import_node_crypto14.randomBytes)(16).toString("hex");
      import_node_fs22.default.renameSync(s3, t), import_node_fs22.default.unlinkSync(t);
    };
    vr = (s3, t, e) => s3 !== void 0 && s3 === s3 >>> 0 ? s3 : t !== void 0 && t === t >>> 0 ? t : e;
    Xt = class extends rt {
      [gs] = false;
      [Oe] = false;
      [Ri] = 0;
      reservations = new yi();
      transform;
      writable = true;
      readable = false;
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
      constructor(t = {}) {
        if (t.ondone = () => {
          this[gs] = true, this[bs]();
        }, super(t), this.transform = t.transform, this.chmod = !!t.chmod, typeof t.uid == "number" || typeof t.gid == "number") {
          if (typeof t.uid != "number" || typeof t.gid != "number") throw new TypeError("cannot set owner without number uid and gid");
          if (t.preserveOwner) throw new TypeError("cannot preserve owner in archive and also set owner explicitly");
          this.uid = t.uid, this.gid = t.gid, this.setOwner = true;
        } else this.uid = void 0, this.gid = void 0, this.setOwner = false;
        this.preserveOwner = t.preserveOwner === void 0 && typeof t.uid != "number" ? process.getuid?.() === 0 : !!t.preserveOwner, this.processUid = (this.preserveOwner || this.setOwner) && process.getuid ? process.getuid() : void 0, this.processGid = (this.preserveOwner || this.setOwner) && process.getgid ? process.getgid() : void 0, this.maxDepth = typeof t.maxDepth == "number" ? t.maxDepth : uo, this.forceChown = t.forceChown === true, this.win32 = !!t.win32 || Te, this.newer = !!t.newer, this.keep = !!t.keep, this.noMtime = !!t.noMtime, this.preservePaths = !!t.preservePaths, this.unlink = !!t.unlink, this.cwd = f(import_node_path32.default.resolve(t.cwd || process.cwd())), this.strip = Number(t.strip) || 0, this.processUmask = this.chmod ? typeof t.processUmask == "number" ? t.processUmask : Lr() : 0, this.umask = typeof t.umask == "number" ? t.umask : this.processUmask, this.dmode = t.dmode || 511 & ~this.umask, this.fmode = t.fmode || 438 & ~this.umask, this.on("entry", e => this[Dr](e));
      }
      warn(t, e, i = {}) {
        return (t === "TAR_BAD_ARCHIVE" || t === "TAR_ABORT") && (i.recoverable = false), super.warn(t, e, i);
      }
      [bs]() {
        this[gs] && this[Ri] === 0 && (this.emit("prefinish"), this.emit("finish"), this.emit("end"));
      }
      [Rs](t, e) {
        let i = t[e],
          {
            type: r
          } = t;
        if (!i || this.preservePaths) return true;
        let [n, o] = ce(i),
          h = o.replaceAll(/\\/g, "/").split("/");
        if (h.includes("..") || Te && /^[a-z]:\.\.$/i.test(h[0] ?? "")) {
          if (e === "path" || r === "Link") return this.warn("TAR_ENTRY_ERROR", `${e} contains '..'`, {
            entry: t,
            [e]: i
          }), false;
          let a = import_node_path32.default.posix.dirname(t.path),
            l = import_node_path32.default.posix.normalize(import_node_path32.default.posix.join(a, h.join("/")));
          if (l.startsWith("../") || l === "..") return this.warn("TAR_ENTRY_ERROR", `${e} escapes extraction directory`, {
            entry: t,
            [e]: i
          }), false;
        }
        return n && (t[e] = String(o), this.warn("TAR_ENTRY_INFO", `stripping ${n} from absolute ${e}`, {
          entry: t,
          [e]: i
        })), true;
      }
      [Fr](t) {
        let e = f(t.path),
          i = e.split("/");
        if (this.strip) {
          if (i.length < this.strip) return false;
          if (t.type === "Link") {
            let r = f(String(t.linkpath)).split("/");
            if (r.length >= this.strip) t.linkpath = r.slice(this.strip).join("/");else return false;
          }
          i.splice(0, this.strip), t.path = i.join("/");
        }
        if (isFinite(this.maxDepth) && i.length > this.maxDepth) return this.warn("TAR_ENTRY_ERROR", "path excessively deep", {
          entry: t,
          path: e,
          depth: i.length,
          maxDepth: this.maxDepth
        }), false;
        if (!this[Rs](t, "path") || !this[Rs](t, "linkpath")) return false;
        if (t.absolute = import_node_path32.default.isAbsolute(t.path) ? f(import_node_path32.default.resolve(t.path)) : f(import_node_path32.default.resolve(this.cwd, t.path)), !this.preservePaths && typeof t.absolute == "string" && t.absolute.indexOf(this.cwd + "/") !== 0 && t.absolute !== this.cwd) return this.warn("TAR_ENTRY_ERROR", "path escaped extraction target", {
          entry: t,
          path: f(t.path),
          resolvedPath: t.absolute,
          cwd: this.cwd
        }), false;
        if (t.absolute === this.cwd && t.type !== "Directory" && t.type !== "GNUDumpDir") return false;
        if (this.win32) {
          let {
            root: r
          } = import_node_path32.default.win32.parse(String(t.absolute));
          t.absolute = r + ts(String(t.absolute).slice(r.length));
          let {
            root: n
          } = import_node_path32.default.win32.parse(t.path);
          t.path = n + ts(t.path.slice(n.length));
        }
        return true;
      }
      [Dr](t) {
        if (!this[Fr](t)) return t.resume();
        switch (import_node_assert.default.equal(typeof t.absolute, "string"), t.type) {
          case "Directory":
          case "GNUDumpDir":
            t.mode && (t.mode = t.mode | 448);
          case "File":
          case "OldFile":
          case "ContiguousFile":
          case "Link":
          case "SymbolicLink":
            return this[_s](t);
          default:
            return this[Cr](t);
        }
      }
      [O](t, e) {
        t.name === "CwdError" ? this.emit("error", t) : (this.warn("TAR_ENTRY_ERROR", t, {
          entry: e
        }), this[$t](), e.resume());
      }
      [yt](t, e, i) {
        gr(f(t), {
          uid: this.uid,
          gid: this.gid,
          processUid: this.processUid,
          processGid: this.processGid,
          umask: this.processUmask,
          preserve: this.preservePaths,
          unlink: this.unlink,
          cwd: this.cwd,
          mode: e
        }, i);
      }
      [ge](t) {
        return this.forceChown || this.preserveOwner && (typeof t.uid == "number" && t.uid !== this.processUid || typeof t.gid == "number" && t.gid !== this.processGid) || typeof this.uid == "number" && this.uid !== this.processUid || typeof this.gid == "number" && this.gid !== this.processGid;
      }
      [be](t) {
        return vr(this.uid, t.uid, this.processUid);
      }
      [_e](t) {
        return vr(this.gid, t.gid, this.processGid);
      }
      [Ts](t, e) {
        let i = typeof t.mode == "number" ? t.mode & 4095 : this.fmode,
          r = new et(String(t.absolute), {
            flags: ms(t.size),
            mode: i,
            autoClose: false
          });
        r.on("error", a => {
          r.fd && import_node_fs22.default.close(r.fd, () => {}), r.write = () => true, this[O](a, t), e();
        });
        let n = 1,
          o = a => {
            if (a) {
              r.fd && import_node_fs22.default.close(r.fd, () => {}), this[O](a, t), e();
              return;
            }
            --n === 0 && r.fd !== void 0 && import_node_fs22.default.close(r.fd, l => {
              l ? this[O](l, t) : this[$t](), e();
            });
          };
        r.on("finish", () => {
          let a = String(t.absolute),
            l = r.fd;
          if (typeof l == "number" && t.mtime && !this.noMtime) {
            n++;
            let c = t.atime || new Date(),
              d = t.mtime;
            import_node_fs22.default.futimes(l, c, d, y => y ? import_node_fs22.default.utimes(a, c, d, T => o(T && y)) : o());
          }
          if (typeof l == "number" && this[ge](t)) {
            n++;
            let c = this[be](t),
              d = this[_e](t);
            typeof c == "number" && typeof d == "number" && import_node_fs22.default.fchown(l, c, d, y => y ? import_node_fs22.default.chown(a, c, d, T => o(T && y)) : o());
          }
          o();
        });
        let h = this.transform && this.transform(t) || t;
        h !== t && (h.on("error", a => {
          this[O](a, t), e();
        }), t.pipe(h)), h.pipe(r);
      }
      [xs](t, e) {
        let i = typeof t.mode == "number" ? t.mode & 4095 : this.dmode;
        this[yt](String(t.absolute), i, r => {
          if (r) {
            this[O](r, t), e();
            return;
          }
          let n = 1,
            o = () => {
              --n === 0 && (e(), this[$t](), t.resume());
            };
          t.mtime && !this.noMtime && (n++, import_node_fs22.default.utimes(String(t.absolute), t.atime || new Date(), t.mtime, o)), this[ge](t) && (n++, import_node_fs22.default.chown(String(t.absolute), Number(this[be](t)), Number(this[_e](t)), o)), o();
        });
      }
      [Cr](t) {
        t.unsupported = true, this.warn("TAR_ENTRY_UNSUPPORTED", `unsupported entry type: ${t.type}`, {
          entry: t
        }), t.resume();
      }
      [Ar](t, e) {
        let i = f(import_node_path32.default.relative(this.cwd, import_node_path32.default.resolve(import_node_path32.default.dirname(String(t.absolute)), String(t.linkpath)))).split("/");
        this[Re](t, this.cwd, i, () => this[gi](t, String(t.linkpath), "symlink", e), r => {
          this[O](r, t), e();
        });
      }
      [Ir](t, e) {
        let i = f(import_node_path32.default.resolve(this.cwd, String(t.linkpath))),
          r = f(String(t.linkpath)).split("/");
        this[Re](t, this.cwd, r, () => this[gi](t, i, "link", e), n => {
          this[O](n, t), e();
        });
      }
      [Re](t, e, i, r, n) {
        let o = i.shift();
        if (this.preservePaths || o === void 0) return r();
        let h = import_node_path32.default.resolve(e, o);
        import_node_fs22.default.lstat(h, (a, l) => {
          if (a) return r();
          if (l?.isSymbolicLink()) return n(new St(h, import_node_path32.default.resolve(h, i.join("/"))));
          this[Re](t, h, i, r, n);
        });
      }
      [kr]() {
        this[Ri]++;
      }
      [$t]() {
        this[Ri]--, this[bs]();
      }
      [Ls](t) {
        this[$t](), t.resume();
      }
      [Os](t, e) {
        return t.type === "File" && !this.unlink && e.isFile() && e.nlink <= 1 && !Te;
      }
      [_s](t) {
        this[kr]();
        let e = [t.path];
        t.linkpath && e.push(t.linkpath), this.reservations.reserve(e, i => this[Nr](t, i));
      }
      [Nr](t, e) {
        let i = h => {
            e(h);
          },
          r = () => {
            this[yt](this.cwd, this.dmode, h => {
              if (h) {
                this[O](h, t), i();
                return;
              }
              this[Oe] = true, n();
            });
          },
          n = () => {
            if (t.absolute !== this.cwd) {
              let h = f(import_node_path32.default.dirname(String(t.absolute)));
              if (h !== this.cwd) return this[yt](h, this.dmode, a => {
                if (a) {
                  this[O](a, t), i();
                  return;
                }
                o();
              });
            }
            o();
          },
          o = () => {
            import_node_fs22.default.lstat(String(t.absolute), (h, a) => {
              if (a && (this.keep || this.newer && a.mtime > (t.mtime ?? a.mtime))) {
                this[Ls](t), i();
                return;
              }
              if (h || this[Os](t, a)) return this[P](null, t, i);
              if (a.isDirectory()) {
                if (t.type === "Directory") {
                  let l = this.chmod && t.mode && (a.mode & 4095) !== t.mode,
                    c = d => this[P](d ?? null, t, i);
                  return l ? import_node_fs22.default.chmod(String(t.absolute), Number(t.mode), c) : c();
                }
                if (t.absolute !== this.cwd) return import_node_fs22.default.rmdir(String(t.absolute), l => this[P](l ?? null, t, i));
              }
              if (t.absolute === this.cwd) return this[P](null, t, i);
              mo(String(t.absolute), l => this[P](l ?? null, t, i));
            });
          };
        this[Oe] ? n() : r();
      }
      [P](t, e, i) {
        if (t) {
          this[O](t, e), i();
          return;
        }
        switch (e.type) {
          case "File":
          case "OldFile":
          case "ContiguousFile":
            return this[Ts](e, i);
          case "Link":
            return this[Ir](e, i);
          case "SymbolicLink":
            return this[Ar](e, i);
          case "Directory":
          case "GNUDumpDir":
            return this[xs](e, i);
        }
      }
      [gi](t, e, i, r) {
        import_node_fs22.default[i](e, String(t.absolute), n => {
          n ? this[O](n, t) : (this[$t](), t.resume()), r();
        });
      }
    };
    ye = s3 => {
      try {
        return [null, s3()];
      } catch (t) {
        return [t, null];
      }
    };
    xe = class extends Xt {
      sync = true;
      [P](t, e) {
        return super[P](t, e, () => {});
      }
      [_s](t) {
        if (!this[Oe]) {
          let n = this[yt](this.cwd, this.dmode);
          if (n) return this[O](n, t);
          this[Oe] = true;
        }
        if (t.absolute !== this.cwd) {
          let n = f(import_node_path32.default.dirname(String(t.absolute)));
          if (n !== this.cwd) {
            let o = this[yt](n, this.dmode);
            if (o) return this[O](o, t);
          }
        }
        let [e, i] = ye(() => import_node_fs22.default.lstatSync(String(t.absolute)));
        if (i && (this.keep || this.newer && i.mtime > (t.mtime ?? i.mtime))) return this[Ls](t);
        if (e || this[Os](t, i)) return this[P](null, t);
        if (i.isDirectory()) {
          if (t.type === "Directory") {
            let o = this.chmod && t.mode && (i.mode & 4095) !== t.mode,
              [h] = o ? ye(() => {
                import_node_fs22.default.chmodSync(String(t.absolute), Number(t.mode));
              }) : [];
            return this[P](h, t);
          }
          let [n] = ye(() => import_node_fs22.default.rmdirSync(String(t.absolute)));
          this[P](n, t);
        }
        let [r] = t.absolute === this.cwd ? [] : ye(() => po(String(t.absolute)));
        this[P](r, t);
      }
      [Ts](t, e) {
        let i = typeof t.mode == "number" ? t.mode & 4095 : this.fmode,
          r = h => {
            let a;
            try {
              import_node_fs22.default.closeSync(n);
            } catch (l) {
              a = l;
            }
            (h || a) && this[O](h || a, t), e();
          },
          n;
        try {
          n = import_node_fs22.default.openSync(String(t.absolute), ms(t.size), i);
        } catch (h) {
          return r(h);
        }
        let o = this.transform && this.transform(t) || t;
        o !== t && (o.on("error", h => this[O](h, t)), t.pipe(o)), o.on("data", h => {
          try {
            import_node_fs22.default.writeSync(n, h, 0, h.length);
          } catch (a) {
            r(a);
          }
        }), o.on("end", () => {
          let h = null;
          if (t.mtime && !this.noMtime) {
            let a = t.atime || new Date(),
              l = t.mtime;
            try {
              import_node_fs22.default.futimesSync(n, a, l);
            } catch (c) {
              try {
                import_node_fs22.default.utimesSync(String(t.absolute), a, l);
              } catch {
                h = c;
              }
            }
          }
          if (this[ge](t)) {
            let a = this[be](t),
              l = this[_e](t);
            try {
              import_node_fs22.default.fchownSync(n, Number(a), Number(l));
            } catch (c) {
              try {
                import_node_fs22.default.chownSync(String(t.absolute), Number(a), Number(l));
              } catch {
                h = h || c;
              }
            }
          }
          r(h);
        });
      }
      [xs](t, e) {
        let i = typeof t.mode == "number" ? t.mode & 4095 : this.dmode,
          r = this[yt](String(t.absolute), i);
        if (r) {
          this[O](r, t), e();
          return;
        }
        if (t.mtime && !this.noMtime) try {
          import_node_fs22.default.utimesSync(String(t.absolute), t.atime || new Date(), t.mtime);
        } catch {}
        if (this[ge](t)) try {
          import_node_fs22.default.chownSync(String(t.absolute), Number(this[be](t)), Number(this[_e](t)));
        } catch {}
        e(), t.resume();
      }
      [yt](t, e) {
        try {
          return _r(f(t), {
            uid: this.uid,
            gid: this.gid,
            processUid: this.processUid,
            processGid: this.processGid,
            umask: this.processUmask,
            preserve: this.preservePaths,
            unlink: this.unlink,
            cwd: this.cwd,
            mode: e
          });
        } catch (i) {
          return i;
        }
      }
      [Re](t, e, i, r, n) {
        if (this.preservePaths || i.length === 0) return r();
        let o = e;
        for (let h of i) {
          o = import_node_path32.default.resolve(o, h);
          let [a, l] = ye(() => import_node_fs22.default.lstatSync(o));
          if (a) return r();
          if (l.isSymbolicLink()) return n(new St(o, import_node_path32.default.resolve(e, i.join("/"))));
        }
        r();
      }
      [gi](t, e, i, r) {
        let n = `${i}Sync`;
        try {
          import_node_fs22.default[n](e, String(t.absolute)), r(), t.resume();
        } catch (o) {
          return this[O](o, t);
        }
      }
    };
    Eo = s3 => {
      let t = new xe(s3),
        e = s3.file,
        i = import_node_fs21.default.statSync(e),
        r = s3.maxReadSize || 16 * 1024 * 1024;
      new Be(e, {
        readSize: r,
        size: i.size
      }).pipe(t);
    };
    wo = (s3, t) => {
      let e = new Xt(s3),
        i = s3.maxReadSize || 16 * 1024 * 1024,
        r = s3.file;
      return new Promise((o, h) => {
        e.on("error", h), e.on("close", o), import_node_fs21.default.stat(r, (a, l) => {
          if (a) h(a);else {
            let c = new _t(r, {
              readSize: i,
              size: l.size
            });
            c.on("error", h), c.pipe(e);
          }
        });
      });
    };
    So = K(Eo, wo, s3 => new xe(s3), s3 => new Xt(s3), (s3, t) => {
      t?.length && Qi(s3, t);
    });
    yo = (s3, t) => {
      let e = new kt(s3),
        i = true,
        r,
        n;
      try {
        try {
          r = import_node_fs25.default.openSync(s3.file, "r+");
        } catch (a) {
          if (a?.code === "ENOENT") r = import_node_fs25.default.openSync(s3.file, "w+");else throw a;
        }
        let o = import_node_fs25.default.fstatSync(r),
          h = Buffer.alloc(512);
        t: for (n = 0; n < o.size; n += 512) {
          for (let c = 0, d = 0; c < 512; c += d) {
            if (d = import_node_fs25.default.readSync(r, h, c, h.length - c, n + c), n === 0 && h[0] === 31 && h[1] === 139) throw new Error("cannot append to compressed archives");
            if (!d) break t;
          }
          let a = new F(h);
          if (!a.cksumValid) break;
          let l = 512 * Math.ceil((a.size || 0) / 512);
          if (n + l + 512 > o.size) break;
          n += l, s3.mtimeCache && a.mtime && s3.mtimeCache.set(String(a.path), a.mtime);
        }
        i = false, Ro(s3, e, n, r, t);
      } finally {
        if (i) try {
          import_node_fs25.default.closeSync(r);
        } catch {}
      }
    };
    Ro = (s3, t, e, i, r) => {
      let n = new Wt(s3.file, {
        fd: i,
        start: e
      });
      t.pipe(n), bo(t, r);
    };
    go = (s3, t) => {
      t = Array.from(t);
      let e = new wt(s3),
        i = (n, o, h) => {
          let a = (T, D) => {
              T ? import_node_fs25.default.close(n, E => h(T)) : h(null, D);
            },
            l = 0;
          if (o === 0) return a(null, 0);
          let c = 0,
            d = Buffer.alloc(512),
            y = (T, D) => {
              if (T || D === void 0) return a(T);
              if (c += D, c < 512 && D) return import_node_fs25.default.read(n, d, c, d.length - c, l + c, y);
              if (l === 0 && d[0] === 31 && d[1] === 139) return a(new Error("cannot append to compressed archives"));
              if (c < 512) return a(null, l);
              let E = new F(d);
              if (!E.cksumValid) return a(null, l);
              let x = 512 * Math.ceil((E.size ?? 0) / 512);
              if (l + x + 512 > o || (l += x + 512, l >= o)) return a(null, l);
              s3.mtimeCache && E.mtime && s3.mtimeCache.set(String(E.path), E.mtime), c = 0, import_node_fs25.default.read(n, d, 0, 512, l, y);
            };
          import_node_fs25.default.read(n, d, 0, 512, l, y);
        };
      return new Promise((n, o) => {
        e.on("error", o);
        let h = "r+",
          a = (l, c) => {
            if (l && l.code === "ENOENT" && h === "r+") return h = "w+", import_node_fs25.default.open(s3.file, h, a);
            if (l || !c) return o(l);
            import_node_fs25.default.fstat(c, (d, y) => {
              if (d) return import_node_fs25.default.close(c, () => o(d));
              i(c, y.size, (T, D) => {
                if (T) return o(T);
                let E = new et(s3.file, {
                  fd: c,
                  start: D
                });
                e.pipe(E), E.on("error", o), E.on("close", n), _o(e, t);
              });
            });
          };
        import_node_fs25.default.open(s3.file, h, a);
      });
    };
    bo = (s3, t) => {
      t.forEach(e => {
        e.charAt(0) === "@" ? Ct({
          file: import_node_path36.default.resolve(s3.cwd, e.slice(1)),
          sync: true,
          noResume: true,
          onReadEntry: i => s3.add(i)
        }) : s3.add(e);
      }), s3.end();
    };
    _o = async (s3, t) => {
      for (let e of t) e.charAt(0) === "@" ? await Ct({
        file: import_node_path36.default.resolve(String(s3.cwd), e.slice(1)),
        noResume: true,
        onReadEntry: i => s3.add(i)
      }) : s3.add(e);
      s3.end();
    };
    vt = K(yo, go, () => {
      throw new TypeError("file is required");
    }, () => {
      throw new TypeError("file is required");
    }, (s3, t) => {
      if (!Bs(s3)) throw new TypeError("file is required");
      if (s3.gzip || s3.brotli || s3.zstd || s3.file.endsWith(".br") || s3.file.endsWith(".tbr")) throw new TypeError("cannot append to compressed archives");
      if (!t?.length) throw new TypeError("no paths specified to add/replace");
    });
    Oo = K(vt.syncFile, vt.asyncFile, vt.syncNoFile, vt.asyncNoFile, (s3, t = []) => {
      vt.validate?.(s3, t), To(s3);
    });
    To = s3 => {
      let t = s3.filter;
      s3.mtimeCache || (s3.mtimeCache = new Map()), s3.filter = t ? (e, i) => t(e, i) && !((s3.mtimeCache?.get(e) ?? i.mtime ?? 0) > (i.mtime ?? 0)) : (e, i) => !((s3.mtimeCache?.get(e) ?? i.mtime ?? 0) > (i.mtime ?? 0));
    };