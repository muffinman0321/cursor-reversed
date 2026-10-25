const ss = "Cursor Computer Use.app",
      os = "CUCursorService",
      rs = `Contents/MacOS/${os}`,
      is = "Contents/Info.plist",
      ms = 'identifier "co.anysphere.cursor-computer-use" and anchor apple generic and certificate 1[field.1.2.840.113635.100.6.2.6] exists and certificate leaf[field.1.2.840.113635.100.6.1.13] exists and certificate leaf[subject.OU] = "DCNK4UB866"',
      ls = "installed.json",
      cs = ".previous",
      ds = 262144,
      us = 67108864,
      ps = 134217728,
      Ts = 5e3,
      _s = 3e4,
      gs = 3,
      ks = /^\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}\.json$/,
      fs = 61440,
      hs = 16384,
      vs = 32768,
      ys = 3405691582,
      Es = 3199925962,
      Ss = 16777223,
      Ns = 16777228,
      Is = E.Yj().min(1),
      Rs = E.Yj().regex(/^[0-9a-f]{64}$/),
      ws = E.Yj().regex(/^[0-9a-f]{40}$/),
      bs = E.Yj().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/),
      Cs = E.re({
        schemaVersion: E.eu(1),
        lane: bs,
        sourceBranch: Is,
        sourceSha: ws,
        runtimeSha: ws,
        cursorVersion: bs,
        sidecarVersion: bs,
        sidecarBuild: E.ai().int().positive(),
        parentPipeline: Is.nullable(),
        parentBuildId: Is.nullable(),
        protocolMajor: E.ai().int().positive(),
        toolchain: E.re({
          xcodeVersion: Is,
          swiftVersion: Is
        }),
        artifact: E.re({
          name: E.Yj().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*\.zip$/),
          sha256: Rs,
          bytes: E.ai().int().positive().max(us),
          url: Is
        }),
        app: E.re({
          name: E.eu(ss),
          bytes: E.ai().int().positive().max(ps),
          bundleIdentifier: E.eu("co.anysphere.cursor-computer-use"),
          teamIdentifier: E.eu("DCNK4UB866"),
          designatedRequirement: Is,
          entitlements: E.g1(E.Yj(), E.zM()),
          architectures: E.PV([E.eu("arm64"), E.eu("x86_64")])
        }),
        executable: E.re({
          name: E.eu(os),
          unsignedSha256: Rs,
          signedSha256: Rs,
          bytes: E.ai().int().positive().max(ps)
        }),
        notarization: E.re({
          status: E.eu("Accepted"),
          submissionId: Is,
          stapled: E.eu(!0)
        })
      }),
      Os = E.re({
        schemaVersion: E.eu(1),
        manifestUrl: Is
      }),
      Ms = (0, y.promisify)(k.execFile),
      Ps = {
        fetch: (e, n) => fetch(e, n),
        runTool: async (e, n, a) => {
          const t = await Ms(e, n, {
            encoding: "utf8",
            maxBuffer: 1048576,
            signal: a,
            timeout: 5e3
          });
          return {
            stdout: t.stdout,
            stderr: t.stderr
          };
        },
        assertNoRunningHelper: () => qa.assertNoRunningHelperForInstall()
      };
    async function As(e) {
      const n = fa(e);
      if ("env-override" === n?.source || !e.manifestUrl) return n;
      if (!1 === e.builtProduct) {
        if (void 0 === n) throw new Error("The downloaded Cursor Computer Use helper requires a signed Labs or production Cursor client. Cursor Dev needs a local helper: run `mise //packages/computer-use/mac:package-cursor-dev` or set CUA_SERVICE_APP.");
        return n;
      }
      e.signal.throwIfAborted();
      const a = AbortSignal.any([e.signal, AbortSignal.timeout(_s)]);
      return async function (e, n, a, t, s) {
        const o = function (e) {
            const {
                raw: n,
                manifestUrl: a
              } = e,
              t = Ds(a);
            let s;
            try {
              s = JSON.parse(n);
            } catch {
              throw new Error("Cursor Computer Use manifest is not valid JSON");
            }
            const o = Cs.safeParse(s);
            if (!o.success) throw new Error("Cursor Computer Use manifest schema is invalid");
            const r = o.data;
            if (1 !== r.protocolMajor) throw new Error("Cursor Computer Use manifest protocol is incompatible");
            const i = `/computer-use-sidecar/releases/${r.lane}/${r.cursorVersion}/${r.sourceSha}.json`;
            if (t.pathname !== i) throw new Error("Cursor Computer Use manifest URL does not match its identity");
            const m = xs(r.artifact.url, "artifact"),
              l = `/computer-use-sidecar/artifacts/sha256/${r.artifact.sha256}/` + r.artifact.name;
            if (m.pathname !== l) throw new Error("Cursor Computer Use artifact URL is not content-addressed");
            return r;
          }({
            raw: (await Fs(e, ds, void 0, a, t.fetch)).toString("utf8"),
            manifestUrl: e
          }),
          r = _.join(n, ".cursor", "computer-use-sidecar");
        return await (0, T.mkdir)(r, {
          recursive: !0,
          mode: 448
        }), Na(r, () => async function (e) {
          const {
              installRoot: n,
              manifestUrl: a,
              manifest: t,
              signal: s,
              dependencies: o
            } = e,
            r = _.join(n, ss),
            i = _.join(n, cs),
            m = _.join(n, ls),
            l = {
              schemaVersion: 1,
              manifestUrl: a
            };
          if (await async function (e) {
            const {
              stableApp: n,
              backupApp: a
            } = e;
            if (!(await Ys(a))) return;
            (await Ys(n)) ? await (0, T.rm)(a, {
              recursive: !0,
              force: !0
            }) : await (0, T.rename)(a, n);
          }({
            stableApp: r,
            backupApp: i
          }), await async function (e) {
            for (const n of await (0, T.readdir)(e, {
              withFileTypes: !0
            })) (n.name.startsWith(".staging-") || n.name.startsWith(".install-") || n.name.startsWith(".metadata-")) && (await (0, T.rm)(_.join(e, n.name), {
              recursive: !0,
              force: !0
            }));
          }(n), (await async function (e) {
            try {
              const n = JSON.parse(await (0, T.readFile)(e, "utf8")),
                a = Os.safeParse(n);
              return a.success ? a.data : void 0;
            } catch {
              return;
            }
          }(m))?.manifestUrl === a && (await Ys(r))) try {
            return await js(r, t, s, o), {
              appPath: r,
              source: "download-cache",
              identity: Ta
            };
          } catch (e) {
            if (s.aborted) throw e;
          }
          const c = await (0, T.mkdtemp)(_.join(n, `.staging-${t.artifact.sha256}-`));
          try {
            const e = await Fs(t.artifact.url, us, t.artifact.bytes, s, o.fetch);
            if ((0, f.createHash)("sha256").update(e).digest("hex") !== t.artifact.sha256) throw new Error("Cursor Computer Use artifact SHA-256 did not match");
            const n = _.join(c, "extract");
            await (0, T.mkdir)(n, {
              mode: 448
            }), await async function (e, n, a, t) {
              const s = await function (e) {
                return new Promise((n, a) => {
                  (0, ts.vY)(e, {
                    lazyEntries: !0,
                    decodeStrings: !0,
                    validateEntrySizes: !0,
                    strictFileNames: !0
                  }, (e, t) => e ? a(e) : n(t));
                });
              }(e);
              try {
                const e = await function (e, n) {
                  if (n.aborted) throw n.reason;
                  if (0 === e.entryCount || e.entryCount > Ts) throw new Error("Cursor Computer Use ZIP entry count is invalid");
                  return new Promise((a, t) => {
                    const s = [];
                    let o = !1;
                    const r = r => {
                        o || (o = !0, n.removeEventListener("abort", i), e.removeListener("error", m), void 0 !== r && e.close(), void 0 === r ? a(s) : t(r));
                      },
                      i = () => r(n.reason),
                      m = e => r(e);
                    n.addEventListener("abort", i, {
                      once: !0
                    }), e.once("error", m), e.once("end", () => r()), e.on("entry", n => {
                      try {
                        if (n.isEncrypted() || n.extraFields.some(e => 1 === e.id) || ![0, 8].includes(n.compressionMethod)) throw new Error("Cursor Computer Use ZIP entry is unsupported");
                        const a = n.versionMadeBy >>> 8,
                          t = n.externalFileAttributes >>> 16,
                          o = t & fs,
                          r = o === hs ? "directory" : o === vs ? "file" : void 0;
                        if (3 !== a || void 0 === r || "directory" === r !== n.fileName.endsWith("/")) throw new Error("Cursor Computer Use ZIP contains a symlink or special file");
                        s.push({
                          entry: n,
                          kind: r,
                          mode: t
                        }), e.readEntry();
                      } catch (e) {
                        r(e);
                      }
                    }), e.readEntry();
                  });
                }(s, t);
                let o = 0;
                const r = new Map();
                for (const n of e) {
                  const e = n.entry.fileName,
                    a = "directory" === n.kind ? e.slice(0, -1) : e,
                    t = a.split("/");
                  if (e.normalize("NFC") !== e || a !== ss && !a.startsWith(`${ss}/`) || a.includes("\0") || t.some(e => "" === e || "." === e)) throw new Error("Cursor Computer Use ZIP entry path is unsafe");
                  if (Bs(r, a.normalize("NFD").toLowerCase(), n.kind), o += n.entry.uncompressedSize, o > ps) throw new Error("Cursor Computer Use ZIP expands past its size limit");
                }
                const i = e.find(e => e.entry.fileName === `${ss}/${rs}`),
                  m = e.find(e => e.entry.fileName === `${ss}/${is}`);
                if ("file" !== i?.kind || !(64 & i.mode) || "file" !== m?.kind || o !== a.app.bytes) throw new Error("Cursor Computer Use ZIP app contract is invalid");
                for (const a of e) await Gs(s, a, n, t);
              } finally {
                s.close();
              }
            }(e, n, t, s);
            const a = _.join(n, ss);
            await js(a, t, s, o), await o.assertNoRunningHelper();
            let d = !1;
            try {
              (await Ys(r)) && (await (0, T.rename)(r, i), d = !0), await (0, T.rename)(a, r), await async function (e, n) {
                const a = _.join(_.dirname(e), `.metadata-${(0, f.randomUUID)()}`);
                try {
                  await (0, T.writeFile)(a, `${JSON.stringify(n)}\n`, {
                    mode: 384
                  }), await (0, T.rename)(a, e);
                } finally {
                  await (0, T.rm)(a, {
                    force: !0
                  });
                }
              }(m, l);
            } catch (e) {
              throw d && (await (0, T.rm)(r, {
                recursive: !0,
                force: !0
              }), await (0, T.rename)(i, r)), e;
            }
            return await (0, T.rm)(i, {
              recursive: !0,
              force: !0
            }), {
              appPath: r,
              source: "download-cache",
              identity: Ta
            };
          } finally {
            await (0, T.rm)(c, {
              recursive: !0,
              force: !0
            });
          }
        }({
          installRoot: r,
          manifestUrl: e,
          manifest: o,
          signal: a,
          dependencies: t
        }), ba(s));
      }(Ds(e.manifestUrl).toString(), e.homeDir ?? (0, v.homedir)(), a, e.dependencies ?? Ps, e.log);
    }
    function Ds(e) {
      const n = xs(e, "manifest");
      if (!ks.test(n.pathname)) throw new Error("Cursor Computer Use manifest URL must name an exact immutable release");
      return n;
    }
    function xs(e, n) {
      let a;
      try {
        a = new URL(e);
      } catch {
        throw new Error(`Cursor Computer Use ${n} URL is invalid`);
      }
      if ("https:" !== a.protocol || "downloads.cursor.com" !== a.hostname || a.port || a.username || a.password || a.search || a.hash) throw new Error(`Cursor Computer Use ${n} URL is not allowed`);
      return a;
    }
    class Us extends Error {}
    async function Fs(e, n, a, t, s) {
      let o;
      for (let r = 0; r < gs; r += 1) {
        r > 0 && (await (0, as.setTimeout)(100 * r + Math.floor(50 * Math.random()), void 0, {
          signal: t
        }));
        try {
          return await Ls(e, n, a, t, s);
        } catch (e) {
          if (t.aborted || e instanceof Us) throw e;
          o = e;
        }
      }
      throw o ?? new Error("Cursor Computer Use download failed");
    }
    async function Ls(e, n, a, t, s) {
      const o = await s(e, {
        method: "GET",
        redirect: "manual",
        signal: t
      });
      if (o.redirected || o.status >= 300 && o.status < 400) throw new Us("Cursor Computer Use redirects are refused");
      if (!o.ok || null === o.body) {
        const e = new Error(`Cursor Computer Use download returned ${o.status}`);
        if (408 === o.status || 429 === o.status || o.status >= 500) throw e;
        throw new Us(e.message);
      }
      const r = o.headers.get("content-length"),
        i = null !== r && /^(0|[1-9][0-9]*)$/.test(r) ? Number(r) : void 0;
      if (null !== r && void 0 === i || void 0 !== i && (!Number.isSafeInteger(i) || i < 0 || i > n || void 0 !== a && i !== a)) throw new Us("Cursor Computer Use download size is invalid");
      const m = [];
      let l = 0;
      for (const e = o.body.getReader();;) {
        const a = await e.read();
        if (a.done) break;
        if (l += a.value.byteLength, l > n) throw await e.cancel(), new Us("Cursor Computer Use download exceeded its size limit");
        m.push(Buffer.from(a.value));
      }
      if (void 0 !== a && l !== a) throw new Us("Cursor Computer Use download size did not match");
      return Buffer.concat(m, l);
    }
    function Bs(e, n, a) {
      if (e.has(n)) throw new Error("Cursor Computer Use ZIP contains colliding entries");
      const t = n.split("/");
      for (let n = 1; n < t.length; n += 1) if ("file" === e.get(t.slice(0, n).join("/"))) throw new Error("Cursor Computer Use ZIP contains colliding entries");
      if ("file" === a && [...e.keys()].some(e => e.startsWith(`${n}/`))) throw new Error("Cursor Computer Use ZIP contains colliding entries");
      e.set(n, a);
    }
    async function Gs(e, n, a, t) {
      const s = _.join(a, n.entry.fileName);
      if ("directory" === n.kind) return void (await (0, T.mkdir)(s, {
        recursive: !0,
        mode: 511 & n.mode
      }));
      await (0, T.mkdir)(_.dirname(s), {
        recursive: !0,
        mode: 448
      });
      const o = await new Promise((a, t) => {
        e.openReadStream(n.entry, (e, n) => e ? t(e) : a(n));
      });
      let r = 4294967295;
      const i = new ns.Transform({
        transform(e, n, a) {
          r = function (e, n) {
            for (const a of n) e = qs[255 & (e ^ a)] ^ e >>> 8;
            return e >>> 0;
          }(r, e), a(null, e);
        }
      });
      if (await (0, es.pipeline)(o, i, (0, pa.createWriteStream)(s, {
        flags: "wx",
        mode: 511 & n.mode
      }), {
        signal: t
      }), (4294967295 ^ r) >>> 0 !== n.entry.crc32) throw new Error("Cursor Computer Use ZIP entry CRC-32 did not match");
      await (0, T.chmod)(s, 511 & n.mode);
    }
    const qs = Array.from({
      length: 256
    }, (e, n) => {
      let a = n;
      for (let e = 0; e < 8; e += 1) a = a >>> 1 ^ (1 & a ? 3988292384 : 0);
      return a >>> 0;
    });
    async function js(e, n, a, t) {
      const s = _.join(e, rs),
        o = await $s(s),
        r = await $s(_.join(e, is));
      if (!(await Ys(e)) || !r?.isFile() || r.isSymbolicLink() || !o?.isFile() || o.isSymbolicLink() || !(64 & o.mode)) throw new Error("Cursor Computer Use app bundle is incomplete");
      const i = await (0, T.readFile)(s);
      if (o.size !== n.executable.bytes || (0, f.createHash)("sha256").update(i).digest("hex") !== n.executable.signedSha256) throw new Error("Cursor Computer Use executable did not match the manifest");
      !function (e) {
        if (e.length < 48) throw new Error("Cursor Computer Use executable is not a universal Mach-O");
        const n = e.readUInt32BE(0),
          a = n === ys ? n => e.readUInt32BE(n) : n === Es ? n => e.readUInt32LE(n) : void 0;
        if (void 0 === a || 2 !== a(4)) throw new Error("Cursor Computer Use executable is not a universal Mach-O");
        const t = new Set(),
          s = [];
        for (let n = 0; n < 2; n += 1) {
          const o = 8 + 20 * n,
            r = a(o),
            i = a(o + 8),
            m = a(o + 12);
          if (r !== Ns && r !== Ss || 0 === m || i < 48 || i + m > e.length) throw new Error("Cursor Computer Use executable is not universal");
          t.add(r), s.push({
            offset: i,
            end: i + m
          });
        }
        if (s.sort((e, n) => e.offset - n.offset), 2 !== t.size || s[0].end > s[1].offset) throw new Error("Cursor Computer Use executable is not universal");
      }(i), await t.runTool("/usr/bin/codesign", ["--verify", "--deep", "--strict", "--verbose=4", `-R=${ms}`, e], a), await t.runTool("/usr/sbin/spctl", ["--assess", "--type", "exec", "--verbose=4", e], a);
    }
    async function $s(e) {
      try {
        return await (0, T.lstat)(e);
      } catch {
        return;
      }
    }
    async function Ys(e) {
      const n = await $s(e);
      return !0 === n?.isDirectory() && !n.isSymbolicLink();
    }
    const Vs = (e, n) => new Promise((a, t) => {
      (0, k.execFile)(e, [...n], {
        timeout: 5e3,
        encoding: "utf8"
      }, (e, n) => e ? t(e) : a(n));
    });
    class Js {
      constructor(e, n = Vs) {
        this.readIcon = e, this.run = n, this.byBundlePath = new Map();
      }
      async describeBundleId(e) {
        const n = (/^[A-Za-z0-9.-]+$/.test(e) ? await this.run("/usr/bin/mdfind", [`kMDItemCFBundleIdentifier == "${e}"c`]).catch(() => "") : "").split("\n").find(e => e.endsWith(".app")),
          a = void 0 === n ? void 0 : await this.describeBundlePath(n);
        if (void 0 === n || void 0 === a) return;
        const t = await this.readIcon(n).catch(() => {});
        return void 0 === t ? a : {
          ...a,
          iconDataUri: t
        };
      }
      describeBundlePath(e) {
        let n = this.byBundlePath.get(e);
        return void 0 === n && (n = this.describeBundle(e), this.byBundlePath.set(e, n)), n;
      }
      async describeBundle(e) {
        const n = async n => {
            try {
              const a = (await this.run("/usr/bin/plutil", ["-extract", n, "raw", "-o", "-", (0, _.join)(e, "Contents", "Info.plist")])).trim();
              return a.length > 0 ? a : void 0;
            } catch {
              return;
            }
          },
          a = await n("CFBundleIdentifier");
        if (void 0 !== a) return {
          bundleId: a,
          name: (await n("CFBundleDisplayName")) ?? (0, _.basename)(e, ".app")
        };
      }
    }
    const Ks = "3.20.0-pre.7";
    function Ws(e, n = Ks) {
      const a = function (e, n) {
        const a = Hs(e),
          t = Hs(n);
        if (void 0 === a || void 0 === t) return;
        for (let e = 0; e < 3; e += 1) if (a.core[e] !== t.core[e]) return a.core[e] < t.core[e] ? -1 : 1;
        if (void 0 === a.prerelease || void 0 === t.prerelease) return a.prerelease === t.prerelease ? 0 : void 0 === a.prerelease ? 1 : -1;
        const s = Math.max(a.prerelease.length, t.prerelease.length);
        for (let e = 0; e < s; e += 1) {
          const n = a.prerelease[e],
            s = t.prerelease[e];
          if (void 0 === n || void 0 === s) return void 0 === n ? -1 : 1;
          if (n === s) continue;
          const o = /^\d+$/.test(n) ? Number(n) : void 0,
            r = /^\d+$/.test(s) ? Number(s) : void 0;
          return void 0 !== o && void 0 !== r ? o < r ? -1 : 1 : void 0 !== o ? -1 : void 0 !== r ? 1 : n < s ? -1 : 1;
        }
        return 0;
      }(e, n);
      return void 0 === a || a >= 0;
    }
    function Hs(e) {
      const n = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+.*)?$/.exec(e.trim());
      if (null !== n) return {
        core: [Number(n[1]), Number(n[2]), Number(n[3])],
        prerelease: n[4]?.split(".")
      };
    }
    const zs = (e, n) => (0, as.setTimeout)(e, void 0, {
      signal: n
    });
    class Zs extends Error {
      constructor(e, n, a) {
        super(e), this.code = n, this.detail = a, this.name = "PermanentDownloadError";
      }
    }
    async function Xs(e, n, a, t, s = zs) {
      let o;
      for (let r = 0; r < 3; r += 1) {
        r > 0 && (await s(100 * r + Math.floor(50 * Math.random()), a));
        try {
          return await Qs(e, n, a, t);
        } catch (e) {
          if (a.aborted || e instanceof Zs) throw e;
          o = e;
        }
      }
      throw o ?? new Error(`${Qa.productName} download failed`);
    }
    async function Qs(e, {
      maxBytes: n,
      expectedBytes: a
    }, t, s) {
      t.throwIfAborted();
      const o = await s(e, {
        method: "GET",
        redirect: "manual",
        signal: t
      });
      if (o.redirected || o.status >= 300 && o.status < 400) throw new Zs("the release host redirected the download; a proxy or captive portal may be intercepting it", "proxy_blocked", `HTTP ${o.status}`);
      if (!o.ok || null === o.body) {
        const e = `HTTP ${o.status}`;
        if (401 === o.status || 407 === o.status) throw new Zs("a proxy refused the download; sign in to the proxy or configure http.proxy", "proxy_blocked", e);
        if (408 === o.status || 429 === o.status || o.status >= 500) throw new eo(o.status);
        throw new Zs(403 === o.status || 404 === o.status ? "the release host has no such release; the configured manifest may not be published yet" : "the release host refused the download", "cdn_error", e);
      }
      const r = o.headers.get("content-type") ?? "";
      if (/^text\/html\b/i.test(r)) throw new Zs("a web page answered instead of the release host; a proxy or captive portal is intercepting the download", "proxy_blocked", `content-type ${r}`);
      const i = o.headers.get("content-length"),
        m = null !== i && /^(0|[1-9][0-9]*)$/.test(i) ? Number(i) : void 0;
      if (null !== i && void 0 === m || void 0 !== m && (!Number.isSafeInteger(m) || m < 0 || m > n || void 0 !== a && m !== a)) throw new Zs("the download announced a size that does not match the manifest", "download_corrupt", `content-length ${i ?? "missing"}`);
      const l = [];
      let c = 0;
      for (const e = o.body.getReader();;) {
        const a = await e.read();
        if (a.done) break;
        if (c += a.value.byteLength, c > n) throw await e.cancel(), new Zs("the download exceeded its size limit", "download_corrupt", `more than ${n} bytes`);
        l.push(Buffer.from(a.value));
      }
      if (void 0 !== a && c !== a) throw new Zs("the download was not the size the manifest promised", "download_corrupt", `${c} of ${a} bytes`);
      return Buffer.concat(l, c);
    }
    class eo extends Error {
      constructor(e) {
        super(`${Qa.productName} download returned HTTP ${e}`), this.status = e, this.name = "TransientStatusError";
      }
    }
    const no = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "EHOSTUNREACH", "ENETUNREACH", "ENETDOWN", "EPIPE", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_SOCKET", "UND_ERR_HEADERS_TIMEOUT", "UND_ERR_BODY_TIMEOUT"]),
      ao = new Set(["UNABLE_TO_VERIFY_LEAF_SIGNATURE", "UNABLE_TO_GET_ISSUER_CERT", "UNABLE_TO_GET_ISSUER_CERT_LOCALLY", "SELF_SIGNED_CERT_IN_CHAIN", "DEPTH_ZERO_SELF_SIGNED_CERT", "CERT_HAS_EXPIRED", "CERT_UNTRUSTED", "CERT_SIGNATURE_FAILURE", "ERR_TLS_CERT_ALTNAME_INVALID", "HOSTNAME_MISMATCH"]);
    function to(e) {
      if (e instanceof Zs) return ht(e.code, e.message, e.detail);
      if (e instanceof eo) return ht("cdn_error", "the release host kept answering with an error; try again later", `HTTP ${e.status}`);
      const n = function (e) {
          const n = [];
          let a = e;
          for (let e = 0; e < 5 && a instanceof Error; e += 1) "code" in a && "string" == typeof a.code && n.push(a.code), a = a.cause;
          return n;
        }(e),
        a = St(e);
      return n.some(e => ao.has(e)) ? ht("proxy_blocked", `the release host's TLS certificate could not be verified; a corporate proxy may be intercepting HTTPS — trust its root certificate or allow ${Qa.productName} downloads`, a) : n.some(e => no.has(e)) || n.includes("ABORT_ERR") || e instanceof Error && ("AbortError" === e.name || "TimeoutError" === e.name) || /fetch failed|network|timed? ?out/i.test(a) ? ht("offline", "the release host could not be reached; check the network connection or proxy and try again", a) : void 0;
    }
    const so = "computer-use-sidecar",
      oo = 16777216,
      ro = "Anysphere",
      io = "Cursor",
      mo = {
        x64: "x86_64-pc-windows-msvc",
        arm64: "aarch64-pc-windows-msvc"
      },
      lo = "[A-Za-z0-9][A-Za-z0-9._-]*",
      co = new RegExp(`^${lo}$`),
      uo = new RegExp(`^/${so}/releases/${lo}/${lo}/[0-9a-f]{40}-win32-(x64|arm64)\\.json$`),
      po = /^[0-9a-f]{64}$/,
      To = /^[0-9a-f]{40}$/,
      _o = E.Yj().min(1),
      go = E.re({
        schemaVersion: E.eu(1),
        platform: E.eu("win32"),
        arch: E.k5(["x64", "arm64"]),
        lane: E.Yj().regex(co),
        sourceBranch: _o,
        sourceSha: E.Yj().regex(To),
        runtimeSha: E.Yj().regex(To),
        cursorVersion: E.Yj().regex(co),
        sidecarVersion: E.Yj().regex(co),
        sidecarBuild: E.ai().int().positive(),
        parentPipeline: _o.nullable(),
        parentBuildId: _o.nullable(),
        protocolMajor: E.ai().int().positive(),
        toolchain: E.re({
          rustc: _o,
          target: _o
        }),
        artifact: E.re({
          name: E.Yj().regex(/^Cursor-Computer-Use-[A-Za-z0-9._-]+-win32-(x64|arm64)\.exe$/),
          sha256: E.Yj().regex(po),
          bytes: E.ai().int().positive().max(oo),
          url: _o
        }),
        executable: E.re({
          name: _o,
          unsignedSha256: E.Yj().regex(po),
          signedSha256: E.Yj().regex(po),
          bytes: E.ai().int().positive().max(oo)
        }),
        signature: E.re({
          publisherCommonName: _o,
          thumbprint: E.Yj().regex(/^[0-9a-f]{40}$/),
          account: _o,
          profile: _o,
          timestamped: E.eu(!0)
        }),
        manifestEmbedded: E.eu(!0)
      });
    class ko extends Error {
      constructor(e) {
        super(e), this.name = "WindowsSidecarManifestError";
      }
    }
    function fo(e, n) {
      let a;
      try {
        a = new URL(e);
      } catch {
        throw new ko(`${Qa.productName} ${n} URL is invalid`);
      }
      if ("https:" !== a.protocol || "downloads.cursor.com" !== a.hostname || "" !== a.port || "" !== a.username || "" !== a.password || "" !== a.search || "" !== a.hash) throw new ko(`${Qa.productName} ${n} URL is not allowed`);
      return a;
    }
    function ho(e, n) {
      const a = fo(e, "manifest"),
        t = uo.exec(a.pathname);
      if (null === t) throw new ko(`${Qa.productName} manifest URL must name an exact immutable Windows release`);
      if (t[1] !== n) throw new ko(`${Qa.productName} manifest URL is for ${t[1]}, not ${n}`);
      return a;
    }
    function vo(e, n) {
      const a = Qa,
        t = ho(n.manifestUrl, n.arch);
      let s;
      try {
        s = JSON.parse(e);
      } catch {
        throw new ko(`${a.productName} manifest is not valid JSON`);
      }
      const o = go.safeParse(s);
      if (!o.success) throw new ko(`${a.productName} manifest schema is invalid`);
      const r = o.data,
        i = n.protocolMajor ?? 1;
      if (r.protocolMajor !== i) throw new ko(`${a.productName} manifest protocol is incompatible`);
      if (r.arch !== n.arch) throw new ko(`${a.productName} manifest is for ${r.arch}, not ${n.arch}`);
      if (t.pathname !== `/${so}/releases/${(m = r).lane}/${m.cursorVersion}/${m.sourceSha}-win32-${m.arch}.json`) throw new ko(`${a.productName} manifest URL does not match its identity`);
      var m, l, c;
      if (r.executable.name !== a.executableName || r.artifact.name !== (l = r.sidecarVersion, c = r.arch, `Cursor-Computer-Use-${l}-win32-${c}.exe`) || r.toolchain.target !== mo[r.arch]) throw new ko(`${a.productName} manifest does not describe the ${a.productName} sidecar`);
      if (!a.pinnedSignerSubjects.includes(r.signature.publisherCommonName) || r.signature.account !== ro || r.signature.profile !== io) throw new ko(`${a.productName} manifest names a signer this client does not pin`);
      if (r.artifact.sha256 !== r.executable.signedSha256 || r.artifact.bytes !== r.executable.bytes || r.executable.unsignedSha256 === r.executable.signedSha256) throw new ko(`${a.productName} manifest artifact and executable disagree`);
      if (fo(r.artifact.url, "artifact").pathname !== function (e, n) {
        return `/${so}/artifacts/sha256/${e}/${n}`;
      }(r.artifact.sha256, r.artifact.name)) throw new ko(`${a.productName} artifact URL is not content-addressed`);
      return r;
    }
    const yo = Qa,
      Eo = "manifest.json",
      So = ".staged-",
      No = ".retired-",
      Io = ".metadata-",
      Ro = E.re({
        schemaVersion: E.eu(1),
        manifestUrl: E.Yj().min(1),
        sha256: E.Yj().regex(/^[0-9a-f]{64}$/)
      }),
      wo = {
        fetch: (e, n) => fetch(e, n),
        backoff: zs,
        verifySigner: qt,
        isPidAlive: e => {
          try {
            return process.kill(e, 0), !0;
          } catch (e) {
            return e instanceof Error && "code" in e && "EPERM" === e.code;
          }
        },
        now: () => Date.now()
      };