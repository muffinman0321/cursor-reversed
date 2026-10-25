class je {
      constructor(e) {
        if (this.directoryListCache = new Map(), this.completeFlatListCache = new Map(), this.listCacheGenerationByTarget = new Map(), this.knownLargeTargets = new Map(), this.now = e.now ?? Date.now, this.directoryListCacheTtlMs = e.flatFileListCacheTtlMs ?? 1e3, this.mintTokenHeaders = e.mintTokenHeaders, this.rpcTimeoutMs = function (e) {
          if (void 0 === e) return ze;
          if (!Number.isFinite(e) || e < 0) return ze;
          return Math.floor(e);
        }(e.rpcTimeoutMs), this.largeTargetTtlMs = function (e) {
          if (void 0 === e || !Number.isFinite(e)) return qe;
          return Math.min(Ke, Math.max(6e4, Math.floor(e)));
        }(e.largeTargetTtlMs), void 0 !== e.client) this.client = e.client;else {
          if (void 0 === e.transport) throw new Error("BcsAgentStoreTransport requires either `client` or `transport`.");
          this.client = (0, j.UU)(We(e.service), e.transport);
        }
      }
      async mintToken(e, t) {
        try {
          const i = await this.invokeRpc(t => this.client.mintAgentStoreToken(function (e) {
            switch (e.kind) {
              case "share":
                return new r.dy({
                  shareId: e.shareId
                });
              case "store":
                return new r.dy({
                  storeId: e.storeId
                });
              case "source":
                return new r.dy({
                  source: new r.x$({
                    kind: Qe(e.sourceKind),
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
            token: i.token,
            expiresAtMs: Number(i.expiresAtMs),
            storeIds: [...(i.storeIds.length > 0 ? i.storeIds : i.agentIds)]
          };
        } catch (e) {
          throw yt(e);
        }
      }
      async listFiles({
        token: e,
        storeId: t,
        relPath: i,
        shareId: s,
        signal: n,
        tombstoneMode: r,
        tombstonesSinceMs: o,
        ifVersionEqual: a
      }) {
        return await this.fetchCachedDirectoryList({
          token: e,
          storeId: t,
          relPath: i,
          shareId: s,
          signal: n,
          tombstoneMode: r,
          tombstonesSinceMs: o,
          ...("" === i && void 0 !== a && "" !== a ? {
            ifVersionEqual: a
          } : {})
        });
      }
      async presignReads({
        token: e,
        storeId: t,
        relPaths: i,
        shareId: s,
        signal: n
      }) {
        try {
          return (await this.invokeRpc(e => this.client.presignAgentStoreReads(new r.xN(void 0 !== s ? {
            shareId: s,
            relPaths: [...i]
          } : {
            storeId: t,
            relPaths: [...i]
          }), e), Xe(e.token, n))).instructions.map(e => ({
            relPath: e.relPath,
            url: e.url,
            expiresAtMs: Number(e.expiresAtMs)
          }));
        } catch (e) {
          throw yt(e);
        }
      }
      async presignWrites({
        token: e,
        storeId: t,
        files: i,
        signal: s
      }) {
        this.invalidateListCache({
          storeId: t
        });
        const n = new Map(i.map(e => [v(e.relPath), e.sha]));
        for (const e of i) {
          if (void 0 !== e.baseEtag && !0 === e.expectAbsent) throw new Error(`Agent store write for ${e.relPath} sets both baseEtag and expectAbsent; they are mutually exclusive`);
          if (void 0 !== e.baseEtag && 0 === Ne(e.baseEtag).length) throw new Error(`Agent store write for ${e.relPath} carries an empty baseEtag`);
        }
        try {
          return (await this.invokeRpc(e => this.client.presignAgentStoreWrites(new r.WJ({
            storeId: t,
            supportsSignedContentLength: !0,
            files: i.map(e => new r.Mx({
              relPath: e.relPath,
              sizeBytes: BigInt(e.size),
              sha: e.sha,
              multipartParts: e.multipartParts?.map(e => new r.Ws({
                partNumber: e.partNumber,
                offsetBytes: BigInt(e.offsetBytes),
                sizeBytes: BigInt(e.sizeBytes),
                checksumSha256: new Uint8Array(e.checksumSha256)
              })),
              ...(void 0 !== e.baseEtag ? {
                precondition: {
                  case: "baseEtag",
                  value: Ne(e.baseEtag)
                }
              } : !0 === e.expectAbsent ? {
                precondition: {
                  case: "expectAbsent",
                  value: !0
                }
              } : {})
            }))
          }), e), Xe(e.token, s))).instructions.map((e, t) => {
            const s = e.relPath;
            let r = i[t]?.sha;
            try {
              r = n.get(v(s)) ?? r;
            } catch {}
            if (void 0 === r) throw new Error(`BCS presign write response missing requested file: ${s}`);
            return {
              relPath: s,
              sha: r,
              url: e.url,
              headers: {
                ...e.headers
              },
              expiresAtMs: Number(e.expiresAtMs),
              ...(void 0 !== e.multipart ? {
                multipart: Ze(e.multipart)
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
                conflict: Ye(e.conflict)
              } : {})
            };
          });
        } catch (e) {
          throw yt(e);
        }
      }
      async completeMultipartWrites({
        token: e,
        storeId: t,
        completions: i,
        signal: s
      }) {
        this.invalidateListCache({
          storeId: t
        });
        try {
          const n = await this.invokeRpc(e => this.client.completeAgentStoreMultipartWrites(new r.bB({
            storeId: t,
            completions: i.map(e => function (e) {
              return new r.kk({
                context: tt(e.context),
                parts: e.parts.map(e => new r.OQ({
                  partNumber: e.partNumber,
                  etag: e.etag,
                  checksumSha256: new Uint8Array(e.checksumSha256)
                }))
              });
            }(e))
          }), e), Xe(e.token, s));
          return function ({
            inputs: e,
            results: t
          }) {
            const i = Array.from({
              length: e.length
            });
            for (const s of t) {
              const t = it({
                inputCount: e.length,
                inputIndex: s.inputIndex,
                kind: "complete"
              });
              if (void 0 !== i[t]) throw new l(`BCS multipart complete response repeated inputIndex ${t}`);
              const n = v(e[t].context.relPath),
                r = st({
                  relPath: s.relPath,
                  inputIndex: t,
                  kind: "complete"
                });
              if (r !== n) throw new l(`BCS multipart complete response relPath mismatch at inputIndex ${t}`);
              i[t] = rt({
                result: s,
                relPath: r
              });
            }
            return nt({
              ordered: i,
              kind: "complete"
            });
          }({
            inputs: i,
            results: n.results
          });
        } catch (e) {
          throw yt(e);
        } finally {
          this.invalidateListCache({
            storeId: t
          });
        }
      }
      async abortMultipartWrites({
        token: e,
        storeId: t,
        uploads: i,
        signal: s
      }) {
        try {
          const n = await this.invokeRpc(e => this.client.abortAgentStoreMultipartWrites(new r.mr({
            storeId: t,
            uploads: i.map(e => function (e) {
              return new r.Sz({
                context: tt(e.context)
              });
            }(e))
          }), e), Xe(e.token, s));
          return function ({
            inputs: e,
            results: t
          }) {
            const i = Array.from({
              length: e.length
            });
            for (const s of t) {
              const t = it({
                inputCount: e.length,
                inputIndex: s.inputIndex,
                kind: "abort"
              });
              if (void 0 !== i[t]) throw new l(`BCS multipart abort response repeated inputIndex ${t}`);
              const n = v(e[t].context.relPath),
                r = st({
                  relPath: s.relPath,
                  inputIndex: t,
                  kind: "abort"
                });
              if (r !== n) throw new l(`BCS multipart abort response relPath mismatch at inputIndex ${t}`);
              i[t] = ot({
                result: s,
                relPath: r
              });
            }
            return nt({
              ordered: i,
              kind: "abort"
            });
          }({
            inputs: i,
            results: n.results
          });
        } catch (e) {
          throw yt(e);
        }
      }
      invalidateListCache({
        storeId: e,
        shareId: t
      }) {
        const i = new Set([`self:${e}`]);
        void 0 !== t && i.add(`share:${t}`);
        for (const e of i) this.listCacheGenerationByTarget.set(e, (this.listCacheGenerationByTarget.get(e) ?? 0) + 1), this.knownLargeTargets.delete(e);
        for (const e of this.directoryListCache.keys()) {
          const t = e.split("\0", 1)[0];
          void 0 !== t && i.has(t) && this.directoryListCache.delete(e);
        }
        for (const e of this.completeFlatListCache.keys()) {
          const t = e.split("\0", 1)[0];
          void 0 !== t && i.has(t) && this.completeFlatListCache.delete(e);
        }
      }
      async checkVersions({
        entries: e,
        signal: t
      }) {
        const i = e[0];
        if (void 0 === i) return [];
        const s = this.client.checkAgentStoreVersions;
        if (void 0 === s) throw new l("Agent store client cannot check listing versions");
        try {
          const n = await this.invokeRpc(t => s.call(this.client, new r.rX({
            entries: e.map((e, t) => new r.eH({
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
          }), t), Xe(i.token, t));
          if (n.results.length !== e.length || n.results.some((e, t) => e.requestId !== String(t))) throw new l(`Agent store version check answered ${n.results.length} of ${e.length} entries out of order`);
          return n.results.map(e => ({
            status: Ve(e.status),
            version: e.version
          }));
        } catch (e) {
          throw yt(e);
        }
      }
      rootListingPrefersCompleteFlatStore(e) {
        return !this.isKnownLargeTarget(mt(e));
      }
      fetchCachedDirectoryList(e) {
        if (!0 === e.signal?.aborted) {
          const t = e.signal.reason;
          return Promise.reject(t instanceof Error ? t : new DOMException("The operation was aborted", "AbortError"));
        }
        const t = this.now();
        for (const [e, i] of this.completeFlatListCache) i.expiresAtMs <= t && this.completeFlatListCache.delete(e);
        const i = dt(e),
          s = this.completeFlatListCache.get(i);
        if (void 0 !== s) return Promise.resolve(U({
          files: s.files,
          relPath: e.relPath,
          tombstones: s.tombstones,
          listingComplete: !0,
          removedSubdirs: s.removedSubdirs,
          tombstoneWatermarkMs: s.tombstoneWatermarkMs,
          tombstoneFloorMs: s.tombstoneFloorMs,
          version: s.version
        }));
        const n = function ({
          token: e,
          storeId: t,
          relPath: i,
          shareId: s,
          tombstoneMode: n,
          tombstonesSinceMs: r,
          ifVersionEqual: o
        }) {
          return `${mt({
            storeId: t,
            shareId: s
          })}\0${e.token}\0${ft(i)}\0${lt({
            tombstoneMode: n,
            tombstonesSinceMs: r
          })}\0${o ?? ""}`;
        }(e);
        let r = this.directoryListCache.get(n);
        if (void 0 === r || r.expiresAtMs <= t) {
          for (const [e, i] of this.directoryListCache) i.expiresAtMs <= t && this.directoryListCache.delete(e);
          const i = this.fetchDirectoryList(e).then(e => (gt(e) && this.directoryListCache.get(n)?.promise === i && this.directoryListCache.delete(n), e)).catch(e => {
            throw this.directoryListCache.get(n)?.promise === i && this.directoryListCache.delete(n), e;
          });
          r = {
            promise: i,
            expiresAtMs: t + this.directoryListCacheTtlMs
          }, this.directoryListCache.set(n, r);
        }
        return r.promise;
      }
      isKnownLargeTarget(e) {
        const t = this.knownLargeTargets.get(e);
        return void 0 !== t && (!(t <= this.now()) || (this.knownLargeTargets.delete(e), !1));
      }
      async fetchDirectoryList({
        token: e,
        storeId: t,
        relPath: i,
        shareId: s,
        signal: n,
        tombstoneMode: o,
        tombstonesSinceMs: a,
        ifVersionEqual: l
      }) {
        try {
          const c = new Map(),
            h = new Set(),
            u = new Map(),
            m = new Set(),
            f = new Set(),
            p = mt({
              storeId: t,
              shareId: s
            }),
            g = this.listCacheGenerationByTarget.get(p) ?? 0,
            y = "" === i && !this.isKnownLargeTarget(p),
            v = function ({
              tombstoneMode: e,
              tombstonesSinceMs: t
            }) {
              switch (e) {
                case r.hw.OMIT:
                  return {
                    tombstoneMode: r.hw.OMIT
                  };
                case r.hw.SINCE:
                  {
                    const e = ct(t);
                    return void 0 === e ? {} : {
                      tombstoneMode: r.hw.SINCE,
                      tombstonesSinceMs: BigInt(e)
                    };
                  }
                default:
                  return {};
              }
            }({
              tombstoneMode: o,
              tombstonesSinceMs: a
            });
          let M,
            S,
            w,
            P = "",
            b = 0,
            R = !1;
          const k = void 0 !== l && "" !== l,
            I = e => {
              const t = ht(e.tombstoneWatermarkMs),
                i = ht(e.tombstoneFloorMs);
              if (!R) return M = t, S = i, void (R = !0);
              M = ut(M, t), S = ut(S, i);
            };
          do {
            if (b += 1, b > 10) throw new d("Agent store directory listing exceeded 10 pages");
            const R = await this.invokeRpc(e => this.client.listAgentStoreDirectory(new r.zc({
              ...(void 0 !== s ? {
                shareId: s
              } : {
                storeId: t
              }),
              relativePath: i,
              pageSize: 1e3,
              pageToken: P,
              preferCompleteFlatStore: y && "" === P,
              ...v,
              ...(k && "" === P ? {
                ifVersionEqual: l
              } : {})
            }), e), Xe(e.token, n));
            if (I(R), R.notModified) {
              if ("" !== P || !k) throw new d("Agent store directory listing answered not_modified without a matching condition");
              return {
                files: [],
                subdirs: [],
                tombstones: [],
                removedSubdirs: [],
                listingComplete: !1,
                notModified: !0,
                version: "" === R.version ? l : R.version,
                ...(void 0 !== M ? {
                  tombstoneWatermarkMs: M
                } : {}),
                ...(void 0 !== S ? {
                  tombstoneFloorMs: S
                } : {})
              };
            }
            if ("" === P && (w = "" === R.version ? void 0 : R.version), R.mode === r.NG.COMPLETE_FLAT_STORE) {
              const i = R.files.map(e => ({
                  relPath: e.relPath,
                  etag: Ne(e.etag),
                  size: Number(e.sizeBytes),
                  serverMtimeMs: Number(e.lastModifiedMs)
                })),
                n = Je(R.tombstones);
              if (i.length + n.length > Ue) throw new d("Agent store directory listing exceeded 10000 entries");
              const r = U({
                files: i,
                relPath: "",
                tombstones: n,
                listingComplete: !0,
                removedSubdirs: R.removedSubdirs,
                tombstoneWatermarkMs: M,
                tombstoneFloorMs: S,
                version: w
              });
              return (this.listCacheGenerationByTarget.get(p) ?? 0) !== g || gt(r) || this.completeFlatListCache.set(dt({
                token: e,
                storeId: t,
                shareId: s,
                tombstoneMode: o,
                tombstonesSinceMs: a
              }), {
                files: i,
                tombstones: n,
                removedSubdirs: r.removedSubdirs ?? [],
                tombstoneWatermarkMs: M,
                tombstoneFloorMs: S,
                version: w,
                expiresAtMs: this.now() + this.directoryListCacheTtlMs
              }), (this.listCacheGenerationByTarget.get(p) ?? 0) === g && this.knownLargeTargets.delete(p), r;
            }
            y && "" === P && (this.listCacheGenerationByTarget.get(p) ?? 0) === g && this.knownLargeTargets.set(p, this.now() + this.largeTargetTtlMs);
            for (const e of R.files) c.set(e.relPath, {
              relPath: e.relPath,
              etag: Ne(e.etag),
              size: Number(e.sizeBytes),
              serverMtimeMs: Number(e.lastModifiedMs)
            });
            for (const e of R.subdirs) {
              const t = pt(e);
              "" !== t && h.add(t);
            }
            for (const e of Je(R.tombstones)) u.set(e.relPath, e);
            for (const e of R.removedSubdirs) {
              const t = pt(e);
              "" !== t && m.add(t);
            }
            for (const e of [...h]) m.has(e) && h.delete(e);
            if (c.size + h.size + u.size > Ue) throw new d("Agent store directory listing exceeded 10000 entries");
            if (P = R.nextPageToken, "" !== P && f.has(P)) throw new d("Agent store directory listing repeated a page token");
            "" !== P && f.add(P);
          } while ("" !== P);
          return {
            files: [...c.values()].sort((e, t) => e.relPath.localeCompare(t.relPath)),
            subdirs: [...h].sort(),
            tombstones: [...u.values()].sort((e, t) => e.relPath.localeCompare(t.relPath)),
            removedSubdirs: [...m].sort(),
            listingComplete: !0,
            ...(void 0 !== M ? {
              tombstoneWatermarkMs: M
            } : {}),
            ...(void 0 !== S ? {
              tombstoneFloorMs: S
            } : {}),
            ...(void 0 !== w ? {
              version: w
            } : {})
          };
        } catch (e) {
          throw yt(e);
        }
      }
      async deleteFiles({
        token: e,
        storeId: t,
        files: i,
        signal: s
      }) {
        for (const e of i) if (0 === Ne(e.baseEtag).length) throw new Error(`Agent store delete for ${e.relPath} carries an empty baseEtag`);
        this.invalidateListCache({
          storeId: t
        });
        try {
          const n = (await this.invokeRpc(e => this.client.deleteAgentStoreFiles(new r.uM({
            storeId: t,
            files: i.map(e => new r.gu({
              relPath: e.relPath,
              baseEtag: Ne(e.baseEtag),
              ...(void 0 !== e.mutationId ? {
                mutationId: e.mutationId
              } : {})
            }))
          }), e), Xe(e.token, s))).results.map(e => {
            const t = ft(e.relPath),
              i = Ne(e.tombstoneEtag);
            switch (e.status) {
              case r._O.DELETED:
                return {
                  relPath: t,
                  status: "deleted",
                  tombstoneEtag: i
                };
              case r._O.ALREADY_DELETED:
                return {
                  relPath: t,
                  status: "already_deleted",
                  ...(i.length > 0 ? {
                    tombstoneEtag: i
                  } : {})
                };
              case r._O.CONFLICT:
                {
                  const i = Ne(e.currentEtag);
                  return {
                    relPath: t,
                    status: "conflict",
                    ...(i.length > 0 ? {
                      currentEtag: i
                    } : {})
                  };
                }
              case r._O.UNSPECIFIED:
                throw new Error(`BCS delete returned UNSPECIFIED status for ${t}`);
              default:
                throw new Error(`BCS delete returned an unknown status for ${t}: ${e.status}`);
            }
          });
          return this.invalidateListCache({
            storeId: t
          }), n;
        } catch (e) {
          throw yt(e);
        }
      }
      async rmdir({
        token: e,
        storeId: t,
        relPath: i,
        signal: s
      }) {
        this.invalidateListCache({
          storeId: t
        });
        try {
          await this.invokeRpc(e => this.client.rmdirAgentStore(new r.q5({
            storeId: t,
            relPath: i
          }), e), Xe(e.token, s)), this.invalidateListCache({
            storeId: t
          });
        } catch (e) {
          throw yt(e);
        }
      }
      buildCallOptions(e) {
        if (this.rpcTimeoutMs <= 0) return {
          options: e,
          timeoutSignal: void 0
        };
        const t = AbortSignal.timeout(this.rpcTimeoutMs),
          i = void 0 !== e?.signal ? AbortSignal.any([e.signal, t]) : t;
        return {
          options: {
            ...e,
            timeoutMs: this.rpcTimeoutMs,
            signal: i
          },
          timeoutSignal: t
        };
      }
      async invokeRpc(e, t) {
        const {
          options: i,
          timeoutSignal: s
        } = this.buildCallOptions(t);
        return await function (e, {
          signal: t,
          timeoutSignal: i
        }) {
          if (void 0 === t) return e;
          if (t.aborted) return Promise.reject(He({
            signal: t,
            timeoutSignal: i
          }));
          return new Promise((s, n) => {
            const r = () => {
                o(), n(He({
                  signal: t,
                  timeoutSignal: i
                }));
              },
              o = () => {
                t.removeEventListener("abort", r);
              };
            t.addEventListener("abort", r, {
              once: !0
            }), e.then(e => {
              o(), s(e);
            }, e => {
              o(), i?.aborted && function (e) {
                if (e instanceof Error && "AbortError" === e.name) return !0;
                if (e instanceof H.T) return e.code === G.C.Canceled || e.code === G.C.DeadlineExceeded;
                return !1;
              }(e) ? n(Ge(i)) : n(e);
            });
          });
        }(e(i), {
          signal: i?.signal,
          timeoutSignal: s
        });
      }
    }
    function He({
      signal: e,
      timeoutSignal: t
    }) {
      if (t?.aborted) return Ge(t);
      const i = e.reason;
      if (i instanceof H.T) return i;
      if (i instanceof Error && "AbortError" === i.name) return new H.T(i.message, G.C.Canceled);
      const s = i instanceof Error && i.message.length > 0 ? i.message : "agent store RPC canceled";
      return new H.T(s, G.C.Canceled);
    }
    function Ge(e) {
      const t = e.reason;
      if (t instanceof H.T) return t;
      const i = t instanceof Error && t.message.length > 0 ? t.message : "agent store RPC deadline exceeded";
      return new H.T(i, G.C.DeadlineExceeded);
    }
    function Ve(e) {
      switch (e) {
        case r.UI.UNCHANGED:
          return "unchanged";
        case r.UI.CHANGED:
          return "changed";
        case r.UI.UNAUTHORIZED:
          return "unauthorized";
        default:
          return "error";
      }
    }
    function Je(e) {
      return (e ?? []).map(e => ({
        relPath: ft(e.relPath),
        tombstoneEtag: Ne(e.tombstoneEtag),
        deletedAtMs: Number(e.deletedAtMs)
      }));
    }
    function Qe(e) {
      switch (e) {
        case "cloud":
          return r.as.CLOUD;
        case "local":
          return r.as.LOCAL;
        case "user":
          return r.as.USER;
        case "team":
          return r.as.TEAM;
        case "automation":
          return r.as.AUTOMATION;
      }
    }
    function Xe(e, t) {
      return {
        headers: {
          [$e]: e
        },
        ...(void 0 !== t ? {
          signal: t
        } : {})
      };
    }
    function Ye(e) {
      return {
        relPath: e.relPath,
        url: e.url,
        headers: {
          ...e.headers
        },
        expiresAtMs: Number(e.expiresAtMs),
        ...(void 0 !== e.multipart ? {
          multipart: Ze(e.multipart)
        } : {})
      };
    }
    function Ze(e) {
      if (void 0 === e.context) throw new l("BCS multipart write instruction is missing context");
      return {
        context: (t = e.context, {
          uploadId: t.uploadId,
          storeId: t.storeId,
          relPath: t.relPath,
          sizeBytes: Number(t.sizeBytes),
          sha: t.sha,
          expectedPartCount: t.expectedPartCount,
          precondition: et(t.precondition),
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
    function et(e) {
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
    function tt(e) {
      return new r.jU({
        uploadId: e.uploadId,
        storeId: e.storeId,
        relPath: e.relPath,
        sizeBytes: BigInt(e.sizeBytes),
        sha: e.sha,
        expectedPartCount: e.expectedPartCount,
        precondition: et(e.precondition),
        sessionId: e.sessionId
      });
    }
    function it({
      inputCount: e,
      inputIndex: t,
      kind: i
    }) {
      if (!Number.isInteger(t) || t < 0 || t >= e) throw new l(`BCS multipart ${i} response returned out-of-range inputIndex ${t}`);
      return t;
    }
    function st(e) {
      try {
        return v(e.relPath);
      } catch {
        throw new l(`BCS multipart ${e.kind} response returned an invalid relPath at inputIndex ${e.inputIndex}`);
      }
    }
    function nt({
      ordered: e,
      kind: t
    }) {
      const i = [];
      for (const [s, n] of e.entries()) {
        if (void 0 === n) throw new l(`BCS multipart ${t} response missing result for inputIndex ${s}`);
        i.push(n);
      }
      return i;
    }
    function rt({
      result: e,
      relPath: t
    }) {
      switch (e.outcome.case) {
        case "success":
          return {
            kind: "success",
            relPath: t,
            etag: Ne(e.outcome.value.etag)
          };
        case "failure":
          return {
            kind: "failure",
            relPath: t,
            code: at(e.outcome.value.code)
          };
        case void 0:
          return {
            kind: "failure",
            relPath: t,
            code: "internal"
          };
      }
    }
    function ot({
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
            code: at(e.outcome.value.code)
          };
        case void 0:
          return {
            kind: "failure",
            relPath: t,
            code: "internal"
          };
      }
    }
    function at(e) {
      switch (e) {
        case r.l4.UNSPECIFIED:
          return "internal";
        case r.l4.PRECONDITION_FAILED:
          return "precondition_failed";
        case r.l4.UPLOAD_NOT_FOUND:
          return "upload_not_found";
        case r.l4.INVALID_PARTS:
          return "invalid_parts";
        case r.l4.CHECKSUM_MISMATCH:
          return "checksum_mismatch";
        case r.l4.TRANSIENT:
          return "transient";
        case r.l4.INTERNAL:
          return "internal";
        case r.l4.RESTART_REQUIRED:
          return "restart_required";
        default:
          return "unknown";
      }
    }
    function dt({
      token: e,
      storeId: t,
      shareId: i,
      tombstoneMode: s,
      tombstonesSinceMs: n
    }) {
      return `${mt({
        storeId: t,
        shareId: i
      })}\0${e.token}\0${lt({
        tombstoneMode: s,
        tombstonesSinceMs: n
      })}`;
    }
    function lt({
      tombstoneMode: e,
      tombstonesSinceMs: t
    }) {
      switch (e) {
        case r.hw.OMIT:
          return "omit";
        case r.hw.SINCE:
          return void 0 === ct(t) ? "include" : `since:${t}`;
        default:
          return "include";
      }
    }
    function ct(e) {
      if (void 0 !== e && Number.isSafeInteger(e) && !(e <= 0)) return e;
    }
    function ht(e) {
      if (void 0 !== e) {
        if ("bigint" == typeof e) {
          if (e <= BigInt(0) || e > BigInt(Number.MAX_SAFE_INTEGER)) return;
          return Number(e);
        }
        if (Number.isSafeInteger(e) && !(e <= 0)) return e;
      }
    }
    function ut(e, t) {
      if (void 0 !== e && void 0 !== t) return Math.min(e, t);
    }
    function mt({
      storeId: e,
      shareId: t
    }) {
      return void 0 !== t ? `share:${t}` : `self:${e}`;
    }
    function ft(e) {
      return e.replaceAll("\\", "/").replace(/^\/+/, "").replace(/\/+$/, "");
    }
    function pt(e) {
      return e.replace(/\/+$/, "");
    }
    function gt(e) {
      return (e.skippedUnsafeEntries ?? 0) > 0 && 0 === e.files.length;
    }
    function yt(e) {
      return e instanceof H.T ? e.code === G.C.Unauthenticated || e.code === G.C.PermissionDenied ? new o(e.message, {
        cause: e
      }) : Pe(e) ? new a(e.message) : e : e;
    }
    class vt {
      constructor(e = {}) {
        this.inFlight = 0, this.overcommitted = 0, this.waiting = [], this.priorityWaiting = [];
        const t = e.max ?? 4;
        if (!Number.isInteger(t) || t <= 0) throw new Error(`BoundedConcurrencyQueue max must be a positive integer, got ${t}`);
        const i = e.reservedForPriority ?? 0;
        if (!Number.isInteger(i) || i < 0) throw new Error(`BoundedConcurrencyQueue reservedForPriority must be a non-negative integer, got ${i}`);
        this.max = t, this.reservedForPriority = Math.min(i, t - 1), this.abortReleasesSlot = !0 === e.abortReleasesSlot;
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
      async run(e, t, i) {
        if (await this.acquire(t, i), !0 === i?.aborted) throw this.releaseSlot(), i.reason;
        const s = this.holdSlot(i);
        try {
          return await e();
        } finally {
          s();
        }
      }
      acquire(e, t) {
        if (!0 === t?.aborted) return Promise.reject(t.reason);
        if (this.inFlight < this.limitFor(e)) return this.inFlight++, Promise.resolve();
        const i = e ? this.priorityWaiting : this.waiting;
        return new Promise((e, s) => {
          const n = () => {
              const e = i.indexOf(r);
              -1 !== e && i.splice(e, 1), s(t?.reason);
            },
            r = () => (t?.removeEventListener("abort", n), !0 === t?.aborted ? (s(t.reason), !1) : (e(), !0));
          t?.addEventListener("abort", n, {
            once: !0
          }), i.push(r);
        });
      }
      holdSlot(e) {
        if (!this.abortReleasesSlot || void 0 === e) return () => this.releaseSlot();
        let t = !1;
        const i = () => {
          t = !0, this.overcommitted++, this.releaseSlot();
        };
        return e.addEventListener("abort", i, {
          once: !0
        }), () => {
          e.removeEventListener("abort", i), t ? this.overcommitted-- : this.releaseSlot();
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
    var Mt = i(93181),
      St = i(90393),
      wt = i(84683),
      Pt = i(75149),
      bt = i(83737);
    const Rt = "agent_store_sync.client.",
      kt = /^[a-zA-Z0-9_.:\-/]+$/;
    function It(e) {
      if (0 === e.length) return "other";
      const t = e.length > 64 ? e.slice(0, 64) : e;
      return kt.test(t) ? t : "other";
    }