function B({
        fsModule: e,
        absDir: t,
        relDir: r,
        base: n,
        result: s,
        expectedDev: o,
        expectedIno: i
      }) {
        let a, c;
        try {
          a = e.readdirSync(t, {
            withFileTypes: !0
          });
        } catch (e) {
          if (q(e) && "ENOENT" === e.code) return void s.refusals.push({
            relPath: 0 === r.length ? "." : r,
            reason: "not_regular_file"
          });
          throw e;
        }
        try {
          c = e.lstatSync(t);
        } catch (e) {
          if (q(e) && "ENOENT" === e.code) return void s.refusals.push({
            relPath: 0 === r.length ? "." : r,
            reason: "not_regular_file"
          });
          throw e;
        }
        if (!c.isSymbolicLink() && c.isDirectory() && c.dev === o && c.ino === i) for (const o of a) {
          if ("." === o.name || ".." === o.name) continue;
          let i;
          try {
            i = v(o.name);
          } catch {
            s.refusals.push({
              relPath: D({
                dir: r,
                segment: o.name
              }),
              reason: "not_regular_file"
            });
            continue;
          }
          const a = D({
              dir: r,
              segment: i
            }),
            c = h.join(t, i);
          if (!x({
            parent: n,
            candidate: c
          })) {
            s.refusals.push({
              relPath: a,
              reason: "not_regular_file"
            });
            continue;
          }
          let l;
          try {
            l = e.lstatSync(c);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) continue;
            throw e;
          }
          l.isSymbolicLink() ? s.refusals.push({
            relPath: a,
            reason: "symlink_refused"
          }) : l.isDirectory() ? B({
            fsModule: e,
            absDir: c,
            relDir: a,
            base: n,
            result: s,
            expectedDev: l.dev,
            expectedIno: l.ino
          }) : l.isFile() ? s.files.push({
            relPath: a,
            absPath: c,
            size: l.size,
            mtimeMs: l.mtimeMs,
            dev: l.dev,
            ino: l.ino
          }) : s.refusals.push({
            relPath: a,
            reason: "not_regular_file"
          });
        } else s.refusals.push({
          relPath: 0 === r.length ? "." : r,
          reason: c.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
        });
      }
      function D({
        dir: e,
        segment: t
      }) {
        return 0 === e.length ? t : `${e}/${t}`;
      }
      function q(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      function N(e, t) {
        const r = h.parse(e),
          n = e.slice(r.root.length).split(h.sep).filter(e => e.length > 0);
        let s = r.root;
        for (const e of n) {
          let r;
          s = h.join(s, e);
          try {
            r = t.lstatSync(s);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) return;
            throw e;
          }
          if (r.isSymbolicLink()) throw new f({
            code: "symlink_refused",
            message: `Refusing to walk agent store path whose ancestor is a symlink: ${s}`,
            failedPath: s
          });
        }
      }
      function F({
        relPath: e,
        listedDir: t,
        removed: r
      }) {
        for (const n of r) if (e !== n && e.startsWith(`${n}/`)) return t !== n && !t.startsWith(`${n}/`);
        return !1;
      }
      function U({
        files: e,
        relPath: t,
        tombstones: r,
        listingComplete: n,
        removedSubdirs: s,
        tombstoneWatermarkMs: o,
        tombstoneFloorMs: i,
        version: a,
        notModified: c
      }) {
        if (!0 === c) throw new Error("adaptFlatAgentStoreList: a notModified answer is not a listing");
        const l = function (e) {
            if ("" === e) return "";
            return w(e);
          }(t),
          u = function (e) {
            if (0 === e.length) return "";
            return `${e.replace(/\/$/, "")}/`;
          }(l),
          d = new Set(),
          p = [];
        let m = 0;
        const h = new Set();
        for (const e of s ?? []) try {
          h.add(w(e));
        } catch {
          m += 1;
        }
        for (const t of e) {
          let e;
          try {
            e = w(t.relPath);
          } catch {
            m += 1;
            continue;
          }
          L({
            prefix: u,
            relObjectPath: e,
            subdirs: d
          }), e.startsWith(u) && (F({
            relPath: e,
            listedDir: l,
            removed: h
          }) || p.push({
            ...t,
            relPath: e
          }));
        }
        for (const e of h) d.delete(e);
        return {
          files: p.sort((e, t) => e.relPath.localeCompare(t.relPath)),
          subdirs: [...d].sort(),
          ...(void 0 !== r ? {
            tombstones: r
          } : {}),
          ...(void 0 !== n ? {
            listingComplete: n
          } : {}),
          ...(h.size > 0 ? {
            removedSubdirs: [...h].sort()
          } : {}),
          ...(void 0 !== o ? {
            tombstoneWatermarkMs: o
          } : {}),
          ...(void 0 !== i ? {
            tombstoneFloorMs: i
          } : {}),
          ...(void 0 !== a && "" !== a ? {
            version: a
          } : {}),
          skippedUnsafeEntries: m
        };
      }
      function L({
        prefix: e,
        relObjectPath: t,
        subdirs: r
      }) {
        if (!t.startsWith(e)) return;
        const n = t.slice(e.length),
          s = n.indexOf("/");
        s > 0 && r.add(`${e}${n.slice(0, s)}`);
      }
      var $ = r(13342);
      const j = {
        typeName: "aiserver.v1.AgentStoreService",
        methods: {
          listAgentStores: {
            name: "ListAgentStores",
            I: o.vz,
            O: o.xL,
            kind: $.MethodKind.Unary
          },
          listAgentStoreEntries: {
            name: "ListAgentStoreEntries",
            I: o.uH,
            O: o.i1,
            kind: $.MethodKind.Unary
          },
          readAgentStoreFile: {
            name: "ReadAgentStoreFile",
            I: o.uj,
            O: o.Em,
            kind: $.MethodKind.Unary
          },
          writeAgentStoreDocument: {
            name: "WriteAgentStoreDocument",
            I: o.Hr,
            O: o._I,
            kind: $.MethodKind.Unary
          },
          setAgentStoreDocumentVisibility: {
            name: "SetAgentStoreDocumentVisibility",
            I: o.V8,
            O: o.ph,
            kind: $.MethodKind.Unary
          },
          mintAgentStoreToken: {
            name: "MintAgentStoreToken",
            I: o.dy,
            O: o.Nj,
            kind: $.MethodKind.Unary
          },
          listAgentStoreFiles: {
            name: "ListAgentStoreFiles",
            I: o.JN,
            O: o.NS,
            kind: $.MethodKind.Unary
          },
          listAgentStoreDirectory: {
            name: "ListAgentStoreDirectory",
            I: o.zc,
            O: o.p0,
            kind: $.MethodKind.Unary
          },
          checkAgentStoreVersions: {
            name: "CheckAgentStoreVersions",
            I: o.rX,
            O: o.X8,
            kind: $.MethodKind.Unary
          },
          presignAgentStoreReads: {
            name: "PresignAgentStoreReads",
            I: o.xN,
            O: o.tK,
            kind: $.MethodKind.Unary
          },
          presignAgentStoreWrites: {
            name: "PresignAgentStoreWrites",
            I: o.WJ,
            O: o.GL,
            kind: $.MethodKind.Unary
          },
          completeAgentStoreMultipartWrites: {
            name: "CompleteAgentStoreMultipartWrites",
            I: o.bB,
            O: o.t3,
            kind: $.MethodKind.Unary
          },
          abortAgentStoreMultipartWrites: {
            name: "AbortAgentStoreMultipartWrites",
            I: o.mr,
            O: o.U4,
            kind: $.MethodKind.Unary
          },
          acquireAgentStoreFileLock: {
            name: "AcquireAgentStoreFileLock",
            I: o.rd,
            O: o.N5,
            kind: $.MethodKind.Unary
          },
          renewAgentStoreFileLock: {
            name: "RenewAgentStoreFileLock",
            I: o.a1,
            O: o.aZ,
            kind: $.MethodKind.Unary
          },
          releaseAgentStoreFileLock: {
            name: "ReleaseAgentStoreFileLock",
            I: o.sc,
            O: o.qZ,
            kind: $.MethodKind.Unary
          },
          getAgentStoreFileLock: {
            name: "GetAgentStoreFileLock",
            I: o.bH,
            O: o.Hm,
            kind: $.MethodKind.Unary
          },
          deleteAgentStoreFiles: {
            name: "DeleteAgentStoreFiles",
            I: o.uM,
            O: o.OM,
            kind: $.MethodKind.Unary
          },
          rmdirAgentStore: {
            name: "RmdirAgentStore",
            I: o.q5,
            O: o.q$,
            kind: $.MethodKind.Unary
          },
          undeleteAgentStoreFiles: {
            name: "UndeleteAgentStoreFiles",
            I: o.FF,
            O: o.xQ,
            kind: $.MethodKind.Unary
          },
          listAgentStoreTombstones: {
            name: "ListAgentStoreTombstones",
            I: o.I1,
            O: o.aU,
            kind: $.MethodKind.Unary
          },
          shareAgentStore: {
            name: "ShareAgentStore",
            I: o.FT,
            O: o.fp,
            kind: $.MethodKind.Unary
          },
          unshareAgentStore: {
            name: "UnshareAgentStore",
            I: o.Og,
            O: o.Qv,
            kind: $.MethodKind.Unary
          },
          listSharedAgentStores: {
            name: "ListSharedAgentStores",
            I: o.WQ,
            O: o.op,
            kind: $.MethodKind.Unary
          }
        }
      };
      var G = r(12986),
        z = r(67918),
        W = r(8592);
      const H = "agent.v1.";
      class K extends W.HL {
        static get runtime() {
          return (0, W.kU)(this, "runtime", $.proto3);
        }
        static $p() {
          return H;
        }
      }
      $.proto3, $.proto3, $.proto3, $.proto3, $.proto3, $.proto3, $.proto3, $.proto3, $.proto3, $.proto3;
      var V = (0, W.QT)($.proto3, H, "ResourceScope", [[0, "UNSPECIFIED"], [1, "POD_VM"], [2, "CONTAINER"], [3, "HOST"]], 1),
        Y = (0, W.QT)($.proto3, H, "ResourcePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1);
      class Q extends K {
        constructor(e) {
          super(), this.scope = V.UNSPECIFIED, this.memoryLimitBytes = $.protoInt64.zero, this.cpuLimitMcores = 0, this.diskLimitBytes = $.protoInt64.zero, this.workspacePath = "", $.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return $.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["ResourceLimits|1 scope #0|2 memory_limit_bytes 4|3 cpu_limit_mcores 13|4 disk_limit_bytes 4|5 workspace_path 9|6 display_label 9?", V];
        }
      }
      class X extends K {
        constructor(e) {
          super(), this.sampledAtMs = $.protoInt64.zero, this.memoryUsedBytes = $.protoInt64.zero, this.memoryAvailableBytes = $.protoInt64.zero, this.cpuUsedMcores = 0, this.diskUsedBytes = $.protoInt64.zero, this.pressure = Y.UNSPECIFIED, $.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return $.proto3.util.equals(X, e, t);
        }
        static $() {
          return ["ResourceSample|1 sampled_at_ms 3|2 memory_used_bytes 4|3 memory_available_bytes 4|4 cpu_used_mcores 13|5 disk_used_bytes 4|6 pressure #0", Y];
        }
      }
      class Z extends K {
        constructor(e) {
          super(), this.history = [], this.nextCursor = "", $.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return $.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["GetResourceUsageResponse|1 limits #0|2 current #1|3 history #1*|4 next_cursor 9", Q, X];
        }
      }
      var ee = r(38445);