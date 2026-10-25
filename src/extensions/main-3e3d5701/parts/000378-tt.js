class tt {
        constructor(e) {
          if (this.directoryListCache = new Map(), this.completeFlatListCache = new Map(), this.listCacheGenerationByTarget = new Map(), this.knownLargeTargets = new Map(), this.now = e.now ?? Date.now, this.directoryListCacheTtlMs = e.flatFileListCacheTtlMs ?? 1e3, this.mintTokenHeaders = e.mintTokenHeaders, this.rpcTimeoutMs = function (e) {
            if (void 0 === e) return Xe;
            if (!Number.isFinite(e) || e < 0) return Xe;
            return Math.floor(e);
          }(e.rpcTimeoutMs), this.largeTargetTtlMs = function (e) {
            if (void 0 === e || !Number.isFinite(e)) return Ze;
            return Math.min(et, Math.max(6e4, Math.floor(e)));
          }(e.largeTargetTtlMs), void 0 !== e.client) this.client = e.client;else {
            if (void 0 === e.transport) throw new Error("BcsAgentStoreTransport requires either `client` or `transport`.");
            this.client = (0, re.UU)(Qe(e.service), e.transport);
          }
        }
        async mintToken(e, t) {
          try {
            const r = await this.invokeRpc(t => this.client.mintAgentStoreToken(function (e) {
              switch (e.kind) {
                case "share":
                  return new o.dy({
                    shareId: e.shareId
                  });
                case "store":
                  return new o.dy({
                    storeId: e.storeId
                  });
                case "source":
                  return new o.dy({
                    source: new o.x$({
                      kind: it(e.sourceKind),
                      sourceId: e.sourceId
                    })
                  });
              }
            }(e), t), {
              ...(void 0 === this.mintTokenHeaders ? {} : {
                headers: {
                  ...this.mintTokenHeaders
                }
              }),
              ...(void 0 === t?.signal ? {} : {
                signal: t.signal
              })
            });
            return {
              token: r.token,
              expiresAtMs: Number(r.expiresAtMs),
              storeIds: [...(r.storeIds.length > 0 ? r.storeIds : r.agentIds)]
            };
          } catch (e) {
            throw Tt(e);
          }
        }
        async listFiles({
          token: e,
          storeId: t,
          relPath: r,
          shareId: n,
          signal: s,
          tombstoneMode: o,
          tombstonesSinceMs: i,
          ifVersionEqual: a
        }) {
          return await this.fetchCachedDirectoryList({
            token: e,
            storeId: t,
            relPath: r,
            shareId: n,
            signal: s,
            tombstoneMode: o,
            tombstonesSinceMs: i,
            ...("" === r && void 0 !== a && "" !== a ? {
              ifVersionEqual: a
            } : {})
          });
        }
        async presignReads({
          token: e,
          storeId: t,
          relPaths: r,
          shareId: n,
          signal: s
        }) {
          try {
            return (await this.invokeRpc(e => this.client.presignAgentStoreReads(new o.xN(void 0 !== n ? {
              shareId: n,
              relPaths: [...r]
            } : {
              storeId: t,
              relPaths: [...r]
            }), e), at(e.token, s))).instructions.map(e => ({
              relPath: e.relPath,
              url: e.url,
              expiresAtMs: Number(e.expiresAtMs)
            }));
          } catch (e) {
            throw Tt(e);
          }
        }
        async presignWrites({
          token: e,
          storeId: t,
          files: r,
          signal: n
        }) {
          this.invalidateListCache({
            storeId: t
          });
          const s = new Map(r.map(e => [w(e.relPath), e.sha]));
          for (const e of r) {
            if (void 0 !== e.baseEtag && !0 === e.expectAbsent) throw new Error(`Agent store write for ${e.relPath} sets both baseEtag and expectAbsent; they are mutually exclusive`);
            if (void 0 !== e.baseEtag && 0 === ze(e.baseEtag).length) throw new Error(`Agent store write for ${e.relPath} carries an empty baseEtag`);
          }
          try {
            return (await this.invokeRpc(e => this.client.presignAgentStoreWrites(new o.WJ({
              storeId: t,
              supportsSignedContentLength: !0,
              files: r.map(e => new o.Mx({
                relPath: e.relPath,
                sizeBytes: BigInt(e.size),
                sha: e.sha,
                multipartParts: e.multipartParts?.map(e => new o.Ws({
                  partNumber: e.partNumber,
                  offsetBytes: BigInt(e.offsetBytes),
                  sizeBytes: BigInt(e.sizeBytes),
                  checksumSha256: new Uint8Array(e.checksumSha256)
                })),
                ...(void 0 !== e.baseEtag ? {
                  precondition: {
                    case: "baseEtag",
                    value: ze(e.baseEtag)
                  }
                } : !0 === e.expectAbsent ? {
                  precondition: {
                    case: "expectAbsent",
                    value: !0
                  }
                } : {})
              }))
            }), e), at(e.token, n))).instructions.map((e, t) => {
              const n = e.relPath;
              let o = r[t]?.sha;
              try {
                o = s.get(w(n)) ?? o;
              } catch {}
              if (void 0 === o) throw new Error(`BCS presign write response missing requested file: ${n}`);
              return {
                relPath: n,
                sha: o,
                url: e.url,
                headers: {
                  ...e.headers
                },
                expiresAtMs: Number(e.expiresAtMs),
                ...(void 0 !== e.multipart ? {
                  multipart: lt(e.multipart)
                } : {}),
                ...(e.primaryPreconditionFailed ? {
                  primaryPreconditionFailed: !0
                } : {}),
                ...(void 0 !== e.lockRedirect ? {
                  lockRedirect: {
                    conflictRelPath: e.lockRedirect.conflictRelPath,
                    lockExpiresAtMs: Number(e.lockRedirect.lockExpiresAtMs)
                  }
                } : {}),
                ...(void 0 !== e.conflict ? {
                  conflict: ct(e.conflict)
                } : {})
              };
            });
          } catch (e) {
            throw Tt(e);
          }
        }
        async completeMultipartWrites({
          token: e,
          storeId: t,
          completions: r,
          signal: n
        }) {
          this.invalidateListCache({
            storeId: t
          });
          try {
            const s = await this.invokeRpc(e => this.client.completeAgentStoreMultipartWrites(new o.bB({
              storeId: t,
              completions: r.map(e => function (e) {
                return new o.kk({
                  context: dt(e.context),
                  parts: e.parts.map(e => new o.OQ({
                    partNumber: e.partNumber,
                    etag: e.etag,
                    checksumSha256: new Uint8Array(e.checksumSha256)
                  }))
                });
              }(e))
            }), e), at(e.token, n));
            return function ({
              inputs: e,
              results: t
            }) {
              const r = Array.from({
                length: e.length
              });
              for (const n of t) {
                const t = pt({
                  inputCount: e.length,
                  inputIndex: n.inputIndex,
                  kind: "complete"
                });
                if (void 0 !== r[t]) throw new l(`BCS multipart complete response repeated inputIndex ${t}`);
                const s = w(e[t].context.relPath),
                  o = mt({
                    relPath: n.relPath,
                    inputIndex: t,
                    kind: "complete"
                  });
                if (o !== s) throw new l(`BCS multipart complete response relPath mismatch at inputIndex ${t}`);
                r[t] = ft({
                  result: n,
                  relPath: o
                });
              }
              return ht({
                ordered: r,
                kind: "complete"
              });
            }({
              inputs: r,
              results: s.results
            });
          } catch (e) {
            throw Tt(e);
          } finally {
            this.invalidateListCache({
              storeId: t
            });
          }
        }
        async abortMultipartWrites({
          token: e,
          storeId: t,
          uploads: r,
          signal: n
        }) {
          try {
            const s = await this.invokeRpc(e => this.client.abortAgentStoreMultipartWrites(new o.mr({
              storeId: t,
              uploads: r.map(e => function (e) {
                return new o.Sz({
                  context: dt(e.context)
                });
              }(e))
            }), e), at(e.token, n));
            return function ({
              inputs: e,
              results: t
            }) {
              const r = Array.from({
                length: e.length
              });
              for (const n of t) {
                const t = pt({
                  inputCount: e.length,
                  inputIndex: n.inputIndex,
                  kind: "abort"
                });
                if (void 0 !== r[t]) throw new l(`BCS multipart abort response repeated inputIndex ${t}`);
                const s = w(e[t].context.relPath),
                  o = mt({
                    relPath: n.relPath,
                    inputIndex: t,
                    kind: "abort"
                  });
                if (o !== s) throw new l(`BCS multipart abort response relPath mismatch at inputIndex ${t}`);
                r[t] = gt({
                  result: n,
                  relPath: o
                });
              }
              return ht({
                ordered: r,
                kind: "abort"
              });
            }({
              inputs: r,
              results: s.results
            });
          } catch (e) {
            throw Tt(e);
          }
        }
        invalidateListCache({
          storeId: e,
          shareId: t
        }) {
          const r = new Set([`self:${e}`]);
          void 0 !== t && r.add(`share:${t}`);
          for (const e of r) this.listCacheGenerationByTarget.set(e, (this.listCacheGenerationByTarget.get(e) ?? 0) + 1), this.knownLargeTargets.delete(e);
          for (const e of this.directoryListCache.keys()) {
            const t = e.split("\0", 1)[0];
            void 0 !== t && r.has(t) && this.directoryListCache.delete(e);
          }
          for (const e of this.completeFlatListCache.keys()) {
            const t = e.split("\0", 1)[0];
            void 0 !== t && r.has(t) && this.completeFlatListCache.delete(e);
          }
        }
        async checkVersions({
          entries: e,
          signal: t
        }) {
          const r = e[0];
          if (void 0 === r) return [];
          const n = this.client.checkAgentStoreVersions;
          if (void 0 === n) throw new l("Agent store client cannot check listing versions");
          try {
            const s = await this.invokeRpc(t => n.call(this.client, new o.rX({
              entries: e.map((e, t) => new o.eH({
                requestId: String(t),
                ...(void 0 !== e.shareId ? {
                  shareId: e.shareId
                } : {
                  storeId: e.storeId
                }),
                token: e.token,
                version: e.version,
                preferCompleteFlatStore: e.preferCompleteFlatStore
              }))
            }), t), at(r.token, t));
            if (s.results.length !== e.length || s.results.some((e, t) => e.requestId !== String(t))) throw new l(`Agent store version check answered ${s.results.length} of ${e.length} entries out of order`);
            return s.results.map(e => ({
              status: st(e.status),
              version: e.version
            }));
          } catch (e) {
            throw Tt(e);
          }
        }
        rootListingPrefersCompleteFlatStore(e) {
          return !this.isKnownLargeTarget(kt(e));
        }
        fetchCachedDirectoryList(e) {
          if (!0 === e.signal?.aborted) {
            const t = e.signal.reason;
            return Promise.reject(t instanceof Error ? t : new DOMException("The operation was aborted", "AbortError"));
          }
          const t = this.now();
          for (const [e, r] of this.completeFlatListCache) r.expiresAtMs <= t && this.completeFlatListCache.delete(e);
          const r = wt(e),
            n = this.completeFlatListCache.get(r);
          if (void 0 !== n) return Promise.resolve(U({
            files: n.files,
            relPath: e.relPath,
            tombstones: n.tombstones,
            listingComplete: !0,
            removedSubdirs: n.removedSubdirs,
            tombstoneWatermarkMs: n.tombstoneWatermarkMs,
            tombstoneFloorMs: n.tombstoneFloorMs,
            version: n.version
          }));
          const s = function ({
            token: e,
            storeId: t,
            relPath: r,
            shareId: n,
            tombstoneMode: s,
            tombstonesSinceMs: o,
            ifVersionEqual: i
          }) {
            return `${kt({
              storeId: t,
              shareId: n
            })}\0${e.token}\0${xt(r)}\0${vt({
              tombstoneMode: s,
              tombstonesSinceMs: o
            })}\0${i ?? ""}`;
          }(e);
          let o = this.directoryListCache.get(s);
          if (void 0 === o || o.expiresAtMs <= t) {
            for (const [e, r] of this.directoryListCache) r.expiresAtMs <= t && this.directoryListCache.delete(e);
            const r = this.fetchDirectoryList(e).then(e => (It(e) && this.directoryListCache.get(s)?.promise === r && this.directoryListCache.delete(s), e)).catch(e => {
              throw this.directoryListCache.get(s)?.promise === r && this.directoryListCache.delete(s), e;
            });
            o = {
              promise: r,
              expiresAtMs: t + this.directoryListCacheTtlMs
            }, this.directoryListCache.set(s, o);
          }
          return o.promise;
        }
        isKnownLargeTarget(e) {
          const t = this.knownLargeTargets.get(e);
          return void 0 !== t && (!(t <= this.now()) || (this.knownLargeTargets.delete(e), !1));
        }
        async fetchDirectoryList({
          token: e,
          storeId: t,
          relPath: r,
          shareId: n,
          signal: s,
          tombstoneMode: i,
          tombstonesSinceMs: a,
          ifVersionEqual: l
        }) {
          try {
            const u = new Map(),
              d = new Set(),
              p = new Map(),
              m = new Set(),
              h = new Set(),
              f = kt({
                storeId: t,
                shareId: n
              }),
              g = this.listCacheGenerationByTarget.get(f) ?? 0,
              y = "" === r && !this.isKnownLargeTarget(f),
              w = function ({
                tombstoneMode: e,
                tombstonesSinceMs: t
              }) {
                switch (e) {
                  case o.hw.OMIT:
                    return {
                      tombstoneMode: o.hw.OMIT
                    };
                  case o.hw.SINCE:
                    {
                      const e = _t(t);
                      return void 0 === e ? {} : {
                        tombstoneMode: o.hw.SINCE,
                        tombstonesSinceMs: BigInt(e)
                      };
                    }
                  default:
                    return {};
                }
              }({
                tombstoneMode: i,
                tombstonesSinceMs: a
              });
            let v,
              _,
              b,
              S = "",
              k = 0,
              x = !1;
            const E = void 0 !== l && "" !== l,
              I = e => {
                const t = bt(e.tombstoneWatermarkMs),
                  r = bt(e.tombstoneFloorMs);
                if (!x) return v = t, _ = r, void (x = !0);
                v = St(v, t), _ = St(_, r);
              };
            do {
              if (k += 1, k > 10) throw new c("Agent store directory listing exceeded 10 pages");
              const x = await this.invokeRpc(e => this.client.listAgentStoreDirectory(new o.zc({
                ...(void 0 !== n ? {
                  shareId: n
                } : {
                  storeId: t
                }),
                relativePath: r,
                pageSize: 1e3,
                pageToken: S,
                preferCompleteFlatStore: y && "" === S,
                ...w,
                ...(E && "" === S ? {
                  ifVersionEqual: l
                } : {})
              }), e), at(e.token, s));
              if (I(x), x.notModified) {
                if ("" !== S || !E) throw new c("Agent store directory listing answered not_modified without a matching condition");
                return {
                  files: [],
                  subdirs: [],
                  tombstones: [],
                  removedSubdirs: [],
                  listingComplete: !1,
                  notModified: !0,
                  version: "" === x.version ? l : x.version,
                  ...(void 0 !== v ? {
                    tombstoneWatermarkMs: v
                  } : {}),
                  ...(void 0 !== _ ? {
                    tombstoneFloorMs: _
                  } : {})
                };
              }
              if ("" === S && (b = "" === x.version ? void 0 : x.version), x.mode === o.NG.COMPLETE_FLAT_STORE) {
                const r = x.files.map(e => ({
                    relPath: e.relPath,
                    etag: ze(e.etag),
                    size: Number(e.sizeBytes),
                    serverMtimeMs: Number(e.lastModifiedMs)
                  })),
                  s = ot(x.tombstones);
                if (r.length + s.length > Ye) throw new c("Agent store directory listing exceeded 10000 entries");
                const o = U({
                  files: r,
                  relPath: "",
                  tombstones: s,
                  listingComplete: !0,
                  removedSubdirs: x.removedSubdirs,
                  tombstoneWatermarkMs: v,
                  tombstoneFloorMs: _,
                  version: b
                });
                return (this.listCacheGenerationByTarget.get(f) ?? 0) !== g || It(o) || this.completeFlatListCache.set(wt({
                  token: e,
                  storeId: t,
                  shareId: n,
                  tombstoneMode: i,
                  tombstonesSinceMs: a
                }), {
                  files: r,
                  tombstones: s,
                  removedSubdirs: o.removedSubdirs ?? [],
                  tombstoneWatermarkMs: v,
                  tombstoneFloorMs: _,
                  version: b,
                  expiresAtMs: this.now() + this.directoryListCacheTtlMs
                }), (this.listCacheGenerationByTarget.get(f) ?? 0) === g && this.knownLargeTargets.delete(f), o;
              }
              y && "" === S && (this.listCacheGenerationByTarget.get(f) ?? 0) === g && this.knownLargeTargets.set(f, this.now() + this.largeTargetTtlMs);
              for (const e of x.files) u.set(e.relPath, {
                relPath: e.relPath,
                etag: ze(e.etag),
                size: Number(e.sizeBytes),
                serverMtimeMs: Number(e.lastModifiedMs)
              });
              for (const e of x.subdirs) {
                const t = Et(e);
                "" !== t && d.add(t);
              }
              for (const e of ot(x.tombstones)) p.set(e.relPath, e);
              for (const e of x.removedSubdirs) {
                const t = Et(e);
                "" !== t && m.add(t);
              }
              for (const e of [...d]) m.has(e) && d.delete(e);
              if (u.size + d.size + p.size > Ye) throw new c("Agent store directory listing exceeded 10000 entries");
              if (S = x.nextPageToken, "" !== S && h.has(S)) throw new c("Agent store directory listing repeated a page token");
              "" !== S && h.add(S);
            } while ("" !== S);
            return {
              files: [...u.values()].sort((e, t) => e.relPath.localeCompare(t.relPath)),
              subdirs: [...d].sort(),
              tombstones: [...p.values()].sort((e, t) => e.relPath.localeCompare(t.relPath)),
              removedSubdirs: [...m].sort(),
              listingComplete: !0,
              ...(void 0 !== v ? {
                tombstoneWatermarkMs: v
              } : {}),
              ...(void 0 !== _ ? {
                tombstoneFloorMs: _
              } : {}),
              ...(void 0 !== b ? {
                version: b
              } : {})
            };
          } catch (e) {
            throw Tt(e);
          }
        }
        async deleteFiles({
          token: e,
          storeId: t,
          files: r,
          signal: n
        }) {
          for (const e of r) if (0 === ze(e.baseEtag).length) throw new Error(`Agent store delete for ${e.relPath} carries an empty baseEtag`);
          this.invalidateListCache({
            storeId: t
          });
          try {
            const s = (await this.invokeRpc(e => this.client.deleteAgentStoreFiles(new o.uM({
              storeId: t,
              files: r.map(e => new o.gu({
                relPath: e.relPath,
                baseEtag: ze(e.baseEtag),
                ...(void 0 !== e.mutationId ? {
                  mutationId: e.mutationId
                } : {})
              }))
            }), e), at(e.token, n))).results.map(e => {
              const t = xt(e.relPath),
                r = ze(e.tombstoneEtag);
              switch (e.status) {
                case o._O.DELETED:
                  return {
                    relPath: t,
                    status: "deleted",
                    tombstoneEtag: r
                  };
                case o._O.ALREADY_DELETED:
                  return {
                    relPath: t,
                    status: "already_deleted",
                    ...(r.length > 0 ? {
                      tombstoneEtag: r
                    } : {})
                  };
                case o._O.CONFLICT:
                  {
                    const r = ze(e.currentEtag);
                    return {
                      relPath: t,
                      status: "conflict",
                      ...(r.length > 0 ? {
                        currentEtag: r
                      } : {})
                    };
                  }
                case o._O.UNSPECIFIED:
                  throw new Error(`BCS delete returned UNSPECIFIED status for ${t}`);
                default:
                  throw new Error(`BCS delete returned an unknown status for ${t}: ${e.status}`);
              }
            });
            return this.invalidateListCache({
              storeId: t
            }), s;
          } catch (e) {
            throw Tt(e);
          }
        }
        async rmdir({
          token: e,
          storeId: t,
          relPath: r,
          signal: n
        }) {
          this.invalidateListCache({
            storeId: t
          });
          try {
            await this.invokeRpc(e => this.client.rmdirAgentStore(new o.q5({
              storeId: t,
              relPath: r
            }), e), at(e.token, n)), this.invalidateListCache({
              storeId: t
            });
          } catch (e) {
            throw Tt(e);
          }
        }
        buildCallOptions(e) {
          if (this.rpcTimeoutMs <= 0) return {
            options: e,
            timeoutSignal: void 0
          };
          const t = AbortSignal.timeout(this.rpcTimeoutMs),
            r = void 0 !== e?.signal ? AbortSignal.any([e.signal, t]) : t;
          return {
            options: {
              ...e,
              timeoutMs: this.rpcTimeoutMs,
              signal: r
            },
            timeoutSignal: t
          };
        }
        async invokeRpc(e, t) {
          const {
            options: r,
            timeoutSignal: n
          } = this.buildCallOptions(t);
          return await function (e, {
            signal: t,
            timeoutSignal: r
          }) {
            if (void 0 === t) return e;
            if (t.aborted) return Promise.reject(rt({
              signal: t,
              timeoutSignal: r
            }));
            return new Promise((n, s) => {
              const o = () => {
                  i(), s(rt({
                    signal: t,
                    timeoutSignal: r
                  }));
                },
                i = () => {
                  t.removeEventListener("abort", o);
                };
              t.addEventListener("abort", o, {
                once: !0
              }), e.then(e => {
                i(), n(e);
              }, e => {
                i(), r?.aborted && function (e) {
                  if (e instanceof Error && "AbortError" === e.name) return !0;
                  if (e instanceof ne.T) return e.code === se.C.Canceled || e.code === se.C.DeadlineExceeded;
                  return !1;
                }(e) ? s(nt(r)) : s(e);
              });
            });
          }(e(r), {
            signal: r?.signal,
            timeoutSignal: n
          });
        }
      }
      function rt({
        signal: e,
        timeoutSignal: t
      }) {
        if (t?.aborted) return nt(t);
        const r = e.reason;
        if (r instanceof ne.T) return r;
        if (r instanceof Error && "AbortError" === r.name) return new ne.T(r.message, se.C.Canceled);
        const n = r instanceof Error && r.message.length > 0 ? r.message : "agent store RPC canceled";
        return new ne.T(n, se.C.Canceled);
      }
      function nt(e) {
        const t = e.reason;
        if (t instanceof ne.T) return t;
        const r = t instanceof Error && t.message.length > 0 ? t.message : "agent store RPC deadline exceeded";
        return new ne.T(r, se.C.DeadlineExceeded);
      }
      function st(e) {
        switch (e) {
          case o.UI.UNCHANGED:
            return "unchanged";
          case o.UI.CHANGED:
            return "changed";
          case o.UI.UNAUTHORIZED:
            return "unauthorized";
          default:
            return "error";
        }
      }
      function ot(e) {
        return (e ?? []).map(e => ({
          relPath: xt(e.relPath),
          tombstoneEtag: ze(e.tombstoneEtag),
          deletedAtMs: Number(e.deletedAtMs)
        }));
      }
      function it(e) {
        switch (e) {
          case "cloud":
            return o.as.CLOUD;
          case "local":
            return o.as.LOCAL;
          case "user":
            return o.as.USER;
          case "team":
            return o.as.TEAM;
          case "automation":
            return o.as.AUTOMATION;
        }
      }
      function at(e, t) {
        return {
          headers: {
            [Ve]: e
          },
          ...(void 0 !== t ? {
            signal: t
          } : {})
        };
      }
      function ct(e) {
        return {
          relPath: e.relPath,
          url: e.url,
          headers: {
            ...e.headers
          },
          expiresAtMs: Number(e.expiresAtMs),
          ...(void 0 !== e.multipart ? {
            multipart: lt(e.multipart)
          } : {})
        };
      }
      function lt(e) {
        if (void 0 === e.context) throw new l("BCS multipart write instruction is missing context");
        return {
          context: (t = e.context, {
            uploadId: t.uploadId,
            storeId: t.storeId,
            relPath: t.relPath,
            sizeBytes: Number(t.sizeBytes),
            sha: t.sha,
            expectedPartCount: t.expectedPartCount,
            precondition: ut(t.precondition),
            sessionId: t.sessionId
          }),
          parts: e.parts.map(e => ({
            partNumber: e.partNumber,
            url: e.url,
            headers: {
              ...e.headers
            },
            offsetBytes: Number(e.offsetBytes),
            sizeBytes: Number(e.sizeBytes)
          })),
          partUrlsExpiresAtMs: Number(e.partUrlsExpiresAtMs)
        };
        var t;
      }
      function ut(e) {
        switch (e.case) {
          case "baseEtag":
            return {
              case: "baseEtag",
              value: e.value
            };
          case "expectAbsent":
            return {
              case: "expectAbsent",
              value: e.value
            };
          case void 0:
            return {
              case: void 0
            };
        }
      }
      function dt(e) {
        return new o.jU({
          uploadId: e.uploadId,
          storeId: e.storeId,
          relPath: e.relPath,
          sizeBytes: BigInt(e.sizeBytes),
          sha: e.sha,
          expectedPartCount: e.expectedPartCount,
          precondition: ut(e.precondition),
          sessionId: e.sessionId
        });
      }
      function pt({
        inputCount: e,
        inputIndex: t,
        kind: r
      }) {
        if (!Number.isInteger(t) || t < 0 || t >= e) throw new l(`BCS multipart ${r} response returned out-of-range inputIndex ${t}`);
        return t;
      }
      function mt(e) {
        try {
          return w(e.relPath);
        } catch {
          throw new l(`BCS multipart ${e.kind} response returned an invalid relPath at inputIndex ${e.inputIndex}`);
        }
      }
      function ht({
        ordered: e,
        kind: t
      }) {
        const r = [];
        for (const [n, s] of e.entries()) {
          if (void 0 === s) throw new l(`BCS multipart ${t} response missing result for inputIndex ${n}`);
          r.push(s);
        }
        return r;
      }
      function ft({
        result: e,
        relPath: t
      }) {
        switch (e.outcome.case) {
          case "success":
            return {
              kind: "success",
              relPath: t,
              etag: ze(e.outcome.value.etag)
            };
          case "failure":
            return {
              kind: "failure",
              relPath: t,
              code: yt(e.outcome.value.code)
            };
          case void 0:
            return {
              kind: "failure",
              relPath: t,
              code: "internal"
            };
        }
      }
      function gt({
        result: e,
        relPath: t
      }) {
        switch (e.outcome.case) {
          case "success":
            return {
              kind: "success",
              relPath: t,
              alreadyFinished: e.outcome.value.alreadyFinished
            };
          case "failure":
            return {
              kind: "failure",
              relPath: t,
              code: yt(e.outcome.value.code)
            };
          case void 0:
            return {
              kind: "failure",
              relPath: t,
              code: "internal"
            };
        }
      }
      function yt(e) {
        switch (e) {
          case o.l4.UNSPECIFIED:
            return "internal";
          case o.l4.PRECONDITION_FAILED:
            return "precondition_failed";
          case o.l4.UPLOAD_NOT_FOUND:
            return "upload_not_found";
          case o.l4.INVALID_PARTS:
            return "invalid_parts";
          case o.l4.CHECKSUM_MISMATCH:
            return "checksum_mismatch";
          case o.l4.TRANSIENT:
            return "transient";
          case o.l4.INTERNAL:
            return "internal";
          case o.l4.RESTART_REQUIRED:
            return "restart_required";
          default:
            return "unknown";
        }
      }
      function wt({
        token: e,
        storeId: t,
        shareId: r,
        tombstoneMode: n,
        tombstonesSinceMs: s
      }) {
        return `${kt({
          storeId: t,
          shareId: r
        })}\0${e.token}\0${vt({
          tombstoneMode: n,
          tombstonesSinceMs: s
        })}`;
      }
      function vt({
        tombstoneMode: e,
        tombstonesSinceMs: t
      }) {
        switch (e) {
          case o.hw.OMIT:
            return "omit";
          case o.hw.SINCE:
            return void 0 === _t(t) ? "include" : `since:${t}`;
          default:
            return "include";
        }
      }
      function _t(e) {
        if (void 0 !== e && Number.isSafeInteger(e) && !(e <= 0)) return e;
      }
      function bt(e) {
        if (void 0 !== e) {
          if ("bigint" == typeof e) {
            if (e <= BigInt(0) || e > BigInt(Number.MAX_SAFE_INTEGER)) return;
            return Number(e);
          }
          if (Number.isSafeInteger(e) && !(e <= 0)) return e;
        }
      }
      function St(e, t) {
        if (void 0 !== e && void 0 !== t) return Math.min(e, t);
      }
      function kt({
        storeId: e,
        shareId: t
      }) {
        return void 0 !== t ? `share:${t}` : `self:${e}`;
      }
      function xt(e) {
        return e.replaceAll("\\", "/").replace(/^\/+/, "").replace(/\/+$/, "");
      }
      function Et(e) {
        return e.replace(/\/+$/, "");
      }
      function It(e) {
        return (e.skippedUnsafeEntries ?? 0) > 0 && 0 === e.files.length;
      }
      function Tt(e) {
        return e instanceof ne.T ? e.code === se.C.Unauthenticated || e.code === se.C.PermissionDenied ? new i(e.message, {
          cause: e
        }) : Me(e) ? new a(e.message) : e : e;
      }
      class Ct {
        constructor(e = {}) {
          this.inFlight = 0, this.overcommitted = 0, this.waiting = [], this.priorityWaiting = [];
          const t = e.max ?? 4;
          if (!Number.isInteger(t) || t <= 0) throw new Error(`BoundedConcurrencyQueue max must be a positive integer, got ${t}`);
          const r = e.reservedForPriority ?? 0;
          if (!Number.isInteger(r) || r < 0) throw new Error(`BoundedConcurrencyQueue reservedForPriority must be a non-negative integer, got ${r}`);
          this.max = t, this.reservedForPriority = Math.min(r, t - 1), this.abortReleasesSlot = !0 === e.abortReleasesSlot;
        }
        async enqueue(e, t) {
          return await this.run(e, !1, t?.signal);
        }
        async enqueuePriority(e, t) {
          return await this.run(e, !0, t?.signal);
        }
        snapshot() {
          return {
            inFlight: this.inFlight + this.overcommitted,
            waiting: this.waiting.length + this.priorityWaiting.length,
            overcommitted: this.overcommitted
          };
        }
        async run(e, t, r) {
          if (await this.acquire(t, r), !0 === r?.aborted) throw this.releaseSlot(), r.reason;
          const n = this.holdSlot(r);
          try {
            return await e();
          } finally {
            n();
          }
        }
        acquire(e, t) {
          if (!0 === t?.aborted) return Promise.reject(t.reason);
          if (this.inFlight < this.limitFor(e)) return this.inFlight++, Promise.resolve();
          const r = e ? this.priorityWaiting : this.waiting;
          return new Promise((e, n) => {
            const s = () => {
                const e = r.indexOf(o);
                -1 !== e && r.splice(e, 1), n(t?.reason);
              },
              o = () => (t?.removeEventListener("abort", s), !0 === t?.aborted ? (n(t.reason), !1) : (e(), !0));
            t?.addEventListener("abort", s, {
              once: !0
            }), r.push(o);
          });
        }
        holdSlot(e) {
          if (!this.abortReleasesSlot || void 0 === e) return () => this.releaseSlot();
          let t = !1;
          const r = () => {
            t = !0, this.overcommitted++, this.releaseSlot();
          };
          return e.addEventListener("abort", r, {
            once: !0
          }), () => {
            e.removeEventListener("abort", r), t ? this.overcommitted-- : this.releaseSlot();
          };
        }
        releaseSlot() {
          this.inFlight--, this.drain();
        }
        limitFor(e) {
          return e ? this.max : this.max - this.reservedForPriority;
        }
        drain() {
          for (;;) {
            const e = this.inFlight < this.max ? this.priorityWaiting.shift() : void 0;
            if (void 0 !== e) {
              e() && this.inFlight++;
              continue;
            }
            const t = this.inFlight < this.limitFor(!1) ? this.waiting.shift() : void 0;
            if (void 0 === t) return;
            t() && this.inFlight++;
          }
        }
      }