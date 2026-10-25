function Cn(e, t = Dr) {
      const r = `${e.heldPath.slice(0, -7)}${xn}`;
      try {
        t.renameSync(e.heldPath, r);
      } catch (e) {
        const {
          code: t
        } = (0, ln.CA)(e);
        if ("ENOENT" !== t && "ENOTDIR" !== t) throw e;
      }
    }
    function Tn(e) {
      return e.startsWith(`${un}.`) && e.endsWith(xn);
    }
    function Pn(e) {
      return {
        sessionId: e.sessionId,
        createdAt: e.createdAtMs,
        origin: e.origin,
        hostOwnedStorage: !0,
        ...(void 0 === e.title ? {} : {
          title: e.title
        }),
        ...(void 0 === e.updatedAtMs ? {} : {
          updatedAt: e.updatedAtMs
        }),
        ...(void 0 === e.workspacePaths ? {} : {
          workspace: {
            workspacePaths: e.workspacePaths
          }
        })
      };
    }
    function An(e, t) {
      const r = e.updatedAt ?? t?.updatedAt ?? pn(e.origin, e.createdAt),
        {
          createdAt: n,
          origin: s,
          ...o
        } = e;
      return {
        ...t,
        ...o,
        ...(void 0 === r ? {} : {
          updatedAt: r
        }),
        ...(void 0 === t ? {} : Jn(e, t))
      };
    }
    function Jn(e, t) {
      const r = e.title ?? t.title,
        n = e.modelId ?? t.modelId,
        s = function (e, t) {
          if (void 0 === e) return t;
          if (void 0 !== e.displayPath || void 0 === t?.displayPath || (r = e.workspacePaths, n = t.workspacePaths, r.length !== n.length || !r.every((e, t) => e === n[t]))) return e;
          var r, n;
          return {
            ...e,
            displayPath: t.displayPath
          };
        }(e.workspace, t.workspace);
      return {
        ...(void 0 === r ? {} : {
          title: r
        }),
        ...(void 0 === n ? {} : {
          modelId: n
        }),
        ...(void 0 === s ? {} : {
          workspace: s
        })
      };
    }
    function Rn(e) {
      if (Fn(e.host, e.renderer)) return "equal";
      const t = Mn(e.host),
        r = Mn(e.renderer);
      return void 0 === t || void 0 === r ? "diverged" : function (e, t) {
        if (r = e, n = t, On(r.turns, n.turns) && Nn(r.summary, n.summary) && Nn(r.summaryArchive, n.summaryArchive) && On(r.summaryArchives, n.summaryArchives)) return "equal";
        var r, n;
        if (qn(e, t)) return "renderer-ahead";
        if (qn(t, e)) return "host-ahead";
        return "diverged";
      }(t, r);
    }
    function Bn(e) {
      const t = Mn(e.host),
        r = Mn(e.renderer);
      return {
        hostTurns: t?.turns.length,
        rendererTurns: r?.turns.length,
        commonPrefixTurns: void 0 === t || void 0 === r ? void 0 : Dn(t.turns, r.turns)
      };
    }
    function Mn(e) {
      try {
        return $t.Y9z.fromBinary(e);
      } catch {
        return;
      }
    }
    function qn(e, t) {
      return r = e.turns, n = t.turns, r.length < n.length && Dn(r, n) === r.length && Un(e.summary, t.summary) && Un(e.summaryArchive, t.summaryArchive) && (0 === e.summaryArchives.length || On(e.summaryArchives, t.summaryArchives));
      var r, n;
    }
    function On(e, t) {
      return e.length === t.length && Dn(e, t) === e.length;
    }
    function Dn(e, t) {
      const r = Math.min(e.length, t.length);
      let n = 0;
      for (; n < r && Fn(e[n], t[n]);) n++;
      return n;
    }
    function Nn(e, t) {
      return void 0 === e || void 0 === t ? e === t : Fn(e, t);
    }
    function Un(e, t) {
      return void 0 === e || void 0 !== t && Fn(e, t);
    }
    function Fn(e, t) {
      return 0 === Buffer.compare(e, t);
    }
    var $n = __webpack_require__(67640);
    const Ln = new A.cm($t.Y9z);
    let jn;
    const Gn = (0, p.h)("agent-host:storage");
    class zn extends Error {
      constructor(e) {
        super(`Session ${e.sessionId} advanced under this host: root ${e.expectedRootBlobIdHex.slice(0, 12)}… is now ${e.actualRootBlobIdHex?.slice(0, 12) ?? "gone"}…; reopen the session to continue`), this.name = "HostSessionAdvancedError", this.expectedRootBlobIdHex = e.expectedRootBlobIdHex, this.actualRootBlobIdHex = e.actualRootBlobIdHex;
      }
    }
    class Hn {
      constructor(e, t, r, n, s, o, i, a) {
        this.db = e, this.blobStore = t, this.forkStore = r, this.onRootAdvanced = o, this.instruments = i, this.now = a, this.persisting = Promise.resolve(), this.manifest = n, this.latestState = s, this.committedState = s;
      }
      static hydrate(e) {
        const {
          manifest: t
        } = e;
        if (t.sessionId !== e.expectedSessionId) throw new Error(`Host session DB for session ${e.expectedSessionId} belongs to session ${t.sessionId}`);
        const r = e.db.blobs.get(Zr(t.latestRootBlobIdHex));
        if (void 0 === r) throw new Error(`Host session root blob ${t.latestRootBlobIdHex} is missing from the local DB for session ${t.sessionId}`);
        return new Hn(e.db, e.blobStore, e.forkStore, t, Ln.deserialize(r), e.onRootAdvanced, e.instruments ?? $n.Pz.none, e.now ?? Date.now);
      }
      readListingProjection() {
        return Kr(this.db);
      }
      writeListingProjection(e) {
        this.db.transaction(() => {
          Vr(this.db, e);
        });
      }
      getConversationState() {
        return this.latestState;
      }
      getBlobStore() {
        return this.blobStore;
      }
      getManifest() {
        return this.manifest;
      }
      readCommittedRoot() {
        return an(this.db)?.latestRootBlobIdHex;
      }
      async handleCheckpoint(e, t) {
        this.latestState = t;
        const r = this.persisting.then(() => this.persistCheckpoint(e, t), () => this.persistCheckpoint(e, t));
        this.persisting = r;
        try {
          await r;
        } catch (e) {
          throw this.latestState === t && (this.latestState = this.committedState), e;
        }
      }
      async persistCheckpoint(e, t) {
        const r = this.manifest.latestRootBlobIdHex,
          {
            manifest: n
          } = await this.instruments.timeAsync("checkpoint", e, e => this.writeCheckpoint(e, t, r), ({
            bytes: e
          }) => ({
            bytes: e
          }));
        this.manifest = n, this.committedState = t;
        try {
          this.onRootAdvanced?.(n.latestRootBlobIdHex);
        } catch (t) {
          Gn.error(e, "Agent host session root-advanced listener failed", void 0, {
            component: "storage",
            errorName: t instanceof Error ? t.name : typeof t
          });
        }
      }
      async writeCheckpoint(e, t, r) {
        const n = function (e) {
            return jn?.checkpoint !== e && (jn = {
              checkpoint: e,
              bytes: Ln.serialize(e)
            }), jn.bytes;
          }(t),
          s = await (0, A.Bk)(n);
        await this.blobStore.setBlob(e, s, n), await this.blobStore.flush(e);
        const o = {
            ...this.manifest,
            latestRootBlobIdHex: (0, A.nj)(s)
          },
          i = cn(this.db, {
            expectRoot: r,
            pieces: new Map(),
            manifest: o,
            listingUpdatedAtMs: this.now()
          });
        if (!i.committed) throw this.instruments.runtimeFault("root_commit_conflict"), new zn({
          sessionId: this.manifest.sessionId,
          expectedRootBlobIdHex: r,
          actualRootBlobIdHex: i.onDisk?.latestRootBlobIdHex
        });
        return {
          manifest: o,
          bytes: n.byteLength
        };
      }
      async createFork(e, t) {
        return this.forkStore({
          sessionId: t.sessionId,
          history: Ln.serialize(t.initialHistory ?? this.latestState),
          readParentBlob: t => this.blobStore.getBlob(e, t)
        });
      }
      dispose() {
        this.db.close();
      }
    }
    class Wn {
      constructor(e, t, r) {
        this.database = e, this.wal = t, this.metadata = r;
      }
      static capture(e, t) {
        const r = e.sessionDbPath(t);
        return new Wn(Zn(r), Zn(`${r}-wal`), Zn(fn(e.sessionDir(t))));
      }
      matches(e, t) {
        return this.equals(Wn.capture(e, t));
      }
      sameStoreEnvelope(e) {
        return Yn(this.database, e.database) && Yn(this.metadata, e.metadata);
      }
      equals(e) {
        return Yn(this.database, e.database) && Yn(this.wal, e.wal) && Yn(this.metadata, e.metadata);
      }
    }
    function Kn(e, t) {
      const r = e.sessionDbPath(t),
        n = Vn(r),
        s = e.readSessionStore(t),
        o = Wn.capture(e, t);
      try {
        return function (e, t, r, n, s, o, i) {
          const a = Sn(e.sessionDir(t)),
            c = "ok" === a.kind ? a.meta : void 0;
          let l, u;
          try {
            l = an(r);
          } catch (e) {
            u = (0, pt.g)(e);
          }
          const d = Kr(r),
            p = [];
          let m;
          if (void 0 === l) p.push(void 0 === u ? "host DB has no manifest (never committed)" : `host manifest unreadable: ${u}`);else if (l.sessionId !== t) p.push(`host manifest sessionId ${l.sessionId} != directory ${t}`);else {
            const e = r.blobs.get(Zr(l.latestRootBlobIdHex));
            if (void 0 === e) p.push(`host root ${l.latestRootBlobIdHex.slice(0, 12)}… is missing from the host DB`);else try {
              m = $t.Y9z.fromBinary(e);
            } catch (e) {
              p.push(`host root is not a decodable ConversationStateStructure: ${(0, pt.g)(e)}`);
            }
          }
          return {
            manifest: l,
            manifestError: u,
            listingProjection: d,
            meta: c,
            metaState: a.kind,
            rootState: m,
            rootReasons: p,
            currentnessToken: i,
            getBlob: e => r.blobs.get(Zr(e)),
            listBlobIds: () => r.blobs.keys(Yr).map(e => e.slice(Yr.length)),
            isCurrent: () => {
              return a = s, c = Vn(n), void 0 !== a && void 0 !== c && a.dev === c.dev && a.ino === c.ino && r.dataVersion() === o && i.matches(e, t);
              var a, c;
            },
            close: () => r.close()
          };
        }(e, t, s, r, n, s.dataVersion(), o);
      } catch (e) {
        throw s.close(), e;
      }
    }
    function Vn(e) {
      try {
        const t = Dr.statSync(e, {
          throwIfNoEntry: !1
        });
        return void 0 === t ? void 0 : {
          dev: t.dev,
          ino: t.ino
        };
      } catch (e) {
        return void (e instanceof Error && e.name);
      }
    }
    function Yn(e, t) {
      return e === t || void 0 !== e && void 0 !== t && e.dev === t.dev && e.ino === t.ino && e.size === t.size && e.mtimeNs === t.mtimeNs && e.ctimeNs === t.ctimeNs;
    }
    function Zn(e) {
      try {
        const t = Dr.statSync(e, {
          bigint: !0,
          throwIfNoEntry: !1
        });
        return void 0 === t ? void 0 : {
          dev: t.dev,
          ino: t.ino,
          size: t.size,
          mtimeNs: t.mtimeNs,
          ctimeNs: t.ctimeNs
        };
      } catch (e) {
        return void (e instanceof Error && e.name);
      }
    }
    var Qn = __webpack_require__(89396),
      Xn = __webpack_require__(89582),
      es = __webpack_require__(76222);
    const ts = {
      "agent.v1.AgentConversationTurnStructure": {
        messageType: "agent.v1.AgentConversationTurnStructure",
        fields: [{
          protoFieldName: "user_message",
          localFieldName: "userMessage",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.UserMessage"
        }, {
          protoFieldName: "steps",
          localFieldName: "steps",
          fieldNumber: 2,
          blobReferenceType: "agent.v1.ConversationStep"
        }]
      },
      "agent.v1.ConversationStateStructure": {
        messageType: "agent.v1.ConversationStateStructure",
        fields: [{
          protoFieldName: "root_prompt_messages_json",
          localFieldName: "rootPromptMessagesJson",
          fieldNumber: 1,
          blobReferenceType: "json"
        }, {
          protoFieldName: "todos",
          localFieldName: "todos",
          fieldNumber: 3,
          blobReferenceType: "agent.v1.TodoItem"
        }, {
          protoFieldName: "summary",
          localFieldName: "summary",
          fieldNumber: 6,
          blobReferenceType: "agent.v1.ConversationSummary"
        }, {
          protoFieldName: "plan",
          localFieldName: "plan",
          fieldNumber: 7,
          blobReferenceType: "agent.v1.ConversationPlan"
        }, {
          protoFieldName: "turns",
          localFieldName: "turns",
          fieldNumber: 8,
          blobReferenceType: "agent.v1.ConversationTurnStructure"
        }, {
          protoFieldName: "summary_archive",
          localFieldName: "summaryArchive",
          fieldNumber: 11,
          blobReferenceType: "agent.v1.ConversationSummaryArchive"
        }, {
          protoFieldName: "file_states",
          localFieldName: "fileStates",
          fieldNumber: 12,
          blobReferenceType: "agent.v1.FileState"
        }, {
          protoFieldName: "summary_archives",
          localFieldName: "summaryArchives",
          fieldNumber: 13,
          blobReferenceType: "agent.v1.ConversationSummaryArchive"
        }, {
          protoFieldName: "subagent_state_refs",
          localFieldName: "subagentStateRefs",
          fieldNumber: 31,
          blobReferenceType: "agent.v1.SubagentPersistedState"
        }]
      },
      "agent.v1.ConversationSummaryArchive": {
        messageType: "agent.v1.ConversationSummaryArchive",
        fields: [{
          protoFieldName: "summarized_messages",
          localFieldName: "summarizedMessages",
          fieldNumber: 1,
          blobReferenceType: "json"
        }, {
          protoFieldName: "summary_message",
          localFieldName: "summaryMessage",
          fieldNumber: 4,
          blobReferenceType: "json"
        }]
      },
      "agent.v1.ExtraContextEntry": {
        messageType: "agent.v1.ExtraContextEntry",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 2,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.FileStateStructure": {
        messageType: "agent.v1.FileStateStructure",
        fields: [{
          protoFieldName: "content",
          localFieldName: "content",
          fieldNumber: 1,
          blobReferenceType: "string"
        }, {
          protoFieldName: "initial_content",
          localFieldName: "initialContent",
          fieldNumber: 2,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.GetBlobArgs": {
        messageType: "agent.v1.GetBlobArgs",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.InvocationContext": {
        messageType: "agent.v1.InvocationContext",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 10,
          blobReferenceType: "agent.v1.InvocationContext"
        }]
      },
      "agent.v1.PreFetchedBlob": {
        messageType: "agent.v1.PreFetchedBlob",
        fields: [{
          protoFieldName: "id",
          localFieldName: "id",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.ReadSuccess": {
        messageType: "agent.v1.ReadSuccess",
        fields: [{
          protoFieldName: "output_blob_id",
          localFieldName: "outputBlobId",
          fieldNumber: 7,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.ReadToolSuccess": {
        messageType: "agent.v1.ReadToolSuccess",
        fields: [{
          protoFieldName: "data_blob_id",
          localFieldName: "dataBlobId",
          fieldNumber: 9,
          blobReferenceType: "bytes"
        }, {
          protoFieldName: "content_blob_id",
          localFieldName: "contentBlobId",
          fieldNumber: 10,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.RequestContextPartReferences": {
        messageType: "agent.v1.RequestContextPartReferences",
        fields: [{
          protoFieldName: "rules_blob_id",
          localFieldName: "rulesBlobId",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.RequestContextRulesPart"
        }, {
          protoFieldName: "skills_blob_id",
          localFieldName: "skillsBlobId",
          fieldNumber: 3,
          blobReferenceType: "agent.v1.RequestContextSkillsPart"
        }, {
          protoFieldName: "subagents_blob_id",
          localFieldName: "subagentsBlobId",
          fieldNumber: 5,
          blobReferenceType: "agent.v1.RequestContextSubagentsPart"
        }, {
          protoFieldName: "mcps_blob_id",
          localFieldName: "mcpsBlobId",
          fieldNumber: 7,
          blobReferenceType: "agent.v1.RequestContextMcpsPart"
        }]
      },
      "agent.v1.SelectedDocument": {
        messageType: "agent.v1.SelectedDocument",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedDocument.BlobIdWithData": {
        messageType: "agent.v1.SelectedDocument.BlobIdWithData",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedExternalLink": {
        messageType: "agent.v1.SelectedExternalLink",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 6,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.SelectedGitPRDiffSelection": {
        messageType: "agent.v1.SelectedGitPRDiffSelection",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 6,
          blobReferenceType: "agent.v1.SelectedGitPRDiffSelection"
        }]
      },
      "agent.v1.SelectedImage": {
        messageType: "agent.v1.SelectedImage",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedImage.BlobIdWithData": {
        messageType: "agent.v1.SelectedImage.BlobIdWithData",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedPullRequest": {
        messageType: "agent.v1.SelectedPullRequest",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 7,
          blobReferenceType: "agent.v1.SelectedPullRequest"
        }]
      },
      "agent.v1.SelectedVideo": {
        messageType: "agent.v1.SelectedVideo",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedVideo.BlobIdWithData": {
        messageType: "agent.v1.SelectedVideo.BlobIdWithData",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SetBlobArgs": {
        messageType: "agent.v1.SetBlobArgs",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.ShellConversationTurnStructure": {
        messageType: "agent.v1.ShellConversationTurnStructure",
        fields: [{
          protoFieldName: "shell_command",
          localFieldName: "shellCommand",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.ShellCommand"
        }, {
          protoFieldName: "shell_output",
          localFieldName: "shellOutput",
          fieldNumber: 2,
          blobReferenceType: "agent.v1.ShellOutput"
        }]
      },
      "agent.v1.TruncatedToolCall": {
        messageType: "agent.v1.TruncatedToolCall",
        fields: [{
          protoFieldName: "original_step_blob_id",
          localFieldName: "originalStepBlobId",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.ConversationStep"
        }]
      },
      "agent.v1.UserMessage": {
        messageType: "agent.v1.UserMessage",
        fields: [{
          protoFieldName: "conversation_state_blob_id",
          localFieldName: "conversationStateBlobId",
          fieldNumber: 10,
          blobReferenceType: "agent.v1.ConversationStateStructure"
        }, {
          protoFieldName: "text_blob_id",
          localFieldName: "textBlobId",
          fieldNumber: 18,
          blobReferenceType: "string"
        }, {
          protoFieldName: "rich_text_blob_id",
          localFieldName: "richTextBlobId",
          fieldNumber: 19,
          blobReferenceType: "string"
        }]
      }
    };
    function rs(e) {
      if (Object.prototype.hasOwnProperty.call(ts, e)) return ts[e];
    }
    const ns = {
      "agent.v1.ConversationPlan": $t.ThX,
      "agent.v1.ConversationStateStructure": $t.Y9z,
      "agent.v1.ConversationStep": $t.kJk,
      "agent.v1.ConversationSummary": $t.KRq,
      "agent.v1.ConversationSummaryArchive": $t.Anz,
      "agent.v1.ConversationTurnStructure": $t.cmU,
      "agent.v1.FileState": $t.Mzv,
      "agent.v1.InvocationContext": Xn.yz,
      "agent.v1.RequestContextMcpsPart": Qn.vB,
      "agent.v1.RequestContextRulesPart": Qn.T3,
      "agent.v1.RequestContextSkillsPart": Qn.CB,
      "agent.v1.RequestContextSubagentsPart": Qn.yb,
      "agent.v1.SelectedGitPRDiffSelection": Xn.vf,
      "agent.v1.SelectedPullRequest": Xn.UL,
      "agent.v1.ShellCommand": $t.oIR,
      "agent.v1.ShellOutput": $t.qKL,
      "agent.v1.SubagentPersistedState": $t.aK_,
      "agent.v1.TodoItem": es.kW,
      "agent.v1.UserMessage": $t.RGk
    };
    async function ss(e, t, r = {}) {
      const n = new Map(),
        s = [],
        o = new Set(),
        i = new Set();
      function a(e, t, r) {
        o.has(e) || (o.add(e), s.push({
          blobIdHex: e,
          kind: t,
          ...(void 0 === r ? {} : {
            detail: r
          })
        }));
      }
      async function c(e, s) {
        if (0 === e.length) return;
        const c = await async function (e) {
          const s = (0, A.nj)(e),
            i = n.get(s);
          if (void 0 !== i) return i;
          if (o.has(s)) return;
          let c;
          try {
            c = await t(e);
          } catch (e) {
            return void a(s, "read-error", e instanceof Error ? e.message : String(e));
          }
          if (void 0 === c) return void a(s, "missing");
          const l = r.yieldIfNeeded?.();
          void 0 !== l && (await l);
          const u = (0, A.nj)(await (0, A.Bk)(c));
          if (u === s) return n.set(s, c), c;
          a(s, "hash-mismatch", `bytes hash to ${u}`);
        }(e);
        if (void 0 === c || (u = s, !Object.prototype.hasOwnProperty.call(ns, u))) return;
        var u;
        const d = ns[s];
        if (!ds(d)) return;
        const p = (0, A.nj)(e);
        if (i.has(p)) return;
        i.add(p);
        const m = r.yieldIfNeeded?.();
        let h;
        void 0 !== m && (await m);
        try {
          h = d.fromBinary(c);
        } catch (e) {
          return void a(p, "undecodable", `${s}: ${e instanceof Error ? e.message : String(e)}`);
        }
        await l(h);
      }
      async function l(e) {
        const t = e.getType(),
          r = new Map(rs(t.typeName)?.fields.map(e => [e.localFieldName, e.blobReferenceType])),
          n = new Map(Object.entries(e));
        for (const e of t.fields.list()) {
          const t = os(n, e);
          if (void 0 === t) continue;
          const s = r.get(e.localName);
          if (void 0 !== s) for (const e of is(t, cs)) await c(e, s);else if (void 0 !== as(e)) for (const e of is(t, ls)) await l(e);
        }
      }
      return await l(e), {
        blobs: n,
        failures: s
      };
    }
    function os(e, t) {
      if (void 0 === t.oneof) return e.get(t.localName);
      const r = e.get(t.oneof.localName);
      return "object" == typeof (n = r) && null !== n && "case" in n && r.case === t.localName ? r.value : void 0;
      var n;
    }
    function is(e, t) {
      return t(e) ? [e] : Array.isArray(e) ? e.filter(t) : "object" == typeof e && null !== e ? Object.values(e).filter(t) : [];
    }
    function as(e) {
      return "message" === e.kind ? e.T : "map" === e.kind && "message" === e.V.kind ? e.V.T : void 0;
    }
    function cs(e) {
      return e instanceof Uint8Array;
    }
    function ls(e) {
      return e instanceof y.Message;
    }
    const us = new Map();
    function ds(e, t = new Set()) {
      const r = us.get(e.typeName);
      if (void 0 !== r) return r;
      if (t.has(e.typeName)) return !1;
      t.add(e.typeName);
      const n = void 0 !== rs(e.typeName) || e.fields.list().some(e => {
        const r = as(e);
        return void 0 !== r && ds(r, t);
      });
      return t.delete(e.typeName), (n || 0 === t.size) && us.set(e.typeName, n), n;
    }
    var ps = __webpack_require__(77314);
    async function ms(e) {
      const t = performance.now();
      if (!(0, ps._)(e.sessionId)) return {
        kind: "unavailable",
        cause: "unsafe-session-id"
      };
      if (e.storage.hasSessionStore(e.sessionId)) {
        const r = await async function (e, t) {
          let r, n;
          try {
            r = e.storage.openSessionStore(e.sessionId);
          } catch (e) {
            if (e instanceof ln.df) return {
              kind: "failed",
              cause: "not-a-file",
              error: e
            };
            throw e;
          }
          try {
            n = an(r);
          } catch (n) {
            throw r.close(), Is(e, n, t), n;
          }
          if (void 0 === n) return void r.close();
          return bs(r, n, e, t);
        }(e, t);
        if (void 0 !== r) return r;
      }
      let r = e.initialHistory ?? (!0 === e.allowCreate ? new $t.Y9z().toBinary() : void 0);
      if (void 0 === r) return {
        kind: "unavailable",
        cause: "no-history"
      };
      for (let n = 1;; n++) {
        const s = await fs(r, e);
        if ("walked" !== s.kind) return s;
        if (void 0 !== e.readCurrentHistory) {
          const t = await gs(r, e.readCurrentHistory);
          if ("failed" === t.kind) return t;
          if ("moved" === t.kind) {
            if (void 0 === t.fresh || n >= hs || !1 === e.admitSeedHistory?.(t.fresh)) return {
              kind: "unavailable",
              cause: "history-moved"
            };
            r = t.fresh;
            continue;
          }
        }
        return ys(r, s.closure, e, t);
      }
    }
    const hs = 2;
    async function fs(e, t) {
      let r;
      try {
        r = $t.Y9z.fromBinary(e);
      } catch (e) {
        return {
          kind: "failed",
          cause: "undecodable-history",
          error: e
        };
      }
      const n = await ss(r, t.legacyGetBlob ?? ws);
      return n.failures.length > 0 ? void 0 === t.legacyGetBlob ? {
        kind: "unavailable",
        cause: "no-legacy-reader"
      } : {
        kind: "failed",
        cause: "closure",
        failures: n.failures
      } : {
        kind: "walked",
        closure: n
      };
    }
    async function gs(e, t) {
      let r;
      try {
        r = await t();
      } catch (e) {
        return {
          kind: "failed",
          cause: "history-read",
          error: e
        };
      }
      return void 0 !== r && Fn(r, e) ? {
        kind: "current"
      } : {
        kind: "moved",
        fresh: r
      };
    }
    async function ys(e, t, r, n) {
      const s = {
          manifestVersion: 1,
          sessionId: r.sessionId,
          latestRootBlobIdHex: (0, A.nj)(await (0, A.Bk)(e)),
          origin: 0 === t.blobs.size ? "host-native" : "migrated-from-renderer-cas",
          createdAtMs: Date.now(),
          migratedBlobCount: t.blobs.size
        },
        o = function (e, t, r, n) {
          let s;
          try {
            const n = e.openSessionStore(t.sessionId);
            s = n;
            const o = cn(n, {
              expectRoot: void 0,
              pieces: r,
              manifest: t
            });
            if (o.committed) return {
              kind: "seeded",
              store: n
            };
            if (void 0 === o.onDisk) throw new Error(`Session ${t.sessionId} has no manifest yet its seed was refused`);
            return {
              kind: "peer-committed",
              store: n,
              manifest: o.onDisk
            };
          } catch (r) {
            if (void 0 === s || "keep" === n) return s?.close(), {
              kind: "failed",
              cause: "seed",
              error: r
            };
            try {
              !function (e, t, r) {
                let n;
                try {
                  n = r.created && r.transaction(() => void 0 === an(r));
                } catch {
                  n = !1;
                }
                r.close(), n && e.deleteSessionDir(t);
              }(e, t.sessionId, s);
            } catch (e) {
              return {
                kind: "failed",
                cause: "seed",
                error: new AggregateError([r, e], `Seeding host session ${t.sessionId} failed and the directory the seed created could not be removed`)
              };
            }
            return {
              kind: "failed",
              cause: "seed",
              error: r
            };
          }
        }(r.storage, s, vs(t.blobs, s, e), r.onSeedFailure ?? "keep");
      switch (o.kind) {
        case "failed":
          return o;
        case "peer-committed":
          return bs(o.store, o.manifest, void 0 === r.initialHistory || e === r.initialHistory ? r : {
            ...r,
            initialHistory: e
          }, n);
        case "seeded":
          return {
            kind: "seeded",
            store: ks(o.store, s, r, n),
            migratedBlobCount: t.blobs.size
          };
      }
    }
    const ws = async e => {
      throw new Error(`no legacy blob reader to read ${(0, A.nj)(e).slice(0, 12)}… from`);
    };
    function vs(e, t, r) {
      return new Map([...e, [t.latestRootBlobIdHex, r]]);
    }
    const _s = 2;
    async function bs(e, t, r, n) {
      let s;
      try {
        s = await async function (e, t, r) {
          const n = r.initialHistory ?? r.surfaceHistory,
            s = (e, t) => ({
              kind: "hydrate",
              manifest: e,
              reconciliation: t
            });
          if (void 0 === n) return s(t, "not-compared");
          let o = t;
          for (let t = 1; t <= _s + 1; t++) {
            const i = e.blobs.get(Zr(o.latestRootBlobIdHex));
            if (void 0 === i) return s(o, "not-compared");
            const a = {
                host: i,
                renderer: n
              },
              c = Rn(a);
            if ("diverged" === c) return {
              kind: "diverged",
              cause: "roots",
              divergence: {
                hostRootBlobIdHex: o.latestRootBlobIdHex,
                rendererRootBlobIdHex: (0, A.nj)(await (0, A.Bk)(n)),
                ...Bn(a)
              }
            };
            if ("equal" !== c && "require-equal" === r.onCommittedStore) return {
              kind: "diverged",
              cause: "not-equal"
            };
            if ("renderer-ahead" !== c) return s(o, c);
            if (t > _s) break;
            const l = await Ss(e, o, n, r);
            if ("root-moved" !== l.kind) return "caught-up" === l.kind ? s(l.manifest, {
              kind: "caught-up",
              copiedBlobCount: l.copiedBlobCount
            }) : l;
            o = l.manifest;
          }
          return {
            kind: "diverged",
            cause: "catch-up",
            error: new Error(`Session ${r.sessionId}: the committed root moved under each of ${_s} catch-up passes and is still behind the handed history`)
          };
        }(e, t, r);
      } catch (t) {
        throw e.close(), Is(r, t, n), t;
      }
      return "diverged" === s.kind ? (e.close(), s) : {
        kind: "opened",
        store: ks(e, s.manifest, r, n),
        reconciliation: s.reconciliation
      };
    }
    async function Ss(e, t, r, n) {
      let s;
      try {
        s = await async function (e, t, r, n) {
          const s = new Set(),
            o = await ss($t.Y9z.fromBinary(r), async t => {
              const r = (0, A.nj)(t),
                o = e.blobs.get(Zr(r));
              return void 0 !== o ? o : (s.add(r), (n.legacyGetBlob ?? ws)(t));
            });
          if (o.failures.length > 0) return {
            kind: "diverged",
            cause: "closure",
            failures: o.failures
          };
          const i = {
              ...t,
              latestRootBlobIdHex: (0, A.nj)(await (0, A.Bk)(r))
            },
            a = new Map([...o.blobs].filter(([e]) => s.has(e))),
            c = cn(e, {
              expectRoot: t.latestRootBlobIdHex,
              pieces: vs(a, i, r),
              manifest: i
            });
          if (!c.committed) return {
            kind: "refused",
            onDisk: c.onDisk
          };
          return {
            kind: "caught-up",
            manifest: i,
            copiedBlobCount: a.size
          };
        }(e, t, r, n);
      } catch (e) {
        return {
          kind: "diverged",
          cause: "catch-up",
          error: e
        };
      }
      if ("refused" !== s.kind) return s;
      if (void 0 === s.onDisk) throw new Error(`Session ${t.sessionId} lost its manifest while catching up`);
      return {
        kind: "root-moved",
        manifest: s.onDisk
      };
    }
    function ks(e, t, r, n) {
      try {
        return Hn.hydrate({
          db: e,
          blobStore: void 0 === r.mirror ? new Qr(e) : new Xr(e, r.mirror, () => r.instruments?.runtimeFault("mirror_write_failed")),
          forkStore: e => xs(r, e),
          manifest: t,
          expectedSessionId: r.sessionId,
          ...(void 0 === r.onRootAdvanced ? {} : {
            onRootAdvanced: r.onRootAdvanced
          }),
          ...(void 0 === r.instruments ? {} : {
            instruments: r.instruments
          }),
          ...(void 0 === r.now ? {} : {
            now: r.now
          })
        });
      } catch (t) {
        throw e.close(), Is(r, t, n), t;
      }
    }
    function Is(e, t, r) {
      const {
        code: n,
        sqliteErrcode: s
      } = (0, ln.CA)(t);
      e.instruments?.fault({
        kind: "hydrate_failed",
        store: "session",
        sessionId: e.sessionId,
        relPath: e.storage.sessionDbRelPath(e.sessionId),
        durationMs: Math.max(0, performance.now() - r),
        ...(void 0 === n ? {} : {
          code: n
        }),
        ...(void 0 === s ? {} : {
          sqliteErrcode: s
        }),
        error: (0, $n.zj)(t, e.storage.storageDir) ?? new Error("Host session hydrate failed")
      });
    }
    async function xs(e, t) {
      const r = await ms({
        storage: e.storage,
        sessionId: t.sessionId,
        initialHistory: t.history,
        onCommittedStore: "require-equal",
        onSeedFailure: "reclaim-created",
        legacyGetBlob: t.readParentBlob,
        ...(void 0 === e.mirror ? {} : {
          mirror: e.mirror
        }),
        ...(void 0 === e.instruments ? {} : {
          instruments: e.instruments
        })
      });
      if ("seeded" === r.kind) return r.store;
      if ("opened" === r.kind) {
        if ("equal" === r.reconciliation) return r.store;
        throw r.store.dispose(), new Error(`Host session fork ${t.sessionId} names a committed store that does not hold its history`);
      }
      throw new Error(`Host session fork ${t.sessionId} could not be seeded from its parent: ${r.kind} (${r.cause})`);
    }
    const Es = (e, t) => Dr.watch(e, {
      recursive: !0
    }, t);
    function Cs(e) {
      try {
        return Dr.statSync(e), !1;
      } catch (e) {
        return "ENOENT" === (0, ln.CA)(e).code;
      }
    }
    const Ts = {
        ino: 0,
        mtimeMs: 0,
        size: 0
      },
      Ps = {
        ino: -1,
        mtimeMs: -1,
        size: -1
      };